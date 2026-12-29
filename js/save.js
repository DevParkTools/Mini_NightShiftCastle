'use strict';
function loadImg(s,cb){const i=new Image();i.onload=()=>cb(i);i.src=s;}
function loadGfx(){
loadImg(GFXD.atlas,i=>{for(const k in GFXD.meta){const m=GFXD.meta[k];for(let j=0;j<7;j++)m[j]*=2;}ATL=i;GWHITE.width=i.width;GWHITE.height=i.height;const x=GWHITE.getContext('2d');x.drawImage(i,0,0);x.globalCompositeOperation='source-in';x.fillStyle='#ffffff';x.fillRect(0,0,i.width,i.height);});
for(const k in GFXD.tiles)loadImg(GFXD.tiles[k],i=>{const a=[];const z=i.height;for(let v=0;v<7;v++){const c=mk(z,z);c.getContext('2d').drawImage(i,v*z,0,z,z,0,0,z,z);a.push(c);}TS[k]=a;});
for(const k in GFXD.bg)loadImg(GFXD.bg[k],i=>{BG[k]=i;});
loadImg(GFXD.castle,i=>{CASTLE=i;});
}
function doSave(sv){
S.hp=maxHP();S.mp=maxMP();
S.sp={k:R.key,tx:sv.tx,ty:sv.ty};
writeSave();toast('💾 저장했습니다. 여기부터 다시 찾을 수 있습니다');say('저장했습니다. 사원증은 아직 없습니다');sfx('save');burst(sv.x+6,sv.y+8,20,'#90ffd0',70,-40);
}
function loadCfg(){try{const o=JSON.parse(localStorage.getItem(CFGK)||'{}');for(const k in cfg)if(k in o)cfg[k]=o[k];}catch(e){}}
function saveCfg(){try{localStorage.setItem(CFGK,JSON.stringify(cfg));}catch(e){}}
function readSlot(i){
try{
const s=localStorage.getItem(SK(i));if(!s)return null;
const o=JSON.parse(s),d=newState();
return Object.assign(d,o,{ab:Object.assign(d.ab,o.ab),inv:Object.assign(d.inv,o.inv),eq:Object.assign(d.eq,o.eq)});
}catch(e){return null;}
}
function loadSave(){return readSlot(curSlot);}
function writeSave(){try{localStorage.setItem(SK(curSlot),JSON.stringify(S));}catch(e){}}
function refreshSave(){slotInfo=[0,1,2].map(readSlot);}
function contSlot(i){const d=slotInfo[i];if(!d)return;initAudio();curSlot=i;S=d;cfg.last=i;saveCfg();startGame();go('play');}
function drawSlots(){
const b=scr_('📇 저장 파일 선택',()=>go('title',0));
const ch=clamp((b.h-BU*3.6)/3-8,BU*4.4,BU*6.4);
for(let i=0;i<3;i++){
const y=b.y+i*(ch+8),d=slotInfo[i];
const on=reg(b.x,y,b.w,ch,()=>{if(!d){pendSlot=i;go('diff',2);}else{slotSel=slotSel===i?-1:i;delArm=-1;}});
u.fillStyle=i===slotSel?'rgba(60,84,170,.7)':on?'rgba(60,84,170,.5)':'rgba(255,255,255,.06)';rr(b.x,y,b.w,ch,10);u.fill();
u.fillStyle=d?'#ffc94d':'#5a6090';rr(b.x,y+6,5,ch-12,3);u.fill();u.strokeStyle=(i===slotSel||on)?'#ffe9a8':'rgba(140,160,255,.45)';u.lineWidth=1.5;rr(b.x,y,b.w,ch,10);u.stroke();
tx('📇 파일 '+(i+1),b.x+14,y+BU*1.8,BU*1.15,'#ffe9a0','left',true);
if(d){
tx(rankN(d.level)+' Lv '+d.level+' · '+(byKey[d.sp.k]?byKey[d.sp.k].name:'')+(d.ng?' · NG+'+d.ng:'')+' · '+DIFFN[d.diff===undefined?1:d.diff],b.x+14,y+BU*3.3,BU*.98,'#f0ecff');
tx('플레이 '+Math.floor(d.time/60)+'분 · 탐험 '+pctOf(d)+'% · 사망 '+d.deaths+'회 · '+d.gold+' G',b.x+14,y+BU*4.8,BU*.86,'#b0a8dc');
}else tx('📭 빈 파일 — 눌러서 시작',b.x+14,y+BU*3.5,BU*.98,'#8a86b0');
}
const ay=b.y+3*(ch+8)+2,aw=(b.w-16)/3;
if(slotSel>=0&&slotInfo[slotSel]){
btn(b.x,ay,aw,BU*2.9,'▶ 들어가기',()=>contSlot(slotSel));
btn(b.x+aw+8,ay,aw,BU*2.9,'🔄 처음부터',()=>{pendSlot=slotSel;go('diff',2);});
btn(b.x+2*(aw+8),ay,aw,BU*2.9,delArm===slotSel?'정말 삭제할까요?':'🗑 삭제',()=>{
if(delArm===slotSel){try{localStorage.removeItem(SK(slotSel));}catch(e){}refreshSave();delArm=-1;slotSel=-1;}else delArm=slotSel;
},{col:delArm===slotSel?'rgba(160,30,50,.9)':null});
}else tx('저장 파일을 선택하세요',b.x+b.w/2,ay+BU*1.9,BU,'#8a86b0','center');
}
