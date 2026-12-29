'use strict';
function initAudio(){
if(AC){if(AC.state==='suspended')AC.resume();return;}
try{
AC=new(window.AudioContext||window.webkitAudioContext)();
mg=AC.createGain();mg.gain.value=muted?0:.8;mg.connect(AC.destination);
bgG=AC.createGain();bgG.gain.value=.3;bgG.connect(mg);
sg=AC.createGain();sg.gain.value=.55;sg.connect(mg);
nb=AC.createBuffer(1,AC.sampleRate,AC.sampleRate);
const d=nb.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;
seqT=AC.currentTime+.1;setInterval(seq,50);applyCfg();
}catch(e){AC=null;}
}
function tone(f,t,d,ty,v,dst,f2){
const o=AC.createOscillator(),gn=AC.createGain();
o.type=ty;o.frequency.setValueAtTime(f,t);
if(f2)o.frequency.exponentialRampToValueAtTime(f2,t+d);
gn.gain.setValueAtTime(.0001,t);gn.gain.exponentialRampToValueAtTime(v,t+.008);gn.gain.exponentialRampToValueAtTime(.0001,t+d);
o.connect(gn);gn.connect(dst);o.start(t);o.stop(t+d+.03);
}
function sfx(n){
if(!AC||muted)return;
const t=AC.currentTime;
try{switch(n){
case 'swing':nz(t,.12,.35,sg,1800,.8);break;
case 'hit':tone(220,t,.1,'square',.25,sg,70);nz(t,.06,.3,sg,900);break;
case 'clank':tone(900,t,.08,'square',.2,sg,600);nz(t,.05,.3,sg,3000);break;
case 'hurt':tone(300,t,.25,'sawtooth',.3,sg,80);break;
case 'jump':tone(300,t,.12,'square',.1,sg,560);break;
case 'dj':tone(450,t,.14,'square',.1,sg,900);break;
case 'dash':nz(t,.22,.4,sg,700,.5);break;
case 'kill':tone(180,t,.22,'sawtooth',.22,sg,40);nz(t,.18,.3,sg,500);break;
case 'pick':tone(660,t,.08,'triangle',.25,sg);tone(990,t+.08,.12,'triangle',.25,sg);break;
case 'chest':[523,659,784,1047].forEach((f,i)=>tone(f,t+i*.07,.14,'triangle',.25,sg));break;
case 'save':[392,523,659,784].forEach((f,i)=>tone(f,t+i*.09,.3,'sine',.3,sg));break;
case 'lvl':[523,659,784,1047,1319].forEach((f,i)=>tone(f,t+i*.08,.2,'square',.12,sg));break;
case 'boom':nz(t,.6,.7,sg,300,.3);tone(120,t,.5,'sawtooth',.3,sg,30);break;
case 'roar':tone(110,t,.9,'sawtooth',.3,sg,50);nz(t,.8,.3,sg,250,.4);break;
case 'fire':tone(500,t,.2,'sawtooth',.1,sg,150);break;
case 'relic':[392,494,587,784,988,1175].forEach((f,i)=>tone(f,t+i*.12,.5,'triangle',.28,sg));break;
case 'no':tone(160,t,.1,'square',.15,sg);break;
case 'brk':nz(t,.25,.5,sg,400,.4);break;
case 'sub':tone(700,t,.1,'square',.1,sg,300);break;
case 'coin':tone(1200,t,.06,'square',.12,sg);tone(1600,t+.05,.1,'square',.12,sg);break;
case 'freeze':tone(1400,t,.5,'sine',.25,sg,300);nz(t,.4,.2,sg,5000);break;
case 'thunder':nz(t,.9,.6,sg,200,.3);tone(70,t,.8,'sawtooth',.25,sg,30);break;
}}catch(e){}
}
function setMute(v){cfg.mute=v?1:0;saveCfg();applyCfg();}
