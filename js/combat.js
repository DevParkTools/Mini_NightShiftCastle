'use strict';
function burst(x,y,n,c,sp,gv){for(let i=0;i<n&&PT.length<260;i++){const a=rnd(0,6.283),v=rnd(.3,1)*(sp||60);PT.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v-20,l:rnd(.3,.7),m:.7,c,s:Math.random()<.4?2:1,g:gv===undefined?200:gv});}}
function hurtP(d0,fromX){
if(P.dashT>0&&!P.pf&&mode==='play'){P.pf=true;slow=.8;S.pd=(S.pd||0)+1;S.mp=Math.min(maxMP(),S.mp+4);num(P.x-6,P.y-6,'완벽 회피','#a0e8ff');sfx('dj');}
if(P.inv>0||mode!=='play'||S.hp<=0)return false;
const d=Math.max(1,Math.round((d0-defTot()*.75)*[.7,1,1.35][S.diff===undefined?1:S.diff]*(bmOn()?1.3:1)));
S.hp-=d;P.inv=1;P.hurtT=.26;if(Math.random()<.45)say(pick(Q_H));if(S.hp>0&&S.hp<mh0()*.25)say('체력이 얼마 남지 않았습니다');P.atkT=0;
P.vx=((P.x+P.w/2)<fromX?-1:1)*110;P.vy=-140;P.dashT=0;P.wall=0;
sfx('hurt');shake=.18;if(cfg.vib&&navigator.vibrate)navigator.vibrate(40);num(P.x,P.y-4,'-'+d,'#ff6070');burst(P.x+5,P.y+10,8,'#ff4060',70);
if(S.hp<=0)die();
return true;
}
function die(){
deadQ=S.deaths===0?'사인: 로비 게이트에 끼임':pick(Q_D);
S.hp=0;mode='dead';dTimer=0;S.deaths++;setTrack('none');
burst(P.x+5,P.y+11,30,'#c02040',100);
}
function masterKill(e){
const c=(S.kc[e.t]=(S.kc[e.t]||0)+1);
if(c===10||c===30||c===70)toast('순찰 숙련 달성! 공격력 +1');
if(S.time<240||Math.random()<.55)PK.push({k:'g',x:e.x+e.w/2-3,y:e.y,w:6,h:6,vy:-110,life:12,v:Math.max(1,Math.round(e.exp*rnd(.8,1.6)*(bmOn()?2:1)*(S.time<240?2.2:1)))});
comboN=comboT>0?comboN+1:1;comboT=3.2;comboPop=.3;num(e.x,e.y-10,'+'+e.exp+'xp','#bfe6ff');
if(comboN>=3&&comboN%2===1){const cb=comboN*3;S.gold+=cb;num(e.x,e.y-22,'+'+cb+'G','#ffe070');}
if(comboN===5)say('5콤보. 복도가 조용하다',2);else if(comboN===10)say('10콤보. 경비실이 눈치챘다',2);else if(comboN===20)say('20콤보. 건물이 비었다',2);
if(S.kills===5)gift('k5',80,'🎁 5번째 처치 보너스 +80G');
}
function damageE(e,dmg,kb){
if(e.dead||e.inv)return;
if(e.t==='knight'&&((P.x+P.w/2)-(e.x+e.w/2))*e.face>0){dmg=Math.max(1,Math.floor(dmg*.3));sfx('clank');}
e.hp-=dmg;e.flash=.1;
num(e.x+e.w/2-4,e.y-4,''+dmg,'#fff');sfx('hit');burst(e.x+e.w/2,e.y+e.h/2,5,'#ffffff',70);
if(!e.boss&&!e.fixed){e.kbT=.14;e.kbv=sgn(e.x+e.w/2-(P.x+P.w/2))*(kb||50);}
if(e.hp<=0)killE(e);
}
function killE(e){
if(e.boss){e.dying=2.4;e.inv=true;EP.length=0;sfx('boom');return;}
e.dead=true;S.kills++;tip('k1','🎉 첫 처치!');if(S.kills%4===0)say(pick(Q_K));gainExp(e.exp);sfx('kill');masterKill(e);burst(e.x+e.w/2,e.y+e.h/2,14,e.t==='ghost'?'#c8d8ff':'#d8c0ff',90);
if(Math.random()<.3)PK.push({k:'h',x:e.x+e.w/2-4,y:e.y,w:8,h:8,vy:-100,life:12});
}
function hitAll(box,dmg,kb,id,melee){
let hn=0;
for(const e of E){if(e.dead||e.dying||e.hid===id)continue;if(ov(box,e)){e.hid=id;damageE(e,dmg,kb);hn++;}}
if(melee&&hn&&curW().ls&&S.hp<maxHP())S.hp=Math.min(maxHP(),S.hp+curW().ls*hn);
for(const c of CD){if(c.dead||c.hid===id)continue;if(ov(box,c)){c.hid=id;breakCandle(c);}}
if(melee){
const x0=Math.floor(box.x/T),x1=Math.floor((box.x+box.w)/T),y0=Math.floor(box.y/T),y1=Math.floor((box.y+box.h)/T);
for(let ty=y0;ty<=y1;ty++)for(let tx=x0;tx<=x1;tx++)if(tAt(tx,ty)===4){setT(tx,ty,0);S.brk.push(ty*TW+tx);sfx('brk');burst(tx*T+8,ty*T+8,12,'#c8c0b0',80);}
}
}
function hitOnly(x,y,w,h,fn){hits.push({x,y,w,h,fn});}
function fire(x,y){for(let i=hits.length-1;i>=0;i--){const h=hits[i];if(inR(x,y,h)){h.fn();return;}}}
