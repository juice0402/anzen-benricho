// うちの洗剤の表（#161）：呼び名と種類を入れて「表に残す」で端末の中だけに残し、下に表（localStorage anzen-senzai-v1。送らない）
// 部品は senzai.mjs（ページではこのスクリプトの前に入る）。字は textContent で入れる（HTML にしない）
// 置き場の紙（.sz-p）には種類ごとの呼び名（szSheet。#178）。表と同じときに描き直す
// 表の下の sz-out に、表の中のまぜると危ない組み合わせ（szPairs。#163）。文は toolData.rules の text のまま
(function () {
  var tb = document.querySelector('.ktool[data-tool="mazenai"]');
  if (!tb) return;
  var td = JSON.parse(tb.querySelector('.kt-d').textContent);
  var sz = td.senzai;
  var keys = td.types.map(function (x) { return x.k; });
  var name = function (k) { for (var i = 0; i < td.types.length; i++) if (td.types[i].k === k) return td.types[i].t; return ''; };
  var n = document.getElementById('sz-n');
  var t = document.getElementById('sz-t');
  var save = tb.querySelector('.sz-save');
  var msg = tb.querySelector('.sz-msg');
  var body = tb.querySelector('.sz-body');
  var none = tb.querySelector('.sz-none');
  var out = tb.querySelector('.sz-out');
  var kami = document.querySelector('.sz-p');
  var store = szLoad();
  // 紙：0件なら入れ物ごと出さない
  var paper = function () {
    if (!kami) return;
    var r = szSheet(store, td.types);
    var ul = kami.querySelector('.sz-pl');
    var more = kami.querySelector('.sz-more');
    ul.textContent = '';
    r.rows.forEach(function (s) {
      var li = document.createElement('li');
      li.textContent = s;
      ul.appendChild(li);
    });
    more.textContent = r.rest ? 'ほかの' + r.rest + '件は画面の表で見る' : '';
    more.hidden = !r.rest;
    kami.hidden = !r.rows.length;
  };
  var draw = function () {
    body.textContent = '';
    store.forEach(function (x) {
      var tr = document.createElement('tr');
      [x.n, name(x.t)].forEach(function (s) {
        var c = document.createElement('td');
        c.textContent = s;
        tr.appendChild(c);
      });
      var c = document.createElement('td');
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'ks-cal-b sk-del';
      b.textContent = '消す';
      b.setAttribute('data-id', String(x.id));
      b.setAttribute('aria-label', x.n + ' を消す');
      c.appendChild(b);
      tr.appendChild(c);
      body.appendChild(tr);
    });
    out.textContent = '';
    szPairs(store, td.rules).forEach(function (s) {
      var p = document.createElement('p');
      var w = document.createElement('b');
      w.textContent = s;
      p.appendChild(w);
      out.appendChild(p);
    });
    out.hidden = !out.firstChild;
    none.hidden = store.length > 0;
    body.parentNode.parentNode.hidden = !store.length;
    paper();
  };
  n.addEventListener('input', function () { msg.textContent = ''; });
  t.addEventListener('change', function () { msg.textContent = ''; });
  save.addEventListener('click', function () {
    if (szFull(store)) { msg.textContent = sz.full; return; }
    var next = szPut(store, { n: n.value, t: t.value }, keys);
    if (next === store) { msg.textContent = sz.empty; return; }
    store = next;
    szSave(store);
    n.value = '';
    t.value = '';
    msg.textContent = sz.done;
    draw();
  });
  body.addEventListener('click', function (e) {
    var b = e.target.closest('.sk-del');
    if (!b) return;
    store = szDel(store, Number(b.getAttribute('data-id')));
    szSave(store);
    draw();
  });
  draw();
})();
