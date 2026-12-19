// Yksi solu on metri. Reitti ja käsiohjaus käyttävät samaa törmäysrajaa.
export function moveSpeed(tile,run=false){
 return (run?5.2:3.9)*(tile===1||tile===6?1.14:1);
}
export function navigation({WO_G:G,WO_GW:w,WO_GH:h}){
 const at=(x,z)=>x<0||x>=w||z<0||z>=h?2:G[Math.floor(z)*w+Math.floor(x)];
 const open=t=>t!==2&&t!==3&&t!==5;
 const free=(x,z)=>open(at(x-.19,z-.19))&&open(at(x+.19,z-.19))&&open(at(x-.19,z+.19))&&open(at(x+.19,z+.19));
 const center=i=>({x:i%w+.5,z:Math.floor(i/w)+.5});
 function nearest(x,z,radius=4){
  let best=null,dist=Infinity;
  for(let b=Math.floor(z)-radius;b<=Math.floor(z)+radius;b++)
   for(let a=Math.floor(x)-radius;a<=Math.floor(x)+radius;a++){
    const d=(a+.5-x)**2+(b+.5-z)**2;
    if(d<dist&&open(at(a,b))){best=b*w+a;dist=d}
   }
  return best;
 }
 // Tarkista jokainen ylitetty ruuturaja. Näin vino oikaisu ei leikkaa esteen kulmaa.
 function clear(a,b){
  if(!free(b.x,b.z))return false;
  const dx=b.x-a.x,dz=b.z-a.z;
  for(const axis of ['x','z']){
   const delta=b[axis]-a[axis];
   if(!delta)continue;
   const sign=Math.sign(delta),start=a[axis]+sign*.19,end=start+delta;
   for(let i=Math.floor(start);i!==Math.floor(end);i+=sign){
    const t=Math.min(1,(i+(sign>0?1:0)-start)/delta+1e-8);
    if(!free(a.x+dx*t,a.z+dz*t))return false;
   }
  }
  return true;
 }
 function path(start,x,z){
  const from=nearest(start.x,start.z,0),to=nearest(x,z,2);
  if(from===null||to===null)return [];
  const prev=new Int32Array(G.length).fill(-1),cost=new Float32Array(G.length).fill(Infinity);
  const target=center(to),heap=[];
  // A* ja minimikeko. Teitä suositaan kuten kylässä.
  function push(i,g,p){
   const b=center(i),d=g+Math.hypot(b.x-target.x,b.z-target.z);
   cost[i]=g;prev[i]=p;
   let k=heap.length;
   while(k>0&&heap[(k-1)>>1].d>d){heap[k]=heap[(k-1)>>1];k=(k-1)>>1}
   heap[k]={i,d};
  }
  push(from,0,from);
  while(heap.length){
   const {i}=heap[0],last=heap.pop();
   if(heap.length){
    let k=0;
    while(2*k+1<heap.length){
     let j=2*k+1;
     if(j+1<heap.length&&heap[j+1].d<heap[j].d)j++;
     if(heap[j].d>=last.d)break;
     heap[k]=heap[j];k=j;
    }
    heap[k]=last;
   }
   if(i===to){
    const steps=[free(x,z)?{x,z}:target];
    for(let n=i;n!==from;n=prev[n])steps.push(center(n));
    steps.push(center(from));
    const out=[];
    let a=start;
    for(let k=steps.length-1;k>=0;k--){
     while(k>0&&clear(a,steps[k-1]))k--;
     a=steps[k];out.push(a);
    }
    return out;
   }
   const a=center(i);
   for(let u=-1;u<=1;u++)for(let v=-1;v<=1;v++){
    const t=at(a.x+u,a.z+v);
    if(!open(t)||(u&&v&&(!open(at(a.x+u,a.z))||!open(at(a.x,a.z+v)))))continue;
    const j=i+u+v*w,g=cost[i]+(u&&v?Math.SQRT2:1)*(t===1||t===6?1:t===4?1.55:1.28);
    if(g+.0001<cost[j])push(j,g,i);
   }
  }
  return [];
 }
 return {at,free,nearest,center,path,clear};
}
