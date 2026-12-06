// サイトの中の沼（C-027 案A「来月の準備へ」11/12）：読み終えたあと、戻らずに次へ進める道
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { ALL_THEMES } from '../src/data/themes.mjs';
import { GYOSHU } from '../src/data/gyoshu.mjs';
import { YOMIMONO } from '../src/data/yomimono/index.mjs';
import { nextLinks } from '../src/pages/theme.mjs';
import { monthNeighbors } from '../src/pages/months.mjs';
import { otherReadings } from '../src/pages/yomimono.mjs';

const th = (slug) => ALL_THEMES.find((t) => t.slug === slug);
const seisou = GYOSHU.find((g) => g.key === 'seisou');

test('続けて準備する：来月のテーマを同じ業種で・この月の号', () => {
  const r = nextLinks(th('tentou'), seisou);
  assert.deepEqual(r.map((x) => x.href), ['/anzen/theme/youtsu/seisou/', '/anzen/theme/label/seisou/', '/anzen/1/']);
  assert.match(r[0].t, /^2月 腰痛予防（清掃・ビルメン）$/);
  // 11月 → 12月は4テーマ、12月 → 1月は2テーマ（年をまたぐ）
  assert.equal(nextLinks(th('kasai'), seisou).length, 4 + 1);
  assert.deepEqual(nextLinks(th('oosouji')).map((x) => x.href), ['/anzen/theme/tentou/', '/anzen/theme/issanka/', '/anzen/12/']);
});

test('続けて準備する：どのテーマ・業種でも、自分のページへのリンクはない', () => {
  for (const t of ALL_THEMES) for (const g of [null, ...GYOSHU]) {
    const self = g ? `/anzen/theme/${t.slug}/${g.key}/` : `/anzen/theme/${t.slug}/`;
    assert.ok(!nextLinks(t, g || undefined).some((x) => x.href === self), `${t.slug} ${g ? g.key : ''}`);
  }
});

test('ほかの号：前の号と次の号（年をまたぐ）', () => {
  assert.deepEqual(monthNeighbors(12, ALL_THEMES).map((x) => x.n), [11, 1]);
  assert.deepEqual(monthNeighbors(1, ALL_THEMES).map((x) => x.n), [12, 2]);
  assert.match(monthNeighbors(12, ALL_THEMES)[1].d, /^次の号：冬の転倒・暖房と一酸化炭素$/);
});

test('ほかの読みもの：自分以外を2本まで・同じものを2回出さない', () => {
  for (const y of YOMIMONO) {
    const o = otherReadings(y.slug);
    assert.ok(o.length >= 1 && o.length <= 2);
    assert.ok(!o.some((z) => z.slug === y.slug));
    assert.equal(new Set(o.map((z) => z.slug)).size, o.length);
  }
  assert.deepEqual(otherReadings('a', [{ slug: 'a' }, { slug: 'b' }]).map((z) => z.slug), ['b']);
});

// #151 業種の入口に「この業種で使う道具と知識」：GYOSHU_KANREN の行を、理由の1行つきで「あわせて見る」に（5本まで・見出しは1つ・広告の枠より上）
test('業種の入口のあわせて見る：道具と知識・本数・理由の1行・見出しは1つ', async () => {
  const { existsSync, readFileSync } = await import('node:fs');
  const { GYOSHU_KANREN, MAX_KANREN } = await import('../src/data/kanren.mjs');
  const { MONTH, THEMES, themesInOrder } = await import('../src/data/themes.mjs');
  const { default: gyoshuPages } = await import('../src/pages/gyoshu.mjs');
  const built = new Map(gyoshuPages({ month: MONTH, themes: THEMES, allThemes: themesInOrder() }).map((p) => [p.path, p.html]));
  const DIST = new URL('../dist', import.meta.url).pathname;
  const sources = [['src', built]];
  const hasDist = existsSync(`${DIST}/index.html`);
  if (hasDist) sources.push(['dist', new Map([...built.keys()].map((p) => [p, readFileSync(`${DIST}${p}index.html`, 'utf8')]))]);
  for (const k of Object.keys(GYOSHU_KANREN)) assert.ok(GYOSHU.some((g) => g.key === k), `知らない業種 ${k}`);
  for (const g of GYOSHU) {
    const rows = GYOSHU_KANREN[g.key] || [];
    assert.ok(rows.length <= (g.key === 'seisou' ? 1 : 3), `${g.key} の本数`);
    for (const r of rows) {
      assert.ok(r.href && r.t && r.d, `${g.key} ${r.href} に t か d がない`);
      assert.ok([...r.d].length <= 30, `${g.key} ${r.href} の d が30字より長い`);
      if (hasDist) assert.ok(existsSync(`${DIST}${r.href}index.html`), `${r.href} が dist にない`);
    }
  }
  for (const [where, pages] of sources) {
    for (const g of GYOSHU) {
      const path = `/anzen/gyoshu/${g.key}/`;
      const html = pages.get(path);
      assert.ok(html, `${where}: ${path} がない`);
      assert.ok((html.match(/<h2[^>]*>あわせて見る<\/h2>/g) || []).length <= 1, `${where}: ${path} にあわせて見るが2つ`);
      const sec = html.match(/<section class="sec paper np" aria-labelledby="rel-h">[\s\S]*?<\/section>/)?.[0] ?? '';
      const rows = GYOSHU_KANREN[g.key] || [];
      if (rows.length) assert.ok(sec, `${where}: ${path} にあわせて見るがない`);
      const lis = sec.match(/<li>[\s\S]*?<\/li>/g) || [];
      assert.ok(lis.length <= MAX_KANREN, `${where}: ${path} のリンクが5本より多い`);
      for (const li of lis) assert.match(li, /<span class="ym-d">[^<]+<\/span><\/a><\/li>$/, `${where}: ${path} に理由の1行のない行`);
      // GYOSHU_KANREN の行は、その業種の入口にだけ、その本数だけ（先頭から同じ順）
      assert.deepEqual(lis.slice(0, rows.length).map((li) => li.match(/href="([^"]+)"/)[1]), rows.map((r) => r.href), `${where}: ${path} の並び`);
      for (const o of GYOSHU) if (o.key !== g.key) for (const r of GYOSHU_KANREN[o.key] || []) {
        if (!rows.some((x) => x.href === r.href)) assert.ok(!sec.includes(`href="${r.href}"`), `${where}: ${path} にほかの業種の ${r.href}`);
      }
      const ad = html.indexOf('class="ad"');
      if (sec && ad >= 0) assert.ok(html.indexOf(sec) < ad, `${where}: ${path} の節が広告の枠より下`);
    }
  }
});
