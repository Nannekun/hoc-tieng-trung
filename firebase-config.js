// Cấu hình Trung tâm & Firebase Cloud
// Sau khi tạo dự án Firebase miễn phí (xem file HUONG_DAN_FIREBASE.md),
// chỉ cần dán các thông số từ Firebase Console vào FIREBASE_CONFIG bên dưới.
// Khi để trống apiKey, web tự chạy ở Chế độ Demo để bạn dùng thử đầy đủ tính năng.

const CENTER_BRAND = {
  name: 'Trung Tâm Tiếng Trung',
  sub: 'HSK 1–5 & Kỹ thuật Nhà xưởng',
  codeDomain: 'hocvien.local' // Mã HV như "HV001" tự chuyển thành "hv001@hocvien.local"
};

const FIREBASE_CONFIG = {
  apiKey: "",
  authDomain: "",
  projectId: "",
  storageBucket: "",
  messagingSenderId: "",
  appId: ""
};

const IS_FIREBASE_READY = !!(
  FIREBASE_CONFIG.apiKey &&
  FIREBASE_CONFIG.projectId &&
  FIREBASE_CONFIG.authDomain
);
