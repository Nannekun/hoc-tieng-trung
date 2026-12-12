# Hướng dẫn kết nối Firebase Cloud miễn phí cho Trung tâm (5 phút)

Khi chưa dán mã Firebase, web tự chạy ở **Chế độ Demo** (lưu trên trình duyệt hiện tại). Để **đồng bộ thật cho 50 – 500+ học viên** trên nhiều điện thoại và theo dõi trực tiếp từ máy Giáo viên, bạn làm đúng 5 bước sau:

---

## Bước 1: Tạo dự án Firebase miễn phí (bằng Gmail)
1. Mở [https://console.firebase.google.com](https://console.firebase.google.com) và đăng nhập bằng Gmail của trung tâm.
2. Bấm **Create a project (Tạo dự án)** → đặt tên (VD: `trung-tam-tieng-trung`) → tắt Google Analytics (cho nhanh) → **Create project**.

## Bước 2: Bật đăng nhập Email/Mật khẩu
1. Ở menu bên trái, chọn **Build → Authentication** → bấm **Get started**.
2. Chọn tab **Sign-in method** → bấm **Email/Password** → bật công tắc **Enable** (dòng đầu tiên) → **Save**.

## Bước 3: Tạo cơ sở dữ liệu Firestore & dán Quy tắc bảo mật
1. Ở menu bên trái, chọn **Build → Firestore Database** → bấm **Create database**.
2. Chọn máy chủ gần Việt Nam nhất (VD: `asia-southeast1` — Singapore) → chọn **Start in production mode** → **Create**.
3. Chuyển sang tab **Rules**, xóa nội dung cũ và dán nguyên đoạn sau rồi bấm **Publish**:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    function isAdmin() {
      return request.auth != null &&
        get(/databases/$(database)/documents/users/$(request.auth.uid)).data.role == 'admin';
    }

    match /users/{userId} {
      // Học viên chỉ xem được hồ sơ của chính mình; Giáo viên (admin) xem được tất cả
      allow read: if request.auth != null && (request.auth.uid == userId || isAdmin());

      // Giáo viên được tạo và chỉnh sửa mọi tài khoản học viên (khóa/mở, đổi lớp, ghi chú)
      allow create, update, delete: if isAdmin();

      // Học viên chỉ được tự cập nhật tiến độ học (không được tự đổi role hay mở khóa)
      allow update: if request.auth != null
        && request.auth.uid == userId
        && resource.data.active != false
        && request.resource.data.role == resource.data.role
        && request.resource.data.active == resource.data.active;
    }
  }
}
```

## Bước 4: Tạo tài khoản Giáo viên (Admin) đầu tiên
1. Vào **Authentication → Users → Add user**:
   - Email: `admin@trungtam.vn` (hoặc email thật của bạn)
   - Password: mật khẩu mạnh của bạn → bấm **Add user**.
   - Copy lại **User UID** vừa tạo.
2. Vào **Firestore Database → Data → Start collection**:
   - Collection ID: `users`
   - Document ID: dán **User UID** vừa copy
   - Thêm các trường (Fields):
     - `uid` (string): dán User UID
     - `email` (string): `admin@trungtam.vn`
     - `code` (string): `ADMIN`
     - `name` (string): `Giáo viên Quản trị`
     - `role` (string): `admin`
     - `active` (boolean): `true`
   - Bấm **Save**.

> Từ lúc này trở đi, bạn **không cần vào Firebase Console để tạo học viên nữa** — chỉ cần đăng nhập tài khoản Giáo viên trên web và bấm nút **➕ Cấp tài khoản HV** ngay trong tab **👨‍🏫 Quản trị**!

## Bước 5: Lấy mã kết nối dán vào `firebase-config.js`
1. Ở Firebase Console, bấm biểu tượng bánh răng **⚙️ Project settings** → kéo xuống mục **Your apps** → bấm biểu tượng **Web `</>`** → đặt tên `web-trung-tam` → **Register app**.
2. Copy 6 dòng trong `firebaseConfig` (`apiKey`, `authDomain`, `projectId`, `storageBucket`, `messagingSenderId`, `appId`) dán vào file `firebase-config.js` (hoặc gửi 6 dòng đó cho tôi để tôi dán và đẩy lên GitHub giúp bạn).

---

## Mẹo quản lý tài khoản khi học viên kết thúc khóa học
- **Đặt mã theo khóa** (VD: `K12-01`, `K13-01`...): Khi khóa K12 xong, bạn bấm **🗑️ Xóa học viên** trong tab **👨‍🏫 Quản trị** → học viên cũ bị thu hồi quyền ngay lập tức, khóa mới cấp mã `K13-01` hoàn toàn độc lập, không bao giờ trùng email trên Firebase Auth.
- **Xóa hẳn để dùng lại đúng y hệt mã cũ** (VD muốn dùng lại `HV001`): Bấm **🗑️ Xóa học viên** trên web, sau đó vào **Firebase Console → Authentication → Users** bấm xóa dòng `hv001@hocvien.local` là có thể cấp lại `HV001` mới tinh.
- **Đổi mật khẩu**: Cả học viên và giáo viên đều có thể tự đổi mật khẩu ngay trên thanh trên cùng (**🔑 Đổi MK**).
