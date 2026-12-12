// Bộ phát âm Tiếng Trung nâng cấp (speech.js)
// - Tự chọn giọng chuẩn Bắc Kinh chất lượng cao nhất (Neural/Natural/Enhanced/Google/Tingting)
// - Tách câu dài & hội thoại theo mệnh đề tự nhiên (chống cắt câu & chống lỗi đứng 15s trên Chrome/Safari)
// - Preload mệnh đề kế tiếp cho Online TTS giúp nối câu mượt không khựng
// - Bảng cài đặt Giọng đọc & Tốc độ mặc định ngay trên thanh tiêu đề (🔊)

const TTS = {
  voices: [],
  bestVoice: null,
  token: 0,
  speaking: false,
  timer: null,
  audioA: null,
  audioB: null,
  activeAudio: null,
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
  // Ưu tiên chuẩn Phổ thông (zh-CN) trước Đài Loan / Hồng Kông
  if (lang === 'zh-cn') score += 120;
  else if (lang.startsWith('zh-cn') || lang.startsWith('zh-hans')) score += 110;
  else if (lang === 'zh-tw') score += 65;
  else if (lang === 'zh-hk') score += 45;
  else score += 50;

  // Ưu tiên giọng Neural / Natural / Enhanced / Premium / Google / Xiaoxiao / Tingting
  if (/natural|neural|online/.test(name)) score += 60;
  if (/xiaoxiao|yunxi|yunjian|xiaoyi|tingting|ting-ting|meijia|sinji|google\s*普通话|google.*chinese/.test(name)) score += 45;
  if (/enhanced|premium|siri|compact/.test(name) && !/compact/.test(name)) score += 35;
  if (/local/.test(name) || v.localService) score += 8;
  // Giảm nhẹ giọng cũ/robot nếu có giọng tốt hơn
  if (/huihui|kangkang|yaoyao/.test(name)) score -= 10;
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

function _ensureAudioPool() {
  if (!TTS.audioA) { TTS.audioA = new Audio(); TTS.audioA.preload = 'auto'; }
  if (!TTS.audioB) { TTS.audioB = new Audio(); TTS.audioB.preload = 'auto'; }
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

// Chuẩn hóa văn bản tiếng Trung trước khi đọc (xử lý khoảng trắng thừa, nhãn hội thoại, gạch dưới)
function cleanZhSpeechText(raw) {
  let s = String(raw || '');
  // Bỏ nhãn người nói kiểu "A：" / "B：" / "男：" / "女：" ở đầu đoạn hội thoại để đọc tự nhiên
  s = s.replace(/(^|\n)\s*[AB男女甲乙]\s*[:：]\s*/g, '$1');
  s = s.replace(/_+/g, '，');
  s = s.replace(/\s+/g, ' ').trim();
  return s;
}

// Tách câu dài thành các mệnh đề tự nhiên (~45-85 ký tự) để đọc mượt & không bị cắt
function splitZhSegments(text, maxLen = 78) {
  const cleaned = cleanZhSpeechText(text);
  if (!cleaned) return [];
  if (cleaned.length <= maxLen) return [{ text: cleaned, pause: 0 }];

  // Tách theo dấu câu ngắt ý mạnh trước (。！？；\n)
  const rawParts = cleaned
    .split(/([。！？；\n]+)/)
    .reduce((acc, cur) => {
      if (!cur) return acc;
      if (/^[。！？；\n]+$/.test(cur) && acc.length) {
        acc[acc.length - 1] += cur;
      } else {
        acc.push(cur.trim());
      }
      return acc;
    }, [])
    .filter(Boolean);

  const segs = [];
  for (const part of rawParts) {
    if (part.length <= maxLen) {
      const strongEnd = /[。！？；\n]$/.test(part);
      segs.push({ text: part, pause: strongEnd ? 220 : 120 });
      continue;
    }
    // Nếu 1 câu quá dài, tách tiếp theo dấu phẩy (，、,)
    const subParts = part
      .split(/([，、,;]+)/)
      .reduce((acc, cur) => {
        if (!cur) return acc;
        if (/^[，、,;]+$/.test(cur) && acc.length) {
          acc[acc.length - 1] += cur;
        } else {
          acc.push(cur.trim());
        }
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
      const strongEnd = /[。！？；\n]$/.test(buf.trim());
      segs.push({ text: buf.trim(), pause: strongEnd ? 220 : 120 });
    }
  }
  return segs.length ? segs : [{ text: cleaned.slice(0, maxLen), pause: 0 }];
}

function stopSpeak() {
  TTS.token += 1;
  if (TTS.timer) { clearTimeout(TTS.timer); TTS.timer = null; }
  try {
    if (TTS.audioA) { TTS.audioA.onended = null; TTS.audioA.onerror = null; TTS.audioA.pause(); }
    if (TTS.audioB) { TTS.audioB.onended = null; TTS.audioB.onerror = null; TTS.audioB.pause(); }
    TTS.activeAudio = null;
  } catch (e) {}
  try {
    if (typeof speechSynthesis !== 'undefined' && (speechSynthesis.speaking || speechSynthesis.pending)) {
      speechSynthesis.cancel();
    }
  } catch (e) {}
  _ttsNotify(false);
}

function _onlineTtsUrl(text) {
  return 'https://translate.google.com/translate_tts?ie=UTF-8&tl=zh-CN&client=tw-ob&q=' + encodeURIComponent(text);
}

function _playOnlineSegments(segs, rate, token, onDone) {
  _ensureAudioPool();
  const safeRate = Math.max(0.6, Math.min(1.25, rate || 0.9));
  let idx = 0;

  const playNext = () => {
    if (token !== TTS.token) return;
    if (idx >= segs.length) {
      _ttsNotify(false);
      if (typeof onDone === 'function') onDone();
      return;
    }
    const cur = segs[idx];
    const next = segs[idx + 1];
    const audio = idx % 2 === 0 ? TTS.audioA : TTS.audioB;
    const preloadAudio = idx % 2 === 0 ? TTS.audioB : TTS.audioA;

    TTS.activeAudio = audio;
    const url = _onlineTtsUrl(cur.text);
    if (audio.src !== url) audio.src = url;
    audio.volume = 1;
    audio.playbackRate = safeRate;

    // Preload mệnh đề tiếp theo trong lúc đang đọc mệnh đề hiện tại -> chuyển đoạn không khựng
    if (next) {
      const nextUrl = _onlineTtsUrl(next.text);
      if (preloadAudio.src !== nextUrl) {
        preloadAudio.src = nextUrl;
        try { preloadAudio.load(); } catch (e) {}
      }
    }

    audio.onended = () => {
      if (token !== TTS.token) return;
      idx++;
      if (idx >= segs.length) {
        _ttsNotify(false);
        if (typeof onDone === 'function') onDone();
      } else {
        TTS.timer = setTimeout(playNext, cur.pause || 110);
      }
    };
    audio.onerror = () => {
      if (token !== TTS.token) return;
      idx++;
      TTS.timer = setTimeout(playNext, 80);
    };

    const p = audio.play();
    if (p && p.catch) {
      p.catch(() => {
        if (token === TTS.token) _ttsNotify(false);
      });
    }
  };

  _ttsNotify(true);
  playNext();
}

function _playLocalSegments(segs, rate, token, allowFallback, onDone) {
  const v = refreshZhVoices().length ? TTS.bestVoice : null;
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

      u.onend = () => {
        if (token !== TTS.token) return;
        idx++;
        if (idx >= segs.length) {
          _ttsNotify(false);
          if (typeof onDone === 'function') onDone();
        } else {
          TTS.timer = setTimeout(playNext, cur.pause || 120);
        }
      };
      u.onerror = () => {
        if (token !== TTS.token) return;
        if (allowFallback) {
          _playOnlineSegments(segs.slice(idx), safeRate, token, onDone);
        } else {
          _ttsNotify(false);
        }
      };

      try { speechSynthesis.resume(); } catch (e) {}
      speechSynthesis.speak(u);
    } catch (e) {
      if (allowFallback && token === TTS.token) {
        _playOnlineSegments(segs.slice(idx), safeRate, token, onDone);
      } else {
        _ttsNotify(false);
      }
    }
  };

  _ttsNotify(true);
  playNext();
}

// Hàm phát âm chính dùng toàn app (hỗ trợ cả từ đơn lẫn câu dài / đoạn văn)
function speak(t, rate, onDone) {
  const defaultRate = (typeof S !== 'undefined' && S.ttsRate) ? Number(S.ttsRate) : 0.9;
  const finalRate = typeof rate === 'number' ? rate : defaultRate;
  const segs = splitZhSegments(t, 78);
  if (!segs.length) {
    if (typeof onDone === 'function') onDone();
    return;
  }

  stopSpeak();
  const token = TTS.token;
  const mode = (typeof S !== 'undefined' && S.ttsMode) ? S.ttsMode : 'auto';

  if (mode === 'online' || typeof speechSynthesis === 'undefined') {
    _playOnlineSegments(segs, finalRate, token, onDone);
    return;
  }

  const allVoices = speechSynthesis.getVoices() || [];
  const zhVoices = refreshZhVoices();
  if (mode === 'auto' && allVoices.length > 0 && !zhVoices.length) {
    _playOnlineSegments(segs, finalRate, token, onDone);
    return;
  }

  const allowFallback = mode !== 'local';
  const startLocal = () => {
    if (token !== TTS.token) return;
    _playLocalSegments(segs, finalRate, token, allowFallback, onDone);
  };

  try {
    if (speechSynthesis.speaking || speechSynthesis.pending) {
      speechSynthesis.cancel();
      TTS.timer = setTimeout(startLocal, 55);
    } else {
      startLocal();
    }
  } catch (e) {
    if (allowFallback) _playOnlineSegments(segs, finalRate, token, onDone);
  }
}

// Đọc lần lượt nhiều câu thoại (có callback báo đang đọc câu nào để highlight mượt mà)
function speakDialogueLines(lines, rate, onLineChange, onAllDone) {
  if (!Array.isArray(lines) || !lines.length) return;
  stopSpeak();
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
    const txt = lines[i];
    i++;
    // Gọi chuỗi phát mà không làm thay đổi logic dừng của caller
    const defaultRate = (typeof S !== 'undefined' && S.ttsRate) ? Number(S.ttsRate) : 0.9;
    const finalRate = typeof rate === 'number' ? rate : defaultRate;
    const segs = splitZhSegments(txt, 78);
    const mode = (typeof S !== 'undefined' && S.ttsMode) ? S.ttsMode : 'auto';
    const doneOne = () => {
      if (myToken !== TTS.token) return;
      TTS.timer = setTimeout(nextLine, 320);
    };
    if (mode === 'online' || typeof speechSynthesis === 'undefined' || (mode === 'auto' && (speechSynthesis.getVoices() || []).length > 0 && !refreshZhVoices().length)) {
      _playOnlineSegments(segs, finalRate, myToken, doneOne);
    } else {
      _playLocalSegments(segs, finalRate, myToken, mode !== 'local', doneOne);
    }
  };
  nextLine();
}

// Chuẩn hóa số & dấu câu khi chấm phát âm (tránh chấm sai khi Google nhận "2点" thay vì "两点")
function normalizeZhForCompare(s) {
  const numMap = { '0':'零','1':'一','2':'二','3':'三','4':'四','5':'五','6':'六','7':'七','8':'八','9':'九' };
  let out = String(s || '');
  out = out.replace(/两/g, '二');
  out = out.replace(/[0-9]/g, d => numMap[d] || d);
  return out.replace(/[^\u4e00-\u9fff]/g, '');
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
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px">
        <b style="font-size:16px;color:#0F172A">🔊 Cài đặt Phát âm Tiếng Trung</b>
        <button id="auClose" style="border:0;background:#F1F5F9;border-radius:999px;padding:4px 10px;font-weight:700;cursor:pointer">✕</button>
      </div>

      <div style="font-size:12.5px;font-weight:700;color:#334155;margin-bottom:6px">Nguồn giọng đọc</div>
      <div class="row" style="margin:0 0 12px">
        <button class="btn au-mode" data-m="auto" style="padding:9px 6px;font-size:12.5px;background:${curMode==='auto'?'#B91C1C':'#F1F5F9'};color:${curMode==='auto'?'#fff':'#334155'}">✨ Tự động</button>
        <button class="btn au-mode" data-m="online" style="padding:9px 6px;font-size:12.5px;background:${curMode==='online'?'#B91C1C':'#F1F5F9'};color:${curMode==='online'?'#fff':'#334155'}">☁️ Online chuẩn</button>
        <button class="btn au-mode" data-m="local" style="padding:9px 6px;font-size:12.5px;background:${curMode==='local'?'#B91C1C':'#F1F5F9'};color:${curMode==='local'?'#fff':'#334155'}">📱 Giọng máy</button>
      </div>

      <div style="font-size:12.5px;font-weight:700;color:#334155;margin-bottom:6px">Tốc độ đọc mặc định</div>
      <div class="row" style="margin:0 0 12px">
        ${[['0.72','🐢 Chậm'],['0.9','👍 Vừa (0.9x)'],['1.05','⚡ Tự nhiên']].map(([r,lb])=>`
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
        💡 Mẹo: Nếu giọng máy bị cứng hoặc không chuẩn, hãy chọn <b>☁️ Online chuẩn</b> (giọng Phổ thông Bắc Kinh, tự ngắt nhịp mượt khi đọc câu dài).
      </small>
    </div>`;

  const close = () => { modal.style.display = 'none'; modal.innerHTML = ''; };
  document.getElementById('auClose').onclick = close;
  modal.onclick = (e) => { if (e.target === modal) close(); };

  modal.querySelectorAll('.au-mode').forEach(b => {
    b.onclick = () => {
      S.ttsMode = b.dataset.m; save();
      openAudioSettingsModal();
      speak('你好，欢迎来到华语越中。');
    };
  });
  modal.querySelectorAll('.au-rate').forEach(b => {
    b.onclick = () => {
      S.ttsRate = Number(b.dataset.r); save();
      openAudioSettingsModal();
      speak('请跟我一起练习标准中文发音。');
    };
  });
  document.getElementById('auVoice').onchange = (e) => {
    S.ttsVoice = e.target.value; save();
    refreshZhVoices();
    speak('你好，这是你选择的中文声音。');
  };
  document.getElementById('auTestWord').onclick = () => speak('自动化控制系统');
  document.getElementById('auTestLong').onclick = () => speak('大家好，欢迎来到华语越中学习中心。今天我们一起练习标准普通话发音，让听力和口语越来越流利！');
}
