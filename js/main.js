'use strict';
let pdn=null;
uc.addEventListener('pointerdown',e=>{
initAudio();
if(mode==='play')return;
pdn={x:e.clientX,y:e.clientY,mv:false,reg:null,s0:0};
for(const r of scr)if(inR(e.clientX,e.clientY,r)){pdn.reg=r;pdn.s0=sc[r.id]||0;}
try{uc.setPointerCapture(e.pointerId);}catch(x){}
});
uc.addEventListener('pointermove',e=>{
if(!pdn)return;
const dy=e.clientY-pdn.y;
if(Math.abs(dy)>9)pdn.mv=true;
if(pdn.mv&&pdn.reg){navFollow=false;sc[pdn.reg.id]=clamp(pdn.s0-dy,0,pdn.reg.mx);}
});
uc.addEventListener('pointerup',e=>{if(!pdn)return;const d=pdn;pdn=null;if(!d.mv)fire(e.clientX,e.clientY);});
uc.addEventListener('pointercancel',()=>{pdn=null;});
uc.addEventListener('wheel',e=>{
for(const r of scr)if(inR(e.clientX,e.clientY,r)){navFollow=false;sc[r.id]=clamp((sc[r.id]||0)+e.deltaY,0,r.mx);e.preventDefault();return;}
},{passive:false});
window.addEventListener('keydown',e=>{
const k=KM[e.code];if(!k)return;
e.preventDefault();initAudio();
if(e.repeat)return;
press(k);
});
window.addEventListener('keyup',e=>{const k=KM[e.code];if(!k)return;e.preventDefault();release(k);});
window.addEventListener('blur',()=>{for(const k in held)held[k]=false;});
document.addEventListener('visibilitychange',()=>{if(document.hidden&&mode==='play')openMenu();if(AC){if(document.hidden)AC.suspend();else AC.resume();}});
document.querySelectorAll('[data-k]').forEach(b=>{
const k=b.dataset.k;
b.addEventListener('pointerdown',e=>{e.preventDefault();initAudio();try{b.setPointerCapture(e.pointerId);}catch(x){}press(k);b.classList.add('on');});
const up=e=>{e.preventDefault();release(k);b.classList.remove('on');};
b.addEventListener('pointerup',up);b.addEventListener('pointercancel',up);b.addEventListener('lostpointercapture',up);
b.addEventListener('contextmenu',e=>e.preventDefault());
});
document.addEventListener('contextmenu',e=>e.preventDefault());
if((window.matchMedia&&matchMedia('(pointer:coarse)').matches)||'ontouchstart' in window)document.body.classList.add('touch');
window.addEventListener('touchstart',()=>document.body.classList.add('touch'),{once:true,passive:true});
const joy=document.getElementById('joy'),knob=joy.firstElementChild,pad=document.getElementById('pad');
let jid=-1;
joy.addEventListener('pointerdown',e=>{e.preventDefault();initAudio();jid=e.pointerId;try{joy.setPointerCapture(e.pointerId);}catch(x){}joyMove(e);});
joy.addEventListener('pointermove',e=>{if(e.pointerId===jid)joyMove(e);});
const jend=e=>{if(e.pointerId!==jid)return;jid=-1;knob.style.transform='';for(const k of['left','right','up','down'])release(k);};
joy.addEventListener('pointerup',jend);
joy.addEventListener('pointercancel',jend);
const jz=document.getElementById('jz');
jz.addEventListener('pointerdown',e=>{e.preventDefault();initAudio();jid=e.pointerId;try{jz.setPointerCapture(e.pointerId);}catch(x){}const rd=joy.offsetWidth;joy.classList.add('fl');joy.style.left=clamp(e.clientX-rd/2,4,innerWidth-rd-4)+'px';joy.style.top=clamp(e.clientY-rd/2,4,innerHeight-rd-4)+'px';joy.style.right='auto';joyMove(e);});
jz.addEventListener('pointermove',e=>{if(e.pointerId===jid)joyMove(e);});
const jzend=e=>{if(e.pointerId!==jid)return;jend(e);joy.classList.remove('fl');joy.style.left='';joy.style.top='';joy.style.right='';};
jz.addEventListener('pointerup',jzend);
jz.addEventListener('pointercancel',jzend);
try{window.addEventListener('touchstart',()=>{if(navigator.wakeLock)navigator.wakeLock.request('screen').catch(()=>{});},{once:true,passive:true});}catch(e){}
window.addEventListener('resize',layout);
window.addEventListener('orientationchange',()=>setTimeout(layout,200));
let last=0,acc=0;
let wasPlay=null;
mkAssets();
S=newState();
loadCfg();
try{const v1=localStorage.getItem('nocturne_keep_v1');if(v1&&!localStorage.getItem(SK(0)))localStorage.setItem(SK(0),v1);}catch(e){}
refreshSave();
applyCfg();
if(document.fonts&&document.fonts.load){document.fonts.load('700 14px "Noto Sans KR"');document.fonts.load('700 40px "Cinzel Decorative"');}
setTrack('castle',0);
window.__G={say,die,respawn,get S(){return S;},get P(){return P;},get R(){return R;},get mode(){return mode;},tiles,rooms,cellRoom,held,edge,TW,TH,T,CW,CH,GW,GH,newState,startGame,updatePlayer,tAt,byKey,placeAt,step,E,BOSS:()=>BOSS,setS:v=>{S=v;},syncRoom,enterRoom,setMode:m=>{mode=m;},LINKS,buildWorld,setLocks,spawnE,ED,buy,buildWarp,doWarp,usePot,useSub,giveItem,warpL:()=>warpL,SHOP,fzGet:()=>fz,go,hits:()=>hits,nav:()=>nav,cfg,refreshSave,startNew,contSlot,slotInfo:()=>slotInfo};
requestAnimationFrame(frame);
