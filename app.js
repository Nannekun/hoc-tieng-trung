const $=s=>document.querySelector(s), app=$('#app');
const day=()=>Math.floor((Date.now()-new Date().getTimezoneOffset()*6e4)/864e5);
let S=JSON.parse(localStorage.getItem('zh')||'{"cards":{},"streak":0,"last":-1,"today":{"d":0,"n":0},"level":"all"}');
const save=()=>localStorage.setItem('zh',JSON.stringify(S));
const INT=[0,1,3,7,14,30,60]; // ngày giữa các lần ôn (Leitner)
const filt=()=>WORDS.map((w,i)=>[w,i]).filter(([w])=>S.level==='all'||w[3]===S.level);
function speak(t,rate=0.85){try{speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(t);u.lang='zh-CN';u.rate=rate;speechSynthesis.speak(u)}catch(e){}}
function touch(){const d=day();if(S.today.d!==d)S.today={d,n:0};S.today.n++;
 if(S.last!==d){S.streak=S.last===d-1?S.streak+1:1;S.last=d}save();head()}
function head(){$('#streak').textContent='🔥 '+(S.last>=day()-1?S.streak:0)}
function nextCard(){const d=day(),L=filt();
 const due=L.filter(([w,i])=>S.cards[i]&&S.cards[i].due<=d).sort((a,b)=>S.cards[a[1]].due-S.cards[b[1]].due);
 if(due.length)return{i:due[0][1],due:due.length};
 const nw=L.find(([w,i])=>!S.cards[i]);return nw?{i:nw[1],isNew:1,due:0}:null}
function learn(){const c=nextCard();
 if(!c){app.innerHTML='<div class="card"><div class="vi">🎉 Đã ôn xong hôm nay!</div><small>Quay lại vào ngày mai hoặc qua mục Thi HSK luyện đề.</small></div>';return}
 const w=WORDS[c.i];let shown=false;
 const draw=()=>{app.innerHTML=`<small>${c.isNew?'Từ mới':'Cần ôn: '+c.due} · hôm nay: ${S.today.d===day()?S.today.n:0}</small>
 <div class="card" id="c"><div class="hz">${w[0]}</div>
 ${shown?`<div class="py">${w[1]}</div><div class="vi">${w[2]}</div>`:'<small>Chạm để xem đáp án</small>'}</div>
 <button class="btn" id="sp" style="background:#555">🔊 Nghe</button>
 ${shown?`<div class="row"><button class="btn b0" data-r="0">Quên</button><button class="btn b1" data-r="1">Khó</button><button class="btn b2" data-r="2">Nhớ</button></div>`:''}`;
 $('#sp').onclick=()=>speak(w[0]);
 $('#c').onclick=()=>{if(!shown){shown=true;speak(w[0]);draw()}};
 document.querySelectorAll('[data-r]').forEach(b=>b.onclick=()=>{const r=+b.dataset.r,k=S.cards[c.i]||{box:0};
  k.box=r===0?0:r===1?Math.max(1,k.box):Math.min(6,k.box+1);if(r===2&&k.box===0)k.box=1;
  k.due=day()+(r===0?0:INT[k.box]);S.cards[c.i]=k;touch();learn()});};
 draw();setTimeout(()=>speak(w[0]),150)}
function quiz(){const L=filt();if(L.length<4)return;
 const md=S.qzMode||'all',w=L[Math.floor(Math.random()*L.length)][0],qt=md==='all'?['py','vi','hz'][Math.floor(Math.random()*3)]:md;
 const opts=[w],okO=o=>opts.every(x=>x[0]!==o[0]&&x[1]!==o[1]&&x[2]!==o[2]);
 if(qt==='py'){const c0=(w[1][0]||'').toLowerCase();for(let t=0;t<40&&opts.length<4;t++){const o=L[Math.floor(Math.random()*L.length)][0];if(okO(o)&&(o[0].length===w[0].length||(o[1][0]||'').toLowerCase()===c0))opts.push(o)}}
 for(let t=0;t<100&&opts.length<4;t++){const o=L[Math.floor(Math.random()*L.length)][0];if(okO(o))opts.push(o)}
 opts.sort(()=>Math.random()-.5);
 const ms=[['all','Tất cả'],['py','Chọn Pinyin'],['vi','Chọn Nghĩa'],['hz','Chọn Chữ Hán']];
 const chips=`<div class="row" style="flex-wrap:wrap;margin-bottom:10px">${ms.map(([k,lb])=>`<button class="btn qm" data-m="${k}" style="width:auto;flex:1;padding:7px 8px;margin:0;font-size:12px;border-radius:999px;background:${md===k?'#c81e28':'#e6dfd5'};color:${md===k?'#fff':'#333'}">${lb}</button>`).join('')}</div>`;
 const hint=qt==='py'?'Chọn cách đọc Pinyin đúng':qt==='vi'?'Chọn nghĩa đúng':'Chọn chữ Hán đúng';
 app.innerHTML=chips+`<div class="card" id="qc"><div class="${qt==='hz'?'vi':'hz'}" style="${qt==='hz'?'font-size:28px':''}">${qt==='hz'?w[2]:w[0]}</div><small>${hint}</small></div>`+
 opts.map((o,i)=>`<button class="btn opt" data-i="${i}">${qt==='py'?o[1]:qt==='vi'?o[2]:o[0]}</button>`).join('')+'<div id="nx"></div>';
 document.querySelectorAll('.qm').forEach(b=>b.onclick=()=>{S.qzMode=b.dataset.m;save();quiz()});
 document.querySelectorAll('.opt').forEach(b=>b.onclick=()=>{
  document.querySelectorAll('.opt').forEach((x,i)=>{x.disabled=true;const o=opts[i];if(o===w)x.classList.add('ok');
   if(qt==='py')x.textContent=o[1]+' ('+o[0]+')';else if(qt==='hz')x.textContent=o[0]+' · '+o[1]});
  if(opts[b.dataset.i]!==w)b.classList.add('bad');else touch();
  $('#qc').innerHTML=`<div class="hz">${w[0]}</div><div class="py">${w[1]}</div><div class="vi">${w[2]}</div>`;
  speak(w[0]);$('#nx').innerHTML=`<div class="row"><button class="btn" style="background:#555">🔊 Nghe</button><button class="btn" style="background:#777">🐢 Chậm</button><button class="btn" style="background:#c81e28;color:#fff">Tiếp →</button></div>`;
  const bs=$('#nx').querySelectorAll('button');bs[0].onclick=()=>speak(w[0]);bs[1].onclick=()=>speak(w[0],0.6);bs[2].onclick=quiz})}
function stats(){const L=filt(),learned=L.filter(([w,i])=>S.cards[i]).length,mast=L.filter(([w,i])=>S.cards[i]&&S.cards[i].box>=4).length;
 const ex=S.exams||[],lastEx=ex.length?ex[ex.length-1]:null;
 const bestPct=ex.length?Math.max(...ex.map(x=>Math.round(x.score/(x.max||100)*100))):0;
 const isApp=window.navigator.standalone||window.matchMedia('(display-mode: standalone)').matches;
 const pwaBox=isApp
  ?`<div class="banner-pwa"><b>📲 Chế độ App độc lập</b><br>✅ Đang chạy toàn màn hình như ứng dụng cài đặt sẵn trên iPhone (Offline sẵn sàng).</div>`
  :`<div class="banner-pwa"><b>📲 Dùng như App cài thẳng trên iPhone (không qua trình duyệt)</b><br>1. Mở link này bằng <b>Safari</b>.<br>2. Bấm nút <b>Chia sẻ</b> (hình vuông mũi tên lên).<br>3. Chọn <b>Thêm vào Màn hình chính</b> → mở từ icon ngoài màn hình chính để chạy toàn màn hình, không còn thanh trình duyệt.</div>`;
 app.innerHTML=`<div class="stat"><div><b>${S.streak}</b>ngày liên tiếp</div><div><b>${S.today.d===day()?S.today.n:0}</b>lượt hôm nay</div>
 <div><b>${learned}/${L.length}</b>từ đã học</div><div><b>${mast}</b>từ đã thuộc</div>
 <div><b>${ex.length}</b>đề đã làm</div><div><b>${lastEx?lastEx.score+'/'+(lastEx.max||100):'--'}</b>gần nhất (cao: ${bestPct}%)</div></div>
 <p>Cấp độ ôn từ: <select id="lv"><option value="all">Tất cả (HSK 2-4)</option><option value="HSK2">HSK 2</option><option value="HSK3">HSK 3</option><option value="HSK4">HSK 4</option></select></p>
 ${pwaBox}
 <button class="btn" id="rs" style="background:#888">Xóa tiến độ</button>`;
 $('#lv').value=S.level;$('#lv').onchange=e=>{S.level=e.target.value;save();stats()};
 $('#rs').onclick=()=>{if(confirm('Xóa toàn bộ tiến độ học và lịch sử thi?')){S.cards={};S.exams=[];S.streak=0;S.last=-1;save();head();stats()}}}
const tabs={learn,quiz,exam,stats};
document.querySelectorAll('nav button').forEach(b=>b.onclick=()=>{
 if(typeof stopMedia==='function')stopMedia();
 document.querySelectorAll('nav button').forEach(x=>x.classList.toggle('on',x===b));
 tabs[b.dataset.t]();
});
head();learn();
if('serviceWorker' in navigator)navigator.serviceWorker.register('sw.js');
