"use strict";
(()=>{
// ===== 表示言語 =====
const LANGS=[["ja","日本語"],["en","English"],["ko","한국어"],["zh-Hans","简体中文","简体"],["zh-Hant","繁體中文","繁體"]];
let LG=(()=>{
  try{const s=localStorage.getItem("hsk-lang");if(LANGS.some(l=>l[0]===s))return s}catch(e){}
  for(const n of (navigator.languages||[navigator.language||""])){const x=String(n).toLowerCase();
    if(x.startsWith("ja"))return"ja";if(x.startsWith("ko"))return"ko";if(x.startsWith("en"))return"en";
    if(/^zh-(tw|hk|mo|hant)/.test(x))return"zh-Hant";if(x.startsWith("zh"))return"zh-Hans";}
  return"ja";
})();
const isZh=()=>LG==="zh-Hans"||LG==="zh-Hant";
const $=i=>document.getElementById(i);
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const shuf=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const fn=(ja,en,ko,hs,ht)=>({ja,en,ko,"zh-Hans":hs,"zh-Hant":ht});

// アプリ全体の文言(クイズごとの文言は ui.js)
const A={
nav_home:fn("ホーム","Home","홈","首页","首頁"),
nav_review:fn("復習","Review","복습","复习","複習"),
nav_stats:fn("成績","Progress","성적","成绩","成績"),
back:fn("戻る","Back","뒤로","返回","返回"),
qn:fn(n=>`全${n}問`,n=>`${n} questions`,n=>`${n}문제`,n=>`共${n}题`,n=>`共${n}題`),
prog:fn((d,n)=>`${d}/${n}問`,(d,n)=>`${d}/${n} done`,(d,n)=>`${d}/${n}문제`,(d,n)=>`已做 ${d}/${n}`,(d,n)=>`已做 ${d}/${n}`),
acc:fn(p=>`正答率 ${p}%`,p=>`${p}% correct`,p=>`정답률 ${p}%`,p=>`正确率 ${p}%`,p=>`正確率 ${p}%`),
miss_n:fn(n=>`復習 ${n}`,n=>`${n} to review`,n=>`복습 ${n}`,n=>`错题 ${n}`,n=>`錯題 ${n}`),
not_yet:fn("未挑戦","Not started","아직 안 풂","未做","未做"),
mode_all:fn("すべて","All","전체","全部","全部"),
mode_miss:fn(n=>`間違えた問題 ${n}`,n=>`To review: ${n}`,n=>`틀린 문제 ${n}`,n=>`错题 ${n}`,n=>`錯題 ${n}`),
review_h:fn("間違えた問題","Questions to review","틀린 문제","错题","錯題"),
review_lead:fn("最後に解いたとき間違えた問題です。正解するとここから消えます。","These are the questions you got wrong the last time you answered them. Each one leaves this list once you get it right.","마지막으로 풀었을 때 틀린 문제입니다. 맞히면 여기서 사라집니다.","这里是最近一次答错的题。答对后就会从这里消失。","這裡是最近一次答錯的題。答對後就會從這裡消失。"),
review_none:fn("いま復習する問題はありません。","Nothing to review right now.","지금 복습할 문제가 없습니다.","目前没有要复习的题。","目前沒有要複習的題。"),
review_btn:fn(n=>`${n}問を解き直す`,n=>`Retry ${n}`,n=>`${n}문제 다시 풀기`,n=>`重做 ${n} 题`,n=>`重做 ${n} 題`),
review_all:fn(n=>`全部まとめて解き直す（${n}問）`,n=>`Retry all ${n}`,n=>`모두 한꺼번에 다시 풀기 (${n}문제)`,n=>`全部一起重做（${n}题）`,n=>`全部一起重做（${n}題）`),
show_list:fn("問題を見る","Show the questions","문제 보기","查看题目","查看題目"),
loading:fn("読み込み中…","Loading…","불러오는 중…","加载中…","載入中…"),
load_err:fn("読み込めませんでした。電波のある所でもう一度開いてください。","Couldn't load this. Please open it again where you have a connection.","불러오지 못했습니다. 인터넷이 되는 곳에서 다시 열어 주세요.","无法加载。请在有网络的地方重新打开。","無法載入。請在有網路的地方重新開啟。"),
stats_h:fn("成績","Progress","성적","学习记录","學習記錄"),
st_done:fn("解いた問題","Questions answered","푼 문제","做过的题","做過的題"),
st_acc:fn("正答率","Accuracy","정답률","正确率","正確率"),
st_miss:fn("復習待ち","To review","복습할 문제","待复习","待複習"),
st_sess:fn("解き終えた回数","Rounds finished","끝까지 푼 횟수","完成次数","完成次數"),
by_quiz:fn("クイズごとの成績","By quiz","퀴즈별 성적","各练习的成绩","各練習的成績"),
recent:fn("最近の結果","Recent results","최근 결과","最近的结果","最近的結果"),
retry_tag:fn("解き直し","retry","다시 풀기","重做","重做"),
none_yet:fn("まだ記録はありません。クイズを解くと、ここに成績が残ります。","No records yet. Your results will show up here once you start.","아직 기록이 없습니다. 퀴즈를 풀면 여기에 성적이 남습니다.","还没有记录。做题后，成绩会显示在这里。","還沒有記錄。做題後，成績會顯示在這裡。"),
local_note:fn("記録はこの端末の中だけに保存され、どこにも送られません。ブラウザのデータを消すと、記録も消えます。","Your records are saved only on this device and are never sent anywhere. Clearing your browser data also clears them.","기록은 이 기기 안에만 저장되며 어디에도 보내지지 않습니다. 브라우저 데이터를 지우면 기록도 지워집니다.","记录只保存在这台设备上，不会发送到任何地方。清除浏览器数据后，记录也会被删除。","記錄只保存在這台裝置上，不會傳送到任何地方。清除瀏覽器資料後，記錄也會被刪除。"),
reset:fn("記録をすべて消す","Delete all records","기록 모두 지우기","删除全部记录","刪除全部記錄"),
reset_sure:fn("もう一度押すと、成績と復習の記録がすべて消えます","Tap again to delete all scores and review questions","한 번 더 누르면 성적과 복습 기록이 모두 지워집니다","再点一次，将删除全部成绩和错题记录","再點一次，將刪除全部成績和錯題記錄"),
install:fn("ホーム画面に追加","Add to Home Screen","홈 화면에 추가","添加到主屏幕","加入主畫面"),
install_ios:fn("iPhone・iPadでは、Safariの共有ボタン（□↑）から「ホーム画面に追加」を選ぶと、アプリとして使えます。","On iPhone or iPad, tap the Share button (□↑) in Safari and choose “Add to Home Screen” to use this as an app.","iPhone·iPad에서는 Safari의 공유 버튼(□↑)에서 '홈 화면에 추가'를 고르면 앱처럼 쓸 수 있습니다.","在 iPhone、iPad 上，点 Safari 的分享按钮（□↑），选择“添加到主屏幕”，就可以像应用一样使用。","在 iPhone、iPad 上，點 Safari 的分享按鈕（□↑），選擇「加入主畫面」，就可以像 App 一樣使用。"),
offline:fn("一度開いたあとは、電波がなくても使えます。","After your first visit, it works without a connection.","한 번 열고 나면 인터넷 없이도 쓸 수 있습니다.","打开过一次后，没有网络也能使用。","開啟過一次後，沒有網路也能使用。"),
update:fn("新しい版があります。","A new version is ready.","새 버전이 있습니다.","有新版本。","有新版本。"),
update_btn:fn("更新する","Update","업데이트","更新","更新"),
};

let QU=null;          // いま開いているクイズの文言
let TRD=null;         // いま開いているクイズの訳
function pick(e,...a){if(!e)return"";const v=e[LG]??e.ja;return typeof v==="function"?v(...a):(v??"")}
function t(k,...a){const e=(QU&&QU[k])||A[k]||UI.idx[k]||UI.common[k];return e?pick(e,...a):k}
function tr(key,f,ja){if(LG==="ja")return ja;const v=TRD?.[LG]?.[key]?.[f];return v??ja}
const LV79={ja:"7〜9級",en:"Levels 7–9",ko:"7~9급","zh-Hans":"7～9级","zh-Hant":"7～9級"};
const lvName=n=>+n===79?(LV79[LG]||LV79.ja):pick(UI.common.lv,n);

const TYPES=["col","res","syn","err","ord"];
const LVS={col:[1,2,3,4,5,6,79],res:[1,2,3,4,5,6,79],syn:[1,2,3,4,5,6,79],err:[1,2,3,4,5,6,79],ord:[1,2,3,4,5,6,79]};
const fileOf=(type,lv)=>type==="col"?"col"+lv:type;
const typeName=type=>pick(UI.idx["t_"+type]);

// ===== データ =====
const DATA={};let IDX=null;
async function fetchJSON(name){
  if(window.__DATA)return JSON.parse(JSON.stringify(window.__DATA[name]));
  const r=await fetch("data/"+name+".json");if(!r.ok)throw new Error(name+" "+r.status);return r.json();
}
async function getIndex(){return IDX||(IDX=await fetchJSON("index"))}
async function getData(name){
  if(DATA[name])return DATA[name];
  const d=await fetchJSON(name);
  if(name.startsWith("col")){d.byId={};d.Q.forEach(q=>d.byId[q.id]=q)}
  else if(name==="res"){d.R={};d.SET={};d.D.forEach(s=>{d.SET[s.id]=s;s.r.forEach(r=>{r.sid=s.id;r.ok=r.ok||[r.v+r.c];d.R[r.id]=r})})}
  else if(name==="syn"){d.R={};d.SET={};d.D.forEach(s=>{d.SET[s.id]=s;s.r.forEach((r,i)=>{r.id=s.id+"-"+i;r.sid=s.id;d.R[r.id]=r})})}
  else if(name==="err"){d.Q.forEach((q,i)=>{q.id=i;q.A=Array.isArray(q.a)?q.a:[q.a]})}
  else if(name==="ord"){d.Q.forEach((q,i)=>{q.id=i;q.ok=[q.w.join(""),...(q.alt||[])]})}
  // 記録のキー → 問題のid
  d.idOf={};
  if(d.Q)d.Q.forEach(q=>d.idOf[q.key]=q.id);else d.D.forEach(s=>s.r.forEach(r=>d.idOf[r.key]=r.id));
  return DATA[name]=d;
}

// ===== 記録(端末内) =====
const RK="hsk-app:rec";
let REC=(()=>{try{const r=JSON.parse(localStorage.getItem(RK));if(r&&r.q&&r.h)return r}catch(e){}return{v:1,q:{},h:[]}})();
function saveRec(){try{localStorage.setItem(RK,JSON.stringify(REC))}catch(e){}}
function mark(key,ok){const r=REC.q[key]||(REC.q[key]={a:0,c:0,l:0,t:0});r.a++;if(ok)r.c++;r.l=ok?1:0;r.t=Date.now();saveRec()}
function lvStat(type,lv){
  const keys=(IDX&&IDX[type][lv])||[];let done=0,a=0,c=0,miss=0;
  for(const k of keys){const r=REC.q[k];if(!r)continue;done++;a+=r.a;c+=r.c;if(!r.l)miss++}
  return{n:keys.length,done,a,c,miss};
}
const missKeys=(type,lv)=>((IDX&&IDX[type][lv])||[]).filter(k=>REC.q[k]&&!REC.q[k].l);
function totalMiss(){let n=0;if(IDX)for(const ty of TYPES)for(const lv of LVS[ty])n+=missKeys(ty,lv).length;return n}
const pct=(c,a)=>a?Math.round(c/a*100):0;

// ===== 途中のセッション =====
let C=null,S=null;     // C: いまのクイズ {type,lv,mode,d}  S: 解答の状態
const SK=()=>`hsk-app:ses:${C.type}${C.lv}`;
function saveS(){try{if(S.done)localStorage.removeItem(SK());else localStorage.setItem(SK(),JSON.stringify({m:C.mode,S}))}catch(e){}}
function loadS(){try{const x=JSON.parse(localStorage.getItem(SK()));if(x&&x.m===C.mode)return x.S}catch(e){}return null}
function finish(){
  if(S.logged)return;S.logged=true;
  REC.h.unshift({q:C.type,lv:C.lv,m:C.mode,s:E().nRight(),n:E().total(),r:!!S.retry,t:Date.now()});
  REC.h=REC.h.slice(0,100);saveRec();
}
const E=()=>ENG[C.type];
function missIds(){return missKeys(C.type,C.lv).map(k=>C.d.idOf[k]).filter(x=>x!==undefined)}
function begin(ids){
  if(!ids&&C.mode==="redo"){ids=missIds();if(!ids.length){nav(`#/q/${C.type}/${C.lv}`);return}}
  E().start(ids||null);S.retry=!!ids;saveS();draw();
}
function draw(){E().render();modes()}
function bar(done,tot){
  $("fill").style.width=(S.done?100:done/tot*100)+"%";
  $("right").textContent=t("right",E().nRight());
}
function nextQ(){window.scrollTo({top:0})}

// ===== 1) コロケーション =====
const COL={
  start(ids){const Q=C.d.Q;const list=ids||Q.filter(q=>C.mode==="all"?q.c!=="odd":q.c===C.mode).map(q=>q.id);
    S={ids:shuf(list),ord:{},i:0,pick:{},done:false};S.ids.forEach(id=>S.ord[id]=shuf([0,1,2,3]))},
  valid:s=>s&&Array.isArray(s.ids)&&s.ids.length&&s.ids.every(id=>C.d.byId[id])&&s.ord,
  nRight:()=>S.ids.filter(id=>S.pick[id]===0).length,
  total:()=>S.ids.length,
  cat:c=>t({vo:"tab_vo",adv:"tab_adv",mod:"tab_mod",odd:"cat_odd"}[c]),
  stem(q,fill,cls){return esc(q.s).replace("（　）",`<span class="blank ${cls||""}">${fill?esc(fill):"&nbsp;"}</span>`)},
  g(q,k){const g=tr(q.id,"g",q.g);return LG==="ja"||!Array.isArray(g)||g[k-1]===undefined?q.g[k]:g[k-1]},
  render(){
    const by=C.d.byId;bar(Object.keys(S.pick).length,S.ids.length);
    if(S.done)return this.result();
    const id=S.ids[S.i],q=by[id],p=S.pick[id];
    $("count").textContent=(S.i+1)+" / "+S.ids.length+(S.retry?t("retry_mark"):"");
    const has=p!==undefined,odd=q.c==="odd",last=S.i===S.ids.length-1;
    const opts=S.ord[id].map((k,n)=>{
      let cl="opt zh"+(odd?" ph":"");
      if(has){if(k===0)cl+=" ok";else if(k===p)cl+=" ng";else cl+=" dim"}
      return `<button class="${cl}" data-k="${k}" ${has?"disabled":""}><span class="k">${n+1}</span>${esc(q.o[k])}</button>`;
    }).join("");
    let exp="";
    if(has&&odd){const ok=p===0;
      exp=`<div class="exp" aria-live="polite"><p class="verdict ${ok?"ok":"ng"}">${esc(ok?t("odd_ok",q.o[0]):t("odd_ng",q.o[0]))}</p>
<p class="ask">${t("natural")}</p>
<ul class="nat">${[1,2,3].map(k=>`<li><span class="zh">${esc(q.o[k])}</span><span class="py">${esc(q.p[k])}</span><span class="g">${esc(this.g(q,k))}</span></li>`).join("")}</ul>
<p class="why">${esc(tr(q.id,"w",q.w))}</p>
<div class="act"><button class="btn" id="next">${last?t("see_result"):t("next")}</button></div></div>`;
    }else if(has){const ok=p===0;
      exp=`<div class="exp" aria-live="polite"><p class="verdict ${ok?"ok":"ng"}">${ok?t("ok"):esc(t("ng",q.o[0]))}</p>
<p class="full zh">${esc(q.s.replace("（　）",q.o[0]))}</p><p class="py">${esc(q.py)}</p>
<p class="ja">${esc(tr(q.id,"ja",q.ja))}</p><p class="why">${esc(tr(q.id,"w",q.w))}</p>
<div class="act"><button class="btn" id="next">${last?t("see_result"):t("next")}</button></div></div>`;
    }
    $("card").innerHTML=`<span class="tag">${this.cat(q.c)}</span>
${odd?`<p class="ask">${t("ask_odd")}</p><p class="stem zh">${esc(q.k)}</p>`:`<p class="ask">${t("ask_blank")}</p>
<p class="stem zh">${has?this.stem(q,q.o[0],p===0?"ok":"ng"):this.stem(q)}</p>`}
<div class="opts">${opts}</div>${exp}`;
    if(has)$("next").focus({preventScroll:true});
  },
  result(){
    const by=C.d.byId,tot=S.ids.length,r=this.nRight();
    $("count").textContent=t("result");
    const cs=["vo","adv","mod","odd"].map(c=>{const ids=S.ids.filter(id=>by[id].c===c);if(!ids.length)return"";const ok=ids.filter(id=>S.pick[id]===0).length;
      return `<div class="cat"><span>${this.cat(c)}</span><span class="t"><i style="width:${ok/ids.length*100}%"></i></span><b>${ok}/${ids.length}</b></div>`}).join("");
    const miss=S.ids.filter(id=>S.pick[id]!==0);
    const ml=miss.map(id=>{const q=by[id];return q.c==="odd"
      ?`<li><div class="zh">${t("unnat")}${esc(q.o[0])}</div><div class="s">${esc(tr(q.id,"w",q.w))}　${t("yours")}<span class="ngw zh">${esc(q.o[S.pick[id]])}</span></div></li>`
      :`<li><div class="zh">${esc(q.s.replace("（　）",q.o[0]))}</div><div class="s">${esc(tr(q.id,"ja",q.ja))}　${t("yours")}<span class="ngw zh">${esc(q.o[S.pick[id]])}</span></div></li>`}).join("");
    $("card").innerHTML=resultHTML(r,tot,cs,miss.length,ml);
  },
  click(b){
    const id=S.ids[S.i];
    if(b.dataset.k!==undefined){if(S.done||S.pick[id]!==undefined)return;const k=+b.dataset.k;S.pick[id]=k;mark(C.d.byId[id].key,k===0);saveS();draw()}
    else if(b.id==="next"){if(S.i<S.ids.length-1)S.i++;else{S.done=true;finish()}saveS();draw();nextQ()}
    else if(b.id==="retry")begin(S.ids.filter(id=>S.pick[id]!==0));
  },
  key(e){if(S.done)return;const id=S.ids[S.i];if(S.pick[id]===undefined&&/^[1-4]$/.test(e.key)){const b=document.querySelector(`#card .opt:nth-child(${e.key})`);b&&this.click(b)}},
};

// 結果画面(共通)
function resultHTML(r,tot,cats,nm,ml,tag){
  return `<span class="tag">${tag||""}${S.retry?t("retry_result"):t("result")}</span>
<div class="score">${r}<small> / ${tot}</small></div>
<p class="ask">${nm?t("review"):t("perfect")}</p>
${cats?`<div class="cats">${cats}</div>`:""}
<div class="act">${nm?`<button class="btn" id="retry">${t("retry_btn",nm)}</button>`:""}<button class="btn ${nm?"ghost":""}" id="again">${t("again")}</button></div>
${nm?`<h2>${t("missed")}</h2><ul class="miss">${ml}</ul>`:""}`;
}

// ===== 2) 結果補語 =====
const RES={
  start(ids){const d=C.d;
    const sets=d.D.filter(s=>s.lv===C.lv).map(s=>({sid:s.id,rows:shuf(s.r.map(r=>r.id).filter(id=>!ids||ids.includes(id))),vo:shuf(s.v),co:shuf(s.c)})).filter(x=>x.rows.length);
    S={sets:shuf(sets),si:0,ans:{},checked:{},act:null,done:false};S.act=S.sets[0].rows[0]},
  valid:s=>s&&Array.isArray(s.sets)&&s.sets.length&&s.sets.every(x=>C.d.SET[x.sid]&&x.rows.every(id=>C.d.R[id])),
  rows:()=>S.sets.flatMap(x=>x.rows),
  isOk(id){const a=S.ans[id];return !!a&&C.d.R[id].ok.includes((a.v||"")+(a.c||""))},
  nRight(){return this.rows().filter(id=>S.checked[C.d.R[id].sid]&&this.isOk(id)).length},
  total(){return this.rows().length},
  prompt(r){return isZh()?(C.d.HINT[LG][r.id]||tr(r.id,"ja",r.ja)):tr(r.id,"ja",r.ja)},
  slots(id,locked){
    const a=S.ans[id]||{};
    const b=(k,lab)=>a[k]?`<button class="sl zh" data-clr="${k}" data-r="${id}" ${locked?"disabled":""} aria-label="${esc(t("clear",lab,a[k]))}">${esc(a[k])}</button>`:`<button class="sl e" data-r="${id}" data-pick="${k}" ${locked?"disabled":""}>${lab}</button>`;
    return `<span class="slot">${b("v",t("verb"))}${b("c",t("comp"))}</span>`;
  },
  render(){
    const R=C.d.R,rows=this.rows();bar(rows.filter(id=>S.checked[R[id].sid]).length,rows.length);
    if(S.done)return this.result();
    const x=S.sets[S.si],chk=!!S.checked[x.sid];
    $("count").textContent=t("set_count",S.si+1,S.sets.length)+(S.retry?t("retry_mark"):"");
    const lis=x.rows.map((id,n)=>{
      const r=R[id],ok=chk&&this.isOk(id),a=S.ans[id]||{};let exp="";
      if(chk)exp=`<div class="exp"><p class="verdict ${ok?"ok":"ng"}">${ok?t("ok"):esc(t("ng",r.v+r.c))+(a.v&&a.c?esc(t("yours_p","\u0000")).replace("\u0000",`<span class="ngw zh">${esc(a.v+a.c)}</span>`):"")}</p>
<p class="full zh">${esc(r.s.replace("{}",r.v+r.c))}</p><p class="py">${esc(r.py)}</p>
<p class="why">${esc(tr(r.id,"w",r.w))}${r.ok.length>1?esc(t("also_ok",r.ok.join("・"))):""}</p></div>`;
      const [s0,s1]=r.s.split("{}");
      const cls="row"+(chk?(ok?" ok":" ng"):(S.act===id?" act":""));
      return `<li class="${cls}" data-row="${id}" ${chk?"":'tabindex="0"'}><p class="jp"><span class="no">${n+1}</span><span>${esc(this.prompt(r))}</span></p>
<p class="sent zh">${esc(s0)+this.slots(id,chk)+esc(s1)}</p>${exp}</li>`;
    }).join("");
    const filled=x.rows.filter(id=>S.ans[id]?.v&&S.ans[id]?.c).length,last=S.si===S.sets.length-1;
    let bottom;
    if(!chk)bottom=`<div class="pool" aria-label="${t("pool")}">
<div class="grp"><span class="gl">${t("g_verb")}</span><div class="chips">${x.vo.map(w=>`<button class="chip zh" data-w="${esc(w)}" data-k="v">${esc(w)}</button>`).join("")}</div></div>
<div class="grp"><span class="gl">${t("g_comp")}</span><div class="chips">${x.co.map(w=>`<button class="chip zh" data-w="${esc(w)}" data-k="c">${esc(w)}</button>`).join("")}</div></div>
<div class="act2"><button class="btn" id="check" ${filled<x.rows.length?"disabled":""}>${t("check")}</button><span class="hint">${t("filled",filled,x.rows.length)}</span></div></div>`;
    else{const ok=x.rows.filter(id=>this.isOk(id)).length;
      bottom=`<p class="sum">${t("sum",ok,x.rows.length)}</p><div class="act"><button class="btn" id="next">${last?t("see_result"):t("next")}</button></div>`}
    $("card").innerHTML=`<span class="tag">${lvName(C.lv)}</span><p class="ask">${t("ask")}</p><ol class="rows">${lis}</ol>${bottom}`;
  },
  result(){
    const R=C.d.R,ids=this.rows(),tot=ids.length,r=this.nRight();
    $("count").textContent=t("result");
    const cs=S.sets.map((x,i)=>{const ok=x.rows.filter(id=>this.isOk(id)).length;return `<div class="cat"><span>${t("setn",i+1)}</span><span class="t"><i style="width:${ok/x.rows.length*100}%"></i></span><b>${ok}/${x.rows.length}</b></div>`}).join("");
    const miss=ids.filter(id=>!this.isOk(id));
    const ml=miss.map(id=>{const q=R[id],a=S.ans[id]||{};return `<li><div class="zh">${esc(q.s.replace("{}",q.v+q.c))}</div><div class="s">${esc(this.prompt(q))}　${t("yours")}<span class="ngw zh">${esc((a.v||"")+(a.c||""))}</span></div></li>`}).join("");
    $("card").innerHTML=resultHTML(r,tot,cs,miss.length,ml,lvName(C.lv)+"　");
  },
  nextEmpty(x,from){const rs=x.rows,i0=rs.indexOf(from);
    for(let k=1;k<=rs.length;k++){const id=rs[(i0+k)%rs.length];const a=S.ans[id]||{};if(!a.v||!a.c)return id}return from},
  click(b){
    const x=S.sets[S.si];
    if(b.dataset.w!==undefined){if(S.checked[x.sid])return;
      const id=S.act&&x.rows.includes(S.act)?S.act:x.rows[0];const a=S.ans[id]=S.ans[id]||{};a[b.dataset.k]=b.dataset.w;
      S.act=a.v&&a.c?this.nextEmpty(x,id):id;saveS();return draw()}
    if(b.dataset.clr){const a=S.ans[b.dataset.r];if(a)delete a[b.dataset.clr];S.act=b.dataset.r;saveS();return draw()}
    if(b.dataset.pick){S.act=b.dataset.r;saveS();return draw()}
    if(b.id==="check"){S.checked[x.sid]=true;x.rows.forEach(id=>mark(C.d.R[id].key,this.isOk(id)));saveS();return draw()}
    if(b.id==="next"){if(S.si<S.sets.length-1){S.si++;S.act=S.sets[S.si].rows[0]}else{S.done=true;finish()}saveS();draw();return nextQ()}
    if(b.id==="retry")return begin(this.rows().filter(id=>!this.isOk(id)));
  },
  row(li){const x=S.sets[S.si];if(!S.checked[x.sid]){S.act=li.dataset.row;saveS();draw()}},
};

// ===== 3) 類義語 =====
const SYN={
  start(ids){const d=C.d;
    const sets=d.D.filter(s=>s.lv===C.lv).map(s=>({sid:s.id,rows:shuf(s.r.map(r=>r.id).filter(id=>!ids||ids.includes(id)))})).filter(x=>x.rows.length);
    S={sets:shuf(sets),si:0,ans:{},checked:{},done:false}},
  valid:s=>s&&Array.isArray(s.sets)&&s.sets.length&&s.sets.every(x=>C.d.SET[x.sid]&&x.rows.every(id=>C.d.R[id])),
  rows:()=>S.sets.flatMap(x=>x.rows),
  isOk:id=>S.ans[id]===C.d.R[id].a,
  nRight(){return this.rows().filter(id=>S.checked[C.d.R[id].sid]&&this.isOk(id)).length},
  total(){return this.rows().length},
  sent(id,fill){const r=C.d.R[id],[a,b]=r.s.split("{}");return esc(a)+`<span class="blank">${fill===undefined?"&nbsp;":esc(fill)}</span>`+esc(b)},
  render(){
    const R=C.d.R,rows=this.rows();bar(rows.filter(id=>S.checked[R[id].sid]).length,rows.length);
    if(S.done)return this.result();
    const x=S.sets[S.si],set=C.d.SET[x.sid],chk=!!S.checked[x.sid];
    $("count").textContent=t("pair_count",S.si+1,S.sets.length)+(S.retry?t("retry_mark"):"");
    const lis=x.rows.map((id,n)=>{
      const r=R[id],a=S.ans[id],ok=chk&&this.isOk(id);let body;
      if(!chk)body=`<p class="sent zh">${this.sent(id,a===undefined?undefined:set.w[a])}</p>
<div class="ch" role="group" aria-label="${t("ans_n",n+1)}">${set.w.map((w,k)=>`<button class="zh" data-r="${id}" data-k="${k}" aria-pressed="${a===k}">${esc(w)}</button>`).join("")}</div>`;
      else body=`<p class="sent zh">${this.sent(id,set.w[r.a])}</p>
<div class="exp"><p class="verdict ${ok?"ok":"ng"}">${ok?t("ok"):esc(t("ng",set.w[r.a]))+esc(t("yours_p","\u0000")).replace("\u0000",`<span class="ngw zh">${esc(set.w[a])}</span>`)}</p>
<p class="py">${esc(r.py)}</p><p class="ja">${esc(tr(r.id,"ja",r.ja))}</p></div>`;
      return `<li class="row${chk?(ok?" ok":" ng"):""}"><p class="jp"><span class="no">${n+1}</span></p>${body}</li>`;
    }).join("");
    const filled=x.rows.filter(id=>S.ans[id]!==undefined).length,last=S.si===S.sets.length-1;
    let bottom,diff="";
    if(!chk)bottom=`<div class="bottom"><div class="act2"><button class="btn" id="check" ${filled<x.rows.length?"disabled":""}>${t("check")}</button><span class="hint">${t("chosen",filled,x.rows.length)}</span></div></div>`;
    else{const ok=x.rows.filter(id=>this.isOk(id)).length;
      diff=`<div class="diff"><h3>${t("point")}</h3><div class="wp">${set.w.map((w,k)=>`<span class="zh">${esc(w)}<small>${esc(set.p[k])}</small></span>`).join("")}</div><p>${esc(tr(set.id,"e",set.e))}</p></div>`;
      bottom=`<div class="bottom"><p class="sum" style="margin:0 0 10px">${t("sum",ok,x.rows.length)}</p><div class="act"><button class="btn" id="next">${last?t("see_result"):t("next")}</button></div></div>`}
    $("card").innerHTML=`<span class="tag">${lvName(C.lv)}</span>
<div class="pair"><span class="w zh">${esc(set.w[0])}</span><span class="vs">${t("vs")}</span><span class="w zh">${esc(set.w[1])}</span></div>
<p class="ask">${t("ask")}</p><ol class="rows">${lis}</ol>${diff}${bottom}`;
  },
  result(){
    const R=C.d.R,SET=C.d.SET,ids=this.rows(),tot=ids.length,r=this.nRight();
    $("count").textContent=t("result");
    const cs=S.sets.map(x=>{const ok=x.rows.filter(id=>this.isOk(id)).length;return `<div class="cat"><span class="zh">${esc(SET[x.sid].w.join("・"))}</span><span class="t"><i style="width:${ok/x.rows.length*100}%"></i></span><b>${ok}/${x.rows.length}</b></div>`}).join("");
    const miss=ids.filter(id=>!this.isOk(id));
    const ml=miss.map(id=>{const q=R[id],s=SET[q.sid];return `<li><div class="zh">${esc(q.s.replace("{}",s.w[q.a]))}</div><div class="s">${esc(tr(q.id,"ja",q.ja))}　${t("yours")}<span class="ngw zh">${esc(s.w[S.ans[id]]??"")}</span></div></li>`}).join("");
    $("card").innerHTML=resultHTML(r,tot,cs,miss.length,ml,lvName(C.lv)+"　");
  },
  click(b){
    const x=S.sets[S.si];
    if(b.dataset.k!==undefined){if(S.checked[x.sid])return;S.ans[b.dataset.r]=+b.dataset.k;saveS();return draw()}
    if(b.id==="check"){S.checked[x.sid]=true;x.rows.forEach(id=>mark(C.d.R[id].key,this.isOk(id)));saveS();return draw()}
    if(b.id==="next"){if(S.si<S.sets.length-1)S.si++;else{S.done=true;finish()}saveS();draw();return nextQ()}
    if(b.id==="retry")return begin(this.rows().filter(id=>!this.isOk(id)));
  },
};

// ===== 4) 文法の誤用 =====
const TYK=["order","choice","miss","extra","other"],L="ABCD";
function gram(q){return (q.g||[]).map(n=>C.d.G[n]).filter(Boolean).join("／")}
function gramL(q){const s=gram(q);return LG==="ja"?s:s.replace(/（(\d|7〜9)級・(\d+)）/g,(m,l,n)=>{const L=lvName(l==="7〜9"?79:l);return LG==="en"?` (${L}, No. ${n})`:LG==="ko"?` (${L}·${n})`:`（${L}·${n}）`})}
function errFull(q){const c=esc(q.c);if(!q.h)return c;const h=esc(q.h),k=c.indexOf(h);return k<0?c:c.slice(0,k)+"<mark>"+h+"</mark>"+c.slice(k+h.length)}
const ERR={
  start(ids){const Q=C.d.Q;const ty=TYK.includes(C.mode)?C.mode:"all";
    const qs=Q.filter(q=>q.lv===C.lv&&(ty==="all"||q.t===ty)&&(!ids||ids.includes(q.id)));
    S={ids:TYK.flatMap(x=>shuf(qs.filter(q=>q.t===x).map(q=>q.id))),i:0,pick:{},checked:{},done:false}},
  valid:s=>s&&Array.isArray(s.ids)&&s.ids.length&&s.ids.every(id=>C.d.Q[id]),
  ok:id=>C.d.Q[id].A.includes(S.pick[id]),
  nRight(){return S.ids.filter(id=>S.checked[id]&&this.ok(id)).length},
  total:()=>S.ids.length,
  render(){
    const Q=C.d.Q,tot=S.ids.length;bar(S.ids.filter(id=>S.checked[id]).length,tot);
    if(S.done)return this.result();
    const id=S.ids[S.i],q=Q[id],chk=!!S.checked[id],p=S.pick[id],last=S.i===tot-1;
    $("count").textContent=t("q_count",S.i+1,tot)+(S.retry?t("retry_mark"):"");
    const segs=q.s.map((x,k)=>{let cls="seg";if(chk){if(q.A.includes(k))cls+=" ans";else if(p===k)cls+=" wrong"}
      return `<button class="${cls}" data-k="${k}" aria-pressed="${p===k}" ${chk?"disabled":""} aria-label="${L[k]}：${esc(x)}"><span class="zh">${esc(x)}</span><span class="l">${L[k]}</span></button>`}).join("");
    let body;
    if(!chk)body=`<div class="bottom"><div class="act2"><button class="btn" id="check" ${p===undefined?"disabled":""}>${t("check")}</button><span class="hint">${p===undefined?t("tap"):t("picked",L[p])}</span></div></div>`;
    else{const r=this.ok(id),ans=q.A.map(k=>L[k]).join(t("or"));
      body=`<div class="exp"><p class="verdict ${r?"ok":"ng"}">${esc(r?t("ok"):t("ng_err",ans,L[p]))}</p>
<p class="lbl">${t("correct")}</p><p class="full zh">${errFull(q)}</p><p class="py">${esc(q.py)}</p>
<p class="why">${esc(tr(q.id,"e",q.e))}</p>${gram(q)?`<p class="gram">${t("gram")}${esc(gramL(q))}</p>`:""}</div>
<div class="bottom"><div class="act"><button class="btn" id="next">${last?t("see_result"):t("next")}</button></div></div>`}
    $("card").innerHTML=`<span class="tag">${lvName(C.lv)}・${t("tl_"+q.t)}</span>
<p class="ask">${t("ask")}</p>
${isZh()?"":`<p class="mean"><b>${t("mean")}</b>${esc(tr(q.id,"ja",q.ja))}</p>`}
<div class="segs zh" role="group" aria-label="${t("segs")}">${segs}</div>${body}`;
  },
  result(){
    const Q=C.d.Q,tot=S.ids.length,r=this.nRight();
    $("count").textContent=t("result");
    const cs=TYK.map(x=>{const xs=S.ids.filter(id=>Q[id].t===x);if(!xs.length)return"";const o=xs.filter(id=>this.ok(id)).length;return `<div class="cat"><span>${t("ty_"+x)}</span><span class="t"><i style="width:${o/xs.length*100}%"></i></span><b>${o}/${xs.length}</b></div>`}).join("");
    const miss=S.ids.filter(id=>!this.ok(id));
    const ml=miss.map(id=>{const q=Q[id];return `<li><div class="bad zh">${esc(q.s.join(""))}</div><div class="zh">${errFull(q)}</div><div class="s">${esc(t("ty_"+q.t))}${isZh()?"":"　"+esc(tr(q.id,"ja",q.ja))}</div></li>`}).join("");
    $("card").innerHTML=resultHTML(r,tot,cs,miss.length,ml,lvName(C.lv)+"　");
  },
  click(b){
    const id=S.ids[S.i];
    if(b.dataset.k!==undefined){if(S.checked[id])return;S.pick[id]=+b.dataset.k;saveS();return draw()}
    if(b.id==="check"){S.checked[id]=true;mark(C.d.Q[id].key,this.ok(id));saveS();return draw()}
    if(b.id==="next"){if(S.i<S.ids.length-1)S.i++;else{S.done=true;finish()}saveS();draw();return nextQ()}
    if(b.id==="retry")return begin(S.ids.filter(id=>!this.ok(id)));
  },
};

// ===== 5) 語の並べ替え =====
const ORD={
  mix(q){const ix=q.w.map((_,k)=>k);for(let n=0;n<30;n++){const o=shuf(ix);if(!q.ok.includes(o.map(k=>q.w[k]).join("")))return o}return ix.slice().reverse()},
  start(ids){const Q=C.d.Q;const qs=Q.filter(q=>q.lv===C.lv&&(!ids||ids.includes(q.id)));
    const order=shuf(qs.map(q=>q.id)),mix={};order.forEach(id=>mix[id]=this.mix(Q[id]));
    S={ids:order,i:0,mix,put:{},checked:{},done:false}},
  valid:s=>s&&Array.isArray(s.ids)&&s.ids.length&&s.ids.every(id=>C.d.Q[id])&&s.mix,
  put:id=>S.put[id]||(S.put[id]=[]),
  ans(id){return this.put(id).map(k=>C.d.Q[id].w[k]).join("")},
  ok(id){return C.d.Q[id].ok.includes(this.ans(id))},
  nRight(){return S.ids.filter(id=>S.checked[id]&&this.ok(id)).length},
  total:()=>S.ids.length,
  sent:(s,q)=>esc(s)+esc(q.p),
  render(){
    const Q=C.d.Q,tot=S.ids.length;bar(S.ids.filter(id=>S.checked[id]).length,tot);
    if(S.done)return this.result();
    const id=S.ids[S.i],q=Q[id],chk=!!S.checked[id],P=this.put(id),last=S.i===tot-1,r=chk&&this.ok(id);
    $("count").textContent=t("q_count",S.i+1,tot)+(S.retry?t("retry_mark"):"");
    const placed=P.map((k,n)=>`<button class="chip in" data-out="${n}" ${chk?"disabled":""} aria-label="${esc(chk?q.w[k]:t("remove",q.w[k]))}">${esc(q.w[k])}</button>`).join("");
    const line=`<div class="line zh ${chk?(r?"ok":"ng"):""}" aria-label="${t("line")}">${P.length?placed:`<span class="ph">${t("empty")}</span>`}<span class="pu">${esc(q.p)}</span></div>`;
    let body;
    if(!chk){const rest=q.w.length-P.length;
      const pool=S.mix[id].filter(k=>!P.includes(k)).map(k=>`<button class="chip" data-in="${k}">${esc(q.w[k])}</button>`).join("");
      body=`<div class="bottom"><div class="chips zh" role="group" aria-label="${t("pool")}">${pool}</div>
<div class="act2"><button class="btn" id="check" ${rest?"disabled":""}>${t("check")}</button><button class="btn ghost" id="clear" ${P.length?"":"disabled"}>${t("clear")}</button><span class="hint">${rest?t("left",rest):""}</span></div></div>`}
    else{const others=q.alt||[];
      body=`<div class="exp"><p class="verdict ${r?"ok":"ng"}">${r?t("ok"):t("ng_ord")}</p>
<p class="lbl">${t("correct")}</p><p class="full zh">${this.sent(q.w.join(""),q)}</p><p class="py">${esc(q.py)}</p>
${others.length?`<p class="also">${t("also")}<span class="zh">${others.map(s=>this.sent(s,q)).join("　")}</span></p>`:""}
<p class="why">${esc(tr(q.id,"e",q.e))}</p>${gram(q)?`<p class="gram">${t("gram")}${esc(gramL(q))}</p>`:""}</div>
<div class="bottom"><div class="act"><button class="btn" id="next">${last?t("see_result"):t("next")}</button></div></div>`}
    $("card").innerHTML=`<span class="tag">${lvName(C.lv)}</span><p class="ask">${t("ask")}</p>
${isZh()?"":`<p class="mean"><b>${t("mean")}</b>${esc(tr(q.id,"ja",q.ja))}</p>`}${line}${body}`;
  },
  result(){
    const Q=C.d.Q,tot=S.ids.length,r=this.nRight();
    $("count").textContent=t("result");
    const miss=S.ids.filter(id=>!this.ok(id));
    const ml=miss.map(id=>{const q=Q[id];return `<li><div class="bad zh">${this.sent(this.ans(id),q)}</div><div class="zh">${this.sent(q.w.join(""),q)}</div>${isZh()?"":`<div class="s">${esc(tr(q.id,"ja",q.ja))}</div>`}</li>`}).join("");
    $("card").innerHTML=resultHTML(r,tot,"",miss.length,ml,lvName(C.lv)+"　");
  },
  click(b){
    const id=S.ids[S.i];
    if(b.dataset.in!==undefined){if(S.checked[id])return;this.put(id).push(+b.dataset.in);saveS();return draw()}
    if(b.dataset.out!==undefined){if(S.checked[id])return;this.put(id).splice(+b.dataset.out,1);saveS();return draw()}
    if(b.id==="clear"){S.put[id]=[];saveS();return draw()}
    if(b.id==="check"){S.checked[id]=true;mark(C.d.Q[id].key,this.ok(id));saveS();return draw()}
    if(b.id==="next"){if(S.i<S.ids.length-1)S.i++;else{S.done=true;finish()}saveS();draw();return nextQ()}
    if(b.id==="retry")return begin(S.ids.filter(id=>!this.ok(id)));
  },
};
const ENG={col:COL,res:RES,syn:SYN,err:ERR,ord:ORD};

// 復習一覧に出す1問ぶんの表示
function itemHTML(type,d,id){
  if(type==="col"){const q=d.byId[id];return q.c==="odd"
    ?`<li><div class="zh">${t("unnat")}${esc(q.o[0])}</div><div class="s">${esc(tr(q.id,"w",q.w))}</div></li>`
    :`<li><div class="zh">${esc(q.s.replace("（　）",q.o[0]))}</div><div class="s">${esc(tr(q.id,"ja",q.ja))}</div></li>`}
  if(type==="res"){const r=d.R[id];return `<li><div class="zh">${esc(r.s.replace("{}",r.v+r.c))}</div><div class="s">${esc(isZh()?(d.HINT[LG][r.id]||tr(r.id,"ja",r.ja)):tr(r.id,"ja",r.ja))}</div></li>`}
  if(type==="syn"){const r=d.R[id],s=d.SET[r.sid];return `<li><div class="zh">${esc(r.s.replace("{}",s.w[r.a]))}</div><div class="s">${esc(tr(r.id,"ja",r.ja))}</div></li>`}
  if(type==="err"){const q=d.Q[id];return `<li><div class="bad zh">${esc(q.s.join(""))}</div><div class="zh">${errFull(q)}</div><div class="s">${esc(t("ty_"+q.t))}${isZh()?"":"　"+esc(tr(q.id,"ja",q.ja))}</div></li>`}
  const q=d.Q[id];return `<li><div class="zh">${esc(q.w.join("")+q.p)}</div>${isZh()?"":`<div class="s">${esc(tr(q.id,"ja",q.ja))}</div>`}</li>`;
}

// ===== 画面 =====
const app=()=>$("app");
function langBar(){return `<div class="langbar" id="lang" role="group" aria-label="Language / 言語">${LANGS.map(([c,n,s])=>`<button type="button" data-lg="${c}" lang="${c}" aria-pressed="${c===LG}" aria-label="${n}" title="${n}">${s||n}</button>`).join("")}</div>`}
function setTab(name){
  const tb=$("tabbar");tb.hidden=!name;document.body.classList.toggle("has-tabs",!!name);
  const m=totalMiss();
  tb.innerHTML=[["home","#/","nav_home"],["review","#/review","nav_review"],["stats","#/stats","nav_stats"]].map(([k,h,l])=>
    `<a href="${h}" ${k===name?'aria-current="page"':""}><span class="ic ic-${k}" aria-hidden="true"></span><span>${t(l)}${k==="review"&&m?`<b class="badge">${m}</b>`:""}</span></a>`).join("");
}
function loadingView(){app().innerHTML=`<main><div class="wrap"><p class="hint" style="padding:40px 0">${t("loading")}</p></div></main>`}
function errorView(){app().innerHTML=`<main><div class="wrap"><p class="hint" style="padding:40px 0">${t("load_err")}</p></div></main>`}

// --- ホーム ---
async function home(){
  QU=null;TRD=null;C=null;await getIndex();setTab("home");
  const sec=type=>{
    const cards=LVS[type].map(lv=>{const s=lvStat(type,lv);
      return `<a class="lvc" href="#/q/${type}/${lv}"><span class="lvh"><b>${lvName(lv)}</b>${s.miss?`<span class="m">${t("miss_n",s.miss)}</span>`:""}</span>
<span class="pb" aria-hidden="true"><i style="width:${s.n?s.done/s.n*100:0}%"></i></span>
<span class="s">${s.done?`${t("prog",s.done,s.n)}・${t("acc",pct(s.c,s.a))}`:`${t("qn",s.n)}`}</span></a>`}).join("");
    return `<section class="sec"><h2>${t("h_"+type)}</h2><p class="note">${t("n_"+type)}</p><div class="lvgrid">${cards}</div></section>`;
  };
  app().innerHTML=`<header class="band"><div class="wrap">${langBar()}<h1>${t("h1")}</h1><p class="lead">${t("sub")}</p></div></header>
<main><div class="wrap">${installHTML()}${TYPES.map(sec).join("")}<p class="foot">${t("foot")}</p></div></main>`;
}
let deferredPrompt=null;
const standalone=()=>matchMedia("(display-mode: standalone)").matches||navigator.standalone===true;
const isIOS=()=>/iphone|ipad|ipod/i.test(navigator.userAgent)||(navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1);
function installHTML(){
  if(window.__DATA||standalone())return"";
  if(deferredPrompt)return `<div class="inst"><button class="btn" id="install">${t("install")}</button><span class="hint">${t("offline")}</span></div>`;
  if(isIOS())return `<div class="inst"><p>${t("install_ios")} ${t("offline")}</p></div>`;
  return"";
}

// --- 復習 ---
async function review(){
  QU=null;TRD=null;C=null;await getIndex();setTab("review");
  const groups=[];for(const type of TYPES)for(const lv of LVS[type]){const n=missKeys(type,lv).length;if(n)groups.push({type,lv,n})}
  const body=groups.length?groups.map(g=>`<div class="rv"><div class="rvh"><b>${esc(typeName(g.type))}　${lvName(g.lv)}</b><span class="m">${t("miss_n",g.n)}</span></div>
<div class="act"><a class="btn" href="#/q/${g.type}/${g.lv}/redo">${t("review_btn",g.n)}</a></div>
<details data-t="${g.type}" data-l="${g.lv}"><summary>${t("show_list")}</summary><ul class="miss"><li class="hint">${t("loading")}</li></ul></details></div>`).join("")
    :`<div class="card"><p class="ask" style="margin:0">${t("review_none")}</p></div>`;
  app().innerHTML=`<header class="band"><div class="wrap">${langBar()}<h1>${t("review_h")}</h1><p class="lead">${t("review_lead")}</p></div></header>
<main><div class="wrap">${body}</div></main>`;
  app().querySelectorAll("details").forEach(dt=>dt.addEventListener("toggle",async()=>{
    if(!dt.open||dt.dataset.ok)return;const type=dt.dataset.t,lv=+dt.dataset.l;
    try{const d=await getData(fileOf(type,lv));TRD=d.TR;if(type!=="col")QU=UI[type];else QU=UI.col[lv];
      dt.querySelector("ul").innerHTML=missKeys(type,lv).map(k=>d.idOf[k]).filter(x=>x!==undefined).map(id=>itemHTML(type,d,id)).join("");dt.dataset.ok=1;
    }catch(e){dt.querySelector("ul").innerHTML=`<li class="hint">${t("load_err")}</li>`}
  }));
}

// --- 成績 ---
async function stats(){
  QU=null;TRD=null;C=null;await getIndex();setTab("stats");
  let n=0,done=0,a=0,c=0,miss=0;const rows=[];
  for(const type of TYPES)for(const lv of LVS[type]){const s=lvStat(type,lv);n+=s.n;done+=s.done;a+=s.a;c+=s.c;miss+=s.miss;
    if(s.done)rows.push(`<div class="st"><span class="nm">${esc(typeName(type))} <b>${lvName(lv)}</b></span><span class="t"><i style="width:${s.done/s.n*100}%"></i></span><span class="v">${s.done}/${s.n}</span><span class="v">${pct(s.c,s.a)}%</span></div>`)}
  const sess=REC.h.filter(h=>!h.r).length;
  const df=new Intl.DateTimeFormat(LG==="zh-Hant"?"zh-TW":LG==="zh-Hans"?"zh-CN":LG,{month:"numeric",day:"numeric",hour:"2-digit",minute:"2-digit"});
  const hist=REC.h.slice(0,10).map(h=>`<li><span class="dt">${esc(df.format(h.t))}</span><span class="nm">${esc(typeName(h.q))} ${lvName(h.lv)}${h.r?` <small>（${t("retry_tag")}）</small>`:""}</span><b>${h.s}/${h.n}</b></li>`).join("");
  app().innerHTML=`<header class="band"><div class="wrap">${langBar()}<h1>${t("stats_h")}</h1></div></header>
<main><div class="wrap">
<div class="tiles"><div class="tile"><span>${t("st_done")}</span><b>${done}<small> / ${n}</small></b></div><div class="tile"><span>${t("st_acc")}</span><b>${a?pct(c,a)+"%":"—"}</b></div>
<div class="tile"><span>${t("st_miss")}</span><b>${miss}</b></div><div class="tile"><span>${t("st_sess")}</span><b>${sess}</b></div></div>
${done?`<h2>${t("by_quiz")}</h2><div class="card sts">${rows.join("")}</div>`:`<div class="card"><p class="ask" style="margin:0">${t("none_yet")}</p></div>`}
${hist?`<h2>${t("recent")}</h2><ul class="hist">${hist}</ul>`:""}
<p class="note">${t("local_note")}</p>
${done||REC.h.length?`<div class="act"><button class="btn ghost danger" id="reset">${t("reset")}</button></div>`:""}
${installHTML()}
</div></main>`;
}

// --- クイズ ---
async function quiz(type,lv,mode){
  setTab(null);loadingView();
  let d;try{await getIndex();d=await getData(fileOf(type,lv))}catch(e){return errorView()}
  QU=type==="col"?UI.col[lv]:UI[type];TRD=d.TR;
  const okModes=type==="col"?["all","vo","adv","mod","odd","redo"]:type==="err"?["all",...TYK,"redo"]:["all","redo"];
  if(!okModes.includes(mode))mode="all";
  C={type,lv,mode,d};
  const tabs=LVS[type].map(l=>`<a role="tab" href="#/q/${type}/${l}" aria-selected="${l===lv}">${lvName(l)}</a>`).join("");
  app().innerHTML=`<header class="band qz"><div class="wrap"><div class="top"><a class="back" href="#/" aria-label="${t("back")}">‹ ${t("back")}</a>${langBar()}</div>
<h1>${t("h1")}</h1><p class="lead">${t("lead")}</p><nav id="tabs" role="tablist">${tabs}</nav></div></header>
<main><div class="wrap"><div class="modes" id="modes"></div>
<div class="bar"><span id="count"></span><div class="track"><div class="fill" id="fill"></div></div><span id="right"></span></div>
<div class="card k-${type}" id="card"></div><p class="note">${t("note")}</p></div></main>`;
  const saved=loadS();
  if(saved&&E().valid(saved)){S=saved;draw()}else begin(null);
}
function modes(){
  const el=$("modes");if(!el||!C)return;
  const nm=missKeys(C.type,C.lv).length;let list;
  if(C.type==="col"){const Q=C.d.Q,cnt=c=>Q.filter(q=>c==="all"?q.c!=="odd":q.c===c).length;
    list=[["all",t("tab_all")],["vo",t("tab_vo"),cnt("vo")],["adv",t("tab_adv"),cnt("adv")],["mod",t("tab_mod"),cnt("mod")],["odd",t("tab_odd"),cnt("odd")]]}
  else if(C.type==="err"){const Q=C.d.Q.filter(q=>q.lv===C.lv);list=[["all",t("all"),Q.length],...TYK.map(x=>[x,t("ty_"+x),Q.filter(q=>q.t===x).length])]}
  else list=nm||C.mode==="redo"?[["all",t("mode_all")]]:[];
  if(nm||C.mode==="redo")list.push(["redo",t("mode_miss",nm),null,1]);
  el.hidden=!list.length;
  el.innerHTML=list.map(([m,l,n,isM])=>`<a href="#/q/${C.type}/${C.lv}${m==="all"?"":"/"+m}" class="${isM?"mm":""}" aria-pressed="${C.mode===m}">${esc(l)}${n!=null?`<small>${n}</small>`:""}</a>`).join("");
}

// ===== ルーティング =====
// 試用版(1ファイル)ではアドレスのハッシュを使わず、画面の中だけで切り替える
let CUR="";
const curPath=()=>window.__DATA?CUR:location.hash;
function nav(h){if(window.__DATA){CUR=h;window.scrollTo({top:0});route()}else location.hash=h}
function route(){
  const p=curPath().replace(/^#\/?/,"").split("/").filter(Boolean);
  document.documentElement.lang=LG;
  if(p[0]==="q"&&LVS[p[1]]&&LVS[p[1]].includes(+p[2]))return quiz(p[1],+p[2],p[3]||"all");
  window.scrollTo({top:0});
  if(p[0]==="review")return review().catch(errorView);
  if(p[0]==="stats")return stats().catch(errorView);
  return home().catch(errorView);
}
addEventListener("hashchange",()=>{window.scrollTo({top:0});route()});

// ===== 操作 =====
document.addEventListener("click",e=>{
  const a=e.target.closest('a[href^="#/"]');
  if(a&&window.__DATA){e.preventDefault();nav(a.getAttribute("href"));return}
  const lb=e.target.closest("#lang button");
  if(lb){if(lb.dataset.lg===LG)return;LG=lb.dataset.lg;try{localStorage.setItem("hsk-lang",LG)}catch(_){}
    document.documentElement.lang=LG;
    if(C&&$("card")){const sy=scrollY;quiz(C.type,C.lv,C.mode).then(()=>scrollTo({top:sy}))}else route();return}
  const b=e.target.closest("button");
  if(b&&b.id==="reset"){
    if(!b.dataset.armed){b.dataset.armed=1;b.textContent=t("reset_sure");setTimeout(()=>{if(b.isConnected){delete b.dataset.armed;b.textContent=t("reset")}},6000);return}
    REC={v:1,q:{},h:[]};saveRec();try{Object.keys(localStorage).filter(k=>k.startsWith("hsk-app:ses:")).forEach(k=>localStorage.removeItem(k))}catch(_){}stats();return}
  if(b&&b.id==="install"&&deferredPrompt){deferredPrompt.prompt();deferredPrompt.userChoice.finally(()=>{deferredPrompt=null;route()});return}
  if(b&&b.id==="upd"){navigator.serviceWorker?.getRegistration().then(r=>r?.waiting?.postMessage("skip"));return}
  if(!C||!S||!e.target.closest("#card"))return;
  if(b){if(b.id==="again")return begin(null);return E().click(b)}
  const li=e.target.closest("li[data-row]");if(li&&E().row)E().row(li);
});
document.addEventListener("keydown",e=>{
  if(!C||!S||!$("card"))return;
  const li=e.target.closest&&e.target.closest("li[data-row]");
  if(li&&e.target===li&&(e.key==="Enter"||e.key===" ")&&E().row){e.preventDefault();return E().row(li)}
  if(E().key&&!e.target.closest("nav,#modes,header"))E().key(e);
});
addEventListener("beforeinstallprompt",e=>{e.preventDefault();deferredPrompt=e;if(!C)route()});

// ===== オフライン対応(Service Worker) =====
if("serviceWorker" in navigator&&!window.__DATA&&location.protocol==="https:"){
  navigator.serviceWorker.register("sw.js").then(reg=>{
    const show=()=>{const el=$("toast");el.innerHTML=`<span>${t("update")}</span><button class="btn" id="upd">${t("update_btn")}</button>`;el.hidden=false};
    if(reg.waiting&&navigator.serviceWorker.controller)show();
    reg.addEventListener("updatefound",()=>{const w=reg.installing;w&&w.addEventListener("statechange",()=>{if(w.state==="installed"&&navigator.serviceWorker.controller)show()})});
  }).catch(()=>{});
  let reloaded=false;
  navigator.serviceWorker.addEventListener("controllerchange",()=>{if(reloaded)return;reloaded=true;location.reload()});
}
route();
})();
