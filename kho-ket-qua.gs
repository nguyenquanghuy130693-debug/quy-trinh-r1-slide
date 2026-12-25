/**
 * @OnlyCurrentDoc
 * Kho kết quả diễn tập rò rỉ LNG cầu cảng. Dán vào Tiện ích mở rộng > Apps Script của bảng tính lưu kết quả.
 * Ai cũng nộp được phiếu, chỉ người có mật khẩu mới đọc được.
 * Mật khẩu nằm ở ô B1 của trang tính "Cài đặt", đổi trực tiếp tại đó. Không ghi mật khẩu vào mã này.
 */
var COT = ['Nhận lúc', 'Mã lượt chơi', 'Ca, đơn vị', 'Vị trí', 'Bắt đầu', 'Điểm', 'Xếp loại', 'Đúng ngay', 'Số lệnh', 'Số lần sai', 'Phản ứng TB (giây)', 'Tổng thời gian (giây)', 'Mã phiếu', 'Chi tiết'];
var TOI_DA = 20000;      // số phiếu lưu tối đa
var SAI_LIEN_TIEP = 5;   // sai chừng này lần liền thì khóa 15 phút
var SAI_MOT_NGAY = 20;   // sai chừng này lần trong ngày thì khóa đến hết ngày

function doGet() {
  trang_();
  return ContentService.createTextOutput('Kho kết quả diễn tập LNG đang hoạt động.');
}

function doPost(e) {
  var out, lock = LockService.getScriptLock();
  try {
    lock.waitLock(20000);
    var s = e.postData.contents, d = s.length > 60000 ? {} : JSON.parse(s);
    out = d.loai === 'nop' ? nop_(d.phieu) : d.loai === 'xem' ? xem_(d) : { ok: false, loi: 'yeucau' };
  } catch (err) {
    out = { ok: false, loi: 'maychu' };
    console.error(err);
  } finally {
    lock.releaseLock();
  }
  return ContentService.createTextOutput(JSON.stringify(out)).setMimeType(ContentService.MimeType.JSON);
}

function trang_() {
  var ss = SpreadsheetApp.getActiveSpreadsheet(), kq = ss.getSheetByName('Kết quả'), cd = ss.getSheetByName('Cài đặt');
  if (!kq) kq = ss.insertSheet('Kết quả');
  if (kq.getLastRow() === 0) { kq.appendRow(COT); kq.setFrozenRows(1); }
  if (!cd) { cd = ss.insertSheet('Cài đặt'); cd.getRange('A1').setValue('Mật khẩu xem kết quả'); }
  return { ss: ss, kq: kq, cd: cd };
}

// ---------- người thi nộp phiếu ----------
// dấu nháy đơn ở đầu buộc Google Sheets coi là chữ, không chạy như công thức
function chu_(v, n) { return "'" + String(v == null ? '' : v).replace(/[\u0000-\u001f]+/g, ' ').trim().slice(0, n); }
function so_(v, max) { v = Number(v); return isFinite(v) ? Math.max(0, Math.min(max, Math.round(v * 10) / 10)) : 0; }

function nop_(p) {
  if (!p || !/^[\w-]{8,40}$/.test(p.id) || !String(p.ten || '').trim() || !Array.isArray(p.ct) || !p.ct.length || p.ct.length > 60) return { ok: false, loi: 'phieu' };
  var cache = CacheService.getScriptCache(), nhip = Number(cache.get('nhip') || 0);
  if (nhip >= 60) return { ok: false, loi: 'ban' };
  cache.put('nhip', String(nhip + 1), 60);
  var kq = trang_().kq, n = kq.getLastRow() - 1;
  if (n >= TOI_DA) return { ok: false, loi: 'day' };
  if (n > 0 && kq.getRange(2, 13, n, 1).getValues().some(function (r) { return String(r[0]).replace(/^'/, '') === p.id; })) return { ok: true };
  var bd = new Date(p.batdau), ct = p.ct.map(function (c) {
    return { n: String(c.n).slice(0, 120), ok: !!c.ok, t: so_(c.t, 999), p: so_(c.p, 100), s: (Array.isArray(c.s) ? c.s : []).slice(0, 4).map(function (x) { return String(x).slice(0, 160); }) };
  });
  var js = JSON.stringify(ct);
  if (js.length > 45000) return { ok: false, loi: 'phieu' };
  kq.appendRow([new Date(), chu_(p.ten, 60), chu_(p.donvi, 60), chu_(p.vitri, 60), isNaN(bd) ? '' : bd, so_(p.diem, 100), chu_(p.xeploai, 20), so_(p.dungngay, 60), so_(p.solenh, 60), so_(p.sai, 300), so_(p.tb, 999), so_(p.tong, 86400), chu_(p.id, 40), "'" + js]);
  return { ok: true };
}

// ---------- người phụ trách xem ----------
function xem_(d) {
  var t = trang_(), mk = t.cd.getRange('B1').getDisplayValue().trim(), kho = PropertiesService.getScriptProperties();
  if (!mk) return { ok: false, loi: 'chuadat' };
  var the = JSON.parse(kho.getProperty('the') || '[]').filter(function (x) { return x.mk === mk; }), moi;
  // máy đã nhớ có thẻ riêng, không bị ảnh hưởng khi người khác dò mật khẩu làm khóa trang
  if (!(d.the && the.some(function (x) { return x.id === d.the; }))) {
    if (d.mk == null) return { ok: false, loi: 'hetthe' };
    var gio = Date.now(), ngay = Utilities.formatDate(new Date(), 'Asia/Ho_Chi_Minh', 'yyyy-MM-dd'), k = JSON.parse(kho.getProperty('khoa') || '{}');
    if (k.ngay !== ngay) k = { ngay: ngay, n: 0, lien: 0, den: 0 };
    if (k.n >= SAI_MOT_NGAY) return { ok: false, loi: 'khoangay' };
    if (k.den > gio) return { ok: false, loi: 'khoa', phut: Math.ceil((k.den - gio) / 60000) };
    if (String(d.mk).trim() !== mk) {
      k.n++; k.lien++;
      if (k.lien >= SAI_LIEN_TIEP) { k.lien = 0; k.den = gio + 15 * 60000; }
      kho.setProperty('khoa', JSON.stringify(k));
      return { ok: false, loi: 'sai', con: k.lien ? Math.min(SAI_LIEN_TIEP - k.lien, SAI_MOT_NGAY - k.n) : 0 };
    }
    if (k.lien) { k.lien = 0; kho.setProperty('khoa', JSON.stringify(k)); }
    if (d.nho) { moi = Utilities.getUuid(); the.push({ id: moi, mk: mk }); kho.setProperty('the', JSON.stringify(the.slice(-5))); }
  }
  var n = t.kq.getLastRow() - 1, lay = Math.min(n, 3000), bo = function (v) { return String(v).replace(/^'/, ''); }, iso = function (v) { return v instanceof Date ? v.toISOString() : ''; };
  var ds = lay < 1 ? [] : t.kq.getRange(n + 2 - lay, 1, lay, COT.length).getValues().filter(function (r) { return r[1] !== ''; }).map(function (r) {
    var ct = []; try { ct = JSON.parse(bo(r[13])); } catch (e) {}
    return { nhan: iso(r[0]), ten: bo(r[1]), donvi: bo(r[2]), vitri: bo(r[3]), batdau: iso(r[4]), diem: r[5], xeploai: bo(r[6]), dungngay: r[7], solenh: r[8], sai: r[9], tb: r[10], tong: r[11], id: bo(r[12]), ct: ct };
  });
  return { ok: true, the: moi, link: t.ss.getUrl(), tongphieu: Math.max(0, n), phieu: ds.reverse() };
}
