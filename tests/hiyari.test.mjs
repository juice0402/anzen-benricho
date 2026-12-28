// ヒヤリハットの帳（#143・#146・#148）：キーの名前・送らない・足すと消す・空なら残さない・500件まで・21分類にない型は空・字は HTML にしない・プライバシーポリシー
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { HY_KEY, HY_MAX, HY_PAPER, hyPut, hyDel, hyFull, hyMonth, hyMonths, hyOfMonth, hyCount, hyFyCount, hyLines, hyRowH, hyPaper } from '../src/client/hiyari.mjs';
import kihonPages from '../src/pages/kihon.mjs';
import { KIHON } from '../src/data/kihon/index.mjs';
import { tool } from '../src/pages/kihon-tools.mjs';

const p = KIHON.find((x) => x.slug === 'hiyari');
const types = p.toolData.types;
const read = (f) => readFileSync(new URL(`../${f}`, import.meta.url), 'utf8');

test('記録のキーは anzen-hiyari-v1。ほかの記録のキーとちがう', () => {
  assert.equal(HY_KEY, 'anzen-hiyari-v1');
  for (const f of ['src/client/sokutei.mjs', 'src/client/rec.js', 'src/client/daicho.mjs']) {
    try { assert.ok(!read(f).includes(HY_KEY), f); } catch (e) { if (e.code !== 'ENOENT') throw e; }
  }
});

test('入れた字を送らない（通信の関数を使わない）・innerHTML で入れない', () => {
  for (const f of ['src/client/hiyari.mjs', 'src/client/hiyari.js']) {
    const js = read(f);
    for (const w of ['fetch(', 'XMLHttpRequest', 'sendBeacon', 'WebSocket', 'navigator.share', '.submit(', 'new Image', 'innerHTML', 'insertAdjacentHTML', 'document.write']) assert.ok(!js.includes(w), `${f} に ${w}`);
  }
  assert.match(read('src/client/hiyari.js'), /textContent = t/);
});

test('事故の型は職場のあんぜんサイトの21分類で、月の集計表の紙と同じ', () => {
  assert.equal(types.length, 21);
  assert.deepEqual(types, p.sheet.tally.types);
});

test('足すと消す：同じ日・同じ文でも上書きせず足す。月の中は日付の順・同じ日は先のものが上', () => {
  const r = { d: '2026-11-30', p: '倉庫', w: '台車が足に当たりかけた', t: '激突され', c: '通路を分ける' };
  let s = hyPut([], r, types);
  s = hyPut(s, r, types);
  s = hyPut(s, { d: '2026-11-02', w: '脚立がぐらついた', t: '墜落・転落' }, types);
  s = hyPut(s, { d: '2026-10-05', w: '床が濡れていた' }, types);
  assert.equal(s.length, 4);
  const rows = hyOfMonth(s, '2026-11');
  assert.deepEqual(rows.map((x) => x.d), ['2026-11-02', '2026-11-30', '2026-11-30']);
  assert.ok(rows[1].id < rows[2].id);
  assert.equal(hyOfMonth(s, '2026-10')[0].t, '');
  s = hyDel(s, rows[1].id);
  assert.equal(s.length, 3);
  assert.equal(hyOfMonth(s, '2026-11').filter((x) => x.d === '2026-11-30').length, 1);
  s = hyPut(s, { d: '2026-12-02', w: 'あ' }, types);
  assert.equal(new Set(s.map((x) => x.id)).size, s.length, 'id は重ならない');
});

test('月は日付の年と月で分ける（年度では分けない）。えらべる月は記録のある月だけで新しい順', () => {
  assert.equal(hyMonth('2026-03-31'), '2026-03');
  assert.equal(hyMonth('2026-04-01'), '2026-04');
  let s = [];
  for (const d of ['2026-03-31', '2026-04-01', '2025-12-15', '2026-04-20', '2026-01-09']) s = hyPut(s, { d, w: 'x' }, types);
  assert.deepEqual(hyMonths(s), ['2026-04', '2026-03', '2026-01', '2025-12']);
  assert.deepEqual(hyMonths([]), []);
  assert.deepEqual(hyOfMonth(s, '2026-04').map((x) => x.d), ['2026-04-01', '2026-04-20']);
  assert.equal(hyOfMonth(s, '2026-02').length, 0, '記録のない月は0件');
  assert.equal(hyOfMonth(s, '2025-12').length, 1, '年がちがう12月はまざらない');
});

test('事故の型ごとの件数：多い順・同じ数なら21分類の並び・型なしは最後・0件の型は出さない', () => {
  let s = [];
  const add = (t, n) => { for (let i = 0; i < n; i++) s = hyPut(s, { d: '2026-11-10', w: 'x', t }, types); };
  add('', 5);
  add('転倒', 2);
  add('墜落・転落', 2);
  add('切れ・こすれ', 3);
  add('はさまれ・巻き込まれ', 1);
  const c = hyCount(hyOfMonth(s, '2026-11'), types);
  assert.deepEqual(c.map((x) => x.n), [3, 2, 2, 1, 5]);
  assert.equal(c[0].t, '切れ・こすれ');
  assert.ok(types.indexOf(c[1].t) < types.indexOf(c[2].t), '同じ数なら21分類の並び');
  assert.deepEqual([c[1].t, c[2].t], ['墜落・転落', '転倒'], '先に残した転倒より、21分類で前の墜落・転落が上');
  assert.equal(c[4].t, '', '型なしは最後');
  assert.equal(c.reduce((a, x) => a + x.n, 0), 13, '件数の合計はその月の件数');
  assert.equal(c.length, 5);
  assert.deepEqual(hyCount([], types), []);
  assert.equal(p.toolData.noType, '型なし');
});

test('日付か「何が起きそうだったか」が空なら残さない', () => {
  const s0 = [];
  assert.equal(hyPut(s0, { d: '', w: '転びかけた' }, types), s0);
  assert.equal(hyPut(s0, { d: '2026-12-01', w: '   ' }, types), s0);
  assert.equal(hyPut(s0, { d: '12/1', w: '転びかけた' }, types), s0);
});

test('500件まで。こえたら残さない（だまって古いものを消さない）', () => {
  assert.equal(HY_MAX, 500);
  let s = [];
  for (let i = 0; i < 500; i++) s = hyPut(s, { d: '2026-12-01', w: `x${i}` }, types);
  assert.equal(s.length, 500);
  assert.ok(hyFull(s));
  const s2 = hyPut(s, { d: '2026-12-02', w: 'もう1件' }, types);
  assert.equal(s2, s);
  assert.equal(s2[0].w, 'x0');
  assert.match(p.toolData.full, /古い記録を消してから/);
});

test('21分類にない型は空にする。字は長さで切り、HTML のまま残すだけ（画面は textContent）', () => {
  const s = hyPut([], { d: '2026-12-01', p: '<b>倉庫</b>'.repeat(5), w: '<img src=x onerror=alert(1)>', t: '転び', c: 'あ'.repeat(50) }, types);
  assert.equal(s[0].t, '');
  assert.equal(s[0].p.length, 20);
  assert.equal(s[0].c.length, 40);
  assert.equal(hyPut([], { d: '2026-12-01', w: 'い'.repeat(80) }, types)[0].w.length, 60);
});

test('ページ：欄の maxlength・例文の placeholder なし・頭の1行は26字まで・部品と動きを入れる', () => {
  const html = tool(p);
  assert.match(html, /data-tool="hiyari"/);
  assert.match(html, /id="hy-p" type="text" inputmode="text" maxlength="20"/);
  assert.match(html, /id="hy-w" type="text" inputmode="text" maxlength="60"/);
  assert.match(html, /id="hy-c" type="text" inputmode="text" maxlength="40"/);
  assert.ok(!html.includes('placeholder'));
  assert.ok(p.toolData.head.length <= 26);
  assert.match(p.toolData.head, /人の名前は書かない/);
  assert.match(read('src/pages/kihon.mjs'), /p\.tool === 'hiyari'/);
  assert.match(read('src/client/kihon.js'), /:not\(\[data-tool="hiyari"\]\)/);
});

test('ページ：月の欄は select（付箋や四角いボタンの切りかえにしない）。月の欄と件数の表は0件では出さない（hidden）', () => {
  const html = tool(p);
  assert.match(html, /<div class="kt-in hy-mw" hidden><label for="hy-m">月<select id="hy-m"><\/select>/);
  assert.match(html, /<div class="sk-wrap hy-nw" hidden><table class="sk-t hy-n">/);
  assert.match(html, /この月の件数/);
  const js = read('src/client/hiyari.js');
  assert.match(js, /mw\.hidden = nw\.hidden = !ms\.length/);
  assert.match(js, /hyOfMonth\(store, cur\)/);
});

test('プライバシーポリシーの STORED にヒヤリハットの帳がある', () => {
  assert.match(read('src/pages/info.mjs'), /const STORED = \[[^\n]*ヒヤリハットの帳に残した記録/);
});

// その3（#148）：月の集計表の紙に入れて印刷
const max = p.sheet.tally.rows;
const short = (n) => Array.from({ length: n }, (_, i) => ({ id: i + 1, d: `2026-12-${String(i % 28 + 1).padStart(2, '0')}`, p: '倉庫', w: '台車でぶつかりかけた', t: '激突', c: '鏡を付ける' }));
const long = (n) => short(n).map((x) => ({ ...x, p: 'あ'.repeat(20), w: 'い'.repeat(60), c: 'う'.repeat(40) }));
const sumH = (rows, n) => rows.slice(0, n).reduce((a, x) => a + hyRowH(x), 0);

test('紙：記録は tally.rows（いまは10行）まで。こえた分は紙の下に1行・記録のない月は白紙の紙のまま', () => {
  assert.equal(max, 10);
  assert.deepEqual(hyPaper([], max), { n: 0, blank: 10 });
  assert.deepEqual(hyPaper(short(5), max), { n: 5, blank: 5 });
  assert.deepEqual(hyPaper(short(10), max), { n: 10, blank: 0 });
  assert.deepEqual(hyPaper(short(12), max), { n: 10, blank: 0 });
  assert.deepEqual(hyPaper(short(30), max), { n: 10, blank: 0 });
  const js = read('src/client/hiyari.js');
  assert.match(js, /'ほかの' \+ \(rows\.length - fit\.n\) \+ '件は画面の帳で見る'/);
  assert.match(js, /more\.hidden = rows\.length <= fit\.n/);
  // 件数の欄はその月の全部の数（紙に入らなかった分も）。0件なら題の月も件数も空
  assert.match(js, /f\.textContent = rows\.length \? String\(rows\.length\) \+ '件' : ''/);
  assert.match(js, /paper\(rows\)/);
});

test('紙：字は小さくせず折り返す。長い記録は入れる行をへらし、A4 1枚の高さ（白紙の10行ぶん）をこえない', () => {
  for (const rows of [short(3), short(10), short(12), long(1), long(4), long(12), [...long(2), ...short(9)]]) {
    const f = hyPaper(rows, max);
    assert.ok(f.n + f.blank <= max);
    const used = sumH(rows, f.n) + f.blank * HY_PAPER.row + (rows.length > f.n ? HY_PAPER.row : 0);
    assert.ok(used <= HY_PAPER.row * max + 1e-9, `${rows.length}件 → ${used}`);
    assert.ok(f.n >= 1 || !rows.length);
  }
  assert.ok(hyPaper(long(12), max).n < max);
  // 行の数：全角は1字、半角の英数字は0.65字。句読点は行の頭に来ない
  assert.equal(hyLines('', 3.7), 1);
  assert.equal(hyLines('あいう', 3.7), 1);
  assert.equal(hyLines('あいうえ', 3.7), 2);
  assert.equal(hyLines('あいう、', 3.7), 2);
  assert.equal(hyLines('はさまれ・巻き込まれ', HY_PAPER.cap.t), 3);
  assert.equal(hyLines('LED', 3.7), 1);
  // 字を小さくしない：紙の表の字の大きさは前のまま（2.5cqw）・行の間と列の幅は HY_PAPER と同じ数
  const css = read('src/styles/base.css');
  assert.match(css, /\.pt-t \{ font-size: 2\.5cqw; table-layout: fixed; \}/);
  assert.match(css, /\.pt-h \.pt-t td \{ line-height: 1\.4; overflow-wrap: anywhere; \}/);
  assert.match(css, /\.pt-h \.pt-t tr\.hy-f td \{ height: 5cqw; \}/);
  assert.equal(HY_PAPER.line, 2.5 * 1.4);
  const w = [2, 3, 4, 5].map((i) => Number(css.match(new RegExp(`\\.pt-t th:nth-child\\(${i}\\) \\{ width: (\\d+)%; \\}`))[1]));
  ['p', 'w', 't', 'c'].forEach((k, i) => assert.ok(HY_PAPER.cap[k] <= (86 * w[i] / 100 - 1.85) / 2.5, `${k} の字の数`));
});

test('紙：日付・場所・何が起きそうだったか・事故の型・対策を入れ、対策をした日と委員会で話したことは空のまま。字は textContent', () => {
  const html = kihonPages().find((x) => x.path === '/kihon/hiyari/').html;
  const paper = html.match(/<div class="psheet pt pt-h"[\s\S]*?<p class="ps-foot/)[0];
  assert.match(paper, /<p class="ps-note hy-more" hidden><\/p>/);
  assert.equal((paper.match(/<tbody>[\s\S]*?<\/tbody>/)[0].match(/<tr>/g) || []).length, max);
  assert.equal(p.sheet.tally.fill, 'hiyari');
  // 紙の下の事故の型は21分類（この並び・名前のまま）
  assert.deepEqual([...paper.match(/<p class="pt-types">([\s\S]*?)<\/p>/)[1].matchAll(/<span>([^<]*)<\/span>/g)].map((m) => m[1]), types);
  const js = read('src/client/hiyari.js');
  assert.match(js, /\[Number\(x\.d\.slice\(5, 7\)\) \+ '\/' \+ Number\(x\.d\.slice\(8, 10\)\), x\.p, x\.w, x\.t, x\.c\]/);
  assert.match(js, /c\.textContent = t\[j\] \|\| ''/);
});

// #176：1年の実施記録の表の「ヒヤリハット」の欄。表の年度のその月の件数（4〜12月は年度の年、1〜3月は次の年）
test('年度の月の件数：2026年度の4月は 2026-04、1月は 2027-01、3月は 2027-03。ほかの年度は数えない', () => {
  const l = [
    { id: 1, d: '2026-04-10', w: 'a' }, { id: 2, d: '2027-01-05', w: 'b' }, { id: 3, d: '2027-03-31', w: 'c' },
    { id: 4, d: '2026-11-02', w: 'd' }, { id: 5, d: '2026-11-30', w: 'e' }, { id: 6, d: '2025-11-15', w: 'f' },
    { id: 7, d: '2026-01-20', w: 'g' }, { id: 8, d: '2027-04-01', w: 'h' },
  ];
  assert.equal(hyFyCount(l, 2026, 4), 1);
  assert.equal(hyFyCount(l, 2026, 1), 1);
  assert.equal(hyFyCount(l, 2026, 3), 1);
  assert.equal(hyFyCount(l, 2026, 11), 2);
  assert.equal(hyFyCount(l, 2025, 11), 1);
  assert.equal(hyFyCount(l, 2025, 1), 1);
  assert.equal(hyFyCount(l, 2026, 5), 0);
  assert.equal(hyFyCount([], 2026, 11), 0);
});

test('1年の実施記録のページは帳を読むだけ：hiyari.mjs を rec の前に入れ、0件は空欄・保存しない', async () => {
  const { default: kirokuPage } = await import('../src/pages/kiroku.mjs');
  const { ALL_THEMES } = await import('../src/data/themes.mjs');
  const html = kirokuPage(ALL_THEMES).html;
  assert.ok(html.includes('function hyFyCount('), 'hiyari.mjs を export を外して入れる');
  assert.ok(html.indexOf('function hyFyCount(') < html.indexOf("querySelector('.kr-t')"), 'rec.js より前');
  assert.ok(html.includes('ヒヤリハットは帳に残した件数'), '紙の下の注記');
  const rec = read('src/client/rec.js');
  assert.match(rec, /typeof hyLoad === 'function'/);
  assert.match(rec, /if \(hn\) tds\[5\]\.textContent = hn \+ '件'/);
  assert.ok(!/hySave/.test(rec), 'rec.js は帳に書かない');
});

test('トップと業種のページには帳の部品を入れない', async () => {
  const home = read('src/pages/home.mjs');
  const theme = read('src/pages/theme.mjs');
  assert.ok(!home.includes("clientLib('hiyari')") && !theme.includes("clientLib('hiyari')"));
});
