// CẤU HÌNH BÀI DIỄN TẬP. Sửa trực tiếp tệp này trên GitHub, lưu lại là trang web cập nhật.
window.DRILL_CONFIG = {
  // Hộp thư nhận kết quả: [phần trước @, phần sau @]
  email: ['nguyenquanghuy130693', 'gmail.com'],

  // Địa chỉ tự động gửi (tùy chọn). Dán URL Google Apps Script vào đây, dạng https://script.google.com/macros/s/.../exec
  // Để trống: người thi tự bấm nút gửi email. Có URL: kết quả tự gửi ngay khi kết thúc.
  tuDongGui: '',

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
