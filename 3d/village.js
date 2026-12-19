import * as T from './lib/three.module.js';
import {kit,seeded} from './shapes.js';

function sign(scene,name,x,y,z,width,color,ink){
 const canvas=document.createElement('canvas');
 canvas.width=512;canvas.height=96;
 const ctx=canvas.getContext('2d');
 ctx.fillStyle=color;ctx.fillRect(0,0,512,96);
 ctx.fillStyle=ink;ctx.font='bold 72px system-ui';ctx.textAlign='center';ctx.textBaseline='middle';
 ctx.fillText(name,256,43,478);
 const map=new T.CanvasTexture(canvas);map.colorSpace=T.SRGBColorSpace;
 const face=new T.Mesh(new T.PlaneGeometry(width,width*96/512),new T.MeshBasicMaterial({map}));
 face.position.set(x,y,z);scene.add(face);
}

export function village(scene,d){
 const r=seeded(912),walls=[],stops=[],bulbs=kit(),lamps=[],pools=[];
 const lightMat=new T.MeshBasicMaterial({vertexColors:true});
 const white=0xffeed0,wood=0x613830,slate=0x243849,brass=0xffb335;
 for(const o of d.PLACES){
  const home=o.id==='home',shop=o.id==='siwa',bar=o.id==='bar';
  const x=o.x/20,z=Math.round(o.y/20);
  const k=kit(),b=k.box,p=k.part;
  const wall=home?0xae3827:shop?0xf9eac5:0x326062,frame=shop?0x17569c:white;
  if(!home&&!shop&&!bar){
   // Muiden paikkojen esteet merkitään kivijalalla ja viitalla.
   b(0x817772,0,.16,0,3.98,.32,1.98);
   b(wood,0,.92,0,.13,1.5,.12);
   b(0xe4b267,0,1.45,0,1.26,.33,.13);
   k.add(scene,x,0,z);
   stops.push({...o,x,z,h:1.75});
   continue;
  }
  walls.push(new T.Box3(new T.Vector3(x-2.1,0,z-1.12),new T.Vector3(x+2.1,shop?3:2.6,z+1.12)));
  const h=shop?2.97:3.71;
  if(!shop)walls.push(new T.Box3(new T.Vector3(x-2.1,0,z-.95),new T.Vector3(x+2.1,4.2,z+.95)));
  stops.push({...o,x,z,h:h+.1});
  b(0x665759,0,.15,0,4,.3,2);
  b(wall,0,1.36,0,3.96,2.32,1.96);
  for(let i=0;i<22;i++)b(home?0xce4830:shop?0xeeddb9:0x417574,-1.89+i*.18,1.36,0,.028,2.27,1.996);
  for(const s of [-1,1]){
   for(const a of [-1,1])b(frame,s*1.94,1.37,a*.947,.132,2.32,.154);
   b(frame,0,.29,s*.995,3.97,.115,.071);
   b(frame,s*1.98,1.31,0,.07,1.07,.95);
   bulbs.box(0xffedbf,x+s*2.02,1.31,z,.04,.89,.76);
   b(wood,s*2.046,1.31,0,.043,1,.056);
   for(const side of [-1,1]){
    const a=shop?1.31:1.25,w=shop?1.17:.95;
    b(frame,s*a,1.38,side*1.009,w,1.12,.084);
    bulbs.box(0xffedb5,x+s*a,1.38,z+side*1.061,w-.154,.964,.033);
    b(wood,s*a,1.38,side*1.082,.054,1,.046);
    b(wood,s*a,1.51,side*1.082,w-.1,.057,.044);
    b(frame,s*a,.817,side*1.052,w+.086,.1,.152);
   }
   if(!shop){
    b(wood,s*1.25,.737,1.105,1,.19,.236);
    for(let i=0;i<11;i++){
     const a=s*1.25+r()*.9-.45;
     p('leaf',0x568139,a,.865,1.156,.116,.094,.108);
     p('leaf',i%3?0xffbe40:0xff7080,a,.94+r()*.071,1.155,.054,.074,.054);
    }
   }
  }
  b(frame,0,1.14,1.012,.937,2.1,.111);
  b(shop?0x2868af:bar?0x902d2c:0x19515b,0,1.084,1.086,.764,1.969,.07);
  bulbs.box(0xffd690,x,1.563,z+1.13,.507,.638,.022);
  b(wood,0,1.533,1.16,.54,.046,.03);
  p('stone',brass,.261,.988,1.157,.054,.054,.067);
  b(0x846052,0,.081,1.2,1.155,.16,.508);
  if(shop){
   b(0x204a98,0,2.524,0,4.27,.598,2.43);
   b(0x317fc4,0,2.867,0,4.34,.102,2.5);
   b(white,0,2.226,0,4.29,.072,2.46);
   sign(scene,'Siwa2000',x,2.537,z+1.219,2.54,'#214f9e','#ffffff');
   for(let i=0;i<16;i++)b(i%2?white:0x1870bd,(i-7.5)*.255,2.103,1.291,.255,.077,.6,.22);
  }else{
   // Harjakatto ja otsalaudat.
   const roof=bar?0x71333e:0x243b4d;
   for(let i=0;i<12;i++)b(wall,0,2.49+i*.09,0,3.96,.102,2-i*.161);
   for(const s of [-1,1]){
    b(roof,0,3.01,s*.647,4.5,.147,1.853,s*.786);
    for(let j=0;j<=16;j++)b(bar?0x973b41:0x385265,-2.16+j*.27,3.071,s*.704,.036,.034,1.83,s*.786);
    for(const a of [-1,1])b(white,a*2.242,2.996,s*.671,.102,.194,1.925,s*.786);
    b(white,0,2.339,s*1.339,4.55,.137,.089);
   }
   b(roof,0,3.72,0,4.58,.133,.18);
   b(0x8c4c40,1.214,3.548,-.346,.436,1.146,.422);
   for(let i=0;i<5;i++)b(0xd38c69,1.214,3.426+.132*i,-.346,.445,.023,.427);
   b(slate,1.214,4.113,-.346,.548,.164,.55);
   if(bar){
    b(0x442034,0,2.667,1.174,2.84,.6,.157);
    sign(scene,'Kantabaari',x,2.68,z+1.259,2.81,'#552337','#ffc061');
    for(let i=0;i<=12;i++)bulbs.part('leaf',i%2?0xff5679:brass,x-1.8+i*.3,2.13+.16*(i-6)**2/36,z+1.402,.066,.085,.066);
   }
  }
  // Pihan katajat, päivänkakkarat ja kivet.
  for(const side of [-1,1])for(let i=0;i<19;i++){
   const a=side*(2.27+r()*1.23),l=r()*2.2-1.19,m=.19+r()*.4;
   p('leaf',i%2?0x508946:0x709a3d,a,.19,l,m,m*1.15,m);
   if(i%3)p('leaf',i%2?0xffc149:0xfff3bd,a,.2+m,l,.078,.073,.079);
  }
  k.add(scene,x,0,z);
 }
 const stone=d.WO_K67S,X=stone.x/20,Z=stone.y/20;
 const rock=kit();
 rock.part('round',0x807d80,0,-.183,0,2.43,1.166,2.39);
 rock.part('stone',0x545365,0,1.17,0,.646,.38,.511);
 rock.part('stone',0x6a6770,.11,2.98,0,2.31,2.135,1.916,.11,.4,.21);
 rock.part('stone',0x77904a,-.17,4.663,-.24,1.41,.379,1.267,.1,.4,.22);
 rock.add(scene,X,0,Z);
 walls.push(new T.Box3(new T.Vector3(X-2,0,Z-2),new T.Vector3(X+2,5.08,Z+2)));
 stops.push({id:'stone',nimi:'Kummakivi',x:X,z:Z,h:5.25});
 const poles=kit(),lanterns=kit();
 const glow=document.createElement('canvas');glow.width=glow.height=64;
 const g=glow.getContext('2d'),f=g.createRadialGradient(32,32,0,32,32,32);
 f.addColorStop(0,'#ffb553');f.addColorStop(.4,'#ffae5377');f.addColorStop(1,'#ff9b4200');
 g.fillStyle=f;g.fillRect(0,0,64,64);
 const halo=new T.SpriteMaterial({map:new T.CanvasTexture(glow),transparent:true,depthWrite:false,blending:T.AdditiveBlending});
 const pool=new T.MeshBasicMaterial({map:halo.map,transparent:true,depthWrite:false,blending:T.AdditiveBlending});
 for(const [x,z] of [[17.35,20.56],[25.4,22.56],[34.6,20.54],[43.53,22.58],[49.83,20.56],[56.63,20.59],[66,22.63],[77,20.6],[30.87,26.86]]){
  poles.part('log',0x503b38,x,1.4,z,.084,2.8,.084);
  poles.part('log',slate,x,.26,z,.132,.52,.132);
  poles.box(slate,x,2.824,z,.409,.084,.409);
  lanterns.box(0xffe6a3,x,3.03,z,.324,.366,.324);
  poles.part('cone',slate,x,3.35,z,.387,.298,.387);
  const sprite=new T.Sprite(halo);sprite.scale.setScalar(2.4);sprite.position.set(x,3.03,z);scene.add(sprite);
  const spot=new T.Mesh(new T.PlaneGeometry(5.9,5.9),pool);spot.rotation.x=-Math.PI/2;spot.position.set(x,.04,z);scene.add(spot);
  lamps.push(sprite);pools.push(spot);
 }
 const original=poles.add(scene),glass=lanterns.add(scene,0,0,0,lightMat);
 glass.castShadow=false;
 let fixtures,emission;
 function setLamp(model){
  if(model&&!fixtures){
   fixtures=new T.InstancedMesh(model.geo,model.mat,lamps.length);
   fixtures.castShadow=fixtures.receiveShadow=true;
   lamps.forEach((s,i)=>{
    const {x,z}=pools[i].position;
    fixtures.setMatrixAt(i,new T.Matrix4().makeRotationY(z<21.5?0:Math.PI).setPosition(x,0,z));
   });
   emission=model.glow;scene.add(fixtures);
  }
  original.visible=glass.visible=!model;
  if(fixtures)fixtures.visible=!!model;
  lamps.forEach((s,i)=>{
   const z=pools[i].position.z;
   s.position.y=model?2.02:3.03;
   s.position.z=z+(model?(z<21.5?.5:-.5):0);
  });
 }
 const panes=bulbs.add(scene,0,0,0,lightMat);panes.castShadow=false;
 const windowDay=new T.Color(0x8bbfcd);
 return {walls,stops,setLamp,light(day){
  panes.material.color.set(0xffb454).lerp(windowDay,day);
  if(emission)emission.value=1-day;
  halo.opacity=1-day;pool.opacity=.67*(1-day);
  for(const a of [...lamps,...pools])a.visible=day<.97;
 }};
}
