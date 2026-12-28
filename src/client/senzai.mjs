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
// まぜると危ない組み合わせ（#163）：表の中の2つずつを toolData.rules の pair で見て「<呼び名A>と<呼び名B>：<rule の text>」を1行ずつ（残した順）
// 「わからない」があれば any の rule の text を1行（呼び名を・で並べる）。わからないがあるときは最後の rule は出さない（「表の組み合わせではない」と言い切らない）。どちらもなければ最後の rule の text を1行。same の rule は出さない
// 文は rules の text をそのまま使う（新しい文を作らない）。0件・1件は何も出さない（[]）。同じ行は2回出さない
export function szPairs(list, rules) {
  if (list.length < 2) return [];
  var out = [], seen = [];
  // 同じ呼び名の2つ（前後が逆でも）と同じ文は1回だけ
  var add = function (s, k) { k = k || s; if (seen.indexOf(k) < 0) { seen.push(k); out.push(s); } };
  var pairs = rules.filter(function (r) { return r.pair; });
  for (var i = 0; i < list.length; i++) {
    for (var j = i + 1; j < list.length; j++) {
      var a = list[i].t, b = list[j].t;
      pairs.forEach(function (r) {
        if ((a === r.pair[0] && r.pair[1].indexOf(b) > -1) || (b === r.pair[0] && r.pair[1].indexOf(a) > -1)) add(list[i].n + 'と' + list[j].n + '：' + r.text, [list[i].n, list[j].n].sort().join('\n') + '\n' + r.text);
      });
    }
  }
  rules.forEach(function (r) {
    if (!r.any) return;
    var ns = list.filter(function (x) { return x.t === r.any; }).map(function (x) { return x.n; });
    if (ns.length) add(ns.join('・') + '：' + r.text);
  });
  if (!out.length) out.push(rules[rules.length - 1].text);
  return out;
}
// 置き場の紙に入れる行（#178）：種類ごとに { t: 種類の名前, ns: [呼び名] }。種類は types の並び、呼び名は残した順。表にない種類は出さない
export function szByType(list, types) {
  return types.map(function (y) {
    return { t: y.t, ns: list.filter(function (x) { return x.t === y.k; }).map(function (x) { return x.n; }) };
  }).filter(function (r) { return r.ns.length; });
}
// 紙は A4 1枚のまま：折り返した分も数えて SZ_LINES 行まで（1行 SZ_W 字）。入りきらない呼び名は書かずに rest（件数）で返す
export var SZ_LINES = 6;
export var SZ_W = 30;
export function szSheet(list, types) {
  var left = SZ_LINES, rest = 0, rows = [];
  szByType(list, types).forEach(function (r) {
    var ns = r.ns.slice();
    var s = '';
    var h = 0;
    while (ns.length) {
      s = r.t + '：' + ns.join('、');
      h = Math.ceil(s.length / SZ_W);
      if (h <= left) break;
      ns.pop();
    }
    rest += r.ns.length - ns.length;
    if (ns.length) { rows.push(s); left -= h; }
    // 上から順に入れる。入りきらない種類が出たら、その下の種類は入れない
    if (ns.length < r.ns.length) left = 0;
  });
  return { rows: rows, rest: rest };
}
