// 資格の期限をカレンダーに入れる .ics（RFC 5545）を作る。端末の中だけで作り、送らない
// koushin のページでは export を外して koushin.js の前に入れる（tests/ics.test.mjs が node で確かめる）
// その月にない日（うるう日・月末）は月末にそろえる
export function icsShift(d, y, m) {
  var t = new Date(d.getFullYear() + y, d.getMonth() + m, 1);
  t.setDate(Math.min(d.getDate(), new Date(t.getFullYear(), t.getMonth() + 1, 0).getDate()));
  return t;
}
// 修了した日から期限を出す。count が 'april' なら「修了した日以後の最初の4月1日から years 年以内」（防火・防災管理の再講習）
// 4月1日に修了した日はその日から数え、期限は years 年後の3月31日
export function icsLimit(d, years, count) {
  if (count === 'april') {
    var y = d.getMonth() < 3 || (d.getMonth() === 3 && d.getDate() === 1) ? d.getFullYear() : d.getFullYear() + 1;
    return new Date(y + years, 2, 31);
  }
  return icsShift(d, years, 0);
}
export function icsPad(n) { return (n < 10 ? '0' : '') + n; }
export function icsDay(d) { return d.getFullYear() + icsPad(d.getMonth() + 1) + icsPad(d.getDate()); }
export function icsStamp(d) {
  return d.getUTCFullYear() + icsPad(d.getUTCMonth() + 1) + icsPad(d.getUTCDate()) + 'T' + icsPad(d.getUTCHours()) + icsPad(d.getUTCMinutes()) + icsPad(d.getUTCSeconds()) + 'Z';
}
export function icsText(s) { return String(s).replace(/\\/g, '\\\\').replace(/;/g, '\\;').replace(/,/g, '\\,').replace(/\r?\n/g, '\\n'); }
// 1行75オクテットまで。こえたら CRLF と空白1つで折り返す（UTF-8 の字の途中では切らない）
export function icsFold(line) {
  var out = '';
  var n = 0;
  var lim = 75;
  for (var i = 0; i < line.length; i++) {
    var c = line.charCodeAt(i);
    var ch = line[i];
    var b = c < 0x80 ? 1 : c < 0x800 ? 2 : 3;
    if (c >= 0xd800 && c <= 0xdbff) { ch += line[++i]; b = 4; }
    if (n + b > lim) { out += '\r\n '; n = 1; }
    out += ch;
    n += b;
  }
  return out;
}
// 期限・6か月前・1か月前の予定（終日）。今日より前の日は入れない
export function icsEvents(name, lim, today, memo6) {
  var list = [
    { k: 'm6', d: icsShift(lim, 0, -6), t: name + 'の期限まで6か月', m: memo6 },
    { k: 'm1', d: icsShift(lim, 0, -1), t: name + 'の期限まで1か月', m: '' },
    { k: 'lim', d: lim, t: name + 'の期限', m: '' },
  ];
  return list.filter(function (e) { return e.d >= today; });
}
// 予定1つ分の行（VEVENT）。uid は「@」の前まで、memo は DESCRIPTION の文
export function icsVevent(uid, e, stamp, memo) {
  return [
    'BEGIN:VEVENT',
    'UID:' + uid + '@anzen-benricho.com',
    'DTSTAMP:' + stamp,
    'DTSTART;VALUE=DATE:' + icsDay(e.d),
    'DTEND;VALUE=DATE:' + icsDay(new Date(e.d.getFullYear(), e.d.getMonth(), e.d.getDate() + 1)),
    'SUMMARY:' + icsText(e.t),
    'DESCRIPTION:' + icsText(memo),
    'TRANSP:TRANSPARENT',
    'BEGIN:VALARM',
    'ACTION:DISPLAY',
    'DESCRIPTION:' + icsText(e.t),
    'TRIGGER;RELATED=START:PT9H',
    'END:VALARM',
    'END:VEVENT',
  ];
}
// VCALENDAR の外側でつつみ、1行ずつ折り返す
export function icsWrap(body) {
  var lines = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//anzen-benricho.com//koushin//JA', 'CALSCALE:GREGORIAN', 'METHOD:PUBLISH'].concat(body, ['END:VCALENDAR']);
  return lines.map(icsFold).join('\r\n') + '\r\n';
}
export function icsMake(o) {
  var stamp = icsStamp(o.now);
  var body = [];
  var ev = icsEvents(o.name, o.lim, o.today, o.memo6);
  for (var i = 0; i < ev.length; i++) {
    var e = ev[i];
    var memo = (e.m ? e.m + '\n' : '') + o.url;
    body = body.concat(icsVevent(o.key + '-' + icsDay(o.lim) + '-' + e.k, e, stamp, memo));
  }
  return icsWrap(body);
}
// 台帳の全部の行を1つの .ics に（#155）。items は { uid, name, lim }（daicho.mjs の daiCal）。DESCRIPTION は入口の URL だけ
export function icsMakeAll(o) {
  var stamp = icsStamp(o.now);
  var body = [];
  for (var j = 0; j < o.items.length; j++) {
    var it = o.items[j];
    var ev = icsEvents(it.name, it.lim, o.today, '');
    for (var i = 0; i < ev.length; i++) body = body.concat(icsVevent(it.uid + '-' + ev[i].k, ev[i], stamp, o.url));
  }
  return icsWrap(body);
}
