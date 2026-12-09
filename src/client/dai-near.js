// トップの「資格の期限が近い人」（#153）：資格の期限の台帳（daicho.mjs・anzen-shikaku-v1）を読むだけ。保存しない・送らない
// 期限まで180日以内か期限切れの行があるときだけ、隠した1行に人数といちばん近い行の残りを入れて出す。保存が使えないときは何も出さない
(function () {
  var p = document.querySelector('.dai-near');
  var a = p && p.querySelector('a');
  if (!a) return;
  var n = new Date();
  var rows = daiRows(daiLoad(), new Date(n.getFullYear(), n.getMonth(), n.getDate())).filter(function (x) { return x.left <= 180; });
  if (!rows.length) return;
  var l = rows[0].left;
  a.textContent = '資格の期限が近い人 ' + rows.length + '人・' + (l < 1 ? daiLeft(l) : 'あと' + daiLeft(l));
  p.hidden = false;
})();
