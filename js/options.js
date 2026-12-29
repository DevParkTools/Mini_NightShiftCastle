const cfgSwitch=(tab,label,k,hint)=>({tab,type:'toggle',label,hint,get:()=>!!cfg[k],set:v=>{cfg[k]=v?1:0}});
const cfgRange=(tab,label,k,min,max,step)=>({tab,type:'range',label,min,max,step:step||.05,get:()=>cfg[k],set:v=>{cfg[k]=v}});
const cfgChoice=(tab,label,k,options,hint)=>({tab,type:'choice',label,options,hint,get:()=>cfg[k],set:v=>{cfg[k]=v}});
DPQuality.seed(['auto','max','mid','low'][cfg.q]);
DPQuality.onChange(layout);
DPSettings.setup({
theme:{bg:'#18204a',text:'#ffffff',accent:'#ffc94d',accentText:'#2a1830',line:'#0a0d24',off:'#4a5288'},
onChange:setCh,
rows:[
cfgSwitch('sound','소리 끄기','mute'),
cfgRange('sound','배경음','bgm',0,1),
cfgRange('sound','효과음','sfx',0,1),
DPFX.row,
cfgSwitch('screen','화면 채우기','fill','위아래를 조금 잘라 크게 보여 줍니다'),
cfgSwitch('screen','화면 흔들림','shake'),
cfgSwitch('screen','데미지 숫자','dn'),
cfgSwitch('screen','작은 지도','mm'),
cfgChoice('control','이동 방식','stick',[[0,'십자키'],[1,'고정 조이스틱'],[2,'따라오는 조이스틱']]),
cfgChoice('control','버튼 크기','sz',[[0,'작게'],[1,'보통'],[2,'크게']]),
cfgRange('control','버튼 진하기','op',.2,1),
cfgSwitch('control','왼손 모드','lh'),
cfgSwitch('control','진동','vib')
]
});
