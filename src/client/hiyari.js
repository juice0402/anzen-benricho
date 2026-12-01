// ヒヤリハットの帳（#143）：入れて「帳に残す」で端末の中だけに残し、下に一覧（localStorage anzen-hiyari-v1。送らない）
// 部品は hiyari.mjs（ページではこのスクリプトの前に入る）。字は textContent で入れる（HTML にしない）
(function () {
  var tb = document.querySelector('.ktool[data-tool="hiyari"]');
  if (!tb) return;
  var td = JSON.parse(tb.querySelector('.kt-d').textContent);
  var save = tb.querySelector('.hy-save');
  var msg = tb.querySelector('.hy-msg');
  var body = tb.querySelector('.hy-body');
  var none = tb.querySelector('.hy-none');
  var el = function (k) { return document.getElementById('hy-' + k); };
  var store = hyLoad();
  if (!el('d').value) el('d').value = hyToday();
  var ymd = function (iso) { return Number(iso.slice(0, 4)) + '/' + Number(iso.slice(5, 7)) + '/' + Number(iso.slice(8, 10)); };
  var draw = function () {
    var rows = hyRows(store);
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
  };
  tb.addEventListener('input', function () { msg.textContent = ''; });
  save.addEventListener('click', function () {
    if (hyFull(store)) { msg.textContent = td.full; return; }
    var next = hyPut(store, { d: el('d').value, p: el('p').value, w: el('w').value, t: el('t').value, c: el('c').value }, td.types);
    if (next === store) { msg.textContent = td.empty; return; }
    store = next;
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
