# Gọi Thợ

Dự án bao gồm:

- **Landing page web**: nằm ở thư mục gốc với `index.html` và thư mục `assets`.
- **Ứng dụng di động**: dự án React Native dùng Expo nằm trong thư mục `mobile`.

## Cấu trúc thư mục

```
.
├── assets/              # CSS, hình ảnh, JavaScript cho phiên bản web
├── index.html           # Landing page web
├── mobile/              # Ứng dụng di động Expo
├── scripts/             # Tập lệnh tiện ích
└── dist/                # Thư mục lưu các gói ZIP được tạo
```

## Cài đặt & chạy

### Web
Mở trực tiếp `index.html` trên trình duyệt hoặc phục vụ thông qua máy chủ tĩnh bất kỳ.

### Mobile (Expo)
```bash
cd mobile
npm install
npm run start
```
Làm theo hướng dẫn trên terminal để mở giả lập Android/iOS hoặc ứng dụng Expo Go.

## Đóng gói dự án
Sử dụng script `scripts/package.sh` để tạo hai gói ZIP (web và mobile) trong thư mục `dist/`:

```bash
./scripts/package.sh
```

Script sẽ loại trừ các thư mục nặng như `node_modules` để tạo gói gọn nhẹ.

## Tài liệu bổ sung
Xem thêm hướng dẫn cụ thể cho dự án di động tại [`mobile/README.md`](mobile/README.md).
