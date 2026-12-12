// Bộ phát âm & Chấm phát âm Tiếng Trung nâng cấp (speech.js)
// - Khắc phục triệt để lỗi mất tiếng khi đổi giọng (chống lỗi cancel/speak trùng tick & watchdog tự chuyển nguồn)
// - 3 tầng dự phòng: Giọng máy (speechSynthesis) <-> Youdao Mandarin chuẩn Bắc Kinh <-> Google TTS
// - Tách câu dài & hội thoại theo mệnh đề tự nhiên, preload mượt
// - Hỗ trợ Luyện nói & Chấm điểm trực tiếp (Real-time Speech Recognition) ngay trên thẻ từ vựng & câu

const TTS = {
  voices: [],
  bestVoice: null,
  token: 0,
  speaking: false,
  timer: null,
  watchdog: null,
  audioA: null,
  audioB: null,
  activeAudio: null,
  lastEngine: 'Sẵn sàng',
  activeRec: null,
  listeners: new Set()
};

function _ttsNotify(isPlaying) {
  TTS.speaking = !!isPlaying;
  const btn = document.getElementById('audioBtn');
  if (btn) {
    btn.classList.toggle('speaking-pulse', TTS.speaking);
    btn.textContent = TTS.speaking ? '🔊…' : '🔊';
  }
  TTS.listeners.forEach(fn => { try { fn(TTS.speaking); } catch (e) {} });
}

function _rankZhVoice(v) {
  if (!v) return -1;
  const lang = String(v.lang || '').toLowerCase().replace('_', '-');
  const name = String(v.name || '').toLowerCase();
  if (!/^zh/.test(lang) && !/chinese|mandarin|putonghua|普通话|中文|国语/.test(name)) return -1;

  let score = 0;
  if (lang === 'zh-cn') score += 120;
  else if (lang.startsWith('zh-cn') || lang.startsWith('zh-hans')) score += 110;
  else if (lang === 'zh-tw') score += 65;
  else if (lang === 'zh-hk') score += 45;
  else score += 50;

  if (/natural|neural/.test(name)) score += 55;
  if (/xiaoxiao|yunxi|yunjian|xiaoyi|tingting|ting-ting|meijia|sinji|google\s*普通话|google.*chinese/.test(name)) score += 45;
  if (/enhanced|premium|siri/.test(name)) score += 35;
  if (v.localService) score += 18; // Ưu tiên giọng chạy ổn định không bị treo mạng
  return score;
}

function refreshZhVoices() {
  try {
    if (typeof speechSynthesis === 'undefined') return [];
    const all = speechSynthesis.getVoices() || [];
    const zh = all
      .map(v => ({ v, sc: _rankZhVoice(v) }))
      .filter(x => x.sc >= 0)
      .sort((a, b) => b.sc - a.sc)
      .map(x => x.v);
    TTS.voices = zh;
    if (typeof S !== 'undefined' && S.ttsVoice) {
      const picked = zh.find(v => v.voiceURI === S.ttsVoice || v.name === S.ttsVoice);
      TTS.bestVoice = picked || zh[0] || null;
    } else {
      TTS.bestVoice = zh[0] || null;
    }
    return zh;
  } catch (e) {
    return [];
  }
}

try {
  if (typeof speechSynthesis !== 'undefined') {
    refreshZhVoices();
    speechSynthesis.onvoiceschanged = refreshZhVoices;
  }
} catch (e) {}

function _makeAudio() {
  const a = new Audio();
  a.preload = 'auto';
  try { a.referrerPolicy = 'no-referrer'; } catch (e) {}
  return a;
}

function _ensureAudioPool() {
  if (!TTS.audioA) TTS.audioA = _makeAudio();
  if (!TTS.audioB) TTS.audioB = _makeAudio();
}

function _unlockWebAudio() {
  if (window._zhAudioUnlocked) return;
  window._zhAudioUnlocked = true;
  try {
    _ensureAudioPool();
    [TTS.audioA, TTS.audioB].forEach(a => {
      a.muted = true;
      const p = a.play();
      if (p && p.catch) p.catch(() => {});
      a.pause();
      a.muted = false;
    });
  } catch (e) {}
  refreshZhVoices();
}
document.addEventListener('touchstart', _unlockWebAudio, { once: true, passive: true });
document.addEventListener('click', _unlockWebAudio, { once: true, passive: true });

function cleanZhSpeechText(raw) {
  let s = String(raw || '');
  s = s.replace(/(^|\n)\s*[AB男女甲乙]\s*[:：]\s*/g, '$1');
  s = s.replace(/_+/g, '，');
  s = s.replace(/\s+/g, ' ').trim();
  return s;
}

function splitZhSegments(text, maxLen = 75) {
  const cleaned = cleanZhSpeechText(text);
  if (!cleaned) return [];
  if (cleaned.length <= maxLen) return [{ text: cleaned, pause: 0 }];

  const rawParts = cleaned
    .split(/([。！？；\n]+)/)
    .reduce((acc, cur) => {
      if (!cur) return acc;
      if (/^[。！？；\n]+$/.test(cur) && acc.length) acc[acc.length - 1] += cur;
      else acc.push(cur.trim());
      return acc;
    }, [])
    .filter(Boolean);

  const segs = [];
  for (const part of rawParts) {
    if (part.length <= maxLen) {
      segs.push({ text: part, pause: /[。！？；\n]$/.test(part) ? 220 : 120 });
      continue;
    }
    const subParts = part
      .split(/([，、,;]+)/)
      .reduce((acc, cur) => {
        if (!cur) return acc;
        if (/^[，、,;]+$/.test(cur) && acc.length) acc[acc.length - 1] += cur;
        else acc.push(cur.trim());
        return acc;
      }, [])
      .filter(Boolean);

    let buf = '';
    for (const sp of subParts) {
      if ((buf + sp).length > maxLen && buf) {
        segs.push({ text: buf.trim(), pause: 130 });
        buf = sp;
      } else {
        buf += sp;
      }
    }
    if (buf.trim()) {
      segs.push({ text: buf.trim(), pause: /[。！？；\n]$/.test(buf.trim()) ? 220 : 120 });
    }
  }
  return segs.length ? segs : [{ text: cleaned.slice(0, maxLen), pause: 0 }];
}

function _clearTimers() {
  if (TTS.timer) { clearTimeout(TTS.timer); TTS.timer = null; }
  if (TTS.watchdog) { clearTimeout(TTS.watchdog); TTS.watchdog = null; }
}

function stopSpeak() {
  TTS.token += 1;
  _clearTimers();
  try {
    if (TTS.audioA) { TTS.audioA.onended = null; TTS.audioA.onerror = null; TTS.audioA.pause(); }
    if (TTS.audioB) { TTS.audioB.onended = null; TTS.audioB.onerror = null; TTS.audioB.pause(); }
    TTS.activeAudio = null;
  } catch (e) {}
  let hadLocal = false;
  try {
    if (typeof speechSynthesis !== 'undefined' && (speechSynthesis.speaking || speechSynthesis.pending)) {
      hadLocal = true;
      speechSynthesis.cancel();
    }
  } catch (e) {}
  _ttsNotify(false);
  return hadLocal;
}

// 2 nguồn Online Mandarin chuẩn: Youdao (ưu tiên, siêu nét) -> Google TTS (dự phòng)
function _onlineUrls(text) {
  const q = encodeURIComponent(text);
  return [
    `https://dict.youdao.com/dictvoice?audio=${q}&le=zh&type=2`,
    `https://translate.google.com/translate_tts?ie=UTF-8&tl=zh-CN&client=tw-ob&q=${q}`
  ];
}

function _playOnlineSegments(segs, rate, token, onDone, allowLocalFallback = true) {
  _ensureAudioPool();
  const safeRate = Math.max(0.65, Math.min(1.25, rate || 0.9));
  let idx = 0;

  const playNext = (providerIdx = 0) => {
    if (token !== TTS.token) return;
    if (idx >= segs.length) {
      _ttsNotify(false);
      if (typeof onDone === 'function') onDone();
      return;
    }

    const cur = segs[idx];
    const next = segs[idx + 1];
    const urls = _onlineUrls(cur.text);
    const url = urls[providerIdx];

    if (!url) {
      // Cả 2 nguồn Online đều lỗi/chặn -> tự động chuyển sang giọng máy để KHÔNG BAO GIỜ câm tiếng!
      if (allowLocalFallback && typeof speechSynthesis !== 'undefined') {
        _playLocalSegments(segs.slice(idx), safeRate, token, false, onDone, true);
      } else {
        _ttsNotify(false);
        if (typeof onDone === 'function') onDone();
      }
      return;
    }

    const audio = idx % 2 === 0 ? TTS.audioA : TTS.audioB;
    const preloadAudio = idx % 2 === 0 ? TTS.audioB : TTS.audioA;
    TTS.activeAudio = audio;
    TTS.lastEngine = providerIdx === 0 ? '☁️ Online Bắc Kinh (Youdao)' : '☁️ Online dự phòng (Google)';

    audio.onended = null;
    audio.onerror = null;
    if (audio.src !== url) audio.src = url;
    audio.volume = 1;
    audio.playbackRate = safeRate;

    if (next && providerIdx === 0) {
      const nextUrl = _onlineUrls(next.text)[0];
      if (preloadAudio.src !== nextUrl) {
        preloadAudio.src = nextUrl;
        try { preloadAudio.load(); } catch (e) {}
      }
    }

    let settled = false;
    const failCur = () => {
      if (settled || token !== TTS.token) return;
      settled = true;
      _clearTimers();
      playNext(providerIdx + 1);
    };

    audio.onended = () => {
      if (settled || token !== TTS.token) return;
      settled = true;
      _clearTimers();
      idx++;
      if (idx >= segs.length) {
        _ttsNotify(false);
        if (typeof onDone === 'function') onDone();
      } else {
        TTS.timer = setTimeout(() => playNext(0), cur.pause || 110);
      }
    };
    audio.onerror = failCur;

    // Watchdog 3.5s nếu nguồn Online bị treo kết nối
    TTS.watchdog = setTimeout(() => {
      if (!settled && audio.currentTime === 0 && audio.paused) failCur();
    }, 3500);

    const p = audio.play();
    if (p && p.catch) {
      p.catch(() => failCur());
    }
  };

  _ttsNotify(true);
  playNext(0);
}

function _playLocalSegments(segs, rate, token, allowOnlineFallback, onDone, forceDefaultVoice = false) {
  const zhList = refreshZhVoices();
  let v = null;
  if (!forceDefaultVoice) {
    v = TTS.bestVoice || zhList[0] || null;
  } else {
    // Khi fallback, ưu tiên giọng localService=true (ổn định nhất, không cần mạng)
    v = zhList.find(x => x.localService) || zhList[0] || null;
  }

  const safeRate = Math.max(0.55, Math.min(1.35, rate || 0.9));
  let idx = 0;

  const playNext = () => {
    if (token !== TTS.token) return;
    if (idx >= segs.length) {
      _ttsNotify(false);
      if (typeof onDone === 'function') onDone();
      return;
    }
    const cur = segs[idx];
    try {
      const u = new SpeechSynthesisUtterance(cur.text);
      window._zhUtt = u;
      u.lang = v ? v.lang : 'zh-CN';
      if (v) u.voice = v;
      u.rate = safeRate;
      u.pitch = 1.0;
      u.volume = 1.0;
      TTS.lastEngine = v ? `📱 Giọng máy (${v.name})` : '📱 Giọng máy mặc định (zh-CN)';

      let started = false;
      let finished = false;

      const handleFail = () => {
        if (finished || token !== TTS.token) return;
        finished = true;
        _clearTimers();
        try { speechSynthesis.cancel(); } catch (e) {}
        // Nếu giọng được chọn bị lỗi/treo -> thử chuyển sang giọng Online chuẩn, hoặc giọng localService khác
        if (allowOnlineFallback) {
          _playOnlineSegments(segs.slice(idx), safeRate, token, onDone, false);
        } else if (!forceDefaultVoice && zhList.length > 1) {
          _playLocalSegments(segs.slice(idx), safeRate, token, false, onDone, true);
        } else {
          _ttsNotify(false);
          if (typeof onDone === 'function') onDone();
        }
      };

      u.onstart = () => {
        started = true;
        if (TTS.watchdog) { clearTimeout(TTS.watchdog); TTS.watchdog = null; }
      };
      u.onend = () => {
        if (finished || token !== TTS.token) return;
        finished = true;
        _clearTimers();
        idx++;
        if (idx >= segs.length) {
          _ttsNotify(false);
          if (typeof onDone === 'function') onDone();
        } else {
          TTS.timer = setTimeout(playNext, cur.pause || 120);
        }
      };
      u.onerror = handleFail;

      // Watchdog 1.5s: nếu giọng máy (nhất là giọng Microsoft Online bị kẹt) không bắt đầu đọc -> tự chuyển nguồn ngay!
      TTS.watchdog = setTimeout(() => {
        if (!started && !finished && token === TTS.token) handleFail();
      }, 1500);

      try { speechSynthesis.resume(); } catch (e) {}
      speechSynthesis.speak(u);
    } catch (e) {
      if (allowOnlineFallback && token === TTS.token) {
        _playOnlineSegments(segs.slice(idx), safeRate, token, onDone, false);
      } else {
        _ttsNotify(false);
      }
    }
  };

  _ttsNotify(true);
  playNext();
}

// Hàm phát âm chính toàn app
function speak(t, rate, onDone) {
  const defaultRate = (typeof S !== 'undefined' && S.ttsRate) ? Number(S.ttsRate) : 0.9;
  const finalRate = typeof rate === 'number' ? rate : defaultRate;
  const segs = splitZhSegments(t, 75);
  if (!segs.length) {
    if (typeof onDone === 'function') onDone();
    return;
  }

  // Ghi nhận xem trước khi stop có đang phát local speechSynthesis không (tránh lỗi cancel() nuốt câu mới trên Chrome/Safari)
  const hadLocal = stopSpeak();
  const token = TTS.token;
  const mode = (typeof S !== 'undefined' && S.ttsMode) ? S.ttsMode : 'auto';

  if (mode === 'online' || typeof speechSynthesis === 'undefined') {
    _playOnlineSegments(segs, finalRate, token, onDone, true);
    return;
  }

  const allVoices = speechSynthesis.getVoices() || [];
  const zhVoices = refreshZhVoices();
  if (mode === 'auto' && allVoices.length > 0 && !zhVoices.length) {
    _playOnlineSegments(segs, finalRate, token, onDone, true);
    return;
  }

  const startLocal = () => {
    if (token !== TTS.token) return;
    _playLocalSegments(segs, finalRate, token, true, onDone, false);
  };

  // Nếu vừa gọi cancel() thì chờ 65ms rồi mới speak() để Chrome/Edge/Safari không hủy nhầm câu mới!
  if (hadLocal) {
    TTS.timer = setTimeout(startLocal, 65);
  } else {
    startLocal();
  }
}

function speakDialogueLines(lines, rate, onLineChange, onAllDone) {
  if (!Array.isArray(lines) || !lines.length) return;
  const hadLocal = stopSpeak();
  const myToken = TTS.token;
  let i = 0;

  const nextLine = () => {
    if (myToken !== TTS.token) return;
    if (i >= lines.length) {
      if (typeof onLineChange === 'function') onLineChange(-1);
      if (typeof onAllDone === 'function') onAllDone();
      return;
    }
    if (typeof onLineChange === 'function') onLineChange(i);
    const txt = lines[i++];
    const defaultRate = (typeof S !== 'undefined' && S.ttsRate) ? Number(S.ttsRate) : 0.9;
    const finalRate = typeof rate === 'number' ? rate : defaultRate;
    const segs = splitZhSegments(txt, 75);
    const mode = (typeof S !== 'undefined' && S.ttsMode) ? S.ttsMode : 'auto';
    const doneOne = () => {
      if (myToken !== TTS.token) return;
      TTS.timer = setTimeout(nextLine, 320);
    };
    if (mode === 'online' || typeof speechSynthesis === 'undefined' || (mode === 'auto' && (speechSynthesis.getVoices() || []).length > 0 && !refreshZhVoices().length)) {
      _playOnlineSegments(segs, finalRate, myToken, doneOne, true);
    } else {
      _playLocalSegments(segs, finalRate, myToken, true, doneOne, false);
    }
  };
  if (hadLocal) TTS.timer = setTimeout(nextLine, 65);
  else nextLine();
}

// Chuẩn hóa số & dấu câu khi chấm phát âm
function normalizeZhForCompare(s) {
  const numMap = { '0':'零','1':'一','2':'二','3':'三','4':'四','5':'五','6':'六','7':'七','8':'八','9':'九' };
  let out = String(s || '');
  out = out.replace(/两/g, '二');
  out = out.replace(/[0-9]/g, d => numMap[d] || d);
  return out.replace(/[^\u4e00-\u9fff]/g, '');
}

// Chấm phát âm trực tiếp dùng chung cho Thẻ từ vựng (Học HSK, Chủ đề) & Mẫu câu
function startVocabSpeaking({ targetText, btnEl, resEl, hzEl, defaultLabel = '🎤 Đọc & Chấm điểm' }) {
  const SRClass = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SRClass) {
    if (resEl) {
      resEl.innerHTML = `<div style="margin-top:8px;padding:8px 10px;border-radius:10px;background:#FEF3C7;color:#92400E;font-size:12.5px">⚠️ Trình duyệt này chưa hỗ trợ chấm phát âm tự động (khuyên dùng <b>Chrome / Edge / Safari mới</b>). Bạn vẫn có thể bấm <b>🔊 Nghe</b> và đọc theo!</div>`;
    }
    return;
  }

  // Nếu đang nghe -> bấm lại để dừng
  if (TTS.activeRec) {
    try { TTS.activeRec.stop(); } catch (e) {}
    return;
  }

  stopSpeak();
  const r = new SRClass();
  TTS.activeRec = r;
  r.lang = 'zh-CN';
  r.interimResults = true;
  r.maxAlternatives = 1;

  let finalTxt = '';
  let lastLive = '';
  let graded = false;

  if (btnEl) {
    btnEl.textContent = '⏹️ Đang nghe… (bấm dừng)';
    btnEl.style.background = '#DC2626';
  }
  if (resEl) {
    resEl.innerHTML = `<div style="margin-top:8px;padding:8px 10px;border-radius:10px;background:#EFF6FF;color:#1D4ED8;font-size:13px;font-weight:600">🎙️ Hãy đọc to rõ: <b>${targetText}</b>…</div>`;
  }

  const resetBtn = () => {
    TTS.activeRec = null;
    if (btnEl) {
      btnEl.textContent = defaultLabel;
      btnEl.style.background = '#059669';
    }
  };

  const finishGrade = (spoken) => {
    if (graded) return;
    graded = true;
    resetBtn();
    const txt = (spoken || '').trim();
    if (!txt) {
      if (resEl) resEl.innerHTML = `<div style="margin-top:8px;padding:8px 10px;border-radius:10px;background:#F1F5F9;color:#475569;font-size:12.5px">Chưa nghe rõ giọng bạn, hãy bấm <b>🎤</b> thử lại gần micro hơn nhé.</div>`;
      return;
    }
    const res = typeof alignSpeech === 'function' ? alignSpeech(txt, targetText) : { score: normalizeZhForCompare(txt) === normalizeZhForCompare(targetText) ? 1 : 0, html: targetText };
    const pct = Math.round(res.score * 100);
    if (hzEl && res.html) hzEl.innerHTML = res.html;
    const badge = pct >= 90 ? '🌟 Chuẩn xác!' : pct >= 70 ? '👍 Khá tốt!' : pct >= 40 ? '⚠️ Gần đúng, luyện thêm nhé' : '🔁 Chưa khớp, nghe lại rồi đọc nhé';
    const bg = pct >= 80 ? '#D1FAE5' : pct >= 50 ? '#FEF3C7' : '#FEE2E2';
    const col = pct >= 80 ? '#065F46' : pct >= 50 ? '#92400E' : '#991B1B';
    if (resEl) {
      resEl.innerHTML = `<div style="margin-top:8px;padding:10px 12px;border-radius:12px;background:${bg};color:${col};font-size:13px;line-height:1.45;text-align:left">
        <b>${badge} · Điểm phát âm: ${pct}/100</b><br>
        <span>Bạn đọc: <b>${txt}</b></span>
      </div>`;
    }
  };

  r.onresult = (ev) => {
    let interim = '';
    for (let k = ev.resultIndex; k < ev.results.length; k++) {
      if (ev.results[k].isFinal) finalTxt += ev.results[k][0].transcript;
      else interim += ev.results[k][0].transcript;
    }
    lastLive = (finalTxt + interim).trim();
    if (lastLive && !graded && resEl) {
      resEl.innerHTML = `<div style="margin-top:8px;padding:8px 10px;border-radius:10px;background:#EFF6FF;color:#1D4ED8;font-size:13px">🎙️ Đang nhận diện: <b>${lastLive}</b></div>`;
    }
    if (finalTxt.trim()) finishGrade(finalTxt.trim());
  };

  r.onerror = (ev) => {
    if (graded) return;
    graded = true;
    resetBtn();
    const errMsg = ev && ev.error === 'not-allowed'
      ? '⚠️ Bạn chưa cấp quyền Micro cho trình duyệt. Hãy bật quyền Micro trên thanh địa chỉ rồi thử lại.'
      : '⚠️ Micro chưa thu được tiếng, bấm 🎤 thử lại nhé.';
    if (resEl) resEl.innerHTML = `<div style="margin-top:8px;padding:8px 10px;border-radius:10px;background:#FEE2E2;color:#991B1B;font-size:12.5px">${errMsg}</div>`;
  };

  r.onend = () => {
    if (!graded) finishGrade(finalTxt || lastLive);
  };

  try {
    r.start();
  } catch (e) {
    resetBtn();
  }
}

// Bảng Cài đặt Phát âm (nút 🔊 trên thanh tiêu đề)
function openAudioSettingsModal() {
  const modal = document.getElementById('audioModal');
  if (!modal) return;
  const zhVoices = refreshZhVoices();
  const curMode = (typeof S !== 'undefined' && S.ttsMode) ? S.ttsMode : 'auto';
  const curRate = (typeof S !== 'undefined' && S.ttsRate) ? Number(S.ttsRate) : 0.9;
  const curVoice = (typeof S !== 'undefined' && S.ttsVoice) ? S.ttsVoice : '';

  modal.style.display = 'flex';
  modal.innerHTML = `
    <div class="auth-card" style="max-width:400px">
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px">
        <b style="font-size:16px;color:#0F172A">🔊 Cài đặt Phát âm Tiếng Trung</b>
        <button id="auClose" style="border:0;background:#F1F5F9;border-radius:999px;padding:4px 10px;font-weight:700;cursor:pointer">✕</button>
      </div>

      <div id="auStatus" style="font-size:12px;color:#059669;background:#ECFDF5;padding:6px 10px;border-radius:10px;margin-bottom:10px;font-weight:700">
        Nguồn gần nhất: ${TTS.lastEngine}
      </div>

      <div style="font-size:12.5px;font-weight:700;color:#334155;margin-bottom:6px">Nguồn giọng đọc (tự dự phòng nếu lỗi)</div>
      <div class="row" style="margin:0 0 12px">
        <button class="btn au-mode" data-m="auto" style="padding:9px 6px;font-size:12.5px;background:${curMode==='auto'?'#B91C1C':'#F1F5F9'};color:${curMode==='auto'?'#fff':'#334155'}">✨ Tự động</button>
        <button class="btn au-mode" data-m="online" style="padding:9px 6px;font-size:12.5px;background:${curMode==='online'?'#B91C1C':'#F1F5F9'};color:${curMode==='online'?'#fff':'#334155'}">☁️ Online chuẩn</button>
        <button class="btn au-mode" data-m="local" style="padding:9px 6px;font-size:12.5px;background:${curMode==='local'?'#B91C1C':'#F1F5F9'};color:${curMode==='local'?'#fff':'#334155'}">📱 Giọng máy</button>
      </div>

      <div style="font-size:12.5px;font-weight:700;color:#334155;margin-bottom:6px">Tốc độ đọc mặc định</div>
      <div class="row" style="margin:0 0 12px">
        ${[['0.75','🐢 Chậm'],['0.9','👍 Vừa (0.9x)'],['1.05','⚡ Tự nhiên']].map(([r,lb])=>`
          <button class="btn au-rate" data-r="${r}" style="padding:9px 6px;font-size:12.5px;background:${Math.abs(curRate-Number(r))<0.06?'#0F172A':'#F1F5F9'};color:${Math.abs(curRate-Number(r))<0.06?'#fff':'#334155'}">${lb}</button>
        `).join('')}
      </div>

      <div style="font-size:12.5px;font-weight:700;color:#334155;margin-bottom:4px">Giọng tiếng Trung trên máy (${zhVoices.length})</div>
      <select id="auVoice" class="auth-in" style="padding:9px 10px;font-size:13px;margin-bottom:10px">
        <option value="">✨ Tự động chọn giọng Bắc Kinh tốt nhất</option>
        ${zhVoices.map(v => `<option value="${v.voiceURI}" ${curVoice===v.voiceURI?'selected':''}>${v.name} (${v.lang})</option>`).join('')}
      </select>

      <div class="row" style="margin:4px 0 8px">
        <button class="btn" id="auTestWord" style="background:#334155;color:#fff;padding:10px;font-size:13px">🔊 Thử từ vựng</button>
        <button class="btn" id="auTestLong" style="background:#059669;color:#fff;padding:10px;font-size:13px">🗣️ Thử câu dài</button>
      </div>
      <small style="display:block;color:#64748B;line-height:1.45">
        💡 Chọn <b>☁️ Online chuẩn</b> để dùng giọng Bắc Kinh chuẩn (Youdao/Google) đồng nhất trên mọi máy; nếu mất mạng web tự chuyển về giọng máy.
      </small>
    </div>`;

  const close = () => { modal.style.display = 'none'; modal.innerHTML = ''; };
  const refreshStatus = () => { const el = document.getElementById('auStatus'); if (el) el.textContent = 'Nguồn gần nhất: ' + TTS.lastEngine; };
  document.getElementById('auClose').onclick = close;
  modal.onclick = (e) => { if (e.target === modal) close(); };

  modal.querySelectorAll('.au-mode').forEach(b => {
    b.onclick = () => {
      S.ttsMode = b.dataset.m; save();
      openAudioSettingsModal();
      speak('你好，欢迎来到华语越中。', undefined, refreshStatus);
    };
  });
  modal.querySelectorAll('.au-rate').forEach(b => {
    b.onclick = () => {
      S.ttsRate = Number(b.dataset.r); save();
      openAudioSettingsModal();
      speak('请跟我一起练习标准中文发音。', undefined, refreshStatus);
    };
  });
  document.getElementById('auVoice').onchange = (e) => {
    S.ttsVoice = e.target.value;
    // Khi chọn giọng cụ thể trên máy thì tự chuyển về chế độ giọng máy/tự động để nghe được ngay!
    if (S.ttsVoice && S.ttsMode === 'online') S.ttsMode = 'local';
    save();
    refreshZhVoices();
    openAudioSettingsModal();
    speak('你好，这是你选择的中文声音。', undefined, refreshStatus);
  };
  document.getElementById('auTestWord').onclick = () => speak('自动化控制系统', undefined, refreshStatus);
  document.getElementById('auTestLong').onclick = () => speak('大家好，欢迎来到华语越中学习中心。今天我们一起练习标准普通话发音，让听力和口语越来越流利！', undefined, refreshStatus);
}
