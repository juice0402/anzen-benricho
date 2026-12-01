// ヒヤリハットの帳（#143）：キーの名前・送らない・足すと消す・空なら残さない・500件まで・21分類にない型は空・字は HTML にしない・プライバシーポリシー
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { HY_KEY, HY_MAX, hyPut, hyDel, hyRows, hyFull } from '../src/client/hiyari.mjs';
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

test('足すと消す：同じ日・同じ文でも上書きせず足す。日付の新しい順・同じ日はあとのものが上', () => {
  const r = { d: '2026-11-30', p: '倉庫', w: '台車が足に当たりかけた', t: '激突され', c: '通路を分ける' };
  let s = hyPut([], r, types);
  s = hyPut(s, r, types);
  s = hyPut(s, { d: '2026-12-01', w: '脚立がぐらついた', t: '墜落・転落' }, types);
  s = hyPut(s, { d: '2026-10-05', w: '床が濡れていた' }, types);
  assert.equal(s.length, 4);
  const rows = hyRows(s);
  assert.deepEqual(rows.map((x) => x.d), ['2026-12-01', '2026-11-30', '2026-11-30', '2026-10-05']);
  assert.ok(rows[1].id > rows[2].id);
  assert.equal(rows[3].t, '');
  s = hyDel(s, rows[1].id);
  assert.equal(s.length, 3);
  assert.equal(hyRows(s).filter((x) => x.d === '2026-11-30').length, 1);
  s = hyPut(s, { d: '2026-12-02', w: 'あ' }, types);
  assert.equal(new Set(s.map((x) => x.id)).size, s.length, 'id は重ならない');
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

test('プライバシーポリシーの STORED にヒヤリハットの帳がある', () => {
  assert.match(read('src/pages/info.mjs'), /const STORED = \[[^\n]*ヒヤリハットの帳に残した記録/);
});
