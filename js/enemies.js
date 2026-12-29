'use strict';
function spawnOrb(){
const o=R.orb,ox0=R.cx*CW,oy0=R.cy*CH;
ORB.push({x:(ox0+o[1])*T+2,y:(oy0+o[2]+1)*T-14,w:12,h:12,ab:o[0],t:0});
}
function spawnE(t,tx,ty,ox0,oy0){
const d=ED[t],e=mkE(t,0,0,d[0],d[1],d[2],d[3],d[4]);
const ng=S.ng||0;if(ng){e.hp=e.mhp=Math.round(e.hp*(1+.7*ng));e.atk=Math.round(e.atk*(1+.35*ng));e.exp=Math.round(e.exp*(1+.5*ng));}
e.hp=e.mhp=Math.max(1,Math.round(e.hp*[.8,1,1.25][S.diff===undefined?1:S.diff]));
e.x=(ox0+tx)*T+(T-e.w)/2;
if(t==='bat'||t==='ghost'||t==='medu'){e.y=(oy0+ty)*T;e.fly=true;}else e.y=(oy0+ty+1)*T-e.h;
e.face=Math.random()<.5?1:-1;
if(t==='turret'){e.fixed=true;e.on=true;}
return e;
}
function respawn(){
for(const r of rooms)setLocks(r,false);
S.hp=maxHP();S.mp=maxMP();
startGame();
}
function updEnemy(e,dt){
if(e.dead)return;
e.tm+=dt;e.cd-=dt;if(e.flash>0)e.flash-=dt;
if(fz>0&&!e.dying){e.flash=0;return;}
if(e.boss){updBoss(e,dt);return;}
const px=P.x+P.w/2,py=P.y+P.h/2,ex=e.x+e.w/2,ey=e.y+e.h/2,dx=px-ex,dy=py-ey,ad=Math.abs(dx);
if(e.kbT>0)e.kbT-=dt;
switch(e.t){
case 'bat':{
if(!e.act){if(Math.hypot(dx,dy)<95||e.flash>0)e.act=true;break;}
let a=Math.atan2(dy+Math.sin(e.tm*4)*14,dx);
if(e.tm%3.6<.9)a=Math.atan2(-dy-24,-dx);
const k=Math.min(1,dt*3);
e.vx+=(Math.cos(a)*54-e.vx)*k;e.vy+=(Math.sin(a)*54-e.vy)*k;
if(e.kbT>0){e.vx=e.kbv;e.vy=-20;}
if(moveX(e,e.vx*dt))e.vx*=-.5;
if(moveY(e,e.vy*dt,true))e.vy*=-.5;
e.face=e.vx>=0?1:-1;
break;}
case 'ghost':{
const d=Math.hypot(dx,dy)||1;
if(d<170){e.x+=dx/d*22*dt;e.y+=dy/d*22*dt+Math.sin(e.tm*2)*.2;}
else e.y+=Math.sin(e.tm*1.5)*.3;
e.face=dx>0?1:-1;
break;}
case 'skel':{
if(e.kbT>0)e.vx=e.kbv;
else if(e.pause>0){e.pause-=dt;e.vx=0;}
else{
patrol(e,26);
if(ad<130&&Math.abs(dy)<44&&e.cd<=0&&e.on){e.face=dx>0?1:-1;e.cd=2.6+rnd(0,1);e.pause=.4;EP.push({k:'bone',x:ex-4,y:e.y+4,w:8,h:8,vx:e.face*75,vy:-140,g:380,dmg:e.atk,life:3});sfx('fire');}
}
if(physE(e,dt)&&e.kbT<=0)e.face=-e.face;
break;}
case 'zomb':{
if(e.kbT>0)e.vx=e.kbv;
else{
if(ad<110&&Math.abs(dy)<40){e.face=dx>0?1:-1;const fx=Math.floor((e.x+(e.face>0?e.w+2:-2))/T),fl=tAt(fx,Math.floor((e.y+e.h+2)/T));e.vx=(solid(fl)||fl===2)?e.face*20:0;}
else patrol(e,12);
}
if(physE(e,dt)&&e.kbT<=0&&ad>=110)e.face=-e.face;
break;}
case 'knight':{
if(e.kbT>0)e.vx=e.kbv*.4;
else if(ad<90&&Math.abs(dy)<30){e.face=dx>0?1:-1;const fx=Math.floor((e.x+(e.face>0?e.w+2:-2))/T),fl=tAt(fx,Math.floor((e.y+e.h+2)/T));e.vx=(solid(fl)||fl===2)?e.face*30:0;}
else patrol(e,20);
if(physE(e,dt)&&e.kbT<=0&&ad>=90)e.face=-e.face;
break;}
case 'imp':{
if(e.on){
e.vx=0;
if(e.kbT>0)e.vx=e.kbv;
else if(Math.hypot(dx,dy)<150&&e.cd<=0){e.face=dx>0?1:-1;e.vy=-200;e.vx=e.face*72;e.cd=1.2+rnd(0,.7);}
}
physE(e,dt);
break;}
case 'medu':{
if(!e.act){if(ad<150)e.act=true;e.face=dx>0?1:-1;break;}
if(e.by===undefined)e.by=e.y;
e.x+=e.face*38*dt;e.y=e.by+Math.sin(e.tm*3)*22;
if(solid(tAt(Math.floor((e.x+(e.face>0?e.w:0))/T),Math.floor((e.y+e.h/2)/T))))e.face=-e.face;
break;}
case 'axear':{
if(e.kbT>0)e.vx=e.kbv*.4;
else if(e.pause>0){e.pause-=dt;e.vx=0;}
else{
if(ad<150&&Math.abs(dy)<50){e.face=dx>0?1:-1;e.vx=0;if(e.cd<=0&&e.on){e.cd=2.4;e.pause=.5;EP.push({k:'axe',x:ex-5,y:e.y+2,w:10,h:10,vx:e.face*(60+Math.min(ad,120)*.35),vy:-210,g:420,dmg:e.atk,life:3});sfx('fire');}}
else patrol(e,16);
}
if(physE(e,dt)&&e.kbT<=0)e.face=-e.face;
break;}
case 'turret':{
e.face=dx>0?1:-1;
if(Math.hypot(dx,dy)<170&&e.cd<=0){
const a=Math.atan2(dy,dx);e.cd=2.3;
EP.push({k:'fire',x:ex-4,y:ey-4,w:8,h:8,vx:Math.cos(a)*80,vy:Math.sin(a)*80,g:0,dmg:e.atk,life:3.5});sfx('fire');e.fl=.3;
}
if(e.fl>0)e.fl-=dt;
break;}
}
const ix=e.x+1,iy=e.y+1,iw=e.w-2,ih=e.h-2;
if(P.x<ix+iw&&P.x+P.w>ix&&P.y<iy+ih&&P.y+P.h>iy)hurtP(e.atk,ex);
}
function updBoss(e,dt){
if(e.dying>0){
e.dying-=dt;e.flash=.05;
if(Math.random()<.5){burst(e.x+rnd(0,e.w),e.y+rnd(0,e.h),4,Math.random()<.5?'#ffffff':'#ff8030',90);if(Math.random()<.2)sfx('boom');}
shake=.2;
if(e.dying<=0)finishBoss(e);
return;
}
if(e.t==='bone')bossBone(e,dt);else if(e.t==='garg')bossGarg(e,dt);else bossCount(e,dt);
const ix=e.x+3,iy=e.y+2,iw=e.w-6,ih=e.h-4;
if(!e.ghosted&&P.x<ix+iw&&P.x+P.w>ix&&P.y<iy+ih&&P.y+P.h>iy)hurtP(e.atk*(e.st==='swoop'||e.st==='slash'?1.25:1),e.x+e.w/2);
}
function finishBoss(e){
e.dead=true;BOSS=null;S.boss[R.key]=true;setLocks(R,false);EP.length=0;
gainExp(e.exp);sfx('boom');burst(e.x+e.w/2,e.y+e.h/2,40,'#ffffff',140);
if(R.key==='throne'){winT=3;freeze=0;setTrack('castle',0);}
else{setTrack('castle',SHIFT[R.theme]||0);spawnOrb();toast('보스 격파!');}
}
function bossBone(e,dt){
const px=P.x+P.w/2,ex=e.x+e.w/2,dx=px-ex,sp=e.hp<e.mhp*.5?1.35:1;
physE(e,dt);
e.stT-=dt;
const pick=()=>{const r=Math.random(),far=Math.abs(dx)>110;if(r<.3||(far&&r<.6)){e.st='walk';e.stT=rnd(1.2,2);}else if(r<.68){e.st='prep';e.stT=.5/sp;}else{e.st='throw';e.stT=1.6;e.th=0;}};
switch(e.st){
case 'intro':e.vx=0;if(e.stT<=0)pick();break;
case 'walk':e.face=dx>0?1:-1;e.vx=e.face*34*sp;if(e.stT<=0)pick();break;
case 'prep':e.vx=0;e.face=dx>0?1:-1;if(e.stT<=0){e.vy=-340;e.vx=clamp(dx*1.1,-130,130);e.st='air';e.stT=.25;}break;
case 'air':if(e.on&&e.stT<=0){
const fl=e.y+e.h,cx=e.x+e.w/2;
EP.push({k:'wave',x:cx-6,y:fl-12,w:12,h:12,vx:130*sp,vy:0,g:0,dmg:13,life:1.6,keep:true});
EP.push({k:'wave',x:cx-6,y:fl-12,w:12,h:12,vx:-130*sp,vy:0,g:0,dmg:13,life:1.6,keep:true});
sfx('boom');shake=.3;e.st='rest';e.stT=.7/sp;e.vx=0;
}break;
case 'throw':
e.vx=0;e.face=dx>0?1:-1;
if(e.th<3&&e.stT<1.3-e.th*.35){EP.push({k:'skull',x:e.x+e.w/2-4,y:e.y+6,w:8,h:8,vx:e.face*(65+e.th*38),vy:-175,g:420,dmg:11,life:3.2});e.th++;sfx('fire');}
if(e.stT<=0){e.st='rest';e.stT=.6;}
break;
case 'rest':e.vx=0;if(e.stT<=0)pick();break;
}
}
function bossGarg(e,dt){
const px=P.x+P.w/2,py=P.y+P.h/2,ex=e.x+e.w/2,ey=e.y+e.h/2,dx=px-ex,dy=py-ey;
const ph2=e.hp<e.mhp*.5;
e.stT-=dt;e.face=dx>0?1:-1;
const bx0=R.cx*CW*T+26,bx1=(R.cx+1)*CW*T-26-e.w,by0=R.cy*CH*T+26,by1=(R.cy+1)*CH*T-70-e.h;
const pickH=()=>{e.tx=rnd(bx0,bx1);e.ty=rnd(by0,by0+50);};
switch(e.st){
case 'intro':if(e.stT<=0){e.st='hover';e.stT=1.2;pickH();}break;
case 'hover':
e.x+=(e.tx-e.x)*Math.min(1,dt*2.2);e.y+=(e.ty-e.y+Math.sin(e.tm*3)*10)*Math.min(1,dt*2.2);
if(e.stT<=0){if(Math.random()<.5){e.st='fire';e.vol=ph2?3:2;e.fc=.1;}else{e.st='swoopPrep';e.stT=.55;e.sw=0;}}
break;
case 'fire':
e.x+=(e.tx-e.x)*Math.min(1,dt*1.5);
e.fc-=dt;
if(e.fc<=0){
const n=ph2?5:3,a0=Math.atan2(dy,dx);
for(let i=0;i<n;i++){const a=a0+(i-(n-1)/2)*.3;EP.push({k:'fire',x:ex-4,y:ey-4,w:8,h:8,vx:Math.cos(a)*(ph2?105:90),vy:Math.sin(a)*(ph2?105:90),g:0,dmg:12,life:4});}
sfx('fire');e.vol--;e.fc=.7;
if(e.vol<=0){e.st='hover';e.stT=ph2?.7:1.2;pickH();}
}
break;
case 'swoopPrep':
e.flash=(Math.floor(e.tm*20)%2)?.05:0;
if(e.stT<=0){const d=Math.hypot(dx,dy)||1;e.vx=dx/d*(ph2?250:220);e.vy=dy/d*(ph2?250:220);e.st='swoop';e.stT=.7;sfx('roar');}
break;
case 'swoop':
e.x=clamp(e.x+e.vx*dt,bx0-10,bx1+10);e.y=clamp(e.y+e.vy*dt,by0-10,by1+40);
if(e.stT<=0){e.st='rise';e.stT=.7;pickH();}
break;
case 'rise':
e.x+=(e.tx-e.x)*Math.min(1,dt*2.5);e.y+=(by0-e.y)*Math.min(1,dt*2.5);
if(e.stT<=0){if(ph2&&e.sw<1){e.sw++;e.st='swoopPrep';e.stT=.35;}else{e.st='hover';e.stT=ph2?.7:1.1;pickH();}}
break;
}
}
function bossCount(e,dt){
const ph2=e.hp<e.mhp*.5,px=P.x+P.w/2,ex=e.x+e.w/2,dx=px-ex;
const fl=(R.cy*CH+CH-1)*T,ox0=R.cx*CW*T;
e.stT-=dt;
if(e.st!=='slash'&&e.st!=='slashPrep')e.face=dx>0?1:-1;
e.inv=e.al<.6;
switch(e.st){
case 'intro':e.al=1;if(e.stT<=0){e.st='tele';e.stT=.35;}break;
case 'tele':
e.al=Math.max(0,e.stT/.35);e.ghosted=true;
if(e.stT<=0){
let nx;for(let i=0;i<8;i++){nx=ox0+rnd(2,16)*T;if(Math.abs(nx-px)>80)break;}
e.x=nx;e.y=fl-e.h-(Math.random()<.35?34:0);e.vx=0;e.st='appear';e.stT=.35;
}
break;
case 'appear':
e.al=1-e.stT/.35;
if(e.stT<=0){
e.al=1;e.ghosted=false;
const r=Math.random();
if(r<.3){e.st='bats';e.stT=1.2;e.bn=0;}
else if(r<.58){e.st='pillar';e.stT=.5;}
else if(r<(ph2?.8:1)){e.st='slashPrep';e.stT=.55;e.face=dx>0?1:-1;e.y=fl-e.h;}
else{e.st='wave';e.stT=.5;}
}
break;
case 'bats':
if(e.bn<5&&e.stT<1.1-e.bn*.2){
const a=Math.atan2(P.y+11-(e.y+10),dx)+rnd(-.35,.35);
EP.push({k:'batp',x:ex-4,y:e.y+8,w:8,h:6,vx:Math.cos(a)*85,vy:Math.sin(a)*85,g:0,dmg:11,life:3.5,hm:true});e.bn++;sfx('fire');
}
if(e.stT<=0){e.st='rest';e.stT=ph2?.5:.9;}
break;
case 'pillar':
if(e.stT<=0){
const xs=[px-6,px-60+rnd(-10,10),px+48+rnd(-10,10)];
if(ph2)xs.push(px+100,px-110);
for(const x of xs)EP.push({k:'pillar',x:x-8,y:fl-110,w:16,h:110,vx:0,vy:0,g:0,dmg:17,life:1.5,wd:.85,keep:true,nt:true});
sfx('roar');e.st='rest';e.stT=ph2?1.3:1.5;
}
break;
case 'slashPrep':
if(e.stT<=0){e.st='slash';e.stT=.6;e.vx=e.face*(ph2?230:190);sfx('dash');}
break;
case 'slash':
{const nx=e.x+e.vx*dt;e.x=clamp(nx,ox0+20,ox0+W-20-e.w);}
if(e.stT<=0){e.st='rest';e.stT=.8;e.vx=0;}
break;
case 'wave':
if(e.stT<=0){
EP.push({k:'wave',x:ox0+20,y:fl-14,w:14,h:14,vx:75,vy:0,g:0,dmg:14,life:5,keep:true,nt:true});
EP.push({k:'wave',x:ox0+W-34,y:fl-14,w:14,h:14,vx:-75,vy:0,g:0,dmg:14,life:5,keep:true,nt:true});
sfx('fire');e.st='rest';e.stT=1.6;
}
break;
case 'rest':
if(e.stT<=0){e.st='tele';e.stT=.35;}
break;
}
}
