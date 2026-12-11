// 메뉴·저장·설정·일시정지·하루 끝 화면
const DESK=window.desktop||null; // 윈도우판(일렉트론)에서만 있음
const NATIVE=!!(window.Capacitor&&Capacitor.isNativePlatform&&Capacitor.isNativePlatform()); // 안드로이드·iOS 네이티브 앱
const QA=/[?&]qa\b/.test(location.search); // 시험용: 모든 날짜·시점 바로 고르기
const SAVE_KEY='bnl_save_v1';
const osKey=()=>(typeof window!=='undefined'&&window.ONESTORE&&window.ONESTORE.saveKey)||SAVE_KEY;
if(QA&&/[?&]reset=1\b/.test(location.search)){try{if(typeof TOSS!=='undefined'&&TOSS.storage)TOSS.storage.remove(SAVE_KEY);localStorage.removeItem(osKey());localStorage.removeItem(SAVE_KEY);sessionStorage.clear();}catch(e){}try{const u=new URL(location.href);u.searchParams.delete('reset');history.replaceState(null,'',u.pathname+u.search+u.hash);}catch(e){}}
function defLang(){const l=(new URLSearchParams(location.search).get('lang')||(typeof window!=='undefined'&&window.__osPreferredLang)||navigator.language||'en').toLowerCase();return l.startsWith('zh')?'zh':l.startsWith('ko')?'ko':l.startsWith('ja')?'ja':'en';}
const APP_VER='20261211os18',VER=APP_VER;
const readRaw=()=>{let r=null;try{if(DESK&&DESK.loadSave)r=DESK.loadSave();}catch(e){}if(!r&&typeof TOSS!=='undefined'&&TOSS.storage)try{r=TOSS.storage.get(SAVE_KEY);}catch(e){}if(!r)try{r=localStorage.getItem(osKey())||localStorage.getItem(SAVE_KEY);}catch(e){}return r;}; // 윈도우판·토스·원스토어 playerId 저장소 우선
const BOOT_AT=Date.now();let LAST_REW_AT=0; // 앱 실행 후 2분 보호 · 전면/보상형 모두 150초(2판 단위) 통일 유예
const cleanSnap=()=>({fav:{},ev:0,evB:0,choiR:null,life:null,stayK:null});
const makeSnap=o=>({fav:Object.assign({},o&&o.fav||{}),ev:(o&&o.ev)||0,evB:(o&&o.evB)||0,choiR:(o&&o.choiR)||null,life:o&&o.life?JSON.parse(JSON.stringify(o.life)):null,stayK:(o&&o.stayK)||null});
const applySnap=(dst,sn)=>{const p=makeSnap(sn);dst.fav=p.fav;dst.ev=p.ev;dst.evB=p.evB;dst.choiR=p.choiR;dst.life=p.life;dst.stayK=p.stayK;};
// 날마다 아침 호감도를 적어 두고, 같은 주의 지난 날을 다시 하면 그 아침 값으로 (못 마친 하루를 되풀이해 호감을 쌓지 않게)
const dayFavBox=()=>{if(S.rp!=null)return S.rpState.days||(S.rpState.days={});const w=SAVE.wk||0;if(!SAVE.dayFav||SAVE.dayFav.w!==w)SAVE.dayFav={w};return SAVE.dayFav;};
function mornFav(d,weekStart){const b=dayFavBox(),st=stObj(),m=b[d];if(m&&!weekStart){st.fav=Object.assign({},m.fav);st.choiR=m.choiR;}else b[d]={fav:Object.assign({},st.fav),choiR:st.choiR||null};}
const SAVE=(()=>{let d={};const raw=readRaw();try{d=JSON.parse(raw)||{}}catch(e){try{localStorage.setItem(SAVE_KEY+'_broken_'+Date.now(),raw)}catch(_){}}
  if(d.run&&!(d.run.day>=1&&d.run.day<=5&&d.run.strikes>=0&&d.run.strikes<3))d.run=null;
  d.ach=Object.assign({},d.ach);d.ends=Object.assign({},d.ends);d.endWho=Object.assign({},d.endWho);if(d.best>=1)d.ach.FIRST_SHIFT=1;if(d.seenEnd){d.ach.SURVIVE_7=1;d.ends.normal=1;} // 뱃지·엔딩 모음 (예전 저장은 기록에서 되살림)
  return Object.assign({best:0,bestE:0,maxDay:1,run:null,seenEnd:false,rank:0,xp:0,wk:0,fav:{},ev:0,evB:0},d,{set:Object.assign({lang:defLang(),vol:.6,full:false},d.set)});})();
if(SAVE.wk>6)SAVE.wk=6;SAVE.rank=Math.min(SAVE.rank||0,SAVE.wk||0); // 예전 특진으로 어긋난 저장: 직급을 주차에 맞춤
const KEEP=['set','slots','seenG','prolog','tipC','lastAd','hintMeet','sv2','sv3','ach','ends','endWho','medals','medalQ','best','bestE','bestWk','eOpen','seenEnd','bothTip','dmNoti','cwNoti','snNoti','execNoti','hrNoti','giftN','hostN','callN','hardN','golfT','lunchN','scN','spyN','cat','affN','dateN','datePl','otFree','workPerf','streak','lastDay','dailyBest'],GDEF={maxDay:1,run:null,rank:0,xp:0,wk:0,fav:{},ev:0,evB:0,choiR:null,life:null,lifeCeo:null,stayK:null,jailRet:null,mainRun:null,dayFav:null,wkSnap:null,st4:0}; // 도감·훈장·최고기록·출석·설정은 계정 영구 보관, 한 주 진행만 초기화 대상
const gameOf=o=>{const p={};for(const k in o)if(!KEEP.includes(k))p[k]=o[k];return JSON.parse(JSON.stringify(p));};
function freshGame(){for(const k in SAVE)if(!KEEP.includes(k))delete SAVE[k];Object.assign(SAVE,JSON.parse(JSON.stringify(GDEF)));}
const mergeMeta=p=>{if(!p)return;for(const k of['ach','ends','medals','endWho'])if(p[k])Object.assign(SAVE[k],p[k]);SAVE.best=Math.max(SAVE.best||0,p.best||0);SAVE.bestE=Math.max(SAVE.bestE||0,p.bestE||0);SAVE.bestWk=Math.max(SAVE.bestWk||0,p.bestWk||0,p.wk||0);SAVE.workPerf=(SAVE.workPerf||0)|(p.workPerf||0);if(p.eOpen)SAVE.eOpen=true;if(p.seenEnd)SAVE.seenEnd=true;};
if(!SAVE.sv3){SAVE.ach=SAVE.ach||{};SAVE.ends=SAVE.ends||{};SAVE.medals=SAVE.medals||{};SAVE.fav=SAVE.fav||{};if(SAVE.resume&&SAVE.resume.p){const rp=SAVE.resume.p;mergeMeta(rp);for(const k in rp)if(!KEEP.includes(k))SAVE[k]=JSON.parse(JSON.stringify(rp[k]));delete SAVE.resume;}for(const s of SAVE.slots||[])if(s&&s.p)mergeMeta(s.p);SAVE.sv3=1;} // 예전 저장에서 도감·엔딩 안전 병합
SAVE.wkSnap=SAVE.wkSnap||{};if(!SAVE.wkSnap[0])SAVE.wkSnap[0]=cleanSnap();if(!SAVE.wkSnap[SAVE.wk||0])SAVE.wkSnap[SAVE.wk||0]=makeSnap(SAVE);
function autoSave(){if(S.day&&S.running&&!S.endless&&S.rp==null){if(!SAVE.run||SAVE.run.day!==S.day)SAVE.run={rp:null,day:S.day,strikes:S.strikes||0,ease:S.ease||0,wk:keepWk()};save();}} // 끄거나 백그라운드로 갈 때 그날 진행을 자동 저장
if(!DESK){document.addEventListener('visibilitychange',()=>{if(document.hidden){autoSave();autoPause();}});window.addEventListener('pagehide',autoSave);}
if(DESK&&DESK.onAskQuit)DESK.onAskQuit(()=>{autoSave();DESK.quit();});
function save(){SAVE.bestWk=Math.max(SAVE.bestWk||0,SAVE.wk||0);const s=JSON.stringify(SAVE);try{if(DESK&&DESK.writeSave)DESK.writeSave(s);}catch(e){}if(typeof TOSS!=='undefined'&&TOSS.storage)try{TOSS.storage.set(SAVE_KEY,s);}catch(e){}try{localStorage.setItem(osKey(),s)}catch(e){}}
if(typeof window!=='undefined'){window.__osOnPause=()=>{try{autoSave();if(typeof autoPause==='function')autoPause();if(typeof BGM!=='undefined'&&BGM&&!BGM.paused)BGM.pause();}catch(_){}};window.__osOnResume=()=>{try{if(typeof window.wakeAudio==='function')window.wakeAudio(true);else if(typeof bgmVol==='function')bgmVol();}catch(_){}};window.__osOnExitSave=()=>{try{autoSave();save();}catch(_){}};}
const canShareApp=()=>!!(typeof TOSS!=='undefined'&&TOSS.canShare&&TOSS.canShare());
function doShare(msg){if(!canShareApp()||!TOSS.shareInvite)return;TOSS.shareInvite(msg).then(r=>{if(r&&r.mode==='copied'&&typeof toast==='function')toast(T('title'),T('shareCopied'));}).catch(()=>{});}
LANG=SAVE.set.lang;

function card(html,acts){
  $('ov').classList.remove('full');$('card').innerHTML=html;{const tb=$('toasts');if(tb){const end=html.includes('endScene')||html.includes('cutScene');tb.classList.toggle('tl',end);tb.classList.toggle('bot',!S.running&&!end);}} /* 엔딩·컷신 장면에선 알림을 왼쪽 위로 */$('card').scrollTop=0;$('ov').hidden=false;$('hint').hidden=true;
  $('card').querySelectorAll('[data-act]').forEach(b=>b.onclick=e=>{ac();SND.click&&SND.click();acts[b.dataset.act](b,e);});
  const f=$('card').querySelector('button.main');if(f)f.focus({preventScroll:true});
}
const btn=(act,txt,cls='')=>`<button data-act="${act}" class="${cls}">${txt}</button>`;
function applyLang(){LANG=SAVE.set.lang;if(LANG==='zh')try{document.fonts.load('12px FusionPixel12');}catch(e){}if(LANG==='ja')try{document.fonts.load('12px FusionPixel12JA');}catch(e){}document.documentElement.lang=LANG==='zh'?'zh-CN':LANG;document.body.style.fontFamily=T('font');document.title=T('title');$('hint').textContent=T('hint');$('rot').textContent=T('rotate');}

// ---------- 타이틀 ----------
function bootUI(){try{document.fonts.load('400 12px Galmuri11');document.fonts.load('900 12px Galmuri11');if(LANG==='zh')document.fonts.load('12px FusionPixel12');if(LANG==='ja')document.fonts.load('12px FusionPixel12JA'); /* 중국어·일본어 글꼴은 그 언어일 때만 받음 */}catch(e){} // 캔버스 글자도 도트 글꼴로
  save(); /* 첫 실행·예전 저장에서 옮겨 온 경우에도 save.json을 바로 만들어 둠 */applyLang();if(SAVE.set.full)setFull(true);if(typeof TOSS!=='undefined'&&TOSS.lockLandscape)TOSS.lockLandscape();if(typeof TOSS!=='undefined'&&TOSS.onBack)TOSS.onBack(()=>{const r=window.onBackKey();if(r==='exit'){exitAppAsk();return 'ok';}return r;});if(typeof TOSS!=='undefined'&&TOSS.hydrateSave)TOSS.hydrateSave(SAVE_KEY,raw=>{try{const d=JSON.parse(raw);if(d&&typeof d==='object'){Object.assign(SAVE,d);save();const finishHydrate=()=>{applyLang();if(!S.running&&!$('ov').hidden&&$('card').querySelector('.ttl'))menuTitle();};if(typeof loadLang==='function'&&SAVE.set&&SAVE.set.lang&&!STR[SAVE.set.lang])loadLang(SAVE.set.lang,finishHydrate);else finishHydrate();}}catch(_){}});if(DESK&&DESK.onFull)DESK.onFull(on=>{SAVE.set.full=on;save();});if(DESK&&DESK.achieve)for(const id in SAVE.ach||{})if(SAVE.ach[id])DESK.achieve(id); /* 켤 때 예전에 딴 업적을 스팀과 맞춤(이미 열린 건 main.js가 건너뜀) */menuTitle();if(typeof preloadSprites==='function')preloadSprites();}
function prologue(next){ // 프롤로그: 첫 출근 전 상황 설명 몇 줄(누르면 바로 다 보임)
  const L=T('prolog').slice(0,4).concat([T('lore')],T('prolog').slice(4)),d=1.1; /* 세계관 한 문장을 '들키지만 않으면' 다음에: 왜 딴짓에 목표가 있는지 */card(`<div class="prolog" tabindex="-1"><img class="pbg" src="img/office.png" alt="">${L.map((x,i)=>`<p class="${i===1?'big':i===3?'acc':i===4?'big':i===5?'sub':''}" style="animation-delay:${(i*d).toFixed(1)}s">${x}</p>`).join('')}<div class="menu" style="animation-delay:${(L.length*d).toFixed(1)}s">${btn('go',T('go'),'main')}</div></div>`,{go:()=>{SAVE.prolog=1;save();next();}});
  $('ov').classList.add('full');const sc=$('card').querySelector('.prolog');sc.onclick=e=>{if(!e.target.closest('button'))sc.classList.add('all');};}
const rankRoad=()=>{const cur=Math.min(6,SAVE.rank||0),best=Math.min(6,Math.max(cur,SAVE.bestWk||0,SAVE.wk||0)),rks=T('ranks');return `<div class="road">${rks.map((r,i)=>`<span class="${i===cur?'cur':i<cur?'done':i<=best?'open':''}">${i===6?'★':''}${r}</span>`).join('<i>›</i>')}</div>`;};
function statusPanel(compact){if(S.endless)return '';const d=typeof gDay==='function'?gDay():(S.day||1),base=['senior','coworker','snitch','manager','cleaner'].filter(w=>w==='senior'||fav(w)!==0||(w==='snitch'?d>=3:d>=2)).concat(rank()>=4?['exec','hr']:[]),ws=base.filter(w=>!(w==='manager'&&busted())&&(!compact||fav(w)!==0));
  const chips=ws.map(w=>{const v=fav(w);return `<span class="schip${v>=3?' hi':v<=-2?' lo':''}">${secFix(T('endWho')[w])} ♥${v}</span>`;});
  if(rank()>=1&&rank()<=4&&!busted()){const n=sv('ev');chips.push(`<span class="schip ev${n>=3?' hi':''}">${T('statEvM',{n})}</span>`);}
  else if(rank()===5&&!ousted()){const n=sv('evB');chips.push(`<span class="schip ev${n>=3?' hi':''}">${T('statEvB',{n})}</span>`);}
  return chips.length?`<div class="statStrip">${chips.join('')}</div>`:'';}
function touchStreak(){const dt=new Date(),y=dt.getFullYear(),m=String(dt.getMonth()+1).padStart(2,'0'),d=String(dt.getDate()).padStart(2,'0'),today=`${y}-${m}-${d}`;if(SAVE.lastDay===today)return;const yd=new Date(dt.getTime()-86400000),ys=`${yd.getFullYear()}-${String(yd.getMonth()+1).padStart(2,'0')}-${String(yd.getDate()).padStart(2,'0')}`;SAVE.streak=SAVE.lastDay===ys?(SAVE.streak||0)+1:1;SAVE.lastDay=today;save();}
function nearBadgesHtml(){
  const a=T('ach')||{},rk=Math.max(SAVE.rank||0,typeof rank==='function'?rank():0),d=typeof gDay==='function'?gDay():(S.day||1),prog=[
    rk>=1?['CALLS',SAVE.callN||0,30]:null,
    rk>=1?['SNACK',SAVE.giftN||0,5]:null,
    rk>=2?['HOST',SAVE.hostN||0,10]:null,
    ['STREAK',SAVE.otFree||0,5],
    rk>=4?['GOLF',Math.floor(SAVE.golfT||0),90]:null,
    d>=2?['LUNCH',SAVE.lunchN||0,10]:null,
    rk>=1?['BOOKS',SAVE.hardN||0,50]:null,
    rk>=1?['ZERO_ERR',[0,1,2,3].filter(i=>(SAVE.workPerf||0)&(1<<i)).length,4]:null,
    ['PROMOTED',rk>=1?5:Math.min(5,S.day||1),5],
    ['CLEAN_DAY',0,1],['CLOSE_CALL',0,1]
  ].filter(Boolean).filter(([id])=>a[id]&&!SAVE.ach[id]).map(([id,cur,tar])=>({id,name:a[id][0],cur:Math.min(cur,tar),tar,pct:cur/tar}));
  prog.sort((x,y)=>(y.pct-x.pct)||((x.tar-x.cur)-(y.tar-y.cur)));
  const top=prog.slice(0,3);if(!top.length)return '';
  return `<div class="nearWrap"><small class="nearH">${T('nearBadgesH')}</small><div class="nearBadges">${top.map(b=>`<div class="nb"><b>${b.name}</b><small>${b.cur} / ${b.tar}</small><div class="nbBar"><i style="width:${Math.round(b.pct*100)}%"></i></div></div>`).join('')}</div></div>`;
}
function menuTitle(){if((SAVE.medalQ||[]).length)return medalGate(menuTitle);
  S.running=false;S.paused=false;S.hold=false;S.rp=null;S.rpState=null;S.brief=null;$('hud').hidden=true;
  if(SAVE.mainRun&&(!SAVE.run||SAVE.run.rp!=null)){SAVE.run=SAVE.mainRun;SAVE.mainRun=null;save();} // 지난 주 다시 하기를 마치고 오면 진짜 진행으로
  const r=SAVE.run,firstVisit=!r&&!(SAVE.best>0)&&!SAVE.seenEnd&&!(SAVE.wk>0)&&!(SAVE.rank>0);
  const hookHtml=r&&r.rp==null&&(SAVE.wk||0)===0&&r.day===2?`<p class="contHook">${T('cont2T')}</p>`:'';
  card(`<div class="ttl"><div><h1>${T('title')}</h1>${medalRow()}${SAVE.streak?`<span class="streakChip">${T('streakBadge',{n:SAVE.streak})}</span>`:''}${!firstVisit&&SAVE.dailyBest?`<span class="streakChip">${T('dailyBest',{s:num(SAVE.dailyBest)})}</span>`:''}<p class="lore">${(SAVE.rank||0)>=1?(SAVE.rank>=6?(r&&r.wk&&r.wk.path==='emb'?T('wkRecapE'):r&&r.wk&&r.wk.path==='grow'?T('wkRecap')[6]:T('wkRecapC')):T('wkRecap')[Math.min(6,SAVE.rank)]):T('lore')}</p>${firstVisit?'':rankRoad()}
  ${firstVisit?'':`<div class="rules">${T('rules').map(r=>`<div><b>${r[0]}</b><span>${r[1]}</span></div>`).join('')}</div>`}${firstVisit||TOUCH||(typeof PHONE_SIM!=='undefined'&&!!PHONE_SIM)?'':`<p class="keys">${T('keys')}</p>`}${hookHtml}</div>
  <div class="menu">${r?btn('cont',T('cont',{n:(r.rp!=null?r.rp:(SAVE.wk||0))+1,r:T('ranks')[Math.min(6,r.rp!=null?r.rp:(SAVE.wk||0))],wd:T('wdays')[clamp(r.day,1,5)-1]}),'main'):''}${btn('new',r?T('newRun'):T('start'),r?'':'main')}
  ${!firstVisit||QA?btn('pick',T('pickDay')):''}
  ${((SAVE.wk||0)>=1||(SAVE.rank||0)>=1)?btn('reset',T('resetRunBtn')):''}
  ${firstVisit?btn('set',T('settings')):`${canShareApp()?`<div class="row2">${btn('badge',T('badges'))}${btn('set',T('settings'))}</div>${btn('share',T('shareBtn'),'share')}`:`${btn('badge',T('badges'))}${btn('set',T('settings'))}`}`}${DESK?btn('quit',T('quitGame')):''}</div></div>${VER?`<p class="ver">v${VER}</p>`:''}`,{
    cont:()=>{if(SAVE.jailRet){if(SAVE.jailRet.rp==null)SAVE.life=SAVE.jailRet.life;SAVE.jailRet=null;}beginDay(r.day,r.strikes,r.ease||0,r.wk,r.rp==null?null:r.rp);},new:()=>{delete SAVE.resume;SAVE.prolog=1;save();beginDay(1,0,0,null,null);},pick:()=>menuPick(),reset:()=>resetAsk(menuTitle),badge:()=>menuBadges(menuTitle),
    share:()=>{const br=Math.min(6,Math.max(SAVE.rank||0,SAVE.bestWk||0,SAVE.wk||0));doShare(T('shareTitleMsg',{r:T('ranks')[br],n:END_IDS.filter(x=>SAVE.ends[x]).length}));},
    lb:()=>{const showLoc=()=>toast(T('lbBtn'),T('lbLocal',{s:num(SAVE.dailyBest||0)}));if(typeof TOSS!=='undefined'&&TOSS.openLeaderboard)TOSS.openLeaderboard().then(res=>{if(!res||!res.ok)showLoc();});else showLoc();},
    set:()=>menuSettings(menuTitle),quit:()=>{autoSave();DESK&&DESK.quit();}});
}
function resetAsk(back){card(`<h2>${T('resetRunQ')}</h2><p>${T('resetRunSub')}</p><div class="menu">${btn('back',T('back'),'main')}${btn('go',T('resetRunGo'),'warn')}</div>`,{back:()=>back(),go:()=>{freshGame();SAVE.wkSnap={0:cleanSnap()};save();beginDay(1,0,0,null,null);}});}
let pickAt='morn';
function menuPick(){ // 49일을 전부 보여 주되, 아직 못 간 날은 눌리지 않게
  const wkNow=SAVE.wk||0,rk=T('ranks');
  card(`<h2>${T('pickDay')}</h2><div class="pickAll">${[0,1,2,3,4,5,6].map(w=>`<div class="pw"><b>${T('pickWk',{n:w+1})}<small>${rk[w]}</small></b>${[1,2,3,4,5].map(d=>{const ok=QA||w<Math.max(wkNow,SAVE.bestWk||0)||(w===wkNow&&d<=SAVE.maxDay); /* 전에 가 본 주까지는 언제든 */return `<button data-act="d" data-w="${w}" data-d="${d}"${ok?'':' disabled'}>${w*5+d}</button>`;}).join('')}</div>`).join('')}</div>
  ${QA?`<div class="pick"><div class="row">${['morn','end','ot'].map(k=>`<button data-act="at" data-k="${k}" class="${k===pickAt?'on':''}">${T({morn:'atMorn',end:'atEnd',ot:'atOt'}[k])}</button>`).join('')}</div></div>`:''}
  <div class="menu">${btn('back',T('back'))}</div>`,{
    d:b=>{const w=+b.dataset.w;startAt(+b.dataset.d,QA?pickAt:'morn',w===wkNow?null:w);},
    at:b=>{pickAt=b.dataset.k;menuPick();},back:()=>menuTitle()});
}
function startAt(d,at,rp=null){ // 고른 날·시점에서 바로 시작 (그때까지 딴짓은 어느 정도 해 둔 것으로 침)
  if(rp!=null&&SAVE.run&&SAVE.run.rp==null)SAVE.mainRun=SAVE.run; /* 진짜 진행은 따로 보관 */beginDay(d,0,0,null,rp);S.firstDone=!(d===1&&at==='morn');if(at!=='morn')S.d1Wait=false;
  if(at==='end'){S.time=dayLenNow()-12;S.score=Math.round(goal()*.6);}
  else if(at==='ot'){S.time=dayLenNow();S.score=Math.round(goal()*.7);startOT();}
}
function begin(fn){$('hud').hidden=false;S.paused=false;{const tb=$('toasts');if(tb)tb.classList.remove('bot','tl');}fn();}
const newWk=d=>({from:d,caught:0,ot:0,fails:0,near:0,fav:{},ev:0}); // 한 주 기록: 어느 날부터 했나, 들킨 횟수, 야근, 다시 하기, 아슬아슬 → 엔딩을 가름
function beginDay(d,strikes,ease=0,wk,rp=S.rp){if((d===1||QA)&&!(wk&&wk.path)&&(rp!=null?Math.min(6,rp):SAVE.rank||0)>=6){$('hud').hidden=true;Object.assign(S,{running:false,paused:false,hold:false,endless:false,brief:null,day:d,time:0,phase:'',ot:false,freeze:0,fx:[]});Object.assign(Ws,{place:'office',room:0,seats:[],rooms:null});Object.assign(Wt,{st:'away',u:0});Object.assign(Hr,{st:'idle',q:null});const go=p=>{const w=wk||newWk(d); /* 시험판: 사장 주는 날짜를 골라 2일차부터 들어가도 갈래를 고름 */w.path=p;beginDay(d,strikes,ease,w,rp);}; /* 사장 취임 첫 주: 키울지 털지 */
    card(`<div class="pathCard"><h2>${T('pathT')}</h2><p>${T('pathQ')}</p><div class="menu">${btn('grow',T('pathGrow'),'main')}${btn('emb',T('pathEmb'),'warn')}${btn('back',T('toTitle'))}</div></div>`,{grow:()=>go('grow'),emb:()=>go('emb'),back:()=>menuTitle()});return;}
  begin(()=>{SAVE.jailRet=null; /* 감옥 보관본은 꺼낸 뒤엔 버림 */if(d===1&&rp==null&&(SAVE.rank||0)>=6&&SAVE.life&&!SAVE.lifeCeo)SAVE.lifeCeo=JSON.parse(JSON.stringify(SAVE.life)); /* 사장 첫날로 돌아갈 때 쓸 인생 합계 */if(rp==null){SAVE.mainRun=null;const cw=SAVE.wk||0;SAVE.wkSnap=SAVE.wkSnap||{};if(!SAVE.wkSnap[0])SAVE.wkSnap[0]=cleanSnap();if(d===1&&!wk&&SAVE.wkSnap[cw])applySnap(SAVE,SAVE.wkSnap[cw]);else if(!SAVE.wkSnap[cw])SAVE.wkSnap[cw]=makeSnap(SAVE);S.rp=null;S.rpState=null;}else{const prevRp=S.rp;S.rp=rp;if(prevRp!=null&&rp===prevRp+1&&S.rpState){/* 리플레이 연속 다음 주 진행: 증거·호감 유지 */}else if(d===1||!S.rpState||prevRp!==rp){const sn=rp<(SAVE.wk||0)&&SAVE.wkSnap&&SAVE.wkSnap[rp];S.rpState=sn?makeSnap(sn):(rp<(SAVE.wk||0)?cleanSnap():makeSnap(SAVE));}} /* rp: 지난 주를 골라 다시 하는 중이면 그 주(주차 스냅샷으로 시점 분리) */mornFav(d,d===1&&!wk);S.revived=false;S.day=d;S.strikes=strikes;S.ease=ease;S.week=wk||newWk(d);if(S.week.wr==null)S.week.wr=rank();S.week0=JSON.parse(JSON.stringify(S.week));S.firstDone=d>1;startDay();if(S.week&&S.week.nextBonus&&!S.endless&&!CEO()){const nb=S.week.nextBonus;delete S.week.nextBonus;const b=Math.round(goal()*(nb>=3?.15:.08));S.score+=b;if(nb>=3)S.chance=Math.max(S.chance,5);fx(T(nb>=3?'stampFx3':'stampFx2',{b:EMB()?embM(b):num(b)}),W/2,148,{sz:24,col:nb>=3?'#ff7eb6':'#7dffb0',life:2.2,rise:14,pop:1,box:1});}if(S.week&&S.week.adPrep&&!S.endless){delete S.week.adPrep;const pk=CEO()?'ceo':EMB()?'emb':WATCH()?'dir':'staff';if(pk==='staff'){S.adShield=1;S.safeT=Math.max(S.safeT||0,10);S.chance=Math.max(S.chance||0,10);B.t=Math.max(B.t||0,11);Sn.t=Math.max(Sn.t||0,11);Cw.t=Math.max(Cw.t||0,11);Sh.t=Math.max(Sh.t||0,11);Sc.t=Math.max(Sc.t||0,11);}else if(pk==='dir'){S.adShield=1;S.adEasyTell=1;}else if(pk==='ceo'){S.adCeoBoost=1;S.spy=ceoHotRoom()||1;S.spyT=3;}else{S.adShield=1;S.adEasyTell=1;S.heat=Math.max(0,(S.heat||0)-20);if(S.week)S.week.heat=S.heat;if(S.week0)S.week0.heat=S.heat;}SND.up&&SND.up(5);fx(T('adPrepFx')[pk],W/2,CEO()?402:114,{sz:25,col:'#7dffb0',life:2.8,rise:10,pop:1,box:1});}SAVE.run={rp:S.rp,day:d,strikes,ease,wk:S.week0};save();});}
const nextEase=()=>Math.min(CFG.easeMax,(S.ease||0)+1); // 같은 날 다시 하면 목표가 조금 낮아짐
function easeLine(){if(nextEase()===(S.ease||0))return '';const e=S.ease;S.ease=nextEase();const g=goal();S.ease=e;return `<p class="next">${T(rank()>=6?'easeLineB':'easeLine',{g:num(g)})}${nextEase()>=2?' '+T('assistOn'):''}</p>`;}

// ---------- 설정 ----------
function setFull(on){SAVE.set.full=on;save();
  if(DESK)DESK.setFullscreen(on);
  else try{on?document.documentElement.requestFullscreen():document.fullscreenElement&&document.exitFullscreen();}catch(e){}}
function menuSettings(back,inGame){
  const v=Math.round(SAVE.set.vol*100),bm=SAVE.set.noBgm?0:Math.round((SAVE.set.bgm==null?.35:SAVE.set.bgm)*100);
  const foot=inGame?`<div class="menu setPauseFoot"><div class="row2">${btn('res',T('resume'),'main')}${btn('title',T('toTitle'))}</div></div>`:`<div class="menu">${btn('back',T('back'),'main')}${AD&&AD.showPrivacyOptionsForm?btn('adp',T('adPrivacy')):''}${btn('rst',T('resetRunBtn'),'warn')}${btn('cred',T('credits'))}</div>`;
  card(`<h2>${T('settings')}</h2>${inGame?statusPanel():''}<div class="set">
  <div class="srow"><span>${T('lang')}</span><div>${LANGS.map(([k,n])=>`<button data-act="lang" data-k="${k}" class="${k===LANG?'on':''}">${n}</button>`).join('')}</div></div>
  <div class="srow"><span>${T('vol')}</span><div><input id="vol" type="range" min="0" max="100" step="5" value="${v}"><b id="volv">${v}</b></div></div>
  <div class="srow"><span>${T('bgmSet')}</span><div><input id="bgmv" type="range" min="0" max="100" step="5" value="${bm}"><b id="bgmvv">${bm}</b></div></div>
  <div class="srow"><span>${T('slowSet')}</span><div>${btn('slow',SAVE.set.slow?T('on'):T('off'),SAVE.set.slow?'on':'')}</div></div>
  <div class="srow"><span>${T('easySet')}</span><div>${btn('easy',SAVE.set.easy?T('on'):T('off'),SAVE.set.easy?'on':'')}</div></div>
  <div class="srow"><span>${T('vibSet')}</span><div>${btn('vib',SAVE.set.noVib?T('off'):T('on'),SAVE.set.noVib?'':'on')}</div></div>
  <div class="srow"><span>${T('affSet')}<small style="display:block;font-size:.72em;opacity:.7">${T('affNote')}</small></span><div>${btn('aff',SAVE.set.noAff?T('off'):T('on'),SAVE.set.noAff?'':'on')}</div></div>
  ${DESK?`<div class="srow"><span>${T('full')}</span><div>${btn('full',SAVE.set.full?T('on'):T('off'),SAVE.set.full?'on':'')}</div></div>`:''}
  </div>${foot}`,{adp:()=>{AD.showPrivacyOptionsForm().catch(()=>{});},rst:()=>resetAsk(()=>menuSettings(back,inGame)),
    cred:()=>menuCredits(()=>menuSettings(back,inGame)),lang:b=>{const nl=b.dataset.k;const go=()=>{SAVE.set.lang=nl;save();applyLang();menuSettings(back,inGame);};if(typeof loadLang==='function')loadLang(nl,go);else go();},
    full:()=>{setFull(!SAVE.set.full);menuSettings(back,inGame);},aff:()=>{SAVE.set.noAff=!SAVE.set.noAff;save();menuSettings(back,inGame);},slow:()=>{SAVE.set.slow=!SAVE.set.slow;save();menuSettings(back,inGame);},easy:()=>{SAVE.set.easy=!SAVE.set.easy;save();menuSettings(back,inGame);},vib:()=>{SAVE.set.noVib=!SAVE.set.noVib;save();menuSettings(back,inGame);},back:()=>back(),res:()=>resume(),title:()=>quitAsk()});
  $('vol').oninput=e=>{SAVE.set.vol=e.target.value/100;SAVE.set.mute=false;if(SAVE.set.vol>0)SAVE.set.forceSound=true;$('volv').textContent=e.target.value;if(MASTER)MASTER.gain.value=SAVE.set.vol;bgmVol();};$('vol').onchange=()=>save();$('bgmv').oninput=e=>{SAVE.set.bgm=e.target.value/100;SAVE.set.noBgm=false;if(SAVE.set.bgm>0)SAVE.set.forceSound=true;$('bgmvv').textContent=e.target.value;bgmVol();};$('bgmv').onchange=()=>save(); // 배경음악 크기(0이면 꺼짐)
}

function menuCredits(back){ // 글꼴·프로그램 라이선스 표기 (OFL·MIT 고지 의무)
  const L=DESK?T('creditList'):T('creditList').filter((_,i)=>i!==1);
  card(`<h2>${T('credits')}</h2><div class="cred">${L.map(x=>{const[h,b]=x.split('|');return`<h3>${h}</h3><p>${b}</p>`;}).join('')}</div><div class="menu">${btn('back',T('back'),'main')}</div>`,{back:()=>back()});}

// ---------- 일시정지 ----------
function canPause(){return S.running&&$('ov').hidden;}
function togglePause(){if(S.paused)resume();else if(canPause())pauseMenu();}
function autoPause(){if(canPause())pauseMenu();}
window.onBackKey=()=>{if(canPause()){pauseMenu();return 'ok';}if($('ov').hidden)return 'ok';if($('card').querySelector('.ttl'))return 'exit';const k=$('card').querySelector('[data-act=back],[data-act=res]');if(k)k.click();return 'ok';}; // 안드로이드 뒤로 가기: 게임 중엔 멈춤, 메뉴에선 뒤로, 첫 화면에선 앱을 내림
function pauseMenu(){release();S.paused=true;menuSettings(resume,true);}
function quitAsk(){card(`<h2>${T('quitQ')}</h2><p>${T('quitSub')}</p><div class="menu">${btn('back',T('resume'),'main')}${btn('quit',T('quitGo'),'warn')}</div>`,{back:()=>pauseMenu(),quit:()=>menuTitle()});} // 실수로 나가지 않게
function exitAppAsk(){card(`<h2>${T('exitQ')}</h2><p>${T('exitSub')}</p><div class="menu">${btn('back',T('resume'),'main')}${btn('go',T('exitGo'),'warn')}</div>`,{back:()=>menuTitle(),go:()=>{autoSave();if(typeof TOSS!=='undefined'&&TOSS.exit)TOSS.exit();else if(DESK&&DESK.quit)DESK.quit();}});}
function resume(){S.paused=false;$('ov').hidden=true;}
$('pauseBtn').onclick=e=>{e.currentTarget.blur();togglePause();};

// ---------- 하루 끝 ----------
const num=n=>Math.max(0,Math.floor(n)).toLocaleString();
function dateScene(next){SAVE.dateN=(SAVE.dateN||0)+1;const pl=(SAVE.dateN-1)%3,/* 장면이 실제로 뜬 수로 세어 옥상→포장마차→영화관 순서 지킴 */two=((S.week&&S.week.aff)||0)>=1?1:0,who=stObj().choiR==='sec'&&rank()>=4?T('secName'):T('endWho').senior;SAVE.datePl=(SAVE.datePl||0)|(1<<pl);if(SAVE.datePl===7)ach('DATES'); // 몰래 데이트한 날 퇴근길: 장소 셋을 돌아가며, 같은 주 두 번째면 아슬아슬
  const L=T('dateLines')[pl][two],call=T('dateCall')[who===T('secName')?1:0],cc=x=>x.split('{c}').join(call);
  card(`<div class="endScene dateScene s1 s2 s3 done" tabindex="-1"><h2 hidden></h2><img class="endBg" src="img/end_date${pl}.png" alt=""><i class="glow"></i><img class="endWho" src="img/bust_senior_alt.png" alt=""><div class="endSay"><b>${who}</b><span>${T('dateSay')[pl][two]}</span></div><div class="menu dateMenu">${btn('a0',cc(L[0]),'main')}${btn('a1',cc(L[1]))}</div></div>`,{a0:()=>say(0),a1:()=>say(1)});$('ov').classList.add('full');SND.up&&SND.up(5);
  const sc=$('card').querySelector('.dateScene'),im=sc.querySelector('.endWho'),fit=()=>{if(im.naturalHeight)im.style.height=im.naturalHeight*Math.max(3,Math.round(400/im.naturalHeight))+'px';};im.onload=fit;fit();
  const heart=(n,big)=>{for(let k=0;k<n;k++)setTimeout(()=>{if(!sc.isConnected)return;const h=document.createElement('i');h.className='hrt'+(big?' big':'');h.textContent='♥';h.style.left=(460+Math.random()*700|0)+'px';h.style.top=(380+Math.random()*190|0)+'px';h.style.animationDuration=(1.4+Math.random()*.9).toFixed(2)+'s';sc.appendChild(h);setTimeout(()=>h.remove(),2600);},k*(big?70:0));}; /* 하트는 흉상(왼쪽)을 피해 말풍선 아래에서 떠오름 */
  const tick=setInterval(()=>{if(!sc.isConnected)return clearInterval(tick);heart(1);},two?1300:750);heart(two?2:4);
  function say(c){const sp=sc.querySelector('.endSay span');sp.textContent=(LANG==='ja'?'「':'“')+cc(L[2+c])+(LANG==='ja'?'」':'”');sc.classList.add('love');sp.parentNode.classList.remove('pop');void sp.offsetWidth;sp.parentNode.classList.add('pop');im.classList.remove('bob');void im.offsetWidth;im.classList.add('bob');heart(two?10:18,1);
    try{tone(784,.12,'sine',.07);setTimeout(()=>tone(988,.12,'sine',.07),110);setTimeout(()=>tone(1319,.22,'sine',.06),220);}catch(e){} /* 두근: 높아지는 세 음 */
    const m=sc.querySelector('.dateMenu');m.innerHTML=btn('go',T('dateGo'),'main');const g=m.querySelector('button');g.onclick=()=>{ac();SND.click&&SND.click();clearInterval(tick);next();};g.focus({preventScroll:true});}
} // 흉상 크기는 엔딩과 같게
function endDay(){if(S.affToday&&S.week&&!S.ot&&!S.endless&&!S.dateShown&&Math.floor(S.score)>=goal()&&workOk()){S.dateShown=1;S.running=false;S.hold=false;return dateScene(()=>{endDay();S.dateShown=0;});} /* 데이트한 날 칼퇴면 데이트 장면부터 */
  S.running=false;S.hold=false;SND.bell();const sc=Math.floor(S.score);
  const gNow=goal();
  if(sc>=gNow&&workOk()){touchStreak();if(!CEO()&&!EMB()){if(sc>(SAVE.dailyBest||0))SAVE.dailyBest=sc;if(typeof TOSS!=='undefined'&&TOSS.submitScore)TOSS.submitScore(sc);}T_BATCH={promo:null,why:null,badges:[]};if(S.week&&S.affToday){S.week.aff=(S.week.aff||0)+S.affToday;S.affToday=0;} /* 그날 밀회는 퇴근해야 한 주 기록에 */if(S.ot&&S.strikes>=2)ach('BRINK');if(CEO()&&choiStay())ach('LOYAL');
    const clean=S.caughtDay===0&&S.strikes>0;if(clean)S.strikes--;
    ach('FIRST_SHIFT');if(S.caughtDay===0&&gDay()>=3&&!S.ot)ach('CLEAN_DAY'); /* 카메라 달린 4일차부터, 정시 퇴근만: 첫날에 그냥 받던 걸 실력 뱃지로 */if(S.ot)ach('OVERTIME_WIN');if(S.ot&&S.time>=145)ach('CINDER'); /* 23:30 넘어 */if(!S.endless){if(!S.ot){SAVE.otFree=(SAVE.otFree||0)+1;if(SAVE.otFree>=5)ach('STREAK');}else SAVE.otFree=0;}if(CEO()&&S.corp>=80)ach('FLAWLESS');
    SAVE.best=Math.max(SAVE.best,dayNo());if(S.rp==null)SAVE.maxDay=Math.max(SAVE.maxDay,Math.min(5,S.day+1));
    if(S.week)S.week.near+=S.near;if(S.rp==null&&!S.endless){const L0=SAVE.life||(SAVE.life={e:[],s:0,c:0,o:0});L0.s+=sc;} /* 이번 인생 합계 */if(S.week&&CEO()){S.week.corp=(S.week.corp||0)+S.corp;S.week.cd=(S.week.cd||0)+1;if(S.corp<CFG.saveCorp)S.week.low=(S.week.low||0)+1 /* 회사가 흔들린 날: 다음 날부터 임원들이 거듦 */;} // 사장 주: 날마다 회사 건전성 기록
    const over=0; // 직급은 한 주에 하나씩만(특진 없음): 주차 이야기와 직급이 어긋나지 않게
    const kt=S.ot?0:(()=>{const r=!CEO()&&gNow?sc/gNow:1;return r>=2?3:r>=1.5?2:1;})(); /* 목표를 넘긴 딴짓에 쓸모: 1.5배 여유, 2배 전설(부장 주 이후도) */if(kt===3&&S.week&&!S.endless){S.week.leg=(S.week.leg||0)+1;if(S.week.leg>=3)ach('LEGEND');}
    if(S.day>=5&&rank()>=4&&(S.week&&S.week.aff||0)>=3){SAVE.seenEnd=true;SAVE.run=null;save();ending('scandal');return;} // 한 주 밀회 셋: 승진보다 먼저 소문
    if(S.day>=5){SAVE.seenEnd=true; /* 금요일 퇴근: 주말은 쉬고 다음 주 */SAVE.run=null;const live=S.rp==null,r0=rank(),oust=r0===5&&sv('evB')>=3;if(!S.endless&&r0<=3&&S.week&&S.week.from===1&&(S.week.mok||0)>=5&&!(S.week.mno||0)){SAVE.workPerf=(SAVE.workPerf||0)|(1<<r0);if(SAVE.workPerf===15)ach('ZERO_ERR');}let k=!live&&r0===5?(oust?'ceo':'stay'):!live&&r0===4&&(S.week&&S.week.caught||0)>execLim()?'stay4':null; /* 골라서 다시 한 부사장 주도 증거가 있어야 사장 */if(live){SAVE.maxDay=1; /* 직급=주차. 부사장은 사장님 비리 증거 셋이 있어야 사장, 없으면 그 주를 다시. 사장 주를 마치면 진엔딩 */if(r0===4&&(S.week&&S.week.caught||0)>execLim()){k='stay4';SAVE.st4=(SAVE.st4||0)+1;}else if(r0<5){SAVE.st4=0;SAVE.wk=r0+1;rankUp('weekUp');} /* 떨어질 때마다 기준이 셋씩 너그러워짐 */ /* 임원 심사: 부장 주에 들킨 횟수 다섯 번 넘으면 부장 한 주 더 */else if(r0===5){if(oust){SAVE.wk=6;rankUp('ceoUp');ach('CEO');k='ceo';}else k='stay';}else k=ceoEnd(); /* 회사를 지킨 사장 주: 최 대리가 남았으면 '끝까지 같이', CCTV로 더 많이 잡았으면 '빅브라더' */ /* 사장 주를 마침: 진엔딩. 새 회사 버튼을 누르기 전엔 사장 주에 머묾 */}else if(r0>=6)k=ceoEnd(); /* 날짜를 골라 다시 한 사장 주도 그 주 엔딩(전엔 점심 기록으로 '외교관'이 뽑힘) */save();return ending(k);}
    if(S.week){S.week.lastOt=!!S.ot;S.week.lastOut=S.ot?clock():null;}
    if(S.week){if(kt>=2&&!S.endless&&!CEO())S.week.nextBonus=kt;else delete S.week.nextBonus;}
    const d1Forgive=rank()===0&&S.day===1&&!S.endless&&S.caughtDay>0;
    if(rank()===0&&S.day===1&&!S.endless)S.strikes=0;
    delete dayFavBox()[S.day+1]; /* 새로 맞는 아침은 새로 적음 */SAVE.run={rp:S.rp,day:S.day+1,strikes:S.strikes,wk:S.week};save(); // 그날을 마쳤으니 오늘 기록까지 넣음(1주차 1일차 실수는 2일차로 넘기지 않음)
    const nx=S.day+1<=5&&wkIx()===0?T('next'+(S.day+1)):S.day===4&&!S.endless?T(EMB()?'tmrFriE':rank()===5&&sv('evB')<3?'tmrFriVP':rank()===4&&((S.week&&S.week.caught)||0)<=execLim()?'tmrFriDir':'tmrFri'):''; /* 둘째 주부터도 목요일엔 '내일만 버티면' 한 줄 */
    const promoCdHtml=()=>{if(S.endless||S.day<1||S.day>4)return '';const left=5-S.day,r=rank(),wd=T('wdays')||[];let warn=false,lbl='';
      if(r===5){const ev=sv('evB');lbl=ev>=3?(left===1?T('promoLeft1',{r:T('ranks')[6]}):T('promoLeft',{r:T('ranks')[6],n:left})):(left===1?T('vpLeft1',{e:ev}):T('vpLeft',{n:left,e:ev}));}
      else if(r===4){const c=(S.week&&S.week.caught)||0,lim=execLim();if(c>lim){warn=true;lbl=T('dirOver',{c,lim});}else lbl=left===1?T('dirLeft1',{c,lim}):T('dirLeft',{n:left,c,lim});}
      else if(r<4)lbl=left===1?T('promoLeft1',{r:T('ranks')[r+1]}):T('promoLeft',{r:T('ranks')[r+1],n:left});
      else lbl=EMB()?(left===1?T('embLeft1'):T('embLeft',{n:left})):(left===1?T('ceoLeft1'):T('ceoLeft',{n:left}));
      const hook=r<6&&T('nextRankHook')?`<span class="promoHook">${T('nextRankHook')[r]}</span>`:'',dots=[0,1,2,3,4].map(i=>`<i class="${i<S.day?'done':i===S.day?'nxt':''}">${wd[i]||i+1}</i>`).join('');return `<div class="promoCd${warn?' warn':''}"><div><b>${lbl}</b>${hook}</div><span class="pDots">${dots}</span></div>`;};
    const L0=T('stCeo'),st=CEO()?[[S.cat||0,L0[0],'good'],[(S.week&&S.week.cc)||0,L0[1],'good'],[Math.round(S.corp)+'%',L0[2],S.corp>=CFG.saveCorp?'good':'bad'],[((S.week&&S.week.fails)||0)+' / 5',L0[3],(S.week&&S.week.fails)?'bad':'']]:[[S.near,T('stNear'),'good'],[S.caughtDay,T('stCaught'),S.caughtDay?'bad':''],[S.bestGap<9?S.bestGap.toFixed(2)+T('stSec'):'–',T('stGap'),'good'],[S.strikes+' / '+CFG.strikes,T('stStrike'),S.strikes?'bad':'']];
    const nextLbl=S.day>=1&&S.day<5&&T('wdays')&&T('wdays')[S.day]?T('nextDayW',{wd:T('wdays')[S.day]}):T('nextDay');
    const pk=CEO()?'ceo':EMB()?'emb':WATCH()?'dir':'staff';
    const dCard=()=>{const canPrep=!S.endless&&S.day>=1&&S.day<=4&&!!((AD&&adReady.rewarded)||(typeof window!=='undefined'&&window.ONESTORE&&window.ONESTORE.canShowAd('rewarded')));card(`<div class="dayEnd"><div class="dayHead"><h2>${S.ot?T('outLate',{c:clock()}):T('outOnTime')}</h2>${kt?`<i class="kStamp t${kt}">${T(kt===3?'kStamp3':kt===2?'kStamp2':'kStamp')}</i>`:''}</div>${SAVE.streak?`<span class="streakChip">${T('streakBadge',{n:SAVE.streak})}</span>`:''}<p class="big">${CEO()?T('corpLine',{p:Math.round(S.corp)}):(EMB()?T('hudScoreE',{s:embM(sc),g:embM(gNow)}):T(WATCH()?'scoreLineW':'scoreLine',{s:num(sc),g:num(gNow)}))}</p>
    <div class="dstat">${st.map(([v,l,c])=>`<div class="${c}"><b>${v}</b><small>${l}</small></div>`).join('')}</div>${statusPanel(true)}${kt>=2&&!CEO()&&!S.endless?`<p class="good">${T(kt===3?'stampPerk3':'stampPerk2')}</p>`:''}${clean?`<p class="good">${T('cleanDay').replace(/^\s*·\s*/,'')}</p>`:''}${d1Forgive?`<p class="good">${T('d1Forgive',{n:S.caughtDay})}</p>`:''}${over?`<p>${T('xpLine',{x:num(over),t:num(SAVE.xp||0),n:num(CFG.xpNeed)})}</p>`:''}
    ${promoCdHtml()}${nearBadgesHtml()}</div><div class="menu">${nx?`<p class="stickyTmr">${nx.split('<br>')[0]}</p>`:''}${canPrep?`<div class="dayBtns">${btn('prep',`${T('adPrepT')[pk]}<small>${T('adPrepSub')[pk]}</small>`,'perk')}${btn('go',nextLbl,'main')}</div>`:btn('go',nextLbl,'main')}</div>`,{prep:()=>adShow('rewarded',ok=>{if(!ok)return dCard();let who=null;if(pk!=='emb'){const vips=(pk==='dir'||pk==='ceo')?['exec','hr'].filter(w=>fav(w)<6):[],pool=vips.length?vips:(pk==='dir'||pk==='ceo'?['senior','coworker','snitch']:['senior','coworker','snitch','manager','cleaner']).filter(w=>!(w==='manager'&&busted())&&fav(w)<6);if(pool.length){who=pick(pool);fav(who,1);}}if(S.week)S.week.adPrep=1;save();if(who)toast(T('adPrepToastT'),`${secFix(T('endWho')[who])} ♥+1`);const md=(SAVE.medalQ||[]).length,nx2=()=>beginDay(S.day+1,S.strikes,0,S.week);if(md)medalGate(nx2);else nx2();}),go:()=>{const md=(SAVE.medalQ||[]).length;medalGate(()=>{const nx2=()=>beginDay(S.day+1,S.strikes,0,S.week),now=Date.now();if(!md&&(wkIx()>0||S.day>=3)&&now-BOOT_AT>120000&&now-Math.max(SAVE.lastAd||0,LAST_REW_AT)>150000)adShow('inter',nx2);else nx2(); /* 1주차 3일차부터, 전면·보상형 어느 쪽이든 150초(2판) 간격 통일 */});}});};dCard();flushToast(); // 훈장 받은 순간 뒤엔 광고 없음
  }else if(!S.ot){
    const sup=EMB()?T('endWho').tax:WATCH()?(rank()>=6?T('bigSh'):T('endWho')[rank()>=5&&!ousted()?'boss':'exec']):T('endWho')[NSUP()]; // 상사보다 먼저 못 나감
    const workOnly=!EMB()&&!WATCH()&&sc>=goal()&&!workOk();
    card(`<h2>${EMB()?T('otTitleE'):T('otTitle',{w:sup})}</h2><p class="big">${T(EMB()?'otQuoteE':'otQuote')}</p><p>${sc<goal()?T('otLeft',{n:EMB()?embM(goal()-sc):num(goal()-sc)}):''}${workOk()?'':' '+T('workLeft',{p:Math.ceil((1-S.work)*100)})}<br>${T(EMB()?'otRuleE':workOnly?'otRuleWork':'otRule')}</p>
    <p class="next">${EMB()?T('otNoteE'):WATCH()?T('otNoteW',{w:rank()>=6?T('bigSh'):T('endWho')[rank()>=5&&!ousted()?'boss':'exec']}):(workOnly?T('otNoteWork',{w:T('endWho')[NSUP()]}):T('otNote',{w:T('endWho')[NSUP()],b:homeWho()}))+(gDay()>=4?'<br>'+T('otCam'):'')}</p><div class="menu">${btn('go',T('otGo'),'main')}</div>`,{go:()=>{$('hud').hidden=false;if(S.week)S.week.ot++;startOT();}});
  }else failOT(false);
}
function failOT(caughtNow,again){ // 야근 실패: 자정까지 못 채움, 또는 야근 중 한 번 들킴
  S.running=false;S.hold=false;const sc=Math.floor(S.score);
  {
    if(!again){if(S.week){S.week.fails++;S.week.near+=S.near;}SAVE.run={rp:S.rp,day:S.day,strikes:1,ease:nextEase(),wk:keepWk()};save();}
    const canAd=((AD&&adReady.rewarded)||(typeof window!=='undefined'&&window.ONESTORE&&window.ONESTORE.canShowAd('rewarded')))&&!S.endless&&!CEO(),workOnly=!caughtNow&&!EMB()&&!WATCH()&&sc>=goal()&&!workOk();
    card(`<h2>${T(EMB()?'failTitleE':WATCH()?'failTitleW':workOnly?'failTitleWork':'failTitle')}</h2><p class="big">${caughtNow?T(EMB()?'otCaughtE':WATCH()?'otCaughtW':'otCaught'):EMB()?T('hudScoreE',{s:embM(sc),g:embM(goal())}):workOnly?`${T('scoreLine',{s:num(sc),g:num(goal())})} · ${T('workLeft',{p:Math.ceil((1-S.work)*100)})}`:T(WATCH()?'scoreLineW':'scoreLine',{s:num(sc),g:num(goal())})}</p><p>${T(EMB()?'failLineE':WATCH()?'failLineW':workOnly?'failLineWork':'failLine')}</p>
    <p>${T('daysLine',{d:dayNo()-1,b:SAVE.best})}</p>${easeLine()}<div class="menu">${canAd?btn('ad',`${T('adOtWin')}<small>${T('adOtWinSub')}</small>`,'main'):''}${btn('go',T('retryDay',{d:dayNo()}),canAd?'':'main')}${S.day>1?btn('first',T('fromStart')):''}${btn('title',T('toTitle'))}</div>`,{ad:()=>adShow('rewarded',ok=>{if(!ok)return failOT(caughtNow,true);S.revived=true;S.strikes=0;S.score=Math.max(S.score,goal());if(needWork())S.work=1;if(S.week){S.week.fails=Math.max(0,(S.week.fails||1)-1);S.week.near=Math.max(0,(S.week.near||0)-S.near);}endDay();}),go:()=>beginDay(S.day,1,nextEase(),SAVE.run?SAVE.run.wk:keepWk()),first:()=>beginDay(1,0,0,null,S.rp),title:()=>menuTitle()});
  }
}
// ---------- 뱃지·엔딩 ----------
const ACH_IDS=['FIRST_SHIFT','CLEAN_DAY','CLOSE_CALL','OVERTIME_WIN','MAX_COMBO','FIRED','SURVIVE_7','PRANK','ALLY','WHISTLE','PROMOTED','VETERAN','NAERO','HAWK','SECURE','GOLF','LUNCH','MEET','CALLS','BOOKS','ZERO_ERR','ROAM','CEO','SNACK','CINDER','STREAK','LEGEND','FLAWLESS','REPLY','HOST','BRINK','PA','SPY','LOYAL','DATES'];
const ACH_IMG={}; // 첫 화면 이후 백그라운드에서 나누어 미리 불러 둠
const END_ALT=new Set(['perfect','ceo','whistle','hiker','ruin','bigbrother','ally','watcher']) /* 대사 분위기에 맞는 다른 표정 */,FINAL_ENDS=['ruin','saved','together','bigbrother','flee','jail','nabbed','scandal','elope'],END_IDS=['normal','night','phoenix','daring','ontime','perfect','ally','hiker','insider','strict','watcher','golfer','whistle','ceo','saved','ruin','diplomat','spotless','gifter','worker','loner','together','bigbrother','demoted','flee','jail','nabbed','secret','scandal','elope'],END_WHO={flee:'attend',jail:'tax',nabbed:'tax',secret:'senior',scandal:'hr',elope:'senior',worker:'hr',loner:'coworker',together:'senior',bigbrother:'coworker',demoted:'exec',diplomat:'guest',spotless:'exec',gifter:'senior',golfer:'guest',saved:'coworker',ruin:'cleaner',watcher:'snitch',strict:'snitch',ceo:'hr',whistle:'hr',ally:'senior',hiker:'manager',insider:'cleaner',normal:'boss',night:'manager',phoenix:'hr',daring:'son',ontime:'coworker',perfect:'boss'};
const MEDALS=['ach','end','all'],MEDAL_SHOW=['ach','all','end'] /* 둘 다 모은 훈장이 가운데 */,MEDAL_WHO={ach:'hr',end:'cleaner',all:'senior'},LINEUP=['coworker','snitch','manager','cleaner','senior','son','exec','hr','boss']; // 훈장: 뱃지 전부·엔딩 전부·둘 다
function checkMedals(){if(!SAVE.medals)SAVE.medals={};const a=ACH_IDS.every(x=>SAVE.ach[x]),e=END_IDS.every(x=>SAVE.ends[x]),got={ach:a,end:e,all:a&&e};let nw=false;
  for(const m of MEDALS)if(got[m]&&!SAVE.medals[m]){SAVE.medals[m]=1;(SAVE.medalQ||(SAVE.medalQ=[])).push(m);nw=true;toastMedal(m);}if(nw)save();}
function toastMedal(m){pushToast(`<img src="img/medal_${m}.png" alt=""><div><small>${T('medalGot')}</small><b>${T('medal')[m].t}</b></div>`,4200).classList.add('medalT');SND.fanfare&&SND.fanfare();}
function medalGate(fn){const q=SAVE.medalQ||[];if(q.length){const m=q.shift();save();ceremony(m,()=>medalGate(fn));}else fn();} // 쌓인 수여식이 있으면 먼저
function ceremony(m,next){const M=T('medal')[m],who=MEDAL_WHO[m];SND.fanfare&&SND.fanfare(); // 훈장 수여식(둘 다 모으면 모두 모인 은퇴식)
  card(`<div class="medalCard m-${m}"><img class="medalImg" src="img/medal_${m}.png" alt=""><p class="mKind">${T('medalGot')}</p><h2>${M.t}</h2><p class="mDesc">${M.d.replace('{n}',m==='ach'?ACH_IDS.length:END_IDS.length)}</p>
  ${m==='all'?`<div class="lineup">${LINEUP.map(w=>`<img src="img/bust_${w}.png" alt="">`).join('')}</div>`:''}<div class="mSay"><b>${T('endWho')[who]}</b><span>${M.q}</span></div><div class="menu">${btn('ok',T('medalOk'),'main')}</div></div>`,{ok:()=>next()});}
function medalRow(big){const md=SAVE.medals||{};return MEDALS.some(m=>md[m])||big?`<div class="medals${big?' big':''}">${MEDAL_SHOW.map(m=>md[m]?`<div class="md on m-${m}"><img src="img/medal_${m}.png" alt="" title="${T('medal')[m].t}">${big?`<b>${T('medal')[m].t}</b>`:''}</div>`:big?`<div class="md m-${m}"><img src="img/medal_${m}_locked.png" alt=""><b>? ? ?</b></div>`:'').join('')}</div>`:'';}
let T_BATCH=null;
function flushToast(){const b=T_BATCH;T_BATCH=null;if(!b)return;const n=b.badges.length;if(!b.promo&&!n)return;
  if(b.promo&&n>0)toast(T(b.why||'weekUp'),T('endToastPB',{r:b.promo,n}),b.badges[0]);
  else if(b.promo)toast(T(b.why||'weekUp'),T('endToastP',{r:b.promo}));
  else if(n>1)toast(T('badgeGot'),T('endToastB',{n}),b.badges[0]);
  else toast(T('badgeGot'),T('ach')[b.badges[0]][0],b.badges[0]);}
function toastBox(){let box=$('toasts');if(!box){box=document.createElement('div');box.id='toasts';$('stage').appendChild(box);}const end=!$('ov').hidden&&!!$('card').querySelector('.endScene,.cutScene');box.classList.toggle('tl',end);box.classList.toggle('bot',!S.running&&!$('ov').hidden&&!end);return box;}
function pushToast(html,ms=3400){const box=toastBox(),d=document.createElement('div');d.className='toast';d.innerHTML=html;const im=d.querySelector&&d.querySelector('img');if(im&&im.addEventListener)im.addEventListener('error',()=>im.remove());box.appendChild(d);setTimeout(()=>d.remove(),ms);return d;}
function gotBadge(id){ // 처음 얻을 때만: 저장하고 화면 오른쪽 위에 알림
  if(!ACH_IDS.includes(id)||SAVE.ach[id])return;SAVE.ach[id]=1;save();SND.badge();
  if(T_BATCH){T_BATCH.badges.push(id);checkMedals();return;}
  pushToast(`<img src="img/ach/${id}.png" alt=""><div><small>${T('badgeGot')}</small><b>${T('ach')[id][0]}</b></div>`);checkMedals();}
function toast(small,big,badgeId){pushToast(`${badgeId?`<img src="img/ach/${badgeId}.png" alt="">`:''}<div><small>${small}</small><b>${big}</b></div>`);}
function rankUp(why){const r=T('ranks'),a=SAVE.rank||0;SAVE.rank=a+1;save();ach('PROMOTED');if(SAVE.rank>=3)ach('VETERAN');SND.fanfare&&SND.fanfare();if(T_BATCH){T_BATCH.promo=r[a+1];T_BATCH.why=why;}else toast(T(why),r[a]+' → '+r[a+1]);} // 승진 알림
function menuBadges(back){
  const a=T('ach'),e=T('ends'),n=ACH_IDS.filter(id=>SAVE.ach[id]).length,m=END_IDS.filter(k=>SAVE.ends[k]).length;
  const q=s=>String(s).replace(/"/g,'&quot;'); // 그림만 가지런히, 누르거나 올리면 아래 띠에 이름·얻는 법
  card(`<div class="medalSec">${medalRow(1)}</div><h3 class="endH">${T('badges')} ${n}/${ACH_IDS.length}</h3><div class="badges">${ACH_IDS.map(id=>{const on=SAVE.ach[id],extra=id==='ZERO_ERR'&&!on?' ('+[0,1,2,3].map(r=>((SAVE.workPerf||0)&(1<<r)?'✓':'○')+T('ranks')[r]).join(' ')+')':'';return `<div class="bd${on?' on':''}" tabindex="0" data-n="${q(a[id][0])}" data-d="${q(a[id][1]+extra)}"><img width="52" height="52" decoding="async" src="img/ach/${id}${on?'':'_locked'}.png" alt=""><b>${a[id][0]}</b></div>`;}).join('')}</div>
  <h3 class="endH">${T('endCount',{a:m,b:END_IDS.length})}</h3><div class="ends">${END_IDS.map(k=>{const on=SAVE.ends[k],t=on?(e[k][0]||T('endTitle')):'? ? ?',bw=(on&&SAVE.endWho&&SAVE.endWho[k])||END_WHO[k];return `<div class="en${on?' on':''}" tabindex="0" data-n="${q(t)}" data-d="${q(e[k][2])}"><span class="th" style="background-image:url(img/end_${END_BG[k]}.png?v=${VER})"><img decoding="async" src="img/bust_${bw}${END_ALT.has(k)?'_alt':''}.png" alt=""></span><b>${t}</b></div>`;}).join('')}</div>
  <p class="endNote">${T('endNote')}</p><div class="bFoot"><div class="bInfo"><b></b><span>${T('bdTap')}</span></div><div class="menu">${btn('back',T('back'),'main')}</div></div>`,{back:()=>back()});
  const inf=$('card').querySelector('.bInfo');$('card').querySelectorAll('.bd,.en').forEach(el=>{const show=()=>{$('card').querySelectorAll('.sel').forEach(x=>x.classList.remove('sel'));el.classList.add('sel');inf.children[0].textContent=el.dataset.n;inf.children[1].textContent=el.dataset.d;};el.onmouseenter=show;el.onclick=show;el.onfocus=show;});
}
const execLim=()=>5+3*(SAVE.st4||0); // 임원 심사: 들킨 횟수 한도
function ceoEnd(){const w=S.week||{};if((w.aff||0)>=3)return 'scandal';if(EMB()){if((w.heat||0)>=AIR){SAVE.jailRet={day:5,wk:keepWk(),rp:S.rp,life:stObj().life?JSON.parse(JSON.stringify(stObj().life)):null};return 'nabbed';} /* 공항에서 체포: 금요일 아침으로 다시 할 수 있음 */return !SAVE.set.noAff&&((choiSec()&&!SAVE.ends.elope)||(w.aff||0)>=2)?'elope':'flee';} /* 금요일 공항: 출국선 넘으면 체포, 최 실장이 비서실장이면 같이(아직 안 봤을 때), 아니면 혼자 */let k=w.cd&&w.corp/w.cd>=CFG.saveCorp&&w.fails<=4?'saved':'ruin';if(k==='saved'){if((w.cc||0)*2>(w.cat||1)&&!SAVE.ends.bigbrother)k='bigbrother';else if(choiStay()&&!SAVE.ends.together)k='together';}return k;} // 사장 주 마지막 날 엔딩: 횡령은 공항, 키우기는 건전성
function pickEnding(w){ // 1일차부터 이어서 한 주를 마친 경우에만 특별 엔딩. 조건이 맞는 엔딩들 중 아직 못 본 것을 먼저(모으기 쉽게)
  if(!w||w.from!==1)return 'normal';
  const f=stObj().fav||{},c=[];
  if((w.aff||0)>=3)return 'scandal'; // 한 주에 밀회 셋: 소문이 남
  if((w.wr||0)>=4){ // 감시하는 주(부장)
    if((w.aff||0)>=2)c.push('secret');
    if((w.self||0)>=3)c.push('demoted');if(!w.caught&&!w.fails&&(w.cat||0)>=20)c.push('spotless');if((w.lo||0)>=5&&!w.lx)c.push('diplomat');
    if((w.golf||0)>=180&&(w.caught||0)<=2)c.push('golfer');if((w.cat||0)>=55)c.push('watcher');}
  else{if(!w.caught&&!w.fails&&!w.cov)c.push('perfect'); /* 최 대리가 덮어 준 날이 있으면 '흔적 없는' 건 아님 */if(w.wh)c.push('whistle');if((w.gift||0)>=2)c.push('gifter');
    for(const[who,k]of[['senior','ally'],['cleaner','insider'],['manager','hiker']].sort((a,b)=>(f[b[0]]||0)-(f[a[0]]||0)))if((f[who]||0)>=(k==='insider'?6:5)&&!(k==='ally'&&(w.wr||0)>1)&&!(k==='hiker'&&busted()))c.push(k); // 호감 높은 사람의 엔딩(최 대리는 수습·신입 때만, 김 부장은 대기발령 전만)
    if((w.cat||0)>=12)c.push('strict');if(!w.fails&&w.ot<=2)c.push('ontime');if(w.fails>=3)c.push('phoenix');if(w.near>=30)c.push('daring');if(w.ot>=5)c.push('night');if((w.mok||0)>=20&&!w.mno)c.push('worker');if((w.ls||0)>=3)c.push('loner');} // 업무 카드 많이 맞힘, 점심 동료를 자꾸 서운하게 함
  return c.find(k=>!SAVE.ends[k])||(w.wh?'whistle':c[0])||'normal';}
// 엔딩 장면: 엔딩마다 다른 배경 위로 인물이 올라와 말하고, 엔딩 이름이 도장처럼 찍힌 뒤 한 주 성적표가 뜬다
const END_BG={flee:'air',jail:'jail',nabbed:'air',secret:'date0',scandal:'board',elope:'plane',worker:'rank',loner:'cafe',together:'roof',bigbrother:'cctv',demoted:'branch',diplomat:'hanjeong',spotless:'tidy',gifter:'pantry',golfer:'golf',saved:'roof',ruin:'empty',watcher:'glass',strict:'strict',ceo:'boardrm',whistle:'hr',ally:'lounge',hiker:'peak',insider:'janitor',normal:'boss',night:'night',phoenix:'gate',daring:'stairs',ontime:'exit',perfect:'lift'},END_IMG={};
function preloadUiAssets(){if(preloadUiAssets.on||typeof Image==='undefined')return;preloadUiAssets.on=1;
  const q=[];for(const id of ACH_IDS)for(const sfx of['','_locked'])q.push([ACH_IMG,id+sfx,`img/ach/${id}${sfx}.png`]);
  for(const k of new Set(Object.values(END_BG)))q.push([END_IMG,k,`img/end_${k}.png?v=${VER}`]);
  let idx=0;const tick=()=>{const end=Math.min(idx+6,q.length);for(;idx<end;idx++){const[m,k,u]=q[idx];if(!m[k]){const i=new Image();i.src=u;m[k]=i;}}if(idx<q.length)setTimeout(tick,120);};setTimeout(tick,120);}
let endTm=[];
const END_KIND={w:['perfect','whistle','gifter','ally','insider','hiker','strict','ontime','phoenix','daring','night','worker','loner'],d:['secret','demoted','spotless','diplomat','golfer','watcher'],v:['ceo'],c:['saved','ruin','together','bigbrother','flee','jail','nabbed','scandal','elope']};
const endHint=k=>{const un=END_IDS.filter(x=>!SAVE.ends[x]&&x!=='normal'&&T('ends')[x]&&T('ends')[x][2]&&!(SAVE.set.noAff&&['secret','scandal','elope'].includes(x))&&!(x==='saved'&&['together','bigbrother'].includes(k))),r=Math.min(6,SAVE.wk||0),near=un.filter(x=>END_KIND[r<4?'w':r===4?'d':r===5?'v':'c'].includes(x)),pool=near.length?near:un;return pool.length?`<p class="endHint">${T('endHintL',{c:T('ends')[pick(pool)][2]})}</p>`:'';}; // 아직 못 본 엔딩 중 다음 주에 노릴 수 있는 것부터 귀띔 // 아직 못 본 엔딩 하나의 조건을 귀띔
const nxR=()=>Math.min(6,rank()+(S.rp!=null?1:0)); // 엔딩 대사는 '다음 주 직급' 기준(진행 중엔 이미 올라가 있음)
const CUT_ENDS=new Set(['saved','together','bigbrother','flee','elope']),CUT_IMG={};let CUT_STOP=null;
function cutImg(u){const k=u.replace(/\.png$/,'');if(typeof spr==='function'){const s=spr(k);if(s)return s;}if(CUT_IMG[u])return CUT_IMG[u];const i=new Image();i.src='img/'+u+(VER?'?v='+VER:'');return(CUT_IMG[u]=i);}
function playEndCutscene(k,done){
  if(CUT_STOP)CUT_STOP();
  const C=T('cutscene')||{},isFlee=k==='flee'||k==='elope',dur=isFlee?11800:9200,t0=performance.now();
  const pics=['end_chart.png','end_roof.png','end_cctv.png','bg_ceo.png','end_air.png','end_plane.png','bust_hero.png','fig_hero_s.png','fig_hero_s_hi.png','fig_senior_s_hi.png','fig_coworker_s_hi.png','fig_snitch_s_hi.png','fig_cleaner_s_hi.png','fig_hero_e_hi.png','fig_hero_e2_hi.png','fig_hero_e.png','fig_hero_e2.png','fig_hero_cabin.png','fig_senior_cabin.png','fig_coworker_s.png','fig_senior_s.png','fig_snitch_s.png','fig_cleaner_s.png','fig_tax_e.png','fig_senior_e.png'];
  pics.forEach(cutImg);
  card(`<div class="cutScene ${isFlee?'flee':'save'} c-${k}" tabindex="-1"><canvas class="cutCv" width="1280" height="720"></canvas><i class="cutBar top"></i><i class="cutBar bot"></i><div class="cutStamp"></div><div class="cutCap"><b class="cutTag"></b><span class="cutLine"></span></div><span class="cutSkip">${C.skip||''}</span></div>`,{});
  $('ov').classList.add('full');
  const sc=$('card').querySelector('.cutScene'),cv2=sc.querySelector('.cutCv'),cx=cv2.getContext('2d'),stEl=sc.querySelector('.cutStamp'),tgEl=sc.querySelector('.cutTag'),lnEl=sc.querySelector('.cutLine');
  cx.imageSmoothingEnabled=false;
  const conf=[...Array(42)].map((_,i)=>({x:(i*29+13)%320,y:-((i*19)%120),vy:28+(i%5)*10,sz:2+(i%3),c:['#ffd54a','#58d68d','#ff7eb6','#8fd3ff','#fff'][i%5]}));
  let ended=false,raf=0,beat=0,st1=0,st2=0,siren2=0,step2=0;const tms=[];
  const cap=(tag,ln)=>{tgEl.textContent=tag||'';lnEl.textContent=ln||'';};
  const stamp=(tx,cls)=>{stEl.textContent=tx||'';stEl.className='cutStamp'+(tx?' on':'')+(cls?' '+cls:'');};
  const safeSnd=f=>{try{f();}catch(e){}};
  const px=(x,y,w,h,c)=>{cx.fillStyle=c;cx.fillRect(x|0,y|0,w|0,h|0);};
  const pb=(bx,by,dx,dy,dw,dh,c,m=4)=>px(bx+dx*m,by+dy*m,dw*m,dh*m,c);
  const drawImg=(u,dx,dy,dw,dh)=>{const im=cutImg(u);if(im&&im.complete&&im.naturalWidth){cx.drawImage(im,dx|0,dy|0,dw|0,dh|0);return true;}return false;};
  const drawSpr=(im,x,fy,s)=>{if(!im)return false;const iw=im.naturalWidth||im.width,ih=im.naturalHeight||im.height;if(!iw||!ih)return false;const w=Math.round(iw*s),h=Math.round(ih*s);cx.drawImage(im,Math.round(x-w/2),Math.round(fy-h),w,h);return true;};
  const drawFig=(u,x,fy,s)=>{const im=cutImg(u);return !!(im&&im.complete&&drawSpr(im,x,fy,s));};
  const drawSuitcase=(sx,sy,m=1)=>{
    pb(sx,sy,-6,-16,2,7,'#cfd6e6',m);pb(sx,sy,-7,-17,4,2,'#14161c',m);pb(sx,sy,-6,-17,3,1,'#eef2f8',m); // 텔레스코픽 손잡이
    pb(sx,sy,-11,-11,13,12,'#14161c',m);pb(sx,sy,-10,-10,11,10,'#9e683a',m);pb(sx,sy,-10,-10,11,2,'#c78f59',m);pb(sx,sy,-10,-3,11,2,'#6b4222',m); // 몸통·명암
    pb(sx,sy,-8,-8,1,5,'#784b26',m);pb(sx,sy,-5,-8,1,5,'#784b26',m);pb(sx,sy,-2,-8,1,5,'#784b26',m); // 리지드 홈 디테일
    pb(sx,sy,-10,-10,2,2,'#d7dde8',m);pb(sx,sy,-1,-10,2,2,'#d7dde8',m);pb(sx,sy,-10,-2,2,2,'#adb6c7',m);pb(sx,sy,-1,-2,2,2,'#adb6c7',m); // 금속 모서리 가드
    pb(sx,sy,-10,1,3,2,'#1e232e',m);pb(sx,sy,-3,1,3,2,'#1e232e',m);pb(sx,sy,-9,1,1,1,'#9aa3b5',m);pb(sx,sy,-2,1,1,1,'#9aa3b5',m);}; // 바퀴
  const drawBriefcase=(bx,by,m=1)=>{ // 홀로 도망칠 때 옆자리에 놓인 서류가방·여권
    pb(bx,by,-2,-18,12,4,'#14161c',m);pb(bx,by,0,-16,8,2,'#7c4a2e',m); // 손잡이
    pb(bx,by,-14,-14,36,20,'#0f1218',m);pb(bx,by,-13,-13,34,18,'#4f2d1b',m);pb(bx,by,-13,-13,34,5,'#704229',m); // 가죽 가방
    pb(bx,by,-5,-9,4,3,'#e6b84c',m);pb(bx,by,9,-9,4,3,'#e6b84c',m); // 황동 잠금장치
    pb(bx,by,15,-19,10,12,'#0f1218',m);pb(bx,by,16,-18,8,10,'#7c1d2c',m);pb(bx,by,18,-15,4,3,'#ffd54a',m);}; // 여권
  const spark=(x,y,c,m=1)=>{px(x-2*m,y,5*m,m,c);px(x,y-2*m,m,5*m,c);};
  const fadeDip=(a)=>{if(a>.01){cx.fillStyle=`rgba(8,10,18,${a.toFixed(2)})`;cx.fillRect(0,0,1280,720);}};
  const onKey=e=>{if(['Space','Enter','Escape'].includes(e.code)&&performance.now()-t0>=250){e.preventDefault();finish();}};
  const stopOnly=()=>{if(ended)return;ended=true;if(CUT_STOP===stopOnly)CUT_STOP=null;cancelAnimationFrame(raf);tms.forEach(clearTimeout);removeEventListener('keydown',onKey);if(sc)sc.onclick=null;};
  CUT_STOP=stopOnly;
  const finish=()=>{if(ended)return;stopOnly();done();};
  sc.onclick=()=>{if(performance.now()-t0>=250)finish();};addEventListener('keydown',onKey);sc.focus();
  tms.push(setTimeout(finish,dur+60));
  const tick=now=>{
    if(ended)return;const el=now-t0;
    if(el>=dur){finish();return;}
    cx.clearRect(0,0,1280,720);
    if(!isFlee){
      if(el<3000){
        cx.save();cx.scale(4,4);
        if(beat!==1){beat=1;cap(C.saveTag1,C.saveLine1);stamp('');safeSnd(()=>tone(392,.14,'triangle',.14));}
        const p=clamp(el/1700,0,1);
        const pixLine=(x0,y0,x1,y1,c,sz=2)=>{let ax=x0|0,ay=y0|0,bx=x1|0,by=y1|0,dx=Math.abs(bx-ax),dy=-Math.abs(by-ay),sx=ax<bx?1:-1,sy=ay<by?1:-1,err=dx+dy;while(true){px(ax,ay+1,sz,sz,'#070a12');px(ax,ay,sz,sz,c);if(ax===bx&&ay===by)break;const e2=2*err;if(e2>=dy){err+=dy;ax+=sx;}if(e2<=dx){err+=dx;ay+=sy;}}};
        if(!drawImg('end_chart.png',0,0,320,180)){
          px(0,0,320,180,'#0d1220');
          px(76,33,168,104,'#070a12');px(77,34,166,102,'#464e56');px(80,37,160,96,'#0a121d');
        }
        // 보드룸 LED 모니터 내부 화면(x=80..239, y=37..132) 안에만 격자·상승 그래프·트렌드 화살표를 맞춤
        for(let gy=54;gy<=114;gy+=20){px(84,gy,3,1,'#3e5178');for(let gx=90;gx<235;gx+=6)px(gx,gy,3,1,'#162033');}
        for(let gx=96;gx<235;gx+=20)for(let gy=42;gy<124;gy+=6)px(gx,gy,1,3,'#162033');
        px(86,42,1,84,'#354666');px(86,126,148,1,'#4a5c82');
        const heights=[10,14,9,18,30,44,58,72],pts=[];
        for(let i=0;i<8;i++){
          const pr=clamp((p*1.15-i*.05)/.45,0,1),bh=Math.max(4,Math.round(heights[i]*pr+5*(1-pr))),bx=92+i*17,by=126-bh;
          const neg=i<3&&p<.4,pos=i>=5;
          const body=neg?'#e5484d':pos?'#58d68d':'#ffd54a',hi=neg?'#ff8b90':pos?'#9ff0bd':'#fff099',sh=neg?'#a1252a':pos?'#2d9157':'#b88f1e';
          px(bx-1,by-1,14,bh+2,'#070a12');px(bx,by,12,bh,body);px(bx,by,12,2,hi);px(bx,by,2,bh,hi);px(bx+10,by,2,bh,sh);
          pts.push([bx+6,by-4]);
        }
        for(let i=1;i<8;i++)pixLine(pts[i-1][0],pts[i-1][1],pts[i][0],pts[i][1],'#ffd54a',2);
        {const[ax,ay]=pts[7];px(ax-2,ay-2,6,2,'#ffd54a');px(ax+2,ay-2,2,6,'#ffd54a');}
        if(p>.65){for(let i=0;i<5;i++)if(Math.floor(el/140+i)%2)spark(96+i*30,46+(i%3)*14,'#fff');}
        if(el>=1700&&!st1){st1=1;stamp(C.saveStamp1,'');safeSnd(()=>{tone(587,.12,'triangle',.16);SND.up&&SND.up(5);});}
        cx.restore();
      }else if(el<6800){
        if(beat!==2){beat=2;cap(k==='bigbrother'?(C.saveTag2B||C.saveTag2):C.saveTag2,k==='together'?C.saveLine2T:k==='bigbrother'?C.saveLine2B:C.saveLine2);stamp(k==='bigbrother'?C.saveStamp2B:'','em');safeSnd(()=>SND.fanfare&&SND.fanfare());}
        const bgOk=drawImg(k==='bigbrother'?'end_cctv.png':'end_roof.png',0,0,1280,720);
        if(!bgOk){cx.fillStyle='#24314a';cx.fillRect(0,0,1280,720);}
        const e2=(el-3000)/1000;
        if(k==='bigbrother'){
          cx.fillStyle='rgba(20,90,55,.22)';cx.fillRect(0,0,1280,720);cx.fillStyle='rgba(88,214,141,.16)';for(let yy=0;yy<720;yy+=16)cx.fillRect(0,yy,1280,4);
          for(const [rx,ry] of [[56,112],[1064,112],[56,384]]){cx.fillStyle=Math.floor(el/250)%2?'#ff5a5f':'#58d68d';cx.fillRect(rx,ry,16,16);cx.fillStyle='#fff';cx.fillRect(rx+24,ry+4,56,8);}
        }
        const heroIm=cutImg('fig_hero_s.png')||(typeof ceoHeroSpr==='function'?ceoHeroSpr():null);
        const cast=k==='bigbrother'?[['fig_hero_s_hi.png',heroIm,640,1.2]]:k==='together'?[['fig_hero_s_hi.png',heroIm,608,1.15],['fig_senior_s_hi.png','fig_senior_s.png',760,1.15],['fig_coworker_s_hi.png','fig_coworker_s.png',448,1.05],['fig_cleaner_s_hi.png','fig_cleaner_s.png',936,1.05]]:[['fig_hero_s_hi.png',heroIm,732,1.2],['fig_coworker_s_hi.png','fig_coworker_s.png',432,1.05],['fig_senior_s_hi.png','fig_senior_s.png',580,1.08],['fig_snitch_s_hi.png','fig_snitch_s.png',884,1.05],['fig_cleaner_s_hi.png','fig_cleaner_s.png',1032,1.05]];
        cast.forEach(([hiU,fb,fx2,scFb],i)=>{const hop=k==='bigbrother'?0:Math.round(Math.abs(Math.sin(e2*6+i*1.1))*28);cx.fillStyle='rgba(8,10,18,.38)';cx.fillRect((fx2-44)|0,606,88,10);const hi=cutImg(hiU);if(hi&&hi.complete&&hi.naturalWidth)drawSpr(hi,fx2,610-hop,2);else if(typeof fb==='string')drawFig(fb,fx2,616-hop,scFb*4);else drawSpr(fb,fx2,616-hop,scFb*4);});
        if(k==='together'){for(let i=0;i<5;i++){const hy=432-((el*.096+i*88)%216),hx=616+((i*68)%144);cx.fillStyle='#ff7eb6';cx.fillRect(hx,hy|0,16,16);cx.fillRect(hx+4,(hy-4)|0,8,4);}}
        if(k!=='bigbrother')for(const q of conf){const cy=((q.y+e2*q.vy)%175+175)%175;cx.fillStyle=q.c;cx.fillRect((q.x|0)*4,(cy|0)*4,q.sz*4,q.sz*4);}
      }else{
        cx.save();cx.scale(4,4);
        if(beat!==3){beat=3;cap(C.saveTag3,C.saveLine3);stamp('');safeSnd(()=>tone(784,.25,'sine',.09));}
        drawImg(k==='bigbrother'?'end_cctv.png':'end_roof.png',0,0,320,180);
        const u=clamp((el-6800)/1800,0,1);cx.fillStyle=`rgba(255,244,200,${(u*.92).toFixed(2)})`;cx.fillRect(0,0,320,180);
        cx.restore();
      }
    }else{
      const strideWalk=Math.floor(el/115)%2;
      const hiE1=cutImg('fig_hero_e_hi.png'),hiE2=cutImg('fig_hero_e2_hi.png');
      const hiReady=!!(hiE1&&hiE1.complete&&hiE1.naturalWidth);
      const heroWalk=hiReady?((strideWalk&&hiE2&&hiE2.complete&&hiE2.naturalWidth)?hiE2:hiE1):(cutImg(strideWalk?'fig_hero_e2.png':'fig_hero_e.png')||cutImg('fig_hero_e.png')||(typeof ceoHeroSideSpr==='function'?ceoHeroSideSpr():null));
      if(el<3600){
        // Beat 1: 1280x720 사장실 야간 긴급 이체 (bust_hero 착석) + 2x 고해상도 주인공 탈출 + 세무조사관 헛걸음
        if(beat!==1){beat=1;cap(C.fleeTag1,C.fleeLine1);stamp('');safeSnd(()=>tone(660,.08,'square',.08));}
        if(!drawImg('bg_ceo.png',0,0,1280,720)){cx.fillStyle='#141824';cx.fillRect(0,0,1280,720);}
        if(Math.floor(el/420)%2)px(988,136,8,8,'#ff5a5f'); // 남산타워 야간 적색등
        if(Math.floor(el/340)%2){px(384,368,8,8,'#ffe484');px(792,344,8,8,'#ffe484');} // 빌딩 불빛
        cx.fillStyle='rgba(8,10,18,.34)';cx.fillRect(0,0,1280,720);
        const heroBust=cutImg('bust_hero.png');
        const bustOk=!!(heroBust&&heroBust.complete&&heroBust.naturalWidth);
        const heroFallback=cutImg('fig_hero_s.png')||(typeof ceoHeroSpr==='function'?ceoHeroSpr():null);
        if(el<1550){
          // 사장 책상 뒤 의자에 앉아 마지막 송금을 마치는 주인공 (bust_hero 고해상도)
          cx.save();cx.beginPath();cx.rect(0,0,1280,488);cx.clip();
          if(bustOk)drawSpr(heroBust,672,504,.88);else drawSpr(heroFallback,672,576,3.4);
          cx.restore();
          drawSuitcase(872,616,4); // 책상 옆에 챙겨 둔 여행 가방
        }else if(el<2650){
          // 송금 완료 직후 캐리어를 끌고 오른쪽 출구로 내달리는 주인공 (2x 2프레임 보행)
          const ur=clamp((el-1550)/980,0,1),hx=Math.round(704+ur*656),hb=strideWalk?8:0;
          for(let i=0;i<3;i++)px(hx-120-i*48,408+i*48,36,4,'rgba(191,234,255,.38)');
          cx.fillStyle='rgba(8,10,18,.45)';cx.fillRect(hx-96,620,136,12);
          drawSuitcase(hx-60,616-hb,4);drawSpr(heroWalk,hx,624-hb,hiReady?1.85:3.7);
        }
        if(el<2050){
          // 오른쪽 상단 해상 송금 단말기 창 (주인공/탈출 동선을 가리지 않음)
          const wp=clamp(el/1400,0,1),wx=736,wy=96,ww=488,wh=248;
          px(wx-8,wy-8,ww+16,wh+16,'#090d16');px(wx,wy,ww,wh,'#101829');px(wx,wy,ww,44,'#1e293b');
          px(wx+16,wy+16,12,12,'#ff5f56');px(wx+40,wy+16,12,12,'#ffbd2e');px(wx+64,wy+16,12,12,'#27c93f');
          px(wx+32,wy+76,Math.round(312*wp),20,'#ffd54a');px(wx+32,wy+108,Math.round(216*wp),12,'#cfd6e3');
          px(wx+32,wy+152,ww-64,48,'#1b2436');px(wx+32,wy+152,Math.round((ww-64)*wp),48,'#58d68d');
          if(wp<1&&Math.floor(el/120)%2)px(wx+32+Math.round((ww-80)*wp),wy+160,16,32,'#b6ffd2');
          if(wp>=1){for(let i=0;i<4;i++)if(Math.floor(el/130+i)%2)spark(wx+72+i*112,wy+80+(i%2)*48,'#ffd54a',4);}
        }
        if(el>=1500&&!st1){st1=1;stamp(C.fleeStamp1,'em');safeSnd(()=>SND.up&&SND.up(4));}
        if(el>=2050){
          if(!siren2){siren2=1;safeSnd(()=>SND.camWarn&&SND.camWarn());}
          const red=Math.floor(el/140)%2===0;
          cx.save();cx.fillStyle=red?'rgba(255,44,64,.24)':'rgba(44,120,255,.24)';
          cx.beginPath();cx.moveTo(0,0);cx.lineTo(544,0);cx.lineTo(320,720);cx.lineTo(0,720);cx.closePath();cx.fill();cx.restore();
          const ut=clamp((el-2050)/950,0,1),tx=Math.round(-40+ut*440),tb=ut<1?(Math.floor(el/110)%2)*8:0;
          cx.fillStyle='rgba(8,10,18,.42)';cx.fillRect(tx-40,620,80,12);
          drawFig('fig_tax_e.png',tx,624-tb,4.2);
          if(ut>=.82){ // 빈 책상 앞에서 당황하는 세무조사관 (!)
            const ab=(Math.floor(el/220)%2)?-4:0;
            px(tx-28,296+ab,56,60,'#14161c');px(tx-24,300+ab,48,52,'#fff');px(tx-4,308+ab,8,24,'#e5484d');px(tx-4,336+ab,8,8,'#e5484d');
          }
        }
        if(el<220)fadeDip(1-el/220);
        else if(el>3420)fadeDip((el-3420)/180);
      }else if(el<7600){
        // Beat 2: 1280x720 밤 인천공항 탑승구 전력 질주 (2x 고해상도 2프레임 주행)
        if(beat!==2){beat=2;cap(C.fleeTag2,k==='elope'?C.fleeLine2E:C.fleeLine2);stamp('');safeSnd(()=>SND.step&&SND.step(.5));}
        const u=clamp((el-3600)/4000,0,1),stride2=Math.floor((el-3600)/115)%2;
        if(!drawImg('end_air.png',0,0,1280,720)){cx.fillStyle='#101830';cx.fillRect(0,0,1280,720);}
        if(Math.floor(el/380)%2)px(352,224,12,12,'#ff5a5f'); // 관제탑 항공등
        if(Math.floor(el/440)%2){px(712,304,8,8,'#ff5a5f');px(976,316,8,8,'#58d68d');} // 여객기 날개등
        px(600,112,112,12,Math.floor(el/280)%2?'#141824':'#ffd54a');px(600,132,72,8,'#ffcf66'); // 게이트 전광판
        if(el>=4400&&!step2){step2=1;safeSnd(()=>SND.step&&SND.step(.65));}
        const rx=Math.round(96+u*1088),bob=stride2?8:0;
        const heroAir=hiReady?((stride2&&hiE2&&hiE2.complete&&hiE2.naturalWidth)?hiE2:hiE1):(cutImg(stride2?'fig_hero_e2.png':'fig_hero_e.png')||cutImg('fig_hero_e.png')||(typeof ceoHeroSideSpr==='function'?ceoHeroSideSpr():null));
        // 야간 대리석 바닥 반사 실루엣
        cx.save();cx.beginPath();cx.rect(0,576,1280,144);cx.clip();cx.translate(0,1152);cx.scale(1,-1);cx.globalAlpha=.24;
        if(k==='elope')drawFig('fig_senior_e.png',rx-112,568-bob,4.0);
        drawSpr(heroAir,rx,576-bob,hiReady?2.0:4.0);drawSuitcase(rx-64,568-bob,4);cx.restore();
        // 속도선·접지 그림자·캐리어·주인공
        for(let i=0;i<3;i++)px(rx-128-i*56-(((el/50)%10)*4),392+i*48,40,4,'rgba(191,234,255,.35)');
        cx.fillStyle='rgba(8,10,18,.48)';cx.fillRect(rx-104,572,152,12);
        drawSuitcase(rx-64,568-bob,4);
        if(k==='elope'){drawFig('fig_senior_e.png',rx-112,568-bob,4.0);px(rx-64,360-bob,12,12,'#ff7eb6');px(rx-48,352-bob,12,12,'#ff7eb6');}
        drawSpr(heroAir,rx,576-bob,hiReady?2.0:4.0);
        if(el>=4900&&!st2){st2=1;stamp(C.fleeStamp2,'warn');safeSnd(()=>{tone(120,.18,'square',.16);SND.paper&&SND.paper();});}
        if(el<3780)fadeDip(1-(el-3600)/180);
        else if(el>7420)fadeDip((el-7420)/180);
      }else{
        // Beat 3: 1280x720 흔들림 없는 고급 일등석 야간 비행 (2x 착석 주인공/최대리)
        if(beat!==3){beat=3;cap(C.fleeTag3,k==='elope'?C.fleeLine3E:C.fleeLine3);stamp('');safeSnd(()=>{SND.ding&&SND.ding();noise(.65,.09,600);});}
        const u=clamp((el-7600)/4200,0,1);
        if(!drawImg('end_plane.png',0,0,1280,720)){cx.fillStyle='#0c1328';cx.fillRect(0,0,1280,720);}
        // 밤 창문 두 곳 클립: 달빛 구름, 별빛 반짝임, 유성
        for(const wx of [376,780]){
          cx.save();cx.beginPath();cx.ellipse(wx,232,72,104,0,0,7);cx.clip();
          const dFar=Math.round((u*22)%44)*4,dNear=Math.round((u*38)%44)*4;
          cx.fillStyle='rgba(92,118,176,.26)';
          for(let c=0;c<3;c++){const cx1=(wx+104-dFar-c*64)|0,cy1=244+(c%2)*24;cx.fillRect(cx1,cy1,44,12);}
          cx.fillStyle='rgba(154,184,236,.36)';
          for(let c=0;c<3;c++){const cx2=(wx+112-dNear-c*64)|0,cy2=268+(c%2)*24;cx.fillRect(cx2,cy2,52,12);cx.fillRect(cx2+12,cy2-8,28,8);}
          if(Math.floor(el/280+wx)%2)px(wx-44,168,4,4,'#fff6cc');
          if(Math.floor(el/340+wx)%2)px(wx+32,148,4,4,'#cfe6ff');
          if(wx===376&&u>.18&&u<.55){ // 왼쪽 밤하늘 창을 가르는 작은 별똥별
            const sp=(u-.18)/.37,sx=(432-sp*112)|0,sy=(152+sp*64)|0;
            px(sx,sy,8,4,'#fff9d6');px(sx+8,sy-4,8,4,'rgba(255,249,214,.6)');
          }
          cx.restore();
          cx.save();cx.fillStyle='rgba(165,200,255,.075)';cx.beginPath();cx.moveTo(wx-48,328);cx.lineTo(wx+64,328);cx.lineTo(wx-72,680);cx.lineTo(wx-200,680);cx.closePath();cx.fill();cx.restore();
        }
        // 일등석 착석 인물 + 따뜻한 실내 포인트 조명 + 건배 모션 (2x 정수 스케일)
        const lift=Math.floor((el-7600)/800)%2;
        const heroCab=cutImg('fig_hero_cabin.png');
        if(heroCab&&heroCab.complete&&heroCab.naturalWidth){const sc=heroCab.naturalHeight>=140?2:4;cx.drawImage(heroCab,160,316-lift*4,Math.round(heroCab.naturalWidth*sc),Math.round(heroCab.naturalHeight*sc));}
        else drawFig('fig_hero_s.png',344,608-lift*4,4.6);
        if(k==='elope'){
          const senCab=cutImg('fig_senior_cabin.png');
          if(senCab&&senCab.complete&&senCab.naturalWidth){const sc=senCab.naturalHeight>=140?2:4;cx.drawImage(senCab,764,304-(1-lift)*4,Math.round(senCab.naturalWidth*sc),Math.round(senCab.naturalHeight*sc));}
          else drawFig('fig_senior_s.png',936,608-(1-lift)*4,4.6);
          for(let i=0;i<4;i++){const hy=(464-((el*.072+i*64)%168))|0;px(576+((i*9)%30)*4,hy,12,12,'#ff7eb6');}
        }else drawBriefcase(872,512,4);
        // 샴페인 기포·금빛 반짝임 (테이블 잔 + 손에 든 건배 잔)
        for(let i=0;i<5;i++){const gy=(448-((el*.08+i*24)%64))|0,gx=(640+(i%2)*40+((i*3)%4)*4)|0;px(gx,gy,4,4,'rgba(255,248,200,.88)');}
        if(Math.floor(el/230)%2)spark(488,376-lift*4,'#fff4b8',4);else spark(644,424,'#ffd54a',4);
        if(k==='elope'&&Math.floor(el/250+1)%2)spark(812,380-(1-lift)*4,'#fff4b8',4);
        if(el<7780)fadeDip(1-(el-7600)/180);
        if(el>10900)fadeDip(clamp((el-10900)/900,0,1)*.94);
      }
    }
    raf=requestAnimationFrame(tick);
  };
  raf=requestAnimationFrame(tick);
}
function ending(k,fast,skipCut){if(CUT_STOP)CUT_STOP();ach('SURVIVE_7');S.running=false;S.hold=false;
  const w=S.week||newWk(7),stay=k==='stay'||k==='stay4',st4=k==='stay4';if(stay)k='normal';k=k||pickEnding(w);
  if(!fast&&!skipCut&&CUT_ENDS.has(k)){playEndCutscene(k,()=>ending(k,false,true));return;}
  const e=T('ends')[k],who=k==='night'&&busted()?(rank()>=2?'hr':'senior'):st4?'exec':stay?'senior':k==='saved'&&!choiStay()?'coworker':END_WHO[k],isNew=!stay&&!SAVE.ends[k];if(!stay){SAVE.ends[k]=1;(SAVE.endWho||(SAVE.endWho={}))[k]=who;}const fin=FINAL_ENDS.includes(k);if(!fast&&S.rp==null&&!S.endless){const L0=SAVE.life||(SAVE.life={e:[],s:0,c:0,o:0});if(!fin&&!stay)L0.e.push(k);SAVE.stayK=stay?(st4?'stay4':'stay'):null; /* 한 주 더 머문 것도 다음 주 이야기에 씀 */L0.c+=w.caught||0;L0.o+=w.ot||0;if(!fin)(SAVE.wkSnap||(SAVE.wkSnap={}))[SAVE.wk||0]=makeSnap(SAVE);}save();checkMedals();const life=fin&&SAVE.life&&SAVE.life.e.length?SAVE.life:null; // 이번 인생: 주마다 받은 엔딩과 합계
  const vals=life?[life.c,life.o,w.near,w.fails]:[w.caught,w.ot,w.near,w.fails],nw=stay&&S.rp!=null?S.rp:S.rp!=null&&S.rp<6&&S.rp+1!==(SAVE.wk||0)&&(QA||S.rp+1<(SAVE.wk||0))?S.rp+1:null; /* 머무르면 같은 주를 다시 */const nx2=nw!=null?nw:(SAVE.wk||0),promo=!stay&&!FINAL_ENDS.includes(k)&&nx2>=1&&nx2<=6; /* 한 주를 넘기면 승진을 크게: 엔딩인데 계속되는 게 '다음 장'으로 읽히게 */ // 골라서 하던 주가 끝나면 그다음 주로(실제 진행 주에 닿으면 거기서 이어감)
  card(`<div class="endScene e-${k}" tabindex="-1"><img class="endBg" src="img/end_${END_BG[k]}.png?v=${VER}" alt=""><i class="glow"></i>
  <img class="endWho" src="img/bust_${who}${END_ALT.has(k)?'_alt':''}.png" alt="">
  <div class="endSay"><b>${k==='flee'?T('fleeWho'):who==='senior'&&(k==='secret'||k==='elope'||stObj().choiR==='sec'&&rank()>=4)?T('secName'):T('endWho')[who]}</b><span></span></div>
  ${isNew&&k!=='normal'?`<p class="newEnd">${T('endNew')}</p>`:''}<div class="endStamp"><span>${st4?T('stay4T'):stay?T('stayT'):e[0]||T('endTitle')}</span></div>${promo?`<p class="promo">${T('promoT')} <s>${T('ranks')[nx2-1]}</s> → <b>${T('ranks')[nx2]}</b></p>`:''}
  ${life?`<div class="lifeRow"><b>${T('lifeT')}<small>${T('lifeS',{s:num(life.s)})}</small></b>${life.e.slice(-7).map((x,i)=>`<i style="animation-delay:${(i*.14).toFixed(2)}s"><img src="img/bust_${(SAVE.endWho&&SAVE.endWho[x])||END_WHO[x]}${END_ALT.has(x)?'_alt':''}.png" alt=""><small>${i+1}</small></i>`).join('')}</div>`:''}<div class="endRep">${T('endRep').map((r,i)=>`<div><b data-v="${vals[i]}">0</b><small>${r}</small></div>`).join('')}</div>${!fast&&!['together','saved','elope'].includes(k)?endHint(k).replace('<p class="endHint">','<p class="endHint endHintBar">'):''}
  <div class="menu endBtns">${FINAL_ENDS.includes(k)&&nw==null&&(k==='jail'||k==='nabbed')&&SAVE.jailRet?btn('rday',T('retryMorning'),'main'):''}${FINAL_ENDS.includes(k)&&nw==null&&k==='scandal'?btn('rweek',T('retryWeek'),'main'):''}${FINAL_ENDS.includes(k)&&nw==null&&(SAVE.wk||0)>=6&&k!=='jail'&&k!=='nabbed'&&k!=='scandal'?btn('ceo1',T('backCeo'),'main'):''}${FINAL_ENDS.includes(k)&&nw==null&&S.rp!=null?'':btn('go',FINAL_ENDS.includes(k)&&nw==null?T('newGame'):(promo?T('nextWeekR',{r:T('ranks')[nx2],n:nx2+1}):T('nextWeek',{n:(nw!=null?nw:SAVE.wk||0)+1})),FINAL_ENDS.includes(k)&&nw==null?'':'main')}${canShareApp()?btn('share',T('shareEndBtn'),'share'):''}${btn('badge',T('endCount',{a:END_IDS.filter(x=>SAVE.ends[x]).length,b:END_IDS.length})+(FINAL_ENDS.includes(k)?' · '+T('finalCount',{a:FINAL_ENDS.filter(x=>SAVE.ends[x]).length,b:FINAL_ENDS.length}):''))}${btn('title',T('toTitle'))}</div></div>`,
  {go:()=>medalGate(()=>{if(S.rp!=null&&nw==null&&SAVE.mainRun){const m=SAVE.mainRun;return beginDay(m.day,m.strikes,m.ease||0,m.wk,null);} /* 다시 하기를 마치면 원래 하던 날로 */if(FINAL_ENDS.includes(k)&&nw==null&&S.rp!=null)return menuTitle(); /* 골라서 한 주의 최종 엔딩은 저장을 지우지 않음 */if(FINAL_ENDS.includes(k)&&nw==null){Object.assign(SAVE,{rank:0,wk:0,maxDay:1,fav:{},ev:0,evB:0,xp:0,cat:0,run:null,prolog:0,choiR:null,life:null,lifeCeo:null,stayK:null,jailRet:null,mainRun:null,dayFav:null,wkSnap:{0:cleanSnap()}});save();}beginDay(1,0,0,null,nw);}),rday:()=>{const j=SAVE.jailRet;SAVE.jailRet=null;if(j.rp==null)SAVE.life=j.life;save();beginDay(j.day,1,SAVE.run&&SAVE.run.ease||0,j.wk,j.rp);},rweek:()=>{SAVE.run=null;save();beginDay(1,0,0,null,S.rp);},ceo1:()=>{Object.assign(SAVE,{run:null,rank:6,wk:6});if(SAVE.wkSnap&&SAVE.wkSnap[6])applySnap(SAVE,SAVE.wkSnap[6]);if(SAVE.lifeCeo)SAVE.life=JSON.parse(JSON.stringify(SAVE.lifeCeo));save();beginDay(1,0,0,null,null);},share:()=>doShare(T('shareEndMsg',{e:st4?T('stay4T'):stay?T('stayT'):e[0]||T('endTitle'),r:T('ranks')[Math.min(6,promo?nx2:(SAVE.rank||0))],n:END_IDS.filter(x=>SAVE.ends[x]).length})),badge:()=>menuBadges(()=>ending(k,true)),title:()=>menuTitle() /* 진행은 그대로: 첫 화면 '출근하기'가 같은 주 첫날로 */});
  $('ov').classList.add('full');if(T_BATCH){const tb=$('toasts');if(tb&&tb.querySelectorAll)tb.querySelectorAll('.toast:not(.medalT)').forEach(x=>x.remove());flushToast();}endPlay(k==='night'&&busted()?T('nightB'):st4?T('stay4Q'):stay?T('stayQ'):k==='saved'&&choiStay()?T('savedChoi'):k==='ruin'&&!fast?((w.fails||0)>4?T('ruinSayF'):T('ruinSayC',{p:w.cd?Math.floor(w.corp/w.cd):0,c:CFG.saveCorp})):e[1]||(nxR()===4&&!busted()?T('endQ4'):T('wk')[nxR()]&&T('wk')[nxR()].endQ)||T('endQuote'),fast); // 보통 엔딩 대사는 직급마다 다름
}
function endPlay(q,fast,sad){ // 차례: 인물 등장 → 대사가 한 글자씩 → 도장 쾅 → 성적표 숫자 → 버튼. 누르면 끝까지 건너뜀
  endTm.forEach(clearTimeout);endTm=[];
  const sc=$('card').querySelector('.endScene'),say=sc.querySelector('.endSay span'),im=sc.querySelector('.endWho'),btns=[...sc.querySelectorAll('button')],nums=[...sc.querySelectorAll('.endRep b')];
  const fit=()=>{if(im&&im.naturalHeight)im.style.height=im.naturalHeight*Math.max(3,Math.round(400/im.naturalHeight))+'px';};if(im)im.onload=fit;fit(); // 도트가 뭉개지지 않게 정수 배로
  const at=(ms,f)=>endTm.push(setTimeout(f,ms));
  const finish=()=>{endTm.forEach(clearTimeout);endTm=[];say.textContent=q;nums.forEach(b=>b.textContent=b.dataset.v);sc.classList.add('s1','s2','s3','done','skip');
    btns.forEach(b=>b.disabled=false);sc.onclick=sc.onkeydown=null;btns[0]&&btns[0].focus();};
  if(fast)return finish();
  if(sad){btns.forEach(b=>b.disabled=true);sc.focus();sc.onclick=finish;sc.onkeydown=e=>{e.preventDefault();finish();};at(60,()=>{sc.classList.add('s1');SND.up&&SND.up(2);});at(220,()=>{sc.classList.add('s2');tone(70,.28,'sine',.35);tone(120,.16,'square',.18);});at(320,finish);return;}
  btns.forEach(b=>b.disabled=true);sc.focus();sc.onclick=finish;sc.onkeydown=e=>{e.preventDefault();finish();};
  at(350,()=>{sc.classList.add('s1');SND.up&&SND.up(2);});
  const t0=850,per=42;[...q].forEach((c,i)=>at(t0+i*per,()=>{say.textContent+=c;if(i%2===0)tone(500+Math.random()*90,.03,'square',.04);}));
  const t1=t0+q.length*per+400;
  at(t1,()=>{sc.classList.add('s2');tone(70,.28,'sine',.35);tone(120,.16,'square',.18);if(!sad)SND.fanfare();});
  at(t1+650,()=>{sc.classList.add('s3');for(let j=1;j<=12;j++)at(j*45,()=>{nums.forEach(b=>b.textContent=Math.round(b.dataset.v*j/12));if(j%3===0)tone(880,.03,'triangle',.05);});});
  at(t1+1700,finish);
}
function onCaught(){if(S.week&&!S.endless)S.week.caught++;if(!S.endless){const out=S.strikes>=CFG.strikes,w=keepWk();if(out&&w)w.fails=(w.fails||0)+1;SAVE.run={rp:S.rp,day:S.day,strikes:out?0:S.strikes,ease:out?nextEase():S.ease||0,wk:w};save();}} // 셋째 경고면 끄고 다시 켜도 그날 처음부터(경고 0회)
// ---------- 광고 (안드로이드판에서만. 웹·윈도우판엔 광고 없음) ----------
const STORE_NO_AD=true; // 원스토어 무료판: 애드몹 테스트 광고·동의 창 비활성화 (구글플레이 등 실 ID 적용 시 false)
let AD=!STORE_NO_AD&&NATIVE&&Capacitor.Plugins&&Capacitor.Plugins.AdMob||null;
const AD_ID={rewarded:'ca-app-pub-3940256099942544/5224354917',inter:'ca-app-pub-3940256099942544/1033173712'}; // 지금은 구글 시험용 번호. 애드몹에서 광고 단위를 만들면 이 두 줄을 바꾼다
const adReady={rewarded:false,inter:false};
function adLoad(k){if(!AD)return;adReady[k]=false;(k==='rewarded'?AD.prepareRewardVideoAd({adId:AD_ID[k]}):AD.prepareInterstitial({adId:AD_ID[k]})).then(()=>{adReady[k]=true;}).catch(()=>{});}
if(AD)AD.initialize().then(async()=>{try{const c=await AD.requestConsentInfo();if(c.status==='REQUIRED'&&c.isConsentFormAvailable)await AD.showConsentForm();const c2=await AD.requestConsentInfo();if(c2&&c2.canRequestAds===false)return;}catch(e){}adLoad('rewarded');adLoad('inter');}).catch(()=>{AD=null;}); // 동의 안 하면 광고를 부르지 않음
async function adShow(k,done){ // 광고가 끝나면 done(보상을 받았는지). 광고가 준비 안 됐으면 기다리지 않고 바로 done(false)
  if(typeof window!=='undefined'&&window.ONESTORE&&window.ONESTORE.inApp){
    const R=k==='rewarded';if(!window.ONESTORE.canShowAd(R?'rewarded':'interstitial'))return done(false);
    document.querySelectorAll('#card button').forEach(b=>b.disabled=true);
    try{if(typeof window.__setAdOpen==='function')window.__setAdOpen(true);const res=R?await window.ONESTORE.showRewarded():await window.ONESTORE.showInterstitial();if(typeof window.__setAdOpen==='function')window.__setAdOpen(false);const ok=R?!!(res&&res.ok):false;if(R&&ok)LAST_REW_AT=Date.now();else if(!R&&res&&res.status==='completed'){SAVE.lastAd=Date.now();save();}setTimeout(()=>{try{if(typeof window.wakeAudio==='function')window.wakeAudio(true);}catch(_){}done(ok);if(R&&!ok&&typeof toast==='function')toast(T('title'),T(res&&res.status==='dismissed'?'adDismissed':'adNoFill'));},R?150:0);}catch(_){try{if(typeof window.__setAdOpen==='function')window.__setAdOpen(false);}catch(__){}done(false);}return;
  }
  if(!AD||!adReady[k])return done(false);adReady[k]=false; /* 두 번 눌러도 한 번만 */document.querySelectorAll('#card button').forEach(b=>b.disabled=true); /* 광고 중 다른 단추 막기 */try{if(typeof window.__setAdOpen==='function')window.__setAdOpen(true);}catch(_){}const R=k==='rewarded',hs=[];let got=false,ended=false,tm=0;
  const fin=()=>{if(ended)return;ended=true;try{if(typeof window.__setAdOpen==='function')window.__setAdOpen(false);}catch(_){}if(R){if(got)LAST_REW_AT=Date.now();}else{SAVE.lastAd=Date.now();save();}hs.forEach(h=>h.remove());adLoad(k);setTimeout(()=>{try{if(typeof window.wakeAudio==='function')window.wakeAudio(true);}catch(_){}done(got);},R?300:0);};
  try{if(R)hs.push(await AD.addListener('onRewardedVideoAdReward',()=>{got=true;}));
    for(const ev of R?['onRewardedVideoAdDismissed','onRewardedVideoAdFailedToShow']:['interstitialAdDismissed','interstitialAdFailedToShow'])hs.push(await AD.addListener(ev,fin));
    hs.push(await AD.addListener(R?'onRewardedVideoAdShowed':'interstitialAdShowed',()=>{clearTimeout(tm);tm=setTimeout(fin,300000);})); /* 광고가 떴으면 끝까지 기다림 */
    adReady[k]=false;tm=setTimeout(fin,60000);const r=await(R?AD.showRewardVideoAd():AD.showInterstitial());if(R&&r&&r.amount!=null)got=true;}catch(e){fin();}}
function revive(){ // 보상형 광고: 해고를 없던 일로 하고, 하루를 처음부터가 아니라 지금 시간부터 경고 없이 이어 감 (하루 한 번)
  endTm.forEach(clearTimeout);endTm=[];$('ov').classList.remove('full');
  S.grace=2.2;if(typeof Wt!=='undefined'){Wt.st='away';Wt.t=4;}if(typeof M!=='undefined'&&S.phase==='meet'){M.st='back';M.t=3;} // 부활하자마자 다시 들리지 않게
  if(typeof Cam!=='undefined'){Cam.warn=false;Cam.on=false;Cam.ph=Math.PI/2;}if(typeof Cam2!=='undefined'){Cam2.warn=false;Cam2.on=false;Cam2.ph=Math.PI*1.5;}
  if(typeof Sn!=='undefined')Object.assign(Sn,{st:'idle',up:0,t:Math.max(Sn.t||0,5)});if(typeof Cw!=='undefined')Object.assign(Cw,{st:'idle',up:0,t:Math.max(Cw.t||0,5)});
  if(typeof Sh!=='undefined'){Sh.st='idle';Sh.t=Math.max(Sh.t||0,6);}if(typeof Sc!=='undefined'){Sc.st='idle';Sc.t=Math.max(Sc.t||0,6);}
  if(typeof Hr!=='undefined'&&Hr.st!=='ring')Object.assign(Hr,{st:'idle',on:false,x:-99,q:null,t:Math.max(Hr.t||0,6)});
  if(S.week){S.week.fails=Math.max(0,(S.week.fails||1)-1);S.week.near=Math.max(0,(S.week.near||0)-S.near);}S.revived=true;S.strikes=0;S.freeze=0;S.hold=false;S.both=false;S.holdLock=false;S.msg=0;S.msgR=0;
  Object.assign(B,{st:'away',t:gap(),d:0,pendingReport:false});SAVE.run={rp:S.rp,day:S.day,strikes:S.strikes,ease:S.ease||0,wk:keepWk()};save();
  $('ov').hidden=true;$('hud').hidden=false;S.paused=false;S.running=true;try{if(typeof window.wakeAudio==='function')window.wakeAudio(true);else if(typeof bgmVol==='function')bgmVol();}catch(_){}}
document.documentElement.classList.toggle('touch',TOUCH||(typeof PHONE_SIM!=='undefined'&&!!PHONE_SIM));
function keepWk(){ // (sv0: 수습 첫 이틀 보호를 쓴 표시) 하루를 못 마치면 한 주 기록은 그날 아침 것으로(다시 하기로 선물·업무 카드·잡은 수가 부풀지 않게). 실패·아슬아슬·들킨 수만 이어 감
  if(!S.week)return S.week;const w=JSON.parse(JSON.stringify(S.week0||S.week));delete w.adPrep;for(const k of ['fails','near','caught','wh','sv0'])if(S.week[k]!=null)w[k]=S.week[k];return w;} // wh: 증거 셋을 모은 표시(증거 수는 저장 칸에 따로 남음)
function corpFail(){ // 사장: 딴짓을 못 잡아 회사 건전성이 바닥남
  S.running=false;S.hold=false;if(S.week)S.week.fails++;if(S.week&&rank()>=6&&S.week.fails>=5){SAVE.seenEnd=true;SAVE.run=null;if(S.rp==null)SAVE.maxDay=1;save();return ending('ruin');} /* 건전성 바닥으로 다섯 번째 쓰러짐도 바로 망함 */SAVE.run={rp:S.rp,day:S.day,strikes:0,ease:nextEase(),wk:keepWk()};save();
  card(`<h2>${T('corpFailT')}</h2><p class="big">${T('corpFailQ')}</p><p>${T('corpFailL')}</p><div class="menu">${btn('go',T('retryDay',{d:dayNo()}),'main')}${btn('first',T('newRun'))}${btn('title',T('toTitle'))}</div>`,{go:()=>beginDay(S.day,0,nextEase(),SAVE.run?SAVE.run.wk:keepWk()),first:()=>beginDay(1,0,0,null,S.rp),title:()=>menuTitle()});}
function fired(again){
  S.running=false;S.hold=false;
  if(EMB()){SAVE.jailRet={day:S.day,wk:keepWk(),rp:S.rp,life:stObj().life?JSON.parse(JSON.stringify(stObj().life)):null};SAVE.run={rp:S.rp,day:S.day,strikes:1,ease:nextEase(),wk:SAVE.jailRet.wk};save();return ending('jail');} // 횡령하다 세 번 들킴: 세무조사, 감옥(그날 아침으로 다시 할 수 있음)
  if(!again){ach('FIRED');
  if(S.week){S.week.fails++;S.week.near+=S.near;if(rank()>=6&&S.week.fails>=5){SAVE.seenEnd=true;SAVE.run=null;if(S.rp==null)SAVE.maxDay=1;save();return ending('ruin');}}} /* 사장 주 다섯 번째 쓰러짐: 금요일까지 기다리지 않고 바로 망함 */SAVE.run={rp:S.rp,day:S.day,strikes:0,ease:nextEase(),wk:keepWk()};save(); // 끄고 다시 켜도 그날부터(경고 0회)
  const canAd=!!((AD&&adReady.rewarded)||(typeof window!=='undefined'&&window.ONESTORE&&window.ONESTORE.canShowAd('rewarded'))),sc=Math.floor(S.score||0),prevG=goal(),ne=nextEase(),e0=S.ease;S.ease=ne;const rg=goal();S.ease=e0;
  const wd=(T('wdays')||[])[clamp((S.day||1)-1,0,4)]||S.day,short=!CEO()&&!EMB()?Math.max(0,prevG-sc):0,wp=needWork()&&S.work<1?Math.ceil((1-S.work)*100):0;
  const gapLn=[short?T('firedShort',{n:num(short)}):'',wp?T('firedWorkLeft',{p:wp}):'',S.bestGap<9?T('firedBestGap',{s:S.bestGap.toFixed(2)}):''].filter(Boolean).join(' · ');
  const fCondTxt=!CEO()&&rg<prevG?T('retryCondDrop',{wd,g0:EMB()?embM(prevG):num(prevG),g:EMB()?embM(rg):num(rg)}):T('retryCond',{wd,g:EMB()?embM(rg):num(rg)});
  const tips=T('firedTipBy')||{},tip=S.lunchC?tips.lunch:S.mtC?tips.meet:S.caughtBy==='cam'?tips.cam:['scan','share'].includes(S.caughtBy)?tips.scan:(S.caughtBy==='manager'&&rank()<4)?tips.sneak:['coworker','snitch'].includes(S.caughtBy)?tips.coworker:tips.def;
  const fw=rank()>=6?'hr':rank()>=5?(ousted()?'hr':'boss'):rank()>=4?'exec':busted()?'hr':'manager', /* 해고 통보는 김 부장(대기발령 뒤엔 인사팀) */fk=(SAVE.wk||0)+'_'+S.day,quick=S.firedAt===fk;S.firedAt=fk;
  card(`<div class="endScene firedScene" tabindex="-1"><img class="endBg" src="img/end_hr.png" alt=""><img class="endWho" src="img/bust_${fw}.png" alt=""><div class="endSay"><b>${T('endWho')[fw]}</b><span></span></div><div class="endStamp"><span>${T(rank()>=6?'firedTitleB':'firedTitle')}</span></div>
  <div class="fInfo">${gapLn?`<p>${gapLn}</p>`:''}<p>${T('daysLine',{d:dayNo()-1,b:Math.max(SAVE.best||0,dayNo()-1)})}</p><p class="fCond">${fCondTxt}</p>${tip?`<p class="fTip">${tip}</p>`:''}${nextEase()>=2?`<p class="next">${T('assistOn')}</p>`:''}</div>
  <div class="menu endBtns">${canAd?btn('ad',`${T('adRevive')}<small>${T('adReviveSub')}</small>`,'main'):''}${btn('go',T('retryDay',{d:dayNo()}),canAd?'':'main')}${!SAVE.set.slow?btn('slow',T('retrySlow')):''}${S.day>1?btn('first',T('newRun')):''}${canShareApp()?btn('share',T('shareEndBtn'),'share'):''}${btn('title',T('toTitle'))}</div></div>`,{ad:()=>adShow('rewarded',ok=>ok?revive():fired(true)),go:()=>beginDay(S.day,0,ne,SAVE.run?SAVE.run.wk:keepWk()),slow:()=>{SAVE.set.slow=true;save();beginDay(S.day,0,ne,SAVE.run?SAVE.run.wk:keepWk());},first:()=>beginDay(1,0,0,null,S.rp),share:()=>{const cw=S.caughtBy==='cam'?'CCTV':(T('endWho')[S.caughtBy==='share'?'boss':S.caughtBy==='scan'?'hr':S.caughtBy]||T('endWho')[fw]);doShare(T('shareFiredMsg',{r:T('ranks')[Math.min(6,rank())],d:dayNo(),w:secFix(cw)}));},title:()=>menuTitle()});
  $('ov').classList.add('full');endPlay(fw==='hr'&&rank()<6?T('firedQH'):T('firedQ')[rank()>=6?2:rank()>=4?1:0],quick||again,1);
}
try{if(history&&history.replaceState&&!location.hash)history.replaceState({bnl:1},'');addEventListener('popstate',()=>{if(typeof window.onBackKey==='function'){const r=window.onBackKey();if(r==='exit'){exitAppAsk();try{history.pushState({bnl:1},'');}catch(_){}}else try{history.pushState({bnl:1},'');}catch(_){}}});}catch(_){}
const bootWithLang=()=>{if(typeof loadLang==='function'&&SAVE.set&&SAVE.set.lang&&!STR[SAVE.set.lang])loadLang(SAVE.set.lang,bootUI);else bootUI();};
if(typeof window!=='undefined'&&window.ONESTORE&&typeof window.ONESTORE.whenReady==='function'){window.ONESTORE.whenReady(()=>{try{const raw=localStorage.getItem(osKey());if(raw){const d=JSON.parse(raw);if(d&&typeof d==='object')Object.assign(SAVE,d);}if(window.__osPreferredLang&&!localStorage.getItem(osKey()))SAVE.set.lang=window.__osPreferredLang;}catch(_){}bootWithLang();});}else bootWithLang();

// ---------- 시험 모드 단축키 (시험모드로_실행.cmd 로 켰을 때만. 플레이어 판에는 안 나옴) ----------
if(QA)(()=>{
  const god={on:false},_c=caught;caught=function(...a){if(god.on)return;return _c(...a);}; // 안 들키기
  const say=m=>fx(m,W/2,96,{sz:20,col:'#9ff',life:1.4,rise:8});
  const need=(d,name,shown=d)=>{if(gDay()>=d&&!S.ot)return true;say(S.ot?`${name}: 야근 땐 안 나와요`:`${name}: ${shown}일차부터 나와요`);return false;};
  const cyc=(arr,cur)=>arr[(arr.indexOf(cur)+1)%arr.length];
  const boss=k=>{if(S.ot&&!['walk','fake'].includes(k))return say('야근 땐 김 부장만 나와요');Object.assign(B,{st:'away',d:0,pendingReport:false});startEvent(k);};
  const KEYS=[
    ['1~7','그 날 아침으로'],['9','퇴근 12초 전으로'],['0','바로 야근'],
    ['G','오늘 목표 채우고 퇴근'],['H','18시로 (목표 못 채움 → 야근 안내)'],['K','한 번 들키기'],['V','안 들키기 켜기·끄기'],[']','5초 건너뛰기'],
    ['Q','최 대리 걸어옴'],['Z','서지 않고 지나감 (2일차~와 같은 것)'],['W','사장실 창문'],['[','김 부장(소리 없음)'],['R','돌아가는 척'],['T','사장님 아들'],['Y','청소 여사님'],
    ['U','박 주임 엿보기 (3일차~)'],['I','카메라 지나감 (4일차~)'],['O','화상회의 (5일차~)'],['P','칸막이 너머로 지나감 (그날 나올 사람)'],['N','지나가다 말 걸기: 누를 때마다 최 대리→김 부장→청소 여사님→사장님 아들→인사팀 (←·→로 대답)'],
    ['J','최 대리 메신저 (Enter로 답장)'],['X','호감 +1 (최 대리·김 부장·청소 여사님)'],['F','전화 울리기 (Enter·누르기로 받음)'],['F9','부하 딴짓 시키기 (대리부터, ←·→로 잡기)'],['F10','보안 점검 바로 (대리~과장)'],['D','비리 증거 +1 (부사장이면 사장님 증거)'],['S','직급 올리기 (사장 다음은 수습)'],['B','시간 옮기기: 점심(구내식당) 직전 → 회의(회의실) 직전'],['C','×2.5 기회'],
    ['F2','딴짓 화면 바꾸기'],['F3','업무 화면 바꾸기'],['F4','폰 화면 바꾸기'],['L','언어 바꾸기'],['F6','엔딩 차례로 보기'],['F7','뱃지 하나 얻기'],['M','뱃지·엔딩 전부(훈장 시험)'],['F8','뱃지·엔딩 기록 지우기'],['A','가짜 광고 켜기 (광고 자리 시험)'],['F1','이 목록 접기'],
  ];
  const box=document.createElement('div');box.id='qaHelp';
  box.style.cssText='position:absolute;left:8px;top:56px;z-index:6;pointer-events:none;background:rgba(10,14,22,.82);color:#dfe7f5;font-size:12px;line-height:1.5;padding:8px 10px;border-radius:8px;border:1px solid #3a4660;columns:2;column-gap:14px;max-width:470px';
  let qaEnd='perfect';
  let open=false; // 평소엔 한 줄만, F1을 누르면 전체 목록 (게임 화면을 가리지 않게)
  const paint=()=>{const g2=god.on?' · <span style="color:#ffd54a">안 들키기 켜짐</span>':'';box.style.columns=open?'2':'1';
    box.innerHTML=open?`<div style="column-span:all;color:#9ff;font-weight:900;margin-bottom:2px">시험 단축키${g2}</div>`+KEYS.map(([k,v])=>`<div style="break-inside:avoid"><b style="color:#ffd54a">${k}</b> ${v}</div>`).join('')
      :`<b style="color:#ffd54a">F1</b> 시험 단축키 보기 · <b style="color:#ffd54a">1~7</b> 날짜 이동${g2}`;};
  paint();$('stage').appendChild(box);
  if(!TOUCH&&typeof document!=='undefined'&&document.body&&!document.getElementById('qaViewBar')&&typeof window.setPhoneSim==='function'){
    const vb=document.createElement('div');vb.id='qaViewBar';
    const cur=typeof PHONE_SIM!=='undefined'&&PHONE_SIM?PHONE_SIM:'';
    vb.innerHTML=[['844','📱 844×390'],['640','📱 640×360'],['','🖥 데스크톱']].map(([m,lb])=>`<button type="button" data-sim="${m}" class="${cur===m?'on':''}">${lb}</button>`).join('');
    vb.querySelectorAll('button').forEach(b=>b.onclick=()=>{window.setPhoneSim(b.dataset.sim||null);});
    document.body.appendChild(vb);
  }
  addEventListener('keydown',e=>{
    if(e.ctrlKey||e.altKey||e.metaKey||e.repeat)return;const c=e.code,play=S.running&&$('ov').hidden&&!S.paused;
    if(c==='F1'){e.preventDefault();open=!open;paint();return;}
    const dg=c.match(/^(?:Digit|Numpad)(\d)$/);
    if(dg){const n=+dg[1],day=clamp(S.day||1,1,5);e.preventDefault();
      if(n>=1&&n<=7)startAt(Math.min(5,n),'morn');else if(n===9)startAt(day,'end');else if(n===0)startAt(day,'ot');return;}
    if(c==='F6'){e.preventDefault();qaEnd=cyc(END_IDS,qaEnd);ending(qaEnd);return;}
    if(c==='F10'){e.preventDefault();if(!scOn())return say('보안 점검: 대리~과장, 낮에 자리에서만');Sc.st='idle';Sc.t=0;return;}
    if(c==='F9'){e.preventDefault();if(WATCH()){const q=pick(Ws.seats.filter(q=>q.st==='work'));if(q)q.next=0;return;}if(!SUBS().length)return say('부하: 대리부터, 낮에 자리에서만');Sub.next=0;Sub.who=null;return;}
    if(c==='KeyM'){e.preventDefault();for(const x of ACH_IDS)SAVE.ach[x]=1;for(const x of END_IDS)SAVE.ends[x]=1;save();checkMedals();return;} // 시험: 뱃지·엔딩 전부 → 훈장
    if(c==='F7'){e.preventDefault();const id=ACH_IDS.find(x=>!SAVE.ach[x]);if(id)gotBadge(id);return;}
    if(c==='KeyA'){if(!AD){const L={};AD={addListener:(n,f)=>{L[n]=f;return Promise.resolve({remove:()=>{delete L[n];}});},prepareRewardVideoAd:()=>Promise.resolve(),prepareInterstitial:()=>Promise.resolve(),
      showRewardVideoAd:()=>{say('가짜 보상형 광고 (1초)');setTimeout(()=>{L.onRewardedVideoAdReward&&L.onRewardedVideoAdReward({});L.onRewardedVideoAdDismissed&&L.onRewardedVideoAdDismissed();},1000);return Promise.resolve();},
      showInterstitial:()=>{say('가짜 전면 광고 (1초)');setTimeout(()=>L.interstitialAdDismissed&&L.interstitialAdDismissed(),1000);return Promise.resolve();}};}adReady.rewarded=adReady.inter=true;say('가짜 광고 켜짐');return;}
    if(c==='F8'){e.preventDefault();SAVE.ach={};SAVE.ends={};SAVE.endWho={};save();if(!S.running)menuTitle();return;}
    if(c==='KeyL'){const o=['ko','en','zh','ja'],nl=cyc(o,LANG),go=()=>{SAVE.set.lang=nl;save();applyLang();if(!$('ov').hidden&&!S.running)menuTitle();};if(typeof loadLang==='function')loadLang(nl,go);else go();return;}
    if(!play)return;
    switch(c){
      case 'KeyG':S.score=goal();if(!S.ot)S.time=dayLenNow();break;
      case 'KeyH':if(S.endless||S.ot)return say('낮에만 돼요');S.score=Math.min(S.score,goal()*.6);S.time=dayLenNow();break;
      case 'KeyK':{const g=god.on;god.on=false;S.grace=0;if(WATCH()&&!S.phase)caught(Wt.who||'boss',2);else caught(); /* 시험 키도 그 방에 맞는 사람에게 들킴 */god.on=g;break;}
      case 'KeyV':god.on=!god.on;paint();say(god.on?'안 들키기 켜짐':'안 들키기 꺼짐');break;
      case 'BracketRight':window.ff&&window.ff(5);break;
      case 'KeyQ':boss('walk');break;case 'KeyZ':boss('pass');break;case 'KeyW':boss('window');break;case 'BracketLeft':boss('sneak');break;
      case 'KeyR':boss('fake');break;case 'KeyT':boss('son');break;case 'KeyY':boss('cleaner');break;
      case 'KeyU':if(need(3,'박 주임'))Object.assign(Sn,{st:'rise',t:CFG.snRise,up:0,seen:0});break;
      case 'KeyI':if(gDay()>=4)Cam.ph=Math.PI-Math.asin(.6);else say('카메라: 4일차부터 나와요');break;
      case 'KeyO':if(need(5,'화상회의',4))Object.assign(Sh,{st:'idle',t:0});break;
      case 'KeyP':case 'KeyN':if(S.ot)return say('야근 땐 안 지나가요');Object.assign(B,{st:'away',d:0,t:Math.max(B.t,2),pendingReport:false});Object.assign(Hr,{st:'idle',t:0,x:-99,on:false,q:null,force:c==='KeyN'});if(c==='KeyN')Hr.who=cyc(['senior','manager','cleaner','son','hr'],Hr.who);break;
      case 'KeyJ':msgPop();break;
      case 'KeyF':if(S.ot)return say('야근 땐 전화가 안 와요');Object.assign(B,{st:'away',d:0,t:Math.max(B.t,2),pendingReport:false});S.callT=0;break;
      case 'KeyS':SAVE.rank=((SAVE.rank||0)+1)%7;SAVE.wk=SAVE.rank;Ws.place=null;save();say('직급: '+T('ranks')[SAVE.rank]);break;
      case 'KeyD':{const st=stObj(),k=rank()>=5?'evB':'ev';st[k]=Math.min(3,(st[k]||0)+1);if(st[k]>=3&&S.week)S.week.wh=1;if(S.rp==null)save();say('증거 '+st[k]+'/3');}break;
      case 'KeyX':for(const w of(rank()>=4?['senior','manager','cleaner','coworker','snitch','exec','hr']:['senior','manager','cleaner','coworker','snitch']))fav(w,1);say('호감: '+JSON.stringify(stObj().fav));break;
      case 'KeyB':if(S.ot||S.endless)return say('낮에만 돼요');if(isD1())return say('점심은 2일차부터예요');S.time=S.time<29?29:59;say(S.time<30?'점심 1초 전':'회의 1초 전');break;
      case 'KeyC':S.chance=CFG.chanceLen;break;
      case 'F2':e.preventDefault();S.sk=cyc(['drama','shop','chat','game','stock','sports','trip'],S.sk);if(S.sk==='stock')stockReset();S.relAt=S.time;S.lastMode='mon';/* 다음에 눌러도 이 화면이 뜨게 */say('딴짓 화면: '+S.sk);break;
      case 'F3':e.preventDefault();S.wk=cyc(WK,S.wk);S.wkN++;say('업무 화면: '+S.wk);break;
      case 'F4':e.preventDefault();S.pk=cyc(['short','sns','toon','news','dm'],S.pk);say('폰 화면: '+S.pk);break;
    }
  });
})();
