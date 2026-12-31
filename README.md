# 2026 — 2027 • New Year Countdown

## Hai route riêng biệt
- **Route chính (gửi bạn bè / crush):** `https://taind345.github.io/new-year/` — giao diện siêu sạch, không có nút test hay chi tiết thừa.
- **Route test (kiểm tra trước):** `https://taind345.github.io/new-year/preview/` — có thanh Test Dock phía dưới để thử `Test 5s`, `Ngay 00:00`, `Nhạc Noel`, `Happy New Year`, `Pháo hoa` và `Reset`.

## Điểm nổi bật
- **Nhạc nền Giáng Sinh tự động phát** (*Silent Night* + *Jingle Bells* phối Felt Piano & Celesta với delay phòng ấm, không chồng nhạc). Đúng `00:00:00` tự động chuyển mượt sang điệp khúc gốc **ABBA — *Happy New Year*** ([happy-new-year.mp3](happy-new-year.mp3) tại `00:46.8`).
- **Tuyết 3D đa lớp & Pháo hoa 60 FPS hoành tráng**: 6 kiểu pháo lớn (`kamuroWillow`, `doublePeony`, `sapphireHalo`, `goldenPalm`, `ring`, `crossetteStrobe`), tối ưu bằng `destination-out` trail giúp chạy mượt trên điện thoại lẫn máy tính.
- **Bảng *"Năm nay tớ đã..."* (28 mục)** đồng bộ tông đêm mùa đông & vàng champagne, lưu tick `localStorage` và tải ảnh PNG `1080 × 1440`.
- **Nghi thức 00:00**: tự kéo thẻ *"Năm nay tớ đã..."* lên giữa màn hình, **xé đôi 2.5D theo đường răng cưa** kèm tiếng xé giấy, rồi mở tập **6 lời chúc năm mới** (nhấn **`Tiếp theo →`** để sang từng câu).

## Cá nhân hóa nhanh
Chỉnh object `CONFIG` ngay đầu file [app.js](app.js):
- `toName`: tên người nhận (hoặc truyền `?to=Ten` trên URL)
- `wishes`: 6 thẻ lời chúc sau khi xé nháp 2026
- `christmasMusicUrl`: để trống `""` để dùng nhạc Giáng Sinh Felt Piano tích hợp sẵn, hoặc thay bằng file MP3 riêng
- `newYearMusicUrl` / `newYearStartSec`: file `happy-new-year.mp3` @ `46.8` giây
