# Diễn tập ứng cứu sự cố: rò rỉ LNG tại cầu cảng, rò rỉ Odorant tại bồn V-2701

Trang web mô phỏng 3D, chạy trên điện thoại và máy tính. Người thi chọn 1 trong 2 sự cố ở màn hình đầu, nghe lệnh trưởng ca qua bộ đàm, chọn 1 trong 5 hành động, nhận điểm, phiếu kết quả được nộp về kho riêng của người phụ trách.

Trang xem kết quả: https://nguyenquanghuy130693-debug.github.io/quy-trinh-r1-slide/ket-qua.html, cần mật khẩu.

## Chỉnh sửa nhanh

Mở `config.js` trên GitHub, bấm biểu tượng bút chì, sửa rồi bấm **Commit changes**. Tệp này chứa địa chỉ kho kết quả, thang điểm và mốc thời gian phản ứng.

## Bật kho kết quả

Kho là một Google Sheet riêng của người phụ trách. Làm một lần trên máy tính. Tên nút dưới đây theo giao diện tiếng Anh, giao diện tiếng Việt có vị trí nút như nhau.

1. Mở Google Sheet lưu kết quả, bấm **Extensions** (Tiện ích mở rộng) > **Apps Script**.
2. Xóa mã có sẵn, dán toàn bộ nội dung tệp [kho-ket-qua.gs](kho-ket-qua.gs), bấm biểu tượng lưu.
3. Bấm **Deploy** > **New deployment**. Bấm bánh răng cạnh **Select type**, chọn **Web app**.
4. **Execute as** chọn **Me**. **Who has access** chọn **Anyone**. Bấm **Deploy**.
5. Bấm **Authorize access**, chọn tài khoản. Nếu hiện cảnh báo "Google hasn't verified this app", bấm **Advanced** rồi **Go to ... (unsafe)**: đây là mã của chính mình vừa dán. Bấm **Allow**.
6. Sao chép **Web app URL**, dạng `https://script.google.com/macros/s/.../exec`.
7. Dán URL vào `khoKetQua` trong `config.js` rồi bấm **Commit changes**.
8. Mật khẩu nằm ở ô B1 của trang tính "Cài đặt" trong Google Sheet. Đổi mật khẩu thì sửa ô đó, không ghi mật khẩu lên GitHub.

Lưu ý:

- Mật khẩu do mã phía Google kiểm tra, không nằm trong mã trang. Sai 5 lần liền khóa 15 phút, sai 20 lần trong ngày khóa đến hết ngày. Máy đã chọn "Nhớ trên máy này" không bị khóa.
- Mã chỉ xin quyền trên đúng bảng tính chứa nó.
- Ai có đường link trang cũng nộp được phiếu, nên có thể có phiếu nộp thử hoặc phiếu giả. Xóa phiếu: xóa dòng đó trong Google Sheet.
- Phiếu chưa nộp được (mất mạng, kho chưa bật) giữ trên máy người thi và tự nộp khi mở lại trang trên máy đó.
- Không hỏi họ tên và ca. Chế độ "Tính điểm" lưu mỗi lượt chơi với một mã riêng, LNG-XXXXXX cho rò rỉ LNG, OD-XXXXXX cho rò rỉ Odorant, hiện ở màn hình kết quả. Chế độ "Chơi thử" không lưu điểm, chỉ đếm thêm một lượt.
- Mỗi lần mở trang diễn tập ghi một dòng "Truy cập" vào Google Sheet, chỉ có giờ, không có thông tin người xem. Đây là lượt mở trang, không phải số người. Tổng hợp theo ngày ở trang tính "Thống kê". Bản chạy ngoại tuyến không đếm.
- Trang mô phỏng `esd-3b/` ghi vào cùng kho với nhãn "Truy cập ESD 3-B", đếm riêng, không cộng vào lượt của trang diễn tập.
- Kho lưu tối đa 20000 dòng, tính cả dòng "Truy cập". Trang xem kết quả đọc 3000 dòng mới nhất. Khi gần đầy, xóa bớt dòng "Truy cập" cũ trong trang tính "Kết quả".
- Tên sự cố ghi ở cột "Ca, đơn vị" của Google Sheet. Trang xem kết quả có bộ lọc theo sự cố.
- Trang xem kết quả ở địa chỉ `ket-qua.html`, không có liên kết từ trang diễn tập.

## Căn cứ: rò rỉ LNG tại cầu cảng

- KCTV.CAM.04.703 Rev.01 (30/03/2026), mục V, VI.2, VII.2, VIII.3, IX: trình tự và nội dung lệnh.
- KCTV.CAM.04.705 Rev.01 (30/03/2026), mục 5.4 bước 15: nguyên tắc phun phân tán của đường lăng.
- KCTV.VH.491 Rev.02 (19/08/2025), mục 1.6, 1.8, 4.1.3, 4.1.4, 4.1.6, 4.2.1: màn nước, foam, súng phun và các nút HS trên màn hình DCS.

Trong bài này, ADV do phòng điều khiển mở từ màn hình DCS: màn nước ADV-00401 trước, foam ADV-01001 sau, theo KCTV.VH.491 mục 4.1.4. Bước 2 và bước 13 của 703 ghi foam trước. Bước 13 của 703 ghi trách nhiệm chung là "VHV, tiểu đội PCCC".
- KCTV.HD.9590 Rev.01 (16/03/2026), mục 4.1.1, 4.2.7: xe bột, xe nước.

Giai đoạn xử lý ban đầu chạy song song theo yêu cầu của người phụ trách bài: trưởng ca ra 6 lệnh liền một mạch, sau đó phòng điều khiển, bảo vệ, MCC, Jetty, trạm nạp xe bồn và nhà thầu cùng làm. Người thi trả lời việc của vị trí mình, các vị trí khác do máy đóng. Các việc lấy từ bước 2 đến 9 và bước 14 của 703. Cách gom lệnh và thời gian máy hoàn thành từng việc do người soạn bài đặt ra. Lời loạt lệnh nằm ở `SERIES`, thứ tự việc nằm ở `PAR_ORDER` trong `nguon/src/scenario.js`.

Tàu LNG ở lại cầu, không tháo cần nhập, tàu lai chỉ trực hỗ trợ: theo yêu cầu của người phụ trách bài, vì sự cố đã được kiểm soát.

Tên gọi "Trạm nạp xe bồn" theo yêu cầu của người phụ trách bài. Riêng dòng nguồn trích dẫn giữ tên mục trong quy trình (VHV Cầu cân TN LNG).

Nhân vật vẽ kiểu chibi để dễ nhìn trên điện thoại, chỉ mang tính minh họa. Máy khỏe tự hiện nét hơn, máy yếu tự giảm nét để không giật.

Phương án sai, thang điểm, vị trí người và xe trong mô phỏng do người soạn bài đặt ra, không có trong quy trình.

## Căn cứ: rò rỉ Odorant tại bồn V-2701

- KCTV.CAM.04.712 Rev.01, mục IV.1 "Tình huống rò rỉ Ethyl Mercaptan (Odorant)": tình huống (khoảng 100 kg, 20 lít/phút), trình tự 4 giai đoạn, nội dung lệnh. Phụ lục 1: sơ cứu khi hít phải, bắn vào mắt, bắn vào da. Sơ đồ tổ chức ƯCKC cấp 1: việc của phòng điều khiển, VHV TF, MCC, tiểu đội PCCC.
- KCTV.HD.103 Rev.03, mục 4, mục 5, Hình 1, Hình 2: van N2, N3, V-10, V-11, V-13, V-15, giới hạn cháy nổ 2,8% đến 18,2% thể tích, phản ứng mãnh liệt với axit và chất oxi hóa mạnh, mặt nạ phòng độc, găng tay cao su.

Quy trình không ghi rõ, do người soạn bài đặt ra: điểm rò ở ống mềm, van cần đóng để cô lập (suy ra từ KCTV.HD.103), gió từ Đông sang Tây, một người của tổ HTSX bị nạn, trưởng ca quyết định nhấn ESD Kho lạnh, tiểu đội PCCC đắp đê cát, tổ HTSX bơm hút và thấm hút, phòng điều khiển đọc hướng gió, cách gom loạt lệnh và thứ tự việc song song.

712 ghi 02 VHV trinh sát mặc quần áo cách nhiệt. Bài này thêm mặt nạ phòng độc và găng tay cao su theo KCTV.HD.103 mục 4.

Vị trí bồn, hình dáng thiết bị, màu hơi và màu vũng Odorant trong mô phỏng chỉ để minh họa.

## Sửa kịch bản, dựng lại trang

Mã nguồn nằm trong thư mục `nguon/`. Kịch bản, câu lệnh và 5 lựa chọn nằm trong `nguon/src/scenario.js` (LNG) và `nguon/src/scenario_od.js` (Odorant). Dựng lại: `cd nguon && npm install && node build.mjs`, trang mới nằm trong `nguon/dist/`. Giọng đọc trong thư mục `audio/`, nếu đổi câu thoại thì phải tạo lại tệp âm thanh tương ứng.

## Giấy phép thành phần

three.js (MIT), phông Be Vietnam Pro (SIL OFL 1.1), giọng đọc tạo bằng Supertonic 3 (MIT).
