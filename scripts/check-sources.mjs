// 毎週の出典の点検：データにある出典のURLを開けるか、確認日が90日に近づいていないか
// 問題があれば Markdown を出して終了コード1（ワークフローが Issue にする）。Claude の使用量は使わない
import { ALL_THEMES as THEMES } from '../src/data/themes.mjs';
import { HOUREI, HOUREI_CHECKED } from '../src/data/hourei.mjs';
import { SHIKAKU, SHIKAKU_CHECKED, KOUSHIN_PAGES, NITTEI_CHECKED } from '../src/data/shikaku.mjs';
import { KIHON } from '../src/data/kihon/index.mjs';
import { YOMIMONO } from '../src/data/yomimono/index.mjs';
import { KAU_READY } from '../src/data/kau.mjs';
import { perHost, hostOf, downHosts } from './host-pool.mjs';

const list = new Map();
const add = (s, where) => list.set(s.u, list.get(s.u) || { ...s, where });
for (const t of THEMES) {
  for (const s of t.common) add(s, t.title);
  for (const g of t.gyoshu) for (const s of g.src) add(s, `${t.title}・${g.label}`);
  for (const s of t.faqSrc || []) add(s, `${t.title}・よくある質問`);
}
for (const h of HOUREI) for (const s of h.src) add(s, `法改正・${h.title}`);
for (const k of SHIKAKU) for (const s of k.src) add(s, `資格・${k.name}`);
for (const p of KOUSHIN_PAGES) for (const s of p.nittei.src) add(s, `資格・${p.name}の日程と受講料`);
// 知識のページ（2026-10-26 から点検に入れた）
for (const p of KIHON) for (const s of p.src) add(s, `知識・${p.h1}`);
// 読みもの（#59）。URL だけ点検し、確認日の期限は見ない（記事に「◯年◯月◯日に確かめた内容」と出る）
for (const y of YOMIMONO) for (const s of y.src) add({ t: s.t, u: s.url }, `読みもの・${y.h1}`);
// そろえる物（#66）
for (const k of KAU_READY) for (const s of k.src) add({ t: s.t, u: s.url }, `そろえる物・${k.t}`);

const UA = 'Mozilla/5.0 (compatible; anzen-benricho-linkcheck; +https://anzen-benricho.com/about/)';
const open = async (u) => {
  for (let i = 0; i < 2; i++) {
    try {
      const r = await fetch(u, { redirect: 'follow', headers: { 'User-Agent': UA }, signal: AbortSignal.timeout(20000) });
      await r.body?.cancel();
      if (r.status < 400) return '';
      if (i) return `返事 ${r.status}`;
    } catch (e) {
      if (i) return `つながらない（${e.cause?.code || e.name}）`;
    }
    await new Promise((ok) => setTimeout(ok, 5000));
  }
};

// 同じホストは今までどおり1つずつ順番に（間隔は変えない）、ちがうホストどうしは同時に4つまで（#169）
const srcs = [...list.values()];
// 進み具合はログ（標準エラー）にだけ出す。報告（標準出力）は変えない
const t0 = Date.now();
const sec = (ms) => `${Math.round(ms / 1000)}秒`;
const going = new Map();
let done = 0;
const beat = setInterval(() => {
  const now = Date.now();
  const slow = [...going].map(([u, t]) => `${u}（${sec(now - t)}）`).join(' ');
  console.error(`[${sec(now - t0)}] ${done}/${srcs.length} 件 読んでいる：${slow}`);
}, 60000);
const hostTime = new Map();
// ホストが止まっているとき（続けて3回つながらない）は残りを読まずに同じ「つながらない」にする（1件26秒×数十件で時間切れになったため）
const down = downHosts(3);
const lastMiss = new Map();
const whys = await perHost(srcs, (s) => s.u, async (s) => {
  const h = hostOf(s.u);
  if (down.isDown(h)) {
    done++;
    return `${lastMiss.get(h)}・このホストは続けてつながらないので読まなかった`;
  }
  const t = Date.now();
  going.set(s.u, t);
  const why = await open(s.u);
  going.delete(s.u);
  done++;
  const miss = why.startsWith('つながらない');
  down.note(h, miss);
  if (miss) lastMiss.set(h, why);
  hostTime.set(h, (hostTime.get(h) || 0) + Date.now() - t);
  if (Date.now() - t > 10000) console.error(`おそい ${sec(Date.now() - t)} ${s.u} ${why || 'ok'}`);
  return why;
}, 4);
clearInterval(beat);
console.error(`全部で ${sec(Date.now() - t0)}。時間のかかったホスト：` + [...hostTime].sort((a, b) => b[1] - a[1]).slice(0, 8).map(([h, ms]) => `${h} ${sec(ms)}`).join('・'));
const bad = [];
srcs.forEach((s, i) => {
  if (whys[i]) bad.push(`- [${s.t}](${s.u})（${s.where}）：${whys[i]}`);
});
const days = (iso) => Math.floor((Date.now() - Date.parse(iso + 'T00:00:00+09:00')) / 86400000);
const old = [
  ...THEMES.map((t) => [t.title, t.checked]),
  ...THEMES.flatMap((t) => (t.faqSrc || []).map((s) => [`${t.title}・よくある質問の出典`, s.c])),
  ['法改正', HOUREI_CHECKED],
  ['資格の更新の期限', SHIKAKU_CHECKED],
  ['資格の再講習の日程と受講料', NITTEI_CHECKED],
  ...KIHON.map((p) => [`知識・${p.h1}`, p.checked]),
  ...KAU_READY.map((k) => [`そろえる物・${k.t}`, k.checked]),
].filter(([, d]) => days(d) >= 76).map(([n, d]) => `- ${n}：確認日 ${d} から ${days(d)} 日（90日でテストが止まり、公開できなくなる）`);

console.log(`出典 ${list.size} 件を点検しました。`);
if (!bad.length && !old.length) process.exit(0);
if (bad.length) console.log(`\n### 開けない出典（${bad.length}件）\n${bad.join('\n')}\n\n公式のページが移っていないか確かめ、データの出典を直してください。`);
if (old.length) console.log(`\n### 確認日が古くなる\n${old.join('\n')}\n\n公式を開いて中身を確かめ直し、確認日を直してください。`);
process.exit(1);
