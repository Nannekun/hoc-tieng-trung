// Cấu hình Trung tâm & Firebase Cloud (Hoa Ngữ Việt Trung)
const CENTER_BRAND = {
  name: 'Hoa Ngữ Việt Trung',
  sub: 'HSK 1–5 & Kỹ thuật Nhà xưởng',
  adminEmail: 'admin@hoanguviettrung.vn',
  codeDomain: 'hocvien.local' // Mã HV như "HV001" tự chuyển thành "hv001@hocvien.local"
};

const FIREBASE_CONFIG = {
  apiKey: "AIzaSyCgZ3k2mSZiLDXosLu1P7bOAvw3U1rmbXg",
  authDomain: "hoa-ngu-viet-trung.firebaseapp.com",
  projectId: "hoa-ngu-viet-trung",
  storageBucket: "hoa-ngu-viet-trung.firebasestorage.app",
  messagingSenderId: "881167407274",
  appId: "1:881167407274:web:a914e6e5a4c9764feb58d3"
};

const IS_FIREBASE_READY = !!(
  FIREBASE_CONFIG.apiKey &&
  FIREBASE_CONFIG.projectId &&
  FIREBASE_CONFIG.authDomain
);
