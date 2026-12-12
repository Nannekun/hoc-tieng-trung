// Hệ thống Đăng nhập Học viên / Giáo viên & Đồng bộ tiến độ Firebase Cloud (+ Chế độ Demo)
let _fbAuth = null, _fbDb = null, _fbAdminAuth = null, _syncTimer = null;

const AUTH = {
  mode: 'demo', // 'firebase' | 'demo'
  ready: false,
  user: null // { uid, email, code, name, role: 'student'|'admin', className, phone, active, note }
};

function normalizeLoginEmail(raw) {
  const s = String(raw || '').trim().toLowerCase();
  if (!s) return '';
  if (s === 'admin') return CENTER_BRAND.adminEmail || 'admin@hoanguviettrung.vn';
  if (s.includes('@')) return s;
  const clean = s.replace(/[^a-z0-9._-]/g, '');
  return `${clean}@${CENTER_BRAND.codeDomain || 'hocvien.local'}`;
}

function defaultProgress() {
  return {
    cards: {},
    streak: 0,
    last: -1,
    today: { d: 0, n: 0 },
    level: 'all',
    exLv: 'HSK1',
    exSize: 'std',
    certs: {},
    recentQ: {},
    topicCards: {},
    topicSents: {},
    topicCerts: {},
    exams: [],
    ttsMode: 'auto'
  };
}

function ensureProgressShape(p) {
  const base = defaultProgress();
  const o = Object.assign(base, p || {});
  if (!o.cards) o.cards = {};
  if (!o.today) o.today = { d: 0, n: 0 };
  if (!o.certs) o.certs = {};
  if (!o.recentQ) o.recentQ = {};
  if (!o.topicCards) o.topicCards = {};
  if (!o.topicSents) o.topicSents = {};
  if (!o.topicCerts) o.topicCerts = {};
  if (!o.exams) o.exams = [];
  if (!o.exSize) o.exSize = 'std';
  if (!o.ttsMode) o.ttsMode = 'auto';
  return o;
}

function computeUserSummary(prog) {
  const p = ensureProgressShape(prog);
  const d = typeof day === 'function' ? day() : Math.floor(Date.now() / 864e5);
  const totalWords = Object.keys(p.cards).length;
  const totalTopicWords = Object.keys(p.topicCards).length;
  const totalTopicSents = Object.keys(p.topicSents).filter(k => p.topicSents[k]).length;
  const certsCount = (typeof LEVEL_LIST !== 'undefined' ? LEVEL_LIST : ['HSK1','HSK2','HSK3','HSK4','HSK5'])
    .filter(l => p.certs[l] && p.certs[l].passed).length;
  const topicCertsCount = (typeof TOPICS !== 'undefined' ? TOPICS : [])
    .filter(t => p.topicCerts[t.id] && p.topicCerts[t.id].passed).length;
  const exams = Array.isArray(p.exams) ? p.exams : [];
  const scores = exams.map(x => Number(x.s ?? x.score ?? 0)).filter(n => !isNaN(n));
  const avgExamScore = scores.length ? Math.round(scores.reduce((a, b) => a + b, 0) / scores.length) : 0;
  const lastExamScore = scores.length ? scores[0] : null;
  const activeStreak = p.last >= d - 1 ? (p.streak || 0) : 0;
  const todayN = p.today && p.today.d === d ? (p.today.n || 0) : 0;

  const hskCounts = {};
  if (typeof WORDS !== 'undefined') {
    for (const lv of LEVEL_LIST) hskCounts[lv] = 0;
    for (const idxStr of Object.keys(p.cards)) {
      const w = WORDS[Number(idxStr)];
      if (w && hskCounts[w[3]] !== undefined) hskCounts[w[3]]++;
    }
  }

  return {
    totalWords,
    totalTopicWords,
    totalTopicSents,
    certsCount,
    topicCertsCount,
    examCount: exams.length,
    avgExamScore,
    lastExamScore,
    streak: activeStreak,
    todayN,
    todayD: d,
    hskCounts,
    lastActiveAt: Date.now()
  };
}

// ---------- DEMO DATABASE (khi chưa dán Firebase Config) ----------
const DEMO_DB_KEY = 'zh_center_demo_db_v1';
const DEMO_SES_KEY = 'zh_center_demo_session_v1';

function buildSeedDemoDb() {
  const d = typeof day === 'function' ? day() : Math.floor(Date.now() / 864e5);
  const mkCards = (n) => {
    const c = {};
    for (let i = 0; i < n; i++) c[i] = { box: (i % 5) + 1, due: d + 3 };
    return c;
  };
  const mkTopicCards = (tid, n) => {
    const c = {};
    for (let i = 0; i < n; i++) c[`${tid}:${i}`] = { box: 3, due: d + 3 };
    return c;
  };
  const p1 = ensureProgressShape({
    cards: mkCards(149), streak: 12, last: d, today: { d, n: 24 }, level: 'HSK2',
    certs: { HSK1: { passed: true, score: 88, at: Date.now() - 864e5 * 4 } },
    topicCards: Object.assign(mkTopicCards('mech', 32), mkTopicCards('auto', 28)),
    exams: [{ lv: 'HSK1', s: 88, dt: '10/12' }, { lv: 'HSK2', s: 76, dt: '11/12' }]
  });
  const p2 = ensureProgressShape({
    cards: mkCards(86), streak: 5, last: d, today: { d, n: 15 }, level: 'HSK1',
    topicCards: mkTopicCards('elec', 25),
    exams: [{ lv: 'HSK1', s: 72, dt: '09/12' }]
  });
  const p3 = ensureProgressShape({
    cards: mkCards(265), streak: 19, last: d, today: { d, n: 35 }, level: 'HSK3',
    certs: { HSK1: { passed: true, score: 94 }, HSK2: { passed: true, score: 84 } },
    topicCards: Object.assign(mkTopicCards('work', 40), mkTopicCards('auto', 52), mkTopicCards('qc_maint', 20)),
    topicCerts: { auto: { passed: true, score: 90 } },
    exams: [{ lv: 'HSK2', s: 84, dt: '08/12' }, { lv: 'HSK3', s: 81, dt: '11/12' }]
  });
  const p4 = ensureProgressShape({
    cards: mkCards(32), streak: 0, last: d - 4, today: { d: d - 4, n: 6 }, level: 'HSK1',
    exams: [{ lv: 'HSK1', s: 54, dt: '05/12' }]
  });
  const p5 = ensureProgressShape({
    cards: mkCards(48), streak: 0, last: d - 10, today: { d: d - 10, n: 0 }, level: 'HSK1',
    exams: []
  });

  const users = {
    'demo-admin': {
      uid: 'demo-admin', email: 'admin@trungtam.vn', code: 'ADMIN', pass: '123456',
      name: 'Giáo viên Quản trị', role: 'admin', className: 'Quản trị', phone: '0901234567',
      active: true, note: 'Tài khoản quản trị trung tâm', createdAt: Date.now() - 864e5 * 30,
      progress: defaultProgress(), summary: computeUserSummary(defaultProgress())
    },
    'demo-hv001': {
      uid: 'demo-hv001', email: 'hv001@hocvien.local', code: 'HV001', pass: '123456',
      name: 'Nguyễn Minh Quân', role: 'student', className: 'HSK2-K10', phone: '0912345001',
      active: true, note: 'Kỹ sư bảo trì xưởng Bắc Ninh', createdAt: Date.now() - 864e5 * 20,
      progress: p1, summary: computeUserSummary(p1)
    },
    'demo-hv002': {
      uid: 'demo-hv002', email: 'hv002@hocvien.local', code: 'HV002', pass: '123456',
      name: 'Trần Thị Mai Anh', role: 'student', className: 'HSK1-K12', phone: '0912345002',
      active: true, note: 'Mục tiêu thi HSK 2 tháng 3', createdAt: Date.now() - 864e5 * 14,
      progress: p2, summary: computeUserSummary(p2)
    },
    'demo-hv003': {
      uid: 'demo-hv003', email: 'hv003@hocvien.local', code: 'HV003', pass: '123456',
      name: 'Lê Hoàng Nam', role: 'student', className: 'XUONG-K05', phone: '0912345003',
      active: true, note: 'Chuyên ngành Tự động hóa PLC', createdAt: Date.now() - 864e5 * 25,
      progress: p3, summary: computeUserSummary(p3)
    },
    'demo-hv004': {
      uid: 'demo-hv004', email: 'hv004@hocvien.local', code: 'HV004', pass: '123456',
      name: 'Phạm Quốc Bảo', role: 'student', className: 'HSK1-K12', phone: '0912345004',
      active: true, note: 'Cần nhắc ôn tập đều hơn', createdAt: Date.now() - 864e5 * 10,
      progress: p4, summary: computeUserSummary(p4)
    },
    'demo-hv005': {
      uid: 'demo-hv005', email: 'hv005@hocvien.local', code: 'HV005', pass: '123456',
      name: 'Đỗ Văn Hùng', role: 'student', className: 'XUONG-K05', phone: '0912345005',
      active: false, note: 'Tạm bảo lưu khóa học', createdAt: Date.now() - 864e5 * 18,
      progress: p5, summary: computeUserSummary(p5)
    }
  };
  return { users };
}

function loadDemoDb() {
  try {
    const raw = localStorage.getItem(DEMO_DB_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && parsed.users && Object.keys(parsed.users).length) return parsed;
    }
  } catch (e) {}
  const seeded = buildSeedDemoDb();
  localStorage.setItem(DEMO_DB_KEY, JSON.stringify(seeded));
  return seeded;
}

function saveDemoDb(db) {
  localStorage.setItem(DEMO_DB_KEY, JSON.stringify(db));
}

// ---------- CENTER API (Dùng chung cho Firebase thật & Demo) ----------
const CenterAPI = {
  async login(identifier, password) {
    const email = normalizeLoginEmail(identifier);
    const pass = String(password || '');
    if (!email || !pass) throw new Error('Vui lòng nhập đầy đủ Tài khoản và Mật khẩu.');

    if (AUTH.mode === 'firebase') {
      const cred = await _fbAuth.signInWithEmailAndPassword(email, pass);
      const uid = cred.user.uid;
      const snap = await _fbDb.collection('users').doc(uid).get();
      if (!snap.exists) {
        await _fbAuth.signOut();
        throw new Error('Tài khoản chưa được Trung tâm kích hoạt hoặc đã bị xóa/thu hồi.');
      }
      const profile = snap.data();
      if (profile.active === false && profile.role !== 'admin') {
        await _fbAuth.signOut();
        throw new Error('Tài khoản của bạn đang tạm khóa. Vui lòng liên hệ Trung tâm để mở lại.');
      }
      return { profile, progress: ensureProgressShape(profile.progress) };
    }

    // Demo mode
    const db = loadDemoDb();
    const found = Object.values(db.users).find(
      u => u.email.toLowerCase() === email || String(u.code || '').toLowerCase() === String(identifier || '').trim().toLowerCase()
    );
    if (!found || found.pass !== pass) {
      throw new Error('Sai tài khoản/mã học viên hoặc mật khẩu.');
    }
    if (found.active === false && found.role !== 'admin') {
      throw new Error('Tài khoản của bạn đang tạm khóa. Vui lòng liên hệ Trung tâm để mở lại.');
    }
    localStorage.setItem(DEMO_SES_KEY, found.uid);
    return { profile: found, progress: ensureProgressShape(found.progress) };
  },

  async logout() {
    if (_syncTimer) { clearTimeout(_syncTimer); _syncTimer = null; }
    await syncProgressNow();
    if (AUTH.mode === 'firebase' && _fbAuth) {
      await _fbAuth.signOut();
    } else {
      localStorage.removeItem(DEMO_SES_KEY);
    }
    AUTH.user = null;
    updateAuthUI();
    showAuthOverlay();
  },

  async listStudents() {
    if (AUTH.mode === 'firebase') {
      const snap = await _fbDb.collection('users').where('role', '==', 'student').get();
      const rows = [];
      snap.forEach(doc => {
        const d = doc.data();
        rows.push(Object.assign({ uid: doc.id }, d));
      });
      return rows;
    }
    const db = loadDemoDb();
    return Object.values(db.users).filter(u => u.role === 'student');
  },

  async createStudent({ name, identifier, code: customCode, password, className, phone, note }) {
    const cleanName = String(name || '').trim();
    const rawId = String(identifier || '').trim();
    const email = normalizeLoginEmail(rawId);
    const code = String(customCode || '').trim()
      ? String(customCode).trim().toUpperCase()
      : (rawId.includes('@') ? rawId.split('@')[0].toUpperCase() : rawId.toUpperCase());
    const pass = String(password || '').trim();
    const cls = String(className || 'HSK1-K12').trim() || 'Chưa xếp lớp';

    if (!cleanName) throw new Error('Vui lòng nhập họ tên học viên.');
    if (!email) throw new Error('Vui lòng nhập Mã học viên hoặc Email.');
    if (pass.length < 6) throw new Error('Mật khẩu phải từ 6 ký tự trở lên.');

    const baseProg = defaultProgress();
    const baseSum = computeUserSummary(baseProg);

    if (AUTH.mode === 'firebase') {
      if (!_fbAdminAuth) {
        const helperApp = firebase.apps.find(a => a.name === 'adminHelper') || firebase.initializeApp(FIREBASE_CONFIG, 'adminHelper');
        _fbAdminAuth = helperApp.auth();
      }
      const cred = await _fbAdminAuth.createUserWithEmailAndPassword(email, pass);
      const uid = cred.user.uid;
      await _fbAdminAuth.signOut();
      const docData = {
        uid,
        email,
        code,
        name: cleanName,
        role: 'student',
        className: cls,
        phone: String(phone || '').trim(),
        note: String(note || '').trim(),
        active: true,
        createdAt: Date.now(),
        progress: baseProg,
        summary: baseSum
      };
      await _fbDb.collection('users').doc(uid).set(docData);
      return docData;
    }

    const db = loadDemoDb();
    const dup = Object.values(db.users).find(u => u.email.toLowerCase() === email || String(u.code || '').toLowerCase() === code.toLowerCase());
    if (dup) throw new Error('Mã học viên hoặc Email này đã tồn tại.');
    const uid = 'demo-' + Date.now() + '-' + Math.floor(Math.random() * 999);
    const docData = {
      uid,
      email,
      code,
      pass,
      name: cleanName,
      role: 'student',
      className: cls,
      phone: String(phone || '').trim(),
      note: String(note || '').trim(),
      active: true,
      createdAt: Date.now(),
      progress: baseProg,
      summary: baseSum
    };
    db.users[uid] = docData;
    saveDemoDb(db);
    return docData;
  },

  async updateStudent(uid, patch) {
    const allowed = {};
    if (patch.name !== undefined) allowed.name = String(patch.name).trim();
    if (patch.className !== undefined) allowed.className = String(patch.className).trim() || 'Chưa xếp lớp';
    if (patch.phone !== undefined) allowed.phone = String(patch.phone).trim();
    if (patch.note !== undefined) allowed.note = String(patch.note).trim();
    if (patch.active !== undefined) allowed.active = !!patch.active;

    if (AUTH.mode === 'firebase') {
      await _fbDb.collection('users').doc(uid).update(allowed);
      return allowed;
    }
    const db = loadDemoDb();
    if (db.users[uid]) {
      Object.assign(db.users[uid], allowed);
      saveDemoDb(db);
    }
    return allowed;
  },

  async getStudentDetail(uid) {
    if (AUTH.mode === 'firebase') {
      const snap = await _fbDb.collection('users').doc(uid).get();
      return snap.exists ? Object.assign({ uid: snap.id }, snap.data()) : null;
    }
    const db = loadDemoDb();
    return db.users[uid] || null;
  },

  async deleteStudent(uid) {
    if (!uid) throw new Error('Thiếu mã định danh học viên.');
    if (AUTH.mode === 'firebase') {
      await _fbDb.collection('users').doc(uid).delete();
      return true;
    }
    const db = loadDemoDb();
    delete db.users[uid];
    saveDemoDb(db);
    try { localStorage.removeItem('zh_u_' + uid); } catch (e) {}
    return true;
  },

  async resetForNewStudent(uid, { name, className, phone, note, newPass }) {
    const cleanName = String(name || '').trim();
    if (!cleanName) throw new Error('Vui lòng nhập họ tên học viên mới.');
    const freshProg = defaultProgress();
    const freshSum = computeUserSummary(freshProg);
    const patch = {
      name: cleanName,
      className: String(className || '').trim() || 'Chưa xếp lớp',
      phone: String(phone || '').trim(),
      note: String(note || '').trim(),
      active: true,
      progress: freshProg,
      summary: freshSum,
      lastActiveAt: Date.now(),
      reassignedAt: Date.now()
    };

    if (AUTH.mode === 'firebase') {
      await _fbDb.collection('users').doc(uid).update(patch);
      return patch;
    }
    const db = loadDemoDb();
    if (db.users[uid]) {
      Object.assign(db.users[uid], patch);
      if (newPass && String(newPass).trim().length >= 6) {
        db.users[uid].pass = String(newPass).trim();
      }
      saveDemoDb(db);
      try { localStorage.removeItem('zh_u_' + uid); } catch (e) {}
    }
    return patch;
  },

  async changePassword(oldPass, newPass) {
    const o = String(oldPass || '');
    const n = String(newPass || '');
    if (!o) throw new Error('Vui lòng nhập mật khẩu hiện tại.');
    if (n.length < 6) throw new Error('Mật khẩu mới phải từ 6 ký tự trở lên.');
    if (o === n) throw new Error('Mật khẩu mới phải khác mật khẩu hiện tại.');
    if (!AUTH.user) throw new Error('Bạn chưa đăng nhập.');

    if (AUTH.mode === 'firebase') {
      const fbUser = _fbAuth.currentUser;
      if (!fbUser || !fbUser.email) throw new Error('Phiên đăng nhập không hợp lệ.');
      const cred = firebase.auth.EmailAuthProvider.credential(fbUser.email, o);
      await fbUser.reauthenticateWithCredential(cred);
      await fbUser.updatePassword(n);
      return true;
    }

    const db = loadDemoDb();
    const u = db.users[AUTH.user.uid];
    if (!u || u.pass !== o) throw new Error('Mật khẩu hiện tại không đúng.');
    u.pass = n;
    saveDemoDb(db);
    return true;
  },

  async sendPasswordReset(rawEmail) {
    const email = normalizeLoginEmail(rawEmail);
    const fakeDomain = '@' + (CENTER_BRAND.codeDomain || 'hocvien.local');
    if (!email || !email.includes('@')) {
      throw new Error('Vui lòng nhập đúng địa chỉ Email của học viên.');
    }
    if (email.endsWith(fakeDomain)) {
      throw new Error('Tài khoản này đang dùng mã nội bộ (' + email + '), không có hộp thư thật để nhận link đặt lại mật khẩu. Hãy tạo tài khoản bằng Gmail thật của học viên để dùng tính năng này.');
    }
    if (AUTH.mode === 'firebase') {
      await _fbAuth.sendPasswordResetEmail(email);
      return email;
    }
    return email;
  }
};

// ---------- ĐỒNG BỘ TIẾN ĐỘ LÊN MÂY ----------
async function syncProgressNow() {
  if (!AUTH.user || !AUTH.user.uid) return;
  const uid = AUTH.user.uid;
  const prog = ensureProgressShape(S);
  const summary = computeUserSummary(prog);
  try {
    localStorage.setItem('zh_u_' + uid, JSON.stringify(prog));
  } catch (e) {}

  try {
    if (AUTH.mode === 'firebase' && _fbDb) {
      await _fbDb.collection('users').doc(uid).set({
        progress: prog,
        summary,
        lastActiveAt: Date.now()
      }, { merge: true });
    } else {
      const db = loadDemoDb();
      if (db.users[uid]) {
        db.users[uid].progress = prog;
        db.users[uid].summary = summary;
        db.users[uid].lastActiveAt = Date.now();
        saveDemoDb(db);
      }
    }
  } catch (e) {
    // Nếu tạm mất mạng, dữ liệu vẫn an toàn ở localStorage và tự đồng bộ lần sau
  }
}

window.syncProgressToCloud = function () {
  if (!AUTH.user) return;
  if (_syncTimer) clearTimeout(_syncTimer);
  _syncTimer = setTimeout(syncProgressNow, 1200);
};

// ---------- GIAO DIỆN ĐĂNG NHẬP & THANH TÀI KHOẢN ----------
function applyUserSession(profile, progress) {
  AUTH.user = profile;
  const localKey = 'zh_u_' + profile.uid;
  let merged = ensureProgressShape(progress);
  try {
    const loc = JSON.parse(localStorage.getItem(localKey) || 'null');
    if (loc && Object.keys(loc.cards || {}).length > Object.keys(merged.cards || {}).length) {
      merged = ensureProgressShape(loc);
    }
  } catch (e) {}
  S = merged;
  try { localStorage.setItem(localKey, JSON.stringify(S)); } catch (e) {}
  hideAuthOverlay();
  updateAuthUI();
  head();
  if (profile.role === 'admin' && typeof setTab === 'function') {
    setTab('admin');
  } else if (typeof setTab === 'function') {
    setTab('learn');
  }
}

function updateAuthUI() {
  const bar = $('#userBar');
  const adminNav = $('#navAdminBtn');
  if (adminNav) {
    adminNav.style.display = AUTH.user && AUTH.user.role === 'admin' ? 'flex' : 'none';
  }
  if (!bar) return;
  if (!AUTH.user) {
    bar.style.display = 'none';
    return;
  }
  bar.style.display = 'flex';
  const isAdmin = AUTH.user.role === 'admin';
  bar.innerHTML = `
    <div style="display:flex;align-items:center;gap:8px;min-width:0">
      <span style="background:${isAdmin ? '#FEF3C7' : '#DBEAFE'};color:${isAdmin ? '#92400E' : '#1D4ED8'};padding:3px 8px;border-radius:999px;font-size:11px;font-weight:800;white-space:nowrap">
        ${isAdmin ? '👨‍🏫 Giáo viên' : '🎓 ' + (AUTH.user.className || 'Học viên')}
      </span>
      <span style="font-size:12.5px;font-weight:700;color:#0F172A;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">
        ${AUTH.user.name} <small style="font-weight:600">(${AUTH.user.code || ''})</small>
      </span>
    </div>
    <div style="display:flex;align-items:center;gap:6px;flex-shrink:0">
      <span style="font-size:11px;font-weight:700;color:${AUTH.mode === 'firebase' ? '#059669' : '#D97706'}">
        ${AUTH.mode === 'firebase' ? '☁️' : '🧪'}
      </span>
      <button id="pwBtn" style="border:1px solid #CBD5E1;background:#F8FAFC;color:#334155;border-radius:999px;padding:4px 9px;font-size:11.5px;font-weight:700;cursor:pointer">🔑 Đổi MK</button>
      <button id="logoutBtn" style="border:1px solid #CBD5E1;background:#fff;color:#334155;border-radius:999px;padding:4px 9px;font-size:11.5px;font-weight:700;cursor:pointer">Thoát</button>
    </div>`;
  const pb = $('#pwBtn');
  if (pb) pb.onclick = openChangePasswordModal;
  const lo = $('#logoutBtn');
  if (lo) lo.onclick = () => {
    if (confirm('Bạn muốn đăng xuất khỏi tài khoản này?')) CenterAPI.logout();
  };
}

function openChangePasswordModal() {
  const modal = $('#pwModal');
  if (!modal) return;
  modal.style.display = 'flex';
  modal.innerHTML = `
    <div class="auth-card" style="max-width:380px">
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px">
        <b style="font-size:16px;color:#0F172A">🔑 Đổi mật khẩu</b>
        <button id="pwClose" style="border:0;background:#F1F5F9;border-radius:999px;padding:4px 10px;font-weight:700;cursor:pointer">✕</button>
      </div>
      <div style="font-size:12.5px;color:#64748B;margin-bottom:10px">Tài khoản: <b>${AUTH.user ? (AUTH.user.code || AUTH.user.email) : ''}</b></div>

      <div style="font-size:12.5px;font-weight:700;color:#334155;margin-bottom:4px">Mật khẩu hiện tại</div>
      <input id="pwOld" type="password" class="auth-in" placeholder="Nhập mật khẩu đang dùng" autocomplete="current-password">

      <div style="font-size:12.5px;font-weight:700;color:#334155;margin:10px 0 4px">Mật khẩu mới (từ 6 ký tự)</div>
      <input id="pwNew" type="password" class="auth-in" placeholder="Nhập mật khẩu mới" autocomplete="new-password">

      <div style="font-size:12.5px;font-weight:700;color:#334155;margin:10px 0 4px">Nhập lại mật khẩu mới</div>
      <input id="pwNew2" type="password" class="auth-in" placeholder="Nhập lại mật khẩu mới" autocomplete="new-password">

      <div id="pwErr" style="color:#DC2626;font-size:12.5px;font-weight:600;margin-top:8px;min-height:18px"></div>
      <button id="pwSave" class="btn" style="margin-top:4px">💾 Lưu mật khẩu mới</button>
    </div>`;

  const close = () => { modal.style.display = 'none'; modal.innerHTML = ''; };
  $('#pwClose').onclick = close;
  modal.onclick = (e) => { if (e.target === modal) close(); };
  $('#pwSave').onclick = async () => {
    const err = $('#pwErr'), btn = $('#pwSave');
    err.textContent = '';
    const o = $('#pwOld').value, n1 = $('#pwNew').value, n2 = $('#pwNew2').value;
    if (n1 !== n2) { err.textContent = 'Mật khẩu nhập lại không khớp.'; return; }
    btn.disabled = true;
    btn.textContent = '⏳ Đang cập nhật...';
    try {
      await CenterAPI.changePassword(o, n1);
      alert('✅ Đổi mật khẩu thành công!');
      close();
    } catch (e) {
      const msg = (e && (e.code === 'auth/wrong-password' || e.code === 'auth/invalid-credential'))
        ? 'Mật khẩu hiện tại không đúng.'
        : (e && e.message) || 'Không thể đổi mật khẩu.';
      err.textContent = msg;
      btn.disabled = false;
      btn.textContent = '💾 Lưu mật khẩu mới';
    }
  };
}

function showAuthOverlay() {
  const ov = $('#authOverlay');
  if (!ov) return;
  ov.style.display = 'flex';
  const isDemo = AUTH.mode !== 'firebase';
  ov.innerHTML = `
    <div class="auth-card">
      <div style="display:flex;flex-direction:column;align-items:center;gap:6px;margin-bottom:16px">
        <span class="xmas-ribbon">🎄 Chúc Mừng Giáng Sinh · 圣诞快乐 🎅</span>
        <div style="width:52px;height:52px;border-radius:16px;background:#B91C1C;color:#fff;font-size:28px;font-weight:800;display:flex;align-items:center;justify-content:center;box-shadow:0 6px 16px rgba(185,28,28,.28)">中</div>
        <div style="font-size:19px;font-weight:800;color:#0F172A">${CENTER_BRAND.name}</div>
        <div style="font-size:12.5px;color:#64748B;font-weight:600">${CENTER_BRAND.sub}</div>
      </div>

      <div style="font-size:13px;font-weight:700;color:#334155;margin-bottom:5px">Mã học viên hoặc Email</div>
      <input id="loginId" class="auth-in" placeholder="VD: HV001 hoặc admin@hoanguviettrung.vn" autocomplete="username">

      <div style="font-size:13px;font-weight:700;color:#334155;margin:12px 0 5px">Mật khẩu</div>
      <input id="loginPass" type="password" class="auth-in" placeholder="Nhập mật khẩu trung tâm cấp" autocomplete="current-password">

      <div id="loginErr" style="color:#DC2626;font-size:12.5px;font-weight:600;margin-top:8px;min-height:18px"></div>

      <button id="loginSubmit" class="btn" style="margin-top:6px">🔐 Đăng nhập vào hệ thống</button>
      <div style="text-align:center;margin-top:10px">
        <button type="button" id="forgotPwBtn" style="border:0;background:none;color:#2563EB;font-size:13px;font-weight:700;cursor:pointer;text-decoration:underline">Quên mật khẩu? Gửi link đặt lại qua Email</button>
      </div>

      ${isDemo ? `
        <div style="margin-top:16px;padding:12px;border-radius:14px;background:#FFFBEB;border:1px solid #FDE68A;font-size:12px;color:#92400E;line-height:1.5">
          <b>🧪 Đang ở Chế độ Demo (chưa dán mã Firebase)</b><br>
          Bấm nhanh bên dưới để trải nghiệm ngay giao diện Giáo viên & Học viên:
          <div style="display:flex;gap:6px;margin-top:8px">
            <button type="button" class="demo-fill" data-u="admin@trungtam.vn" data-p="123456" style="flex:1;border:1px solid #F59E0B;background:#fff;color:#92400E;border-radius:10px;padding:7px 6px;font-size:11.5px;font-weight:700;cursor:pointer">👨‍🏫 Vào Giáo viên</button>
            <button type="button" class="demo-fill" data-u="HV001" data-p="123456" style="flex:1;border:1px solid #3B82F6;background:#fff;color:#1D4ED8;border-radius:10px;padding:7px 6px;font-size:11.5px;font-weight:700;cursor:pointer">🎓 Vào HV001</button>
            <button type="button" class="demo-fill" data-u="HV005" data-p="123456" style="flex:1;border:1px solid #EF4444;background:#fff;color:#B91C1C;border-radius:10px;padding:7px 6px;font-size:11.5px;font-weight:700;cursor:pointer">🔒 Thử HV khóa</button>
          </div>
        </div>
      ` : `
        <div style="margin-top:14px;text-align:center;font-size:12px;color:#64748B">
          ☁️ Đã kết nối Firebase Cloud · Liên hệ Giáo viên nếu quên mật khẩu
        </div>
      `}
    </div>`;

  const idEl = $('#loginId'), pwEl = $('#loginPass'), errEl = $('#loginErr'), subBtn = $('#loginSubmit');
  const doLogin = async () => {
    errEl.textContent = '';
    subBtn.disabled = true;
    subBtn.textContent = '⏳ Đang kiểm tra...';
    try {
      const { profile, progress } = await CenterAPI.login(idEl.value, pwEl.value);
      applyUserSession(profile, progress);
    } catch (e) {
      const msg = (e && e.code === 'auth/invalid-credential' || e && e.code === 'auth/wrong-password' || e && e.code === 'auth/user-not-found')
        ? 'Sai tài khoản/mã học viên hoặc mật khẩu.'
        : (e && e.message) || 'Đăng nhập thất bại, vui lòng thử lại.';
      errEl.textContent = msg;
      subBtn.disabled = false;
      subBtn.textContent = '🔐 Đăng nhập vào hệ thống';
    }
  };
  subBtn.onclick = doLogin;
  pwEl.onkeydown = (e) => { if (e.key === 'Enter') doLogin(); };
  idEl.onkeydown = (e) => { if (e.key === 'Enter') pwEl.focus(); };
  const fpBtn = $('#forgotPwBtn');
  if (fpBtn) {
    fpBtn.onclick = async () => {
      const target = (idEl.value || '').trim() || prompt('Nhập địa chỉ Email (Gmail) đã đăng ký tài khoản:') || '';
      if (!target.trim()) return;
      errEl.textContent = '';
      fpBtn.disabled = true;
      fpBtn.textContent = '⏳ Đang gửi email...';
      try {
        const sentTo = await CenterAPI.sendPasswordReset(target);
        alert(`✅ Đã gửi link đặt lại mật khẩu tới:\n${sentTo}\n\nHãy mở hộp thư (kiểm tra cả mục Thư rác / Spam nếu chưa thấy) và bấm vào link để tạo mật khẩu mới.`);
      } catch (e) {
        const msg = (e && e.code === 'auth/user-not-found')
          ? 'Không tìm thấy tài khoản nào với Email này.'
          : (e && e.message) || 'Không thể gửi email đặt lại mật khẩu.';
        errEl.textContent = msg;
      } finally {
        fpBtn.disabled = false;
        fpBtn.textContent = 'Quên mật khẩu? Gửi link đặt lại qua Email';
      }
    };
  }
  ov.querySelectorAll('.demo-fill').forEach(btn => {
    btn.onclick = () => {
      idEl.value = btn.dataset.u;
      pwEl.value = btn.dataset.p;
      doLogin();
    };
  });
}

function hideAuthOverlay() {
  const ov = $('#authOverlay');
  if (ov) ov.style.display = 'none';
}

// ---------- KHỞI TẠO HỆ THỐNG AUTH ----------
function initAuthSystem() {
  if (typeof IS_FIREBASE_READY !== 'undefined' && IS_FIREBASE_READY && typeof firebase !== 'undefined') {
    try {
      if (!firebase.apps.length) firebase.initializeApp(FIREBASE_CONFIG);
      _fbAuth = firebase.auth();
      _fbDb = firebase.firestore();
      AUTH.mode = 'firebase';

      _fbAuth.onAuthStateChanged(async (fbUser) => {
        if (!fbUser) {
          AUTH.user = null;
          updateAuthUI();
          showAuthOverlay();
          return;
        }
        try {
          const snap = await _fbDb.collection('users').doc(fbUser.uid).get();
          if (!snap.exists) {
            await _fbAuth.signOut();
            showAuthOverlay();
            const errEl = $('#loginErr');
            if (errEl) errEl.textContent = 'Tài khoản chưa được kích hoạt hoặc đã bị Trung tâm thu hồi.';
            return;
          }
          const profile = snap.data();
          if (profile.active === false && profile.role !== 'admin') {
            await _fbAuth.signOut();
            showAuthOverlay();
            const errEl = $('#loginErr');
            if (errEl) errEl.textContent = 'Tài khoản của bạn đang tạm khóa. Vui lòng liên hệ Trung tâm.';
            return;
          }
          applyUserSession(profile, profile.progress);
        } catch (e) {
          showAuthOverlay();
        }
      });
      return;
    } catch (e) {
      console.error('Firebase init error, falling back to demo:', e);
    }
  }

  // Fallback Demo Mode
  AUTH.mode = 'demo';
  const savedUid = localStorage.getItem(DEMO_SES_KEY);
  if (savedUid) {
    const db = loadDemoDb();
    const u = db.users[savedUid];
    if (u && (u.active !== false || u.role === 'admin')) {
      applyUserSession(u, u.progress);
      return;
    }
  }
  updateAuthUI();
  showAuthOverlay();
}
