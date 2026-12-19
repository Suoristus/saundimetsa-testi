import * as T from './lib/three.module.js';

export function seeded(seed){
 return ()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
}
export const matte=new T.MeshLambertMaterial({vertexColors:true});
const primitives={
 blade:new T.ConeGeometry(1,1,4,1,true),
 box:new T.BoxGeometry(),stone:new T.DodecahedronGeometry(1),leaf:new T.IcosahedronGeometry(1),
 cone:new T.ConeGeometry(1,1,7),log:new T.CylinderGeometry(1,1,1,8),
 disc:new T.CylinderGeometry(1,1,1,20),round:new T.DodecahedronGeometry(1,1)
};
for(const [k,g] of Object.entries(primitives))if(g.index)primitives[k]=g.toNonIndexed();

// Kootaan eriväriset osat yhteen geometriaan.
export function kit(){
 const pos=[],rgb=[],v=new T.Vector3(),m=new T.Matrix4(),c=new T.Color(),up=new T.Vector3(0,1,0);
 function part(type,color,x,y,z,w,h,d,rx=0,ry=0,rz=0){
  const q=rx.isQuaternion?rx:new T.Quaternion().setFromEuler(new T.Euler(rx,ry,rz,'YXZ'));
  m.compose(new T.Vector3(x,y,z),q,new T.Vector3(w,h,d));
  const attr=primitives[type].attributes.position;
  c.set(color);
  for(let i=0;i<attr.count;i++){
   v.fromBufferAttribute(attr,i).applyMatrix4(m);
   pos.push(v.x,v.y,v.z);rgb.push(c.r,c.g,c.b);
  }
 }
 function beam(color,x,y,z,X,Y,Z,r){
  const dir=new T.Vector3(X-x,Y-y,Z-z);
  part('log',color,(x+X)/2,(y+Y)/2,(z+Z)/2,r,dir.length(),r,new T.Quaternion().setFromUnitVectors(up,dir.normalize()));
 }
 function geo(){
  const g=new T.BufferGeometry();
  g.setAttribute('position',new T.Float32BufferAttribute(pos,3));
  g.setAttribute('color',new T.Float32BufferAttribute(rgb,3));
  g.computeVertexNormals();
  return g;
 }
 function add(parent,x=0,y=0,z=0,mat=matte){
  const a=new T.Mesh(geo(),mat);
  a.position.set(x,y,z);a.castShadow=a.receiveShadow=true;parent.add(a);
  return a;
 }
 return {part,beam,geo,add,box:(...a)=>part('box',...a)};
}

export function musician(scene){
 const actor=new T.Group(),body=new T.Group(),arms=[],legs=[];
 scene.add(actor);actor.add(body);
 const k=kit(),p=k.part,b=k.box,skin=0xc88251,ink=0x272139,coat=0x20747b,trim=0x41aba2;
 // Huppari, reppu, kuulokkeet ja villapipo. Kasvot kohti +Z.
 p('stone',coat,0,.91,0,.33,.41,.235);
 p('log',0x195660,0,.7,0,.284,.11,.203);
 p('stone',trim,0,1.14,-.07,.35,.17,.266);
 p('stone',skin,0,1.42,.035,.28,.31,.277);
 p('stone',0x502d33,0,1.46,-.064,.3,.31,.26);
 for(const s of [-1,1]){
  b(ink,s*.1,1.43,.284,.043,.063,.029);
  b(ink,s*.105,1.506,.265,.083,.023,.04,0,0,s*.1);
  b(0xefaa82,s*.147,1.375,.254,.072,.032,.031);
  p('disc',ink,s*.291,1.44,.01,.144,.115,.144,0,0,Math.PI/2);
  p('disc',0xffbe4a,s*.351,1.44,.01,.085,.014,.085,0,0,Math.PI/2);
  k.beam(ink,s*.31,1.46,.01,s*.24,1.77,.01,.032);
  b(0x513741,s*.16,.99,-.181,.065,.5,.058);
  b(0xffde9b,s*.08,1.06,.21,.019,.16,.022);
 }
 b(0x964f42,0,1.317,.27,.078,.016,.018);
 p('round',0xf17729,0,1.66,0,.325,.215,.32);
 p('disc',0xff963a,0,1.59,0,.337,.108,.328);
 p('stone',0xffc954,0,1.89,0,.097,.094,.097);
 b(0xffe6a5,0,1.598,.324,.09,.078,.014);
 b(0x673645,0,.926,-.249,.435,.486,.201);
 b(0xb35434,0,.97,-.295,.402,.435,.18);
 b(0xf6a144,0,1.075,-.388,.418,.182,.06);
 b(0xe58432,0,.827,-.405,.335,.16,.059);
 b(0x623142,0,1.024,-.429,.064,.125,.02);
 b(0xffdc83,0,1.014,-.44,.048,.045,.01);
 k.add(body);
 for(const s of [-1,1]){
  const arm=kit(),leg=kit();
  arm.part('log',coat,0,-.17,0,.112,.38,.118);
  arm.part('log',trim,0,-.335,0,.118,.074,.122);
  arm.part('stone',skin,0,-.438,.021,.099,.128,.107);
  arms.push(arm.add(body,s*.305,1.107,0));
  leg.part('log',ink,0,-.253,0,.131,.537,.146);
  leg.part('log',0x525074,0,-.487,0,.135,.076,.148);
  leg.box(0x9e442a,0,-.582,.044,.232,.156,.35);
  leg.box(0xffdeb1,0,-.644,.049,.245,.064,.372);
  legs.push(leg.add(actor,s*.139,.678,0));
 }
 const original=actor.children.slice();
 const rigs=new Map();
 let phase=0,weight=0,rig;
 function setCharacter(create){
  if(create&&!rigs.has(create)){
   const next=create();
   rigs.set(create,next);actor.add(next.root);
  }
  if(rig)rig.root.visible=false;
  rig=rigs.get(create);
  if(rig)rig.root.visible=true;
  for(const part of original)part.visible=!create;
 }
 function setPart(name,visible){
  const part=rig?.root.getObjectByName(name);
  if(!part?.isMesh)return false;
  part.visible=visible;
  return true;
 }
 function release(create){
  const old=rigs.get(create);
  if(!old)return;
  if(rig===old)setCharacter(null);
  old.root.removeFromParent();
  const resources=new Set();
  old.root.traverse(m=>{
   if(m.isMesh)for(const r of [m.geometry,m.material,m.material.map,m.skeleton])if(r)resources.add(r);
  });
  for(const r of resources)r.dispose();
  rigs.delete(create);
 }
 return {actor,setCharacter,setPart,release,animate(t,dt,speed,heading,run){
  weight=T.MathUtils.damp(weight,speed>0?1:0,16,dt);
  phase+=speed*dt*3.48;
  actor.rotation.y+=Math.atan2(Math.sin(heading-actor.rotation.y),Math.cos(heading-actor.rotation.y))*(1-Math.exp(-15*dt));
  if(rig?.root.visible){rig.update(dt,speed,run);return}
  body.position.y=.016*Math.sin(t*2.7)+weight*.063*Math.abs(Math.sin(phase));
  body.rotation.y=weight*.11*Math.sin(phase);
  for(let i=0;i<2;i++){
   const s=i*2-1,wave=weight*Math.sin(phase)*s;
   legs[i].rotation.x=wave*.64;
   arms[i].rotation.x=-wave*.58-.09;
   arms[i].rotation.z=s*(.11+.034*Math.sin(t*2));
  }
 }};
}
