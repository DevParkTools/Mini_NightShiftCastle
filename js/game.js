'use strict';
function nz(t,d,v,dst,fq,q){
const s=AC.createBufferSource(),gn=AC.createGain(),fl=AC.createBiquadFilter();
s.buffer=nb;fl.type='bandpass';fl.frequency.value=fq||2000;fl.Q.value=q||.7;
gn.gain.setValueAtTime(v,t);gn.gain.exponentialRampToValueAtTime(.0001,t+d);
s.connect(fl);fl.connect(gn);gn.connect(dst);s.start(t);s.stop(t+d+.03);
}
function stepSnd(t,i,tk,sd){
const bar=(i>>3)&3,s=i&7,root=tk.roots[bar]+tShift;
const ch=[0,tk.q[bar]==='m'?3:4,7,12];
tone(mf(root+12+ch[tk.arp[s]]),t,sd*.9,'triangle',tk.boss?.2:.17,bgG);
if(tk.boss){tone(mf(root-12+((s&1)?12:0)),t,sd*.85,'sawtooth',.16,bgG);if(s%4===0)tone(130,t,.12,'sine',.5,bgG,40);if(s%4===2)nz(t,.09,.22,bgG,1800,.6);}
else{if(s%4===0)tone(mf(root-12),t,sd*3.6,'triangle',.4,bgG);if(s&1)nz(t,.03,.05,bgG,6000,.5);}
const m=tk.mel[bar][s];
if(m)tone(mf(m+tShift),t,sd*1.6,'square',.07,bgG);
}
function seq(){
if(!AC)return;
if(trk==='none'||muted||AC.state!=='running'){seqT=Math.max(seqT,AC.currentTime);return;}
if(seqT<AC.currentTime-.2)seqT=AC.currentTime;
const tk=TRK[trk],sd=60/tk.bpm/2;
while(seqT<AC.currentTime+.25){stepSnd(seqT,seqI,tk,sd);seqT+=sd;seqI++;}
}
function setTrack(n,sh){
sh=sh||0;
if(n===trk&&sh===tShift)return;
trk=n;tShift=sh;seqI=0;
if(AC)seqT=AC.currentTime+.05;
}
function fit(img,w,h){const c=mk(w,h),x=c.getContext('2d');x.imageSmoothingQuality='high';x.drawImage(img,0,0,w,h);return c;}
function scaled(k){
if(SC.rs!==RS){SC.rs=RS;SC.bg={};SC.ts={};}
if(!SC.bg[k]&&BG[k])SC.bg[k]=fit(BG[k],W*RS,H*RS);
return SC.bg[k];
}
function scaledT(k){
if(SC.rs!==RS){SC.rs=RS;SC.bg={};SC.ts={};}
if(!SC.ts[k]&&TS[k])SC.ts[k]=TS[k].map(c=>fit(c,T*RS,T*RS));
return SC.ts[k];
}
function setT(x,y,v){if(x>=0&&y>=0&&x<TW&&y<TH)tiles[y*TW+x]=v;}
function Z(a,b,r0,r1){const o=[];let i=0;for(let r=r0;r>=r1;r-=2,i++)o.push(['p',i%2?b:a,r,3]);return o;}
function rm(key,name,cx,cy,cw,ch,theme,ops,ex){
const r=Object.assign({key,name,cx,cy,cw,ch,theme,ops,id:rooms.length,en:[],cd:[],ck:[],sv:[],locks:[]},ex||{});
rooms.push(r);byKey[key]=r;return r;
}
function setLocks(r,on){for(const l of r.locks)fillT(l[0],l[1],l[2],l[3],on?5:0);}
function newState(){return{level:1,exp:0,hp:60,mp:20,gems:0,ab:{dash:false,dj:false,wall:false},inv:{w:[0],a:[0],r:[]},eq:{w:0,a:0,r:-1},subs:[],sub:-1,opened:{},boss:{},orb:{},vis:new Array(GW*GH).fill(0),brk:[],sp:{k:'entr',tx:6,ty:22},time:0,deaths:0,kills:0,gold:40,pots:2,eth:1,kc:{},fam:false,ng:0,ach:{},pd:0,diff:1};}
function num(x,y,s,c){DN.push({x,y,s,c,t:.9});}
function rankN(l){let i=0;while(i+1<RANKL.length&&l>=RANKL[i+1])i++;return RANKS[i];}
function say(m,t){if(sayCD>0&&!t)return;SAY={s:m,t:t||2.2};sayCD=4;}
function gainExp(n){
S.exp+=bmOn()?n*2:n;
while(S.exp>=expNext(S.level)&&S.level<40){
S.exp-=expNext(S.level);S.level++;
S.hp=maxHP();S.mp=maxMP();
toast('📈 출입 등급 상승! '+rankN(S.level)+' ');flashT=.6;say('출입 등급 상승!');for(let i=0;i<4;i++)burst(P.x+5,P.y+4,8,['#ff7090','#70d0ff','#ffe070','#90ff90'][i],110,60);sfx('lvl');burst(P.x+5,P.y+11,24,'#ffe070',90);
}
}
function giveItem(c){
const k=c[0],n=+c.slice(1);
if(ICODE[c]){const kk=ICODE[c];if(!S.subs.includes(kk))S.subs.push(kk);if(S.sub<0)S.sub=S.subs.indexOf(kk);toast('서브웨폰 획득: '+SUBD[kk].n+'  (C 사용 / Q 교체)');}
else if(c==='fm'){S.fam=true;toast('수호 영혼 획득! 적을 자동으로 공격합니다');}
else if(c==='hp'){S.gems++;S.hp=maxHP();toast('생명의 보석! 최대 HP +10');}
else if(c==='pot'){S.hp=Math.min(maxHP(),S.hp+60);toast('회복약 HP +60');}
else if(k==='w'){if(!S.inv.w.includes(n))S.inv.w.push(n);if(WPN[n].atk>WPN[S.eq.w].atk)S.eq.w=n;toast('무기 획득: '+WPN[n].n);}
else if(k==='a'){if(!S.inv.a.includes(n))S.inv.a.push(n);if(ARM[n].def>ARM[S.eq.a].def)S.eq.a=n;toast('방어구 획득: '+ARM[n].n);}
else if(k==='r'){const i=n-1;if(!S.inv.r.includes(i))S.inv.r.push(i);if(S.eq.r<0)S.eq.r=i;toast('장신구 획득: '+ACC[i].n);}
sfx('chest');
}
function moveX(e,dx){
e.x+=dx;if(!dx)return false;
const t0=Math.floor(e.y/T),t1=Math.floor((e.y+e.h-.01)/T);
if(dx>0){const tx=Math.floor((e.x+e.w-.01)/T);for(let ty=t0;ty<=t1;ty++)if(solid(tAt(tx,ty))){e.x=tx*T-e.w;return true;}}
else{const tx=Math.floor(e.x/T);for(let ty=t0;ty<=t1;ty++)if(solid(tAt(tx,ty))){e.x=(tx+1)*T;return true;}}
return false;
}
function moveY(e,dy,drop){
const py=e.y;e.y+=dy;
const l=Math.floor(e.x/T),r=Math.floor((e.x+e.w-.01)/T);
if(dy>=0){
const ty=Math.floor((e.y+e.h-.01)/T),pb=py+e.h;
for(let tx=l;tx<=r;tx++){const t=tAt(tx,ty);if(solid(t)||(t===2&&!drop&&pb<=ty*T+.01)){e.y=ty*T-e.h;return 'd';}}
}else{
const ty=Math.floor(e.y/T);
for(let tx=l;tx<=r;tx++)if(solid(tAt(tx,ty))){e.y=(ty+1)*T;return 'u';}
}
return null;
}
function physE(e,dt){
e.vy=Math.min(e.vy+GR*dt,MF);
const hx=moveX(e,e.vx*dt),r=moveY(e,e.vy*dt,false);
e.on=false;
if(r==='d'){e.on=true;e.vy=0;}else if(r==='u')e.vy=0;
return hx;
}
function newPlayer(){return{x:0,y:0,w:10,h:22,vx:0,vy:0,face:1,on:false,coy:0,jb:0,dj:false,airDash:false,dashT:0,dashCd:0,dashDir:1,atkT:0,atkId:0,inv:0,hurtT:0,wall:0,wallLock:0,drop:0,jumping:false,subCd:0,safe:{x:0,y:0},sf:0,spiked:false};}
function placeAt(r,tx,ty){
P.x=(r.cx*CW+tx)*T+(T-P.w)/2;P.y=(r.cy*CH+ty+1)*T-P.h;P.vx=P.vy=0;P.safe={x:P.x,y:P.y};
}
function patrol(e,sp){
const fx=Math.floor((e.x+(e.face>0?e.w+2:-2))/T),by=Math.floor((e.y+e.h+2)/T),cy=Math.floor((e.y+e.h-3)/T);
const fl=tAt(fx,by),wl=tAt(fx,cy);
if(e.on&&(solid(wl)||wl===3||!(solid(fl)||fl===2)))e.face=-e.face;
e.vx=e.face*sp;
}
function mh0(){return maxHP();}
function swapSub(){if(S.subs.length>1){S.sub=(S.sub+1)%S.subs.length;sfx('sub');toast('서브웨폰: '+SUBD[S.subs[S.sub]].n);}}
function owned(k){
if(ICODE[k])return S.subs.includes(ICODE[k]);
if(k==='pot'||k==='eth')return false;
const n=+k.slice(1);
if(k[0]==='w')return S.inv.w.includes(n);
if(k[0]==='a')return S.inv.a.includes(n);
if(k[0]==='r')return S.inv.r.includes(n-1);
return false;
}
function buy(i){
const it=SHOP[i];
if(!it)return;
if(owned(it.k)){sfx('no');shopMsg='이미 갖고 있는 물건입니다';return;}
if(S.gold<it.p){sfx('no');shopMsg='골드가 부족합니다';return;}
S.gold-=it.p;shopMsg=it.n+' 구매 완료';
if(it.k==='pot'){S.pots=Math.min(9,S.pots+1);sfx('coin');}
else if(it.k==='eth'){S.eth=Math.min(9,S.eth+1);sfx('coin');}
else giveItem(it.k);
}
function usePot(){if(S.pots<=0||S.hp>=maxHP()){sfx('no');return;}S.pots--;S.hp=Math.min(maxHP(),S.hp+70);sfx('pick');num(P.x,P.y-6,'+70','#80ff90');}
function useEth(){if(S.eth<=0||S.mp>=maxMP()){sfx('no');return;}S.eth--;S.mp=maxMP();sfx('pick');num(P.x,P.y-6,'MP','#80b0ff');}
function updFam(dt){
if(!S.fam)return;
if(!FM)FM={x:P.x,y:P.y-12,cd:1,t:0};
FM.t+=dt;FM.cd-=dt;
const fx=P.x+5-P.face*16,fy=P.y-6+Math.sin(FM.t*3)*4;
FM.x+=(fx-FM.x)*Math.min(1,dt*4);FM.y+=(fy-FM.y)*Math.min(1,dt*4);
if(FM.cd>0)return;
let bd=140,be=null;
for(const e of E){if(e.dead||e.dying||e.inv)continue;const d=Math.hypot(e.x+e.w/2-FM.x,e.y+e.h/2-FM.y);if(d<bd){bd=d;be=e;}}
if(be){const a=Math.atan2(be.y+be.h/2-FM.y,be.x+be.w/2-FM.x);PP.push({k:'orb',x:FM.x-3,y:FM.y-3,w:6,h:6,vx:Math.cos(a)*190,vy:Math.sin(a)*190,g:0,dmg:3+Math.floor(S.level*.6),life:1.2,t:0,hs:new Set()});FM.cd=1.1;sfx('sub');}
else FM.cd=.3;
}
function buildWarp(){
warpL=[];
for(const r of rooms){
if(!r.sv.length||!S.vis[r.cy*GW+r.cx])continue;
r.sv.forEach((q,i)=>warpL.push({r,tx:q[0],ty:q[1],l:r.name+(r.sv.length>1?' '+(i+1):'')}));
}
}
function doWarp(i){
const w=warpL[i];
if(!w)return;
placeAt(w.r,w.tx,w.ty);P.inv=1;curId=-1;syncRoom(true);mode='play';
sfx('save');burst(P.x+5,P.y+11,24,'#90ffd0',90,-30);
}
function makeNG(){
ES={lv:S.level,time:S.time,deaths:S.deaths,pct:Math.floor(S.vis.filter(v=>v).length/cellRoom.reduce((a,v)=>a+(v>=0?1:0),0)*100)};
const n=Object.assign(newState(),{level:S.level,exp:S.exp,gems:S.gems,ab:S.ab,inv:S.inv,eq:S.eq,subs:S.subs,sub:S.sub,gold:S.gold,pots:S.pots,eth:S.eth,kc:S.kc,fam:S.fam,time:S.time,deaths:S.deaths,kills:S.kills,diff:S.diff,ach:S.ach,pd:S.pd,ng:(S.ng||0)+1});
S=n;S.hp=maxHP();S.mp=maxMP();writeSave();
}
function useSub(){
if(P.subCd>0||S.sub<0)return;
const k=S.subs[S.sub],d=SUBD[k];
if(S.mp<d.cost){sfx('no');return;}
S.mp-=d.cost;P.subCd=.32;sfx('sub');
const f=P.face,x=P.x+P.w/2,y=P.y+8,lv=S.level,ac=accV('atk');
if(k==='dagger')PP.push({k,x:x-4,y:y-2,w:8,h:4,vx:f*260,vy:0,g:0,dmg:5+Math.floor(lv*.7)+ac,life:1.1,t:0,hs:new Set()});
else if(k==='axe')PP.push({k,x:x-5,y:y-5,w:10,h:10,vx:f*90,vy:-250,g:700,dmg:10+Math.floor(lv*.9)+ac,life:2.2,t:0,hs:new Set()});
else if(k==='holy')PP.push({k,x:x-4,y:y-4,w:8,h:8,vx:f*120,vy:-170,g:600,dmg:6+Math.floor(lv*.8)+ac,fd:3+Math.floor(lv*.5),life:2,t:0,hs:new Set()});
else if(k==='stop'){fz=3.2;sfx('freeze');}
else PP.push({k,x:x-6,y:y-6,w:12,h:12,vx:f*210,vy:0,g:0,dmg:7+Math.floor(lv*.8)+ac,life:3,t:0,nx:.3,hs:new Set()});
}
function breakCandle(c){
c.dead=true;sfx('brk');burst(c.x+3,c.y+4,8,'#ffc060',60);
const r=Math.random();
if(r<.6)PK.push({k:'h',x:c.x-1,y:c.y,w:8,h:8,vy:-90,life:14});
else if(r<.72)PK.push({k:'p',x:c.x-1,y:c.y,w:8,h:10,vy:-90,life:14});
else if(r<.92)PK.push({k:'g',x:c.x,y:c.y,w:6,h:6,vy:-90,life:14,v:ri(4,12)});
}
function interact(){
for(const c of CK){
if(c.open)continue;
if(P.x+P.w>c.x-6&&P.x<c.x+c.w+6&&Math.abs((P.y+P.h)-(c.y+c.h))<10){c.open=true;S.opened[c.key]=1;giveItem(c.item);burst(c.x+7,c.y+4,12,'#ffe080',70);return;}
}
for(const s of SVS){
if(Math.abs((P.x+P.w/2)-(s.x+6))<14&&Math.abs((P.y+P.h)-(s.y+s.h))<10){doSave(s);return;}
}
}
function updatePlayer(dt){
const p=P;
p.coy-=dt;p.jb-=dt;p.inv-=dt;p.dashCd-=dt;p.wallLock-=dt;p.drop-=dt;p.subCd-=dt;
if(p.atkT>0)p.atkT-=dt;
if(p.dashT>0)p.dashT-=dt;
if(p.hurtT>0)p.hurtT-=dt;
const dir=(held.right?1:0)-(held.left?1:0);
p.spiked=false;
if(p.hurtT>0){
p.vy=Math.min(p.vy+GR*dt,MF);
}else{
if(dir!==0&&p.dashT<=0)p.face=dir;
if(edge.swap)swapSub();
if(edge.pot)usePot();
if(edge.eth)useEth();
if(edge.jump)p.jb=.12;
let cling=0;
if(S.ab.wall&&!p.on&&p.dashT<=0&&p.wallLock<=0){
if(dir<0&&wallAt(-1))cling=-1;else if(dir>0&&wallAt(1))cling=1;
}
if(edge.dash&&S.ab.dash&&p.dashCd<=0&&(p.on||!p.airDash)&&!cling){
p.dashT=DASHT;p.dashCd=.55;p.pf=false;p.dashDir=p.face;p.airDash=!p.on;p.inv=Math.max(p.inv,DASHT);sfx('dash');
}
if(edge.atk)p.ab=.16;if(p.ab>0)p.ab-=dt;
if((p.ab>0||held.atk)&&p.atkT<=0&&p.dashT<=0){p.ab=0;p.atkT=curW().dur;p.atkId++;sfx('swing');if(p.on)p.vx+=p.face*38;}
if(edge.sub)useSub();
if(p.dashT>0){p.vx=p.dashDir*DASHV;p.vy=0;p.wall=0;}
else{
if(p.wallLock<=0){const tv=dir*RUN,ac=dir===0?(p.on?2400:700):(p.on?1900:1100);p.vx=p.vx<tv?Math.min(tv,p.vx+ac*dt):Math.max(tv,p.vx-ac*dt);}
if(cling){
p.wall=cling;p.dj=false;p.airDash=false;
p.vy=held.up?-CLIMB:(held.down?CLIMB:0);p.vx=dir*20;
if(p.jb>0){p.vy=-JV*.95;p.vx=-cling*150;p.wallLock=.16;p.face=-cling;p.jb=0;p.wall=0;sfx('jump');}
}else{
p.wall=0;
if(p.jb>0){
if(p.on||p.coy>0){
if(held.down&&p.on&&onPlat()){p.drop=.22;p.y+=2;p.on=false;p.jb=0;}
else{p.vy=-JV;p.on=false;p.coy=0;p.jb=0;p.jumping=true;sfx('jump');}
}else if(S.ab.dj&&!p.dj){p.vy=-DJV;p.dj=true;p.jb=0;p.jumping=false;sfx('dj');burst(p.x+5,p.y+22,8,'#b0c8ff',50,60);}
}
if(p.jumping&&!held.jump&&p.vy<-80){p.vy*=.5;p.jumping=false;}
if(p.vy>=0)p.jumping=false;
p.vy=Math.min(p.vy+GR*dt*((held.jump&&Math.abs(p.vy)<55)?.62:1),MF);
}
}
if(edge.up&&!cling)interact();
}
if(moveX(p,p.vx*dt)){if(p.dashT>0)p.dashT=0;p.vx=0;}
const wasOn=p.on,r=moveY(p,p.vy*dt,p.drop>0);
p.on=false;
if(r==='d'){p.on=true;p.vy=0;p.coy=.13;p.dj=false;p.airDash=false;p.wall=0;if(!wasOn)burst(p.x+5,p.y+22,3,'#9a9ab0',30,30);}
else if(r==='u')p.vy=0;
if(p.atkT>0){
const w=curW(),pr=1-p.atkT/w.dur;
if(pr>.2&&pr<.75){
const bx=p.face>0?p.x+p.w-2:p.x+2-w.reach;
hitAll({x:bx,y:p.y+p.h/2-w.h/2-2,w:w.reach,h:w.h},atkTot()+ri(0,2),w.kb,'m'+p.atkId,true);
}
}
const ty=Math.floor((p.y+p.h-1)/T);
for(let tx=Math.floor(p.x/T);tx<=Math.floor((p.x+p.w-.01)/T);tx++){
if(tAt(tx,ty)===3&&p.y+p.h>ty*T+8&&p.dashT<=0){
p.spiked=true;
if(p.inv<=0)hurtP(10,p.x+p.w/2);
p.x=p.safe.x;p.y=p.safe.y;p.vx=0;p.vy=0;p.hurtT=0;p.inv=Math.max(p.inv,1.2);
break;
}
}
if(p.y>TH*T+40){p.x=p.safe.x;p.y=p.safe.y;p.vx=p.vy=0;}
p.sf-=dt;
if(p.on&&p.sf<=0){
const cx=Math.floor((p.x+p.w/2)/T),fy=Math.floor((p.y+p.h)/T),a=tAt(cx,fy);
if((a===1||a===2||a===4)&&tAt(cx-1,fy-1)!==3&&tAt(cx+1,fy-1)!==3&&tAt(cx,fy-1)!==3)p.safe={x:p.x,y:p.y};
p.sf=.25;
}
}
function updEP(dt){
for(let i=EP.length-1;i>=0;i--){
const p=EP[i];
p.life-=dt;
if(p.wd>0){p.wd-=dt;if(p.life<=0)EP.splice(i,1);continue;}
if(p.hm){const a=Math.atan2(P.y+11-p.y,P.x+5-p.x),sp=Math.hypot(p.vx,p.vy)||1;p.vx+=(Math.cos(a)*sp-p.vx)*dt*1.4;p.vy+=(Math.sin(a)*sp-p.vy)*dt*1.4;}
p.vy+=(p.g||0)*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;
if(!p.nt&&solid(tAt(Math.floor((p.x+p.w/2)/T),Math.floor((p.y+p.h/2)/T))))p.life=0;
if(p.nt&&p.k==='wave'&&solid(tAt(Math.floor((p.x+p.w/2+Math.sign(p.vx)*8)/T),Math.floor((p.y+p.h/2)/T))))p.life=0;
if(p.life<=0){EP.splice(i,1);continue;}
if(ov(p,P)){if(P.inv<=0){hurtP(p.dmg,p.x+p.w/2);if(!p.keep)p.life=0;}else if(P.dashT>0)hurtP(0,0);}
}
}
function updPP(dt){
for(let i=PP.length-1;i>=0;i--){
const p=PP[i];
p.life-=dt;p.t+=dt;
if(p.k==='flame'&&p.t>p.nx){p.hs.clear();p.nx+=.35;}
if(p.k==='cross'){
if(p.t>p.nx){p.hs.clear();p.nx+=.3;}
if(p.t>.4){
const ax=P.x+P.w/2-(p.x+p.w/2),ay=P.y+P.h/2-(p.y+p.h/2),d=Math.hypot(ax,ay)||1;
p.vx+=ax/d*1000*dt;p.vy+=ay/d*1000*dt;
const sp=Math.hypot(p.vx,p.vy);if(sp>270){p.vx*=270/sp;p.vy*=270/sp;}
if(d<10&&p.t>.5)p.life=0;
}
}
p.vy+=p.g*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;
if(p.k!=='cross'&&p.k!=='flame'&&solid(tAt(Math.floor((p.x+p.w/2)/T),Math.floor((p.y+p.h/2)/T))))p.life=0;
for(const e of E){
if(e.dead||e.dying||p.hs.has(e)||!ov(p,e))continue;
p.hs.add(e);damageE(e,p.dmg,40);
if(p.k==='dagger'||p.k==='orb'||p.k==='holy')p.life=0;
}
for(const c of CD)if(!c.dead&&ov(p,c))breakCandle(c);
if(p.life<=0){if(p.k==='holy')PP.push({k:'flame',x:p.x-4,y:p.y-4,w:16,h:12,vx:0,vy:0,g:0,dmg:p.fd,life:2.2,t:0,nx:.35,hs:new Set()});PP.splice(i,1);}
}
}
function updPK(dt){
for(let i=PK.length-1;i>=0;i--){
const p=PK[i];
p.life-=dt;p.vy=Math.min(p.vy+300*dt,200);
const r=moveY(p,p.vy*dt,false);
if(r==='d')p.vy=0;
if(p.life<=0){PK.splice(i,1);continue;}
if(ov(p,P)){
if(p.k==='h'){S.mp=Math.min(maxMP(),S.mp+2);sfx('pick');}
else if(p.k==='g'){const gv=Math.round(p.v*(accV('gd')?1.5:1));S.gold+=gv;sfx('coin');num(P.x,P.y-8,'+'+gv+'G','#ffe070');}
else{S.hp=Math.min(maxHP(),S.hp+30);sfx('pick');num(P.x,P.y-6,'+30','#80ff90');}
PK.splice(i,1);
}
}
for(let i=ORB.length-1;i>=0;i--){
const o=ORB[i];o.t+=dt;
if(ov(o,P)){
S.ab[o.ab]=true;ORB.splice(i,1);
S.hp=maxHP();S.mp=maxMP();
bigMsg={t:7,a:AB[o.ab][0],b:AB[o.ab][1]};
freeze=1.1;sfx('relic');burst(o.x+6,o.y+6,40,'#ffffff',140,0);writeSave();
}
}
}
function updPT(dt){
for(let i=PT.length-1;i>=0;i--){const p=PT[i];p.l-=dt;p.vy+=p.g*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;if(p.l<=0)PT.splice(i,1);}
for(let i=DN.length-1;i>=0;i--){const d=DN[i];d.t-=dt;d.y-=18*dt;if(d.t<=0)DN.splice(i,1);}
for(let i=toasts.length-1;i>=0;i--){toasts[i].t-=dt;if(toasts[i].t<=0)toasts.splice(i,1);}
if(banner){banner.t-=dt;if(banner.t<=0)banner=null;}
if(bigMsg){bigMsg.t-=dt;if(bigMsg.t<=0)bigMsg=null;}
if(shake>0)shake-=dt;
}
function gift(k,n,m){if(!S.tp)S.tp={};if(S.tp[k])return;S.tp[k]=1;S.gold+=n;toast(m);sfx('lvl');flashT=.4;if(P)burst(P.x+5,P.y+8,18,'#ffe070',100,60);}
function updateGame(dt){
S.time+=dt;tipTick();
if(flashT>0)flashT-=dt;if(comboPop>0)comboPop-=dt;if(comboT>0){comboT-=dt;if(comboT<=0)comboN=0;}if(sayCD>0)sayCD-=dt;if(SAY){SAY.t-=dt;if(SAY.t<=0)SAY=null;}
if(P&&P.on&&Math.abs(P.vx)<6&&!P.atkT){idleT+=dt;if(idleT>9){idleT=0;say(pick(Q_I));}}else idleT=0;
if(P&&P.on&&Math.abs(P.vx)>50){dustT-=dt;if(dustT<=0){dustT=.11;burst(P.x+P.w/2-P.face*4,P.y+P.h-1,2,'#7a7a96',22,-14);}}
updatePlayer(dt);
if(mode!=='play')return;
syncRoom(false);
roomLogic();
for(const e of E)updEnemy(e,dt);
for(let i=E.length-1;i>=0;i--)if(E[i].dead)E.splice(i,1);
for(let i=CD.length-1;i>=0;i--)if(CD[i].dead)CD.splice(i,1);
if(fz<=0)updEP(dt);
updPP(dt);updPK(dt);
if(S.mp<maxMP())S.mp=Math.min(maxMP(),S.mp+dt*.25*(accV('mr')?2:1));
updFam(dt);
if(fz>0)fz-=dt;
const bm=bmOn();
if(bm!==bmPrev){bmPrev=bm;toast(bm?'🌙 야간 순찰 시작! 보상 2배, 받는 피해 1.3배':'🌅 야간 순찰 종료');if(bm)sfx('roar');}
achTick(dt);
const t=camTarget();
const k=Math.min(1,dt*9);
cam.x+=(t[0]-cam.x)*k;cam.y+=(t[1]-cam.y)*k;
if(winT>0){winT-=dt;if(winT<=0){mode='ending';dTimer=0;makeNG();}}
}
function step(dt){
T0+=dt;
if(mode==='play'){
if(edge.mute){setMute(!muted);toast(muted?'소리 끔':'소리 켬');}
if(edge.menu)openMenu();
else if(edge.map)go('map',0);
else if(edge.up&&NPC&&nearNPC()){go('shop',1);shopMsg=pick(['분실물 보관소는 옆 건물입니다','사원증은 팔지 않습니다','임시 출입증은 품절입니다','환불은 1층 안내 데스크로 가세요','전에도 두고 가셨잖아요']);}
else if(edge.down&&SVS.some(nearS)){buildWarp();if(warpL.length)go('warp',1);}
else if(freeze>0){freeze-=dt;updPT(dt);}
else{const sk=slow>0?.4:1;if(slow>0)slow-=dt;updateGame(dt*sk);updPT(dt);}
}else{
if(mode==='dead'){dTimer+=dt;updPT(dt);}
else if(mode==='ending')dTimer+=dt;
if(edge.mute&&mode!=='title')setMute(!muted);
uiStep();
}
for(const k in edge)edge[k]=false;
}
function equipSel(it){
if(!it)return;
if(it.k==='w')S.eq.w=it.i;
else if(it.k==='a')S.eq.a=it.i;
else if(it.k==='r')S.eq.r=S.eq.r===it.i?-1:it.i;
else S.sub=it.i;
S.hp=Math.min(S.hp,maxHP());sfx('pick');
}
function weather(th){
if(th.m!=='out')return;
g.fillStyle='rgba(170,190,255,.35)';
for(let i=0;i<60;i++){const x=((i*53+T0*50)%340)-10,y=((i*97+T0*230+i*13)%200)-6;g.fillRect(Math.round(x),Math.round(y),1,5);}
const ph=T0%12;
if(ph<.35){g.fillStyle='rgba(225,235,255,'+(.4*(1-ph/.35)).toFixed(2)+')';g.fillRect(0,0,W,H);if(!thun){thun=true;sfx('thunder');}}
else thun=false;
}
function readSA(){const d=document.createElement('div');d.style.cssText='position:fixed;left:0;top:0;padding:env(safe-area-inset-top) env(safe-area-inset-right) env(safe-area-inset-bottom) env(safe-area-inset-left);visibility:hidden;pointer-events:none';document.body.appendChild(d);const c=getComputedStyle(d);SAL=parseFloat(c.paddingLeft)||0;SAR=parseFloat(c.paddingRight)||0;SAT=parseFloat(c.paddingTop)||0;d.remove();}
function ttx(s,x,y,sz,col,al){u.font='bold '+Math.round(sz)+'px '+TFONT;u.textAlign=al||'center';u.shadowColor='#7050ff';u.shadowBlur=sz*.4;u.fillStyle=col;u.fillText(s,x,y);u.shadowBlur=0;}
function pnl(x,y,w,h,a){const gr=u.createLinearGradient(0,y,0,y+h);gr.addColorStop(0,'rgba(22,30,66,'+(a||.9)+')');gr.addColorStop(1,'rgba(8,10,26,'+(a||.9)+')');u.fillStyle=gr;rr(x,y,w,h,12);u.fill();u.strokeStyle='rgba(255,201,77,.6)';u.lineWidth=1.6;u.stroke();u.strokeStyle='rgba(255,255,255,.07)';u.lineWidth=1;rr(x+3,y+3,w-6,h-6,10);u.stroke();}
function bar(x,y,w,h,v,c1,c2){u.fillStyle=c2;rr(x,y,w,h,h/2);u.fill();if(v>0){u.fillStyle=c1;rr(x,y,Math.max(h,w*clamp(v,0,1)),h,h/2);u.fill();}}
function wrapT(s,w,sz,b){u.font=fnt(sz,b);const o=[];let c='';for(const ch of s){const t=c+ch;if(u.measureText(t).width>w&&c){o.push(c);c=ch===' '?'':ch;}else c=t;}if(c)o.push(c);return o;}
function reg(x,y,w,h,fn,adj,vis){
const i=nav.length;nav.push({fn,adj});
if(vis!==false)hits.push({x,y,w,h,fn:()=>{navI=i;navFollow=false;if(fn)fn();}});
return i===navI;
}
function list(id,x,y,w,h,rh,rows,draw){
const tot=rows.length*rh,mx=Math.max(0,tot-h);
sc[id]=clamp(sc[id]||0,0,mx);
scr.push({id,x,y,w,h,mx});
u.save();u.beginPath();u.rect(x,y,w,h);u.clip();
const rw=w-(mx?10:0);
for(let i=0;i<rows.length;i++){
const ry=y+i*rh-sc[id],vis=ry+rh*.5>y&&ry+rh*.5<y+h;
const on=draw(rows[i],x,ry,rw,rh-3,vis);
if(on&&navFollow){if(ry<y)sc[id]-=y-ry;else if(ry+rh>y+h)sc[id]+=ry+rh-(y+h);}
}
u.restore();
if(mx){const bh=Math.max(24,h*h/tot),by=y+(h-bh)*(sc[id]/mx);u.fillStyle='rgba(180,160,255,.5)';rr(x+w-6,by,5,bh,2.5);u.fill();}
}
function go(m,i){if(m==='title')titleT0=T0;mode=m;navI=i===undefined?0:i;navFollow=true;sc={};delArm=-1;}
function applyCfg(){
muted=!!cfg.mute;
if(AC){mg.gain.value=muted?0:.8;bgG.gain.value=.3*cfg.bgm/.8;sg.gain.value=.55*cfg.sfx/.8;}
document.body.classList.toggle('stick',!!cfg.stick);document.body.classList.toggle('float',cfg.stick===2);document.body.classList.toggle('lh',!!cfg.lh);
layout();
}
function toggleFS(){
try{if(document.fullscreenElement)document.exitFullscreen();else document.documentElement.requestFullscreen();}catch(e){}
}
function achTick(dt){
achT-=dt;
if(achT>0)return;
achT=1;
for(const a of ACH)if(!S.ach[a.id]&&a.c()){S.ach[a.id]=1;S.gold+=100;toast('🏆 '+a.n+' 달성 +100G');sfx('lvl');}
}
function setCh(){saveCfg();applyCfg();}
function setBody(b,id){
list(id,b.x,b.y,b.w,b.h,BU*2.7,SETR,(r,x,y,w,h,vis)=>{
const adj=d=>{
if(r.t==='s')cfg[r.k]=clamp(Math.round((cfg[r.k]+d*.1)*10)/10,0,1);
else if(r.t==='c')cfg[r.k]=(cfg[r.k]+d+r.o.length)%r.o.length;
else if(r.t==='b')cfg[r.k]=cfg[r.k]?0:1;
if(r.t!=='a')setCh();
};
const fn=r.k==='rot'?()=>DPRotate.toggle():r.t==='a'?toggleFS:(r.t==='s'?null:()=>adj(1));
const on=rrow(x,y,w,h,fn,r.t==='a'?null:adj,vis);
tx(r.n,x+12,y+h/2+BU*.36,BU,'#f0ecff','left',true);
const cx=x+w-12,s=h*.72,cy=y+(h-s)/2;
if(r.t==='s'){
const bw=Math.min(w*.3,170),bx=cx-s-8-bw;
bar(bx,y+h/2-4,bw,8,cfg[r.k],'#9a7aff','rgba(255,255,255,.15)');
u.fillStyle='rgba(60,44,120,.9)';rr(bx-8-s,cy,s,s,6);u.fill();rr(cx-s,cy,s,s,6);u.fill();
tx('−',bx-8-s/2,cy+s*.72,BU*1.2,'#fff','center',true);tx('+',cx-s/2,cy+s*.72,BU*1.2,'#fff','center',true);
if(vis){hitOnly(bx-8-s,cy,s,s,()=>adj(-1));hitOnly(cx-s,cy,s,s,()=>adj(1));}
}else if(r.t==='b'){
const pw=s*1.9,on2=!!cfg[r.k];
u.fillStyle=on2?'#7a5af0':'rgba(255,255,255,.18)';rr(cx-pw,cy,pw,s,s/2);u.fill();
u.fillStyle='#fff';u.beginPath();u.arc(on2?cx-s/2:cx-pw+s/2,cy+s/2,s*.38,0,7);u.fill();
}else if(r.t==='c'){
const t=r.o[cfg[r.k]];u.font=fnt(BU*.95,true);const pw=Math.max(s*2.4,u.measureText(t).width+24);
u.fillStyle='rgba(60,44,120,.9)';rr(cx-pw,cy,pw,s,s/2);u.fill();
tx(t,cx-pw/2,cy+s*.68,BU*.95,'#fff','center',true);
}else tx(r.k==='rot'?DPRotate.on?'켜짐':'꺼짐':document.fullscreenElement?'켜짐':'꺼짐',cx,y+h/2+BU*.36,BU*.95,'#b0a8dc','right',true);
return on;
});
}
function eqRows(){
const rows=[],st=[['레벨',S.level],['HP',Math.ceil(S.hp)+' / '+maxHP()],['MP',Math.floor(S.mp)+' / '+maxMP()],['공격력',atkTot()],['방어력',defTot()],['경험치',S.exp+' / '+expNext(S.level)],['골드',S.gold],['회복약 / 마나약',S.pots+' / '+S.eth],['숙련 보너스','+'+mastB()],['처치',S.kills],['난이도',DIFFN[S.diff===undefined?1:S.diff]+(S.ng?' · NG+'+S.ng:'')],['플레이',Math.floor(S.time/60)+'분']];
rows.push({h:'능력치'});
st.forEach(q=>rows.push({a:q[0],b:''+q[1]}));
rows.push({h:'능력'});
rows.push({a:'대시 / 이단 점프 / 벽 타기',b:(S.ab.dash?'●':'○')+' '+(S.ab.dj?'●':'○')+' '+(S.ab.wall?'●':'○')});
const hdr={w:'무기',a:'방어구',r:'장신구',s:'서브웨폰'};
let last='';
for(const it of menuItems()){if(it.k!==last){last=it.k;rows.push({h:hdr[it.k]});}rows.push({it});}
return rows;
}
function eqRow(r,x,y,w,h,vis){
if(r.h){tx(r.h,x+10,y+h/2+BU*.4,BU*1.05,'#ffe9a0','left',true);return false;}
if(r.a){tx(r.a,x+12,y+h/2+BU*.36,BU*.95,'#b8b0e8','left',true);tx(r.b,x+w-12,y+h/2+BU*.36,BU*.95,'#fff','right',true);return false;}
const it=r.it;let nm,st,eq;
if(it.k==='w'){nm=WPN[it.i].n;st='ATK '+WPN[it.i].atk;eq=S.eq.w===it.i;}
else if(it.k==='a'){nm=ARM[it.i].n;st='DEF '+ARM[it.i].def;eq=S.eq.a===it.i;}
else if(it.k==='r'){nm=ACC[it.i].n;st=ACC[it.i].d;eq=S.eq.r===it.i;}
else{const d=SUBD[S.subs[it.i]];nm=d.n;st='MP '+d.cost;eq=S.sub===it.i;}
const on=rrow(x,y,w,h,()=>equipSel(it),null,vis);
tx((eq?'▶ ':'   ')+nm,x+10,y+h/2+BU*.36,BU,eq?'#ffe890':'#f0ecff','left',eq);
tx(st,x+w-12,y+h/2+BU*.36,BU*.9,'#c0b8e8','right');
return on;
}
function release(k){held[k]=false;}
function setDir(k,on){if(on)press(k);else release(k);}
function frame(ts){
requestAnimationFrame(frame);
const fm=FULLM.has(mode);if(fm!==lastFull){lastFull=fm;layout();}
const pl=mode==='play';if(pl!==wasPlay){wasPlay=pl;uc.style.pointerEvents=pl?'none':'auto';document.body.classList.toggle('ui',!pl);}
const dt=Math.min(.05,(ts-last)/1000||0);last=ts;acc+=dt;
let n=0;
while(acc>=1/60&&n<5){step(1/60);acc-=1/60;n++;}
if(n===5)acc=0;
render();
}
function press(k){if(!held[k]){edge[k]=true;if(cfg.vib&&navigator.vibrate&&k!=='left'&&k!=='right'&&k!=='up'&&k!=='down')navigator.vibrate(7);}held[k]=true;}
function joyMove(e){
const r=joy.getBoundingClientRect(),cx=r.left+r.width/2,cy=r.top+r.height/2,rad=r.width/2,dx=e.clientX-cx,dy=e.clientY-cy,d=Math.hypot(dx,dy)||1,m=Math.min(d,rad*.62);
knob.style.transform='translate('+(dx/d*m)+'px,'+(dy/d*m)+'px)';
const t=rad*.26;
setDir('left',dx<-t);setDir('right',dx>t);setDir('up',dy<-t*1.5);setDir('down',dy>t*1.5);
}
