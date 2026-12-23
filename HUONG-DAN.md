# Diễn tập ứng cứu rò rỉ LNG tại cầu cảng

Trang web mô phỏng 3D, chạy trên điện thoại và máy tính. Người thi nghe lệnh trưởng ca qua bộ đàm, chọn 1 trong 5 hành động, nhận điểm và gửi phiếu kết quả qua email.

## Chỉnh sửa nhanh

Mở `config.js` trên GitHub, bấm biểu tượng bút chì, sửa rồi bấm **Commit changes**. Tệp này chứa email nhận kết quả, thang điểm và mốc thời gian phản ứng.

## Gửi email tự động

Khi ô `tuDongGui` trong `config.js` còn trống, người thi phải tự bấm **Gửi** trong ứng dụng email. Để kết quả tự về hộp thư, làm một lần trên máy tính. Tên nút dưới đây theo giao diện tiếng Anh của Google.

1. Đăng nhập đúng Gmail sẽ nhận kết quả, mở https://script.google.com, bấm **New project**.
2. Xóa mã có sẵn, dán toàn bộ nội dung tệp [gui-email.gs](gui-email.gs), bấm biểu tượng lưu.
3. Bấm **Deploy** > **New deployment**. Bấm bánh răng cạnh **Select type**, chọn **Web app**.
4. **Execute as** chọn **Me**. **Who has access** chọn **Anyone**. Bấm **Deploy**.
5. Bấm **Authorize access**, chọn tài khoản. Nếu hiện cảnh báo "Google hasn't verified this app", bấm **Advanced** rồi **Go to ... (unsafe)**: đây là mã của chính mình vừa dán. Bấm **Allow**.
6. Sao chép **Web app URL**, dạng `https://script.google.com/macros/s/.../exec`.
7. Mở URL đó trong trình duyệt. Thấy dòng "Trạm gửi kết quả diễn tập LNG đang hoạt động." là đúng.
8. Dán URL vào `tuDongGui` trong `config.js` rồi bấm **Commit changes**.

Lưu ý:

- Mã chỉ gửi thư về hộp thư của tài khoản đã triển khai, không gửi cho ai khác, không đọc thư.
- Tài khoản Gmail thường gửi được tối đa 100 người nhận mỗi ngày qua Apps Script (https://developers.google.com/apps-script/guides/services/quotas). Vượt mức này trang tự hiện lại nút gửi bằng tay.
- URL nằm công khai trong trang, nên người ngoài có thể gửi phiếu giả vào hộp thư. Muốn tắt: để trống `tuDongGui`, hoặc vào **Deploy** > **Manage deployments** > **Archive**.

## Căn cứ

- KCTV.CAM.04.703 Rev.01 (30/03/2026), mục V, VI.2, VII.2, VIII.3, IX: trình tự và nội dung lệnh.
- KCTV.CAM.04.705 Rev.01 (30/03/2026), mục 5.4 bước 15: nguyên tắc phun phân tán của đường lăng.
- KCTV.VH.491 Rev.02 (19/08/2025), mục 1.6, 1.8, 4.1.3, 4.1.4, 4.1.6, 4.2.1: màn nước, foam, súng phun và các nút HS trên màn hình DCS.

Trong bài này, ADV do phòng điều khiển mở từ màn hình DCS: màn nước ADV-00401 trước, foam ADV-01001 sau, theo KCTV.VH.491 mục 4.1.4. Bước 2 và bước 13 của 703 ghi foam trước. Bước 13 của 703 ghi trách nhiệm chung là "VHV, tiểu đội PCCC".
- KCTV.HD.9590 Rev.01 (16/03/2026), mục 4.1.1, 4.2.7: xe bột, xe nước.

Tàu LNG ở lại cầu, không tháo cần nhập, tàu lai chỉ trực hỗ trợ: theo yêu cầu của người phụ trách bài, vì sự cố đã được kiểm soát.

Phương án sai, thang điểm, vị trí người và xe trong mô phỏng do người soạn bài đặt ra, không có trong quy trình.

## Sửa kịch bản, dựng lại trang

Mã nguồn nằm trong thư mục `nguon/`. Kịch bản, câu lệnh và 5 lựa chọn nằm trong `nguon/src/scenario.js`. Dựng lại: `cd nguon && npm install && node build.mjs`, trang mới nằm trong `nguon/dist/`. Giọng đọc trong thư mục `audio/`, nếu đổi câu thoại thì phải tạo lại tệp âm thanh tương ứng.

## Giấy phép thành phần

three.js (MIT), phông Be Vietnam Pro (SIL OFL 1.1), giọng đọc tạo bằng Supertonic 3 (MIT).
