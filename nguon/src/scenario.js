// KỊCH BẢN DIỄN TẬP. Trình tự theo KCTV.CAM.04.703 Rev.01 (30/03/2026), mục VIII.3 "Tình huống rò rỉ LNG", bước 1 đến 17.
// txt: chữ hiện trên màn hình. say: câu đọc cho máy tạo giọng (viết theo cách phát âm).
// opts[0] luôn là đáp án đúng, chương trình tự xáo trộn khi hiển thị.
export const P703 = 'KCTV.CAM.04.703 Rev.01';
export const P705 = 'KCTV.CAM.04.705 Rev.01';
export const P491 = 'KCTV.VH.491 Rev.02';
export const P9590 = 'KCTV.HD.9590 Rev.01';

export const PHASES = ['', 'Giai đoạn I · Phát hiện sự cố', 'Giai đoạn II · Xử lý ban đầu', 'Giai đoạn III · Triển khai ứng cứu', 'Giai đoạn IV · Kết thúc'];

export const WHO = {
  nar: { name: 'Thuyết minh', short: 'Thuyết minh', col: '#5b6b7c' },
  tc: { name: 'Trưởng ca', short: 'Trưởng ca', col: '#0a4da2' },
  ch: { name: 'Chỉ huy hiện trường (Ban Quản đốc)', short: 'Chỉ huy hiện trường', col: '#b3261e' },
  ship: { name: 'Tàu LNG', short: 'Tàu LNG', col: '#3f51b5' },
  tf: { name: 'VHV TF', short: 'VHV TF', col: '#8a6100' },
  dcs: { name: 'VHV Phòng điều khiển (DCS)', short: 'VHV PĐK', col: '#0277bd' },
  jetty: { name: 'VHV Jetty (cầu cảng)', short: 'VHV Jetty', col: '#00695c' },
  mcc: { name: 'VHV MCC (điện)', short: 'VHV MCC', col: '#6a1b9a' },
  tn: { name: 'VHV Trạm nạp', short: 'VHV Trạm nạp', col: '#ad1457' },
  pccc: { name: 'Tiểu đội PCCC', short: 'Tiểu đội PCCC', col: '#c62828' },
  bv: { name: 'Bảo vệ', short: 'Bảo vệ', col: '#33691e' },
};

export const ACK = {
  tf: { txt: 'VHV TF nghe rõ, thực hiện ngay.', say: 'Vận hành viên ti ép nghe rõ, thực hiện ngay.' },
  dcs: { txt: 'Phòng điều khiển nghe rõ, thực hiện ngay.', say: 'Phòng điều khiển nghe rõ, thực hiện ngay.' },
  jetty: { txt: 'VHV Jetty nghe rõ, thực hiện ngay.', say: 'Vận hành viên cầu cảng nghe rõ, thực hiện ngay.' },
  mcc: { txt: 'VHV MCC nghe rõ, thực hiện ngay.', say: 'Vận hành viên điện nghe rõ, thực hiện ngay.' },
  tn: { txt: 'Trạm nạp xe bồn nghe rõ, thực hiện ngay.', say: 'Trạm nạp xe bồn nghe rõ, thực hiện ngay.' },
  pccc: { txt: 'Tiểu đội PCCC nghe rõ, thực hiện ngay.', say: 'Tiểu đội phòng cháy chữa cháy nghe rõ, thực hiện ngay.' },
  bv: { txt: 'Bảo vệ nghe rõ, thực hiện ngay.', say: 'Bảo vệ nghe rõ, thực hiện ngay.' },
};
export const WRONG = [
  { txt: 'Chưa đúng. Nhớ lại phương án và chọn lại.', say: 'Chưa đúng. Nhớ lại phương án và chọn lại.' },
  { txt: 'Dừng lại. Cách đó không đúng quy trình.', say: 'Dừng lại. Cách đó không đúng quy trình.' },
  { txt: 'Không được làm như vậy. Chọn lại ngay.', say: 'Không được làm như vậy. Chọn lại ngay.' },
];
export const AGAIN = { txt: 'Trưởng ca nhắc lại lệnh.', say: 'Trưởng ca nhắc lại lệnh.' };

// ev: diễn biến tự động. q: lệnh hoặc tình huống cần vận hành viên chọn hành động.
export const FLOW = [
  { ev: 'intro', ph: 1, shot: 'overview', lines: [
    { who: 'nar', txt: 'Đây là diễn tập. Tàu LNG đang nhập hàng tại cầu cảng. Gió thổi từ hướng Đông sang hướng Tây.', say: 'Đây là diễn tập. Tàu chở eo en gi đang nhập hàng tại cầu cảng. Gió thổi từ hướng Đông sang hướng Tây.' } ] },

  { q: 'detect', ph: 1, role: 'tf', loc: 'patrol', name: 'Phát hiện rò rỉ, báo trưởng ca', situ: true, who: 'nar',
    txt: 'VHV TF đang kiểm tra cầu cảng thì thấy hơi trắng phụt ra ở đường ống đầu ra chân cần nhập TS-UA-01 A/B. Làm gì trước tiên?',
    say: 'Vận hành viên ti ép đang kiểm tra cầu cảng thì thấy hơi trắng phụt ra ở chân cần nhập. Làm gì trước tiên?',
    opts: [
      'Báo ngay trưởng ca và người xung quanh qua bộ đàm, nút báo động: vị trí, loại sự cố, mức độ rò',
      'Tới gần xác định đúng chỗ rò, siết lại bulông mặt bích, sau đó mới báo trưởng ca kết quả xử lý',
      'Kéo vòi nước gần nhất phun thẳng vào điểm rò cho tan hơi, rồi gọi trưởng ca cử người hỗ trợ',
      'Quay video hiện trường gửi vào nhóm của ca để có bằng chứng, chờ trưởng ca phản hồi rồi làm theo',
      'Chạy về phòng điều khiển báo trực tiếp cho chắc chắn, dọc đường không nói với ai để tránh hoang mang'],
    why: 'Phải báo ngay trưởng ca và lực lượng xung quanh bằng mọi kênh (miệng, bộ đàm, manual call point) về địa điểm, loại sự cố, mức độ. Chỉ tiếp cận điểm rò khi có lệnh và mặc quần áo cách nhiệt.',
    src: P703 + ', mục VIII.3, bước 1 và bước 11', noack: true,
    rep: { who: 'tf', txt: 'Trưởng ca, VHV TF gọi. Rò rỉ LNG tại đường ống đầu ra chân cần nhập TS-UA-01 A/B, lưu lượng khoảng 2,5 tấn/giờ. Hơi lạnh đang lan về phía Tây.', say: 'Trưởng ca, vận hành viên ti ép gọi. Rò rỉ eo en gi tại đường ống đầu ra chân cần nhập. Lưu lượng khoảng hai phẩy năm tấn một giờ. Hơi lạnh đang lan về phía Tây.' } },

  { ev: 'confirm', ph: 1, shot: 'ccr', src: P703 + ', bước 1', lines: [
    { who: 'tc', txt: 'Trưởng ca nghe rõ. Đã xác nhận rò rỉ LNG tại cầu cảng. Đang đánh giá mức độ sự cố.', say: 'Trưởng ca nghe rõ. Đã xác nhận rò rỉ eo en gi tại cầu cảng. Đang đánh giá mức độ sự cố.' } ] },

  { q: 'ign', ph: 1, role: 'tf', loc: 'ign', name: 'Kiểm soát nguồn nhiệt', who: 'tc',
    txt: 'VHV TF, kiểm soát nguồn nhiệt, loại trừ khả năng gây cháy tại khu vực rò rỉ.',
    say: 'Vận hành viên, ti ép, kiểm soát nguồn nhiệt, loại trừ khả năng gây cháy tại khu vực rò rỉ.',
    opts: [
      'Dừng mọi việc sinh nhiệt, cấm lửa, cấm hút thuốc ở tất cả các vị trí rồi báo lại',
      'Chỉ cấm lửa ở sát chân cần nhập, các vị trí khác vẫn làm việc bình thường để không gián đoạn sản xuất',
      'Bật thêm đèn pha và quạt thông gió di động tại cầu cảng để nhìn rõ và thổi tan hơi LNG',
      'Cho xe nâng vào chuyển vật tư dễ cháy ra khỏi khu vực rò rỉ trước, sau đó mới cấm lửa',
      'Đợi hệ thống F&G báo nồng độ khí tăng cao rồi mới yêu cầu dừng các công việc sinh nhiệt'],
    why: 'Bước 1 yêu cầu kiểm soát nguồn nhiệt ngay để loại trừ khả năng gây cháy. Mục VII.2 yêu cầu kiểm soát tất cả nguồn đánh lửa và cấm hút thuốc ở tất cả các vị trí. Quạt, đèn, xe nâng đều có thể là nguồn đánh lửa.',
    src: P703 + ', mục VIII.3 bước 1; mục VII.2.b',
    rep: { who: 'tf', txt: 'Đã dừng mọi công việc sinh nhiệt, cấm lửa, cấm hút thuốc tại tất cả các vị trí.', say: 'Đã dừng mọi công việc sinh nhiệt. Cấm lửa, cấm hút thuốc ở tất cả các vị trí.' } },

  { ev: 'alarm', ph: 2, shot: 'overview', src: P703 + ', bước 2', lines: [
    { who: 'tc', txt: 'Diễn tập, diễn tập. Báo động! Rò rỉ LNG tại cầu cảng. Tất cả các vị trí dừng làm hàng. Tàu dừng làm hàng ngay lập tức, chuẩn bị rời cầu cảng.', say: 'Diễn tập, diễn tập. Báo động! Rò rỉ eo en gi tại cầu cảng. Tất cả các vị trí dừng làm hàng. Tàu dừng làm hàng ngay lập tức, chuẩn bị rời cầu cảng.' } ] },

  { q: 'curtain', ph: 2, par: true, role: 'dcs', loc: 'console', fxshot: 'curtain', name: 'Phòng điều khiển mở ADV-00401 tạo màn nước', who: 'tc',
    txt: 'Phòng điều khiển, kích hoạt ADV-00401, phân tán hơi LNG và cách ly giữa tàu và bờ.',
    say: 'Phòng điều khiển, kích hoạt van không không bốn không một, tạo màn nước cách ly giữa tàu và bờ.',
    opts: [
      'Kích hoạt HS-00401 trên màn hình DCS, xác nhận ADV-00401 đã mở, màn nước phun kín rồi báo lại',
      'Kích hoạt HS-00401 MA và HS-00401 MB trên màn hình DCS, hướng hai súng phun nước vào giữa tàu và bờ',
      'Kích hoạt HS-01001A mở foam trước, đợi foam phủ kín hố thu gom rồi mới mở màn nước',
      'Yêu cầu VHV Jetty ra tại ADV-00401 kéo van tay, phòng điều khiển chờ báo lại',
      'Kích hoạt HS-00401 trong giây lát để thử, sau đó đóng ADV-00401 cho tàu dễ quan sát cầu cảng'],
    why: 'Phòng điều khiển mở ADV-00401 bằng HS-00401 trên màn hình DCS để phân tán nồng độ LNG và cách ly giữa tàu và bờ. Mở màn nước trước, sau đó mới kích hoạt foam. HS-00401 MA và HS-00401 MB là súng phun nước, không phải màn nước.',
    src: P491 + ', mục 1.8, 4.1.3 và 4.1.4; ' + P703 + ', bước 13',
    rep: { who: 'dcs', txt: 'Phòng điều khiển báo cáo: ADV-00401 đã mở, màn nước phun kín, cách ly giữa tàu và bờ.', say: 'Phòng điều khiển báo cáo. Van không không bốn không một đã mở. Màn nước phun kín, cách ly giữa tàu và bờ.' } },

  { q: 'foamact', ph: 2, par: true, role: 'dcs', loc: 'console', fxshot: 'basin', name: 'Phòng điều khiển mở ADV-01001 phun foam', who: 'tc',
    txt: 'Phòng điều khiển, kích hoạt tiếp ADV-01001, phun foam phủ lên khu vực LNG rò rỉ.',
    say: 'Phòng điều khiển, kích hoạt tiếp van không một không không một, phun bọt phôm phủ lên khu vực rò rỉ.',
    opts: [
      'Kích hoạt HS-01001A trên màn hình DCS, xác nhận ADV-01001 đã mở và foam phun xuống hố thu gom',
      'Đóng ADV-00401 để dồn đủ nước cho hệ thống foam, sau đó mới kích hoạt HS-01001A trên màn hình DCS',
      'Kích hoạt HS-01101A trên màn hình DCS để dùng foam giãn nở thấp phủ lên khu vực rò rỉ',
      'Yêu cầu tiểu đội PCCC ra cầu cảng kéo van tay tại ADV-01001, phòng điều khiển chờ báo lại',
      'Không thao tác, chờ đầu báo tại hố thu gom tự kích hoạt xả foam khi nhiệt độ xuống đủ thấp'],
    why: 'Phòng điều khiển mở ADV-01001 bằng HS-01001A trên màn hình DCS ngay sau khi màn nước đã phun, không cần đưa người vào gần vùng hơi LNG. Màn nước ADV-00401 vẫn giữ mở. HS-01101A là foam giãn nở thấp của nhà máy phát điện. Có lệnh thì kích hoạt ngay, không chờ tự động.',
    src: P491 + ', mục 4.1.4, 4.1.6 và 4.2.1; ' + P703 + ', bước 2',
    rep: { who: 'dcs', txt: 'Phòng điều khiển báo cáo: ADV-01001 đã mở, foam đang phun xuống hố thu gom.', say: 'Phòng điều khiển báo cáo. Van không một không không một đã mở. Bọt phôm đang phun xuống hố thu gom.' } },

  { q: 'evac', ph: 2, par: true, role: 'bv', loc: 'gate', fxshot: 'muster', name: 'Mở cổng, sơ tán người không liên quan', who: 'tc',
    txt: 'Bảo vệ, sơ tán tất cả người không liên quan ra điểm tập kết.',
    say: 'Bảo vệ, sơ tán tất cả người không liên quan ra điểm tập kết.',
    opts: [
      'Mở rộng cổng chính, đưa mọi người về điểm số 1 (cổng số 7) hoặc số 2 (trước nhà ăn, nhà điều hành)',
      'Khóa cổng chính để không ai ra vào, tập trung mọi người ở khu bồn chứa LNG phía Tây chờ lệnh tiếp theo',
      'Tập trung mọi người ở đầu cầu cảng để kiểm đếm cho nhanh, đủ người rồi mới đưa ra cổng số 7',
      'Chỉ thông báo sơ tán cho khách tham quan, nhà thầu tiếp tục làm việc đến khi có còi báo động lần hai',
      'Mở một cánh cổng, cho từng xe ra sau khi kiểm tra đủ giấy tờ hàng hóa, người đi bộ ra sau cùng'],
    why: 'Người không liên quan tập kết tại cổng số 7 (điểm số 1) hoặc trước nhà ăn, nhà điều hành (điểm số 2). Bảo vệ mở rộng cổng chính và hướng dẫn lối thoát hiểm.',
    src: P703 + ', bước 2 và bước 6',
    rep: { who: 'bv', txt: 'Bảo vệ báo cáo: cổng chính đã mở rộng, đang đưa người về điểm tập kết số 1 và số 2.', say: 'Bảo vệ báo cáo. Cổng chính đã mở rộng. Đang đưa người về điểm tập kết số một và số hai.' } },

  { q: 'bqd', ph: 2, par: true, role: 'dcs', loc: 'dptc', name: 'Báo Ban Quản đốc', who: 'tc',
    txt: 'Phòng điều khiển, thông báo sự cố cho Ban Quản đốc và yêu cầu hỗ trợ.',
    say: 'Phòng điều khiển, thông báo sự cố cho Ban Quản đốc và yêu cầu hỗ trợ.',
    opts: [
      'Gọi ngay Ban Quản đốc báo địa điểm, loại sự cố, tình hình; đề nghị hỗ trợ và nhận chỉ đạo',
      'Soạn báo cáo đủ nguyên nhân, mức thiệt hại rồi gửi email cho Ban Quản đốc để có văn bản lưu hồ sơ',
      'Chờ có kết quả trinh sát điểm rò rồi mới gọi Ban Quản đốc, tránh báo thông tin chưa chính xác',
      'Gọi các đơn vị bên ngoài trước, khi có lực lượng hỗ trợ đến nơi mới thông báo cho Ban Quản đốc',
      'Ghi sự cố vào sổ giao ca, để trưởng ca tự gọi, phòng điều khiển chỉ tập trung theo dõi màn hình'],
    why: 'Thông báo sự cố cho Ban Quản đốc và yêu cầu hỗ trợ nằm ngay trong giai đoạn xử lý ban đầu. Phòng điều khiển có nhiệm vụ thông báo Ban Quản đốc và nhận chỉ đạo.',
    src: P703 + ', bước 2; mục IX (VHV PĐK)',
    rep: { who: 'dcs', txt: 'Đã báo Ban Quản đốc. Ban Quản đốc đang ra hiện trường.', say: 'Đã báo Ban Quản đốc. Ban Quản đốc đang ra hiện trường.' } },

  { q: 'headcount', ph: 2, par: true, role: 'bv', loc: 'g7', name: 'Rà soát nhân sự', who: 'tc',
    txt: 'Bảo vệ, rà soát nhân sự, báo cáo có ai bị thương hoặc còn ở bên trong không.',
    say: 'Bảo vệ, rà soát nhân sự, báo cáo có ai bị thương hoặc còn ở bên trong không.',
    opts: [
      'Nhận số đủ, thiếu của từng đơn vị, đối chiếu số người ra vào, báo ngay ai còn bên trong',
      'Đếm tổng số người ở điểm tập kết, thấy đông đủ thì báo an toàn, không cần hỏi lại từng đơn vị',
      'Cử một bảo vệ chạy vào cầu cảng tìm người còn sót, có kết quả rồi mới báo cáo chỉ huy',
      'Cho mọi người ra về trước để giảm tập trung đông người, sau đó kiểm đếm lại qua điện thoại',
      'Chờ sự cố kết thúc rồi kiểm đếm một lần cho chính xác, hiện tại ưu tiên giữ cổng chính'],
    why: 'Nhà thầu, khách cử đại diện báo số người đủ, thiếu cho bảo vệ. Bảo vệ ghi chép số người ra vào, xác định người còn bên trong để tổ chức cứu nạn kịp thời.',
    src: P703 + ', bước 3, 5, 6; mục IX (Bảo vệ)',
    rep: { who: 'bv', txt: 'Bảo vệ báo cáo: các đơn vị đã báo đủ người, không có ai bị thương.', say: 'Bảo vệ báo cáo. Các đơn vị đã báo đủ người. Không có ai bị thương.' } },

  { q: 'esd', ph: 2, par: true, role: 'dcs', loc: 'esd', fxshot: 'leak', name: 'Nhấn Emergency Stop', who: 'tc',
    txt: 'Phòng điều khiển, nhấn Emergency Stop tại bảng ESD Auxiliary console của kho LNG, kho lạnh, kho định áp.',
    say: 'Phòng điều khiển, nhấn nút dừng khẩn cấp của kho eo en gi, kho lạnh và kho định áp.',
    opts: [
      'Nhấn Emergency Stop cả ba kho, kiểm tra các van đã đóng rồi báo lại trưởng ca',
      'Nhấn Emergency Stop riêng kho LNG, để hai kho còn lại chạy tiếp vì không có rò rỉ ở đó',
      'Nhấn Emergency Stop rồi báo hoàn thành ngay, trạng thái van để ca sau kiểm tra lại',
      'Giảm dần lưu lượng nhập về mức thấp nhất, theo dõi thêm rồi mới quyết định dừng khẩn cấp',
      'Tắt còi, reset báo động trên F&G cho màn hình dễ nhìn, sau đó mới nhấn Emergency Stop'],
    why: 'Bước 4 yêu cầu nhấn Emergency Stop của kho LNG, kho lạnh và kho định áp. Mục VI.2 yêu cầu kiểm tra các van đã đóng sau khi kích hoạt dừng khẩn cấp.',
    src: P703 + ', bước 4; mục VI.2.a(2)',
    rep: { who: 'dcs', txt: 'Phòng điều khiển báo cáo: đã nhấn dừng khẩn cấp cả ba kho, các van đã đóng.', say: 'Phòng điều khiển báo cáo. Đã nhấn dừng khẩn cấp cả ba kho. Các van đã đóng.' } },

  { q: 'gpp', ph: 2, par: true, role: 'dcs', loc: 'dptc', name: 'Báo GPP, NCS dừng bơm hàng', who: 'tc',
    txt: 'Phòng điều khiển, thông báo GPP, NCS dừng bơm hàng xuống kho cảng.',
    say: 'Phòng điều khiển, thông báo cho gi pi pi và en xi ét dừng bơm hàng xuống kho cảng.',
    opts: [
      'Gọi GPP và NCS yêu cầu dừng bơm hàng xuống kho cảng, nghe hai bên xác nhận đã dừng',
      'Gọi GPP và NCS đề nghị giảm lưu lượng bơm, giữ dòng chảy tối thiểu để khỏi phải dừng hẳn',
      'Chỉ gọi GPP, đề nghị GPP chuyển lời lại cho NCS để tiết kiệm thời gian cho phòng điều khiển',
      'Không cần gọi vì sự cố ở cầu cảng LNG, không ảnh hưởng tới hàng từ GPP và NCS bơm xuống',
      'Gửi email thông báo tới GPP và NCS, ghi lại giờ gửi rồi báo trưởng ca là đã hoàn thành'],
    why: 'Bước 4: thông báo GPP, NCS dừng bơm hàng xuống kho cảng, thực hiện cùng lúc với dừng khẩn cấp. Lệnh là dừng, không phải giảm lưu lượng.',
    src: P703 + ', bước 4',
    rep: { who: 'dcs', txt: 'GPP và NCS xác nhận đã dừng bơm hàng xuống kho cảng.', say: 'Gi pi pi và en xi ét đã xác nhận. Hai bên đã dừng bơm hàng xuống kho cảng.' } },

  { q: 'tug', ph: 2, par: true, role: 'dcs', loc: 'console', fxshot: 'tugs', name: 'Báo Cảng vụ, tàu lai sẵn sàng', who: 'tc',
    txt: 'Phòng điều khiển, báo Cảng vụ Hàng hải và yêu cầu tàu lai chuẩn bị sẵn sàng.',
    say: 'Phòng điều khiển, báo Cảng vụ Hàng hải và yêu cầu tàu lai chuẩn bị sẵn sàng.',
    opts: [
      'Báo Cảng vụ bản chất sự cố; yêu cầu tất cả tàu lai sẵn sàng, đứng phía đầu gió chờ lệnh',
      'Yêu cầu tàu lai cập mạn tàu LNG và bắt đầu kéo ngay, Cảng vụ sẽ thông báo sau khi tàu rời cầu',
      'Yêu cầu tàu lai đứng phía cuối gió để chặn đám hơi, chỉ báo Cảng vụ khi cần điều thêm tàu',
      'Để thuyền trưởng tàu LNG tự liên hệ tàu lai và Cảng vụ, phòng điều khiển chỉ ghi nhận lại',
      'Chỉ gọi một tàu lai dự phòng, khi nào có cháy mới báo Cảng vụ và gọi các tàu còn lại'],
    why: 'Cảng báo Cảng vụ Hàng hải TP.HCM bản chất sự cố, yêu cầu tất cả tàu lai sẵn sàng. Tàu lai đứng ở khu vực an toàn phía đầu gió và chờ hướng dẫn.',
    src: P703 + ', mục VI.2.a(4)(5); mục VII.2.c',
    rep: { who: 'dcs', txt: 'Đã báo Cảng vụ Hàng hải. Các tàu lai đang đứng phía đầu gió, trực hỗ trợ.', say: 'Đã báo Cảng vụ Hàng hải. Các tàu lai đang đứng phía đầu gió, trực hỗ trợ.' } },

  { ev: 'contract', ph: 2, par: true, shot: 'contract', src: P703 + ', bước 5 và bước 7', lines: [
    { who: 'nar', txt: 'Nhà thầu dừng máy móc, cô lập thiết bị và rời khu vực nguy hiểm. Tổ Hỗ trợ sản xuất, lực lượng bảo dưỡng sửa chữa tham gia đội hình ứng cứu.', say: 'Nhà thầu dừng máy móc, cô lập thiết bị và rời khu vực nguy hiểm. Tổ hỗ trợ sản xuất và lực lượng bảo dưỡng sửa chữa tham gia đội hình ứng cứu.' } ] },

  { q: 'elec', ph: 2, par: true, role: 'mcc', loc: 'mcc', name: 'Cô lập điện khu vực sự cố', who: 'tc',
    txt: 'VHV MCC, cô lập điện khu vực sự cố.',
    say: 'Vận hành viên điện, cô lập điện khu vực sự cố.',
    opts: [
      'Cô lập điện khu vực cầu cảng, giữ nguồn cho bơm chữa cháy, báo lại trưởng ca',
      'Cắt điện tổng toàn kho cho an toàn tuyệt đối, kể cả nguồn cấp cho bơm chữa cháy',
      'Ra cầu cảng ngắt từng tủ điện tại chỗ, bắt đầu từ tủ ở gần điểm rò nhất',
      'Giữ nguyên điện cầu cảng để đèn và camera hoạt động, chỉ cô lập khi phát hiện có lửa',
      'Cô lập điện phòng điều khiển trước, sau đó mới tới cầu cảng để tránh quá tải máy phát'],
    why: 'VHV MCC cô lập điện khu vực sự cố, đồng thời cấp điện và vận hành bơm chữa cháy. Cắt điện tổng sẽ làm mất nguồn của bơm chữa cháy.',
    src: P703 + ', bước 14; mục IX (VHV MCC)',
    rep: { who: 'mcc', txt: 'VHV MCC báo cáo: đã cô lập điện khu vực cầu cảng, nguồn bơm chữa cháy vẫn giữ.', say: 'Vận hành viên điện báo cáo. Đã cô lập điện khu vực cầu cảng. Nguồn bơm chữa cháy vẫn giữ.' } },

  { q: 'pump', ph: 2, par: true, role: 'mcc', loc: 'pump', name: 'Vận hành bơm chữa cháy', who: 'tc',
    txt: 'VHV MCC, cấp điện và vận hành bơm chữa cháy.',
    say: 'Vận hành viên điện, cấp điện và vận hành bơm chữa cháy.',
    opts: [
      'Cấp điện, khởi động bơm, kiểm tra mạng nước đã có áp rồi báo trưởng ca',
      'Khởi động bơm rồi rời vị trí ngay để ra cầu cảng kéo vòi cùng tiểu đội PCCC',
      'Chờ tiểu đội PCCC báo thiếu nước mới khởi động bơm để mạng nước không bị quá áp',
      'Chạy thử bơm trong giây lát rồi dừng để tiết kiệm nước, khi có cháy sẽ chạy lại',
      'Cấp điện cho bơm nhưng chưa khởi động, chờ lệnh riêng của chỉ huy hiện trường mới chạy'],
    why: 'VHV MCC vừa cấp điện vừa vận hành bơm chữa cháy. Màn nước, foam và các lăng vòi đều cần mạng nước có áp.',
    src: P703 + ', bước 14; mục IX (VHV MCC)',
    rep: { who: 'mcc', txt: 'Bơm chữa cháy đã chạy, mạng nước có áp ổn định.', say: 'Bơm chữa cháy đã chạy. Mạng nước có áp ổn định.' } },

  { q: 'shipstop', ph: 2, par: true, role: 'jetty', loc: 'hut', fxshot: 'ship', name: 'Báo tàu dừng làm hàng', who: 'tc',
    txt: 'VHV Jetty, thông báo tàu dừng làm hàng, chuẩn bị sẵn sàng rời Jetty.',
    say: 'Vận hành viên cầu cảng, thông báo tàu dừng làm hàng, chuẩn bị sẵn sàng rời cầu.',
    opts: [
      'Gọi tàu qua bộ đàm: dừng bơm hàng, đóng van ESD phía tàu, sẵn sàng rời cầu khi có yêu cầu',
      'Đề nghị tàu bơm nốt lượng hàng còn trong ống cho sạch rồi mới dừng, sau đó chuẩn bị rời cầu',
      'Lên tàu gặp trực tiếp thuyền trưởng để giải thích sự cố, thống nhất xong mới dừng bơm hàng',
      'Yêu cầu tàu chặt dây, rời cầu ngay lập tức trong khi các cần nhập vẫn còn đang nối với tàu',
      'Báo tàu tạm giảm tốc độ bơm, giữ liên lạc, chờ kết quả trinh sát rồi mới quyết định dừng hẳn'],
    why: 'VHV Jetty và Loading master thông báo tàu dừng làm hàng, sẵn sàng rời Jetty khi phòng điều khiển yêu cầu. Tàu kích hoạt dừng bơm hàng và giữ liên lạc bằng bộ đàm với cảng.',
    src: P703 + ', bước 8; mục VI.2.a(3), VI.2.b',
    rep: { who: 'ship', txt: 'Tàu LNG nghe rõ: đã dừng bơm hàng, đóng van ESD phía tàu, sẵn sàng rời cầu khi có yêu cầu.', say: 'Tàu nghe rõ. Đã dừng bơm hàng, đã đóng van phía tàu. Sẵn sàng rời cầu khi có yêu cầu.' } },

  { q: 'tn1', ph: 2, par: true, role: 'tn', loc: 'tn', name: 'Tháo cần nạp xe bồn', who: 'tc',
    txt: 'Trạm nạp xe bồn, dừng nạp, tháo cần nạp cho xe bồn.',
    say: 'Trạm nạp xe bồn, dừng nạp, tháo cần nạp cho xe bồn.',
    opts: [
      'Dừng nạp, tháo cần nạp khỏi các xe, ghi nhận số lượng hàng đã bơm rồi báo lại',
      'Nạp nốt cho đủ tải các xe đang nối cần rồi mới tháo để khỏi phải làm lại thủ tục',
      'Tháo cần nạp ngay khi bơm còn chạy cho kịp thời gian, số lượng hàng sẽ ước tính sau',
      'Dừng nạp nhưng giữ nguyên cần nối với xe để khi hết sự cố nạp tiếp cho nhanh',
      'Cho tài xế tự tháo cần nạp, vận hành viên về điểm tập kết báo danh trước'],
    why: 'Bước 9: VHV trạm nạp xe bồn tháo cần nạp và ghi nhận số lượng hàng đã bơm, sau đó mới di dời xe.',
    src: P703 + ', bước 9; mục IX (VHV Cầu cân TN LNG)',
    rep: { who: 'tn', txt: 'Trạm nạp xe bồn báo cáo: đã dừng nạp, tháo hết cần nạp, ghi nhận xong số lượng hàng.', say: 'Trạm nạp xe bồn báo cáo. Đã dừng nạp, tháo hết cần nạp, ghi nhận xong số lượng hàng.' } },

  { q: 'tn2', ph: 2, par: true, role: 'tn', loc: 'tnExit', fxshot: 'tnout', name: 'Đưa xe bồn ra khỏi trạm nạp', who: 'tc',
    txt: 'Trạm nạp xe bồn, di dời toàn bộ xe bồn ra khỏi khu vực trạm nạp.',
    say: 'Trạm nạp xe bồn, di dời toàn bộ xe bồn ra khỏi khu vực trạm nạp.',
    opts: [
      'Làm xong thủ tục, phối hợp bảo vệ hướng dẫn toàn bộ xe bồn lần lượt rời trạm nạp',
      'Để xe bồn đỗ tại chỗ, tắt máy, đưa tài xế ra điểm tập kết, xe sẽ xử lý sau khi hết sự cố',
      'Chỉ cho các xe đã nạp đầy rời trạm, xe chưa có hàng không nguy hiểm nên để lại',
      'Cho xe bồn chuyển sang đỗ gần cầu cảng để nhường đường cho xe chữa cháy vào trạm',
      'Cho tất cả các xe chạy ra cùng lúc cho nhanh, xe nào sẵn sàng thì đi trước, không cần hướng dẫn'],
    why: 'Bước 9: di dời toàn bộ xe bồn ra khỏi khu vực trạm nạp, do VHV trạm nạp xe bồn và bảo vệ cùng thực hiện, sau khi hoàn thành thủ tục.',
    src: P703 + ', bước 9; mục IX (VHV Cầu cân TN LNG)',
    rep: { who: 'tn', txt: 'Trạm nạp xe bồn báo cáo: toàn bộ xe bồn đã rời khỏi trạm nạp.', say: 'Trạm nạp xe bồn báo cáo. Toàn bộ xe bồn đã rời khỏi trạm nạp.' } },

  { ev: 'handover', ph: 3, shot: 'cp', src: P703 + ', bước 10', lines: [
    { who: 'ch', txt: 'Ban Quản đốc đã có mặt tại hiện trường. Trưởng ca báo cáo tình hình.', say: 'Ban Quản đốc đã có mặt tại hiện trường. Trưởng ca báo cáo tình hình.' },
    { who: 'tc', txt: 'Báo cáo: tàu đã dừng bơm, đã dừng khẩn cấp ba kho, màn nước và foam đang phun, người không liên quan đã sơ tán.', say: 'Báo cáo. Tàu đã dừng bơm. Đã dừng khẩn cấp ba kho. Màn nước và bọt phôm đang phun. Người không liên quan đã sơ tán.' },
    { who: 'ch', txt: 'Tôi tiếp nhận chỉ huy hiện trường. Trưởng ca tiếp tục truyền lệnh tới các vị trí.', say: 'Tôi tiếp nhận chỉ huy hiện trường. Trưởng ca tiếp tục truyền lệnh tới các vị trí.' } ] },

  { q: 'recon', ph: 3, role: 'tf', loc: 'recon', name: 'Trinh sát điểm rò', who: 'tc',
    txt: 'VHV TF, hai người mặc quần áo cách nhiệt, tiếp cận trinh sát điểm rò rỉ, mức độ rò rỉ.',
    say: 'Vận hành viên, ti ép, hai người mặc quần áo cách nhiệt, tiếp cận trinh sát điểm rò rỉ và mức độ rò rỉ.',
    opts: [
      'Đủ 02 người mặc quần áo cách nhiệt, vào từ phía đầu gió, xem điểm rò, mức độ rò rồi báo chỉ huy',
      'Một người mặc quần áo cách nhiệt vào trước cho nhanh, người thứ hai đứng ngoài, khi nào gọi mới vào',
      'Hai người mặc quần áo bảo hộ thường ngày, đi nhanh tới điểm rò, quan sát rồi quay ra báo chỉ huy',
      'Hai người mặc quần áo cách nhiệt, đi từ phía cuối gió vào để thấy rõ hướng lan của đám hơi',
      'Hai người mặc quần áo cách nhiệt, tới điểm rò siết lại mặt bích trước, xong việc mới báo chỉ huy'],
    why: 'Cử 02 VHV mặc quần áo cách nhiệt trinh sát điểm rò, mức độ rò và báo sau khi cô lập còn rò hay không. Nhiệm vụ là trinh sát, giải pháp cô lập khác do chỉ huy quyết định.',
    src: P703 + ', bước 11; hướng tiếp cận: bước 12',
    rep: { who: 'tf', txt: 'Trinh sát báo cáo: các van đã đóng, dòng rò đã giảm mạnh. Vẫn còn hơi LNG quanh điểm rò và hố thu gom.', say: 'Trinh sát báo cáo. Các van đã đóng, dòng rò đã giảm mạnh. Vẫn còn hơi eo en gi quanh điểm rò và hố thu gom.' } },

  { q: 'assess', ph: 3, role: 'dcs', loc: 'fg', name: 'Báo van, F&G, hướng gió', who: 'tc',
    txt: 'Phòng điều khiển, báo trạng thái van sau ESD, hệ thống F&G, hướng gió và tốc độ gió.',
    say: 'Phòng điều khiển, báo trạng thái các van sau khi dừng khẩn cấp, hệ thống báo khí, hướng gió và tốc độ gió.',
    opts: [
      'Đọc đúng giá trị trên màn hình: van sau ESD, đầu báo F&G, hướng gió, tốc độ gió rồi báo lại',
      'Reset các đầu báo F&G cho màn hình sạch, sau đó báo hệ thống đã trở lại trạng thái bình thường',
      'Báo hướng gió theo kinh nghiệm của mùa này, trạng thái van thì suy ra từ việc đã nhấn ESD',
      'Tạm ngắt đầu báo khí ở cầu cảng để khỏi báo động liên tục, đọc các giá trị còn lại cho chỉ huy',
      'Báo tổng lượng LNG đã nhập và mức bồn chứa, còn F&G và hướng gió để chỉ huy tự quan sát'],
    why: 'Đánh giá sự cố cần xác nhận các van đã đóng sau ESD, khả năng phát triển của đám mây khí, hướng gió và tốc độ gió. Phòng điều khiển theo dõi liên tục hệ thống F&G.',
    src: P703 + ', bước 12; mục IX (VHV PĐK)',
    rep: { who: 'dcs', txt: 'Các van đã đóng sau ESD. Đầu báo khí phía Tây cầu cảng đang tác động. Gió thổi từ Đông sang Tây.', say: 'Các van đã đóng. Đầu báo khí phía Tây cầu cảng đang tác động. Gió thổi từ Đông sang Tây.' } },

  { q: 'deploy', ph: 3, role: 'pccc', loc: 'station', fxshot: 'trucks', name: 'Triển khai đội hình theo hướng gió', who: 'tc',
    txt: 'Tiểu đội PCCC, triển khai đội hình ứng cứu tại cầu cảng, xuôi theo chiều gió.',
    say: 'Tiểu đội phòng cháy chữa cháy, triển khai đội hình ứng cứu tại cầu cảng, xuôi theo chiều gió.',
    opts: [
      'Vào từ phía Đông (đầu gió), lưng hướng gió, người và xe ở ngoài vùng hơi LNG',
      'Bố trí đội hình phía Tây để đón đầu đám hơi LNG đang trôi, chặn không cho lan tiếp',
      'Chia đôi lực lượng hai phía Đông và Tây, kẹp đám hơi LNG ở giữa để phun từ hai bên',
      'Đưa người và xe vào sát chân cần nhập để rút ngắn đường vòi, tới nơi là phun được ngay',
      'Giữ đội hình ở trạm PCCC, khi nào có cháy mới xuất xe để hiện trường khỏi lộn xộn'],
    why: 'Triển khai đội hình xuôi theo chiều gió, tức là đứng ở đầu gió và tiến theo hướng gió thổi. Gió từ Đông sang Tây nên vào từ phía Đông, không để người đứng trong đám hơi.',
    src: P703 + ', bước 12',
    rep: { who: 'pccc', txt: 'Tiểu đội PCCC báo cáo: đội hình đang vào vị trí phía Đông cầu cảng, phía đầu gió.', say: 'Tiểu đội phòng cháy chữa cháy báo cáo. Đội hình đang vào vị trí phía Đông cầu cảng, phía đầu gió.' } },

  { q: 'foam', ph: 3, role: 'dcs', loc: 'console', fxshot: 'both', name: 'Phòng điều khiển duy trì màn nước và foam', who: 'tc',
    txt: 'Phòng điều khiển, kiểm tra màn nước và hệ thống foam, bảo đảm foam phủ kín bề mặt khu vực rò rỉ.',
    say: 'Phòng điều khiển, kiểm tra màn nước và hệ thống bọt phôm, bảo đảm bọt phủ kín bề mặt khu vực rò rỉ.',
    opts: [
      'Kiểm tra trên DCS cả hai ADV còn mở, duy trì màn nước và foam; van nào đóng thì kích hoạt lại',
      'Đóng ADV-00401 vì xe nước và lăng A sắp vào vị trí, chỉ duy trì foam ở hố thu gom',
      'Đóng ADV-01001 vì foam đã phun từ giai đoạn đầu, dành lượng foam còn lại cho lúc có cháy',
      'Kích hoạt HS-00701 và HS-00711, dùng bột khô phủ lên mặt hố thu gom thay cho lớp foam',
      'Giao tiểu đội PCCC ra cầu cảng kéo van tay tại ADV-00401 và ADV-01001, phòng điều khiển chờ báo lại'],
    why: 'Màn nước phân tán hơi LNG và cách ly giữa tàu và bờ, foam phủ kín bề mặt LNG để hạn chế hơi bốc lên, nên phòng điều khiển theo dõi và giữ cả hai ADV mở. HS-00701 và HS-00711 là súng phun bột khô.',
    src: P703 + ', bước 13; ' + P491 + ', mục 4.1.3, 4.1.4 và 4.1.6',
    rep: { who: 'dcs', txt: 'Cả hai ADV đang mở. Màn nước phun kín, foam phủ kín bề mặt LNG trong hố thu gom, hơi bốc lên giảm rõ.', say: 'Cả hai van đang mở. Màn nước phun kín. Bọt phôm phủ kín hố thu gom. Hơi bốc lên giảm rõ rệt.' } },

  { q: 'water', ph: 3, role: 'pccc', loc: 'stageW', fxshot: 'truckW', name: 'Đưa xe nước vào vị trí', who: 'tc',
    txt: 'Tiểu đội PCCC, huy động xe chữa cháy bằng nước vào vị trí, sẵn sàng phun.',
    say: 'Tiểu đội phòng cháy chữa cháy, huy động xe nước vào vị trí, sẵn sàng phun.',
    opts: [
      'Đỗ xe phía đầu gió, nối vòi, chạy bơm; chỉ mở van cấp nước khi người cầm lăng đã sẵn sàng',
      'Đỗ xe phía đầu gió, nối vòi, mở van cấp nước trước cho vòi căng, sau đó mới gọi người ra cầm lăng',
      'Cho xe vào sát vùng hơi LNG để lăng giá trên xe với tới điểm rò, không cần rải vòi',
      'Đỗ xe phía cuối gió để tia nước gặp đám hơi sớm hơn, tắt máy xe rồi mới nối vòi',
      'Để xe ở cổng chính làm dự phòng, dùng trụ nước tại cầu cảng là đủ cho mọi tình huống'],
    why: 'Không được mở van cấp nước cho nhánh vòi khi người cầm lăng chưa sẵn sàng, vì vòi căng đột ngột sẽ quất mạnh gây nguy hiểm. Xe đứng đầu gió, sẵn sàng phun nếu có cháy.',
    src: P703 + ', bước 12, 13; ' + P9590 + ', mục 4.2.7',
    rep: { who: 'pccc', txt: 'Xe nước đã vào vị trí phía đầu gió, vòi đã nối, bơm đang chạy, sẵn sàng cấp nước.', say: 'Xe nước đã vào vị trí phía đầu gió. Vòi đã nối, bơm đang chạy, sẵn sàng cấp nước.' } },

  { q: 'langA', ph: 3, role: 'pccc', loc: 'langA', fxshot: 'langA', name: 'Lăng A phun phân tán hơi LNG', who: 'tc',
    txt: 'Tiểu đội PCCC, triển khai lăng A, phun phân tán hơi LNG quanh khu vực rò rỉ.',
    say: 'Tiểu đội phòng cháy chữa cháy, triển khai lăng A, phun phân tán hơi eo en gi quanh khu vực rò rỉ.',
    opts: [
      'Chỉnh lăng A phun phân tán, đứng đầu gió, phun vào đám hơi, tránh phun thẳng điểm rò',
      'Chỉnh lăng A phun tia đặc, đứng đầu gió, nhắm thẳng vào điểm rò để chặn dòng LNG phun ra',
      'Chỉnh lăng A phun phân tán, xả trực tiếp xuống hố thu gom để LNG bay hơi hết cho nhanh',
      'Chỉnh lăng A phun phân tán nhưng đứng phía cuối gió, đẩy đám hơi ngược trở lại phía tàu',
      'Chỉnh lăng A phun tia đặc xuống mặt sàn, cuốn LNG và foam ra khỏi khu vực hố thu gom'],
    why: 'Đường lăng phun phân tán nồng độ khí quanh khu vực rò và phải tránh phun trực tiếp vào vị trí rò rỉ. Người cầm lăng đứng đầu gió, ngoài đám hơi.',
    src: 'Nguyên tắc phun: ' + P705 + ', mục 5.4 bước 15; vị trí đầu gió: ' + P703 + ', bước 12',
    rep: { who: 'pccc', txt: 'Tiểu đội PCCC báo cáo: hai lăng A đang phun phân tán từ phía đầu gió. Đám hơi LNG loãng dần.', say: 'Tiểu đội báo cáo. Hai lăng A đang phun phân tán từ phía đầu gió. Đám hơi loãng dần.' } },

  { q: 'powder', ph: 3, role: 'pccc', loc: 'stageP', fxshot: 'truckP', name: 'Đưa xe bột vào vị trí', who: 'tc',
    txt: 'Tiểu đội PCCC, bổ sung xe bột, sẵn sàng phun bột dập cháy nếu có cháy xảy ra.',
    say: 'Tiểu đội phòng cháy chữa cháy, bổ sung xe bột, sẵn sàng phun bột dập cháy nếu có cháy xảy ra.',
    opts: [
      'Đưa xe bột vào phía đầu gió, kéo vòi, đủ người giữ lăng trực sẵn, chỉ phun khi có cháy',
      'Đưa xe bột vào phía đầu gió, phun ngay một lớp bột lên hố thu gom để ngăn LNG bay hơi',
      'Đưa xe bột vào phía đầu gió, phun thử một loạt ngắn vào đám hơi để chắc chắn xe hoạt động',
      'Đỗ xe bột phía cuối gió, khi có cháy thì gió sẽ đưa bột phủ rộng hơn lên khu vực cháy',
      'Cho xe bột quay về trạm vì chưa có cháy, khi cần sẽ gọi lại để khỏi vướng xe nước'],
    why: 'Xe bột được bổ sung để sẵn sàng phun dập cháy nếu có cháy xảy ra. Kéo vòi đứng đầu hướng gió, giữ lăng bột phải có từ 2 đến 3 người.',
    src: P703 + ', bước 13; ' + P9590 + ', mục 4.1.1',
    rep: { who: 'pccc', txt: 'Xe bột đã vào vị trí phía đầu gió, lăng bột có người giữ, trực sẵn.', say: 'Xe bột đã vào vị trí phía đầu gió. Lăng bột có người giữ, trực sẵn.' } },

  { ev: 'outside', ph: 3, shot: 'fire', src: P703 + ', bước 13 và bước 15', lines: [
    { who: 'ch', txt: 'Màn nước, foam, xe nước, lăng A và xe bột đã đủ. Đề nghị ACVN, PVOIL Phú Mỹ, Petec cử lực lượng hỗ trợ.', say: 'Màn nước, bọt phôm, xe nước, lăng A và xe bột đã đủ. Đề nghị các đơn vị lân cận cử lực lượng hỗ trợ.' } ] },

  { q: 'support', ph: 3, role: 'bv', loc: 'gate', fxshot: 'gatein', name: 'Đón lực lượng hỗ trợ', who: 'tc',
    txt: 'Bảo vệ, đón lực lượng hỗ trợ, hướng dẫn tới khu vực sự cố.',
    say: 'Bảo vệ, đón lực lượng hỗ trợ, hướng dẫn tới khu vực sự cố.',
    opts: [
      'Đón tại cổng chính, ghi số người vào, dẫn tới nơi tập kết phía đầu gió chờ phân công',
      'Cho các đoàn tự vào thẳng cầu cảng theo sơ đồ kho để kịp tham gia ứng cứu ngay',
      'Giữ các đoàn ngoài cổng đến khi có đủ danh sách và giấy giới thiệu của từng đơn vị',
      'Dẫn các đoàn đi vòng phía Tây, qua khu vực cuối gió, vì đường này thoáng và ít xe hơn',
      'Mời các đoàn quay về vì đội hình tại chỗ đã đủ, ghi lại tên đơn vị để liên hệ sau'],
    why: 'Bảo vệ đón tiếp, hướng dẫn các đơn vị hỗ trợ tới khu vực sự cố, ghi chép người ra vào. Chỉ huy hiện trường bố trí thành các đội hình ứng cứu.',
    src: P703 + ', bước 6 và bước 15; mục IX (Bảo vệ)',
    rep: { who: 'bv', txt: 'Bảo vệ báo cáo: lực lượng hỗ trợ đã vào khu vực tập kết phía đầu gió.', say: 'Bảo vệ báo cáo. Lực lượng hỗ trợ đã vào khu vực tập kết phía đầu gió.' } },

  { q: 'recheck', ph: 4, role: 'tf', loc: 'recon', fxshot: 'leak', name: 'Kiểm tra lại điểm rò', who: 'tc',
    txt: 'VHV TF, kiểm tra lại điểm rò, xác nhận nguồn rò rỉ đã được khống chế.',
    say: 'Vận hành viên, ti ép, kiểm tra lại điểm rò, xác nhận nguồn rò rỉ đã được khống chế.',
    opts: [
      'Đủ 02 người mặc quần áo cách nhiệt, kiểm tra điểm rò và hố thu gom rồi báo chỉ huy',
      'Nhìn từ xa thấy hết hơi trắng thì báo ngay nguồn rò rỉ đã được khống chế hoàn toàn',
      'Cởi quần áo cách nhiệt cho dễ thao tác, lại gần dùng tay kiểm tra mặt bích còn lạnh không',
      'Mở lại nhẹ van ESD cho LNG chảy qua một chút để xem điểm rò còn xì hay không',
      'Xúc hết foam khỏi hố thu gom cho nhìn rõ đáy hố, sau đó mới kiểm tra tới điểm rò'],
    why: 'Chỉ thông báo an toàn khi nguồn rò rỉ đã được khống chế hoàn toàn. Trinh sát vẫn phải đủ 02 người và mặc quần áo cách nhiệt.',
    src: P703 + ', bước 11 và bước 16',
    rep: { who: 'tf', txt: 'Trinh sát báo cáo: không còn rò rỉ, hố thu gom phủ kín foam.', say: 'Trinh sát báo cáo. Không còn rò rỉ. Hố thu gom phủ kín bọt phôm.' } },

  { q: 'hold', ph: 4, role: 'jetty', loc: 'hut', fxshot: 'arms', name: 'Giữ tàu tại cầu, tàu lai trực hỗ trợ', who: 'tc',
    txt: 'VHV Jetty, nguồn rò rỉ đã được khống chế, thông báo cho tàu LNG và tàu lai.',
    say: 'Vận hành viên cầu cảng, nguồn rò rỉ đã được khống chế, thông báo cho tàu hàng và tàu lai.',
    opts: [
      'Báo tàu giữ nguyên tại cầu, không tháo cần nhập, chưa bơm hàng; tàu lai tiếp tục trực hỗ trợ',
      'Báo tàu tháo cần nhập, cởi dây và rời cầu ngay để đề phòng rò rỉ lại, tàu lai kéo tàu ra xa',
      'Báo tàu bơm hàng trở lại ngay vì điểm rò đã hết và cần nhập vẫn đang nối sẵn với tàu',
      'Báo tàu giữ nguyên tại cầu, cho tất cả tàu lai quay về bến vì sự cố đã được kiểm soát',
      'Báo tàu tháo cần nhập trước, giữ tàu tại cầu, tàu lai cập mạn đẩy giữ tàu cho tới khi hết ca'],
    why: 'Sự cố đã được kiểm soát nên tàu LNG giữ nguyên tại cầu, không cần tháo cần nhập và rời cầu. Tàu lai chỉ trực hỗ trợ. Tàu chỉ bơm hàng lại khi Ban Quản đốc cho phép khôi phục sản xuất.',
    src: 'yêu cầu của người phụ trách bài diễn tập (tàu ở lại cầu, tàu lai trực hỗ trợ); ' + P703 + ', bước 16 (khôi phục sản xuất)',
    rep: { who: 'ship', txt: 'Tàu LNG nghe rõ: tàu giữ nguyên tại cầu, cần nhập vẫn nối, chưa bơm hàng. Tàu lai đang trực hỗ trợ.', say: 'Tàu nghe rõ. Tàu giữ nguyên tại cầu, cần nhập vẫn nối, chưa bơm hàng. Tàu lai đang trực hỗ trợ.' } },

  { ev: 'safe', ph: 4, shot: 'cp', src: P703 + ', bước 16', lines: [
    { who: 'ch', txt: 'Sự cố đã được kiểm soát, nguồn rò rỉ đã khống chế hoàn toàn. Thông báo tình trạng an toàn của kho cảng.', say: 'Sự cố đã được kiểm soát. Nguồn rò rỉ đã khống chế hoàn toàn. Thông báo tình trạng an toàn của kho cảng.' } ] },

  { q: 'secure', ph: 4, role: 'bv', loc: 'secure', fxshot: 'secure', name: 'Bảo vệ hiện trường', who: 'tc',
    txt: 'Bảo vệ, bảo vệ hiện trường để thu thập thông tin phục vụ điều tra sự cố.',
    say: 'Bảo vệ, giữ nguyên hiện trường để thu thập thông tin phục vụ điều tra sự cố.',
    opts: [
      'Căng dây cảnh báo, kiểm soát người ra vào, giữ nguyên hiện trường chờ điều tra',
      'Cho nhà thầu vào rửa sạch foam, dọn sàn cầu cảng trước khi đoàn điều tra tới nơi',
      'Tháo đoạn ống bị rò mang về kho cất giữ, tránh bị thất lạc trước khi điều tra',
      'Chụp ảnh đầy đủ rồi mở lại cầu cảng cho mọi người đi lại, làm việc bình thường',
      'Rút toàn bộ bảo vệ về cổng chính vì chỉ huy đã thông báo tình trạng an toàn'],
    why: 'Sau khi thông báo an toàn vẫn phải bảo vệ hiện trường để thu thập thông tin phục vụ điều tra. Bảo vệ đảm bảo an ninh, an toàn khu vực.',
    src: P703 + ', bước 6 và bước 17',
    rep: { who: 'bv', txt: 'Bảo vệ báo cáo: đã căng dây cảnh báo, hiện trường được giữ nguyên.', say: 'Bảo vệ báo cáo. Đã căng dây cảnh báo. Hiện trường được giữ nguyên.' } },

  { ev: 'end', ph: 4, shot: 'overview', src: P703 + ', bước 16 và 17', lines: [
    { who: 'nar', txt: 'Kết thúc diễn tập. Mời xem kết quả.', say: 'Kết thúc diễn tập. Mời xem kết quả.' } ] },
];

// Loạt lệnh của trưởng ca trong giai đoạn xử lý ban đầu. Ra lệnh liền một mạch theo thứ tự này, sau đó các vị trí cùng làm song song.
// clip: dùng lại đoạn tiếng đã có. Các việc cụ thể là những lệnh có par: true ở trên.
export const SERIES = [
  { to: 'dcs', txt: 'Phòng điều khiển, mở màn nước ADV-00401 trước, foam ADV-01001 sau, rồi nhấn Emergency Stop ba kho.', say: 'Phòng điều khiển, mở màn nước trước, phun bọt phôm sau, rồi nhấn nút dừng khẩn cấp của ba kho.' },
  { to: 'bv', txt: 'Bảo vệ, sơ tán người không liên quan ra điểm tập kết, rà soát nhân sự rồi báo cáo.', say: 'Bảo vệ, sơ tán người không liên quan ra điểm tập kết, rà soát nhân sự rồi báo cáo.' },
  { to: 'dcs', txt: 'Phòng điều khiển, báo sự cố cho Ban Quản đốc và yêu cầu hỗ trợ; báo GPP, NCS dừng bơm hàng xuống kho cảng; báo Cảng vụ Hàng hải và tàu lai.', say: 'Phòng điều khiển, báo sự cố cho Ban Quản đốc và yêu cầu hỗ trợ, thông báo gi pi pi và en xi ét dừng bơm hàng xuống kho cảng, báo Cảng vụ Hàng hải và tàu lai.' },
  { to: 'mcc', txt: 'VHV MCC, cô lập điện khu vực sự cố, vận hành bơm chữa cháy.', say: 'Vận hành viên điện, cô lập điện khu vực sự cố, vận hành bơm chữa cháy.' },
  { to: 'jetty', clip: 'shipstop_cmd' },
  { to: 'tn', txt: 'Trạm nạp xe bồn, dừng nạp, tháo cần nạp, di dời toàn bộ xe bồn ra khỏi trạm nạp.', say: 'Trạm nạp xe bồn, dừng nạp, tháo cần nạp, di dời toàn bộ xe bồn ra khỏi trạm nạp.' },
];
export const SERIES_GO = { txt: 'Các vị trí thực hiện đồng thời, xong việc nào báo cáo việc đó.', say: 'Các vị trí thực hiện đồng thời. Xong việc nào, báo cáo việc đó.' };
// thứ tự đưa việc ra cho người chơi; trong cùng một vị trí thì việc trước xong mới tới việc sau
export const PAR_ORDER = ['curtain', 'foamact', 'evac', 'elec', 'shipstop', 'tn1', 'esd', 'headcount', 'pump', 'tn2', 'bqd', 'gpp', 'tug'];

export const ORDERS = FLOW.filter(f => f.q);
export const ROLE_KEYS = ['dcs', 'jetty', 'tf', 'pccc', 'bv', 'mcc', 'tn'];
export const ROLE_DESC = {
  all: 'Trả lời mọi lệnh của trưởng ca, đủ toàn bộ quy trình từ phát hiện đến kết thúc.',
  dcs: 'Mở ADV màn nước và foam, dừng khẩn cấp, F&G, thông tin liên lạc.',
  jetty: 'Báo tàu dừng làm hàng, giữ tàu tại cầu, liên lạc tàu lai.',
  tf: 'Phát hiện rò rỉ, kiểm soát nguồn nhiệt, trinh sát.',
  pccc: 'Đội hình, xe nước, lăng A, xe bột.',
  bv: 'Sơ tán, kiểm đếm, đón lực lượng hỗ trợ, giữ hiện trường.',
  mcc: 'Cô lập điện, vận hành bơm chữa cháy.',
  tn: 'Tháo cần nạp, đưa xe bồn ra khỏi trạm nạp.',
};

// danh sách đoạn tiếng
export function clips() {
  const out = [];
  const add = (id, who, l) => out.push({ id, who, txt: l.txt, say: l.say });
  for (const f of FLOW) {
    if (f.ev) f.lines.forEach((l, i) => add(`${f.ev}_${i}`, l.who, l));
    else { add(`${f.q}_cmd`, f.who, f); add(`${f.q}_rep`, f.rep.who, f.rep); }
  }
  for (const k in ACK) add(`ack_${k}`, k, ACK[k]);
  WRONG.forEach((w, i) => add(`wrong_${i}`, 'tc', w));
  SERIES.forEach((l, i) => l.clip || add(`loat_${i}`, 'tc', l));
  add('loat_go', 'tc', SERIES_GO);
  add('again', 'tc', AGAIN);
  return out;
}
