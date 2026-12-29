'use strict';
function fillT(x,y,w,h,v){for(let j=0;j<h;j++)for(let i=0;i<w;i++)setT(x+i,y+j,v);}
function camTarget(){
const rx0=R.cx*CW*T,ry0=R.cy*CH*T,rx1=(R.cx+R.cw)*CW*T,ry1=(R.cy+R.ch)*CH*T;
return[clamp(P.x+P.w/2-W/2,rx0,rx1-W),clamp(P.y+P.h/2-H/2+10,ry0,ry1-H)];
}
function camSnap(){const t=camTarget();cam.x=t[0];cam.y=t[1];}
function drawSwing(){
const p=P;if(p.atkT<=0)return;
const w=curW(),pr=clamp(1-p.atkT/w.dur,0,1),f=p.face;
const a=-2+2.9*pr,sx=p.x+p.w/2+f*3-ox,sy=p.y+10-oy,len=w.reach+3;
const a0=Math.max(-2,a-1.3);
if(a>a0){
g.save();g.translate(sx,sy);g.scale(f,1);
g.globalCompositeOperation='lighter';
for(let k=0;k<3;k++){
g.strokeStyle=k===2?'rgba(230,245,255,.55)':'rgba(120,170,255,.22)';
g.lineWidth=k===2?1.2:6-k*2;
g.beginPath();g.arc(0,0,len-2-k,a0+k*.25,a);g.stroke();
}
g.restore();
}
const id=S.eq.w,wi=WPNF[id]||WPNF[0],m=GFXD.meta[wi];
if(!ATL||!m)return;
g.save();g.translate(sx,sy);g.scale(f,1);g.rotate(a);
const k=1/m[6],s=Math.min(1.35,len/(m[2]*k-m[4]*k));
g.drawImage(ATL,m[0],m[1],m[2],m[3],-m[4]*k*s+2,-m[5]*k*s,m[2]*k*s,m[3]*k*s);
g.restore();
}
const dsR=new DPFX.Ribbon(14);
function drawPlayer(){
const p=P,f=p.face,cx=p.x+p.w/2-ox,foot=p.y+22-oy;
if(p.dashT>0)dsR.push(p.x+p.w/2,p.y+11,50);else dsR.fade();
dsR.draw(g,ox,oy,17,'#8fb0ff',.6);
if(p.hurtT<=0&&p.inv>0&&p.dashT<=0&&Math.floor(p.inv*18)%2)return;
const run=p.on&&Math.abs(p.vx)>8;
let n;
if(p.dashT>0)n='p_dash';
else if(p.atkT>0)n=ATKF[Math.min(2,Math.floor(clamp(1-p.atkT/curW().dur,0,.99)*3))];
else if(p.wall)n='p_wall';
else if(!p.on)n=p.vy<0?'p_jump':'p_fall';
else if(run)n=RUNF[Math.floor(T0*13)%6];
else n=Math.sin(T0*3.2)>.3?'p_idle1':'p_idle0';
if(p.dashT>0){for(let i=3;i>=1;i--){g.globalAlpha=.34-i*.08;art(n,cx-f*i*8,foot,f,true);}g.globalAlpha=1;}
art(n,cx,foot,f,p.hurtT>0);
drawSwing();
}
function drawEnemy(e){
const f=e.face||1,cx=e.x+e.w/2-ox,by=e.y+e.h-oy,tm=T0,fl=e.flash>0;
let al=1;
if(e.al!==undefined&&e.al<1)al=Math.max(.05,e.al);
const moving=Math.abs(e.vx)>1;
let n,dy=0;
switch(e.t){
case 'bat':n=EF.bat[Math.floor(tm*14+e.id)%2];break;
case 'medu':n=EF.medu[Math.floor(tm*8+e.id)%2];break;
case 'ghost':n=EF.ghost[Math.floor(tm*5)%2];al*=.68+.2*Math.sin(tm*3+e.id);dy=Math.sin(tm*4+e.id);break;
case 'imp':n=EF.imp[Math.floor(tm*9+e.id)%2];break;
case 'turret':n=EF.turret[(e.fl>0||Math.floor(tm*2)%2)?1:0];break;
case 'skel':n=EF.skel[e.on&&moving?Math.floor(tm*6)%2:0];break;
case 'zomb':case 'knight':case 'axear':n=EF[e.t][moving?Math.floor(tm*4)%2:0];break;
case 'bone':n=e.st==='prep'?'bonep':(e.st==='walk'?(Math.floor(tm*5)%2?'bone1':'bone0'):'bonei');break;
case 'garg':n=(e.st==='swoop'||e.st==='swoopPrep')?'garg2':(Math.sin(tm*13)>0?'garg0':'garg1');break;
case 'count':{
const fly=e.y+e.h<(R.cy*CH+CH-1)*T-2;
if(e.st==='slash')n='count_slash';
else if(e.st==='slashPrep')n='count_prep';
else if(e.st==='bats'||e.st==='pillar'||e.st==='wave')n='count_cast';
else n=fly?'count_fly':'count_idle';
break;}
}
if(!e.fly&&e.t!=='count'){g.fillStyle='rgba(0,0,0,.3)';g.beginPath();g.ellipse(cx,by,e.w*.6,1.6,0,0,7);g.fill();}
g.globalAlpha=al;
art(n,cx,by+dy,f,fl);
g.globalAlpha=1;
}
function drawEP(p){
const x=p.x-ox,y=p.y-oy;
switch(p.k){
case 'bone':art('ep_bone',x+4,y+4,1,false,T0*14);break;
case 'axe':art('axe',x+5,y+5,p.vx<0?-1:1,false,T0*14);break;
case 'skull':art('skull',x,y+3.5,p.vx>0?1:-1);break;
case 'fire':drawGlow(x+4,y+4,.6);art('fire',x,y+8,1);break;
case 'wave':art('wave',x+p.w/2,y+p.h/2,p.vx<0?-1:1);break;
case 'batp':art(Math.floor(T0*16)%2?'batp1':'batp0',x+4,y+3,1);break;
case 'pillar':{
if(p.wd>0){g.fillStyle='rgba(255,60,60,'+(.15+.15*Math.sin(T0*30)).toFixed(2)+')';g.fillRect(x,y,p.w,p.h);g.fillStyle='rgba(255,120,120,.6)';g.fillRect(x+p.w/2-1,y,2,p.h);}
else{g.globalCompositeOperation='lighter';g.fillStyle='rgba(255,70,20,.75)';g.fillRect(x,y,p.w,p.h);g.fillStyle='rgba(255,190,70,.75)';g.fillRect(x+3,y,p.w-6,p.h);g.fillStyle='rgba(255,255,230,.85)';g.fillRect(x+6,y,p.w-12,p.h);g.globalCompositeOperation='source-over';
for(let yy=(T0*90)%24;yy<p.h;yy+=24)art(FLAMEF[Math.floor(T0*12+yy)%3],x+p.w/2-8,y+p.h-yy,1);}
break;}
}
}
function drawPP(p){
const x=p.x-ox,y=p.y-oy,f=p.vx>=0?1:-1;
if(p.k!=='flame')DPFX.streak(g,x+5,y+4,p.vx,p.vy||0,20,6,'#bfd4ff',.6);
if(p.k==='dagger')art('dagger',x+(f>0?0:8),y+4,f);
else if(p.k==='axe')art('p_axe',x+5,y+5,f,false,T0*16);
else if(p.k==='orb'){drawGlow(x+3,y+3,.5);art('p_orb',x,y+6,1);}
else if(p.k==='holy')art('holy',x,y+8,f);
else if(p.k==='flame'){drawGlow(x+8,y+8,.45);art(FLAMEF[Math.floor(T0*14+p.x)%3],x,y+12,1);}
else art('cross',x+6,y+6,1,false,T0*9);
}
function drawVig(){g.drawImage(VIG,0,0);}
const wall1=(x,y)=>tAt(x,y)===1;
function skyClouds(){
g.globalAlpha=.5;
for(let i=0;i<4;i++){const w=130+i*26,p=320+w*2;g.drawImage(DPFX.cloud(i%3,'#8d9ee0','#141a3a'),(((i*151+T0*(4+i)-cam.x*.2)%p)+p)%p-w,-14+i*11,w,w*.42);}
g.globalAlpha=1;
}
function drawWorld(){
const th=TD[R.theme],bg=scaled(R.theme);
g.fillStyle=th.a;g.fillRect(0,0,W,H);
const bx=-Math.floor((cam.x*.35)%320),by=-Math.floor((cam.y*.25)%192);
if(bg)for(let i=0;i<=1;i++)for(let j=0;j<=1;j++)g.drawImage(bg,bx+i*320,by+j*192,320,192);
if(th.m==='out'&&DPFX.on)skyClouds();
const ts=scaledT(R.theme);
const tx0=Math.floor(ox/T),ty0=Math.floor(oy/T);
for(let ty=ty0;ty<=ty0+12;ty++)for(let tx=tx0;tx<=tx0+20;tx++){
if(tx<0||ty<0||tx>=TW||ty>=TH)continue;
const t=tiles[ty*TW+tx];if(!t)continue;
let v;
if(t===1){const up=tAt(tx,ty-1);v=(up===0||up===2||up===3)?2:(((tx*31+ty*17)&3)===0?1:0);}
else if(t===2)v=3;else if(t===3)v=4;else if(t===4)v=5;else v=6;
const cr=cellRoom[Math.floor(ty/CH)*GW+Math.floor(tx/CW)];
const set=cr>=0?scaledT(rooms[cr].theme):ts;
if(set)g.drawImage(set[v],tx*T-ox,ty*T-oy,16,16);
}
if(DPFX.on)for(let ty=ty0;ty<=ty0+12;ty++)for(let tx=tx0;tx<=tx0+20;tx++){
if(tx<0||ty<0||tx>=TW||ty>=TH||tiles[ty*TW+tx]===1)continue;
const m=DPFX.aoMask(wall1,tx,ty);if(m)g.drawImage(DPFX.ao(m),tx*T-ox,ty*T-oy,16,16);
}
for(const s of SVS){
const x=s.x-ox,y=s.y-oy;
drawGlow(x+6,y+8,.5+.15*Math.sin(T0*3));
art('save',x+6,y+22,1);
}
for(const c of CD){
const x=c.x-ox,y=c.y-oy;
drawGlow(x+3,y,.45+.1*Math.sin(T0*9+c.x));
art(Math.floor(T0*8+c.x)%2?'candle1':'candle0',x+3,y+10,1);
}
for(const c of CK)art(c.open?'chest1':'chest0',c.x-ox+7,c.y-oy+12,1);
if(NPC){const x=NPC.x-ox,y=NPC.y-oy;drawGlow(x+13,y+14,.45);art('npc',x+6,y+22,1);}
for(const o of ORB){
const x=o.x-ox,y=o.y-oy+Math.sin(o.t*3)*2;
drawGlow(x+6,y+6,.9);
art('orb',x+6,y+6,Math.sin(o.t*2)<0?-1:1);
}
for(const p of PK){
const x=p.x-ox,y=p.y-oy;
if(p.life<3&&Math.floor(T0*10)%2)continue;
if(p.k==='h')art('pk_h',x,y+8,1);
else if(p.k==='g')art('pk_g',x,y+7,1);
else art('pk_pot',x,y+10,1);
}
if(FM&&S.fam){const x=FM.x-ox,y=FM.y-oy;drawGlow(x,y,.6);art('fam',x,y+Math.sin(T0*5),1);}
for(const e of E)drawEnemy(e);
drawPlayer();
for(const p of EP)drawEP(p);
for(const p of PP)drawPP(p);
for(const p of PT){g.globalAlpha=clamp(p.l/p.m,0,1);g.fillStyle=p.c;g.fillRect(Math.round(p.x-ox),Math.round(p.y-oy),p.s,p.s);}
g.globalAlpha=1;
weather(th);
drawVig();
if(cfg.shake)DPFX.rise(P.dashT>DASHT*.8?.19:shake,.18,.4,(P.x-ox)/W,(P.y+10-oy)/H);
DPFX.radial(g,cv);
}
function tx(s,x,y,sz,col,al,bold){u.font=fnt(sz,bold);u.textAlign=al||'left';u.fillStyle=col;u.fillText(s,x,y);}
function txo(s,x,y,sz,col,al,bold){u.font=fnt(sz,bold);u.textAlign=al||'left';u.lineWidth=Math.max(2,sz*.22);u.strokeStyle='rgba(0,0,0,.85)';u.lineJoin='round';u.strokeText(s,x,y);u.fillStyle=col;u.fillText(s,x,y);}
function rr(x,y,w,h,r){u.beginPath();u.moveTo(x+r,y);u.arcTo(x+w,y,x+w,y+h,r);u.arcTo(x+w,y+h,x,y+h,r);u.arcTo(x,y+h,x,y,r);u.arcTo(x,y,x+w,y,r);u.closePath();}
function rrow(x,y,w,h,fn,adj,vis,sel0){
const on=reg(x,y,w,h,fn,adj,vis&&y+h/2>0);
u.fillStyle=on?'rgba(130,100,240,.6)':'rgba(255,255,255,.05)';rr(x,y,w,h,6);u.fill();
if(on){u.strokeStyle='#d8c8ff';u.lineWidth=1.5;u.stroke();}
return on;
}
function drawMap(x0,y0,cw,ch,cur){
for(let cy=0;cy<GH;cy++)for(let cx=0;cx<GW;cx++){
const id=cy*GW+cx,rid=cellRoom[id];
if(rid<0||!S.vis[id])continue;
const r=rooms[rid],px=x0+cx*cw,py=y0+cy*ch,lw=Math.max(1,cw/9);
u.fillStyle=mapColor(r);u.fillRect(px,py,cw,ch);
u.fillStyle='#d8dcff';
const ln=(side,nx,ny,key)=>{
if(nx>=0&&ny>=0&&nx<GW&&ny<GH&&cellRoom[ny*GW+nx]===rid)return;
const lk=linkSet.has(key),gp=Math.max(1,Math.floor((side<2?cw:ch)/3));
if(side===0){if(lk){u.fillRect(px,py,gp,lw);u.fillRect(px+cw-gp,py,gp,lw);}else u.fillRect(px,py,cw,lw);}
else if(side===1){if(lk){u.fillRect(px,py+ch-lw,gp,lw);u.fillRect(px+cw-gp,py+ch-lw,gp,lw);}else u.fillRect(px,py+ch-lw,cw,lw);}
else if(side===2){if(lk){u.fillRect(px,py,lw,gp);u.fillRect(px,py+ch-gp,lw,gp);}else u.fillRect(px,py,lw,ch);}
else{if(lk){u.fillRect(px+cw-lw,py,lw,gp);u.fillRect(px+cw-lw,py+ch-gp,lw,gp);}else u.fillRect(px+cw-lw,py,lw,ch);}
};
ln(0,cx,cy-1,'D'+cx+','+(cy-1));ln(1,cx,cy+1,'D'+cx+','+cy);ln(2,cx-1,cy,'R'+(cx-1)+','+cy);ln(3,cx+1,cy,'R'+cx+','+cy);
if(r.sv.length&&r.cx===cx&&r.cy===cy){u.fillStyle='#b0ffd8';u.fillRect(px+cw/2-lw,py+ch/2-lw,lw*2,lw*2);}
}
if(cur&&P&&Math.floor(T0*3)%2){
const cx=clamp(Math.floor((P.x+P.w/2)/(CW*T)),0,GW-1),cy=clamp(Math.floor((P.y+P.h/2)/(CH*T)),0,GH-1);
u.fillStyle='#ffffff';u.fillRect(x0+cx*cw+cw/2-cw*.2,y0+cy*ch+ch/2-cw*.2,cw*.4,cw*.4);
}
}
function drawDiff(){
const b=scr_('🚪 출입 방식 · 파일 '+(pendSlot+1),()=>go('slots',1));
const D=[['🎒 방문객 모드','받는 피해 -30%'],['💼 직원 모드','권장 난이도'],['👔 출입 금지 모드','받는 피해 +35% · 적 체력 +25%']];
const bh=clamp((b.h-16)/3,BU*4,BU*6.5);
D.forEach((d,i)=>{const y=b.y+i*(bh+8);btn(b.x,y,b.w,bh,'',()=>startNew(pendSlot,i));tx(d[0],b.x+b.w/2,y+bh*.48,BU*1.6,'#fff','center',true);tx(d[1],b.x+b.w/2,y+bh*.78,BU,'#d0c8f0','center');});
}
function drawWarp(){
const b=scr_('저장 석상 이동',()=>go('play'));
list('warp',b.x,b.y,b.w,b.h,BU*3,warpL.map((w,i)=>({w,i})),(r,x,y,w,h,vis)=>{
const on=rrow(x,y,w,h,()=>doWarp(r.i),null,vis);
tx(r.w.l,x+14,y+h/2+BU*.38,BU*1.1,'#e8fff4','left',true);
tx('이동',x+w-14,y+h/2+BU*.36,BU*.95,'#9ad8c0','right',true);
return on;
});
}
function drawMapScr(){
const b=scr_('사옥 지도',()=>go('play'));
const cw=Math.min(b.w/GW,(b.h-BU*5)/(GH*.62)),ch=cw*.62,mx=b.x+(b.w-cw*GW)/2,my=b.y+BU*.5;
drawMap(mx,my,cw,ch,true);
const ly=my+ch*GH+BU*1.6;
u.fillStyle='#8a2a3a';u.fillRect(b.x+6,ly-BU*.8,BU,BU);tx('보스',b.x+BU*1.6,ly,BU*.9,'#d8d0f0');
u.fillStyle='#2a7a5a';u.fillRect(b.x+BU*5,ly-BU*.8,BU,BU);tx('저장',b.x+BU*6.6,ly,BU*.9,'#d8d0f0');
u.fillStyle='#4a4a96';u.fillRect(b.x+BU*10,ly-BU*.8,BU,BU);tx('일반',b.x+BU*11.6,ly,BU*.9,'#d8d0f0');
tx((R?R.name:'')+' · 탐험 '+mapPct()+'%',b.x+b.w-6,ly,BU,'#fff','right',true);
}
function drawDead(){
const a=clamp(dTimer/1.2,0,.85);
u.fillStyle='rgba(20,0,6,'+a+')';u.fillRect(0,0,VW,VH);
if(dTimer>.5){u.globalAlpha=clamp((dTimer-.5)/.8,0,1);ttx('출입 거부',VW/2,VH*.36,Math.min(VW*.14,80),'#d02030');tx(deadQ,VW/2,VH*.36+Math.min(VW*.08,44),BU*1.15,'#ffd0d0','center',true);u.globalAlpha=1;}
if(dTimer>1.4){
const bw=Math.min(300,VW*.8),bh=clamp(BU*3,38,52),x=(VW-bw)/2,y=VH*.5;
btn(x,y,bw,bh,'다시 들어가기',()=>{if(dTimer>1.4)respawn();});
btn(x,y+bh+10,bw,bh,'타이틀로 나가기',()=>{refreshSave();setTrack('castle',0);go('title',0);});
}
}
function drawEnding(){
u.fillStyle='rgba(0,0,0,'+clamp(dTimer/1.5,0,.92)+')';u.fillRect(0,0,VW,VH);
if(dTimer<1)return;
u.globalAlpha=clamp(dTimer-1,0,1);
ttx('사원증 찾음',VW/2,VH*.28,Math.min(VW*.12,72),'#f0e0ff');
tx('사원증을 찾았다. 이번에는 우산을 놓고 왔다.',VW/2,VH*.28+BU*3,BU*1.2,'#d0c8f0','center');
tx('레벨 '+ES.lv+' · 플레이 '+Math.floor(ES.time/60)+'분 · 탐험 '+ES.pct+'% · 사망 '+ES.deaths+'회',VW/2,VH*.28+BU*5.2,BU*1.05,'#ffe9a0','center',true);
tx('뉴게임+ 가 저장되었습니다. 이어하기로 더 강한 적에 도전하세요.',VW/2,VH*.28+BU*7,BU*.95,'#b8f0ff','center');
u.globalAlpha=1;
if(dTimer>2.5){const bw=Math.min(280,VW*.8),bh=clamp(BU*3,38,52);btn((VW-bw)/2,VH*.28+BU*9,bw,bh,'타이틀로',()=>{refreshSave();go('title',0);});}
}
function drawUI(){
u.setTransform(DPR,0,0,DPR,0,0);
u.clearRect(0,0,VW,VH);
hits=[];nav=[];scr=[];backFn=null;
switch(mode){
case 'title':drawTitle();break;
case 'slots':drawSlots();break;
case 'diff':drawDiff();break;
case 'help':helpBody(scr_('조작법',()=>go('title',0)),'help');break;
case 'menu':drawMenu();break;
case 'shop':drawShop();break;
case 'warp':drawWarp();break;
case 'map':drawMapScr();break;
case 'dead':drawHUD();drawDead();break;
case 'ending':drawEnding();break;
case 'play':drawHUD();break;
}
if(navI>=nav.length)navI=Math.max(0,nav.length-1);
}
function render(){
g.setTransform(RS,0,0,RS,0,0);g.imageSmoothingEnabled=true;g.imageSmoothingQuality='medium';
let sx=0,sy=0;
if(shake>0&&cfg.shake){sx=Math.round(rnd(-1.5,1.5));sy=Math.round(rnd(-1.5,1.5));}
ox=Math.round(cam.x)+sx;oy=Math.round(cam.y)+sy;
if(FULLM.has(mode)){if(panX||panY){panX=0;panY=0;cv.style.left='0px';cv.style.top='0px';SR={x:VR.x,y:VR.y,w:CWd,h:CHd};}}
else{
const tx_=P?(P.x+P.w/2-ox)*ZM:CWd/2,ty_=P?(P.y+P.h*.5-oy)*ZM:CHd/2;
const nx=Math.round(clamp(tx_-VR.w*.5,0,Math.max(0,CWd-VR.w))),ny=Math.round(clamp(ty_-VR.h*.55,0,Math.max(0,CHd-VR.h)));
if(nx!==panX||ny!==panY){panX=nx;panY=ny;cv.style.left=-nx+'px';cv.style.top=-ny+'px';}
SR={x:VR.x-panX,y:VR.y-panY,w:CWd,h:CHd};
}
if(FULLM.has(mode))drawTitleBG();
else if(R&&P&&mode!=='help'){drawWorld();if(fz>0){g.fillStyle='rgba(110,170,255,.14)';g.fillRect(0,0,W,H);}if(slow>0){g.fillStyle='rgba(120,200,255,.08)';g.fillRect(0,0,W,H);}if(bmOn()){g.fillStyle='rgba(170,10,30,.17)';g.fillRect(0,0,W,H);}}
else{g.fillStyle='#000';g.fillRect(0,0,W,H);}
drawUI();
}
function layout(){
VW=innerWidth;VH=innerHeight;DPR=DPQuality.ratio;PORT=VH>VW*1.1;
let w,h,x,y;
readSA();
let vw,vh;
if(FULLM.has(mode)){w=Math.max(VW,VH*W/H);h=w*H/W;x=(VW-w)/2;y=(VH-h)/2;vw=w;vh=h;}
else if(PORT){ZM=Math.max(VW/W*(cfg.fill?1.6:1),cfg.fill?VH*.48/H:0);w=W*ZM;h=H*ZM;x=0;y=SAT;vw=VW;vh=Math.min(h,VH*.5);}
else{const fit=Math.min(VW/W,VH/H),cov=Math.max(VW/W,VH/H);ZM=cfg.fill?Math.min(cov,fit*1.5):fit;w=W*ZM;h=H*ZM;x=Math.max(0,(VW-w)/2);y=Math.max(0,(VH-h)/2);vw=Math.min(VW,w);vh=Math.min(VH,h);}
if(FULLM.has(mode))ZM=w/W;
VR={x,y,w:vw,h:vh};CWd=w;CHd=h;panX=0;panY=0;
SR={x,y,w,h};
stage.style.width=Math.round(vw)+'px';stage.style.height=Math.round(vh)+'px';stage.style.left=Math.round(x)+'px';stage.style.top=Math.round(y)+'px';
cv.style.width=Math.round(w)+'px';cv.style.height=Math.round(h)+'px';cv.style.left='0px';cv.style.top='0px';
RS=clamp(Math.round(w*DPR/W),1,6);
if(cv.width!==W*RS){cv.width=W*RS;cv.height=H*RS;}
g.setTransform(RS,0,0,RS,0,0);g.imageSmoothingEnabled=true;g.imageSmoothingQuality='medium';
uc.width=Math.round(VW*DPR);uc.height=Math.round(VH*DPR);
BU=clamp(Math.min(VW,VH*1.25)/30,11,19);
const base=clamp(Math.min(VW,VH)*.15,48,92)*[.85,1,1.2][cfg.sz===undefined?1:cfg.sz];
pad.style.setProperty('--b',base+'px');pad.style.setProperty('--op',String(cfg.op));
}
