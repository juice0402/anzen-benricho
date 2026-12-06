// 業種の入口 /anzen/gyoshu/<業種>/：その業種の今月のテーマと、それぞれの掲示の決まり
// トップの業種の名前から来る。ほかの月のテーマには、その業種の掲示の決まりの1つ目を添える（審査の決まり：ページにしかない中身）
import { page, esc, script, adSlot } from '../layout.mjs';
import { SITE } from '../site.mjs';
import { GYOSHU } from '../data/gyoshu.mjs';
import { gyoshuPath, entrancePath, fuda, monthHead, titleHtml, photo, SAKUTTO_SEISOU, SAKUTTO_GENBA, yomiBack } from '../parts.mjs';
import { GYOSHU_KANREN, relD, SAKUTTO_D, MAX_KANREN } from '../data/kanren.mjs';
import { gyoshuDesc } from '../describe.mjs';

// あわせて見る（#151）：道具と知識（GYOSHU_KANREN）→ 清掃・ビルメンだけ資格の更新とサクッと計算 → 読みもの。どの行にも理由の1行・5本まで
export function gyoshuRel(g, path) {
  const rows = [
    ...(GYOSHU_KANREN[g.key] || []),
    ...(g.key === 'seisou'
      ? [
          { href: '/shikaku/koushin/', t: '清掃作業監督者などの更新の期限', d: relD('/shikaku/koushin/') },
          { a: SAKUTTO_SEISOU, d: SAKUTTO_D.seisou },
          { a: SAKUTTO_GENBA, d: SAKUTTO_D.genba },
        ]
      : []),
    ...yomiBack(path),
  ];
  return rows.slice(0, MAX_KANREN);
}
const relSec = (g, path) => {
  const rows = gyoshuRel(g, path);
  if (!rows.length) return '';
  const li = rows.map((r) => `<li>${r.a ? r.a.replace('</a>', `<span class="ym-d">${esc(r.d)}</span></a>`) : `<a href="${r.href}">${esc(r.t)}<span class="ym-d">${esc(r.d)}</span></a>`}</li>`).join('');
  return `<section class="sec paper np" aria-labelledby="rel-h">\n<h2 class="sec-h" id="rel-h">あわせて見る</h2>\n<ul class="krel">${li}</ul>\n</section>`;
};

function entrance(month, themes, g, allThemes) {
  const others = allThemes.filter((t) => t.month !== month);
  const path = entrancePath(g);
  const items = themes.map((t) => {
    const tg = t.gyoshu.find((x) => x.key === g.key);
    return `<section class="sec sec-pick" aria-labelledby="h-${t.slug}">
<a class="pick-ph" href="${gyoshuPath(t, tg)}" tabindex="-1" aria-hidden="true">${photo(t.slug)}</a>
<h2 class="sec-h" id="h-${t.slug}"><a href="${gyoshuPath(t, tg)}">${titleHtml(t)}</a></h2>
<ol class="pick-rules">${tg.rules.map(([a]) => `<li>${esc(a)}</li>`).join('')}</ol>
<p class="pick-go"><a href="${gyoshuPath(t, tg)}">掲示と朝礼の文</a></p>
</section>`;
  });
  const body = `${monthHead(month, 'h1', esc(`${g.name}の安全衛生`), '', null, `g-${g.key}`)}
${fuda(entrancePath, g.key)}
${items.join('\n')}
${others.length ? `<section class="sec paper" aria-labelledby="oth-h">\n<h2 class="sec-h" id="oth-h">ほかの月のテーマ</h2>\n<ul class="khub oth">${others.map((t) => `<li><a href="${gyoshuPath(t, g)}"><b>${t.month}月 ${esc(t.title)}</b><span>${esc(t.gyoshu.find((x) => x.key === g.key).rules[0][0])}</span></a></li>`).join('')}</ul>\n</section>` : ''}
${relSec(g, path)}
${adSlot('end')}`;
  return {
    path,
    html: page({
      title: `${g.name}の${month}月の安全衛生 掲示と朝礼のテーマ｜${SITE.name}`,
      description: gyoshuDesc(g, month, themes, others),
      path,
      corner: 'anzen',
      body,
      js: script('gyoshu'),
      crumbs: [{ name: `${g.name}の安全衛生` }],
    }),
  };
}

export default function gyoshuPages({ month, themes, allThemes }) {
  return GYOSHU.map((g) => entrance(month, themes, g, allThemes));
}
