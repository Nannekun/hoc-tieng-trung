const $=s=>document.querySelector(s), app=$('#app');
const day=()=>Math.floor((Date.now()-new Date().getTimezoneOffset()*6e4)/864e5);
let S=JSON.parse(localStorage.getItem('zh')||'{"cards":{},"streak":0,"last":-1,"today":{"d":0,"n":0},"level":"all","exLv":"HSK1","exSize":"std","certs":{},"recentQ":{},"topicCards":{},"topicSents":{},"topicCerts":{}}');
if(!S.certs)S.certs={};if(!S.exSize)S.exSize='std';if(!S.recentQ)S.recentQ={};if(!S.topicCards)S.topicCards={};if(!S.topicSents)S.topicSents={};if(!S.topicCerts)S.topicCerts={};if(!S.ttsMode)S.ttsMode='auto';
const save=()=>{
 const k=(typeof AUTH!=='undefined'&&AUTH.user&&AUTH.user.uid)?('zh_u_'+AUTH.user.uid):'zh';
 localStorage.setItem(k,JSON.stringify(S));
 if(typeof window.syncProgressToCloud==='function')window.syncProgressToCloud();
};
const INT=[0,1,3,7,14,30,60];
const LEVEL_LIST=['HSK1','HSK2','HSK3','HSK4','HSK5'];
const LEVEL_META={
 HSK1:{label:'HSK 1',sub:'Nhập môn',color:'#0D9488',bg:'#CCFBF1',next:'HSK2'},
 HSK2:{label:'HSK 2',sub:'Sơ cấp',color:'#2563EB',bg:'#DBEAFE',next:'HSK3'},
 HSK3:{label:'HSK 3',sub:'Trung cấp 1',color:'#D97706',bg:'#FEF3C7',next:'HSK4'},
 HSK4:{label:'HSK 4',sub:'Trung cấp 2',color:'#DC2626',bg:'#FEE2E2',next:'HSK5'},
 HSK5:{label:'HSK 5',sub:'Cao cấp',color:'#7C3AED',bg:'#EDE9FE',next:null}
};

function getLvProg(lv){
 const meta=LEVEL_META[lv];let total=0,learned=0,mastered=0;
 for(let i=0;i<WORDS.length;i++){
  if(WORDS[i][3]===lv){total++;const c=S.cards[i];if(c){learned++;if(c.box>=4)mastered++}}
 }
 const pct=total?Math.round(learned/total*100):0,cert=S.certs[lv]||null;
 const isCompleted=!!(cert&&cert.passed&&learned===total&&total>0);
 let statusKey='idle',statusLabel='⚪ Chưa bắt đầu',statusColor='#64748B',statusBg='#F1F5F9';
 if(isCompleted){statusKey='completed';statusLabel=`🏅 ĐÃ HOÀN THÀNH (${cert.score}/100)`;statusColor='#059669';statusBg='#D1FAE5'}
 else if(cert&&cert.passed){statusKey='certified';statusLabel=`🎖️ Đã đậu Test (${cert.score}/100)`;statusColor='#0D9488';statusBg='#CCFBF1'}
 else if(learned===total&&total>0){statusKey='ready_test';statusLabel='🎓 Chờ Test chốt bậc';statusColor='#B45309';statusBg='#FEF3C7'}
 else if(learned>0){statusKey='learning';statusLabel=`📘 Đang học (${pct}%)`;statusColor='#2563EB';statusBg='#DBEAFE'}
 return{lv,meta,total,learned,mastered,pct,cert,isCompleted,statusKey,statusLabel,statusColor,statusBg};
}

const filt=()=>WORDS.map((w,i)=>[w,i]).filter(([w])=>S.level==='all'||w[3]===S.level);
let _zhVoice=null,_ttsTimer=null;
function _pickZhVoice(){
 try{
  if(typeof speechSynthesis==='undefined')return null;
  const vs=speechSynthesis.getVoices()||[];
  const zh=vs.filter(v=>v&&/^zh/i.test((v.lang||'').trim()));
  if(!zh.length){_zhVoice=null;return null}
  const rank=v=>{const l=(v.lang||'').toLowerCase().replace('_','-');return l==='zh-cn'?100:l.startsWith('zh-cn')||l==='zh-hans'?90:l==='zh-tw'?70:l==='zh-hk'?60:40};
  zh.sort((a,b)=>rank(b)-rank(a));
  _zhVoice=zh[0];
  return _zhVoice;
 }catch(e){return null}
}
try{
 if(typeof speechSynthesis!=='undefined'){
  _pickZhVoice();
  speechSynthesis.onvoiceschanged=_pickZhVoice;
 }
}catch(e){}
function _getAudioEl(){
 if(!window._zhAudio){window._zhAudio=new Audio();window._zhAudio.preload='none'}
 return window._zhAudio;
}
function _unlockAudio(){
 if(window._audioUnlocked)return;
 window._audioUnlocked=true;
 try{
  const a=_getAudioEl();
  a.muted=true;
  const p=a.play();
  if(p&&p.catch)p.catch(()=>{});
  a.pause();a.muted=false;
 }catch(e){}
 try{if(typeof speechSynthesis!=='undefined')_pickZhVoice()}catch(e){}
}
document.addEventListener('touchstart',_unlockAudio,{once:true,passive:true});
document.addEventListener('click',_unlockAudio,{once:true,passive:true});
function _playOnlineZh(text,rate=0.85){
 try{
  const chunk=text.length>180?text.slice(0,180):text;
  const a=_getAudioEl();
  a.pause();
  a.src='https://translate.google.com/translate_tts?ie=UTF-8&tl=zh-CN&client=tw-ob&q='+encodeURIComponent(chunk);
  a.playbackRate=Math.max(0.6,Math.min(1.3,rate||0.85));
  a.volume=1;
  const p=a.play();
  if(p&&p.catch)p.catch(()=>{});
 }catch(e){}
}
function speak(t,rate=0.85){
 const clean=String(t||'').replace(/_+/g,' ').replace(/\s+/g,' ').trim();
 if(!clean)return;
 if(_ttsTimer){clearTimeout(_ttsTimer);_ttsTimer=null}
 try{if(window._zhAudio)window._zhAudio.pause()}catch(e){}
 if(S.ttsMode==='online'){_playOnlineZh(clean,rate);return}
 if(typeof speechSynthesis==='undefined'){_playOnlineZh(clean,rate);return}
 const vs=speechSynthesis.getVoices()||[];
 const v=_pickZhVoice();
 if(S.ttsMode==='auto'&&vs.length>0&&!v){_playOnlineZh(clean,rate);return}
 const doSpeak=()=>{
  try{
   const u=new SpeechSynthesisUtterance(clean);
   window._zhUtt=u;
   u.lang=v?v.lang:'zh-CN';
   if(v)u.voice=v;
   u.rate=Math.max(0.5,Math.min(1.4,rate));
   u.volume=1;
   u.onerror=()=>{if(S.ttsMode!=='local')_playOnlineZh(clean,rate)};
   try{speechSynthesis.resume()}catch(e){}
   speechSynthesis.speak(u);
  }catch(e){if(S.ttsMode!=='local')_playOnlineZh(clean,rate)}
 };
 try{
  if(speechSynthesis.speaking||speechSynthesis.pending){
   speechSynthesis.cancel();
   _ttsTimer=setTimeout(doSpeak,60);
  }else{
   doSpeak();
  }
 }catch(e){if(S.ttsMode!=='local')_playOnlineZh(clean,rate)}
}
function testAudioModal(){
 const modes=['auto','online','local'];
 const labels={auto:'Tự động (Ưu tiên máy, tự chuyển Online)',online:'Giọng Online (Google TTS)',local:'Giọng máy (Safari Offline)'};
 const vs=(typeof speechSynthesis!=='undefined'&&speechSynthesis.getVoices())||[];
 const zhCnt=vs.filter(v=>v&&/^zh/i.test(v.lang||'')).length;
 const idx=(modes.indexOf(S.ttsMode)+1)%modes.length;
 S.ttsMode=modes[idx];save();
 speak('你好，发音正常',0.85);
 const info=$('#audioToast');
 if(info)info.remove();
 const div=document.createElement('div');
 div.id='audioToast';
 div.style.cssText='position:fixed;top:64px;left:12px;right:12px;z-index:99;background:#0F172A;color:#fff;padding:12px 14px;border-radius:14px;font-size:13px;line-height:1.45;box-shadow:0 8px 24px rgba(0,0,0,.28)';
 div.innerHTML=`<b>🔊 Chế độ phát âm: ${labels[S.ttsMode]}</b><br><small style="color:#CBD5E1">Giọng tiếng Trung trên Safari: ${zhCnt}${_zhVoice?' ('+_zhVoice.name+')':''}. Nếu iPhone không có tiếng, hãy gạt mở chuông bên hông máy hoặc dùng chế độ Giọng Online.</small>`;
 document.body.appendChild(div);
 setTimeout(()=>{if(div.parentNode)div.remove()},4500);
}
function touch(){const d=day();if(S.today.d!==d)S.today={d,n:0};S.today.n++;
 if(S.last!==d){S.streak=S.last===d-1?S.streak+1:1;S.last=d}save();head()}
function head(){
 $('#streak').textContent='🔥 '+(S.last>=day()-1?S.streak:0);
 const cnt=LEVEL_LIST.filter(l=>S.certs[l]&&S.certs[l].passed).length;
 $('#certs').textContent='🏅 '+cnt+'/5';
}
function setTab(t){
 if(typeof stopMedia==='function')stopMedia();
 app.classList.toggle('wide',t==='admin');
 document.querySelectorAll('nav button').forEach(x=>x.classList.toggle('on',x.dataset.t===t));
 if(tabs[t])tabs[t]();
}
function goStudyLevel(lv){S.level=lv;save();setTab('learn')}
function goGradExam(lv,mode='grad'){S.exLv=lv;save();if(typeof start==='function'){document.querySelectorAll('nav button').forEach(x=>x.classList.toggle('on',x.dataset.t==='exam'));start(lv,mode)}else setTab('exam')}

function nextCard(){const d=day(),L=filt();
 const due=L.filter(([w,i])=>S.cards[i]&&S.cards[i].due<=d).sort((a,b)=>S.cards[a[1]].due-S.cards[b[1]].due);
 if(due.length)return{i:due[0][1],due:due.length};
 const nw=L.find(([w,i])=>!S.cards[i]);return nw?{i:nw[1],isNew:1,due:0}:null}

function learn(){
 const c=nextCard(),d=day(),todayN=S.today.d===d?S.today.n:0;
 const lvChips=`<div class="lv-scroll">
  <button class="lv-chip" data-lv="all" style="${S.level==='all'?'background:#1E293B;border-color:#1E293B;color:#fff':''}">Tất cả</button>
  ${LEVEL_LIST.map(l=>{const m=LEVEL_META[l],on=S.level===l,ok=S.certs[l]&&S.certs[l].passed;
   return `<button class="lv-chip" data-lv="${l}" style="${on?`background:${m.color};border-color:${m.color};color:#fff`:''}">${ok?'🏅 ':''}${m.label}</button>`}).join('')}
 </div>`;
 const lvProg=S.level!=='all'?getLvProg(S.level):null;
 const allLearned=Object.keys(S.cards).length,allPct=Math.round(allLearned/WORDS.length*100),certsCnt=LEVEL_LIST.filter(l=>S.certs[l]&&S.certs[l].passed).length;
 const progHtml=lvProg
  ?`<div class="prog-card" style="border-left-color:${lvProg.meta.color}">
     <div class="prog-top"><span>${lvProg.meta.label} · <small>${lvProg.meta.sub}</small></span><span class="st-badge" style="background:${lvProg.statusBg};color:${lvProg.statusColor}">${lvProg.statusLabel}</span></div>
     <div class="bar"><div class="fill" style="width:${lvProg.pct}%;background:${lvProg.meta.color}"></div></div>
     <div class="prog-foot"><span>Đã học ${lvProg.learned}/${lvProg.total} từ (${lvProg.pct}%)</span><span>Thuộc: ${lvProg.mastered}</span></div>
    </div>`
  :`<div class="prog-card"><div class="prog-top"><span>Toàn bộ lộ trình HSK 1–5</span><span class="st-badge" style="background:#FEF3C7;color:#92400E">🏅 ${certsCnt}/5 bậc</span></div>
     <div class="bar"><div class="fill" style="width:${allPct}%;background:#B91C1C"></div></div>
     <div class="prog-foot"><span>Đã học ${allLearned}/${WORDS.length} từ (${allPct}%)</span><span>Hôm nay: ${todayN} lượt</span></div></div>`;
 const bindChips=()=>document.querySelectorAll('[data-lv]').forEach(b=>b.onclick=()=>{S.level=b.dataset.lv;save();learn()});

 if(!c){
  const readyGrad=lvProg&&lvProg.pct===100&&!(lvProg.cert&&lvProg.cert.passed);
  const certDone=lvProg&&lvProg.cert&&lvProg.cert.passed,nextLv=lvProg?lvProg.meta.next:null;
  app.innerHTML=lvChips+progHtml+`<div class="card" style="border:1.5px solid ${readyGrad?'#F59E0B':certDone?'#10B981':'#E2E8F0'}">
   <div style="font-size:48px">${readyGrad?'🎓':certDone?'🏅':'🎉'}</div>
   <div class="vi">${readyGrad?`Bạn đã học xong 100% từ ${lvProg.meta.label}!`:certDone?`Chúc mừng! Bạn đã chinh phục ${lvProg.meta.label}`:'Đã ôn xong hôm nay!'}</div>
   <small>${readyGrad?'Hãy làm Bài Test Tổng Kết 4 kỹ năng (cần ≥ 70/100) để nhận chứng nhận hoàn thành bậc.':certDone?`Điểm tổng kết cao nhất: ${lvProg.cert.score}/100.`:'Quay lại vào ngày mai hoặc chuyển qua mục Thi HSK luyện đề.'}</small>
   ${readyGrad?`<button class="btn" id="goGrad" style="background:#D97706">🎓 Làm Bài Test Chốt Bậc ${lvProg.meta.label} →</button>`:''}
   ${certDone&&nextLv?`<button class="btn" id="goNext" style="background:${LEVEL_META[nextLv].color}">🚀 Học tiếp ${LEVEL_META[nextLv].label} →</button>`:''}
  </div>`;
  bindChips();
  if($('#goGrad'))$('#goGrad').onclick=()=>goGradExam(lvProg.lv,'grad');
  if($('#goNext'))$('#goNext').onclick=()=>goStudyLevel(nextLv);
  return;
 }

 const w=WORDS[c.i],m=LEVEL_META[w[3]]||LEVEL_META.HSK2,box=S.cards[c.i]?S.cards[c.i].box:0;let shown=false;
 const draw=()=>{
  app.innerHTML=lvChips+progHtml+
  (lvProg&&lvProg.pct===100&&!(lvProg.cert&&lvProg.cert.passed)?`<div class="grad-banner" id="gb">🎓 Đã học đủ 100% từ ${lvProg.meta.label}! Bấm vào đây để làm Bài Test Tổng Kết →</div>`:'')+
  `<div class="prog-foot" style="margin:0 0 8px"><span>${c.isNew?'✨ Từ mới':'🔁 Cần ôn: '+c.due} · Hôm nay: ${todayN}</span><span>Cấp độ: ${box}/6</span></div>
  <div class="card" id="c" style="justify-content:space-between">
   <div class="card-top"><span class="st-badge" style="background:${m.bg};color:${m.color}">${m.label}</span>
    <div class="dots">${[0,1,2,3,4,5].map(x=>`<span class="dot" style="${x<box?`background:${box>=4?'#10B981':m.color}`:''}"></span>`).join('')}</div>
   </div>
   <div style="padding:18px 0;display:flex;flex-direction:column;gap:10px">
    <div class="hz">${w[0]}</div>
    ${shown?`<div class="py-pill">${w[1]}</div><div class="vi">${w[2]}</div>`:'<small>Chạm vào thẻ để lật xem pinyin & nghĩa</small>'}
   </div><div></div>
  </div>
  <div class="row"><button class="btn" id="sp" style="background:#334155;color:#fff">🔊 Nghe chuẩn</button><button class="btn" id="sp2" style="background:#64748B;color:#fff">🐢 Nghe chậm</button></div>
  ${shown?`<div class="row"><button class="btn b0" data-r="0">Quên</button><button class="btn b1" data-r="1">Khó</button><button class="btn b2" data-r="2">Nhớ</button></div>`:''}`;
  bindChips();
  if($('#gb'))$('#gb').onclick=()=>goGradExam(lvProg.lv,'grad');
  $('#sp').onclick=()=>speak(w[0]);$('#sp2').onclick=()=>speak(w[0],.6);
  $('#c').onclick=()=>{if(!shown){shown=true;speak(w[0]);draw()}};
  document.querySelectorAll('[data-r]').forEach(b=>b.onclick=()=>{const r=+b.dataset.r,k=S.cards[c.i]||{box:0};
   k.box=r===0?0:r===1?Math.max(1,k.box):Math.min(6,k.box+1);if(r===2&&k.box===0)k.box=1;
   k.due=day()+(r===0?0:INT[k.box]);S.cards[c.i]=k;touch();learn()});
 };
 draw();setTimeout(()=>speak(w[0]),150);
}

function quiz(){const L=filt();if(L.length<4)return;
 const md=S.qzMode||'all',w=L[Math.floor(Math.random()*L.length)][0],qt=md==='all'?['py','vi','hz'][Math.floor(Math.random()*3)]:md;
 const opts=[w],okO=o=>opts.every(x=>x[0]!==o[0]&&x[1]!==o[1]&&x[2]!==o[2]);
 if(qt==='py'){const c0=(w[1][0]||'').toLowerCase();for(let t=0;t<40&&opts.length<4;t++){const o=L[Math.floor(Math.random()*L.length)][0];if(okO(o)&&(o[0].length===w[0].length||(o[1][0]||'').toLowerCase()===c0))opts.push(o)}}
 for(let t=0;t<100&&opts.length<4;t++){const o=L[Math.floor(Math.random()*L.length)][0];if(okO(o))opts.push(o)}
 opts.sort(()=>Math.random()-.5);
 const ms=[['all','Tất cả'],['py','Chọn Pinyin'],['vi','Chọn Nghĩa'],['hz','Chọn Chữ Hán']],m=LEVEL_META[w[3]]||LEVEL_META.HSK2,LTRS=['A','B','C','D'];
 const chips=`<div class="row" style="flex-wrap:wrap;margin-bottom:10px">${ms.map(([k,lb])=>`<button class="btn qm" data-m="${k}" style="width:auto;flex:1;padding:7px 8px;margin:0;font-size:12px;border-radius:999px;background:${md===k?'#B91C1C':'#fff'};border:1px solid ${md===k?'#B91C1C':'#E2E8F0'};color:${md===k?'#fff':'#475569'}">${lb}</button>`).join('')}</div>`;
 const hint=qt==='py'?'Chọn cách đọc Pinyin đúng':qt==='vi'?'Chọn nghĩa tiếng Việt đúng':'Chọn chữ Hán đúng';
 app.innerHTML=chips+`<div class="card" id="qc" style="min-height:190px"><span class="st-badge" style="position:absolute;top:14px;left:14px;background:${m.bg};color:${m.color}">${m.label}</span>
  <div class="${qt==='hz'?'vi':'hz'}" style="${qt==='hz'?'font-size:25px':''};margin-top:8px">${qt==='hz'?w[2]:w[0]}</div><small>${hint}</small></div>`+
 opts.map((o,i)=>`<button class="btn opt" data-i="${i}"><span class="okey">${LTRS[i]}</span><span>${qt==='py'?o[1]:qt==='vi'?o[2]:o[0]}</span></button>`).join('')+'<div id="nx"></div>';
 document.querySelectorAll('.qm').forEach(b=>b.onclick=()=>{S.qzMode=b.dataset.m;save();quiz()});
 document.querySelectorAll('.opt').forEach(b=>b.onclick=()=>{
  document.querySelectorAll('.opt').forEach((x,i)=>{x.disabled=true;const o=opts[i];if(o===w)x.classList.add('ok');
   const sp=x.querySelectorAll('span')[1];if(qt==='py')sp.textContent=o[1]+' ('+o[0]+')';else if(qt==='hz')sp.textContent=o[0]+' · '+o[1]});
  if(opts[b.dataset.i]!==w)b.classList.add('bad');else touch();
  $('#qc').innerHTML=`<span class="st-badge" style="position:absolute;top:14px;left:14px;background:${m.bg};color:${m.color}">${m.label}</span><div class="hz" style="margin-top:8px">${w[0]}</div><div class="py-pill">${w[1]}</div><div class="vi">${w[2]}</div>`;
  speak(w[0]);$('#nx').innerHTML=`<div class="row" style="margin-top:12px"><button class="btn" style="background:#334155;color:#fff">🔊 Nghe</button><button class="btn" style="background:#64748B;color:#fff">🐢 Chậm</button><button class="btn" style="background:#B91C1C;color:#fff">Tiếp →</button></div>`;
  const bs=$('#nx').querySelectorAll('button');bs[0].onclick=()=>speak(w[0]);bs[1].onclick=()=>speak(w[0],0.6);bs[2].onclick=quiz})}

function stats(){
 const roadmap=LEVEL_LIST.map(getLvProg),todayN=S.today.d===day()?S.today.n:0,totalLearned=Object.keys(S.cards).length,certsCnt=roadmap.filter(r=>r.cert&&r.cert.passed).length;
 const isApp=window.navigator.standalone||window.matchMedia('(display-mode: standalone)').matches;
 const pwaBox=isApp
  ?`<div class="banner-pwa"><b>📲 Chế độ App độc lập</b><br>✅ Đang chạy toàn màn hình như ứng dụng riêng trên iPhone (Offline sẵn sàng).</div>`
  :`<div class="banner-pwa"><b>📲 Cài ra Màn hình chính iPhone</b><br>Mở bằng <b>Safari</b> → <b>Chia sẻ</b> → <b>Thêm vào Màn hình chính</b> để chạy toàn màn hình & offline.</div>`;
 app.innerHTML=`<div class="stat">
  <div><b>🔥 ${S.streak}</b><small>Ngày liên tiếp</small></div><div><b>⚡ ${todayN}</b><small>Lượt hôm nay</small></div>
  <div><b>${totalLearned}/${WORDS.length}</b><small>Tổng từ đã học</small></div><div><b>🏅 ${certsCnt}/5</b><small>Bậc đã hoàn thành</small></div>
 </div>
 <p style="font-weight:800;margin:18px 0 4px">🗺️ Lộ trình chinh phục 5 cấp bậc HSK</p>
 <small style="display:block;margin-bottom:10px">Học hết từ vựng từng bậc và đậu Bài Test Tổng Kết (≥ 70/100) để nhận huy hiệu hoàn thành.</small>
 ${roadmap.map(p=>{const done=p.isCompleted||(p.cert&&p.cert.passed);return`<div class="lv-card ${p.isCompleted?'done':''}" style="border-color:${p.isCompleted?'#10B981':done?'#0D9488':'#E2E8F0'}">
  <div class="prog-top"><span><span class="st-badge" style="background:${p.meta.color};color:#fff">${p.meta.label}</span> <small>${p.meta.sub}</small></span>
   <span class="st-badge" style="background:${p.statusBg};color:${p.statusColor}">${p.statusLabel}</span></div>
  <div class="bar"><div class="fill" style="width:${p.pct}%;background:${p.isCompleted?'#10B981':p.meta.color}"></div></div>
  <div class="prog-foot"><span>Từ vựng: ${p.learned}/${p.total} (${p.pct}%)</span><span>Thuộc: ${p.mastered}${p.cert?' · Test: '+p.cert.score+'/100':''}</span></div>
  <div class="row"><button class="btn st-study" data-l="${p.lv}" style="background:${p.meta.bg};color:${p.meta.color};padding:10px">📖 Học từ</button>
   <button class="btn st-test" data-l="${p.lv}" style="background:${p.statusKey==='ready_test'?'#D97706':done?'#059669':'#1E293B'};color:#fff;padding:10px">${done?'🔄 Thi nâng điểm':'🎓 Test chốt bậc'}</button></div>
 </div>`}).join('')}
 <p style="font-weight:800;margin:18px 0 4px">🏭 Tiến độ ${TOPICS.length} Chủ đề Thực tế</p>
 <small style="display:block;margin-bottom:10px">Đi học, đi làm, cơ khí, điện và tự động hóa nhà xưởng.</small>
 <div class="lv-card" style="display:flex;flex-direction:column;gap:10px">
  ${TOPICS.map(t=>{const wD=t.words.filter((_,i)=>S.topicCards[`${t.id}:${i}`]).length,sD=t.sents.filter((_,i)=>S.topicSents[`${t.id}:${i}`]).length,pc=Math.round((wD+sD)/(t.words.length+t.sents.length)*100),c=S.topicCerts[t.id];
   return`<div class="trow-st" style="display:flex;align-items:center;gap:10px;cursor:pointer">
    <span style="font-size:20px">${t.icon}</span>
    <span style="flex:1"><b style="font-size:13px">${t.title}</b><br><small>${wD}/${t.words.length} từ · ${sD}/${t.sents.length} câu</small></span>
    <span class="st-badge" style="background:${c&&c.passed?'#D1FAE5':t.bg};color:${c&&c.passed?'#059669':t.color}">${c&&c.passed?`🏅 ${c.score}/100`:`${pc}%`}</span>
   </div>`}).join('')}
 </div>
 ${pwaBox}<button class="btn" id="rs" style="background:#94A3B8">Xóa toàn bộ tiến độ</button>`;
 document.querySelectorAll('.trow-st').forEach(el=>el.onclick=()=>setTab('topics'));
 document.querySelectorAll('.st-study').forEach(b=>b.onclick=()=>goStudyLevel(b.dataset.l));
 document.querySelectorAll('.st-test').forEach(b=>b.onclick=()=>goGradExam(b.dataset.l,'grad'));
 $('#rs').onclick=()=>{if(confirm('Xóa toàn bộ tiến độ học, chứng nhận bậc, chủ đề và lịch sử thi?')){S.cards={};S.exams=[];S.certs={};S.topicCards={};S.topicSents={};S.topicCerts={};S.streak=0;S.last=-1;save();head();stats()}};
}

const tabs={learn,topics,quiz,exam,stats,admin};
document.querySelectorAll('nav button').forEach(b=>b.onclick=()=>setTab(b.dataset.t));
if($('#audioBtn'))$('#audioBtn').onclick=testAudioModal;
head();
if(typeof initAuthSystem==='function'){initAuthSystem()}else{learn()}
if('serviceWorker' in navigator)navigator.serviceWorker.register('sw.js');
