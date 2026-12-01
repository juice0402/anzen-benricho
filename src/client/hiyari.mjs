// ヒヤリハットの帳（#143）：ヒヤリハットを端末の中だけに残す（tests/hiyari.test.mjs が node で確かめる）
// 保存は localStorage の anzen-hiyari-v1（送らない）。1件は { id, d: 日付, p: 場所, w: 何が起きそうだったか, t: 事故の型, c: 対策 }
// 同じ日・同じ文でも上書きせず足す（ヒヤリハットは同じことが2回起きてよい）。500件まで。ページでは export を外してスクリプトの前に入れる
export var HY_KEY = 'anzen-hiyari-v1';
export var HY_MAX = 500;
var hyText = function (s, n) { return String(s == null ? '' : s).trim().slice(0, n); };
export function hyFull(list) { return list.length >= HY_MAX; }
// 記録を足す。日付か「何が起きそうだったか」が空・500件をこえるときは足さない（同じ list を返す）
// 事故の型は types（職場のあんぜんサイトの21分類）にあるものだけ。ないものは空にする
export function hyPut(list, r, types) {
  var d = String(r.d || '');
  var w = hyText(r.w, 60);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(d) || !w || hyFull(list)) return list;
  var id = 1;
  list.forEach(function (x) { if (x.id >= id) id = x.id + 1; });
  var t = String(r.t || '');
  return list.concat([{ id: id, d: d, p: hyText(r.p, 20), w: w, t: types.indexOf(t) >= 0 ? t : '', c: hyText(r.c, 40) }]);
}
export function hyDel(list, id) {
  return list.filter(function (x) { return x.id !== id; });
}
// その2（#146）：月は日付の年と月で分ける（年度では分けない）。'2026-11-30' → '2026-11'
export function hyMonth(d) { return String(d).slice(0, 7); }
// えらべる月は記録のある月だけ。新しい月から
export function hyMonths(list) {
  var ms = [];
  list.forEach(function (x) { var m = hyMonth(x.d); if (ms.indexOf(m) < 0) ms.push(m); });
  return ms.sort().reverse();
}
// えらんだ月の記録だけを日付の順に（1日から。同じ日は先に残したものを上に）
export function hyOfMonth(list, m) {
  return list.filter(function (x) { return hyMonth(x.d) === m; }).sort(function (a, b) { return a.d < b.d ? -1 : a.d > b.d ? 1 : a.id - b.id; });
}
// 事故の型ごとの件数：多い順・同じ数なら21分類の並び・型をえらばなかった記録（t: ''）は最後。0件の型は出さない
export function hyCount(list, types) {
  var n = {};
  list.forEach(function (x) { var t = types.indexOf(x.t) >= 0 ? x.t : ''; n[t] = (n[t] || 0) + 1; });
  var out = types.filter(function (t) { return n[t]; }).map(function (t) { return { t: t, n: n[t] }; });
  out.sort(function (a, b) { return b.n - a.n || types.indexOf(a.t) - types.indexOf(b.t); });
  if (n['']) out.push({ t: '', n: n[''] });
  return out;
}
export function hyLoad() {
  try {
    var v = JSON.parse(localStorage.getItem(HY_KEY) || '[]');
    return Array.isArray(v) ? v.filter(function (x) { return x && typeof x.id === 'number' && typeof x.d === 'string' && typeof x.w === 'string'; }) : [];
  } catch (e) { return []; }
}
export function hySave(list) {
  try { localStorage.setItem(HY_KEY, JSON.stringify(list)); } catch (e) {}
}
export function hyToday() {
  var d = new Date();
  return d.getFullYear() + '-' + (d.getMonth() < 9 ? '0' : '') + (d.getMonth() + 1) + '-' + (d.getDate() < 10 ? '0' : '') + d.getDate();
}
