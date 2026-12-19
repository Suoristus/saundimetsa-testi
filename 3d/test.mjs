// node proto3d/test.mjs – kartta, kulmat, kosketus ja hiiri ilman selainta.
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {navigation} from './nav.js';
import {controls} from './input.js';
import {Vector3} from './lib/three.module.js';
import {isoCamera} from './iso.js';

// Sama pikselipaikka kuin pääpelin woIsoX/woIsoY + woCam, ilman pyöristystä.
const iso=isoCamera(),origin=new Vector3(21,0,20.6);
for(const [w,h,mobile,scale] of [[800,520,false,1],[1280,720,false,1.1],[390,844,true,390/500],[844,390,true,390/416]]){
 iso.resize(w,h,mobile);
 for(const zoom of [1,1.5]){
  iso.follow(origin,zoom);
  for(const [x,z] of [[0,0],[1,0],[0,1],[-3,4],[8,-6]]){
   const point=new Vector3(origin.x+x,0,origin.z+z).project(iso.camera);
   assert.ok(Math.abs((point.x+1)*w/2-(w*.5+(x-z)*20*scale*zoom))<1e-6);
   assert.ok(Math.abs((1-point.y)*h/2-(h*.54+(x+z)*10*scale*zoom))<1e-6);
  }
 }
}

const d=JSON.parse(readFileSync(new URL('./data/kyla.json',import.meta.url)));
assert.equal(d.cellPx,20);
assert.equal(d.WO_G.length,d.WO_GW*d.WO_GH);
assert.ok(d.WO_G.every(t=>Number.isInteger(t)&&t>=0&&t<=6));
assert.ok(d.trees.length>2000&&d.trees.some(t=>t.koivu)&&d.trees.some(t=>t.kelo));
assert.ok(d.WO_PATHS.every(p=>p.length>=5&&p.length%2===1&&p.every(Number.isFinite)));
assert.ok(d.WO_POI.every(p=>p.id&&Number.isFinite(p.x+p.y)));
assert.ok(d.WO_LAKE.length&&d.WO_BROOK.length>3);
const nav=navigation(d);
for(const o of d.trees)assert.equal(nav.at(o.x/20,o.y/20),2);
const home={x:21,z:20.6},stone=d.WO_K67S;
assert.equal(nav.at(stone.x/20,stone.y/20),2);
assert.ok(!nav.free(-.1,10)&&!nav.free(d.WO_GW,1));
const targets=[[10,21.5],[21,17.4],[29,27],[53,18],[stone.x/20,stone.y/20+5.3],[14,72.5],[135,10],[21.5,63]];
for(const [x,z] of targets){
 const route=nav.path(home,x,z);
 assert.deepEqual(route.at(-1),{x,z});
 let a=home;
 for(const b of route){
  assert.ok(nav.clear(a,b));
  const count=Math.ceil(Math.hypot(b.x-a.x,b.z-a.z)*100);
  for(let i=1;i<=count;i++)assert.ok(nav.free(a.x+(b.x-a.x)*i/count,a.z+(b.z-a.z)*i/count));
  a=b;
 }
}
const corner=navigation({WO_GW:2,WO_GH:2,WO_G:[0,2,5,0]});
assert.deepEqual(corner.path({x:.5,z:.5},1.5,1.5),[]);
assert.equal(corner.clear({x:.5,z:.5},{x:1.5,z:1.5}),false);

const handlers={},stub={addEventListener:(name,fn)=>handlers[name]=fn,setPointerCapture(){}};
const stick={...stub,firstElementChild:{style:{}},getBoundingClientRect:()=>({left:0,top:0,width:112,height:112})};
globalThis.document={getElementById:()=>stick};
globalThis.window=stub;
const canvas={...stub},taps=[],input=controls(canvas,(x,y)=>taps.push([x,y]));
const evt=(pointerId,clientX,clientY,button=0,pointerType='touch')=>({pointerId,clientX,clientY,button,pointerType});
input.yaw=0;
stick.onpointerdown(evt(1,56,20));
assert.equal(input.motion().z,-1);
canvas.onpointerdown(evt(2,200,30));
canvas.onpointermove(evt(2,160,40));
assert.ok(input.yaw>0&&input.motion().x<0);
const before=input.zoom;
canvas.onpointerdown(evt(3,260,40));
canvas.onpointermove(evt(3,360,40));
assert.equal(input.zoom,before/2);
canvas.onpointerup(evt(3,360,40));canvas.onpointerup(evt(2,160,40));
stick.onlostpointercapture(evt(1,56,20));
assert.equal(input.motion().z,0);
const yaw=input.yaw;
canvas.onpointerdown(evt(4,120,100,2,'mouse'));
canvas.onpointermove(evt(4,220,100,2,'mouse'));canvas.onpointerup(evt(4,220,100,2,'mouse'));
assert.ok(input.yaw<yaw);
canvas.onpointerdown(evt(5,20,20));canvas.onpointerup(evt(5,20,20));
assert.deepEqual(taps,[[20,20]]);
input.fixed=true;
stick.onpointerdown(evt(6,56,20));
canvas.onpointerdown(evt(7,150,40));
canvas.onpointermove(evt(7,100,30));
assert.ok(Math.abs(input.motion().x+Math.SQRT1_2)<1e-6&&Math.abs(input.motion().z+Math.SQRT1_2)<1e-6);
assert.equal(input.yaw,yaw-.6);
console.log('PROTO3D OK – '+targets.length+' reittiä, '+d.trees.length+' puuta, ohjaus ja eleet');
