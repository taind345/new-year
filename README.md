# 2026 — 2027 • New Year Countdown

Trang đếm ngược giao thừa tối giản, sạch sẽ, không rối mắt:
- **Bầu trời mùa đông & Tuyết 3D đa lớp**: tinh thể tuyết lục giác xoay lật 3D theo chiều sâu, gió lượn, parallax theo chuột và lớp bokeh tiền cảnh.
- **Tự động phát nhạc nền Giáng Sinh** (*Silent Night* + *We Wish You a Merry Christmas* phối Felt Piano & Celesta với reverb phòng ấm), **đúng `00:00:00` chuyển mượt sang điệp khúc gốc *Happy New Year* (ABBA)** từ [happy-new-year.mp3](happy-new-year.mp3) (`00:46.8`).
- **Pháo hoa hoành tráng chân thật lúc `00:00:00`**: 6 kiểu pháo (`willow`, `chrysanthemum`, `sapphire`, `palm`, `ring`, `crossette`), chớp sáng bầu trời, khói mờ, tàn lửa vàng rơi chậm và tiếng nổ tách lớp.
- **Bảng tổng kết 2.5D "Năm nay tớ đã..." (đủ 28 mục, 2 cột)**: tick lưu tự động bằng `localStorage` và xuất ảnh PNG `1080 × 1440`.

## Cá nhân hóa nhanh
Mở [app.js](app.js) và chỉnh phần `CONFIG` ở đầu file:
- `toName`: tên người nhận (tùy chọn, hoặc thêm `?to=Ten` trên URL)
- `message`: lời chúc hiện lên lúc `00:00:00`
- `christmasMusicUrl`: để trống `""` để dùng nhạc Giáng Sinh Felt Piano tích hợp sẵn, hoặc thay bằng file MP3 Giáng Sinh của riêng bạn
- `newYearMusicUrl` / `newYearStartSec`: đã trỏ sẵn tới `./happy-new-year.mp3` tại `46.8` giây (ngay đầu điệp khúc)

## Deploy lên GitHub Pages
1. Tạo repo Public trên GitHub và đẩy toàn bộ file (`index.html`, `style.css`, `app.js`, `happy-new-year.mp3`, `README.md`) lên nhánh `main`.
2. Vào **Settings → Pages → Build and deployment**, chọn **Deploy from a branch** → **`main` / `(root)`** → **Save**.
3. Đợi ~1 phút để nhận link live.
