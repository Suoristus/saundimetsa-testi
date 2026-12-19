import {ISO_YAW} from './iso.js';
export function controls(canvas,tap){
 const keys=new Set(),touches=new Map(),stick=document.getElementById('stick');
 const state={yaw:.48,pitch:.656,zoom:8.25,x:0,y:0};
 let active,span=0;
 const clamp=(n,min,max)=>Math.max(min,Math.min(max,n));
 function key(e){
  if(e.target.matches('select,input')||e.ctrlKey||e.altKey||e.metaKey)return;
  if(e.code.startsWith('Arrow'))e.preventDefault();
  keys.add(e.code);
 }
 window.addEventListener('keydown',key);
 window.addEventListener('keyup',e=>keys.delete(e.code));
 function rest(){
  active=null;state.x=state.y=0;stick.firstElementChild.style.transform='';
 }
 rest();
 window.addEventListener('blur',()=>{keys.clear();touches.clear();rest()});
 function joystick(e){
  if(e.pointerId!==active)return;
  const a=stick.getBoundingClientRect(),dx=e.clientX-a.left-a.width/2,dy=e.clientY-a.top-a.height/2;
  const f=Math.max(36,Math.hypot(dx,dy));
  state.x=dx/f;state.y=dy/f;
  stick.firstElementChild.style.transform='translate('+36*state.x+'px,'+36*state.y+'px)';
 }
 stick.onpointerdown=e=>{
  if(active!==null)return;
  active=e.pointerId;stick.setPointerCapture(active);joystick(e);
 };
 stick.onpointermove=joystick;
 stick.onlostpointercapture=e=>{if(e.pointerId===active)rest()};
 canvas.oncontextmenu=e=>e.preventDefault();
 canvas.addEventListener('wheel',e=>{
  e.preventDefault();state.zoom=clamp(state.zoom*Math.exp(e.deltaY*.0011),3.7,15);
 },{passive:false});
 function gap(){
  const [a,b]=touches.values();
  return Math.max(1,Math.hypot(a.x-b.x,a.y-b.y));
 }
 canvas.onpointerdown=e=>{
  if(e.button!==0&&e.button!==2)return;
  document.activeElement?.blur();
  canvas.setPointerCapture(e.pointerId);
  touches.set(e.pointerId,{x:e.clientX,y:e.clientY,drag:e.button===2,rotate:e.button===2||e.pointerType!=='mouse',movement:0});
  if(touches.size>=2){
   span=gap();for(const t of touches.values())t.drag=true;
  }
 };
 canvas.onpointermove=e=>{
  const t=touches.get(e.pointerId);if(!t)return;
  const dx=e.clientX-t.x,dy=e.clientY-t.y;t.x=e.clientX;t.y=e.clientY;
  t.movement+=Math.hypot(dx,dy);if(t.movement>6)t.drag=true;
  if(touches.size>=2){
   const next=gap();state.zoom=clamp(state.zoom*span/next,3.7,15);span=next;
  }else if(!state.fixed&&t.rotate&&t.drag){
   state.yaw-=dx*.006;state.pitch=clamp(state.pitch+dy*.004,.52,.92);
  }
 };
 canvas.onpointerup=e=>{
  const t=touches.get(e.pointerId);
  touches.delete(e.pointerId);
  if(t&&!t.drag)tap(e.clientX,e.clientY);
 };
 canvas.onlostpointercapture=e=>touches.delete(e.pointerId);
 const down=(a,b)=>Number(keys.has(a)||keys.has(b));
 state.motion=()=>{
  const x=state.x+down('KeyD','ArrowRight')-down('KeyA','ArrowLeft');
  const z=state.y+down('KeyS','ArrowDown')-down('KeyW','ArrowUp');
  const yaw=state.fixed?ISO_YAW:state.yaw,s=Math.sin(yaw),c=Math.cos(yaw);
  return {x:x*c+z*s,z:z*c-x*s,run:down('ShiftLeft','ShiftRight')};
 };
 return state;
}
