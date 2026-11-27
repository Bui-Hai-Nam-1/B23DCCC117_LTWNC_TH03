# PTIT Found – Tìm đồ thất lạc

Ứng dụng web hỗ trợ đăng tin tìm kiếm và trả lại đồ thất lạc tại PTIT.

## 1. Công nghệ sử dụng

- Next.js 16 – App Router
- React 19 và TypeScript
- Auth.js – xác thực người dùng
- Vitest – kiểm thử
- CSS – giao diện

## 2. Cài đặt và chạy dự án

Cài đặt các thư viện:

```bash
npm install
```

Tạo file `.env.local` từ `.env.example` và cấu hình biến môi trường:

```env
AUTH_SECRET=your-secret
```

Chạy ứng dụng ở chế độ phát triển:

```bash
npm run dev
```

Mở trình duyệt tại http://localhost:3000.

## 3. Các chức năng chính

- Trang chủ giới thiệu PTIT Found.
- Xem danh sách tin thất lạc và tìm thấy.
- Tìm kiếm bài đăng.
- Xem chi tiết bài đăng.
- Đăng nhập và phân quyền người dùng.
- Quản lý bài đăng cá nhân.
- Trang quản trị dành cho ADMIN.
- Tạo, cập nhật và xóa bài đăng.

## 4. Các đường dẫn chính

| Đường dẫn | Chức năng |
|---|---|
| `/` | Trang chủ |
| `/posts` | Danh sách bài đăng |
| `/posts/[id]` | Chi tiết bài đăng |
| `/login` | Đăng nhập |
| `/my-posts` | Bài đăng của tôi |
| `/admin` | Trang quản trị |

## 5. Tài khoản demo

**USER**

- Email: `user@ptit.edu.vn`
- Mật khẩu: `user123`

**ADMIN**

- Email: `admin@ptit.edu.vn`
- Mật khẩu: `admin123`

## 6. Kiểm thử và build

Chạy kiểm thử:

```bash
npm test
```

Tạo báo cáo coverage:

```bash
npm run coverage
```

Build dự án:

```bash
npm run build
```

## 7. Lưu ý

Dữ liệu bài đăng hiện được lưu trong bộ nhớ phía server. Dữ liệu có thể được khởi tạo lại khi server khởi động lại.

Không đưa file `.env.local` hoặc thông tin bí mật lên GitHub. Chỉ sử dụng `.env.example` để mô tả các biến môi trường cần thiết.