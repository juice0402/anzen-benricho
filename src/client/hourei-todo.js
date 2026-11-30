// 法改正のページの「職場ですること」のチェックを端末に残す（#141）
// localStorage の anzen-hourei-todo-v1 に { <改正の slug>: [チェックした行の文] }。送らない
(function () {
  var KEY = 'anzen-hourei-todo-v1';
  var ul = document.querySelector('.sec-todo .todo[data-k]');
  if (!ul) return;
  var slug = ul.getAttribute('data-k');
  var boxes = ul.querySelectorAll('input[type="checkbox"]');
  function text(b) { var s = b.parentNode.querySelector('span'); return s ? s.textContent : ''; }
  function load() {
    try { var o = JSON.parse(localStorage.getItem(KEY) || '{}'); return o && typeof o === 'object' && !Array.isArray(o) ? o : {}; } catch (e) { return {}; }
  }
  var saved = load()[slug];
  if (Array.isArray(saved)) Array.prototype.forEach.call(boxes, function (b) { b.checked = saved.indexOf(text(b)) > -1; });
  function save() {
    var o = load(), on = [];
    Array.prototype.forEach.call(boxes, function (b) { if (b.checked) on.push(text(b)); });
    if (on.length) o[slug] = on; else delete o[slug];
    try {
      if (Object.keys(o).length) localStorage.setItem(KEY, JSON.stringify(o)); else localStorage.removeItem(KEY);
    } catch (e) {}
  }
  Array.prototype.forEach.call(boxes, function (b) { b.addEventListener('change', save); });
})();
