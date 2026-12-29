'use strict';
function buildWorld(){
tiles.fill(1);cellRoom.fill(-1);linkSet.clear();
for(const r of rooms){
for(let j=0;j<r.ch;j++)for(let i=0;i<r.cw;i++)cellRoom[(r.cy+j)*GW+r.cx+i]=r.id;
fillT(r.cx*CW+1,r.cy*CH+1,r.cw*CW-2,r.ch*CH-2,0);
r.locks.length=0;
}
for(const r of rooms){
const ox=r.cx*CW,oy=r.cy*CH;
for(const o of r.ops){
const k=o[0];
if(k==='b')fillT(ox+o[1],oy+o[2],o[3],o[4],1);
else if(k==='p')fillT(ox+o[1],oy+o[2],o[3],1,2);
else if(k==='s')fillT(ox+o[1],oy+o[2],o[3],1,3);
else if(k==='x')fillT(ox+o[1],oy+o[2],o[3],o[4],4);
else if(k==='c')fillT(ox+o[1],oy+o[2],o[3],o[4],0);
else if(k==='L')r.locks.push([ox+o[1],oy+o[2],o[3],o[4]]);
}
}
for(const l of LINKS){
if(l[0]==='R'){
for(let y=l[3];y<l[3]+l[4];y++)for(let x=l[1]*CW+18;x<=l[1]*CW+21;x++)setT(x,l[2]*CH+y,0);
linkSet.add('R'+l[1]+','+l[2]);
}else{
for(let x=l[3];x<l[3]+l[4];x++)for(let y=l[2]*CH+10;y<=l[2]*CH+13;y++)setT(l[1]*CW+x,y,0);
linkSet.add('D'+l[1]+','+l[2]);
}
}
}
function wallAt(s){
const x=s<0?Math.floor((P.x-1)/T):Math.floor((P.x+P.w)/T);
return solid(tAt(x,Math.floor((P.y+8)/T)))||solid(tAt(x,Math.floor((P.y+16)/T)));
}
function syncRoom(snap){
const cx=clamp(Math.floor((P.x+P.w/2)/(CW*T)),0,GW-1),cy=clamp(Math.floor((P.y+P.h/2)/(CH*T)),0,GH-1);
const id=cellRoom[cy*GW+cx];
if(id>=0&&id!==curId)enterRoom(id);
if(id>=0)S.vis[cy*GW+cx]=1;
if(snap)camSnap();
}
function enterRoom(id){
curId=id;R=rooms[id];
E.length=0;CD.length=0;CK.length=0;SVS.length=0;ORB.length=0;PK.length=0;EP.length=0;PP.length=0;BOSS=null;
const ox0=R.cx*CW,oy0=R.cy*CH;
for(const q of R.en)E.push(spawnE(q[0],q[1],q[2],ox0,oy0));
for(const q of R.cd)CD.push({x:(ox0+q[0])*T+5,y:(oy0+q[1]+1)*T-10,w:6,h:10,dead:false,hid:''});
R.ck.forEach((q,i)=>{const key=R.key+i;CK.push({x:(ox0+q[0])*T+1,y:(oy0+q[1]+1)*T-12,w:14,h:12,item:q[2],key,open:!!S.opened[key]});});
for(const q of R.sv)SVS.push({x:(ox0+q[0])*T+2,y:(oy0+q[1]+1)*T-22,w:12,h:22,tx:q[0],ty:q[1]});
NPC=R.sh?{x:(ox0+R.sh[0])*T+2,y:(oy0+R.sh[1]+1)*T-22,w:12,h:22}:null;fz=0;
for(let j=0;j<R.ch;j++)for(let i=0;i<R.cw;i++)S.vis[(R.cy+j)*GW+R.cx+i]=1;
if(R.orb&&!S.ab[R.orb[0]]&&(!R.boss||S.boss[R.key]))spawnOrb();
banner={s:R.name,t:2.6};
setTrack(R.boss&&!S.boss[R.key]?'castle':'castle',SHIFT[R.theme]||0);
setLocks(R,false);
}
function mapColor(r){return r.boss?'#8a2a3a':(r.sv.length?'#2a7a5a':'#4a4a96');}
