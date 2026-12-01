// 法改正と資格の更新のデータの決まり（データの必須項目：施行日・義務か努力義務か・対象・出典・確認日）
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { HOUREI, HOUREI_CHECKED, CONDS, nextKaisei, inForce } from '../src/data/hourei.mjs';
import { SHIKAKU, SHIKAKU_CHECKED } from '../src/data/shikaku.mjs';

const within90 = (iso) => (Date.now() - Date.parse(iso + 'T00:00:00+09:00')) / 86400000 <= 90;

test('法改正：必須の項目がそろっている', () => {
  const slugs = new Set();
  const keys = CONDS.map((c) => c.key);
  let prev = '';
  for (const h of HOUREI) {
    assert.match(h.slug, /^[a-z0-9-]+$/);
    assert.ok(!slugs.has(h.slug), `同じ slug: ${h.slug}`);
    slugs.add(h.slug);
    assert.match(h.date, /^\d{4}-\d{2}-\d{2}$/, h.slug);
    assert.ok(h.date >= prev, `施行日の順になっていない: ${h.slug}`);
    prev = h.date;
    assert.ok(['義務', '努力義務'].includes(h.kind), `${h.slug} 義務か努力義務か`);
    assert.ok(h.cond === null || keys.includes(h.cond), `${h.slug} cond`);
    assert.ok(h.who && h.whoShort && h.title, h.slug);
    assert.ok(h.change.length >= 1 && h.change.length <= 3, `${h.slug} 何が変わるかは1〜3文`);
    assert.equal(h.todo.length, 3, `${h.slug} 職場ですることは3つ`);
    assert.ok(h.src.length >= 1, `${h.slug} 出典`);
    for (const s of h.src) assert.match(s.u, /^https:\/\//, s.t);
    // 罰則・届出の1行は、確かめたものだけ書く（ないときは行を出さない）。スマホで2行まで
    for (const k of ['bassoku', 'todokede']) if (h[k] !== undefined) assert.ok(typeof h[k] === 'string' && h[k].length > 0 && [...h[k]].length <= 40, `${h.slug} ${k}`);
  }
});

// よくある質問（#117）：0〜3つ・問いは「？」で終わる・答えは全角120字まで・同じ問いをほかの改正のページで使わない
test('法改正：よくある質問の形', () => {
  const qs = new Set();
  for (const h of HOUREI) {
    if (h.faq === undefined) continue;
    assert.ok(Array.isArray(h.faq) && h.faq.length <= 3, `${h.slug} faq は0〜3つ`);
    for (const f of h.faq) {
      assert.ok(f.q.endsWith('？'), `${h.slug} 問いは「？」で終わる: ${f.q}`);
      assert.ok(f.a && [...f.a].length <= 120, `${h.slug} 答えは120字まで: ${f.q}`);
      assert.ok(!qs.has(f.q), `同じ問いがほかのページにもある: ${f.q}`);
      qs.add(f.q);
    }
  }
});

test('法改正：確認日から90日をこえていない', () => {
  assert.ok(within90(HOUREI_CHECKED), `確認日 ${HOUREI_CHECKED}。公式を開いて確かめ直し、HOUREI_CHECKED を直す`);
});

test('法改正：次の改正はまだ施行されていないもの', () => {
  const n = nextKaisei('2026-10-22');
  assert.equal(n.slug, 'kojin-houkoku');
  assert.ok(!inForce(n, '2026-10-22'));
  assert.ok(inForce(HOUREI.find((h) => h.slug === 'kasuhara'), '2026-10-01'));
});

test('資格の更新：年数と出典がある', () => {
  assert.ok(within90(SHIKAKU_CHECKED), `確認日 ${SHIKAKU_CHECKED}`);
  for (const s of SHIKAKU) {
    assert.ok(Number.isInteger(s.years) && s.years > 0, s.name);
    assert.ok(Number.isInteger(s.early) && s.early >= 0, s.name);
    assert.ok(s.src.length >= 1, s.name);
    for (const x of s.src) assert.match(x.u, /^https:\/\//, x.t);
  }
});

// 施行日をカレンダーに入れる（#139）：これからの改正だけリンクと .ics
test('法改正：施行日の .ics はこれからの改正だけ・リンクもこれからだけ', async () => {
  const { shikouIcs, shikouTargets } = await import('../src/koyomi.mjs');
  const { shikouPath } = await import('../src/data/hourei.mjs');
  const { default: houreiPages } = await import('../src/pages/hourei.mjs');
  const today = '2026-10-22';
  const targets = shikouTargets(today);
  assert.ok(targets.length > 0 && targets.length < HOUREI.length);
  const pages = houreiPages(today);
  for (const h of HOUREI) {
    const done = inForce(h, today);
    assert.equal(targets.includes(h), !done, `${h.slug} の .ics`);
    const p = pages.find((x) => x.path === `/hourei/${h.slug}/`);
    const facts = p.html.match(/<dl class="hr-facts">[\s\S]*?<\/dl>/)[0];
    assert.equal(facts.includes(`href="${shikouPath(h)}"`), !done, `${h.slug} のリンク`);
    if (!done) assert.match(facts, /<dd class="hr-day[^"]*">[^<]*<span class="hr-st">これから<\/span><a class="hr-ics np" href="[^"]+">施行日をカレンダーに入れる<\/a><\/dd>/);
  }
  const now = new Date(Date.UTC(2026, 10, 30, 0, 0, 0));
  for (const h of targets) {
    const s = shikouIcs(h, now);
    assert.ok(s.startsWith('BEGIN:VCALENDAR\r\nVERSION:2.0\r\nPRODID:'));
    assert.ok(s.endsWith('END:VCALENDAR\r\n'));
    assert.ok(!/[^\r]\n/.test(s), '改行は CRLF');
    for (const l of s.split('\r\n')) assert.ok(Buffer.byteLength(l) <= 75, `75オクテットをこえる行: ${l}`);
    const un = s.replace(/\r\n /g, '');
    assert.equal(un.match(/BEGIN:VEVENT/g).length, 1);
    assert.match(un, new RegExp(`\\r\\nDTSTART;VALUE=DATE:${h.date.replace(/-/g, '')}\\r\\n`));
    const d = new Date(Number(h.date.slice(0, 4)), Number(h.date.slice(5, 7)) - 1, Number(h.date.slice(8, 10)) + 1);
    const next = `${d.getFullYear()}${String(d.getMonth() + 1).padStart(2, '0')}${String(d.getDate()).padStart(2, '0')}`;
    assert.match(un, new RegExp(`\\r\\nDTEND;VALUE=DATE:${next}\\r\\n`));
    assert.ok(un.includes(`\r\nSUMMARY:施行：${h.title.replace(/[\;,]/g, (c) => '\\' + c)}\r\n`), `${h.slug} SUMMARY`);
    assert.ok(un.includes(`\r\nUID:hourei-${h.slug}@anzen-benricho.com\r\n`), `${h.slug} UID`);
    assert.ok(un.includes(`DESCRIPTION:https://anzen-benricho.com/hourei/${h.slug}/\\n施行日や中身は`), `${h.slug} DESCRIPTION`);
    assert.ok(!un.includes('VALARM'), '通知は入れない');
  }
  // 作り直しても UID は同じ
  const h = targets[0];
  assert.equal(shikouIcs(h, now).match(/UID:.+/)[0], shikouIcs(h, new Date()).match(/UID:.+/)[0]);
});

// 職場ですることのチェックを端末に残す（#141）：キーの名前・送らない・プライバシーポリシーに書く・改正のページだけで読む
test('法改正：職場ですることのチェックは anzen-hourei-todo-v1 に残し、送らない', async () => {
  const { readFileSync } = await import('node:fs');
  const js = readFileSync(new URL('../src/client/hourei-todo.js', import.meta.url), 'utf8');
  assert.ok(js.includes("var KEY = 'anzen-hourei-todo-v1'"));
  assert.ok(js.includes('.sec-todo .todo'), '一覧の「うちの職場」とまぜない');
  assert.ok(/try \{[^}]*localStorage\.getItem/.test(js) && /try \{\s*if \(Object\.keys\(o\)\.length\) localStorage\.setItem/.test(js), 'localStorage は try/catch で包む');
  for (const w of ['fetch(', 'XMLHttpRequest', 'sendBeacon', 'WebSocket', 'navigator.share', '.submit(', 'new Image', 'innerHTML']) assert.ok(!js.includes(w), `hourei-todo.js に ${w}`);
  const info = readFileSync(new URL('../src/pages/info.mjs', import.meta.url), 'utf8');
  const stored = info.match(/const STORED = \[(.*)\];/)[1];
  assert.ok(stored.includes("'法改正のページの「職場ですること」で付けたチェック'"), 'プライバシーポリシーの STORED');
  const { default: houreiPages } = await import('../src/pages/hourei.mjs');
  const pages = houreiPages('2026-10-22');
  for (const p of pages) {
    const h = HOUREI.find((x) => p.path === `/hourei/${x.slug}/`);
    assert.equal(p.html.includes('anzen-hourei-todo-v1'), !!h, `${p.path} のスクリプト`);
    if (h) assert.ok(p.html.includes(`<ul class="todo" data-k="${h.slug}">`), `${p.path} の data-k`);
  }
});
