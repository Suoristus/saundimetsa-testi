// node proto3d/test-shadows.mjs
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import * as T from './lib/three.module.js';
import {isoCamera,shadowFit} from './iso.js';
import {landscape} from './land.js';

// Maastotekstuuria ei piirretä tässä testissä.
const noop=()=>{};
globalThis.document={createElement:()=>({getContext:()=>({
 scale:noop,fillRect:noop,beginPath:noop,ellipse:noop,fill:noop,lineTo:noop,stroke:noop
})})};
const d=JSON.parse(readFileSync(new URL('./data/kyla.json',import.meta.url)));
const scene=new T.Scene(),sun=new T.DirectionalLight();
scene.fog=new T.Fog(0xffffff);
sun.shadow.mapSize.set(1024,1024);
const land=landscape(scene,d),fit=shadowFit(),iso=isoCamera(),camera=iso.camera;
const target=new T.Vector3(85,.106,60);
const groups=scene.children.filter(m=>m.isInstancedMesh);
const point=new T.Vector3(),v=new T.Vector3();
let count=0,edge=false;
for(const [w,h,mobile] of [[1280,720,false],[390,844,true],[3840,2160,false],[844,390,true]]){
 iso.resize(w,h,mobile);
 for(const zoom of [10/15,1,10/3.7]){
  iso.follow(target,zoom);
  iso.fog(scene.fog,true);
  const view=new T.Frustum().setFromProjectionMatrix(new T.Matrix4().multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse));
  const ray=new T.Raycaster();
  for(const direction of [new T.Vector3(22,8,10),new T.Vector3(0,28,10),new T.Vector3(-22,8,10)]){
   sun.target.position.copy(target);
   sun.position.copy(target).add(direction);
   fit(camera,sun);
   sun.updateMatrixWorld();sun.target.updateMatrixWorld();sun.shadow.updateMatrices(sun);
   const light=sun.shadow.getFrustum();
   for(const x of [-1,1])for(const y of [-1,1]){
    ray.setFromCamera({x,y},camera);
    for(const altitude of [0,10]){
     ray.ray.at((altitude-ray.ray.origin.y)/ray.ray.direction.y,point);
     assert.ok(Math.abs(v.copy(point).project(camera).z)<1);
     assert.ok(light.containsPoint(point));
     assert.ok(light.containsPoint(point.addScaledVector(direction,(10-altitude)/direction.y)));
     count++;
    }
   }
   land.update(0,1,target,true,camera,sun);
   for(const m of groups){
    const box=m.boundingBox;
    if(view.intersectsBox(box)){
     assert.ok(m.visible);
     if(m.receiveShadow)assert.ok(m.castShadow);
     else if(box.distanceToPoint(target)>15)edge=true;
    }
    if(!m.receiveShadow||m.castShadow)continue;
    // Piilossa olevan ryhmän varjo ei saa osua kuvaan.
    box.getCenter(point);
    point.addScaledVector(direction,-point.y/direction.y);
    assert.ok(!view.containsPoint(point));
   }
  }
  land.update(0,1,target,false,camera,sun);
  for(const m of groups){
   assert.ok(!m.castShadow);
   assert.equal(m.visible,view.intersectsBox(m.boundingBox));
  }
 }
}
assert.ok(edge);
const free=new T.PerspectiveCamera();
fit(free,sun);
assert.equal(sun.shadow.camera.right,13);
assert.equal(sun.shadow.camera.far,65);
console.log('VARJOT OK – '+count+' kulmapistettä, puuston ja aluskasvillisuuden näkyvyys, molemmat laadut');
