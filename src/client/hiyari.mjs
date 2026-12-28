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
// 1年の実施記録の表（#176）：年度 fy のその月 m の件数。4〜12月は fy 年、1〜3月は fy+1 年の記録を日付の年と月でくらべる
export function hyFyCount(list, fy, m) {
  var ym = (m >= 4 ? fy : fy + 1) + '-' + (m < 10 ? '0' : '') + m;
  return list.filter(function (x) { return hyMonth(x.d) === ym; }).length;
}
// その3（#148）：月の集計表の紙（A4 1枚）に何行入れるか。字は小さくせず折り返すので、長い記録は行が高くなる
// 高さは紙の幅を100とした数（cqw）。base.css の .pt-h と同じ数：手書き用の空いた行は 6.4、記録を入れた行（.hy-f）は最小 5・1行 3.5（字 2.5 × 行の間 1.4）＋すき間 1.45
// cap は列の中に入る字の数：表の幅 86 × 列の幅（.pt-t の %）− すき間 1.85 を字の 2.5 で割ったもの（少しだけ小さく）。場所・何が起きそうだったか・事故の型・対策
// 紙の表は白紙のとき 6.4 × 10行 = 64 で、ほかに余りはない。入りきらない分の1行（.hy-more）を出すときは1行分（6.4）へらす
export var HY_PAPER = { row: 6.4, min: 5, line: 3.5, pad: 1.45, cap: { p: 3.7, w: 10.2, t: 4.05, c: 5.75 } };
// 行の頭に来ない字（句読点・閉じかっこ・小さい字など）と、行の終わりに来ない字（開きかっこ）。来るときは前の字ごと次の行へ
var HY_NOHEAD = '、。，．・：；？！）」』】〕〉》ー～ぁぃぅぇぉっゃゅょゎァィゥェォッャュョヮヵヶ々…';
var HY_NOTAIL = '（「『【〔〈《';
// 欄の字が何行になるか：全角は1字、半角の英数字はひと続きで0.65字ずつ（入らなければ次の行へ。1行より長ければどこでも切れる）
export function hyLines(s, cap) {
  var tk = String(s).match(/[!-~]+| +|[^!-~ ]/g) || [];
  var l = 1;
  var x = 0;
  var pw = 0;
  var pt = '';
  tk.forEach(function (t) {
    var ascii = /^[!-~ ]/.test(t);
    var w = ascii ? t.length * 0.65 : 1;
    if (x + w <= cap) { x += w; pw = w; pt = t; return; }
    if (t.charAt(0) === ' ') { x = cap; pw = 0; pt = t; return; }
    if (ascii && w > cap) {
      for (var i = 0; i < t.length; i++) { if (x + 0.65 > cap) { l++; x = 0; } x += 0.65; }
      pw = 0.65; pt = t; return;
    }
    l++;
    x = x > 0 && (HY_NOHEAD.indexOf(t) >= 0 || HY_NOTAIL.indexOf(pt) >= 0) ? pw + w : w;
    pw = w; pt = t;
  });
  return l;
}
// 1件の行の高さ（いちばん行の多い欄で決まる）
export function hyRowH(x) {
  var l = 1;
  ['p', 'w', 't', 'c'].forEach(function (k) { l = Math.max(l, hyLines(x[k] || '', HY_PAPER.cap[k])); });
  return Math.max(HY_PAPER.min, l * HY_PAPER.line + HY_PAPER.pad);
}
// 紙に入れる記録の数 n と、その下の手書き用の空いた行の数 blank（n + blank は max まで）。日付の古い順に入れる
export function hyPaper(rows, max) {
  var all = HY_PAPER.row * max;
  var h = rows.map(hyRowH);
  var sum = h.reduce(function (a, b) { return a + b; }, 0);
  if (rows.length <= max && sum <= all + 1e-9) return { n: rows.length, blank: Math.min(max - rows.length, Math.floor((all - sum) / HY_PAPER.row + 1e-9)) };
  var n = 0;
  var used = 0;
  while (n < max && n < rows.length && used + h[n] <= all - HY_PAPER.row + 1e-9) { used += h[n]; n++; }
  return { n: n, blank: 0 };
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
