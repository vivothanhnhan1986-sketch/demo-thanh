# Ứng dụng di động Gọi Thợ

Ứng dụng được xây dựng bằng [Expo](https://expo.dev/) để chạy trên Android và iOS. Nội dung và quy trình đặt thợ được kế thừa từ phiên bản web để bảo đảm trải nghiệm đồng nhất.

## Tính năng chính
- Giới thiệu dịch vụ, quy trình, đánh giá khách hàng tương tự phiên bản web.
- Chọn dịch vụ để xem danh sách thợ phù hợp.
- Form đặt lịch thu thập khu vực, thời gian mong muốn và ghi chú, sinh tóm tắt yêu cầu.

## Yêu cầu hệ thống
- Node.js >= 18
- `npm` hoặc `yarn`
- Expo CLI (`npm install -g expo-cli`) nếu muốn chạy trên thiết bị/thử nghiệm thật.

## Cài đặt & chạy
```bash
cd mobile
npm install
npm run start
```
Sau khi Metro Bundler mở ra, chọn:
- Nhấn `a` để chạy giả lập Android
- Nhấn `i` để chạy giả lập iOS (chỉ trên macOS)
- Quét QR bằng ứng dụng Expo Go để chạy trên thiết bị thật.

## Build ứng dụng
Xem hướng dẫn tại [Expo Application Services](https://docs.expo.dev/build/setup/) để đóng gói APK/AAB cho Android hoặc IPA cho iOS.
