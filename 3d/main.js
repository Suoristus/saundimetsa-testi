import * as T from './lib/three.module.js';
import {navigation,moveSpeed} from './nav.js';
import {musician} from './shapes.js';
import {landscape} from './land.js';
import {village} from './village.js';
import {controls} from './input.js';
import {isoCamera,cutaway,shadowFit} from './iso.js';
import {modelCache,decodeGLB,catalog} from './models.js';

const $=id=>document.getElementById(id);
const en=new URLSearchParams(location.search).get('lang')==='en',LL=(fi,eng)=>en?eng:fi;
if(en){
 document.documentElement.lang='en';
 for(const el of document.querySelectorAll('[data-en]'))el.textContent=el.dataset.en;
 $('lang').href='?lang=fi';$('lang').textContent='Suomi';
}
$('toggle').ariaLabel=LL('Kehittäjäpaneeli','Developer panel');
$('toggle').onclick=()=>{
 $('settings').hidden=!$('settings').hidden;
 $('toggle').setAttribute('aria-expanded',String(!$('settings').hidden));
};
async function start(){
 const d=await (await fetch('./data/kyla.json')).json();
 const scene=new T.Scene(),perspective=new T.PerspectiveCamera(44,1,.055,76),iso=isoCamera();
 let camera=iso.camera;
 const mobile=matchMedia('(pointer:coarse)').matches||innerWidth<700;
 const renderer=new T.WebGLRenderer({canvas:$('view'),antialias:!mobile,alpha:false});
 renderer.shadowMap.type=T.PCFShadowMap;
 scene.background=new T.Color();scene.fog=new T.Fog(0xaccdbf,12,39);
 const sun=new T.DirectionalLight(),sky=new T.HemisphereLight(0xfff4e3,0xa0ae8d,1.55);
 const fitShadow=shadowFit();
 sun.shadow.mapSize.set(1024,1024);
 sun.shadow.normalBias=.035;
 scene.add(sky,sun,sun.target);
 const nav=navigation(d),land=landscape(scene,d);
 const buildings=new T.Group();scene.add(buildings);
 const town=village(buildings,d);
 const {actor,animate,setCharacter,setPart,release}=musician(scene),player=actor.position;
 const reveal=cutaway(buildings,actor);
 // Aloita heti koodimalleilla. Valinnan vaihtaminen ei nollaa paikkaa tai kelloa.
 const load=modelCache(),status=$('modelState');
 const slots=[
  ['spruce',land.setSpruce,LL('kuusi','spruce')],
  ['bridge',land.setBridge,LL('silta','bridge')],
  ['lamp',town.setLamp,LL('lyhty','lamp')]
 ];
 const gear=$('gear');
 function dress(){
  let parts=0;
  for(const input of gear.querySelectorAll('input')){
   const supported=setPart(input.value,input.checked);
   input.parentElement.hidden=!supported;
   if(supported)parts++;
  }
  gear.hidden=!parts;
 }
 gear.onchange=dress;
 let revision=0,preview=null;
 async function selectModels(){
  const token=++revision,missing=[];
  status.removeAttribute('data-error');
  const active=$('worldArt').value==='glb'?slots.slice():[];
  if(!active.length)for(const [,set] of slots)set(null);
  const avatar=$('avatar').value;
  gear.hidden=true;
  if(avatar==='code'){setCharacter(null);dress()}
  else active.push([avatar,create=>{
   setCharacter(create);
   dress();
  },LL('hahmo','player')]);
  if(!active.length){status.textContent=LL('Koodimallit käytössä','Procedural models active');return}
  status.textContent=LL('Ladataan malleja…','Loading models…');
  await Promise.all(active.map(async ([key,set,name])=>{
   const model=key==='preview'?preview:await load(key);
   if(token!==revision)return;
   if(model){
    try{set(model);return}catch(err){console.warn(key,err)}
   }
   set(null);missing.push(name);
  }));
  if(token!==revision)return;
  status.toggleAttribute('data-error',!!missing.length);
  status.textContent='GLB '+(active.length-missing.length)+' / '+active.length+
   (missing.length?LL(' · varamalli käytössä – ',' · fallback – ')+missing.join(', '):LL(' käytössä',' active'));
 }
 $('worldArt').onchange=$('avatar').onchange=selectModels;
 // Paikallinen kokeilu. Mallia ei tallenneta eikä lähetetä palvelimelle.
 const picker=$('modelFile'),choice=$('avatar');
 $('openModel').onclick=()=>picker.click();
 let request=0;
 picker.onchange=async()=>{
  const file=picker.files[0];
  if(!file)return;
  picker.value='';
  const id=++request,before=revision;
  try{
   const create=await catalog.character.build(await decodeGLB(await file.arrayBuffer()));
   if(id!==request||before!==revision)return;
   if(preview)release(preview);
   else choice.add(new Option('','preview'));
   preview=create;
   choice.value='preview';
   choice.selectedOptions[0].text=file.name;
   selectModels();
  }catch(err){
   if(id!==request||before!==revision)return;
   status.setAttribute('data-error','');
   status.textContent=LL('Hahmo ei latautunut. Tarkista GLB, värit sekä idle ja walk.','Could not load character. Check GLB, textures, idle and walk.');
  }
 };
 selectModels();
 let high=!mobile;
 $('quality').value=high?'high':'low';
 function resize(){
  perspective.aspect=innerWidth/innerHeight;
  perspective.fov=perspective.aspect<.8?57:46;perspective.updateProjectionMatrix();
  iso.resize(innerWidth,innerHeight,mobile||innerWidth<700);
  renderer.setPixelRatio(Math.min(devicePixelRatio,high?1.55:1,Math.sqrt((high?2400000:940000)/(innerWidth*innerHeight))));
  renderer.setSize(innerWidth,innerHeight,false);
 }
 function quality(){
  high=$('quality').value==='high';
  renderer.shadowMap.enabled=high;sun.castShadow=high;
  scene.fog.near=12;scene.fog.far=high?39:28;
  resize();
 }
 $('quality').onchange=quality;window.addEventListener('resize',resize);quality();
 const marker=new T.Mesh(new T.RingGeometry(.265,.33,28),new T.MeshBasicMaterial({color:0xffffcf}));
 marker.rotation.x=-Math.PI/2;scene.add(marker);
 const shadow=new T.Mesh(new T.CircleGeometry(.38,15),new T.MeshBasicMaterial({transparent:true,opacity:.32,color:0x1e2833,depthWrite:false}));
 shadow.rotation.x=-Math.PI/2;scene.add(shadow);
 const ray=new T.Raycaster(),plane=new T.Plane(new T.Vector3(0,1,0),0),hit=new T.Vector3();
 let route=[],heading=Math.PI;
 const ctl=controls($('view'),(x,z)=>{
  ray.setFromCamera({x:x/innerWidth*2-1,y:1-z/innerHeight*2},camera);
  if(!ray.ray.intersectPlane(plane,hit)||hit.x<0||hit.z<0||hit.x>=d.WO_GW||hit.z>=d.WO_GH)return;
  route=nav.path(player,hit.x,hit.z);
  const end=route.at(-1);
  if(end)marker.position.set(end.x,.127,end.z);
 });
 const target=new T.Vector3(),desired=new T.Vector3(),dir=new T.Vector3(),contact=new T.Vector3();
 const arm=new T.Ray(target,dir);
 let distance=ctl.zoom,pitch=ctl.pitch;
 function follow(dt){
  if(camera===iso.camera){
   target.lerp(player,1-Math.exp(-14*dt));
   distance=T.MathUtils.damp(distance,ctl.zoom,10,dt);
   iso.follow(target,10/distance);
   iso.fog(scene.fog,high);
   return;
  }
  desired.copy(player);desired.y+=1.55;
  target.lerp(desired,1-Math.exp(-14*dt));
  // Älä jätä katsepistettä seinän taakse kaarteessa.
  if(town.walls.some(b=>b.containsPoint(target)))target.copy(desired);
  // Seinän vierellä nosta kamera katon yli, jotta hahmo pysyy näkyvissä.
  dir.set(Math.sin(ctl.yaw),0,Math.cos(ctl.yaw));
  let required=ctl.pitch;
  distance=T.MathUtils.damp(distance,ctl.zoom,8,dt);
  for(const box of town.walls){
   if(box.distanceToPoint(target)>distance||!arm.intersectBox(box,contact))continue;
   const gap=box.containsPoint(target)?0:target.distanceTo(contact);
   if(gap<distance*Math.cos(ctl.pitch)+.1)
    required=Math.max(required,Math.atan2(box.max.y+.24-target.y,Math.max(.01,gap-.08)));
  }
  pitch=Math.max(required,T.MathUtils.damp(pitch,required,7,dt));
  dir.multiplyScalar(Math.cos(pitch));dir.y=Math.sin(pitch);
  camera.position.copy(target).addScaledVector(dir,distance);
  camera.lookAt(target);camera.updateMatrixWorld();
 }
 const toWorld=(p)=>[p.x,p.z];
 const stop=id=>town.stops.find(p=>p.id===id);
 const journeys=[
  ['Koti & studio',...toWorld(stop('home')),4.6],['Siwa2000',...toWorld(stop('siwa')),4.2],
  ['Kantabaari',...toWorld(stop('bar')),4.6],['Kummakivi',...toWorld(stop('stone')),5.3,14.8],
  [LL('Järvenranta','Lakeshore'),d.WO_LAKE[0][0]/20,63,0],['Koivikko',14,72.5,0],['Kelokangas',135,10,0],
  [LL('Puron silta','Brook bridge'),12,21.5,0]
 ];
 for(const [i,[name]] of journeys.entries())$('place').add(new Option(name,i));
 function resetView(){
  ctl.fixed=$('camera').value==='iso';
  camera=ctl.fixed?iso.camera:perspective;
  target.copy(player);
  if(!ctl.fixed)target.y+=1.55;
  ctl.yaw=perspective.aspect<.8?.16:.48;
  ctl.pitch=pitch=.656;ctl.zoom=distance=ctl.fixed?10:(journeys[+$('place').value][4]||11.85);
  $('mouseHint').textContent=ctl.fixed?LL('Zoomaa','Zoom'):LL('Käännä','Rotate');
  $('touchTip').textContent=ctl.fixed?LL('Zoomaa nipistämällä','Pinch to zoom'):LL('Käännä vetämällä · Zoomaa nipistämällä','Drag to look · Pinch to zoom');
  quality();
 }
 $('camera').onchange=resetView;
 function warp(){
  const [,x,z,offset]=journeys[+$('place').value];
  const p=nav.center(nav.nearest(x,z+offset));
  player.set(nav.free(x,z+offset)?x:p.x,0,nav.free(x,z+offset)?z+offset:p.z);
  heading=actor.rotation.y=Math.PI;route=[];resetView();
 }
 $('place').onchange=warp;warp();
 function step(dt,time){
  let {x,z,run}=ctl.motion(),len=Math.hypot(x,z);
  if(len>.09)route=[];
  else if(route.length){
   x=route[0].x-player.x;z=route[0].z-player.z;len=Math.hypot(x,z);
   if(len<.013){route.shift();len=0}
  }else len=0;
  let speed=0;
  if(len>0){
   const travel=moveSpeed(nav.at(player.x,player.z),run)*dt;
   const amount=route.length?Math.min(travel,len):travel*Math.min(1,len);
   const dx=x/len*amount,dz=z/len*amount,px=player.x,pz=player.z;
   if(nav.clear(player,{x:px+dx,z:pz+dz})){player.x+=dx;player.z+=dz}
   else if(nav.free(px+dx,pz))player.x+=dx;
   else if(nav.free(px,pz+dz))player.z+=dz;
   speed=Math.hypot(player.x-px,player.z-pz)/dt;
   heading=Math.atan2(x,z);
   if(speed<.001)route=[];
  }
  marker.visible=!!route.length;
  player.y=nav.at(player.x,player.z)===6?.106:0;
  shadow.position.copy(player);shadow.position.y+=.013;
  animate(time,dt,speed,heading,run);
 }
 const labels=town.stops.map(p=>{
  const el=document.createElement('div');el.textContent=p.nimi;$('labels').append(el);
  return {...p,el,anchor:new T.Vector3(p.x,p.h+.17,p.z)};
 });
 const point=new T.Vector3();
 function label(){
  let best=Infinity,near='';
  for(const p of labels){
   const d=Math.hypot(p.x-player.x,p.z-player.z),radius=p.id==='stone'?4:2.9;
   if(d<radius&&d<best){best=d;near=p.nimi}
   point.copy(p.anchor).project(camera);
   const hide=d>(ctl.fixed?34:16)||Math.abs(point.z)>=1||Math.abs(point.x)>1-115/innerWidth||Math.abs(point.y)>.89||d<radius;
   p.el.hidden=hide;
   if(!hide)p.el.style.transform='translate('+Math.round((1+point.x)*innerWidth/2)+'px,'+Math.round((1-point.y)*innerHeight/2)+'px) translate(-50%,-100%)';
  }
  $('prompt').hidden=!near;
  if(near&&$('prompt').textContent!=='[E] '+near)$('prompt').textContent='[E] '+near;
 }
 let hour=15,cycle=true;
 function clock(auto){
  cycle=auto;$('cycle').textContent=cycle?LL('Pysäytä','Pause'):LL('Jatka','Resume');
 }
 clock(true);
 $('cycle').onclick=()=>clock(!cycle);
 $('hours').oninput=()=>{hour=+$('hours').value;clock(false)};
 const night=new T.Color(0x203454),noon=new T.Color(0xc3decc),dusk=new T.Color(0xf6b078);
 const moon=new T.Color(0x9cadff),gold=new T.Color(0xffae6a),light=new T.Color(0xfff0cf);
 let minute=-1;
 function daylight(dt){
  if(cycle)hour=(hour+dt/24)%24;
  const hm=Math.floor(hour*60);
  if(hm!==minute){
   minute=hm;
   if(cycle)$('hours').value=hour;
   $('time').textContent=String(Math.floor(hm/60)).padStart(2,'0')+'.'+String(hm%60).padStart(2,'0');
  }
  const angle=(hour-6)*Math.PI/12,elevation=Math.sin(angle);
  const day=T.MathUtils.smoothstep(elevation,-.21,.27),warm=1-T.MathUtils.smoothstep(elevation,.05,.65);
  scene.fog.color.copy(night).lerp(noon,day).lerp(dusk,warm*day*.79);
  scene.background.copy(scene.fog.color);
  sky.intensity=.48+day*1.19;sky.color.copy(moon).lerp(light,day);
  sun.color.copy(light).lerp(gold,warm).lerp(moon,1-day);
  sun.intensity=.41+day*1.77;
  sun.target.position.set(Math.round(player.x*4)/4,0,Math.round(player.z*4)/4);
  sun.position.copy(sun.target.position).add(desired.set(Math.cos(angle)*22,8+Math.abs(elevation)*20,10));
  if(high)fitShadow(camera,sun);
  town.light(day);return day;
 }
 let last=performance.now(),sample=last,frames=0;
 renderer.setAnimationLoop(now=>{
  const dt=Math.max(.001,Math.min(.05,(now-last)/1000));
  last=now;step(dt,now/1000);follow(dt);
  land.update(now/1000,daylight(dt),target,high,camera,sun);label();
  reveal(camera,renderer.domElement);
  renderer.render(scene,camera);
  frames++;
  if(now-sample>=750){
   $('fps').textContent=Math.round(1000*frames/(now-sample))+' FPS';
   $('tris').textContent=renderer.info.render.triangles.toLocaleString('fi-FI');
   $('calls').textContent=renderer.info.render.calls;
   $('coords').textContent=player.x.toFixed(1)+' / '+player.z.toFixed(1);
   sample=now;frames=0;
  }
  $('loading').hidden=true;
 });
}
start().catch(e=>{
 console.error(e);
 $('loading').textContent=LL('Käynnistys epäonnistui. Tarkista WebGL 2 ja paikallispalvelin.','Startup failed. Check WebGL 2 and the local server.');
});
