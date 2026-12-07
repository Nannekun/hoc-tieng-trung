// Luyện đề & Thi thử HSK 1–5 + Bài Test Chốt Bậc: Nghe / Đọc / Viết / Nói
const SKN={L:'Nghe 🎧',R:'Đọc 📖',W:'Viết ✍️',S:'Nói 🎤'};
const LTRS=['A','B','C','D'];
const shuf=a=>a.map(x=>[Math.random(),x]).sort((p,q)=>p[0]-q[0]).map(x=>x[1]);
const pick=(a,n)=>shuf(a).slice(0,n), rnd=n=>Math.floor(Math.random()*n);
const wordsOf=lv=>WORDS.map((w,idx)=>({w,idx})).filter(x=>x.w[3]===lv);
const sentsOf=lv=>SENTS.filter(s=>s[3]===lv).map(s=>({t:s[0].split(' '),txt:s[0].replace(/ /g,''),py:s[1],vi:s[2]}));
const passOf=lv=>PASSAGES.filter(p=>p.lv===lv);
const SR=window.SpeechRecognition||window.webkitSpeechRecognition;

let E=null,timer=null,micStream=null,recObj=null,recChunks=[],recUrl=null,srObj=null;

function stopMedia(){
 if(srObj){try{srObj.abort()}catch(e){}srObj=null}
 if(recObj&&recObj.state!=='inactive'){try{recObj.stop()}catch(e){}}
 recObj=null;
 if(micStream){micStream.getTracks().forEach(t=>t.stop());micStream=null}
 if(recUrl){URL.revokeObjectURL(recUrl);recUrl=null}
}

function qWord(lv,sk){
 const L=wordsOf(lv),item=L[rnd(L.length)],w=item.w;
 const d=pick(L.filter(x=>x.w[2]!==w[2]&&x.w[0]!==w[0]),3),o=shuf([item,...d]);
 if(sk==='L'){
  return{sk,wordIdx:item.idx,say:w[0],q:'🔊 Nghe từ vựng và chọn nghĩa đúng',
   opts:o.map(x=>x.w[2]),a:o.indexOf(item),raw:w[0],ex:`${w[0]} (${w[1]}) = ${w[2]}`};
 }
 const rev=Math.random()<.4;
 return{sk,wordIdx:item.idx,
  q:rev?`Chọn chữ Hán đúng cho nghĩa:<div class="vi" style="margin:8px 0"><b>${w[2]}</b></div>`:`Chọn nghĩa đúng của từ:<div class="hz2">${w[0]}</div>`,
  opts:o.map(x=>rev?`${x.w[0]} · ${x.w[1]}`:x.w[2]),a:o.indexOf(item),raw:w[0],ex:`${w[0]} (${w[1]}) = ${w[2]}`};
}

function qListenSent(lv){
 const S=sentsOf(lv),s=S[rnd(S.length)],o=shuf([s,...pick(S.filter(x=>x!==s),3)]);
 return{sk:'L',say:s.txt,q:'🔊 Nghe câu và chọn nghĩa tiếng Việt đúng',
  opts:o.map(x=>x.vi),a:o.indexOf(s),raw:s.txt,ex:`${s.txt} (${s.py}) = ${s.vi}`};
}

function qListenTF(lv){
 const S=sentsOf(lv),s=S[rnd(S.length)],isTrue=Math.random()<.5;
 const other=isTrue?s:pick(S.filter(x=>x!==s),1)[0]||s;
 return{sk:'L',say:s.txt,
  q:`🔊 Nghe câu và phán đoán ý sau Đúng hay Sai:<div class="hist" style="margin-top:8px;background:#F8FAFC"><b>"${other.vi}"</b></div>`,
  opts:['✅ Đúng với nội dung nghe','❌ Không đúng'],a:isTrue?0:1,raw:s.txt,
  ex:`Câu nghe: ${s.txt} (${s.py}) = ${s.vi}`};
}

function qBlank(lv){
 const S=sentsOf(lv),s=S[rnd(S.length)],c=s.t.map((x,i)=>i).filter(i=>s.t[i].length>=2);
 const i=c.length?c[rnd(c.length)]:rnd(s.t.length),ans=s.t[i];
 const all=[...new Set(S.flatMap(x=>x.t))].filter(x=>x!==ans);
 let d=pick(all.filter(x=>x.length===ans.length),3);
 if(d.length<3)d=d.concat(pick(all.filter(x=>!d.includes(x)),3-d.length));
 const o=shuf([ans,...d]),t=s.t.slice();t[i]=' ____ ';
 return{sk:'R',q:`Điền từ thích hợp vào chỗ trống:<div class="hz2">${t.join('')}</div><small>${s.vi}</small>`,
  opts:o,a:o.indexOf(ans),raw:s.txt,ex:`${s.txt} (${s.py}) = ${s.vi}`};
}

function qPassage(lv){
 const P=passOf(lv),p=P[rnd(P.length)];
 return{sk:'R',
  q:`<div style="text-align:left;font-size:17px;line-height:1.55;background:#F8FAFC;padding:12px;border-radius:12px;border:1px solid #E2E8F0">${p.p}</div><div style="margin-top:10px;font-weight:700">${p.q}</div>`,
  opts:p.opts,a:p.a,raw:p.p,ex:`Đáp án: ${p.opts[p.a]} · Dịch: ${p.vi}`};
}

function qOrder(lv){
 const S=sentsOf(lv),s=S[rnd(S.length)];
 let t=shuf(s.t);
 if(t.join('')===s.txt&&s.t.length>1)t=s.t.slice().reverse();
 return{sk:'W',type:'order',tokens:t,a:s.txt,vi:s.vi,py:s.py,raw:s.txt,ex:`${s.txt} (${s.py}) = ${s.vi}`};
}

function qWriteWord(lv){
 const L=wordsOf(lv),item=L[rnd(L.length)],w=item.w;
 return{sk:'W',type:'write',wordIdx:item.idx,a:w[0],py:w[1],vi:w[2],raw:w[0],ex:`${w[0]} (${w[1]}) = ${w[2]}`};
}

function qSpeak(lv){
 const S=sentsOf(lv),s=S[rnd(S.length)];
 return{sk:'S',type:'speak',text:s.txt,py:s.py,vi:s.vi,raw:s.txt,ex:`${s.txt} (${s.py}) = ${s.vi}`};
}

function build(lv,mode){
 const isLow=lv==='HSK1'||lv==='HSK2';
 const plans={grad:{L:6,R:6,W:5,S:3},hsk:isLow?{L:10,R:10}:{L:10,R:10,W:6},full:{L:8,R:8,W:6,S:4},L:{L:10},R:{R:10},W:{W:8},S:{S:6}};
 const plan=plans[mode],qs=[],seen=new Set();
 const gen={
  L:()=>{const r=Math.random();return r<.35?qWord(lv,'L'):r<.7?qListenSent(lv):qListenTF(lv)},
  R:()=>{const r=Math.random();return r<.35?qWord(lv,'R'):r<.7?qBlank(lv):qPassage(lv)},
  W:()=>Math.random()<.6?qOrder(lv):qWriteWord(lv),
  S:()=>qSpeak(lv)
 };
 for(const k in plan){for(let i=0;i<plan[k];i++){let q,n=0;do{q=gen[k]();n++}while(seen.has(q.ex+q.sk)&&n<15);seen.add(q.ex+q.sk);qs.push(q)}}
 return qs;
}

function fmtSec(s){s=Math.max(0,s);return String(Math.floor(s/60)).padStart(2,'0')+':'+String(s%60).padStart(2,'0')}

function exam(){
 if(E&&!E.done){show();return}
 clearInterval(timer);stopMedia();E=null;
 const lv=LEVEL_META[S.exLv]?S.exLv:'HSK1',m=LEVEL_META[lv],p=getLvProg(lv),h=(S.exams||[]).slice(-6).reverse();
 const isLow=lv==='HSK1'||lv==='HSK2',hskInfo=isLow?'20 câu (Nghe + Đọc) · 20 phút · Thang 200':'26 câu (Nghe + Đọc + Viết) · 30 phút · Thang 300';
 app.innerHTML=`<p style="font-weight:800;margin:0 0 8px">1. Chọn cấp độ thi (HSK 1 – 5)</p>
 <div class="lv-scroll">${LEVEL_LIST.map(l=>{const mt=LEVEL_META[l],on=l===lv,ok=S.certs[l]&&S.certs[l].passed;
  return`<button class="lv-chip exlv" data-l="${l}" style="${on?`background:${mt.color};border-color:${mt.color};color:#fff`:''}">${ok?'🏅 ':''}${mt.label}</button>`}).join('')}</div>
 <div class="grad-card">
  <div class="prog-top" style="margin-bottom:4px"><span class="st-badge" style="background:#F59E0B;color:#fff">BÀI TEST CHỐT BẬC</span><small style="color:#92400E;font-weight:700">Từ vựng: ${p.pct}%</small></div>
  <div style="font-weight:800;color:#78350F;font-size:16px">🎓 Test Tổng Kết Hoàn Thành ${m.label}</div>
  <small style="display:block;color:#92400E;margin:4px 0">20 câu 4 kỹ năng · 20 phút · Đạt ≥ 70/100 để mở khóa chứng nhận.${p.cert&&p.cert.passed?` (Đã đậu: ${p.cert.score}/100)`:''}</small>
  <button class="btn" data-m="grad" style="background:#D97706">${p.cert&&p.cert.passed?`🔄 Thi lại nâng điểm ${m.label}`:`🚀 Bắt đầu Test Chốt Bậc ${m.label}`}</button>
 </div>
 <p style="font-weight:800;margin:16px 0 6px">2. Thi thử đề HSK (tính giờ · chấm cuối bài)</p>
 <button class="btn" data-m="hsk" style="background:${m.color}">📝 Đề Chuẩn ${m.label}<br><small style="color:rgba(255,255,255,.85);font-weight:500">${hskInfo}</small></button>
 <button class="btn" data-m="full" style="background:#1E293B">🏆 Đề Toàn Diện 4 Kỹ Năng (${m.label})<br><small style="color:rgba(255,255,255,.85);font-weight:500">26 câu (Nghe, Đọc, Viết, Nói) · 25 phút · Thang 100</small></button>
 <p style="font-weight:800;margin:16px 0 6px">3. Luyện riêng từng kỹ năng (chấm ngay)</p>
 <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px">
  ${[['L','#0284C7'],['R','#0D9488'],['W','#D97706'],['S','#7C3AED']].map(([k,bg])=>`<button class="btn" data-m="${k}" style="background:${bg};margin-top:0">${SKN[k]}</button>`).join('')}
 </div>
 <p style="font-weight:800;margin:16px 0 6px">Lịch sử thi & luyện gần đây</p>
 ${h.length?h.map(x=>{const pp=x.mode==='grad'?.7:.6,ok=x.score/(x.max||100)>=pp,ml=x.mode==='grad'?'Test chốt bậc':x.mode==='hsk'?'Chuẩn HSK':x.mode==='full'?'4 kỹ năng':SKN[x.mode];
  return`<div class="hist">${x.d} · <b>${x.lv}</b> · ${ml} · <b>${x.score}/${x.max||100}</b> ${ok?'✅ Đạt':'❌ Chưa đạt'}</div>`}).join(''):'<small>Chưa có bài thi nào.</small>'}`;
 document.querySelectorAll('.exlv').forEach(b=>b.onclick=()=>{S.exLv=b.dataset.l;save();exam()});
 document.querySelectorAll('[data-m]').forEach(b=>b.onclick=()=>start(lv,b.dataset.m));
}

function start(lv,mode){
 const prac=['L','R','W','S'].includes(mode),isLow=lv==='HSK1'||lv==='HSK2';
 const limit=mode==='grad'?1200:mode==='hsk'?(isLow?1200:1800):mode==='full'?1500:0;
 E={lv,mode,prac,limit,qs:build(lv,mode),i:0,f:[],ans:[],replays:{},t0:Date.now(),done:false};
 clearInterval(timer);
 timer=setInterval(()=>{
  const el=document.getElementById('tm'),pill=document.getElementById('tmp');
  if(!E||E.done)return;
  const elapsed=Math.floor((Date.now()-E.t0)/1000);
  if(E.limit>0){
   const rem=E.limit-elapsed;if(el)el.textContent=fmtSec(rem);if(pill&&rem<=120)pill.classList.add('low');
   if(rem<=0){for(let k=0;k<E.qs.length;k++)if(E.f[k]===undefined){E.f[k]=0;E.ans[k]='(hết giờ)'}finish()}
  }else if(el){el.textContent=fmtSec(elapsed)}
 },1000);
 show();
}

function recordAnswer(f,a,q){
 E.f[E.i]=f;E.ans[E.i]=a;
 if(E.prac){
  const box=$('#fb');
  if(box){
   const cls=f===1?'ok':f>0?'b1':'bad',lbl=f===1?'✅ Chính xác!':f>0?'⚠️ Gần đúng ('+Math.round(f*100)+'%)':'❌ Chưa đúng';
   box.innerHTML=`<div class="hist ${cls}" style="border:1.5px solid #9993;margin-top:12px"><b>${lbl}</b><br>${q.ex}</div>
    <button class="btn" id="nx">${E.i+1>=E.qs.length?'Xem kết quả →':'Câu tiếp →'}</button>`;
   $('#nx').onclick=advance;return;
  }
 }
 advance();
}

function advance(){stopMedia();E.i++;if(E.i>=E.qs.length)finish();else show()}

function show(){
 stopMedia();
 const q=E.qs[E.i],elapsed=Math.floor((Date.now()-E.t0)/1000),rem=E.limit>0?E.limit-elapsed:elapsed,pct=Math.round((E.i+1)/E.qs.length*100),m=LEVEL_META[E.lv];
 const top=`<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px">
  <small>${m.label} · ${SKN[q.sk]} · <b>${E.i+1}/${E.qs.length}</b></small>
  <div style="display:flex;gap:8px;align-items:center"><span id="tmp" class="tm-pill ${E.limit>0&&rem<=120?'low':''}">⏱ <span id="tm">${fmtSec(rem)}</span></span>
  <button id="quit" style="border:0;background:#E2E8F0;border-radius:999px;width:28px;height:28px;font-weight:800">✕</button></div>
 </div><div class="bar" style="height:6px;margin-bottom:12px"><div class="fill" style="height:6px;width:${pct}%;background:${m.color}"></div></div>`;
 const bindQuit=()=>{$('#quit').onclick=()=>{if(confirm('Thoát bài đang làm? Kết quả chưa nộp sẽ không được lưu.')){clearInterval(timer);stopMedia();E=null;exam()}}};

 if(q.type==='order'){
  let built=[],locked=false;const pool=q.tokens.map((t,i)=>({t,i,u:false}));
  const draw=()=>{app.innerHTML=top+`<div class="card" style="min-height:0"><small>Sắp xếp các từ thành câu đúng</small><div><b>${q.vi}</b></div>
   <div class="zone">${built.map(b=>`<span class="tk sel" data-b="${b.i}">${b.t}</span>`).join('')||'<small>Chạm vào từ bên dưới để ghép câu…</small>'}</div></div>
   <div style="margin:10px 0">${pool.filter(p=>!p.u).map(p=>`<span class="tk" data-p="${p.i}">${p.t}</span>`).join('')}</div>
   <div id="act"><button class="btn" id="ok">Xong</button><button class="btn" id="sk" style="background:#94A3B8">Bỏ qua</button></div><div id="fb"></div>`;
   bindQuit();
   document.querySelectorAll('[data-p]').forEach(e=>e.onclick=()=>{if(locked)return;const p=pool[+e.dataset.p];p.u=true;built.push(p);draw()});
   document.querySelectorAll('[data-b]').forEach(e=>e.onclick=()=>{if(locked)return;const p=pool[+e.dataset.b];p.u=false;built=built.filter(x=>x!==p);draw()});
   $('#ok').onclick=()=>{if(locked)return;locked=true;$('#act').style.display='none';const r=built.map(b=>b.t).join('');recordAnswer(r===q.a?1:0,r||'(trống)',q)};
   $('#sk').onclick=()=>{if(locked)return;locked=true;$('#act').style.display='none';recordAnswer(0,'(bỏ qua)',q)}};
  draw();return;
 }

 if(q.type==='write'){
  let locked=false,showSample=false;
  app.innerHTML=top+`<div class="card" style="min-height:0"><small>Gõ chữ Hán đúng nghĩa & pinyin (tập viết tay bên dưới)</small>
   <div class="vi"><b>${q.vi}</b></div><div class="py">${q.py}</div>
   <input class="hzin" id="inp" type="text" lang="zh-CN" autocomplete="off" placeholder="Gõ chữ Hán (bàn phím Pinyin)...">
   <div class="canvas-wrap"><canvas class="pad" id="pad" width="240" height="150"></canvas>
    <div class="row" style="margin-top:6px;width:240px"><button class="btn" id="clr" style="background:#64748B;color:#fff;padding:8px;font-size:13px">🧹 Xóa nét</button>
    ${E.prac?'<button class="btn" id="smp" style="background:#334155;color:#fff;padding:8px;font-size:13px">👁️ Xem mẫu</button>':''}</div>
    <div id="smpBox" style="margin-top:6px"></div></div></div>
   <div id="act"><button class="btn" id="ok">Kiểm tra</button><button class="btn" id="sk" style="background:#94A3B8">Bỏ qua</button></div><div id="fb"></div>`;
  bindQuit();
  const cv=$('#pad'),ctx=cv.getContext('2d');ctx.lineWidth=4;ctx.lineCap='round';ctx.strokeStyle='#0F172A';let dr=false;
  const pt=e=>{const r=cv.getBoundingClientRect(),t=e.touches?e.touches[0]:e;return[(t.clientX-r.left)*(cv.width/r.width),(t.clientY-r.top)*(cv.height/r.height)]};
  const dn=e=>{e.preventDefault();dr=true;const[x,y]=pt(e);ctx.beginPath();ctx.moveTo(x,y)},mv=e=>{if(!dr)return;e.preventDefault();const[x,y]=pt(e);ctx.lineTo(x,y);ctx.stroke()},up=()=>{dr=false};
  cv.addEventListener('touchstart',dn,{passive:false});cv.addEventListener('touchmove',mv,{passive:false});cv.addEventListener('touchend',up);
  cv.addEventListener('mousedown',dn);cv.addEventListener('mousemove',mv);cv.addEventListener('mouseup',up);cv.addEventListener('mouseleave',up);
  $('#clr').onclick=()=>ctx.clearRect(0,0,cv.width,cv.height);
  if($('#smp'))$('#smp').onclick=()=>{showSample=!showSample;$('#smpBox').innerHTML=showSample?`<div class="hz2">${q.a}</div>`:''};
  $('#ok').onclick=()=>{if(locked)return;locked=true;$('#act').style.display='none';const v=$('#inp').value.replace(/\s+/g,'');recordAnswer(v===q.a?1:0,v||'(trống)',q)};
  $('#sk').onclick=()=>{if(locked)return;locked=true;$('#act').style.display='none';recordAnswer(0,'(bỏ qua)',q)};
  return;
 }

 if(q.type==='speak'){
  let showPy=false,locked=false;const canRec=!!(navigator.mediaDevices&&navigator.mediaDevices.getUserMedia&&window.MediaRecorder);
  app.innerHTML=top+`<div class="card" style="min-height:190px"><small>Đọc to câu tiếng Trung sau</small><div class="hz2" id="tg">${q.text}</div><div id="pyBox"></div><small>${q.vi}</small><div id="rs"></div></div>
  <div class="row"><button class="btn" id="pl" style="background:#334155;color:#fff">🔊 Nghe mẫu</button><button class="btn" id="pyBtn" style="background:#64748B;color:#fff">👁️ Pinyin</button></div>
  <div id="act">${SR?'<button class="btn" id="mic">🎤 Bấm để chấm phát âm</button>':''}
  ${canRec?'<div class="row"><button class="btn" id="rec" style="background:#475569;color:#fff">⏺️ Ghi âm thử giọng</button><button class="btn" id="ply" style="background:#059669;color:#fff;display:none">▶️ Nghe lại giọng tôi</button></div>':''}
  <div id="selfBox" style="${SR?'display:none':''}"><small style="display:block;margin-top:8px">Tự đánh giá phát âm:</small>
   <div class="row"><button class="btn b2" id="y">Đọc tốt</button><button class="btn b1" id="m">Tạm ổn</button><button class="btn b0" id="n">Chưa đúng</button></div></div>
  <button class="btn" id="sk" style="background:#94A3B8">Bỏ qua</button></div><div id="fb"></div>`;
  bindQuit();
  $('#pl').onclick=()=>speak(q.text);$('#pyBtn').onclick=()=>{showPy=!showPy;$('#pyBox').innerHTML=showPy?`<div class="py" style="font-size:17px">${q.py}</div>`:''};
  $('#y').onclick=()=>{if(!locked){locked=true;$('#act').style.display='none';recordAnswer(1,'tự chấm: tốt',q)}};
  $('#m').onclick=()=>{if(!locked){locked=true;$('#act').style.display='none';recordAnswer(.5,'tự chấm: tạm ổn',q)}};
  $('#n').onclick=()=>{if(!locked){locked=true;$('#act').style.display='none';recordAnswer(0,'tự chấm: chưa đúng',q)}};
  $('#sk').onclick=()=>{if(!locked){locked=true;$('#act').style.display='none';recordAnswer(0,'(bỏ qua)',q)}};
  if(SR){$('#mic').onclick=()=>{if(locked)return;const r=new SR();srObj=r;r.lang='zh-CN';r.interimResults=false;$('#mic').textContent='🎙️ Đang nghe…';
   r.onresult=ev=>{const txt=ev.results[0][0].transcript,res=alignSpeech(txt,q.text),f=res.score>=.8?1:res.score>=.5?.5:0;$('#tg').innerHTML=res.html;
    $('#rs').innerHTML=`<p>Nhận diện: <b>${txt}</b><br>Độ khớp: <b>${Math.round(res.score*100)}%</b></p>`;
    if(!E.prac){$('#rs').innerHTML+=`<button class="btn" id="nx">Xác nhận & Tiếp →</button>`;$('#act').style.display='none';$('#nx').onclick=()=>{locked=true;recordAnswer(f,txt,q)}}
    else{locked=true;$('#act').style.display='none';recordAnswer(f,txt,q)}};
   r.onerror=()=>{srObj=null;$('#mic').textContent='🎤 Thử lại (hoặc tự chấm)';$('#selfBox').style.display='block'};
   r.onend=()=>{srObj=null;if($('#mic')&&$('#mic').textContent.includes('Đang'))$('#mic').textContent='🎤 Thử lại'};try{r.start()}catch(e){$('#selfBox').style.display='block'}};}
  if(canRec){$('#rec').onclick=async()=>{if(recObj&&recObj.state==='recording'){recObj.stop();$('#rec').textContent='⏺️ Ghi âm lại';return}
   try{stopMedia();recChunks=[];micStream=await navigator.mediaDevices.getUserMedia({audio:true});recObj=new MediaRecorder(micStream);
    recObj.ondataavailable=e=>{if(e.data.size>0)recChunks.push(e.data)};
    recObj.onstop=()=>{if(micStream){micStream.getTracks().forEach(t=>t.stop());micStream=null}recUrl=URL.createObjectURL(new Blob(recChunks));$('#ply').style.display='block';$('#ply').onclick=()=>new Audio(recUrl).play()};
    recObj.start();$('#rec').textContent='⏹️ Dừng ghi'}catch(e){alert('Không truy cập được micro.')}}}
  return;
 }

 let locked=false;const maxRep=2,used=E.replays[E.i]||0;
 const audioCtrl=q.say?(E.prac?`<div class="row"><button class="btn" id="pl" style="background:#334155;color:#fff">🔊 Nghe lại</button><button class="btn" id="sl" style="background:#64748B;color:#fff">🐢 Nghe chậm</button></div>`:
  `<button class="btn" id="pl" style="background:#334155" ${used>=maxRep?'disabled':''}>🔊 Nghe lại (còn ${Math.max(0,maxRep-used)} lượt)</button>`):'';
 app.innerHTML=top+`<div class="card" style="min-height:0">${q.q}${audioCtrl}</div>
  <div id="opts">${q.opts.map((o,i)=>`<button class="btn opt" data-i="${i}"><span class="okey">${LTRS[i]}</span><span>${o}</span></button>`).join('')}</div><div id="fb"></div>`;
 bindQuit();
 if(q.say){speak(q.say);$('#pl').onclick=()=>{if(!E.prac){const u=(E.replays[E.i]||0)+1;E.replays[E.i]=u;const rem=Math.max(0,maxRep-u);$('#pl').textContent=`🔊 Nghe lại (còn ${rem} lượt)`;if(rem<=0)$('#pl').disabled=true}speak(q.say)};
  if($('#sl'))$('#sl').onclick=()=>speak(q.say,.6)}
 document.querySelectorAll('.opt').forEach(b=>b.onclick=()=>{if(locked)return;locked=true;const idx=+b.dataset.i,ok=idx===q.a;
  if(E.prac){document.querySelectorAll('.opt').forEach((x,i)=>{x.disabled=true;if(i===q.a)x.classList.add('ok')});if(!ok)b.classList.add('bad')}
  recordAnswer(ok?1:0,q.opts[idx],q)});
}

function alignSpeech(spoken,target){
 const clean=s=>(s||'').replace(/[^\u4e00-\u9fff]/g,''),x=clean(spoken),y=clean(target);if(!y)return{score:0,html:target};
 const m=x.length,n=y.length,d=Array.from({length:m+1},()=>Array(n+1).fill(0));
 for(let i=1;i<=m;i++)for(let j=1;j<=n;j++)d[i][j]=x[i-1]===y[j-1]?d[i-1][j-1]+1:Math.max(d[i-1][j],d[i][j-1]);
 const matched=new Set();let i=m,j=n;while(i>0&&j>0){if(x[i-1]===y[j-1]){matched.add(j-1);i--;j--}else if(d[i-1][j]>=d[i][j-1])i--;else j--}
 let yi=0,html='';for(const ch of target){if(/[\u4e00-\u9fff]/.test(ch)){html+=`<span class="${matched.has(yi)?'ch-ok':'ch-bad'}">${ch}</span>`;yi++}else html+=ch}
 return{score:d[m][n]/n,html};
}

function finish(){
 clearInterval(timer);stopMedia();E.done=true;const sec={};
 E.qs.forEach((q,i)=>{(sec[q.sk]=sec[q.sk]||[]).push(E.f[i]||0)});
 const sc={};for(const k in sec)sc[k]=Math.round(sec[k].reduce((a,b)=>a+b,0)/sec[k].length*100);
 const ks=Object.keys(sc),max=E.mode==='hsk'?ks.length*100:100;
 const total=E.mode==='hsk'?ks.reduce((a,k)=>a+sc[k],0):Math.round(ks.reduce((a,k)=>a+sc[k],0)/ks.length);
 const passMark=E.mode==='grad'?70:Math.round(max*.6),pass=total>=passMark,pctScore=Math.round(total/max*100);
 const certifiedNow=(E.mode==='grad'&&total>=70)||((E.mode==='hsk'||E.mode==='full')&&pctScore>=75);
 const dt=new Date(),dStr=dt.getDate()+'/'+(dt.getMonth()+1);
 (S.exams=S.exams||[]).push({d:dStr,lv:E.lv.replace('HSK','HSK '),mode:E.mode,score:total,max});S.exams=S.exams.slice(-30);
 if(certifiedNow){const pv=S.certs[E.lv];S.certs[E.lv]={passed:true,score:pv&&pv.score>pctScore?pv.score:pctScore,d:dStr}}
 touch();

 const wrong=E.qs.map((q,i)=>[q,i]).filter(([q,i])=>(E.f[i]||0)<1),weakIds=new Set();
 wrong.forEach(([q])=>{if(q.wordIdx!==undefined)weakIds.add(q.wordIdx);else WORDS.forEach((w,idx)=>{if(w[3]===E.lv&&(q.raw||'').includes(w[0]))weakIds.add(idx)})});
 const weakArr=[...weakIds],m=LEVEL_META[E.lv],nextLv=m.next;

 app.innerHTML=(certifiedNow?`<div class="cert-card"><div style="font-size:38px">🏅</div><div style="font-weight:800;color:#92400E">CHỨNG NHẬN HOÀN THÀNH ${m.label}</div><small style="color:#78350F">Bạn đã xuất sắc vượt qua bài kiểm tra cấp bậc ${m.label}!</small></div>`:'')+
 `<div class="card"><div class="hz" style="font-size:56px;color:${pass?'#059669':'#DC2626'}">${total}<span style="font-size:24px;color:#64748B">/${max}</span></div>
 <div class="vi">${pass?'🎉 Đạt yêu cầu':'Chưa đạt'} (cần ≥ ${passMark})</div>
 <div style="display:flex;flex-wrap:wrap;justify-content:center;gap:8px">${ks.map(k=>`<span class="st-badge" style="background:#F1F5F9;color:#0F172A;font-size:13px">${SKN[k]}: <b>${sc[k]}</b>/100</span>`).join('')}</div>
 <small>Thời gian: ${Math.round((Date.now()-E.t0)/60000*10)/10} phút</small></div>
 ${certifiedNow&&nextLv?`<button class="btn" id="goNxLv" style="background:${LEVEL_META[nextLv].color}">🚀 Chinh phục tiếp ${LEVEL_META[nextLv].label} (${LEVEL_META[nextLv].sub}) →</button>`:''}
 ${weakArr.length?`<button class="btn" id="syncSrs" style="background:#0D9488">🔄 Đưa ${weakArr.length} từ chưa vững vào Ôn tập ngay</button>`:''}
 <p style="font-weight:800;margin:16px 0 6px">Xem lại ${wrong.length} câu sai / chưa trọn điểm</p>
 ${wrong.map(([q,i])=>`<div class="hist"><small>${SKN[q.sk]} · câu ${i+1}</small><br>Bạn: ${E.ans[i]||'(trống)'}<br>Đáp án: <b>${q.ex}</b></div>`).join('')||'<small>Tuyệt vời! Bạn làm đúng hết 👏</small>'}
 <button class="btn" id="again" style="background:#1E293B">Về menu Thi HSK</button>`;

 if($('#goNxLv'))$('#goNxLv').onclick=()=>{E=null;goStudyLevel(nextLv)};
 if($('#syncSrs'))$('#syncSrs').onclick=()=>{const d=day();weakArr.forEach(idx=>{S.cards[idx]={box:0,due:d}});save();$('#syncSrs').disabled=true;$('#syncSrs').textContent=`✅ Đã đưa ${weakArr.length} từ vào mục Học từ!`};
 $('#again').onclick=()=>{E=null;exam()};
}
