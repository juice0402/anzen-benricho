// AdSense の直しの前に数える道具（#171）：地の文の字数と、型の割合（同じまとまりのほかのページと同じ文の割合）
//   node scripts/honbun.mjs [dist]          … 検索に出す全ページの数（まとまり・字数・型の割合・URL）
//   node scripts/honbun.mjs [dist] --bun <URL> … そのページで数えた文（◎ は型）。数え方を確かめるとき
//   node scripts/honbun.mjs [dist] --md     … docs/adsense-ichiran.md の中身を出す
// 手で動かす道具。npm run check には入れない（300字・70% は印だけで、止めない）
// 地の文：<main> の中の1文ずつ。20字以上で「。」か「、」がある文だけ。同じページの同じ文は1回だけ。迷う文は入れない（少なめに数える）
import { execSync } from 'node:child_process';
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { GYOSHU } from '../src/data/gyoshu.mjs';

export const BUN_MIN = 20; // 1文の下限（字）
export const FEW = 300; // 候補の印：地の文がこれより少ない
export const KATA_MAX = 0.7; // 候補の印：型の割合がこれをこえる

// 中身ごと数えない要素。a は、段落（p）の中のリンクだけ数える（一覧のリンクはナビと同じ）
const SKIP_TAGS = new Set(['script', 'style', 'svg', 'noscript', 'template', 'nav', 'aside', 'footer', 'table', 'form', 'button', 'select', 'textarea', 'figure', 'dt', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6']);
// 中身ごと数えない class：出典と条文の行・A4 の掲示の決まった行・今月の1問と問題集・楽天の商品・広告
const SKIP_CLASS = new Set(['sec-src', 'src', 'src-note', 'chk', 'law', 'kt-law', 's-kicker', 's-title', 's-foot', 'ps-title', 'ps-foot', 'poster-pdf', 'qr', 'qz', 'qz-s', 'ad', 'ad-label', 'adsbygoogle', 'a8', 'shop', 'sr-credit']);
const INLINE = new Set(['a', 'abbr', 'b', 'br', 'cite', 'code', 'em', 'i', 'label', 'mark', 'q', 'ruby', 'rb', 'small', 'span', 'strong', 'sub', 'sup', 'time', 'u', 'wbr']);
const VOID = new Set(['area', 'base', 'br', 'col', 'embed', 'hr', 'img', 'input', 'link', 'meta', 'source', 'track', 'wbr']);
const ENT = { amp: '&', lt: '<', gt: '>', quot: '"', nbsp: ' ' };
const unesc = (t) => t.replace(/&(#x?[0-9a-f]+|\w+);/gi, (x, k) => (k[0] !== '#' ? ENT[k] ?? x : String.fromCodePoint(/^#x/i.test(k) ? parseInt(k.slice(2), 16) : Number(k.slice(1)))));

export const isNoindex = (html) => /<meta name="robots" content="[^"]*noindex/.test(html);

// ページの地の文を、1文ずつの配列で返す
export function sentences(html) {
  const main = html.match(/<main\b[^>]*>([\s\S]*)<\/main>/i)?.[1].replace(/<!--[\s\S]*?-->/g, '').replace(/<(script|style)\b[\s\S]*?<\/\1>/gi, '') ?? '';
  const out = new Set();
  const stack = [{ tag: 'main', skip: false, inP: false }];
  let buf = '';
  const flush = () => {
    for (const s of buf.replace(/\s+/g, ' ').match(/[^。]+。?/g) ?? []) {
      const t = s.trim();
      if ([...t].length >= BUN_MIN && /[。、]/.test(t)) out.add(t);
    }
    buf = '';
  };
  for (const [, close, name, attr, text] of main.matchAll(/<(\/?)([a-z][\w-]*)((?:"[^"]*"|'[^']*'|[^>"'])*)>|([^<]+)/gi)) {
    const top = stack[stack.length - 1];
    if (text !== undefined) {
      if (!top.skip) buf += unesc(text);
      continue;
    }
    const tag = name.toLowerCase();
    // 一覧（p の外）の b・small・span は、別の行として見せている言葉なので、つなげない
    if (!INLINE.has(tag) || tag === 'br' || (!top.inP && /^(b|small|span)$/.test(tag) && !/class="nw"/.test(attr))) flush();
    if (close) {
      const at = stack.findLastIndex((e) => e.tag === tag);
      if (at > 0) stack.length = at;
    } else if (!VOID.has(tag)) {
      const cls = (attr.match(/\bclass="([^"]*)"/)?.[1] ?? '').split(/\s+/);
      const inP = top.inP || tag === 'p';
      const skip = top.skip || SKIP_TAGS.has(tag) || (tag === 'a' && !inP) || cls.some((c) => SKIP_CLASS.has(c)) || /\shidden(?=[\s=]|$)/.test(attr);
      stack.push({ tag, skip, inP });
    }
  }
  flush();
  return [...out];
}

export const len = (list) => list.reduce((n, t) => n + [...t].length, 0);

const G = GYOSHU.map((g) => g.key);
export const THEME_GYOSHU = 'テーマ×業種のページ';
export const GROUPS = ['トップ', '◯月号', 'テーマの入口', THEME_GYOSHU, '業種の入口', '基本の決まり', '化学物質', '法改正', '資格', '読みもの', 'そろえる物', '問題集', 'そのほか'];
export function groupOf(path) {
  const [a, b, , d] = path.split('/').filter(Boolean);
  if (!a) return 'トップ';
  if (a === 'anzen') {
    if (b === 'theme') return d ? THEME_GYOSHU : 'テーマの入口';
    if (b === 'gyoshu') return '業種の入口';
    if (b === 'quiz') return '問題集';
    return /^\d+$/.test(b ?? '') ? '◯月号' : 'そのほか';
  }
  return { kihon: '基本の決まり', kagaku: '化学物質', hourei: '法改正', shikaku: '資格', yomimono: '読みもの', soroeru: 'そろえる物' }[a] ?? 'そのほか';
}
export const gyoshuOf = (path) => (groupOf(path) === THEME_GYOSHU ? G.find((g) => path.endsWith(`/${g}/`)) ?? null : null);

// pages：[{ path, html }] → noindex をのぞいた [{ path, group, bun, n, kata, kouho, voice }]
//   kata は、同じまとまりのほかのページにも同じ文がある文の字数 ÷ 地の文の字数（地の文が0字なら null）
export function measure(pages) {
  const list = pages.filter((p) => !isNoindex(p.html)).map(({ path, html }) => ({ path, group: groupOf(path), bun: sentences(html), voice: html.includes('>運営者のひとこと</h2>') }));
  const seen = new Map();
  for (const p of list) for (const t of p.bun) seen.set(`${p.group}\n${t}`, (seen.get(`${p.group}\n${t}`) ?? 0) + 1);
  return list.map((p) => {
    const kataBun = p.bun.filter((t) => seen.get(`${p.group}\n${t}`) > 1);
    const n = len(p.bun);
    const kata = n ? len(kataBun) / n : null;
    return { ...p, kataBun, n, kata, kouho: n < FEW || (kata ?? 0) > KATA_MAX };
  });
}

export function readDist(dist) {
  const walk = (d) => readdirSync(d).flatMap((x) => (statSync(`${d}/${x}`).isDirectory() ? walk(`${d}/${x}`) : [`${d}/${x}`]));
  return walk(dist).filter((f) => f.endsWith('.html')).map((f) => ({ path: f.slice(dist.length).replace(/index\.html$/, ''), html: readFileSync(f, 'utf8') }));
}

const num = (n) => n.toLocaleString('ja-JP');
const pct = (x) => (x === null ? '—' : `${Math.round(x * 100)}%`);
const sorted = (a) => a.filter((x) => x !== null).sort((x, y) => x - y);
export const median = (a) => {
  const s = sorted(a);
  const h = s.length >> 1;
  return !s.length ? null : s.length % 2 ? s[h] : (s[h - 1] + s[h]) / 2;
};
const max = (a) => sorted(a).at(-1) ?? null;
const table = (head, rows, left = 1) => [`| ${head.join(' | ')} |`, `|${head.map((_, i) => (i >= left ? '--:' : '---')).join('|')}|`, ...rows.map((r) => `| ${r.join(' | ')} |`)].join('\n');

export function markdown(list, { sitemap, commit, date }) {
  const groups = GROUPS.map((g) => [g, list.filter((p) => p.group === g)]).filter(([, ps]) => ps.length);
  const row30 = (ps) => table(['URL', 'まとまり', '字数', '型'], ps.slice(0, 30).map((p) => [`\`${p.path}\`${p.kouho ? '　候補' : ''}`, p.group, num(p.n), pct(p.kata)]), 2);
  const byPath = (a, b) => (a.path < b.path ? -1 : 1);
  const yomi = list.filter((p) => p.group === '読みもの' && p.path !== '/yomimono/');
  const voice = list.filter((p) => p.voice);
  const kouho = list.filter((p) => p.kouho);
  // ◯月号の文のうち、テーマの入口とテーマ×業種のページにもある文の割合（型はまとまりの中だけなので、ここで別に出す）
  const themeBun = new Set(list.filter((p) => p.group === 'テーマの入口' || p.group === THEME_GYOSHU).flatMap((p) => p.bun));
  const kasanari = median(list.filter((p) => p.group === '◯月号').map((p) => (p.n ? len(p.bun.filter((t) => themeBun.has(t))) / p.n : null)));
  return `# AdSense の直しの一覧（数えただけの紙）

検索に出す${list.length}ページを数えました。ページの中身は変えていません。300字・70%は印をつける線で、合格の線ではありません。

- 字数：表・見出し・出典・リンクの一覧・今月の1問などをのぞいた、20字以上の文の字数
- 型：同じまとまりのほかのページにも、同じ文がある割合。1字でもちがう文は入らないので、形だけ同じページは少なく出ます
- 候補：${FEW}字未満か、型が${KATA_MAX * 100}%をこえるページ

## (a) まとまりごと

字数

${table(['まとまり', '数', '最小', '中央', '最大'], groups.map(([g, ps]) => [g, ps.length, num(Math.min(...ps.map((p) => p.n))), num(Math.round(median(ps.map((p) => p.n)))), num(max(ps.map((p) => p.n)))]))}

型の割合

${table(['まとまり', '中央', '最大'], groups.map(([g, ps]) => [g, pct(median(ps.map((p) => p.kata))), pct(max(ps.map((p) => p.kata)))]))}

「—」は、数える文が1つもないまとまりです。問題集は、問いと答えを数えない決まりなので少なく出ます。

型には入れていませんが、◯月号の文の${pct(kasanari)}（中央）は、テーマのページにもある文です。

## (b) 字数が少ない30ページ

${row30([...list].sort((a, b) => a.n - b.n || byPath(a, b)))}

## (c) 型の割合が高い30ページ

${row30([...list].filter((p) => p.kata !== null).sort((a, b) => b.kata - a.kata || a.n - b.n || byPath(a, b)))}

## (d) 業種ごと（テーマ×業種のページ）

${table(['業種', '数', '字数の中央', '型の中央'], GYOSHU.map((g) => {
    const ps = list.filter((p) => gyoshuOf(p.path) === g.key);
    return [g.label, ps.length, num(Math.round(median(ps.map((p) => p.n)))), pct(median(ps.map((p) => p.kata)))];
  }))}

## (e) 運営者のひとこと

${table(['', 'ある', 'ない'], [['読みもの', yomi.filter((p) => p.voice).length, yomi.filter((p) => !p.voice).length], ['検索に出す全ページ', voice.length, list.length - voice.length]])}

${voice.length ? `あるページ\n\n${voice.map((p) => `- \`${p.path}\``).join('\n')}` : 'あるページは、まだありません。'}

## (f) 候補の数

${table(['まとまり', '候補', '全部', `${FEW}字未満`, `型${KATA_MAX * 100}%超`], [...groups, ['合計', list]].map(([g, ps]) => [g, ps.filter((p) => p.kouho).length, ps.length, ps.filter((p) => p.n < FEW).length, ps.filter((p) => (p.kata ?? 0) > KATA_MAX).length]))}

両方に当たるページがあるので、右の2つを足した数は候補の数と合わないことがあります。

候補の${kouho.length}ページ（全部）

${groups.filter(([, ps]) => ps.some((p) => p.kouho)).map(([g, ps]) => `${g}\n\n${ps.filter((p) => p.kouho).sort(byPath).map((p) => `- \`${p.path}\` ${num(p.n)}字・型${pct(p.kata)}`).join('\n')}`).join('\n\n')}

## 数えたとき

- 日：${date}
- main のコミット：${commit}
- 検索に出すページ：${list.length}（sitemap.xml の URL：${sitemap}）
- 数え直し：\`npm run build\` のあと \`node scripts/honbun.mjs dist --md\`
`;
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const args = process.argv.slice(2);
  const bunAt = args.indexOf('--bun');
  const dist = (args.find((a, i) => !a.startsWith('--') && (bunAt < 0 || i !== bunAt + 1)) ?? 'dist').replace(/\/$/, '');
  if (!existsSync(`${dist}/sitemap.xml`)) throw new Error(`${dist}/sitemap.xml がない（先に npm run build）`);
  const list = measure(readDist(dist));
  const urls = [...readFileSync(`${dist}/sitemap.xml`, 'utf8').matchAll(/<loc>https?:\/\/[^/]+([^<]*)<\/loc>/g)].map((m) => m[1]);
  const paths = new Set(list.map((p) => p.path));
  const chigau = [...urls.filter((u) => !paths.has(u)), ...list.map((p) => p.path).filter((p) => !urls.includes(p))];
  if (chigau.length) {
    console.error(`sitemap.xml と検索に出すページが合わない：${chigau.join(' ')}`);
    process.exitCode = 1;
  }
  if (bunAt >= 0) {
    const p = list.find((x) => x.path === args[bunAt + 1]);
    console.log(p ? p.bun.map((t) => `${p.kataBun.includes(t) ? '◎' : '　'}${t}`).join('\n') : 'そのページはない');
  } else if (args.includes('--md')) {
    const commit = execSync('git merge-base HEAD origin/main', { encoding: 'utf8' }).trim().slice(0, 7);
    process.stdout.write(markdown(list, { sitemap: urls.length, commit, date: new Date(Date.now() + 9 * 3600e3).toISOString().slice(0, 10) }));
  } else {
    for (const p of [...list].sort((a, b) => GROUPS.indexOf(a.group) - GROUPS.indexOf(b.group) || a.n - b.n)) console.log(`${p.kouho ? '候補' : '　　'}\t${p.group}\t${p.n}\t${pct(p.kata)}\t${p.path}`);
    console.log(`検索に出すページ ${list.length}・sitemap.xml ${urls.length}・候補 ${list.filter((p) => p.kouho).length}`);
  }
}
