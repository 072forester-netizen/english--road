{
const $=(s,e=document)=>e.querySelector(s),app=$('#app');
const esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const mix=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
const day=(n=0)=>{const d=new Date();d.setDate(d.getDate()+n);return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
const WORDS=TOPICS.flatMap(t=>t.words),BYID=Object.fromEntries(WORDS.map(w=>[w.id,w]));

/* ---- Lưu tiến độ trên máy ---- */
const KEY='english-road.v1',blank=()=>({w:{},g:{},r:{},talk:{},days:{},rate:1,snd:true,scope:'all'});
let S=blank();
const clean=o=>{const b=blank();if(!o||typeof o!=='object')return b;
  for(const k of['w','g','r','talk','days'])if(o[k]&&typeof o[k]==='object'&&!Array.isArray(o[k]))b[k]=o[k];
  for(const k in b.w){const x=b.w[k];if(!BYID[k]||!x||!(x.b>=0&&x.b<=GAPS.length)||!/^\d{4}-\d\d-\d\d$/.test(x.due))delete b.w[k]}
  if([.6,.8,1].includes(o.rate))b.rate=o.rate;b.snd=o.snd!==false;if(TOPICS[o.scope])b.scope=String(o.scope);return b};
const GAPS=[1,3,7,14,30,60];
try{S=clean(JSON.parse(localStorage.getItem(KEY)))}catch(e){}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}chrome()};
const mark=(id,ok)=>{const x=S.w[id]||{b:0,due:day()};
  if(ok){if(!S.w[id]||x.due<=day()){x.b=Math.min(x.b+1,GAPS.length);x.due=day(GAPS[x.b-1])}}else{x.b=0;x.due=day()}
  S.w[id]=x};
const dueList=()=>WORDS.filter(w=>S.w[w.id]&&S.w[w.id].due<=day());
const count=()=>{S.days[day()]=(S.days[day()]||0)+1};
const streak=()=>{let n=0,i=S.days[day()]?0:-1;while(S.days[day(i)]){n++;i--}return n};
/* Tiến độ chặng: từ 60%, ngữ pháp 25%, hội thoại 15% */
const pct=t=>Math.round(t.words.filter(w=>S.w[w.id]?.b>0).length/t.words.length*60+t.quiz.filter(q=>S.g[q.id]).length/t.quiz.length*25+(S.talk[t.i]?15:0));
const chrome=()=>{const n=streak(),d=dueList().length;$('#streak').textContent=n?n+' ngày liền':'';$('#due').hidden=!d;$('#due').textContent=d>99?'99+':d};

/* ---- Giọng đọc Mỹ của máy ---- */
const synth=window.speechSynthesis;let voices=[],last='',slow=false;
const load=()=>{voices=(synth?.getVoices()||[]).filter(v=>/^en[-_]US/i.test(v.lang)).sort((a,b)=>score(b)-score(a))};
const score=v=>(/natural|neural|enhanced|premium/i.test(v.name)?4:0)+(/google|samantha|aria|jenny|ava/i.test(v.name)?2:0);
load();synth?.addEventListener?.('voiceschanged',load);
const say=(text,{btn,who,done}={})=>{
  if(!synth){toast('Trình duyệt này không có giọng đọc. Hãy mở bằng Chrome hoặc Safari.');done?.();return}
  slow=btn&&last===text?!slow:false;last=text;synth.cancel();
  const u=new SpeechSynthesisUtterance(text);u.lang='en-US';if(voices.length)u.voice=voices[who==='B'&&voices[1]?1:0];
  u.rate=slow?.5:S.rate;u.pitch=who==='B'&&!voices[1]?.75:1;
  let started=false,ended=false;const end=()=>{if(ended)return;ended=true;btn?.classList.remove('on');done?.()};
  u.onstart=()=>{started=true};u.onend=end;u.onerror=end;btn?.classList.add('on');synth.speak(u);window._u=u;
  setTimeout(()=>{if(!started&&!ended){toast('Chưa nghe được giọng đọc. Hãy bật âm lượng, hoặc cài giọng English (US) trong cài đặt máy.');end()}},3000)};
let ac;const beep=ok=>{if(!S.snd)return;try{ac??=new AudioContext();const t=ac.currentTime;(ok?[660,880]:[220]).forEach((f,i)=>{const o=ac.createOscillator(),g=ac.createGain();o.frequency.value=f;g.gain.setValueAtTime(.08,t+i*.09);g.gain.exponentialRampToValueAtTime(.001,t+i*.09+.18);o.connect(g).connect(ac.destination);o.start(t+i*.09);o.stop(t+i*.09+.2)})}catch(e){}};
let tt;const toast=m=>{$('#toast').textContent=m;clearTimeout(tt);tt=setTimeout(()=>$('#toast').textContent='',4500)};
const SPK='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9zM16.500 9a4 4 0 0 1 0 6M19 6.500a8 8 0 0 1 0 11"/></svg>';
const sayBtn=(t,c='',who='')=>`<button class="say ${c}" data-say="${esc(t)}" data-who="${who}" aria-label="Nghe: ${c?'câu hỏi':esc(t)}">${SPK}</button>`;
const syl=w=>w.syl?`<span class="syl">${w.syl.split('·').map(s=>s===s.toUpperCase()?`<u>${s}</u>`:s).join(' ')}</span>`:'';

/* ---- Nói vào máy: chỉ có khi trình duyệt hỗ trợ và trang mở trực tiếp ---- */
const Rec=self===top&&(window.SpeechRecognition||window.webkitSpeechRecognition);
const norm=s=>s.toLowerCase().replace(/[’‘]/g,"'").replace(/[^a-z0-9' ]/g,' ').split(/\s+/).filter(Boolean);
const listen=(target,btn,out)=>{synth?.cancel();const r=new Rec();r.lang='en-US';r.maxAlternatives=3;btn.disabled=true;btn.textContent='Đang nghe…';let got=false;
  r.onresult=e=>{got=true;const alts=[...e.results[0]].map(a=>norm(a.transcript)),need=norm(target);
    const hit=a=>{const p=[...a];return need.map(w=>{const i=p.indexOf(w);if(i<0)return 0;p.splice(i,1);return 1})};
    const best=alts.map(hit).sort((a,b)=>b.reduce((x,y)=>x+y,0)-a.reduce((x,y)=>x+y,0))[0],miss=need.filter((w,i)=>!best[i]);
    out.textContent=miss.length?'Máy chưa nghe rõ: '+miss.join(', ')+'. Nghe mẫu rồi thử lại.':'Máy nghe rõ cả câu.'};
  r.onerror=e=>{got=true;out.textContent=e.error==='not-allowed'?'Bạn cần cho phép dùng micro để luyện nói.':'Máy chưa nghe được. Hãy nói gần micro hơn.'};
  r.onend=()=>{btn.disabled=false;btn.textContent='Nói lại';if(!got)out.textContent='Máy chưa nghe được. Hãy thử lại.'};
  try{r.start()}catch(e){btn.disabled=false}};

/* ---- Trang Đường ---- */
const ROW=136;
const home=()=>{const cur=TOPICS.find(t=>pct(t)<100)||TOPICS[0],H=ROW*10,x=i=>i%2?20:80;
  let d=`M50 0`,py=0,px=50;TOPICS.forEach((t,i)=>{const y=ROW*i+ROW/2,m=(py+y)/2;d+=` C${px} ${m} ${x(i)} ${m} ${x(i)} ${y}`;px=x(i);py=y});d+=` C${px} ${H} 50 ${H-20} 50 ${H}`;
  const line=(c,w,e='')=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" vector-effect="non-scaling-stroke" ${e}/>`;
  app.innerHTML=`<section class="hero"><svg viewBox="0 0 800 400" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
<circle cx="610" cy="205" r="46" style="fill:light-dark(#fff3c4,#f4ead0)"/>
<path d="M0 262 60 250 78 196h96l14 34 60 8 20 24h120l30-14h70l26-50 14-26h118l12 40 44 10 38 34v138H0z" style="fill:light-dark(#d98a6a,#4b3050)"/>
<path d="M78 196h96l14 34 60 8 20 24h-90l-14-40zM498 172h118l12 40 44 10 38 34h-90l-20-50z" style="fill:light-dark(#b96a55,#37233f)"/>
<path d="M0 282c120-22 250-8 400-10s280-18 400 6v122H0z" style="fill:light-dark(#f0b27a,#4a2f38)"/>
<path d="M396 272h8l18 128h-44z" style="fill:var(--road)"/><path d="M399.500 284h1l.3 14h-1.600zM399 310h2l.4 18h-2.800zM398.600 342h2.800l.4 20h-3.600zM398 376h4l.3 18h-4.600z" fill="#ffc629"/>
<g style="fill:light-dark(#2f7d57,#1d4a3a)"><path d="M128 372V262a13 13 0 0 1 26 0v34h12v-18a9 9 0 0 1 18 0v26q0 12-12 12h-18v56zM128 340h-16q-12 0-12-12v-28a9 9 0 0 1 18 0v20h10z"/><path d="M668 340v-66a9 9 0 0 1 18 0v66zM686 316h8q8 0 8-8v-16a6 6 0 0 1 12 0v20q0 14-14 14h-14z"/></g>
</svg><div class="gantry"><h1>English Road</h1><p>10 chặng tiếng Anh giọng Mỹ, A1–A2</p><a class="btn" href="#chang-${cur.i+1}">${Object.keys(S.w).length?'Đi tiếp':'Bắt đầu'} chặng ${cur.i+1}</a></div></section>
<section class="route" aria-label="Các chặng"><ol class="stops" style="height:${H}px;margin-block:0"><svg viewBox="0 0 100 ${H}" preserveAspectRatio="none" aria-hidden="true">${line('var(--road)',46)}${line('#ffc629',4,'stroke-dasharray="16 16"')}</svg>
<svg class="car" viewBox="0 0 44 64" style="inset:auto;height:64px;width:44px;left:${x(cur.i)}%;top:${ROW*cur.i+ROW/2}px" aria-hidden="true"><rect x="6" y="3" width="32" height="58" rx="11" fill="#d8402b"/><path d="M10 20q12-7 24 0l-3 9H13zM13 46h18l2 7q-11 4-22 0z" fill="#1c2125"/><rect x="13" y="30" width="18" height="15" rx="3" fill="#ec6550"/><path d="M10 6h6v4h-6zM28 6h6v4h-6z" fill="#fff3c4"/></svg>
${TOPICS.map(t=>`<li><a class="stop" href="#chang-${t.i+1}"><b>${t.i+1}</b><span>${t.vi}</span><small>${pct(t)?pct(t)+'% đã xong':t.en}</small><div class="bar"><i style="width:${pct(t)}%"></i></div></a></li>`).join('')}</ol></section>`};

/* ---- Trang chặng ---- */
const TAB=[['','Từ vựng'],['-ngu-phap','Ngữ pháp'],['-khau-am','Khẩu âm'],['-giao-tiep','Giao tiếp']];
const stop=(t,tab)=>{const n=t.i+1;let b='';
  if(tab===0)b=`<p class="mute">Phần tô vàng là âm nhấn. Bấm loa lần hai để nghe chậm.</p><ul class="words">${t.words.map(w=>`<li><div><strong>${w.en}</strong><span class="ipa">/${w.ipa}/</span></div>${sayBtn(w.en)}<div>${w.vi} <span class="mute sm">(${w.pos})</span>${w.syl?'<br>'+syl(w):''}<br><span class="mute sm">${w.tip}</span></div><button class="ex" data-say="${esc(w.ex)}"><em>${w.ex}</em><span class="mute">${w.exv}</span></button></li>`).join('')}</ul>
<div class="row"><button class="btn" data-game="nghia" data-scope="${t.i}">Luyện từ chặng này</button><button class="btn alt" data-game="chinhta" data-scope="${t.i}">Nghe và gõ</button></div>`;
  if(tab===1)b=`<h2>${t.g}</h2>${t.gram.map(g=>`<div class="gr"><h3>${g.f}</h3><p>${g.when}</p><button class="ex" data-say="${esc(g.ex)}"><em>${g.ex}</em><span class="mute">${g.vi}</span></button></div>`).join('')}
<div class="warn"><svg viewBox="0 0 52 52" aria-hidden="true"><path d="M26 2 50 26 26 50 2 26z" fill="#ffc629" stroke="#1c2125" stroke-width="2"/><path d="M26 14v15M26 35v3" stroke="#1c2125" stroke-width="5"/></svg><div><p><s>${t.bad[0]}</s></p><p><b>${t.bad[1]}</b></p><p class="mute">${t.bad[2]}</p></div></div>
<div class="row"><button class="btn" data-game="dien" data-scope="${t.i}">Điền ngữ pháp</button><button class="btn alt" data-game="xep" data-scope="${t.i}">Xếp câu</button></div>`;
  if(tab===2)b=`<h2>${t.sound[0]}</h2><p>${t.sound[1]}</p><button class="ex" data-say="${esc(t.sound[2])}"><em>${t.sound[2]}</em><span class="mute">Bấm để nghe câu luyện, bấm lại để nghe chậm</span></button>
<h2>Cặp âm dễ nhầm</h2>${t.pairs.map(p=>`<div class="pair"><button data-say="${esc(p.a)}">${p.a}<span class="ipa">/${p.ai}/</span></button><button data-say="${esc(p.b)}">${p.b}<span class="ipa">/${p.bi}/</span></button></div>`).join('')}
<div class="row"><button class="btn" data-game="capam" data-scope="${t.i}">Nghe phân biệt</button><button class="btn alt" data-game="trongam" data-scope="${t.i}">Tìm âm nhấn</button></div>`;
  if(tab===3)b=`<h2>Hội thoại</h2><ul class="talk">${t.talk.map(l=>`<li class="${l.who}"><div><em>${l.en}</em><span class="mute">${l.vi}</span></div>${sayBtn(l.en,'',l.who)}</li>`).join('')}</ul>
<div class="row"><button class="btn" data-role="A" data-t="${t.i}">Đóng vai A</button><button class="btn" data-role="B" data-t="${t.i}">Đóng vai B</button><button class="btn alt" data-game="dap" data-scope="${t.i}">Chọn câu đáp</button></div><p class="mute">Khi đóng vai, máy nói vai kia. Bạn nhìn nghĩa tiếng Việt rồi tự nói câu của mình.</p>`;
  app.innerHTML=`<div class="head"><div class="wrap"><a href="#duong">← Về đường</a><h1>Chặng ${n}. ${t.vi}</h1><p>${t.en}, đã xong ${pct(t)}%</p></div></div>
<nav class="tabs" aria-label="Nội dung chặng">${TAB.map((x,i)=>`<a href="#chang-${n}${x[0]}" ${i===tab?'aria-current="page"':''}>${x[1]}</a>`).join('')}</nav><section class="wrap">${b}</section>`};

/* ---- Trò luyện ---- */
const sg=p=>`<svg viewBox="0 0 104 104" aria-hidden="true"><rect x="19" y="19" width="66" height="66" rx="7" transform="rotate(45 52 52)" fill="#ffc629"/><rect x="23" y="23" width="58" height="58" rx="4" transform="rotate(45 52 52)" fill="none" stroke="#1c2125" stroke-width="2.500"/><g fill="none" stroke="#1c2125" stroke-width="5" stroke-linecap="round" stroke-linejoin="round">${p}</g></svg>`;
const tx=(s,z=30)=>`<text x="52" y="${52+z*.36}" text-anchor="middle" font-family="Overpass,sans-serif" font-weight="800" font-size="${z}" fill="#1c2125" stroke="none">${s}</text>`;
const GAMES={
nghia:['Chọn nghĩa','Nhìn từ, chọn nghĩa',tx('Aa',36)],
nghe:['Nghe chọn từ','Nghe rồi chọn từ đúng','<path d="M32 45v14h9l12 9V36L41 45zM62 45a10 10 0 0 1 0 14M69 38a20 20 0 0 1 0 28"/>'],
trongam:['Tìm âm nhấn','Chạm âm tiết đọc mạnh','<path d="M32 60h8M48 60h8M64 60h8M52 48V32M45 38l7-7 7 7"/>'],
capam:['Phân biệt cặp âm','ship hay sheep?','<path d="M52 72V54M52 54 36 38M52 54l16-16M36 48V38h10M68 48V38H58"/>'],
xep:['Xếp câu','Ghép từ thành câu đúng','<path d="M32 42h16M56 42h16M32 54h24M64 54h8M32 66h10M50 66h16"/>'],
dien:['Điền ngữ pháp','Có giải thích cách dùng',tx('a __ b',22)],
chinhta:['Nghe và gõ','Viết đúng chính tả','<path d="M34 70l4-14 26-26 10 10-26 26zM58 36l10 10"/>'],
dap:['Chọn câu đáp','Phản xạ giao tiếp','<path d="M30 36h30v18H44l-8 8v-8h-6zM66 48h8v16h-5v7l-7-7H52"/>']};
const near=(w,k)=>{const seen=new Set([w[k]]),out=[];for(const x of [...mix(TOPICS[w.t].words.filter(x=>x.pos===w.pos)),...mix(TOPICS[w.t].words),...mix(WORDS)]){if(!seen.has(x[k])){seen.add(x[k]);out.push(x)}if(out.length===3)break}return out};
/* Từ đến hạn trước, từ chưa học kế tiếp */
const rank=ws=>mix(ws).sort((a,b)=>pri(a)-pri(b)),pri=w=>{const x=S.w[w.id];return !x?1:x.due<=day()?0:2};
const card=w=>`<p><b>${w.en}</b> <span class="ipa">/${w.ipa}/</span> ${w.vi}. ${syl(w)}</p><p class="mute">${w.tip}. ${w.ex} (${w.exv})</p>`;
const MAKE={
nghia:ws=>rank(ws).slice(0,10).map(w=>({k:'pick',word:w,say:w.en,html:`<p class="big">${w.en}</p><p class="ipa">/${w.ipa}/</p>${sayBtn(w.en)}`,opts:[w,...near(w,'vi')].map(x=>x.vi),why:card(w)})),
nghe:ws=>rank(ws.filter(w=>w.en!=='son')).slice(0,10).map(w=>({k:'pick',word:w,auto:w.en,html:`${sayBtn(w.en,'xl')}<p>Bạn nghe thấy từ nào?</p>`,opts:[w,...near(w,'en')].map(x=>x.en),why:card(w)})),
chinhta:ws=>rank(ws).slice(0,10).map(w=>({k:'type',word:w,auto:w.en,html:`${sayBtn(w.en,'xl')}<p class="big">${w.vi}</p>`,ans:w.en,why:card(w)})),
trongam:ws=>rank(ws.filter(w=>w.syl)).slice(0,10).map(w=>({k:'stress',word:w,auto:w.en,html:`${sayBtn(w.en,'xl')}<p>Âm tiết nào đọc mạnh nhất?</p>`,why:card(w)})),
xep:ws=>rank(ws.filter(w=>w.ex.split(' ').length>3)).slice(0,8).map(w=>({k:'order',word:w,html:`<p>Xếp thành câu:</p><p class="big">${w.exv}</p>`,ans:w.ex,say:w.ex,why:`<p><b>${w.ex}</b></p><p class="mute">${w.exv}</p>`})),
capam:(ws,ts)=>mix(ts.flatMap(t=>t.pairs)).flatMap(p=>[p,p]).slice(0,10).map(p=>{const a=Math.random()<.5;return{k:'pick',auto:a?p.a:p.b,html:`${sayBtn(a?p.a:p.b,'xl')}<p>Bạn nghe thấy từ nào?</p>`,opts:a?[p.a,p.b]:[p.b,p.a],why:`<p>So sánh hai âm:</p><div class="pair"><button data-say="${p.a}">${p.a}<span class="ipa">/${p.ai}/</span></button><button data-say="${p.b}">${p.b}<span class="ipa">/${p.bi}/</span></button></div>`}}),
dien:(ws,ts)=>mix(ts.flatMap(t=>t.quiz)).sort((a,b)=>(S.g[a.id]?1:0)-(S.g[b.id]?1:0)).slice(0,10).map(q=>({k:'pick',g:q.id,html:`<p class="big">${esc(q.q)}</p>`,opts:q.o,say:q.q.replace('___',q.o[0]).replace(/\s*\([^)]*\)$/,''),why:`<p><b>${esc(q.q.replace('___',q.o[0]).replace(/\s*\([^)]*\)$/,''))}</b></p><p>${q.why}</p>`})),
dap:(ws,ts)=>mix(ts.flatMap(t=>t.reply)).slice(0,10).map(q=>({k:'pick',r:q.id,auto:q.q,html:`${sayBtn(q.q,'xl')}<p class="big">${q.q}</p><p>Bạn đáp thế nào?</p>`,opts:q.o,say:q.o[0],why:`<p>${q.why}</p>`}))};
const luyen=()=>{app.innerHTML=`<section class="wrap"><h1>Luyện tập</h1><label class="pick" for="scope">Luyện chặng nào<select id="scope"><option value="all">Cả 10 chặng</option>${TOPICS.map(t=>`<option value="${t.i}">Chặng ${t.i+1}. ${t.vi}</option>`).join('')}</select></label>
<div class="games">${Object.entries(GAMES).map(([k,g])=>`<button class="game" data-game="${k}">${sg(g[2])}<b>${g[0]}</b><small>${g[1]}</small></button>`).join('')}</div></section>`;
  const s=$('#scope');s.value=S.scope;s.onchange=()=>{S.scope=s.value;save()}};
let G=null;
const start=(kind,scope,list,back)=>{const ts=scope==='all'?TOPICS:[TOPICS[scope]];const qs=list||MAKE[kind](ts.flatMap(t=>t.words),ts);
  G={kind,scope,qs,i:0,right:0,miss:[],back:back||location.hash||'#luyen',review:!!list};ask()};
const quit=()=>{const b=G?.back||'#luyen';G=null;synth?.cancel();route(b)};
const ask=()=>{const q=G.qs[G.i];G.done=false;synth?.cancel();last='';
  let body='';
  if(q.k==='pick'){q.show=mix(q.opts);body=`<div class="opts">${q.show.map((o,i)=>`<button class="opt" data-i="${i}">${esc(o)}<span></span></button>`).join('')}</div>`}
  if(q.k==='stress')body=`<div class="toks">${q.word.syl.split('·').map(s=>`<button class="tok" data-st="${s===s.toUpperCase()?1:0}">${s.toLowerCase()}</button>`).join('')}</div>`;
  if(q.k==='order'){q.bank=mix(q.ans.split(' ').map((w,i)=>({w,i})));q.put=[];body=`<div class="toks slot" id="slot"></div><div class="toks" id="bank"></div><button class="btn" id="check">Kiểm tra</button>`}
  if(q.k==='type')body=`<form id="tf" class="opts" autocomplete="off"><input type="text" id="answer" aria-label="Gõ từ tiếng Anh" placeholder="Gõ từ tiếng Anh" autocapitalize="off" autocorrect="off" spellcheck="false"><button class="btn">Kiểm tra</button></form>`;
  app.innerHTML=`<section class="wrap play"><div class="prog"><button class="say" id="quit" aria-label="Thoát"><svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6 6 18"/></svg></button><div class="lane"><i style="width:${G.i/G.qs.length*100}%"></i></div><span>${G.i+1}/${G.qs.length}</span></div><div class="ask">${q.html}</div>${body}<div id="fb" aria-live="polite"></div></section>`;
  scrollTo(0,0);if(q.k==='order')drawOrder();if(q.k==='type'&&matchMedia('(hover:hover)').matches)$('#answer').focus();
  if(q.auto)say(q.auto,{btn:$('.ask .say')})};
const drawOrder=()=>{const q=G.qs[G.i],b=(x,f)=>`<button class="tok" data-${f}="${x.i}">${esc(x.w)}</button>`;$('#slot').innerHTML=q.put.map(x=>b(x,'out')).join('');$('#bank').innerHTML=q.bank.filter(x=>!q.put.includes(x)).map(x=>b(x,'in')).join('');$('#check').disabled=q.put.length<q.bank.length;$('#check').style.opacity=$('#check').disabled?.45:1};
const answer=ok=>{const q=G.qs[G.i];if(G.done)return;G.done=true;beep(ok);
  if(ok)G.right++;else G.miss.push(q);
  if(q.word)mark(q.word.id,ok);if(q.g){if(ok)S.g[q.g]=1;else delete S.g[q.g]}if(q.r&&ok)S.r[q.r]=1;count();save();
  app.querySelectorAll('.opt,.play>.toks .tok,#answer,#tf button').forEach(e=>e.disabled=true);$('#check')?.remove();$('#tf button')?.remove();
  $('#fb').innerHTML=`<div class="fb">${q.say?`<div class="row" style="flex-wrap:nowrap"><div style="flex:1;display:grid;gap:8px">${q.why}</div>${sayBtn(q.say)}</div>`:q.why}<button class="btn" id="next">${G.i+1<G.qs.length?'Tiếp':'Xem kết quả'}</button></div>`;
  $('#next').focus({preventScroll:true});$('#fb').scrollIntoView({block:'nearest'});if(q.say)setTimeout(()=>G?.done&&say(q.say),350)};
const next=()=>{if(++G.i<G.qs.length)return ask();synth?.cancel();const n=G.qs.length,m=G.miss;G.over=true;
  app.innerHTML=`<section class="wrap"><div class="ask"><h1>Đúng ${G.right} trên ${n} câu</h1><p>${m.length?'Các câu sai nằm ở dưới. Từ sai sẽ có trong mục Ôn ngay hôm nay.':'Không sai câu nào. Lịch ôn đã được dời xa hơn.'}</p></div>
<div class="row" style="justify-content:center">${m.length?'<button class="btn" id="redo">Làm lại câu sai</button>':''}${G.review?'':'<button class="btn '+(m.length?'alt':'')+'" id="again">Lượt mới</button>'}<button class="btn alt" id="quit">Xong</button></div>${m.length?`<div style="display:grid;gap:12px">${m.map(q=>`<div class="fb">${q.k==='pick'&&!q.word&&q.r?`<p><b>${q.auto}</b></p><p>${q.opts[0]}</p>`:''}${q.why}</div>`).join('')}</div>`:''}</section>`;scrollTo(0,0)};

/* ---- Đóng vai ---- */
const role=(t,me)=>{const back=`#chang-${t.i+1}-giao-tiep`;let i=0;G={back,role:true};
  const step=()=>{const l=t.talk[i],mine=l.who===me;
    app.innerHTML=`<section class="wrap play"><div class="prog"><button class="say" id="quit" aria-label="Thoát"><svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6 6 18"/></svg></button><div class="lane"><i style="width:${i/t.talk.length*100}%"></i></div><span>Vai ${me}</span></div>
<ul class="talk">${t.talk.slice(0,i).map(x=>`<li class="${x.who===me?'B':'A'}"><em>${x.en}</em>${sayBtn(x.en,'',x.who)}</li>`).join('')}<li class="${mine?'B':'A'}"><div>${mine?`<span class="mute">Đến lượt bạn nói:</span><em>${l.vi}</em><em id="mine" hidden style="margin-top:6px">${l.en}</em>`:`<em>${l.en}</em><span class="mute">${l.vi}</span>`}</div>${mine?'<span></span>':sayBtn(l.en,'',l.who)}</li></ul>
<div class="row">${mine?`<button class="btn alt" id="show">Xem câu mẫu</button>${Rec?'<button class="btn alt" id="mic">Nói</button>':''}`:''}<button class="btn" id="go">${i+1<t.talk.length?'Tiếp':'Xong hội thoại'}</button></div><p id="heard" aria-live="polite"></p></section>`;
    if(!mine)say(l.en,{who:l.who,btn:$('.talk li:last-child .say')});else synth?.cancel();
    $('#go').scrollIntoView({block:'nearest'});
    if(mine){$('#show').onclick=e=>{$('#mine').hidden=false;e.target.textContent='Nghe câu mẫu';say(l.en,{who:l.who})};if(Rec)$('#mic').onclick=e=>listen(l.en,e.target,$('#heard'))}
    $('#go').onclick=()=>{if(++i<t.talk.length)return step();S.talk[t.i]=1;count();save();toast('Đã xong hội thoại chặng '+(t.i+1)+'.');quit()}};
  step()};

/* ---- Ôn ---- */
const on=()=>{const d=dueList(),n=Object.keys(S.w).length,soon=Object.values(S.w).map(x=>x.due).filter(x=>x>day()).sort()[0];
  app.innerHTML=`<section class="wrap"><h1>${d.length?d.length+' từ cần ôn hôm nay':n?'Hôm nay đã ôn xong':'Chưa có từ để ôn'}</h1><p>${d.length?'Trả lời đúng thì từ quay lại sau 1, 3, 7, 14, 30 rồi 60 ngày. Trả lời sai thì ôn lại trong ngày.':n?'Lượt ôn kế tiếp: '+(soon?soon.split('-').reverse().join('/'):'hôm nay')+'.':'Luyện một chặng bất kỳ, từ đã gặp sẽ tự vào lịch ôn.'}</p>
<div class="row">${d.length?'<button class="btn" id="rev">Ôn ngay</button>':`<a class="btn" href="${n?'#luyen':'#chang-1'}">${n?'Luyện thêm':'Đến chặng 1'}</a>`}</div>${d.length?`<ul class="words">${d.slice(0,30).map(w=>`<li style="grid-template-columns:1fr 44px"><div><strong>${w.en}</strong><span class="ipa">/${w.ipa}/</span></div>${sayBtn(w.en)}<div>${w.vi}</div></li>`).join('')}</ul>${d.length>30?`<p class="mute">Và ${d.length-30} từ nữa.</p>`:''}`:''}</section>`;
  if(d.length)$('#rev').onclick=()=>{const ws=mix(d).slice(0,15);start('on','all',ws.map((w,i)=>MAKE[['nghia','nghe','chinhta'][w.en==='son'?0:i%3]]([w])[0]),'#on')}};

/* ---- Tôi ---- */
const toi=()=>{const known=WORDS.filter(w=>S.w[w.id]?.b>0).length,g=TOPICS.flatMap(t=>t.quiz).filter(q=>S.g[q.id]).length,seg=(k,o)=>`<div class="seg">${o.map(([v,l])=>`<button data-set="${k}" data-v="${v}" aria-pressed="${S[k]===v}">${l}</button>`).join('')}</div>`;
  app.innerHTML=`<section class="wrap"><h1>Tiến độ của bạn</h1><div class="nums"><div><b>${known}</b>trên ${WORDS.length} từ</div><div><b>${g}</b>trên 60 câu ngữ pháp</div><div><b>${Object.keys(S.talk).length}</b>trên 10 hội thoại</div></div>
<div style="display:grid;gap:8px"><h2>28 ngày gần đây</h2><div class="days">${Array.from({length:28},(_,i)=>{const n=S.days[day(i-27)]||0;return`<i class="${n>=20?'d2':n?'d1':''}" title="${day(i-27).split('-').reverse().join('/')}: ${+n} câu"></i>`}).join('')}</div><p class="mute sm">Màu đậm là ngày làm từ 20 câu.</p></div>
<div><h2>Cài đặt</h2><div class="set"><span>Tốc độ giọng đọc</span>${seg('rate',[[.6,'Chậm'],[.8,'Vừa'],[1,'Thường']])}</div><div class="set"><span>Âm báo đúng, sai</span>${seg('snd',[[true,'Bật'],[false,'Tắt']])}</div></div>
<div style="display:grid;gap:10px"><h2>Chuyển sang máy khác</h2><p>Tiến độ chỉ lưu trên trình duyệt này. Chép mã ở đây rồi dán vào máy kia.</p><textarea id="code" rows="3" aria-label="Mã tiến độ" spellcheck="false"></textarea><div class="row"><button class="btn" id="copy">Chép mã của tôi</button><button class="btn alt" id="paste">Nạp mã đã dán</button></div></div>
<div class="row"><button class="btn alt" id="wipe">Xóa tiến độ</button></div></section>`;
  $('#copy').onclick=async()=>{const c=btoa(JSON.stringify(S));$('#code').value=c;try{await navigator.clipboard.writeText(c);toast('Đã chép mã.')}catch(e){$('#code').select();toast('Hãy giữ vào ô mã để chép.')}};
  $('#paste').onclick=()=>{try{const o=JSON.parse(atob($('#code').value.trim()));if(!o.w||!o.days)throw 0;S=clean(o);save();toi();toast('Đã nạp tiến độ.')}catch(e){toast('Mã không đúng. Hãy chép lại toàn bộ mã.')}};
  $('#wipe').onclick=e=>{if(e.target.dataset.sure){S=blank();save();toi();toast('Đã xóa tiến độ.')}else{e.target.dataset.sure=1;e.target.textContent='Bấm lần nữa để xóa hết'}}};

/* ---- Điều hướng ---- */
const route=h=>{G=null;synth?.cancel();const go=typeof h==='string'?h:location.hash;if(go!==location.hash){location.hash=go;return}
  const m=/^#chang-(10|[1-9])(-[a-z-]+)?$/.exec(go);let cur='#duong';
  if(m){const k=TAB.findIndex(x=>x[0]===(m[2]||''));stop(TOPICS[m[1]-1],k<0?0:k)}
  else if(go==='#luyen'){cur=go;luyen()}else if(go==='#on'){cur=go;on()}else if(go==='#toi'){cur=go;toi()}else home();
  document.querySelectorAll('#dock a').forEach(a=>a.getAttribute('href')===cur?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'));
  chrome();scrollTo(0,0)};
addEventListener('hashchange',()=>route());
$('#dock').addEventListener('click',e=>{const a=e.target.closest('a');if(a&&a.getAttribute('href')===location.hash){e.preventDefault();route()}});
app.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset;
  if(d.say)return say(d.say,{btn:b,who:d.who});
  if(d.game)return start(d.game,d.scope??S.scope);
  if(d.role)return role(TOPICS[d.t],d.role);
  if(d.set){S[d.set]=d.set==='snd'?d.v==='true':+d.v;save();toi();return}
  if(b.id==='quit')return quit();if(b.id==='next')return next();if(b.id==='again')return start(G.kind,G.scope,null,G.back);
  if(b.id==='redo'){const g=G;return start(g.kind,g.scope,g.miss,g.back)}
  if(!G||G.done||G.over||G.role)return;const q=G.qs[G.i];
  if(d.i){const ok=q.show[d.i]===q.opts[0];app.querySelectorAll('.opt').forEach((o,i)=>{const r=q.show[i]===q.opts[0];if(r||o===b){o.classList.add(r?'ok':'no');o.lastChild.textContent=r?'✓':'✗'}});return answer(ok)}
  if(d.st){const ok=d.st==='1';app.querySelectorAll('[data-st]').forEach(o=>{if(o.dataset.st==='1'){o.classList.add('ok');o.append(' ✓')}else if(o===b){o.classList.add('no');o.append(' ✗')}});return answer(ok)}
  if(d.in){q.put.push(q.bank.find(x=>x.i==d.in));return drawOrder()}
  if(d.out){q.put=q.put.filter(x=>x.i!=d.out);return drawOrder()}
  if(b.id==='check'){const w=q.ans.split(' ');const ok=q.put.map(x=>x.w).join(' ')===q.ans;app.querySelectorAll('#slot .tok').forEach((t,i)=>t.classList.add(q.put[i].w===w[i]?'ok':'no'));return answer(ok)}});
app.addEventListener('submit',e=>{e.preventDefault();const v=$('#answer').value;if(!v.trim()||G?.done)return;const q=G.qs[G.i],ok=norm(v).join(' ')===norm(q.ans).join(' ');$('#answer').style.cssText=`background:var(--${ok?'ok':'no'});border-color:var(--${ok?'okl':'nol'})`;$('#answer').value+=ok?' ✓':' ✗';answer(ok)});
addEventListener('keydown',e=>{if(!G||G.over||G.role||e.ctrlKey||e.metaKey||e.altKey||e.target.id==='answer')return;if(/^[1-4]$/.test(e.key)&&!G.done)app.querySelectorAll('.opt,[data-st]')[e.key-1]?.click()});
route();
/* Bản trên GitHub Pages: cài được lên màn hình chính và học khi mất mạng */
if(location.hostname.endsWith('.github.io')){const l=document.createElement('link');l.rel='manifest';l.href='manifest.webmanifest';document.head.append(l);navigator.serviceWorker?.register('sw.js').catch(()=>{})}
}
