'use strict';
const FONT='"Noto Sans KR","Pretendard","Apple SD Gothic Neo","Malgun Gothic","Segoe UI",system-ui,sans-serif';
const KEY='nocturne_keep_v1';
const GR=950,MF=380,RUN=92,JV=300,DJV=268,DASHV=330,DASHT=.28,CLIMB=54;
const TD={
hall:{m:'in',a:'#0b0f20',b:'#1b2142',t1:'#3a4468',t2:'#202744',t3:'#6c78a8',l:'#6f8fe0',f:'arch'},
night:{m:'out',a:'#05061a',b:'#1b2250',t1:'#3a3a56',t2:'#1f1f30',t3:'#6a6a90',l:'#c8d4ff'},
library:{m:'books',a:'#1a0e07',b:'#321d0e',t1:'#5a3a22',t2:'#2c1a0e',t3:'#94683c',l:'#ffd890'},
catacomb:{m:'cave',a:'#08110d',b:'#15251d',t1:'#3c4a3f',t2:'#1c2822',t3:'#6c806d',l:'#9cd0a0'},
chapel:{m:'in',a:'#100820',b:'#25143f',t1:'#4e407a',t2:'#281e46',t3:'#8a76c4',l:'#c080ff',f:'glass'},
armory:{m:'in',a:'#180a0a',b:'#2e1616',t1:'#5a4040',t2:'#2c1c1c',t3:'#8e6a6a',l:'#ff9060',f:'banner'},
clock:{m:'gear',a:'#1a1206',b:'#35260e',t1:'#6a5224',t2:'#34260e',t3:'#b0903c',l:'#ffd060'},
garden:{m:'in',a:'#06140c',b:'#12301f',t1:'#2e5a3a',t2:'#16301f',t3:'#5cac6c',l:'#90ffb0',f:'glass2'},
sky:{m:'out',a:'#080d28',b:'#27376e',t1:'#4a5688',t2:'#252d54',t3:'#8e9cd8',l:'#d8e4ff'},
keep:{m:'in',a:'#1e0508',b:'#3e0c14',t1:'#6a2a34',t2:'#321016',t3:'#ac5060',l:'#ff4040',f:'banner'},
cistern:{m:'water',a:'#051318',b:'#0e2c36',t1:'#2e5864',t2:'#15303a',t3:'#5ca0b0',l:'#60e0f0'},
spire:{m:'in',a:'#0a0516',b:'#1d0f38',t1:'#493a70',t2:'#231a3c',t3:'#8a74c4',l:'#b070ff',f:'rune'},
sanct:{m:'in',a:'#10041a',b:'#2a0a40',t1:'#5a3a80',t2:'#2a1a44',t3:'#a870d8',l:'#ff80ff',f:'rune'}
};
const SHIFT={hall:0,night:-2,library:2,catacomb:-4,chapel:3,armory:-1,clock:5,garden:1,sky:4,keep:-5,cistern:-3,spire:6,sanct:7};
const TS={},BG={};
const TRK={
castle:{bpm:84,roots:[45,41,38,40],q:['m','M','m','M'],mel:[[81,0,0,76,0,0,79,76],[77,0,0,72,0,0,74,72],[74,0,0,77,0,0,81,77],[80,0,0,76,0,0,71,0]],arp:[0,1,2,3,2,1,2,1],boss:false},
boss:{bpm:152,roots:[45,46,45,40],q:['m','M','m','M'],mel:[[81,0,81,0,84,0,83,0],[82,0,82,0,86,0,84,0],[81,0,81,0,84,0,88,0],[80,0,83,0,86,0,83,80]],arp:[0,2,1,3,0,2,1,3],boss:true}
};
const RUNF=['p_run0','p_run1','p_run2','p_run3','p_run4','p_run5'],ATKF=['p_atk0','p_atk1','p_atk2'],WPNF=['wpn0','wpn1','wpn2','wpn3','wpn4','wpn5','wpn6'],FLAMEF=['flame0','flame1','flame2'],MASF=['mascot0','mascot1'];
const EF={},SC={bg:{},ts:{},rs:0};
const LINKS=[['R',2,2,8,3],['R',2,1,8,3],['R',3,2,8,3],['R',3,1,8,3],['R',4,1,8,3],['R',5,1,8,3],['R',5,2,8,3],['R',6,2,8,3],['R',7,2,8,3],['R',7,0,8,3],['R',8,2,8,3],['R',1,0,8,3],['R',3,3,8,3],['R',2,4,8,3],['R',1,4,8,3],['R',3,4,8,3],['R',5,4,8,3],['R',6,3,8,3],['R',7,3,8,3],
['D',2,0,3,3],['D',4,0,3,3],['D',5,1,4,3],['D',3,2,13,3],['D',3,3,3,3],['D',6,2,8,3],['D',8,1,3,3],['D',9,0,7,3]];
const WPN=[{n:'볼펜',atk:3,reach:22,dur:.26,h:14,kb:50},{n:'스테이플러',atk:6,reach:26,dur:.26,h:14,kb:60},{n:'쌍날 가위',atk:9,reach:28,dur:.22,h:14,kb:60},{n:'노트북 해머',atk:15,reach:28,dur:.42,h:22,kb:120},{n:'출입증 케이스 검',atk:19,reach:34,dur:.3,h:16,kb:80},{n:'랜선 채찍',atk:12,reach:44,dur:.36,h:10,kb:70},{n:'정전기 청소포',atk:17,reach:30,dur:.26,h:14,kb:70,ls:1}];
const ARM=[{n:'후줄근 후드',def:0},{n:'가죽 서류가방',def:2},{n:'목걸이 줄 갑옷',def:4},{n:'검은 정장',def:7},{n:'임원 정장',def:10}];
const ACC=[{n:'교통카드 반지',atk:3,d:'공격력 +3'},{n:'방문증',def:3,d:'방어력 +3'},{n:'박카스 펜던트',hp:25,d:'최대 HP +25'},{n:'떨어진 동전',gd:1,d:'획득 골드 +50%'},{n:'믹스커피 수정',mr:1,d:'MP 회복 2배'}];
const SUBD={dagger:{n:'볼펜 투척',cost:1},axe:{n:'노트북',cost:2},cross:{n:'방문자 스티커',cost:3},holy:{n:'에너지드링크',cost:2},stop:{n:'소등 타이머',cost:3}};
const ICODE={sd:'dagger',sa:'axe',sc:'cross',sh:'holy',st:'stop'};
const AB={dash:['게이트 밑 돌진','공중이나 지상에서 순간 돌진합니다. 넓은 가시 구덩이를 넘을 수 있습니다.'],dj:['비상구 점프','공중에서 한 번 더 점프합니다. 높은 단차를 오를 수 있습니다.'],wall:['사다리 이용 권한','공중에서 벽 쪽으로 방향키를 누르면 매달려 ↑↓로 오르고, 점프로 벽을 차고 오릅니다.']};
const ED={bat:[10,8,3,5,2],skel:[10,22,9,7,5],zomb:[10,22,12,8,6],ghost:[12,14,7,6,6],knight:[12,24,28,11,14],imp:[10,12,9,8,8],turret:[12,14,12,8,8],medu:[10,10,6,7,4],axear:[12,24,32,12,16]};
const cam={x:0,y:0};
const E=[],CD=[],CK=[],SVS=[],ORB=[],PK=[],EP=[],PP=[],PT=[],DN=[];
const held={},edge={};
const RANKS=['방문객','임시 출입자','대리','과장','차장','부장','이사'],RANKL=[1,4,8,13,19,26,34];
const Q_H=['출입 권한이 없습니다','게이트에 부딪혔다','문이 닫혔다','비상벨이 울렸다','또 손잡이다','무릎부터 닿았다','사번이 기억나지 않는다','미는 문이었다'],Q_K=['출입 처리','순찰 완료','소등 완료','다음 칸','복도 확보','문 열림'],Q_I=['여기도 아니다','서랍에도 없다','의자 밑인가','재킷 주머니였나','전자레인지 위였나'],Q_D=['사인: 사원증 미소지','사인: 자동문 센서가 못 알아봄','사인: 당기는 문을 밀었음','사인: 비밀번호 5회 오류','사인: 경비원에게 얼굴을 설명하는 중','사인: 엘리베이터 정원 초과','사인: 회전문에서 못 나옴'];
const SHOP=[{n:'박카스',p:40,k:'pot',d:'HP 70 회복 · H키'},{n:'아메리카노',p:40,k:'eth',d:'MP 전부 회복 · B키'},{n:'스테이플러',p:120,k:'w1',d:'공격력 6'},{n:'가죽 서류가방',p:100,k:'a1',d:'방어력 2'},{n:'에너지드링크',p:180,k:'sh',d:'서브 · 불길 장판'},{n:'소등 타이머',p:350,k:'st',d:'서브 · 시간 정지'},{n:'떨어진 동전',p:220,k:'r4',d:'골드 +50%'},{n:'믹스커피 수정',p:260,k:'r5',d:'MP 회복 2배'}];
const cfg={fill:1,bgm:.8,sfx:.8,mute:false,stick:2,op:.55,sz:1,lh:0,q:0,shake:1,dn:1,mm:1,vib:1,last:-1};
const CFGK='nocturne_keep_cfg';
const TFONT='"Cinzel Decorative","Cinzel","Noto Serif KR",serif';
const DIFFN=['방문객','정식 출입증','방문증 없음'];
const ENM={bat:'경보 박쥐',skel:'작년에 갇힌 해골',zomb:'야근 좀비',ghost:'사원증 없는 유령',knight:'게이트 기사',imp:'열쇠 뺏는 임프',turret:'출입 단속 포탑',medu:'지문 인식 메두사',axear:'방화문 갑옷'};
const BOSSN=[['ossuary','야간 경비반장'],['terrace','로비 안내 로봇 군주'],['throne','출입통제 시스템 모르베인']];
const SETR=[
{k:'bgm',n:'배경음 볼륨',t:'s'},{k:'sfx',n:'효과음 볼륨',t:'s'},{k:'mute',n:'소리 끄기',t:'b'},
{k:'stick',n:'터치 이동 방식',t:'c',o:['십자키','고정 조이스틱','플로팅 조이스틱']},
{k:'op',n:'터치 버튼 투명도',t:'s'},{k:'sz',n:'터치 버튼 크기',t:'c',o:['작게','보통','크게']},
{k:'lh',n:'왼손 모드',t:'b'},{k:'fill',n:'화면 채우기(확대)',t:'b'},
{k:'q',n:'그래픽 품질',t:'c',o:['자동','최고','보통','낮음']},
{k:'shake',n:'화면 흔들림',t:'b'},{k:'dn',n:'데미지 숫자',t:'b'},{k:'mm',n:'미니맵 표시',t:'b'},{k:'vib',n:'진동',t:'b'},
{k:'fs',n:'전체화면 전환',t:'a'},...(DPRotate.can?[{k:'rot',n:'화면 회전',t:'a'}]:[])
];
const HELP=[['h','키보드'],['이동','← → / A D'],['위 / 아래','↑ ↓ / W S (저장·상점 ↑, 석상 이동 ↓)'],['공격','Z / J'],['점프','X / K / Space (아래+점프로 발판 통과)'],['대시','Shift / V / I'],['서브웨폰','C / L  (교체 Q)'],['회복약 / 마나약','H / B'],['메뉴 / 지도 / 소리','Esc / M / N'],
['h','터치'],['이동','조이스틱 또는 십자키 (설정에서 변경)'],['버튼','공격 · 점프 · 대시 · 서브, 메뉴 · 지도 · 교체 · 약 · 마나'],
['h','팁'],['능력','보스를 쓰러뜨려 게이트 밑 돌진·비상구 점프·사다리 이용 권한을 얻으면 새 구역이 열립니다'],['완벽 회피','대시로 공격을 스치면 슬로모션과 MP 회복'],['사냥 숙련','같은 적 10·30·70마리 처치마다 공격력 +1'],['야간 순찰','7분마다 90초간 적이 강해지지만 보상이 2배'],['저장','저장 석상에서 ↑ 저장, ↓ 다른 석상으로 이동']];
const JK=['사원증은 책상 위에 있다','책상은 옥상 바로 아래층이다','로비 게이트가 사번을 묻는다','경비반장이 교대했다','안내 로봇이 방문 목적을 묻는다','자동문이 알아보지 못한다','엘리베이터는 사원증을 찍어야 움직인다','건물 온도가 절전 모드로 바뀌었다'];
const MQ=['사원증이 어디 있더라','책상 위에 있을 텐데','분명히 목에 걸었는데','로비만 지나면 된다','금방 다녀올게요'];
const KM={ArrowLeft:'left',KeyA:'left',ArrowRight:'right',KeyD:'right',ArrowUp:'up',KeyW:'up',ArrowDown:'down',KeyS:'down',KeyZ:'atk',KeyJ:'atk',KeyX:'jump',KeyK:'jump',Space:'jump',KeyC:'sub',KeyL:'sub',ShiftLeft:'dash',ShiftRight:'dash',KeyV:'dash',KeyI:'dash',KeyQ:'swap',KeyH:'pot',KeyB:'eth',Escape:'menu',KeyP:'menu',Enter:'menu',KeyM:'map',KeyN:'mute'};
