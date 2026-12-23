// Google Apps Script: nhận kết quả từ trang diễn tập và gửi về hộp thư của chính chủ tài khoản triển khai.
// Cách dùng: xem HUONG-DAN.md, mục "Gửi email tự động".

// mở URL bằng trình duyệt để biết trạm gửi còn hoạt động
function doGet() {
  return ContentService.createTextOutput('Trạm gửi kết quả diễn tập LNG đang hoạt động.');
}

// trang diễn tập gọi hàm này khi người thi làm xong
function doPost(e) {
  var out = { ok: false };
  try {
    var d = JSON.parse(e.postData.contents);
    var subject = String(d.subject || '').slice(0, 200);
    var body = String(d.body || '').slice(0, 20000);
    // chỉ nhận phiếu kết quả của bài diễn tập này
    if (subject.indexOf('Kết quả diễn tập') === 0 && body) {
      MailApp.sendEmail({ to: Session.getEffectiveUser().getEmail(), subject: subject, body: body });
      out.ok = true;
    }
  } catch (err) {
    out.error = String(err);
  }
  return ContentService.createTextOutput(JSON.stringify(out)).setMimeType(ContentService.MimeType.JSON);
}
