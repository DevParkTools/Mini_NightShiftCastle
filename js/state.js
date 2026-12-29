'use strict';
const W=320,H=192,T=16,CW=20,CH=12,GW=10,GH=5,TW=GW*CW,TH=GH*CH;
const cv=document.getElementById('game'),g=cv.getContext('2d');
const uc=document.getElementById('ui'),u=uc.getContext('2d');
const stage=document.getElementById('stage');
const clamp=(v,a,b)=>v<a?a:v>b?b:v;
const rnd=(a,b)=>a+Math.random()*(b-a);
const ri=(a,b)=>Math.floor(rnd(a,b+1));
const ov=(a,b)=>a.x<b.x+b.w&&a.x+a.w>b.x&&a.y<b.y+b.h&&a.y+a.h>b.y;
const mk=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c;};
const lcg=s=>()=>((s=(s*1664525+1013904223)>>>0)/4294967296);
const sgn=v=>v<0?-1:1;
let GLOW,VIG;
let AC=null,mg,bgG,sg,nb,muted=false,trk='none',seqT=0,seqI=0,tShift=0;
const mf=m=>440*Math.pow(2,(m-69)/12);
const GIMG={},GWHITE=mk(1,1);
let ATL=null,CASTLE=null;
for(const t of ['bat','skel','zomb','ghost','knight','imp','turret','medu','axear'])EF[t]=[t+'0',t+'1'];
const tiles=new Uint8Array(TW*TH),cellRoom=new Int16Array(GW*GH).fill(-1),rooms=[],byKey={};
const linkSet=new Set();
const tAt=(x,y)=>(x<0||y<0||x>=TW||y>=TH)?1:tiles[y*TW+x];
const solid=t=>t===1||t===4||t===5;
rm('court','지하 3층 주차장',2,1,1,2,'night',[['b',12,11,7,1],...Z(9,8,21,13),['p',12,9,3],['p',9,7,3],['p',6,5,3],['p',3,3,3]],{
en:[['skel',16,10],['skel',6,22],['zomb',13,22],['zomb',3,22],['bat',9,17],['bat',4,7],['bat',14,5]],
cd:[[2,22],[17,22],[13,10],[16,10]]});
rm('entr','1층 로비 게이트',3,1,1,2,'hall',[['b',1,11,6,1],['b',13,11,6,1],['p',7,11,6],...Z(7,8,21,13)],{
en:[['skel',16,22],['skel',15,10],['bat',9,6],['bat',12,15]],
cd:[[2,22],[17,22],[5,10],[17,10]],ck:[[3,10,'sd']],sv:[[10,22]],sh:[4,22]});
rm('hall','대회의실',4,2,2,1,'hall',[['s',31,10,6],...Z(24,23,9,1)],{
en:[['knight',12,10],['skel',6,10],['skel',18,10],['zomb',29,10],['bat',15,4],['bat',34,5],['bat',27,3],['medu',14,6],['axear',22,10]],
cd:[[4,10],[9,10],[16,10],[21,10],[30,10],[38,10]]});
rm('armory','비품 보관실',6,2,1,1,'armory',[['b',15,5,4,1]],{
en:[['knight',13,10],['skel',4,10],['turret',17,4]],cd:[[3,10],[12,10],[16,10]],ck:[[14,10,'w2']]});
rm('canal','지하 탕비실',6,3,1,2,'cistern',[['b',11,11,8,1],...Z(8,7,21,1)],{
en:[['zomb',4,22],['zomb',12,22],['imp',16,10],['ghost',12,16],['bat',10,5],['bat',4,12],['bat',15,8]],
cd:[[3,22],[18,22]],ck:[[16,22,'r3']]});
rm('clock','옥상 시계탑',7,0,1,3,'clock',[['b',13,11,6,1],['b',1,23,6,1],...Z(10,9,33,13)],{
en:[['knight',5,34],['bat',4,28],['bat',14,22],['bat',8,14],['imp',11,20],['ghost',13,28],['skel',3,22],['medu',9,26]],
cd:[[2,34],[16,34],[15,10]],ck:[[2,22,'a4']],sv:[[8,34],[17,10]]});
rm('terrace','흡연 구역',8,0,1,1,'sky',[['p',4,8,4],['p',13,8,4],['L',0,8,2,3]],{sv:[[2,10]],boss:'garg',trig:['ge',8],orb:['dj',10,10]});
rm('green','화분 정원',8,2,1,1,'garden',[...Z(4,3,7,1)],{
en:[['zomb',9,10],['zomb',14,10],['imp',7,10],['ghost',9,4],['bat',14,4]],cd:[[2,10],[13,10]],ck:[[11,10,'sc']],sv:[[17,10]]});
rm('skywalk','옥상 연결통로',8,1,1,1,'sky',[['b',9,6,4,1]],{
en:[['turret',10,5],['bat',14,4],['ghost',15,7],['skel',11,10],['medu',5,6]],cd:[[7,10],[13,10]],ck:[[15,10,'a3'],[17,10,'r1']]});
rm('spire','임원 전용 엘리베이터',9,1,1,2,'spire',[['b',1,1,6,20],['b',13,1,6,20]],{
en:[['bat',9,18],['bat',10,12],['bat',9,6],['ghost',8,10],['ghost',11,15],['ghost',9,3]]});
rm('throne','대표실',9,0,1,1,'keep',[['p',3,8,4],['p',13,8,4],['L',7,11,3,1]],{sv:[[2,10]],boss:'count',trig:['ge',11]});
rm('archive','서류 창고',4,1,1,1,'library',[...Z(4,3,9,3)],{
en:[['skel',11,10],['skel',16,10],['ghost',10,4],['bat',7,3]],cd:[[8,10],[12,10],[17,10]],ck:[[14,10,'w1']]});
rm('balcony','회식 발코니',5,1,1,1,'night',[['b',15,6,3,1]],{
en:[['skel',9,10],['turret',16,5],['bat',7,4],['bat',12,3],['medu',11,7]],cd:[[2,10],[11,10]],ck:[[13,10,'a1']]});
rm('gate','고객 응대 복도',6,1,1,1,'armory',[['b',4,6,3,1],['b',13,6,3,1]],{
en:[['turret',5,5],['turret',14,5],['axear',10,10]],cd:[[3,10],[17,10]],ck:[[16,10,'hp']]});
rm('belfry','화재 경보 종탑',4,0,1,1,'clock',[],{
en:[['bat',8,3],['bat',12,5],['bat',15,3],['imp',11,10]],cd:[[8,10],[16,10]],ck:[[14,10,'w4']]});
rm('obs','야경 전망대',2,0,1,1,'sky',[],{
en:[['ghost',10,5],['ghost',15,7],['bat',8,3]],cd:[[9,10],[17,10]],ck:[[14,10,'w3']]});
rm('sanct','출입 통제 구역',1,0,1,1,'sanct',[],{
en:[['ghost',6,4],['ghost',12,6],['ghost',9,9]],cd:[[4,10],[16,10]],ck:[[14,10,'r2']],orb:['wall',9,10]});
rm('crypt','비상계단',3,4,1,1,'catacomb',[...Z(3,4,9,1)],{
en:[['zomb',12,10],['zomb',16,10],['skel',9,10],['bat',14,4]],cd:[[2,10],[11,10],[17,10]]});
rm('chapel','기도실',3,3,1,1,'chapel',[...Z(13,12,9,1)],{
en:[['skel',8,10],['ghost',10,5],['bat',15,3]],cd:[[2,10],[9,10]],sv:[[17,10]],sh:[5,10]});
rm('cellar','회식 술창고',4,3,1,1,'catacomb',[['x',19,8,1,3],['c',20,8,5,3]],{
en:[['zomb',8,10],['zomb',15,10],['bat',11,4]],cd:[[3,10],[12,10]],ck:[[16,10,'a2'],[21,10,'fm'],[23,10,'hp']]});
rm('bonepit','파쇄지 구덩이',2,4,1,1,'catacomb',[['s',6,10,8],['p',6,9,3],['p',11,9,3]],{
en:[['skel',3,10],['skel',16,10],['bat',9,4],['bat',13,5]],cd:[[2,10],[17,10]]});
rm('ossuary','내 자리 옆자리',0,4,2,1,'catacomb',[['p',6,8,4],['p',18,8,4],['p',31,8,3],['L',38,8,2,3]],{sv:[[34,10]],boss:'bone',trig:['le',30],orb:['dash',19,10]});
rm('cistern','정수기 저수조',4,4,2,1,'cistern',[['s',24,10,6]],{
en:[['zomb',9,10],['zomb',14,10],['ghost',17,5],['bat',20,4],['zomb',33,10],['imp',36,10],['bat',31,5]],cd:[[3,10],[11,10],[20,10],[32,10]],ck:[[6,10,'sa']]});
rm('underpass','복사기 밑 통로',7,3,1,1,'cistern',[['s',9,10,4],['p',9,9,4]],{
en:[['zomb',4,10],['zomb',15,10],['bat',8,4],['ghost',12,6]],cd:[[2,10],[17,10]],ck:[[6,10,'w5']]});
rm('vault','총무팀 금고',8,3,1,1,'keep',[],{
en:[['knight',9,10],['imp',13,10],['axear',6,10]],cd:[[3,10],[11,10]],ck:[[15,10,'hp'],[17,10,'pot'],[8,10,'w6']]});
let S,P,R=null,curId=-1,mode='title',T0=0,ox=0,oy=0,shake=0,freeze=0,BOSS=null,EID=0,hasSave=false;
let titleI=0,menuI=0,dTimer=0,winT=0,banner=null,bigMsg=null,hits=[];
let FM=null,fz=0,NPC=null,shopI=0,shopMsg='',warpI=0,warpL=[],slow=0,saveNG=0,menuSc=0,thun=false,ES={lv:1,time:0,deaths:0,pct:0};
let toasts=[];
const curW=()=>WPN[S.eq.w];
const accV=k=>S.eq.r>=0?(ACC[S.eq.r][k]||0):0;
const mastB=()=>{let n=0;for(const k in S.kc){const c=S.kc[k];if(c>=10)n++;if(c>=30)n++;if(c>=70)n++;}return n;};
const atkTot=()=>WPN[S.eq.w].atk+accV('atk')+Math.floor(S.level*1.3)+mastB();
const defTot=()=>ARM[S.eq.a].def+accV('def')+Math.floor(S.level/4);
const maxHP=()=>60+8*(S.level-1)+10*S.gems+accV('hp');
const maxMP=()=>20+2*(S.level-1);
const expNext=l=>Math.floor((18*l+2.5*l*l)*(l<8?.35+.08*l:1));
let comboN=0,comboT=0,comboPop=0,flashT=0,SAY=null,sayCD=0,idleT=0,deadQ='',dustT=0;
const pick=a=>a[Math.floor(Math.random()*a.length)];
const onPlat=()=>tAt(Math.floor((P.x+P.w/2)/T),Math.floor((P.y+P.h)/T))===2;
const nearS=s=>Math.abs((P.x+P.w/2)-(s.x+6))<14&&Math.abs((P.y+P.h)-(s.y+s.h))<10;
const nearNPC=()=>Math.abs((P.x+P.w/2)-(NPC.x+6))<18&&Math.abs((P.y+P.h)-(NPC.y+NPC.h))<10;
let VW=800,VH=600,DPR=1,BU=14,SR={x:0,y:0,w:320,h:192},VR={x:0,y:0,w:320,h:192},CWd=320,CHd=192,ZM=1,panX=0,panY=0,SAL=0,SAR=0,SAT=0,PORT=false,RS=2,lastFull=false;
let nav=[],scr=[],navI=0,navFollow=false,backFn=null,sc={},tab=0,slotInfo=[null,null,null],slotSel=-1,curSlot=0,pendSlot=0,delArm=-1,bmPrev=false,achT=0;
const FULLM=new Set(['title','slots','diff']);
const fnt=(sz,b)=>(b?'bold ':'')+(Math.round(sz*10)/10)+'px '+FONT;
const inR=(px,py,r)=>px>=r.x&&px<=r.x+r.w&&py>=r.y&&py<=r.y+r.h;
const bmOn=()=>!!S&&(S.time%420)>330;
let HUDH=0,ctxS='';
const ctxEl=document.getElementById('ctx');
const SK=i=>'nocturne_keep_s'+(i+1);
const mapTot=()=>rooms.reduce((a,r)=>a+r.cw*r.ch,0);
const pctOf=d=>Math.floor(d.vis.filter(v=>v).length/mapTot()*100);
const mapPct=()=>pctOf(S);
const ACH=[
{id:'first',n:'첫 게이트 통과',d:'적을 처음 처치',c:()=>S.kills>=1},
{id:'k100',n:'복도 청소부',d:'적 100마리 처치',c:()=>S.kills>=100},
{id:'k500',n:'경비실의 악몽',d:'적 500마리 처치',c:()=>S.kills>=500},
{id:'lv10',n:'대리 승진',d:'레벨 10 달성',c:()=>S.level>=10},
{id:'lv25',n:'부장님',d:'레벨 25 달성',c:()=>S.level>=25},
{id:'dash',n:'게이트 밑 통과',d:'게이트 밑 돌진 습득',c:()=>S.ab.dash},
{id:'dj',n:'비상구 이용자',d:'비상구 점프 습득',c:()=>S.ab.dj},
{id:'wall',n:'사다리 이용 권한',d:'사다리 이용 권한 습득',c:()=>S.ab.wall},
{id:'b1',n:'경비반장 퇴근',d:'야간 경비반장 격파',c:()=>S.boss.ossuary},
{id:'b2',n:'안내 종료',d:'로비 안내 로봇 군주 격파',c:()=>S.boss.terrace},
{id:'b3',n:'사원증 회수',d:'출입통제 시스템 격파',c:()=>S.boss.throne},
{id:'rich',n:'동전 줍기',d:'골드 1000 보유',c:()=>S.gold>=1000},
{id:'fam',n:'동기',d:'수호 영혼 획득',c:()=>S.fam},
{id:'dodge',n:'회전문 달인',d:'완벽 회피 10회',c:()=>(S.pd||0)>=10},
{id:'mast',n:'경력직',d:'사냥 숙련 5단계 달성',c:()=>mastB()>=5},
{id:'map',n:'사내 지리 박사',d:'사옥 지도 80% 탐험',c:()=>mapPct()>=80},
{id:'ng',n:'또 놓고 왔다',d:'뉴게임+ 진입',c:()=>(S.ng||0)>=1}
];
let titleT0=0,MX=0,MY=0,MK=1;
