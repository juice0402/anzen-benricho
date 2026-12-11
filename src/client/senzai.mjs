// うちの洗剤の表（#161）：まぜない判定のページで、職場の洗剤の呼び名と種類を端末の中だけに残す（tests/senzai.test.mjs が node で確かめる）
// 保存は localStorage の anzen-senzai-v1（送らない）。1件は { id, n: 呼び名, t: 種類（toolData.types の k） }
// 同じ呼び名でも上書きせず足す（書きかえは消して入れ直す）。30件まで。ページでは export を外してスクリプトの前に入れる
export var SZ_KEY = 'anzen-senzai-v1';
export var SZ_MAX = 30;
export function szFull(list) { return list.length >= SZ_MAX; }
// 足す。呼び名が空・種類が keys にない・30件のときは足さない（同じ list を返す）
export function szPut(list, r, keys) {
  var n = String(r.n == null ? '' : r.n).trim().slice(0, 20);
  var t = String(r.t || '');
  if (!n || keys.indexOf(t) < 0 || szFull(list)) return list;
  var id = 1;
  list.forEach(function (x) { if (x.id >= id) id = x.id + 1; });
  return list.concat([{ id: id, n: n, t: t }]);
}
export function szDel(list, id) {
  return list.filter(function (x) { return x.id !== id; });
}
export function szLoad() {
  try {
    var v = JSON.parse(localStorage.getItem(SZ_KEY) || '[]');
    return Array.isArray(v) ? v.filter(function (x) { return x && typeof x.id === 'number' && typeof x.n === 'string' && typeof x.t === 'string'; }) : [];
  } catch (e) { return []; }
}
export function szSave(list) {
  try { localStorage.setItem(SZ_KEY, JSON.stringify(list)); } catch (e) {}
}
