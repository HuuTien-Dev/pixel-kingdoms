# PIXEL KINGDOMS 1.0 RC4 – Ánh sáng Asteria

Bản nâng cấp thực tế từ RC2. Game fantasy pixel 2D nguyên bản, hỗ trợ màn hình ngang trên laptop và điện thoại. Đây vẫn là bản ứng viên phát hành; không phải bản sao hoàn chỉnh của Rise of Kingdoms.

## Cập nhật GitHub Pages (khuyên dùng)
1. Xuất bản lưu game hiện tại từ menu nếu có tiến trình cần giữ.
2. Giải nén ZIP dành riêng cho GitHub Pages. Mở GitHub Desktop, chọn repository `pixel-kingdoms`, chọn Show in Explorer.
3. Sao chép tất cả file bên trong gói web vào thư mục gốc repository, ghi đè file cũ. Không xóa `.git` hoặc `.gitignore`. Không tải file bản lưu cá nhân lên GitHub.
4. Summary: `Update Pixel Kingdoms 1.0 RC4`, Commit to main, Push origin.
5. Kiểm tra workflow mới nhất tại https://github.com/HuuTien-Dev/pixel-kingdoms/actions . Sau dấu tích xanh, mở https://huutien-dev.github.io/pixel-kingdoms/ .
6. Đóng các tab và cửa sổ PWA cũ, mở lại game khi có Internet. Cache đã đổi tên sang RC4; không xóa dữ liệu trang khi chưa xuất bản lưu.

## Điện thoại
Android: Chrome > mở link game > dấu ba chấm > Cài đặt ứng dụng / Thêm vào màn hình chính. iPhone: Safari > chia sẻ > Thêm vào màn hình chính. Mở biểu tượng game, tắt khóa xoay màn hình và xoay ngang. Khóa hướng và toàn màn hình tùy trình duyệt. GitHub Pages không cần laptop bật, hỗ trợ Bot và MAX. Chưa hỗ trợ bạn bè khác mạng.

## Laptop và LAN
Gói đầy đủ: mở `index.html` hoặc CHOI_OFFLINE.bat để chơi cục bộ. Để chơi LAN thử nghiệm, cài Node.js (18+) rồi chạy `node server.js`; các thiết bị cùng mạng dùng địa chỉ LAN hiển thị. Không đưa server hiện tại ra Internet công khai. Gói web không chứa server.

## Nội dung mới
- 4 công trình phụ (kho bảo tồn, thư viện, xưởng chế tác, sảnh liên minh), cấp 1–10; hai vị trí hàng đợi mở rộng. 8 công trình cũ vẫn cấp 25.
- 3 công nghệ bổ sung: thương mại, văn hóa, chế tác.
- 8 chỉ huy, 5 kỹ năng mỗi chỉ huy (1 đặc biệt, 4 hỗ trợ), nâng bậc riêng 1–5, sao 1–6, 3 vị trí trang bị 0–5. Hồ sơ MAX có các cấp mới tối đa. Không dùng tiền thật.
- Bản đồ nhỏ 20x14 và tối đa 20 dấu vị trí. Chọn tab Bản đồ nhỏ trong Mở rộng.
- Đoàn sprite chuyển động, thanh tiến độ, trình diễn phép thuật tại điểm thử thách trong 4 giây. Kết quả vẫn dựa trên điểm số fantasy, không phải mô hình giao tranh HP thời gian thực.
- Hội đồng liên minh: quyên góp, cấp hội đồng, danh dự, đổi đồng hồ, thành viên.
- Cửa hàng đổi vật phẩm bằng đá quý trong game; phần thưởng ngày và mùa, hộp thư lưu 30 thông báo. Ngày/mùa tính bằng thời gian game đang chạy (300/900 giây), không phải ngày lịch thực.
- Dữ liệu bổ sung được khởi tạo khi mở bản lưu cũ. Nên sao lưu trước khi nâng cấp.

## Kiểm thử
Chạy `node test.js` và `node test-expansion.js`. Kiểm thử giao diện Chromium 1366x768 và 844x390 bằng HTML/CSS/JS nội tuyến và localStorage giả lập vì điều hướng file:// bị môi trường chặn. Chưa kiểm thử cài PWA trên máy thật hoặc cảm ứng vật lý.

## Giới hạn
Bản đồ vẫn 280 ô, 8 chỉ huy, 4 nền văn minh, chưa có đăng nhập trực tuyến, đồng bộ cloud, multiplayer Internet, mùa liên vương quốc hay toàn bộ chức năng của game thương mại. Đây là bản phát triển tiếp theo, không xác nhận tương đương 100% bản cập nhật của Rise of Kingdoms. Tất cả hình ảnh và hiệu ứng game được tạo bằng mã nguồn, không sử dụng tài nguyên bản quyền game gốc.

## RC4 — Ánh sáng Asteria
- `spectacle.js`: 8 thiết kế chỉ huy với áo choàng, trang trí, vương miện riêng; chuyển động đứng chờ, cử chỉ trình diễn và tinh thể nổi.
- 3 sprite nhóm nhân vật khác nhau, chuyển động bước chân, bóng đổ, bụi đường và cờ bay. Cả hai chỉ huy xuất hiện cùng đoàn.
- 8 hiệu ứng nguyên tố được vẽ lại: cánh phượng hoàng ánh sáng, tinh thể băng, thiên hà, nhật quang, hoa, gió, nguyệt thực và hổ phách. Có nhiều lớp vòng sáng và hạt pixel.
- Giữ hệ thống điểm thử thách fantasy RC3, không thêm cơ chế giao tranh HP. Hiệu ứng không có hình ảnh thương tích.
- Giới hạn số sprite và nhịp vẽ khoảng 30 FPS cho lớp đoàn di chuyển, hỗ trợ tùy chọn giảm chuyển động. Không phải FPS đo được trên điện thoại.
- Kiểm thử lại `node test.js`, `node test-expansion.js`, cú pháp JS và Chromium hai kích thước bằng mã nội tuyến. Chưa kiểm thử PWA thật hay LAN sau nâng cấp.
