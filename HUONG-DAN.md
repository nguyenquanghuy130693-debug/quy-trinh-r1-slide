# Diễn tập ứng cứu rò rỉ LNG tại cầu cảng

Trang web mô phỏng 3D, chạy trên điện thoại và máy tính. Người thi nghe lệnh trưởng ca qua bộ đàm, chọn 1 trong 5 hành động, nhận điểm và gửi phiếu kết quả qua email.

## Chỉnh sửa nhanh

Mở `config.js` trên GitHub, bấm biểu tượng bút chì, sửa rồi bấm **Commit changes**. Tệp này chứa email nhận kết quả, thang điểm và mốc thời gian phản ứng.

## Gửi email tự động

Mặc định người thi phải tự bấm **Gửi** trong ứng dụng email. Để kết quả tự về hộp thư:

1. Đăng nhập Gmail sẽ nhận kết quả, mở https://script.google.com, bấm **New project**.
2. Xóa mã có sẵn, dán toàn bộ nội dung tệp `gui-email.gs`, bấm lưu.
3. Bấm **Deploy** > **New deployment**, chọn loại **Web app**.
4. Mục **Execute as** chọn **Me**. Mục **Who has access** chọn **Anyone**. Bấm **Deploy** và cho phép quyền gửi email.
5. Sao chép **Web app URL** (kết thúc bằng `/exec`), dán vào `tuDongGui` trong `config.js`, rồi lưu.

Kết quả gửi về hộp thư của tài khoản đã triển khai. Google giới hạn số email gửi mỗi ngày cho mỗi tài khoản.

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
