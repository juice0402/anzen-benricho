// 月の紙をまとめて印刷するページ（/anzen/<月>/insatsu/）と、そこへの1行
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { ALL_THEMES } from '../src/data/themes.mjs';
import { GYOSHU } from '../src/data/gyoshu.mjs';
import { descLen, DESC_MIN, DESC_MAX } from '../src/describe.mjs';
import { matomePath } from '../src/matome-line.mjs';
import matomePages from '../src/pages/matome.mjs';
import monthPages from '../src/pages/months.mjs';
import theme from '../src/pages/theme.mjs';

const MONTHS = [...new Set(ALL_THEMES.map((t) => t.month))].sort((a, b) => a - b);
const pages = matomePages();
const count = (s, re) => (s.match(re) || []).length;

test('テーマのある月の数だけある。noindex・サイトマップに入れない・広告なし', () => {
  assert.deepEqual(pages.map((p) => p.path), MONTHS.map(matomePath));
  for (const p of pages) {
    assert.equal(p.noSitemap, true, p.path);
    assert.match(p.html, /<meta name="robots" content="noindex">/, p.path);
    assert.doesNotMatch(p.html, /adsbygoogle|a8\.net|rakuten|<svg class="qr"|no-referrer|mailto:/, p.path);
  }
});

test('題と説明文：月ごとにちがう・80〜120文字', () => {
  const descs = pages.map((p) => p.html.match(/<meta name="description" content="([^"]*)">/)[1]);
  assert.equal(new Set(descs).size, pages.length);
  descs.forEach((d, i) => {
    assert.ok(descLen(d) >= DESC_MIN && descLen(d) <= DESC_MAX, `${pages[i].path} ${descLen(d)}: ${d}`);
    assert.ok(pages[i].html.includes(`<title>${MONTHS[i]}月の掲示・朝礼・委員会の資料をまとめて印刷｜`), pages[i].path);
    assert.ok(pages[i].html.includes(`<small>${MONTHS[i]}月号</small>まとめて印刷</h1>`), pages[i].path);
  });
});

test('紙：どの紙にも会社名の欄。業種ごとの紙は、はじめは1つめの業種だけ見える', () => {
  pages.forEach((p, i) => {
    const n = ALL_THEMES.filter((t) => t.month === MONTHS[i]).length;
    const papers = [...p.html.matchAll(/<div class="(?:sheet|psheet) pp[^>]*>/g)].map((m) => m[0]);
    assert.equal(count(p.html, /data-co>/g), papers.length, p.path);
    for (const [k, g] of GYOSHU.entries()) {
      const mine = papers.filter((x) => x.includes(`data-g="${g.key}"`));
      assert.equal(mine.filter((x) => x.includes('class="sheet pp"')).length, n, `${p.path} ${g.key} の掲示`);
      assert.ok(mine.some((x) => x.includes('pp-talk')) && mine.some((x) => x.includes('pp-ii')), `${p.path} ${g.key}`);
      assert.ok(mine.every((x) => x.includes(' hidden') === k > 0), `${p.path} ${g.key} の hidden`);
    }
    // 業種によらない紙は、議事録と実施記録表の2枚
    assert.equal(papers.filter((x) => !x.includes('data-g=')).length, 2, p.path);
  });
});

test('入口の1行：◯月号・テーマの入口・業種のページから、その月の印刷用のページへ', () => {
  const links = (html) => [...html.matchAll(/href="(\/anzen\/\d+\/insatsu\/)"/g)].map((m) => m[1]);
  const months = monthPages(ALL_THEMES, 12).filter((p) => /^\/anzen\/\d+\/$/.test(p.path));
  assert.equal(months.length, MONTHS.length);
  for (const p of months) assert.deepEqual(links(p.html), [`${p.path}insatsu/`], p.path);
  for (const t of ALL_THEMES) for (const p of theme(t)) {
    assert.deepEqual(links(p.html), [matomePath(t.month)], p.path);
    const li = p.html.match(/id="nx-h">[\s\S]*?<\/ul>/)[0].match(/<li>[\s\S]*?<\/li>/g).at(-1);
    assert.ok(li.includes(`${t.month}月の紙をまとめて印刷<span class="ym-d">掲示・朝礼・委員会の資料・記録表を会社名入りで</span>`), p.path);
  }
});
