import * as T from './lib/three.module.js';

// Polut ja mallikohtaiset sovitukset kuuluvat näkymälle, eivät pelitilaan.
export const catalog={
 spruce:{file:'nature/kenney_kuusi_korkea.glb',build:spruce},
 bridge:{file:'props/silta_puu.glb',build:bridge},
 lamp:{file:'props/lyhty_piha.glb',build:lamp},
 character:{file:'characters/hahmo_pohja.glb',build:character}
};

export async function decodeGLB(buffer){
 const {GLTFLoader}=await import('./lib/GLTFLoader.js');
 const header=new DataView(buffer);
 if(header.getUint32(0,true)!==0x46546c67||header.getUint32(4,true)!==2||
    header.getUint32(8,true)!==buffer.byteLength)throw Error('Virheellinen GLB');
 const data=JSON.parse(new TextDecoder().decode(new Uint8Array(buffer,20,header.getUint32(12,true))));
 if([...data.images||[],...data.buffers||[]].some(o=>o.uri))throw Error('Ulkoisia tiedostoja, pakkaa ne GLB:hen');
 const model=await new GLTFLoader().parseAsync(buffer,'');
 model.scene.updateMatrixWorld(true);
 let meshes=0;
 model.scene.traverse(m=>{
  if(!m.isMesh)return;
  meshes++;
  if(!m.geometry.attributes.position?.count)throw Error('Tyhjä geometria');
  if(m.material?.map&&!m.geometry.attributes.uv)throw Error('UV puuttuu');
 });
 const bounds=new T.Box3().setFromObject(model.scene,true);
 if(!meshes||!Number.isFinite(bounds.min.y)||!(bounds.max.y>bounds.min.y))throw Error('Mallin mitat puuttuvat');
 return model;
}

async function load(id){
 const spec=catalog[id],url=new URL('./assets/'+spec.file,import.meta.url);
 const res=await fetch(url,{signal:AbortSignal.timeout(10000)});
 if(!res.ok)throw Error('HTTP '+res.status);
 return spec.build(await decodeGLB(await res.arrayBuffer()));
}

// Sama keskeneräinen lataus palvelee kaikkia kutsujia. Virheen voi yrittää uudelleen.
export function modelCache(read=load){
 const pending=new Map();
 return id=>{
  if(!pending.has(id))pending.set(id,Promise.resolve().then(()=>read(id)).catch(err=>{
   pending.delete(id);
   console.warn('GLB / '+id,err.message);
   return null;
  }));
  return pending.get(id);
 };
}

// Yhdistä tasaväriset osat, jotta yksi puuryhmä vaatii vain yhden piirtokutsun.
function colored(scene,tint){
 const pos=[],rgb=[],v=new T.Vector3(),c=new T.Color();
 scene.traverse(m=>{
  if(!m.isMesh)return;
  const g=m.geometry,a=g.attributes.position;
  if(m.isSkinnedMesh||m.material.map||Array.isArray(m.material))throw Error('Odotettiin tasaväristä mallia');
  for(let i=0;i<(g.index?.count??a.count);i++){
   v.fromBufferAttribute(a,g.index?g.index.getX(i):i).applyMatrix4(m.matrixWorld);
   c.copy(m.material.color);
   tint(v,c,m.material.name);
   pos.push(v.x,v.y,v.z);rgb.push(c.r,c.g,c.b);
  }
 });
 const g=new T.BufferGeometry();
 g.setAttribute('position',new T.Float32BufferAttribute(pos,3));
 g.setAttribute('color',new T.Float32BufferAttribute(rgb,3));
 g.computeVertexNormals();
 return g;
}

function spruce({scene}){
 const top=new T.Color(0x75b765);
 return colored(scene,(p,c,name)=>{
  p.y=(p.y+.05)*3.36;p.x*=4.65;p.z*=4.65;
  if(name==='woodBarkDark')c.set(0x714934);
  else c.set(0x185442).lerp(top,T.MathUtils.smoothstep(p.y,1.9,5.25)*.8);
 });
}

function bridge({scene}){
 // Kansi samalle korkeudelle kuin ruudun 6 lankut. Levennä keskiosaa, säästä pylväät.
 return colored(scene,(p,c,name)=>{
  p.x=Math.sign(p.x)*(Math.min(Math.abs(p.x),.8)*3.45+Math.max(0,Math.abs(p.x)-.8));
  p.z*=.57;p.y=(p.y-.42)*1.48+.106;
  c.set(name==='stone'?0xd6a164:name==='wood'?0x9e5933:0x613528);
 });
}

function lamp({scene}){
 const m=scene.getObjectByName('lightpost-single');
 if(!m?.material?.map)throw Error('Lyhdyn värikartta puuttuu');
 const geo=m.geometry.clone().applyMatrix4(m.matrixWorld).translate(0,0,.2531);
 const mat=new T.MeshLambertMaterial({map:m.material.map});
 // Lyhdyn keltainen lasi saa oman yöhehkun muun paletin säilyessä mattana.
 const glow={value:0};
 mat.onBeforeCompile=shader=>{
  shader.uniforms.lampGlow=glow;
  shader.fragmentShader='uniform float lampGlow;\n'+shader.fragmentShader.replace('#include <emissivemap_fragment>',`
   #include <emissivemap_fragment>
   if(abs(vMapUv.x-.78)<.018)totalEmissiveRadiance+=vec3(1.,.51,.12)*lampGlow;`);
 };
 return {geo,mat,glow};
}

async function character({scene,animations}){
 const {clone}=await import('./lib/SkeletonUtils.js');
 const clips=Object.fromEntries(animations.map(c=>[c.name,c]));
 if(!clips.idle||!clips.walk)throw Error('Lepo tai kävely puuttuu');
 scene.traverse(m=>{
  if(!m.isMesh)return;
  if(!m.material.map)throw Error('Hahmon värikartta puuttuu');
  m.castShadow=m.receiveShadow=true;
 });
 return ()=>{
  const root=new T.Group(),model=clone(scene);
  model.updateMatrixWorld(true);
  // Luuston origo voi olla kaukana kenkien alapuolella.
  const box=new T.Box3().setFromObject(model,true);
  root.scale.setScalar(1.9/(box.max.y-box.min.y));
  model.position.y-=box.min.y;root.add(model);
  const mixer=new T.AnimationMixer(model);
  let current;
  function update(dt,speed,run=false){
   const clip=speed<.05?clips.idle:run&&clips.sprint?clips.sprint:clips.walk;
   const next=mixer.clipAction(clip);
   if(current!==next){
    current?.fadeOut(.15);
    next.reset().play();
    if(current)next.fadeIn(.15);
    current=next;
   }
   next.timeScale=speed<.05?1:T.MathUtils.clamp(speed/(clip===clips.sprint?5.2:3.1),.55,1.5);
   mixer.update(dt);
  }
  update(0,0);
  return {root,update};
 };
}
