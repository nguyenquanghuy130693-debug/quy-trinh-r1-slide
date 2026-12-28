// Danh mục sự cố. S là sự cố đang chọn; thêm sự cố mới thì thêm một mục vào CASES.
import * as lng from './scenario.js';
import * as od from './scenario_od.js';
export { WHO, PHASES, WRONG } from './scenario.js';
const { ACK, WRONG, AGAIN, SERIES_GO } = lng;
export { ACK, SERIES_GO };
export const CASES = {
  lng: { ...lng, k: 'lng', ten: 'Rò rỉ LNG', tua: 'Diễn tập rò rỉ LNG cầu cảng', dai: 'RÒ RỈ LNG TẠI CẦU CẢNG', noi: 'Cầu cảng LNG', ma: 'LNG-', loat: 'loat_', home: 'overview',
    CHIP: { dcs: 'PĐK', bv: 'Bảo vệ', mcc: 'MCC', jetty: 'Jetty', tn: 'Trạm nạp' },
    CELL: [['dcs', 'Phòng điều khiển'], ['bv', 'Bảo vệ'], ['mcc', 'MCC'], ['jetty', 'Jetty'], ['tn', 'Trạm nạp xe bồn'], ['ct', 'Nhà thầu']], OF: {} },
  od: { ...od, k: 'od', ten: 'Rò rỉ Odorant', tua: 'Diễn tập rò rỉ Odorant', dai: 'RÒ RỈ ODORANT TẠI BỒN V-2701', noi: 'Bồn Odorant V-2701', ma: 'OD-', loat: 'od_loat_', home: 'o_over',
    CHIP: { dcs: 'PĐK', bv: 'Bảo vệ', pccc: 'PCCC', yt: 'Y tế', mcc: 'MCC', jetty: 'Jetty', htsx: 'HTSX' },
    CELL: [['cn', 'Cứu người bị nạn'], ['dcs', 'Phòng điều khiển'], ['bv', 'Bảo vệ'], ['mcc', 'MCC'], ['jetty', 'Jetty'], ['ct', 'HTSX, nhà thầu']], OF: { pccc: 'cn', yt: 'cn', htsx: 'ct' } },
};
export let S = CASES.lng;
export const setCase = k => { S = CASES[k] || CASES.lng; return S };

// Đoạn tiếng của một sự cố. Câu có clip thì dùng lại đoạn đã có. noPlay: câu chỉ hiện chữ, không đọc (lệnh nằm trong loạt).
export function clips(c = S) {
  const out = new Map(), add = (id, who, l) => { const i = l.clip || id; if (!(out.get(i) || {}).say && (l.say || l.clip)) out.set(i, { id: i, who, txt: l.txt, say: l.say, dung: !!l.clip }) };
  for (const f of c.FLOW) {
    if (f.ev) f.lines.forEach((l, i) => add(`${f.ev}_${i}`, l.who, l));
    else { add(`${f.q}_cmd`, f.who, f); add(`${f.q}_rep`, f.rep.who, f.rep) }
  }
  for (const k of new Set(['tc', ...c.ROLE_KEYS])) ACK[k] && add(`ack_${k}`, k, ACK[k]);
  WRONG.forEach((w, i) => add(`wrong_${i}`, 'tc', w));
  c.SERIES.forEach((l, i) => add(c.loat + i, 'tc', l));
  add('loat_go', 'tc', SERIES_GO);
  add('again', 'tc', AGAIN);
  return [...out.values()];
}
