import * as T from './lib/three.module.js';
import {kit,seeded} from './shapes.js';

function ground(scene,d){
 const {WO_G:G,WO_GW:w,WO_GH:h}=d,r=seeded(88);
 const canvas=document.createElement('canvas'),s=16;
 canvas.width=w*s;canvas.height=h*s;
 const g=canvas.getContext('2d');
 g.scale(s,s);g.fillStyle='#98be62';g.fillRect(0,0,w,h);
 function oval(x,z,a,b,c){
  g.fillStyle=c;g.beginPath();g.ellipse(x,z,a,b,0,0,Math.PI*2);g.fill();
 }
 function ribbon(p,width,color){
  g.lineWidth=width;g.strokeStyle=color;g.beginPath();
  for(let i=1;i<p.length;i+=2)g.lineTo(p[i]/20,p[i+1]/20);
  g.stroke();
 }
 g.lineCap=g.lineJoin='round';
 for(let i=0;i<5200;i++){
  const x=r()*w,z=r()*h;
  oval(x,z,r()*3.5,r()*2,r()>.48?'#3a8b5021':'#d0da602e');
 }
 for(const {x,y} of d.trees){
  oval(x/20,y/20,1.56,1.25,'#1b635137');oval(x/20,y/20,.64,.56,'#103b372c');
 }
 G.forEach((v,i)=>{
  const x=i%w,z=Math.floor(i/w);
  if(v===4){
   g.fillStyle='#cfa958';g.fillRect(x,z,1,1);
   g.fillStyle='#ecd277';
   for(let j=0;j<4;j++)g.fillRect(x+j/4,z,.15,1);
  }
  if(v===3||v===5)oval(x+.5,z+.5,1.02,1.01,'#dbca88');
  if(v===2)oval(x+.5,z+.5,.64,.57,'#28503652');
 });
 for(const p of d.WO_PATHS)ribbon(p,p[0]/20+.39,'#b5b95f');
 for(const p of d.WO_PATHS)ribbon(p,p[0]/20+.2,'#d7ad70');
 for(const p of d.WO_PATHS)ribbon(p,p[0]/20,p[0]>=14?'#f4cf8f':'#e3bf80');
 for(let i=0;i<110000;i++){
  const x=r()*w,z=r()*h;
  g.fillStyle=r()<.5?'#ffffa838':'#51391b21';
  g.fillRect(x,z,.07+r()*.24,.0625+r()*.072);
 }
 const texture=new T.CanvasTexture(canvas);texture.colorSpace=T.SRGBColorSpace;
 const land=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshLambertMaterial({map:texture}));
 land.rotation.x=-Math.PI/2;land.position.set(w/2,0,h/2);land.receiveShadow=true;scene.add(land);
}

// Rantaviiva veden ja maan solukeskipisteiden puoliväliin.
function lake(scene,d){
 const {WO_G:G,WO_GW:w,WO_GH:h}=d,points=[];
 const wet=(x,z)=>[3,5,6].includes(G[Math.max(0,Math.min(z,h-1))*w+Math.max(0,Math.min(x,w-1))]);
 for(let z=-1;z<h;z++)for(let x=-1;x<w;x++){
  const corners=[[0,0],[0,1],[1,1],[1,0]],poly=[];
  for(let j=0;j<4;j++){
   const [u,v]=corners[j],[a,b]=corners[(j+1)%4],inside=wet(x+u,z+v);
   if(inside)poly.push([x+.5+u,.026,z+.5+v]);
   if(inside!==wet(x+a,z+b))poly.push([x+.5+(u+a)/2,.026,z+.5+(v+b)/2]);
  }
  for(let k=2;k<poly.length;k++)points.push(...poly[0],...poly[k-1],...poly[k]);
 }
 // Puron keskilinja kulkee myös kapeissa kohdissa sillan ali.
 const brook=d.WO_BROOK;
 for(let j=2;j<brook.length;j+=2){
  const x=brook[j-2]/20,z=brook[j-1]/20,a=brook[j]/20,b=brook[j+1]/20;
  points.push(x-.34,.025,z,a-.34,.025,b,x+.34,.025,z,x+.34,.025,z,a-.34,.025,b,a+.34,.025,b);
 }
 const geo=new T.BufferGeometry();
 geo.setAttribute('position',new T.Float32BufferAttribute(points,3));
 const mat=new T.ShaderMaterial({
  uniforms:{time:{value:0},day:{value:1},mist:{value:scene.fog.color},range:{value:new T.Vector2()}},
  vertexShader:`varying vec3 p;
   void main(){p=position;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`,
  fragmentShader:`uniform float time,day;uniform vec3 mist;uniform vec2 range;varying vec3 p;
   void main(){
    float a=sin(p.x*3.+time+p.z*10.)+sin(p.z*17.-time*1.35+sin(p.x*4.+time));
    float b=sin(p.x*1.8+p.z*3.-time*.7);
    vec3 col=mix(vec3(.015,.23,.31),vec3(.06,.57,.53),.45+.23*a+.19*b);
    col+=smoothstep(1.65,1.96,a)*vec3(.45,.69,.65);
    float depth=-(viewMatrix*vec4(p,1.)).z;
    gl_FragColor=vec4(mix(col*(.19+.81*day),mist,smoothstep(range.x,range.y,depth)),1.);
    #include <colorspace_fragment>
   }`
 });
 scene.add(new T.Mesh(geo,mat));
 return mat.uniforms;
}

function treeShape(type){
 const k=kit(),p=k.part;
 if(type===3){
  p('log',0xb6ab95,0,1.53,0,.117,3.06,.105,0,0,.051);
  for(let j=0;j<5;j++)k.beam(0xb9b4a9,0,1.25+.32*j,0,Math.cos(j*2.7)*.53,1.58+.32*j,Math.sin(j*2.7)*.51,.049);
  k.beam(0x968679,-.14,2.9,0,-.38,3.43,.05,.083);
 }else if(type===2){
  p('log',0xfff4dd,0,1.38,0,.103,2.76,.103);
  for(let j=0;j<5;j++)p('log',0x584450,0,.23+j*.413,0,.107,.045,.107,.15*j);
  p('leaf',0x96bf42,0,2.91,0,.93,1.36,.91);
  p('leaf',0xc3da54,.38,3.23,.29,.67,.91,.64);
  p('leaf',0x6daa41,-.49,2.56,-.1,.71,.83,.62);
 }else if(type===1){
  p('log',0x985032,0,1.64,0,.145,3.28,.145);
  for(let i=0;i<4;i++){
   const x=Math.cos(i*2.4)*.68,z=Math.sin(i*2.4)*.68,y=2.24+i*.37;
   k.beam(0x79432b,0,y-.57,0,x,y,z,.075);
   p('leaf',i%2?0x47945c:0x357a52,x,y,z,.83,.68,.88);
  }
  p('leaf',0x64ab56,0,3.94,0,1.06,.94,1.02);
 }else{
  p('log',0x664135,0,.69,0,.152,1.38,.152);
  for(let i=0;i<4;i++)p('cone',[0x185547,0x1e7555,0x328c58,0x56aa62][i],0,1.61+i*.81,0,1.12-i*.18,1.94,1.12-i*.18,0,i*.7);
 }
 return k.geo();
}

function forest(scene,d){
 const r=seeded(850),chunks=new Map(),types=[0,1,2,3].map(treeShape),matrix=new T.Object3D(),color=new T.Color();
 const mat=new T.MeshLambertMaterial({vertexColors:true});
 // Väistä katseen peittävä puu myös tiheässä metsässä.
 const focus={value:new T.Vector3()};
 mat.onBeforeCompile=shader=>{
  shader.uniforms.focus=focus;
  shader.vertexShader='uniform vec3 focus;\n'+shader.vertexShader.replace('#include <project_vertex>',`
   vec3 base=instanceMatrix[3].xyz;
   vec3 toCam=cameraPosition-focus;
   float u=clamp(dot((base-focus).xz,toCam.xz)/max(.001,dot(toCam.xz,toCam.xz)),0.,1.);
   if(u>.015 && distance(base.xz,(focus+u*toCam).xz)<1.32 && (focus.y+u*toCam.y)<6.5)
    transformed*=.0;
   #include <project_vertex>`);
 };
 for(const o of d.trees){
  const x=o.x/20,z=o.y/20,t=o.kelo?3:o.koivu?2:(o.ft==='pine'||o.k===3)?1:0;
  const tall=t===0&&o.k===1;
  const key=Math.floor(x/16)+','+Math.floor(z/16)+','+(tall?4:t);
  if(!chunks.has(key))chunks.set(key,{t,tall,trees:[]});
  chunks.get(key).trees.push([x,z,o.ft==='big'?1.26:1]);
 }
 const groups=[],spruces=[];
 for(const {t,tall,trees} of chunks.values()){
  const a=new T.InstancedMesh(types[t],mat,trees.length);
  trees.forEach(([x,z,big],i)=>{
   const s=(.7+r()*.49)*big;
   matrix.position.set(x,0,z);matrix.rotation.y=r()*6.28;matrix.scale.set(s,s*(.93+r()*.24),s);matrix.updateMatrix();
   a.setMatrixAt(i,matrix.matrix);
   a.setColorAt(i,color.setRGB(.73+r()*.48,.74+r()*.41,.64+r()*.5));
  });
  a.computeBoundingBox();a.receiveShadow=true;scene.add(a);groups.push(a);
  if(tall)spruces.push(a);
 }
 function setSpruce(geo){
  for(const a of spruces){
   if(a.geometry===(geo||types[0]))continue;
   a.geometry=geo||types[0];
   a.computeBoundingBox();a.boundingSphere=null;
  }
 }
 const swept=new T.Box3(),fall=new T.Vector3(),offset=new T.Vector3();
 function cull(target,high,view,sun){
  focus.value.copy(target);
  if(view&&high){
   fall.subVectors(sun.target.position,sun.position);
   fall.divideScalar(-fall.y);
  }
  for(const a of groups){
   const box=a.boundingBox;
   if(!view){
    const dist=box.distanceToPoint(target);
    a.visible=dist<(high?40:29);
    a.castShadow=high&&dist<19;
    continue;
   }
   a.visible=view.intersectsBox(box);
   if(high&&!a.visible){
    // Myös ruudun ulkopuolinen puu voi varjostaa näkyvää maata.
    offset.copy(fall).multiplyScalar(box.max.y);
    swept.copy(box).translate(offset).union(box);
    a.visible=view.intersectsBox(swept);
   }
   a.castShadow=high&&a.visible;
  }
 }
 return {setSpruce,cull};
}
export function landscape(scene,d){
 ground(scene,d);
 const water=lake(scene,d),{cull,setSpruce}=forest(scene,d);
 const r=seeded(229),k=kit(),p=k.part,span=kit();
 // Lankut ja kaidepylväät.
 d.WO_G.forEach((t,i)=>{
  if(t!==6)return;
  const x=i%d.WO_GW,z=Math.floor(i/d.WO_GW);
  const deck=z===21&&x>=9&&x<15?span:k;
  for(let j=0;j<4;j++)deck.box(j%2?0xc58b53:0xb7744a,x+.125+j*.25,.061,z+.5,.235,.085,1);
  if(i%2)for(const side of [0,1])deck.part('log',0x65443e,x+.12,.19,z+side,.067,.4,.067);
 });
 const original=span.add(scene);
 let bridge;
 function setBridge(geo){
  if(geo&&!bridge){
   const boards=kit();
   for(let j=0;j<24;j++)boards.box(j%2?0xc78750:0xd9a164,-2.875+j*.25,.101,0,.236,.024,1.22);
   bridge=boards.add(scene,12,0,21.5);
   const rail=new T.Mesh(geo,bridge.material);
   rail.castShadow=rail.receiveShadow=true;bridge.add(rail);
  }
  original.visible=!geo;
  if(bridge)bridge.visible=!!geo;
 }
 const blocked=new Set(d.trees.map(o=>Math.floor(o.y/20)*d.WO_GW+Math.floor(o.x/20)));
 const places=[...d.PLACES,d.WO_K67S];
 d.WO_G.forEach((t,i)=>{
  const x=i%d.WO_GW+.5,z=Math.floor(i/d.WO_GW)+.5;
  if(t!==2||blocked.has(i)||places.some(o=>Math.abs(x-o.x/20)<2.6&&Math.abs(z-o.y/20)<2.6))return;
  p('leaf',r()>.5?0x788079:0x566a62,x,.17,z,.58,.29+r()*.39,.51,0,r()*5);
 });
 k.add(scene);
 // Matalat ruohotupsut ja kukat ryhmissä.
 const tufts=kit();
 for(let j=0;j<5;j++){
  const a=j*2.4;
  tufts.part('blade',j%2?0x79a73c:0x518747,Math.sin(a)*.11,.095,Math.cos(a)*.11,.05,.16+j*.016,.049,.4*Math.cos(a),0,-.45*Math.sin(a));
 }
 const flower=kit();
 for(let j=0;j<4;j++){
  const x=r()*.39,y=.12+r()*.19,z=r()*.38;
  flower.part('blade',0x4f893f,x,y/2,z,.046,y,.045);
  flower.part('leaf',j%2?0xffbe30:0xfff5dc,x,y,z,.077,.055,.077);
 }
 const flora=[],grassMat=new T.MeshLambertMaterial({vertexColors:true});
 for(const [model,n] of [[tufts,11000],[flower,1900]]){
  const batches=new Map(),geo=model.geo();
  for(let j=0;j<n;j++){
   const x=r()*d.WO_GW,z=r()*d.WO_GH;
   if(d.WO_G[Math.floor(z)*d.WO_GW+Math.floor(x)]!==0)continue;
   const key=Math.floor(x/15)+','+Math.floor(z/15);
   if(!batches.has(key))batches.set(key,[]);
   batches.get(key).push(new T.Matrix4().makeRotationY(r()*6).setPosition(x,0,z));
  }
  for(const list of batches.values()){
   const mesh=new T.InstancedMesh(geo,grassMat,list.length);
   list.forEach((m,i)=>mesh.setMatrixAt(i,m));mesh.computeBoundingBox();scene.add(mesh);flora.push(mesh);
  }
 }
 const frustum=new T.Frustum(),projection=new T.Matrix4();
 function update(t,day,target,high,camera,sun){
  const view=camera.isOrthographicCamera?
   frustum.setFromProjectionMatrix(projection.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse)):null;
  water.range.value.set(scene.fog.near,scene.fog.far);
  water.time.value=t;water.day.value=day;cull(target,high,view,sun);
  for(const m of flora){
   m.visible=view?view.intersectsBox(m.boundingBox):m.boundingBox.distanceToPoint(target)<(high?15:8);
  }
 }
 return {update,setBridge,setSpruce};
}
