let patrolBase=0,patrolDeaths=0;
const baseNightStep=step,baseNightDie=die,baseNightMenu=openMenu;
step=dt=>{
if(Match.frozen){for(const k in edge)edge[k]=false;return;}
baseNightStep(dt);
if(Match.live&&mode==='ending')MP.match.finish();
};
die=()=>{
if(!Match.playing){baseNightDie();return;}
patrolDeaths++;sfx('boom');respawn();mode='play';
MP.toast('순찰에 걸렸습니다. -100점');
};
openMenu=()=>{if(Match.playing)Match.askQuit();else baseNightMenu();};
const seenRooms=()=>{let n=0;for(const v of S.vis)if(v)n++;return n;};
const nightScore=()=>S?S.kills*50+Object.keys(S.boss).length*800+seenRooms()*30+S.gems*100:0;
const MP=Match.setup({
game:'Mini_NightShiftCastle',title:'사원증 찾기 경쟁',desc:'같은 회사에 120초 동안 숨어듭니다. 많이 돌아다니고 많이 물리친 쪽이 이깁니다. 400점마다 상대에게 박쥐를 보냅니다.',
rule:'score',time:120,aiScore:[450,950,1600],aiStep:10,attackEvery:400,attackText:'상대가 경비를 불렀습니다',
theme:{accent:'#ffc94d',accentInk:'#2a1830',bg:'#18204a',ink:'#ffffff',line:'#0a0d24',font:'"Noto Sans KR",system-ui,sans-serif'},hudTop:6
},{
prepare(){
initAudio();patrolDeaths=0;
S=newState();S.diff=1;startGame();go('play');setTrack('castle',0);
patrolBase=nightScore();
},
score:()=>Math.max(0,nightScore()-patrolBase-patrolDeaths*100),
attacked(n){
if(!P||mode!=='play')return;
for(let i=0;i<Math.min(n*2,5);i++){
const e=spawnE('bat',0,0,0,0);
e.x=clamp(P.x+(i%2?90:-90),R.cx*CW*T+20,(R.cx+R.cw)*CW*T-30);e.y=Math.max(R.cy*CH*T+20,P.y-50-i*6);e.on=true;
E.push(e);
}
}
});
