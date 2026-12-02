# PIXEL KINGDOMS v0.3 — Vương thành Asteria

Dự án game chiến thuật fantasy pixel 2D nguyên bản, lấy cảm hứng từ các hệ thống công khai của Rise of Kingdoms. Không sử dụng mã nguồn hoặc tài nguyên của Lilith Games.

## Chơi ngay
1. Giải nén ZIP. Trên Windows nhấn CHOI_OFFLINE.bat hoặc mở index.html bằng Chrome/Edge.
2. Chọn tên, số Bot và Bắt đầu kỷ nguyên. Chọn Huyền Thoại (MAX) để thử tất cả 8 chỉ huy cấp 100, công trình cấp 25, nghiên cứu cấp 10 và trang bị cấp 10.
3. Màn hình thành phố: chạm công trình, chọn nâng cấp. Chuyển sang Thế giới để khám phá và thử thách điểm số. Mở Chỉ huy để chọn chính/phụ, nâng cấp, xem hoạt ảnh kỹ năng và trang bị.
4. Túi đồ có gói tài nguyên, sách XP và đồng hồ tăng tốc. Văn minh chọn một lần, mỗi nền có một lợi thế sản lượng. Sự kiện: hoàn thành 3 chuyến khám phá/thử thách trong một mùa 180 giây, nhận thưởng một lần/mùa. Sương mù chỉ là lớp hiển thị có thể tắt, không phải giới hạn quyền xem.
5. Bản lưu offline dùng localStorage của trình duyệt, có chuyển đổi cấu trúc v1/v2. Sao lưu thư mục/bản lưu cũ trước; mở ở đường dẫn khác có thể không thấy dữ liệu cũ. Không ghi đè bản lưu cũ nếu chưa sao lưu.

## LAN
Cài Node.js 18 trở lên. Mở thư mục bằng VS Code, chạy `node server.js` hoặc CHOI_CUNG_BAN_BE.bat. Truy cập http://localhost:8080, tạo phòng, gửi mã phòng và địa chỉ LAN in trên Terminal cho bạn bè cùng Wi-Fi. Chơi trên trình duyệt điện thoại hoặc máy tính. Không cần npm install. MAX chỉ offline. Phòng tối đa 8 vương quốc (gồm Bot), lưu RAM; không mở cổng ra Internet. Máy chủ chưa có tài khoản bảo mật hoặc lưu phòng lâu dài.

## Mã nguồn
- engine.js: trạng thái và quy tắc dùng chung, v3.
- app.js: UI, lưu offline, client LAN.
- city.js: thành phố pixel, chuyển góc nhìn, khám phá và sương mù.
- effects.js: hoạt ảnh kỹ năng 8 chỉ huy từ v0.2.
- style.css, index.html: bố cục responsive.
- server.js: máy chủ LAN.
- test.js: `node test.js` để kiểm tra logic.

## Giới hạn
Bản prototype mở rộng, không phải bản sao đầy đủ Rise of Kingdoms. Các chuyến thử thách được tính theo điểm fantasy, chưa có giao tranh RTS theo thanh HP; không có KvK, rally, hệ thống bang hội đầy đủ, thiên phú phân nhánh, cấp quân T1–T5 hay ứng dụng native. Thành phố và bản đồ thế giới là hai màn hình chuyển qua nút, chưa zoom liền mạch. 8 công trình, 8 chỉ huy, 4 nền văn minh hư cấu, 280 ô bản đồ. Chưa có hiệu ứng skill mới so với v0.2. Kiểm thử UI bằng Chromium với HTML/CSS/JS nội tuyến, do môi trường chặn URL localhost trong trình duyệt; không xác nhận tải trang trực tiếp trên thiết bị thật. Không đưa máy chủ ra Internet.

## v0.4 — Trải nghiệm đa thiết bị
- Thu phóng bản đồ 100–300%, cuộn ngang/dọc, nút về trung tâm. Nút cảm ứng lớn, thanh tab cuộn ngang trên màn hình nhỏ.
- Thư viện nhật ký (40 mục gần nhất) và bộ sưu tập danh hiệu chỉ huy ở các cấp 10/25/50/75/100.
- Menu > Xuất bản lưu: tải JSON offline. Chuyển file sang thiết bị khác, mở game > Nhập bản lưu. Xác nhận thay thế bản lưu cũ. Không dùng bản lưu offline cho phòng LAN.
- Phòng LAN lưu vào `rooms.local.json` mỗi 10 giây và khi có hành động hoặc tắt máy chủ bình thường. Giữ file này riêng tư vì chứa mã phiên. Menu > Tiếp tục phòng LAN trên cùng trình duyệt và cùng địa chỉ máy chủ. Nếu xóa dữ liệu trình duyệt, phiên có thể mất. Không có tài khoản đăng nhập đồng bộ đám mây.
- Laptop: mở `index.html` hoặc `CHOI_OFFLINE.bat` để chơi solo. Muốn chơi qua điện thoại, cài Node.js 18+ trên laptop, chạy `CHOI_CUNG_BAN_BE.bat` hoặc `node server.js`. Cùng Wi-Fi, mở địa chỉ LAN hiển thị ở terminal trên Safari/Chrome. Chỉ cho phép truy cập mạng riêng khi Windows Firewall hỏi. Giữ laptop bật. Có thể tạo phòng hoặc chọn solo ngay trên điện thoại. Không cần XAMPP.
- PWA: có manifest, icon, service worker. Trên localhost hoặc hosting HTTPS tương thích, mở game một lần online để cache tài nguyên; có thể dùng chức năng cài/thêm màn hình chính nếu trình duyệt hỗ trợ. HTTP qua IP LAN thường không hỗ trợ service worker, nên không hứa chạy offline khi laptop tắt. Chưa đóng gói APK/IPA. Chưa kiểm thử trên iOS/Android vật lý.
- Không mở cổng router hay đưa máy chủ LAN hiện tại ra Internet. Chưa có xác thực tài khoản hoặc bảo mật triển khai công khai.
- Kiểm thử: node test.js (logic cũ); Chromium 1366×768, 390×844 (MAX, chuyển bản đồ, zoom, bộ sưu tập, kỹ năng, nhật ký, không tràn ngang); kiểm thử 2 phiên LAN sau khởi động lại máy chủ. PWA cache và chuyển file lưu trên thiết bị thật chưa xác nhận.
