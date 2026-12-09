// うちの洗剤の表（#161）：キーの名前・送らない・足すと消す・呼び名が空なら残さない・30件まで・types にない種類は残さない・字は HTML にしない・プライバシーポリシー
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { SZ_KEY, SZ_MAX, szPut, szDel, szFull } from '../src/client/senzai.mjs';
import kihonPages from '../src/pages/kihon.mjs';
import { KIHON } from '../src/data/kihon/index.mjs';
import { tool } from '../src/pages/kihon-tools.mjs';

const p = KIHON.find((x) => x.slug === 'mazenai');
const keys = p.toolData.types.map((x) => x.k);
const read = (f) => readFileSync(new URL(`../${f}`, import.meta.url), 'utf8');

test('記録のキーは anzen-senzai-v1。ほかの記録のキーとちがう', () => {
  assert.equal(SZ_KEY, 'anzen-senzai-v1');
  for (const f of ['src/client/sokutei.mjs', 'src/client/hiyari.mjs', 'src/client/rec.js', 'src/client/daicho.mjs', 'src/client/kihon.js']) {
    try { assert.ok(!read(f).includes(SZ_KEY), f); } catch (e) { if (e.code !== 'ENOENT') throw e; }
  }
});

test('入れた字を送らない（通信の関数を使わない）・innerHTML で入れない', () => {
  for (const f of ['src/client/senzai.mjs', 'src/client/senzai.js']) {
    const js = read(f);
    for (const w of ['fetch(', 'XMLHttpRequest', 'sendBeacon', 'WebSocket', 'navigator.share', '.submit(', 'new Image', 'innerHTML', 'insertAdjacentHTML', 'document.write']) assert.ok(!js.includes(w), `${f} に ${w}`);
  }
  assert.match(read('src/client/senzai.js'), /c\.textContent = s/);
});

test('足すと消す：同じ呼び名でも上書きせず足す・消すとその1行だけ消える', () => {
  let s = szPut([], { n: 'トイレの洗剤', t: 'san' }, keys);
  s = szPut(s, { n: 'トイレの洗剤', t: 'san' }, keys);
  s = szPut(s, { n: '  台所の漂白剤 ', t: 'enso' }, keys);
  assert.equal(s.length, 3);
  assert.deepEqual(s.map((x) => x.id), [1, 2, 3]);
  assert.equal(s[2].n, '台所の漂白剤');
  s = szDel(s, 2);
  assert.deepEqual(s.map((x) => x.id), [1, 3]);
  s = szPut(s, { n: '床の洗剤', t: 'alkali' }, keys);
  assert.equal(s[s.length - 1].id, 4);
});

test('呼び名が空・種類が types にないときは残さない（同じ list を返す）', () => {
  const s = szPut([], { n: 'A', t: 'enso' }, keys);
  assert.equal(szPut(s, { n: '', t: 'enso' }, keys), s);
  assert.equal(szPut(s, { n: '   ', t: 'enso' }, keys), s);
  assert.equal(szPut(s, { n: 'B', t: '' }, keys), s);
  assert.equal(szPut(s, { n: 'B', t: 'acid' }, keys), s);
});

test('30件まで。こえたら残さない（だまって古いものを消さない）', () => {
  assert.equal(SZ_MAX, 30);
  let s = [];
  for (let i = 0; i < 30; i++) s = szPut(s, { n: `洗剤${i}`, t: 'chusei' }, keys);
  assert.equal(s.length, 30);
  assert.ok(szFull(s));
  assert.equal(szPut(s, { n: '31こめ', t: 'chusei' }, keys), s);
  assert.equal(s[0].n, '洗剤0');
  assert.match(p.toolData.senzai.full, /古い物を消してから/);
});

test('呼び名は20字で切り、HTML のまま残すだけ（画面は textContent）', () => {
  const s = szPut([], { n: '<b>あ</b>'.padEnd(30, 'x'), t: 'enso' }, keys);
  assert.equal(s[0].n.length, 20);
  assert.ok(s[0].n.startsWith('<b>'));
});

test('ページ：判定の下に表の欄（呼び名 maxlength 20・種類は types の select）と部品と動きを入れる。0件では表を出さない', () => {
  const html = tool(p);
  assert.match(html, /data-tool="mazenai"/);
  assert.match(html, /id="sz-n" type="text" inputmode="text" maxlength="20"/);
  assert.match(html, /placeholder="例：[^"]+"/);
  assert.match(html, /<select id="sz-t">/);
  for (const t of p.toolData.types) assert.ok(html.includes(`<option value="${t.k}">`));
  assert.ok(html.indexOf('id="kt-b"') < html.indexOf('id="sz-n"'), '判定の欄の下');
  assert.match(html, /<div class="sk-wrap" hidden><table class="sk-t sz-t">/);
  const page = kihonPages().find((x) => x.path === '/kagaku/mazenai/').html;
  assert.ok(page.includes(SZ_KEY), 'senzai.mjs の部品が入る');
  assert.ok(page.includes('.sz-save'), 'senzai.js が入る');
  assert.ok(!page.includes('export var SZ_KEY'), 'export は外す');
  const other = kihonPages().find((x) => x.path === '/kihon/hiyari/').html;
  assert.ok(!other.includes(SZ_KEY), 'ほかの知識のページには入れない');
});

test('プライバシーポリシーの STORED に洗剤の表がある', () => {
  assert.match(read('src/pages/info.mjs'), /const STORED = \[[^\n]*洗剤の表に残した呼び名と種類/);
});
