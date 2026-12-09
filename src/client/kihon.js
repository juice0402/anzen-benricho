(function () {
  var sel = { g: null, n: null };
  try { sel.g = localStorage.getItem('gyoshu'); sel.n = localStorage.getItem('ninzu'); } catch (e) {}
  var box = document.querySelector('.kp');
  var out = document.querySelector('.kres');
  var rulesEl = document.querySelector('.kres-d');
  var rules = rulesEl ? JSON.parse(rulesEl.textContent) : [];
  var need = box ? (box.getAttribute('data-need') || '').split(' ').filter(Boolean) : [];
  function has(list, v) { return !list || (v && list.indexOf(v) > -1); }
  function fits(w) { return !w || (has(w.g, sel.g) && has(w.n, sel.n)); }
  function show(el) {
    var g = el.getAttribute('data-g'), n = el.getAttribute('data-n');
    return (!g || !sel.g || g.split(' ').indexOf(sel.g) > -1) && (!n || !sel.n || n.split(' ').indexOf(sel.n) > -1);
  }
  function apply() {
    Array.prototype.forEach.call(document.querySelectorAll('.kp [data-g], .kp [data-n]'), function (b) {
      var d = b.hasAttribute('data-g') ? 'g' : 'n';
      b.setAttribute('aria-pressed', b.getAttribute('data-' + d) === sel[d] ? 'true' : 'false');
    });
    Array.prototype.forEach.call(document.querySelectorAll('main [data-g]:not(button), main [data-n]:not(button)'), function (el) { el.hidden = !show(el); });
    if (!out) return;
    var ready = need.every(function (d) { return sel[d]; });
    var hit = null;
    if (ready) for (var i = 0; i < rules.length; i++) if (fits(rules[i].when)) { hit = rules[i]; break; }
    out.textContent = hit ? hit.text : out.getAttribute('data-empty');
    out.classList.toggle('on', !!hit);
  }
  if (box) {
    box.addEventListener('click', function (e) {
      var b = e.target.closest('button');
      if (!b) return;
      var d = b.hasAttribute('data-g') ? 'g' : 'n';
      sel[d] = b.getAttribute('data-' + d);
      try { localStorage.setItem(d === 'g' ? 'gyoshu' : 'ninzu', sel[d]); } catch (e2) {}
      apply();
    });
  }
  apply();

  // 掲示：役目と名前（名前は端末の中だけ。送らない）
  var kd = document.querySelector('.kk-d');
  if (kd) {
    var roles = JSON.parse(kd.textContent);
    var role = document.getElementById('kk-role'), name = document.getElementById('kk-name');
    var put = function (k, v) { var el = document.querySelector('[data-kk="' + k + '"]'); if (el) el.textContent = v; };
    var draw = function () {
      var r = roles[+role.value] || roles[0];
      put('role', r.name);
      put('name', name.value.trim() || '　');
      var ol = document.querySelector('[data-kk="duties"]');
      ol.textContent = '';
      r.duties.forEach(function (d) { var li = document.createElement('li'); li.textContent = d; ol.appendChild(li); });
    };
    role.addEventListener('change', draw);
    name.addEventListener('input', draw);
  }

  // 年間計画の紙：えらんだ業種の表だけ見せる（表はページに4つ入っている。えらばないときは空欄の表）
  var pn = document.querySelector('.pn-pick');
  if (pn) {
    var pnShow = function () {
      var bodies = document.querySelectorAll('tbody[data-pg]'), hit = false;
      Array.prototype.forEach.call(bodies, function (b) { if (sel.g && b.getAttribute('data-pg') === sel.g) hit = true; });
      Array.prototype.forEach.call(bodies, function (b) { b.hidden = b.getAttribute('data-pg') !== (hit ? sel.g : ''); });
      Array.prototype.forEach.call(pn.querySelectorAll('button'), function (b) { b.setAttribute('aria-pressed', hit && b.getAttribute('data-pg') === sel.g ? 'true' : 'false'); });
    };
    pn.addEventListener('click', function (e) {
      var b = e.target.closest('button');
      if (!b) return;
      sel.g = b.getAttribute('data-pg');
      try { localStorage.setItem('gyoshu', sel.g); } catch (e3) {}
      pnShow();
    });
    pnShow();
  }

  var pb = document.querySelector('.print-btn');
  if (pb) pb.addEventListener('click', function () { window.print(); });

  // 用紙が何枚かあるページ（ヒヤリハット）：報告書・記入例・集計表から1枚。えらんだ1枚だけ見せて印刷する
  // 報告書は画面で書いた字を紙の欄に入れるだけ（送らない・保存しない）。記入例はえらんだ業種のもの
  var ps = document.querySelector('.ps-pick');
  if (ps) {
    var cur = 'form';
    var psShow = function () {
      var hasRei = false;
      Array.prototype.forEach.call(document.querySelectorAll('[data-psv]'), function (el) {
        var on = el.getAttribute('data-psv') === cur;
        if (on && el.hasAttribute('data-pr')) on = !!sel.g && el.getAttribute('data-pr').split(' ').indexOf(sel.g) > -1;
        if (on && el.hasAttribute('data-pr')) hasRei = true;
        if (on && el.classList.contains('pr-none')) on = !sel.g;
        el.hidden = !on;
      });
      Array.prototype.forEach.call(ps.querySelectorAll('button'), function (b) { b.setAttribute('aria-pressed', b.getAttribute('data-ps') === cur ? 'true' : 'false'); });
      if (pb) pb.hidden = cur === 'rei' && !hasRei;
    };
    ps.addEventListener('click', function (e) {
      var b = e.target.closest('button');
      if (!b) return;
      cur = b.getAttribute('data-ps');
      psShow();
    });
    if (box) box.addEventListener('click', function () { setTimeout(psShow, 0); });
    psShow();
    var pfIn = document.querySelector('.pf-in');
    if (pfIn) {
      var pfPut = function (f) {
        var dd = document.querySelector('[data-pf="' + f.id.slice(3) + '"]');
        if (dd) dd.textContent = f.value;
      };
      pfIn.addEventListener('input', function (e) { if (e.target.id && e.target.id.indexOf('pf-') === 0) pfPut(e.target); });
      pfIn.querySelector('.pf-clear').addEventListener('click', function () {
        Array.prototype.forEach.call(pfIn.querySelectorAll('input, textarea'), function (f) { f.value = ''; pfPut(f); });
      });
      // 戻るボタンなどでブラウザが入力を残したときも、紙と合わせる
      Array.prototype.forEach.call(pfIn.querySelectorAll('input, textarea'), pfPut);
    }
  }
  // 議事録の紙（#80）：書いた字を紙の欄に入れるだけ（送らない・保存しない）。月のテーマをえらぶと議題に、そのテーマの議題が入る
  var pj = document.querySelector('.pj-in');
  if (pj) {
    var pjG = JSON.parse(document.querySelector('.pj-d').textContent);
    var pjPut = function (f) {
      var el = document.querySelector('[data-pj="' + f.id.slice(3) + '"]');
      if (el) el.textContent = f.value;
    };
    var pjFields = function () { return pj.querySelectorAll('input, textarea'); };
    var pjTheme = function (slug) {
      var g = pjG[slug];
      if (!g) return;
      Array.prototype.forEach.call(pj.querySelectorAll('[id^="pj-g"]'), function (f, i) { f.value = g[i] || ''; pjPut(f); });
    };
    pj.addEventListener('input', function (e) { if (e.target.id && e.target.id.indexOf('pj-') === 0 && e.target.id !== 'pj-t') pjPut(e.target); });
    var pjSel = document.getElementById('pj-t');
    pjSel.addEventListener('change', function () { pjTheme(pjSel.value); });
    pj.querySelector('.pj-clear').addEventListener('click', function () {
      pjSel.value = '';
      Array.prototype.forEach.call(pjFields(), function (f) { f.value = ''; pjPut(f); });
    });
    // 戻るボタンなどでブラウザが入力を残したときも、紙と合わせる
    Array.prototype.forEach.call(pjFields(), pjPut);
    // 月のページから ?t=<テーマ> で来たら、そのテーマをえらんだ形で開く
    var pjQ = (location.search.match(/[?&]t=([a-z0-9-]+)/) || [])[1];
    if (pjQ && pjG[pjQ]) { pjSel.value = pjQ; pjTheme(pjQ); }
  }
  // 計算の道具（測る記録帳は sokutei.js、ヒヤリハットの帳は hiyari.js が受けもつ）
  var tb = document.querySelector('.ktool:not([data-tool="sokutei"]):not([data-tool="hiyari"])');
  if (tb) {
    var td = JSON.parse(tb.querySelector('.kt-d').textContent);
    var ko = tb.querySelector('.kt-out');
    var val = function (id) { var e = document.getElementById(id); return e ? e.value : ''; };
    var line = function (a, b) { return '<p><b>' + a + '</b>' + (b ? '<span>' + b + '</span>' : '') + '</p>'; };
    var esc = function (x) { return String(x).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
    var calc = {
      toilet: function () {
        var cnt = function (id) { return Math.max(0, Math.floor(+val(id) || 0)); };
        var m = cnt('kt-m'), f = cnt('kt-f'), k = cnt('kt-k');
        if (!m && !f) return '';
        var law = td.law[sel.g === 'jimusho' ? 'jimusho' : 'other'];
        var h = '';
        if (m + f <= td.small.max) h += line(esc(td.small.text), law.small) + '<p class="kt-law">男女別にするときの数</p>';
        td.rows.forEach(function (r) {
          var n = r.who === 'm' ? m : f;
          if (!n) return;
          var rest = n - k * td.kojitsu.minus;
          if (rest <= 0) { h += line(esc(r.label) + '　1個以上', '個室で引いたあとの人数が0以下のときの数え方は、労働基準監督署に確認'); return; }
          var c = Math.max(td.kojitsu.min, Math.ceil(rest / r.per));
          h += line(esc(r.label) + '　' + c + '個以上', '1個を' + r.per + '人以内ごとに' + (k ? '（独立個室型' + k + '個ぶん、' + (k * td.kojitsu.minus) + '人を引いて数える）' : ''));
        });
        return h + '<p class="kt-law">' + esc(law.base) + (k ? '・' + esc(law.kojitsu) : '') + '</p>';
      },
      shishobyo: function () {
        var a = val('kt-a'), b = val('kt-b'), dead = document.getElementById('kt-x').checked;
        if (!a || (!b && !dead)) return '';
        var r;
        if (dead) r = td.rules[0];
        else {
          var gap = Math.round((Date.parse(b) - Date.parse(a)) / 864e5);
          if (gap < 0) return line('もどった日が、けがの日より前になっています', '');
          var days = Math.max(0, gap - 1);
          r = td.rules.filter(function (x) { var w = x.when; return w !== 'death' && (w.minDays === undefined || days >= w.minDays) && (w.maxDays === undefined || days <= w.maxDays); })[0];
          var head = '休んだ日数　' + days + '日';
        }
        if (!r.form) return line(head, '') + line(esc(r.text), '');
        var due = r.due;
        if (r.quarters) { var mo = +a.slice(5, 7), y = +a.slice(0, 4); var q = r.quarters.filter(function (x) { return mo >= x.from && mo <= x.to; })[0]; due = (q.due.indexOf('翌年') === 0 ? (y + 1) + '年' + q.due.slice(2) : y + '年' + q.due) + 'まで（' + q.from + '〜' + q.to + '月分をまとめて）'; }
        return (head ? line(head, '') : '') + line(esc(r.form), '期限：' + esc(due));
      },
      part: function () {
        var c = tb.querySelector('input[name="kt-t"]:checked'), h = +val('kt-hr'), n = +val('kt-nr');
        if (!c || !h || !n) return '';
        var t = td.term[+c.value], sp = document.getElementById('kt-s').checked;
        var ok = t.ok || (sp && t.tokutei), r = h / n;
        var key = ok && r >= td.must ? 'must' : ok && r >= td.want ? 'want' : 'none';
        return line(esc(td.text[key]), '週の時間は通常の労働者の' + Math.round(r * 100) + '%');
      },
      mazenai: function () {
        var a = val('kt-a'), b = val('kt-b');
        if (!a || !b) return '';
        var r = td.rules.filter(function (x) {
          if (x.any) return a === x.any || b === x.any;
          if (x.pair) return (a === x.pair[0] && x.pair[1].indexOf(b) > -1) || (b === x.pair[0] && x.pair[1].indexOf(a) > -1);
          if (x.same) return a === b;
          return true;
        })[0];
        return line(esc(r.text), esc(r.sub || ''));
      },
      kanrisha: function () {
        var c = tb.querySelector('input[name="kt-k"]:checked');
        if (!c) return '';
        var k = td.kinds[+c.value], mk = document.getElementById('kt-mk').checked, pp = document.getElementById('kt-pp').checked;
        var h = line(esc(k.text), esc(k.need && mk ? td.make : k.sub));
        if (k.need && pp) h += line(esc(td.ppe.text), esc(td.ppe.sub));
        if (k.need && mk) h += '<p class="kt-law">' + esc(td.makeNote) + '</p>';
        return h;
      },
    }[tb.getAttribute('data-tool')];
    var run = function () { var h = calc(); ko.innerHTML = h; ko.hidden = !h; };
    tb.addEventListener('input', run);
    tb.addEventListener('change', run);
    if (box) box.addEventListener('click', function () { setTimeout(run, 0); });
  }
})();

// 「職場で確かめる」などのチェック欄（checkBlock の .sec-todo .todo）で付けたチェックを端末に残す（#159）
// localStorage の anzen-kihon-todo-v1 に { <ページのパス>: [チェックした行の文] }。文で覚える（データの文を直したら外れてよい）。送らない
(function () {
  var KEY = 'anzen-kihon-todo-v1';
  var boxes = document.querySelectorAll('.sec-todo .todo input[type="checkbox"]');
  if (!boxes.length) return;
  var path = location.pathname.replace(/index\.html$/, '');
  function text(b) { var s = b.parentNode.querySelector('span'); return s ? s.textContent : ''; }
  function load() {
    try { var o = JSON.parse(localStorage.getItem(KEY) || '{}'); return o && typeof o === 'object' && !Array.isArray(o) ? o : {}; } catch (e) { return {}; }
  }
  var saved = load()[path];
  if (Array.isArray(saved)) Array.prototype.forEach.call(boxes, function (b) { b.checked = saved.indexOf(text(b)) > -1; });
  function save() {
    var o = load(), on = [];
    Array.prototype.forEach.call(boxes, function (b) { if (b.checked && on.indexOf(text(b)) < 0) on.push(text(b)); });
    if (on.length) o[path] = on; else delete o[path];
    try {
      if (Object.keys(o).length) localStorage.setItem(KEY, JSON.stringify(o)); else localStorage.removeItem(KEY);
    } catch (e) {}
  }
  Array.prototype.forEach.call(boxes, function (b) { b.addEventListener('change', save); });
})();
