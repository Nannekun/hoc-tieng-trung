// Bảng điều khiển Quản trị Giáo viên & Theo dõi Học viên
let ADM = {
  list: [],
  loading: false,
  q: '',
  cls: 'all',
  st: 'all',
  sort: 'active',
  showCreate: false,
  detailUid: null,
  detailDoc: null
};

function fmtAgo(ts) {
  if (!ts) return 'Chưa có dữ liệu';
  const diff = Math.max(0, Date.now() - ts);
  const mins = Math.floor(diff / 60000);
  if (mins < 2) return 'Vừa xong';
  if (mins < 60) return `${mins} phút trước`;
  const hrs = Math.floor(mins / 60);
  if (hrs < 24) return `${hrs} giờ trước`;
  const days = Math.floor(hrs / 24);
  if (days === 1) return 'Hôm qua';
  return `${days} ngày trước`;
}

function escHtml(s) {
  return String(s || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function getStudSum(u) {
  if (u && u.summary && typeof u.summary.totalWords === 'number') return u.summary;
  return computeUserSummary(u && u.progress);
}

async function admin(forceReload = false) {
  if (!AUTH.user || AUTH.user.role !== 'admin') {
    app.innerHTML = `<div class="card"><div style="font-size:40px">🔒</div><div class="vi">Khu vực dành riêng cho Giáo viên / Quản trị</div><small>Vui lòng đăng nhập bằng tài khoản Quản trị trung tâm.</small></div>`;
    return;
  }

  if (ADM.detailUid) {
    renderStudentDetail();
    return;
  }

  if (!ADM.list.length || forceReload) {
    ADM.loading = true;
    app.innerHTML = `<div class="card"><div style="font-size:32px">⏳</div><div class="vi">Đang tải danh sách học viên...</div></div>`;
    try {
      ADM.list = await CenterAPI.listStudents();
    } catch (e) {
      ADM.loading = false;
      app.innerHTML = `<div class="card"><div style="font-size:36px">⚠️</div><div class="vi">Không tải được danh sách học viên</div><small>${escHtml(e && e.message)}</small><button class="btn" id="admRetry">Thử lại</button></div>`;
      if ($('#admRetry')) $('#admRetry').onclick = () => admin(true);
      return;
    }
    ADM.loading = false;
  }

  const dToday = day();
  const totalWAll = typeof WORDS !== 'undefined' ? WORDS.length : 1039;
  const totalTWAll = typeof TOPICS !== 'undefined' ? TOPICS.reduce((a, t) => a + t.words.length, 0) : 435;

  const classes = Array.from(new Set(ADM.list.map(u => u.className || 'Chưa xếp lớp'))).sort();

  const totalCount = ADM.list.length;
  const activeCount = ADM.list.filter(u => u.active !== false).length;
  const lockedCount = totalCount - activeCount;
  let studiedToday = 0, scoreSum = 0, scoreCnt = 0, totalCerts = 0;

  for (const u of ADM.list) {
    const sm = getStudSum(u);
    if (sm.todayD === dToday && sm.todayN > 0) studiedToday++;
    if (sm.avgExamScore > 0) { scoreSum += sm.avgExamScore; scoreCnt++; }
    totalCerts += (sm.certsCount || 0);
  }
  const avgCenterScore = scoreCnt ? Math.round(scoreSum / scoreCnt) : 0;

  // Lọc & sắp xếp
  const kw = ADM.q.trim().toLowerCase();
  let filtered = ADM.list.filter(u => {
    const sm = getStudSum(u);
    const cls = u.className || 'Chưa xếp lớp';
    if (ADM.cls !== 'all' && cls !== ADM.cls) return false;
    if (ADM.st === 'open' && u.active === false) return false;
    if (ADM.st === 'locked' && u.active !== false) return false;
    if (ADM.st === 'missed' && sm.todayD === dToday && sm.todayN > 0) return false;
    if (ADM.st === 'streak' && !(sm.streak > 0)) return false;
    if (kw) {
      const hay = `${u.name || ''} ${u.code || ''} ${u.email || ''} ${u.phone || ''} ${cls}`.toLowerCase();
      if (!hay.includes(kw)) return false;
    }
    return true;
  });

  filtered.sort((a, b) => {
    const sa = getStudSum(a), sb = getStudSum(b);
    if (ADM.sort === 'words') return (sb.totalWords || 0) - (sa.totalWords || 0);
    if (ADM.sort === 'score') return (sb.avgExamScore || 0) - (sa.avgExamScore || 0);
    if (ADM.sort === 'name') return String(a.name || '').localeCompare(String(b.name || ''), 'vi');
    return (sb.lastActiveAt || b.lastActiveAt || 0) - (sa.lastActiveAt || a.lastActiveAt || 0);
  });

  const createBox = ADM.showCreate ? `
    <div class="lv-card" style="border:1.5px solid #B91C1C;background:#FFFDFD;margin-bottom:14px">
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px">
        <b style="color:#B91C1C;font-size:15px">➕ Cấp tài khoản Học viên mới</b>
        <button id="closeCreate" style="border:0;background:#F1F5F9;border-radius:999px;padding:4px 10px;font-weight:700;cursor:pointer">✕</button>
      </div>
      <div class="adm-grid">
        <div><small>Họ và tên *</small><input id="cName" class="auth-in" placeholder="VD: Nguyễn Văn An"></div>
        <div><small>Email học viên (khuyên dùng Gmail thật) *</small><input id="cId" class="auth-in" placeholder="VD: nguyenvanan@gmail.com"></div>
        <div><small>Mã HV hiển thị (không bắt buộc)</small><input id="cCode" class="auth-in" placeholder="VD: K12-01 (để trống tự lấy từ Email)"></div>
        <div><small>Mật khẩu ban đầu (≥6 ký tự) *</small><input id="cPass" class="auth-in" value="123456" placeholder="123456"></div>
        <div><small>Lớp học</small><input id="cClass" class="auth-in" list="clsSuggestions" placeholder="VD: HSK1-K12">
          <datalist id="clsSuggestions">${classes.map(c => `<option value="${escHtml(c)}">`).join('')}<option value="HSK1-K12"><option value="HSK2-K10"><option value="XUONG-K05"></datalist>
        </div>
        <div><small>Số điện thoại</small><input id="cPhone" class="auth-in" placeholder="VD: 0912345678"></div>
        <div style="grid-column:1/-1"><small>Ghi chú giáo viên</small><input id="cNote" class="auth-in" placeholder="VD: Mục tiêu HSK3, ca tối"></div>
      </div>
      <div id="createErr" style="color:#DC2626;font-size:12.5px;font-weight:600;margin-top:8px"></div>
      <button class="btn" id="doCreate" style="margin-top:10px">✅ Tạo tài khoản Học viên</button>
    </div>` : '';

  app.innerHTML = `
    <div class="stat" style="grid-template-columns:repeat(2,1fr);margin-bottom:12px">
      <div><b>${totalCount}</b><small>Học viên (🟢${activeCount} · 🔒${lockedCount})</small></div>
      <div><b>${studiedToday}/${activeCount}</b><small>Đã ôn tập hôm nay</small></div>
      <div><b>${avgCenterScore}/100</b><small>Điểm thi thử TB</small></div>
      <div><b>🏅 ${totalCerts}</b><small>Chứng nhận HSK đã đạt</small></div>
    </div>

    <div class="row" style="margin:0 0 12px;flex-wrap:wrap">
      <button class="btn" id="btnShowCreate" style="flex:2;background:#B91C1C;color:#fff;padding:11px">➕ Cấp tài khoản HV</button>
      <button class="btn" id="btnExportCsv" style="flex:1;background:#059669;color:#fff;padding:11px">📊 Xuất Excel</button>
      <button class="btn" id="btnRefreshAdm" style="flex:0 0 auto;width:auto;background:#E2E8F0;color:#0F172A;padding:11px 14px">🔄</button>
    </div>

    ${createBox}

    <div class="lv-card" style="padding:12px;margin-bottom:12px">
      <input id="admSearch" class="auth-in" value="${escHtml(ADM.q)}" placeholder="🔍 Tìm theo tên, mã HV, SĐT, lớp...">
      <div class="adm-filters">
        <select id="admCls" class="auth-in" style="padding:8px 10px;font-size:13px">
          <option value="all">📚 Tất cả lớp (${classes.length})</option>
          ${classes.map(c => `<option value="${escHtml(c)}" ${ADM.cls === c ? 'selected' : ''}>Lớp: ${escHtml(c)}</option>`).join('')}
        </select>
        <select id="admSt" class="auth-in" style="padding:8px 10px;font-size:13px">
          <option value="all" ${ADM.st === 'all' ? 'selected' : ''}>Tất cả trạng thái</option>
          <option value="open" ${ADM.st === 'open' ? 'selected' : ''}>🟢 Đang mở</option>
          <option value="locked" ${ADM.st === 'locked' ? 'selected' : ''}>🔒 Đã khóa</option>
          <option value="missed" ${ADM.st === 'missed' ? 'selected' : ''}>⚠️ Chưa học hôm nay</option>
          <option value="streak" ${ADM.st === 'streak' ? 'selected' : ''}>🔥 Đang giữ chuỗi</option>
        </select>
        <select id="admSort" class="auth-in" style="padding:8px 10px;font-size:13px">
          <option value="active" ${ADM.sort === 'active' ? 'selected' : ''}>Mới hoạt động</option>
          <option value="words" ${ADM.sort === 'words' ? 'selected' : ''}>Từ HSK nhiều nhất</option>
          <option value="score" ${ADM.sort === 'score' ? 'selected' : ''}>Điểm thi cao nhất</option>
          <option value="name" ${ADM.sort === 'name' ? 'selected' : ''}>Tên A → Z</option>
        </select>
      </div>
    </div>

    <div style="display:flex;justify-content:space-between;align-items:center;margin:0 2px 8px">
      <b style="font-size:14px">👥 Danh sách học viên (${filtered.length}/${totalCount})</b>
      <small>${AUTH.mode === 'firebase' ? '☁️ Đồng bộ Firebase Cloud' : '🧪 Dữ liệu Demo cục bộ'}</small>
    </div>

    ${filtered.length ? filtered.map(u => {
      const sm = getStudSum(u);
      const isOpen = u.active !== false;
      const doneToday = sm.todayD === dToday && sm.todayN > 0;
      const hskPct = Math.round(((sm.totalWords || 0) / totalWAll) * 100);
      return `
        <div class="lv-card" style="border-left:4px solid ${isOpen ? (doneToday ? '#10B981' : '#2563EB') : '#EF4444'};opacity:${isOpen ? '1' : '.78'}">
          <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:8px;margin-bottom:8px">
            <div>
              <div style="font-weight:800;font-size:15px;color:#0F172A">${escHtml(u.name)} <small style="font-weight:700;color:#64748B">(${escHtml(u.code || u.email)})</small></div>
              <div style="font-size:12px;color:#64748B;margin-top:2px">
                📚 <b>${escHtml(u.className || 'Chưa xếp lớp')}</b>${u.phone ? ' · 📞 ' + escHtml(u.phone) : ''} · 🕒 ${fmtAgo(sm.lastActiveAt || u.lastActiveAt)}
              </div>
            </div>
            <span class="st-badge" style="background:${isOpen ? '#D1FAE5' : '#FEE2E2'};color:${isOpen ? '#059669' : '#DC2626'}">${isOpen ? '🟢 Đang mở' : '🔒 Đã khóa'}</span>
          </div>

          <div class="adm-metrics">
            <span>🔥 <b>${sm.streak || 0}</b> ngày</span>
            <span>⚡ Hôm nay: <b style="color:${doneToday ? '#059669' : '#D97706'}">${doneToday ? sm.todayN + ' lượt' : 'Chưa học'}</b></span>
            <span>📇 HSK: <b>${sm.totalWords || 0}/${totalWAll}</b> (${hskPct}%)</span>
            <span>🏭 Chủ đề: <b>${sm.totalTopicWords || 0}/${totalTWAll}</b></span>
            <span>📝 Thi TB: <b>${sm.avgExamScore ? sm.avgExamScore + '/100' : '—'}</b> (${sm.examCount || 0} đề)</span>
            <span>🏅 Đậu: <b>${sm.certsCount || 0}/5</b> bậc</span>
          </div>

          ${u.note ? `<div style="font-size:12px;color:#475569;background:#F8FAFC;padding:6px 10px;border-radius:8px;margin-top:8px">📝 ${escHtml(u.note)}</div>` : ''}

          <div class="row" style="margin-top:10px">
            <button class="btn adm-det" data-uid="${escHtml(u.uid)}" style="background:#EFF6FF;color:#1D4ED8;padding:9px;font-size:13px">👁️ Chi tiết & Sửa</button>
            <button class="btn adm-tog" data-uid="${escHtml(u.uid)}" data-act="${isOpen ? '0' : '1'}" style="background:${isOpen ? '#FEE2E2' : '#D1FAE5'};color:${isOpen ? '#B91C1C' : '#065F46'};padding:9px;font-size:13px">${isOpen ? '🔒 Khóa tài khoản' : '🔓 Mở khóa'}</button>
          </div>
        </div>`;
    }).join('') : `<div class="card" style="min-height:140px"><div class="vi">Không có học viên nào khớp bộ lọc</div></div>`}

    ${AUTH.mode !== 'firebase' ? `
      <div class="banner-pwa" style="border-left-color:#D97706;margin-top:14px">
        <b>☁️ Cách bật đồng bộ thật cho 50+ học viên (Miễn phí)</b><br>
        Mở tệp <b>firebase-config.js</b> và dán thông số dự án Firebase miễn phí của trung tâm (xem hướng dẫn từng bước trong <b>HUONG_DAN_FIREBASE.md</b>). Ngay khi dán mã, toàn bộ học viên đăng nhập từ điện thoại sẽ đồng bộ trực tiếp về bảng này.
      </div>` : ''}
  `;

  // Bind events
  $('#btnShowCreate').onclick = () => { ADM.showCreate = !ADM.showCreate; admin(false); };
  if ($('#closeCreate')) $('#closeCreate').onclick = () => { ADM.showCreate = false; admin(false); };
  $('#btnRefreshAdm').onclick = () => admin(true);
  $('#btnExportCsv').onclick = () => exportStudentsCsv(filtered);

  $('#admSearch').oninput = (e) => {
    ADM.q = e.target.value;
    const pos = e.target.selectionStart;
    admin(false);
    const inp = $('#admSearch');
    if (inp) { inp.focus(); try { inp.setSelectionRange(pos, pos); } catch (er) {} }
  };
  $('#admCls').onchange = (e) => { ADM.cls = e.target.value; admin(false); };
  $('#admSt').onchange = (e) => { ADM.st = e.target.value; admin(false); };
  $('#admSort').onchange = (e) => { ADM.sort = e.target.value; admin(false); };

  if ($('#doCreate')) {
    $('#doCreate').onclick = async () => {
      const errEl = $('#createErr'), btn = $('#doCreate');
      errEl.textContent = '';
      btn.disabled = true;
      btn.textContent = '⏳ Đang tạo tài khoản...';
      try {
        const created = await CenterAPI.createStudent({
          name: $('#cName').value,
          identifier: $('#cId').value,
          code: $('#cCode') ? $('#cCode').value : '',
          password: $('#cPass').value,
          className: $('#cClass').value,
          phone: $('#cPhone').value,
          note: $('#cNote').value
        });
        ADM.showCreate = false;
        ADM.list.unshift(created);
        alert(`✅ Đã cấp tài khoản thành công!\n\nHọc viên: ${created.name}\nEmail đăng nhập: ${created.email}\nMã HV: ${created.code}\nMật khẩu: ${$('#cPass').value}\nLớp: ${created.className}`);
        admin(false);
      } catch (e) {
        errEl.textContent = (e && e.message) || 'Không thể tạo tài khoản.';
        btn.disabled = false;
        btn.textContent = '✅ Tạo tài khoản Học viên';
      }
    };
  }

  document.querySelectorAll('.adm-det').forEach(b => {
    b.onclick = async () => {
      ADM.detailUid = b.dataset.uid;
      ADM.detailDoc = await CenterAPI.getStudentDetail(b.dataset.uid);
      renderStudentDetail();
    };
  });

  document.querySelectorAll('.adm-tog').forEach(b => {
    b.onclick = async () => {
      const uid = b.dataset.uid;
      const nextActive = b.dataset.act === '1';
      const st = ADM.list.find(x => x.uid === uid);
      const ok = confirm(nextActive
        ? `Mở khóa tài khoản cho học viên "${st ? st.name : ''}"?`
        : `Tạm khóa tài khoản học viên "${st ? st.name : ''}"? Học viên sẽ không thể đăng nhập cho tới khi được mở lại.`);
      if (!ok) return;
      try {
        await CenterAPI.updateStudent(uid, { active: nextActive });
        if (st) st.active = nextActive;
        admin(false);
      } catch (e) {
        alert('Lỗi cập nhật trạng thái: ' + ((e && e.message) || e));
      }
    };
  });
}

function renderStudentDetail() {
  const u = ADM.detailDoc;
  if (!u) { ADM.detailUid = null; admin(false); return; }
  const p = ensureProgressShape(u.progress);
  const sm = getStudSum(u);
  const isOpen = u.active !== false;

  const hskRows = LEVEL_LIST.map(lv => {
    const meta = LEVEL_META[lv];
    let total = 0, learned = 0;
    for (let i = 0; i < WORDS.length; i++) {
      if (WORDS[i][3] === lv) {
        total++;
        if (p.cards[i]) learned++;
      }
    }
    const pct = total ? Math.round(learned / total * 100) : 0;
    const cert = p.certs[lv];
    return `
      <div style="margin-bottom:8px">
        <div style="display:flex;justify-content:space-between;font-size:12.5px;font-weight:700;margin-bottom:4px">
          <span>${meta.label} (${learned}/${total} từ)</span>
          <span style="color:${cert && cert.passed ? '#059669' : '#64748B'}">${cert && cert.passed ? `🏅 Đậu ${cert.score}/100` : pct + '%'}</span>
        </div>
        <div class="bar"><div class="fill" style="width:${pct}%;background:${cert && cert.passed ? '#10B981' : meta.color}"></div></div>
      </div>`;
  }).join('');

  const topicRows = TOPICS.map(t => {
    const wD = t.words.filter((_, i) => p.topicCards[`${t.id}:${i}`]).length;
    const sD = t.sents.filter((_, i) => p.topicSents[`${t.id}:${i}`]).length;
    const pct = Math.round((wD + sD) / (t.words.length + t.sents.length) * 100);
    const cert = p.topicCerts[t.id];
    return `
      <div style="display:flex;justify-content:space-between;align-items:center;padding:6px 0;border-bottom:1px solid #F1F5F9;font-size:13px">
        <span>${t.icon} <b>${t.title}</b></span>
        <span style="color:#475569">${wD}/${t.words.length} từ · ${cert && cert.passed ? `🏅 ${cert.score}/100` : pct + '%'}</span>
      </div>`;
  }).join('');

  const exams = Array.isArray(p.exams) ? p.exams.slice(0, 10) : [];

  app.innerHTML = `
    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px">
      <button id="detBack" style="border:0;background:#E2E8F0;border-radius:999px;padding:7px 14px;font-weight:700;font-size:13px;cursor:pointer">← Danh sách học viên</button>
      <span class="st-badge" style="background:${isOpen ? '#D1FAE5' : '#FEE2E2'};color:${isOpen ? '#059669' : '#DC2626'}">${isOpen ? '🟢 Đang mở' : '🔒 Đã khóa'}</span>
    </div>

    <div class="lv-card">
      <div style="font-size:18px;font-weight:800;color:#0F172A">${escHtml(u.name)}</div>
      <div style="font-size:13px;color:#64748B;margin-top:2px">Mã HV: <b>${escHtml(u.code)}</b> · Email: ${escHtml(u.email)}</div>
      <div style="font-size:12.5px;color:#64748B;margin-top:2px">Hoạt động gần nhất: <b>${fmtAgo(sm.lastActiveAt || u.lastActiveAt)}</b> · Chuỗi: 🔥 <b>${sm.streak || 0}</b> ngày</div>

      <div class="adm-grid" style="margin-top:12px">
        <div><small>Lớp học</small><input id="eClass" class="auth-in" value="${escHtml(u.className || '')}"></div>
        <div><small>Số điện thoại</small><input id="ePhone" class="auth-in" value="${escHtml(u.phone || '')}"></div>
      </div>
      <div style="margin-top:8px"><small>Ghi chú giáo viên</small><input id="eNote" class="auth-in" value="${escHtml(u.note || '')}" placeholder="Nhập nhận xét hoặc lộ trình riêng..."></div>
      <div class="row" style="margin-top:10px;flex-wrap:wrap">
        <button class="btn" id="eSave" style="background:#2563EB;color:#fff;padding:10px;flex:1">💾 Lưu thông tin</button>
        <button class="btn" id="eResetPw" style="background:#0EA5E9;color:#fff;padding:10px;flex:1">📧 Gửi link đặt lại MK</button>
        <button class="btn" id="eToggle" style="background:${isOpen ? '#FEE2E2' : '#D1FAE5'};color:${isOpen ? '#B91C1C' : '#065F46'};padding:10px;flex:1">${isOpen ? '🔒 Khóa tài khoản' : '🔓 Mở khóa'}</button>
      </div>
    </div>

    <div class="lv-card">
      <b style="display:block;margin-bottom:10px;font-size:14px">🗺️ Tiến độ HSK 1–5</b>
      ${hskRows}
    </div>

    <div class="lv-card">
      <b style="display:block;margin-bottom:6px;font-size:14px">🏭 Tiến độ ${TOPICS.length} Chủ đề Chuyên ngành</b>
      ${topicRows}
    </div>

    <div class="lv-card">
      <b style="display:block;margin-bottom:8px;font-size:14px">📝 Lịch sử thi thử gần nhất (${exams.length})</b>
      ${exams.length ? exams.map(x => `
        <div class="hist" style="background:#F8FAFC;display:flex;justify-content:space-between">
          <span><b>${escHtml(x.lv || 'HSK')}</b> ${x.mode === 'grad' ? '🎓 Chốt bậc' : ''}</span>
          <span><b style="color:${(x.s ?? x.score ?? 0) >= 70 ? '#059669' : '#DC2626'}">${x.s ?? x.score ?? 0}/100</b> · <small>${escHtml(x.dt || '')}</small></span>
        </div>`).join('') : '<small>Học viên chưa làm bài thi thử nào.</small>'}
    </div>

    <div class="lv-card" style="border:1.5px solid #FDE68A;background:#FFFBEB">
      <b style="display:block;margin-bottom:4px;font-size:14px;color:#92400E">♻️ Kết thúc khóa học · Cấp lại hoặc Xóa tài khoản</b>
      <small style="display:block;margin-bottom:10px;color:#78350F">
        Khi học viên cũ học xong, bạn có thể <b>xóa trắng tiến độ để cấp lại mã ${escHtml(u.code)}</b> cho học viên mới, hoặc <b>xóa hẳn</b> học viên này khỏi trung tâm.
      </small>
      <div class="row" style="margin-top:0">
        <button class="btn" id="btnShowRecycle" style="background:#D97706;color:#fff;padding:10px;font-size:13px">♻️ Cấp lại cho HV mới</button>
        <button class="btn" id="btnDelStudent" style="background:#DC2626;color:#fff;padding:10px;font-size:13px">🗑️ Xóa học viên</button>
      </div>
      <div id="recycleBox" style="display:none;margin-top:12px;padding-top:12px;border-top:1px dashed #F59E0B">
        <div class="adm-grid">
          <div><small>Họ tên HV mới *</small><input id="rName" class="auth-in" placeholder="Nhập tên học viên mới"></div>
          <div><small>Lớp mới</small><input id="rClass" class="auth-in" value="${escHtml(u.className || '')}" placeholder="VD: HSK1-K13"></div>
          <div><small>SĐT HV mới</small><input id="rPhone" class="auth-in" placeholder="Số điện thoại"></div>
          <div><small>Ghi chú mới</small><input id="rNote" class="auth-in" placeholder="Ghi chú khóa mới"></div>
          ${AUTH.mode !== 'firebase' ? `<div><small>Mật khẩu mới (Demo)</small><input id="rPass" class="auth-in" value="123456"></div>` : ''}
        </div>
        ${AUTH.mode === 'firebase' ? `<small style="display:block;margin-top:6px;color:#92400E">💡 Lưu ý: Hệ thống sẽ xóa trắng toàn bộ từ đã học & điểm thi cũ. Nếu HV cũ đã đổi mật khẩu, bạn khuyên nên cấp mã theo khóa mới (VD: K13-01) bằng nút ➕ Cấp tài khoản HV.</small>` : ''}
        <button class="btn" id="btnDoRecycle" style="background:#059669;color:#fff;margin-top:10px">✅ Xác nhận xóa tiến độ cũ & Cấp lại ngay</button>
      </div>
    </div>
  `;

  $('#detBack').onclick = () => { ADM.detailUid = null; ADM.detailDoc = null; admin(false); };
  $('#eSave').onclick = async () => {
    const patch = { className: $('#eClass').value, phone: $('#ePhone').value, note: $('#eNote').value };
    try {
      await CenterAPI.updateStudent(u.uid, patch);
      Object.assign(u, patch);
      const inList = ADM.list.find(x => x.uid === u.uid);
      if (inList) Object.assign(inList, patch);
      alert('✅ Đã lưu thông tin học viên.');
    } catch (e) {
      alert('Lỗi lưu: ' + ((e && e.message) || e));
    }
  };
  $('#eResetPw').onclick = async () => {
    if (!confirm(`Gửi email đặt lại mật khẩu tới:\n${u.email}\ncho học viên "${u.name}"?`)) return;
    const btn = $('#eResetPw');
    btn.disabled = true;
    btn.textContent = '⏳ Đang gửi...';
    try {
      const sentTo = await CenterAPI.sendPasswordReset(u.email);
      alert(`✅ Đã gửi link đặt lại mật khẩu tới ${sentTo}!\n\nNhắc học viên mở Gmail (xem cả mục Thư rác/Spam) và bấm vào link để tạo mật khẩu mới.`);
    } catch (e) {
      alert('⚠️ ' + ((e && e.message) || 'Không thể gửi link đặt lại mật khẩu.'));
    } finally {
      btn.disabled = false;
      btn.textContent = '📧 Gửi link đặt lại MK';
    }
  };
  $('#eToggle').onclick = async () => {
    const nextActive = !isOpen;
    try {
      await CenterAPI.updateStudent(u.uid, { active: nextActive });
      u.active = nextActive;
      const inList = ADM.list.find(x => x.uid === u.uid);
      if (inList) inList.active = nextActive;
      renderStudentDetail();
    } catch (e) {
      alert('Lỗi: ' + ((e && e.message) || e));
    }
  };
  $('#btnShowRecycle').onclick = () => {
    const bx = $('#recycleBox');
    bx.style.display = bx.style.display === 'none' ? 'block' : 'none';
  };
  $('#btnDoRecycle').onclick = async () => {
    const newName = $('#rName').value.trim();
    if (!newName) { alert('Vui lòng nhập họ tên học viên mới.'); return; }
    if (!confirm(`Xóa sạch toàn bộ tiến độ cũ của "${u.name}" và cấp lại tài khoản ${u.code} cho "${newName}"?`)) return;
    try {
      const patch = await CenterAPI.resetForNewStudent(u.uid, {
        name: newName,
        className: $('#rClass').value,
        phone: $('#rPhone').value,
        note: $('#rNote').value,
        newPass: $('#rPass') ? $('#rPass').value : undefined
      });
      Object.assign(u, patch);
      const inList = ADM.list.find(x => x.uid === u.uid);
      if (inList) Object.assign(inList, patch);
      alert(`✅ Đã xóa tiến độ cũ và cấp lại mã ${u.code} cho học viên "${newName}"!`);
      renderStudentDetail();
    } catch (e) {
      alert('Lỗi cấp lại tài khoản: ' + ((e && e.message) || e));
    }
  };
  $('#btnDelStudent').onclick = async () => {
    const warn = AUTH.mode === 'firebase'
      ? `Xóa hẳn học viên "${u.name}" (${u.code}) khỏi trung tâm?\n\n• Học viên cũ sẽ lập tức không đăng nhập được nữa.\n• Toàn bộ điểm và tiến độ của học viên này sẽ bị xóa.\n• Nếu sau này muốn tạo lại đúng y nguyên mã "${u.code}", bạn chỉ cần xóa thêm 1 dòng email cũ trong Firebase Console → Authentication.`
      : `Xóa hẳn tài khoản "${u.name}" (${u.code})? Sau khi xóa bạn có thể cấp lại đúng mã ${u.code} cho học viên mới ngay lập tức.`;
    if (!confirm(warn)) return;
    try {
      await CenterAPI.deleteStudent(u.uid);
      ADM.list = ADM.list.filter(x => x.uid !== u.uid);
      ADM.detailUid = null;
      ADM.detailDoc = null;
      alert(`✅ Đã xóa học viên "${u.name}" khỏi hệ thống.`);
      admin(false);
    } catch (e) {
      alert('Lỗi xóa học viên: ' + ((e && e.message) || e));
    }
  };
}

function exportStudentsCsv(rows) {
  const csvEsc = (v) => `"${String(v ?? '').replace(/"/g, '""')}"`;
  const headers = ['Mã HV', 'Họ tên', 'Lớp', 'SĐT', 'Trạng thái', 'Chuỗi ngày', 'Lượt hôm nay', 'Từ HSK đã học', 'Từ Chủ đề', 'Bậc HSK đậu', 'Số đề thi', 'Điểm TB', 'Ghi chú'];
  const dToday = day();
  const lines = [headers.map(csvEsc).join(',')];
  for (const u of rows) {
    const sm = getStudSum(u);
    const todayN = sm.todayD === dToday ? (sm.todayN || 0) : 0;
    lines.push([
      u.code || '',
      u.name || '',
      u.className || '',
      u.phone || '',
      u.active === false ? 'Đã khóa' : 'Đang mở',
      sm.streak || 0,
      todayN,
      sm.totalWords || 0,
      sm.totalTopicWords || 0,
      sm.certsCount || 0,
      sm.examCount || 0,
      sm.avgExamScore || 0,
      u.note || ''
    ].map(csvEsc).join(','));
  }
  const blob = new Blob(['\uFEFF' + lines.join('\r\n')], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `bao-cao-hoc-vien-${new Date().toISOString().slice(0, 10)}.csv`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}
