// K63 – yhteinen sisätila. Sijainnit ovat kuvan pikseleitä, liike ja maskit vain muistissa.
const ST2_ROOMS=/** @type {Record<string,any>} */({
 valtaus:{im:'toimisto_pohja',w:KP_VT_W,h:KP_VT_H,rle:KP_VT_FL,fl:[[62,150]],F:KP_VT_F,extra:KP_VT_X,NP:KP_VT_NP,
  HS:KP_VT_HS.map(h=>({...h,t:h.n,fn:KP_VT_ACT[h.id]})),exit:{x:62,y:153},p:KPV,sc:.4,city:true,
  title:'🏢 '+LL('Vallattu toimisto · Pasila','Occupied office · Pasila'),light:{draw:kpVtLight},deco:kpVtDeco,occ:kpVtOcc}
});
let st2Id='valtaus';
function st2Enter(id){
 const r=ST2_ROOMS[id];if(!r||(!r.rle&&!kpImg(r.im)))return false;
 if(r.inside&&(!SI||SI.id!==id)){sisaEnter(id);return true}
 if(r.inside)SI.st2=true;else if(!r.rle)SI=null;
 st2Id=id;const [x,y]=r.fl[0];
 Object.assign(r.p,{x,y,tx:null,ty:null,path:null,pi:0,dir:5,str:0,walk:false,auto:null,near:null});
 for(const k in KEYS)KEYS[k]=0;
 dlg=null;renderDlg();setScreen(r.rle?'valtaus':r.inside?'inside':'sisatila');
 return true
}
// Rajaa täyttö mitattuihin lattia-alueisiin, ettei samanvärinen seinä tai pöytä vuoda mukaan.
function st2Floor(r,F){
 const w=r.w,h=r.h,zone=new Uint8Array(w*h),q=[];
 for(const a of r.floor)for(let y=0;y<h;y++){
  const xs=[];for(let i=0,j=a.length-2;i<a.length;j=i,i+=2){
   if((a[i+1]>y)!==(a[j+1]>y))xs.push(a[i]+(a[j]-a[i])*(y-a[i+1])/(a[j+1]-a[i+1]))}
  xs.sort((a,b)=>a-b);for(let i=0;i<xs.length;i+=2)zone.fill(1,y*w+Math.ceil(xs[i]),y*w+Math.ceil(xs[i+1]))}
 const im=kpImg(r.im);let data=null;
 if(im)try{const c=document.createElement('canvas');c.width=w;c.height=h;const g=c.getContext('2d');g.drawImage(im,0,0);const d=g.getImageData(0,0,w,h).data;if(d.length===4*w*h)data=d}catch(e){}
 // Läpinäkyvä tausta ja lattiaa tummemmat ääriviivat katkaisevat täytön. Matot voivat olla erivärisiä.
 const tone=i=>data[4*i]+data[4*i+1]+data[4*i+2];
 const min=data?Math.min(70,...r.fl.map(([x,y])=>tone(y*w+x)*.28)):0;
 function add(i){if(!zone[i]||F[i]||(data&&(data[i*4+3]<128||tone(i)<min)))return;F[i]=1;q.push(i)}
 for(const [x,y] of r.fl)add(y*w+x);
 for(let i=0;i<q.length;i++){const j=q[i];add(j-1);add(j+1);add(j-w);add(j+w)}
}
function st2Mask(id){const r=ST2_ROOMS[id];if(r.mask)return r.mask;const W=r.w,H=r.h,F=new Uint8Array(W*H),M=new Uint8Array(W*H);
 if(r.rle)r.rle.split(',').forEach((row,y)=>{let x=0,v=0;for(const k of row.split('.')){for(let i=0;i<+k&&x<W;i++)F[y*W+x++]=v;v^=1}});
 else st2Floor(r,F);
 const f=(x,y)=>x>=0&&y>=0&&x<W&&y<H&&F[y*W+x];
 for(let y=0;y<H;y++)for(let x=0;x<W;x++)M[y*W+x]=f(x,y)&&f(x+2,y)&&f(x-2,y)&&f(x,y+2)&&f(x,y-2)?1:0; // 2 px marginaali seiniin
 for(const o of r.F){const a=o.rx||15,b=o.ry||7;for(let y=-b;y<=b;y++)for(let x=-a;x<=a;x++)if((x*x)/(a*a)+(y*y)/(b*b)<=1){const X=o.x+x,Y=o.y+y;if(X>=0&&Y>=0&&X<W&&Y<H)M[Y*W+X]=0}
 }return r.mask={F,M}}
function st2Free(id,x,y){const r=ST2_ROOMS[id],m=st2Mask(id),X=Math.round(x),Y=Math.round(y);return X>=0&&Y>=0&&X<r.w&&Y<r.h&&!!m.M[Y*r.w+X]}
// Reitinhaku 3 px ruudukossa (BFS, 8 suuntaa)
function st2Path(id,x0,y0,x1,y1){const r=ST2_ROOMS[id],C=3,gw=Math.ceil(r.w/C),gh=Math.ceil(r.h/C),ok=(i,j)=>i>=0&&j>=0&&i<gw&&j<gh&&st2Free(id,i*C+1,j*C+1);
 let ti=Math.floor(x1/C),tj=Math.floor(y1/C);if(!ok(ti,tj)){let b=null,bd=1e9;for(let dj=-8;dj<=8;dj++)for(let di=-8;di<=8;di++)if(ok(ti+di,tj+dj)&&di*di+dj*dj<bd){bd=di*di+dj*dj;b=[ti+di,tj+dj]}if(!b)return[];[ti,tj]=b}
 const si=Math.floor(x0/C),sj=Math.floor(y0/C),from=new Int32Array(gw*gh).fill(-1),s=sj*gw+si,t=tj*gw+ti;from[s]=s;const q=[s];
 for(let h=0;h<q.length;h++){const c=q[h];if(c===t)break;const ci=c%gw,cj=(c/gw)|0;
  for(let dj=-1;dj<=1;dj++)for(let di=-1;di<=1;di++){if(!di&&!dj)continue;const i=ci+di,j=cj+dj,n=j*gw+i;if(!ok(i,j)||from[n]>=0||(di&&dj&&(!ok(ci+di,cj)||!ok(ci,cj+dj))))continue;from[n]=c;q.push(n)}}
 if(from[t]<0)return[];const out=[];for(let k=t;k!==s;k=from[k])out.push([(k%gw)*C+1,((k/gw)|0)*C+1]);out.reverse();if(st2Free(id,x1,y1)&&out.length)out[out.length-1]=[x1,y1];
 const los=(a,b)=>{const L=Math.hypot(b[0]-a[0],b[1]-a[1]);for(let d=0;d<L;d+=1){const x=a[0]+(b[0]-a[0])*d/L,y=a[1]+(b[1]-a[1])*d/L;if(!st2Free(id,x,y)||!st2Free(id,x+1.5,y)||!st2Free(id,x-1.5,y)||!st2Free(id,x,y+1.5)||!st2Free(id,x,y-1.5))return false}return true};
 const sm=[];let cur=[x0,y0];for(let i=0;i<out.length;i++){if(i+1<out.length&&los(cur,out[i+1]))continue;sm.push(out[i]);cur=out[i]}return sm}
// Kuten steer(), mutta kohde saavutetaan 1,5 px:n päässä (kuvan pikselit ovat pieniä)
function st2Steer(o){let x=0,y=0;if(KEYS.ArrowLeft||KEYS.a)x--;if(KEYS.ArrowRight||KEYS.d)x++;if(KEYS.ArrowUp||KEYS.w)y--;if(KEYS.ArrowDown||KEYS.s)y++;
 if(x||y){o.tx=null;o.auto=null;o.path=null}else if(o.tx!=null){const dx=o.tx-o.x,dy=o.ty-o.y,d=Math.hypot(dx,dy);if(d<1.5)o.tx=null;else{x=dx/d;y=dy/d}}
 const l=Math.hypot(x,y);return l?[x/l,y/l]:[0,0]}
function st2Near(id){const r=ST2_ROOMS[id];let b=null,bd=16;for(const h of r.HS){const d=Math.hypot(h.x-r.p.x,h.y-r.p.y);if(d<bd){bd=d;b=h}}return b}
function st2Upd(id,dt){const r=ST2_ROOMS[id];if(r.city&&!KP){try{setScreen('world')}catch(e){}return}if(kpToastT>0)kpToastT-=dt;try{woDay=(woDay+dt/240)%1}catch(e){}
 const p=r.p;if(p.path){if(p.tx==null)p.path=null;else{while(p.pi<p.path.length-1&&Math.hypot(p.path[p.pi][0]-p.x,p.path[p.pi][1]-p.y)<3)p.pi++;p.tx=p.path[p.pi][0];p.ty=p.path[p.pi][1]}}
 let v=st2Steer(p);const sp=r.rle?62:43,ox=p.x,oy=p.y,dx=v[0]*sp*dt,dy=v[1]*sp*dt*(p.tx==null?.6:1);if(dx||dy)for(const r of[0,.5,-.5,1,-1,1.5,-1.5]){const c=Math.cos(r),n=Math.sin(r),X=p.x+dx*c-dy*n,Y=p.y+dx*n+dy*c;if(st2Free(id,X,Y)){p.x=X;p.y=Y;break}} // liuku seinää pitkin
 const d=Math.hypot(p.x-ox,p.y-oy);p.walk=d>.001;if(p.walk){p.str=(p.str+d/24)%1;const ex=p.x-ox,ey=p.y-oy;try{p.dir=woIsoTurn8(ey+ex/2,ey-ex/2,p.dir)}catch(e){}}
 else if(p.tx!=null&&!(v[0]||v[1]))p.tx=null;
 if(p.path&&p.pi>=p.path.length-1&&(p.tx==null||Math.hypot(p.tx-p.x,p.ty-p.y)<2)){p.tx=null;p.path=null}
 if(p.auto&&p.tx==null){const a=p.auto;p.auto=null;if(Math.hypot(a.x-p.x,a.y-p.y)<16){a.fn()}}
 p.near=st2Near(id);if(r.city)try{kpAmbSync()}catch(e){}}
function st2View(id){const r=ST2_ROOMS[id];const k=r.rle?Math.max(1.4,Math.min(3.2,VH/165)):Math.max(1.4,Math.min(4,VH/(r.h-16),VW/r.w)),w=r.w*k,h=r.h*k,c=(n,L,m)=>L<=n?Math.round((n-L)/2):Math.round(Math.max(n-L,Math.min(0,n/2-m*k)));return{k,ox:c(VW,w,r.p.x),oy:c(VH,h,r.p.y-20)}} // kamera seuraa hahmoa
function st2Npc(id){const r=ST2_ROOMS[id];if(!r.people){const looks=[];try{for(const n of WO_NPC)if(n.L)looks.push(n.L)}catch(e){}r.people=r.NP.map((o,i)=>Object.assign({L:looks.length?looks[(i*7+(r.rle?3:id.charCodeAt(0)+id.charCodeAt(1)*3))%looks.length]:null,dr:kpVtNpcDr,sc:r.sc,ph:i*1.7},o))}return r.people}
function drawSisatila(id=st2Id){const r=ST2_ROOMS[id],g=cx,t=time,V=st2View(id),k=V.k;g.setTransform(VZ,0,0,VZ,0,0);g.imageSmoothingEnabled=false;g.fillStyle='#120e1c';g.fillRect(0,0,VW,VH);
 const im=kpImg(r.im),P=(x,y)=>[V.ox+x*k,V.oy+y*k];
 if(im)g.drawImage(im,V.ox,V.oy,r.w*k,r.h*k);else{const m=st2Mask(id);g.fillStyle='#6a4a32';for(let y=0;y<r.h;y+=2)for(let x=0;x<r.w;x+=2)if(m.F[y*r.w+x])g.fillRect(V.ox+x*k,V.oy+y*k,2*k,2*k)}
 if(im&&r.signs)st2Signs(g,r,P,k);
 if(r.deco)r.deco(g,P,k,t);
 const E=[...r.F,...(r.extra||[]),...st2Npc(id),r.p].sort((a,b)=>a.y-b.y),p=r.p;
 for(const e of E){const singing=e===p&&id==='bar'&&SI&&SI.sg;
  const[X,Y]=singing?P(167,108):P(e.x,e.y);
  if(e.dr){e.dr(g,X,Y,k,t,e);continue}
  if(e===p){const s=k*r.sc;if(typeof pxGuy!=='function'||!pxGuy(g,X,Y,'player',singing?0:p.dir,s,singing?t*2:p.walk?p.str:null)){g.fillStyle='#7dff6a';g.fillRect(X-4,Y-24*k*.3,8,24*k*.3)}continue}
  if(!e.im)continue;const fi=kpImg(e.im);if(fi){const w=fi.naturalWidth*e.sc*k,h=fi.naturalHeight*e.sc*k;g.drawImage(fi,Math.round(X-w/2),Math.round(Y-h*.72),Math.round(w),Math.round(h))}}
 if(im&&r.occ){const oc=r.occ(im,p.y);if(oc)g.drawImage(oc,V.ox,V.oy,r.w*k,r.h*k)}
 if(r.light.draw)r.light.draw(g,P,k,t);else st2Light(r,g,P,k,t);
 if(!r.rle)st2Hints(g,r,P,k);
 if(p.tx!=null&&p.path&&p.path.length){const e=p.path[p.path.length-1],[X,Y]=P(e[0],e[1]);g.strokeStyle='rgba(125,255,106,.7)';g.lineWidth=2;g.beginPath();g.ellipse(X,Y,6+Math.sin(t*6)*1.5,3,0,0,7);g.stroke()}
 g.font='700 11px system-ui,sans-serif';g.textAlign='center';g.textBaseline='middle';
 if(p.near){const lift=(r.rle?25:55*r.sc)*k,[X,Y]=P(p.near.x,p.near.y),s='[E] '+p.near.t,w=g.measureText(s).width+12;g.fillStyle='rgba(21,16,31,.9)';g.fillRect(Math.round(X-w/2),Math.round(Y-lift-9),Math.round(w),18);g.fillStyle='#7dff6a';g.fillText(s,X,Y-lift)}
 try{const nk=woNight();if(nk>.02){g.fillStyle='rgba(12,14,56,'+(nk*.3).toFixed(3)+')';g.fillRect(0,0,VW,VH)}}catch(e){}
 g.textAlign='left';g.font='700 12px system-ui,sans-serif';const hn=r.title,hw=g.measureText(hn).width+14;g.fillStyle='rgba(21,16,31,.82)';g.fillRect(8,8,hw,20);g.fillStyle='#ffd84a';g.fillText(hn,15,18);
 if(kpToastT>0){g.globalAlpha=Math.min(1,kpToastT);g.font='700 15px system-ui,sans-serif';g.textAlign='center';const w=g.measureText(kpToastS).width+24;g.fillStyle='rgba(21,16,31,.88)';g.fillRect(VW/2-w/2,VH*.12-14,w,28);g.fillStyle='#ffd84a';g.fillText(kpToastS,VW/2,VH*.12);g.globalAlpha=1}
 g.setTransform(1,0,0,1,0,0)}

function st2Light(r,g,P,k,t){if(!g.createRadialGradient)return;
 g.save();g.globalCompositeOperation='lighter';
 for(const [x,y,size] of r.light.points){const [u,v]=P(x,y),rad=size*k,gr=g.createRadialGradient(u,v,0,u,v,rad);
  gr.addColorStop(0,r.light.color);gr.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=gr;g.fillRect(u-rad,v-rad,2*rad,2*rad)}
 g.restore()}
function st2Act(id,h){if(!h||dlg)return;const p=ST2_ROOMS[id].p;p.tx=p.auto=p.path=null;h.fn()}
function st2Pointer(id,x,y){
 const r=ST2_ROOMS[id],V=st2View(id),u=(x/VZ-V.ox)/V.k,v=(y/VZ-V.oy)/V.k,p=r.p;
 let auto=null,bd=14;for(const h of r.HS){const d=Math.hypot(h.x-u,h.y-(v+8));if(d<bd){bd=d;auto=h}}
 if(auto&&Math.hypot(p.x-auto.x,p.y-auto.y)<12)return st2Act(id,auto);
 const path=st2Path(id,p.x,p.y,auto?auto.x:u,auto?auto.y:v);if(!path.length)return;
 p.path=path;p.pi=0;p.tx=path[0][0];p.ty=path[0][1];p.auto=auto}

// Valmiiksi kalustetut huoneet. Sama valikko on käytettävissä myös ilman taustakuvaa.
function st2Room(id,r){
 r.p={};if(r.inside)r.title=SI_IN[id].n;r.sc=r.sc||.74;
 const [x,y]=r.fl[0];r.exit={x,y};
 r.F=r.F.map(([x,y,rx,ry])=>({x,y,rx,ry}));
 r.NP=r.NP.map(([x,y,d,m])=>({x,y,d,m}));
 r.HS=r.HS.map(([key,x,y,t,fn])=>({id:key,x,y,t,fn:typeof fn==='function'?fn:()=>st2Group(id,t,fn)}));
 r.HS.push({id:'ovi',x,y,t:r.commune&&id!==ST2_COMMUNE?LL('Olohuoneeseen','To the living room'):LL('Ulos','Exit'),fn:()=>st2Exit(id)});
 ST2_ROOMS[id]=r;kpImg(r.im)
}
function st2Exit(id){const r=ST2_ROOMS[id];if(r.inside)return sisaExit();
 if(r.commune){
  if(id!==ST2_COMMUNE&&st2CommuneEnter())return;
  return setScreen(KP?'kaupunki':'world')
 }
 setScreen(r.city?'kaupunki':'world')}
function st2Group(id,title,keys){
 const spots=SI_IN[id].spots(),a=keys.map(i=>spots[i]).filter(Boolean);
 if(!a.length)return;if(a.length===1)return siAct(a[0]);
 openDlg({title,text:LL('Mitä teet?','What will you do?'),opts:[...a.map(h=>({t:h.e+' '+h.n,fn:()=>siAct(h)})),CLOSE]})}
// Kyltit peitetään ennen hahmoja. Pidä alkuperäiset kuvat koskemattomina.
function st2Signs(g,r,P,k){
 for(const [x,y,w,h,dy,bg,fg,label] of r.signs||[]){
  const [u,v]=P(x,y);g.save();g.translate(u,v);g.transform(k,k*dy/w,0,k,0,0);
  g.fillStyle=bg;g.fillRect(0,0,w,h);g.fillStyle=fg;
  if(label){g.textAlign='center';g.textBaseline='middle';g.font='900 12px system-ui';g.translate(w/2,h/2);g.scale((w-3)/g.measureText(label).width,h/17);g.fillText(label,0,0)}
  else for(let i=0;i<5;i++){const b=h*[.22,.42,.64,.34,.5][i];g.fillRect(w*(.18+i*.14),(h-b)/2,w*.085,b)}
  g.restore()}}
function st2Hints(g,r,P,k){
 g.save();g.font='bold 11px system-ui';g.textAlign='center';g.textBaseline='middle';
 for(const h of r.HS){
  if(r.p.near===h)continue;
  const [x,y]=P(h.x,h.y-8),exit=h.id==='ovi';
  g.fillStyle='#20162ee6';g.beginPath();g.arc(x,y,8,0,7);g.fill();
  g.fillStyle=exit?'#ffcd68':'#a2ffe5';g.fillText(exit?'↗':'◆',x,y)}
 g.restore()}

// Valikkoryhmät viittaavat SI_IN[id].spots()-luetteloon. Uloskäynti käsitellään erikseen.
st2Room('siwa',{im:'sisa_siwa2000',inside:true,w:234,h:230,sc:.77,
 fl:[[112,152],[48,123],[155,135]],
 floor:[[20,120,51,100,51,136,68,140,96,109,96,85,155,105,182,113,188,149,164,166,86,159,61,149,49,139],
  [33,125,44,119,63,140,80,144,72,151,48,140],[49,133,88,103,112,97,128,100,128,126,91,150,78,152],[123,144,157,110,165,114,169,152,138,164,112,155]],
 F:[[92,130,9,13],[108,116,10,14],[133,137,13,16],[149,121,8,13],[171,131,8,10]],
 NP:[[37,123,1],[160,137,2]],
 HS:[['kassa',162,151,LL('Kassa','Checkout'),()=>swShop()],['ruoka',76,142,LL('Ruokahylly','Food shelf'),[0,2,3]],
  ['lotto',43,118,LL('Lotto ja ilmoitukset','Lotto and notices'),[4,8]],['juomat',107,97,LL('Juomat ja pantit','Drinks and returns'),[1,5,11]],
  ['jono',154,109,LL('Kassajono','Checkout queue'),[7,10]]],
 light:{color:'rgba(155,215,255,.18)',points:[[81,67,48],[189,82,55]]},
 signs:[[28,153,29,14,14,'#174197','#c6efff','Siwa2000'],[187,177,27,13,-19,'#174197','#c6efff','Siwa2000'],[201,75,26,13,6,'#eee0ce','#1454a0'],
  [99,172,15,9,0,'#eee0ce','#1454a0'],[116,43,39,12,11,'#194298','#a0e0fc'],[158,57,23,10,6,'#efd4ab','#794736'],
  [51,60,21,14,-10,'#154b9d','#ffdf57'],[18,80,26,8,-14,'#87512e','#ffdf57']]});
st2Room('bar',{im:'sisa_kantabaari',inside:true,w:234,h:230,
 fl:[[34,167],[137,125]],
 floor:[[15,166,33,157,54,164,121,126,129,117,150,109,171,116,171,136,142,150,113,151,80,172,66,188]],
 F:[[65,161,5,3],[100,143,6,3],[153,140,5,3]],
 NP:[[78,158,3],[148,130,0,1],[118,146,2]],
 HS:[['tiski',89,150,LL('Tuija (tiski)','Tuija (bar)'),()=>siBarMenu()],['lava',158,120,LL('Karaokelava','Karaoke stage'),[6,1]],
  ['jukeboksi',132,122,LL('Jukeboksi','Jukebox'),[3,5]],['ilmoitukset',61,174,LL('Ilmoitustaulu','Notice board'),()=>st2Group('bar',LL('Ilmoitustaulu','Notice board'),siLiekkiOn()?[2,9,10]:[2,8,9])],
  ['poyta',124,142,LL('Nurkkapöytä','Corner table'),()=>{const a=SI_BAR.spots();st2Group('bar',a[4].n,siLiekkiOn()?[4,8]:[4])}]],
 light:{color:'rgba(255,136,45,.24)',points:[[72,105,54],[174,145,34],[135,89,29]]},
 signs:[[154,53,36,10,3,'#642746','#ffd57e']]});
st2Room('kirkko',{im:'sisa_kirkko',inside:true,w:244,h:230,sc:.65,
 fl:[[64,190],[165,125]],
 floor:[[48,187,78,180,158,119,189,111,211,119,173,136,99,194,81,201],
  [95,117,154,96,196,114,176,131,135,125,120,132],[80,182,87,198,134,182,125,160]],
 F:[[118,125,6,3],[180,126,6,3],[102,189,6,3]],
 NP:[[129,117,0],[183,119,1]],
 HS:[['alttari',169,117,LL('Alttari','Altar'),[0,2,6]],['urut',108,118,LL('Urut','Organ'),[3]],
  ['ikkuna',146,108,LL('Värilasi-ikkuna','Stained glass'),[5,1]],['penkki',120,155,LL('Penkki','Pew'),[4,9]],
  ['kissa',103,179,LL('Kirkon kissa','Church cat'),[7]]],
 light:{color:'rgba(112,164,255,.23)',points:[[117,92,54],[176,116,62]]}});
st2Room('jooga',{im:'sisa_jooga',inside:true,w:229,h:220,
 fl:[[75,181],[169,147]],
 floor:[[28,163,75,142,120,111,145,105,209,138,108,192,60,180]],
 F:[[113,128,16,7],[135,124,10,6],[170,126,9,4]],
 NP:[[51,159,1],[165,137,0]],
 HS:[['matto',109,168,LL('Oma matto','Your mat'),[1]],['opettaja',136,140,LL('Ohjaaja','Teacher'),[0,3]],
  ['tee',68,153,LL('Teepiste','Tea corner'),[4,5]],['kulho',100,141,LL('Laulukulho','Singing bowl'),[6,8]],
  ['gongi',185,141,LL('Gongi','Gong'),[2]]],
 light:{color:'rgba(174,100,255,.22)',points:[[122,100,67],[66,154,40]]},
 signs:[[29,102,34,15,-17,'#eed298','#7f4089']]});

SCREENS.sisatila={
 help:LL('Liiku nuolilla, WASD tai napauttamalla · E / välilyönti valitsee · Esc vie ulos','Move with arrows, WASD or tap · E / space to use · Esc to leave'),
 upd(dt){st2Upd(st2Id,Math.min(dt,.1))},draw(){drawSisatila()},
 key(k){if(k!=='Escape')return false;st2Exit(st2Id);return true},
 interact(){if(!dlg)st2Act(st2Id,st2Near(st2Id))},pointer(x,y){if(!dlg)st2Pointer(st2Id,x,y)}
};
on('load',()=>{if(String(screen)==='sisatila')setScreen('world')});
// Ensitapaaminen ja viikoittainen käynti kulkevat aina vanhan valikon kautta.
function st2Joro(fn){const j=jrS();if(!j.met||j.last!==S.week||j.vst>=3&&!j.vstSeen)return CA_MENU.joro();fn()}
function st2Mohi(fn){
 CA_MENU.mohi();const opts=dlg&&dlg.opts,i=opts?opts.findIndex(o=>o.fn===fn):-1;
 if(i>0){opts.unshift(opts.splice(i,1)[0]);renderDlg()}}
st2Room('mohi',{im:'sisa_mohikaani',w:220,h:220,title:LL('🪶 Mohikaanin mökki','🪶 Mohikaani’s cabin'),
 fl:[[57,174],[135,143]],
 floor:[[30,165,73,144,99,128,121,131,136,135,174,144,182,168,132,198,62,182],
  [46,166,68,146,101,142,90,170]],
 F:[[103,163,26,10],[126,167,11,6]],
 NP:[[80,148,1],[148,152,0]],
 HS:[['kahvi',76,172,LL('Kahvipöytä','Coffee table'),()=>CA_MENU.mohi()],
  ['takka',95,140,LL('Skenen historiaa','Scene history'),()=>st2Mohi(hmStory)],
  ['tuliaiset',124,144,LL('Tuliaiset','Gifts'),()=>st2Mohi(hmGifts)]],
 light:{color:'rgba(255,132,49,.24)',points:[[82,118,48],[106,155,24]]}});
st2Room('joro',{im:'sisa_joro_labra',w:233,h:220,title:LL('🎛️ Jörön labra','🎛️ Jörö’s lab')/*nimi*/,
 fl:[[34,172],[144,128]],
 floor:[[16,168,34,161,53,167,119,132,141,118,178,132,181,137,215,147,180,167,153,181,96,208],
  [41,167,75,151,108,151,114,186,87,199]],
 F:[[139,157,31,15],[107,181,11,8],[170,160,11,13]],
 NP:[[76,186,3],[165,135,0]],
 HS:[['joro',62,169,'Jörö'/*nimi*/,()=>CA_MENU.joro()],
  ['vst',98,148,LL('VST-labra','VST lab'),()=>st2Joro(jrVstMenu)],
  ['viinit',192,148,LL('Viininmaistelu','Wine tasting'),()=>st2Joro(()=>jrWineMenu(0))]],
 light:{color:'rgba(252,182,86,.19)',points:[[137,146,43],[85,103,34]]},
 signs:[[46,68,32,14,-17,'#e7a569','#834324','Jörön labra'/*nimi*/],[188,52,30,11,6,'#efca8a','#892f49']]});
st2Room('otakko',{im:'sisa_otakko_toisen',w:220,h:220,city:true,title:'🍻 Otakko toisen'/*nimi*/,
 fl:[[82,150],[122,117]],
 floor:[[67,147,99,134,109,113,135,104,144,117,131,133,173,149,180,162,147,184,100,163],
  [81,144,122,126,150,146,133,173,95,160]],
 F:[[109,157,14,9],[149,168,8,4]],
 NP:[[114,122,1],[154,150,2]],
 HS:[['tiski',103,136,LL('Baari ja keikat','Bar and gigs'),()=>kpOtakko()],
  ['archie',127,115,'Archie',()=>KP_CH.archie()],['sirke',136,151,'Sirke',()=>KP_CH.sirke()]],
 light:{color:'rgba(255,95,142,.2)',points:[[65,99,53],[144,107,48],[161,148,24]]},
 signs:[[67,60,20,7,-10,'#262342','#82b0db'],[158,42,21,34,9,'#301739','#ee52af'],[187,56,18,31,8,'#385780','#c8d8df']]});
st2Room('matka',{im:'sisa_matkatoimisto',w:224,h:220,title:LL('✈ Matkatoimisto','✈ Travel agency'),
 fl:[[37,153],[110,147]],
 floor:[[13,154,42,139,84,149,125,134,177,145,143,183,117,182]],
 F:[[125,159,13,7],[147,166,8,6]],
 NP:[[60,156,3],[160,146,0]],
 HS:[['tiski',85,154,LL('Matkat ja keikat','Travel and gigs'),()=>CA_MENU.matka()],
  ['lafkat',118,143,LL('Ulkomaiset lafkat','Foreign labels'),()=>ulMenu(()=>placeMenu('matka'))],
  ['stadi',154,148,'Stadi · Kallio',()=>caStadi('matka')]],
 light:{color:'rgba(145,216,255,.2)',points:[[41,103,58],[139,112,38]]},
 signs:[[85,44,44,17,10,'#f8e6c6','#2c5689'],[148,78,21,10,3,'#31639d','#cce6ff'],[173,65,21,8,5,'#ffecb6','#e66f40'],[198,70,19,10,4,'#ffedcb','#854a25']]});

// K64 – kommuunin olohuone yhdistää muut huoneet.
const ST2_COMMUNE='kommuuni_olohuone';
const ST2_COMMUNE_ROOMS=[
 ['kommuuni_keittio',LL('Keittiö','Kitchen')],
 ['kommuuni_huone',LL('Oma huone','Your room')],
 ['kommuuni_studio',LL('Kellaristudio','Basement studio')],
 ['kommuuni_parveke',LL('Parveke','Balcony')],
 ['kommuuni_katto',LL('Kattoterassi','Roof terrace')]
];
function st2CommuneEnter(id=ST2_COMMUNE){
 if(!S||!caStadiKey()||S.sick>0||S.tour)return false;
 return st2Enter(id)
}
function st2CommuneDoors(){
 openDlg({title:LL('Rappukäytävä','Stairwell'),opts:[
  ...ST2_COMMUNE_ROOMS.map(([id,t])=>({t,dis:!kpImg(ST2_ROOMS[id].im),fn:()=>st2CommuneEnter(id)})),CLOSE
 ]})
}
function st2CommuneVisit(){
 caStadi(KP?'kaupunki':'home',true)
}
function st2CommuneStudio(){
 const go=()=>{setScreen('studio')};
 if(S.energy<30)return kpFlavor(LL('Kellaristudio','Basement studio'),LL('Biisin tekemiseen tarvitset 30 energiaa.','You need 30 energy to make a track.'));
 if(!caWkGuard(go))go()
}
function st2CommuneRest(){
 const rest=caWk('rest',()=>{S.energy=cl(S.energy+30+10*S.homeLv);caStress(-18);S.insp=cl(S.insp+5)});
 openDlg({title:LL('Oma huone','Your room'),opts:[{t:LL('Lepää viikko','Rest for a week'),fn:rest},CLOSE]})
}
function st2CommuneMoment(id,title,lines){
 const random=seeded(S.week*71+id.length*11);
 const line=lines[Math.floor(random()*lines.length)];
 kpWeekly(id,title,line,LL('Jää hetkeksi seuraan','Stay a while'),'insp',4)
}
st2Room(ST2_COMMUNE,{im:'kommuuni_olohuone_levyhylly',w:150,h:150,sc:.56,commune:true,
 title:LL('Kommuunin olohuone','Commune living room'),fl:[[58,124]],
 floor:[[20,110,46,105,66,100,103,103,131,112,97,135,75,140,38,127]],
 F:[[76,117,15,7]],NP:[[102,111,3],[41,116,1]],
 HS:[['levyt',115,115,LL('Levyhylly','Record shelf'),disco],
  ['rappu',99,126,LL('Muut huoneet','Other rooms'),st2CommuneDoors],
  ['sohva',41,112,LL('Kommuunin asiat','Commune activities'),st2CommuneVisit]],
 light:{color:'rgba(255,154,65,.2)',points:[[35,39,39],[98,90,35]]}});
st2Room('kommuuni_keittio',{im:'kommuuni_keittio',w:154,h:150,sc:.52,commune:true,
 title:LL('Yhteiskeittiö','Shared kitchen'),fl:[[47,116]],
 floor:[[18,108,38,94,58,98,89,101,119,94,132,107,99,126,84,135,59,126]],
 F:[[64,113,13,7]],NP:[[96,119,0],[34,105,1]],
 HS:[['poyta',88,108,LL('Keittiön pöytä','Kitchen table'),()=>st2CommuneMoment('kom_keittio',LL('Yhteiskeittiö','Shared kitchen'),[
  LL('Kuuntelette vedenkeittimen viimeistä suhahdusta. Siitä saisi hyvän hi-hatin.','You listen to the kettle hiss. It would make a good hi-hat.'),
  LL('Pöydällä kiertää vanha kasetti, johon joku on piirtänyt bassolinjan.','An old cassette makes the rounds. Someone has drawn a bassline on it.')
 ])]],light:{color:'rgba(255,195,108,.2)',points:[[66,81,42]]}});
st2Room('kommuuni_huone',{im:'kommuuni_pelaajan_huone',w:153,h:150,sc:.53,commune:true,
 title:LL('Oma huone','Your room'),fl:[[53,116]],
 floor:[[20,102,40,90,65,101,91,105,129,111,91,134,69,137,43,123]],
 F:[[97,107,12,5]],NP:[],HS:[['lepo',79,119,LL('Lepo','Rest'),st2CommuneRest]],
 light:{color:'rgba(218,139,255,.19)',points:[[124,88,44]]}});
st2Room('kommuuni_studio',{im:'kommuuni_kellaristudio',w:160,h:160,sc:.53,commune:true,
 title:LL('Kellarin suomisaundistudio','Basement suomisaundi studio'),fl:[[59,125]],
 floor:[[22,116,47,105,84,107,116,108,137,120,88,142,54,136]],
 F:[[87,110,13,5]],NP:[],HS:[['studio',108,116,LL('Avaa kellaristudio','Open the basement studio'),st2CommuneStudio]],
 light:{color:'rgba(132,103,255,.21)',points:[[103,62,54]]},
 signs:[[36,43,29,13,-8,'#2d2248','#d0b1ad']]});
st2Room('kommuuni_parveke',{im:'kommuuni_parveke',w:140,h:140,sc:.47,commune:true,
 title:LL('Parveke','Balcony'),fl:[[57,96]],
 floor:[[28,89,52,81,93,76,108,89,93,104,67,108]],
 F:[[56,86,8,3]],NP:[],HS:[['maisema',85,94,LL('Katso Kalliota','Look out over Kallio'),()=>kpFlavor(LL('Parveke','Balcony'),
  LL('Ratikan kello kuuluu sisäpihan yli. Parvekkeen laatikoissa tuoksuu minttu.','A tram bell rings beyond the courtyard. Mint grows in the balcony planters.'))]],
 light:{color:'rgba(255,190,130,.18)',points:[[65,53,39]]},
 signs:[[65,40,16,11,3,'#e1c59f','#645381']]});
st2Room('kommuuni_katto',{im:'kommuuni_kattoterassi',w:180,h:180,sc:.53,commune:true,
 title:LL('Kattoterassi','Roof terrace'),fl:[[64,123]],
 floor:[[22,111,53,100,72,94,101,93,144,106,131,124,101,142,64,136]],
 F:[[83,113,14,7]],NP:[[111,110,2],[49,115,1]],
 HS:[['ilma',114,123,LL('Istu hetkeksi','Sit for a while'),()=>st2CommuneMoment('kom_katto',LL('Kattoterassi','Roof terrace'),[
  LL('Kattojen välistä kuuluu kahdeksan tahdin bassolenkki. Joku muu hioo samaa kohtaa kuin sinä.','An eight-bar bass loop drifts over the rooftops. Someone else is polishing the same part you are.'),
  LL('Sammuvat ikkunat muodostavat rytmin. Naputat sen muistiin.','Windows going dark form a rhythm. You tap it down before you forget.')
 ])]],light:{color:'rgba(222,143,255,.19)',points:[[56,67,45],[117,85,41]]}});
