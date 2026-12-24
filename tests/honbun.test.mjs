// AdSense の直しの前に数える道具（scripts/honbun.mjs）の数え方
import test from 'node:test';
import assert from 'node:assert/strict';
import { sentences, measure, groupOf, gyoshuOf, len } from '../scripts/honbun.mjs';

const A = '脚立の天板には乗らず、下から2段めまでで作業をします。';
const B = '床の水はすぐにふき取り、立て札を置いてから離れます。';
const html = (body, head = '') => `<html><head>${head}</head><body><header>${A}</header><main class="wrap">${body}</main><footer><p>${A}</p></footer></body></html>`;

test('表・見出し・出典・ナビ・ボタン・今月の1問は数えない', () => {
  const skip = [
    `<h2>${A}</h2>`,
    `<table><tr><td>${A}</td></tr></table>`,
    `<section class="sec sec-src"><p>${A}</p></section>`,
    `<nav class="crumbs"><p>${A}</p></nav>`,
    `<aside class="rail"><p>${A}</p></aside>`,
    `<button>${A}</button>`,
    `<div class="qz"><p>${A}</p></div>`,
    `<p hidden>${A}</p>`,
    `<ul><li><a href="/">${A}</a></li></ul>`,
  ];
  for (const s of skip) assert.deepEqual(sentences(html(s)), [], s);
  assert.deepEqual(sentences(html(`${skip.join('')}<p>${A}</p>`)), [A]);
});

test('20字以上で「。」か「、」がある文だけを、1ページに1回だけ数える', () => {
  assert.deepEqual(sentences(html('<p>短い文です。</p><p>句読点のない言葉がずっと続いているだけの長い見出しのような行</p>')), []);
  assert.deepEqual(sentences(html(`<p>${A}${B}</p><ul><li>${A}</li></ul>`)), [A, B]);
  assert.deepEqual(sentences(html('<p>床の水は<a href="/">すぐにふき取り</a>、立て札を<b>置いてから</b>離れます。</p>')), [B]);
});

test('同じまとまりの、ほかのページと同じ文だけが型に入る', () => {
  const list = measure([
    { path: '/kihon/a/', html: html(`<p>${A}${B}</p>`) },
    { path: '/kihon/b/', html: html(`<p>${A}</p>`) },
    { path: '/kagaku/c/', html: html(`<p>${B}</p>`) },
    { path: '/kagaku/d/', html: html('') },
  ]);
  assert.equal(list[0].kata, len([A]) / len([A, B]));
  assert.equal(list[1].kata, 1);
  assert.equal(list[2].kata, 0);
  assert.equal(list[3].kata, null);
  assert.ok(list.every((p) => p.kouho)); // どれも300字未満
});

test('noindex のページは数えない（型のくらべにも入れない）', () => {
  const list = measure([
    { path: '/kihon/a/', html: html(`<p>${A}</p>`) },
    { path: '/kihon/b/', html: html(`<p>${A}</p>`, '<meta name="robots" content="noindex">') },
  ]);
  assert.deepEqual(list.map((p) => [p.path, p.kata]), [['/kihon/a/', 0]]);
});

test('URL からまとまりと業種を見分ける', () => {
  const g = { '/': 'トップ', '/anzen/12/': '◯月号', '/anzen/': 'そのほか', '/anzen/theme/oosouji/': 'テーマの入口', '/anzen/theme/oosouji/seizo/': 'テーマ×業種のページ', '/anzen/gyoshu/seizo/': '業種の入口', '/anzen/quiz/': '問題集', '/shikaku/koushin/': '資格', '/about/': 'そのほか' };
  for (const [p, want] of Object.entries(g)) assert.equal(groupOf(p), want, p);
  assert.equal(gyoshuOf('/anzen/theme/oosouji/seizo/'), 'seizo');
  assert.equal(gyoshuOf('/anzen/gyoshu/seizo/'), null);
});
