// ================= Раздел «Глаголы» =================
// Использует общие карточки и интервальные повторения (прогресс единый со «Словами»).
// Здесь: экран раздела, «ловушки», тренажёр -mak/-mek, тренажёр etmek/yapmak/olmak…

// Глаголы, которые звучат как узбекские, но значат другое: [узбекское слово, его значение по-русски]
const TRAP_UZ={
  'izlemek':['izlamoq','искать'],
  'olmak':['olmoq','брать (это almak!)'],
  'yapmak':['yopmoq','закрывать'],
  'bakmak':['boqmoq','кормить, растить'],
  'kızmak':['qizmoq','нагреваться'],
  'kızartmak':['qizartirmoq','делать красным'],
  'yıkamak':['yiqmoq','валить, ронять'],
  'silmek':['silamoq','гладить, ласкать'],
  'kutlamak':['kutmoq','ждать'],
  'sanmak':['sanamoq','считать (числа)'],
  'koşmak':["qo'shmoq",'добавлять']
};
// Похожие друг на друга турецкие глаголы: [глагол, значение по-русски]
const TRAP_GR=[
  [['öğrenmek','учиться, узнавать'],['öğretmek','учить кого-то, преподавать']],
  [['dinlemek','слушать'],['dinlenmek','отдыхать']],
  [['korumak','защищать, охранять'],['korkmak','бояться']],
  [['kalmak','оставаться'],['kalkmak','вставать, подниматься'],['durmak','стоять, останавливаться']],
  [['olmak','быть, становиться'],['almak','брать, получать']],
  [['anlamak','понимать'],['anlatmak','объяснять, рассказывать'],['anlaşmak','договариваться']],
  [['kurtarmak','спасать'],['kurtulmak','спастись, избавиться']],
  [['dönmek','возвращаться, поворачиваться'],['donmak','замерзать']],
  [['doğmak','рождаться'],['doymak','насытиться']],
  [['sanmak','думать, полагать'],['saymak','считать (числа)']],
  [['kızmak','злиться'],['kızarmak','краснеть'],['kızartmak','жарить']],
  [['yitirmek','терять'],['yitmek','пропадать, исчезать']],
  [['uzatmak','удлинять, протягивать'],['uzamak','удлиняться'],['uzanmak','тянуться, лежать вытянувшись']],
  [['yakmak','зажигать, жечь'],['yıkamak','мыть'],['yatmak','лежать, ложиться'],['yazmak','писать']],
  [['tartmak','взвешивать'],['çekmek','тянуть']],
  [['kapatmak','закрывать'],['kapanmak','закрываться']],
  [['bitirmek','заканчивать (что-то)'],['bitmek','заканчиваться']],
  [['yenmek','побеждать'],['yemek','есть']],
  [['koşmak','бежать'],['koymak','класть, ставить']],
  [['binmek','садиться (в транспорт)'],['bilmek','знать']],
  [['hazırlamak','готовить (что-то)'],['hazırlanmak','готовиться']],
  [['yaşamak','жить'],['yaşlanmak','стареть']],
  [['çalmak','играть (на инструменте), красть'],['çalışmak','работать']]
];
const RU={};TRAP_GR.forEach(g=>g.forEach(([k,r])=>RU[k]=r));
const AUX=['etmek','olmak','yapmak','vermek','almak','çekmek','atmak'];
const AUXTIP={
  etmek:'чаще с заимствованными словами: kontrol etmek, ziyaret etmek, telefon etmek',
  yapmak:'делать, заниматься: spor yapmak, banyo yapmak, kayak yapmak',
  olmak:'быть, становиться: mezun olmak, tedavi olmak, yardımcı olmak',
  vermek:'давать: karar vermek, izin vermek, mola vermek',
  almak:'брать, получать: kredi almak, risk almak, duş almak',
  çekmek:'тянуть, снимать: fotoğraf çekmek, kürek çekmek, sıkıntı çekmek',
  atmak:'бросать, ставить: imza atmak, adım atmak, çığlık atmak'
};

const hlv=st=>{let i=-1;for(let k=0;k<st.length;k++)if('aıoueiöü'.includes(st[k]))i=k;return i<0?esc(st):esc(st.slice(0,i))+'<mark class="vw">'+esc(st[i])+'</mark>'+esc(st.slice(i+1))};
const MMHINT='👀 Смотри на последнюю гласную основы:\n'+'a\u00a0ı\u00a0o\u00a0u\u00a0→\u00a0-mak  ·  e\u00a0i\u00a0ö\u00a0ü\u00a0→\u00a0-mek';
const verbCard=k=>S.cards.find(c=>isVerb(c)&&trLow(c.tr)===k);
const verbList=()=>S.cards.filter(isVerb);
const lastW=c=>trLow(c.tr).split(' ').pop();
const firstUz=c=>c.uz.split(/[,;/]/)[0].trim();

// Предупреждения в обычных карточках: «ловушка» и «не путай с…»
function trapHtml(c){
  if(!isVerb(c))return'';
  const k=trLow(c.tr),t=TRAP_UZ[k];let h='';
  if(t)h+=`<div class="trap">⚠️ <b>Ловушка:</b> похоже на узбекское «${esc(t[0])}» (${esc(t[1])}), но <b>${esc(c.tr)}</b> = ${esc(c.uz)}</div>`;
  const g=TRAP_GR.find(g=>g.some(m=>m[0]===k));
  if(g){const o=g.filter(m=>m[0]!==k).map(m=>{const x=verbCard(m[0]);return x?`<b>${esc(x.tr)}</b> — ${esc(x.uz)}`:''}).filter(Boolean);if(o.length)h+=`<div class="trap2">Не путай: ${o.join(' · ')}</div>`}
  return h;
}

// ---------- Экран «Глаголы» ----------
let vLvl=null;
const bar3=a=>{if(!a.length)return'';const n=a.filter(c=>level(c)===3).length,s=a.filter(c=>c.seen&&level(c)<3).length;return`<div class="pb"><i style="width:${n/a.length*100}%"></i><i class="y" style="width:${s/a.length*100}%"></i></div>`};
function trapItems(){
  const it=[];
  for(const k in TRAP_UZ){const c=verbCard(k);if(c)it.push({id:'u:'+k,k,c,t:'u'})}
  TRAP_GR.forEach((g,i)=>{const m=g.map(([k,r])=>({c:verbCard(k),r})).filter(x=>x.c);if(m.length>=2)it.push({id:'g:'+i,m,t:'g'})});
  return it;
}
const auxCards=()=>verbList().filter(c=>isCompound(c)&&AUX.includes(lastW(c)));
const mmCards=()=>{const seen=new Set();return verbList().filter(c=>{const t=trLow(c.tr);if(t.includes(' ')||seen.has(t))return false;seen.add(t);return true})};

function renderVerbs(){
  if(!$('#v-verbs'))return;
  PL=null;
  rollDay();if(!vLvl)vLvl=S.settings.cur.lvl;
  const V=verbList(),due=dueItems(isVerb).length,nw=newFromCur(vNewLeft(),isVerb).length;
  const learned=V.filter(c=>level(c)===3).length,started=V.filter(c=>c.seen).length;
  $('#vSub').textContent=V.length+' глаголов из учебника · начато '+started+' · выучено '+learned;
  $('#vTodayBtn').classList.toggle('done',!due&&!nw);
  $('#vtT').textContent=due||nw?'▶ Глаголы на сегодня':'✓ Глаголы на сегодня сделаны';
  $('#vtD').textContent=due||nw?[due?due+' повторить':'',nw?nw+' новых':''].filter(Boolean).join(' · '):'Можно взять ещё новых глаголов или потренироваться ниже';
  $('#vtG').style.width=(V.length?learned/V.length*100:0)+'%';
  const h=hardCards(isVerb).length;$('#vHardBtn').style.display=h?'flex':'none';$('#vHardN').textContent=h;
  $('#vTrapD').textContent='Слова, похожие на узбекские или друг на друга';
  $('#vAuxD').textContent='Какой глагол ставить: '+auxCards().length+' составных глаголов (qilmoq → etmek или yapmak?)';
  $('#vLvls').innerHTML=LEVELS.map(([l])=>{const n=V.filter(c=>c.lvl===l).length;return`<button class="lv ${l===vLvl?'on':''}" data-vl="${l}">${l}<small>${n?n+' глаг.':'—'}</small></button>`}).join('');
  const cnt=(LEVELS.find(x=>x[0]===vLvl)||[0,6])[1],lv=V.filter(c=>c.lvl===vLvl),comp=V.filter(isCompound);
  let html=`<button class="un all" data-vc="1"><span class="num">🧩</span><span class="bd"><div class="t">Составные глаголы</div><div class="d">${comp.length} · acele etmek, karar vermek… · выучено ${comp.filter(c=>level(c)===3).length}</div>${bar3(comp)}</span>${comp.filter(isDue).length?`<span class="badge">${comp.filter(isDue).length}</span>`:''}</button>`;
  if(lv.length)html+=`<button class="un all" data-vu="0"><span class="num">${vLvl}</span><span class="bd"><div class="t">Все глаголы ${vLvl}</div><div class="d">${lv.length} · выучено ${lv.filter(c=>level(c)===3).length}</div>${bar3(lv)}</span>${lv.filter(isDue).length?`<span class="badge">${lv.filter(isDue).length}</span>`:''}</button>`;
  for(let u=1;u<=cnt;u++){
    const uc=lv.filter(c=>c.unit===u);if(!uc.length)continue;
    html+=`<button class="un" data-vu="${u}"><span class="num">${u}</span><span class="bd"><div class="t">Unit ${u}</div><div class="d">${uc.length} глаг. · начато ${uc.filter(c=>c.seen).length} · знаю ${uc.filter(c=>level(c)>=2).length}</div>${bar3(uc)}</span>${uc.filter(isDue).length?`<span class="badge">${uc.filter(isDue).length}</span>`:''}</button>`;
  }
  $('#vUnits').innerHTML=html;
}
$('#vLvls').onclick=e=>{const b=e.target.closest('[data-vl]');if(b){vLvl=b.dataset.vl;renderVerbs()}};
$('#vUnits').onclick=e=>{
  const c=e.target.closest('[data-vc]');if(c){scope={all:1,verbs:1,compound:1};ret='unit';go('unit');return}
  const b=e.target.closest('[data-vu]');if(b){scope={lvl:vLvl,unit:+b.dataset.vu||0,verbs:1};ret='unit';go('unit')}
};
$('#vTodayBtn').onclick=()=>{mode='today';scope={all:1,verbs:1};ret='verbs';go('study')};
$('#vHardBtn').onclick=()=>{mode='hard';scope={all:1,verbs:1};ret='verbs';go('study')};
const openDrill=k=>{qzKind=k;scope={all:1,verbs:1};ret='verbs';go('quiz')};
$('#vTrap').onclick=()=>openDrill('trap');
$('#vMM').onclick=()=>openDrill('mm');
$('#vAux').onclick=()=>openDrill('aux');

// ---------- Движок тренажёров ----------
let DR=null,drN=10,drTok=0;
const pickN=(arr,n)=>shuffle(arr).slice(0,n);
const otherUz=(c,n,not=[])=>{const seen=new Set([c.uz,...not]);const out=[];for(const x of shuffle(verbList())){if(seen.has(x.uz)||x.uz===c.uz)continue;seen.add(x.uz);out.push(x);if(out.length>=n)break}return out};
const otherTr=(c,n,not=[])=>{const seen=new Set([c.tr,...not]);const out=[];for(const x of shuffle(verbList())){if(seen.has(x.tr))continue;seen.add(x.tr);out.push(x);if(out.length>=n)break}return out};

const DRILLS={
  trap:{
    title:'Ловушки',icon:'🪤',empty:'В базе пока нет глаголов-ловушек.',
    size:()=>trapItems().length*2,max:40,
    intro:()=>`<div class="rule"><p><b>Ловушка</b> — глагол, который звучит как знакомое узбекское слово, но значит другое: <b>izlemek</b> похож на «izlamoq» (искать), а значит «смотреть».</p><p>Ещё есть <b>близнецы</b>: <b>öğrenmek / öğretmek</b>, <b>dinlemek / dinlenmek</b> — отличаются одной буквой. Ошибки попадают в «Трудные глаголы» и будут повторяться чаще.</p></div>`,
    cands:()=>{const o=[];for(const it of trapItems()){if(it.t==='u'){o.push({id:it.id+':a',it})}else{o.push({id:it.id+':a',it,dir:'a'});o.push({id:it.id+':b',it,dir:'b'})}}return o},
    build:cd=>{
      const it=cd.it;
      if(it.t==='u'){
        const c=it.c,[like,lm]=TRAP_UZ[it.k];
        const opts=shuffle([{t:c.uz,ok:true},{t:like},...otherUz(c,2).map(x=>({t:x.uz}))]);
        return{note:'Что значит это слово?',word:c.tr,opts,card:c,hold:3200,
          explain:`<div class="trap">⚠️ Похоже на узбекское «${esc(like)}» (${esc(lm)}), но <b>${esc(c.tr)}</b> = ${esc(c.uz)}</div>${trapHtml(c).replace(/<div class="trap">.*?<\/div>/,'')}`};
      }
      const m=pick1(it.m),uzDistinct=new Set(it.m.map(x=>x.c.uz)).size===it.m.length;
      const dir=(cd.dir==='a'&&uzDistinct)?'a':'b';
      const expl=`<div class="trap2" style="margin-top:12px">${it.m.map(x=>`<b>${esc(x.c.tr)}</b> — ${esc(x.c.uz)} <span style="opacity:.8">(${esc(x.r)})</span>`).join('<br>')}</div>`;
      if(dir==='a'){
        const extra=otherUz(m.c,Math.max(0,4-it.m.length),it.m.map(x=>x.c.uz));
        return{note:'Что значит это слово?',word:m.c.tr,opts:shuffle([...it.m.map(x=>({t:x.c.uz,ok:x===m})),...extra.map(x=>({t:x.uz}))]),card:m.c,hold:3200,explain:expl};
      }
      const extra=otherTr(m.c,Math.max(0,4-it.m.length),it.m.map(x=>x.c.tr));
      return{note:'Какой это глагол по-турецки?',word:m.c.uz,sub:m.r,opts:shuffle([...it.m.map(x=>({t:x.c.tr,ok:x===m})),...extra.map(x=>({t:x.tr}))]),card:m.c,hold:3200,explain:expl};
    }
  },
  mm:{
    title:'-mak или -mek?',icon:'✍️',empty:'Нет подходящих глаголов.',
    size:()=>mmCards().length,max:50,
    intro:()=>`<div class="rule"><p>Окончание зависит от <b>последней гласной основы</b> (гармония гласных):</p><p>• <b>a, ı, o, u</b> → <b>-mak</b> &nbsp; (kal<b>mak</b>, oku<b>mak</b>)</p><p>• <b>e, i, ö, ü</b> → <b>-mek</b> &nbsp; (gel<b>mek</b>, gör<b>mek</b>)</p><p style="color:var(--mute)">Осторожно: не всё на -mak/-mek — глагол: <b style="color:var(--ink)">parmak</b> (палец), <b style="color:var(--ink)">ekmek</b> (хлеб), <b style="color:var(--ink)">yemek</b> (еда).</p></div>`,
    cands:()=>mmCards().map(c=>({id:c.id,c})),
    build:cd=>{
      const c=cd.c,t=trLow(c.tr),stem=t.slice(0,-3),suf=t.slice(-3);
      let v='';for(const ch of stem)if('aıoueiöü'.includes(ch))v=ch;
      const hard='aıou'.includes(v);
      const why=`<div class="rule" style="margin-top:12px">Последняя гласная основы <b>«${v}»</b> — ${hard?'твёрдая (a ı o u)':'мягкая (e i ö ü)'} → <b>-${suf}</b><br><span style="color:var(--mute)"><b style="color:var(--ink)">${hlv(stem)}${suf}</b> — ${esc(c.uz)}</span></div>`;
      if(Math.random()<.55)return{note:'Какое окончание?',word:stem+'___',wordHtml:hlv(stem)+'___',sub:firstUz(c),cls:'two',opts:[{t:'-mak',ok:suf==='mak'},{t:'-mek',ok:suf==='mek'}],explain:why};
      const bad=stem+(suf==='mak'?'mek':'mak');
      return{note:'Как пишется правильно?',word:firstUz(c),opts:shuffle([{t,ok:true,h:hlv(stem)+suf},{t:bad,h:hlv(stem)+(suf==='mak'?'mek':'mak')}]),explain:why};
    }
  },
  aux:{
    title:'etmek · yapmak · olmak…',icon:'🧩',empty:'Нет составных глаголов.',
    size:()=>auxCards().length,max:50,
    intro:()=>`<div class="rule"><p>По-узбекски почти всегда «<b>qilmoq</b>», а по-турецки нужно выбрать помощника:</p><p><b>etmek</b> — с заимствованными словами<br><b>yapmak</b> — спорт, занятия<br><b>olmak</b> — «быть, стать»<br><b>vermek</b> — «дать» · <b>almak</b> — «взять»</p><p style="color:var(--mute)">Это подсказки «чаще всего», правило не абсолютное — важно запомнить пару целиком.</p></div>`,
    cands:()=>auxCards().map(c=>({id:c.id,c})),
    build:cd=>{
      const c=cd.c,w=trLow(c.tr).split(' '),a=w.pop(),left=w.join(' ');
      const opts=shuffle([a,...pickN(AUX.filter(x=>x!==a),3)]).map(t=>({t,ok:t===a}));
      return{note:'Какой глагол подходит?',word:left+' ___',sub:c.uz,opts,card:c,hold:2000,
        explain:`<div class="rule" style="margin-top:12px"><b>${esc(trLow(c.tr))}</b> — ${esc(c.uz)}<br><span style="color:var(--mute)">${esc(a)}: ${esc(AUXTIP[a]||'')}</span></div>`};
    }
  }
};
const pick1=a=>a[Math.random()*a.length|0];

function startDrill(kind){
  if(kind==='plandone')return planSummary();
  const d=DRILLS[kind];if(!d){qzKind='std';startQuiz();return}
  DR={d,kind,asked:new Set(),qs:[],i:0,ok:0,n:drN};
  $('#qz-prog').style.width='0';$('#qz-cnt').textContent='';
  const body=$('#qz-body');
  if(!d.size()){body.innerHTML=`<div class="done"><div class="e">🤷</div><h2>Пока нечего тренировать</h2><p>${d.empty}</p><button class="big ghost" data-back>Назад</button></div>`;return}
  if(PL&&PL.n){const n=Math.min(PL.n,d.size());PL.n=0;drillRun(n);return}
  drillAsk();
}
function drillAsk(){
  const d=DR.d,body=$('#qz-body'),max=Math.max(1,Math.min(d.max,d.size()));
  body.innerHTML=`<div class="done"><div class="e">${d.icon}</div><h2>${d.title}</h2>${d.intro()}
    <p>Сколько вопросов? <span class="mx">(до ${max})</span></p>
    <div class="step"><button data-st="-5">−</button><input id="cntIn" type="number" inputmode="numeric" min="1" max="${max}" value="${Math.min(drN,max)}"><button data-st="5">+</button></div>
    <button class="big" id="cntGo">Начать</button></div>`;
  const inp=body.querySelector('#cntIn'),clamp=v=>Math.max(1,Math.min(max,Math.round(+v)||1));
  body.querySelectorAll('[data-st]').forEach(b=>b.onclick=()=>{inp.value=clamp(+inp.value+ +b.dataset.st)});
  const go=()=>{drN=clamp(inp.value);drillRun(drN)};
  body.querySelector('#cntGo').onclick=go;
  inp.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();go()}};
}
function drillRun(n){
  const d=DR.d;DR.n=n;
  const all=d.cands(),fresh=shuffle(all.filter(x=>!DR.asked.has(x.id))),old=shuffle(all.filter(x=>DR.asked.has(x.id)));
  const chosen=[...fresh,...old].slice(0,n);chosen.forEach(x=>DR.asked.add(x.id));
  DR.qs=chosen.map(x=>d.build(x));DR.i=0;DR.ok=0;drawDrill();
}
function drawDrill(){
  const body=$('#qz-body'),qs=DR.qs,i=DR.i;
  $('#qz-prog').style.width=(qs.length?i/qs.length*100:0)+'%';$('#qz-cnt').textContent=qs.length?i+'/'+qs.length:'';
  if(i>=qs.length){
    if(PL){planNext();return}
    const good=DR.ok>=qs.length*.8;
    endScreen(body,good?'🏆':'💪',DR.ok,qs.length,good?'Отлично!':'Ошибки попали в «Трудные глаголы» — они будут повторяться чаще.',DR.n,()=>drillRun(DR.n),()=>drillAsk());
    return;
  }
  const q=qs[i];let locked=false;
  body.innerHTML=`<div class="q"><div class="note">${esc(q.note)}</div><div class="w">${q.wordHtml||esc(q.word)}</div>${q.sub?`<div class="sub">${esc(q.sub)}</div>`:''}${q.hint?`<div class="hintline">${esc(q.hint)}</div>`:''}</div><div class="opts ${q.cls||''}">${q.opts.map((o,k)=>`<button class="opt" data-k="${k}">${o.h||esc(o.t)}</button>`).join('')}</div><div id="drFb"></div>`;
  body.onclick=e=>{
    if(e.target.closest('#drNext')){drTok++;DR.i++;drawDrill();return}
    const b=e.target.closest('.opt');if(!b||locked)return;locked=true;
    const ok=!!q.opts[+b.dataset.k].ok;
    body.querySelectorAll('.opt').forEach((x,k)=>{if(q.opts[k].ok)x.classList.add('ok')});
    if(!ok)b.classList.add('bad');else DR.ok++;
    if(q.card){if(ok){if(q.card.hard)q.card.hard--}else wrongAnswer(q.card)}
    activity();save();
    $('#drFb').innerHTML=`<div class="fb ${ok?'ok':'bad'}">${ok?'Верно! ✓':'Не совсем'}</div>${q.explain||''}<button class="big" id="drNext">Дальше →</button>`;
    $('#drNext').scrollIntoView({block:'nearest',behavior:'smooth'});
  };
}

// ---------- Мини-тренировка на день: 5 шагов подряд ----------
let PL=null;
function planLimit(){return PL&&PL.limit||0}
const drillStep=(kind,n)=>()=>{qzKind=kind;scope={all:1,verbs:1};ret='verbs';PL.n=n;PL.kind='drill';go('quiz')};
const PLAN_STEPS=[
  {name:'Глаголы на сегодня',run:()=>{mode='today';scope={all:1,verbs:1};ret='verbs';qzKind='std';PL.limit=12;PL.kind='study';go('study')}},
  {name:'-mak или -mek?',run:drillStep('mm',8)},
  {name:'etmek · yapmak · olmak…',run:drillStep('aux',8)},
  {name:'Составные глаголы · карточки',run:()=>{
    if(!S.cards.some(c=>isCompound(c)&&(isDue(c)||!c.seen))){PL.skip='пока нечего повторять';return planNext()}
    mode='unit';scope={all:1,verbs:1,compound:1};ret='verbs';PL.limit=10;PL.kind='study';go('study')}},
  {name:'Ловушки',run:drillStep('trap',8)}
];
function startPlan(){PL={i:-1,res:[],limit:0,n:0,kind:'',skip:''};planNext()}
function planStudyDone(){if(!PL||PL.i<0||PL.kind!=='study')return false;planNext();return true}
function planNext(){
  if(PL.i>=0){ // записываем итог закончившегося шага
    const st=PLAN_STEPS[PL.i];let t=PL.skip;
    if(!t&&PL.kind==='study')t=stats&&stats.ids?stats.ids.size+' слов'+(stats.bad?' · ошибок '+stats.bad:' · без ошибок'):'готово';
    else if(!t&&PL.kind==='drill'&&DR)t=DR.ok+' из '+DR.qs.length;
    PL.res.push([st.name,t||'готово']);
  }
  PL.skip='';PL.limit=0;PL.i++;
  if(PL.i>=PLAN_STEPS.length){qzKind='plandone';ret='verbs';go('quiz');return}
  toast('Шаг '+(PL.i+1)+' из '+PLAN_STEPS.length+': '+PLAN_STEPS[PL.i].name);
  PLAN_STEPS[PL.i].run();
}
function planSummary(){
  $('#qz-prog').style.width='100%';$('#qz-cnt').textContent='';
  $('#qz-body').innerHTML=`<div class="done"><div class="e pop">🏁</div><h2>Мини-тренировка готова!</h2><div class="rule">${PL.res.map(([n,t])=>`<p><b>${esc(n)}</b><br><span style="color:var(--mute)">${esc(t)}</span></p>`).join('')}</div><p>Завтра снова — так память работает лучше всего 🌸</p><button class="big ghost" data-back>Готово</button></div>`;
  confetti();
}
$('#vPlanBtn').onclick=startPlan;
