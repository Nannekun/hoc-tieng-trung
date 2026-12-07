// Luyện đề & Thi thử HSK 2–4: Nghe / Đọc / Viết / Nói — tự chấm điểm & đồng bộ Ôn tập
const SKN={L:'Nghe 🎧',R:'Đọc 📖',W:'Viết ✍️',S:'Nói 🎤'};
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
  q:`🔊 Nghe câu và phán đoán ý sau Đúng hay Sai:<div class="hist" style="margin-top:8px"><b>"${other.vi}"</b></div>`,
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
  q:`<div style="text-align:left;font-size:18px;line-height:1.5;background:#faf7f2;padding:12px;border-radius:10px">${p.p}</div><div style="margin-top:10px;font-weight:700">${p.q}</div>`,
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
 const plans={
  hsk:lv==='HSK2'?{L:10,R:10}:{L:10,R:10,W:6},
  full:{L:8,R:8,W:6,S:4},
  L:{L:10},R:{R:10},W:{W:8},S:{S:6}
 };
 const plan=plans[mode],qs=[],seen=new Set();
 const gen={
  L:()=>{const r=Math.random();return r<.35?qWord(lv,'L'):r<.7?qListenSent(lv):qListenTF(lv)},
  R:()=>{const r=Math.random();return r<.35?qWord(lv,'R'):r<.7?qBlank(lv):qPassage(lv)},
  W:()=>Math.random()<.6?qOrder(lv):qWriteWord(lv),
  S:()=>qSpeak(lv)
 };
 for(const k in plan){
  for(let i=0;i<plan[k];i++){
   let q,n=0;
   do{q=gen[k]();n++}while(seen.has(q.ex+q.sk)&&n<15);
   seen.add(q.ex+q.sk);qs.push(q);
  }
 }
 return qs;
}

function fmtSec(s){s=Math.max(0,s);return String(Math.floor(s/60)).padStart(2,'0')+':'+String(s%60).padStart(2,'0')}

function exam(){
 if(E&&!E.done){show();return}
 clearInterval(timer);stopMedia();E=null;
 const lv=S.exLv||'HSK2',h=(S.exams||[]).slice(-6).reverse();
 const hskInfo=lv==='HSK2'?'20 câu (Nghe + Đọc) · 20 phút · Thang 200':'26 câu (Nghe + Đọc + Viết) · 30 phút · Thang 300';
 app.innerHTML=`<p><b>1. Chọn cấp độ thi & luyện đề</b></p>
 <div class="row">${['HSK2','HSK3','HSK4'].map(l=>`<button class="btn lvb" data-l="${l}" style="${l===lv?'background:#c81e28;color:#fff':''}">${l.replace('HSK','HSK ')}</button>`).join('')}</div>
 <p><b>2. Thi thử tính giờ (chấm cuối bài)</b></p>
 <button class="btn" data-m="hsk">📝 Thi thử chuẩn ${lv.replace('HSK','HSK ')}<br><small style="color:#ffdada;font-weight:400">${hskInfo}</small></button>
 <button class="btn" data-m="full" style="background:#9d1820">🏆 Thi thử toàn diện 4 kỹ năng<br><small style="color:#ffdada;font-weight:400">26 câu (Nghe, Đọc, Viết, Nói) · 25 phút · Thang 100</small></button>
 <p><b>3. Luyện từng kỹ năng (chấm & giải thích ngay)</b></p>
 <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px">
 ${['L','R','W','S'].map(k=>`<button class="btn" data-m="${k}" style="background:#555;margin-top:0">${SKN[k]}</button>`).join('')}
 </div>
 <p><b>Lịch sử thi & luyện gần đây</b></p>
 ${h.length?h.map(x=>`<div class="hist">${x.d} · <b>${x.lv}</b> · ${x.mode==='hsk'?'Chuẩn HSK':x.mode==='full'?'4 kỹ năng':SKN[x.mode]} · <b>${x.score}/${x.max||100}</b> ${(x.score/(x.max||100))>=.6?'✅ Đạt':'❌ Chưa đạt'}</div>`).join(''):'<small>Chưa có bài thi nào.</small>'}`;
 document.querySelectorAll('.lvb').forEach(b=>b.onclick=()=>{S.exLv=b.dataset.l;save();exam()});
 document.querySelectorAll('[data-m]').forEach(b=>b.onclick=()=>start(lv,b.dataset.m));
}

function start(lv,mode){
 const prac=['L','R','W','S'].includes(mode);
 const limit=mode==='hsk'?(lv==='HSK2'?1200:1800):mode==='full'?1500:0;
 E={lv,mode,prac,limit,qs:build(lv,mode),i:0,f:[],ans:[],replays:{},t0:Date.now(),done:false};
 clearInterval(timer);
 timer=setInterval(()=>{
  const el=document.getElementById('tm');
  if(!E||E.done)return;
  const elapsed=Math.floor((Date.now()-E.t0)/1000);
  if(E.limit>0){
   const rem=E.limit-elapsed;
   if(el)el.textContent=fmtSec(rem);
   if(rem<=0){
    for(let k=0;k<E.qs.length;k++){if(E.f[k]===undefined){E.f[k]=0;E.ans[k]='(hết giờ)'}}
    finish();
   }
  }else if(el){el.textContent=fmtSec(elapsed)}
 },1000);
 show();
}

function recordAnswer(f,a,q){
 E.f[E.i]=f;E.ans[E.i]=a;
 if(E.prac){
  const box=$('#fb');
  if(box){
   const cls=f===1?'ok':f>0?'b1':'bad';
   const lbl=f===1?'✅ Chính xác!':f>0?'⚠️ Gần đúng ('+Math.round(f*100)+'%)':'❌ Chưa đúng';
   box.innerHTML=`<div class="hist ${cls}" style="border:2px solid #9993;margin-top:12px"><b>${lbl}</b><br>${q.ex}</div>
    <button class="btn" id="nx">${E.i+1>=E.qs.length?'Xem kết quả →':'Câu tiếp →'}</button>`;
   $('#nx').onclick=advance;
   return;
  }
 }
 advance();
}

function advance(){
 stopMedia();
 E.i++;
 if(E.i>=E.qs.length)finish();else show();
}

function show(){
 stopMedia();
 const q=E.qs[E.i];
 const elapsed=Math.floor((Date.now()-E.t0)/1000);
 const tmStr=E.limit>0?fmtSec(E.limit-elapsed):fmtSec(elapsed);
 const top=`<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px">
  <small>${SKN[q.sk]} · câu ${E.i+1}/${E.qs.length} · ⏱ <span id="tm">${tmStr}</span></small>
  <button id="quit" style="border:0;background:#eee;border-radius:8px;padding:4px 10px;font-size:13px">✕ Thoát</button>
 </div>`;
 const bindQuit=()=>{$('#quit').onclick=()=>{if(confirm('Thoát bài đang làm? Kết quả chưa nộp sẽ không được lưu.')){clearInterval(timer);stopMedia();E=null;exam()}}};

 if(q.type==='order'){
  let built=[],locked=false;
  const pool=q.tokens.map((t,i)=>({t,i,u:false}));
  const draw=()=>{
   app.innerHTML=top+`<div class="card" style="min-height:0"><small>Sắp xếp các từ thành câu đúng</small><div><b>${q.vi}</b></div>
    <div class="zone">${built.map(b=>`<span class="tk sel" data-b="${b.i}">${b.t}</span>`).join('')||'<small>Chạm vào từ bên dưới để ghép câu…</small>'}</div></div>
    <div style="margin:10px 0">${pool.filter(p=>!p.u).map(p=>`<span class="tk" data-p="${p.i}">${p.t}</span>`).join('')}</div>
    <div id="act"><button class="btn" id="ok">Xong</button><button class="btn" id="sk" style="background:#888">Bỏ qua</button></div><div id="fb"></div>`;
   bindQuit();
   document.querySelectorAll('[data-p]').forEach(e=>e.onclick=()=>{if(locked)return;const p=pool[+e.dataset.p];p.u=true;built.push(p);draw()});
   document.querySelectorAll('[data-b]').forEach(e=>e.onclick=()=>{if(locked)return;const p=pool[+e.dataset.b];p.u=false;built=built.filter(x=>x!==p);draw()});
   $('#ok').onclick=()=>{if(locked)return;locked=true;$('#act').style.display='none';const r=built.map(b=>b.t).join('');recordAnswer(r===q.a?1:0,r||'(trống)',q)};
   $('#sk').onclick=()=>{if(locked)return;locked=true;$('#act').style.display='none';recordAnswer(0,'(bỏ qua)',q)};
  };
  draw();return;
 }

 if(q.type==='write'){
  let locked=false,showSample=false;
  app.innerHTML=top+`<div class="card" style="min-height:0">
   <small>Gõ chữ Hán đúng nghĩa & pinyin (có thể tập viết tay bên dưới)</small>
   <div class="vi"><b>${q.vi}</b></div><div class="py">${q.py}</div>
   <input class="hzin" id="inp" type="text" lang="zh-CN" autocomplete="off" placeholder="Gõ chữ Hán (bàn phím Pinyin)...">
   <div class="canvas-wrap"><canvas class="pad" id="pad" width="240" height="150"></canvas>
    <div class="row" style="margin-top:6px"><button class="btn" id="clr" style="background:#777;padding:8px;margin:0;font-size:14px">🧹 Xóa nét</button>
    ${E.prac?'<button class="btn" id="smp" style="background:#555;padding:8px;margin:0;font-size:14px">👁️ Xem mẫu</button>':''}</div>
    <div id="smpBox" style="margin-top:6px"></div>
   </div></div>
   <div id="act"><button class="btn" id="ok">Kiểm tra</button><button class="btn" id="sk" style="background:#888">Bỏ qua</button></div><div id="fb"></div>`;
  bindQuit();
  const cv=$('#pad'),ctx=cv.getContext('2d');
  ctx.lineWidth=4;ctx.lineCap='round';ctx.strokeStyle='#222';
  let dr=false;
  const pt=e=>{const r=cv.getBoundingClientRect(),t=e.touches?e.touches[0]:e;return[(t.clientX-r.left)*(cv.width/r.width),(t.clientY-r.top)*(cv.height/r.height)]};
  const dn=e=>{e.preventDefault();dr=true;const [x,y]=pt(e);ctx.beginPath();ctx.moveTo(x,y)};
  const mv=e=>{if(!dr)return;e.preventDefault();const [x,y]=pt(e);ctx.lineTo(x,y);ctx.stroke()};
  const up=()=>{dr=false};
  cv.addEventListener('touchstart',dn,{passive:false});cv.addEventListener('touchmove',mv,{passive:false});cv.addEventListener('touchend',up);
  cv.addEventListener('mousedown',dn);cv.addEventListener('mousemove',mv);cv.addEventListener('mouseup',up);cv.addEventListener('mouseleave',up);
  $('#clr').onclick=()=>ctx.clearRect(0,0,cv.width,cv.height);
  if($('#smp'))$('#smp').onclick=()=>{showSample=!showSample;$('#smpBox').innerHTML=showSample?`<div class="hz2">${q.a}</div>`:''};
  $('#ok').onclick=()=>{if(locked)return;locked=true;$('#act').style.display='none';const v=$('#inp').value.replace(/\s+/g,'');recordAnswer(v===q.a?1:0,v||'(trống)',q)};
  $('#sk').onclick=()=>{if(locked)return;locked=true;$('#act').style.display='none';recordAnswer(0,'(bỏ qua)',q)};
  return;
 }

 if(q.type==='speak'){
  let showPy=false,locked=false;
  const canRec=!!(navigator.mediaDevices&&navigator.mediaDevices.getUserMedia&&window.MediaRecorder);
  app.innerHTML=top+`<div class="card"><small>Đọc to câu tiếng Trung sau</small>
   <div class="hz2" id="tg">${q.text}</div><div id="pyBox"></div><small>${q.vi}</small><div id="rs"></div></div>
   <div class="row"><button class="btn" id="pl" style="background:#555">🔊 Nghe mẫu</button>
   <button class="btn" id="pyBtn" style="background:#777">Pinyin</button></div>
   <div id="act">
   ${SR?'<button class="btn" id="mic">🎤 Bấm để chấm phát âm</button>':''}
   ${canRec?'<div class="row"><button class="btn" id="rec" style="background:#444">⏺️ Ghi âm thử giọng</button><button class="btn" id="ply" style="background:#2a8;display:none">▶️ Nghe lại giọng tôi</button></div>':''}
   <div id="selfBox" style="${SR?'display:none':''}"><small style="display:block;margin-top:8px">Tự đánh giá phát âm của bạn:</small>
    <div class="row"><button class="btn b2" id="y">Đọc tốt</button><button class="btn b1" id="m">Tạm ổn</button><button class="btn b0" id="n">Chưa đúng</button></div></div>
   <button class="btn" id="sk" style="background:#888">Bỏ qua</button></div><div id="fb"></div>`;
  bindQuit();
  $('#pl').onclick=()=>speak(q.text);
  $('#pyBtn').onclick=()=>{showPy=!showPy;$('#pyBox').innerHTML=showPy?`<div class="py" style="font-size:18px">${q.py}</div>`:''};
  $('#y').onclick=()=>{if(!locked){locked=true;$('#act').style.display='none';recordAnswer(1,'tự chấm: tốt',q)}};
  $('#m').onclick=()=>{if(!locked){locked=true;$('#act').style.display='none';recordAnswer(.5,'tự chấm: tạm ổn',q)}};
  $('#n').onclick=()=>{if(!locked){locked=true;$('#act').style.display='none';recordAnswer(0,'tự chấm: chưa đúng',q)}};
  $('#sk').onclick=()=>{if(!locked){locked=true;$('#act').style.display='none';recordAnswer(0,'(bỏ qua)',q)}};

  if(SR){
   $('#mic').onclick=()=>{
    if(locked)return;
    const r=new SR();srObj=r;r.lang='zh-CN';r.interimResults=false;
    $('#mic').textContent='🎙️ Đang nghe… (hãy đọc to)';
    r.onresult=ev=>{
     const txt=ev.results[0][0].transcript,res=alignSpeech(txt,q.text),f=res.score>=.8?1:res.score>=.5?.5:0;
     $('#tg').innerHTML=res.html;
     $('#rs').innerHTML=`<p>Nhận diện: <b>${txt}</b><br>Độ khớp: <b>${Math.round(res.score*100)}%</b></p>`;
     if(!E.prac){$('#rs').innerHTML+=`<button class="btn" id="nx">Xác nhận & Tiếp →</button>`;$('#act').style.display='none';$('#nx').onclick=()=>{locked=true;recordAnswer(f,txt,q)}}
     else{locked=true;$('#act').style.display='none';recordAnswer(f,txt,q)}
    };
    r.onerror=()=>{srObj=null;$('#mic').textContent='🎤 Thử lại (hoặc tự chấm bên dưới)';$('#selfBox').style.display='block'};
    r.onend=()=>{srObj=null;if($('#mic')&&$('#mic').textContent.includes('Đang'))$('#mic').textContent='🎤 Thử lại'};
    try{r.start()}catch(e){$('#selfBox').style.display='block'}
   };
  }
  if(canRec){
   $('#rec').onclick=async()=>{
    if(recObj&&recObj.state==='recording'){recObj.stop();$('#rec').textContent='⏺️ Ghi âm lại';return}
    try{
     stopMedia();recChunks=[];
     micStream=await navigator.mediaDevices.getUserMedia({audio:true});
     recObj=new MediaRecorder(micStream);
     recObj.ondataavailable=e=>{if(e.data.size>0)recChunks.push(e.data)};
     recObj.onstop=()=>{
      if(micStream){micStream.getTracks().forEach(t=>t.stop());micStream=null}
      recUrl=URL.createObjectURL(new Blob(recChunks));
      $('#ply').style.display='block';$('#ply').onclick=()=>new Audio(recUrl).play();
     };
     recObj.start();$('#rec').textContent='⏹️ Dừng ghi';
    }catch(e){alert('Không truy cập được micro trên thiết bị này.')}
   };
  }
  return;
 }

 // Trắc nghiệm (Nghe / Đọc)
 let locked=false;
 const maxRep=2,used=E.replays[E.i]||0;
 const audioCtrl=q.say?(E.prac?`<div class="row"><button class="btn" id="pl" style="background:#555">🔊 Nghe lại</button><button class="btn" id="sl" style="background:#777">🐢 Nghe chậm</button></div>`:
  `<button class="btn" id="pl" style="background:#555" ${used>=maxRep?'disabled':''}>🔊 Nghe lại (còn ${Math.max(0,maxRep-used)} lượt)</button>`):'';
 app.innerHTML=top+`<div class="card" style="min-height:0">${q.q}${audioCtrl}</div>
  <div id="opts">${q.opts.map((o,i)=>`<button class="btn opt" data-i="${i}">${o}</button>`).join('')}</div><div id="fb"></div>`;
 bindQuit();
 if(q.say){
  speak(q.say);
  $('#pl').onclick=()=>{
   if(!E.prac){
    const u=(E.replays[E.i]||0)+1;E.replays[E.i]=u;
    const rem=Math.max(0,maxRep-u);
    $('#pl').textContent=`🔊 Nghe lại (còn ${rem} lượt)`;
    if(rem<=0)$('#pl').disabled=true;
   }
   speak(q.say);
  };
  if($('#sl'))$('#sl').onclick=()=>speak(q.say,.65);
 }
 document.querySelectorAll('.opt').forEach(b=>b.onclick=()=>{
  if(locked)return;locked=true;
  const idx=+b.dataset.i,ok=idx===q.a;
  if(E.prac){
   document.querySelectorAll('.opt').forEach((x,i)=>{x.disabled=true;if(i===q.a)x.classList.add('ok')});
   if(!ok)b.classList.add('bad');
  }
  recordAnswer(ok?1:0,q.opts[idx],q);
 });
}

function alignSpeech(spoken,target){
 const clean=s=>(s||'').replace(/[^\u4e00-\u9fff]/g,'');
 const x=clean(spoken),y=clean(target);
 if(!y)return{score:0,html:target};
 const m=x.length,n=y.length,d=Array.from({length:m+1},()=>Array(n+1).fill(0));
 for(let i=1;i<=m;i++)for(let j=1;j<=n;j++)d[i][j]=x[i-1]===y[j-1]?d[i-1][j-1]+1:Math.max(d[i-1][j],d[i][j-1]);
 const matched=new Set();let i=m,j=n;
 while(i>0&&j>0){if(x[i-1]===y[j-1]){matched.add(j-1);i--;j--}else if(d[i-1][j]>=d[i][j-1])i--;else j--}
 let yi=0,html='';
 for(const ch of target){
  if(/[\u4e00-\u9fff]/.test(ch)){html+=`<span class="${matched.has(yi)?'ch-ok':'ch-bad'}">${ch}</span>`;yi++}
  else html+=ch;
 }
 return{score:d[m][n]/n,html};
}

function finish(){
 clearInterval(timer);stopMedia();E.done=true;
 const sec={};
 E.qs.forEach((q,i)=>{(sec[q.sk]=sec[q.sk]||[]).push(E.f[i]||0)});
 const sc={};for(const k in sec)sc[k]=Math.round(sec[k].reduce((a,b)=>a+b,0)/sec[k].length*100);
 const ks=Object.keys(sc);
 const max=E.mode==='hsk'?ks.length*100:100;
 const total=E.mode==='hsk'?ks.reduce((a,k)=>a+sc[k],0):Math.round(ks.reduce((a,k)=>a+sc[k],0)/ks.length);
 const pass=total>=(max*.6);
 const dt=new Date();
 (S.exams=S.exams||[]).push({d:dt.getDate()+'/'+(dt.getMonth()+1),lv:E.lv.replace('HSK','HSK '),mode:E.mode,score:total,max});
 S.exams=S.exams.slice(-30);touch();

 const wrong=E.qs.map((q,i)=>[q,i]).filter(([q,i])=>(E.f[i]||0)<1);
 const weakIds=new Set();
 wrong.forEach(([q])=>{
  if(q.wordIdx!==undefined)weakIds.add(q.wordIdx);
  else WORDS.forEach((w,idx)=>{if(w[3]===E.lv&&(q.raw||'').includes(w[0]))weakIds.add(idx)});
 });
 const weakArr=[...weakIds];

 app.innerHTML=`<div class="card"><div class="hz" style="font-size:60px;color:${pass?'#2a8':'#c33'}">${total}<span style="font-size:24px;color:#888">/${max}</span></div>
 <div class="vi">${pass?'🎉 Đạt':'Chưa đạt'} (cần ≥ ${Math.round(max*.6)})</div>
 ${ks.map(k=>`<div>${SKN[k]}: <b>${sc[k]}</b>/100</div>`).join('')}
 <small>Thời gian làm bài: ${Math.round((Date.now()-E.t0)/60000*10)/10} phút</small></div>
 ${weakArr.length?`<button class="btn" id="syncSrs" style="background:#2a8">🔄 Đưa ${weakArr.length} từ chưa vững vào Ôn tập ngay</button>`:''}
 <p><b>Xem lại ${wrong.length} câu sai / chưa trọn điểm</b></p>
 ${wrong.map(([q,i])=>`<div class="hist"><small>${SKN[q.sk]} · câu ${i+1}</small><br>Bạn trả lời: ${E.ans[i]||'(trống)'}<br>Đáp án: <b>${q.ex}</b></div>`).join('')||'<small>Tuyệt vời! Bạn làm đúng hết 👏</small>'}
 <button class="btn" id="again">Về menu Thi HSK</button>`;

 if($('#syncSrs'))$('#syncSrs').onclick=()=>{
  const d=day();
  weakArr.forEach(idx=>{S.cards[idx]={box:0,due:d}});
  save();
  $('#syncSrs').disabled=true;$('#syncSrs').textContent=`✅ Đã đưa ${weakArr.length} từ vào mục Ôn tập!`;
 };
 $('#again').onclick=()=>{E=null;exam()};
}
