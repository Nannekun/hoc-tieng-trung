// Chuyên mục Ôn luyện Từ vựng & Giao tiếp theo 5 Chủ đề thực chiến
let T_ID=null,T_SUB='vocab',T_VMODE='srs',T_CMODE='sents',T_DLG=0,T_LINE=null,T_RQ=null,T_TEST=null;

function topics(){
 if(!T_ID){renderTopicList();return}
 const t=TOPICS.find(x=>x.id===T_ID);
 if(!t){T_ID=null;renderTopicList();return}
 if(T_SUB==='vocab')renderTopicVocab(t);
 else if(T_SUB==='comm')renderTopicComm(t);
 else if(T_SUB==='reflex')renderTopicReflex(t);
 else renderTopicTest(t);
}

function renderTopicList(){
 const tc=S.topicCards||{},ts=S.topicSents||{},tcr=S.topicCerts||{};
 const tw=TOPICS.reduce((a,t)=>a+t.words.length,0),tsTot=TOPICS.reduce((a,t)=>a+t.sents.length,0);
 const lw=Object.keys(tc).length,ls=Object.keys(ts).filter(k=>ts[k]).length,cc=TOPICS.filter(t=>tcr[t.id]&&tcr[t.id].passed).length;
 app.innerHTML=`<div class="stat" style="grid-template-columns:1fr 1fr 1fr;margin-bottom:14px">
  <div><b style="font-size:18px">${lw}/${tw}</b><small>Từ chuyên ngành</small></div>
  <div><b style="font-size:18px">${ls}/${tsTot}</b><small>Câu giao tiếp</small></div>
  <div><b style="font-size:18px">🏅 ${cc}/${TOPICS.length}</b><small>Chủ đề đạt</small></div>
 </div>
 <p style="font-weight:800;margin:0 0 4px">🏭 Ôn luyện theo Chủ đề Thực tế</p>
 <small style="display:block;margin-bottom:12px">Từ vựng, mẫu câu và hội thoại đi học, đi làm, cơ khí, điện và tự động hóa nhà xưởng.</small>
 ${TOPICS.map(t=>{
  const wDone=t.words.filter((_,i)=>tc[`${t.id}:${i}`]).length;
  const sDone=t.sents.filter((_,i)=>ts[`${t.id}:${i}`]).length;
  const pct=Math.round((wDone+sDone)/(t.words.length+t.sents.length)*100);
  const cert=tcr[t.id],ok=cert&&cert.passed;
  return`<div class="lv-card ${ok?'done':''}" data-tid="${t.id}" style="cursor:pointer;border-color:${ok?'#10B981':t.border}">
   <div class="prog-top" style="margin-bottom:8px">
    <span style="display:flex;align-items:center;gap:10px"><span style="font-size:24px;background:${t.bg};width:42px;height:42px;border-radius:12px;display:inline-flex;align-items:center;justify-content:center">${t.icon}</span>
    <span><b>${t.title}</b><br><small style="font-weight:500">${t.sub}</small></span></span>
    <span class="st-badge" style="background:${ok?'#D1FAE5':t.bg};color:${ok?'#059669':t.color}">${ok?`🏅 ${cert.score}/100`:`${pct}%`}</span>
   </div>
   <div class="bar"><div class="fill" style="width:${pct}%;background:${ok?'#10B981':t.color}"></div></div>
   <div class="prog-foot"><span>Từ vựng: ${wDone}/${t.words.length}</span><span>Giao tiếp: ${sDone}/${t.sents.length} câu · ${t.dialogues.length} hội thoại</span></div>
  </div>`;
 }).join('')}`;
 document.querySelectorAll('[data-tid]').forEach(el=>el.onclick=()=>{
  T_ID=el.dataset.tid;T_SUB='vocab';T_VMODE='srs';T_CMODE='sents';T_DLG=0;T_LINE=null;T_RQ=null;T_TEST=null;topics();
 });
}

function topicHead(t){
 const subs=[['vocab','📇 Từ vựng'],['comm','💬 Giao tiếp'],['reflex','⚡ Phản xạ'],['test','🎓 Test chủ đề']];
 return`<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px">
  <button id="tBack" style="border:0;background:#E2E8F0;border-radius:999px;padding:6px 12px;font-weight:700;font-size:13px;cursor:pointer">← Chủ đề</button>
  <span class="st-badge" style="background:${t.bg};color:${t.color}">${t.icon} ${t.title}</span>
 </div>
 <div class="lv-scroll">${subs.map(([k,lb])=>`<button class="lv-chip tsub" data-s="${k}" style="${T_SUB===k?`background:${t.color};border-color:${t.color};color:#fff`:''}">${lb}</button>`).join('')}</div>`;
}

function bindTopicHead(t){
 $('#tBack').onclick=()=>{if(typeof stopMedia==='function')stopMedia();T_ID=null;T_TEST=null;topics()};
 document.querySelectorAll('.tsub').forEach(b=>b.onclick=()=>{if(typeof stopMedia==='function')stopMedia();T_SUB=b.dataset.s;T_RQ=null;topics()});
}

function nextTopicCard(t){
 const d=day(),tc=S.topicCards||{};
 const due=t.words.map((_,i)=>({i,c:tc[`${t.id}:${i}`]})).filter(x=>x.c&&x.c.due<=d).sort((a,b)=>a.c.due-b.c.due);
 if(due.length)return{i:due[0].i,due:due.length};
 const nw=t.words.findIndex((_,i)=>!tc[`${t.id}:${i}`]);
 return nw>=0?{i:nw,isNew:1,due:0}:null;
}

function renderTopicVocab(t){
 const seg=`<div class="row" style="margin:0 0 12px">
  <button class="btn vm" data-vm="srs" style="background:${T_VMODE==='srs'?'#0F172A':'#E2E8F0'};color:${T_VMODE==='srs'?'#fff':'#334155'};padding:10px">📇 Lật thẻ SRS</button>
  <button class="btn vm" data-vm="book" style="background:${T_VMODE==='book'?'#0F172A':'#E2E8F0'};color:${T_VMODE==='book'?'#fff':'#334155'};padding:10px">🔍 Sổ tay tra cứu (${t.words.length})</button>
 </div>`;
 const bindSeg=()=>document.querySelectorAll('.vm').forEach(b=>b.onclick=()=>{T_VMODE=b.dataset.vm;renderTopicVocab(t)});

 if(T_VMODE==='book'){
  app.innerHTML=topicHead(t)+seg+`<input class="hzin" id="tSearch" type="text" placeholder="🔍 Tìm tiếng Việt, Pinyin hoặc chữ Hán..." style="font-size:14px;text-align:left;margin:0 0 10px"><div id="bookList"></div>`;
  bindTopicHead(t);bindSeg();
  const drawList=(q)=>{
   const ql=(q||'').trim().toLowerCase(),tc=S.topicCards||{};
   const items=t.words.map((w,i)=>({w,i})).filter(({w})=>!ql||w[0].includes(q.trim())||w[1].toLowerCase().includes(ql)||w[2].toLowerCase().includes(ql));
   $('#bookList').innerHTML=items.map(({w,i})=>`<div class="hist bkrow" data-wi="${i}" style="display:flex;justify-content:space-between;align-items:center;cursor:pointer;border:1px solid #E2E8F0">
    <div><b style="font-size:17px">${w[0]}</b> <span style="color:#DC2626;font-weight:600;font-size:13px">${w[1]}</span><br><small style="color:#475569">${w[2]}</small></div>
    <span>${tc[`${t.id}:${i}`]?'✅ ':''}🔊</span>
   </div>`).join('')||'<small>Không tìm thấy từ phù hợp.</small>';
   document.querySelectorAll('.bkrow').forEach(el=>el.onclick=()=>speak(t.words[+el.dataset.wi][0]));
  };
  drawList('');
  $('#tSearch').oninput=e=>drawList(e.target.value);
  return;
 }

 const c=nextTopicCard(t);
 if(!c){
  app.innerHTML=topicHead(t)+seg+`<div class="card"><div style="font-size:44px">🎉</div><div class="vi">Đã ôn xong tất cả từ chủ đề này hôm nay!</div><small>Chuyển qua mục 💬 Giao tiếp, ⚡ Phản xạ hoặc 🎓 Test chủ đề nhé.</small></div>`;
  bindTopicHead(t);bindSeg();return;
 }
 const w=t.words[c.i],key=`${t.id}:${c.i}`,box=(S.topicCards&&S.topicCards[key])?S.topicCards[key].box:0;let shown=false;
 const draw=()=>{
  app.innerHTML=topicHead(t)+seg+`<div class="prog-foot" style="margin:0 0 8px"><span>${c.isNew?'✨ Từ mới':'🔁 Cần ôn: '+c.due}</span><span>Mức nhớ: ${box}/6</span></div>
  <div class="card" id="tcCard" style="justify-content:space-between">
   <div class="card-top"><span class="st-badge" style="background:${t.bg};color:${t.color}">${t.title}</span>
    <div class="dots">${[0,1,2,3,4,5].map(x=>`<span class="dot" style="${x<box?`background:${box>=4?'#10B981':t.color}`:''}"></span>`).join('')}</div></div>
   <div style="padding:18px 0;display:flex;flex-direction:column;gap:10px">
    <div class="hz" id="tcHz" style="${w[0].length>=4?'font-size:44px':''}">${w[0]}</div>
    ${shown?`<div class="py-pill">${w[1]}</div><div class="vi">${w[2]}</div>`:'<small>Chạm vào thẻ để xem pinyin & nghĩa</small>'}
    <div id="tcSpkRes"></div>
   </div><div></div>
  </div>
  <div class="row"><button class="btn" id="tsp" style="background:#334155;color:#fff">🔊 Nghe chuẩn</button><button class="btn" id="tsp2" style="background:#64748B;color:#fff">🐢 Nghe chậm</button></div>
  <button class="btn" id="tspMic" style="background:#059669;color:#fff">🎤 Đọc theo & Chấm điểm</button>
  ${shown?`<div class="row"><button class="btn b0" data-tr="0">Quên</button><button class="btn b1" data-tr="1">Khó</button><button class="btn b2" data-tr="2">Nhớ</button></div>`:''}`;
  bindTopicHead(t);bindSeg();
  $('#tsp').onclick=()=>speak(w[0]);$('#tsp2').onclick=()=>speak(w[0],.65);
  $('#tspMic').onclick=()=>startVocabSpeaking({targetText:w[0],btnEl:$('#tspMic'),resEl:$('#tcSpkRes'),hzEl:$('#tcHz'),defaultLabel:'🎤 Đọc theo & Chấm điểm'});
  $('#tcCard').onclick=()=>{if(!shown){shown=true;speak(w[0]);draw()}};
  document.querySelectorAll('[data-tr]').forEach(b=>b.onclick=()=>{
   const r=+b.dataset.tr,prev=(S.topicCards&&S.topicCards[key])||{box:0};
   let nb=r===0?0:r===1?Math.max(1,prev.box):Math.min(6,prev.box+1);if(r===2&&prev.box===0)nb=1;
   S.topicCards=S.topicCards||{};S.topicCards[key]={box:nb,due:day()+(r===0?0:INT[nb])};touch();renderTopicVocab(t);
  });
 };
 draw();setTimeout(()=>speak(w[0]),160);
}

function renderTopicComm(t){
 const seg=`<div class="row" style="margin:0 0 12px">
  <button class="btn cm" data-cm="sents" style="background:${T_CMODE==='sents'?'#0F172A':'#E2E8F0'};color:${T_CMODE==='sents'?'#fff':'#334155'};padding:10px">🗣️ Mẫu câu (${t.sents.length})</button>
  <button class="btn cm" data-cm="dlg" style="background:${T_CMODE==='dlg'?'#0F172A':'#E2E8F0'};color:${T_CMODE==='dlg'?'#fff':'#334155'};padding:10px">🎭 Hội thoại (${t.dialogues.length})</button>
 </div>`;
 const bindSeg=()=>document.querySelectorAll('.cm').forEach(b=>b.onclick=()=>{if(typeof stopMedia==='function')stopMedia();T_CMODE=b.dataset.cm;renderTopicComm(t)});

 if(T_CMODE==='sents'){
  const ts=S.topicSents||{};
  app.innerHTML=topicHead(t)+seg+t.sents.map((s,i)=>{
   const txt=s[0].replace(/ /g,''),key=`${t.id}:${i}`,done=!!ts[key];
   return`<div class="lv-card ${done?'done':''}" style="border-color:${done?'#10B981':'#E2E8F0'}">
    <div class="prog-top" style="margin-bottom:8px"><span class="st-badge" style="background:${t.bg};color:${t.color}">${s[3]}</span>
     <button class="sdone" data-si="${i}" style="border:0;border-radius:999px;padding:4px 10px;font-size:11px;font-weight:700;cursor:pointer;background:${done?'#10B981':'#E2E8F0'};color:${done?'#fff':'#334155'}">${done?'✅ Đã nắm':'Đánh dấu đã nắm'}</button>
    </div>
    <div id="shz-${i}" style="font-size:19px;font-weight:700;line-height:1.45">${txt}</div>
    <div style="color:#DC2626;font-weight:600;font-size:13px;margin-top:4px">${s[1]}</div>
    <div style="color:#334155;font-size:14px;margin-top:4px">${s[2]}</div>
    <div id="srs-${i}"></div>
    <div class="row"><button class="btn spk" data-tx="${txt}" style="background:#334155;color:#fff;padding:9px;font-size:13px">🔊 Nghe</button>
     <button class="btn spks" data-tx="${txt}" style="background:#64748B;color:#fff;padding:9px;font-size:13px">🐢 Chậm</button>
     <button class="btn smic" data-si="${i}" data-tx="${txt}" style="background:#059669;color:#fff;padding:9px;font-size:13px">🎤 Chấm đọc</button></div>
   </div>`;
  }).join('');
  bindTopicHead(t);bindSeg();
  document.querySelectorAll('.sdone').forEach(b=>b.onclick=()=>{const k=`${t.id}:${b.dataset.si}`;S.topicSents=S.topicSents||{};S.topicSents[k]=!S.topicSents[k];touch();renderTopicComm(t)});
  document.querySelectorAll('.spk').forEach(b=>b.onclick=()=>speak(b.dataset.tx));
  document.querySelectorAll('.spks').forEach(b=>b.onclick=()=>speak(b.dataset.tx,.65));
  document.querySelectorAll('.smic').forEach(b=>b.onclick=()=>startVocabSpeaking({targetText:b.dataset.tx,btnEl:b,resEl:$('#srs-'+b.dataset.si),hzEl:$('#shz-'+b.dataset.si),defaultLabel:'🎤 Chấm đọc'}));
  return;
 }

 const dlg=t.dialogues[T_DLG]||t.dialogues[0];
 app.innerHTML=topicHead(t)+seg+`<div class="row" style="margin:0 0 10px">${t.dialogues.map((_,i)=>`<button class="btn dtab" data-di="${i}" style="padding:9px;background:${T_DLG===i?t.color:'#fff'};color:${T_DLG===i?'#fff':'#334155'};border:1px solid ${T_DLG===i?t.color:'#E2E8F0'}">Tình huống ${i+1}</button>`).join('')}</div>
 <div class="lv-card" style="border-color:#E2E8F0">
  <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:10px">
   <span style="font-weight:800">🎭 ${dlg.title}</span>
   <button id="dlgPlayAll" style="border:0;background:${t.color};color:#fff;border-radius:999px;padding:6px 12px;font-size:12px;font-weight:700;cursor:pointer;white-space:nowrap">▶️ Nghe cả đoạn</button>
  </div>
  ${dlg.lines.map((ln,i)=>{const me=ln[0]==='Bạn';return`<div class="dlg-bub" data-bi="${i}" style="border-radius:14px;padding:10px 12px;margin-bottom:8px;transition:all .2s;${me?'background:#FEF2F2;border:1px solid #FECACA;margin-left:16px':'background:#F1F5F9;border:1px solid transparent;margin-right:16px'}">
   <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:4px"><b style="font-size:12px;color:${me?t.color:'#475569'}">${ln[0]}</b>
    <span><button class="lspk" data-li="${i}" style="border:0;background:none;cursor:pointer;font-size:15px">🔊</button>
    <button class="lprac" data-li="${i}" style="border:0;background:none;cursor:pointer;font-size:12px;font-weight:700;color:${t.color}">🎤 Tập nói</button></span></div>
   <div style="font-size:16px;font-weight:700">${ln[1]}</div><div style="font-size:12px;color:#DC2626;font-weight:600">${ln[2]}</div><div style="font-size:13px;color:#334155">${ln[3]}</div>
  </div>`}).join('')}
 </div>
 <div class="lv-card" id="dlgPrac"><b>🎙️ Luyện nói & Chấm phát âm hội thoại</b><br><small>${T_LINE?'':'Chạm "🎤 Tập nói" trên câu thoại ở trên để luyện đọc và chấm điểm.'}</small></div>`;
 bindTopicHead(t);bindSeg();
 let playingAll=false;
 const setHl=(idx)=>document.querySelectorAll('.dlg-bub').forEach(el=>el.classList.toggle('dlg-active',+el.dataset.bi===idx));
 $('#dlgPlayAll').onclick=()=>{
  if(playingAll){playingAll=false;if(typeof stopSpeak==='function')stopSpeak();setHl(-1);$('#dlgPlayAll').textContent='▶️ Nghe cả đoạn';return}
  playingAll=true;$('#dlgPlayAll').textContent='⏹️ Dừng nghe';
  if(typeof speakDialogueLines==='function'){
   speakDialogueLines(dlg.lines.map(l=>l[1]),undefined,idx=>setHl(idx),()=>{playingAll=false;setHl(-1);if($('#dlgPlayAll'))$('#dlgPlayAll').textContent='▶️ Nghe cả đoạn'});
  }
 };
 document.querySelectorAll('.dtab').forEach(b=>b.onclick=()=>{if(typeof stopSpeak==='function')stopSpeak();T_DLG=+b.dataset.di;T_LINE=null;renderTopicComm(t)});
 document.querySelectorAll('.lspk').forEach(b=>b.onclick=()=>{playingAll=false;setHl(+b.dataset.li);speak(dlg.lines[+b.dataset.li][1],undefined,()=>setHl(-1))});
 document.querySelectorAll('.lprac').forEach(b=>b.onclick=()=>{T_LINE=dlg.lines[+b.dataset.li];drawLinePrac(t)});
 if(T_LINE)drawLinePrac(t);
}

function drawLinePrac(t){
 const ln=T_LINE,box=$('#dlgPrac');if(!ln||!box)return;
 const canRec=!!(navigator.mediaDevices&&navigator.mediaDevices.getUserMedia&&window.MediaRecorder);
 box.innerHTML=`<b>🎙️ Tập nói: ${ln[0]}</b><div id="dlHz" style="font-size:18px;font-weight:700;margin:6px 0">${ln[1]}</div>
 <div style="font-size:13px;color:#DC2626;font-weight:600">${ln[2]}</div><div style="font-size:13px;color:#475569;margin-bottom:8px">${ln[3]}</div>
 <div id="dlRs"></div>
 <div class="row" style="margin-bottom:8px"><button class="btn" id="dlSpk" style="background:#334155;color:#fff;padding:9px;font-size:13px">🔊 Nghe mẫu</button><button class="btn" id="dlSpkS" style="background:#64748B;color:#fff;padding:9px;font-size:13px">🐢 Nghe chậm</button></div>
 <div class="row">${SR?'<button class="btn" id="dlMic" style="background:'+t.color+';color:#fff">🎤 Bấm để chấm phát âm</button>':''}
 ${canRec?'<button class="btn" id="dlRec" style="background:#475569;color:#fff">⏺️ Ghi âm</button><button class="btn" id="dlPly" style="background:#059669;color:#fff;display:none">▶️ Nghe lại</button>':''}</div>`;
 $('#dlSpk').onclick=()=>speak(ln[1]);
 $('#dlSpkS').onclick=()=>speak(ln[1],.65);
 if(SR&&$('#dlMic'))$('#dlMic').onclick=()=>{
  if(srObj){try{srObj.stop()}catch(e){}return}
  if(typeof stopSpeak==='function')stopSpeak();
  const r=new SR();srObj=r;r.lang='zh-CN';r.interimResults=true;
  let finalTxt='',done=false;
  $('#dlMic').textContent='⏹️ Đang nghe…';
  $('#dlRs').innerHTML='<small style="color:#2563EB">🎙️ Hãy đọc to rõ câu thoại trên…</small>';
  const showRes=(txt)=>{
   if(done||!txt)return;done=true;srObj=null;
   const res=alignSpeech(txt,ln[1]),pct=Math.round(res.score*100);
   $('#dlHz').innerHTML=res.html;
   $('#dlRs').innerHTML=`<small>Bạn nói: <b>${txt}</b> · Khớp: <b style="color:${pct>=80?'#059669':pct>=50?'#D97706':'#DC2626'}">${pct}%</b></small>`;
   $('#dlMic').textContent='🎤 Thử lại';
  };
  r.onresult=ev=>{
   let interim='';
   for(let k=ev.resultIndex;k<ev.results.length;k++){
    if(ev.results[k].isFinal)finalTxt+=ev.results[k][0].transcript;
    else interim+=ev.results[k][0].transcript;
   }
   const live=(finalTxt+interim).trim();
   if(live&&!done)$('#dlRs').innerHTML=`<small style="color:#2563EB">🎙️ Đang nhận diện: <b>${live}</b></small>`;
   if(finalTxt.trim())showRes(finalTxt.trim());
  };
  r.onerror=()=>{srObj=null;$('#dlMic').textContent='🎤 Thử lại'};
  r.onend=()=>{const cur=finalTxt.trim();srObj=null;if(!done&&cur)showRes(cur);else if(!done&&$('#dlMic'))$('#dlMic').textContent='🎤 Bấm để chấm phát âm'};
  try{r.start()}catch(e){srObj=null}
 };
 if(canRec&&$('#dlRec'))$('#dlRec').onclick=async()=>{
  if(recObj&&recObj.state==='recording'){recObj.stop();$('#dlRec').textContent='⏺️ Ghi lại';return}
  try{stopMedia();recChunks=[];micStream=await navigator.mediaDevices.getUserMedia({audio:true});recObj=new MediaRecorder(micStream);
   recObj.ondataavailable=e=>{if(e.data.size>0)recChunks.push(e.data)};
   recObj.onstop=()=>{if(micStream){micStream.getTracks().forEach(x=>x.stop());micStream=null}recUrl=URL.createObjectURL(new Blob(recChunks));$('#dlPly').style.display='block';$('#dlPly').onclick=()=>new Audio(recUrl).play()};
   recObj.start();$('#dlRec').textContent='⏹️ Dừng'}catch(e){alert('Không truy cập được micro.')}
 };
}

function makeTopicRQ(t){
 const qt=['py','vi','hz','ls'][rnd(4)];
 if(qt==='ls'){const s=t.sents[rnd(t.sents.length)],txt=s[0].replace(/ /g,''),o=shuf([s,...pick(t.sents.filter(x=>x!==s),3)]);
  return{qt,say:txt,hz:txt,py:s[1],vi:s[2],opts:o.map(x=>x[2]),a:o.indexOf(s)}}
 const w=t.words[rnd(t.words.length)],d=pick(t.words.filter(x=>x[0]!==w[0]&&x[1]!==w[1]&&x[2]!==w[2]),3),o=shuf([w,...d]);
 return{qt,say:w[0],hz:w[0],py:w[1],vi:w[2],opts:o.map(x=>qt==='py'?x[1]:qt==='vi'?x[2]:x[0]),raw:o,a:o.indexOf(w)};
}

function renderTopicReflex(t){
 if(!T_RQ)T_RQ=makeTopicRQ(t);
 const q=T_RQ,hint=q.qt==='py'?'Chọn cách đọc Pinyin đúng':q.qt==='vi'?'Chọn nghĩa chuyên ngành đúng':q.qt==='hz'?'Chọn chữ Hán đúng':'🔊 Nghe câu giao tiếp và chọn ý đúng';
 app.innerHTML=topicHead(t)+`<div class="card" id="trCard" style="min-height:190px">
  <span class="st-badge" style="position:absolute;top:14px;left:14px;background:${t.bg};color:${t.color}">${t.title}</span>
  ${q.qt==='ls'?`<button class="btn" id="trPlay" style="background:#334155;width:auto;padding:12px 20px;margin:14px auto 0">🔊 Nghe câu giao tiếp</button>`:`<div class="${q.qt==='hz'?'vi':'hz'}" style="${q.qt==='hz'?'font-size:24px':q.hz.length>=4?'font-size:42px':''};margin-top:8px">${q.qt==='hz'?q.vi:q.hz}</div>`}
  <small>${hint}</small></div>
 ${q.opts.map((o,i)=>`<button class="btn opt" data-i="${i}"><span class="okey">${LTRS[i]}</span><span>${o}</span></button>`).join('')}<div id="trNx"></div>`;
 bindTopicHead(t);
 if(q.qt==='ls'){speak(q.say);$('#trPlay').onclick=()=>speak(q.say)}
 document.querySelectorAll('.opt').forEach(b=>b.onclick=()=>{
  document.querySelectorAll('.opt').forEach((x,i)=>{x.disabled=true;if(i===q.a)x.classList.add('ok');
   if(q.raw){const sp=x.querySelectorAll('span')[1];if(q.qt==='py')sp.textContent=`${q.opts[i]} (${q.raw[i][0]})`;else if(q.qt==='hz')sp.textContent=`${q.opts[i]} · ${q.raw[i][1]}`}});
  if(+b.dataset.i!==q.a)b.classList.add('bad');else touch();
  $('#trCard').innerHTML=`<span class="st-badge" style="position:absolute;top:14px;left:14px;background:${t.bg};color:${t.color}">${t.title}</span><div class="hz" style="${q.hz.length>=6?'font-size:26px;line-height:1.4':q.hz.length>=4?'font-size:42px':''};margin-top:10px">${q.hz}</div><div class="py-pill">${q.py}</div><div class="vi">${q.vi}</div>`;
  speak(q.say);$('#trNx').innerHTML=`<div class="row" style="margin-top:12px"><button class="btn" style="background:#334155;color:#fff">🔊 Nghe</button><button class="btn" style="background:${t.color};color:#fff">Câu tiếp →</button></div>`;
  const bs=$('#trNx').querySelectorAll('button');bs[0].onclick=()=>speak(q.say);bs[1].onclick=()=>{T_RQ=null;renderTopicReflex(t)};
 });
}

function buildTopicTest(t){
 const qs=[],wi=shuf(t.words.map((_,i)=>i)),si=shuf(t.sents.map((_,i)=>i));
 for(let k=0;k<3;k++){const idx=wi[k%wi.length],w=t.words[idx],d=pick(t.words.filter(x=>x[2]!==w[2]),3),o=shuf([w,...d]);
  qs.push({sk:'Nghe 🎧',wordIdx:idx,say:w[0],q:'🔊 Nghe từ chuyên ngành và chọn nghĩa đúng',opts:o.map(x=>x[2]),a:o.indexOf(w),ex:`${w[0]} (${w[1]}) = ${w[2]}`})}
 for(let k=0;k<2;k++){const s=t.sents[si[k%si.length]],txt=s[0].replace(/ /g,''),d=pick(t.sents.filter(x=>x!==s),3),o=shuf([s,...d]);
  qs.push({sk:'Nghe 🎧',say:txt,q:'🔊 Nghe câu giao tiếp và chọn nghĩa đúng',opts:o.map(x=>x[2]),a:o.indexOf(s),ex:`${txt} (${s[1]}) = ${s[2]}`})}
 for(let k=3;k<8;k++){const idx=wi[k%wi.length],w=t.words[idx],isPy=k>=6,d=pick(t.words.filter(x=>x[0]!==w[0]&&x[1]!==w[1]&&x[2]!==w[2]),3),o=shuf([w,...d]);
  qs.push({sk:'Đọc & Pinyin 📖',wordIdx:idx,q:(isPy?'Chọn cách đọc Pinyin đúng:':'Chọn nghĩa tiếng Việt đúng:')+`<div class="hz2">${w[0]}</div>`,opts:o.map(x=>isPy?x[1]:x[2]),a:o.indexOf(w),ex:`${w[0]} (${w[1]}) = ${w[2]}`})}
 for(let k=2;k<7;k++){const s=t.sents[si[k%si.length]],toks=s[0].split(' '),clean=toks.join('');let scr=shuf(toks);if(scr.join('')===clean&&toks.length>1)scr=toks.slice().reverse();
  qs.push({sk:'Ghép câu ✍️',type:'order',tokens:scr,a:clean,vi:s[2],ex:`${clean} (${s[1]}) = ${s[2]}`})}
 return qs;
}

function renderTopicTest(t){
 const cert=S.topicCerts&&S.topicCerts[t.id];
 if(!T_TEST){
  app.innerHTML=topicHead(t)+`<div class="card"><div style="font-size:46px">${cert&&cert.passed?'🏅':'🎓'}</div>
   <div class="vi">Kiểm tra tổng kết: ${t.title}</div>
   <small>15 câu thực chiến (5 Nghe · 5 Đọc & Pinyin · 5 Ghép câu giao tiếp). Đạt ≥ 70/100 để mở khóa huy hiệu thành thạo chủ đề!${cert&&cert.passed?` (Cao nhất: ${cert.score}/100)`:''}</small>
   <button class="btn" id="stTopicTest" style="background:${t.color}">${cert&&cert.passed?'🔄 Thi lại nâng điểm':'🚀 Bắt đầu Test Chủ đề'}</button></div>`;
  bindTopicHead(t);$('#stTopicTest').onclick=()=>{T_TEST={qs:buildTopicTest(t),i:0,f:[],ans:[],done:false};renderTopicTest(t)};
  return;
 }
 if(T_TEST.done){
  const wrong=T_TEST.qs.map((q,i)=>[q,i]).filter(([,i])=>T_TEST.f[i]<1);
  const weakW=[...new Set(wrong.map(([q])=>q.wordIdx).filter(x=>x!==undefined))];
  app.innerHTML=topicHead(t)+`<div class="card"><div class="hz" style="font-size:56px;color:${T_TEST.passed?'#059669':'#DC2626'}">${T_TEST.score}<span style="font-size:22px;color:#64748B">/100</span></div>
   <div class="vi">${T_TEST.passed?`🏅 Thành thạo chủ đề ${t.title}!`:'Chưa đạt (cần ≥ 70/100)'}</div></div>
   ${weakW.length?`<button class="btn" id="syncTW" style="background:#0D9488">🔄 Ôn lại ${weakW.length} từ chưa vững</button>`:''}
   <p style="font-weight:800;margin:14px 0 6px">Xem lại ${wrong.length} câu sai</p>
   ${wrong.map(([q,i])=>`<div class="hist"><small>${q.sk} · câu ${i+1}</small><br>Bạn: ${T_TEST.ans[i]}<br>Đáp án: <b>${q.ex}</b></div>`).join('')||'<small>Tuyệt vời! Bạn làm đúng hết cả 15 câu 👏</small>'}
   <button class="btn" id="bkTT" style="background:#1E293B">Quay lại</button>`;
  bindTopicHead(t);
  if($('#syncTW'))$('#syncTW').onclick=()=>{const d=day();S.topicCards=S.topicCards||{};weakW.forEach(wi=>{S.topicCards[`${t.id}:${wi}`]={box:0,due:d}});save();$('#syncTW').disabled=true;$('#syncTW').textContent=`✅ Đã đưa ${weakW.length} từ vào mục Từ vựng!`};
  $('#bkTT').onclick=()=>{T_TEST=null;renderTopicTest(t)};return;
 }

 const q=T_TEST.qs[T_TEST.i],pct=Math.round((T_TEST.i+1)/T_TEST.qs.length*100);
 const top=topicHead(t)+`<div class="prog-foot" style="margin:0 0 6px"><span>${q.sk} · Câu ${T_TEST.i+1}/${T_TEST.qs.length}</span><span id="ttCancel" style="color:#DC2626;cursor:pointer">✕ Hủy</span></div>
  <div class="bar" style="height:6px;margin-bottom:12px"><div class="fill" style="height:6px;width:${pct}%;background:${t.color}"></div></div>`;
 const ans=(ok,txt)=>{
  T_TEST.f[T_TEST.i]=ok?1:0;T_TEST.ans[T_TEST.i]=txt;
  if(T_TEST.i+1>=T_TEST.qs.length){
   const sc=Math.round(T_TEST.f.reduce((a,b)=>a+b,0)/T_TEST.qs.length*100),okP=sc>=70,dt=new Date();
   if(okP){S.topicCerts=S.topicCerts||{};const pv=S.topicCerts[t.id];S.topicCerts[t.id]={passed:true,score:pv&&pv.score>sc?pv.score:sc,d:dt.getDate()+'/'+(dt.getMonth()+1)}}
   touch();T_TEST.done=true;T_TEST.score=sc;T_TEST.passed=okP;
  }else T_TEST.i++;
  renderTopicTest(t);
 };
 if(q.type==='order'){
  let built=[];const pool=q.tokens.map((tk,i)=>({tk,i,u:false}));
  const draw=()=>{app.innerHTML=top+`<div class="card" style="min-height:0"><small>Sắp xếp thành câu giao tiếp đúng</small><b>${q.vi}</b>
   <div class="zone">${built.map(b=>`<span class="tk sel" data-b="${b.i}">${b.tk}</span>`).join('')||'<small>Chạm thẻ từ bên dưới để ghép…</small>'}</div></div>
   <div style="margin:10px 0">${pool.filter(p=>!p.u).map(p=>`<span class="tk" data-p="${p.i}">${p.tk}</span>`).join('')}</div>
   <button class="btn" id="ttOk" style="background:${t.color}">Xong</button>`;
   bindTopicHead(t);$('#ttCancel').onclick=()=>{T_TEST=null;renderTopicTest(t)};
   document.querySelectorAll('[data-p]').forEach(e=>e.onclick=()=>{const p=pool[+e.dataset.p];p.u=true;built.push(p);draw()});
   document.querySelectorAll('[data-b]').forEach(e=>e.onclick=()=>{const p=pool[+e.dataset.b];p.u=false;built=built.filter(x=>x!==p);draw()});
   $('#ttOk').onclick=()=>{const r=built.map(b=>b.tk).join('');ans(r===q.a,r||'(trống)')}};
  draw();return;
 }
 app.innerHTML=top+`<div class="card" style="min-height:0">${q.q}${q.say?'<button class="btn" id="ttPlay" style="background:#334155">🔊 Nghe lại</button>':''}</div>`+
  q.opts.map((o,i)=>`<button class="btn opt" data-i="${i}"><span class="okey">${LTRS[i]}</span><span>${o}</span></button>`).join('');
 bindTopicHead(t);$('#ttCancel').onclick=()=>{T_TEST=null;renderTopicTest(t)};
 if(q.say){speak(q.say);$('#ttPlay').onclick=()=>speak(q.say)}
 document.querySelectorAll('.opt').forEach(b=>b.onclick=()=>ans(+b.dataset.i===q.a,q.opts[+b.dataset.i]));
}
