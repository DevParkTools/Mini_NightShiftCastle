'use strict';
function art(n,x,y,f,white,rot){
const m=GFXD.meta[n];if(!ATL||!m)return;
const src=white?GWHITE:ATL,k=1/m[6];
if(f>=0&&!rot){g.drawImage(src,m[0],m[1],m[2],m[3],x-m[4]*k,y-m[5]*k,m[2]*k,m[3]*k);return;}
g.save();g.translate(x,y);if(f<0)g.scale(-1,1);if(rot)g.rotate(rot);
g.drawImage(src,m[0],m[1],m[2],m[3],-m[4]*k,-m[5]*k,m[2]*k,m[3]*k);
g.restore();
}
function mkAssets(){
loadGfx();
GLOW=mk(48,48);
const gx=GLOW.getContext('2d'),gg=gx.createRadialGradient(24,24,1,24,24,24);
gg.addColorStop(0,'rgba(255,200,120,.9)');gg.addColorStop(1,'rgba(255,160,60,0)');gx.fillStyle=gg;gx.fillRect(0,0,48,48);
VIG=mk(320,192);
const vx=VIG.getContext('2d'),vg=vx.createRadialGradient(160,96,60,160,96,210);
vg.addColorStop(0,'rgba(0,0,0,0)');vg.addColorStop(1,'rgba(0,0,0,.7)');vx.fillStyle=vg;vx.fillRect(0,0,320,192);
}
function startGame(){
buildWorld();
for(const i of S.brk)tiles[i]=0;
BOSS=null;EP.length=0;PP.length=0;PT.length=0;DN.length=0;toasts=[];bigMsg=null;banner=null;winT=0;freeze=0;dTimer=0;FM=null;fz=0;NPC=null;slow=0;
P=newPlayer();
placeAt(byKey[S.sp.k],S.sp.tx,S.sp.ty);
S.hp=clamp(S.hp,1,maxHP());
curId=-1;mode='play';
syncRoom(true);
}
function mkE(t,x,y,w,h,hp,atk,exp){return{t,x,y,w,h,hp,mhp:hp,atk,exp,vx:0,vy:0,face:-1,on:false,tm:rnd(0,3),cd:rnd(.5,1.8),flash:0,dead:false,id:++EID,hid:'',kbT:0,kbv:0,st:'',stT:0};}
function startBoss(){
const k=R.boss,ox0=R.cx*CW*T,oy0=R.cy*CH*T,fl=(R.cy*CH+CH-1)*T;
let e;
if(k==='bone'){e=mkE('bone',ox0+10*T,fl-38,28,38,260,14,220);e.name='야간 경비반장';}
else if(k==='garg'){e=mkE('garg',ox0+14*T,oy0+5*T,30,26,340,15,360);e.name='로비 안내 로봇 군주';e.fly=true;}
else{e=mkE('count',ox0+13*T,fl-30,16,30,620,18,0);e.name='출입통제 시스템 모르베인';}
e.boss=true;e.st='intro';e.stT=1.4;e.face=-1;e.al=1;
const ng=S.ng||0;if(ng){e.hp=e.mhp=Math.round(e.hp*(1+.7*ng));e.atk=Math.round(e.atk*(1+.3*ng));}
e.hp=e.mhp=Math.round(e.hp*[.85,1,1.25][S.diff===undefined?1:S.diff]);
E.push(e);BOSS=e;setLocks(R,true);
setTrack('boss',SHIFT[R.theme]||0);sfx('roar');toast(e.name);shake=.4;
}
function drawGlow(x,y,a){g.globalCompositeOperation='lighter';g.globalAlpha=a;g.drawImage(GLOW,x-24,y-24);g.globalAlpha=1;g.globalCompositeOperation='source-over';}
function startNew(i,d){initAudio();curSlot=i;S=newState();S.diff=d;cfg.last=i;saveCfg();writeSave();refreshSave();startGame();go('play');setTrack('castle',0);}
