// KỊCH BẢN RÒ RỈ ODORANT. Trình tự theo KCTV.CAM.04.712 Rev.01, mục IV.1 "Tình huống rò rỉ Ethyl Mercaptan (Odorant)".
// lau: mili giây chờ hành động diễn xong rồi mới báo cáo. after: việc phải xong trước. clip: dùng lại đoạn tiếng đã có.
// txt: chữ hiện trên màn hình. say: câu đọc cho máy tạo giọng. opts[0] luôn là đáp án đúng.
export const P712 = 'KCTV.CAM.04.712 Rev.01';
export const P103 = 'KCTV.HD.103 Rev.03';
export const P9137 = 'KCTV.CAM.01.9137 Rev.01';
const I = P712 + ', mục IV.1, giai đoạn I', II = P712 + ', mục IV.1, giai đoạn II', III = P712 + ', mục IV.1, giai đoạn III', IV = P712 + ', mục IV.1, giai đoạn IV', PL = P712 + ', Phụ lục 1', SD = P712 + ', Sơ đồ tổ chức ƯCKC cấp 1';

export const FLOW = [
  { ev: 'od_intro', ph: 1, shot: 'o_over', lines: [
    { who: 'nar', txt: 'Đây là diễn tập. Tổ Hỗ trợ sản xuất đang bơm Odorant từ bình chứa di động vào bồn V-2701, VHV TF giám sát. Gió thổi từ hướng Đông sang hướng Tây.', say: 'Đây là diễn tập. Tổ hỗ trợ sản xuất đang bơm ô đô ran từ bình chứa di động vào bồn chứa, vận hành viên ti ép giám sát. Gió thổi từ hướng Đông sang hướng Tây.' } ] },

  { q: 'od_detect', ph: 1, role: 'tf', loc: 'o_leak', name: 'Phát hiện tràn đổ Odorant, báo trưởng ca', situ: true, who: 'nar',
    txt: 'VHV TF đang giám sát thì thấy Odorant tràn ra từ ống mềm. Một người của tổ HTSX hít phải hơi và bị Odorant bắn vào người. Làm gì trước tiên?',
    say: 'Vận hành viên ti ép đang giám sát thì thấy ô đô ran tràn ra từ ống mềm. Một người hít phải hơi và bị ô đô ran bắn vào người. Làm gì trước tiên?',
    opts: [
      'Báo ngay trưởng ca và người xung quanh bằng miệng, bộ đàm, nút báo động: địa điểm, loại sự cố, mức độ',
      'Chạy tới giữ chặt chỗ ống mềm bị rò cho bớt chảy, xong việc mới gọi bộ đàm báo cho trưởng ca biết mức độ rò rỉ',
      'Kéo người bị nạn ra ngay dù chưa có mặt nạ phòng độc, sau đó mới gọi bộ đàm báo cho trưởng ca biết',
      'Tăng áp Nitơ cho bình di động để đẩy nhanh hết Odorant sang bồn V-2701, rồi báo là đã xử lý xong',
      'Đi lấy chất khử mùi phun lên chỗ rò cho bớt mùi, nếu lát sau vẫn còn mùi thì mới báo cho trưởng ca'],
    why: 'Người phát hiện phải báo ngay trưởng ca và lực lượng xung quanh bằng mọi kênh (miệng, bộ đàm, manual call point) về địa điểm, loại sự cố, mức độ rò rỉ và mức độ nguy hiểm. Lao vào không có bảo hộ thì có thêm người bị nạn.',
    src: I, noack: true,
    rep: { who: 'tf', txt: 'Trưởng ca, VHV TF gọi. Tràn đổ hóa chất Odorant khi bơm vào bồn V-2701, lưu lượng khoảng 20 lít/phút. Có một người bị nạn. Hơi đang lan về phía Tây.', say: 'Trưởng ca, vận hành viên ti ép gọi. Tràn đổ hóa chất ô đô ran khi bơm vào bồn chứa. Lưu lượng khoảng hai mươi lít một phút. Có một người bị nạn. Hơi đang lan về phía Tây.' } },

  { ev: 'od_confirm', ph: 1, shot: 'ccr', src: I, lines: [
    { who: 'tc', txt: 'Trưởng ca nghe rõ. Đã xác nhận tràn đổ Odorant tại bồn V-2701. Đang đánh giá sơ bộ mức độ sự cố.', say: 'Trưởng ca nghe rõ. Đã xác nhận tràn đổ ô đô ran tại bồn chứa. Đang đánh giá sơ bộ mức độ sự cố.' } ] },

  { q: 'od_ign', ph: 1, role: 'tf', loc: 'o_ign', name: 'Kiểm soát nguồn nhiệt quanh bồn V-2701', who: 'tc',
    txt: 'VHV TF, kiểm soát nguồn nhiệt, loại trừ khả năng gây cháy tại khu vực rò rỉ Odorant.',
    say: 'Vận hành viên, ti ép, kiểm soát nguồn nhiệt, loại trừ khả năng gây cháy tại khu vực rò rỉ.',
    opts: [
      'Dừng mọi việc sinh nhiệt, loại trừ nguồn có thể gây cháy quanh khu vực rò rỉ rồi báo lại',
      'Không cần làm gì thêm, vì Odorant chỉ là chất tạo mùi nên không cháy được như LPG hay LNG',
      'Dừng việc hàn cắt, bật quạt điện công nghiệp cạnh bồn V-2701 để thổi hơi Odorant bay đi nhanh hơn',
      'Cho xe nâng vào dời bình chứa di động ra xa bồn V-2701 trước, sau đó mới dừng các việc sinh nhiệt',
      'Đợi hệ thống F&G báo động tại khu vực rồi mới yêu cầu các vị trí dừng công việc sinh nhiệt'],
    why: 'Odorant (Ethyl Mercaptan) cháy nổ được trong khoảng 2,8% đến 18,2% thể tích. Trưởng ca yêu cầu kiểm soát nguồn nhiệt ngay ở giai đoạn phát hiện. Quạt điện, xe nâng cũng có thể là nguồn gây cháy.',
    src: I + '; ' + P103 + ', mục 4; ' + SD + ' (VHV TF)',
    rep: { who: 'tf', txt: 'Đã dừng mọi công việc sinh nhiệt quanh khu vực rò rỉ.', say: 'Đã dừng mọi công việc sinh nhiệt quanh khu vực rò rỉ.' } },

  { ev: 'od_alarm', ph: 2, shot: 'o_cloud', src: II, lines: [
    { who: 'tc', txt: 'Diễn tập, diễn tập. Báo động! Rò rỉ hóa chất Odorant tại bồn V-2701, Kho lạnh. Đám hơi đang lan về phía Tây. Tất cả tránh xa hướng lan của đám hơi.', say: 'Diễn tập, diễn tập. Báo động! Rò rỉ hóa chất ô đô ran tại kho lạnh. Đám hơi đang lan về phía Tây. Tất cả tránh xa hướng lan của đám hơi.' } ] },

  { q: 'od_evac', ph: 2, par: true, role: 'bv', loc: 'gate', fxshot: 'muster', name: 'Sơ tán khỏi vùng hơi Odorant', who: 'tc',
    txt: 'Bảo vệ, sơ tán tất cả người không liên quan ra điểm tập kết.', clip: 'evac_cmd',
    opts: [
      'Mở rộng cổng chính, đưa mọi người về điểm số 1 (cổng số 7) hoặc số 2 (trước nhà ăn, nhà điều hành)',
      'Đưa mọi người đi về phía Tây, xuôi theo chiều gió, để ra khỏi khu vực bồn chứa Odorant V-2701 nhanh nhất có thể',
      'Cho mọi người vào nhà MCC gần đó, đóng kín cửa, chờ hết mùi Odorant rồi mới đưa ra điểm tập kết',
      'Chỉ sơ tán khách tham quan, nhà thầu ở lại làm tiếp vì Odorant chỉ gây khó chịu do mùi hôi',
      'Khóa cổng chính để giữ an ninh, ai muốn ra ngoài phải có giấy xác nhận của trưởng ca vận hành'],
    why: 'Người không liên quan tập kết tại cổng số 7 (điểm số 1) hoặc trước nhà ăn, nhà điều hành (điểm số 2). Bảo vệ mở rộng cổng chính, hướng dẫn lối thoát hiểm. Hơi đang lan về phía Tây nên không được đi về hướng đó.',
    src: II,
    rep: { who: 'bv', txt: 'Bảo vệ báo cáo: cổng chính đã mở rộng, đang đưa người về điểm tập kết số 1 và số 2.', clip: 'evac_rep' } },

  { q: 'od_bqd', ph: 2, par: true, role: 'dcs', loc: 'dptc', name: 'Báo Ban Quản đốc sự cố Odorant', who: 'tc',
    txt: 'Phòng điều khiển, thông báo sự cố cho Ban Quản đốc và yêu cầu hỗ trợ.', clip: 'bqd_cmd',
    opts: [
      'Gọi ngay Ban Quản đốc báo sự cố rò rỉ Odorant và yêu cầu hỗ trợ, nhận chỉ đạo rồi báo trưởng ca',
      'Chờ trinh sát tính được khối lượng Odorant đã tràn ra ngoài rồi mới gọi báo cho Ban Quản đốc',
      'Soạn email kèm ảnh hiện trường gửi Ban Quản đốc để có văn bản lưu hồ sơ điều tra sự cố sau này',
      'Báo tổ HTSX tự liên hệ Ban Quản đốc, vì tổ HTSX là bên trực tiếp thực hiện việc bơm Odorant',
      'Chỉ ghi sự cố vào sổ giao ca, vì lượng Odorant tràn ra ít hơn nhiều so với lượng LPG trong kho'],
    why: 'Thông báo sự cố cho Ban Quản đốc và yêu cầu hỗ trợ nằm ngay trong giai đoạn xử lý ban đầu. Phòng điều khiển là nhóm thông tin: báo Ban Quản đốc, nhận chỉ đạo.',
    src: II + '; ' + SD + ' (VHV PĐK)',
    rep: { who: 'dcs', txt: 'Đã báo Ban Quản đốc. Ban Quản đốc đang ra hiện trường.', clip: 'bqd_rep' } },

  { q: 'od_count', ph: 2, par: true, role: 'bv', loc: 'g7', name: 'Rà soát nhân sự, người ngộ độc', who: 'tc',
    txt: 'Bảo vệ, rà soát nhân sự, xem có ai bị thương hoặc ngộ độc hơi Odorant không.', say: 'Bảo vệ, rà soát nhân sự, xem có ai bị thương hoặc ngộ độc không.',
    opts: [
      'Nhận số người đủ, thiếu từ đại diện từng đơn vị, xác định ai còn bên trong hoặc bị nạn, báo ngay trưởng ca',
      'Đếm tổng số người ở điểm tập kết, thấy đông đủ thì báo an toàn, không cần hỏi lại đại diện của từng đơn vị nhà thầu',
      'Cho người bị đau đầu, chóng mặt tự về nhà nghỉ trước, sau đó mới kiểm đếm những người còn lại tại chỗ',
      'Cử một bảo vệ đi vào khu vực bồn V-2701 tìm người còn sót, có kết quả rồi mới báo cáo cho trưởng ca',
      'Chờ hết mùi Odorant mới kiểm đếm một lần cho chính xác, lúc này chỉ tập trung giữ trật tự ở cổng chính'],
    why: 'Nhà thầu, khách cử đại diện báo số người đủ, thiếu cho bảo vệ. Bảo vệ xác định người còn bên trong, bị thương để tổ chức cứu nạn kịp thời. Hít phải Odorant gây nhức đầu, chóng mặt nên không để người có triệu chứng tự về.',
    src: II + '; ' + P103 + ', mục 4',
    rep: { who: 'bv', txt: 'Bảo vệ báo cáo: các đơn vị đã báo đủ người. Chỉ có một người của tổ HTSX bị nạn.', say: 'Bảo vệ báo cáo. Các đơn vị đã báo đủ người. Chỉ có một người của tổ hỗ trợ sản xuất bị nạn.' } },

  { q: 'od_esd', ph: 2, par: true, role: 'dcs', loc: 'esd', name: 'Dừng khẩn cấp Kho lạnh', who: 'tc',
    txt: 'Phòng điều khiển, nhấn nút dừng khẩn cấp Kho lạnh, dừng công nghệ khu vực bị ảnh hưởng.', say: 'Phòng điều khiển, nhấn nút dừng khẩn cấp Kho lạnh, dừng công nghệ khu vực bị ảnh hưởng.',
    opts: [
      'Nhấn ESD Kho lạnh, xác nhận công nghệ khu vực bị ảnh hưởng đã dừng, báo lại trưởng ca',
      'Chỉ nhấn ESD Kho LNG, vì đây là kho có lượng hàng lớn nhất trong khu vực kho cảng',
      'Tiếp tục send-out LPG cho hết mẻ đang chạy, sau đó mới nhấn ESD để khỏi mất sản lượng',
      'Chờ Ban Quản đốc có mặt tại hiện trường mới nhấn, dù trưởng ca đã ra lệnh qua bộ đàm',
      'Bypass tín hiệu F&G khu vực Kho lạnh để tránh dừng nhầm, theo dõi thêm trên màn hình DCS'],
    why: 'Trưởng ca đánh giá việc nhấn ESD Kho lạnh, Kho định áp nếu cần hoặc dừng công nghệ khu vực bị ảnh hưởng, để di tản người vận hành ra khỏi khu vực đó. Trong bài này trưởng ca quyết định dừng Kho lạnh. Phòng điều khiển là vị trí nhấn nút.',
    src: II + '; ' + SD + ' (VHV PĐK)',
    rep: { who: 'dcs', txt: 'Phòng điều khiển báo cáo: đã nhấn ESD Kho lạnh, công nghệ khu vực đã dừng.', say: 'Phòng điều khiển báo cáo. Đã nhấn nút dừng khẩn cấp Kho lạnh. Công nghệ khu vực đã dừng.' } },

  { q: 'od_notify', ph: 2, par: true, role: 'dcs', loc: 'dptc', name: 'Báo ACVN, PVOIL Phú Mỹ, Petec', who: 'tc',
    txt: 'Phòng điều khiển, thông báo tình hình sự cố cho ACVN, PVOIL Phú Mỹ, Petec.', say: 'Phòng điều khiển, thông báo tình hình sự cố cho các đơn vị lân cận.',
    opts: [
      'Thông báo tình hình sự cố cho ACVN, PVOIL Phú Mỹ, Petec và yêu cầu hỗ trợ nếu cần thiết',
      'Không thông báo cho đơn vị bên ngoài, vì sự cố cấp 1 thì chỉ xử lý trong nội bộ kho cảng',
      'Chờ các đơn vị lân cận gọi sang hỏi về mùi lạ rồi mới giải thích nguyên nhân cho từng đơn vị',
      'Chỉ báo có mùi khó chịu do bảo dưỡng, không nói là sự cố để tránh gây hoang mang bên ngoài',
      'Báo cho các đơn vị sau khi sự cố đã kết thúc, kèm biên bản điều tra để thông tin được đầy đủ'],
    why: 'Thông báo tình hình sự cố cho ACVN, PVOIL Phú Mỹ, Petec và yêu cầu hỗ trợ nếu cần thiết là việc của giai đoạn xử lý ban đầu. Đám hơi có thể lan sang đơn vị lân cận nên phải nói đúng sự việc.',
    src: II + '; ' + SD + ' (VHV PĐK)',
    rep: { who: 'dcs', txt: 'Đã thông báo ACVN, PVOIL Phú Mỹ, Petec. Các đơn vị sẵn sàng hỗ trợ.', say: 'Đã thông báo các đơn vị lân cận. Các đơn vị sẵn sàng hỗ trợ.' } },

  { ev: 'od_contract', ph: 2, par: true, shot: 'o_ct', src: II, lines: [
    { who: 'nar', txt: 'Nhà thầu dừng máy móc, cô lập thiết bị và rời khu vực nguy hiểm. Tổ Hỗ trợ sản xuất, lực lượng bảo dưỡng sửa chữa tham gia đội hình ứng cứu.', clip: 'contract_0' } ] },

  { q: 'od_elec', ph: 2, par: true, role: 'mcc', loc: 'mcc', name: 'Cô lập điện khu vực bồn V-2701', who: 'tc',
    txt: 'VHV MCC, cô lập điện khu vực sự cố.', say: 'Vận hành viên điện, cô lập điện khu vực sự cố.',
    opts: [
      'Cô lập điện khu vực sự cố, vẫn giữ nguồn cấp cho bơm cứu hỏa, xong báo lại trưởng ca',
      'Cắt nguồn tổng toàn kho cảng, kể cả bơm cứu hỏa, để chắc chắn không còn nơi nào phát tia lửa',
      'Giữ nguyên nguồn điện quanh bồn V-2701 để bơm Odorant P-2701 A/B chạy tiếp cho hết bồn',
      'Ra tủ LCP tại bơm Odorant, đứng giữa đám hơi để ngắt điện tại chỗ cho nhanh rồi quay về MCC',
      'Chờ đo được nồng độ hơi trong khoảng cháy nổ rồi mới cô lập điện, tránh dừng thiết bị vô ích'],
    why: 'VHV MCC cô lập điện khu vực sự cố, đồng thời cấp điện và vận hành bơm cứu hỏa. Cắt nguồn tổng sẽ mất nước chữa cháy.',
    src: SD + ' (VHV MCC)',
    rep: { who: 'mcc', txt: 'VHV MCC báo cáo: đã cô lập điện khu vực sự cố, bơm cứu hỏa vẫn có điện.', say: 'Vận hành viên điện báo cáo. Đã cô lập điện khu vực sự cố. Bơm cứu hỏa vẫn có điện.' } },

  { q: 'od_pump', ph: 2, par: true, role: 'mcc', loc: 'pump', name: 'Vận hành bơm cứu hỏa cho lăng phun', who: 'tc',
    txt: 'VHV MCC, vận hành bơm cứu hỏa, cấp nước cho hiện trường.', say: 'Vận hành viên điện, vận hành bơm cứu hỏa, cấp nước cho hiện trường.',
    opts: [
      'Cấp điện, vận hành bơm cứu hỏa, xác nhận bơm chạy và có nước, sau đó báo lại trưởng ca',
      'Để bơm cứu hỏa dừng, vì tràn đổ hóa chất thì không cần dùng nước ở bất kỳ bước nào',
      'Chỉ bật đèn báo sẵn sàng trên tủ điện, đợi có đám cháy thật rồi mới khởi động bơm cứu hỏa',
      'Dùng nguồn của bơm cứu hỏa cấp cho bơm hút Odorant, vì việc hút hóa chất cần làm trước',
      'Khởi động bơm rồi tắt ngay để thử máy, ghi vào sổ là bơm tốt và chờ lệnh của Ban Quản đốc'],
    why: 'VHV MCC cấp điện và vận hành bơm cứu hỏa. Giai đoạn ứng cứu cần nước cho đội hình phun phân tán hơi Odorant.',
    src: SD + ' (VHV MCC); ' + III,
    rep: { who: 'mcc', txt: 'VHV MCC báo cáo: bơm cứu hỏa đang chạy, đã có nước.', say: 'Vận hành viên điện báo cáo. Bơm cứu hỏa đang chạy. Đã có nước.' } },

  { q: 'od_ship', ph: 2, par: true, role: 'jetty', loc: 'hut', fxshot: 'ship', name: 'Báo tàu dừng làm hàng do rò rỉ Odorant', who: 'tc',
    txt: 'VHV Jetty, thông báo tàu dừng làm hàng.', say: 'Vận hành viên cầu cảng, thông báo tàu dừng làm hàng.',
    opts: [
      'Báo tàu dừng làm hàng tại Jetty, nhận xác nhận của tàu rồi báo lại trưởng ca',
      'Báo tàu cứ làm hàng bình thường, vì bồn V-2701 nằm trong bờ, cách xa cầu cảng',
      'Báo tàu tăng lưu lượng bơm để xong hàng sớm, rồi mới dừng và ghi nhận sự cố trong bờ',
      'Báo tàu tự quyết định dừng hay không, VHV Jetty chỉ ghi giờ thông báo vào nhật ký cầu cảng',
      'Đóng van đường ống trên cầu cảng trước, sau đó mới gọi cho tàu biết để dừng bơm làm hàng'],
    why: 'VHV Jetty và Loading master thông báo tàu dừng làm hàng tại Jetty. Đóng van khi tàu còn bơm thì tăng áp đường ống.',
    src: II + ' (VHV Jetty, Loading master)',
    rep: { who: 'jetty', txt: 'VHV Jetty báo cáo: tàu đã xác nhận dừng làm hàng.', say: 'Vận hành viên cầu cảng báo cáo. Tàu đã xác nhận dừng làm hàng.' } },

  { q: 'od_ready', ph: 2, par: true, role: 'jetty', loc: 'hut', fxshot: 'ship', name: 'Tàu sẵn sàng rời Jetty', who: 'tc',
    txt: 'VHV Jetty, cùng tàu chuẩn bị sẵn sàng rời Jetty.', say: 'Vận hành viên cầu cảng, cùng tàu chuẩn bị sẵn sàng rời cầu cảng.',
    opts: [
      'Cùng tàu chuẩn bị sẵn sàng, chỉ rời Jetty khi phòng điều khiển có yêu cầu',
      'Cho tàu rời Jetty ngay lập tức, không cần chờ phòng điều khiển có yêu cầu hay không',
      'Cho tàu tắt máy, cho thuyền viên lên bờ về điểm tập kết số 1 cùng với nhà thầu',
      'Báo tàu ở lại, không cần chuẩn bị gì vì sự cố hóa chất không thể ảnh hưởng tới cầu cảng',
      'Để tàu tự liên hệ cảng vụ và tự chọn lúc rời, VHV Jetty về phòng điều khiển hỗ trợ trực'],
    why: 'Tàu dừng làm hàng và chuẩn bị sẵn sàng rời Jetty khi có yêu cầu từ phòng điều khiển. Sẵn sàng nghĩa là chưa rời khi chưa có yêu cầu.',
    src: II + ' (VHV Jetty, Loading master)',
    rep: { who: 'jetty', txt: 'VHV Jetty báo cáo: tàu đã sẵn sàng, chờ yêu cầu của phòng điều khiển.', say: 'Vận hành viên cầu cảng báo cáo. Tàu đã sẵn sàng, chờ yêu cầu của phòng điều khiển.' } },

  { q: 'od_rescue', ph: 2, par: true, role: 'pccc', loc: 'o_resc', fxshot: 'o_cang', lau: 8300, name: 'Đưa người bị nạn ra khu vực an toàn', who: 'tc',
    txt: 'Tiểu đội PCCC cùng an toàn vệ sinh viên, đưa người bị nạn ra khu vực an toàn.', clip: 'od_loat_1',
    opts: [
      'Dùng trang thiết bị hỗ trợ, tiếp cận người bị nạn, đưa ra khu vực an toàn để đi cấp cứu',
      'Chạy vào ngay không cần thiết bị bảo hộ, vì chỉ ở trong đám hơi một lúc ngắn là đưa được ra',
      'Sơ cứu tại chỗ ngay cạnh vũng Odorant cho kịp thời, khi người bị nạn tỉnh táo thì mới đưa ra',
      'Chờ cô lập xong điểm rò rỉ và hút hết Odorant rồi mới vào đưa người bị nạn ra khu vực an toàn',
      'Đứng ngoài gọi người bị nạn tự đi ra, đội chỉ vào khi người bị nạn không còn trả lời được nữa'],
    why: 'Tiểu đội PCCC và an toàn vệ sinh viên dùng trang thiết bị hỗ trợ, tiếp cận người bị nạn, đưa ra khu vực an toàn để đi cấp cứu. Vào không có thiết bị bảo hộ thì người cứu cũng bị nạn.',
    src: II,
    rep: { who: 'pccc', txt: 'Tiểu đội PCCC báo cáo: đã đưa người bị nạn ra khu vực an toàn, bàn giao cho nhóm y tế.', say: 'Tiểu đội phòng cháy chữa cháy báo cáo. Đã đưa người bị nạn ra khu vực an toàn, bàn giao cho nhóm y tế.' } },

  { q: 'od_inh', ph: 2, par: true, after: 'od_rescue', role: 'yt', loc: 'o_aid', name: 'Sơ cứu người hít phải Odorant', who: 'tc',
    txt: 'Nhóm y tế, sơ cứu người hít phải hơi Odorant.', say: 'Nhóm y tế, sơ cứu người hít phải hơi hóa chất.',
    opts: [
      'Để người bị nạn ở nơi có không khí trong lành, gọi bác sỹ nếu thấy mệt mỏi hoặc khó thở',
      'Đưa người bị nạn vào phòng kín, đóng hết cửa để giữ ấm, chờ hết chóng mặt rồi cho ra ngoài',
      'Cho người bị nạn uống thật nhiều nước rồi để nằm nghỉ ngay gần khu vực bồn V-2701',
      'Cho người bị nạn tự về nhà nghỉ, hôm sau nếu còn nhức đầu, chóng mặt thì mới đi khám',
      'Cho người bị nạn làm việc nhẹ để theo dõi thêm, vì hít phải Odorant chỉ gây khó chịu do mùi'],
    why: 'Trường hợp hít phải Ethyl Mercaptan: di chuyển người bị nạn đến nơi có không khí trong lành, gọi bác sỹ nếu thấy mệt mỏi hoặc khó thở. Uống nhiều nước là hướng dẫn cho trường hợp nuốt phải Hypochlorite.',
    src: PL + ', Ethyl Mercaptan, trường hợp hít phải',
    rep: { who: 'yt', txt: 'Nhóm y tế báo cáo: người bị nạn đang ở nơi thoáng khí, đã gọi bác sỹ.', say: 'Nhóm y tế báo cáo. Người bị nạn đang ở nơi thoáng khí. Đã gọi bác sĩ.' } },

  { q: 'od_eye', ph: 2, par: true, after: 'od_rescue', role: 'yt', loc: 'o_aid', name: 'Sơ cứu Odorant bắn vào mắt', who: 'tc',
    txt: 'Nhóm y tế, xử lý Odorant bắn vào mắt.', say: 'Nhóm y tế, xử lý hóa chất bắn vào mắt.',
    opts: [
      'Rửa mắt bằng nước sạch tại vòi rửa khẩn cấp, tháo kính áp tròng, băng cả hai mắt, gọi 115 đưa đi viện',
      'Rửa mắt bằng nước pha xà bông cho sạch Odorant, sau đó để hở cả hai mắt cho khô rồi gọi bác sỹ',
      'Giữ nguyên kính áp tròng để che mắt, lau quanh mắt bằng khăn ướt rồi chỉ băng riêng bên mắt nào đang bị đau hơn',
      'Nhỏ Polyethylene glycol 400 vào mắt, chờ bớt rát rồi cho người bị nạn tự đi tới phòng khám',
      'Cho dụi nhẹ mắt bằng khăn khô để lấy hết Odorant ra ngoài, sau đó nhỏ thuốc và theo dõi thêm'],
    why: 'Odorant bắn vào mắt: rửa trực tiếp bằng nước sạch tại vòi rửa khẩn cấp, tháo kính áp tròng, băng cả hai mắt bằng băng vải tuyệt trùng, gọi 115 và đưa đến bệnh viện. Polyethylene glycol 400 là hướng dẫn cho Hypochlorite bắn vào người, không dùng cho mắt.',
    src: PL + ', Ethyl Mercaptan, trường hợp bắn vào mắt',
    rep: { who: 'yt', txt: 'Nhóm y tế báo cáo: đã rửa mắt, băng hai mắt, đã gọi 115 đưa đi bệnh viện.', say: 'Nhóm y tế báo cáo. Đã rửa mắt, băng hai mắt. Đã gọi cấp cứu, đưa đi bệnh viện.' } },

  { q: 'od_skin', ph: 2, par: true, after: 'od_rescue', role: 'yt', loc: 'o_aid', name: 'Sơ cứu Odorant bắn vào da', who: 'tc',
    txt: 'Nhóm y tế, xử lý Odorant dính trên quần áo và da.', say: 'Nhóm y tế, xử lý hóa chất dính trên quần áo và da.',
    opts: [
      'Cởi quần áo dính Odorant, rửa ngay bằng nước và xà bông thật sạch, chỗ bỏng quấn nhẹ băng tuyệt trùng',
      'Kéo mạnh phần quần áo dính vào chỗ bỏng cho sạch hóa chất, sau đó quấn thật chặt bằng băng vải để cầm máu nhanh hơn',
      'Để nguyên quần áo dính Odorant cho người bị nạn khỏi lạnh, chỉ rửa tay và mặt bằng nước sạch',
      'Xoa Polyethylene glycol 400 lên da trước, chờ khô rồi mới cởi quần áo dính Odorant ra ngoài',
      'Lau da bằng dung dịch axit loãng để trung hòa Odorant, sau đó mới rửa lại bằng nước sạch'],
    why: 'Odorant bắn vào da: cởi quần áo dính Odorant, rửa ngay bằng nước và xà bông thật sạch, nhẹ nhàng gỡ hoặc cắt bỏ quần áo chỗ bị bỏng rồi quấn nhẹ băng vải tuyệt trùng. Ethyl Mercaptan phản ứng mãnh liệt với axit.',
    src: PL + ', Ethyl Mercaptan, trường hợp bắn vào da; ' + P103 + ', mục 4',
    rep: { who: 'yt', txt: 'Nhóm y tế báo cáo: đã cởi quần áo dính Odorant, rửa sạch bằng nước và xà bông.', say: 'Nhóm y tế báo cáo. Đã cởi quần áo dính hóa chất, rửa sạch bằng nước và xà bông.' } },

  { q: 'od_team', ph: 2, par: true, role: 'htsx', loc: 'o_ct', fxshot: 'o_team', name: 'HTSX tham gia đội hình ứng cứu', who: 'tc',
    txt: 'Tổ HTSX, dừng việc, tham gia đội hình ứng cứu.', clip: 'od_loat_6',
    opts: [
      'Dừng việc, vào đội hình ứng cứu, làm theo chỉ huy của Quản đốc và trưởng ca vận hành',
      'Ở lại cạnh bồn V-2701 bơm nốt phần Odorant còn lại, vì tổ HTSX là bên thực hiện việc nạp',
      'Về văn phòng viết tường trình nguyên nhân trước, khi nào có người gọi thì mới quay lại hiện trường',
      'Tự chia nhau đi khóa các van gần đó theo kinh nghiệm, xong việc mới báo lại cho trưởng ca biết',
      'Ra điểm tập kết số 1 cùng khách tham quan, chờ đến khi có thông báo an toàn thì làm việc tiếp'],
    why: 'Tổ HTSX, lực lượng BDSC tham gia đội hình ứng cứu khẩn cấp, chữa cháy, cô lập thiết bị dưới sự chỉ huy của Quản đốc và trưởng ca vận hành, không tự ý hành động.',
    src: II + ' (Tổ HTSX, lực lượng BDSC)',
    rep: { who: 'htsx', txt: 'Tổ HTSX báo cáo: đã dừng việc, đã vào đội hình ứng cứu, chờ lệnh.', say: 'Tổ hỗ trợ sản xuất báo cáo. Đã dừng việc, đã vào đội hình ứng cứu, chờ lệnh.' } },

  { ev: 'od_hand', ph: 3, shot: 'o_cp', src: III, lines: [
    { who: 'ch', txt: 'Ban Quản đốc đã có mặt tại hiện trường. Trưởng ca báo cáo tình hình.', clip: 'handover_0' },
    { who: 'tc', txt: 'Báo cáo: đã dừng Kho lạnh, tàu đã dừng làm hàng, người không liên quan đã sơ tán, một người bị nạn đã được đưa ra sơ cứu.', say: 'Báo cáo. Đã dừng Kho lạnh. Tàu đã dừng làm hàng. Người không liên quan đã sơ tán. Một người bị nạn đã được đưa ra sơ cứu.' },
    { who: 'ch', txt: 'Tôi tiếp nhận chỉ huy trực tiếp tại hiện trường. Huy động lực lượng ứng cứu khẩn cấp.', say: 'Tôi tiếp nhận chỉ huy trực tiếp tại hiện trường. Huy động lực lượng ứng cứu khẩn cấp.' } ] },

  { q: 'od_deploy', ph: 3, role: 'pccc', loc: 'station', fxshot: 'o_park', name: 'Triển khai xe nước, xe bột', who: 'ch',
    txt: 'Tiểu đội PCCC, đưa xe nước, xe bột tới hiện trường, triển khai đội hình.', say: 'Tiểu đội phòng cháy chữa cháy, đưa xe nước, xe bột tới hiện trường, triển khai đội hình.',
    opts: [
      'Đưa xe nước, xe bột tới, đỗ phía Đông, đầu gió so với điểm rò, nối vòi, đội hình sẵn sàng chờ lệnh',
      'Đỗ xe nước ở phía Tây điểm rò để đón đám hơi, vì hơi lan tới đâu thì đội phun nước tới đó cho gần hơn',
      'Để xe tại trạm PCCC, cả đội đi bộ mang bình bột xách tay tới, có cháy thì mới quay về lấy xe',
      'Chỉ đưa xe nước, để xe bột ở trạm vì Odorant là hóa chất độc nên không có khả năng bắt cháy',
      'Cho xe nước chạy thẳng vào giữa vũng Odorant, để rút ngắn đường vòi và phun được nhanh hơn'],
    why: 'Tiểu đội PCCC triển khai xe nước, xe bột theo yêu cầu. Đội hình phải phun xuôi theo chiều gió, mà gió thổi từ Đông sang Tây, nên đứng phía Đông. Odorant có giới hạn cháy nổ 2,8% đến 18,2% thể tích nên cần xe bột trực sẵn.',
    src: SD + ' (Tiểu đội PCCC); ' + III + '; ' + P103 + ', mục 4',
    rep: { who: 'pccc', txt: 'Tiểu đội PCCC báo cáo: xe nước, xe bột đã tới, đội hình sẵn sàng ở phía đầu gió.', say: 'Tiểu đội phòng cháy chữa cháy báo cáo. Xe nước, xe bột đã tới. Đội hình sẵn sàng ở phía đầu gió.' } },

  { q: 'od_recon', ph: 3, role: 'tf', loc: 'o_leak', name: 'Hai VHV trinh sát điểm rò Odorant', who: 'ch',
    txt: 'Cử 02 VHV mặc quần áo cách nhiệt tiếp cận khu vực rò rỉ, trinh sát điểm rò và mức độ rò.', say: 'Cử hai vận hành viên mặc quần áo cách nhiệt tiếp cận khu vực rò rỉ, trinh sát điểm rò và mức độ rò.',
    opts: [
      'Hai VHV mặc quần áo cách nhiệt, đeo mặt nạ phòng độc, găng cao su, tiếp cận trinh sát rồi báo lại',
      'Một VHV đi một mình cho gọn, mặc quần áo cách nhiệt, người thứ hai ở lại phòng điều khiển để nghe bộ đàm',
      'Hai VHV mặc đồ bảo hộ thường ngày, đeo khẩu trang vải, đi nhanh vào chụp ảnh rồi quay ra ngay',
      'Hai VHV mặc đủ bảo hộ, đi vào từ phía Tây để đi xuyên qua đám hơi, xem hơi đã lan xa tới đâu',
      'Không cử người vào, dựa vào mùi ngửi thấy ở bên ngoài để ước lượng mức độ rò rỉ của Odorant'],
    why: 'Chỉ huy hiện trường cử 02 VHV mặc quần áo cách nhiệt tiếp cận, trinh sát điểm rò rỉ, mức độ rò rỉ. Làm việc với Odorant phải đeo mặt nạ phòng độc và găng tay cao su.',
    src: III + '; ' + P103 + ', mục 4',
    rep: { who: 'tf', txt: 'Đội trinh sát báo cáo: Odorant rò tại ống mềm nối bình di động với bồn V-2701, vẫn đang chảy ra nền.', say: 'Đội trinh sát báo cáo. Ô đô ran rò tại ống mềm nối bình di động với bồn chứa, vẫn đang chảy ra nền.' } },

  { q: 'od_iso', ph: 3, role: 'tf', loc: 'o_iso', name: 'Cô lập điểm rò Odorant', who: 'ch',
    txt: 'Đội trinh sát, cô lập điểm rò rỉ.', say: 'Đội trinh sát, cô lập điểm rò rỉ.',
    opts: [
      'Đóng van cấp Nitơ N2, đóng van lỏng N3 trên bình di động và van nạp V-10 trên bồn V-2701',
      'Đóng van V-15 trên bồn V-2701 là đủ, vì đó là van cấp Odorant cho bơm P-2701 A/B',
      'Tháo ngay ống mềm ra khỏi bình di động khi bình còn áp, sau đó mới tìm van để đóng lại',
      'Đóng van V-11 và VB-3606 để giữ hơi trong bồn V-2701, van N3 và V-10 thì cứ để mở',
      'Mở lớn van N2 để Nitơ đẩy hết Odorant còn lại sang bồn V-2701, khi hết lỏng thì tự hết rò'],
    why: 'Nitơ vào N2 đẩy Odorant lỏng ra van N3, qua ống mềm vào bồn V-2701 bằng van V-10. Cô lập ống mềm thì phải cắt nguồn đẩy và đóng hai đầu. V-15 là van cấp cho bơm P-2701 A/B, V-11 và VB-3606 là đường xả áp ra flare, không cắt được dòng rò.',
    src: III + '; ' + P103 + ', mục 5, bước 5 đến 12, Hình 1 và Hình 2',
    rep: { who: 'tf', txt: 'Đội trinh sát báo cáo: đã đóng N2, N3 và V-10, không còn chảy thêm. Lượng tràn ra khoảng 100 kg.', say: 'Đội trinh sát báo cáo. Đã đóng van Ni tơ và van hai đầu ống mềm. Không còn chảy thêm. Lượng tràn ra khoảng một trăm ki lô gam.' } },

  { q: 'od_dike', ph: 3, role: 'pccc', loc: 'o_dike', name: 'Đắp đê cát ngăn Odorant', who: 'ch',
    txt: 'Tiểu đội PCCC, dùng cát ngăn không cho Odorant chảy ra khu vực khác.', say: 'Tiểu đội phòng cháy chữa cháy, dùng cát ngăn không cho hóa chất chảy ra khu vực khác.',
    opts: [
      'Dùng cát đắp thành đê bao quanh vũng Odorant, chặn không cho chảy ra khu vực khác',
      'Mở nước rửa trôi vũng Odorant xuống mương thoát nước gần nhất cho sạch nền nhanh hơn',
      'Rải một lớp cát mỏng ở giữa vũng Odorant, bốn phía để hở cho hơi thoát ra dễ hơn',
      'Rắc chất oxi hóa mạnh lên vũng Odorant để khử độc trước, sau đó mới tính tới đắp đê cát',
      'Đào rãnh dẫn Odorant ra khu đất trống phía cuối gió, để chất lỏng tự bay hơi hết ở đó'],
    why: 'Khi rò rỉ khối lượng lớn, dùng cát đắp thành đê bao ngăn Odorant chảy ra khu vực khác. Ethyl Mercaptan phản ứng mãnh liệt với chất oxi hóa mạnh. Quy trình không giao rõ việc này cho ai, bài này giao cho tiểu đội PCCC.',
    src: III + '; ' + P103 + ', mục 4',
    rep: { who: 'pccc', txt: 'Tiểu đội PCCC báo cáo: đê cát đã khép kín, Odorant không chảy ra ngoài.', say: 'Tiểu đội phòng cháy chữa cháy báo cáo. Đê cát đã khép kín, hóa chất không chảy ra ngoài.' } },

  { q: 'od_suck', ph: 3, role: 'htsx', loc: 'o_dike', name: 'Bơm hút Odorant vào thùng chứa', who: 'ch',
    txt: 'Tổ HTSX, thu gom lượng Odorant trong đê bao.', say: 'Tổ hỗ trợ sản xuất, thu gom lượng hóa chất trong đê bao.',
    opts: [
      'Sử dụng bơm hút, hút Odorant trong đê bao vào thùng chứa, phần còn sót lại để thấm hút sau',
      'Trải màng thấm hút lên toàn bộ vũng trước, phần nào không thấm hết thì mới dùng bơm hút',
      'Hút Odorant lên rồi xả ra bãi đất trống phía Tây, để gió thổi cho bay hơi hết',
      'Hút Odorant rồi bơm vào thùng đang chứa Hypochlorite để dùng chung một thùng cho gọn',
      'Dùng vòi nước đẩy Odorant tràn qua đê cát ra ngoài, cho loãng bớt rồi mới bơm hút'],
    why: 'Dùng bơm hút vào thùng chứa trước, lượng còn lại mới dùng màng thấm hút. Không để chung với Hypochlorite vì Ethyl Mercaptan phản ứng mãnh liệt với chất oxi hóa mạnh.',
    src: III + '; ' + P103 + ', mục 4',
    rep: { who: 'htsx', txt: 'Tổ HTSX báo cáo: đã hút Odorant trong đê bao vào thùng chứa, trên nền còn một ít.', say: 'Tổ hỗ trợ sản xuất báo cáo. Đã hút hóa chất trong đê bao vào thùng chứa. Trên nền còn một ít.' } },

  { q: 'od_absorb', ph: 3, role: 'htsx', loc: 'o_dike', name: 'Thấm hút Odorant còn lại', who: 'ch',
    txt: 'Tổ HTSX, xử lý lượng Odorant còn lại sau khi bơm hút.', say: 'Tổ hỗ trợ sản xuất, xử lý lượng hóa chất còn lại sau khi bơm hút.',
    opts: [
      'Dùng màng thấm hút, hút nốt lượng Odorant còn lại trong đê bao rồi báo lại',
      'Để nguyên cho tự bay hơi, vì lượng Odorant còn lại ít nên không còn gây hại cho người',
      'Xả nước rửa phần còn lại ra mương thoát nước, sau đó dỡ đê cát ngay cho gọn',
      'Phun chất khử mùi lên, hết mùi rồi thì không cần thấm hút phần Odorant còn lại nữa',
      'Đốt có kiểm soát phần Odorant còn lại ngay trong đê bao để không còn mùi phát tán'],
    why: 'Sau khi bơm hút, dùng màng thấm hút lượng còn lại. Chất khử mùi chỉ dùng ở giai đoạn kết thúc để khử mùi, không thay cho việc thu gom hóa chất.',
    src: III + ' và IV',
    rep: { who: 'htsx', txt: 'Tổ HTSX báo cáo: màng thấm hút đã hút hết lượng Odorant còn lại.', say: 'Tổ hỗ trợ sản xuất báo cáo. Màng thấm hút đã hút hết lượng còn lại.' } },

  { q: 'od_wind', ph: 3, role: 'dcs', loc: 'fg', fxshot: 'o_cloud', name: 'Xác định hướng gió, tốc độ gió', who: 'ch',
    txt: 'Phòng điều khiển, xác định hướng gió, tốc độ gió cho đội hình phun nước.', say: 'Phòng điều khiển, xác định hướng gió, tốc độ gió cho đội hình phun nước.',
    opts: [
      'Xác định hướng gió, tốc độ gió hiện tại, báo ngay chỉ huy hiện trường hướng đám hơi đang lan',
      'Lấy hướng gió ghi trong sổ của ca trước báo lại, vì hướng gió trong ngày thường ít thay đổi',
      'Chỉ báo hướng gió, không cần tốc độ gió vì đội phun nước tự cảm nhận được tại hiện trường',
      'Báo tiểu đội PCCC cứ phun nước trước, khi nào thấy hơi đổi hướng thì mới xem lại hướng gió',
      'Chờ gió lặng hẳn rồi mới báo, để hơi không bị thổi đi và đội phun nước dễ xác định vị trí đứng'],
    why: 'Phải xác định cả hướng gió và tốc độ gió trước khi triển khai đội hình phun nước xuôi theo chiều gió. Quy trình ghi trách nhiệm là chỉ huy hiện trường, bài này để phòng điều khiển lấy số liệu và báo lại.',
    src: III,
    rep: { who: 'dcs', txt: 'Phòng điều khiển báo cáo: gió vẫn thổi từ hướng Đông sang hướng Tây, đám hơi lan về phía Tây.', say: 'Phòng điều khiển báo cáo. Gió vẫn thổi từ hướng Đông sang hướng Tây. Đám hơi lan về phía Tây.' } },

  { q: 'od_spray', ph: 3, role: 'pccc', loc: 'o_spray', name: 'Phun nước phân tán hơi Odorant', who: 'ch',
    txt: 'Tiểu đội PCCC, phun nước làm phân tán nồng độ hơi Odorant.', say: 'Tiểu đội phòng cháy chữa cháy, phun nước làm phân tán nồng độ hơi hóa chất.',
    opts: [
      'Đứng phía đầu gió, phun nước vào đám hơi, xuôi theo chiều gió để làm phân tán nồng độ Odorant',
      'Đứng phía cuối gió, phun ngược chiều gió để đẩy đám hơi quay trở lại phía bồn V-2701',
      'Phun tia nước đặc thẳng xuống nền trong đê bao, cho nước tràn qua đê cát ra xung quanh',
      'Dùng xe bột phun vào đám hơi trước, dù chưa có cháy, để bột bám vào hơi Odorant rồi cùng rơi xuống nền',
      'Phun nước vào vách bồn V-2701, không phun vào đám hơi vì hơi sẽ tự tan khi ra chỗ trống'],
    why: 'Triển khai đội hình phun nước làm phân tán nồng độ Odorant xuôi theo chiều gió. Gió từ Đông sang Tây nên đội đứng phía Đông, phun về phía Tây.',
    src: III,
    rep: { who: 'pccc', txt: 'Tiểu đội PCCC báo cáo: hai lăng đang phun xuôi chiều gió, đám hơi đang loãng dần.', say: 'Tiểu đội phòng cháy chữa cháy báo cáo. Hai lăng đang phun xuôi chiều gió. Đám hơi đang loãng dần.' } },

  { q: 'od_cloud', ph: 3, role: 'dcs', loc: 'dptc', fxshot: 'o_cloud', name: 'Di tản khỏi hướng lan của đám hơi', who: 'ch',
    txt: 'Các vị trí, thông báo, di tản người ra khỏi khu vực ảnh hưởng và hướng phát triển của đám hơi.', say: 'Các vị trí, thông báo, di tản người ra khỏi khu vực ảnh hưởng và hướng phát triển của đám hơi.',
    opts: [
      'Thông báo ngay cho người ở khu vực ảnh hưởng và trên hướng lan của đám hơi rời đi, rồi báo lại',
      'Chỉ thông báo cho người đang đứng cạnh bồn V-2701, những nơi khác chưa có mùi thì chưa cần báo',
      'Thông báo mọi người ở phía Tây ở yên trong nhà, mở hết cửa sổ cho thoáng và chờ thông báo tiếp',
      'Chờ đo được nồng độ hơi ở từng vị trí phía Tây rồi mới thông báo di tản cho từng nơi một',
      'Hướng dẫn mọi người chạy cùng chiều gió về phía Tây, vì chạy xuôi gió thì nhanh và đỡ mệt hơn'],
    why: 'VHV ở các vị trí thông báo, di tản người ra khỏi khu vực ảnh hưởng và hướng phát triển của đám hơi Odorant. Không chờ đo nồng độ, không chạy theo hướng hơi đang lan.',
    src: III + ' (các VHV ở các vị trí)',
    rep: { who: 'dcs', txt: 'Phòng điều khiển báo cáo: các vị trí đã xác nhận không còn người trên hướng lan của đám hơi.', say: 'Phòng điều khiển báo cáo. Các vị trí đã xác nhận không còn người trên hướng lan của đám hơi.' } },

  { q: 'od_support', ph: 3, role: 'bv', loc: 'gate', fxshot: 'gatein', name: 'Đón đơn vị hỗ trợ tới bồn V-2701', who: 'ch',
    txt: 'Bảo vệ, đón lực lượng hỗ trợ của ACVN, PVOIL Phú Mỹ, Petec.', say: 'Bảo vệ, đón lực lượng hỗ trợ của các đơn vị lân cận.',
    opts: [
      'Đón tại cổng, hướng dẫn các đơn vị tới khu vực sự cố để chỉ huy hiện trường phân công đội hình',
      'Cho xe hỗ trợ tự tìm đường vào bồn V-2701, bảo vệ ở lại chốt để ghi biển số và giấy tờ của xe',
      'Giữ các đơn vị ở ngoài cổng, chỉ cho vào khi sự cố kết thúc và có thông báo an toàn của kho cảng',
      'Hướng dẫn các đơn vị đi vòng qua phía Tây bồn V-2701 cho gần, vì đường phía Đông đang có xe đỗ',
      'Cho lực lượng hỗ trợ vào thẳng điểm rò, tự chọn việc để làm, không cần gặp chỉ huy hiện trường'],
    why: 'Bảo vệ đón tiếp các đơn vị hỗ trợ, hướng dẫn tới khu vực sự cố. Chỉ huy hiện trường triển khai lực lượng hỗ trợ thành các đội hình theo tình huống thực tế.',
    src: II + ' (Bảo vệ); ' + III,
    rep: { who: 'bv', txt: 'Bảo vệ báo cáo: đã đón lực lượng hỗ trợ, đang hướng dẫn tới gặp chỉ huy hiện trường.', say: 'Bảo vệ báo cáo. Đã đón lực lượng hỗ trợ, đang hướng dẫn tới gặp chỉ huy hiện trường.' } },

  { q: 'od_check', ph: 4, role: 'tf', loc: 'o_leak', name: 'Xác nhận đã khống chế nguồn rò Odorant', who: 'ch',
    txt: 'VHV TF, kiểm tra, xác nhận nguồn rò rỉ đã được khống chế hoàn toàn.', say: 'Vận hành viên, ti ép, kiểm tra, xác nhận nguồn rò rỉ đã được khống chế hoàn toàn.',
    opts: [
      'Mang đủ bảo hộ, kiểm tra điểm rò và các van N2, N3, V-10 vẫn đóng, không còn Odorant chảy ra, rồi báo lại',
      'Đứng ở xa nhìn, không thấy Odorant chảy ra nữa thì báo ngay là nguồn rò rỉ đã được khống chế',
      'Mở lại van N3 trong thời gian ngắn xem ống mềm còn rò không, nếu thấy còn chảy ra thì mới đóng van N3 lại rồi báo cáo',
      'Bỏ mặt nạ phòng độc ra, vào gần ngửi thử, nếu không còn mùi thì báo là đã an toàn hoàn toàn',
      'Báo ngay là đã khống chế, vì các van đã được đóng từ trước nên không cần vào kiểm tra lại nữa'],
    why: 'Chỉ khi sự cố đã được kiểm soát và nguồn rò rỉ đã được khống chế hoàn toàn thì mới thông báo an toàn. Làm việc với Odorant phải đeo mặt nạ phòng độc, găng tay cao su.',
    src: IV + '; ' + P103 + ', mục 4',
    rep: { who: 'tf', txt: 'VHV TF báo cáo: các van đã đóng, không còn Odorant chảy ra, vũng tràn đã thu gom hết.', say: 'Vận hành viên ti ép báo cáo. Các van đã đóng. Không còn hóa chất chảy ra. Vũng tràn đã thu gom hết.' } },

  { ev: 'od_safe', ph: 4, shot: 'o_cp', src: IV, lines: [
    { who: 'ch', txt: 'Sự cố đã được kiểm soát, nguồn rò rỉ đã khống chế hoàn toàn. Thông báo tình trạng an toàn của kho cảng, cho phép khôi phục sản xuất.', say: 'Sự cố đã được kiểm soát. Nguồn rò rỉ đã khống chế hoàn toàn. Thông báo tình trạng an toàn của kho cảng, cho phép khôi phục sản xuất.' } ] },

  { q: 'od_deodor', ph: 4, role: 'tf', loc: 'o_dike', name: 'Khử mùi Odorant còn lại', who: 'tc',
    txt: 'Ca vận hành, khử mùi còn lại tại khu vực rò rỉ, tràn đổ.', say: 'Ca vận hành, khử mùi còn lại tại khu vực rò rỉ, tràn đổ.',
    opts: [
      'Dùng chất khử mùi Odorant phun xịt lên khu vực rò rỉ, tràn đổ để khử mùi còn lại',
      'Đổ dung dịch Hypochlorite đậm đặc lên khu vực tràn đổ cho hết mùi thật nhanh',
      'Chờ vài ngày cho mùi tự hết, trong lúc đó đặt biển báo và cho làm việc lại bình thường',
      'Phun nước hoa xịt phòng quanh bồn V-2701 để át mùi, sau đó cho nhà thầu quay lại làm việc',
      'Phủ cát lên toàn bộ khu vực tràn đổ rồi để nguyên như vậy, không cần phun chất khử mùi'],
    why: 'Ca vận hành dùng chất khử mùi Odorant phun xịt lên khu vực rò rỉ, tràn đổ để khử mùi còn lại. Hypochlorite là chất oxi hóa mạnh, Ethyl Mercaptan phản ứng mãnh liệt với loại chất này.',
    src: IV + ' (Ca VH); ' + P103 + ', mục 4',
    rep: { who: 'tf', txt: 'VHV TF báo cáo: đã phun chất khử mùi lên toàn bộ khu vực tràn đổ.', say: 'Vận hành viên ti ép báo cáo. Đã phun chất khử mùi lên toàn bộ khu vực tràn đổ.' } },

  { q: 'od_secure', ph: 4, role: 'bv', loc: 'o_sec', name: 'Bảo vệ hiện trường quanh bồn V-2701', who: 'ch',
    txt: 'Bảo vệ, giữ nguyên hiện trường để thu thập thông tin điều tra sự cố.', say: 'Bảo vệ, giữ nguyên hiện trường để thu thập thông tin điều tra sự cố.',
    opts: [
      'Căng dây khoanh vùng, giữ nguyên hiện trường, không cho người không có nhiệm vụ vào',
      'Tháo ống mềm bị rò mang đi vứt bỏ, dọn sạch khu vực để kịp nạp Odorant lại trong ngày',
      'Cho nhà thầu quay lại làm việc ngay cạnh bồn V-2701, chỉ cần nhắc mọi người không tới gần',
      'Cho mọi người vào chụp ảnh ống mềm bị rò để cùng rút kinh nghiệm, sau đó mới khoanh vùng',
      'Rời hiện trường về chốt cổng chính, vì đã có thông báo an toàn nên không cần giữ hiện trường'],
    why: 'Chỉ huy hiện trường yêu cầu bảo vệ hiện trường để thu thập thông tin phục vụ điều tra sự cố. Ống mềm bị rò là vật chứng, không được mang đi.',
    src: IV,
    rep: { who: 'bv', txt: 'Bảo vệ báo cáo: đã khoanh vùng, hiện trường được giữ nguyên.', say: 'Bảo vệ báo cáo. Đã khoanh vùng, hiện trường được giữ nguyên.' } },

  { ev: 'od_end', ph: 4, shot: 'o_over', src: IV, lines: [
    { who: 'nar', txt: 'Kết thúc diễn tập. Mời xem kết quả.', clip: 'end_0' } ] },
];

// Loạt lệnh giai đoạn xử lý ban đầu
export const SERIES = [
  { to: 'bv', txt: 'Bảo vệ, sơ tán người không liên quan ra điểm tập kết, rà soát nhân sự rồi báo cáo.', clip: 'loat_1' },
  { to: 'pccc', txt: 'Tiểu đội PCCC cùng an toàn vệ sinh viên, đưa người bị nạn ra khu vực an toàn.', say: 'Tiểu đội phòng cháy chữa cháy cùng an toàn vệ sinh viên, đưa người bị nạn ra khu vực an toàn.' },
  { to: 'yt', txt: 'Nhóm y tế, sơ cứu người bị nạn theo hướng dẫn đối với Odorant.', say: 'Nhóm y tế, chuẩn bị sơ cứu người bị nạn.' },
  { to: 'dcs', txt: 'Phòng điều khiển, dừng khẩn cấp Kho lạnh, báo Ban Quản đốc và yêu cầu hỗ trợ, thông báo ACVN, PVOIL Phú Mỹ, Petec.', say: 'Phòng điều khiển, dừng khẩn cấp Kho lạnh, báo Ban Quản đốc và yêu cầu hỗ trợ, thông báo cho các đơn vị lân cận.' },
  { to: 'mcc', txt: 'VHV MCC, cô lập điện khu vực sự cố, vận hành bơm chữa cháy.', clip: 'loat_3' },
  { to: 'jetty', txt: 'VHV Jetty, thông báo tàu dừng làm hàng, chuẩn bị sẵn sàng rời Jetty khi có yêu cầu.', say: 'Vận hành viên cầu cảng, thông báo tàu dừng làm hàng, chuẩn bị sẵn sàng rời cầu cảng khi có yêu cầu.' },
  { to: 'htsx', txt: 'Tổ HTSX, dừng việc, tham gia đội hình ứng cứu.', say: 'Tổ hỗ trợ sản xuất, dừng việc, tham gia đội hình ứng cứu.' },
];
export const PAR_ORDER = ['od_rescue', 'od_esd', 'od_evac', 'od_elec', 'od_ship', 'od_inh', 'od_team', 'od_bqd', 'od_eye', 'od_count', 'od_pump', 'od_skin', 'od_ready', 'od_notify'];
export const ORDERS = FLOW.filter(f => f.q);
export const ROLE_KEYS = ['dcs', 'jetty', 'tf', 'htsx', 'pccc', 'yt', 'bv', 'mcc'];
export const ROLE_DESC = {
  all: 'Trả lời mọi lệnh, đủ toàn bộ phương án từ phát hiện đến kết thúc.',
  dcs: 'Dừng khẩn cấp, thông tin liên lạc, theo dõi gió và đám hơi.',
  jetty: 'Báo tàu dừng làm hàng, sẵn sàng rời Jetty.',
  tf: 'Phát hiện, kiểm soát nguồn nhiệt, trinh sát, cô lập, khử mùi.',
  htsx: 'Vào đội hình ứng cứu, bơm hút và thấm hút Odorant.',
  pccc: 'Cứu người, đưa xe tới, đắp đê cát, phun nước phân tán hơi.',
  yt: 'Sơ cứu khi hít phải, bắn vào mắt, bắn vào da.',
  bv: 'Sơ tán, rà soát nhân sự, đón lực lượng hỗ trợ, giữ hiện trường.',
  mcc: 'Cô lập điện, vận hành bơm cứu hỏa.',
};
