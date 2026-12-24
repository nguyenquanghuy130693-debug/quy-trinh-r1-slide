// CẤU HÌNH BÀI DIỄN TẬP. Sửa trực tiếp tệp này trên GitHub, lưu lại là trang web cập nhật.
window.DRILL_CONFIG = {
  // Kho lưu kết quả: URL Google Apps Script, dạng https://script.google.com/macros/s/.../exec
  // Cách tạo: HUONG-DAN.md, mục "Bật kho kết quả". Không ghi mật khẩu vào tệp này vì ai cũng đọc được.
  khoKetQua: 'https://script.google.com/macros/s/AKfycbzBi6M8TN5EoLEgkM_3kufnKfogjRgs2ecxeanE7hjtRg5TlxomXexXlIbuJ4Ascne-/exec',

  // Thang điểm cho mỗi lệnh, tối đa 100 điểm
  diemDung: [70, 35, 15],  // chọn đúng ở lần 1, lần 2, lần 3
  diemTocDo: 30,           // cộng thêm khi đúng ngay lần 1
  nhanhGiay: 20,           // trả lời trong thời gian này được đủ điểm tốc độ
  chamGiay: 60,            // từ thời gian này trở đi không còn điểm tốc độ
  nhacLaiGiay: 30,         // trưởng ca nhắc lại lệnh
  hetGiay: 90,             // quá thời gian này tính là không phản hồi, 0 điểm
  xuatSac: 85,
  dat: 70,
};
