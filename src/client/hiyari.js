// ヒヤリハットの帳（#143）：入れて「帳に残す」で端末の中だけに残し、下に一覧（localStorage anzen-hiyari-v1。送らない）
// その2（#146）：一覧の上の月の欄（記録のある月だけ・はじめは新しい月）でえらんだ月の記録だけを日付の順に出し、下にその月の件数と事故の型ごとの件数
// その3（#148）：えらんだ月の記録を「月のヒヤリハット」の紙（.pt-h）に入れる。行は増やさない（A4 1枚のまま）・0件なら白紙の紙
// 部品は hiyari.mjs（ページではこのスクリプトの前に入る）。字は textContent で入れる（HTML にしない）
(function () {
  var tb = document.querySelector('.ktool[data-tool="hiyari"]');
  if (!tb) return;
  var td = JSON.parse(tb.querySelector('.kt-d').textContent);
  var save = tb.querySelector('.hy-save');
  var msg = tb.querySelector('.hy-msg');
  var body = tb.querySelector('.hy-body');
  var none = tb.querySelector('.hy-none');
  var mw = tb.querySelector('.hy-mw');
  var nw = tb.querySelector('.hy-nw');
  var nb = tb.querySelector('.hy-nb');
  var sum = tb.querySelector('.hy-sum');
  var el = function (k) { return document.getElementById('hy-' + k); };
  var store = hyLoad();
  if (!el('d').value) el('d').value = hyToday();
  var ymd = function (iso) { return Number(iso.slice(0, 4)) + '/' + Number(iso.slice(5, 7)) + '/' + Number(iso.slice(8, 10)); };
  var ym = function (m) { return Number(m.slice(0, 4)) + '年' + Number(m.slice(5, 7)) + '月'; };
  var cur = '';
  var cell = function (tr, tag, t) { var c = document.createElement(tag); c.textContent = t; tr.appendChild(c); };
  var draw = function () {
    var ms = hyMonths(store);
    if (ms.indexOf(cur) < 0) cur = ms[0] || '';
    el('m').textContent = '';
    ms.forEach(function (m) {
      var o = document.createElement('option');
      o.value = m;
      o.textContent = ym(m);
      el('m').appendChild(o);
    });
    el('m').value = cur;
    mw.hidden = nw.hidden = !ms.length;
    var rows = hyOfMonth(store, cur);
    body.textContent = '';
    rows.forEach(function (x) {
      var tr = document.createElement('tr');
      [ymd(x.d), x.p || '―', x.w, x.t || '―', x.c || '―'].forEach(function (t) {
        var c = document.createElement('td');
        c.textContent = t;
        tr.appendChild(c);
      });
      var c = document.createElement('td');
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'ks-cal-b sk-del';
      b.textContent = '消す';
      b.setAttribute('data-id', String(x.id));
      b.setAttribute('aria-label', ymd(x.d) + ' の記録を消す');
      c.appendChild(b);
      tr.appendChild(c);
      body.appendChild(tr);
    });
    none.hidden = rows.length > 0;
    body.parentNode.parentNode.hidden = !rows.length;
    nb.textContent = '';
    hyCount(rows, td.types).forEach(function (x) {
      var tr = document.createElement('tr');
      cell(tr, 'td', x.t || td.noType);
      cell(tr, 'td', String(x.n));
      nb.appendChild(tr);
    });
    sum.textContent = String(rows.length);
    paper(rows);
  };
  // 月の集計表の紙：題の月（「◯月のヒヤリハット」の◯）・件数（紙に入らなかった分も入れた、その月の全部の数）・表は日付・場所・何が起きそうだったか・事故の型・対策
  // 対策をした日と委員会で話したことは手で書くので空のまま。入りきらない分は紙の下に1行
  var paper = function (rows) {
    var pt = document.querySelector('.pt-h');
    if (!pt) return;
    var m = pt.querySelector('.pt-m');
    if (m) m.textContent = rows.length ? String(Number(cur.slice(5, 7))) : '';
    var f = pt.querySelector('.pt-f dd');
    if (f) f.textContent = rows.length ? String(rows.length) + '件' : '';
    // 字は小さくせず折り返す。長い記録で A4 1枚をこえるときは入れる行をへらし（hyPaper）、使わない行はかくす
    var trs = pt.querySelectorAll('.pt-t tbody tr');
    var fit = hyPaper(rows, trs.length);
    var more = pt.querySelector('.hy-more');
    if (more) {
      more.textContent = rows.length > fit.n ? 'ほかの' + (rows.length - fit.n) + '件は画面の帳で見る' : '';
      more.hidden = rows.length <= fit.n;
    }
    Array.prototype.forEach.call(trs, function (tr, i) {
      tr.hidden = i >= fit.n + fit.blank;
      var x = i < fit.n ? rows[i] : null;
      tr.className = x ? 'hy-f' : '';
      var t = x ? [Number(x.d.slice(5, 7)) + '/' + Number(x.d.slice(8, 10)), x.p, x.w, x.t, x.c] : [];
      Array.prototype.forEach.call(tr.children, function (c, j) { c.textContent = t[j] || ''; });
    });
  };
  el('m').addEventListener('change', function () { cur = el('m').value; draw(); });
  tb.addEventListener('input', function () { msg.textContent = ''; });
  save.addEventListener('click', function () {
    if (hyFull(store)) { msg.textContent = td.full; return; }
    var next = hyPut(store, { d: el('d').value, p: el('p').value, w: el('w').value, t: el('t').value, c: el('c').value }, td.types);
    if (next === store) { msg.textContent = td.empty; return; }
    store = next;
    cur = hyMonth(el('d').value);
    hySave(store);
    ['p', 'w', 't', 'c'].forEach(function (k) { el(k).value = ''; });
    msg.textContent = td.done;
    draw();
  });
  body.addEventListener('click', function (e) {
    var b = e.target.closest('.sk-del');
    if (!b) return;
    store = hyDel(store, Number(b.getAttribute('data-id')));
    hySave(store);
    draw();
  });
  draw();
})();
