const $=id=>document.getElementById(id);
const cv=$('cv'),g=cv.getContext('2d');
const PORTRAIT=false;
let W=0,H=0;
let PHONE_SIM=(()=>{try{const q=new URLSearchParams(location.search);if(q.get('phone')==='640')return '640';if(q.has('phone'))return '844';}catch(_){}return null;})();
function resize(){W=1280;H=720;
  const simOn=!!PHONE_SIM&&!TOUCH&&innerWidth>=640;
  const simW=PHONE_SIM==='640'?640:844,simH=PHONE_SIM==='640'?360:390;
  const rotd=!simOn&&TOUCH&&innerHeight>innerWidth;
  const k=simOn?Math.min(simW/W,simH/H,(innerWidth-40)/W,(innerHeight-80)/H):rotd?Math.min(innerHeight/W,innerWidth/H):Math.min(innerWidth/W,innerHeight/H);
  const r=Math.min(TOUCH||simOn?1.8:3,(devicePixelRatio||1)*k);
  const cl=document.documentElement.classList;cl.toggle('rotd',rotd);cl.toggle('phoneFrame',simOn);cl.toggle('touch',TOUCH||simOn);
  const stEl=$('stage');stEl.style.width='';stEl.style.height='';stEl.style.transform=`translate(-50%,-50%)${rotd?' rotate(90deg)':''} scale(${k})`;
  cv.width=Math.round(W*r);cv.height=Math.round(H*r);g.setTransform(r,0,0,r,0,0);
  try{if(typeof S!=='undefined'&&S&&S.day!=null&&$('hint')&&!$('hint').hidden&&typeof T==='function')$('hint').textContent=T(CEO()?'hintC':EMB()?'hintE':WATCH()?'hintW':'hint');}catch(_){}
}
if(typeof window!=='undefined')window.setPhoneSim=mode=>{PHONE_SIM=mode==='640'?'640':mode==='844'?'844':null;resize();try{if(typeof applyLang==='function')applyLang();if(typeof S!=='undefined'&&!S.running&&$('ov')&&!$('ov').hidden&&$('card')&&$('card').querySelector('.ttl')&&typeof menuTitle==='function')menuTitle();}catch(_){}try{const b=document.getElementById('qaViewBar');if(b)b.querySelectorAll('button').forEach(x=>x.classList.toggle('on',(x.dataset.sim||'')===(PHONE_SIM||'')));}catch(_){}};
addEventListener('resize',resize);resize();
['pointerdown','pointermove','pointerup','pointercancel','click','mousedown','mouseup','mousemove','contextmenu'].forEach(t=>cv.addEventListener(t,e=>{if(document.documentElement.classList.contains('rotd')){const R=cv.getBoundingClientRect();if(R.width&&R.height){Object.defineProperty(e,'offsetX',{value:(e.clientY-R.top)/R.height*W});Object.defineProperty(e,'offsetY',{value:(1-(e.clientX-R.left)/R.width)*H});}}},true)); /* 회전 축소 캔버스 터치 좌표 보정 */
const rand=(a,b)=>a+Math.random()*(b-a),pick=a=>a[Math.random()*a.length|0],clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
let NOFZ=0;const tmMode=()=>TOUCH||(typeof PHONE_SIM!=='undefined'&&!!PHONE_SIM),F=(w,px)=>`${w} ${Math.round(tmMode()&&!NOFZ?Math.max(px,Math.min(24,px*1.6)):px)}px ${T('font')}`; // 폰: 작은 캔버스 글씨만 키움(24까지). 폰 속 폰 화면은 뺌
for(const fn of['fillText','strokeText']){const o=g[fn].bind(g); // 칸보다 긴 글은 옆으로 누르지 않고 글자를 줄여 맞춤(원래의 72%까지)
  g[fn]=(s,x,y,mw)=>{if(mw==null)return o(s,x,y);const w=g.measureText(s).width;if(w<=mw)return o(s,x,y,mw);
    const f=g.font,m=f.match(/([\d.]+)px/);if(!m)return o(s,x,y,mw);const px=+m[1];g.font=f.replace(m[0],Math.max(px*.72,px*mw/w).toFixed(1)+'px');o(s,x,y,mw);g.font=f;};}

// 수치는 전부 여기서 조정
const CFG={dayLen:90,goals:[2700,3100,2950,3050,3200],easeStep:.1,easeMax:4,base:10,comboStep:3,comboMax:5,
  chanceMul:2.5,tight:.25,chanceLen:3,chanceGap:[8,14],nearBonus:40,strikes:3,
  firstEvent:6,gap:[4,8],gapMul:.93,gapMin:2.5,approach:4,coughAt:.6,turn:.7,watch:[1.5,3],
  snGap:[10,16],snRise:1.2,snPeek:1.6,snSee:.35,camPeriod:28,camZone:.14,camWarn:.4,
  otLen:60,otGap:[.7,.45],otRate:2,otFloor:1.5,shGap:[20,28],shWarn:1.2,shLen:1.8,hrGap:[18,26],hrSpeed:.16,hrZone:.12,hrWarn:.33,phoneRate:.5,bothRate:.3,askWait:4.5,askP:.6,askBonus:80,askPen:150,passGap:[38,52],tipLen:6,snMute:25,prankBonus:200,callWait:4.5,callPen:150,eatLen:12,cDrain:.95,saveCorp:25,paCd:6,spyGap:4.5,spyCd:20,cCatch:4,scWarn:1.6,scGap:[16,26],g5:.9,cwGap:[30,42],cwEase:.13,subGap:[9,15],subLen:[2.6,4],subBonus:100,subPen:80,subUp:.05,wGap:[3.2,6.5],wLen:[3.2,5.5],wDecoy:.3,wBase:54,wRipe:34,wCap:4.5,wPen:80,wtGap:[6,9.5],wtTell:1.45,wtIn:2.6,wUp:1.1,wSlack:.45,xpNeed:4000,rankUp:.03,sceneRate:{lunch:3,meet:2.2},lgTell:1.25,lgGap:[3.5,6],workLen:27,msgWait:4,msgBonus:30,msgPenalty:300}; // 야근 18:00~24:00, 낮과 같은 빠르기(10초=1시간)
const CELLS=[...Array(8)].map(()=>[...Array(6)].map(()=>(Math.random()*9000+100|0).toLocaleString()));
const S={fx:[]},Sub={who:null,t:0,next:8,msg:0,cool:0,up:0,say:'',sayWho:null},Cw={st:'idle',t:9,up:0,bubble:0,seen:0,long:false},M={st:'back',t:3,who:'manager'},B={st:'away',d:0},Sn={st:'idle',up:0,bubble:0},Cam={ph:Math.PI/2},Cam2={ph:Math.PI*1.5},Sc={st:'idle',t:16,kind:'pc'},Sh={st:'idle'},Hr={st:'idle',x:-99};

// ---------- 소리 ----------
const IS_IOS=typeof navigator!=='undefined'&&(/iPad|iPhone|iPod/.test(navigator.userAgent||'')||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1));
let AC=null,AD_OPEN=false,AC_CHECK=false,AC_PROBING=false;const BGM=typeof Audio!=='undefined'?new Audio('snd/bgm0.mp3'):null;const bgmKey=()=>{try{if(S.endless)return 'bgm0';if(EMB())return 'bgm_emb';const r=rank();return r<2?'bgm0':r<4?'bgm_mid':r<6?'bgm_exec':'bgm_ceo';}catch(e){return 'bgm0';}}; /* 구간별 4곡(초·중·후·사장) + 횡령 1곡 */if(BGM){BGM.loop=true;BGM.preload='none';}
let SFX_AT=0,BGM_DK=1,BGG=null,BGF=null;const isOsMuted=()=>!!(typeof window!=='undefined'&&window.ONESTORE&&window.ONESTORE.ringerSilent&&!(typeof SAVE!=='undefined'&&SAVE.set&&SAVE.set.forceSound));function bgmVol(){if(!BGM||typeof SAVE==='undefined')return;const osMute=isOsMuted(),bv=SAVE.set.bgm==null?.35:SAVE.set.bgm,on=!!AC&&!AD_OPEN&&!SAVE.set.mute&&!osMute&&!SAVE.set.noBgm&&bv>0&&!document.hidden,t=BGM.currentTime||0,d=BGM.duration||60,k=Math.max(0,Math.min(1,t/.4,(d-t)/.4));const want='snd/'+bgmKey()+'.mp3';if(on&&!BGM.src.endsWith(want)){BGM.src=want;BGM_DK=0;BGM.play().catch(()=>{});}BGM_DK+=((performance.now()-SFX_AT<650?.62:1)-BGM_DK)*.35;const ov=document.getElementById('ov'),ovOpen=!!(ov&&!ov.hidden),v=on?Math.min(1,SAVE.set.vol*bv*.8*k*BGM_DK):0;if(AC&&BGG===null){if(IS_IOS&&(location.protocol!=='file:'||/Electron/.test(navigator.userAgent))){try{BGG=AC.createGain();BGF=AC.createBiquadFilter();BGF.type='lowpass';BGF.frequency.value=20000;BGF.Q.value=.7;AC.createMediaElementSource(BGM).connect(BGF);BGF.connect(BGG);BGG.connect(AC.destination);}catch(e){BGG=false;BGF=null;}}else{BGG=false;BGF=null;}}if(BGF){BGF.frequency.setTargetAtTime(ovOpen?1200:20000,AC.currentTime,.12);} /* 아이폰만 WebAudio Gain으로 줄이고, 안드로이드·웹뷰는 네이티브 volume을 직접 써서 광고 후 AudioContext 중단에도 BGM이 죽지 않게 분리 */if(BGG){BGM.volume=1;BGG.gain.value=v;}else BGM.volume=Math.max(0,Math.min(1,v*(ovOpen?.74:1)));if(on&&BGM.paused)BGM.play().catch(()=>{});else if(!on&&!BGM.paused)BGM.pause();}setInterval(bgmVol,150); // 배경음악: 효과음과 균형 맞춤, 곡 끝과 처음은 부드럽게

let MASTER=null,COMP=null;const SFX_RAW={},SFXB={},SFXE={};
function decodeSfx(n,raw,ctx){if(!ctx||!raw)return;try{ctx.decodeAudioData(raw.slice(0),b=>{if(AC===ctx)SFXB[n]=b;},()=>0);}catch(e){}}
function makeAC(){const Ctx=window.AudioContext||window.webkitAudioContext;if(!Ctx)return null;const ctx=new Ctx(),m=ctx.createGain();m.gain.value=(typeof SAVE!=='undefined'&&SAVE.set&&(SAVE.set.mute||isOsMuted()))?0:(typeof SAVE!=='undefined'&&SAVE.set?SAVE.set.vol:.6);if(typeof ctx.createDynamicsCompressor==='function'){COMP=ctx.createDynamicsCompressor();COMP.threshold.value=-10;COMP.knee.value=12;COMP.ratio.value=6;COMP.attack.value=.004;COMP.release.value=.12;m.connect(COMP);COMP.connect(ctx.destination);}else{COMP=null;m.connect(ctx.destination);}AC=ctx;MASTER=m;for(const k in SFX_RAW)decodeSfx(k,SFX_RAW[k],ctx);return ctx;}
function rebuildAC(){if(IS_IOS&&BGG)return AC;const old=AC;AC=null;MASTER=null;COMP=null;for(const k in SFXB)delete SFXB[k];for(const k in SFXE)delete SFXE[k];try{if(old&&old.state!=='closed')old.close().catch(()=>{});}catch(_){}try{makeAC();if(AC&&AC.state!=='running')AC.resume().catch(()=>{});}catch(_){}return AC;}
function probeAC(){if(!AC||IS_IOS||AD_OPEN||document.hidden||AC_PROBING||AC.state!=='running')return;AC_PROBING=true;const ref=AC,t0=ref.currentTime;setTimeout(()=>{AC_PROBING=false;if(AC!==ref||AD_OPEN||document.hidden||ref.state!=='running')return;if(ref.currentTime<=t0){AC_CHECK=false;rebuildAC();bgmVol();}},220);}
function ac(){if(!AC||AC.state==='closed'){try{makeAC();}catch(e){}bgmVol();sfxLoad();}if(MASTER&&typeof SAVE!=='undefined'&&SAVE.set)MASTER.gain.value=(SAVE.set.mute||isOsMuted())?0:SAVE.set.vol;if(AC&&AC.state!=='running'){try{AC.resume().then(()=>{bgmVol();if(AC_CHECK)probeAC();}).catch(()=>{});}catch(_){}}else if(AC_CHECK&&AC){AC_CHECK=false;probeAC();}return AC;}
function wakeAudio(fromAd){try{if(fromAd){AD_OPEN=false;AC_CHECK=true;try{window.focus();}catch(_){}}if(AD_OPEN||document.hidden)return;if(AC){if(MASTER&&typeof SAVE!=='undefined'&&SAVE.set)MASTER.gain.value=(SAVE.set.mute||isOsMuted())?0:SAVE.set.vol;if(AC.state==='closed')rebuildAC();else if(AC.state!=='running'){try{AC.resume().then(()=>{bgmVol();probeAC();}).catch(()=>{});}catch(_){}}else if(fromAd||AC_CHECK){AC_CHECK=false;probeAC();}}bgmVol();if(fromAd){for(const ms of[90,280,650])setTimeout(()=>{try{if(AD_OPEN||document.hidden)return;if(AC&&AC.state!=='running')AC.resume().catch(()=>{});if(AC&&AC.state==='running')probeAC();bgmVol();}catch(_){}},ms);}}catch(_){}}
if(typeof window!=='undefined'){window.wakeAudio=wakeAudio;window.__setAdOpen=on=>{AD_OPEN=!!on;if(AD_OPEN){try{if(BGM&&!BGM.paused)BGM.pause();}catch(_){}}else wakeAudio(true);};window.__osApplySilent=()=>{try{if(MASTER)MASTER.gain.value=(SAVE.set.mute||isOsMuted())?0:SAVE.set.vol;bgmVol();}catch(_){}};['touchstart','touchend','pointerdown','pointerup','click','keydown'].forEach(ev=>window.addEventListener(ev,()=>{try{ac();bgmVol();}catch(_){}},{passive:true,capture:true}));window.addEventListener('focus',()=>{try{wakeAudio(false);}catch(_){}});window.addEventListener('pageshow',()=>{try{wakeAudio(true);}catch(_){}});}
function tone(f,dur,type,vol,f2,dk=1){const a=ac();if(!a)return;if(dk)SFX_AT=performance.now();const o=a.createOscillator(),v=a.createGain(),n=a.currentTime;o.type=type;o.frequency.setValueAtTime(f,n);if(f2)o.frequency.exponentialRampToValueAtTime(f2,n+dur);v.gain.setValueAtTime(vol,n);v.gain.exponentialRampToValueAtTime(.001,n+dur);o.connect(v).connect(MASTER);o.start();o.stop(n+dur+.02);}
function noise(dur,vol,freq,dk=1){const a=ac();if(!a)return;if(dk)SFX_AT=performance.now();const len=a.sampleRate*dur|0,buf=a.createBuffer(1,len,a.sampleRate),d=buf.getChannelData(0);for(let i=0;i<len;i++)d[i]=(Math.random()*2-1)*(1-i/len);const s=a.createBufferSource(),f=a.createBiquadFilter(),v=a.createGain();s.buffer=buf;f.type='bandpass';f.frequency.value=freq;v.gain.value=vol;s.connect(f).connect(v).connect(MASTER);s.start();}
function sfxLoad(){if(!AC||sfxLoad.on)return;sfxLoad.on=1;for(const n of ['step','creak','cough','blinds','paper','chair','shuffle','bell','whistle','caught']){const x=new XMLHttpRequest();x.open('GET','snd/sfx_'+n+'.mp3');x.responseType='arraybuffer';x.onload=()=>{try{if(x.response){SFX_RAW[n]=x.response.slice(0);decodeSfx(n,SFX_RAW[n],AC);}}catch(e){}};x.send();}} /* 사무실에서 실제로 나는 소리(픽셀랩 효과음). 못 읽으면 아래 전자음으로 */
function sfx(n,v,fb,once,dk=1){const a=ac(),b=SFXB[n];if(!b||!a){fb();return;}const now=a.currentTime;if(once&&SFXE[n]>now)return;if(dk)SFX_AT=performance.now();const s=a.createBufferSource(),gn=a.createGain();s.buffer=b;gn.gain.value=v;s.connect(gn).connect(MASTER);s.start();SFXE[n]=now+b.duration;}
const SND={
  step:d=>sfx('step',.18+.62*d,()=>{tone(75,.13,'sine',.08+.32*d,0,d>=.35);noise(.03,(.05+.2*d)*(TOUCH?1:.5),1800,d>=.35);},0,d>=.35), /* 전자음 쪽: 낮은 쿵은 폰 스피커에 안 들려 '탁'을 겹침 */
  creak:()=>sfx('creak',.8,()=>tone(230,.55,'sawtooth',.05,430)),
  cough:()=>sfx('cough',.78,()=>{noise(.12,.75,900);setTimeout(()=>noise(.15,.75,780),190)}),
  blinds:()=>sfx('blinds',.7,()=>{for(let i=0;i<6;i++)setTimeout(()=>noise(.05,.5,2600),i*80)}),
  caught:()=>sfx('caught',1,()=>{noise(.35,1.6,120);tone(160,.5,'sawtooth',.25,50);setTimeout(()=>tone(440,.7,'square',.12,100),90);}),
  click:()=>tone(900,.04,'square',.045,0,0),
  camWarn:()=>{tone(1600,.06,'triangle',.11);setTimeout(()=>tone(2000,.06,'triangle',.11),110);vib(60);},
  paper:()=>sfx('paper',.7,()=>{noise(.08,.6,3200);setTimeout(()=>noise(.1,.6,2800),120);}),
  chair:()=>sfx('chair',.7,()=>noise(.35,.7,500)),
  beat:d=>{tone(60,.12,'sine',.14+.28*d,0,0);setTimeout(()=>tone(55,.12,'sine',.09+.2*d,0,0),140);},
  up:m=>tone(440*Math.pow(1.19,m),.1,'triangle',.11,0,0),
  near:()=>{tone(660,.12,'triangle',.25);setTimeout(()=>tone(990,.25,'triangle',.25),110)},
  bell:()=>sfx('bell',.7,()=>{tone(880,.5,'triangle',.2);setTimeout(()=>tone(1320,.7,'triangle',.2),180)}),
  shuffle:d=>sfx('shuffle',.2+.7*d,()=>tone(170,.07,'triangle',.05+.2*d)),
  tattle:()=>{tone(784,.18,'triangle',.2);setTimeout(()=>tone(659,.3,'triangle',.2),180)},
  cam:()=>tone(1400,.07,'square',.06),
  ding:()=>{tone(1320,.12,'sine',.18);setTimeout(()=>tone(1760,.2,'sine',.18),120)},
  whistle:d=>sfx('whistle',.15+.55*d,()=>tone(1500,.25,'sine',.04+.12*d,1950),1), /* 휘파람은 끝날 때까지 겹쳐 틀지 않음 */
  badge:()=>[660,880,1320].forEach((f,i)=>setTimeout(()=>tone(f,.16,'triangle',.2),i*90)),
  prop:()=>{tone(180,.07,'sine',.18,0,0);setTimeout(()=>tone(740,.06,'triangle',.12,0,0),60);setTimeout(()=>tone(1110,.1,'triangle',.11,0,0),130);}, // 새 소품이 책상에 내려앉는 소리: 툭 + 뾰롱
  fanfare:()=>[523,659,784,1047,784,1047,1319].forEach((f,i)=>setTimeout(()=>tone(f,i>4?.5:.14,'triangle',.22),i*120))};

// ---------- 규칙 ----------
const vib=(ms,kind)=>{if(typeof SAVE!=='undefined'&&SAVE.set&&SAVE.set.noVib)return;if(typeof TOSS!=='undefined'&&TOSS.haptic){if(TOSS.haptic(kind||(ms>=70?'hit':ms>=50?'warn':'light'),ms))return;}try{navigator.vibrate&&navigator.vibrate(ms);}catch(e){}};
const askWaitT=()=>CFG.askWait+(TOUCH?.9:0),popReady=t0=>(S.clk||0)-(t0==null?-99:t0)>=.3;
SND.ring=()=>{for(const d of[0,90,180,270])setTimeout(()=>tone(d%180?1150:1400,.07,'square',.06),d);}; // 책상 전화
const seenOnce=k=>{if(typeof SAVE==='undefined'||k==='phBack')return k;const m=SAVE.seenG||(SAVE.seenG={});if(m[k])return k==='phLunch'||k==='phLunchE'?'phLunchS':k==='phMeet'?'phMeetS':'';m[k]=1;save();return k;}; // 안내는 처음 한 번만: 다음부터는 짧은 제목(아래 안내 줄은 숨김)
const cKey=()=>EMB()?(embWipe()?'embWipeC':'embCombo'):CEO()&&S.phase==='lunch'?'ceoLunchC':S.both?'comboBoth':'combo',embWipe=()=>EMB()&&S.hold&&S.mode==='phone'&&!S.phase&&!S.both; /* 횡령 주: 모니터는 송금, 사무실 폰은 흔적 지우기(점심엔 폰이 송금) */
const AIR=45; // 출국선: 금요일 퇴근 때 수상함이 이 값 이상이면 공항에서 붙잡힘
const EWAY=[[.018,-16,0,1],[.015,-14,0,1],[.042,15,0,1],[.022,-10,0,2],[.048,18,0,2],[.045,15,0,2],[.025,-6,0,3],[.028,-5,0,3],[.052,20,0,3],[.03,-4,0,4],[.06,24,6,4],[.055,20,0,4],[.024,-12,0,5],[.05,18,0,5]]; // 횡령 수법 카드: [목표 대비 돈, 수상함, ×2 초, 나오는 요일] — 이름은 embWay
const combo=()=>Math.min(CFG.comboMax,1+Math.floor(S.holdT/CFG.comboStep));
const DAYK=[[1.435,1.153,1.479,1.505,1.506],[1.959,1.8,1.999,2.037,2.048],[1.951,1.8,2.003,2.045,2.059],[2.504,2.318,2.587,2.648,2.669],[1.044,.945,1.03,1.032,1.019],[1.199,1.083,1.177,1.177,1.162]]; /* 직급×요일 목표 곡선: 수습(1,250→2,110)부터 상무(7,450→8,550)까지 전 구간 무역전 우상향 */
const isD1=()=>!S.endless&&wkIx()===0&&S.day===1,dayLenNow=()=>isD1()?45:CFG.dayLen;
const goal=()=>CEO()?0:Math.round(CFG.goals[Math.min(S.day,CFG.goals.length)-1]*(1-CFG.easeStep*(S.ease||0))*(1+CFG.rankUp*rank()+(rank()>=2?CFG.subUp:0)+(WATCH()?CFG.wUp:0))*(cwOn()?1-CFG.cwEase:1)*([.93,.85,.86,.84][rank()]||1)*(WATCH()?1:CFG.g5*.8)*(EMB()?.96*[.96,.925,1.025,1.115,1.02][Math.min(S.day||1,5)-1]:1)*(WATCH()||EMB()?1:.75)*((DAYK[rank()]||[])[Math.min(S.day||1,5)-1]||1)*(isD1()?.64:1)/10)*10; // 횡령 갈래: 58.0억→76.1억→73.1억(출국선 45% 줄타기) /* 수습 1일차 1,250점부터 상무 8,550점까지 전 구간 우상향 */
const otK=()=>S.ot?Math.max(.25,CFG.otGap[0]-CFG.otGap[1]*(S.time-dayLenNow())/CFG.otLen):1; // 밤이 깊을수록 김 부장이 자주 돎
const DI=[0,1,3,5,6],sDay=()=>S.endless?S.day:DI[clamp(S.day||1,1,5)-1]+1; // 그날이 예전 7일 흐름의 며칠째인지(난이도·이야기)
const gDay=()=>S.endless?S.day:wkIx()>1?7:wkIx()===1?[4,6,7,7,7][clamp(S.day||1,1,5)-1]:sDay(); // 2주차는 감시 수단을 하루씩 늘려 켬(월 4·화 6·수부터 다) // 감시 수단이 생긴 날: 1주차에 한 번 생기면 다음 주부터는 첫날부터 그대로
const gap=()=>{const m=Math.pow(CFG.gapMul,sDay()-1)*otK()*(1-.05*rank())*(isD1()?.84:rank()===1?1.08:rank()===2?1.22:rank()===3?.88:1);return Math.max(S.ot?CFG.otFloor:CFG.gapMin,rand(CFG.gap[0]*m,CFG.gap[1]*m));};
const clock=()=>{const m=S.ot?540+360*Math.min(1,(S.time-dayLenNow())/CFG.otLen):540*Math.min(1,S.time/dayLenNow()),h=(9+Math.floor(m/60))%24;return `${h}:${String(Math.floor(m%60)).padStart(2,'0')}`;};
const assist=()=>(S.ease||0)>=2; // 같은 날 세 번째 도전부터: 예고가 길어짐
const turnT=()=>Math.max(CFG.turn,1.1-.1*(sDay()-1))+(assist()?.35:0); // 첫날은 돌아보는 데 1.1초, 하루마다 짧아져 5일차부터 0.7초
const darkLv=()=>S.ot?.62:0;
const lunch=()=>!S.ot&&!S.endless&&!isD1()&&S.time>=30&&S.time<40; // 12~13시 점심: 다들 나가고 카메라만 남음
const pmMeet=()=>gDay()>=3&&(rank()<6||(CEO()&&S.day===5))&&!(rank()===2&&busted()),amMeet=()=>rank()===3&&!busted(),meet=()=>!S.ot&&!S.endless&&((pmMeet()&&S.time>=60&&S.time<70)||(amMeet()&&S.time>=10&&S.time<20)); // 과장부터는 오전 회의도, 김 부장 탈락 후에는 김 부장 주재 회의 중단, 사장 살리기는 금요일 주주총회 // 15~16시 회의(2일차~): 최 대리·김 부장은 회의실. 사장실 창문과 화면 공유가 잦아짐
const stObj=()=>S.rp!=null?(S.rpState||(S.rpState={fav:{},ev:0,evB:0,choiR:null,life:null,stayK:null})):(typeof SAVE!=='undefined'?SAVE:{fav:{},ev:0,evB:0,choiR:null,life:null,stayK:null});
function fav(w,d){if(typeof SAVE==='undefined'||S.endless)return 0;const st=stObj(),f=st.fav||(st.fav={});if(d){f[w]=clamp((f[w]||0)+d,-3,6);}return f[w]||0;} // 사람마다 쌓이는 호감: 대답과 선물로 오르내림. 주가 바뀌어도 그대로 → 내 편, 엔딩
const wkIx=()=>S.rp!=null?S.rp:typeof SAVE!=='undefined'&&SAVE.wk||0; // 지금 하는 주(0부터). 지난 주를 골라 다시 할 땐 그 주
const dayNo=d=>wkIx()*5+(d||S.day); // 화면에 보이는 날짜: 주가 바뀌어도 이어서 셈(2주차 첫날 = 8일차)
const rank=()=>S.rp!=null?Math.min(6,S.rp):typeof SAVE!=='undefined'&&SAVE.rank||0; // 0 수습 … 5 부사장, 6 사장
const wkT=()=>S.ot||S.endless?null:EMB()?wkE():wkV()||T('wk')[rank()]||null;const prevEnd=()=>{const st=stObj(),L=typeof SAVE!=='undefined'&&!S.endless&&st.life&&st.life.e;return L&&st.stayK||(L&&L.length?L[L.length-1]:null);}; /* 이번 인생에서 바로 앞 주에 받은 엔딩(한 주 더 머물렀으면 stay·stay4) */const WKV={},wkV=()=>{const r=rank(),tb=T('wkAfter')&&T('wkAfter')[r];let k=prevEnd();if(!tb||!k)return null;if(k==='normal'){const L=(stObj().life&&stObj().life.e)||[],x=['whistle','hiker','ally'].find(e=>L.includes(e)&&tb['normal+'+e]);if(x)k='normal+'+x;} /* 보통이어도 더 앞 주의 큰 일(고발·등산·후임)은 기억 */const v=tb[k];if(!v)return null;const id=LANG+r+k;return WKV[id]||(WKV[id]=Object.assign({__k:k},T('wk')[r],v));}; /* 주차 × 앞 엔딩: 단톡·속보·태그(·문서·메일)를 그 조합 것으로 */const vaPick=w=>{const v=wkV(),va0=v&&v.ask&&v.ask[w],va=va0&&va0.filter(x=>tOK(x)&&!(rank()===5&&ousted()&&/사장|블라인드|boss|blind|老板|百叶窗|社長|ブラインド/i.test(x[0])));if(!va||!va.length||S.phase||S.ot||(w==='manager'&&busted())||(w==='boss'&&ousted()))return null;S.vaT=S.vaT||{};const k=S.day+w;if(S.vaT[k])return null;S.vaT[k]=1;const ix=S.day===1&&va.length>1&&/어제|yesterday|昨天|昨日/i.test(va[0][0])?1:(S.day-1)%va.length,c0=va[ix],c=c0.slice();c.va=1;for(const fk of['am','pm','pre2','pre3','pre4','noFri'])if(c0[fk])c[fk]=c0[fk];return [c];}; /* 그 조합에서 그 사람이 그날 처음 거는 말 */const WKE={},wkE=()=>WKE[LANG]||(WKE[LANG]=Object.assign({},T('wk')[6],T('wkE'))); // 횡령 길은 사장 주 이야기 위에 따로 쓴 속보·문서·메일 // 주차별 고유 내용(2주차~): 단톡·메일·문서·전화·오후 일정
const EVT={1:{bg:'bg_train',who:'senior',x:.5,y:.84,h:.38},2:{bg:'bg_client',who:'manager',x:.5,y:.81,h:.36},3:{bg:'bg_board',who:'boss',x:.46,y:.83,h:.38},4:{bg:'bg_audit',who:'hr',x:.56,y:.53,h:.2},5:{bg:'bg_dir',who:'boss',x:.5,y:.69,h:.28},6:{bg:'bg_hall',who:'boss',x:.5,y:.74,h:.28}}; // 주차별 오후 일정: 신입 교육·거래처 미팅·임원 회의·감사 설명회·이사회·주주총회
const evFor=ph=>ph==='meet'&&S.time>=59.9&&wkT()&&wkT().ev&&EVT[rank()]||null,evNow=()=>evFor(S.phase);
const sv=k=>typeof SAVE!=='undefined'&&!S.endless&&stObj()[k]||0; // 저장돼 주가 바뀌어도 남는 값
const busted=()=>sv('ev')>=3; // 김 부장 법인카드 증거 셋: 그 뒤로 김 부장은 안 나옴
const ousted=()=>sv('evB')>=3||rank()>=6; // 사장님 증거 셋(또는 내가 사장): 사장실 창문이 더는 안 열림
const LV={senior:1.5,manager:3.5,son:4.5,boss:5.5},catches=w=>w==='hr'||(LV[w]||0)>rank(); // 나보다 윗사람만 나를 잡음(인사팀은 누구든). 직급이 오르면 예전 상사는 말만 걸고 감
const SUP=()=>rank()<2?'senior':rank()<4?(busted()?'son':'manager'):'boss'; // 나를 직접 챙기는 사람: 수습·신입은 최 대리, 대리·과장은 김 부장, 부장·부사장은 사장님, 사장은 인사팀(감사)
const NSUP=()=>rank()<2?'senior':rank()<4&&!busted()?'manager':'hr'; // 야근 때 남는 사람(사장님은 퇴근)
const SKW=[['drama','shop','chat','game','stock','sports'],['shop','game','drama','chat','sports'],['stock','drama','sports','chat','trip'],['trip','stock','sports','drama','chat']]; // 주차별 모니터 딴짓(PC 전용)
const skList=()=>S.ot||S.endless?['drama','shop','chat','game','stock','sports','trip']:wkIx()>0?SKW[Math.min(3,wkIx())]:SKW[0].filter(k=>S.day>=({game:2,stock:3,sports:4}[k]||1)); // 날이 갈수록 딴짓 화면이 늘어남
const nearCut=(buf=12)=>!S.ot&&!S.endless&&!S.phase&&((!isD1()&&S.time>=30-buf&&S.time<30)||(amMeet()&&S.time>=10-buf&&S.time<10)||(pmMeet()&&S.time>=60-buf&&S.time<60)||S.time>=dayLenNow()-buf); // 점심·회의·퇴근 직전엔 청소 아주머니 귀띔이 잘리지 않게 등장 제한
function pool(){if(S.ot)return['walk','walk','fake'];/* 밤에는 사장님 퇴근, 김 부장만 남음 */if(meet()){const p=['window','window'];if(!nearCut(12))p.push('cleaner');if(gDay()>=6)p.push('son');return p;}const p=['walk','walk','window'];if(gDay()>=2){p.push('sneak','sneak','pass');if(!nearCut(12))p.push('cleaner');}if(gDay()>=3)p.push('fake');if(gDay()>=5)p.push('fake');if(gDay()>=6)p.push('son','son');if(rank()>=5&&!ousted())p.push('window','window'); /* 부사장: 사장님이 견제 */const fm=fav('manager');if(fm>=2&&p.includes('sneak'))p.splice(p.indexOf('sneak'),1);else if(fm<=-2)p.push('sneak'); /* 김 부장 눈에 들면 덜 찾아오고, 찍히면 더 옴 */return p.map(k=>(k==='sneak'&&(busted()||rank()>=4))||(k==='window'&&ousted())?'walk':k==='son'&&rank()>=5?'pass':k);} /* 나보다 아랫사람이 된 사람은 거울 속 감시에서 빠짐 */
function fx(txt,x,y,o={}){S.fx.push(Object.assign({txt,x,y,age:0,life:.9,col:'#fff',sz:20,rise:30},o));}
function penNote(txt,delta){S.penNote={txt:String(txt||''),delta:String(delta||''),until:(S.clk||0)+2.4};}
function burstFx(x,y,col='#ffd54a',n=12){const cols=[col,'#fff3b0','#ff8fb1','#7dffb0'];for(let i=0;i<n;i++){const a=Math.PI*2*i/n+rand(-.25,.25),sp=rand(90,260);(S.pts||(S.pts=[])).push({x,y,vx:Math.cos(a)*sp,vy:Math.sin(a)*sp-70,age:0,life:rand(.45,.85),sz:rand(5,9),col:cols[i%cols.length]});}}

function newGame(){S.ease=0;S.day=1;S.strikes=0;S.firstDone=false;startDay();}
function startDay(){
  clearMisTap();
  Object.assign(S,{vaT:{},corp:100,roomC:0,moveT:0,relAt:-99,holdPopN:0,holdScore0:0,clk:0,time:0,score:0,hold:false,holdT:0,holdLock:false,both:false,qRects:null,at:{},wet:0,phase:'',goalHit:false,scAsk:0,chatT:0,wkDone:false,covered:0,coverSlot:null,coverKind:null,dmFresh:false,affDone:false,phWait:0,meetDone:0,lunchDone:0,affToday:0,embTip:0,cwWarn:0,cwPass:0,snPass:0,heat:(()=>{try{return EMB()?((S.week&&S.week.heat)||0)*.5:0;}catch(e){return 0;}})(),embQ:null,embQT:null,embBig:0,embLast:null,embPop:0,shredOn:false,shredDone:false,/* 수상함은 한 주 내내: 밤새 절반만 식음 */callT:CEO()?rand(16,24):S.day===1?rand(44,52):rand(16,26),wTalk:rand(4,7),telRect:null,snRep:false,skDone:false,skFirst:wkIx()===0&&({2:'game',3:'stock',4:'sports'})[S.day]||null,chance:0,nextChance:rand(...CFG.chanceGap),
    freeze:0,grace:0,lockT:0,otFail:false,endPend:0,favUp:{},lgSoft:{},brief:null,work:0,mis:null,misT:1.5,misShownAt:-99,misVis:false,spy:0,spyT:0,spyCd:0,paCd:0,ceoRush:0,ceoRushT:0,ceoRushDone:false,adShield:0,adEasyTell:0,adCeoBoost:0,mode:'mon',lastMode:'mon',ph:0,pm:0,wk:'xlsx',wkN:0,pk:'short',stk:[],stkT:0,stockMul:1,bestGap:99,msg:0,msgR:0,msgOk:true,msgRect:null,penNote:null,propDone:false,firstWatchDone:false,d1WinDone:false,firstDodgeAt:-99,d1Wait:isD1()&&!S.ot&&!S.endless,ceoGoalFx:false,safeT:0,msgT:rand(15,25),shake:0,slow:0,door:0,blind:0,shadow:0,near:0,caughtDay:0,flash:0,bubble:0,running:true,fx:[],pts:[],ot:false,endless:false});SIG.at=-1e9;SIG.dirAt=-1e9;
  Object.assign(B,{st:'away',t:CFG.firstEvent,d:0,kind:null,who:'senior',from:'L',wet:false,cwSlow:false,stepT:0,coughed:false,heldAtWarn:false,multAtWarn:1,pendingReport:false});
  Object.assign(Sn,{st:'idle',t:rand(4,8),up:0,bubble:0,seen:0,good:false,riseT:CFG.snRise});Object.assign(Cw,{st:'idle',t:rand(8,14),up:0,bubble:0,seen:0,long:false,good:false});Object.assign(Sub,{who:null,t:0,next:rand(6,10),msg:0,cool:0,up:0});S.subR=null;S.cat=0;Ws.place=null;Ws.combo=0;S.wRects=null;
  Object.assign(Cam,{ph:Math.PI/2,on:false,warn:false,held:false,mult:1});Object.assign(Cam2,{ph:Math.PI*1.5,on:false,warn:false,held:false,mult:1});Object.assign(Sc,{st:'idle',t:rand(10,18)});
  Object.assign(Sh,{st:'idle',t:rand(6,12)});Object.assign(Hr,{st:'idle',t:isD1()?rand(26,32):S.day===1?rand(20,26):gDay()>=7?rand(5,9):rand(8,30),x:-99,on:false,q:null,force:false,who:passWho()});
  S.introK=wkIx()===0&&INTRO[S.day]||null; // 새 딴짓·첫 등장 연출은 1주차에만
  if(typeof SAVE!=='undefined'&&!S.endless&&fav('senior')>=6){const st=stObj(),nr=rank()>=4?'sec':rank()>=3?'helper':null;if(nr&&st.choiR!==nr&&!(nr==='helper'&&st.choiR==='sec')){st.choiR=nr;if(S.rp==null)save();setTimeout(()=>toast(T(nr==='sec'?'choiSecD':'choiHelpD'),T(nr==='sec'?'choiSecT':'choiHelpT')),1500);}} // 호감 최대: 과장부터 조력자, 부장부터 개인 비서
  {const wm=WATCH();$('hint').textContent=T(CEO()?'hintC':EMB()?'hintE':wm?'hintW':'hint');$('ov').hidden=true;$('hint').hidden=(wm?!!S.hintedW:!!S.hinted)||seenOnce($('hint').textContent)!==$('hint').textContent;} // 감시하는 직급의 첫날엔 새 조작 안내
}
const INTRO={2:'sneak',3:'fake',4:'son'};
function tempt(){if(!S.ot&&S.chance<=0)S.chance=CFG.chanceLen;} // 누가 오든 그 순간이 기회: 딴짓 ×2.5
function startEvent(k){ // 거울 속: walk 걸어와서 봄, fake 가다 말고 돌아옴, pass 서지 않고 지나감, sneak 김 부장(소리 없음), cleaner 닦고 감, son 사장님 아들, report 뛰어옴 / window 사장실 창문
  if(!k&&!S.ot&&isD1()&&S.firstWatchDone&&!S.d1WinDone&&S.time>=20){S.d1WinDone=true;k='window';}
  k=k||(S.introK==='sneak'&&busted()?'walk':S.introK)||(S.firstDone?pick(pool()):'walk');S.firstDone=true;S.introK=null;
  const who=S.ot?NSUP():k==='cleaner'?'cleaner':k==='son'?'son':k==='window'?'boss':k==='sneak'?'manager':SUP(); // 걸어와서 보는 건 맞선임 최 대리, 사장님은 사장실 창문으로만
  if((Hr.st!=='idle'&&Hr.who===who)||(holdNew()&&k!=='report')){if(k==='report')B.pendingReport=true;return;} // 같은 사람이 앞(칸막이 너머)에 있으면 거울에 또 나오지 않음: 고자질은 그 사람이 지나간 뒤에
  const d1Fast=isD1()&&!S.firstWatchDone&&k==='walk';
  Object.assign(B,{kind:k,who,coughed:false,d:d1Fast?.42:0,stepT:0,cross:null,from:k==='window'?'L':S.at[who]||'L',wet:S.wet>0&&k!=='window'&&k!=='cleaner',cwSlow:false});if(B.wet)S.wet=0; // from: 지난번에 지나가서 오른쪽에 가 있으면 이번엔 오른쪽에서 돌아옴
  if(who===msgWho()||who==='senior'||who==='manager')S.msg=0; /* 감시 시작 시 본인/상사 메신저 겹침 방지 */
  if(!(isD1()&&!S.firstWatchDone))tempt();if(B.wet){const l=L();fx(T('sSlow'),l.mirX+l.mirW*.5,l.mirY-14,{sz:18,col:'#fff',life:2.2});} /* 젖은 바닥: 왜 느린지 보이게 */
  if(k==='window'){edgeSig('L','#ff6b6b');B.st='blinds';B.t=Math.max(1.1,turnT()+.35);warnStart();SND.blinds();const l=L();fx(T('sBlinds'),l.winX+l.winW+8,l.winY+l.winH*.5,{sz:18,col:'#ffe9a8',life:1.1,align:'left'});}
  else{if(['walk','sneak','fake','son','report'].includes(k))edgeSig(B.from==='R'?'R':'L',k==='sneak'?'#ff4d4d':'#ff9d2e');B.st='door';B.t=k==='report'||d1Fast?.25:.5;if(k!=='sneak'&&k!=='son'){if(B.from==='R')SND.step(.2);else{SND.creak();const l=L();fx(T('sCreak'),l.mirX+l.mirW*.3,l.mirY+l.mirH+16,{sz:18,col:'#ffe9a8',life:1.1});}}}
  if(!S.ot&&gDay()>=2&&['window','cleaner'].includes(k)&&who!==msgWho()&&Math.random()<.4)msgPop(); /* 감시자 전환 후: 발신자 본인이 감시 중엔 메신저 미발송 */
  if(!S.ot&&!S.phase&&!WATCH()&&!S.endless&&fav('coworker')>=3&&Cw.st==='idle'&&['sneak','walk','window','son'].includes(k)){const maxW=fav('coworker')>=5?3:2;if((S.cwWarn||0)<maxW&&Math.random()<(k==='sneak'?.75:.45)){S.cwWarn=(S.cwWarn||0)+1;if(k==='window')B.t+=.55;else B.cwSlow=true;Object.assign(Cw,{st:'warn',t:1.6,up:0,bubble:1.9,good:true,say:fixK(T(k==='window'?'cwWarnWin':k==='sneak'?'cwWarnSneak':'cwWarnWalk'))});}}
}
// 거울 속 가로 위치(0=왼쪽 끝, 1=오른쪽 끝): 왼쪽 문 .1, 내 뒤 .5, 오른쪽 밖 1.12
function mirU(){const a=B.from==='R'?1.12:.1,z=B.from==='R'?.1:1.12,d=B.d;if(B.kind==='pass')return a+(z-a)*d;return B.st==='out'&&B.cross?.5+(z-.5)*(1-d):a+(.5-a)*d;}
const flip=()=>{S.at[B.who]=B.from==='R'?'L':'R';}; // 지나가서 반대쪽에 가 있음
const sees=by=>S.hold&&(by==='window'?(S.mode==='phone'||S.both):by==='share'?(S.mode==='mon'||S.both):true); // 사장실 창문(정면)엔 모니터가 가려져 안전·폰만 들킴, 화면 공유엔 폰이 안전·모니터만 들킴
const bossBy=()=>B.kind==='window'?'window':'boss';
function warnStart(){B.heldAtWarn=sees(bossBy());B.multAtWarn=combo();if(TOUCH)vib(40);}
function watchStart(){if(sees(bossBy()))return caught(B.kind==='window'?'window':undefined);if(B.heldAtWarn)nearMiss(B.multAtWarn);if(B.kind==='report'&&S.snRep){const w=S.snRep;S.snRep=false;prank(w);}}
function prank(w){ // 박 주임이 일렀는데 와 보니 일하고 있음: 헛신고로 박 주임이 혼나고 한동안 못 엿봄
  Object.assign(w==='cw'?Cw:Sn,{st:'down',up:1,long:true,good:false,bubble:2.4,say:T('snSulk')});ach('PRANK');S.score+=CFG.prankBonus;SND.up(4);const l=L();
  S.shake=Math.max(S.shake,.3);S.flash=.9;S.slow=Math.max(S.slow,.45);burstFx(W/2,l.monY+l.monH*.35,'#ffd54a',14);
  fx(T(w==='cw'?'prankCw':'prank'),W/2,l.monY+l.monH*.25,{sz:36,col:'#ffd54a',life:2,rise:16,pop:1});fx('+'+CFG.prankBonus,W/2,l.monY+l.monH*.5,{sz:30,col:'#fff',life:1.6,rise:22});}
const WK=['xlsx','doc','ppt','mail'];
const homeWho=()=>rank()>=6?T('otAll'):T('endWho').boss; // 밤에 먼저 퇴근한 사람(내가 사장이면 직원들)
const gone=()=>busted()&&rank()<4; // 김 부장이 대기발령된 뒤: 그가 하던 일은 사장님이 대신함
const choiStay=()=>fav('senior')>=3,choiSec=()=>typeof SAVE!=='undefined'&&stObj().choiR==='sec'&&rank()>=4&&choiStay(),choiHelp=()=>typeof SAVE!=='undefined'&&!!stObj().choiR&&rank()>=3&&choiStay(),choiFix=x=>rank()>=6&&choiStay()&&T('choiSwap')[x]||x; // 최 대리를 내 편으로 만들었으면 사장 주에 이직 대신 남음
const ceoLow=()=>Math.max((S.week&&S.week.low)||0,CEO()&&S.day>=3&&typeof SAVE!=='undefined'&&!['saved','ruin','together','bigbrother'].some(k=>SAVE.ends&&SAVE.ends[k])?1:0); // 처음 사장이 된 판은 수요일부터 임원들이 거듦
const CEO_DAY_GAP=[.92,.85,.79,.74,.68],CEO_DAY_DRAIN=[1.44,1.62,1.80,2.18,2.52];
const ceoHotRoom=()=>CEO()?[0,1,2,3,0][clamp(S.day||1,1,5)-1]:0; // 화=경리부(1), 수=영업부(2), 목=개발팀(3)
const ceoDayGap=rm=>CEO_DAY_GAP[clamp(S.day||1,1,5)-1]*(rm&&rm===ceoHotRoom()?.8:1);
const ceoExecDrainK=()=>clamp(1-Math.max(0,fav('exec'))*.04+(fav('exec')<=-2?.08:0),.8,1.08);
const ceoHrCdK=()=>clamp(1-Math.max(0,fav('hr'))*.05,.75,1)*(S.adCeoBoost?.72:1);
const choiArc=()=>choiStay()&&T('choiArc')[rank()]&&(rank()!==4||choiSec())?[T('choiArc')[rank()],T('choiArc')[rank()]]:[]; // 직급마다 최 대리 마음이 바뀌는 한마디
const secFix=x=>typeof SAVE!=='undefined'&&stObj().choiR==='sec'&&rank()>=4&&typeof x==='string'?x.split(T('endWho').senior).join(T('secName')):x; /* 비서실장이 되면 어디서나 '최 실장' */const fixK=x=>secFix(choiFix(gone()?x.split(T('endWho').manager).join(T('kSonN')).split(T('kMgr')).join(T('kSonH')):x));
const fill=x=>x.includes('{')?x.replace('{w}',T('endWho')[NSUP()]).replace('{b}',homeWho()):x;
const dayOf=(a,k=0)=>a[(sDay()-1+k)%a.length]; /* 7일치 이야기에서 다섯 날을 골라 씀 */const WKC={};const ctx=()=>{const b=T('ctx')[S.ot?7:sDay()-1],w=wkT();if(!w){if(!gone())return b;const k1=LANG+'_w1_'+(S.ot?7:sDay()-1)+'_g';return WKC[k1]||(WKC[k1]=Object.assign({},b,{sale:b.sale?fixK(b.sale):b.sale,mail:(b.mail||[]).map(m=>[fixK(m[0]),fixK(m[1])]),g:(b.g||[]).filter(x=>!x[1].includes(T('kMgr'))&&!x[1].includes(T('endWho').manager))}));}const k=LANG+rank()+(EMB()?'e':'')+(wkV()?wkV().__k:'')+'_'+S.day+(gone()?'g':'')+(choiStay()?'c':'');return WKC[k]||(WKC[k]=Object.assign({},b,{news:dayOf(w.news),tag:w.tag,doc:dayOf(w.doc),ppt:w.ppt,xlsx:dayOf(w.xlsx),sale:T('saleGen'),mail:[dayOf(w.mail),dayOf(w.mail,6),dayOf(w.mail,3)].filter(m=>!(rank()>=6&&!choiStay()&&S.day<3&&m[0]===T('endWho').senior)).map(m=>[fixK(m[0]),fixK(m[1])])}));}; // 문서·엑셀·속보·메일은 그 주 안에서도 날마다 다름 // 날짜별 상황(감시자·회사 공지): 화면 글에 반영
/* 점심 전에만 맞는 말(am)·점심 뒤에만 맞는 말(pm): 경로로 네 언어 모두 표시 */
const TIME_TAGS=[['am',['ctx.0.g.3','ctx.0.g.4','gossip.2','gossip.3','wkAfter.1.loner.chat.0','wkAfter.1.loner.chat.1','wkAfter.1.loner.chat.4','wkAfter.2.loner.chat.0','wkAfter.2.loner.chat.1','wkAfter.2.loner.chat.2','wkAfter.2.loner.chat.3','wkAfter.2.normal.chat.2','wkAfter.3.loner.chat.0','wkAfter.3.loner.chat.1','wkAfter.3.loner.chat.2','wkAfter.3.loner.chat.4','wkAfter.3.normal.chat.1','wkAfter.4.loner.chat.0','wkAfter.4.loner.chat.1','wkAfter.4.loner.chat.3','wkAfter.5.diplomat.chat.1','wkAfter.5.diplomat.chat.4',
 'ask.manager.3','wkAfter.1.loner.ask.senior.0','wkAfter.1.loner.ask.manager.1','wkAfter.2.insider.ask.son.2','wkAfter.2.loner.ask.senior.0','wkAfter.2.loner.ask.snitch.0','wkAfter.2.loner.ask.snitch.1','wkAfter.2.loner.ask.manager.0','wkAfter.2.loner.ask.manager.1','wkAfter.2.loner.ask.manager.2','wkAfter.2.loner.ask.son.0','wkAfter.2.perfect.ask.coworker.1','wkAfter.2.phoenix.ask.coworker.2','wkAfter.2.ally.ask.coworker.1','wkAfter.3.insider.ask.coworker.0','wkAfter.3.loner.ask.coworker.0','wkAfter.3.loner.ask.son.0','wkAfter.3.loner.ask.cleaner.2','wkAfter.3.loner.ask.snitch.0','wkAfter.3.strict.ask.coworker.2','wkAfter.4.loner.ask.exec.0','wkAfter.4.loner.ask.exec.1','wkAfter.4.loner.ask.exec.2','wkAfter.4.loner.ask.son.1','wkAfter.4.loner.ask.manager.0','wkAfter.4.normal+hiker.ask.guest.2','wkAfter.4.normal+whistle.ask.son.2','wkAfter.4.whistle.ask.son.0','wkAfter.5.diplomat.ask.boss.1']],
 ['pm',['wkAfter.2.worker.chat.3','wkAfter.4.worker.chat.3','wkAfter.3.loner.ask.senior.1']],
 ['pre2',['wkAfter.1.insider.ask.son.0']],
 ['pre3',['wk.1.chat.0','wk.2.chat.1','wk.4.chat.0','wk.5.chat.0','wkAfter.1.ally.ask.coworker.2','wkAfter.1.ally.ask.son.1','wkAfter.1.gifter.ask.manager.1','wkAfter.1.insider.chat.0','wkAfter.1.insider.ask.senior.0','wkAfter.1.daring.chat.2','wkAfter.1.daring.ask.son.1','wkAfter.1.whistle.chat.3','wkAfter.1.loner.chat.2','wkAfter.1.night.chat.2','wkAfter.3.phoenix.ask.cleaner.2','wkAfter.3.worker.ask.son.0','wkAfter.4.insider.ask.manager.0']],
 ['pre4',['wkAfter.1.insider.chat.3','wkAfter.4.insider.ask.son.0','wkAfter.4.worker.ask.guest.2']],
 ['noFri',['callsCEO.5','mis.mail.4']]];
function applyTimeTags(L){if(typeof STR==='undefined'||!STR[L])return;TIME_TAGS.forEach(([k,ps])=>ps.forEach(p=>{let v=STR[L];for(const t of p.split('.'))v=v&&v[t];if(v)v[k]=1;}));}
if(typeof STR!=='undefined')Object.keys(STR).forEach(applyTimeTags);
const tOK=x=>!((x.am||x[6]==='am')&&(S.ot||S.time>=30))&&!((x.pm||x[6]==='pm')&&!S.ot&&S.time<40)&&!(x.pre2&&(S.ot||S.time>=50))&&!(x.pre3&&(S.ot||S.time>=60))&&!(x.pre4&&(S.ot||S.time>=70))&&!(x.noFri&&(S.day||1)>=5); // 지난 시각 예정·금요일의 '내일' 안내 금지
const chatNow=()=>{const md=!S.endless&&pmMeet(),p=S.ot?'ot':S.time<30?'am':S.time<40?'lunch':S.time<60||(S.time<70&&!md)?'pm':S.time<70?'meet':'late';return (md&&(p==='pm'||p==='late')?[T('chatM')[p]]:[]).concat(dayOf(T('chatT')[p]));}; // 오전·점심·오후(회의 전)·회의 중·회의 뒤(퇴근 전)·야근 수다가 다름
const gossip=()=>{const wh=S.week&&S.week.wh,g0=T('gossip'),day=!wkT()&&gone()&&!S.ot&&S.day===2?T('bustChat'):wkT()?[]:ctx().g.filter(tOK); /* 수습 주 이야기(신입 환영·카메라 설치 등)는 1주차에만 */ // 김 부장 얘기뿐인 2일차 수다는 그가 사라진 뒤엔 대기발령 소식으로
  return (S.cat>0&&!S.ot?T('subChat'):[]).concat(wh?T(rank()>=5?'bustChatBoss':'bustChat'):[],fav('senior')>=2&&rank()<2&&!busted()?T('dm'):[],chatNow(),wkT()?(c=>tOK(c)&&!c.some(x=>busted()&&wkV()&&!/whistle/.test(wkV().__k)&&(x[0]==='b'||x[1].includes(T('kMgr'))||x[1].includes(T('endWho').manager)))?c:[])(dayOf(wkT().chat)) /* 김 부장이 잘린 뒤엔 그 얘기 대화를 통째로 뺌 */.map(x=>[x[0],(wkV()?secFix:fixK)(x[1])]):[],day,(busted()||rank()>=4?g0.slice(2,8).filter(x=>!x[1].includes(T('kMgr'))&&!x[1].includes(T('endWho').manager)):g0).filter(tOK)).map(x=>x[1].includes('{')?[x[0],fill(x[1])]:x);}; // 비리를 잡아낸 주엔 그 소식이 먼저, 최 대리가 내 편이면 귀띔도
const ach=id=>{try{if(typeof gotBadge==='function')gotBadge(id);window.desktop&&window.desktop.achieve&&window.desktop.achieve(id);}catch(e){}}; // 게임 안 뱃지 + 스팀 업적(윈도우판)
function nearMiss(m){
  const gapT=Math.max(.01,S.clk-(S.relAt||0)),tight=gapT<CFG.tight;
  if(gapT>3)return; /* 손 뗀 지 3초 넘었으면 아슬아슬이 아님(들킨 직후 "107초 차이" 막기) */
  const bonus=Math.round(CFG.nearBonus*m*(tight?2:1));S.score+=bonus;S.near++;S.bestGap=Math.min(S.bestGap,gapT);if(gapT<.1)ach('CLOSE_CALL');S.flash=1;SND.near();
  if(tight){S.slow=.6;S.shake=.15;vib(22,'success');}
  const l=L();
  fx(`${T(tight?'perfect':'sNear')} +${bonus}`,W/2,74,{sz:tight?22:20,col:tight?'#ff9d2e':'#ffd54a',life:1.05,rise:10,pop:1});
  fx(T('margin',{s:gapT.toFixed(2)}),W/2,98,{sz:15,col:'#e8edf7',life:1.05,rise:10});
}
function caught(by,lax){
  if(S.grace>0||S.freeze>0)return;if(!(wkIx()===0&&S.day===1))S.firstWatchDone=true;
  if(S.adShield>0&&!(EMB()&&lax===3)){S.adShield=0;if(S.week)S.week.cov=(S.week.cov||0)+1;if(S.week0)delete S.week0.adPrep;if(typeof SAVE!=='undefined'&&SAVE.run&&SAVE.run.wk){delete SAVE.run.wk.adPrep;if(typeof save==='function')save();}S.grace=1.6;S.hold=false;S.both=false;S.holdLock=true;S.holdT=0;S.flash=.6;SND.near();fx(T('adShieldFx'),W/2,H*.42,{sz:30,col:'#7dffb0',life:2.3,rise:14,pop:1,box:1});if(by==='meet'){M.st='back';M.t=3;}else if(by==='lunch'){LG.st='eat';LG.ask=false;LG.t=4;}else if(by==='share'){Sh.st='idle';Sh.t=rand(...CFG.shGap);}else if(by==='scan'){Sc.st='idle';Sc.t=rand(...CFG.scGap);}else if(by==='cam'){Cam.warn=Cam.on=false;Cam.ph=Math.PI/2;if(typeof Cam2!=='undefined'){Cam2.warn=Cam2.on=false;Cam2.ph=Math.PI*1.5;}}else if(by==='hr'){Hr.x=W*.5+W*(CFG.hrZone+.02);Hr.st='walk';Hr.q=null;}else if(WATCH()){Wt.st='away';Wt.t=rand(6,9);for(const q of Ws.seats){q.st='work';q.next=rand(2,4.5);}}else{B.st=B.kind==='window'?'wclose':'out';B.t=.4;}return;}
  if(by==='meet')S.mtC=1;S.snRep=false;S.laxC=lax===1;S.lunchC=by==='lunch';if(by==='lunch'){LG.st='eat';LG.ask=false;LG.t=rand(...CFG.lgGap);}S.selfC=lax===2||lax===3;S.docC=lax===3;S.caughtPh=(S.mode==='phone'||S.both)&&!S.phase; /* 3: 횡령 주 서류를 들킴 */if(lax===2&&S.week)S.week.self=(S.week.self||0)+1; /* 1: 부하 관리 소홀, 2: 감시하는 직급인 내가 딴짓하다 걸림 */
  if(!lax&&rank()===0&&S.day<=2&&!S.endless&&S.rp==null&&S.strikes+(S.both?2:1)>=CFG.strikes&&S.week&&!S.week.sv0){S.week.sv0=1;S.grace=1.2;S.hold=false;S.both=false;S.holdLock=true;S.holdT=0;S.flash=.6;SND.near();const l=L();fx(T((by==='hr'?Hr.who:by==='meet'?M.who:by==='lunch'?S.lunchBy:by==='window'?'boss':by||B.who)==='senior'?'cover0':'coverHelp'),W/2,l.monY+l.monH*.4,{sz:30,col:'#ffb3c7',life:2.6,rise:12,pop:1,box:1});if(by==='meet'){M.st='back';M.t=3;}else if(by==='lunch'){LG.st='eat';LG.t=4;}else if(by==='hr'){Hr.x=W*.5+W*(CFG.hrZone+.02);Hr.st='walk';Hr.q=null;}else{B.st=B.kind==='window'?'wclose':'out';B.t=.4;}return;} // 수습 첫 이틀: 세 번째 들킴은 최 대리가 한 번 막아 줌
  if(!lax&&fav('senior')>=3){const cw=by==='hr'?Hr.who:by==='meet'?M.who:by==='lunch'?S.lunchBy:by==='window'?'boss':by||B.who;if((cw==='senior'||choiHelp())&&(S.covered||0)<(choiHelp()?(rank()===3?1:2):1)){ /* 조력자부터는 누구에게 걸려도 최 대리가 끼어들어 막아 줌 (과장 주는 하루 1번) */
    S.covered=(S.covered||0)+1;S.coverKind=cw==='senior'?'direct':'help';S.coverSlot=collegeSlot();S.dmFresh=true;if(S.week)S.week.cov=(S.week.cov||0)+1;S.grace=1.2;S.hold=false;S.both=false;S.holdLock=true;S.holdT=0;S.flash=.6;SND.near();const l=L();fx(cw==='senior'?T('cover'):secFix(T('coverHelp')),W/2,l.monY+l.monH*.4,{sz:36,col:'#ffb3c7',life:2,rise:16,pop:1});
    ach('ALLY');if(by==='meet'){M.st='back';M.t=3;}else if(by==='lunch'){LG.st='eat';LG.t=4;}else if(by==='share'){Sh.st='idle';Sh.t=rand(...CFG.shGap);}else if(by==='hr'){Hr.x=W*.5+W*(CFG.hrZone+.02);Hr.st='walk';Hr.q=null;}else if(!['cam','scan'].includes(by)){B.st=B.kind==='window'?'wclose':'out';B.t=.4;}return;}}
  S.caughtBy=lax?by:by==='hr'?Hr.who:by==='meet'?M.who:by==='lunch'?S.lunchBy:by==='window'?'boss':by||B.who; /* 부하 관리로 걸리면 본 사람 그대로 */if(by==='meet'){M.st='back';M.t=3;}S.strikes=Math.min(CFG.strikes,S.strikes+(S.both?2:1));if(EMB()){S.heat=Math.min(100,(S.heat||0)+20);if(S.week)S.week.heat=S.heat;}if(EMB()&&S.strikes===CFG.strikes-1&&choiStay())S.embTip=1; /* 야근 중에도 경고가 쌓임: 셋이면 끝 *//* 양손 딴짓 중엔 경고 둘 */S.both=false;S.caughtDay++;S.freeze=2.3;S.hold=false;S.holdLock=true;S.holdT=0;SND.caught();vib(80,'hit');
  S.cTip=null;const tk=by||'boss';if(!lax&&T('cTip')[tk]&&typeof SAVE!=='undefined'){SAVE.tipC=SAVE.tipC||{};if(!SAVE.tipC[tk]){SAVE.tipC[tk]=1;S.cTip=tk;S.freeze=3.6;}} /* 처음 한 번만: 피하는 법을 보여 주고 조금 오래 멈춤 */
  S.cLine=Math.random()*99|0;S.shake=.5;S.flash=1;$('hint').hidden=true;S.msg=0;S.msgR=0; /* 들킨 순간 걸려 있던 메신저는 없던 일로 */
  B.heldAtWarn=false;Cam.held=false;Sh.held=false;Hr.held=false;
  if(by==='share'){Sh.st='idle';Sh.t=rand(...CFG.shGap);}if(by==='hr'&&!lax){Hr.x=W*.5+W*(CFG.hrZone+.02);Hr.st='walk';Hr.q=null;}
  if(typeof onCaught==='function')onCaught();
  if(!['cam','share','hr','meet','scan'].includes(by)){B.st=B.kind==='window'?'wclose':'out';B.t=.4;}
}
const activeThreats=()=>{let n=0;
  if(!['away','mop'].includes(B.st)&&!(B.st==='out'&&B.d<.3)&&B.kind!=='pass'&&B.kind!=='cleaner')n++;
  if(Sn.st==='rise'||Sn.st==='peek')n++;
  if(Cw.st==='rise'||Cw.st==='peek')n++;
  if(Sh.st==='invite'||Sh.st==='share')n++;
  if(Sc.st==='warn'||Sc.st==='scan')n++;
  if(Hr.st==='walk'&&catches(Hr.who))n++;
  if(Cam.warn||Cam.on)n++;
  if(cam2On()&&(Cam2.warn||Cam2.on))n++;
  return n;};
function snStep(dt){ // 옆자리 고자질 대리
  const n=Sn;n.bubble=Math.max(0,n.bubble-dt);if(gDay()<(rank()>=2?1:3))return; /* 대리부터는 박 주임이 첫날부터 견제 */
  if(S.ot||lunch()||S.safeT>0){n.up=Math.max(0,n.up-dt/.6);n.st='idle';n.good=false;n.t=Math.max(n.t,S.safeT>0?S.safeT+1:3);return;}
  const fs=fav('snitch');
  n.t-=dt;
  if(n.st==='idle'){if(n.t<=0){if(Cw.st!=='idle'||holdNew()||(!S.endless&&(activeThreats()>=2||Sh.st!=='idle'||Sc.st!=='idle'))){n.t=rand(1.8,2.8);return;}const rt=CFG.snRise*(fs<=-2?.8:1)+(fs>=2?.35:0);n.st='rise';n.t=rt;n.riseT=rt;n.good=false;edgeSig('R','#ff8a3d');tempt();}}
  else if(n.st==='rise'){if(n.up===0)SND.chair();n.up=Math.min(1,n.up+dt/(n.riseT||CFG.snRise));if(n.t<=0){n.st='peek';n.t=CFG.snPeek;n.seen=0;}}
  else if(n.st==='peek'){
    const seeT=CFG.snSee*(fs<=-2?.8:1)+(fs>=2?.25:0);
    if(S.hold&&(n.seen+=dt)>=seeT){const maxPass=fs>=5?2:fs>=3?1:0;
      if((S.snPass||0)<maxPass){S.snPass=(S.snPass||0)+1;n.st='down';n.bubble=1.9;n.good=true;n.say=T('snPass');n.long=true;SND.near();}
      else{n.st='down';n.bubble=1.6;n.good=false;n.say=null;S.snRep=true;SND.tattle();if(B.st==='away')startEvent('report');else B.pendingReport=true;SND.chair();}}
    else if(n.t<=0)n.st='down';}
  else if(n.st==='down'){n.up=Math.max(0,n.up-dt/.6);if(n.up<=0){n.st='idle';const gm=fs<=-2?.72:fs>=4?1.8:fs>=2?1.45:1;n.t=n.long?CFG.snMute:rand(...CFG.snGap)*Math.pow(CFG.gapMul,sDay()-3)*gm;n.long=false;n.good=false;}}
}
const cwOn=()=>!WATCH()&&rank()<2&&(S.day>=3||rank()>=1); // 옆자리 동기: 수습·신입 때 정규직 자리를 다투는 경쟁자(1주차 3일차부터 등장). 칸막이 위로 엿보다 최 대리에게 이름
function cwStep(dt){const n=Cw;n.bubble=Math.max(0,n.bubble-dt);
  if(S.ot||S.phase||S.safeT>0){n.up=Math.max(0,n.up-dt/.6);n.st='idle';n.good=false;n.t=Math.max(n.t,S.safeT>0?S.safeT+1:3);return;}
  if(n.st==='warn'){n.up=Math.min(1,n.up+dt/.25);if((n.t-=dt)<=0)n.st='down';return;}
  if(!cwOn()){if(n.st==='down'){n.up=Math.max(0,n.up-dt/.6);if(n.up<=0){n.st='idle';n.good=false;n.t=99;}}return;}
  const fc=fav('coworker');
  n.t-=dt;
  if(n.st==='idle'){if(n.t<=0){if(Sn.st!=='idle'||holdNew()){n.t=2;return;}n.st='rise';n.t=CFG.snRise;n.good=false;edgeSig('L','#ff8a3d');tempt();}}
  else if(n.st==='rise'){if(n.up===0)SND.chair();n.up=Math.min(1,n.up+dt/CFG.snRise);if(n.t<=0){n.st='peek';n.t=CFG.snPeek;n.seen=0;}}
  else if(n.st==='peek'){const seeT=CFG.snSee*(fc<=-2?.8:1)+(fc>=2?.25:0);
    if(S.hold&&(n.seen+=dt)>=seeT){const maxPass=fc>=4?99:fc>=3?1:0;
      if((S.cwPass||0)<maxPass){S.cwPass=(S.cwPass||0)+1;n.st='down';n.bubble=1.9;n.good=true;n.say=T('cwPass');n.long=true;SND.near();}
      else{n.st='down';n.bubble=1.6;n.good=false;n.say=null;S.snRep='cw';SND.tattle();if(B.st==='away')startEvent('report');else B.pendingReport=true;SND.chair();}}
    else if(n.t<=0)n.st='down';}
  else if(n.st==='down'){n.up=Math.max(0,n.up-dt/.6);if(n.up<=0){n.st='idle';const gm=fc<=-2?.72:fc>=4?1.8:fc>=2?1.45:1;n.t=n.long?CFG.snMute:rand(...CFG.cwGap)*gm;n.long=false;n.good=false;}}}
const cam2On=()=>!WATCH()&&!S.endless&&rank()>=1&&gDay()>=4; // 신입부터 카메라 2호기(반대편 천장, 조금 느리게)
function camStep(dt){camOne(dt,Cam,CFG.camPeriod);if(cam2On())camOne(dt,Cam2,CFG.camPeriod*1.27);}
function camOne(dt,c,per){ // 감시 카메라
  if(gDay()<(rank()>=4?1:4))return; /* 부장부터는 카메라가 첫날부터 */ /* 카메라는 밤에도 돈다 */if(S.safeT>0){c.warn=false;c.on=false;return;}c.ph+=dt*2*Math.PI/per;
  const a=Math.abs(Math.sin(c.ph)),on=a<CFG.camZone,warn=on||(a<(assist()?.62:rank()<2?.55:rank()===2?.52:CFG.camWarn)&&Math.sin(c.ph)*Math.cos(c.ph)<0); // 다가올 때만 깜빡임(대리는 0.52로 완충 후 과장부터 0.40)
  if(warn&&!c.warn){c.held=S.hold;c.mult=combo();if(!on){SND.camWarn();edgeSig('T','#ff9d2e');tempt();}}
  if(on&&!c.on){SND.cam();if(!S.hold&&c.held)nearMiss(c.mult);}
  c.warn=warn;c.on=on;
  if(on&&S.hold)caught('cam');
}
const scOn=()=>!WATCH()&&!S.endless&&rank()>=2&&rank()<4; // 대리부터 과장까지: 내 PC 원격 점검, 과장부터 와이파이(폰) 점검도
function scStep(dt){const c=Sc;if(!scOn()||S.ot||S.phase||S.safeT>0){c.st='idle';c.t=Math.max(c.t,S.safeT>0?S.safeT+1:4);return;}c.t-=dt;
  const hit=()=>S.hold&&(c.kind==='pc'?S.mode==='mon'||S.both:S.mode==='phone'||S.both);
  if(c.st==='idle'){if(c.t<=0){if(holdNew()||Sh.st!=='idle'||Sn.st!=='idle'||activeThreats()>=2){c.t=rand(2.2,3.5);return;}c.kind=rank()>=3&&Math.random()<.5?'wifi':'pc';c.st='warn';c.t=CFG.scWarn;c.held=hit();c.mult=combo();SND.camWarn();tempt();}}
  else if(c.st==='warn'){if(c.t<=0){c.st='scan';c.t=.6;if(hit())return caught('scan');if(c.held){nearMiss(c.mult);if(typeof SAVE!=='undefined'){SAVE.scN=(SAVE.scN||0)+1;if(SAVE.scN>=5)ach('SECURE');}}}}
  else{if(hit())return caught('scan');if(c.t<=0){c.st='idle';c.t=rand(...CFG.scGap);Sh.t=Math.max(Sh.t,4);}}}
function drawScan(l,t){const c=Sc;if(!scOn()||c.st==='idle'||S.phase||S.freeze>0)return;const pc=c.kind==='pc',on=c.st==='scan',lb=T(pc?'scanPc':'scanWifi')+(on?'':' '+Math.ceil(c.t)),h=TOUCH?50:44;g.font=F(900,TOUCH?19:18);const w=Math.max(pc?270:320,Math.min(W-40,g.measureText(lb).width+32)),x=pc?l.monX+l.monW-w-10:W-w-20,y=pc?l.monY+l.monH-h-10:(TOUCH?486:H-h-120); // 모바일 와이파이 경고는 폰 버튼 바로 위에
  g.fillStyle=on?'rgba(200,30,30,.94)':Math.floor(t*6)%2?'rgba(40,80,170,.94)':'rgba(20,45,110,.94)';rr(x,y,w,h,10);g.fill();g.strokeStyle='#fff';g.lineWidth=2;rr(x,y,w,h,10);g.stroke();
  g.fillStyle='#fff';g.textAlign='center';g.textBaseline='middle';g.fillText(lb,x+w/2,y+h/2,w-16);
  if(on){g.strokeStyle='rgba(90,150,255,.6)';g.lineWidth=8;g.strokeRect(4,52,W-8,H-56);}}
function shStep(dt){ // 5일차~ 화상회의: 알림 뒤 내 화면이 공유됨
  const h=Sh;if(gDay()<5||S.ot||S.safeT>0||(lunch()&&h.st==='idle')){h.st='idle';if(S.safeT>0)h.t=Math.max(h.t,S.safeT+1);return;}
  h.t-=dt;
  if(h.st==='idle'){if(h.t<=0){if(holdNew()||(!S.endless&&(Sc.st!=='idle'||Sn.st!=='idle'||activeThreats()>=2))){h.t=rand(2.2,3.5);return;}h.st='invite';h.t=CFG.shWarn;h.held=sees('share');h.mult=combo();SND.ding();tempt();}}
  else if(h.st==='invite'){if(h.t<=0){h.st='share';h.t=CFG.shLen;if(sees('share'))return caught('share');if(h.held)nearMiss(h.mult);}}
  else if(h.st==='share'){if(sees('share'))return caught('share');if(h.t<=0){h.st='idle';h.t=rand(...CFG.shGap)*Math.pow(CFG.gapMul,sDay()-5);Sc.t=Math.max(Sc.t,4);}}
}
function passWho(noClean){const d=gDay();if(d<2)return'senior';let p=d>=7?['hr','hr','hr','senior','manager','cleaner','son']:['senior','manager','manager','cleaner'];if(d===6)p.push('son');if(busted())p=p.filter(w=>w!=='manager');if(noClean||nearCut(14))p=p.filter(w=>w!=='cleaner');return p.length?pick(p):'senior';}
function hrStep(dt){ // 칸막이 너머로 지나가는 사람(최 대리·김 부장·청소 아주머니·사장님 아들·인사팀): 내 자리 앞에서 모니터를 내려다보고, 가끔 멈춰 서서 말을 건다. 청소 아주머니는 잡지 않고 귀띔만 해 줌
  const h=Hr;if(S.ot&&h.st==='idle')h.who='senior'; // 야근엔 최 대리와 단둘: 가끔 와서 말을 건다
  if(h.st==='idle'){ /* 거울에도 나오는 사람은 거울 쪽이 비었을 때만 지나감 */
    if(!S.safeT&&(h.t-=dt)<=0){if(holdNew()||S.msg>0||lunch()||(!S.ot&&!S.endless&&(activeThreats()>=2||['turn','watch','blinds','wwatch'].includes(B.st)))||(h.who!=='hr'&&!(B.st==='away'&&B.t>.5))){if(!S.ot&&!lunch())h.t=rand(1.6,2.6);return;}if(meet()&&(h.who==='senior'||h.who==='manager'))h.who=gDay()>=7?'hr':'cleaner';if(h.who==='cleaner'&&nearCut(14))h.who=passWho(true);Object.assign(h,{st:'walk',x:-40,warned:false,on:false,asked:false,q:null});}return;}
  const soft=!catches(h.who)||S.ot,tel=h.who==='call'; // 야근 때 최 대리는 잡으러 오는 게 아니라 말 걸러 한 번 들름
  if(h.st==='ring'){if((h.rs-=dt)<=0){h.rs=.9;SND.ring();}if((h.rt-=dt)<=0){callEnd();const l=L();S.holdT=0;SND.tattle();if(EMB()){S.heat=Math.min(100,(S.heat||0)+15);if(S.week)S.week.heat=S.heat;penNote(T('embCallMiss'),'');fx(T('embCallMiss'),W/2,H*.42,{sz:30,col:'#ff5a5f',life:1.5,rise:24,pop:1});}else if(CEO()){S.corp=Math.max(1,S.corp-7);S.shake=Math.max(S.shake,.25);penNote(T('callMiss'),'-7%');fx(T('callMiss')+' -7%',W/2,Ws.room===0?ceoFxY():556,{sz:Ws.room===0&&Hr.st==='ask'?22:30,col:'#ff5a5f',life:1.5,rise:16,pop:1,box:Ws.room===0?1:0});}else if(needWork()){penNote(T('callMiss'),'-50% '+T('tagWork'));fx(T('callMiss'),W/2,l.monY+l.monH*.38,{sz:36,col:'#ff5a5f',life:1.5,rise:26,pop:1});workBump(-.5,W/2,l.monY+l.monH*.55);}else{const pen=Math.min(CFG.callPen,Math.floor(S.score));S.score-=pen;penNote(T('callMiss'),pen?'-'+pen:'');fx(T('callMiss')+(pen?' -'+pen:''),W/2,l.monY+l.monH*.45,{sz:36,col:'#ff5a5f',life:1.5,rise:26,pop:1});}}return;} /* 안 받으면 점수가 깎임 */
  if(h.st==='ask'){if((h.q.t-=dt)<=0)replyAsk(-1);return;}
  if(h.st==='stay'){const vis=h.q&&h.q.vis;if(S.hold&&!soft&&!tel&&!vis)return caught('hr');if((h.t-=dt)<=0){if(tel||vis)callEnd();else{h.st='walk';h.q=null;}}return;} /* 대답을 듣고 한마디 하는 동안에도 내 자리 앞 */
  h.x+=W*CFG.hrSpeed*dt;
  const d=Math.abs(h.x-W/2)/W,on=!soft&&d<CFG.hrZone;
  if(!h.warned&&h.x<W/2&&d<CFG.hrWarn){h.warned=true;h.held=S.hold;h.mult=combo();if(soft)SND.shuffle(.6);else{SND.paper();edgeSig('L','#ff6b6b');tempt();}}
  if(on&&!h.on&&!S.hold&&h.held)nearMiss(h.mult);
  h.on=on;
  if(on&&S.hold)return caught('hr');
  if(!h.asked&&h.x>=W/2){h.asked=true;if(S.msg<=0&&S.freeze<=0&&(soft||h.force||S.ot||Math.random()<CFG.askP))ask();h.force=false;}
  if(h.x>W+40){h.st='idle';h.on=false;h.t=S.ot?999:gDay()>=7?rand(...CFG.hrGap)*Math.pow(CFG.gapMul,sDay()-7)*(rank()===2?1.18:rank()===3?.82:1):rand(...CFG.passGap);h.who=passWho();}
}
function callEnd(){const h=Hr;h.st='idle';h.q=null;h.who=h.who0;h.t=Math.max(h.t0||0,3);} // 통화 끝: 지나갈 차례였던 사람은 조금 뒤에
function pickUp(){ // 전화 받기(Enter·전화기 누르기): 경리부로 오는 문의. 가끔 김 부장 법인카드 얘기가 섞여 옴
  const h=Hr;if(h.st!=='ring'||!S.running||S.paused||S.freeze>0)return false;
  const ek=rank()>=5?'evB':'ev',ev=typeof SAVE==='undefined'||S.endless||rank()>=6?3:sv(ek),isEv=gDay()>=2&&ev<3&&(ek!=='ev'||ev<wkIx())/* 김 부장 증거는 2주차부터 한 주에 하나씩: 고발은 빨라야 과장 주 */&&(Math.random()<(rank()===5?.25:.32)||((rank()===5||ek==='ev')&&S.day>=4)) /* 상무·김 부장 증거 모두 4일차부터 천장 */,c=isEv?T(rank()===5?'callEvBoss':'callEv')[ev]:pick((EMB()?T('callsE'):T(rank()>=6?'callsCEO':rank()>=4?'callsHi':rank()>=2?'callsMid':'calls').concat(wkT()?[wkT().call,wkT().call]:[],wkIx()===0&&!(sDay()===2&&busted())&&T('callDay')[sDay()]?[T('callDay')[sDay()],T('callDay')[sDay()]]:[])).filter(c=>c[1]!==S.lastCall&&tOK(c)));if(!isEv)S.lastCall=c[1];
  const qt=askWaitT(),q={tel:true,from:c[0],text:c[1],a:[c[2],c[3]],re:[c[4],c[5]],ev:isEv,cost:0,late:T('callLate'),t:qt,maxT:qt,shownAt:S.clk||0,done:0};q.ok=Math.random()<.5?0:1;if(q.ok)q.a.reverse();
  h.q=q;h.st='ask';h.on=false;release();SND.click();if(typeof SAVE!=='undefined'){SAVE.callN=(SAVE.callN||0)+1;if(SAVE.callN>=30)ach('CALLS');}return true;}
function affAsk(){const c=pick(T('affAsk')),qt=askWaitT()+1.5,q={text:c[0].replace(/\{me\}/g,T('meCall')[rank()]),a:[c[1],c[2]],re:[c[3],c[4]],aff:1,from:T('secName')};const risky=((S.week&&S.week.aff)||0)+(S.affToday||0)>=2;q.ok=risky?1:Math.random()<.5?0:1;if(q.ok)q.a.reverse();if(risky)q.text=T('affWarn')+q.text;q.late=c[4];q.t=qt;q.maxT=qt;q.shownAt=S.clk||0;q.done=0; // 비서의 밀회 제안(받아 주는 쪽이 q.ok). 세 번째는 경고 + 거절이 왼쪽
  Object.assign(Hr,{who:'senior',q,st:'ask',x:W/2,on:false,asked:true});release();tone(660,.09,'sine',.12);setTimeout(()=>tone(880,.09,'sine',.12),110);}
const askV=w=>rank()===4&&w==='son'?T('askVisitSon4'):rank()>=6&&w==='exec'?T('askVisitCeoExec'):rank()>=6&&w==='boss'?T('askVisitB6'):T('askVisit')[w]; // 부장 주 본부장은 윗선 심부름 말투, 사장 주 전무는 보고하는 말투
const askSkip=()=>{const L=(typeof SAVE!=='undefined'&&stObj().life&&stObj().life.e)||[],A=T('ask');return [L.includes('hiker')&&A.manager[1],rank()>=2&&A.senior[2],L.includes('insider')&&A.cleaner[3],L.includes('daring')&&A.son[0],busted()&&A.senior[4],(busted()||!pmMeet())&&A.senior[2],busted()&&A.cleaner[2]].filter(Boolean);}; // 이미 겪은 일을 처음처럼 묻는 질문은 뺌
function lunchPool(w){
  if(EMB()&&T('askLunchEmb')[w])return T('askLunchEmb')[w];
  if(rank()>=6&&w==='exec')return T('askLunchCeoExec');
  if(rank()>=6&&w==='guest')return T('askLunchCeoGuest')||T('askLunchE').guest;
  if(rank()>=6&&w==='hr')return T('askLunchCeoHr')||T('askLunchE').hr;
  if(rank()===5&&w==='exec')return T(ousted()?'askLunchExec5o':'askLunchExec5');
  if(rank()===5&&w==='guest')return T(ousted()?'askLunchGuest5o':'askLunchGuest5');
  if(rank()===5&&ousted()&&w==='hr')return T('askLunchHr5');
  if(rank()>=4)return T('askLunchE')[w];
  if(w==='senior')return T('askLunchS').filter((_,i)=>i!==1||pmMeet());
  if(w==='snitch')return T('askLunch').snitch.flatMap((c,i)=>{
    if(i===0)return S.day<=1?[]:[S.week&&S.week.lastOt?T('askLunchSnitchOt').map(x=>typeof x==='string'?x.replace('{c}',S.week.lastOut||'21:00'):x):T('askLunchSnitchOn')];
    if(i===3)return pmMeet()&&rank()===0?[c]:[];
    return [c];
  });
  return T('askLunch')[w]||(w==='son'?T('askLunchSon'):null);
}
function ask(){ // 멈춰 서서 말 걸기: 업무 질문은 지금 모니터에 떠 있는 일이 정답, 잡담은 사람마다 다름
  const h=Hr,w=h.who,wn=T('wkName'),low=!S.ot&&((w==='snitch'&&rank()>=2)||(w==='senior'&&rank()>=3)||(w==='coworker'&&rank()>=4)||(w==='manager'&&rank()>=5)),pl=(vaPick(w)||(WATCH()&&!S.phase&&askV(w)?askV(w):low?T('askDown').concat(w==='senior'?choiArc():[]):S.phase==='lunch'?lunchPool(w):S.phase==='meet'?(evNow()&&w===evNow().who?wkT().ev.ask:w==='senior'?T('askMeetS'):w==='son'?T('askMeetSon'):T('askMeet')):S.ot?(rank()>=3?T('askNightM'):T('askNight').filter((c,i)=>i!==2||wkIx()<1)):(w==='senior'&&wkIx()>0?(choiArc().length&&S.week&&!S.week.arc&&(S.week.arc=1)?choiArc():T('ask').senior.slice(0,4).concat(choiArc())):T('ask')[w] /* 최 대리 줄기: 그 주 첫 질문은 꼭 그 직급의 한마디 */)||[])).filter(tOK);let q; // 장소·시간에 따라 화제가 다름
  if(!pl.length||(w==='senior'&&catches(w)&&!S.phase&&!S.ot&&Math.random()<.5))q={text:T('askWork')[w]||T('askWork').senior,a:[wn[S.wk],wn[pick(WK.filter(k=>k!==S.wk))]],re:T('askRe')[w]||T('askRe').senior};
  else{const sk=askSkip(),pf=pl.filter(c=>c[0]!==S.lastAsk&&!sk.includes(c)),c=pick(pf.length?pf:pl); /* 후보가 방금 한 질문뿐이어도 멈추지 않게 */S.lastAsk=c[0];q={text:c[0],a:[c[1],c[2]],re:[c[3],c[4]],cost:c[5]||0,va:c.va};if(S.phase||WATCH())q.from=(w==='boss'&&rank()>=6)?T('bigSh'):secFix(T('endWho')[w]);} /* cost: 선물 값(점수) */
  const qt=askWaitT();q.ok=Math.random()<.5?0:1;if(q.ok)q.a.reverse();q.late=((rank()>=6||(rank()===5&&ousted()&&w==='hr'))&&T('askLateCeo')&&T('askLateCeo')[w])||T('askLate')[w]||T('askLate').senior||q.re[1];q.t=qt;q.maxT=qt;q.shownAt=S.clk||0;q.done=0;
  const fk=(S.phase==='lunch'&&w==='son'&&rank()<4)?x=>secFix(choiFix(x)):fixK,hot=CEO()&&ceoHotRoom()?T('rooms')[ceoHotRoom()]:T('allDepts'),sub=x=>fk(x.replace(/\{me\}/g,T('meCall')[rank()]).replace(/\{hot\}/g,hot));q.text=sub(q.text);if(q.a)q.a=q.a.map(sub);if(q.re)q.re=q.re.map(x=>x&&sub(x));h.q=q; /* 대답 대사의 호칭도 */h.st='ask';h.x=W/2;h.on=catches(w)&&!S.ot;release();tone(520,.09,'sine',.12);setTimeout(()=>tone(660,.09,'sine',.12),110);}
function replyAsk(i){ // 대답(←·→, 대답 누르기): 맞으면 보너스, 틀리거나 늦으면 점수가 깎이고 잠깐 더 지켜봄. 청소 아주머니는 깎지 않고, 잘 대답하면 귀띔(한동안 아무도 안 옴 + ×2.5)
  const h=Hr,q=h.q;if(h.st!=='ask'||!q||!S.running||S.paused||S.freeze>0)return false;
  const ok=i===q.ok,l=L(),w=h.who,soft=w==='cleaner'||(w==='senior'&&!catches(w)&&fav(w)>=3),strict=catches(w)||!!S.phase||WATCH(),y0=l.monY+l.monH+62;q.done=ok?1:-1;q.say=ok?q.re[0]:i<0?q.late:q.re[1];q.fxTag='';q.fxGood=1;h.st='stay';h.t=ok||soft?1.2:1.9;
  if(q.aff){if(ok&&S.week){S.affToday=(S.affToday||0)+1;if(typeof SAVE!=='undefined'){SAVE.affN=(SAVE.affN||0)+1;}S.score+=CFG.askBonus;q.fxTag='+'+CFG.askBonus+' · ♥';q.fxGood=1;SND.up(4);fx(T('affFx'),W/2,y0,{sz:34,col:'#ff8fb1',life:1.4,rise:26,pop:1});if((S.week.aff||0)+S.affToday===2)fx(T('affRumor'),W/2,H*.42,{sz:28,col:'#ffa94d',life:3,rise:6,box:1});}return true;} // 밀회: 받으면 점수, 쌓이면 소문
  if(w==='call'&&EMB()&&!q.ev){const d=ok?-15:20;S.heat=Math.max(0,Math.min(100,(S.heat||0)+d));if(S.week)S.week.heat=S.heat;q.fxTag=T(d<0?'embCallOk':'embCallNo');q.fxGood=d<0?1:0;if(d<0){SND.click();tone(990,.1,'triangle',.14);}else{S.holdT=0;SND.tattle();}fx(T(d<0?'embCallOk':'embCallNo'),W/2,y0,{sz:30,col:d<0?'#9ad7ff':'#ff8a8d',life:1.4,rise:24,pop:1});return true;} /* 횡령 주 전화: 잘 넘기면 수상함↓, 말실수·늦으면 ↑ */
  if(EMB()&&S.phase==='lunch'&&!q.tel&&!q.aff){const d=ok?-10:15;S.heat=Math.max(0,Math.min(100,(S.heat||0)+d));if(S.week)S.week.heat=S.heat;q.fxTag=T(d<0?'embLunchOk':'embLunchNo');q.fxGood=d<0?1:0;if(d<0){SND.click();tone(990,.1,'triangle',.14);}else{S.holdT=0;SND.tattle();}fx(T(d<0?'embLunchOk':'embLunchNo'),W/2,H*.5,{sz:28,col:d<0?'#9ad7ff':'#ff8a8d',life:1.4,rise:20,pop:1});return true;} /* 횡령 주 점심: 돈 대신 의심을 돌리거나 삼 */
  if(w==='call'){ // 전화: 보통 문의는 맞으면 +, 틀리면 -. 비리 얘기는 캐물으면 증거, 그냥 넘기면 빨리 끝나고 +
    if(CEO()){if(i>=0&&ok){S.corp=Math.min(100,S.corp+6);q.fxTag='+6%';q.fxGood=1;SND.click();tone(990,.1,'triangle',.14);fx('+6%',W/2,y0,{sz:34,col:'#7dffb0',life:1.2,rise:26,pop:1});}else{S.corp=Math.max(1,S.corp-7);q.fxTag='-7%';q.fxGood=0;S.holdT=0;SND.tattle();S.shake=Math.max(S.shake,.25);fx('-7%',W/2,y0,{sz:34,col:'#ff5a5f',life:1.3,rise:26,pop:1});}return true;} /* 사장 주 경영 위기 전화 */
    if(q.ev&&ok&&typeof SAVE!=='undefined'){const st=stObj(),ek=rank()>=5?'evB':'ev',n=st[ek]=sv(ek)+1;if(n>=3&&S.week)S.week.wh=1;q.fxTag=T('evGot',{n});q.fxGood=1;SND.up(n+2);fx(T('evGot',{n}),W/2,y0,{sz:36,col:'#ffd54a',life:1.6,rise:26,pop:1});if(n>=3){ach('WHISTLE');S.flash=1;S.shake=Math.max(S.shake,.35);S.slow=Math.max(S.slow,.55);burstFx(W/2,l.monY+l.monH*.3,'#ffd54a',18);fx(T(rank()===5?'evDoneBoss':'evDone'),W/2,l.monY+l.monH*.3,{sz:38,col:'#ffd54a',life:2.6,rise:14,pop:1});SND.fanfare&&SND.fanfare();}}
    else if(i>=0&&(ok||q.ev)){q.done=1;if(q.tel&&needWork()){const w0=S.work||0;workBump(.5,W/2,y0);const p=Math.round(((S.work||0)-w0)*100);q.fxTag=p?'+'+p+'%':'';}else{S.score+=CFG.askBonus;q.fxTag='+'+CFG.askBonus;}q.fxGood=1;SND.click();tone(990,.1,'triangle',.14);if(!(q.tel&&needWork()))fx('+'+CFG.askBonus,W/2,y0,{sz:34,col:'#ffd54a',life:1,rise:26,pop:1});}
    else if(q.tel&&needWork()){S.holdT=0;SND.tattle();const w0=S.work||0;workBump(-.25,W/2,y0);const p=Math.round((w0-(S.work||0))*100);q.fxTag=p?'-'+p+'%':'';q.fxGood=0;} /* 문의를 잘못 처리하면 업무가 조금 깎임 */
    else{const pen=Math.min(CFG.askPen,Math.floor(S.score));S.score-=pen;q.fxTag=pen?T(i<0?'askMissPen':'askBadPen',{n:pen}):T(i<0?'askMissZero':'askBadZero');q.fxGood=0;penNote(T(i<0?'askMissZero':'askBadZero'),pen?'-'+pen:'');S.holdT=0;SND.tattle();fx(pen?'-'+pen:'…',W/2,y0,{sz:34,col:'#ff5a5f',life:1.2,rise:26,pop:1});}
    return true;}
  const fk=w,up=ok&&!(S.favUp||(S.favUp={}))[fk];if(up)S.favUp[fk]=1;const f0=fav(w),f1=fav(w,ok?(up?(q.cost?2:1):0):-1),df=f1-f0; /* 호감은 사람마다 하루 한 번만 오름(선물은 두 칸) */if(typeof SAVE!=='undefined'&&!S.endless){if(ok&&q.cost){SAVE.giftN=(SAVE.giftN||0)+1;if(SAVE.giftN>=5)ach('SNACK');if(S.week)S.week.gift=(S.week.gift||0)+1;}if(q.vis&&S.week){if(ok)S.week.vo=(S.week.vo||0)+1;else S.week.vx=(S.week.vx||0)+1;}if(ok&&q.vis){SAVE.hostN=(SAVE.hostN||0)+1;if(SAVE.hostN>=10)ach('HOST');}if(S.phase==='lunch'&&WATCH()&&S.week){if(ok)S.week.lo=(S.week.lo||0)+1;else S.week.lx=(S.week.lx||0)+1;}}if(w==='senior'&&f1>=3)ach('ALLY');if(w==='senior'&&f0<2&&f1>=2&&typeof SAVE!=='undefined'&&!SAVE.dmNoti){SAVE.dmNoti=1;save();toast(T('dmUnlockD'),T('dmUnlockT'));}if(w==='coworker'&&f0<3&&f1>=3&&typeof SAVE!=='undefined'&&!SAVE.cwNoti){SAVE.cwNoti=1;save();toast(T('cwAllyD'),T('cwAllyT'));}if(w==='snitch'&&f0<3&&f1>=3&&typeof SAVE!=='undefined'&&!SAVE.snNoti){SAVE.snNoti=1;save();toast(T('snAllyD'),T('snAllyT'));}if(w==='exec'&&f0<2&&f1>=2&&typeof SAVE!=='undefined'&&!SAVE.execNoti){SAVE.execNoti=1;save();toast(T('execAllyD'),T('execAllyT'));}if(w==='hr'&&f0<2&&f1>=2&&typeof SAVE!=='undefined'&&!SAVE.hrNoti){SAVE.hrNoti=1;save();toast(T('hrAllyD'),T('hrAllyT'));}if(df!==0){const li=S.phase==='lunch'?lunchWho().indexOf(w):-1,hx=li>=0?W*[.25,.5,.75][li]+(li===2?-68:68):W/2+170,hy=li>=0?(TOUCH?250:228):y0;fx('♥ '+(df>0?'+':'')+df,hx,hy,{sz:26,col:df>0?'#ff8fb1':'#9aa3b5',life:1.5,rise:li>=0?8:26});} // 호감: 선물은 두 칸(점심엔 말풍선 꼬리 옆으로)
  if(ok&&q.cost){S.score-=Math.min(q.cost,Math.floor(S.score));SND.click();tone(990,.1,'triangle',.14);}
  if(ok&&soft){const n=CFG.tipLen+(f1>=2?3:0);S.chance=n;S.safeT=Math.max(S.safeT||0,n);q.fxTag=T('tipSafe',{s:n});q.fxGood=1;if(B.st==='away')B.t=Math.max(B.t,n+1);else if(['door','in','pause','fakeback','rush','turn','watch','blinds','wwatch'].includes(B.st)){B.st=B.kind==='window'?'wclose':'out';B.t=.4;}B.pendingReport=false;if(Sn.st!=='idle')Sn.st='down';Sn.t=Math.max(Sn.t,n+1);if(Cw.st!=='idle'&&Cw.st!=='warn')Cw.st='down';Cw.t=Math.max(Cw.t,n+1);Sh.st='idle';Sh.t=Math.max(Sh.t,n+1);Sc.st='idle';Sc.t=Math.max(Sc.t,n+1);for(const cm of[Cam,Cam2]){cm.warn=false;cm.on=false;if(Math.abs(Math.sin(cm.ph))<.55)cm.ph=Math.PI/2;}SND.up(5);fx(T('tipSafe',{s:n}),W/2,y0,{sz:32,col:'#7dffb0',life:1.7,rise:24,pop:1,box:1});}
  else if(ok&&!q.cost){if(CEO()){const g2=S.phase==='meet'?8:6;S.corp=Math.min(100,S.corp+g2);q.fxTag='+'+g2+'%'+(df>0?' · ♥+'+df:'');q.fxGood=1;SND.click();tone(990,.1,'triangle',.14);fx('+'+g2+'%',W/2,y0,{sz:34,col:'#7dffb0',life:1.2,rise:26,pop:1});}else{S.score+=CFG.askBonus;q.fxTag='+'+CFG.askBonus+(df>0?' · ♥+'+df:'');q.fxGood=1;SND.click();tone(990,.1,'triangle',.14);fx('+'+CFG.askBonus,W/2,y0,{sz:34,col:'#ffd54a',life:1,rise:26,pop:1});}}
  else if(!ok&&strict){if(CEO()){const l2=S.phase==='meet'?6:4;S.corp=Math.max(1,S.corp-l2);q.fxTag=['-'+l2+'%',df<0?'♥'+df:''].filter(Boolean).join(' · ');q.fxGood=0;penNote(T(i<0?'askMissZero':'askBadZero'),['-'+l2+'%',df<0?'♥'+df:''].filter(Boolean).join(' · '));S.holdT=0;SND.tattle();S.shake=Math.max(S.shake,.2);fx('-'+l2+'%',W/2,y0,{sz:34,col:'#ff5a5f',life:1.2,rise:26,pop:1});}else{const pen=Math.min(CFG.askPen,Math.floor(S.score));S.score-=pen;const rsn=pen?T(i<0?'askMissPen':'askBadPen',{n:pen}):T(i<0?'askMissZero':'askBadZero');q.fxTag=[rsn,df<0?'♥'+df:''].filter(Boolean).join(' · ');q.fxGood=0;penNote(T(i<0?'askMissZero':'askBadZero'),[pen?'-'+pen:'',df<0?'♥'+df:''].filter(Boolean).join(' · '));S.holdT=0;SND.tattle();S.shake=Math.max(S.shake,.2);fx(pen?T(i<0?'askMissPen':'askBadPen',{n:pen}):T(i<0?'askMissZero':'askBadZero'),W/2,y0,{sz:30,col:'#ff5a5f',life:1.4,rise:24,pop:1,box:1});}}
  else if(ok&&q.cost){q.fxTag=df>0?'♥+'+df:'';q.fxGood=1;}
  else if(df!==0){q.fxTag='♥'+(df>0?'+':'')+df;q.fxGood=df>0?1:0;}
  return true;}
const mmss=s=>`${Math.floor(s/60)}:${String(Math.floor(s%60)).padStart(2,'0')}`;
function step(dt){
  if(S.brief){S.brief.t+=dt;if(S.brief.t>9)S.brief=null;return;} // 주 첫날 안내판: 읽는 동안 멈춤, 누르거나 9초 지나면 시작
  for(const f of S.fx)f.age+=dt;S.fx=S.fx.filter(f=>f.age<f.life);
  if(S.pts&&S.pts.length){for(const p of S.pts){p.age+=dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.vy+=420*dt;}S.pts=S.pts.filter(p=>p.age<p.life);}
  S.flash=Math.max(0,S.flash-dt*2.5);
  S.shake=Math.max(0,S.shake-dt);
  if(S.freeze>0){S.freeze-=dt;if(S.freeze<=0){S.grace=1;if(S.otFail){S.otFail=false;failOT(true);}else if(S.strikes>=CFG.strikes)fired();}return;}
  S.grace=Math.max(0,S.grace-dt);
  S.clk=(S.clk||0)+dt; // 시계가 멈춰도 흐르는 실제 시간(손 뗀 간격 계산용)
  if(S.d1Wait&&isD1()&&!S.ot&&!S.endless){if(!S.wkDone&&S.clk>=.4){S.wkDone=true;const l=L();fx(T((TOUCH||PHONE_SIM)?'d1GoalT':'d1Goal',{g:num(goal())}),tmMode()?Math.min(W/2,l.mirX-330):W/2,tmMode()?l.monY-56:Math.max(96,l.mirY-34),{sz:22,col:'#ffd54a',life:5.2,rise:2,pop:1,box:1});}return;} /* 첫날: 첫 입력 전엔 시계·감시 정지 */
  const t0=S.time;if(S.phase&&!S.ot){S.scT+=dt;S.time=Math.max(S.time,S.phase==='lunch'?30+9.8*(S.eat||0):(S.ph0||S.time)+Math.min(9.8,S.scT*.8));}else S.time+=dt; // 점심은 밥 먹은 만큼, 회의는 발표만큼 시계가 감: 다 끝나면 정각 // 점심·회의 중엔 시계가 멈춤: 조건을 채우면 한 시간 뒤로
  {const ph=lunch()?'lunch':meet()?'meet':'',wait=ph&&ph!==S.phase&&(busy()||choiceUp())&&(S.clk||0)-(S.phWait||(S.phWait=S.clk||.001))<5; /* 진행 중인 활성 이벤트만 짧게(최대 5초) 마무리 후 전환 */if(wait)S.time=t0;else if(ph!==S.phase){S.phWait=0;const l=L(); // 점심·회의가 시작되고 끝날 때 알림
    if(ph!=='lunch')fx(evFor(ph)?wkT().ev.name:T(seenOnce(ph==='meet'?'phMeet':'phBack')),W/2,ph==='meet'?178:l.monY-74,{sz:36,col:'#ffe9a8',life:2.6,rise:8,pop:1,box:0});tone(660,.12,'triangle',.14);setTimeout(()=>tone(880,.16,'triangle',.14),140);
    if(S.phase==='meet'&&!S.mtC&&(S.mtPh||0)>=6.5)ach('MEET');S.mtPh=0;S.mtC=0;S.meetDone=0;S.lunchDone=0;release();SIG.at=-1e9;SIG.dirAt=-1e9;S.flash=.8;S.grace=Math.max(S.grace,1.2);S.msg=0;S.msgR=0;S.safeT=0;S.scAsk=0;S.scT=0;S.chatT=0;S.eat=0;S.slides=0;S.lunchPh=false;S.ph0=S.time;if(Hr.who==='call')Hr.who=Hr.who0||'senior'; // 자리를 옮김: 하던 일은 다 정리
    Object.assign(B,{st:'away',d:0,t:rand(2,4),pendingReport:false});Object.assign(Hr,{st:'idle',t:rank()===3&&!ph?rand(3.5,6.5):rand(6,10),x:-99,on:false,q:null,who:passWho()});Object.assign(Sn,{st:'idle',up:0,t:Math.max(Sn.t,rank()===3&&!ph?2.8:4)});if(rank()===3&&!ph)Sc.t=Math.min(Sc.t||12,rand(4.5,8));Sh.st='idle';Cam.warn=Cam.on=false;
    Object.assign(LG,{st:'eat',t:rand(1.5,2.2),i:1,ask:false}); /* 앉자마자 한 번은 흘끔 */Object.assign(M,{st:'back',t:rand(2.5,4),who:evFor(ph)?(evFor(ph).who==='manager'&&busted()?'son':evFor(ph).who==='boss'&&rank()===5&&ousted()?'exec':evFor(ph).who):rank()>=2?SUP():'snitch'}); /* 대리부터는 박 주임이 아랫사람: 회의는 윗사람이 주재 */ /* 팀 회의 발표는 박 주임, 주차별 일정은 그 자리의 주인공 */if(ph==='meet'&&!WATCH()&&typeof SAVE!=='undefined'&&!SAVE.hintMeet){SAVE.hintMeet=1;save();fx(T('meetHint'),W/2,232,{sz:22,col:'#fff',life:4.5,rise:0,box:1});} /* 첫 회의: 폰이 언제 들키는지 */S.phase=ph;}else S.phWait=0;}
  if(!S.ot&&!CEO()&&!S.goalHit&&S.score>=goal()){S.goalHit=true;const l=L();SND.up(5);fx(T('goalHit'),W/2,l.monY-62,{sz:32,col:'#ffd54a',life:2.6,rise:10,pop:1,box:1});} // 낮에 목표를 채움: 넘치는 점수는 승진 점수
  if(!S.ot&&!S.safeT&&(S.callT-=dt)<=0){if(Hr.st==='idle'&&(CEO()?Wt.st==='away':B.st==='away'&&S.msg<=0)&&!S.phase&&!holdNew()){S.callT=CEO()?rand(26,36):rand(30,42)*(rank()>=1?.7:1); /* 신입·사장 주 전화 */Object.assign(Hr,{st:'ring',rt:CFG.callWait,rs:0,who0:Hr.who,t0:Hr.t,who:'call',x:-99,on:false,q:null});}else S.callT=2;} // 책상 전화: 거울·방문 쪽이 비었을 때 울림
  if(!S.wkDone&&S.time>=.4){S.wkDone=true;if(EMB()&&S.day>1)fx(T('embDay')[Math.min(S.day,5)-1],W/2,H*.34,{sz:26,col:'#ffe9a8',life:4,rise:4,pop:1,box:1}); /* 횡령 주 요일 사건 한 줄 */if(CEO()&&ceoLow()&&S.day>1)fx(T('ceoHelp'),W/2,Ws.room===0?(Hr.st==='ask'?602:506):602,{sz:24,col:'#fff',life:3.5,rise:4,pop:1,box:1});if(S.day===1&&!S.ot&&!S.endless){if(wkIx()===0){const l=L();fx(T((TOUCH||PHONE_SIM)?'d1GoalT':'d1Goal',{g:num(goal())}),tmMode()?Math.min(W/2,l.mirX-330):W/2,tmMode()?l.monY-56:Math.max(96,l.mirY-34),{sz:22,col:'#ffd54a',life:5.2,rise:2,pop:1,box:1});}else{const rc=!CEO()&&!EMB()&&rank()>=1&&T('wkRecap')[rank()],ln=rc?[[rc,'#ffd54a']]:[];ln.push([EMB()?T('weekIntroE'):T('weekIntro')[rank()],'#ffffff']);if(EMB())ln.push([T('embDay')[0],'#58d68d']);if(needWork()&&wkIx()===0)ln.push([T('workHint'),'#ffffff']); /* 둘째 주부터: 지난주에서 이어지는 한 줄을 맨 위에 */if(CEO())ln.push([T('ceoTip'),'#ffffff']);if(WATCH()&&!CEO())ln.push([T('watchTip'),'#ffd54a']); /* 부장·상무 주 첫날: 예고가 뜨면 바로 손 떼기 */S.brief={t:0,title:T('weekN',{n:wkIx()+1,r:T('ranks')[rank()]}),lines:ln};release();SND.up&&SND.up(2);}}} // 주 첫날: 1주차 1일차는 목표 안내 한 줄, 2주차~는 안내판
  if(CEO()&&!S.ceoGoalFx&&!S.brief&&S.time>=.4){S.ceoGoalFx=true;const cd=T('ceoDay')&&T('ceoDay')[clamp(S.day||1,1,5)-1];fx(cd||T('ceoStartGoal'),W/2,Ws.room===0?ceoFxY():556,{sz:24,col:cd?'#ffe9a8':'#7dffb0',life:3.6,rise:6,pop:1,box:Ws.room===0?1:0});}
  if(!S.skDone&&S.time>=1.6){S.skDone=true;const k=S.skFirst;if(k&&!S.ot&&!S.endless&&!WATCH()){const l=L();fx(T('newSk',{x:T('skName')[k]}),W/2,l.monY+l.monH+44,{sz:28,col:'#ffd54a',life:2.6,rise:12,pop:1});}}
  if(S.hold){const m0=combo();S.holdT+=dt;if(combo()>m0){SND.up(combo());if(combo()>=CFG.comboMax)ach('MAX_COMBO');if(!(isD1()&&!S.firstWatchDone&&['door','in','turn','watch'].includes(B.st))){const l=L();fx('×'+combo(),l.monX+l.monW-40,l.monY+30,{sz:30,col:'#ffd54a',life:.8,rise:24,pop:1});}}const mon=S.mode==='mon';S.score+=CFG.base*combo()*(WATCH()&&!EMB()?CFG.wSlack:EMB()?1.25:1)*(mon&&S.chance>0?CFG.chanceMul:1)*(EMB()&&S.embBig>0?2:1)*(embWipe()?0:1)*(S.ot?CFG.otRate:1)*((mon?(S.sk==='stock'?S.stockMul:1):S.phase?CFG.sceneRate[S.phase]:CFG.phoneRate)+(S.both?CFG.bothRate:0))*dt;/* 밤엔 사장님 퇴근: 딴짓 2배 */}else{S.holdT=Math.max(0,S.holdT-dt);}if(needWork()&&!(wkIx()===0&&S.day===1&&!S.firstWatchDone&&S.time<18)&&!S.phase&&S.work<1&&!S.mis&&(S.misT-=dt)<=0)S.mis=newMission(); /* 업무 카드: 첫날엔 첫 감시를 넘긴 뒤(또는 18초 후)부터 */ /* 업무 카드: 하나 처리하면 잠시 뒤 다음 것 */ // 잠깐 피했다 다시 보면 배수가 조금만 깎임
  {const mVis=!!(S.mis&&needWork()&&!S.phase&&S.freeze<=0&&!S.hold&&Hr.st!=='ask');if(mVis&&!S.misVis)S.misShownAt=S.clk||0;S.misVis=mVis;}
  if(TOUCH&&!WATCH()&&!S.phase&&!S.ot&&!S.endless&&gDay()>=3&&S.time>=4.5&&typeof SAVE!=='undefined'&&(SAVE.bothTip||0)<2&&typeof toast==='function'){SAVE.bothTip=2;save();toast(T('bothTipT'),T('bothTipD'));}
  if(S.safeT>0)S.safeT=Math.max(0,S.safeT-dt);
  if(S.chance>0)S.chance-=dt;else if(!(isD1()&&!S.firstWatchDone)&&(S.nextChance-=dt)<=0){S.chance=CFG.chanceLen;S.nextChance=rand(...CFG.chanceGap);}
  if(S.hold&&S.mode==='mon'&&S.chance>0&&!S.phase&&!WATCH()&&(S.fvT=(S.fvT||0)-dt)<=0){S.fvT=.09;const l=L();(S.pts||(S.pts=[])).push({x:l.monX+rand(0,l.monW),y:l.monY+rand(0,l.monH*.4),vx:rand(-40,40),vy:rand(-120,-50),age:0,life:.5,sz:6,col:Math.random()<.5?'#ffd54a':'#fff5c0'});}
  S.bubble=Math.max(0,S.bubble-dt);S.lockT=Math.max(0,(S.lockT||0)-dt); /* 점심에 눈치 받은 뒤 잠깐 폰을 못 듦 */
  S.ph+=((S.hold&&(S.mode==='phone'||S.both)?1:0)-S.ph)*Math.min(1,dt*12);
  S.pm+=((S.hold&&S.mode==='mon'&&WATCH()?1:0)-S.pm)*Math.min(1,dt*(S.hold?12:28));
  if(S.hold&&S.mode==='mon'&&WATCH()&&!EMB()&&!S.phase){if(S.week)S.week.golf=(S.week.golf||0)+dt;if(typeof SAVE!=='undefined'){SAVE.golfT=(SAVE.golfT||0)+dt;if(SAVE.golfT>=90)ach('GOLF');}} // 골프 연습 시간(횡령 제외) // 감시하는 직급의 '모니터 딴짓'은 골프 연습
  if(WATCH()&&S.phase!=='lunch'){watchStep(dt);if(S.freeze<=0&&(S.time>=dayLenNow()+(S.ot?CFG.otLen:0)||(S.ot&&S.score>=goal())))tryEnd();return;} // 부장부터: 감시만
  if(S.phase){sceneStep(dt);S.shadow=0;if(!S.endless&&S.freeze<=0&&S.time>=dayLenNow())tryEnd();return;} // 식당·회의실에 있는 동안엔 자리 쪽 감시가 멈춤
  if(S.hold&&S.mode==='mon'&&S.sk==='stock'&&(S.stkT-=dt)<=0)stockTick();
  if(!S.propDone&&S.time>=.85){S.propDone=true;if(!S.ot&&!S.endless&&(WATCH()?PROPS2:PROPS).some(p=>p[1]===dayNo()))SND.prop();}
  S.msgR=Math.max(0,S.msgR-dt);if(S.msg>0&&(S.msg-=dt)<=0){S.msg=0;msgMiss();}
  if(!S.ot&&!S.safeT&&gDay()>=2&&(S.msgT-=dt)<=0){S.msgT=rand(18,30);if(B.st==='away')msgPop();}
  bossStep(dt);snStep(dt);cwStep(dt);camStep(dt);scStep(dt);shStep(dt);hrStep(dt);subStep(dt);
  if(S.endless)S.day=7+Math.floor(S.time/45); // 끝없이 모드: 45초마다 더 빡빡해짐
  const behind=B.st==='turn'?.6:B.st==='watch'?1:0;
  S.shadow+=(behind-S.shadow)*Math.min(1,dt*6);
  const dOpen=((B.st==='door'&&B.from!=='R')||(['in','out','rush','fakeback'].includes(B.st)&&mirU()<.2))?1:0; // 왼쪽 문 가까이 있을 때 문이 열림
  S.door+=(dOpen-S.door)*Math.min(1,dt*7);
  const bl=(B.st==='blinds'||B.st==='wwatch')?1:0;
  S.blind+=(bl-S.blind)*Math.min(1,dt*(bl?3.2:6));
  if(!S.endless&&S.freeze<=0&&(S.time>=dayLenNow()+(S.ot?CFG.otLen:0)||(S.ot&&S.score>=goal()&&workOk())))tryEnd();
}
// ── 부장부터: 내 딴짓은 끝, 감시하는 쪽. 부하가 딴짓 화면을 띄우면 눌러서 잡고(오래 둘수록 실적↑), 윗선이 보기 전에 다 잡아야 함 ──
const WATCH=()=>rank()>=4&&!S.endless;
const EMB=()=>rank()>=6&&!S.endless&&!!(S.week&&S.week.path==='emb'),CEO=()=>rank()>=6&&!S.endless&&!EMB(); // 사장 주 횡령 갈래는 부장·상무처럼 내 방에서 몰래 // 사장: 감시하는 사람이 없음. 부서를 돌며 딴짓을 잡아야 회사가 버팀
const ROOMS=[[],['coworker','snitch','senior','hr','son'],['manager','son','coworker','snitch','senior'],['senior','hr','snitch','coworker','manager']]; // 경리부·영업부·개발팀 자리
const Ws={seats:[],cur:0,combo:0,place:null,cool:0},Wt={st:'away',t:8,who:'boss',had:false,u:0};
const OFFX=[47,107,162,218,280],VPX=[44,100,162,227,278],W_SL=['scr_game_bg','scr_drama','scr_drama1','scr_drama2','scr_short0','scr_short1','scr_short2','scr_short3','scr_short5'] /* short4는 실사 사진이라 뺌 */,W_WK=['scr_xlsx','scr_doc','scr_ppt','scr_mail'],W_SO=['scr_game_bg','scr_drama','scr_drama1','scr_drama2','scr_shop','scr_soccer','scr_toon','scr_stock','scr_trip']; // 부장실 의자 다섯 자리(배경 도트 기준 x), 딴짓 화면(앞 넷은 모니터, 뒤는 폰), 일하는 화면
const wTeam=()=>EMB()?[]:(rank()>=5?['manager','coworker','snitch','senior','son']:[null,'coworker','snitch','senior',null]).map(w=>w==='manager'&&busted()?null:w); // 내 부하: 부장 셋, 부사장부터 다섯(김 부장이 대기발령이면 빈자리)
const VIS={4:['exec','exec','exec','son'],5:['boss','boss','exec']}; // 개인 방엔 윗선만: 부장실엔 전무·본부장, 상무실엔 사장님·전무 // 부장은 다른 임원(상무·본부장)이, 부사장은 사장님이 들여다봄. 가끔 거래처 손님 // 부사장은 사장님이 직접 견제, 사장 층엔 손님·근로감독관·대주주가 된 전 사장님
function wWho(){if(EMB())return pick(['tax','tax','boss','guest']); /* 횡령: 사장을 들여다볼 사람은 밖이나 위에 있음 — 세무조사관·대주주(전 사장님)·실사단·은행·기자 */if(S.ot)return rank()>=5&&!ousted()?'boss':'exec';const p=rank()===5&&ousted()?['exec','exec','guest']:VIS[Math.min(5,rank())],k=pick(p);return k===Wt.who?pick(p):k;} // 같은 사람이 연달아 올 확률만 줄임 // 같은 사람이 연달아 오지 않음, 밤엔 인사팀 야근 점검
function wTellTx(w){if(w==='boss'&&rank()>=6)return T('wTellBoss6');const t=T('wTellBy')[w];if(Array.isArray(t)&&rank()>=6){const r=Math.floor(Math.random()*3);Wt.gk=['inv','bank','tv'][r];return t[2+r];}return Array.isArray(t)?t[rank()>=5?1:0]:t;} /* 사장 주 손님: 실사단·은행·방송국 — 대사도 맞춤 */
const wPlace=()=>S.phase==='meet'?(evNow()?evNow().bg:'bg_meet'):'office';
function seatList(key){const a=SEAT[key]||[]; // 그 장소에 앉은 사람들. 감시하는 직급이면 내 부하들이 앉음
  if(key==='bg_hall')return a.map(q=>[q[0],q[1],q[2],q[3],q[4]]); /* 주주총회: 무대 단상에 사장 포함 3명(임원·대표·전무) 착석 */
  if(WATCH()){const tm=wTeam(),o=['manager','son','senior','snitch','coworker'].filter(w=>tm.includes(w)&&w!==M.who),slots=o.length<a.length?a.slice(a.length-o.length):a;return slots.map((q,i)=>o[i]&&[o[i],q[1],q[2],q[3],q[4]]).filter(Boolean);}
  return a.map(q=>q[0]===M.who?(M.who!=='snitch'&&key==='bg_meet'?['snitch',q[1],q[2],q[3],q[4]>4?4.45:q[4]]:null):q).filter(q=>q&&!((q[0]==='manager'&&busted())||(q[0]==='boss'&&ousted())||(q[0]==='son'&&wkIx()===0&&sDay()<6)));}
function wSetup(p){Ws.place=p;const mk=(who,x,y)=>({who,x,y,st:'work',t:0,len:0,next:CEO()?rand(2.5,8.5):rand(1.5,4.5),say:'',sayT:0,img:null});
  if(p==='office'&&CEO()){Ws.rooms=ROOMS.map(r=>r.map((w,i)=>w==='son'||(w==='manager'&&busted())||(w==='senior'&&!choiStay()&&S.day>=4)?null:mk(w,OFFX[i]*4,340)).filter(Boolean)); /* 사장님이 물러나며 본부장(아들)도 나감: 빈자리 */Ws.room=0;Ws.seats=Ws.rooms[0];}else
  Ws.seats=p==='office'?wTeam().map((w,i)=>w&&mk(w,(rank()>=5?VPX:OFFX)[i]*4,340)).filter(Boolean):seatList(p).map(q=>mk(q[0],W*q[2],q[1]==='n'?H*.6:q[1]==='s'?H*.50:H*q[3]-60*q[4]));
  Ws.cur=Math.floor(Ws.seats.length/2);Object.assign(Wt,{st:'away',t:CEO()?rand(16,22):rand(5,8),who:CEO()?'boss':Wt.who,had:false,u:0});}
const wSlack=()=>Ws.seats.some(q=>q.st==='slack'),wTell=()=>Ws.place==='office'?Wt.st==='tell':M.st==='turn',wSee=()=>Ws.place==='office'?Wt.st==='in':M.st==='front';
const wVal=q=>Math.round((CFG.wBase+CFG.wRipe*Math.min(q.t,CFG.wCap))*(rank()>=6?1.25:1)*(wTell()?2:1)*(1+Math.min(10,Ws.combo)*.05)*(S.ot?CFG.otRate:1)/10)*10; // 오래 둘수록, 윗선이 오는 순간일수록, 연속일수록 큼
const wActN=()=>Math.max(1,Ws.seats.filter(q=>!(q.who==='senior'&&!CEO()&&choiSec())).length);
const wNext=rm=>{const an=wActN(),rn=CEO()&&rm&&Ws.rooms&&Ws.rooms[rm]?Ws.rooms[rm].length:4;return rand(...CFG.wGap)*(1-.08*(rank()-4))*(CEO()?2.25:an<3?(an/3)*.64:Math.pow(an/3,1.5)*(rank()===5&&an<5?.88:1))*(CEO()?ceoDayGap(rm)*Math.pow(rn/4,.8):1);},wTellT=()=>CFG.wtTell-.1*(rank()-4)-(rank()===5?.13:0)+(assist()?.35:0)+(S.adEasyTell?.65:0)-(EMB()&&(S.heat||0)>=60?.3:0); // 개인 비서·결원 자리는 분모에서 보정해 역보상·결원 난이도 역전 방지 · 직급이 오를수록 예고는 짧게
const wSeen=()=>Ws.seats.some(q=>q.st==='slack'&&q.t>=.7-.04*(rank()-4)-(rank()===5?.08:0)); // 윗선이 화면을 알아보는 데 걸리는 시간: 그 안에 잡으면 무사
function wBust(who){caught(who,1);if(S.freeze<=0)return;Ws.combo=0;for(const q of Ws.seats){q.st='work';q.next=rand(2,4.5);}if(Ws.place!=='office'){M.st='back';M.t=3;}} // 윗선이 부하의 딴짓을 봄: 관리 소홀로 내가 경고
function vTalk(who){if(EMB()){const hi=T('visitHiE')[who==='guest'?Wt.gk:who];if(hi)fx(pick(hi),W*.3,H*.36,{sz:26,col:'#fff',life:2.2,rise:6,pop:1});return;} /* 횡령 주: 질문 없이 한마디만 */const qs=rank()>=6&&who==='boss'?T('askVisitB6'):T('askVisit')[who];if(Hr.st==='idle'&&qs&&Math.random()<.5){Object.assign(Hr,{who0:Hr.who,t0:Hr.t,who});ask();Hr.q.vis=true;return;} // 들어온 윗선·손님이 나에게 묻기
  const hi=rank()>=6&&who==='boss'?T('visitHiB6'):T('visitHi')[who];if(hi)fx(pick(hi).replace(/\{me\}/g,T('meCall')[rank()]),W*.3,H*.36,{sz:26,col:'#fff',life:2.2,rise:6,pop:1});} // 아니면 인사 한마디
function wNear(){const b=60;S.score+=b;S.near++;S.flash=.7;SND.near();fx(T('sNear')+' +'+b,W/2,S.phase==='meet'?156:78,{sz:22,col:'#ffd54a',life:1.05,rise:10,pop:1});}
const wNb=(r,d)=>{const n=Ws.rooms.length;return (r+d+n)%n;}; // 사장실과 부서들이 한 바퀴로 이어짐: 첫 부서 왼쪽·마지막 부서 오른쪽이 사장실
function wMove(d){if(!CEO()||!Ws.rooms||S.phase||!S.running)return false;Ws.room=wNb(Ws.room,d);Ws.seats=Ws.rooms[Ws.room];Ws.cur=d>0?0:(Ws.room===0?2:Ws.seats.length-1);S.moveT=.35;SND.step(.6);return true;} // 사장: 옆 부서로 걸어감
function wSel(d){S.kb=true;const n=Ws.cur+d,m=CEO()&&Ws.room===0?3:Ws.seats.length;if(CEO()&&(n<0||n>=m))return wMove(d);Ws.cur=clamp(n,0,Math.max(0,m-1));} // 사장실에선 CCTV 화면 셋을 고름 // 끝자리에서 한 번 더 누르면 옆 부서로
const ceoFxY=()=>Hr.q||Hr.st==='ask'||Hr.st==='stay'||Hr.st==='ring'?602:452;
function ceoPA(k){if(!S.running||S.paused||S.freeze>0||!Ws.rooms[k+1])return false;Ws.cur=k; /* 다른 부서에서 고른 자리 번호로 오면 무시 */if(S.paCd>0){SND.tattle();return false;}const sl=Ws.rooms[k+1].filter(q=>q.st==='slack'); // CCTV 방송 경고: 그 부서 딴짓이 한꺼번에 멈춤(대신 한 번 쓰면 한동안 못 씀)
  for(const q of Ws.rooms[k+1]){if(q.st==='slack'){q.st='work';q.say=T('subSorry');q.sayT=1.3;}if(q.st==='work')q.next=Math.max(q.next,rand(7,11));} /* 방송을 들은 부서는 한동안 다 같이 일함 */S.corp=Math.min(100,S.corp+sl.length*CFG.cCatch*.9);S.paCd=CFG.paCd*ceoHrCdK();S.cat=(S.cat||0)+sl.length;if(S.week){S.week.cat=(S.week.cat||0)+sl.length;S.week.cc=(S.week.cc||0)+sl.length;}if(sl.length>=2)ach('PA');SND.cough();{const askOn=Hr.st==='ask';fx(T('paFx')+(sl.length?' +'+sl.length:''),W/2,ceoFxY(),{sz:askOn?22:28,col:'#ffd54a',life:1.4,rise:6,pop:1,box:1});}return true;}
function ceoRemote(k,i){const sv=Ws.seats,sr=Ws.room;if(Ws.cool>0)return false;Ws.seats=Ws.rooms[k+1];Ws.room=k+1;const ok=wCatch(i,true);Ws.seats=sv;Ws.room=sr;Ws.cur=k;if(ok){Ws.cool=.72;if(S.week)S.week.cc=(S.week.cc||0)+1;}return ok;} // CCTV로 원격 잡기(직접 가는 것보다 손이 늦고 회복도 소폭)
function ceoSpy(k){if(!S.running||S.paused||S.freeze>0||S.spy===k+1||!Ws.rooms[k+1])return false;Ws.cur=k;if(S.spyCd>0){SND.tattle();return false;}S.spy=k+1;S.spyT=CFG.spyGap*ceoHrCdK();S.spyCd=CFG.spyCd*ceoHrCdK();SND.paper();{const askOn=Hr.st==='ask';fx(T('spyIn',{d:T('rooms')[k+1]}),W/2,ceoFxY(),{sz:askOn?22:26,col:'#fff',life:1.4,rise:6,pop:1,box:1});}return true;} // 스파이는 한 명: 옮기려면 잠시 기다림
function drawCCTV(t){S.ccR=[];S.ccQ=[];if(!Ws.rooms)return;const pw=356,ph=196,gp=24,x0=Math.round((W-(pw*3+gp*2))/2),y0=84,sc=pw/320,R=T('rooms'),hotR=ceoHotRoom();if(!Hr.q&&Hr.st!=='ask'&&Wt.st!=='tell'){NOFZ++;try{g.font=F(900,16);g.textAlign='center';g.textBaseline='middle';g.lineWidth=4;g.strokeStyle='rgba(12,16,34,.8)';const ep=Math.round((1-ceoExecDrainK())*100),hp=Math.round((1-ceoHrCdK())*100),cc=T('ccCount',{n:(S.week&&S.week.cc)||0})+(ep>0?' · '+T('ceoBuffExec',{p:ep}):'')+(hp>0?' · '+T('ceoBuffHr',{p:hp}):'');g.strokeText(cc,W/2,y0+ph+118);g.fillStyle='#bfeaff';g.fillText(cc,W/2,y0+ph+118);}finally{NOFZ--;}} /* 이번 주 CCTV로 잡은 수 + 전무/인사팀 버프 표시 */ // 사장실 CCTV: 부서 셋을 한눈에, 방송·스파이 버튼
  for(let k=0;k<3;k++){const x=x0+k*(pw+gp),bk=['bg_d1','bg_d2','bg_d3'][k],bg=spr(bk),ch=spr(bk+'_ch'),r=Ws.rooms[k+1],sl=r.filter(q=>q.st==='slack').length,sel=S.kb&&Ws.cur===k,isHot=hotR===k+1;
    g.fillStyle='rgba(8,10,20,.94)';rr(x-8,y0-8,pw+16,ph+112,12);g.fill();if(sel||isHot){g.strokeStyle=sel?'#ffe066':'rgba(255,138,61,.85)';g.lineWidth=sel?4:3;rr(x-8,y0-8,pw+16,ph+112,12);g.stroke();}
    g.save();g.beginPath();g.rect(x,y0,pw,ph);g.clip();if(bg)g.drawImage(bg,x,y0,pw,ph);
    for(const q of r){const fi=spr('fig_'+q.who+'_n');if(!fi)continue;const z=sc*.75,fw=fi.naturalWidth*z,fh=fi.naturalHeight*z,cx=x+q.x/4*sc,fy=y0+(340+fi.naturalHeight*3)/4*sc;g.drawImage(fi,Math.round(cx-fw/2),Math.round(fy-fh),Math.round(fw),Math.round(fh));
      if(q.st==='slack'){S.ccQ.push(TOUCH?{x:cx-46,y:fy-fh-42,w:92,h:fh+56,k,i:r.indexOf(q)}:{x:cx-26,y:fy-fh-22,w:52,h:fh+22,k,i:r.indexOf(q)});const hi=Math.floor(t*5)%2;g.fillStyle=hi?'#ff4d4d':'#ffd54a';rr(cx-15,fy-fh-18,30,14,4);g.fill();g.font=F(900,11);g.fillStyle=hi?'#fff':'#1a1d2a';g.textAlign='center';g.textBaseline='middle';g.fillText('!',cx,fy-fh-11);} /* CCTV 속 노는 사람: 누르면 원격으로 잡음 */}
    if(ch)g.drawImage(ch,x,y0,pw,ph);g.fillStyle='rgba(40,60,90,.18)';for(let yy=y0;yy<y0+ph;yy+=4)g.fillRect(x,yy,pw,1);g.restore();
    g.fillStyle=Math.floor(t*2)%2?'#e5484d':'#7a1f22';g.beginPath();g.arc(x+14,y0+14,5,0,7);g.fill();g.font=F(900,14);g.textAlign='left';g.textBaseline='middle';g.fillStyle='#fff';g.fillText('CCTV '+(k+1),x+24,y0+14);
    if(isHot){const ht=T('ceoHotTag');g.font=F(900,12);const hw=g.measureText(ht).width+14;g.fillStyle='#ff8a3d';rr(x+pw-hw-6,y0+5,hw,19,5);g.fill();g.fillStyle='#1a1008';g.textAlign='center';g.fillText(ht,x+pw-hw/2-6,y0+14.5);}
    g.font=F(900,20);g.textAlign='center';g.fillStyle=sl?'#ff8a8a':isHot?'#ffb347':'#cfd6e6';g.fillText(R[k+1]+(sl?' · '+T('ccSlack',{n:sl}):''),x+pw/2,y0+ph+20);
    const bw=(pw-12)/2,by=y0+ph+42,spyHere=S.spy===k+1;
    for(const [j,act,lb,dis] of [[0,'pa',S.paCd>0?T('paBtn')+' '+Math.ceil(S.paCd):T('paBtn'),S.paCd>0],[1,'spy',spyHere?T('spyOn'):S.spyCd>0?T('spyBtn')+' '+Math.ceil(S.spyCd):T('spyBtn'),spyHere||S.spyCd>0]]){const bx=x+j*(bw+12);S.ccR.push(TOUCH?{x:bx-4,y:by-8,w:bw+8,h:62,k,act}:{x:bx,y:by,w:bw,h:46,k,act}); /* 폰: 누르는 칸은 넓게 */
      g.fillStyle=dis?'rgba(70,76,92,.9)':act==='pa'?'#ffd54a':'#8fd3ff';rr(bx,by,bw,46,12);g.fill();g.fillStyle=dis?'#cfd6e6':'#1a1d2a';g.font=F(900,18);g.fillText(lb+(TOUCH||dis||!sel?'':j?'  ↓':'  Enter'),bx+bw/2,by+23,bw-10);}}}
function drawRooms(t){if(!Ws.rooms)return;const R=T('rooms'),n=Ws.rooms.length,cnt=Ws.rooms.map(r=>r.filter(q=>q.st==='slack').length),hotR=ceoHotRoom();S.roomR={};g.font=F(900,TOUCH?28:22);g.textAlign='center';g.textBaseline='middle'; // 지금 부서와 양옆 부서(노는 사람 수)
  const nm=R[Ws.room]+(hotR&&Ws.room===hotR?' ['+T('ceoHotTag')+']':''),tw=g.measureText(nm).width+40;g.fillStyle='rgba(12,16,34,.82)';rr(W/2-tw/2,H-78,tw,40,10);g.fill();g.fillStyle=hotR&&Ws.room===hotR?'#ffb347':'#ffe066';g.fillText(nm,W/2,H-58);
  for(const d of[-1,1]){const k=wNb(Ws.room,d),c=cnt[k],ht=hotR&&k===hotR?'['+T('ceoHotTag')+'] ':'',lb=(d<0?'◀ ':'')+ht+R[k]+(c?' '+c:'')+(d>0?' ▶':''),w=g.measureText(lb).width+28,x=d<0?12:W-w-12,y=H-82;S.roomR[d]=TOUCH?{x:x-12,y:y-22,w:w+24,h:88}:{x,y,w,h:44};
    g.fillStyle=c?(Math.floor(t*4)%2?'rgba(200,30,30,.92)':'rgba(150,20,20,.92)'):'rgba(12,16,34,.78)';rr(x,y,w,44,10);g.fill();g.fillStyle='#fff';g.fillText(lb,x+w/2,y+22);}
  if(S.moveT>0){g.fillStyle=`rgba(0,0,0,${Math.min(.8,S.moveT*2.4)})`;g.fillRect(0,0,W,H);}}
function wCatch(i,remote){if(CEO()&&Ws.room===0&&!S.phase&&!remote)return ceoPA(i);const q=Ws.seats[i];if(!q||!S.running||S.paused||S.freeze>0||Ws.cool>0)return false;Ws.cur=i; /* 통화 중에도 잡을 수 있음 */Ws.cool=.22;const fy=Math.max(176,q.y-150),fxX=clamp(q.x,170,W-170);
  if(!S.hintedW){S.hintedW=true;$('hint').hidden=true;}
  if(q.st==='slack'){const hot=wTell(),v=wVal(q),hotRm=CEO()&&!S.phase&&Ws.room===ceoHotRoom()?1:0; // 오래 둘수록, 윗선이 오는 순간일수록, 연속일수록 큼
    const gain=CEO()?(remote?Math.max(1,Math.round(CFG.cCatch*.25)):Math.round(CFG.cCatch*1.5)+hotRm):0;S.score+=v;Ws.combo++;if(CEO()){S.corp=Math.min(100,S.corp+gain);if(!remote){burstFx(fxX,fy,'#7dffb0',10);if(Ws.room===ceoHotRoom()||Ws.combo>=3)for(const o of Ws.seats)if(o!==q&&o.st==='work')o.next=Math.max(o.next,2.5);S.roomC=(S.roomC||0)|(1<<Ws.room);if((S.roomC&14)===14)ach('ROAM');}}S.cat=(S.cat||0)+1;if(S.week)S.week.cat=(S.week.cat||0)+1;if(typeof SAVE!=='undefined'){SAVE.cat=(SAVE.cat||0)+1;if(SAVE.cat>=10)ach('NAERO');}if(Ws.combo>=20)ach('HAWK');
    q.st='work';q.next=wNext(Ws.room)*((q.who==='coworker'||q.who==='snitch')&&fav(q.who)>=3?1.35:1);q.say=T('subSorry');q.sayT=1.3;SND.near();S.flash=.3;{const r0=CEO()&&(remote||Ws.room===0),cy=r0?(Hr.st==='ask'?602:398):fy,cx0=r0?W/2:fxX;fx(CEO()?T('subGot')+' +'+gain+'%':T('subGot')+' +'+v,cx0,cy,{sz:r0&&Hr.st==='ask'?22:30,col:CEO()?'#7dffb0':hot?'#ffb347':'#ffd54a',life:1.2,rise:r0?8:26,pop:1,box:r0?1:0});
    if(Ws.combo%5===0)fx(T('wCombo',{n:Ws.combo}),W/2,r0?ceoFxY():(Wt.st==='tell'?156:140),{sz:r0&&Hr.st==='ask'?22:26,col:'#ffd54a',life:1.3,rise:8,pop:1,box:r0?1:0});}}
  else{const pen=Math.min(CFG.wPen,Math.floor(S.score));S.score-=pen;Ws.combo=0;Ws.cool=.8;q.say=T('subWrong');q.sayT=1.5;if(q.st==='decoy'){q.st='work';q.next=wNext(Ws.room);}SND.tattle();fx(pen?'-'+pen:'…',fxX,fy,{sz:28,col:'#ff5a5f',life:1.1,rise:22,pop:1});}
  return true;}
const W_APP_OFF=['game','drama','sports','stock','shop','trip','chat'],W_APP_MEET=['short','toon','sns','news'],W_APP_WK=['xlsx','doc','ppt','mail'];
function watchStep(dt){const p=wPlace();if(p!==Ws.place||(CEO()&&p==='office'&&!Ws.rooms))wSetup(p);const off=p==='office',gs=1-.08*(rank()-4); // 직급이 오를수록 더 잦음
  Ws.cool=Math.max(0,Ws.cool-dt);if(Hr.st!=='idle')hrStep(dt);
  if(off&&!CEO()){S.msgR=Math.max(0,S.msgR-dt);if(S.msg>0&&(S.msg-=dt)<=0){S.msg=0;msgMiss();}if(!S.ot&&!holdNew()&&(S.msgT-=dt)<=0){S.msgT=rand(24,36);if(Wt.st==='away'&&Hr.st==='idle')msgPop();}if(meetSoon()&&S.mtDing!==dayNo()){S.mtDing=dayNo();tone(880,.1,'triangle',.12);setTimeout(()=>tone(1170,.12,'triangle',.12),130);}} // 내 모니터: 윗선 메신저, 회의 초대
  if(off&&choiSec()&&!SAVE.set.noAff&&!S.ot&&!S.affDone&&S.time>45&&Hr.st==='idle'&&Wt.st==='away'&&!holdNew()){S.affDone=true;if(Math.random()<.65)affAsk();}
  if(off&&wkT()&&!S.ot&&(S.wTalk-=dt)<=0){S.wTalk=rand(8,13);const raw=dayOf(wkT().chat).filter(x=>x[0]!=='m'&&!(rank()===5&&ousted()&&/사장|블라인드|boss|blind|老板|百叶窗|社長|ブラインド/i.test(x[1]))),ln=pick(raw.length?raw:rank()===5&&ousted()?T('bustChatBoss').filter(x=>x[0]!=='m'):[]),q=ln&&Ws.seats.find(q=>q.who==={c:'coworker',s:'snitch',d:'senior'}[ln[0]]&&q.st==='work'&&q.sayT<=0);if(q){q.say=fixK(ln[1]);q.sayT=2.8;}} // 부하들 수다로 그 주 이야기가 들림 // 책상 전화는 그대로 옴
  S.moveT=Math.max(0,(S.moveT||0)-dt);
  const ceoMeetPen=()=>{S.corp=Math.max(1,S.corp-8);Ws.combo=0;for(const q of Ws.seats){q.st='work';q.next=rand(2,4.5);}SND.tattle();S.shake=Math.max(S.shake,.3);fx(T('ceoMeetHit'),W/2,H*.34,{sz:26,col:'#ff6b6b',life:1.6,rise:8,box:1});fx('-8%',W/2,H*.44,{sz:30,col:'#ff5a5f',life:1.4,rise:18});};
  for(const[ri,q]of(CEO()&&off&&Ws.rooms?Ws.rooms.flatMap((rm,idx)=>rm.map(x=>[idx,x])):Ws.seats.map(x=>[0,x]))){q.sayT=Math.max(0,q.sayT-dt);
    if(q.st==='work'){if(q.who==='senior'&&!CEO()&&choiSec()){q.next=9;continue;} /* 개인 비서는 딴짓 안 함(내 팀 자리만: 사장 주 부서들엔 같은 그림의 다른 직원이 있음) */if((q.next-=dt)<=0){if(wTell()||wSee()||holdNew()||S.meetDone){q.next=.5;continue;} /* 윗선·손님이 오는 중이거나 와 있으면 아무도 새로 딴짓을 시작하지 않음 */const sl=Math.random()>=CFG.wDecoy;q.st=sl?'slack':'decoy';q.t=0;q.len=sl?rand(...CFG.wLen):rand(1.6,2.8);q.app=pick((sl?(off?W_APP_OFF.filter((k,i)=>(i+wkIx())%4!==0):W_APP_MEET):off?W_APP_WK:['mail','doc']).filter(k=>k!==q.app));q.seed=Math.floor(Math.random()*100);if(sl)tone(1250,.04,'sine',.04);}}
    else if((q.t+=dt)>=q.len){q.st='work';q.next=wNext(ri)*((q.who==='coworker'||q.who==='snitch')&&fav(q.who)>=3?1.35:1);}}
  if(off&&CEO()){S.paCd=Math.max(0,S.paCd-dt);S.spyCd=Math.max(0,S.spyCd-dt);const r0=Ws.room===0;
    if(!S.ceoRushDone&&S.time>=46&&S.time<58&&!S.phase&&!holdNew()){S.ceoRushDone=true;S.ceoRush=8;S.ceoRushT=.4;SND.camWarn();fx(T('ceoRush'),W/2,r0?ceoFxY():H*.24,{sz:26,col:'#ff8a3d',life:2.6,rise:6,pop:1,box:1});}
    if(S.ceoRush>0){S.ceoRush-=dt;if((S.ceoRushT=(S.ceoRushT||0)-dt)<=0){S.ceoRushT=1.8;const slCnt=Ws.rooms.flat().filter(q=>q.st==='slack').length;if(slCnt<5){const rm=Ws.rooms[1+Math.floor(Math.random()*3)]||[];const wk=pick(rm.filter(q=>q.st==='work'));if(wk)wk.next=Math.min(wk.next,.05);}}} /* 하루 1회 오후 식곤증 러시 */
    Wt.t-=dt;Wt.u+=((Wt.st==='in'?1:0)-Wt.u)*Math.min(1,dt*2.2);
    if(Wt.st==='away'){if(Wt.t<=0&&!holdNew()&&Hr.st==='idle'&&!(S.ceoRush>0)){Wt.st='tell';Wt.who=pick(['boss','guest','guest']);Wt.t=4.2+(fav('exec')>=4?1:fav('exec')>=2?.5:0);SND.paper();edgeSig('L','#ffd54a');fx(wTellTx(Wt.who),W*.5,r0?ceoFxY():H*.22,{sz:26,col:'#ffe9a8',life:1.8,rise:6,pop:1,box:1});}}
    else if(Wt.st==='tell'){if(Wt.t<=0){Wt.st='in';Wt.t=2.0;const sl=Ws.rooms.flat().filter(q=>q.st==='slack');if(sl.length>0){const pen=sl.length===1?4:Math.min(12,sl.length*4);S.corp=Math.max(1,S.corp-pen);S.shake=Math.max(S.shake,.4);SND.tattle();const ln=Wt.who==='boss'?T('cLaxB6'):T('cLax').guest,y0=r0?ceoFxY():H*.24,askOn=Hr.st==='ask';fx(pick(ln),W*.5,y0,{sz:r0&&askOn?22:24,col:'#fff',life:2.0,rise:6,pop:1,box:1});fx('-'+pen+'%',W*.5,r0?(askOn?572:y0+44):H*.36,{sz:r0&&askOn?24:32,col:'#ff5a5f',life:1.4,rise:12});for(const q of sl){q.st='work';q.next=rand(2,4.5);}}else{S.corp=Math.min(100,S.corp+7);SND.near();S.flash=.7;burstFx(W/2,r0?398:H*.3,'#7dffb0',14);fx(T('ceoInspOk'),W/2,r0?ceoFxY():H*.28,{sz:r0&&Hr.st==='ask'?22:28,col:'#7dffb0',life:1.6,rise:8,pop:1,box:1});}}}
    else{if(Wt.t<=0){Wt.st='away';Wt.t=rand(22,30);}} /* 외부 실사·대주주·취재진 불시 점검 */
    if(S.spy&&(S.spyT-=dt)<=0){S.spyT=CFG.spyGap*ceoHrCdK();const q=Ws.rooms[S.spy].find(q=>q.st==='slack');if(q){q.st='work';q.next=wNext(S.spy);q.say=T('subSorry');q.sayT=1.3;S.corp=Math.min(100,S.corp+CFG.cCatch*.6);S.cat=(S.cat||0)+1;if(S.week){S.week.cat=(S.week.cat||0)+1;S.week.cc=(S.week.cc||0)+1;}if(typeof SAVE!=='undefined'){SAVE.spyN=(SAVE.spyN||0)+1;if(SAVE.spyN>=30)ach('SPY');}fx(T('spyFx',{d:T('rooms')[S.spy]}),W/2,ceoFxY(),{sz:Hr.st==='ask'?22:24,col:'#fff',life:1.3,rise:8,box:1});}} /* 심어 둔 스파이가 그 부서 딴짓을 하나씩 제보 */const n=Ws.rooms.flat().filter(q=>q.st==='slack').length;S.corp=Math.max(0,S.corp-n*CFG.cDrain*CEO_DAY_DRAIN[clamp(S.day||1,1,5)-1]*ceoExecDrainK()*(S.adCeoBoost?.75:1)*(1-CFG.easeStep*(S.ease||0))*(assist()?.8:1)*(1-.06*Math.min(3,ceoLow()))*dt);if(S.corp<=0&&S.running){S.running=false;corpFail();}return;} // 놀고 있는 사람만큼 회사 건전성이 떨어짐
  if(off){const w=Wt;w.t-=dt;w.u+=((w.st==='in'?1:0)-w.u)*Math.min(1,dt*2.2);
    if(EMB()){S.embBig=Math.max(0,(S.embBig||0)-dt);S.heat=Math.max(0,Math.min(100,(S.heat||0)+(embWipe()?-8.2:S.hold?(S.embBig>0?18:8.2)*[1,1.1,1.2,1.35,1.5][Math.min(S.day||1,5)-1]:0)*dt /* 가만히 있으면 그대로: 줄이려면 폰으로 지워야 함 */));if(S.week)S.week.heat=S.heat;S.shredOn=S.day===3&&w.st==='tell'&&!S.shredDone;if(S.embLast==null)S.embLast=S.score;if((S.embPop=(S.embPop||0)-dt)<=0){S.embPop=.65;const dm=S.score-S.embLast;if(!S.hold||dm>=10)S.embLast=S.score;if(S.hold&&dm>=10){fx('+'+embM(dm),W/2+150+rand(-50,50),H-180,{sz:24,col:S.embBig>0?'#ffd54a':'#58d68d',life:1,rise:44});tone(1568,.05,'square',.035);}} /* 이체 중 돈이 튀어 오름(짤랑) */if(S.heat>=100&&w.st==='away'&&!holdNew()){w.t=0;w.raid=1;S.heat=60;const fz=Math.min(Math.floor(S.score),Math.round(goal()*.08));S.score-=fz;if(S.embLast!=null)S.embLast-=fz;fx(T('embRaid',{m:embM(fz)}),W/2,H*.3,{sz:30,col:'#ff5a5f',life:2,rise:6,pop:1,box:1});SND.camWarn();}
      if(S.embQ){if((S.embQ.t-=dt)<=0||w.st!=='away')S.embQ=null;}else if(w.st==='away'&&!holdNew()&&(S.embQT=(S.embQT==null?rand(4,6):S.embQT)-dt)<=0){const G=goal(),dy=Math.min(S.day||1,5),k=dy===4?1.1:1;const o=[0,1].map(r=>{const c=EWAY.map((e,j)=>j).filter(j=>(EWAY[j][1]>0)===!!r&&EWAY[j][3]<=dy),nw=c.filter(j=>EWAY[j][3]===dy);return pick(nw.length&&Math.random()<.6?nw:c);});S.embQ={t:6,o,m:o.map(j=>Math.round(G*EWAY[j][0]*k)),shownAt:S.clk||0}; /* 안전한 수법 하나, 센 수법 하나: 요일마다 새 수법 */S.embQT=rand(8,12);SND.ding&&SND.ding();}} /* 횡령 주: 이체할수록 수상함이 차고, 꽉 차면 세무조사관이 바로 옴. 몇 초마다 '이번 건은?' 선택 */
    if(w.st==='away'){if(w.t<=0&&!holdNew()){w.st='tell';w.t=wTellT();if(EMB()&&S.embTip){S.embTip=0;w.t+=1.2;fx(T('choiEmbTip'),W/2,H*.3,{sz:28,col:'#ffb3c7',life:2.2,rise:6,pop:1,box:1});} /* 감옥 직전 한 번: 최 실장이 먼저 알려 줌 */w.who=wWho();if(!EMB()&&w.who==='exec'){const fe=fav('exec');if(fe>=4)w.t+=.6;else if(fe>=2)w.t+=.35;else if(fe<=-2)w.t=Math.max(.6,w.t-.15);}if(w.who===msgWho())S.msg=0;if(w.raid){w.who='tax';w.raid=0;w.t=Math.min(w.t,.9);}if(EMB()&&S.day===3)w.t+=.4; /* 수요일: 파쇄할 틈 */w.had=wSlack();w.held=S.hold;w.mult=combo();SND.paper();edgeSig('L','#ffd54a');fx(wTellTx(w.who),W/2,80,{sz:26,col:'#ffe9a8',life:1.5,rise:4,pop:1,box:1});{const cq=choiStay()&&Ws.seats.find(q=>q.who==='senior'),sec=choiSec();if(cq&&(sec||Math.random()<.6)){cq.say=pick(T('choiTip'));cq.sayT=1.8;w.t+=sec?.8:.5;}} /* 내 편 최 대리: 위에서 누가 오면 먼저 귀띔(예고가 조금 길어짐) */}}
    else if(w.st==='tell'){if(w.t<=0){w.st='in';w.t=CFG.wtIn;if(EMB()&&S.day===3){const doc=!S.shredDone;S.shredDone=false;S.shredOn=false;if(doc)return caught(w.who,3);} /* 수요일: 서류를 못 치우면 그 자체로 들킴(경고) */if(S.hold)return caught(w.who,2);if(wSeen())return wBust(w.who);vTalk(w.who);if(w.had)wNear();if(w.held)nearMiss(w.mult);}}
    else{if(S.hold)return caught(w.who,2);if(wSeen())return wBust(w.who);if(w.t<=0&&Hr.st==='ask'&&Hr.q&&Hr.q.vis)w.t=.2;if(w.t<=0){w.st='away';w.t=rand(...CFG.wtGap)*gs*(EMB()?1.3-.6*(S.heat||0)/100:1);}}}
  else{if(S.phase==='meet'&&S.hold)S.mtPh=(S.mtPh||0)+dt;const m=M;if(S.meetDone){if(Hr.st==='idle')meetEnd();return;}m.t-=dt; // 회의·행사: 앞에 선 윗사람이 돌아볼 때가 순시
    if(m.st==='back'){if(m.t<=0){m.st='turn';m.t=wTellT();m.had=wSlack();m.held=S.hold;m.mult=combo();SND.cough();const hall=evNow()&&evNow().bg==='bg_hall';fx(evNow()?wkT().ev.tell:T('sTurn'),W*(hall?.358:.36),H*(hall?.58:.2),{sz:26,col:'#ffe9a8',life:1.2,rise:8,box:hall?1:0});}}
    else if(m.st==='turn'){if(m.t<=0){m.st='front';m.t=rand(1.2,2.2);if(S.hold)return caught(m.who,2);if(wSeen())return CEO()?ceoMeetPen():wBust(m.who);if(m.had)wNear();if(m.held)nearMiss(m.mult);if(CEO()&&Hr.st==='idle'&&S.scAsk<2){S.scAsk++;Object.assign(Hr,{who0:Hr.who,t0:Hr.t,who:M.who});ask();}}}
    else{if(S.hold)return caught(m.who,2);if(wSeen())return CEO()?ceoMeetPen():wBust(m.who);if(CEO()&&Hr.st==='ask')m.t=Math.max(m.t,.2);if(m.t<=0){m.st='back';m.t=rand(3,5)*gs;if(++S.slides>=slideN()){S.meetDone=1;if(Hr.st==='idle')meetEnd();}}}}
}
const SIT_SPR={};
function figAt(who,d,cx,fy,z){const im=spr(`fig_${who}_${d==='w'?'e':d}`);if(!im)return;const w=Math.round(im.naturalWidth*z),h=Math.round(im.naturalHeight*z); // 전신 도트를 또렷하게
  if(d==='w'){g.save();g.translate(Math.round(cx),0);g.scale(-1,1);g.drawImage(im,-Math.round(w/2),Math.round(fy-h),w,h);g.restore();}else g.drawImage(im,Math.round(cx-w/2),Math.round(fy-h),w,h);}
function sitSpr(who){if(SIT_SPR[who])return SIT_SPR[who];const im=spr(`fig_${who}_e`);if(!im)return null;
  const w=im.naturalWidth,h=im.naturalHeight,ow=w+10,oh=h-5,c=document.createElement('canvas');c.width=ow;c.height=oh;const x=c.getContext('2d');x.imageSmoothingEnabled=false;
  const hipY=Math.round(h*.62),kneeY=Math.round(h*.78),th=Math.max(4,kneeY-hipY),thighY=hipY-2,armY=Math.round(h*.44);
  for(const dx of[2,5,8])x.drawImage(im,0,hipY,w,th,dx,thighY,w,th); /* 허벅지를 앞쪽으로 뻗은 착석 실루엣 */
  x.fillStyle='#14161c';x.fillRect(Math.round(w*.28),thighY+th-1,Math.round(w*.7)+6,1);
  x.drawImage(im,0,kneeY,w,h-kneeY,8,kneeY-5,w,h-kneeY); /* 무릎 90도 꺾임 + 정강이·신발 */
  x.drawImage(im,0,0,w,hipY+2,0,0,w,hipY+2); /* 상체·머리가 허리 위를 자연스럽게 덮음 */
  x.drawImage(im,Math.round(w*.22),armY,Math.round(w*.58),Math.max(3,hipY-armY-2),Math.round(w*.22)+4,armY+2,Math.round(w*.58),Math.max(3,hipY-armY-2)); /* 팔을 책상·무릎 쪽으로 살짝 내밈 */
  c.w0=w;return(SIT_SPR[who]=c);}
function sitAt(who,d,cx,fy,z){const c=sitSpr(who);if(!c)return;const nz=z*clamp(65/c.height,.95,1.2),dw=Math.round(c.width*nz),dh=Math.round(c.height*nz),ax=Math.round((c.w0/2)*nz); // 옆모습 기준 가로 중심·앉은 키 보정 + 좌우 반전
  if(d==='w'){g.save();g.translate(Math.round(cx),0);g.scale(-1,1);g.drawImage(c,-ax,Math.round(fy-dh),dw,dh);g.restore();}else g.drawImage(c,Math.round(cx-ax),Math.round(fy-dh),dw,dh);}
function drawBrief(){const c=wkT()&&!S.ot?ctx():null;if(!c||S.brief||Wt.st!=='away'||Hr.st==='ask'||Hr.st==='ring'||(Hr.q&&Hr.q.aff&&!Hr.q.done))return;const a=S.time<6.5?S.time-1:S.time>40&&S.time<45.5?S.time-40:-1;if(a<0)return;const k=Math.min(1,a*3,(5.5-a)*3);if(k<=0)return; // 아침엔 오늘 메일, 점심 뒤엔 소식(윗선 방문 예고·질문 중엔 숨겨 겹침 방지)
  const m=S.time<20?c.mail[0]:null,l1=m?T('mailApp')+' · '+m[0]:'',l2=m?m[1]:c.news;g.save();g.globalAlpha=k;g.font=F(900,22);const w2=g.measureText(l2).width;g.font=F(900,17);const ceoCctv=CEO()&&Ws.room===0,tw=Math.max(w2,g.measureText(l1).width)+44,bx=W/2-tw/2,by=ceoCctv?446:EMB()?128:60,bh=m?76:48;
  g.fillStyle='rgba(12,16,34,.88)';rr(bx,by,tw,bh,12);g.fill();g.strokeStyle='rgba(255,213,74,.45)';g.lineWidth=2;rr(bx,by,tw,bh,12);g.stroke();g.textAlign='center';g.textBaseline='middle';if(m){g.fillStyle='#ffe066';g.fillText(l1,W/2,by+21);}g.font=F(900,22);g.fillStyle='#fff';g.fillText(l2,W/2,by+(m?52:24));g.restore();}
const RPROP=['plant','calendar','duck','snack','cans','trophy','clock','fan','robot','photo','tumbler','notes','noodle','bear'];
function drawRoomProps(bk){const vp=bk==='bg_vp',xs=vp?[72,131,194,254,22]:[77,134,190,249,20],y=vp?113:106,n=Math.min(5,(S.ot?5:(S.day||1))-1+(S.endless?0:1)); // 부하 책상 사이에 하루하루 물건이 늘어남
  for(let i=0;i<n;i++){const im=spr('mini_'+RPROP[(i*3+wkIx()*5)%RPROP.length]);if(!im)continue;const w=im.naturalWidth*4,h=im.naturalHeight*4;g.drawImage(im,Math.round(xs[i]*4-w/2),y*4-h,w,h);}}
const embM=x=>LANG==='en'?'₩'+(x/1000).toFixed(2)+'B':(x/100).toFixed(1)+T('eok'); /* 횡령 점수 1 = 100만 원: 돈으로 보이게 */
function embShred(){if(!S.shredOn)return false;S.shredOn=false;S.shredDone=true;S.heat=Math.max(0,(S.heat||0)-12);noise(.5,.5,1200);fx(T('embShredFx'),W/2,H*.62,{sz:30,col:'#9ad7ff',life:1.2,rise:20,pop:1});return true;} /* 수요일 증거 인멸 */
function embPick(i){const q=S.embQ;if(!q)return false;S.embQ=null;const j=q.o[i],e=EWAY[j],m=q.m[i];S.score+=m;if(S.embLast!=null)S.embLast+=m;S.heat=Math.max(0,Math.min(100,(S.heat||0)+e[1]));if(e[2])S.embBig=e[2];if(S.week)S.week.heat=S.heat;SND.up(e[1]>0?6:3);fx(T('embWay')[j]+' +'+embM(m),W/2,H*.6,{sz:e[1]>0?34:30,col:e[1]>0?'#ffd54a':'#9ad7ff',life:1.4,rise:26,pop:1});return true;} /* 수법 카드: 고르면 바로 돈과 수상함 */
function drawEmbUI(t){ // 수상함 게이지(늘 보임)와 '이번 건은?' 선택
  const hv=S.heat||0,bx=W/2-170,by=62,bw=340;g.save();g.fillStyle='rgba(12,16,24,.82)';rr(bx-12,by-8,bw+24,40,10);g.fill();g.font=F(900,16);g.textAlign='left';g.textBaseline='middle';g.fillStyle='#e9edf5';g.fillText(T('embHeat'),bx,by+12);
  const gx=bx+90,gw=bw-90;g.fillStyle='#2a2f3a';rr(gx,by+4,gw,16,6);g.fill();g.fillStyle=hv>=75?(Math.floor(t*6)%2?'#ff5a5f':'#ff8a8d'):hv>=45?'#ffb347':'#58d68d';rr(gx,by+4,Math.max(6,gw*hv/100),16,6);g.fill();
  {const ax=gx+gw*AIR/100;g.fillStyle='#fff';g.fillRect(ax-1,by,3,26);g.beginPath();g.moveTo(ax,by+26);g.lineTo(ax-5,by+32);g.lineTo(ax+5,by+32);g.closePath();g.fill();NOFZ++;try{g.font=F(900,TOUCH?18:15);const at=T('embAirLine'),aw=g.measureText(at).width+16,ah=TOUCH?26:22,ay=by+(TOUCH?33:31);g.fillStyle='rgba(12,16,24,.92)';rr(ax-aw/2,ay,aw,ah,6);g.fill();g.strokeStyle='#ffd54a';g.lineWidth=1.5;rr(ax-aw/2,ay,aw,ah,6);g.stroke();g.textAlign='center';g.fillStyle='#ffe9a8';g.fillText(at,ax,ay+ah/2);}finally{NOFZ--;}g.font=F(900,16);} /* 85 넘으면 금요일 공항에서 붙잡힘: 또렷한 배지로 표시 */if(S.embBig>0){g.fillStyle='#58d68d';g.textAlign='right';g.fillText('×2',bx+bw+8,by+12);}
  S.embR=null;if(S.embQ){const z=TOUCH?1.35:1,pw=620*z,ph=150*z,px=(W-pw)/2,py=H*.5-ph/2,k=Math.max(0,S.embQ.t/6);g.fillStyle='rgba(14,18,28,.94)';rr(px,py,pw,ph,14);g.fill();g.strokeStyle='#58d68d';g.lineWidth=3;rr(px,py,pw,ph,14);g.stroke();
    g.fillStyle='#58d68d';g.fillRect(px+14,py+ph-10,(pw-28)*k,4);g.textAlign='center';g.fillStyle='#e9edf5';g.font=F(900,22*z);g.fillText(T('embQ'),W/2,py+26*z);
    g.font=F(700,15*z);g.fillStyle='#9aa3b5';g.fillText(T('embQs'),W/2,py+48*z);const bw2=280*z,bh=62*z,y2=py+64*z;S.embR=[{x:px+20,y:y2,w:bw2,h:bh},{x:px+pw-20-bw2,y:y2,w:bw2,h:bh}]; /* 폰에선 카드·글씨를 키움 */
    S.embR.forEach((r,i)=>{const j=S.embQ.o[i],e=EWAY[j],h=e[1];g.fillStyle=h>0?'#ffd54a':'#9ad7ff';rr(r.x,r.y,r.w,r.h,10);g.fill();g.fillStyle='#10131c';g.font=F(900,17*z);g.fillText((i?'':'← ')+T('embWay')[j]+(i?' →':''),r.x+r.w/2,r.y+20*z,r.w-16);g.font=F(700,14*z);g.fillText(T('embWayL',{m:embM(S.embQ.m[i]),h:(h>0?'+':h<0?'−':'±')+Math.abs(h)})+(e[2]?' · ×2':''),r.x+r.w/2,r.y+44*z,r.w-16);});} /* 왼쪽 안전(파랑), 오른쪽 센 수법(노랑) */
  S.shredR=null;if(S.shredOn&&Math.floor(t*6)%2+1){const tx=T('embShredBtn')+(TOUCH?'':' (Enter)');g.font=F(900,26);const bw3=g.measureText(tx).width+40,bx3=W/2-bw3/2,by3=H*.3;S.shredR={x:bx3,y:by3,w:bw3,h:54};g.fillStyle=Math.floor(t*6)%2?'#ff8a3d':'#ffb347';rr(bx3,by3,bw3,54,12);g.fill();g.fillStyle='#2a1400';g.textAlign='center';g.textBaseline='middle';g.fillText(tx,W/2,by3+27);} /* 수요일: 누가 오려 하면 파쇄 단추가 번쩍 */
  g.restore();}
function drawEmb(t){if(!(S.pm>.02))return;const e=1-Math.pow(1-S.pm,3),pw=520,ph=150,x=(W-pw)/2,y=H-ph*e-14,mul=combo()*(S.embBig>0?2:1)*(S.chance>0?CFG.chanceMul:1); // 횡령: 비자금 이체 창이 아래에서 올라옴
  g.save();g.fillStyle='rgba(14,18,28,.92)';rr(x,y,pw,ph,16);g.fill();g.strokeStyle=mul>=3?'#ffd54a':'#58d68d';g.lineWidth=3;rr(x,y,pw,ph,16);g.stroke();const st=spr('scr_stock');if(st)g.drawImage(st,x+16,y+16,180,ph-32);
  g.textAlign='left';g.textBaseline='middle';g.fillStyle='#9aa3b5';g.font=F(700,18);g.fillText(T('embPanel'),x+214,y+40,pw-230-(mul>1?86:0));
  if(mul>1){const mt='×'+Number(mul.toFixed(1));g.font=F(900,17);const mw=Math.max(54,g.measureText(mt).width+20);g.fillStyle=S.chance>0||S.embBig>0?'#ffd54a':'#58d68d';rr(x+pw-16-mw,y+25,mw,30,8);g.fill();g.fillStyle='#10131c';g.textAlign='center';g.fillText(mt,x+pw-16-mw/2,y+40);g.textAlign='left';}
  g.fillStyle='#58d68d';g.font=F(900,40);g.fillText(embM(S.score),x+214,y+90,pw-230); /* 위쪽 '횡령' 숫자와 같게 */g.restore();}
function drawPutt(t){if(EMB())return drawEmb(t);const im=spr('putt_anim');if(!im||!(S.pm>.02))return;const k=3,fw=im.naturalWidth/9,fh=im.naturalHeight,w=fw*k,h=fh*k,e=1-Math.pow(1-S.pm,3),x=Math.round(W*.5-w/2),y=Math.round(H-h*e-6),f=S.hold?Math.floor(t*7)%9:0;g.drawImage(im,f*fw,0,fw,fh,x,y,w,h); // 내 딴짓: 책상 옆 매트에서 퍼팅 연습(누르는 동안 스윙)
  if(S.chance>0&&S.hold){const txt=T('golfFever',{m:CFG.chanceMul});g.font=F(900,26);const tw=g.measureText(txt).width+26,bx=Math.round(W/2-tw/2),by=Math.max(60,y-46);g.strokeStyle=Math.floor(t*6)%2?'#ffd54a':'#fff2b0';g.lineWidth=6;rr(x-6,y-6,w+12,h+12,10);g.stroke();g.fillStyle='#ffd54a';rr(bx,by,tw,36,10);g.fill();g.fillStyle='#3a2600';g.textAlign='center';g.textBaseline='middle';g.fillText(txt,W/2,by+18);} /* 골프에도 피버: 책상 딴짓과 같은 금색 테두리·띠 */
}
let EXEC_DESK=null; // 상무실·횡령 사장실 맨 앞 중역용 마호가니 책상(320×38 도트 → ×4)
function drawExecDesk(){
  if(!EXEC_DESK){
    const c=document.createElement('canvas');c.width=320;c.height=38;const x=c.getContext('2d');
    x.fillStyle='#2a160e';x.fillRect(0,0,320,1); // 카펫과 맞닿는 어두운 외곽선
    x.fillStyle='#c89662';x.fillRect(0,1,320,1); // 상판 앞뒤 모서리 하이라이트
    x.fillStyle='#7c4a2e';x.fillRect(0,2,320,21); // 마호가니 상판(y=144..164)
    const bands=[[3,'#8a5436'],[6,'#6e4026'],[9,'#8a5436'],[12,'#623720'],[15,'#6e4026'],[18,'#8a5436'],[21,'#623720']];
    for(const[by,col]of bands){x.fillStyle=col;x.fillRect(0,by,320,1);}
    for(let i=0;i<44;i++){const gx=(i*37+11)%306,gy=2+((i*13+5)%20),gw=6+(i*7)%12;x.fillStyle=i%2?'#8a5436':'#5e341e';x.fillRect(gx,gy,gw,1);} // 나무 결 도트
    x.fillStyle='#c9a44e';x.fillRect(96,5,128,1);x.fillRect(96,5,1,16); // 가죽 데스크 매트 황동 테두리(위·왼쪽)
    x.fillStyle='#8f6d2c';x.fillRect(97,20,127,1);x.fillRect(223,6,1,15); // 가죽 데스크 매트 황동 테두리(아래·오른쪽)
    x.fillStyle='#243b33';x.fillRect(97,6,126,14); // 짙은 녹색 가죽 매트
    x.fillStyle='#1d312a';x.fillRect(99,8,122,10); // 안쪽 눌린 면
    x.fillStyle='#d8d2c0';x.fillRect(108,9,22,8);x.fillStyle='#ede7d8';x.fillRect(109,9,20,7); // 왼편 메모패드
    x.fillStyle='#8c96a4';for(let ny=11;ny<=14;ny+=2)x.fillRect(111,ny,14,1);
    x.fillStyle='#243044';x.fillRect(132,10,2,6);x.fillStyle='#d6b458';x.fillRect(132,9,2,1); // 금장 만년필
    x.fillStyle='#b8844e';x.fillRect(0,23,320,1); // 전면 베벨 하이라이트
    x.fillStyle='#dab458';x.fillRect(0,24,320,1); // 황동 몰딩 띠
    x.fillStyle='#4a281a';x.fillRect(0,25,320,3);x.fillStyle='#3e2014';x.fillRect(0,28,320,2); // 전면 패널
    for(let sx=20;sx<320;sx+=40){x.fillStyle='#32180f';x.fillRect(sx,25,1,5);x.fillStyle='#5a3322';x.fillRect(sx+1,25,1,5);} // 패널 세로 이음매
    x.fillStyle='#24110a';x.fillRect(0,30,320,1); // 전면 하단 윤곽선
    x.fillStyle='#160c09';x.fillRect(0,31,320,3);x.fillStyle='#100908';x.fillRect(0,34,320,4); // 책상 아래 그림자
    EXEC_DESK=c;
  }
  g.drawImage(EXEC_DESK,0,568,W,152);
}
function drawWatch(t,l){
  if(Ws.place==='office'||!S.phase){const bk=CEO()?['bg_ceo','bg_d1','bg_d2','bg_d3'][Ws.room||0]:EMB()?'bg_ceo':rank()>=5?'bg_vp':'bg_mgr',bg=spr(bk==='bg_ceo'&&!S.ot?'bg_ceo_day':bk)||spr(bk); /* 부장실 → 부사장실 → 사장은 부서를 돌아다님 */if(bg)g.drawImage(bg,0,0,W,H);else{g.fillStyle='#2a2f3a';g.fillRect(0,0,W,H);}
    if(!CEO()&&!EMB())drawRoomProps(bk);for(const q of Ws.seats){const side=bk==='bg_vp'&&(q.x<300||q.x>1000),bob=Math.sin(t*.8+q.x*.37)>.94?-3:q.st==='slack'?3:0;if(side){g.save();g.beginPath();g.rect(0,0,W,534);g.clip();sitAt(q.who,q.x<300?'w':'e',q.x<300?140:1140,530+bob,3.25);g.restore();}else{const fi=spr('fig_'+q.who+'_n');figAt(q.who,'n',q.x,(bk==='bg_vp'?320:340)+(fi?fi.naturalHeight*3:213)+bob,3);}}if(bk!=='bg_ceo'){const ch=spr(bk+'_ch');if(ch)g.drawImage(ch,0,0,W,H);} // 의자 등받이만 오려 낸 가림막(상무실 양 끝은 옆면 착석 포즈)
    if(bk!=='bg_ceo'&&(Wt.st==='in'||Wt.u>.03))figAt(Wt.who,Wt.st==='in'?'e':'w',W*((bk==='bg_vp'?.18:.03)+(bk==='bg_vp'?.30:.4)*Wt.u),600-(Wt.st==='in'?(Math.floor(t*7)%2)*4:0),4) /* 걸을 때 한 도트씩 통통 */;
    if(bk==='bg_vp')drawExecDesk();else if(bg&&bk==='bg_mgr')g.drawImage(bg,0,133,320,47,0,532,W,188); // 내 책상이 맨 앞
    if(S.ot){g.fillStyle='rgba(10,14,40,.4)';g.fillRect(0,0,W,H);}
    if(!CEO()){drawTel(t);drawDesk();drawPlate();drawDeskPhone(t);}else if(Ws.room===0||Hr.st==='ring')drawTel(t);
    if(bk==='bg_ceo'&&(Wt.st==='in'||Wt.u>.03))figAt(Wt.who,Wt.st==='in'?'e':'w',W*(.03+.33*Wt.u),656-(Wt.st==='in'?(Math.floor(t*7)%2)*4:0),4);
    if(!CEO())drawPC(t);else S.msgRect=null;
    if(CEO()){if(Ws.room===0)drawCCTV(t);else S.ccR=null;drawRooms(t);}else{drawPutt(t);drawPhone(t);if(EMB())drawEmbUI(t);if(!EMB()&&S.chance>0&&!S.hold&&Wt.st!=='in'&&Wt.st!=='tell'&&Math.floor(t*4)%2){const txt=T('golfNow',{m:CFG.chanceMul});g.font=F(900,22);const tw=g.measureText(txt).width+22;g.fillStyle='#f5c542';rr(W/2-tw/2,H-96,tw,34,9);g.fill();g.fillStyle='#3a2600';g.textAlign='center';g.textBaseline='middle';g.fillText(txt,W/2,H-79);} /* 안 치고 있을 때: 지금 치면 피버. 전무님이 오는 중엔 안 띄움 */}drawBrief();
    if(Wt.st==='tell'){const a=.45+.4*Math.sin(t*22);g.strokeStyle=`rgba(255,200,60,${a})`;if(bk==='bg_mgr'){g.lineWidth=6;g.strokeRect(6,196,118,336);}else{g.fillStyle=`rgba(255,200,60,${a*.38})`;g.fillRect(0,48,26,H-48);g.lineWidth=6;g.strokeRect(4,52,W-8,H-56);}if(CEO()&&Ws.rooms){const slN=Ws.rooms.flat().filter(q=>q.st==='slack').length,tx=T(slN?'ceoInspTell':'ceoInspClean',{s:Math.max(0,Wt.t).toFixed(1),n:slN});g.font=F(900,TOUCH?22:18);const tw=g.measureText(tx).width+32,bx=W/2-tw/2,by=Ws.room===0?392:(TOUCH?70:58);g.fillStyle=slN?'rgba(160,34,24,.94)':'rgba(24,110,64,.94)';rr(bx,by,tw,36,10);g.fill();g.strokeStyle=slN?'#ffd54a':'#7dffb0';g.lineWidth=2;rr(bx,by,tw,36,10);g.stroke();g.fillStyle='#fff';g.textAlign='center';g.textBaseline='middle';g.fillText(tx,W/2,by+18);}} // 부장실 문 / 상무·사장실 왼쪽 예고
    if(Wt.st==='in'){g.strokeStyle='rgba(255,48,48,.55)';g.lineWidth=8;g.strokeRect(4,52,W-8,H-56);}}
  else{drawScene(t);drawPhone(t);}
  S.wRects=[];const off=Ws.place==='office',pw=off?200:72,ph=120;
  Ws.seats.forEach((q,i)=>{S.wRects.push(null);if(S.freeze>0)return;const on=q.st!=='work';
    if(on){const u=Math.min(1,q.t/.16),x=Math.round(q.x-pw/2),y=Math.round(q.y-ph-14+(1-u)*26);S.wRects[i]={x:x-14,y:y-44,w:pw+28,h:ph+70}; // 어깨 너머로 보이는 화면이 툭 올라옴
      g.globalAlpha=u;drawEmpScreen(q,x,y,pw,ph,t,off);g.globalAlpha=1;
      if(rank()>=5){const sl=q.st==='slack',c2=sl?'#ff4d4d':'#4dd47a';g.strokeStyle=c2;g.lineWidth=4;rr(x-6,y-6,pw+12,ph+12,8);g.stroke();g.font=F(900,15);const tg=T(sl?'tagSlack':'tagWork'),tw2=g.measureText(tg).width+14;g.fillStyle=c2;rr(x-6,y+ph-18,tw2,24,6);g.fill();g.fillStyle='#10131c';g.textAlign='left';g.textBaseline='middle';g.fillText(tg,x+1,y+ph-6);} // 부사장부터 모니터링 시스템이 업무·딴짓을 구분
      if(q.st==='slack'){const hot=wTell(),v=wVal(q),hotRm=CEO()&&!S.phase&&Ws.room===ceoHotRoom()?1:0,lb=CEO()?'+'+(Math.round(CFG.cCatch*1.5)+hotRm)+'%':'+'+v;g.font=F(900,22);g.textAlign='center';g.textBaseline='middle';g.lineWidth=6;g.strokeStyle='rgba(12,16,34,.85)';g.strokeText(lb,q.x,y-22);g.fillStyle=CEO()?'#7dffb0':hot?'#ffb347':'#ffe066';g.fillText(lb,q.x,y-22);}}});
  Ws.seats.forEach((q,i)=>{if(S.freeze>0)return;const on=q.st!=='work'; // 말풍선·선택 표시는 모든 딴짓 창 위에 그려 가려지지 않게
    if(q.sayT>0){g.font=F(900,18);const tw=g.measureText(q.say).width+24,bx=clamp(q.x-tw/2,10,W-tw-10),by=q.y-46;g.fillStyle='rgba(12,16,34,.6)';rr(bx-3,by-3,tw+6,40,12);g.fill();g.fillStyle='#fff';rr(bx,by,tw,34,10);g.fill();g.fillStyle='#222';g.textAlign='center';g.textBaseline='middle';g.fillText(q.say,bx+tw/2,by+17);}
    if(i===Ws.cur&&!TOUCH&&S.kb){g.font=F(900,24);g.textAlign='center';g.textBaseline='middle';g.lineWidth=5;g.strokeStyle='rgba(12,16,34,.85)';const cy=q.y-(on?ph+60:q.sayT>0?66:16)+Math.round(Math.sin(t*6)*3);g.strokeText('▼',q.x,cy);g.fillStyle='#ffd54a';g.fillText('▼',q.x,cy);}});
}
function drawEmpScreen(q,x,y,pw,ph,t,off){ // 부장 이후 직원 화면: PC 모니터/폰 베젤 + 살아 움직이는 미니 앱
  const app=q.app||(q.st==='slack'?(off?'drama':'short'):'xlsx'),seed=q.seed||0;
  g.fillStyle='#10131c';rr(x-6,y-6,pw+12,ph+12,off?8:12);g.fill();
  const bh=off?16:12,sx=off?x:x+2,sy=y+bh,sw=off?pw:pw-4,sh=ph-bh-(off?0:4);
  if(off){g.fillStyle='#1e2433';g.fillRect(x,y,pw,bh);['#ff5f56','#ffbd2e','#27c93f'].forEach((c,j)=>{g.fillStyle=c;circ(x+10+j*11,y+8,3);});
    g.font=F(700,10);g.fillStyle='#9aa3b5';g.textAlign='right';g.textBaseline='middle';g.fillText(q.st==='slack'?(T('skName')[app]||T('phApp')[app]||app):app.toUpperCase(),x+pw-6,y+8,pw-46);}
  else{g.fillStyle='#262c3a';rr(x+pw/2-12,y+3,24,5,2);g.fill();}
  g.save();g.beginPath();g.rect(sx,sy,sw,sh);g.clip();g.fillStyle='#0d111a';g.fillRect(sx,sy,sw,sh);
  if(app==='game'){const bg=spr('scr_game_bg'),hr=spr('scr_game_hero'),mb=spr('scr_game_mob');if(bg){const sp=(t*45)%sw;g.drawImage(bg,sx-sp,sy,sw,sh);g.drawImage(bg,sx+sw-sp,sy,sw,sh);}const j=Math.max(0,Math.sin(t*6))*14;if(hr)g.drawImage(hr,sx+sw*.18,sy+sh-30-j,22,22);if(mb)g.drawImage(mb,sx+sw*.72-((t*35)%sw*.4),sy+sh-24,16,16);}
  else if(app==='drama'){const im=spr((seed%3)?'scr_drama'+(seed%3):'scr_drama');if(im)g.drawImage(im,sx,sy,sw,sh);if(seed%3===0){g.fillStyle='rgba(200,225,255,.5)';for(let j=0;j<8;j++)g.fillRect(sx+((j*27+t*60)%sw),sy+((j*19+t*110)%sh),2,5);}g.fillStyle='rgba(0,0,0,.6)';g.fillRect(sx,sy+sh-16,sw,16);g.fillStyle='#fff';g.font=F(700,10);g.textAlign='center';g.textBaseline='middle';g.fillText('♥ …',sx+sw/2,sy+sh-8);g.fillStyle='#ff3b5c';g.fillRect(sx,sy+sh-3,sw*((t*.22)%1),3);}
  else if(app==='sports'){const im=spr('scr_soccer');if(im)g.drawImage(im,sx,sy,sw,sh);const bx=sx+sw*(.25+.5*(.5+.5*Math.sin(t*3.2))),by=sy+sh*(.38+.25*Math.cos(t*4.5));g.fillStyle='#fff';circ(bx,by,3.5);g.fillStyle='#e5484d';rr(sx+4,sy+4,36,14,4);g.fill();g.fillStyle='#fff';g.font=F(900,9);g.textAlign='center';g.textBaseline='middle';g.fillText('LIVE',sx+22,sy+11);}
  else if(app==='stock'){g.fillStyle='#10141c';g.fillRect(sx,sy,sw,sh);g.strokeStyle='#1d2433';g.beginPath();g.moveTo(sx,sy+sh/2);g.lineTo(sx+sw,sy+sh/2);g.stroke();for(let j=0;j<12;j++){const v=Math.sin(t*2.4+j*.7+seed)*.35,up=v>=0,bh2=Math.max(4,Math.abs(v)*sh*.7),by2=up?sy+sh/2-bh2:sy+sh/2;g.fillStyle=up?'#ff4d5e':'#3d8bff';g.fillRect(sx+8+j*((sw-16)/12),by2,10,bh2);}}
  else if(app==='shop'){g.fillStyle='#fff3ea';g.fillRect(sx,sy,sw,sh);g.fillStyle='#ff5a1f';g.fillRect(sx,sy,sw,18);for(let j=0;j<3;j++){const im=spr('shop_item'+((j+seed)%6));if(im)g.drawImage(im,sx+10+j*(sw/3),sy+28+(Math.floor(t*4+j)%2?0:-3),36,36);}if(Math.floor(t*4)%2){g.fillStyle='#e5484d';rr(sx+sw-44,sy+sh-18,38,14,4);g.fill();g.fillStyle='#fff';g.font=F(900,9);g.textAlign='center';g.textBaseline='middle';g.fillText('SALE',sx+sw-25,sy+sh-11);}}
  else if(app==='trip'){const im=spr('scr_trip');if(im){const ox=Math.sin(t*.7)*8;g.drawImage(im,sx+ox-8,sy,sw+16,sh);}g.fillStyle='#ffd54a';rr(sx+sw-56,sy+sh-18,50,14,4);g.fill();g.fillStyle='#2a1a00';g.font=F(900,9);g.textAlign='center';g.textBaseline='middle';g.fillText('-45%',sx+sw-31,sy+sh-11);}
  else if(app==='chat'){g.fillStyle='#b2c7d9';g.fillRect(sx,sy,sw,sh);const k=Math.floor(t*1.4)%3;for(let j=0;j<3;j++){const yy=sy+8+j*30,me=j===2;if(!me){const av=spr('av_f'+((j+seed)%3+1));if(av){g.fillStyle='#fff';rr(sx+6,yy,22,22,4);g.fill();g.save();g.beginPath();g.rect(sx+6,yy,22,22);g.clip();const s=22*1.48/av.naturalWidth,oy=av.naturalHeight*s*.05;g.drawImage(av,Math.round(sx+6+11-av.naturalWidth*s/2),Math.round(yy-oy),Math.round(av.naturalWidth*s),Math.round(av.naturalHeight*s));g.restore();}}g.fillStyle=me?'#ffe14a':j===k?'#fff9c4':'#fff';rr(me?sx+sw-96:sx+34,yy+2,88,18,6);g.fill();g.fillStyle='#556';g.fillRect(me?sx+sw-88:sx+42,yy+9,54,4);}}
  else if(app==='short'){const im=spr('scr_short'+[0,1,2,3,5][seed%5]);if(im)g.drawImage(im,sx,sy+(Math.floor(t*7)%2)*2,sw,sh);g.fillStyle='#ff3b6b';g.font=F(900,12);g.textAlign='right';g.textBaseline='bottom';g.fillText('♥',sx+sw-6,sy+sh-6);}
  else if(app==='toon'){const a=spr('scr_toon_new'),b=spr('scr_toon_new2'),oy=-((t*14)%sh);if(a)g.drawImage(a,sx,sy+oy,sw,sh);if(b)g.drawImage(b,sx,sy+oy+sh,sw,sh);g.fillStyle='#fff';rr(sx+6,sy+8,sw-12,16,5);g.fill();g.fillStyle='#222';g.fillRect(sx+12,sy+14,sw-24,4);}
  else if(app==='sns'){g.fillStyle='#fff';g.fillRect(sx,sy,sw,sh);const im=spr('scr_sns'+((seed+Math.floor(t/3))%3));if(im)g.drawImage(im,sx+2,sy+14,sw-4,sw-4);g.fillStyle=Math.floor(t*4)%2?'#ff3b6b':'#e0245e';g.font=F(900,12);g.textAlign='left';g.textBaseline='top';g.fillText('♥',sx+6,sy+sw+14);g.fillStyle='#445';g.fillRect(sx+20,sy+sw+18,sw-26,4);g.fillRect(sx+6,sy+sw+28,sw-14,4);}
  else if(app==='news'){g.fillStyle='#f4f5f8';g.fillRect(sx,sy,sw,sh);g.fillStyle='#2f6fde';g.fillRect(sx,sy,sw,14);for(let j=0;j<4;j++){g.fillStyle='#222';g.fillRect(sx+6,sy+20+j*20,sw-12,5);g.fillStyle='#9aa3b5';g.fillRect(sx+6,sy+28+j*20,sw-22,3);}}
  else{const im=spr('scr_'+app);if(im)g.drawImage(im,sx,sy,sw,sh);const k=Math.floor(t*3)%6;if(app==='xlsx'){g.strokeStyle='#217346';g.lineWidth=2;g.strokeRect(sx+18+(k%3)*36,sy+24+Math.floor(k/3)*18,32,14);}else if(app==='doc'&&Math.floor(t*3)%2){g.fillStyle='#1f3f73';g.fillRect(sx+44+k*8,sy+36,3,12);}else if(app==='ppt'){g.fillStyle='#c8502a';g.fillRect(sx+sw*.65,sy+sh-12-(Math.floor(t*3)%4)*6,10,20);}else{g.fillStyle='rgba(124,77,222,.28)';g.fillRect(sx+16,sy+22+(k%3)*20,sw-24,14);}}
  g.restore();
}
const SUBS=()=>S.ot||S.endless||S.phase||WATCH()?[]:rank()>=2?['snitch']:[]; // 내 부하: 대리부터 박 주임(옆자리 동료는 동기라 부하가 아님). 승진하면 나도 감시하는 쪽이 됨
function subStep(dt){const u=Sub,list=SUBS();u.msg=Math.max(0,u.msg-dt);u.cool=Math.max(0,u.cool-dt);
  u.up+=((u.who==='snitch'||(u.msg>0&&u.sayWho==='snitch')?.78:0)-u.up)*Math.min(1,dt*9); /* 박 주임은 칸막이 위로 슬쩍 올라와 있음 */
  if(!list.length){u.who=null;u.next=Math.max(u.next,4);return;}
  if(u.who){if((u.t-=dt)<=0){u.who=null;u.next=rand(...CFG.subGap);}return;}
  if((u.next-=dt)<=0){if(holdNew()||activeThreats()>=2){u.next=1.5;return;}const w=pick(list);if(w==='snitch'&&(Sn.st!=='idle'||Sn.t<CFG.subLen[1]+.5)){u.next=1.5;return;}u.who=w;u.t=rand(...CFG.subLen)*(rank()>=3?1.3:1)+(w==='snitch'&&fav('snitch')>=3?.6:0);tone(1250,.05,'sine',.05);}}
function subPos(w,l){const p=w==='coworker'?cwPos(l):snPos(l);return{x:w==='coworker'?p.x:p.x-p.r*1.5,y:p.y,r:p.r};}
function catchSub(side){ // 부하 딴짓 잡기(←·→, 얼굴 누르기): 딴짓 중이면 실적, 아니면 헛다리
  const list=SUBS(),w=side==='L'?'coworker':'snitch';if(!list.includes(w)||!S.running||S.paused||S.freeze>0||Sub.cool>0||Hr.st==='ask')return false;
  const l=L(),p=subPos(w,l),fxX=clamp(p.x,150,W-170),fxY=Math.max(74,p.y-p.r*2.1-(TOUCH?42:34)-24);Sub.cool=1;Sub.sayWho=w;Sub.msg=1.7;
  if(Sub.who===w){Sub.who=null;Sub.next=rand(...CFG.subGap);S.score+=subB();S.cat=(S.cat||0)+1;if(S.week)S.week.cat=(S.week.cat||0)+1;if(typeof SAVE!=='undefined'){SAVE.cat=(SAVE.cat||0)+1;if(SAVE.cat>=10)ach('NAERO');}
    SND.near();S.flash=.5;Sub.say=T('subSorry');fx(T('subGot')+' +'+subB(),fxX,fxY,{sz:30,col:'#ffd54a',life:1.4,rise:22,pop:1});}
  else{const pen=Math.min(CFG.subPen,Math.floor(S.score));S.score-=pen;SND.tattle();Sub.say=T('subWrong');fx(pen?'-'+pen:'…',fxX,fxY,{sz:28,col:'#ff5a5f',life:1.2,rise:22,pop:1});}
  return true;}
const subB=()=>Math.round(CFG.subBonus*(rank()>=3?1.5:1));
function drawSubs(l){if(rank()>=3&&Sub.who&&!S.phase&&!S.ot){const w=l.monW-24,x=l.monX+12,y=l.monY+10;g.fillStyle=Math.floor(S.time*4)%2?'rgba(200,30,30,.92)':'rgba(160,20,20,.92)';rr(x,y,w,34,8);g.fill();g.font=F(900,17);g.fillStyle='#fff';g.textAlign='center';g.textBaseline='middle';g.fillText(T('teamMon'),x+w/2,y+17,w-16);} // 과장: 팀 모니터링 화면 // 딴짓 중인 부하 머리 위 'ㅋㅋㅋ'와 잡는 키, 잡힌 뒤 한마디. 얼굴 둘레는 누르는 자리
  S.subR=null;const list=SUBS();if(!list.length)return;S.subR={};
  for(const w of list){const p=subPos(w,l),k=w==='coworker'?'L':'R',baseX=clamp(p.x-95,0,W),baseY=clamp(p.y-105,48,H);let hr={x:baseX,y:baseY,w:Math.min(190,W-baseX),h:Math.min(195,H-baseY)};
    const slack=Sub.who===w,say=Sub.msg>0&&Sub.sayWho===w;
    if(slack||say){const z=TOUCH?1.25:1,tx=say?Sub.say:T('subLol'),key=slack&&!say&&!TOUCH?(k==='L'?'←':'→'):'';g.font=F(900,18*z);const tw=g.measureText(tx).width+24*z+(key?34:0),bh=34*z,bx=clamp(p.x-tw/2,10,W-tw-10),by=p.y-p.r*2.1-bh;
      const mx=Math.max(0,bx-28),my=Math.max(48,by-28),rx=Math.min(W,Math.max(hr.x+hr.w,bx+tw+28)),ry=Math.min(H,Math.max(hr.y+hr.h,by+bh+28));hr={x:Math.min(hr.x,mx),y:Math.min(hr.y,my),w:rx-Math.min(hr.x,mx),h:ry-Math.min(hr.y,my)};
      g.fillStyle='rgba(12,16,34,.6)';rr(bx-3,by-3,tw+6,bh+6,12);g.fill();g.fillStyle=say?'#fff':Math.floor(S.time*5)%2?'#fff3b0':'#ffe066';rr(bx,by,tw,bh,10);g.fill();
      g.fillStyle='#222';g.textAlign='left';g.textBaseline='middle';g.fillText(tx,bx+12*z,by+bh/2);
      if(key){g.fillStyle='#222';rr(bx+tw-36,by+5,30,bh-10,6);g.fill();g.fillStyle='#fff';g.textAlign='center';g.fillText(key,bx+tw-21,by+bh/2);}}
    S.subR[k]=hr;}
}
const lgBoss=w=>{const r=rank();return w==='guest'||w==='son'||(w==='senior'&&r<3)||(w==='snitch'&&r<2)||(w==='manager'&&r<4)||((w==='exec'||w==='boss')&&r<6);}; // 점심에 폰 보는 걸로 경고를 줄 수 있는 사람: 윗사람·거래처·사장 아들(일러바침). 동기·후배·부하는 서운해할 뿐
function lgSoft(w){const lg=LG;S.hold=false;S.both=false;S.holdLock=true;S.holdT=0;S.lockT=2;if(EMB()){S.heat=Math.min(100,(S.heat||0)+12);if(S.week)S.week.heat=S.heat;fx(T('embLunchNo'),W/2,H*.5,{sz:26,col:'#ff8a8d',life:1.4,rise:16,pop:1});} /* 경고는 없어도 폰은 내려놓게 함(들킨 채 점수가 오르지 않게), 횡령 주엔 수상함↑ */if(S.week)S.week.ls=(S.week.ls||0)+1;lg.st='eat';lg.t=rand(...CFG.lgGap);SND.tattle();const x=W*[.25,.5,.75][lg.i]||W/2,ln=T('cLunchSoft'),a=EMB()?T('cLunchE'):w==='coworker'&&rank()>=2?T('cLunchSoftCw'):ln[w]||ln.def; /* 대리부터 동기는 부하: 존댓말 */fx(a[Math.random()*a.length|0].replace(/\{me\}/g,T('meCall')[rank()]),x,H*.2+70,{sz:24,col:'#fff',life:1.8,rise:14,box:1});if(!EMB())fx(T('eatResume'),W/2+240,119,{sz:18,col:'#7dffb0',life:1.8,rise:6,pop:1,box:1});if(!S.lgSoft[w]){S.lgSoft[w]=1;const f0=fav(w),f1=fav(w,-1);if(f1!==f0)fx('♥ -1',x+(lg.i===2?-72:72),H*.2+124,{sz:24,col:'#9aa3b5',life:1.5,rise:8});}return false;} // 같은 사람은 하루 한 번만 호감이 깎임
const lunchWho=()=>rank()>=6?['exec','guest','hr']:rank()>=5?(ousted()?['exec','hr','guest']:['exec','boss','guest']):rank()>=4?[busted()?'son':'manager','exec','guest']:rank()>=3?['coworker',busted()?'son':'manager','snitch']:['coworker','senior','snitch'],slideN=()=>2,meetEnd=()=>{S.time=S.time<40?20:70;}; // 발표가 다 끝나면 회의 끝: 한 시간 뒤로
const busy=()=>Hr.st==='ask'||Hr.st==='ring'||(Hr.st==='walk'&&Hr.x<=W/2+W*CFG.hrZone)||S.msg>0||Sc.st!=='idle'||Sh.st!=='idle'||Wt.st==='tell'||(Wt.st==='in'&&!CEO()&&(S.hold||wSlack()))||(B.st!=='away'&&B.st!=='out'&&B.st!=='wclose'&&B.kind!=='pass'&&B.kind!=='cleaner')||B.pendingReport||Sn.st==='rise'||Sn.st==='peek'||Cw.st==='rise'||Cw.st==='peek'||!!S.embQ||!!S.shredOn; // 마무리할 활성 이벤트가 남았나(퇴장·종료 모션은 기다리지 않음)
const holdNew=()=>!!(S.endPend||S.phWait);
const choiceUp=()=>Hr.st==='ask'||S.msg>0; // 답변 중인 질문·메신저만 대기(업무 카드는 점심·퇴근을 막지 않음)
function tryEnd(){if(!S.endPend)S.endPend=S.clk||.001;if((busy()||choiceUp())&&(S.clk||0)-S.endPend<5)return;S.endPend=0;endDay();} // 목표·시간이 차도 활성 이벤트만 짧게(최대 5초) 마무리하고 끝
const needWork=()=>!WATCH()&&!S.endless,workOk=()=>!needWork()||(S.work||0)>=1; // 수습~과장: 업무도 채워야 퇴근
const MISW=[['rcpt','sum'],['sum','mail','rcpt'],['mul','mail','vat'],['appr','mul','vat']],MISN=[5,5,6,6],misNeed=()=>wkIx()===0&&S.day===1?2:MISN[Math.min(3,rank())]; // 주차별 업무 미션, 하루에 처리할 개수(1주차 첫날 오전·오후 2장)
const MCONF=[3,8,5,6,2,7,0,5,1,5]; // 헷갈리는 계정과목 짝(복리후생비↔접대비 등), cats 순서와 같음
function newMission(){const r=Math.min(3,rank()),ty=pick(MISW[r]),M=T('mis'),n=v=>v.toLocaleString(),hd=((S.week&&S.week.mok)||0)>=8;let q,a,b;
  if(hd&&ty==='sum'){const x=Math.floor(rand(120,980))*10,y=Math.floor(rand(120,980))*10;a=n(x+y);b=n(x+y+pick([-1,1])*pick([10,90,100]));q=M.sumQ.replace('{a}',n(x)).replace('{b}',n(y));}
  else if(hd&&ty==='mul'){const u=Math.floor(rand(105,990))*10,c=Math.floor(rand(4,13));a=n(u*c);b=n(u*c+pick([-1,1])*pick([10,100]));q=M.mulQ.replace('{a}',n(u)).replace('{b}',c);}
  else if(hd&&ty==='rcpt'){const it=pick(M.rcpt);a=it[1];b=M.cats[MCONF[M.cats.indexOf(a)]];q=M.rcptQ.replace('{x}',it[0]);}
  else if(hd&&ty==='vat'){const x=Math.floor(rand(1200,48000))*10;a=n(x/10);b=n(pick([x/10+pick([-1,1])*100,x*11/100]));q=M.vatQ.replace('{a}',n(x));}
  else if(hd&&ty==='appr'){const lim=pick([30,50,100]),v=lim+pick([-10,0,10]),ok=v<=lim;q=M.apprQ.replace('{l}',lim).replace('{x}',pick(M.apprDoc)).replace('{v}',v);a=ok?M.ok:M.no;b=ok?M.no:M.ok;}
  else 
if(ty==='sum'){const x=(Math.floor(rand(3,60))+(r?40:0))*100,y=Math.floor(rand(3,60))*100;a=n(x+y);b=n(x+y+pick([-1,1])*pick([100,200,1000]));q=M.sumQ.replace('{a}',n(x)).replace('{b}',n(y));}
  else if(ty==='mul'){const u=Math.floor(rand(12,90))*100,c=Math.floor(rand(3,13));a=n(u*c);b=n(u*(c+pick([-1,1])));q=M.mulQ.replace('{a}',n(u)).replace('{b}',c);}
  else if(ty==='rcpt'){const it=pick(M.rcpt);a=it[1];b=pick(M.cats.filter(c=>c!==a));q=M.rcptQ.replace('{x}',it[0]);}
  else if(ty==='vat'){const x=Math.floor(rand(12,480))*1000;a=n(x/10);b=n(pick([x/100,x*11/100,x/10+pick([-1,1])*1000]));q=M.vatQ.replace('{a}',n(x));}
  else if(ty==='mail'){const m=pick(M.mail.filter(x=>tOK(x)&&!(busted()&&x[0].includes(T('endWho').manager))));q=m[0];a=m[1];b=m[2];}
  else{const lim=pick([30,50,100]),v=Math.floor(rand(1,16))*10,ok=v<=lim;q=M.apprQ.replace('{l}',lim).replace('{x}',pick(M.apprDoc)).replace('{v}',v);a=ok?M.ok:M.no;b=ok?M.no:M.ok;}
  const sw=Math.random()<.5;return {ty,title:M.t[ty],q,a:sw?[b,a]:[a,b],ok:sw?1:0};}
function misAnswer(i){const m=S.mis;if(!m||!needWork()||!S.running||S.paused||S.freeze>0||S.hold||S.phase)return false;const ok=i===m.ok,l=L(),need=misNeed(),cx=l.monX+l.monW/2,cy=l.monY+l.monH*.44;
  if(ok){if(S.week){S.week.mok=(S.week.mok||0)+1;if(S.week.mok>8&&typeof SAVE!=='undefined'){SAVE.hardN=(SAVE.hardN||0)+1;if(SAVE.hardN>=50)ach('BOOKS');}if(S.week.mok===8)fx(T('misHard'),W/2,150,{sz:30,col:'#ffd54a',life:1.8,rise:10,pop:1});}const w0=S.work;S.work=Math.min(1,S.work+1/need+1e-6);SND.click();tone(990,.08,'triangle',.12);fx(T('mis').okFx+' +'+Math.round(100/need)+'%',cx,cy,{sz:26,col:'#ffd54a',life:1,rise:20,pop:1});if(w0<1&&S.work>=1){SND.up(3);fx(T('workDone'),W/2,108,{sz:30,col:'#ffd54a',life:2,rise:10,pop:1});}}
  else{if(S.week)S.week.mno=(S.week.mno||0)+1;S.work=Math.max(0,S.work-.04);SND.tattle();fx(T('mis').noFx,cx,cy,{sz:26,col:'#ff5a5f',life:1.1,rise:20,pop:1});fx(T('misAns',{a:m.a[m.ok]}),W/2,cy+64,{sz:32,col:'#ffd54a',life:1.1,rise:0,box:1});}
  S.mis=null;S.misT=isD1()?(ok?2.8:2.0):(ok?4.2:3.2);return true;}
function drawMission(l){S.misR=null;const m=S.mis;if(!m||!needWork()||S.phase||S.freeze>0||S.hold||Hr.st==='ask')return;if(!S.misVis){S.misVis=true;S.misShownAt=S.clk||0;}const tm=tmMode(),{monX:x,monY:y,monW:w,monH:h}=l,cw=tm?680:Math.min(w*.88,540),ch=tm?286:Math.min(h*.66,236),cx=tm?clamp(x+w/2-cw/2,24,W-cw-24):x+(w-cw)/2,cy=tm?268:y+h*.17,hb=tm?44:34; // 모니터 위 업무 카드(폰은 크게)
  g.fillStyle='rgba(12,16,34,.5)';rr(cx-4,cy-4,cw+8,ch+8,14);g.fill();g.fillStyle='#fff';rr(cx,cy,cw,ch,12);g.fill();g.strokeStyle='#5a9bff';g.lineWidth=3;rr(cx,cy,cw,ch,12);g.stroke();g.fillStyle='#2f6fde';rr(cx,cy,cw,hb,12);g.fill();g.fillRect(cx,cy+hb-14,cw,14);
  g.textBaseline='middle';g.textAlign='left';g.fillStyle='#fff';g.font=F(900,tm?21:17);g.fillText(m.title,cx+16,cy+hb/2,cw*.6);g.textAlign='right';g.font=F(700,tm?17:14);g.fillText(T('mis').prog.replace('{p}',Math.floor(S.work*100)),cx+cw-16,cy+hb/2);
  g.textAlign='center';g.fillStyle='#1a1d2a';const bh=tm?86:Math.min(44,Math.round(ch*.3)),by=cy+ch-bh-12,mid=(cy+hb+by)/2;g.font=F(900,tm?24:20);let qs=m.q.split(' · ');if(qs.length<2)qs=wrapText(m.q,cw-34).slice(0,2);if(qs.length>1)g.font=F(900,tm?20:16);qs.forEach((s2,i)=>g.fillText(s2,cx+cw/2,mid+(i-(qs.length-1)/2)*(tm?28:20),cw-34)); /* 두 줄이면 작게, 버튼과 안 겹치게 */
  const bw=(cw-42)/2,rdy=popReady(S.misShownAt);S.misR=[];g.save();if(!rdy)g.globalAlpha=.72;m.a.forEach((a,i)=>{const bx=cx+14+i*(bw+14);S.misR.push(tm?{x:bx-6,y:by-14,w:bw+12,h:bh+28}:{x:bx,y:by,w:bw,h:bh});const ez=typeof SAVE!=='undefined'&&SAVE.set.easy&&i===m.ok;g.fillStyle=ez?'#fff3c4':'#eef1f7';rr(bx,by,bw,bh,12);g.fill();g.strokeStyle=ez&&Math.floor(performance.now()/300)%2?'#ffd54a':'#c7cedc';g.lineWidth=ez?4:2;rr(bx,by,bw,bh,12);g.stroke();g.fillStyle='#1a1d2a';g.font=F(900,tm?24:18);g.fillText((tm?'':(i?'→ ':'← '))+a,bx+bw/2,by+bh/2,bw-12);});g.restore();}
const LG={st:'eat',t:4,i:1,ask:false}; // 점심: 같이 먹는 사람의 눈길(eat → tell 흘끔 → look 빤히 / 말 걸기)
function sceneStep(dt){if(S.phase==='meet'&&S.hold)S.mtPh=(S.mtPh||0)+dt; /* 회의 중 폰 본 시간: 회의는 귀로만 뱃지 */if(S.phase==='lunch'){if(LG.st==='eat'&&!Hr.q)S.chatT=(S.chatT||0)+dt;S.eat=Math.min(1,(S.eat||0)+dt/CFG.eatLen*(S.hold?.35:1));if(S.hold){S.lunchPh=true;if(CEO()&&S.corp<100){S.corp=Math.min(100,S.corp+2.2*dt);if((S.ceoPhT=(S.ceoPhT||0)+dt)>=.9){S.ceoPhT=0;fx('+2%',W/2,H*.55,{sz:24,col:'#7dffb0',life:.85,rise:22});}}}} // 폰을 보면 밥이 천천히 줄어듦 // 점심은 구내식당(감시 없음, 마주 앉은 최 대리와 한마디), 회의는 회의실(발표자가 화면을 보다가 돌아봄). 둘 다 폰 딴짓만
  const h=Hr,m=M,snapChat=()=>{const c=S.chatT||0,r=c-Math.floor(c/2.2)*2.2;if(r>.15)S.chatT=Math.ceil((c-1e-6)/2.2)*2.2+1e-4;};
  if(h.st==='ask'){if((h.q.t-=dt)<=0)replyAsk(-1);if(S.phase!=='lunch')return;}
  else if(h.st==='stay'){if((h.t-=dt)<=0){h.st='idle';h.q=null;if(S.phase==='lunch')snapChat();}if(S.phase!=='lunch')return;} // 점심엔 한 사람이 말을 거는 동안에도 나머지는 계속 흘끔거림
  if(S.phase==='lunch'){const cT=S.chatT||0,chatAge=cT-Math.floor(cT/2.2)*2.2;if(S.eat<1&&h.st==='idle'&&LG.st==='eat'&&S.scAsk<2&&S.scT>=(S.scAsk?11:5)&&chatAge>=1.65){snapChat();const who=lunchWho(),w=pick(who.filter(x=>x!==S.lastLunch));S.scAsk++;LG.st='tell';LG.t=CFG.lgTell*.85;LG.i=Math.max(0,who.indexOf(w));LG.ask=true;tone(520,.06,'sine',.08);return;} /* 말 걸기 전에도 먼저 흘끔 쳐다보며 예고(방금 뜬 대사 끊김 방지) */if(S.eat<1||LG.st!=='eat'){const lg=LG,me=()=>{const w=lunchWho()[lg.i];if(!EMB()&&w==='coworker'&&fav('coworker')>=3){lg.st='eat';lg.t=rand(...CFG.lgGap);SND.near();const x=W*[.25,.5,.75][lg.i]||W/2;fx(T('cwLunchPass'),x,H*.2+70,{sz:22,col:'#7dffb0',life:1.8,rise:14,box:1});return false;}if(!EMB()&&w==='snitch'&&fav('snitch')>=3){lg.st='eat';lg.t=rand(...CFG.lgGap);S.hold=false;S.both=false;S.holdLock=true;S.holdT=0;S.lockT=1.2;SND.near();const x=W*[.25,.5,.75][lg.i]||W/2;fx(T('snLunchPass'),x,H*.2+70,{sz:22,col:'#ffe066',life:1.8,rise:14,box:1});return false;}if(!lgBoss(w))return lgSoft(w);if(CEO()){S.hold=false;S.both=false;S.holdLock=true;S.holdT=0;S.lockT=2;lg.st='eat';lg.t=rand(...CFG.lgGap);SND.tattle();S.corp=Math.max(1,S.corp-4);const x=W*[.25,.5,.75][lg.i]||W/2,gl=T('cLunch')[w]||T('cLunch').def;fx(gl[Math.random()*gl.length|0],x,H*.2+70,{sz:24,col:'#fff',life:1.8,rise:14,box:1});fx('-4%',x,H*.2+110,{sz:24,col:'#ff6b6b',life:1.4,rise:20});return false;}S.lunchBy=w;return caught('lunch');};lg.t-=dt; /* 눈길: 흘끔(예고) 뒤 빤히 볼 때 폰을 보고 있으면 걸림 */
    if(lg.st==='eat'){if(S.eat<1&&lg.t<=0&&!h.q&&h.st==='idle'&&chatAge>=(S.hold?.6:1.4)){if(!h.q)snapChat();lg.st='tell';lg.t=CFG.lgTell;lg.ask=false;{const ai=h.q?lunchWho().indexOf(h.who):-1;do lg.i=Math.floor(Math.random()*3);while(lg.i===ai);} /* 말 거는 사람 말고 */lg.held=S.hold;lg.mult=combo();tone(520,.06,'sine',.08);}}
    else if(lg.st==='tell'){if(lg.t<=0){if(lg.ask){lg.ask=false;lg.st='eat';lg.t=rand(...CFG.lgGap);h.who=lunchWho()[lg.i];S.lastLunch=h.who;ask();return;}lg.st='look';lg.t=rand(1.1,1.7);if(S.hold)return me();if(lg.held)nearMiss(lg.mult);}}
    else{if(S.hold)return me();if(lg.t<=0){snapChat();lg.st='eat';lg.t=rand(...CFG.lgGap);}}}
    if(S.eat>=1){if(!S.lunchDone){S.lunchDone=1;if(!S.lunchPh&&typeof SAVE!=='undefined'){SAVE.lunchN=(SAVE.lunchN||0)+1;if(SAVE.lunchN>=10)ach('LUNCH');}}if(h.st==='idle'&&LG.st==='eat')S.time=40;}return;} // 팀 점심: 폰을 내려놓아야 밥을 먹음. 식판을 비우면 13시 // 팀 점심: 담소 중에 누가 나한테 말을 걺
  if(S.meetDone){if(h.st==='idle')meetEnd();return;}
  m.t-=dt;
  if(m.st==='back'){if(m.t<=0){m.st='turn';m.t=turnT()+(rank()===3?.38:.6)+(S.mode==='phone'?.25:0);if(S.hold)vib(60);m.held=S.hold;m.mult=combo();SND.cough();tempt();fx(evNow()?wkT().ev.tell:T('sTurn'),W*.36,H*.2,{sz:26,col:'#ffe9a8',life:1.2,rise:8});}}
  else if(m.st==='turn'){if(m.t<=0){m.st='front';m.t=rand(1.2,2.2);if(S.hold)return caught('meet');if(m.held)nearMiss(m.mult);if(!S.scAsk&&Math.random()<.6){S.scAsk=1;h.who=evNow()||rank()>=2?M.who:busted()?'senior':'manager';ask();}}} /* 앉아 있던 윗사람이 의견을 물음 */
  else{if(S.hold)return caught('meet');if(m.t<=0){m.st='back';m.t=rank()===3?rand(1.8,3.3):rand(2.2,4.2);if(++S.slides>=slideN()){S.meetDone=1;if(h.st==='idle')meetEnd();}}}
}
function bossStep(dt){
  B.t-=dt;
  const walking=B.st==='in'||B.st==='rush'||B.st==='fakeback'||B.st==='out';
  if(walking&&B.kind!=='sneak'&&(B.stepT-=dt)<=0){
    const cl=B.who==='cleaner',sn=B.who==='son';
    B.stepT=B.st==='rush'||B.kind==='report'?.22:cl?.3:sn?.7:.5;cl?SND.shuffle(B.d):sn?SND.whistle(B.d):SND.step(B.d);
    fx(cl?T('sShuffle'):sn?T('sWhistle'):T('sStep'),L().mirX+rand(0,90),tmMode()?L().mirY-20:L().mirY-rand(18,48), /* 백미러 위: 화면공유·업무카드·엄지에 안 가리게 */{sz:TOUCH?26+14*B.d:14+20*B.d,col:`rgba(255,255,255,${TOUCH?.75+.25*B.d:.35+.65*B.d})`,life:.6,rise:10}); /* 폰: 소리 끄고 해도 보이게 */
  }
  if(walking&&B.d>.35&&B.kind!=='sneak'&&B.kind!=='pass'&&B.who!=='cleaner'&&(B.beatT=(B.beatT||0)-dt)<=0){B.beatT=.95-.5*B.d;SND.beat(B.d);}
  switch(B.st){
    case 'away':if(!S.safeT&&B.pendingReport){B.pendingReport=false;startEvent('report');break;}if(B.t<=0&&!S.safeT&&!holdNew()&&S.msg<=0&&!lunch()&&(Hr.st==='idle'||Hr.who==='hr')){if(!S.ot&&!S.endless&&activeThreats()>=2){B.t=rand(1.5,2.4);break;}startEvent();}break;
    case 'door':if(B.t<=0)B.st='in';break;
    case 'in':case 'rush':case 'fakeback':{
      const dir=B.st==='fakeback'?-1:1;
      const sp=(B.st==='rush'||B.kind==='report'?2.6:B.kind==='sneak'?1.5:B.kind==='son'?1.8:1)/CFG.approach*(B.wet?.6:1)*(B.cwSlow?.75:1)*(assist()?.8:1); /* 젖은 바닥에선 천천히 */
      B.d=clamp(B.d+dir*sp*dt,0,1);
      if(B.kind==='pass'){if(B.d>=1){flip();B.d=0;B.wet=false;B.st='away';B.t=gap();}break;} /* 서지 않고 반대쪽으로 지나감 */
      if(dir>0&&!B.coughed&&!S.ot&&B.d>=CFG.coughAt){B.coughed=true;}
      if(B.kind==='cleaner'&&B.d>=.55){B.st='mop';B.t=1.4;B.stepT=0;} /* 복도를 닦고 돌아감: 왜 왔다 가는지 보이게 */
      else if(B.kind==='fake'&&B.st==='in'&&B.d>=.5){B.st='pause';B.t=.6;}
      else if(B.st==='fakeback'&&B.t<=0)B.st='rush';
      else if(dir>0&&B.d>=1){B.st='turn';B.t=turnT()+(wkIx()===0&&S.day===1&&!S.firstWatchDone?.9:0);warnStart();}
    }break;
    case 'pause':if(B.t<=0){B.st='fakeback';B.t=.9;}break;
    case 'mop':if((B.stepT-=dt)<=0){B.stepT=.35;SND.shuffle(.5);const l=L();fx(T('sMop'),l.mirX+l.mirW+rand(34,60),l.mirY+l.mirH*rand(.35,.75),{sz:24,col:'#fff',life:.7,rise:10,pop:1});} /* 거울 바로 옆에 떠서 누가 내는 소리인지 보이게 */if(B.t<=0){B.st='out';S.wet=1;const l=L();fx(T('sWet'),l.mirX+l.mirW*.5,l.mirY+l.mirH+16,{sz:18,col:'#ffe066',life:1.6});}break; /* 닦고 간 바닥: 다음에 오는 사람은 천천히 걸음 */
    case 'turn':if(isD1()&&!S.firstWatchDone&&!S.hold&&B.t>.45)B.t=.45;if(B.t<=0){B.st='watch';B.t=(isD1()&&!S.firstWatchDone)?.55:rand(...CFG.watch);watchStart();}break;
    case 'watch':if(sees('boss')){caught();break;}if(B.t<=0){B.st='out';if(!S.firstWatchDone){S.firstWatchDone=true;if(wkIx()===0&&S.day===1){SND.near();SND.up(5);const l=L();S.score+=150;S.chance=Math.max(S.chance||0,4.2);S.firstDodgeAt=S.clk||0;S.flash=.9;S.shake=Math.max(S.shake,.18);S.slow=Math.max(S.slow,.45);burstFx(W/2,l.monY+l.monH*.35,'#ffd54a',18);S.misT=2.2;fx(T('firstSafe'),W/2,l.monY+l.monH*.34,{sz:26,col:'#7dffb0',life:1.8,rise:10,pop:1,box:1});fx('+150 · '+T('tip'),W/2,l.monY+l.monH*.62,{sz:30,col:'#ffd54a',life:2.0,rise:14,pop:1,box:1});}}}break;
    case 'out':if(B.cross==null)B.cross=B.d>=.99; /* 내 뒤까지 왔다 가면 반대쪽으로 지나가고, 중간에 돌아서면 온 길로 */B.d-=dt/(CFG.approach*.8);if(B.d<=0){B.d=0;if(B.cross)flip();B.wet=false;B.st='away';B.t=gap();}break;
    case 'blinds':if(B.t<=0){B.st='wwatch';B.t=rand(...CFG.watch)*.8;watchStart();}break;
    case 'wwatch':if(sees('window')){caught('window');break;}if(B.t<=0){B.st='wclose';B.t=.4;}break;
    case 'wclose':if(B.t<=0){B.st='away';B.t=gap();}break;
  }
}
function stockTick(){ // 주식: 0.25초마다 값이 움직이고, 처음 값 대비 비율이 점수 배수(×0.5~×2)
  S.stkT=.25;const a=S.stk,v=a[a.length-1]*Math.exp(rand(-.07,.072));a.push(clamp(v,50,200));if(a.length>48)a.shift();S.stockMul=clamp(a[a.length-1]/100,.5,2);}
function stockReset(){S.stk=[100];for(let i=0;i<40;i++)S.stk.unshift(clamp(S.stk[0]*Math.exp(rand(-.07,.07)),50,200));const k=100/S.stk[S.stk.length-1];S.stk=S.stk.map(v=>v*k);S.stockMul=1;S.stkT=.25;}
function startOT(){
  Object.assign(S,{ot:true,running:true,hold:false,holdLock:false,holdT:0,chance:0,safeT:0,ph:0,msg:0,msgR:0,at:{},wet:0}); // 18시 직전에 온 메신저가 밤까지 남지 않게
  Object.assign(B,{st:'away',t:3,d:0,pendingReport:false});Object.assign(Sn,{st:'idle',up:0});Object.assign(Hr,{st:'idle',t:rand(9,14),x:-99,on:false,q:null,who:'senior'});S.phase='';$('ov').hidden=true;
  Object.assign(Cam,{ph:Math.PI/2,on:false,warn:false,held:false});Object.assign(Cam2,{ph:Math.PI*1.5,on:false,warn:false,held:false}); // 야근 시작 땐 카메라가 가장 먼 곳에서 출발 (하루 90초·주기 24초가 맞물려 18시 정각에 정확히 내 자리를 비추던 함정)
}
// ---------- 입력 ----------
function press(mode){ac();if(S.brief){if(S.brief.t>.45)S.brief=null;return;}if(CEO()&&S.phase!=='lunch'){wCatch(Ws.cur);return;} /* 사장: 스페이스 = 고른 자리 잡기 */if(!S.running||S.paused||S.freeze>0||S.holdLock||S.lockT>0||Hr.st==='ask')return;mode=mode==='phone'||S.phase?'phone':'mon';if(S.hold&&(S.both||mode===S.mode))return;const join=S.hold&&!WATCH(); /* 부장부터는 폰·골프 둘 중 하나만 */ /* 한쪽을 누른 채 다른 쪽도 누르면 양손 딴짓 */if(mode==='phone'){if(S.dmFresh&&!S.endless&&!EMB()){S.pk='dm';S.dmFresh=false;}else if(!(S.lastMode==='phone'&&S.clk-(S.relAt||-99)<10))S.pk=pick(phoneApps());}
  const wasD1Wait=S.d1Wait;if(wasD1Wait)S.d1Wait=false;
  if(S.day===1&&!S.firstDone&&B.st==='away')B.t=Math.min(B.t,wasD1Wait?1.8:2.2);/* 첫날 첫 사장님은 처음 누르고 ~1.8초 뒤 */if(mode==='mon'&&(wasD1Wait||!(S.sk&&S.lastMode==='mon'&&S.clk-(S.relAt||-99)<10))){S.sk=wasD1Wait?'drama':S.skFirst||pick(skList().filter(k=>k!==S.sk));S.skFirst=null;if(S.sk==='stock')stockReset();} /* 첫날 첫 입력은 무조건 드라마, 그 외엔 새로 열린 딴짓 우선 */
  if(join){S.both=true;S.mode='mon';SND.up(3);const l=L();fx(T('both'),W/2,l.monY+l.monH*.5,{sz:36,col:'#ffd54a',life:1,rise:26,pop:1});}else{S.mode=mode;S.hold=true;S.holdScore0=S.score;vib(10,'tick');}if(!S.hinted){S.hinted=true;$('hint').hidden=true;}}
function release(){clearMisTap();if(S.hold){if(isD1()&&!S.phase&&!WATCH()&&!S.endless&&(S.holdPopN||0)<3){const gained=Math.floor(S.score)-Math.floor(S.holdScore0||0);if(gained>=1){S.holdPopN=(S.holdPopN||0)+1;const l=L();fx(T('slackGain',{n:num(gained)}),l.monX+l.monW*.5,l.monY+l.monH*.48,{sz:26,col:'#ffd54a',life:1.05,rise:24,pop:1,box:1});}}S.relAt=S.clk;S.lastMode=S.mode;if(S.mode==='mon'){S.wk=pick(WK.filter(k=>k!==S.wk));S.wkN++;}}S.hold=false;S.both=false;S.holdLock=false;} // 모니터 딴짓에서 돌아올 땐 다른 업무 창을 띄움
function drop(mode){if(!S.hold)return;if(!S.both){if(S.mode===mode)release();return;}S.both=false;if(mode==='mon'){S.mode='phone';S.wk=pick(WK.filter(k=>k!==S.wk));S.wkN++;}} // 양손 딴짓에서 한 손만 뗌
const inR=(r,e)=>r&&e.offsetX>=r.x&&e.offsetX<=r.x+r.w&&e.offsetY>=r.y&&e.offsetY<=r.y+r.h;
const monDanger=()=>B.st==='watch'||(B.st==='turn'&&B.t<.35)||Sn.st==='peek'||Cw.st==='peek'||Sh.st==='share'||(Sc.st==='scan'&&Sc.kind==='pc')||Hr.on||Cam.on||(cam2On()&&Cam2.on);
var MIS_TAP=null;function clearMisTap(){if(MIS_TAP){clearTimeout(MIS_TAP.tm);MIS_TAP=null;}}
function armMisTap(e,i){clearMisTap();const pid=e.pointerId,m=S.mis;MIS_TAP={id:pid,i,mis:m,t0:performance.now(),tm:setTimeout(()=>{if(!MIS_TAP||MIS_TAP.id!==pid)return;MIS_TAP=null;if(!S.running||S.paused||S.freeze>0||S.phase||Hr.st==='ask'||monDanger())return;PTR[pid]='mon';press('mon');},240)};}
cv.addEventListener('pointerdown',e=>{e.preventDefault();S.kb=false;if(S.brief){press('mon');return;} /* 주 첫날 안내판: 뒤 단추가 눌리지 않게 */const r=S.msgRect; // 메신저 알림을 누르면 답장
  if(e.button===0&&S.msg>0&&r&&e.offsetX>=r.x&&e.offsetX<=r.x+r.w&&e.offsetY>=r.y&&e.offsetY<=r.y+r.h){replyMsg();return;}
  if(e.button===0&&Hr.st==='ring'&&inR(S.telRect,e)){pickUp();return;}
  if(e.button===0&&S.shredOn&&inR(S.shredR,e)){embShred();return;}
  if(e.button===0&&EMB()&&S.embQ&&S.embR){for(let i=0;i<2;i++)if(inR(S.embR[i],e)){if(!popReady(S.embQ.shownAt))return;embPick(i);return;}}
  if(e.button===0&&S.subR&&!S.phase&&!S.ot){for(const k of['L','R'])if(inR(S.subR[k],e)){catchSub(k);return;}} // 부하 얼굴을 누르면 잡기 // 울리는 전화기를 누르면 받음
  if(e.button===0&&S.misR&&!S.hold){const i=S.misR.findIndex(r=>inR(r,e));if(i>=0){if(!popReady(S.misShownAt))return;if(e.pointerType==='touch'){armMisTap(e,i);return;}if(misAnswer(i)!==false)return;}} // 업무 카드 답(터치는 탭/홀드 분리)
  if(e.button===0&&S.qRects){const i=S.qRects.findIndex(q=>inR(q,e));if(i>=0){if(!popReady(Hr.q&&Hr.q.shownAt))return;if(replyAsk(i)!==false)return;}} // 대답 누르기
  if(CEO()&&e.button===0&&S.ccQ&&Ws.room===0&&!S.phase){const r=S.ccQ.find(r=>inR(r,e));if(r){ceoRemote(r.k,r.i);return;}} // CCTV 속 사람 원격 잡기
  if(CEO()&&e.button===0&&S.ccR&&Ws.room===0&&!S.phase){const r=S.ccR.find(r=>inR(r,e));if(r){if(r.act==='pa')ceoPA(r.k);else ceoSpy(r.k);return;}} // CCTV 버튼
  if(CEO()&&e.button===0&&S.roomR&&!S.phase){for(const d of[-1,1])if(inR(S.roomR[d],e)){wMove(d);return;}}
  if(WATCH()&&e.button===0&&S.phase!=='lunch'&&S.wRects){const i=S.wRects.findIndex(q=>q&&inR(q,e));if(i>=0){wCatch(i);return;}} // 부하 머리 위에 뜬 화면을 누르면 잡기, 그 밖을 누르고 있으면 내 딴짓
  if(e.pointerType==='touch'&&e.button===0){const near=(rs,f,rad=40)=>{let bi=-1,bd=1e9,sd=1e9;(rs||[]).forEach((r,i)=>{if(!r)return;const d=Math.hypot(Math.max(r.x-e.offsetX,0,e.offsetX-r.x-r.w),Math.max(r.y-e.offsetY,0,e.offsetY-r.y-r.h));if(d<bd){sd=bd;bd=d;bi=i;}else if(d<sd)sd=d;});return bi>=0&&bd<=rad&&sd-bd>10&&e.offsetY>=rs[bi].y-14&&f(bi)!==false;}; /* 답 줄 위 글자·두 답 사이 가운데는 무시, 지난 카드 자리는 안 먹음 */if(S.misR&&!S.hold&&popReady(S.misShownAt)&&near(S.misR,i=>(armMisTap(e,i),true),16))return;if(S.qRects&&popReady(Hr.q&&Hr.q.shownAt)&&near(S.qRects,replyAsk))return;if(S.msg>0&&S.msgRect&&near([S.msgRect],()=>replyMsg()))return;} // 폰: 선택지를 살짝 빗겨 눌러도 딴짓이 아니라 그 선택
  if(e.button===0&&Sub.who&&S.subR&&!S.phase&&!S.ot){const sk=Sub.who==='coworker'?'L':'R',sr=S.subR[sk];if(sr&&Math.hypot(Math.max(sr.x-e.offsetX,0,e.offsetX-sr.x-sr.w),Math.max(sr.y-e.offsetY,0,e.offsetY-sr.y-sr.h))<=56){catchSub(sk);return;}} /* 부하 'ㅋㅋㅋ' 근처를 살짝 빗겨 눌러도 딴짓으로 빠지지 않게 */
  if(CEO()&&S.phase!=='lunch')return; /* 사장은 점심 외에 내 딴짓이 없음: 화면·화살표만 누름 */
  if(e.button===0&&S.deskPhoneR&&inR(S.deskPhoneR,e)){try{if(e.pointerType==='touch'&&cv.setPointerCapture)cv.setPointerCapture(e.pointerId);}catch(_){}PTR[e.pointerId]='phone';press('phone');return;}
  try{if(e.pointerType==='touch'&&cv.setPointerCapture)cv.setPointerCapture(e.pointerId);}catch(_){}PTR[e.pointerId]=e.button===2?'phone':'mon';press(e.button===2?'phone':'mon');});
document.addEventListener('pointerdown',e=>{if(e.target===cv)return;const t=e.target;if(t&&t.closest&&t.closest('#ov,#hud,#qaViewBar,button,a,input,select,textarea'))return;if(!S.running||S.paused||S.freeze>0||!$('ov').hidden)return;if(S.brief){e.preventDefault();press('mon');return;}if(CEO()&&S.phase!=='lunch')return;if(e.button!==0&&e.button!==2&&e.pointerType==='mouse')return;e.preventDefault();ac();const md=S.phase?'phone':(e.button===2?'phone':'mon');PTR[e.pointerId]=md;press(md);});
addEventListener('pointermove',e=>{if(e.pointerType!=='mouse'||!S.hold)return;const b=e.buttons&3;if(b===3)press(S.mode==='mon'?'phone':'mon');else if(S.both&&b)drop(b===1?'phone':'mon');}); // 마우스 두 번째 버튼은 누름 신호가 따로 안 와서 움직임 신호로 확인
var PTR={};const ptrUp=e=>{if(MIS_TAP&&MIS_TAP.id===e.pointerId){const mt=MIS_TAP;clearMisTap();if(e.type==='pointerup'&&performance.now()-mt.t0<=260&&S.mis===mt.mis&&!S.hold)misAnswer(mt.i);return;}const m=PTR[e.pointerId];delete PTR[e.pointerId];if(e.pointerType==='touch'&&m&&Object.keys(PTR).length)drop(m);else{for(const k in PTR)delete PTR[k];release();}}; // 두 손 딴짓: 뗀 손가락 쪽만 풀림
addEventListener('pointerup',ptrUp);addEventListener('pointercancel',ptrUp);addEventListener('blur',()=>{for(const k in PTR)delete PTR[k];release();autoPause();});document.addEventListener('visibilitychange',()=>{if(document.hidden){for(const k in PTR)delete PTR[k];release();}});
addEventListener('keydown',e=>{const menu=!$('ov').hidden;
  if(menu&&/^Arrow(Up|Down|Left|Right)$/.test(e.code)&&!(document.activeElement&&document.activeElement.tagName==='INPUT')){e.preventDefault();menuNav(e.code.slice(5));return;} // 메뉴: 방향키로 단추 고르기(날짜 칸은 위아래가 한 주)
  if(e.code==='Space'){if(menu){if(e.repeat)e.preventDefault();return;}e.preventDefault();if(!e.repeat)press('mon');}
  else if((e.code==='ShiftLeft'||e.code==='ShiftRight'||e.code==='KeyE')&&!menu){if(!e.repeat)press('phone');} /* E: 시프트를 오래 누르면 뜨는 윈도우 고정 키 창을 피하는 두 번째 키 */
  else if((e.code==='Enter'||e.code==='NumpadEnter')&&!menu){if(!e.repeat&&!embShred()&&!replyMsg()&&!pickUp()&&WATCH())wCatch(Ws.cur);}
  else if(e.code==='ArrowUp'&&!menu){if(!e.repeat&&WATCH())wCatch(Ws.cur);}
  else if(e.code==='ArrowDown'&&!menu){if(!e.repeat&&CEO()&&Ws.room===0)ceoSpy(Ws.cur);} // 사장실: 고른 부서에 스파이 심기
  else if((e.code==='ArrowLeft'||e.code==='ArrowRight')&&!menu){if(!e.repeat){if(Hr.st==='ask')replyAsk(e.code==='ArrowLeft'?0:1);else if(EMB()&&S.embQ)embPick(e.code==='ArrowLeft'?0:1);else if(WATCH())wSel(e.code==='ArrowLeft'?-1:1);else if(S.mis&&!S.hold&&!Sub.who)misAnswer(e.code==='ArrowLeft'?0:1);else catchSub(e.code==='ArrowLeft'?'L':'R');}}
  else if(e.code==='KeyM'&&!e.repeat){ac();SAVE.set.mute=!SAVE.set.mute;if(MASTER)MASTER.gain.value=(SAVE.set.mute||isOsMuted())?0:SAVE.set.vol;save();}
  else if(e.code==='Tab'&&e.shiftKey){release();autoPause();} // 스팀 오버레이 단축키: 열리는 동안 멈춤
  else if(e.code==='Escape'){e.preventDefault();const b=menu&&$('card').querySelector('[data-act=back]');if(b)b.click();else togglePause();}});
document.addEventListener('visibilitychange',()=>{if(document.hidden){release();autoPause();try{if(BGM&&!BGM.paused)BGM.pause();AC&&AC.state==='running'&&AC.suspend().catch(()=>{});}catch(e){}}else try{wakeAudio(true);}catch(e){}});
addEventListener('keyup',e=>{if(e.code==='Space')drop('mon');else if(e.code==='ShiftLeft'||e.code==='ShiftRight'||e.code==='KeyE')drop('phone');});
addEventListener('contextmenu',e=>e.preventDefault());
// 게임패드: 게임 중엔 A·B·X 누르고 있으면 모니터 딴짓, Y는 메신저 답장, 어깨·트리거는 폰 딴짓, 시작=일시정지. 메뉴에선 방향키로 고르고 A=누르기, B=뒤로.
let padPrev=[],padM=false,padP=false;
function menuNav(dir){const bs=[...$('card').querySelectorAll('button')].filter(e=>e.offsetParent&&!e.disabled),cur=document.activeElement,r=x=>x.getBoundingClientRect(),c=x=>{const q=r(x);return[q.left+q.width/2,q.top+q.height/2];};
  let n=null;if(!bs.includes(cur))n=$('card').querySelector('button.main')||bs[0];else{const [x0,y0]=c(cur),h=dir==='Left'||dir==='Right',sg=dir==='Left'||dir==='Up'?-1:1;let best=1e9;
    for(const b of bs){if(b===cur)continue;const [x,y]=c(b),dp=(h?x-x0:y-y0)*sg,ds=Math.abs(h?y-y0:x-x0);if(dp<=4||ds>dp*(h?.5:3))continue;const sc=dp+ds*3;if(sc<best){best=sc;n=b;}}
    if(!n&&!h){const i=bs.indexOf(cur);n=bs[(i+sg+bs.length)%bs.length];}}
  if(n){bs.forEach(e=>e.classList.remove('pad'));n.classList.add('pad');n.focus();}}
function padPoll(){
  const ps=navigator.getGamepads?[...navigator.getGamepads()].filter(Boolean):[];if(!ps.length)return;
  const p=ps[0],b=i=>!!(p.buttons[i]&&p.buttons[i].pressed),ax=i=>p.axes[i]||0;
  const now=[...Array(17)].map((_,i)=>b(i));now[12]=now[12]||ax(1)<-.6;now[13]=now[13]||ax(1)>.6;now[14]=now[14]||ax(0)<-.6;now[15]=now[15]||ax(0)>.6;
  const prev=padPrev,hit=i=>now[i]&&!prev[i];padPrev=now;const menu=!$('ov').hidden;
  if(menu){if(padM||padP){padM=padP=false;release();}
    const bs=[...$('card').querySelectorAll('button')].filter(e=>e.offsetParent),cur=bs.indexOf(document.activeElement);
    const mv=d=>{const n=bs[(Math.max(cur,0)+d+bs.length)%bs.length];if(n){bs.forEach(e=>e.classList.remove('pad'));n.classList.add('pad');n.focus();}};
    if(hit(12)||hit(14))mv(-1);else if(hit(13)||hit(15))mv(1);
    else if(hit(0)){const f=cur>=0?bs[cur]:$('card').querySelector('button.main')||bs[0];if(f)f.click();}
    else if(hit(1)||hit(9)){const k=$('card').querySelector('[data-act=back]')||(S.paused&&$('card').querySelector('[data-act=res]'));if(k)k.click();}
    return;}
  if(hit(9)){togglePause();return;}
  if(hit(3)&&!replyMsg()&&!pickUp()&&WATCH())wCatch(Ws.cur); // Y = 메신저 답장·전화 받기
  if(hit(13)&&CEO()&&Ws.room===0)ceoSpy(Ws.cur); // 방향키 아래 = 스파이
  if(hit(14)||hit(15)){if(Hr.st==='ask')replyAsk(hit(14)?0:1);else if(WATCH())wSel(hit(14)?-1:1);else if(S.mis&&!S.hold&&!Sub.who)misAnswer(hit(14)?0:1);else catchSub(hit(14)?'L':'R');} // 방향키 좌·우 = 묻는 말에 대답, 평소엔 그쪽 부하 잡기
  const hm=[0,1,2].some(i=>now[i]),hp=[4,5,6,7].some(i=>now[i]);
  if(hm&&!padM)press('mon');if(hp&&!padP)press('phone');if(!hm&&padM)drop('mon');if(!hp&&padP)drop('phone');padM=hm;padP=hp;
}

// ---------- 그리기 ----------
function rr(x,y,w,h,r){g.beginPath();g.roundRect?g.roundRect(x,y,w,h,r):g.rect(x,y,w,h);}
function circ(x,y,r){g.beginPath();g.arc(x,y,r,0,Math.PI*2);g.fill();}
// 배경 그림(320x180, 4배로 그림). 칸막이 위로 머리가 올라오도록 앞층(칸막이·책상·모니터)을 따로 만든다.
const IMG={bg:new Image()};let FRONT=null;
IMG.bg.onload=()=>{const c=document.createElement('canvas');c.width=320;c.height=180;const x=c.getContext('2d');x.drawImage(IMG.bg,0,0);
  const d=x.getImageData(0,0,320,180);
  for(let px=0;px<320;px++){const top=px>=99&&px<=231?47:px<40?47+14*px/40:px>285?62-14*(px-285)/35:62; // 모니터 윗변·칸막이 윗변
    for(let y=0;y<Math.floor(top);y++)d.data[(y*320+px)*4+3]=0;}
  x.putImageData(d,0,0);FRONT=c;};
IMG.bg.src='img/office.png';
// 인물 도트 그림: fig_누구_s(앞)/_n(뒤) = 백미러 속 전신, bust_누구 = 창·칸막이·들킴 장면 상반신. 없으면 예전 도형으로 그림.
const SPR={};
const SPR_KEYS=[...new Set(['mirror_bg','scr_xlsx','scr_doc','scr_ppt','scr_mail','scr_drama','scr_drama1','scr_drama2','scr_short0','scr_short1','scr_short2','scr_short3','scr_short4','scr_short5','phone_hands','bust_senior','bust_manager','bust_boss','bust_coworker','bust_snitch','bust_cleaner','bust_hr','bust_son','bust_hero','bust_dir1','bust_cam','fig_hero_s','fig_hero_e','fig_hero_e2','fig_hero_e_hi','fig_hero_e2_hi','fig_hero_cabin','fig_senior_cabin','fig_dir1_s','fig_dir2_s','fig_dir3_s','fig_senior_s','fig_senior_e','fig_senior_n','fig_manager_s','fig_manager_e','fig_manager_n','fig_boss_s','fig_boss_e','fig_boss_n','fig_cleaner_s','fig_cleaner_e','fig_son_s','fig_son_e','fig_son_n','cam_side','desk_phone','wet_sign','sig_foot','sig_door','sig_cough','sig_note','scr_shop','scr_game_bg','scr_game_hero','scr_game_mob','shop_item0','shop_item1','shop_item2','shop_item3','shop_item4','shop_item5','bg_lunch','bg_meet','tray','tray_l','bt_coworker','bt_senior','bt_snitch','bt_manager','bt_son','bt_exec','bt_guest','bt_boss','bt_hr','av_f1','av_f2','av_f3','scr_toon_new','scr_toon_new2','scr_sns0','scr_sns1','scr_sns2','my_mon','mini_plant','mini_calendar','mini_duck','mini_snack','mini_cans','mini_trophy','mini_clock','mini_fan','mini_robot','mini_photo','mini_tumbler','mini_notes','mini_noodle','mini_bear','bg_ceo','bg_ceo_day','bg_rest','putt_anim','bg_mgr_ch','bg_vp_ch','bg_d1_ch','bg_d2_ch','bg_d3_ch','scr_soccer','scr_toon','scr_stock','scr_trip','bust_exec','bust_guest','bg_vp','bg_d1','bg_d2','bg_d3','fig_exec_s','fig_exec_e','fig_exec_n','ach/SECURE','putt','fig_insp_s','fig_insp_e','fig_insp_n','bust_insp','fig_tax_s','fig_tax_e','fig_tax_n','bust_tax','fig_guest_s','fig_guest_e','fig_guest_n','bust_tax_alt','bust_boss_alt','bust_guest_alt','bg_mgr','fig_coworker_s','fig_coworker_e','fig_coworker_n','desk_duck','desk_tumbler','desk_calendar','desk_succ','desk_fan','desk_photo','desk_trophy','desk_snack','desk_robot','desk_clock','desk_humid','desk_cert','desk_plush','desk_piggy','mgr_docs','mgr_pens','mgr_famphoto','mgr_bonsai','mgr_globe','mgr_golf','mgr_coffee','mgr_gift','desk_plate','bg_audit','bg_dir','bg_hall','bg_train','bg_client','bg_board','fig_hr_n','fig_hr_e','fig_hr_s','fig_snitch_n','fig_snitch_e','fig_snitch_s','desk_notes','desk_plant','desk_cans','desk_frame','desk_noodle','desk_bear'])];
const SPR_BOOT=['mirror_bg','scr_xlsx','scr_doc','scr_ppt','scr_mail','scr_drama','scr_drama1','scr_drama2','scr_shop','phone_hands','bust_senior','bust_manager','bust_boss','bust_coworker','bust_snitch','bust_cleaner','bust_hr','bust_son','bust_hero','fig_senior_s','fig_senior_e','fig_senior_n','fig_manager_s','fig_manager_e','fig_manager_n','fig_snitch_n','fig_snitch_e','fig_snitch_s','fig_coworker_n','fig_coworker_e','fig_coworker_s','fig_son_n','fig_son_e','fig_son_s','fig_boss_n','fig_boss_e','fig_boss_s','fig_hr_n','fig_hr_e','fig_hr_s','fig_cleaner_s','fig_cleaner_e','cam_side','bust_cam','wet_sign','sig_foot','sig_door','sig_cough','sig_note','bg_lunch','bg_meet','tray','tray_l'];
function loadSpr(k){if(SPR[k]||typeof Image==='undefined')return SPR[k];const i=new Image();i.src='img/'+k+'.png?v=20261202ze';SPR[k]=i;return i;}
const spr=k=>{const i=SPR[k]||loadSpr(k);return i&&i.naturalWidth?i:null;};
function preloadSprites(done){if(preloadSprites.on)return;preloadSprites.on=1;const rest=SPR_KEYS.filter(k=>!SPR_BOOT.includes(k)&&/^(fig_|bust_|bt_|bg_)/.test(k)),all=SPR_BOOT.concat(rest);let idx=0;const step=()=>{const boot=idx<SPR_BOOT.length,end=Math.min(idx+(boot?8:4),boot?SPR_BOOT.length:all.length);for(;idx<end;idx++)loadSpr(all[idx]);if(boot&&idx>=SPR_BOOT.length&&done){done();done=null;}if(idx<all.length)setTimeout(step,boot?90:150);};setTimeout(step,120);}
const SIL={};function silhouette(k){const im=spr(k);if(!im)return null; // 내 뒤에 선 사람 그림자 = 상반신 그림을 검게
  if(!SIL[k]){const c=document.createElement('canvas');c.width=im.naturalWidth;c.height=im.naturalHeight;const x=c.getContext('2d');
    x.drawImage(im,0,0);x.globalCompositeOperation='source-in';x.fillStyle='#0a0a10';x.fillRect(0,0,c.width,c.height);c.naturalWidth=c.width;c.naturalHeight=c.height;SIL[k]=c;}
  return SIL[k];}
const BT_LEFT={manager:1}; // bt_ 그림 중 기본이 왼쪽을 보는 인물(나머지 8명은 오른쪽)
function lunchFace(k,i,t,spk,nextSpk){const o=spr('bust_'+k),b=spr('bt_'+k),eye=(LG.st!=='eat'&&LG.i===i)||(Hr.q&&Hr.who===k);if(!b||!o||eye||S.freeze>0)return [o,0,1,eye?1:0]; /* 서로 고개를 돌려 수다 → 나를 볼 때만 정면. 가운데(i=1)는 실제 화자 쪽을 바라봄 */const lookL=i===2||(i===1&&(spk===0?true:spk===2?false:spk===1&&nextSpk!=null?nextSpk!==2:!!(Math.floor(t/3.2)%2)));return [b,lookL!==!!BT_LEFT[k],b.naturalHeight/o.naturalHeight,0];}
function lunchDraw(k,i,t,cx,bot,h,spk,nextSpk){const[im,fl,z,eye]=lunchFace(k,i,t,spk,nextSpk);if(!im)return;const by=bot-(eye?6:0);if(fl){g.save();g.translate(cx,0);g.scale(-1,1);sprAt(im,0,by,h*z);g.restore();}else sprAt(im,cx,by,h*z);}
function sprAt(im,cx,bot,h){if(/\/(bust|bt)_/.test(im.src||'')){const k=h/im.naturalHeight;if(k>=1.2)h=im.naturalHeight*Math.max(2,Math.round(k));} /* 흉상은 정수 배(2·3배)로만: 도트가 고르게 */const w=im.naturalWidth*h/im.naturalHeight;g.drawImage(im,Math.round(cx-w/2),Math.round(bot-h),Math.round(w),Math.round(h));}
// 책상 소품: 날이 갈수록 하나씩 늘어남. [그림, 나오기 시작하는 날, 가운데 x, 바닥 y] (배경 도트 320×180 기준, 4배로 그림. 뒤에 놓인 것부터)
const PROPS=[['desk_notes',2,257,126],['desk_photo',13,52,96],['desk_cert',26,303,108],['desk_fan',16,76,64],['desk_humid',22,90,64],['desk_clock',20,242,64],['desk_succ',14,258,64],['desk_trophy',23,274,64],['desk_duck',8,128,49],['desk_robot',19,160,49],
  ['desk_plant',3,240,150],['desk_tumbler',10,224,152],['desk_frame',5,261,151],['desk_bear',7,213,153],['desk_cans',4,76,162],['desk_noodle',6,248,160],['desk_calendar',11,20,168],['desk_snack',17,46,167],['desk_plush',25,230,167],['desk_piggy',27,100,168]];
const PROPS2=[['mgr_docs',29,30,158],['mgr_coffee',44,54,158],['mgr_gift',47,104,160],['mgr_pens',31,128,157],['mgr_famphoto',33,154,158],['mgr_golf',41,192,158],['mgr_globe',38,226,158],['mgr_bonsai',36,300,158]]; // 부장실 책상: 29일차부터 하나씩
const PROPS_CEO=[['mgr_coffee',29,145,125,1.5],['mgr_pens',31,166,125,1.5],['mgr_docs',33,225,125,1.5],['mgr_globe',36,276,121,1.6],['mgr_bonsai',38,248,161,2.0],['mgr_gift',41,262,163,1.8]]; // 사장실 마호가니 책상 빈자리·협탁·레드카펫 기준 (기존 스탠드·서류·퍼팅매트 피함)
function drawDesk(){const d=S.endless?7:dayNo(), /* 주가 바뀌어도 모은 소품은 그대로 */nt=S.endless||S.ot?9:S.time,ceo=EMB(); // nt = 오늘 지난 시간: 그날 새로 온 소품은 아침에 위에서 툭 떨어짐
  for(const[k,from,cx,bot,pz]of(ceo?PROPS_CEO:WATCH()?PROPS2:PROPS)){const im=spr(k);if(!im||d<from)continue;const fresh=from===d&&nt<1.5;if(fresh&&nt<.5)continue;
    const z=pz||(ceo?1.6:4),u=fresh?Math.min(1,(nt-.5)/.35):1,w=Math.round(im.naturalWidth*z),h=Math.round(im.naturalHeight*z),x=Math.round(cx*4-w/2),y=Math.round(bot*4-h)-Math.round(56*(1-u*u)/4)*4;
    g.drawImage(im,x,y,w,h);
    if(fresh&&u>=1){g.save();g.globalCompositeOperation='lighter';g.globalAlpha=Math.max(0,1-(nt-.85)/.6)*.75;g.drawImage(im,x,y,w,h);g.restore();}}} // 내려앉은 뒤 잠깐 하얗게 반짝
const MEETX=.44,MEETY=.6; // 발표자 자리(회의실 그림에 맞춤)
const SEAT={bg_meet:[['senior','e',.32,.71,3.1],['coworker','w',.68,.71,3.1],['manager','e',.20,.93,4.8],['son','w',.80,.93,4.8]],bg_train:[['snitch','n',.15]],bg_client:[['coworker','e',.245,.74,3.2],['guest','w',.755,.74,3.2],['senior','e',.16,.98,4.3],['snitch','w',.84,.98,4.3]],
  bg_board:[['exec','e',.24,.91,3.2],['hr','w',.76,.91,3.2],['manager','e',.172,.99,4.3],['son','w',.828,.99,4.2]],bg_audit:[['manager','n',.18],['senior','n',.33],['snitch','n',.79]],bg_dir:[['coworker','e',.295,.775,3.2],['manager','w',.705,.775,3.2],['boss','e',.255,.88,4.0],['hr','w',.745,.88,4.0]],bg_hall:[['dir1','s',.3625,.764,2.5],['exec','s',.6344,.764,2.5]]}; // 장소마다 같이 앉아 있는 아는 사람: e·w 탁자 옆자리(옆모습 착석, x·발 y·배율), s 무대 단상 정면 착석, n 내 앞줄(뒷모습)
function drawSeats(key){const bg=spr(key),seats=seatList(key);
  if(key==='bg_dir'){const ex=['exec','hr','guest','boss'].filter(w=>w!==M.who&&!(w==='boss'&&ousted())&&!seats.some(q=>q[0]===w));if(ex[0])sitAt(ex[0],'e',W*.326,H*.71,2.55);if(ex[1])sitAt(ex[1],'w',W*.674,H*.71,2.55);} /* 이사회실 뒷줄 2석도 임원·인사팀으로 채움 */
  for(const[who,v,x,y,z]of seats)if(v!=='n')sitAt(who,v,W*x,H*y,z); // 탁자 옆자리는 옆면 착석 포즈로 탁자 뒤
  if(key==='bg_meet'&&bg){g.save();g.beginPath();g.moveTo(W*.375,H*.522);g.lineTo(W*.625,H*.522);g.lineTo(W*1.01,H);g.lineTo(-W*.01,H);g.closePath();g.clip();g.drawImage(bg,0,0,W,H);g.restore();} // 탁자가 앞: 앉은 사람 다리와 발표자 발을 가림
  else if(key==='bg_board'&&bg){g.save();g.beginPath();g.moveTo(W*.372,H*.711);g.lineTo(W*.638,H*.711);g.lineTo(W*.842,H*.895);g.lineTo(W*.842,H);g.lineTo(W*.165,H);g.lineTo(W*.165,H*.895);g.closePath();g.clip();g.drawImage(bg,0,0,W,H);g.restore();} // 임원 회의 탁자도 앉은 사람 다리와 발표자 발을 가림
  else if(key==='bg_client'&&bg){g.save();g.beginPath();g.moveTo(W*.365,H*.668);g.lineTo(W*.635,H*.668);g.lineTo(W*1.02,H);g.lineTo(-W*.02,H);g.closePath();g.clip();g.drawImage(bg,0,0,W,H);g.restore();}
  else if(key==='bg_dir'&&bg){g.save();g.beginPath();g.moveTo(W*.36,H*.582);g.lineTo(W*.64,H*.582);g.lineTo(W*.692,H*.685);g.lineTo(W*.692,H*.738);g.lineTo(W*.645,H*.738);g.lineTo(W*.645,H*.92);g.lineTo(W*.355,H*.92);g.lineTo(W*.355,H*.738);g.lineTo(W*.308,H*.738);g.lineTo(W*.308,H*.685);g.closePath();g.clip();g.drawImage(bg,0,0,W,H);g.restore();} /* 탁자 상판·다리만 덮어 양옆 흰 의자 방석 위 착석 모습이 가려지지 않게 */
  else if(key==='bg_hall'&&bg){g.save();g.beginPath();g.rect(W*.165,H*.661,W*.67,H*.14);g.clip();g.drawImage(bg,0,0,W,H);g.restore();}
  for(const[who,v,x]of seats)if(v==='n'){const fi=spr(`fig_${who}_n`),nh=fi?fi.naturalHeight:71;figAt(who,'n',W*x,H*1.5-nh,8);}} /* 내 바로 앞 사람 뒷모습: 탁자 앞쪽에 표시 */
let CEO_HERO=null;
function ceoHeroSpr(){if(CEO_HERO)return CEO_HERO;const c=document.createElement('canvas');c.width=26;c.height=70;const x=c.getContext('2d');x.imageSmoothingEnabled=false;
  const r=(px,py,pw,ph,col)=>{x.fillStyle=col;x.fillRect(px,py,pw,ph);};
  r(7,0,12,1,'#0f1218');r(5,1,16,2,'#1d2230');r(4,3,18,5,'#1d2230');r(6,2,10,2,'#2d354a');r(8,4,6,2,'#262d40'); // 머리: 정갈한 짙은 머리
  r(4,8,1,7,'#0f1218');r(21,8,1,7,'#0f1218');r(5,8,16,14,'#efc6a0');r(5,8,3,3,'#1d2230');r(18,8,3,2,'#1d2230'); // 얼굴 바탕·앞머리
  r(3,13,2,4,'#dfae86');r(21,13,2,4,'#dfae86');r(6,20,14,2,'#e2b28b');r(8,22,10,2,'#d9a47c');r(10,23,6,3,'#d9a47c'); // 귀·턱·목
  r(7,11,4,1,'#161922');r(15,11,4,1,'#161922');r(8,13,3,2,'#fff');r(15,13,3,2,'#fff');r(9,13,2,2,'#161922');r(15,13,2,2,'#161922'); // 눈썹·눈
  r(12,16,2,1,'#cfa07a');r(10,19,6,1,'#b87c60'); // 코·입
  r(5,25,16,1,'#0f1218');r(3,26,20,20,'#22304c');r(2,27,2,19,'#0f1218');r(22,27,2,19,'#0f1218');r(1,29,2,16,'#22304c');r(23,29,2,16,'#22304c'); // 네이비 정장
  r(1,45,3,4,'#efc6a0');r(22,45,3,4,'#efc6a0'); // 양손
  r(10,25,6,18,'#f4f6fa');r(9,25,2,6,'#182238');r(15,25,2,6,'#182238');r(6,27,3,13,'#2d3f63');r(17,27,3,13,'#2d3f63'); // 셔츠·라펠
  r(11,26,4,2,'#c92a2a');r(12,28,2,13,'#c92a2a');r(12,33,2,1,'#ffd54a');r(5,37,4,1,'#161e30');r(17,37,4,1,'#161e30'); // 붉은 넥타이·금색 타이핀
  r(6,46,14,22,'#1b2336');r(12,50,2,18,'#0f1218');r(5,67,6,3,'#2a1b14');r(15,67,6,3,'#2a1b14'); // 하의·구두
  CEO_HERO=c;return c;}
let CEO_HERO_E=null;
function ceoHeroSideSpr(){if(CEO_HERO_E)return CEO_HERO_E;const c=document.createElement('canvas');c.width=22;c.height=70;const x=c.getContext('2d');x.imageSmoothingEnabled=false;
  const r=(px,py,pw,ph,col)=>{x.fillStyle=col;x.fillRect(px,py,pw,ph);};
  r(6,0,10,1,'#0f1218');r(4,1,13,2,'#1d2230');r(3,3,15,6,'#1d2230');r(5,2,8,2,'#2d354a');r(2,5,3,12,'#1d2230');r(1,7,1,9,'#0f1218'); // 머리·뒷머리(오른쪽 봄)
  r(8,8,10,14,'#efc6a0');r(18,14,2,2,'#efc6a0');r(8,8,4,3,'#1d2230');r(17,9,1,5,'#14161c');r(17,16,1,6,'#14161c'); // 옆얼굴·코·턱선
  r(6,13,2,4,'#dfae86');r(13,11,4,1,'#161922');r(14,13,3,2,'#fff');r(15,13,2,2,'#161922');r(15,19,3,1,'#b87c60');r(8,22,7,3,'#d9a47c'); // 귀·눈·입·목
  r(5,25,11,1,'#0f1218');r(4,26,12,20,'#22304c');r(3,27,1,19,'#0f1218');r(16,27,1,19,'#0f1218');r(14,25,3,9,'#f4f6fa');r(15,27,2,10,'#c92a2a');r(15,32,2,1,'#ffd54a'); // 네이비 정장·셔츠·넥타이
  r(7,28,6,14,'#2d3f63');r(8,42,4,4,'#efc6a0'); // 팔·손(걸어가는 자세)
  r(5,46,11,21,'#1b2336');r(10,54,1,13,'#0f1218');r(4,67,6,3,'#2a1b14');r(12,67,7,3,'#2a1b14'); // 하의·구두
  CEO_HERO_E=c;return c;}
function drawHall(t,bg){ // 주주총회: 무대 단상 3인(사외이사·사장(나)·전무)이 객석(주주들)을 바라보며 대주주 질문에 답함
  const p=Math.max(0,Math.min(100,Math.round(S.corp||0))),fy=H*.764,z=2.5,cxCeo=W*.5;
  g.fillStyle='#7b161b';rr(404,226,472,170,8);g.fill();g.strokeStyle='#e6b84c';g.lineWidth=3;rr(404,226,472,170,8);g.stroke();
  g.textAlign='center';g.textBaseline='middle';g.font=F(900,26);g.fillStyle='#ffd54a';g.fillText(T('agmTitle'),W/2,248,440);
  g.fillStyle='rgba(255,213,74,.38)';g.fillRect(436,268,408,2);
  g.font=F(900,17);g.fillStyle='#fff';g.fillText(T('hudCorp',{p}),W/2,288);
  g.fillStyle='rgba(12,16,34,.75)';rr(480,302,320,12,6);g.fill();g.fillStyle=p>=50?'#58d68d':p>=25?'#ffd54a':'#ff5a5f';rr(480,302,Math.max(6,3.2*p),12,6);g.fill();
  const stageFig=(im,cx,bob)=>{if(!im)return;const iw=im.naturalWidth||im.width,ih=im.naturalHeight||im.height,w=Math.round(iw*z),h=Math.round(ih*z);g.drawImage(im,Math.round(cx-w/2),Math.round(fy+bob-h),w,h);};
  const stageBust=(bk,fk,cx,bob)=>{const bm=spr(bk);if(bm){const th=96,tw=Math.round(bm.naturalWidth*th/bm.naturalHeight);g.drawImage(bm,Math.round(cx-tw/2),Math.round(486+bob-th),tw,th);}else stageFig(spr(fk)||(fk==='fig_hero_s'?ceoHeroSpr():null),cx,bob);};
  const seats=seatList('bg_hall');
  for(const[who,,xf]of seats){const qs=Ws.seats.find(s=>s.who===who),bob=qs&&qs.st==='slack'?5:Math.sin(t*.8+xf*37)>.94?-2:0;stageBust('bust_'+who,`fig_${who}_s`,W*xf,bob);}
  stageBust('bust_hero','fig_hero_s',cxCeo,Math.sin(t*.7)>.92?-2:0);
  if(bg){g.save();g.beginPath();g.rect(W*.165,H*.661,W*.67,H*.14);g.clip();g.drawImage(bg,0,0,W,H);g.restore();}
  g.textAlign='center';g.textBaseline='middle';
  const aud1=[['guest',.08],['insp',.18],['guest',.275],['guest',.725],['tax',.82],['guest',.92]];
  for(const[who,xf]of aud1)figAt(who,'n',W*xf,748,3.0);
  if(M.st==='back')figAt(M.who,'n',W*.355,758,3.2);
  if(bg){g.save();g.beginPath();g.rect(0,648,492,72);g.rect(796,648,484,72);g.clip();g.drawImage(bg,0,0,W,H);g.restore();}
  for(const[who,xf]of[['guest',.135],['guest',.865]])figAt(who,'n',W*xf,816,3.6);
  if(M.st!=='back'){const ax=W*.358;
    if(M.st==='front'){g.fillStyle='#cfd6e6';g.fillRect(ax+37,564,4,148);g.fillStyle='#232836';g.fillRect(ax+25,710,28,5);g.fillStyle='#14161c';rr(ax+31,556,14,10,4);g.fill();g.fillStyle='#ff5a5f';circ(ax+43,561,2.5);}
    figAt(M.who,'e',ax,716,3.0);}
}
function underDesk(){if(S.ph<.02)return;g.fillStyle=`rgba(9,11,20,${.86*Math.min(1,S.ph*1.4)})`;g.fillRect(0,H*.6,W,H*.4);g.fillStyle=`rgba(255,255,255,${.14*S.ph})`;g.fillRect(0,H*.6,W,4);} // 폰은 책상 아래에서: 고개를 숙이면 책상 밑이 보임
function sceneBar(lb,k,col){const big=TOUCH||PHONE_SIM,w=big?380:300,h=big?18:14,x=W/2-w/2,y=big?112:104;g.font=F(900,big?28:18);g.textAlign='center';g.textBaseline='bottom';g.lineWidth=big?6:5;g.strokeStyle='rgba(12,16,34,.85)';g.strokeText(lb,W/2,y-4);g.fillStyle='#fff';g.fillText(lb,W/2,y-4); // 점심·회의가 언제 끝나는지
  if(col){g.fillStyle='rgba(12,16,34,.7)';rr(x-3,y-3,w+6,h+6,8);g.fill();g.fillStyle=col;rr(x,y,Math.max(2,w*k),h,6);g.fill();}}
function drawScene(t){ // 구내식당: 맞은편에 최 대리 / 회의실: 화면 앞 발표자(등 → 옆 → 정면)
  const lu=S.phase==='lunch',ev=evNow(),ex=lu&&rank()>=4,bg=spr(lu?(ex?'bg_rest':'bg_lunch'):ev?ev.bg:'bg_meet');if(bg)g.drawImage(bg,0,0,W,H);else{g.fillStyle='#2a2f3a';g.fillRect(0,0,W,H);}
  if(lu){const who=lunchWho(),xs=ex?[.25,.5,.75]:[.24,.5,.76];let chatLn=null,chatSpk=null,chatNext=null;
    if(LG.st==='eat'&&!Hr.q){const n=Math.floor((S.chatT||0)/2.2),ck=rank()>=6?(EMB()?'e6e':'e6'):rank()>=5?(ousted()?'e5o':'e5'):rank()>=4?(busted()?'e4s':'e4'):rank()>=2?'m':'t',cv0=T('lunchConv')[ck],cv=cv0.filter((_,idx)=>!(ck==='t'&&idx===3&&(busted()||!pmMeet()))&&!(ck==='m'&&(idx===5&&busted()||(idx===1||idx===4)&&rank()===3))&&!(ck==='e4'&&idx===4&&busted())&&!(ck==='e6e'&&((idx===3&&S.day>=5)||(idx===4&&S.day<5)))),o=cv.length?dayNo()%cv.length:0,dropI=rank()===3?1:-1,cl=cv.slice(o).concat(cv.slice(0,o)).flat().filter(l=>l[0]!==dropI);chatLn=cl[n%cl.length];chatSpk=chatLn[0];chatNext=cl[(n+1)%cl.length][0];}
    if(ex){who.forEach((k,i)=>lunchDraw(k,i,t,W*xs[i],H*.64,H*.36,chatSpk,chatNext));if(bg)g.drawImage(bg,0,110,320,70,0,440,W,280);} /* 임원 점심: 상 너머에 앉고, 상과 음식이 몸 앞으로 */else who.forEach((k,i)=>{lunchDraw(k,i,t,W*xs[i],H*.73,H*(i===1?.42:.36),chatSpk,chatNext);{const tl=spr('tray_l');if(tl){const z=.5,w=tl.naturalWidth*4*z,h=tl.naturalHeight*4*z;g.drawImage(tl,Math.round(W*xs[i]-w/2),Math.round(H*(i===1?.726:.77)-h),Math.round(w),Math.round(h));}}}); /* 팀원들 앞에도 식판 */
    if(LG.st!=='eat'&&!Hr.q){const lk=LG.st==='look',lw=lunchWho()[LG.i],tx=T(lk?'lgLook':'lgTell'),big=TOUCH||PHONE_SIM;g.font=F(900,big?34:22);const tw=g.measureText(tx).width+(big?38:28),bh=big?52:38,bx=clamp(W*xs[LG.i]-tw/2,8,W-tw-8),by=Math.max(154,H*.22+(LG.i===1?24:0));g.fillStyle='rgba(12,16,34,.6)';rr(bx-3,by-3,tw+6,bh+6,12);g.fill();g.fillStyle=lk?'#ff6b6b':'#ffd54a';rr(bx,by,tw,bh,10);g.fill();g.fillStyle='#1a1d2a';g.textAlign='center';g.textBaseline='middle';g.fillText(tx,bx+tw/2,by+bh/2);if(lk&&lgBoss(lw)&&!(lw==='snitch'&&fav('snitch')>=3&&!EMB())){g.strokeStyle='rgba(255,48,48,.55)';g.lineWidth=8;g.strokeRect(4,52,W-8,H-56);}}
    else if(chatLn){const i=chatSpk,tx=fixK(chatLn[1]).replace(/\{me\}/g,T('meCall')[rank()]).replace('{news}',(ctx().news||'').replace(/^[^:：]*[:：]\s*/,'')),big=TOUCH||PHONE_SIM;g.font=F(900,big?28:20);const tw=g.measureText(tx).width+(big?34:26),bh=big?46:36,bx=clamp(W*xs[i]-tw/2,8,W-tw-8),by=Math.max(154,H*.22+(i===1?24:0)); // 담소: 돌아가며 한마디
      g.fillStyle='rgba(12,16,34,.55)';rr(bx-3,by-3,tw+6,bh+6,12);g.fill();g.fillStyle='#fff';rr(bx,by,tw,bh,10);g.fill();g.fillStyle='#222';g.textAlign='center';g.textBaseline='middle';g.fillText(tx,bx+tw/2,by+bh/2);}
    underDesk();sceneBar(T(S.hold?'eatCold':'eatLbl'),S.eat||0,S.hold?'#9aa3b5':'#7dffb0');return;}
  const sk=ev?ev.bg:'bg_meet';
  if(sk==='bg_hall')drawHall(t,bg);
  else{bossFig(W*(ev?ev.x:MEETX),H*(ev?ev.y:MEETY),H*(ev&&ev.h||.36),M.st==='back'?'n':M.st==='turn'?'e':'s',M.who);drawSeats(sk);}
  underDesk();sceneBar(T('slideLbl',{a:Math.min(slideN(),(S.slides||0)+1),b:slideN()}));
  if(M.st!=='back'){g.strokeStyle=`rgba(255,48,48,${M.st==='front'?.55:.3})`;g.lineWidth=8;g.strokeRect(4,52,W-8,H-56);}
}
function drawPlate(){const im=spr('desk_plate'),r=rank();if(!im||r<2||S.endless)return;const ceo=EMB(),z=ceo?1.8:4,w=Math.round(im.naturalWidth*z),h=Math.round(im.naturalHeight*z),x=ceo?Math.round(184*4-w/2):Math.round(238-im.naturalWidth/2)*4,y=ceo?Math.round(126*4-h):((WATCH()?161:166)-im.naturalHeight)*4,rn=T('ranks')[r]; // 승진하면 대우가 달라짐: 명패
  g.drawImage(im,x,y,w,h);const tx=x+w*.47,mw=Math.round(w*.62);let ps=Math.min(ceo?13:22,h*.44);g.font=F(900,ps);while(ps>8&&g.measureText(rn).width>mw){ps-=.5;g.font=F(900,ps);}g.fillStyle='#2a2112';g.textAlign='center';g.textBaseline='middle';g.fillText(rn,tx,y+h*.52,mw);}
function drawDeskPhone(t){ // 책상 위 인터랙티브 도트 스마트폰(누르고 있으면 폰 딴짓)
  S.deskPhoneR=null;
  if(S.phase||(CEO()&&!S.phase)||S.ph>.08||S.freeze>0)return;
  const u=4,pw=18*u,ph=23*u,px=1068,py=572;
  S.deskPhoneR={x:1036,y:544,w:236,h:172};
  g.fillStyle='rgba(18,12,24,.34)';g.fillRect(px+u,py+u,pw,ph);
  g.fillStyle='rgba(18,12,24,.18)';g.fillRect(px+u,py+ph,pw,u);
  const winOn=B.st==='blinds'||B.st==='wwatch',hint=Sh.st!=='idle'||(!winOn&&S.hold&&S.mode==='mon'&&!S.both)||(EMB()&&(S.heat||0)>=35);
  if(hint){g.strokeStyle=`rgba(255,213,74,${(.65+.35*Math.sin(t*8)).toFixed(2)})`;g.lineWidth=u;rr(px-u,py-u,pw+u*2,ph+u*2,7);g.stroke();}
  g.fillStyle='#0d0f24';g.fillRect(px,py,pw,ph);
  g.fillStyle='#22283a';g.fillRect(px+u,py+u,pw-u*2,ph-u*2);
  g.fillStyle='#3d4766';g.fillRect(px+u,py+u,pw-u*2,u);g.fillRect(px+u,py+u,u,ph-u*2);
  g.fillStyle='#141826';g.fillRect(px+pw,py+u*5,u,u*4);
  g.fillStyle='#0d0f24';g.fillRect(px+u*6,py+u*2,u*6,u);
  const sx=px+u*2,sy=py+u*3,sw=u*14,sh=u*17;
  g.fillStyle='#162038';g.fillRect(sx,sy,sw,sh);
  g.fillStyle='#1f3054';g.fillRect(sx,sy,sw,u*7);
  g.fillStyle='rgba(255,255,255,.16)';
  g.fillRect(sx+u*2,sy+u*2,u*3,u);g.fillRect(sx+u,sy+u*3,u*3,u);g.fillRect(sx+u*9,sy+u*11,u*3,u);
  g.fillStyle=Math.floor(t*2.4)%2?'#ffd54a':'#5ce1e6';g.fillRect(sx+sw-u*2,sy+u,u,u);
  NOFZ++;try{
    g.font=F(900,15);g.textAlign='center';g.textBaseline='middle';g.fillStyle='#dce8ff';
    g.fillText(clock(),sx+sw/2,sy+u*5,sw-6);
    g.fillStyle='rgba(255,255,255,.26)';g.fillRect(sx+u*2,sy+u*8,sw-u*4,u*2);
    g.fillStyle='rgba(255,255,255,.16)';g.fillRect(sx+u*2,sy+u*11,sw-u*6,u*2);
    g.fillStyle='#6c7da3';g.fillRect(sx+u*4,sy+sh-u*2,sw-u*8,u);
    const lb=T('phoneBtn');
    g.font=F(900,17);g.textAlign='center';g.textBaseline='top';g.lineWidth=4;g.strokeStyle='rgba(14,16,28,.85)';
    g.strokeText(lb,px+pw/2,674);g.fillStyle='#fff4d6';g.fillText(lb,px+pw/2,674);
  }finally{NOFZ--;}
}
function drawTel(t){ // 책상 전화: 울리면 흔들리고 '따르릉'
  S.telRect=null;const im=spr('desk_phone');if(!im)return;const ring=Hr.st==='ring',k=ring&&Math.floor(t*14)%2?4:0,onCeo=EMB()||(CEO()&&Ws.room===0),z=onCeo?1.8:4,w=Math.round(im.naturalWidth*z),h=Math.round(im.naturalHeight*z),x=(onCeo?Math.round(207*4-w/2):Math.round(76-im.naturalWidth/2)*4)+k,y=(onCeo?Math.round(125*4-h):((WATCH()?(CEO()||rank()<5?158:161):152)-im.naturalHeight)*4)-k; // 스탠드와 머그잔 사이, 사장실은 마호가니 책상 위
  g.drawImage(im,x,y,w,h);if(!ring)return;
  S.telRect={x:x-60,y:y-70,w:w+120,h:h+120};const tx=T('ring'),txX=WATCH()?Math.max(310,x+w/2):x+w/2;g.font=F(900,TOUCH?32:24);g.textAlign='center';
  if(onCeo){const ry=y+h+8,tw=g.measureText(tx).width+20,ph=TOUCH?38:30;g.fillStyle='rgba(12,16,34,.84)';rr(txX-tw/2,ry,tw,ph,8);g.fill();g.textBaseline='middle';g.fillStyle=Math.floor(t*6)%2?'#ffe066':'#fff';g.fillText(tx,txX,ry+ph/2);}
  else{g.textBaseline='bottom';g.lineWidth=5;g.strokeStyle='rgba(0,0,0,.6)';g.strokeText(tx,txX,y-10);g.fillStyle=Math.floor(t*6)%2?'#ffe066':'#fff';g.fillText(tx,txX,y-10);}
}
function L(){ // 화면 자리는 배경 그림에 맞춘 값
  const tm=tmMode(),monX=424,monY=216,monW=472,monH=240,mirW=monW*(tm?.42:.26),mirH=mirW*.62;
  return{winX:0,winY:48,winW:272,winH:192,partY:248,monX,monY,monW,monH,mirX:tm?monX+monW+6:monX+monW-mirW*.9,mirY:tm?142:monY-mirH*.85,mirW,mirH};
}
function draw(t){draw0(t);drawSig();if(S.brief&&$('ov').hidden)drawWeekCard(t);}
const SIG={k:null,at:-1e9,dir:null,dirAt:-1e9,col:'#ff9d2e'};for(const[k,ic]of[['step','foot'],['shuffle','foot'],['creak','door'],['cough','cough'],['whistle','note']]){const f=SND[k];if(f)SND[k]=(...a)=>{SIG.k=ic;SIG.at=performance.now();return f(...a);};} // 소리를 끄고도 보이게
function edgeSig(dir,col='#ff9d2e'){SIG.dir=dir;SIG.dirAt=performance.now();SIG.col=col;}
function drawSig(){
  if(S.running&&S.freeze<=0){
    const ea=(performance.now()-SIG.dirAt)/650;
    if(ea>=0&&ea<1&&SIG.dir){
      const k=1-ea,w3=SIG.dir==='T'?[48,28,12]:[56,32,14],al=[.12,.18,.26];
      g.save();g.fillStyle=SIG.col;
      for(let i=0;i<3;i++){g.globalAlpha=al[i]*k;if(SIG.dir==='L')g.fillRect(0,48,w3[i],H-48);else if(SIG.dir==='R')g.fillRect(W-w3[i],48,w3[i],H-48);else g.fillRect(0,48,W,w3[i]);}
      g.restore();
    }
  }
  const a=(performance.now()-SIG.at)/500;if(a>=1||!S.running||S.freeze>0||CEO()||S.phase==='lunch')return;const im=spr('sig_'+SIG.k);if(!im)return;const l=L(),z=TOUCH?3:2,sz=im.naturalWidth*z,x=Math.min(W-sz-8,l.mirX+l.mirW+14),y=Math.max(70,l.mirY); /* 백미러 옆, 위험은 위쪽에 */g.save();g.globalAlpha=Math.max(0,1-a*a);g.fillStyle='rgba(10,14,22,.7)';rr(x-6,y-6,sz+12,sz+12,12);g.fill();g.imageSmoothingEnabled=false;g.drawImage(im,x,y,sz,sz);g.restore();}
function drawWeekCard(t){const b=S.brief,a=Math.min(1,b.t*5),pw=Math.min(W-80,780),fs=TOUCH?27:23,lh=fs*1.5; // 주 첫날 안내판
  g.save();g.globalAlpha=a;g.fillStyle='rgba(8,10,16,.6)';g.fillRect(0,0,W,H);g.font=F(700,fs);
  const rows=b.lines.map(([tx,col])=>({col,r:tx.split(' · ').flatMap(p=>wrapText(p,pw-90))})),n=rows.reduce((k,x)=>k+x.r.length,0),ph=128+n*lh+(rows.length-1)*10+82,px=(W-pw)/2,py=(H-ph)/2+(1-a)*14;
  g.fillStyle='#232833';rr(px,py,pw,ph,20);g.fill();g.strokeStyle='rgba(255,213,74,.85)';g.lineWidth=3;rr(px,py,pw,ph,20);g.stroke();
  g.textAlign='center';g.textBaseline='middle';g.fillStyle='#ffd54a';g.font=F(900,TOUCH?48:44);g.fillText(b.title,W/2,py+62);
  g.fillStyle='rgba(255,255,255,.14)';g.fillRect(px+40,py+106,pw-80,2);
  let y=py+128+lh/2;g.font=F(700,fs);for(const x of rows){g.fillStyle=x.col;for(const r of x.r){g.fillText(r,W/2,y);y+=lh;}y+=10;}
  g.globalAlpha=a*(.8+.2*Math.sin(t*4));g.fillStyle='#ffd54a';g.font=F(900,TOUCH?26:19);g.fillText(T('briefGo'),W/2,py+ph-32);g.restore();}
function draw0(t){
  const l=L();
  S.deskPhoneR=null;
  g.save();if(S.shake>0){const k=S.shake*28;g.translate(rand(-k,k),rand(-k,k));}
  g.imageSmoothingEnabled=false;
  if(WATCH()&&S.phase!=='lunch'){drawWatch(t,l);drawAsk(l);drawFx();if(S.flash>0){g.fillStyle=`rgba(255,255,255,${S.flash*.3})`;g.fillRect(0,0,W,H);}if(S.freeze>0)drawCaught(l,t);g.restore();return;}
  if(S.phase&&!S.ot){drawScene(t);drawPhone(t);drawAsk(l);drawFx();if(S.flash>0){g.fillStyle=`rgba(255,255,255,${S.flash*.3})`;g.fillRect(0,0,W,H);}if(S.freeze>0)drawCaught(l,t);g.restore();return;}
  if(IMG.bg.naturalWidth)g.drawImage(IMG.bg,0,0,W,H);else{g.fillStyle='#23272f';g.fillRect(0,0,W,H);}
  drawWindow(l);
  if(!S.ot){drawCoworker(l);drawSnitch(l);}drawHr(l,t); /* 야근 중에도 말 거는 사람(커피 타 주는 최 대리 등)은 보임 */
  if(FRONT)g.drawImage(FRONT,0,0,W,H);
  drawTel(t);drawDesk();drawPlate();
  const dk=darkLv();if(dk)drawNight(dk);
  g.save();g.beginPath();g.rect(l.monX,l.monY,l.monW,l.monH);g.clip();
  if(S.hold&&S.mode==='mon')drawSlack(l,t);else drawWork(l,t);
  drawMsg(l);
  g.restore();
  if(S.freeze<=0){drawMirror(l,t);drawSnBubble(l);drawCwBubble(l);drawSubs(l);if(S.safeT>0&&!WATCH()&&!S.phase){const tx=T('safeHud',{s:S.safeT.toFixed(1)});g.font=F(900,TOUCH?20:16);const tw=g.measureText(tx).width+22,bx=l.monX+l.monW*.34-tw/2,by=l.monY-40;g.fillStyle='rgba(12,16,34,.82)';rr(bx-2,by-2,tw+4,32,9);g.fill();g.strokeStyle='#7dffb0';g.lineWidth=2;rr(bx,by,tw,28,8);g.stroke();g.fillStyle='#7dffb0';g.textAlign='center';g.textBaseline='middle';g.fillText(tx,bx+tw/2,by+14);}} /* 들킨 순간엔 얼굴과 대사만 */
  drawCam(t);if(cam2On())drawCam(t,Cam2,-1);
  if(Hr.on){g.strokeStyle='rgba(255,48,48,.55)';g.lineWidth=8;g.strokeRect(4,52,W-8,H-56);}
  drawShadow(l,t);
  drawDeskPhone(t);
  drawPhone(t);
  drawShare(l);drawScan(l,t);
  if(!(S.hold&&S.mode==='mon'))drawMission(l);
  drawAsk(l);
  drawFx();
  if(S.d1Wait&&S.running&&!S.paused&&!S.brief&&!S.phase){const tx=T('d1Hold'),p=.75+.25*Math.sin(t*7),tm=TOUCH||(typeof PHONE_SIM!=='undefined'&&!!PHONE_SIM);g.save();g.globalAlpha=p;g.font=F(900,tm?24:22);const tw=g.measureText(tx).width+40,bh=tm?54:48,bx=W/2-tw/2,by=H-(tm?118:96);g.fillStyle='rgba(12,16,34,.9)';rr(bx-4,by-4,tw+8,bh+8,16);g.fill();g.fillStyle='#ffd54a';rr(bx,by,tw,bh,12);g.fill();g.fillStyle='#1a1d2a';g.textAlign='center';g.textBaseline='middle';g.fillText(tx,W/2,by+bh/2);g.restore();}
  if(S.flash>0){g.fillStyle=`rgba(255,255,255,${S.flash*.3})`;g.fillRect(0,0,W,H);}
  if(S.freeze>0)drawCaught(l,t);
  g.restore();
}
// 밤 조명: 사무실 그림 도트 크기(320×180)에서 어둠·불빛을 계산해 4배로 덮음. 경계는 점무늬(바이어 4×4)로 계단지게.
const NIGHT={};
function nightLayers(dk){
  const mk=()=>{const c=document.createElement('canvas');c.width=320;c.height=180;return c;},D=mk(),G=mk(),dx=D.getContext('2d'),gx=G.getContext('2d');
  const di=dx.createImageData(320,180),gi=gx.createImageData(320,180),BY=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5];
  const cl=v=>v<0?0:v>1?1:v,q=(v,x,y)=>Math.min(3,Math.floor(v*3+BY[(y&3)*4+(x&3)]/16))/3; // 빛 세기를 3단계로
  for(let y=0;y<180;y++)for(let x=0;x<320;x++){
    const pool=y>=128?Math.pow(cl(1-(((x-98)/46)**2+((y-150)/17)**2)),.6):0; // 책상 위 스탠드 불빛
    const cone=cl(1-Math.hypot(x-88,y-124)/34)*.75,wall=cl(1-Math.hypot(x-84,y-112)/52)*.35;
    const mon=y<132?0:cl(1-Math.hypot(Math.max(116-x,0,x-214)*1.3,(y-132)*.6)/34)*.6; // 모니터 불빛은 화면 앞쪽 책상·키보드에만
    const lamp=q(Math.max(pool,cone,wall),x,y),lm=q(mon,x,y),L=Math.max(lamp,lm),i=(y*320+x)*4;
    di.data[i]=6;di.data[i+1]=10;di.data[i+2]=26;di.data[i+3]=255*dk*(1-L*.85);
    const wa=lamp>=lm;gi.data[i]=wa?255:110;gi.data[i+1]=wa?178:160;gi.data[i+2]=wa?96:255;gi.data[i+3]=255*(wa?lamp*.2:lm*.14);}
  for(let k=0;k<=23;k++){const x=Math.round(71+k),y=Math.round(122-k*13/23),i=(y*320+x)*4;gi.data[i]=255;gi.data[i+1]=236;gi.data[i+2]=170;gi.data[i+3]=240;} // 스탠드 갓 안쪽 전구 테두리
  dx.putImageData(di,0,0);gx.putImageData(gi,0,0);return{D,G};}
function drawNight(dk){
  const n=NIGHT[dk]||(NIGHT[dk]=nightLayers(dk));g.drawImage(n.D,0,0,W,H);
  g.save();g.globalCompositeOperation='lighter';g.drawImage(n.G,0,0,W,H);g.restore();}
function bust(cx,bot,s,mode,who){ // 사장님·부장님 상반신
  {const im=(mode==='angry'&&EMB()&&spr('bust_'+who+'_alt'))||spr('bust_'+(who||'boss'));if(im){sprAt(im,cx,bot,s*.95);return;}} /* 횡령 주에 들키면 놀란·굳은 얼굴 */
  const mg=who==='manager';
  g.fillStyle=mg?'#5b6270':who==='son'?'#e0a030':who==='hr'?'#3d6b4f':'#2b2f3a';rr(cx-s*.45,bot-s*.42,s*.9,s*.5,s*.18);g.fill();
  g.fillStyle='#f4f4f4';g.beginPath();g.moveTo(cx-s*.1,bot-s*.42);g.lineTo(cx+s*.1,bot-s*.42);g.lineTo(cx,bot-s*.2);g.fill();
  g.fillStyle='#c92a2a';g.beginPath();g.moveTo(cx-s*.035,bot-s*.4);g.lineTo(cx+s*.035,bot-s*.4);g.lineTo(cx,bot-s*.12);g.fill();
  const hy=bot-s*.62,hr=s*.22;
  g.fillStyle='#efc6a0';circ(cx,hy,hr);
  g.fillStyle='#2a2a2a';
  if(mg){circ(cx-hr*.95,hy,hr*.25);circ(cx+hr*.95,hy,hr*.25);g.beginPath();g.ellipse(cx,hy+hr*.4,hr*.36,hr*.11,0,0,Math.PI*2);g.fill();}
  else{g.beginPath();g.arc(cx,hy-hr*.15,hr*1.02,Math.PI*1.05,Math.PI*1.95);g.fill();}
  g.strokeStyle='#1d1d1d';g.lineWidth=Math.max(1.5,s*.018);
  const ey=hy+hr*.05,ex=hr*.42,er=hr*.24;
  for(const sx of[-1,1]){g.beginPath();g.arc(cx+sx*ex,ey,er,0,Math.PI*2);g.stroke();}
  g.beginPath();g.moveTo(cx-ex+er,ey);g.lineTo(cx+ex-er,ey);g.stroke();
  g.fillStyle=mode==='glare'||mode==='angry'?'#c92a2a':'#1d1d1d';
  for(const sx of[-1,1])circ(cx+sx*ex,ey,er*.38);
  if(mode==='angry'||mode==='glare'){g.lineWidth=Math.max(2,s*.03);for(const sx of[-1,1]){g.beginPath();g.moveTo(cx+sx*(ex+er),ey-er*1.5);g.lineTo(cx+sx*(ex-er*.6),ey-er*.9);g.stroke();}}
  g.lineWidth=Math.max(1.5,s*.02);g.beginPath();
  if(mode==='angry'){g.arc(cx,hy+hr*.75,hr*.28,Math.PI*1.15,Math.PI*1.85);}else{g.moveTo(cx-hr*.25,hy+hr*.55);g.lineTo(cx+hr*.25,hy+hr*.55);}
  g.stroke();
}
function drawWindow(l){ // 사장실 창: 블라인드가 걷히면 사장님이 보임
  if(S.blind<.02||S.ot||!IMG.bg.naturalWidth)return;const{winX:x,winY:y,winW:w,winH:h}=l;
  g.save();g.beginPath();g.rect(x,y,w,h);g.clip();g.fillStyle='#3a4150';g.fillRect(x,y,w,h);
  bust(x+w*.5,y+h*1.02,h*.93,B.st==='wwatch'?'glare':'calm');
  g.globalAlpha=1-S.blind;g.drawImage(IMG.bg,x/4,y/4,w/4,h/4,x,y,w,h);g.globalAlpha=1;g.restore();
  if((B.st==='blinds'||B.st==='wwatch')&&sees('window')){g.strokeStyle='rgba(255,60,60,.85)';g.lineWidth=4;rr(x-2,y-2,w+4,h+4,4);g.stroke();}
}
function cwPos(l){const r=clamp(l.monW*.07,16,34);return{r,x:Math.max(r+8,l.monX*.45),y:l.partY-r*.35};}
function msgPop(){const mw=msgWho();if(holdNew()||S.ot||S.msg>0||S.msgR>0||Hr.st==='ask'||lunch()||meet()||(B.st!=='away'&&(B.who===mw||B.who==='senior'||B.who==='manager'))||(Hr.st!=='idle'&&(Hr.who===mw||Hr.who==='senior'||Hr.who==='manager'))||(Wt.st!=='away'&&Wt.who===mw)||(Sh.st!=='idle'&&mw==='boss'))return; /* 최 대리·김 부장이나 발신자 본인이 감시·방문 중이면 메신저 안 옴 */ /* 야근 땐 사장님이 퇴근해서 안 옴 */S.msg=CFG.msgWait;S.msgN=(S.msgN||0)+1;tone(700,.08,'sine',.12);setTimeout(()=>tone(700,.08,'sine',.12),130);} // 사장님 메신저: 시간 안에 답장해야 함
function workBump(k,x,y){const d=k/misNeed(),w0=S.work||0;S.work=Math.max(0,Math.min(1,w0+d+(d>0?1e-6:0)));const p=Math.round(Math.abs(S.work-w0)*100);if(p)fx(T(d>0?'wkUp':'wkDn',{p}),x,y,{sz:d>0?26:34,col:d>0?'#7fe0a0':'#ff5a5f',life:1.3,rise:24,pop:1});} /* 전화·메신저는 업무: 업무 %에 더하고 빼기(업무 카드 한 장 = 1) */
function replyMsg(){ // 답장(엔터·알림 클릭·패드 Y): 딴짓에서 손을 떼고 답함. 빨리 답하면 작은 보너스
  if(S.msg<=0||!S.running||S.paused||S.freeze>0)return false;
  const fast=CFG.msgWait-S.msg<1.2;release();S.msg=0;S.msgR=1.3;S.msgOk=true;SND.click();tone(990,.1,'triangle',.14);if(EMB()){S.heat=Math.max(0,(S.heat||0)-8);if(S.week)S.week.heat=S.heat;fx(T('embMsgOk'),W/2,H*.42,{sz:24,col:'#9ad7ff',life:1.3,rise:16,pop:1});} /* 횡령 주: 비서실이 막아 줌 */
  if(fast){if(typeof SAVE!=='undefined'){SAVE.replyN=(SAVE.replyN||0)+1;if(SAVE.replyN>=10)ach('REPLY');}const l=L();if(needWork())workBump(.25,l.monX+l.monW-130,l.monY+l.monH-90);else{S.score+=CFG.msgBonus;fx(`${T('msgFast')} +${CFG.msgBonus}`,l.monX+l.monW-130,l.monY+l.monH-90,{sz:22,col:'#ffd54a',life:1,rise:26,pop:1});}}
  return true;}
function msgMiss(){ // 답이 없으면 딴짓 점수가 깎이고 배수가 ×1로 풀리며, 사장님이 직접 확인하러 뛰어옴
  S.msgR=1.8;S.msgOk=false;SND.tattle();S.shake=Math.max(S.shake,.35);
  const l=L();S.holdT=0;if(EMB()){S.heat=Math.min(100,(S.heat||0)+10);if(S.week)S.week.heat=S.heat;penNote(T('embMsgNo'),'');fx(T('embMsgNo'),W/2,H*.42,{sz:24,col:'#ff8a8d',life:1.3,rise:16,pop:1});}if(needWork()){penNote(T('msgPen'),'-50% '+T('tagWork'));fx(T('msgPen'),l.monX+l.monW/2,l.monY+l.monH*.38,{sz:40,col:'#ff5a5f',life:1.5,rise:30,pop:1});workBump(-.5,l.monX+l.monW/2,l.monY+l.monH*.55);}else{const pen=Math.min(CFG.msgPenalty,Math.floor(S.score));S.score-=pen;penNote(T('msgPen'),pen?'-'+pen:'');
  fx(T('msgPen')+(pen?' -'+pen:''),l.monX+l.monW/2,l.monY+l.monH*.45,{sz:40,col:'#ff5a5f',life:1.5,rise:30,pop:1});}
  if(!S.ot){if(WATCH()){if(Wt.st==='away')Wt.t=Math.min(Wt.t,.5);}else if(B.st==='away')startEvent('report');else B.pendingReport=true;}} // 감시하는 직급: 답이 없으면 윗선이 바로 들이닥침
const msgWho=()=>rank()>=6?'secr':WATCH()?(rank()===5&&!ousted()?'boss':'exec'):SUP(),meetSoon=()=>!S.ot&&!S.endless&&pmMeet()&&S.time>=55&&S.time<60;
function drawPC(t){const ceo=EMB(),im=ceo?null:spr('my_mon');if(!ceo&&!im)return;const z=3,w=ceo?228:im.naturalWidth*z,h=ceo?128:im.naturalHeight*z,x=16,y=H-h-(ceo?16:6),sx=x+(ceo?10:12),sy=y+(ceo?10:12),sw=w-(ceo?20:24),sh=ceo?h-20:Math.round(h*.6);if(ceo){g.fillStyle='rgba(20,25,38,.91)';rr(x,y,w,h,12);g.fill();g.strokeStyle='#4b5878';g.lineWidth=2;rr(x,y,w,h,12);g.stroke();}else g.drawImage(im,x,y,w,h); // 부장부터 내 책상 모니터(사장 횡령은 도킹 메신저 위젯)
  S.msgRect=null;g.save();g.beginPath();g.rect(sx,sy,sw,sh);g.clip();g.textAlign='left';g.textBaseline='middle';
  if(S.msg>0){const hurry=S.msg<1.5;S.msgRect={x:sx,y:sy,w:sw,h:sh};g.fillStyle='#fff';g.fillRect(sx,sy,sw,sh);g.fillStyle=hurry?'#e5484d':'#12b886';g.fillRect(sx,sy,6,sh);
    g.fillStyle='#666';g.font=F(700,14);g.fillText(T('endWho')[msgWho()]||(choiSec()?T('secName'):T('secrName')),sx+14,sy+16,sw-24);g.fillStyle='#111';g.font=F(900,18);{const mt=(T('msgTx')[msgWho()]||(msgWho()==='secr'?(EMB()?T('secrTxE')[(S.msgN||0)%T('secrTxE').length]:T('secrTx')):T('msgText'))).replace(/\{me\}/g,T('meCall')[rank()]);if(g.measureText(mt).width<=sw-24)g.fillText(mt,sx+14,sy+44,sw-24);else{g.font=F(900,14);wrapText(mt,sw-24).slice(0,3).forEach((ln,i)=>g.fillText(ln,sx+14,sy+36+i*17,sw-24));S.msgW=1;}} /* 긴 메시지는 여러 줄, Enter 안내는 위로 */
    g.font=F(900,14);g.fillStyle=Math.floor(S.msg*4)%2?'#222':'#555';if(S.msgW){g.textAlign='right';g.fillText('▶ '+T(TOUCH?'msgKeyT':'msgKey'),sx+sw-10,sy+16);g.textAlign='left';S.msgW=0;}else g.fillText('▶ '+T(TOUCH?'msgKeyT':'msgKey'),sx+14,sy+72);g.fillStyle='#e6e8ee';g.fillRect(sx+10,sy+sh-10,sw-20,5);g.fillStyle=hurry?'#e5484d':'#12b886';g.fillRect(sx+10,sy+sh-10,Math.round((sw-20)*S.msg/CFG.msgWait),5);}
  else{const mt=meetSoon();g.fillStyle='#8fb4ff';g.font=F(900,14);g.fillText(T('pcApp'),sx+10,sy+16);g.font=F(900,mt?17:15);g.fillStyle=mt?'#ffd54a':S.msgR>0&&!S.msgOk?'#ff8a8a':'#cfd6e6';g.fillText(mt?T(rank()===4?'pcMeet4':'pcMeet'):S.msgR>0?(S.msgOk?T('pcSent'):T('msgPen')):T('pcNone'),sx+10,sy+42,sw-20);if(!mt){const news=ctx().news||'',maxL=TOUCH?1:2;g.font=F(700,11);g.fillStyle='#9aa3b5';const ls=wrapText(news,sw-20);if(ls.length<=maxL)ls.forEach((ln,i)=>g.fillText(ln,sx+10,sy+68+i*14,sw-20));else{g.save();g.beginPath();g.rect(sx+8,sy+56,sw-16,Math.max(20,sh-58));g.clip();const nw=g.measureText(news).width+56,off=(t*42)%nw;for(let k=0;k<2;k++)g.fillText(news,Math.round(sx+12-off+k*nw),sy+70);g.restore();} /* 길면 흐르는 속보 띠로 중간 잘림 방지 */}}
  g.restore();}
function drawMsg(l){ // 사내 메신저 알림 (그림 아닌 화면 요소): 남은 시간 막대가 줄어듦
  S.msgRect=null;if(S.msg<=0&&S.msgR<=0)return;
  const{monX:x,monY:y,monW:w,monH:h}=l,ask=S.msg>0,k=ask?Math.min(1,(CFG.msgWait-S.msg)*6):1,z=TOUCH?1.35:1,bw=Math.min(w*(TOUCH?.75:.56),270*z),bh=64*z,hurry=ask&&S.msg<1.5;
  const bx=x+w-bw-10+(hurry?Math.round(Math.sin(S.msg*60)*3):0),by=y+h-(bh+10)*k;
  g.fillStyle='rgba(12,16,34,.6)';rr(bx-4,by-4,bw+8,bh+8,11);g.fill(); // 어두운 테두리: 단톡방 흰 말풍선에 묻히지 않게
  if(ask){S.msgRect={x:bx,y:by,w:bw,h:bh};
    g.fillStyle='#fff';rr(bx,by,bw,bh,8);g.fill();g.fillStyle=hurry?'#e5484d':'#12b886';g.fillRect(bx,by,6,bh);
    g.textAlign='left';g.textBaseline='middle';g.fillStyle='#666';g.font=F(700,13*z);g.fillText(T('endWho')[SUP()],bx+16,by+16*z,bw-90*z);
    g.fillStyle='#111';g.font=F(900,20*z);g.fillText((T('msgTx')[SUP()]||T('msgText')),bx+16,by+38*z,bw-90*z);
    g.font=F(900,13*z);const mk=T('msgKey'),kw=g.measureText(mk).width+16*z;g.fillStyle=Math.floor(S.msg*4)%2?'#222':'#444';rr(bx+bw-kw-10,by+18*z,kw,26*z,6);g.fill(); // 답장 키
    g.fillStyle='#fff';g.textAlign='center';g.fillText(mk,bx+bw-10-kw/2,by+31*z);
    g.fillStyle='#e6e8ee';g.fillRect(bx+10,by+bh-9,bw-20,4);g.fillStyle=hurry?'#e5484d':'#12b886';g.fillRect(bx+10,by+bh-9,Math.round((bw-20)*S.msg/CFG.msgWait),4);
  }else{const ok=S.msgOk,txt=T(ok?'msgYes':'msgMiss');
    g.fillStyle=ok?'#fff3b0':'#ffd0d0';rr(bx,by,bw,bh,8);g.fill();g.fillStyle=ok?'#e0a800':'#e5484d';g.fillRect(ok?bx+bw-6:bx,by,6,bh);
    g.textAlign=ok?'right':'left';g.textBaseline='middle';g.fillStyle=ok?'#3a2f00':'#7a1218';g.font=F(900,18*z);g.fillText(txt,ok?bx+bw-16:bx+16,by+bh/2,bw-32);}
}
function drawShare(l){
  if(Sh.st==='idle')return;const{monX:x,monY:y,monW:w,monH:h}=l,phOnly=S.hold&&S.mode==='phone'&&!S.both;
  if(Sh.st==='invite'){const bw=Math.min(w*.66,310),bh=Math.max(48,h*.21),bx=x+8,by=y-bh-12;
    g.fillStyle='#1f6feb';rr(bx,by,bw,bh,10);g.fill();g.strokeStyle='#cfe4ff';g.lineWidth=2;rr(bx,by,bw,bh,10);g.stroke();
    g.fillStyle='#fff';g.textAlign='left';g.textBaseline='middle';
    g.font=F(900,Math.max(13,bh*.3));g.fillText(T(phOnly?'meetStartPh':'meetStart'),bx+12,by+bh*.33,bw-24);
    g.font=F(700,Math.max(12,bh*.24));g.fillText(T('meetIn',{s:Math.max(0,Sh.t).toFixed(1)}),bx+12,by+bh*.73,bw-24);}
  else{g.strokeStyle='#e5484d';g.lineWidth=8;g.strokeRect(x+4,y+4,w-8,h-8);
    g.fillStyle='#e5484d';rr(x+8,y-38,192,32,8);g.fill();g.fillStyle='#fff';g.font=F(900,15);g.textAlign='center';g.textBaseline='middle';
    g.fillText(T('sharing'),x+104,y-22,176);}
}
function drawHr(l,t){
  if(Hr.st==='idle'||Hr.who==='call')return;const r=clamp(l.monW*.065,15,30),x=Hr.x,lean=clamp(1-Math.abs(x-(l.monX+l.monW/2))/(l.monW*.62),0,1), /* 모니터 뒤를 지날 땐 위로 고개를 내밀어 내려다봄 */
    y=l.partY-r*.45-(Hr.st==='walk'?Math.abs(Math.sin(t*6))*3*(1-lean):0)-lean*(l.partY-l.monY+r*.6);
  const im=spr('bust_'+Hr.who),zk=1+lean*.45;if(im)sprAt(im,x,y+r*2.75*zk,r*4.6*zk);else{
  g.fillStyle='#e8c4a0';circ(x,y,r);
  g.fillStyle='#3a3a3a';g.beginPath();g.arc(x,y-r*.2,r*1.02,Math.PI,Math.PI*2);g.fill();
  const look=Hr.on?r*.14:0; // 내 자리 앞에서는 눈을 내려 모니터를 본다
  g.strokeStyle='#222';g.lineWidth=2;for(const sx of[-1,1]){g.beginPath();g.arc(x+sx*r*.38,y+r*.1,r*.22,0,Math.PI*2);g.stroke();}
  g.fillStyle='#222';circ(x-r*.38,y+r*.1+look,r*.08);circ(x+r*.38,y+r*.1+look,r*.08);
  g.fillStyle='#f4f1e6';g.fillRect(x+r*.95,y-r*.3,r*.75,r*.95);g.fillStyle='#7a5a3a';g.fillRect(x+r*1.1,y-r*.4,r*.45,r*.15);}
  if(!Hr.q){g.font=F(900,13);g.fillStyle=Hr.on?'#ff6b6b':'#5a4a2a';g.textAlign='center';g.textBaseline='bottom';g.fillText(Hr.on?T('hmm'):(Hr.who==='hr'?T('hrTag'):secFix(T('endWho')[Hr.who]))+(fav(Hr.who)>0?' '+'♥'.repeat(fav(Hr.who)):''),x,y-r*(im?2*zk:1.1));}
}
function drawAsk(l){ // 멈춰 선 사람의 말풍선(얼굴 왼쪽)과 대답 두 개(모니터 아래)
  S.qRects=null;const q=Hr.q;if(!q||S.freeze>0)return;if(q.aff&&!q.done)bust(W*.84,H+6,H*.5,'','senior'); /* 밀회 제안은 얼굴을 크게 */const tm=tmMode(),z=tm?1.3:1,cx=W/2,say=q.done?(q.say||q.re[1]||''):(q.text||''),ceoTel=CEO()&&Ws.room===0&&!S.phase,az=ceoTel?(tm?1.18:1):z,tel=!!(q.from&&!q.done);
  g.font=F(900,24*az);const hallAsk=S.phase==='meet'&&wPlace()==='bg_hall'&&Hr.who===M.who,li=S.phase==='lunch'?lunchWho().indexOf(Hr.who):-1,ms=!hallAsk&&S.phase==='meet'&&Hr.who!==M.who?seatList(wPlace()).find(q=>q[0]===Hr.who&&q[1]!=='n'):null,mf=ms&&spr(`fig_${ms[0]}_${ms[1]==='w'?'e':ms[1]}`),ab=li>=0||!!ms,sx=li>=0?W*[.25,.5,.75][li]:ms?W*ms[2]:0,bw=Math.min(g.measureText(say).width+44*az,ceoTel?W*.72:hallAsk?W-526-12:ab?W*(tm?.62:.58):cx-78-12),bh=tel&&tm?Math.max(Math.round(60*az),78):60*az;
  g.font=F(900,22*az);const lab=q.a.map((a,i)=>tm?a:i?a+'  →':'←  '+a),cw=Math.min((ceoTel||li>=0)?Math.floor((W-58)/2):9999,Math.max(...lab.map(a=>g.measureText(a).width))+40*az),ch=ceoTel&&tm?80:tm?82:62*az,gp=18,hallStack=hallAsk&&(cw*2+gp>W-526-12);
  const bx=ceoTel?Math.round(W/2-bw/2):hallAsk?526:ab?clamp(sx-bw/2,20,W-bw-20):cx-78-bw,by=ceoTel?(tm?404:418):hallAsk?(hallStack?(tm?460:478):546):li>=0?146:ms?Math.max(56,H*ms[3]-(mf?mf.naturalHeight:71)*ms[4]-bh-24):132-bh/2; /* 점심·회의에 앉아서 묻는 사람: 그 사람 머리 위 / 주주총회 대주주: 오른쪽 객석 위 / 사장실 전화: CCTV 아래 */
  g.fillStyle='rgba(12,16,34,.6)';rr(bx-4,by-4,bw+8,bh+8,16);g.fill();
  g.fillStyle=q.done<0?'#ffd0d0':q.done>0?'#d9ffe6':'#fff';rr(bx,by,bw,bh,12);g.fill();
  g.beginPath();if(ceoTel){g.moveTo(bx+bw-1,by+bh*.35);g.lineTo(bx+bw-1,by+bh*.7);g.lineTo(bx+bw+16,by+bh*.55);}else if(ab){g.moveTo(sx-12,by+bh-1);g.lineTo(sx+12,by+bh-1);g.lineTo(sx,by+bh+16);}else if(hallAsk){g.moveTo(bx+1,by+bh*.25);g.lineTo(bx+1,by+bh*.65);g.lineTo(bx-16,by+bh*.45);}else{g.moveTo(bx+bw-1,by+bh*.3);g.lineTo(bx+bw-1,by+bh*.7);g.lineTo(bx+bw+16,by+bh*.5);}g.fill(); // 말꼬리는 얼굴/전화기 쪽
  if(tel){NOFZ++;try{g.font=F(700,tm?15:13);g.fillStyle='#667';g.textAlign='left';g.textBaseline='middle';g.fillText((q.tel?'☎ ':'')+q.from,bx+14,by+(tm?15:12));}finally{NOFZ--;}} // 전화는 누구한테서 왔는지(터치에서도 15px로 작고 또렷하게)
  g.font=F(900,24*az);{const tw=g.measureText(say).width;if(tw>bw-28)g.font=F(900,Math.max(15,Math.floor(24*az*(bw-28)/tw)));}g.fillStyle='#111';g.textAlign='center';g.textBaseline='middle';g.fillText(say,bx+bw/2,by+(tel?(tm?47:bh*.56):bh/2-(q.done?0:3)),bw-24);
  if(q.done)return;
  const hurry=q.t<1.5;g.fillStyle='#e6e8ee';g.fillRect(bx+12,by+bh-9,bw-24,4);g.fillStyle=hurry?'#e5484d':'#12b886';g.fillRect(bx+12,by+bh-9,Math.round((bw-24)*q.t/(q.maxT||askWaitT())),4);
  g.font=F(900,22*az);const edge=q.aff?W*.84-H*.28:(tm&&!S.phase&&!CEO()?1028:W),stack=ceoTel||li>=0?false:hallAsk?hallStack:cx+gp/2+cw>edge-8,cy0=ceoTel?by+bh+(tm?10:12):hallAsk?by+bh+(hallStack?12:14):li>=0?H-ch-(tm?34:28):l.monY+l.monH+(tm?20:30),cy=stack?Math.min(cy0,H-ch*2-24):cy0;S.qRects=[]; /* 점심엔 식판 아래 여백(한 줄 고정), 사장실 전화엔 CCTV·방이동 사이 여백(한 줄 고정), 그 외엔 모니터·흉상 위치 기준 */
  lab.forEach((a,i)=>{const x=hallAsk?(stack?526:i?526+cw+gp:526):stack?Math.max(8,edge-8-cw):i?cx+gp/2:cx-gp/2-cw,y=stack?cy+i*(ch+12):cy;S.qRects.push({x,y,w:cw,h:ch});
    g.fillStyle='rgba(12,16,34,.6)';rr(x-4,y-4,cw+8,ch+8,14);g.fill();g.fillStyle=Math.floor(q.t*3)%2?'#fff':'#fff6cc';rr(x,y,cw,ch,10);g.fill();
    g.fillStyle='#111';g.fillText(a,x+cw/2,y+ch/2,cw-16);});
}
function drawCoworker(l){
  if(lunch())return; // 점심 먹으러 나감
  if(!(Cw.up>.02))return;const{r,x}=cwPos(l),y=cwPos(l).y+(1-Cw.up)*r*3.4,lean=0; // 평소엔 칸막이 아래, 엿볼 때만 고개를 듦
  const im=spr('bust_coworker');if(im)sprAt(im,x+lean,y+r*2.75,r*4.6);else{
  g.fillStyle='#e9c39b';circ(x+lean,y,r);
  g.fillStyle='#5a3d2b';g.beginPath();g.arc(x+lean,y-r*.15,r*1.03,Math.PI,Math.PI*2);g.fill();
  g.fillStyle='#222';const lk=S.bubble>0?r*.25:0;circ(x+lean-r*.3+lk,y+r*.1,r*.1);circ(x+lean+r*.3+lk,y+r*.1,r*.1);}
  if(Cw.up>.6&&Cw.bubble<=0&&fav('coworker')>0){const hs='♥'.repeat(fav('coworker'));g.font=F(900,14);g.textAlign='center';g.textBaseline='bottom';g.lineWidth=4;g.strokeStyle='rgba(12,16,34,.8)';g.strokeText(hs,x+lean,y-r*2.15);g.fillStyle='#ff8fb1';g.fillText(hs,x+lean,y-r*2.15);}
}
const snUp=()=>Math.max(Sn.up,Sub.up);
function snPos(l){const r=clamp(l.monW*.07,16,34);return{r,x:W-r-8,y:l.partY+r*1.2-snUp()*r*1.75};}
function drawSnitch(l){
  if(snUp()<=0)return;const{r,x,y}=snPos(l);
  const im=spr('bust_snitch');if(im)sprAt(im,x-r*1.5,y+r*2.75,r*4.6);else{
  g.fillStyle='#f0cfa8';circ(x,y,r);
  g.fillStyle='#1e1e24';g.beginPath();g.arc(x,y-r*.15,r*1.03,Math.PI*1.1,Math.PI*1.95);g.fill();
  g.strokeStyle='#1e1e24';g.lineWidth=2;for(const sx of[-1,1]){g.beginPath();g.arc(x+sx*r*.38-r*.1,y+r*.08,r*.22,0,Math.PI*2);g.stroke();}
  g.fillStyle='#1e1e24';circ(x-r*.6,y+r*.1,r*.08);circ(x+r*.16,y+r*.1,r*.08);
  g.lineWidth=2;g.beginPath();g.moveTo(x-r*.3,y+r*.55);g.quadraticCurveTo(x,y+r*.7,x+r*.25,y+r*.45);g.stroke();}
  if(Sn.up>.6&&Sn.bubble<=0&&Sub.who!=='snitch'&&fav('snitch')>0){const hs='♥'.repeat(fav('snitch'));g.font=F(900,14);g.textAlign='center';g.textBaseline='bottom';g.lineWidth=4;g.strokeStyle='rgba(12,16,34,.8)';g.strokeText(hs,x-r*1.5,y-r*2.15);g.fillStyle='#ff8fb1';g.fillText(hs,x-r*1.5,y-r*2.15);}
}
function drawCwBubble(l){if(Cw.bubble<=0||!(Cw.up>.3))return;const{r,x,y}=cwPos(l);const txt=Cw.say||T('cwTattle');g.font=F(900,16);const tw=g.measureText(txt).width,bx=x+r*2.4,by=y-r*1.6,gd=!!Cw.good;
  g.fillStyle=gd?'#e6fcf5':'#ffe3e3';rr(bx,by,tw+20,30,10);g.fill();g.beginPath();g.moveTo(bx+8,by+30);g.lineTo(bx-6,by+38);g.lineTo(bx+2,by+24);g.fill();g.fillStyle=gd?'#0b7285':'#b42318';g.textAlign='left';g.textBaseline='middle';g.fillText(txt,bx+10,by+15);}
function drawSnBubble(l){
  if(Sn.bubble<=0)return;const{r,x,y}=snPos(l);
  const txt=Sn.say||fixK(T('snitchR')[rank()]);g.font=F(900,16);const tw=g.measureText(txt).width,bx=x-r*2.6-tw-26,by=y-r*1.6,gd=!!Sn.good;
  g.fillStyle=gd?'#e6fcf5':'#ffe3e3';rr(bx,by,tw+20,30,10);g.fill();
  g.beginPath();g.moveTo(bx+tw+12,by+30);g.lineTo(bx+tw+26,by+38);g.lineTo(bx+tw+18,by+24);g.fill();
  g.fillStyle=gd?'#0b7285':'#b42318';g.textAlign='left';g.textBaseline='middle';g.fillText(txt,bx+10,by+15);
}
function drawCam(t,C=Cam,side=1){
  if(gDay()<(rank()>=4?1:4))return;
  const s=Math.sin(C.ph),x=W*.5+side*(W*.5-24)*.62,y=spr('cam_side')?108:58,tx=W*.5+side*s*W*.7,sp=W*.13;
  const on=C.on,warn=C.warn;
  if(warn&&!on){g.save();g.strokeStyle=`rgba(255,150,20,${.55+.4*Math.abs(Math.sin(t*14))})`;g.lineWidth=16;g.strokeRect(8,56,W-16,H-64);g.restore();}
  g.fillStyle=on?'rgba(255,50,50,.2)':warn?(Math.floor(t*6)%2?'rgba(255,150,40,.26)':'rgba(255,150,40,.14)'):S.ot?'rgba(255,255,210,.07)':'rgba(255,214,90,.17)'; // 낮엔 밝은 배경에 묻혀서 더 진하게, 경고 땐 주황으로 깜빡
  g.beginPath();g.moveTo(x,y);g.lineTo(tx-sp,H);g.lineTo(tx+sp,H);g.fill();
  const cm=spr('cam_side'),blink=on||(warn&&Math.floor(t*6)%2);
  if(cm){const k=3,cw=cm.naturalWidth*k,ch=cm.naturalHeight*k,cx=Math.round(x-cw/2),cy=48; // 도트 돔 카메라(천장 고정), 빛줄기는 돔 아래에서 나감
    g.drawImage(cm,cx,cy,cw,ch);
    if(blink){g.fillStyle='rgba(255,48,48,.35)';g.fillRect(cx+14*k,cy+7*k,3*k,3*k);g.fillStyle='#ff3030';g.fillRect(cx+15*k,cy+8*k,k,k);}}
  else{const ang=Math.atan2(H-y,tx-x);
  g.save();g.translate(x,y);g.rotate(ang);g.fillStyle='#e8e8e8';rr(-10,-9,34,18,4);g.fill();
  g.fillStyle='#222';circ(24,0,6);g.restore();
  g.fillStyle='#555';g.fillRect(x-3,48,6,y-48);
  if(blink){g.fillStyle='#ff3030';circ(x-12,y-6,4);}}
  if(on){g.strokeStyle='rgba(255,48,48,.6)';g.lineWidth=8;g.strokeRect(4,52,W-8,H-56);
    const padX=cm?Math.round(cm.naturalWidth*3/2)+12:28,rx=side>0?x-padX:x+padX,ry=cm?76:y+4;
    g.font=F(900,16);const rw=g.measureText(T('rec')).width+16,pbx=side>0?rx-rw+8:rx-8;
    g.fillStyle='rgba(12,16,34,.84)';rr(pbx,ry-14,rw,28,7);g.fill();
    g.fillStyle='#ff5a5f';g.textAlign=side>0?'right':'left';g.textBaseline='middle';g.fillText(T('rec'),rx,ry);}
}
function drawBubble(l){
  if(S.bubble<=0)return;const{r,x,y}=cwPos(l);
  g.font=F(900,18);const tw=g.measureText(T('cough')).width,bx=x+r*.9,by=y-r*1.9;
  g.fillStyle='#fff';rr(bx,by,tw+20,30,10);g.fill();
  g.beginPath();g.moveTo(bx+8,by+30);g.lineTo(bx+2,by+40);g.lineTo(bx+18,by+30);g.fill();
  g.fillStyle='#222';g.textAlign='left';g.textBaseline='middle';g.fillText(T('cough'),bx+10,by+15);
}
const XLS={x0:[10,25,44,59,74],x1:[23,42,57,72,87],y0:[15,22,29,35,42,48],y1:[20,27,33,40,46,53]}; // 도트 엑셀 그림(118×60)의 칸 위치
function drawWorkPx(l,t,im){
  const{monX:x,monY:y,monW:w,monH:h}=l,kx=w/im.naturalWidth,ky=h/im.naturalHeight,X=v=>x+Math.round(v*kx),Y=v=>y+Math.round(v*ky);
  g.drawImage(im,x,y,w,h);
  g.textBaseline='middle';g.textAlign='left';g.font=F(700,Math.max(10,ky*4.2));g.lineWidth=3;g.strokeStyle='#1b5c47';
  const tw=X(78)-X(11); // 오른쪽은 백미러 자리
  const nm=S.wkN%2?T('xlsx'):ctx().xlsx;g.strokeText(nm,X(11),Y(4.3),tw);g.fillStyle='#fff';g.fillText(nm,X(11),Y(4.3),tw);
  NOFZ++;try{g.fillStyle='#3d4450';g.font=F(700,Math.max(9,ky*2.8));g.textAlign='center'; // 머리글: 그림 속 엉터리 글자는 지우고 A~G, 1~6
  [10,25,44,59,74,89,104].forEach((c0,i)=>g.fillText('ABCDEFG'[i],X((c0+[23,42,57,72,87,102,113][i]+1)/2),Y(11.5)));
  XLS.y0.forEach((r0,j)=>g.fillText(j+1,X(5),Y((r0+XLS.y1[j]+1)/2)));
  g.fillStyle='#55606c';g.font=F(400,Math.max(9,ky*3.6));g.textAlign='right';
  XLS.y0.forEach((r0,j)=>XLS.x0.forEach((c0,i)=>g.fillText(CELLS[j][i],X(XLS.x1[i]+1)-4,Y((r0+XLS.y1[j]+1)/2),X(XLS.x1[i]+1)-X(c0)-6)));}finally{NOFZ--;}
  const n=XLS.x0.length*XLS.y0.length,k=Math.floor(t/.7)%n,ci=k%XLS.x0.length,cj=Math.floor(k/XLS.x0.length); // 셀 커서가 한 칸씩 이동
  g.strokeStyle='#217346';g.lineWidth=Math.round(kx);
  g.strokeRect(X(XLS.x0[ci]-.5),Y(XLS.y0[cj]-.5),X(XLS.x1[ci]+1.5)-X(XLS.x0[ci]-.5)-kx,Y(XLS.y1[cj]+1.5)-Y(XLS.y0[cj]-.5)-ky);
}
function drawWork(l,t){
  const xi=spr('scr_xlsx'),wi=spr('scr_'+S.wk);
  if(S.wk!=='xlsx'&&wi)({doc:wkDoc,ppt:wkPpt,mail:wkMail})[S.wk](l,t,wi);else if(xi)drawWorkPx(l,t,xi);else drawWorkOld(l,t);
  const{monX:x,monY:y,monW:w,monH:h}=l;
  if(S.chance>0&&Math.floor(t*4)%2&&(B.st==='away'||B.st==='out')&&Hr.st==='idle'){/* 누가 다가오는 중엔 '보라'는 신호를 안 띄움: '손 떼기'와 겹치지 않게 */
    g.font=F(900,Math.max(12,h*.07));const txt=T('watchNow',{m:CFG.chanceMul}),tw=g.measureText(txt).width;
    g.fillStyle='#f5c542';rr(x+w-tw-30,y+h-h*.16,tw+20,h*.12,8);g.fill();
    g.fillStyle='#222';g.textAlign='left';g.textBaseline='middle';g.fillText(txt,x+w-tw-20,y+h-h*.1);
  }
}
function wkFrame(l,im,title,stroke){ // 업무 창 공통: 도트 창 틀 + 제목
  const{monX:x,monY:y,monW:w,monH:h}=l,kx=w/im.naturalWidth,ky=h/im.naturalHeight,X=v=>x+Math.round(v*kx),Y=v=>y+Math.round(v*ky);
  g.drawImage(im,x,y,w,h);g.textBaseline='middle';g.textAlign='left';g.font=F(700,Math.max(10,ky*4.2));g.lineWidth=3;g.strokeStyle=stroke;
  const tw=X(78)-X(11);g.strokeText(title,X(11),Y(4.3),tw);g.fillStyle='#fff';g.fillText(title,X(11),Y(4.3),tw);return{X,Y,kx,ky};}
const lw=(i,a,b)=>a+((i*37+11)%(b-a)); // 글줄 길이(고정된 들쭉날쭉)
function wkDoc(l,t,im){ // 보고서: 날짜별 제목 + 글줄, 마지막 줄을 쓰는 중
  const c=ctx(),{X,Y,kx,ky}=wkFrame(l,im,c.doc+'.docx','#1f3f73');
  g.fillStyle='#222';g.font=F(900,Math.max(11,ky*3.6));g.textAlign='center';g.fillText(c.doc.replace(/_/g,' '),X(59.5),Y(15),X(86)-X(33));
  const n=10,typ=(t*.9)%n,cur=Math.floor(typ);g.fillStyle='#b9bfcc';
  for(let i=0;i<=cur;i++){const full=lw(i,30,52),len=i<cur?full:Math.floor(full*(typ-cur));if(i===0||i===5){continue;}g.fillRect(X(33),Y(20+i*3),Math.round(len*kx),Math.round(ky));}
  if(Math.floor(t*3)%2){const len=Math.floor(lw(cur,30,52)*(typ-cur));g.fillStyle='#1f3f73';g.fillRect(X(33)+Math.round(len*kx),Y(19.5+cur*3),Math.max(2,Math.round(kx/2)),Math.round(ky*2));} // 깜빡이는 글자 커서
}
function wkPpt(l,t,im){ // 발표 자료: 날짜별 제목, 글머리 세 줄, 막대그래프
  const c=ctx(),{X,Y,kx,ky}=wkFrame(l,im,c.ppt,'#7a2d16');
  g.fillStyle='#c8502a';g.fillRect(X(26),Y(15),Math.round(3*kx),Math.round(4*ky));
  g.fillStyle='#222';g.font=F(900,Math.max(12,ky*4));g.textAlign='left';g.fillText(c.ppt,X(31),Y(17.2),X(104)-X(31));
  for(let i=0;i<3;i++){g.fillStyle='#c8502a';g.fillRect(X(27),Y(26+i*7),Math.round(2*kx),Math.round(2*ky));g.fillStyle='#b9bfcc';g.fillRect(X(31),Y(26.5+i*7),Math.round(lw(i+S.day,18,30)*kx),Math.round(ky));}
  const hs=[6,9,7,13].map((v,i)=>v+((S.day*3+i*5)%5));
  hs.forEach((v,i)=>{const bh=Math.round(v*(.85+.15*Math.sin(t*2+i))*ky);g.fillStyle=i===3?'#c8502a':'#7d8aa8';g.fillRect(X(78+i*7),Y(47)-bh,Math.round(5*kx),bh);});
  g.fillStyle='#55606c';g.fillRect(X(76),Y(47),Math.round(30*kx),Math.max(2,Math.round(ky/2)));
}
function wkMail(l,t,im){ // 사내 메일: 날짜별 메일 3통, 위에서부터 차례로 읽는 중
  const c=ctx(),{X,Y,kx,ky}=wkFrame(l,im,T('mailApp'),'#3d2470');
  g.font=F(700,Math.max(9,ky*2.8));g.textAlign='left';g.fillStyle='#3d2470';g.fillText(T('mailIn')+' (3)',X(3),Y(12),X(20)-X(3));
  g.fillStyle='#6b6f80';g.fillText(T('mailSent'),X(3),Y(18),X(20)-X(3));
  const sel=Math.floor(t/2.2)%3;
  c.mail.forEach(([from,subj],i)=>{const y0=8+i*12;
    if(i===sel){g.fillStyle='#e8e0fb';g.fillRect(X(22),Y(y0),X(114)-X(22),Y(y0+12)-Y(y0)-1);}
    if(i>=sel){g.fillStyle='#7c4dde';g.fillRect(X(24),Y(y0+3),Math.round(2*kx),Math.round(2*ky));} // 안 읽은 메일 점
    g.fillStyle='#222';g.font=F(900,Math.max(10,ky*3.2));g.fillText(from,X(28),Y(y0+3.5),X(78)-X(28));
    g.fillStyle='#444';g.font=F(400,Math.max(9,ky*3));g.fillText(subj,X(28),Y(y0+8.5),X(112)-X(28));});
}
function drawWorkOld(l,t){
  const{monX:x,monY:y,monW:w,monH:h}=l,hb=Math.max(18,h*.1);
  g.fillStyle='#f4f6f8';g.fillRect(x,y,w,h);
  g.fillStyle='#217346';g.fillRect(x,y,w,hb);
  g.fillStyle='#fff';g.font=F(700,Math.max(10,hb*.48));g.textBaseline='middle';g.textAlign='left';
  g.fillText(T('xlsx'),x+10,y+hb/2,w-20);
  const cols=6,rows=8,cw=w/cols,rh=(h-hb)/rows;
  g.fillStyle='#e3e8ed';g.fillRect(x,y+hb,w,rh);g.fillRect(x,y+hb,cw*.5,h);
  g.strokeStyle='#d0d7de';g.lineWidth=1;g.beginPath();
  for(let i=1;i<cols;i++){g.moveTo(x+i*cw,y+hb);g.lineTo(x+i*cw,y+h);}
  for(let j=1;j<rows;j++){g.moveTo(x,y+hb+j*rh);g.lineTo(x+w,y+hb+j*rh);}g.stroke();
  g.fillStyle='#55606c';g.font=F(400,Math.max(9,rh*.42));g.textAlign='right';
  for(let j=1;j<rows;j++)for(let i=1;i<cols;i++)g.fillText(CELLS[j][i],x+(i+1)*cw-6,y+hb+(j+.5)*rh);
  const k=Math.floor(t/.7)%((rows-1)*(cols-1)),ci=1+k%(cols-1),cj=1+Math.floor(k/(cols-1));
  g.strokeStyle='#217346';g.lineWidth=2.5;g.strokeRect(x+ci*cw+1,y+hb+cj*rh+1,cw-2,rh-2);
}
function person(cx,fy,s,body,skin,hair,bob){
  g.fillStyle=body;rr(cx-s*.25,fy-s*.62+bob,s*.5,s*.62,s*.15);g.fill();
  g.fillStyle=skin;circ(cx,fy-s*.78+bob,s*.18);
  g.fillStyle=hair?'#3b2420':'#1e1e24';g.beginPath();g.arc(cx,fy-s*.8+bob,s*.19,Math.PI,Math.PI*2);g.fill();
  if(hair)g.fillRect(cx-s*.19,fy-s*.8+bob,s*.38,s*.3);
  g.fillStyle=skin;if(hair)circ(cx,fy-s*.76+bob,s*.15);
}
const SK={drama:'chDrama',shop:'chShop',game:'chGame',short:'chShort',chat:'chChat',stock:'chStock',toon:'chToon',sports:'chSports',trip:'chTrip'}; // 누를 때마다 다른 딴짓
const ITEMS=['#4c8bf5','#f5a623','#e5484d','#2bb673','#8e6cf0','#ff7eb6'];
function drawSlack(l,t){
  ({drama:slDrama,shop:slShop,game:slGame,short:slShort,chat:slChat,stock:slStock,toon:slImg,sports:slSports,trip:slTrip}[S.sk]||slDrama)(l,t);
  const{monX:x,monY:y,monW:w,monH:h}=l;
  if(S.ot)drawNightBadge(x,y,w,h);
  const m=combo(),totMul=Number((m*(S.chance>0?CFG.chanceMul:1)*(S.sk==='stock'?S.stockMul:1)).toFixed(1));g.font=F(900,Math.max(15,h*.11));g.textAlign='left';g.textBaseline='top';
  if((m>=2&&!(S.chance>0&&!S.both))||S.both){g.lineWidth=4;g.strokeStyle='rgba(0,0,0,.45)';g.strokeText(T(cKey(),{m}),x+12,y+10);
  g.fillStyle=m>=CFG.comboMax?'#ffd54a':'#fff';g.fillText(T(cKey(),{m}),x+12,y+10);} // 배수 2부터만 보상 신호로(피버 배너와 중복 표시 피함)
  if(S.chance>0){
    g.save();g.strokeStyle='rgba(255,213,74,.24)';g.lineWidth=14;g.strokeRect(x-3,y-3,w+6,h+6);g.restore();
    g.strokeStyle=Math.floor(t*6)%2?'#ffd54a':'#fff2b0';g.lineWidth=8;g.strokeRect(x+4,y+4,w-8,h-8);
    g.fillStyle=Math.floor(t*8)%2?'#fff':'#ffd54a';for(const[cx,cy]of[[x+10,y+10],[x+w-10,y+10],[x+10,y+h-10],[x+w-10,y+h-10]])g.fillRect(cx-4,cy-4,8,8);
    if(!(['turn','watch'].includes(B.st))){
      g.font=F(900,Math.max(14,h*.09));const txt=`${T(SK[S.sk]||SK.drama)} ×${totMul}`,bw=g.measureText(txt).width+24;
      g.fillStyle='#ffd54a';rr(x+w*.5-bw/2,y+h*.05,bw,h*.13,8);g.fill();
      g.fillStyle='#3a2600';g.textAlign='center';g.textBaseline='middle';g.fillText(txt,x+w*.5,y+h*.115);
    }
  }
}
const APPIMG={toon:'scr_toon',sports:'scr_soccer',trip:'scr_trip',shop:'scr_shop',stock:'scr_stock'};
function slImg(l,t){const{monX:x,monY:y,monW:w,monH:h}=l,im=spr(APPIMG[S.sk]);g.fillStyle='#0b0b0e';g.fillRect(x,y,w,h); // 그림 한 장짜리 딴짓(웹툰·중계·여행): 화면을 꽉 채우고 살짝 움직임
  if(im){const sc=Math.max(w/im.naturalWidth,h/im.naturalHeight),iw=im.naturalWidth*sc,ih=im.naturalHeight*sc,ox=S.sk==='toon'?0:Math.sin(t*.6)*(iw-w)/2,oy=S.sk==='toon'?-((t*6)%Math.max(1,ih-h)):0;g.save();g.beginPath();g.rect(x,y,w,h);g.clip();g.drawImage(im,Math.round(x+(w-iw)/2+ox),Math.round(y+(h-ih)/2+oy),Math.round(iw),Math.round(ih));g.restore();}
  g.font=F(900,Math.max(12,h*.06));const tx=T('phApp')[S.sk],tw=g.measureText(tx).width+20;g.fillStyle=S.sk==='sports'?'#e5484d':'rgba(12,16,34,.7)';rr(x+w*.62-tw,y+h*.86,tw,h*.09,6);g.fill();g.fillStyle='#fff';g.textAlign='center';g.textBaseline='middle';g.fillText(tx,x+w*.62-tw/2,y+h*.905);}
function drawNightBadge(x,y,w,h){ // 밤엔 사장님 퇴근: 딴짓 2배
  g.font=F(900,Math.max(11,h*.06));const txt=T('wifi',{b:homeWho()}),tw=g.measureText(txt).width;
  g.fillStyle='rgba(0,0,0,.6)';rr(x+10,y+h*.2,tw+20,h*.1,6);g.fill();
  g.fillStyle='#ffd54a';g.textAlign='left';g.textBaseline='middle';g.fillText(txt,x+20,y+h*.25);
}
function slShop(l,t){
  const{monX:x,monY:y,monW:w,monH:h}=l,hb=h*.22;
  g.fillStyle='#fff3ea';g.fillRect(x,y,w,h);g.fillStyle='#ff5a1f';g.fillRect(x,y,w,hb);
  g.font=F(900,Math.max(15,h*.11));const s0=x+12+g.measureText(T(cKey(),{m:combo()})).width+14,s1=x+w*.64; // 왼쪽 배수 글자와 오른쪽 백미러 사이
  g.fillStyle='#fff';g.font=F(900,Math.max(12,hb*.3));g.textAlign='center';g.textBaseline='middle';g.fillText(ctx().sale,(s0+s1)/2,y+hb*.36,s1-s0);
  g.fillStyle='#ffe2cc';g.font=F(700,Math.max(11,hb*.22));g.fillText('⏰ '+T('saleEnd',{s:String(59-Math.floor(t)%60).padStart(2,'0')}),(s0+s1)/2,y+hb*.76,s1-s0); // 마감 시간은 아랫줄
  const p=w*.025,cw=(w-p*4)/3,ch=(h-hb-p*3)/2;
  ITEMS.forEach((c,i)=>{const n=T('items')[i];const bx=x+p+(i%3)*(cw+p),by=y+hb+p+Math.floor(i/3)*(ch+p);
    g.fillStyle='#fff';rr(bx,by,cw,ch,8);g.fill();
    const im=spr('shop_item'+i),hot=i===Math.floor(t/1.5)%6;
    if(im){const k=3,iw=im.naturalWidth*k,ih=im.naturalHeight*k,hop=hot&&Math.floor(t*6)%2?k*2:0; // 도트 3배로 왼쪽에, 품절 임박 물건은 깡충
      g.drawImage(im,Math.round(bx+cw*.28-iw/2),Math.round(by+ch*.9-ih-hop),iw,ih);
      const tx=bx+cw*.72,tw=cw*.5;g.textAlign='center';
      g.fillStyle='#333';g.font=F(700,Math.max(9,ch*.15));g.fillText(n,tx,by+ch*.5,tw);
      g.fillStyle='#ff5a1f';g.font=F(900,Math.max(10,ch*.16));g.fillText(T('price')((i*13+9)*1000-100),tx,by+ch*.74,tw);}
    else{g.fillStyle=c;rr(bx+cw*.25,by+ch*.1,cw*.5,ch*.45,10);g.fill();
    g.fillStyle='#333';g.font=F(700,Math.max(9,ch*.12));g.textAlign='center';g.fillText(n,bx+cw/2,by+ch*.68,cw-8);
    g.fillStyle='#ff5a1f';g.font=F(900,Math.max(10,ch*.14));g.fillText(T('price')((i*13+9)*1000-100),bx+cw/2,by+ch*.86);}
    if(i===Math.floor(t/1.5)%6&&Math.floor(t*4)%2){const sx=bx+cw*.54;g.fillStyle='#e5484d';rr(sx,by+5,cw*.42,ch*.17,5);g.fill(); // 그림을 가리지 않게 오른쪽 위
      g.fillStyle='#fff';g.font=F(900,Math.max(8,ch*.11));g.textAlign='center';g.fillText(T('soldOut'),sx+cw*.21,by+5+ch*.085,cw*.4);}});
}
function slGame(l,t){
  const bg=spr('scr_game_bg'),hero=spr('scr_game_hero'),mob=spr('scr_game_mob');
  if(bg&&hero&&mob)return slGamePx(l,t,bg,hero,mob);
  const{monX:x,monY:y,monW:w,monH:h}=l,gy=y+h*.78;
  g.fillStyle='#1d1747';g.fillRect(x,y,w,h);g.fillStyle='#fff';
  for(let i=0;i<14;i++)g.fillRect(x+((i*97+t*20*(1+i%3))%w),y+(i*53)%(h*.6)+h*.08,2,2);
  g.fillStyle='#3ddc97';g.fillRect(x,gy,w,h-(gy-y));g.fillStyle='#2aa877';
  for(let i=0;i<12;i++)g.fillRect(x+((i*w/12-t*w*.35)%w+w)%w,gy+4,w/24,4);
  const sp=w*.35,per=w*.55; // 장애물이 다가오면 캐릭터가 점프
  const near=k=>(x+w*1.1-((t*sp+k*per)%(w*1.65)));
  let jh=0;for(let k=0;k<3;k++){const ox=near(k);g.fillStyle='#ff4d6d';g.beginPath();g.moveTo(ox,gy);g.lineTo(ox+h*.05,gy-h*.12);g.lineTo(ox+h*.1,gy);g.fill();
    const dx=ox-(x+w*.25);if(dx>-h*.12&&dx<h*.12)jh=Math.max(jh,Math.cos(dx/(h*.12)*Math.PI/2));}
  const ps=h*.12,py=gy-ps-jh*h*.22;g.fillStyle='#ffd54a';g.fillRect(x+w*.25-ps/2,py,ps,ps);
  g.fillStyle='#222';g.fillRect(x+w*.25+ps*.1,py+ps*.25,ps*.18,ps*.18);
  g.fillStyle='#1d1747';g.font=F(900,Math.max(11,h*.075));g.textAlign='left';g.textBaseline='middle';
  g.fillText(T('gScore',{n:(Math.floor(t*137)%100000).toLocaleString()}),x+12,y+h*.89);
  g.fillStyle='#ff4d6d';g.textAlign='right';g.fillText('♥♥♥',x+w-12,y+h*.89);
}
function slGamePx(l,t,bg,hero,mob){ // 달리기 게임: 도트 배경이 흐르고, 슬라임이 다가오면 점프
  const{monX:x,monY:y,monW:w,monH:h}=l,k=h/bg.naturalHeight,snap=v=>Math.round(v/k)*k,sp=w*.4;
  g.save();g.beginPath();g.rect(x,y,w,h);g.clip();
  const off=snap((t*sp)%(w*2)); // 원본·좌우 뒤집은 배경을 번갈아 이어 붙여 이음매 없이 반복
  for(let i=0;i<3;i++){const bx=x-off+i*w;if(i%2){g.save();g.translate(bx+w,y);g.scale(-1,1);g.drawImage(bg,0,0,w,h);g.restore();}else g.drawImage(bg,bx,y,w,h);}
  const gy=y+h*54/60,hx=x+w*.25,per=w*.62,mw=mob.naturalWidth*k,mh=mob.naturalHeight*k,hw=hero.naturalWidth*k,hh=hero.naturalHeight*k,reach=(hw+mw)*.75;
  let jh=0;
  for(let i=0;i<3;i++){const ox=x+w*1.2-((t*sp+i*per)%(per*3));
    g.drawImage(mob,snap(ox-mw/2),snap(gy-mh+(Math.floor(t*4+i)%2?k:0)),mw,mh); // 슬라임은 꿀렁꿀렁
    const dx=ox-hx;if(Math.abs(dx)<reach)jh=Math.max(jh,Math.cos(dx/reach*Math.PI/2));}
  const bob=jh>0?0:(Math.floor(t*10)%2)*k,hy=snap(gy-hh-jh*mh*1.8)-bob;
  g.drawImage(hero,snap(hx-hw/2),hy,hw,hh);
  g.font=F(900,Math.max(11,h*.075));g.textBaseline='middle';g.textAlign='right';g.lineWidth=4;g.strokeStyle='rgba(0,0,0,.5)';
  const sc=T('gScore',{n:(Math.floor(t*137)%100000).toLocaleString()});
  g.textAlign='left';g.strokeText(sc,x+12,y+h*.95);g.fillStyle='#fff';g.fillText(sc,x+12,y+h*.95); // 위쪽은 배수·백미러 자리라 점수는 흙바닥에
  g.textAlign='right';g.fillStyle='#ff4d6d';g.strokeText('♥♥♥',x+w-12,y+h*.95);g.fillText('♥♥♥',x+w-12,y+h*.95);
  g.restore();
}
function slSports(l,t){const{monX:x,monY:y,monW:w,monH:h}=l,im=spr('scr_soccer');g.fillStyle='#0b1a0e';g.fillRect(x,y,w,h);
  if(im)g.drawImage(im,x,y,w,h);
  const bx=x+w*(.25+.5*(.5+.5*Math.sin(t*2.6))),by=y+h*(.36+.22*Math.cos(t*3.8));
  g.fillStyle='rgba(0,0,0,.35)';circ(bx+2,by+4,5);g.fillStyle='#fff';circ(bx,by,5);
  g.fillStyle='#e5484d';rr(x+12,y+h*.18,86,26,6);g.fill();g.fillStyle='#fff';g.font=F(900,13);g.textAlign='center';g.textBaseline='middle';g.fillText('LIVE  2:1',x+55,y+h*.18+13);
  const sp=T('sportsLive'),line=sp[Math.floor(t/2.8)%sp.length];g.font=F(700,Math.max(11,h*.065));const tw=Math.min(w-24,g.measureText(line).width+24);
  g.fillStyle='rgba(10,14,22,.82)';rr(x+w/2-tw/2,y+h*.82,tw,h*.12,6);g.fill();g.fillStyle='#fff';g.fillText(line,x+w/2,y+h*.88,tw-12);}
function slTrip(l,t){const{monX:x,monY:y,monW:w,monH:h}=l,im=spr('scr_trip');g.fillStyle='#0b0b0e';g.fillRect(x,y,w,h);
  if(im){const sc=Math.max(w/im.naturalWidth,h/im.naturalHeight)*1.08,iw=im.naturalWidth*sc,ih=im.naturalHeight*sc,ox=Math.sin(t*.55)*(iw-w)/2;g.save();g.beginPath();g.rect(x,y,w,h);g.clip();g.drawImage(im,Math.round(x+(w-iw)/2+ox),Math.round(y+(h-ih)/2),Math.round(iw),Math.round(ih));g.restore();}
  g.font=F(900,Math.max(12,h*.065));const tx=T('tripDeal'),tw=Math.min(w-24,g.measureText(tx).width+24);
  g.fillStyle='#ffd54a';rr(x+w-tw-14,y+h*.82,tw,h*.12,8);g.fill();g.fillStyle='#2a1a00';g.textAlign='center';g.textBaseline='middle';g.fillText(tx,x+w-tw/2-14,y+h*.88,tw-12);}
const PH_W=[['short','sns'],['short','toon'],['toon','sns'],['sns','news'],['toon','news'],['short','news'],['sns','short']],PH_S={lunch:['sns','toon','short','news'],meet:['news','sns','toon','short'],ot:['short','toon','sns','news']}; // 주차별 휴대폰 앱, 상황별 앱(PC와 겹치지 않게)
const phoneApps=()=>{const w=Math.min(6,wkIx()),k=S.ot?'ot':S.phase;const base=k&&PH_S[k]?[PH_S[k][w%PH_S[k].length],PH_S[k][(w+1)%PH_S[k].length]]:PH_W[w].slice();if(!S.endless&&fav('senior')>=2){base.push('dm');if(fav('senior')>=4)base.push('dm');}return base;};
function phoneWipe(sx,sy,sw,sh,t){const hb=TOUCH?26:22,R=T('phWipeRows'),hv=Math.round(S.heat||0),k=Math.floor(t*2.5);g.fillStyle='#0b0b0e';g.fillRect(sx,sy,sw,sh);g.fillStyle='#b23a48';g.fillRect(sx,sy,sw,hb);g.fillStyle='#fff';g.font=F(900,TOUCH?14:12);g.textAlign='center';g.textBaseline='middle';g.fillText(T('phWipe'),sx+sw/2,sy+hb/2,sw-12); // 횡령 주 사무실 폰: 기록이 한 줄씩 지워지고 수상함 숫자가 내려감
  g.textAlign='left';g.font=F(700,TOUCH?13:11);for(let i=0;i<3;i++){const tx=R[(k+i)%R.length],y=sy+hb+16+i*(TOUCH?20:18);g.fillStyle=i?'#cfd6e3':'#6b7280';g.fillText(tx,sx+8,y,sw-16);if(!i)g.fillRect(sx+8,y,Math.min(sw-16,g.measureText(tx).width),2);}
  g.textAlign='center';g.fillStyle=hv>=75?'#ff5a5f':hv>=45?'#ffb347':'#58d68d';g.font=F(900,22);g.fillText(hv+'%',sx+sw/2,sy+sh-56,sw-10);g.fillStyle='#cfd6e3';g.font=F(700,TOUCH?13:11);g.fillText(T('embHeat')+' ↓',sx+sw/2,sy+sh-30,sw-10);}
function phoneBank(sx,sy,sw,sh,t){const hb=TOUCH?26:22,im=spr('scr_stock');g.fillStyle='#0b0b0e';g.fillRect(sx,sy,sw,sh);g.fillStyle='#1f8f5a';g.fillRect(sx,sy,sw,hb);g.textAlign='left';g.textBaseline='middle';g.fillStyle='#fff';g.font=F(900,TOUCH?14:12);g.fillText(T('phBank'),sx+6,sy+hb/2,sw-12);
  if(im){const sc=sw/im.naturalWidth,ih=im.naturalHeight*sc;g.drawImage(im,sx,Math.round(sy+hb+6),sw,Math.round(ih));}
  g.textAlign='center';g.fillStyle='#58d68d';g.font=F(900,22);g.fillText(embM(S.score),sx+sw/2,sy+sh-58,sw-10);g.fillStyle='#cfd6e3';g.font=F(700,TOUCH?13:11);g.fillText(T('phBankTo')+(Math.floor(t*3)%2?'…':''),sx+sw/2,sy+sh-30,sw-10);} /* 은행 앱: 초록 머리띠·이체 그래프·옮긴 금액 */
function phoneCeo(sx,sy,sw,sh,t){const hb=TOUCH?26:22,cv=clamp(Math.round(S.corp||0),0,100);g.fillStyle='#0d1322';g.fillRect(sx,sy,sw,sh);g.fillStyle='#2f6fde';g.fillRect(sx,sy,sw,hb);g.textAlign='center';g.textBaseline='middle';g.fillStyle='#fff';g.font=F(900,TOUCH?13:11);g.fillText(T('phCeo'),sx+sw/2,sy+hb/2,sw-8);
  g.fillStyle='#7dffb0';g.font=F(900,24);g.fillText(cv+'%',sx+sw/2,sy+hb+42,sw-8);
  g.fillStyle='#252d40';rr(sx+8,sy+hb+64,sw-16,12,5);g.fill();g.fillStyle=cv>=50?'#7dffb0':'#ffb347';rr(sx+8,sy+hb+64,Math.max(4,Math.round((sw-16)*cv/100)),12,5);g.fill();
  g.fillStyle='#cfd6e3';g.font=F(700,TOUCH?12:10);g.fillText(T('ceoLunchC')+(Math.floor(t*3)%2?'':' '),sx+sw/2,sy+sh-26,sw-8);} /* 사장 주 점심 폰: 원격 점검으로 건전성 회복 */
const choiDmLines=()=>{const d=clamp(S.day||1,1,5)-1,sl=collegeSlot(),D=T('choiDm'),ex=rank()>=4&&T('choiDmExec'),arr=ex||D[sl]||D.pm,base=arr[d%arr.length];
  let msgs;if(S.covered>0&&S.coverSlot===sl){const cp=S.coverKind==='help'&&D.coveredHelp?D.coveredHelp:D.covered;msgs=cp?cp[d%cp.length]:base;}
  else{msgs=base;if(S.covered>0&&D.covered){const cp=S.coverKind==='help'&&D.coveredHelp?D.coveredHelp:D.covered;msgs=msgs.concat(cp[d%cp.length]);}}
  if((fav('senior')>=4||choiSec())&&D.hi&&!(S.covered>0&&S.coverSlot===sl))msgs=msgs.concat(D.hi[d%D.hi.length]);
  return msgs.map(([w,tx])=>{let s=secFix(tx.replace(/\{me\}/g,T('meCall')[rank()]));if(choiSec()){if(LANG==='ko')s=s.replace(/대리님/g,'실장님');else if(LANG==='en')s=s.replace(/Team Lead Choi/g,T('secName'));else if(LANG==='zh')s=s.replace(/组长/g,'室长');else if(LANG==='ja')s=s.replace(/係長/g,'室長');}return [w,s];});};
function phoneDm(sx,sy,sw,sh,t){const hb=TOUCH?26:22,fs=TOUCH?14:12,lh=TOUCH?16:14,msgs=choiDmLines(),nm=choiSec()?T('secName'):T('dmTitleChoi');
  g.fillStyle='#f5e6ee';g.fillRect(sx,sy,sw,sh);g.fillStyle='#5a2a44';g.fillRect(sx,sy,sw,hb);
  g.font=F(700,fs);g.fillStyle='#fff';g.textAlign='center';g.textBaseline='middle';g.fillText(nm+' ♥',sx+sw/2,sy+hb/2,sw-6);
  const n=Math.floor(t/2.2),av=spr('bust_senior');let by=sy+sh-6;g.font=F(700,fs);
  for(let i=n;i>=0&&by>sy+hb+6;i--){const[who,txt]=msgs[i%msgs.length],me=who==='m',ind=me?12:18,ls=wrapText(txt,sw-18-ind),bh=ls.length*lh+8;
    by-=bh;if(!me&&av)g.drawImage(av,sx+3,by,15,15);
    g.fillStyle=me?'#ffe14a':'#fff';rr(sx+(me?ind:20),by,sw-24-(me?0:2),bh,5);g.fill();
    g.fillStyle='#222';g.textAlign='left';g.textBaseline='top';ls.forEach((s2,j)=>g.fillText(s2,sx+(me?ind:20)+4,by+4+j*lh,sw-28));by-=5;}
  g.fillStyle='#5a2a44';g.fillRect(sx,sy,sw,hb);g.fillStyle='#fff';g.textAlign='center';g.textBaseline='middle';g.fillText(nm+' ♥',sx+sw/2,sy+hb/2,sw-6);}
function phoneSns(sx,sy,sw,sh,t){const hb=TOUCH?26:22,lh=TOUCH?16:13,i=Math.floor(t/3.5)%3,cap=T('snsCaps')[i],im=spr('scr_sns'+i);
  g.fillStyle='#fff';g.fillRect(sx,sy,sw,sh);g.fillStyle='#1c1e26';g.fillRect(sx,sy,sw,hb);
  g.font=F(900,TOUCH?14:12);g.fillStyle='#fff';g.textAlign='left';g.textBaseline='middle';g.fillText(T('phApp').sns,sx+6,sy+hb/2,sw-12);
  g.fillStyle='#222';g.font=F(700,TOUCH?13:11);g.fillText(cap[0],sx+6,sy+hb+10,sw-12);
  const py=sy+hb+(TOUCH?21:19),psz=sw-8;if(im)g.drawImage(im,sx+4,py,psz,psz);
  const ly=py+psz+(TOUCH?9:8);g.fillStyle=Math.floor(t*4)%2?'#ff3b6b':'#e0245e';g.font=F(900,TOUCH?14:12);g.fillText('♥ '+cap[2],sx+6,ly,sw-12);
  g.fillStyle='#222';g.font=F(700,TOUCH?14:12);g.textBaseline='top';wrapText(cap[1],sw-10).slice(0,3).forEach((ln,j)=>g.fillText(ln,sx+5,ly+(TOUCH?12:10)+j*lh,sw-10));}
function phoneToon(sx,sy,sw,sh,t){const hb=TOUCH?26:22,a=spr('scr_toon_new'),b=spr('scr_toon_new2'),bub=T('toonBub'),ph2=sw,gap=10,tot=(ph2+gap)*2,oy=-((t*14)%tot);
  g.fillStyle='#11131a';g.fillRect(sx,sy,sw,sh);
  g.save();g.beginPath();g.rect(sx,sy+hb,sw,sh-hb);g.clip();
  for(let rep=0;rep<2;rep++){const base=sy+hb+oy+rep*tot;
    [[a,0,bub[0]],[b,ph2+gap,bub[1]]].forEach(([im,dy,tx])=>{const py=Math.round(base+dy);if(im)g.drawImage(im,sx+4,py+4,sw-8,ph2-8);g.strokeStyle='#fff';g.lineWidth=2;g.strokeRect(sx+4,py+4,sw-8,ph2-8);
      if(tx){g.font=F(700,TOUCH?13:11);const tw=Math.min(sw-16,g.measureText(tx).width+10);g.fillStyle='#fff';rr(sx+7,py+7,tw,TOUCH?19:17,4);g.fill();g.fillStyle='#111';g.textAlign='left';g.textBaseline='middle';g.fillText(tx,sx+12,py+(TOUCH?16.5:15.5),tw-8);}});}
  g.restore();
  g.fillStyle='#20232c';g.fillRect(sx,sy,sw,hb);g.fillStyle='#fff';g.font=F(700,TOUCH?13:11);g.textAlign='left';g.textBaseline='middle';g.fillText(T('toonTitle'),sx+5,sy+hb/2,sw-10);}
function phoneApp(sx,sy,sw,sh,t){const k=S.pk,im=APPIMG[k]?spr(APPIMG[k]):null;g.fillStyle=k==='news'?'#f4f5f8':'#0b0b0e';g.fillRect(sx,sy,sw,sh); // 그림 앱(웹툰·중계·쇼핑·여행·주식)과 뉴스 앱
  g.textAlign='left';g.textBaseline='middle';const hb=TOUCH?26:22;g.fillStyle=k==='sports'?'#e5484d':k==='news'?'#2f6fde':'#20232c';g.fillRect(sx,sy,sw,hb);g.fillStyle='#fff';g.font=F(900,TOUCH?14:12);g.fillText(T('phApp')[k]+(k==='sports'?' · LIVE':''),sx+6,sy+hb/2,sw-12);
  if(k==='news'){const c=ctx(),wk=wkT(),L=[c.news].concat(wk&&wk.news?[dayOf(wk.news,2),dayOf(wk.news,4)]:[]).filter(Boolean);g.font=F(700,TOUCH?13:11);let yy=sy+hb+8;for(const n of L){for(const ln of wrapText(n,sw-12).slice(0,3)){g.fillStyle='#1a1d2a';g.fillText(ln,sx+6,yy+6,sw-12);yy+=TOUCH?16:14;}g.fillStyle='#d6d9e2';g.fillRect(sx+6,yy+2,sw-12,1);yy+=10;if(yy>sy+sh-20)break;}return;}
  if(im){const sc=k==='toon'?sw/im.naturalWidth*1.6:sw/im.naturalWidth,iw=im.naturalWidth*sc,ih=im.naturalHeight*sc,oy=k==='toon'?-((t*10)%Math.max(1,ih)):0,ox=k==='toon'?(sw-iw)/2:0;g.drawImage(im,Math.round(sx+ox),Math.round(sy+hb+(k==='toon'?0:(sh-hb-ih)/2)+oy),Math.round(iw),Math.round(ih));if(k==='toon')g.drawImage(im,Math.round(sx+ox),Math.round(sy+hb+oy+ih),Math.round(iw),Math.round(ih));}}
function drawPhone(t){ // 폰 딴짓: 두 손에 쥔 폰이 아래에서 올라옴, 화면엔 짧은 영상
  const im=spr('phone_hands');if(!im||S.ph<.02)return;
  const k=TOUCH?(S.phase&&!S.ot?7:8):(S.phase&&!S.ot?6:7),w=im.naturalWidth*k,h=im.naturalHeight*k,e=1-Math.pow(1-S.ph,3),x=Math.round((W*.5-w/2)/k)*k,y=Math.round((H-h+12+(1-e)*(h+40))/k)*k; // 7배(장면 6배), 폰은 8배(장면 7배): 글씨 가독성
  if(S.ot){g.save();g.globalCompositeOperation='lighter';const gr=g.createRadialGradient(x+w/2,y+h*.3,10,x+w/2,y+h*.3,w*.75);gr.addColorStop(0,'rgba(120,160,255,.18)');gr.addColorStop(1,'rgba(120,160,255,0)');g.fillStyle=gr;g.fillRect(x-w,y-h,w*3,h*2.5);g.restore();} // 밤엔 폰 불빛
  g.drawImage(im,x,y,w,h);
  const sx=x+22*k,sy=y+3*k,sw=16*k,sh=32*k,v=Math.floor(t/3.2),sv=spr('scr_short'+[0,1,2,3,5][shortI(v)]);
  g.save();g.beginPath();g.rect(sx,sy,sw,sh);g.clip();g.fillStyle='#0b0b0e';g.fillRect(sx,sy,sw,sh);
  if(EMB())(S.phase?phoneBank:phoneWipe)(sx,sy,sw,sh,t); /* 횡령 주: 폰은 딴짓이 아니라 은행 앱 송금 */
  else if(CEO()&&S.phase==='lunch')phoneCeo(sx,sy,sw,sh,t);
  else if(S.pk==='dm')phoneDm(sx,sy,sw,sh,t);
  else if(S.pk==='sns')phoneSns(sx,sy,sw,sh,t);
  else if(S.pk==='toon')phoneToon(sx,sy,sw,sh,t);
  else if(S.pk==='chat')phoneChat(sx,sy,sw,sh,t);
  else if(S.pk&&S.pk!=='short')phoneApp(sx,sy,sw,sh,t);
  else if(sv){const vw=sv.naturalWidth*k/2,vh=sv.naturalHeight*k/2;g.drawImage(sv,Math.round(sx+sw/2-vw/2),Math.round(sy+sh/2-vh/2+(Math.floor(t*8)%2)*3),vw,vh); // 도트 살짝 들썩
    g.font=F(700,TOUCH?14:12);g.fillStyle='#fff';g.textAlign='left';g.textBaseline='bottom';g.lineWidth=3;g.strokeStyle='rgba(0,0,0,.6)';const tg=wrapText(shortTag(v),sw-10).slice(0,2).reverse();tg.forEach((s2,j)=>{g.strokeText(s2,sx+5,sy+sh-5-j*(TOUCH?16:14),sw-10);g.fillText(s2,sx+5,sy+sh-5-j*(TOUCH?16:14),sw-10);});}
  g.restore();
  const m=combo();g.font=F(900,22);g.textAlign='center';g.textBaseline='middle';g.lineWidth=4;g.strokeStyle='rgba(0,0,0,.55)';
  {const ct=T(cKey(),{m}),bw=g.measureText(ct).width+20,fs=parseInt(g.font.match(/(\d+)px/)[1]),bh=fs*1.35,bx=Math.min(W-bw-12,sx+sw+16),by=Math.max(62,sy+20);g.fillStyle='rgba(20,22,28,.85)';rr(bx,by,bw,bh,8);g.fill();g.strokeText(ct,bx+bw/2,by+bh/2);g.fillStyle=CEO()&&S.phase==='lunch'?'#7dffb0':m>=CFG.comboMax?'#ffd54a':'#fff';g.fillText(ct,bx+bw/2,by+bh/2);} /* 발표자 머리와 안 겹치게 폰 오른편에 표시 */
}
function wrapText(txt,maxW){ // 좁은 폰 화면용 줄 바꿈: 띄어쓰기가 있으면 낱말 단위, 없으면(중국어) 글자 단위
  const toks=/\s/.test(txt)?txt.split(/(\s+)/).flatMap(w=>g.measureText(w).width>maxW?[...w]:[w]):[...txt],out=[];let cur='';
  for(const tk of toks){if(g.measureText(cur+tk).width>maxW&&cur.trim()&&!/^[、。，．,.？！?!」』）)ー…・]$/.test(tk)){/* 문장부호는 줄 머리에 안 보냄 */out.push(cur.trim());cur=tk.trimStart();}else cur+=tk;}
  if(cur.trim())out.push(cur.trim());return out;}
{const d0=drawPhone;drawPhone=function(t){NOFZ++;try{return d0(t);}finally{NOFZ--;}};} // 손에 든 폰 화면 글씨는 원래 크기
function phoneChat(sx,sy,sw,sh,t){ // 폰 단톡방: 그날 수다가 아래에서 위로 올라옴
  const hb=TOUCH?26:22,fs=TOUCH?14:12,lh=TOUCH?16:14;g.fillStyle='#b2c7d9';g.fillRect(sx,sy,sw,sh);g.fillStyle='#2f3d4c';g.fillRect(sx,sy,sw,hb);
  g.font=F(700,fs);g.fillStyle='#fff';g.textAlign='center';g.textBaseline='middle';g.fillText(T(rank()>=4?'gTitleUp':busted()?'gTitleB':'gTitle'),sx+sw/2,sy+hb/2,sw-6);
  const L2=gossip(),n=Math.floor(t/1.8);let by=sy+sh-4;g.font=F(700,fs);
  for(let i=n;i>=0&&by>sy+hb+2;i--){const[who,t0]=L2[i%L2.length],txt=who==='b'||who==='d'?(who==='b'?T('endWho').manager:secFix(T('endWho').senior))+': '+t0:t0,me=who==='m',ind=me?14:0,ls=wrapText(txt,sw-20-ind),bh=ls.length*lh+8,sys=who==='x'; // 폰엔 얼굴이 없어 사장님 말엔 이름을 붙임
    by-=bh;g.fillStyle=sys?'rgba(0,0,0,.25)':me?'#ffe14a':who==='b'?'#ffd0d0':i===n?'#fff9c4':'#fff';rr(sx+4+ind,by,sw-8-ind,bh,5);g.fill();
    g.fillStyle=sys?'#fff':'#222';g.textAlign='left';g.textBaseline='top';ls.forEach((s2,j)=>g.fillText(s2,sx+9+ind,by+4+j*lh,sw-16-ind));by-=4;}
  g.fillStyle='#2f3d4c';g.fillRect(sx,sy,sw,hb);g.fillStyle='#fff';g.textAlign='center';g.textBaseline='middle';g.fillText(T(rank()>=4?'gTitleUp':busted()?'gTitleB':'gTitle'),sx+sw/2,sy+hb/2,sw-6);
}
const AV={c:'bust_coworker',s:'bust_snitch',b:'bust_manager',d:'bust_senior',f1:'av_f1',f2:'av_f2',f3:'av_f3'};
const collegeSlot=()=>S.ot?'ot':S.time<30?'am':S.time<40?'lunch':S.time<70?'pm':S.time<80?'afterMeet':'late';
const collegeLines=()=>{const d=clamp(S.day||1,1,5)-1,c=T('collegeChat')[d][collegeSlot()]||T('collegeChat')[d].pm;return c.map(([w,tx])=>[w,tx.replace('{me}',T('meCall')[rank()])]);};
function slChat(l,t){ // 대학 동기 단톡방 수다: 날짜·시간대마다 대화 다름
  const{monX:x,monY:y,monW:w,monH:h}=l,hb=h*.15,L2=collegeLines(),n=Math.floor(t/1.6);
  g.fillStyle='#b2c7d9';g.fillRect(x,y,w,h);g.fillStyle='#2f3d4c';g.fillRect(x,y,w,hb);
  g.font=F(900,Math.max(12,hb*.42));g.fillStyle='#fff';g.textAlign='center';g.textBaseline='middle';
  g.font=F(900,Math.max(15,h*.11));const s0=x+12+g.measureText(T(cKey(),{m:combo()})).width+14,s1=x+w*.64; // 왼쪽 배수 글자와 오른쪽 백미러 사이
  g.font=F(900,Math.max(11,hb*.4));g.fillText(T('gTitleCollege'),(s0+s1)/2,y+hb/2,s1-s0);
  const rows=4,rh=(h-hb)/rows;
  for(let r=0;r<rows;r++){const i=n-(rows-1-r);if(i<0)continue;const[who,txt]=L2[i%L2.length],by=y+hb+r*rh+rh/2;
    g.textBaseline='middle';
    if(who==='m'){g.font=F(700,Math.max(11,rh*.28));const rx=r===0?Math.min(x+w-12,l.mirX-12):x+w-12,tw=Math.min(g.measureText(txt).width+24,rx-x-40);
      g.fillStyle='#ffe14a';rr(rx-tw,by-rh*.28,tw,rh*.56,10);g.fill();g.fillStyle='#222';g.textAlign='left';g.fillText(txt,rx-tw+12,by,tw-24);continue;}
    const av=spr(AV[who]),as=Math.round(rh*.78);g.fillStyle='#fff';rr(x+10,by-as/2,as,as,8);g.fill();
    if(av){g.save();g.beginPath();g.rect(x+10,by-as/2,as,as);g.clip();const s=as*1.48/av.naturalWidth,oy=av.naturalHeight*s*.05;g.drawImage(av,Math.round(x+10+as/2-av.naturalWidth*s/2),Math.round(by-as/2-oy),Math.round(av.naturalWidth*s),Math.round(av.naturalHeight*s));g.restore();}
    const nm=T('collegeNames')[who],bx=x+20+as;
    if(nm){g.font=F(700,Math.max(9,rh*.2));g.fillStyle='#2b3847';g.textAlign='left';g.textBaseline='top';g.fillText(nm,bx+2,by-rh*.46);}
    g.font=F(700,Math.max(11,rh*.28));const tw=Math.min(g.measureText(txt).width+24,w-as-40),bby=by-rh*.15,bbh=rh*.54;
    g.fillStyle=i===n?'#fff9c4':'#fff';rr(bx,bby,tw,bbh,10);g.fill();g.fillStyle='#222';g.textAlign='left';g.textBaseline='middle';g.fillText(txt,bx+12,bby+bbh/2,tw-24);}
}
function slStock(l,t){ // 주식 차트: 값이 오르면 점수 배수도 오름(×0.5~×2)
  const{monX:x,monY:y,monW:w,monH:h}=l,a=S.stk.length?S.stk:[100],last=a[a.length-1],pc=(last-100),up=pc>=0,[UC,DC]={ko:['#ff4d5e','#3d8bff'],zh:['#ff4d5e','#22b573'],en:['#22b573','#ff4d5e']}[LANG]||['#ff4d5e','#3d8bff'],col=up?UC:DC,P=4; // 오름·내림 색은 나라 관습대로: 한국 빨강·파랑, 중국 빨강·초록, 영어권 초록·빨강
  g.fillStyle='#10141c';g.fillRect(x,y,w,h);
  g.font=F(900,Math.max(15,h*.11));const s0=x+12+g.measureText(T(cKey(),{m:combo()})).width+14;
  g.textAlign='left';g.textBaseline='middle';g.font=F(900,Math.max(12,h*.07));g.fillStyle='#cfd6e4';g.fillText(T('stockName'),s0,y+h*.08,x+w*.64-s0);
  g.font=F(900,Math.max(16,h*.12));g.fillStyle=col;g.fillText(`${up?'▲':'▼'} ${T('stockRet',{p:(up?'+':'')+pc.toFixed(1)})}  ×${S.stockMul.toFixed(2)}`,x+14,y+h*.24,w*.62);
  const cx=x+14,cy=y+h*.36,cw=w-28,ch=h*.58,lo=Math.min(...a,90),hi=Math.max(...a,110),bw=Math.floor(cw/48/P)*P||P;
  g.fillStyle='#1d2433';for(let i=1;i<4;i++)g.fillRect(cx,Math.round(cy+ch*i/4/P)*P,cw,2);
  const Y=v=>Math.round((cy+ch*(1-(v-lo)/(hi-lo)))/P)*P;g.fillStyle='rgba(255,255,255,.25)';g.fillRect(cx,Y(100),cw,2); // 산 값 기준선
  for(let i=1;i<a.length;i++){const o=a[i-1],c=a[i],yy=Math.min(Y(o),Y(c)),hh=Math.max(P,Math.abs(Y(o)-Y(c)));g.fillStyle=c>=o?UC:DC;g.fillRect(cx+(i-1)*bw,yy,bw-P/2,hh);} // 4픽셀 격자에 맞춘 막대
  const nb=h*.09,ny=y+h-nb;g.fillStyle='#ffd54a';g.fillRect(x,ny,w,nb); // 아래 속보 띠: 그날 상황
  g.save();g.beginPath();g.rect(x,ny,w,nb);g.clip();g.font=F(900,Math.max(11,nb*.62));g.fillStyle='#1a1a1a';g.textAlign='left';g.textBaseline='middle';
  const news=ctx().news,nw=g.measureText(news).width+80,off=(t*70)%nw;for(let k=0;k<3;k++)g.fillText(news,Math.round((x+w-off+k*nw-nw)/4)*4,ny+nb/2);g.restore();
}
const shortI=v=>(v+(S.day||1)*2)%5,shortTag=v=>{const i=shortI(v);return v%2&&(i===0||i===4)?ctx().tag:T('tags')[i];}; // 직장인 영상에만 그 주 화제 태그
function slShort(l,t){
  const{monX:x,monY:y,monW:w,monH:h}=l,pw=Math.min(w*.46,h*.6),px=x+(w-pw)/2;
  g.fillStyle='#0b0b0e';g.fillRect(x,y,w,h);
  const v=Math.floor(t/3.2),k=Math.min(1,(t%3.2)/.25),oy=(1-k)*h; // 3.2초마다 다음 영상으로 넘김
  const BG=[['#ff9a8b','#ff6a88'],['#a1c4fd','#c2e9fb'],['#f6d365','#fda085']][v%3];
  g.save();g.beginPath();g.rect(px,y,pw,h);g.clip();g.translate(0,oy);
  const gr=g.createLinearGradient(0,y,0,y+h);gr.addColorStop(0,BG[0]);gr.addColorStop(1,BG[1]);g.fillStyle=gr;g.fillRect(px,y,pw,h);
  const cx=px+pw/2,b=Math.sin(t*8),sv=spr('scr_short'+[0,1,2,3,5][shortI(v)]); // 영상 여섯 가지: 날마다 시작이 달라짐
  if(sv){g.drawImage(sv,px,y+Math.round(b*2),pw,h);} // 짧은 영상: 도트 그림이 살짝 들썩
  else if(v%3===0)person(cx+b*pw*.06,y+h*.86,h*.55,'#2d2d3a','#f3d2b8',true,Math.abs(b)*h*.04);
  else if(v%3===1){g.fillStyle='#f0a050';circ(cx,y+h*.62,h*.2);g.beginPath();g.moveTo(cx-h*.18,y+h*.52);g.lineTo(cx-h*.12,y+h*.3+b*h*.02);g.lineTo(cx-h*.04,y+h*.45);g.fill();
    g.beginPath();g.moveTo(cx+h*.18,y+h*.52);g.lineTo(cx+h*.12,y+h*.3-b*h*.02);g.lineTo(cx+h*.04,y+h*.45);g.fill();
    g.fillStyle='#222';circ(cx-h*.07,y+h*.6,h*.025);circ(cx+h*.07,y+h*.6,h*.025);}
  else{g.fillStyle='#fff';g.beginPath();g.ellipse(cx,y+h*.62,pw*.36,h*.06,0,0,Math.PI*2);g.fill();
    g.fillStyle='#e8f0f4';g.beginPath();g.arc(cx,y+h*.62,pw*.34,0,Math.PI);g.fill();
    g.strokeStyle='#f5c542';g.lineWidth=3;for(let i=-2;i<=2;i++){g.beginPath();g.moveTo(cx+i*pw*.06,y+h*.6);g.quadraticCurveTo(cx+i*pw*.08,y+h*.45,cx+i*pw*.03+b*4,y+h*.38);g.stroke();}
    g.strokeStyle='rgba(255,255,255,.7)';for(const sx of[-1,1]){g.beginPath();g.moveTo(cx+sx*pw*.15,y+h*.35);g.quadraticCurveTo(cx+sx*pw*.2,y+h*.25,cx+sx*pw*.14,y+h*.15);g.stroke();}}
  g.fillStyle='#fff';g.font=F(900,Math.max(10,h*.06));g.textAlign='center';g.textBaseline='middle';
  g.fillStyle='#ff3b6b';g.fillText('♥',px+pw-h*.07,y+h*.5);g.fillStyle='#fff';g.font=F(700,Math.max(9,h*.045));
  g.fillText(T('likes')((v*37%90+10)+(v%9)/10),px+pw-h*.07,y+h*.57);
  g.textAlign='left';g.font=F(700,Math.max(9,h*.05));g.fillText(shortTag(v),px+8,y+h*.93,pw-16);
  g.restore();
}
function slDrama(l,t){
  const{monX:x,monY:y,monW:w,monH:h}=l;
  const dv=Math.floor(t/7.8+(S.day||1))%3,dm=spr(dv?'scr_drama'+dv:'scr_drama'); // 드라마 장면 셋이 번갈아 나옴
  if(dm){g.drawImage(dm,x,y,w,h);g.fillStyle='rgba(200,225,255,.55)'; // 빗줄기(4px 격자에 맞춘 효과)
    if(!dv)for(let i=0;i<22;i++){const rx=x+Math.floor(((i*53+t*90)%w)/4)*4,ry=y+Math.floor(((i*37+t*260)%h)/4)*4;g.fillRect(rx,ry,4,8);}}else{ // 도트 드라마 장면이 없을 때만 예전 그림
  const gr=g.createLinearGradient(0,y,0,y+h);gr.addColorStop(0,'#ffb6c9');gr.addColorStop(1,'#b59cff');
  g.fillStyle=gr;g.fillRect(x,y,w,h);
  g.fillStyle='#7d5fb8';g.fillRect(x,y+h*.74,w,h*.26);
  const s=h*.5,b=Math.sin(t*2)*s*.02;
  person(x+w*.4,y+h*.76,s,'#2d2d3a','#f3d2b8',false,b);
  person(x+w*.6,y+h*.76,s*.92,'#c23b5a','#f6d7c3',true,-b);
  const hs=h*.05*(1+.15*Math.sin(t*6));g.fillStyle='#ff3b6b';
  g.beginPath();g.moveTo(x+w*.5,y+h*.36+hs);g.bezierCurveTo(x+w*.5-hs*2,y+h*.36-hs*.6,x+w*.5-hs*.6,y+h*.36-hs*1.8,x+w*.5,y+h*.36-hs*.6);
  g.bezierCurveTo(x+w*.5+hs*.6,y+h*.36-hs*1.8,x+w*.5+hs*2,y+h*.36-hs*.6,x+w*.5,y+h*.36+hs);g.fill();}
  const line=T('lines')[dv*3+Math.floor((t%7.8)/2.6)]; /* 장면(7.8초)마다 그 장면 대사 셋 */g.font=F(700,Math.max(11,h*.072));
  const tw=g.measureText(line).width;g.fillStyle='rgba(0,0,0,.6)';rr(x+w/2-tw/2-10,y+h*.83,tw+20,h*.1,6);g.fill();
  g.fillStyle='#fff';g.textAlign='center';g.textBaseline='middle';g.fillText(line,x+w/2,y+h*.88);
  g.fillStyle='rgba(0,0,0,.35)';g.fillRect(x,y+h-5,w,5);g.fillStyle='#ff3b5c';g.fillRect(x,y+h-5,w*((t*.013)%1),5);
}
function bossFig(cx,fy,s,facing,who){ // facing: 's' 나를 봄, 'e' 오른쪽으로 걸음, 'w' 왼쪽으로 걸음(옆모습을 뒤집음)
  {const w0=who||'boss',f0=facing==='w'?'e':facing,im=spr(`fig_${w0}_${f0}`)||spr(`fig_${w0}_n`)||spr(`fig_${w0}_e`)||spr(`fig_${w0}_s`);if(im){const nh=who==='manager'?70:im.naturalHeight;let hh=s*.95*nh/70;if(who!=='manager'&&hh/im.naturalHeight>=2)hh=Math.round(hh/im.naturalHeight)*im.naturalHeight; // 사장님 키(70px) 기준으로 인물별 키 차이 유지, 김 부장은 자연스러운 비례로 확대
    if(facing==='w'){g.save();g.translate(Math.round(cx),0);g.scale(-1,1);sprAt(im,0,fy,hh);g.restore();}else sprAt(im,cx,fy,hh);return;}}
  facing=facing==='s';
  const bw=s*.42,bh=s*.62,top=fy-bh,hr=s*.14,hy=top-hr*.75,cl=who==='cleaner',mg=who==='manager';
  g.fillStyle=cl?'#4b8bbe':mg?'#5b6270':who==='son'?'#e0a030':'#2b2f3a';rr(cx-bw/2,top,bw,bh,bw*.2);g.fill();
  g.fillStyle='#1b1e25';g.fillRect(cx-1,fy-bh*.42,2,bh*.42);
  if(cl){g.strokeStyle='#8a6a3a';g.lineWidth=Math.max(1,s*.03);g.beginPath();g.moveTo(cx+bw*.45,top+bh*.15);g.lineTo(cx+bw*.8,fy);g.stroke();
    g.fillStyle='#c8c8c8';g.fillRect(cx+bw*.62,fy-s*.04,bw*.4,s*.05);}
  else if(facing&&who!=='son'){g.fillStyle='#f4f4f4';g.beginPath();g.moveTo(cx-bw*.18,top);g.lineTo(cx+bw*.18,top);g.lineTo(cx,top+bh*.3);g.fill();
    g.fillStyle='#c92a2a';g.fillRect(cx-bw*.05,top+bh*.02,bw*.1,bh*.3);}
  g.fillStyle='#efc6a0';circ(cx,hy,hr);
  if(cl){g.fillStyle='#e86a6a';g.beginPath();g.arc(cx,hy-hr*.1,hr*1.05,Math.PI,Math.PI*2);g.fill();}
  else if(mg){g.fillStyle='#2a2a2a';circ(cx-hr*.9,hy,hr*.25);circ(cx+hr*.9,hy,hr*.25);
    if(facing){g.beginPath();g.ellipse(cx,hy+hr*.4,hr*.35,hr*.12,0,0,Math.PI*2);g.fill();}}
  else{g.fillStyle='#2a2a2a';if(facing){g.beginPath();g.arc(cx,hy-hr*.2,hr*1.02,Math.PI*1.05,Math.PI*1.95);g.fill();}else circ(cx,hy-hr*.05,hr*1.02);}
  if(facing){g.fillStyle='#1d1d1d';circ(cx-hr*.4,hy+hr*.05,Math.max(1,hr*.16));circ(cx+hr*.4,hy+hr*.05,Math.max(1,hr*.16));}
}
function drawMirror(l,t){
  const{mirX:x,mirY:y,mirW:w,mirH:h}=l;
  const near=B.kind!=='pass'&&(B.st==='in'||B.st==='rush'||B.st==='turn')?clamp((B.d-.35)/.65,0,1):0; // 다가올수록 테두리가 붉게 깜빡
  if(tmMode()){g.fillStyle='#181b22';g.fillRect(x-16,y+h-32,16,18);g.fillStyle='#3a4252';g.fillRect(x-14,y+h-29,12,5);}
  g.fillStyle='#111';rr(x-5,y-5,w+10,h+10,9);g.fill();
  if(near>0){g.strokeStyle=`rgba(255,60,60,${near*(.55+.45*Math.sin(t*(8+10*near)))})`;g.lineWidth=4+4*near;rr(x-5,y-5,w+10,h+10,9);g.stroke();}
  g.save();rr(x,y,w,h,6);g.clip();
  g.fillStyle='#cfc7b6';g.fillRect(x,y,w,h);
  const mb=spr('mirror_bg'),vx=x+w*.5,farY=y+h*.55;
  const dw=w*.13,dh=h*.34;
  if(mb){g.drawImage(mb,x,y,w,h);if(S.door>.02){g.fillStyle=`rgba(8,8,18,${.9*S.door})`;g.fillRect(x+w*4/160,y+h*14/100,w*13/160*S.door,h*77/100);}
    const ws=spr('wet_sign');if(ws&&(S.wet>0||B.wet))sprAt(ws,x+w*.34,y+h*.98,h*.3);} // 내 뒤 사무실. 왼쪽 문이 열리면 문짝 자리가 캄캄해짐
  else{
  g.fillStyle='#8b9097';g.beginPath();g.moveTo(x-w*.1,y+h);g.lineTo(x+w*1.1,y+h);g.lineTo(vx+w*.2,farY);g.lineTo(vx-w*.2,farY);g.fill();
  g.fillStyle='#bdb4a1';g.fillRect(vx-w*.2,y+h*.12,w*.4,farY-y-h*.12);
  const dx=vx-dw/2,dy=farY-dh;
  g.fillStyle='#1a1a1a';g.fillRect(dx-2,dy-2,dw+4,dh+2);
  g.fillStyle='#7a5a3a';g.fillRect(dx,dy,dw*(1-S.door*.85),dh);}
  const vis=['in','pause','mop','fakeback','rush','turn','watch','out'].includes(B.st)||(B.st==='door'&&S.door>.3);
  if(vis){
    const d=B.d,e=B.kind==='pass'?0:d*d*d,cross=B.st==='out'&&B.cross,still=B.st==='turn'||B.st==='watch'; // 사무실을 가로질러 내 뒤로, 가까워질수록 커짐. 그냥 지나갈 땐 안 커짐
    const s=h*(.62+.88*e),px=x+w*mirU(),fwd=B.from==='R'?'w':'e',back=B.from==='R'?'e':'w';
    const walk=!still&&B.st!=='pause'&&B.st!=='mop'&&B.st!=='door',fy=y+h*(.93+.32*e)-(walk?Math.abs(Math.sin(t*9))*s*.025:0);
    bossFig(px+(B.st==='mop'?Math.sin(t*9)*w*.05:still?Math.sin(t*1.5)*w*.03:0),fy,s,still?'s':B.st==='fakeback'||(B.st==='out'&&!cross)?back:fwd,B.who);
  }
  const dk=darkLv();if(dk){g.fillStyle=`rgba(6,10,26,${dk})`;g.fillRect(x,y,w,h);}
  g.fillStyle='rgba(255,255,255,.18)';g.beginPath();g.moveTo(x+w*.15,y);g.lineTo(x+w*.32,y);g.lineTo(x+w*.08,y+h);g.lineTo(x-w*.09,y+h);g.fill();
  g.restore();
  if(wkIx()===0&&S.day===1&&!S.firstWatchDone&&['door','in','turn','watch'].includes(B.st)){
    const urg=S.hold&&(B.st==='turn'||B.st==='watch'),safe=!S.hold&&(B.st==='turn'||B.st==='watch'),pulse=.6+.4*Math.sin(t*(urg?18:10));
    g.save();g.strokeStyle=urg?`rgba(255,80,60,${pulse})`:safe?'rgba(125,255,176,.85)':`rgba(255,213,74,${pulse})`;g.lineWidth=urg?8:safe?5:6;rr(x-10,y-10,w+20,h+20,12);g.stroke();
    if(urg){g.strokeStyle=`rgba(255,80,60,${pulse})`;g.lineWidth=8;rr(l.monX-6,l.monY-6,l.monW+12,l.monH+12,12);g.stroke();}
    const tx=T(urg?'mirRelease':safe?'mirWork':'mirFirst');g.font=F(900,TOUCH?(urg?24:20):(urg?20:17));const tw=g.measureText(tx).width+26,bx=clamp(x+w/2-tw/2,12,W-tw-12),by=h>=100?y+h-38:y+h+14;
    g.fillStyle='rgba(12,16,34,.9)';rr(bx-3,by-3,tw+6,40,10);g.fill();g.fillStyle=urg?'#ff5a5f':safe?'#7dffb0':'#ffd54a';rr(bx,by,tw,34,8);g.fill();
    g.fillStyle=urg?'#fff':safe?'#102418':'#1a1d2a';g.textAlign='center';g.textBaseline='middle';g.fillText(tx,bx+tw/2,by+17);g.restore();
  }
}
function drawShadow(l,t){
  const sh=S.shadow;if(sh<.02)return;
  g.fillStyle=`rgba(0,0,0,${.32*sh})`;g.fillRect(0,0,W,H);
  const r=Math.min(W,H)*.16,cx=W*.74,cy=H-r*.9;
  const sil=silhouette('bust_'+(B.who||'boss'));
  if(sil){g.globalAlpha=.75*sh;sprAt(sil,cx,H+r*.3,r*3.4);g.globalAlpha=1;}
  else{g.fillStyle=`rgba(10,10,14,${.6*sh})`;circ(cx,cy-r*1.2,r*.75);
  g.beginPath();g.ellipse(cx,cy+r*.8,r*1.8,r*1.3,0,Math.PI,Math.PI*2);g.fill();}
  g.font=F(900,r*.55);g.textAlign='center';g.textBaseline='middle';g.fillStyle=`rgba(255,220,120,${sh})`;
  g.fillText(B.st==='turn'?'?':T('hmm'),cx+r*.9,cy-r*2);
}
function drawFx(){
  if(S.pts&&S.pts.length){for(const p of S.pts){g.globalAlpha=Math.max(0,1-p.age/p.life);g.fillStyle=p.col;g.fillRect(Math.round(p.x-p.sz/2),Math.round(p.y-p.sz/2),p.sz,p.sz);}g.globalAlpha=1;}
  const misUp=!!(S.mis&&needWork()&&!S.phase&&S.freeze<=0&&!S.hold&&Hr.st!=='ask');
  for(const f of S.fx){const a=Math.min(1,(1-f.age/f.life)/.35),sc=(f.pop?1+.4*Math.max(0,1-f.age*5):1)*(TOUCH?1.3:1);
    let fy=f.y-f.rise*f.age,sz=f.sz,fxLifted=false;if(CEO()&&Ws.room===0&&!S.phase&&Hr.q&&fy>=388&&fy<=576){fy=602-Math.min(8,f.rise*f.age);sz=Math.min(sz,22);} /* 사장실 전화 말풍선·버튼 위는 어떤 알림도 덮지 않게 아래로 피함 */
    else if(misUp&&fy>=244&&fy<=576){fy=148+Math.min(76,Math.max(0,(fy-244)*.45));sz=Math.min(sz,22);fxLifted=true;} /* 업무 카드가 뜬 상태에서는 알림을 카드 위쪽으로 올려 문제 가림 방지 */
    g.globalAlpha=Math.max(0,a);g.font=F(900,sz*sc);{const tw=g.measureText(f.txt).width,mx=fxLifted&&tmMode()?L().mirX-64:W-48;if(tw>mx)g.font=F(900,sz*sc*mx/tw);} /* 언어마다 길이가 달라 화면 밖으로 나가면 글씨를 줄임 */g.textAlign=f.align||'center';g.textBaseline='middle';
    let fxX=f.x;if(f.box||fxLifted){const bw=g.measureText(f.txt).width+28,bh=sz*sc*1.5,maxX=fxLifted&&tmMode()?L().mirX-12-bw/2:W-bw/2-12;fxX=clamp(f.x,bw/2+12,Math.max(bw/2+12,maxX));if(f.box){g.fillStyle='rgba(10,14,22,.85)';rr(fxX-bw/2,fy-bh/2,bw,bh,10);g.fill();}} /* 주 첫날 안내: 배경 위에서도 읽히고 화면 밖·거울에 안 가리게 */g.fillStyle=f.col;g.lineWidth=5;g.strokeStyle='rgba(0,0,0,.5)';g.strokeText(f.txt,fxX,fy);
    g.fillStyle=f.col;g.fillText(f.txt,fxX,fy);}
  g.globalAlpha=1;
}
function drawCaught(l,t){
  const k=Math.min(1,((S.cTip?3.6:2.3)-S.freeze)*5);
  g.fillStyle=`rgba(40,0,0,${.75*k})`;g.fillRect(0,0,W,H);
  const s=Math.min(W*.9,H*.62)*(0.85+.15*k),who=S.caughtBy;
  if(who==='cam'){const cm=spr('bust_cam');
    if(cm){const camY=Math.round(H*.82),camH=cm.naturalHeight*2;sprAt(cm,W/2,camY,camH);if(Math.floor(t*3)%2){g.font=F(900,22);const rt=T('recShort'),rw=g.measureText(rt).width+42,rx=W/2-rw/2,ry=camY-camH-40;g.fillStyle='rgba(12,16,34,.85)';rr(rx,ry,rw,32,8);g.fill();g.fillStyle='#e5484d';circ(rx+16,ry+16,7);g.textAlign='left';g.textBaseline='middle';g.fillText(rt,rx+30,ry+16);}}
    else{const cw=Math.min(W*.6,340),ch=cw*.45,x0=W/2-cw/2,y0=H*.8-ch/2;
    g.fillStyle='#d8d8d8';rr(x0,y0,cw,ch,14);g.fill();g.fillStyle='#333';circ(x0+cw*.8,y0+ch/2,ch*.32);
    g.fillStyle='#111';circ(x0+cw*.8,y0+ch/2,ch*.2);
    if(Math.floor(t*3)%2){g.fillStyle='#e5484d';circ(x0+cw*.13,y0+ch*.3,ch*.08);g.font=F(900,ch*.18);g.textAlign='left';g.textBaseline='middle';g.fillText(T('recShort'),x0+cw*.22,y0+ch*.3);}}}
  else bust(W/2,H+s*.08,s,'angry',who==='share'?'boss':who==='scan'?'hr':who); /* 화면 공유는 회의에 있던 사장님 얼굴 */
  const ln=S.lunchC?(EMB()?T('cLunchE'):(T('cLunch')[who]||T('cLunch').def)):S.laxC?(S.phase==='meet'&&T('cLaxMeet')?(T('cLaxMeet')[who]||T('cLaxMeet').boss):who==='boss'&&rank()>=6?T('cLaxB6'):T('cLax')[who]||T('cLax').boss):S.selfC||rank()>=5?(S.docC?T('cDocE')[who==='tax'?'tax':'def']:EMB()?(S.caughtPh?T('cSelfE').ph:T('cSelfE')[who==='guest'?Wt.gk:who]||T('cSelfE').tax):rank()>=6&&who==='boss'?T('cSelfB6'):(S.caughtPh||S.phase==='meet')&&T('cSelfPh')&&T('cSelfPh')[who]?T('cSelfPh')[who]:T('cSelf')[who]||T('cSelf').boss) /* 상무부터는 들킨 길과 상관없이 직급에 맞는 대사 */:T({snitch:'cSnitch',senior:'cSenior',manager:'cManager',son:'cSon',share:'cShare',hr:'cHr',cam:'cCam',scan:Sc.kind==='wifi'?'cScanW':'cScan'}[who]||'cBoss'),txt=(who==='snitch'?fixK:x=>x)(Array.isArray(ln)?ln[S.cLine%ln.length]:ln).replace(/\{me\}/g,T('meCall')[rank()]);
  if(who==='share'){const ch=T('chat'),n=Math.min(ch.length*2,Math.floor((2.3-S.freeze)*6));g.font=F(900,24);g.textAlign='left';g.textBaseline='middle';
    for(let i=0;i<n;i++){const m=ch[(i*3+S.cLine)%ch.length],y=H-60-i*44,x=40+((i*137+S.cLine*29)%Math.max(1,W*.25)),w=g.measureText(m).width+28;
      g.fillStyle='rgba(31,111,235,.92)';rr(x,y-18,w,36,10);g.fill();g.fillStyle='#fff';g.fillText(m,x+14,y);}}g.font=F(900,Math.max(20,Math.min(W*.06,40)));
  const tw=g.measureText(txt).width,by=Math.max(64,H*.12);
  g.fillStyle='#fff';rr(W/2-tw/2-18,by,tw+36,Math.max(46,Math.min(W*.06,40)*1.6),14);g.fill();
  g.fillStyle='#222';g.textAlign='center';g.textBaseline='middle';g.fillText(txt,W/2,by+Math.max(23,Math.min(W*.06,40)*.8));
  if(S.cTip){const tp=T('cTip')[S.cTip],fs=Math.max(18,Math.min(W*.045,30)),ty=by+Math.max(46,Math.min(W*.06,40)*1.6)+fs*1.4;g.font=F(900,fs);const tw2=g.measureText(tp).width;g.fillStyle=`rgba(255,213,74,${.85+.15*Math.sin(t*8)})`;rr(W/2-tw2/2-16,ty-fs*.9,tw2+32,fs*1.8,12);g.fill();g.fillStyle='#222';g.fillText(tp,W/2,ty);}
  g.save();g.translate(W*.78,H*.46);g.rotate(-.18); /* 경고 도장은 얼굴 옆 빈자리 */g.font=F(900,Math.max(30,Math.min(W*.1,64)));
  g.strokeStyle='#e5484d';g.lineWidth=5;const st=T('strike',{a:S.strikes,b:CFG.strikes}),sw=g.measureText(st).width;
  g.strokeRect(-sw/2-16,-Math.min(W*.1,64)*.7,sw+32,Math.min(W*.1,64)*1.4);g.fillStyle='#e5484d';g.fillText(st,0,4);g.restore();
}
function hud(){
  if(S.day==null)return;$('hint').style.visibility=(EMB()&&S.pm>.02)||S.ph>.02||S.phase==='lunch'||Hr.st==='ask'?'hidden':''; /* 횡령·폰 들기·점심·질문 창과 겹치지 않게 */if(TOUCH&&CEO()&&!S.phase)$('hint').hidden=true;
  if(S.endless){$('hDay').textContent=T('hudEndless',{t:mmss(S.time)});$('hScore').textContent=T('hudEScore',{s:Math.floor(S.score).toLocaleString()});$('hBar').style.width='0%';}
  else if(CEO()){$('hDay').textContent='['+T('ranks')[rank()]+'] '+T('hudDay',{w:T('wdays')[clamp(S.day||1,1,5)-1],d:dayNo(),c:clock()})+(lunch()?T('hudLunch'):meet()?T('hudMeet'):'');$('hScore').textContent=T('hudCorp',{p:Math.round(S.corp)});$('hBar').style.width=S.corp+'%';}
  else{$('hDay').textContent='['+T('ranks')[rank()]+'] '+T('hudDay',{w:T('wdays')[clamp(S.day||1,1,5)-1],d:dayNo(),c:clock()})+(S.ot?T('hudOt'):lunch()?T('hudLunch'):meet()?T('hudMeet'):'');
  $('hScore').textContent=(EMB()?T('hudScoreE',{s:embM(S.score),g:embM(goal())}):T(WATCH()?'hudScoreW':'hudScore',{s:Math.floor(S.score).toLocaleString(),g:goal().toLocaleString()}))+(needWork()?T('hudWork',{p:Math.floor((S.work||0)*100)}):'');
  $('hBar').style.width=Math.min(100,S.score/goal()*100)+'%';}
  {const w=!S.endless&&!CEO()&&needWork();$('hWorkBar').hidden=!w;if(w)$('hWork').style.width=Math.min(100,(S.work||0)*100)+'%';} // 업무 막대(초록)
  {const e=rank()===4&&!S.endless&&S.week&&typeof execLim==='function',c=e?(S.week.caught||0):0,lim=e?execLim():0;$('hExec').hidden=!e;if(e){$('hExec').textContent=T('hudExec',{a:c,b:lim});$('hExec').classList.toggle('hot',c>=lim-1);}} // 부장 주: 임원 심사 들킨 횟수
  if(CEO()){const w=S.week||{},f=clamp(w.fails||0,0,5),av=w.cd?Math.floor(w.corp/w.cd):null;$('hStrike').textContent=T('hudFall')+'●'.repeat(f)+'○'.repeat(5-f)+(av!=null?' · '+T(TOUCH?'hudAvgS':'hudAvg',{p:av,c:CFG.saveCorp}):'');$('hStrike').className=f>=4||av!=null&&av<CFG.saveCorp?'s2':f>=1?'s1':'';}else{const k=clamp(S.strikes,0,CFG.strikes);$('hStrike').textContent=T('hudStrike')+'●'.repeat(k)+'○'.repeat(CFG.strikes-k);$('hStrike').className=k>=2?'s2':k===1?'s1':'';}
}
let last=performance.now();
function loop(now){let d=Math.min(.25,(now-last)/1000);last=now;try{padPoll();}catch(e){} // 느린 휴대폰(초당 20장 아래)에서도 게임 시간이 제 속도로 가게 0.05초씩 나눠 진행
  requestAnimationFrame(loop); /* 오류가 나도 다음 장면은 꼭 그림 */try{while(d>1e-4&&S.running&&!S.paused){const dt=Math.min(.05,d);d-=dt;const k=(S.slow>0?.35:1)*(typeof SAVE!=='undefined'&&SAVE.set.slow&&!S.endless?.8:1);S.slow=Math.max(0,S.slow-dt);step(dt*k);}if(S.running||now-(S.idleDraw||0)>250){S.idleDraw=now;draw(now/1000);hud();}}catch(e){console.error(e);}} // 메뉴·엔딩처럼 멈춘 동안엔 초당 4장만 그림(배터리)
// 시험용 빨리 감기
if(/[?&]qa\b/.test(location.search))window.ff=s=>{for(let i=0;i<s*30;i++)if(S.running)step(1/30);draw(performance.now()/1000);hud();return 'ok';};
S.day=1;S.strikes=0;startDay();S.running=false;
requestAnimationFrame(loop);
