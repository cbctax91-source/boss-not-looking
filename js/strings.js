// 언어별 로더: 선택한 언어(strings-<lang>.js)만 내려받아 초기 용량을 줄임
const STR={};
const LANGS=[['ko','한국어'],['en','English'],['zh','简体中文'],['ja','日本語']];
const TOUCH=true; // 모바일 전용 출시: PC 검증 창에서도 항상 모바일 터치 UI 노출
function defLangCode(){
  try{
    const ql=new URLSearchParams(location.search).get('lang');
    if(ql){const s=ql.toLowerCase();return s.startsWith('zh')?'zh':s.startsWith('ko')?'ko':s.startsWith('ja')?'ja':'en';}
  }catch(_){}
  try{
    let raw=null;
    const osK=typeof window!=='undefined'&&window.ONESTORE&&window.ONESTORE.saveKey;
    if(osK)raw=localStorage.getItem(osK);
    if(!raw)raw=localStorage.getItem('bnl_save_v1');
    if(!raw){for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);if(k&&k.indexOf('bnl_save_v1_')===0){raw=localStorage.getItem(k);if(raw)break;}}}
    if(raw){const sv=JSON.parse(raw);if(sv&&sv.set&&sv.set.lang&&['ko','en','zh','ja'].includes(sv.set.lang))return sv.set.lang;}
  }catch(_){}
  if(typeof window!=='undefined'&&window.__osPreferredLang&&['ko','en','zh','ja'].includes(window.__osPreferredLang))return window.__osPreferredLang;
  const nav=(navigator.language||'en').toLowerCase();
  return nav.startsWith('zh')?'zh':nav.startsWith('ko')?'ko':nav.startsWith('ja')?'ja':'en';
}
let LANG=defLangCode();
function loadLang(l,cb){
  if(!['ko','en','zh','ja'].includes(l))l='en';
  if(typeof STR!=='undefined'&&STR[l]){if(typeof applyTimeTags==='function')applyTimeTags(l);if(cb)cb();return;}
  if(typeof document==='undefined'||!document.createElement){if(cb)cb();return;}
  const sc=document.createElement('script');
  const v=typeof window!=='undefined'&&window.__BNL_VER__?window.__BNL_VER__:(typeof VER!=='undefined'?VER:'');
  sc.src='js/strings-'+l+'.js'+(v?'?v='+v:'');
  sc.async=false;
  sc.onload=()=>{if(typeof applyTimeTags==='function')applyTimeTags(l);if(cb)cb();};
  sc.onerror=()=>{if(cb)cb();};
  (document.body||document.head||document.documentElement).appendChild(sc);
}
function T(k,p){const tm=TOUCH||(typeof PHONE_SIM!=='undefined'&&!!PHONE_SIM);if(tm&&STR[LANG]&&STR[LANG][k+'T']!==undefined)k=k+'T';const d=STR[LANG]||STR.ko||STR.en||{};let v=d[k];if(v===undefined){for(const fb of['ko','en','zh','ja'])if(STR[fb]&&STR[fb][k]!==undefined){v=STR[fb][k];break;}}if(typeof v==='string'&&p)for(const a in p)v=v.split('{'+a+'}').join(p[a]);return v;}
