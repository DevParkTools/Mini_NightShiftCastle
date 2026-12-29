'use strict';
function toast(s){toasts.push({s,t:3.2});if(toasts.length>3)toasts.shift();}
function menuYs(items){const o=[];let y=20,last='';for(const it of items){if(it.k!==last){last=it.k;y+=12;}o.push(y);y+=10;}return o;}
function roomLogic(){
if(R.boss&&!S.boss[R.key]&&!BOSS){
const tx=(P.x+P.w/2)/T-R.cx*CW,tr=R.trig;
if((tr[0]==='ge'&&tx>=tr[1])||(tr[0]==='le'&&tx<=tr[1]))startBoss();
}
}
function tip(k,m){if(!S.tp)S.tp={};if(S.tp[k])return;S.tp[k]=1;toast(m);}
function tipTick(){
const t=S.time,tc=document.body.classList.contains('touch');
if(t>3.5)gift('g1',100,'🎁 입장 선물 100G');
if(t>100)gift('g2',150,'🎁 1분 40초 경과 +150G. 자리까지 아직 멀었습니다');
if(t>240)gift('g3',250,'🎁 4분 경과 +250G. 책상 불은 켜 두고 나왔습니다');
if(t>1.5)tip('mv',tc?'🕹 왼쪽 화면을 누르고 밀면 이동합니다':'← → 키로 이동합니다');
if(t>7)tip('jp',tc?'⏫ 점프 ⚔️ 공격 버튼으로 싸웁니다':'X 점프 · Z 공격');
if(t>22)tip('sv','💾 푸른 석상에서 저장할 수 있습니다');
if(t>45)tip('sh','🛒 보라색 상인이 회복약을 팝니다');
if(t>80)tip('mn',tc?'☰ 메뉴에서 장비를 바꿀 수 있습니다':'Esc 메뉴 · M 지도 · H 회복약');
if(t>150)tip('ab','👹 보스를 잡으면 새 출입 권한을 얻습니다');
}
function menuItems(){
const o=[];
S.inv.w.forEach(i=>o.push({k:'w',i}));
S.inv.a.forEach(i=>o.push({k:'a',i}));
S.inv.r.forEach(i=>o.push({k:'r',i}));
S.subs.forEach((s,i)=>o.push({k:'s',i}));
return o;
}
function drawTitleBG(){
g.fillStyle=TD.night.a;g.fillRect(0,0,W,H);
if(BG.night)g.drawImage(BG.night,0,0,320,192);
for(let i=0;i<5;i++){
const x=((T0*20+i*80)%360)-20,y=40+Math.sin(T0*2+i)*14+i*10;
art(Math.floor(T0*14+i)%2?'bat1':'bat0',x,y,1);
}
titleCastle();
for(let i=0;i<16;i++){const px=((i*71+Math.sin(T0*1.2+i)*16)%(W+24)+W+24)%(W+24)-8,py=((T0*(16+i%5*4)+i*37)%214)-12,wd=Math.abs(Math.sin(T0*2+i))>.5?4:2;g.fillStyle='rgba(245,245,255,'+(.35+(i%3)*.12)+')';g.fillRect(Math.round(px),Math.round(py),wd,3);}
if(mode==='title')titleMascot();
drawVig();
}
function titleMascot(){
const wide=VW>VH*1.3&&VH<520,k=SR.w/W;
let px,fy,sc;
if(wide){px=VW*.45;fy=160;sc=2.2;}else if(VW>560){px=VW/2-Math.min(340,VW*.84)/2-80;fy=176;sc=2.4;}else{px=VW/2;fy=181;sc=1.8;}
const lx=(px-SR.x)/k,f=1,bob=Math.sin(T0*3)>.3?1:0;
g.save();g.translate(lx,fy);g.scale(sc,sc);
g.fillStyle='rgba(0,0,0,.4)';g.beginPath();g.ellipse(0,0,10,1.8,0,0,7);g.fill();
const top=-25;
art(MASF[Math.sin(T0*3)>.3?1:0],0,1,1);
for(let i=0;i<3;i++){g.fillStyle='rgba(255,255,255,'+(.5-i*.14)+')';g.fillRect(Math.round(4+Math.sin(T0*3+i*1.5)*1.5),Math.round(top+6-i*3-(T0*6%3)),1,2);}
g.restore();
MX=SR.x+lx*k;MY=SR.y+(fy-25*sc-2)*k;
}
function titleCastle(){
if(CASTLE)g.drawImage(CASTLE,0,0,320,192);
const ph=T0%9;
if(ph<.25){g.fillStyle='rgba(225,235,255,'+(.35*(1-ph/.25)).toFixed(2)+')';g.fillRect(0,0,W,H);}
}
function btn(x,y,w,h,label,fn,o){
o=o||{};
const on=reg(x,y,w,h,o.dis?null:fn,o.adj);
const rd=Math.min(12,h*.3);
if(o.col&&!o.pri){u.fillStyle=o.col;}else{const gr=u.createLinearGradient(0,y,0,y+h);if(o.dis){gr.addColorStop(0,'#3a3c50');gr.addColorStop(1,'#2a2c3c');}else if(o.pri){gr.addColorStop(0,on?'#ffe48c':'#ffd263');gr.addColorStop(1,on?'#ffb43c':'#f29a2c');}else{gr.addColorStop(0,on?'#43569e':'#2a3872');gr.addColorStop(1,on?'#2c3c7c':'#18204a');}u.fillStyle=gr;}
if(on&&!o.dis){u.shadowColor=o.pri?'#ffb43c':'#6f86ff';u.shadowBlur=14;}
rr(x,y,w,h,rd);u.fill();u.shadowBlur=0;
u.fillStyle='rgba(255,255,255,'+(o.pri?.28:.1)+')';rr(x+3,y+2,w-6,h*.38,rd*.8);u.fill();
u.strokeStyle=on?(o.pri?'#fff4cc':'#ffe9a8'):(o.pri?'#c77a10':'rgba(140,160,255,.7)');u.lineWidth=on?2.6:1.3;rr(x,y,w,h,rd);u.stroke();
tx(label,x+w/2,y+h/2+(o.sz||BU)*.36,o.sz||BU,o.dis?'#8a86a0':(o.pri?'#3a2000':'#ffffff'),'center',true);
return on;
}
function drawHUD(){
const k=SR.w/W,fs=clamp(BU*(PORT?1.05:.95),10,20),rh=fs*1.5,mh=maxHP(),mm=maxMP();
const cw=PORT?clamp(Math.min(VW*.72/GW,VH*.2/(.6*GH)),8,30):clamp(VR.w*.2/GW,5,12),mapW=cw*GW,mapH=cw*.6*GH;
let hx=PORT?8+SAL:VR.x+8+SAL,hy=PORT?VR.y+VR.h+8:VR.y+8,hw=PORT?VW-16-SAL-SAR:clamp(VR.w*.34,170,300);
if(!PORT){u.fillStyle='rgba(6,4,16,.62)';rr(hx-4,hy-4,hw+8,rh*4+8,8);u.fill();}
const lab=36*fs/11;
tx('❤',hx+fs*.2,hy+fs,fs,'#ff8090','left',true);bar(hx+lab,hy+fs*.1,hw-lab,fs*1.05,S.hp/mh,'#d8283c','#3a0a14');tx(Math.ceil(S.hp)+'/'+mh,hx+hw-4,hy+fs*.98,fs*.85,'#fff','right',true);
let y2=hy+rh;
tx('✦',hx+fs*.2,y2+fs,fs,'#a0b8ff','left',true);bar(hx+lab,y2+fs*.1,hw-lab,fs*1.05,S.mp/mm,'#3a68e8','#0a1238');tx(Math.floor(S.mp)+'/'+mm,hx+hw-4,y2+fs*.98,fs*.85,'#fff','right',true);
y2+=rh;
tx('Lv '+S.level,hx,y2+fs,fs,'#ffe9a0','left',true);bar(hx+lab+4,y2+fs*.35,hw*.45,fs*.55,S.exp/expNext(S.level),'#e8c040','#2a2208');tx('🪙 '+S.gold,hx+hw,y2+fs,fs,'#ffe070','right',true);
y2+=rh;
const rk=rankN(S.level)+' · ';const sb=rk+(S.sub>=0?SUBD[S.subs[S.sub]].n+'('+SUBD[S.subs[S.sub]].cost+')':'서브 없음');
tx(sb,hx,y2+fs,fs*.95,'#d8d0ff');tx('🧪'+S.pots+'  💧'+S.eth+(S.fam?'  👻':''),hx+hw,y2+fs,fs*.9,'#d8f0ff','right');
HUDH=rh*4;
if(mode==='play'){const near=NPC&&nearNPC()?'🛒 상점':(SVS.some(nearS)?'💾 저장':'');if(near!==ctxS){ctxS=near;ctxEl.style.display=near?'flex':'none';if(near)ctxEl.textContent=near;ctxEl.dataset.k=near==='💾 저장'?'up':'up';}}else if(ctxS){ctxS='';ctxEl.style.display='none';}
if(cfg.mm){
const mx=PORT?(VW-mapW)/2:VR.x+VR.w-mapW-8-SAR,my=PORT?hy+rh*4+fs*2:VR.y+8;
u.fillStyle='rgba(6,4,16,.62)';rr(mx-4,my-4,mapW+8,mapH+8,6);u.fill();
drawMap(mx,my,cw,cw*.6,true);
}
if(comboN>=2&&mode==='play'){const sz2=fs*(1.5+comboPop*3)+Math.min(comboN,20)*.4,cx2=PORT?VR.x+VR.w-8:VR.x+VR.w-BU*1.2;u.globalAlpha=clamp(comboT,0,1);txo(comboN+' COMBO!',cx2,VR.y+VR.h*.38,sz2,comboN>=10?'#ff7090':comboN>=5?'#ffb050':'#ffe070','right',true);u.globalAlpha=1;}
if(flashT>0){u.fillStyle='rgba(255,236,170,'+Math.min(.45,flashT*.7)+')';u.fillRect(0,0,VW,VH);}
if(SAY&&mode==='play'&&P){const bx0=SR.x+(P.x+P.w/2-ox)*k,by0=SR.y+(P.y-oy)*k-6,fz2=fs*.95;u.font='bold '+Math.round(fz2)+'px '+FONT;const tw2=u.measureText(SAY.s).width+fz2*1.2,bh2=fz2*1.9,bx1=clamp(bx0-tw2/2,4,VW-tw2-4),by1=by0-bh2-fz2*.5;u.globalAlpha=clamp(SAY.t*2,0,1);u.fillStyle='#fffbe8';rr(bx1,by1,tw2,bh2,fz2*.6);u.fill();u.beginPath();u.moveTo(bx0-fz2*.35,by1+bh2-1);u.lineTo(bx0,by1+bh2+fz2*.55);u.lineTo(bx0+fz2*.35,by1+bh2-1);u.fill();tx(SAY.s,bx1+tw2/2,by1+bh2*.68,fz2,'#2a1830','center',true);u.globalAlpha=1;}
if(bmOn())txo('야간 순찰',PORT?hx:VR.x+VR.w/2,PORT?hy+rh*4+fs:VR.y+VR.h*.17,fs*1.1,'#ff5060',PORT?'left':'center',true);
if(banner){u.globalAlpha=clamp(banner.t,0,1);txo(banner.s,VR.x+VR.w/2,VR.y+VR.h*.3,clamp(BU*1.5,16,30),'#fff0c0','center',true);u.globalAlpha=1;}
{let yy=VR.y+VR.h-fs*2.6;for(let i=toasts.length-1;i>=0;i--){const q=toasts[i],ls=wrapT(q.s,VR.w*.92,fs*1.1,true);u.globalAlpha=clamp(q.t,0,1);for(let j=ls.length-1;j>=0;j--){txo(ls[j],VR.x+VR.w/2,yy,fs*1.1,'#ffffff','center',true);yy-=fs*1.35;}yy-=fs*.25;u.globalAlpha=1;}}
if(cfg.dn)for(const d of DN){u.globalAlpha=clamp(d.t*2,0,1);txo(d.s,SR.x+(d.x-ox)*k+2,SR.y+(d.y-oy)*k,fs*1.05,d.c,'left',true);u.globalAlpha=1;}
if(mode==='play'){
if(NPC&&nearNPC())txo('↑ 상점',SR.x+(NPC.x+6-ox)*k,SR.y+(NPC.y-4-oy)*k,fs*1.05,'#ffe9a0','center',true);
for(const s of SVS)if(nearS(s))txo('↑ 저장 / ↓ 이동',SR.x+(s.x+6-ox)*k,SR.y+(s.y-4-oy)*k,fs,'#b0ffd8','center',true);
}
if(BOSS&&BOSS.st==='intro'){const q=Math.min(1,(1.4-BOSS.stT)*4)*Math.min(1,BOSS.stT*4),bh=VR.h*.08*q;u.fillStyle='#000';u.fillRect(VR.x,VR.y,VR.w,bh);u.fillRect(VR.x,VR.y+VR.h-bh,VR.w,bh);}
if(BOSS&&!BOSS.dead){
const w=Math.min(VR.w*.7,460),x=VR.x+(VR.w-w)/2,y=VR.y+VR.h-fs*1.6;
txo(BOSS.name,VR.x+VR.w/2,y-fs*.4,fs*1.05,'#ffd0d0','center',true);
bar(x,y,w,fs*.8,BOSS.hp/BOSS.mhp,'#d02030','#300a10');
}
if(bigMsg){
u.globalAlpha=clamp(bigMsg.t,0,1);
const w=Math.min(VR.w*.88,560),ls=wrapT(bigMsg.b,w-30,fs*1.05),h=fs*3.6+ls.length*fs*1.4,x=VR.x+(VR.w-w)/2,y=VR.y+VR.h*.5-h/2;
pnl(x,y,w,h,.92);
txo(bigMsg.a+' 획득!',VR.x+VR.w/2,y+fs*2.1,fs*1.7,'#e8d0ff','center',true);
ls.forEach((l,i)=>tx(l,VR.x+VR.w/2,y+fs*3.9+i*fs*1.4,fs*1.05,'#e0d8ff','center'));
u.globalAlpha=1;
}
}
function openMenu(){tab=0;go('menu',6);}
function helpBody(b,id){
const rows=[];
for(const q of HELP){
if(q[0]==='h')rows.push({h:q[1]});
else{
const ls=wrapT(q[1],b.w-BU*8.5-24,BU*.9);
ls.forEach((l,i)=>rows.push({a:i?'':q[0],s:l}));
}
}
list(id,b.x,b.y,b.w,b.h,BU*1.75,rows,(r,x,y,w,h,vis)=>{
const on=rrow(x,y,w,h,null,null,vis);
if(r.h)tx(r.h,x+10,y+h/2+BU*.4,BU*1.05,'#ffe9a0','left',true);
else{tx(r.a,x+10,y+h/2+BU*.36,BU*.95,'#b8b0e8','left',true);tx(r.s,x+BU*8.5,y+h/2+BU*.36,BU*.9,'#f0ecff');}
return on;
});
}
function scr_(title,back){
u.fillStyle='rgba(3,5,16,.9)';u.fillRect(0,0,VW,VH);
const pw=Math.min(VW-12,780),ph=Math.min(VH-12,640),px=(VW-pw)/2,py=(VH-ph)/2;
pnl(px,py,pw,ph,.97);
tx(title,px+16,py+BU*2.2,BU*1.5,'#ffe9a8','left',true);u.fillStyle='#ffc94d';rr(px+16,py+BU*2.65,BU*3,3,2);u.fill();
backFn=back;
const bw=BU*6,bh=BU*2.3;
btn(px+pw-bw-10,py+8,bw,bh,'✕ 닫기',back,{sz:BU*.95});
return{x:px+12,y:py+BU*3.4,w:pw-24,h:ph-BU*3.4-12,hx:px+pw-bw-24,hy:py+BU*2.2};
}
function drawTitle(){
{const lnd=VW>VH*1.1,li=cfg.last>=0?slotInfo[cfg.last]:null,gp=9,bw=Math.min(VW*(lnd?.42:.86),400),n=li?4:3,bh=Math.min(clamp(BU*3.1,40,58),lnd?(VH*.42)/n-gp:99),bx=(lnd?VW*.74:VW/2)-bw/2,hw=DPRotate.can?(bw-gp*2)/3:(bw-gp)/2;let y=VH-n*(bh+gp)-(lnd?VH*.05:VH*.03);
KV.draw(u,VW,VH,T0,y-8,SAT);
if(li){btn(bx,y,bw,bh,'▶ 다시 가지러 가기 · '+rankN(li.level)+' Lv '+li.level,()=>contSlot(cfg.last),{pri:true});y+=bh+gp}
btn(bx,y,bw,bh,li?'다른 사원증으로':'▶ 가지러 가기',()=>{slotSel=-1;go('slots',1);},li?undefined:{pri:true});y+=bh+gp;
btn(bx,y,bw,bh,'⚔ 온라인 대전',()=>Match.open(),{col:'#7a2f6a'});y+=bh+gp;
btn(bx,y,hw,bh,'⚙ 설정',()=>go('settings',1));btn(bx+hw+gp,y,hw,bh,'❔ 조작법',()=>go('help',1));if(DPRotate.can)btn(bx+(hw+gp)*2,y,hw,bh,'화면 회전',()=>DPRotate.toggle());
return}
const tt=clamp((T0-titleT0)/.9,0,1),ez=1-Math.pow(1-tt,3);
u.fillStyle='rgba(0,0,10,.25)';u.fillRect(0,0,VW,VH);
const wide=VW>VH*1.3&&VH<520,lsz=Math.min(VW*(wide?.105:.19),wide?72:104);
const cxL=wide?VW*.28:VW/2,cyL=wide?VH*.5:VH*.2;
u.save();u.globalAlpha=ez;u.translate(0,(1-ez)*-26);
u.textAlign='center';
try{u.letterSpacing=Math.round(BU*.35)+'px';}catch(e){}
tx('OVERTIME CASTLE',cxL,cyL-lsz*.98,BU*.95,'#ffb0b8','center',true);
try{u.letterSpacing='0px';}catch(e){}
const fl=Math.sin(T0*23)>.985?.45:1;
u.font='900 '+Math.round(lsz)+'px '+FONT;u.lineJoin='round';
u.shadowColor='#ff4f6a';u.shadowBlur=lsz*.6*fl;u.lineWidth=lsz*.12;u.strokeStyle='rgba(255,90,120,'+(.9*fl)+')';u.strokeText('사원증 놓고 왔다',cxL,cyL);
u.shadowBlur=lsz*.2;u.fillStyle='#fff4f6';u.fillText('사원증 놓고 왔다',cxL,cyL);u.shadowBlur=0;
u.fillStyle='rgba(255,201,77,'+(.85*fl)+')';rr(cxL-lsz*1.9,cyL+lsz*.16,lsz*3.8,4,2);u.fill();
const jt=JK[Math.floor(T0/3.2)%JK.length];u.font=fnt(BU*1.05,true);const jw=u.measureText(jt).width+BU*2.4,jh=BU*2.2,jy=cyL+lsz*.45;
u.fillStyle='rgba(255,201,77,.15)';rr(cxL-jw/2,jy,jw,jh,jh/2);u.fill();u.strokeStyle='rgba(255,201,77,.6)';u.lineWidth=1.2;u.stroke();
tx(jt,cxL,jy+jh*.66,BU*1.05,'#ffe9a8','center',true);
u.restore();
const ctx2=u;
const bw=Math.min(340,VW*(wide?.4:.84)),bh=clamp(BU*3.1,40,58),gap=10,bx=wide?VW*.74-bw/2:(VW-bw)/2;
const li=cfg.last>=0?slotInfo[cfg.last]:null,it=[];
if(li)it.push(['▶ 이어서 찾기 · '+rankN(li.level)+' Lv '+li.level,()=>contSlot(cfg.last),{pri:true}]);
it.push(['🏢 '+(li?'처음부터 찾기':'가지러 가기'),()=>{slotSel=-1;go('slots',1);},li?null:{pri:true}]);
it.push(['⚙ 설정',()=>go('settings',1)]);
it.push(['❔ 조작법',()=>go('help',1)]);
const tkH=Math.round(BU*2.1);
const by=wide?(VH-tkH-it.length*(bh+gap))/2:Math.max(cyL+lsz*.45+BU*2.2+BU*2.4,VH*.38);
u.globalAlpha=clamp(tt*1.6-.2,0,1);
it.forEach((q,i)=>btn(bx,by+i*(bh+gap),bw,bh,q[0],q[1],q[2]||undefined));
u.globalAlpha=1;
const ck=BU*.95;u.font=fnt(ck,true);const ct='🕛 23:59 · 소등',cw=u.measureText(ct).width+BU*1.8;
u.fillStyle='rgba(0,0,0,.5)';rr(VW-cw-SAR-10,SAT+10,cw,ck*2,ck);u.fill();u.strokeStyle='rgba(255,90,120,.7)';u.lineWidth=1.2;u.stroke();tx(ct,VW-cw/2-SAR-10,SAT+10+ck*1.33,ck,'#ffd0d6','center',true);
if(MX>0&&!wide){const mq=MQ[Math.floor(T0/2.6)%MQ.length];u.font=fnt(BU*.95,true);const mw=u.measureText(mq).width+BU*1.6,mh=BU*2;let mx=clamp(MX-mw/2,6,(wide?bx-10:VW-6)-mw),my=MY-mh-BU*.9;u.fillStyle='#fffbe8';rr(mx,my,mw,mh,mh*.4);u.fill();u.beginPath();u.moveTo(MX-6,my+mh-1);u.lineTo(MX,my+mh+8);u.lineTo(MX+6,my+mh-1);u.fill();tx(mq,mx+mw/2,my+mh*.66,BU*.95,'#2a1830','center',true);}
u.fillStyle='rgba(0,0,0,.62)';u.fillRect(0,VH-tkH,VW,tkH);u.fillStyle='rgba(255,201,77,.5)';u.fillRect(0,VH-tkH,VW,1.5);
const ts=JK.join('   ✦   ')+'   ✦   ';u.font=fnt(BU*.9,false);const tw3=u.measureText(ts).width;let tx0=-((T0*55)%tw3);
u.save();u.beginPath();u.rect(BU*4.6,VH-tkH,VW,tkH);u.clip();for(let q=0;q<4&&tx0<VW;q++){tx(ts,tx0+BU*4.6,VH-tkH*.34,BU*.9,'#e8e0ff','left');tx0+=tw3;}u.restore();
u.fillStyle='#e0304a';u.fillRect(0,VH-tkH,BU*4.2,tkH);tx('안내',BU*2.1,VH-tkH*.3,BU*.95,'#fff','center',true);
}
function drawMenu(){
const b=scr_('메뉴',()=>go('play'));
const TABS=['⚔ 장비','📖 도감','🏆 업적','⚙ 설정','❔ 도움'],th=BU*2.5,tw=(b.w-4*6)/5;
TABS.forEach((t,i)=>btn(b.x+i*(tw+6),b.y,tw,th,t,()=>{tab=i;sc={};navI=6;navFollow=true;},{col:i===tab?'rgba(120,90,230,.95)':null,sz:BU*.95}));
const ly=b.y+th+8,lh=b.h-th-8-BU*3.1;
if(tab===0)list('eq',b.x,ly,b.w,lh,BU*2.3,eqRows(),eqRow);
else if(tab===1){
const rows=Object.keys(ENM).map(k=>({k}));
BOSSN.forEach(q=>rows.push({bk:q[0],n:q[1]}));
list('dex',b.x,ly,b.w,lh,BU*2.6,rows,(r,x,y,w,h,vis)=>{
const on=rrow(x,y,w,h,null,null,vis);
if(r.k){
const c=S.kc[r.k]||0,t=c>=70?3:c>=30?2:c>=10?1:0,nx=t===0?10:t===1?30:t===2?70:0;
tx(c?ENM[r.k]:'???',x+12,y+h*.45,BU,'#f0ecff','left',true);
tx(t>=3?'숙련 MAX':'숙련 '+t+'/3 · 다음까지 '+(nx-c)+'마리',x+12,y+h*.82,BU*.8,'#b0a8dc');
tx('처치 '+c,x+w-12,y+h/2+BU*.36,BU,'#ffe9a0','right',true);
}else{
const d=!!S.boss[r.bk];
tx(d?r.n:'???',x+12,y+h*.45,BU,'#ffc8c8','left',true);tx('보스',x+12,y+h*.82,BU*.8,'#b0a8dc');
tx(d?'격파':'미격파',x+w-12,y+h/2+BU*.36,BU,d?'#80ff90':'#8a86a0','right',true);
}
return on;
});
}else if(tab===2){
list('ach',b.x,ly,b.w,lh,BU*2.6,ACH,(a,x,y,w,h,vis)=>{
const on=rrow(x,y,w,h,null,null,vis),d=!!S.ach[a.id];
tx(a.n,x+12,y+h*.45,BU,d?'#ffe9a0':'#9a96b8','left',true);tx(a.d,x+12,y+h*.82,BU*.8,'#b0a8dc');
tx(d?'✓ 달성':'○',x+w-12,y+h/2+BU*.36,BU,d?'#80ff90':'#8a86a0','right',true);
return on;
});
tx('달성 '+ACH.filter(a=>S.ach[a.id]).length+' / '+ACH.length,b.x+b.w,ly-6,BU*.85,'#c0b8e8','right');
}else if(tab===3)setBody({x:b.x,y:ly,w:b.w,h:lh},'set2');
else helpBody({x:b.x,y:ly,w:b.w,h:lh},'help2');
btn(b.x,b.y+b.h-BU*2.8,b.w,BU*2.8,'저장하고 타이틀로',()=>{writeSave();refreshSave();setTrack('castle',0);go('title',0);});
}
function drawShop(){
const b=scr_('방랑 상인',()=>go('play'));
tx(S.gold+' G',b.hx,b.hy,BU*1.3,'#ffe070','right',true);
const rows=SHOP.map((it,i)=>({it,i}));
list('shop',b.x,b.y,b.w,b.h-BU*3.2,BU*3.2,rows,(r,x,y,w,h,vis)=>{
const it=r.it,own=owned(it.k),on=rrow(x,y,w,h,()=>buy(r.i),null,vis);
tx(it.n,x+12,y+h*.42,BU*1.05,own?'#807898':'#f0ecff','left',true);
tx(it.d,x+12,y+h*.8,BU*.8,'#b0a8dc');
tx(own?'보유':it.p+' G',x+w-12,y+h/2+BU*.36,BU*1.05,own?'#807898':(S.gold>=it.p?'#ffe070':'#c06060'),'right',true);
return on;
});
tx('보유: 회복약 '+S.pots+' · 마나약 '+S.eth,b.x+4,b.y+b.h-BU*1.7,BU*.9,'#d0c8f0');
tx(shopMsg,b.x+4,b.y+b.h-BU*.4,BU*.9,'#ffd8a0');
}
function uiStep(){
const n=nav.length;
if(n){
if(edge.up){navI=(navI+n-1)%n;navFollow=true;}
if(edge.down){navI=(navI+1)%n;navFollow=true;}
const it=nav[navI];
if(edge.left&&it&&it.adj)it.adj(-1);
if(edge.right&&it&&it.adj)it.adj(1);
const cf=edge.atk||(edge.menu&&(mode==='title'||mode==='dead'||mode==='ending'));
if(cf&&it&&it.fn)it.fn();
}
if((edge.menu||edge.jump)&&backFn)backFn();
if(mode==='menu'){if(edge.swap){tab=(tab+1)%5;sc={};}if(edge.map)go('map',0);}
if(mode==='title'||mode==='dead'||mode==='ending')if(edge.jump&&!edge.atk&&n&&nav[navI]&&nav[navI].fn)nav[navI].fn();
}
