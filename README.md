# TTChat - Enterprise Private Messenger

![License](https://img.shields.io/badge/license-MIT-blue.svg)
![Status](https://img.shields.io/badge/status-In%20Development-orange)
![Version](https://img.shields.io/badge/version-1.0.0-green)

**TTChat** là giải pháp nhắn tin và gọi điện video nội bộ dành cho doanh nghiệp, tập trung vào bảo mật, hiệu suất và trải nghiệm người dùng hiện đại. Dự án được xây dựng với kiến trúc Full-stack mạnh mẽ, đảm bảo khả năng mở rộng và dễ dàng bảo trì.

## 🚀 Tính năng nổi bật

### 🎨 Giao diện người dùng (Frontend)
- **Thiết kế hiện đại**: Sử dụng **Glassmorphism**, hiệu ứng mờ (blur), và hoạt ảnh mượt mà.
- **Dark Mode toàn diện**: Hỗ trợ giao diện sáng/tối tự động hoặc tùy chỉnh thủ công, tối ưu cho mắt.
- **Trải nghiệm liền mạch**: Single Page Application (SPA) với Next.js App Router.
- **Responsive**: Tương thích hoàn hảo trên Desktop, Tablet và Mobile.

### ✨ Chức năng chính
- **Xác thực & Ủy quyền**:
  - Đăng nhập/Đăng ký bảo mật.
  - Quy trình thiết lập hồ sơ (Profile Setup) đa bước chuyên nghiệp.
- **Trò chuyện (Chat)**:
  - Giao diện chat thời gian thực (UI Ready).
  - Hỗ trợ gửi tin nhắn văn bản, emoji.
- **Cuộc gọi Video (Video Conference)**:
  - Giao diện gọi video nhóm chất lượng cao (UI Ready).
  - Thông báo cuộc gọi đến (Incoming Call) với hiệu ứng động.
  - Tùy chỉnh Mic/Camera, chia sẻ màn hình.
- **Quản lý Nhóm**:
  - Tạo nhóm mới với tính năng chọn thành viên thông minh.
  - Quản lý thành viên và quyền hạn.
- **Cài đặt cá nhân**:
  - Quản lý hồ sơ, ảnh đại diện, thông tin công việc.
  - Tùy chỉnh thông báo và giao diện.

---

## 🛠 Công nghệ sử dụng

### Backend (Server)
- **Framework**: [NestJS](https://nestjs.com/) - Framework Node.js hiệu quả và có khả năng mở rộng.
- **Database**: [MongoDB](https://www.mongodb.com/) - Cơ sở dữ liệu NoSQL linh hoạt.
- **ORM**: Mongoose.
- **Architecture**: Modular structure, Dependency Injection.

### Frontend (Client)
- **Framework**: [Next.js 15](https://nextjs.org/) (App Router).
- **Language**: TypeScript.
- **Styling**: [Tailwind CSS](https://tailwindcss.com/) v4.
- **Icons**: Material Symbols Outlined, Google Fonts (Manrope).
- **State Management**: React Hooks (useState, useContext).

---

## 📂 Cấu trúc dự án

```
chatPrivate/
├── backend/                # Mã nguồn Server (NestJS)
│   ├── src/
│   │   ├── app.module.ts
│   │   ├── database/       # Cấu hình kết nối DB
│   │   └── ...
│   └── ...
│
├── frontend/               # Mã nguồn Client (Next.js)
│   ├── app/
│   │   ├── auth/           # Các trang xác thực (Login, Register, Setup)
│   │   ├── call/           # Giao diện gọi điện (Incoming, Active Call)
│   │   ├── chat/           # Giao diện chat chi tiết
│   │   ├── group/          # Chức năng nhóm
│   │   ├── settings/       # Cài đặt (Profile, Account)
│   │   └── page.tsx        # Dashboard chính
│   ├── components/         # UI Components tái sử dụng
│   └── ...
└── README.md               # Tài liệu dự án
```

---

## 🚦 Hướng dẫn cài đặt

### Yêu cầu tiên quyết
- Node.js (v18 trở lên)
- MongoDB (Local hoặc Atlas)
- npm hoặc yarn

### 1. Khởi chạy Backend
```bash
cd backend
npm install
# Tạo file .env và cấu hình MONGO_URI
npm run start:dev
```
*Server sẽ chạy tại: `http://localhost:3000`*

### 2. Khởi chạy Frontend
```bash
cd frontend
npm install
npm run dev
```
*Client sẽ chạy tại: `http://localhost:3001` (hoặc cổng khả dụng khác)*

---

## 📝 Nhật ký phát triển (Changelog)

- [x] Khởi tạo cấu trúc dự án Monorepo.
- [x] Kết nối Database MongoDB thành công.
- [x] Hoàn thiện UI Đăng nhập & Đăng ký (Multi-step).
- [x] Hoàn thiện UI Dashboard & Chat List.
- [x] Xây dựng UI Tạo nhóm & Quản lý thành viên.
- [x] Xây dựng UI Cuộc họp Video & Thông báo cuộc gọi.
- [x] Xây dựng UI Cài đặt tài khoản & Hồ sơ.
- [ ] Tích hợp Socket.io cho Real-time Chat. **(Sắp tới)**
- [ ] Tích hợp WebRTC cho Video Call. **(Sắp tới)**

---

## 👥 Đóng góp
Dự án được phát triển nội bộ. Mọi đóng góp vui lòng tạo Pull Request hoặc liên hệ trực tiếp với đội ngũ phát triển.

---

© 2026 **TTChat Inc**. All rights reserved.
