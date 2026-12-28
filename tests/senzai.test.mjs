// うちの洗剤の表（#161）：キーの名前・送らない・足すと消す・呼び名が空なら残さない・30件まで・types にない種類は残さない・字は HTML にしない・プライバシーポリシー
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { SZ_KEY, SZ_MAX, szPut, szDel, szFull, szPairs, szByType, szSheet, SZ_LINES, SZ_W } from '../src/client/senzai.mjs';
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

// まぜると危ない組み合わせ（#163）
const rules = p.toolData.rules;
const rule = (f) => rules.find(f).text;
const danger = rule((r) => r.pair);
const mk = (...a) => a.reduce((s, [n, t]) => szPut(s, { n, t }, keys), []);

test('組み合わせ：塩素系と酸性タイプ／クエン酸・酢／酸素系漂白剤（液体）は危ないの行に出る（文は rules の text のまま）', () => {
  for (const t of ['san', 'kuen', 'sanso']) {
    assert.deepEqual(szPairs(mk(['カビ取り', 'enso'], ['相手', t]), rules), [`カビ取りと相手：${danger}`]);
    assert.deepEqual(szPairs(mk(['相手', t], ['カビ取り', 'enso']), rules), [`相手とカビ取り：${danger}`], '残した順');
  }
});

test('組み合わせ：塩素系が1つだけ・危ない相手がないときは出ず、最後の rule の text を1行', () => {
  const last = rules[rules.length - 1].text;
  assert.deepEqual(szPairs(mk(['漂白剤', 'enso'], ['床', 'alkali'], ['手洗い', 'chusei']), rules), [last]);
  assert.deepEqual(szPairs(mk(['酸', 'san'], ['クエン酸', 'kuen']), rules), [last]);
  assert.deepEqual(szPairs(mk(['漂白剤A', 'enso'], ['漂白剤B', 'enso']), rules), [last], '同じ種類どうし（same）は出さない');
  assert.ok(!szPairs(mk(['漂白剤A', 'enso'], ['漂白剤B', 'enso']), rules).includes(rule((r) => r.same)));
});

test('組み合わせ：0件・1件は何も出さない', () => {
  assert.deepEqual(szPairs([], rules), []);
  assert.deepEqual(szPairs(mk(['漂白剤', 'enso']), rules), []);
});

test('組み合わせ：わからない物は any の rule の text を1行（呼び名を並べる）', () => {
  const any = rule((r) => r.any);
  assert.deepEqual(szPairs(mk(['青い容器', 'other'], ['床', 'alkali'], ['白い容器', 'other']), rules), [`青い容器・白い容器：${any}`]);
  assert.deepEqual(szPairs(mk(['漂白剤', 'enso'], ['謎', 'other'], ['酸', 'san']), rules), [`漂白剤と酸：${danger}`, `謎：${any}`]);
});

test('組み合わせ：同じ2つを2回出さない・行が多くても省かない', () => {
  const s = mk(['A', 'enso'], ['B', 'san'], ['C', 'kuen'], ['D', 'enso']);
  const r = szPairs(s, rules);
  assert.deepEqual(r, ['AとB', 'AとC', 'BとD', 'CとD'].map((x) => `${x}：${danger}`));
  assert.equal(new Set(r).size, r.length);
  assert.deepEqual(szPairs(mk(['同じ', 'enso'], ['酸', 'san'], ['同じ', 'enso']), rules), [`同じと酸：${danger}`], '同じ呼び名の2つは前後が逆でも1回');
  let big = [];
  for (let i = 0; i < 15; i++) big = szPut(big, { n: `塩${i}`, t: 'enso' }, keys);
  for (let i = 0; i < 15; i++) big = szPut(big, { n: `酸${i}`, t: 'san' }, keys);
  assert.equal(szPairs(big, rules).length, 225);
});

test('組み合わせ：rules にない文を作らない（どの行も rules の text で終わる）', () => {
  const texts = rules.map((r) => r.text);
  const s = mk(['A', 'enso'], ['B', 'other'], ['C', 'sanso'], ['D', 'chusei']);
  for (const l of szPairs(s, rules)) assert.ok(texts.some((t) => l === t || l.endsWith('：' + t)), l);
});

test('組み合わせの画面：表の下の sz-out に textContent で入れる（判定の kt-out より後ろ）', () => {
  const html = tool(p);
  assert.match(html, /<div class="kt-out sz-out" aria-live="polite" hidden><\/div>/);
  assert.ok(html.indexOf('class="kt-out"') < html.indexOf('sz-out'), '判定の kt-out が先');
  assert.ok(html.indexOf('sz-body') < html.indexOf('sz-out'), '表の下');
  const js = read('src/client/senzai.js');
  assert.match(js, /szPairs\(store, td\.rules\)/);
  assert.match(js, /w\.textContent = s/);
});

// 置き場の紙に、うちの洗剤を入れる（#178）
const types = p.toolData.types;
test('紙の行：種類は types の並び・同じ種類の呼び名は残した順・表にない種類は出さない・0件なら空', () => {
  const s = mk(['床', 'alkali'], ['カビ取り', 'enso'], ['トイレ', 'san'], ['漂白剤', 'enso']);
  assert.deepEqual(szByType(s, types), [{ t: '塩素系', ns: ['カビ取り', '漂白剤'] }, { t: '酸性タイプ', ns: ['トイレ'] }, { t: 'アルカリ性', ns: ['床'] }]);
  assert.deepEqual(szSheet(s, types), { rows: ['塩素系：カビ取り、漂白剤', '酸性タイプ：トイレ', 'アルカリ性：床'], rest: 0 });
  assert.deepEqual(szByType([], types), []);
  assert.deepEqual(szSheet([], types), { rows: [], rest: 0 });
});

test('紙の行：折り返しも数えて6行まで。書いた呼び名と、ほかの◯件を足すと全部の数', () => {
  assert.equal(SZ_LINES, 6);
  for (const name of [(i) => `洗剤${i}`, (i) => `長い名前の洗剤の呼び名のためし${i}`, () => 'あ'.repeat(20)]) {
    let s = [];
    for (let i = 0; i < 30; i++) s = szPut(s, { n: name(i), t: keys[i % keys.length] }, keys);
    const r = szSheet(s, types);
    assert.ok(r.rows.length > 0);
    assert.ok(r.rows.reduce((n, x) => n + Math.ceil(x.length / SZ_W), 0) <= SZ_LINES);
    const shown = r.rows.reduce((n, x) => n + x.split('、').length, 0);
    assert.ok(r.rest > 0);
    assert.equal(shown + r.rest, 30);
  }
});

test('紙の入れ物：まぜないのページの紙に hidden で1つ・決まりと確認欄のあいだ。ほかの知識のページにはない', () => {
  for (const x of kihonPages()) {
    const n = x.html.split('<div class="sz-p"').length - 1;
    assert.equal(n, x.path === '/kagaku/mazenai/' ? 1 : 0, x.path);
  }
  const html = kihonPages().find((x) => x.path === '/kagaku/mazenai/').html;
  const i = html.indexOf('<div class="sz-p" hidden>');
  assert.ok(html.indexOf('<ol class="rules">') < i && i < html.indexOf('<table class="kakunin"'));
  assert.match(read('src/client/senzai.js'), /li\.textContent = s/);
});
