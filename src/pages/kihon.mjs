// 知識のページ：1ページで1つの問い。答え1行 → うちの職場（業種・人数）→ 道具 → 表 → チェック → A4の紙 → よくある質問 → 出典
// 印刷は A4 の紙（.psheet）だけ。ほかの部分には np をつけて印刷に出さない
import { page, esc, script, clientLib, adSlot, fudaLabel } from '../layout.mjs';
import { kihonHubDesc, kagakuHubDesc } from '../describe.mjs';
import { SITE } from '../site.mjs';
import { bandHead, gyoshuPath, yomiBackLi, faqSec } from '../parts.mjs';
import { GYOSHU } from '../data/gyoshu.mjs';
import { KIHON, BANDS } from '../data/kihon/index.mjs';
import { fmtDate, HOUREI, todayJst } from '../data/hourei.mjs';
import { ALL_THEMES } from '../data/themes.mjs';
import { YOTEI } from '../data/kihon/nenkan.mjs';
import { tool } from './kihon-tools.mjs';
import { qrSvg } from '../qr.mjs';
import { KAU_READY, kauPath } from '../data/kau.mjs';

const whenAttr = (w) => (w ? `${w.g ? ` data-g="${w.g.join(' ')}"` : ''}${w.n ? ` data-n="${w.n.join(' ')}"` : ''}` : '');
const json = (o) => JSON.stringify(o).replace(/</g, '\\u003c');
const host = SITE.url.replace('https://', '');

// 義務の区別（10/29 しょーくん。案C）：表の行は根拠の前に区分、やることは区分ごとに小見出し
// 区分は data の kb（g 法令の義務・d 努力義務・s 職場で決めること）。画面だけで、印刷には出さない（.np の節の中）
export const KB_NAME = { g: '法令の義務', d: '努力義務', s: '職場で決めること' };
const KB_ORDER = ['g', 'd', 's'];
const lawSpan = (r) => {
  const kb = KB_NAME[r.kb] ? `<b class="kb-${r.kb}">${KB_NAME[r.kb]}</b>` : '';
  const lw = r.law ? esc(r.law) : '';
  return kb || lw ? `<span class="law">${kb}${kb && lw ? '・' : ''}${lw}</span>` : '';
};
const todoLi = (it, i, j) =>
  `<li><label for="k-${i}-${j}"><input type="checkbox" id="k-${i}-${j}"><span>${esc(it.t)}</span></label></li>`;
const todoList = (c, i) => {
  const items = c.items.map((it, j) => [it, j]);
  // 区分を決められなかった項目（kb なし）は、小見出しの前にそのまま
  const none = items.filter(([it]) => !KB_NAME[it.kb]);
  return (none.length ? `<ul class="todo">${none.map(([it, j]) => todoLi(it, i, j)).join('')}</ul>` : '') + KB_ORDER.filter((k) => items.some(([it]) => it.kb === k))
    .map((k) => `<h3 class="kb-h kb-${k}">${KB_NAME[k]}</h3><ul class="todo">${items.filter(([it]) => it.kb === k).map(([it, j]) => todoLi(it, i, j)).join('')}</ul>`)
    .join('');
};

const choice = (dim, items, label) =>
  `<div class="fuda kp-row" role="group" aria-label="${label}">${items
    .map(([k, t]) => `<button type="button" class="fuda-b" data-${dim}="${k}" aria-pressed="false">${t}</button>`)
    .join('')}</div>`;

// A8.net の文字の広告：判定や道具のあとに1つ。「広告」と書き、コードはそのまま（印刷には出さない）
const a8Block = (p) => (p.a8 ? `<p class="a8 np"><span class="ad-label">広告</span>${esc(p.a8.lead)}${p.a8.code}</p>` : '');

const pickBlock = (p) => {
  if (!p.pick) return '';
  const fallback = p.pick.g && p.pick.n ? '業種と人数をえらぶと、答えが出ます' : p.pick.g ? '業種をえらぶと、答えが出ます' : '人数をえらぶと、答えが出ます';
  return `<section class="sec paper kp np" aria-labelledby="kp-h" data-need="${[p.pick.g ? 'g' : '', p.pick.n ? 'n' : ''].join(' ').trim()}">
<h2 class="sec-h" id="kp-h">うちの職場</h2>
${p.pick.g ? choice('g', GYOSHU.map((g) => [g.key, fudaLabel(g.label)]), '業種') : ''}
${p.pick.n ? choice('n', BANDS.map((b) => [b.key, esc(b.label)]), '人数') : ''}
<p class="kres" aria-live="polite" data-empty="${fallback}">${fallback}</p>
${p.result ? `<script type="application/json" class="kres-d">${json(p.result)}</script>` : ''}
</section>`;
};

// 表は1つ（table）か、いくつか（table を配列に）。2つめからは id に番号をつける
const tableBlock = (p) =>
  [].concat(p.table || [])
    .map((t, i) => {
      const id = i ? `kt-h${i}` : 'kt-h';
      return `<section class="sec paper np" aria-labelledby="${id}">
<h2 class="sec-h" id="${id}">${esc(t.h)}</h2>
<dl class="ktbl">${t.rows
    .map((r) => `<div${whenAttr(r.when)}><dt>${r.to ? `<a href="${esc(r.to)}">${esc(r.k)}</a>` : esc(r.k)}</dt><dd>${esc(r.v)}${lawSpan(r)}${r.src ? `<a class="law" href="${esc(r.src)}" rel="noopener">${esc(r.srcT || '事例を見る')}</a>` : ''}</dd></div>`)
    .join('')}</dl>
</section>`;
    })
    .join('\n');

const checkBlock = (p) =>
  (p.check || [])
    .map(
      (c, i) => `<section class="sec sec-todo np"${whenAttr(c.when)} aria-labelledby="kc-h${i}">
<h2 class="sec-h" id="kc-h${i}">${esc(c.h)}</h2>
${todoList(c, i)}
</section>`,
    )
    .join('\n');

// 紙のすみにサイト名と、そのページの QR（印刷のときだけ出る）
const qr = (p) => qrSvg(SITE.url + p.path);
const foot = (p) => `<p class="ps-foot"><span>${esc(SITE.name)}</span><span>${host}</span>${qr(p)}</p>`;

// 年間計画の紙（/anzen/nenkan/）：列は 月・全国の運動・うちの職場のテーマ・担当・済。
// 全国の運動は YOTEI でいつも埋める。業種ごとの表（テーマ名・掲示の決まりの1つ目・その月に施行の法改正）は
// ビルドのときに4つ作って入れておき、えらんだ業種のものだけ見せる（kihon.js）。えらばないとき・JavaScript なしは空欄の表
// 法改正は、作り直した日をふくむ年度（4月〜3月）の施行日のものだけ
export const fiscalYear = (iso = todayJst()) => {
  const [y, m] = iso.split('-').map(Number);
  return m >= 4 ? y : y - 1;
};
const monthNo = (label) => parseInt(label, 10);
export const nenkanLaws = (m, fy = fiscalYear()) =>
  HOUREI.filter((h) => {
    const [y, mm] = h.date.split('-').map(Number);
    return mm === m && y === (m >= 4 ? fy : fy + 1);
  });
export const nenkanCell = (m, g, fy = fiscalYear()) => {
  const ts = ALL_THEMES.filter((t) => t.month === m);
  const laws = nenkanLaws(m, fy);
  if (!ts.length && !laws.length) return '';
  const rule = ts.length ? ts[0].gyoshu.find((x) => x.key === g.key).rules[0][0] : '';
  return `${ts.length ? `<span class="pn-t">${ts.map((t) => `<a href="${gyoshuPath(t, g)}">${esc(t.title)}</a>`).join('・')}</span>` : ''}${rule ? `<span class="pn-r">${esc(rule)}</span>` : ''}${laws.map((h) => `<span class="pn-h">${Number(h.date.slice(5, 7))}/${Number(h.date.slice(8, 10))}施行 ${esc(h.title)}</span>`).join('')}`;
};
const nenkanBodies = (s) => {
  const fy = fiscalYear();
  const body = (g) =>
    `<tbody data-pg="${g ? g.key : ''}"${g ? ' hidden' : ''}>${s.first
      .map((f) => {
        const m = monthNo(f);
        return `<tr><td>${esc(f)}</td><td class="pn-u">${esc(YOTEI[m] || '')}</td><td>${g ? nenkanCell(m, g, fy) : ''}</td>${'<td></td>'.repeat(s.cols.length - 3)}</tr>`;
      })
      .join('')}</tbody>`;
  return [null, ...GYOSHU].map(body).join('');
};

// 用紙（kind: 'form'）。v を渡すと欄に字が入る（記入例）。data-pf は画面で書いた字を入れる所（報告書）
const PF_CH = 19; // 紙の1行に入る字の数のめやす（欄の幅 59cqw ÷ 字の大きさ 3.1cqw）
const formPaper = (p, o = {}) => {
  const s = p.sheet;
  const v = o.v || {};
  const na = o.na || {};
  const dd = (r, i) => {
    const t = v[r.k] ? esc(v[r.k]) : na[r.k] ? `<span class="pf-na">${esc(na[r.k])}</span>` : '';
    return `<dd style="--l:${r.lines || 1}"${o.input ? ` data-pf="${i}"` : ''}>${t}</dd>`;
  };
  return `<div class="psheet pf"${o.attr || ''}><div class="ps-in">
<p class="ps-title">${esc(s.title)}${o.kicker ? `<span class="pf-kicker">${esc(o.kicker)}</span>` : ''}</p>
${o.note || s.note ? `<p class="ps-note">${esc(o.note || s.note)}</p>` : ''}
<dl class="pf-rows">${s.rows.map((r, i) => `<div><dt>${esc(r.k)}</dt>${dd(r, i)}</div>`).join('')}</dl>
${foot(p)}
</div></div>`;
};

// 1か月の集計表（委員会用）。題の月と件数、表、委員会で話したこと、紙の下に事故の型の名前
// fill: 'hiyari'（#148）：ヒヤリハットの帳でえらんだ月の記録を hiyari.js が入れる（行は増やさない・入りきらない分は紙の下に1行）
const tallyPaper = (p, attr) => {
  const t = p.sheet.tally;
  return `<div class="psheet pt${t.fill === 'hiyari' ? ' pt-h' : ''}"${attr}><div class="ps-in">
<p class="ps-title"><span class="pt-m"></span>${esc(t.title)}</p>
<dl class="pg-f pt-f">${t.fields.map((f) => `<div><dt>${esc(f)}</dt><dd></dd></div>`).join('')}</dl>
<table class="pg-t pt-t"><thead><tr>${t.cols.map((c) => `<th>${esc(c)}</th>`).join('')}</tr></thead><tbody>${`<tr>${'<td></td>'.repeat(t.cols.length)}</tr>`.repeat(t.rows)}</tbody></table>
${t.fill === 'hiyari' ? '<p class="ps-note hy-more" hidden></p>\n' : ''}<dl class="pf-rows"><div><dt>${esc(t.talk.k)}</dt><dd style="--l:${t.talk.lines}"></dd></div></dl>
<p class="pt-types"><b>${esc(t.typesH)}</b>${t.types.map((x) => `<span>${esc(x)}</span>`).join('')}</p>
${foot(p)}
</div></div>`;
};

// 紙が何枚かある用紙（ヒヤリハット #51）：報告書／記入例／集計表から1枚えらぶ（えらんだ1枚だけ見せて印刷）
// えらび方は業種の切りかえと同じ文字の並び。記入例は4業種ぶんビルドで作り、えらんだ業種のものだけ見せる（kihon.js）
const formPapers = (p) => {
  const s = p.sheet;
  const kinds = [['form', '報告書']];
  if (s.examples) kinds.push(['rei', '記入例']);
  if (s.tally) kinds.push(['tally', '集計表']);
  const pick = kinds.length > 1
    ? `<div class="fuda ps-pick np" role="group" aria-label="印刷する紙">${kinds.map(([k, t], i) => `<button type="button" class="fuda-b" data-ps="${k}" aria-pressed="${i ? 'false' : 'true'}">${t}</button>`).join('')}</div>`
    : '';
  const input = s.input
    ? `<div class="ks-ctl pf-in np" data-psv="form">
${s.rows.map((r, i) => {
    const l = r.lines || 1;
    const f = l > 1
      ? `<textarea id="pf-${i}" rows="${l}" maxlength="${PF_CH * l}" autocomplete="off"></textarea>`
      : `<input id="pf-${i}" type="text" maxlength="${PF_CH}" autocomplete="off">`;
    return `<label class="ks-date" for="pf-${i}">${esc(r.k)}${f}</label>`;
  }).join('\n')}
<p class="ks-hint">書いた字は紙に入るだけで、送らず残しません</p>
<button type="button" class="ks-cal-b pf-clear">書いた字を消す</button>
</div>`
    : '';
  const rei = (s.examples || []).map((e) => formPaper(p, { v: e.v, na: e.na, kicker: '記入例', note: `職場のあんぜんサイトの事例（${e.name}）から`, attr: ` data-psv="rei" data-pr="${e.when.g.join(' ')}" hidden` })).join('\n');
  const reiNone = s.examples ? `<p class="ks-hint pr-none np" data-psv="rei" hidden>上の「うちの職場」で業種をえらぶと出ます</p>` : '';
  return {
    ctl: `${pick}\n${input}`,
    paper: `${formPaper(p, { input: s.input, attr: ' data-psv="form"' })}
${reiNone}
${rei}
${s.tally ? tallyPaper(p, ' data-psv="tally" hidden') : ''}`,
  };
};

// 議事録の紙（kind: 'minutes'。#80）：画面で書いた字を紙の欄に入れるだけ（送らない・保存しない）
// 月のテーマをえらぶと、そのテーマの gidai（今月の委員会で話すこと）が議題に入る。/kihon/gijiroku/?t=<テーマ> でもえらんだ形で開く（月のページから）
// 入力の id は「pj-」＋紙の欄の data-pj
const minutesThemes = () => [...ALL_THEMES].sort((a, b) => a.month - b.month);
const minutesPapers = (p) => {
  const s = p.sheet;
  const inp = (key, label, max) => `<label class="ks-date" for="pj-${key}">${esc(label)}<input id="pj-${key}" type="text" maxlength="${max}" autocomplete="off"></label>`;
  const ctl = `<div class="ks-ctl pj-in np">
<label for="pj-t">月のテーマ<select id="pj-t"><option value="">えらばない</option>${minutesThemes().map((t) => `<option value="${t.slug}">${t.month}月 ${esc(t.title)}</option>`).join('')}</select></label>
${s.head.map((k, i) => inp(`h${i}`, k, 12)).join('\n')}
${inp('w', s.who.k, s.who.max)}
<fieldset class="pj-fs"><legend>${esc(s.gidai.k)}</legend>${Array.from({ length: s.gidai.rows }, (_, i) => `<input id="pj-g${i}" type="text" maxlength="${s.gidai.max}" autocomplete="off" aria-label="${esc(s.gidai.k)} ${i + 1}">`).join('')}</fieldset>
<label class="ks-date" for="pj-k">${esc(s.talk.k)}<textarea id="pj-k" rows="${s.talk.lines}" maxlength="${s.talk.max}" autocomplete="off"></textarea></label>
${Array.from({ length: s.todo.rows }, (_, r) => `<fieldset class="pj-fs pj-fd"><legend>${esc(s.todo.k)} ${r + 1}</legend>${s.todo.cols.map((c, j) => `<label class="ks-date" for="pj-d${r}-${j}">${j ? esc(c) : '内容'}<input id="pj-d${r}-${j}" type="text" maxlength="${s.todo.max[j]}" autocomplete="off"></label>`).join('')}</fieldset>`).join('\n')}
${s.tail.map((k, i) => inp(`e${i}`, k, i ? 9 : 25)).join('\n')}
<p class="ks-hint">書いた字は紙に入るだけで、送らず残しません</p>
<button type="button" class="ks-cal-b pj-clear">書いた字を消す</button>
</div>
<script type="application/json" class="pj-d">${json(Object.fromEntries(minutesThemes().map((t) => [t.slug, t.gidai || []])))}</script>`;
  const cell = (key, k) => `<div><dt>${esc(k)}</dt><dd data-pj="${key}"></dd></div>`;
  const paper = `<div class="psheet pj"><div class="ps-in">
<p class="ps-title">${esc(s.title)}</p>
<dl class="pg-f pj-f">${s.head.map((k, i) => cell(`h${i}`, k)).join('')}<div class="pj-w"><dt>${esc(s.who.k)}</dt><dd data-pj="w"></dd></div></dl>
<div class="pj-b"><p class="pj-h">${esc(s.gidai.k)}</p><ol class="pj-g">${Array.from({ length: s.gidai.rows }, (_, i) => `<li data-pj="g${i}"></li>`).join('')}</ol></div>
<div class="pj-b"><p class="pj-h">${esc(s.talk.k)}</p><p class="pj-l" style="--l:${s.talk.lines}" data-pj="k"></p></div>
<table class="pg-t pj-t"><thead><tr>${s.todo.cols.map((c) => `<th>${esc(c)}</th>`).join('')}</tr></thead><tbody>${Array.from({ length: s.todo.rows }, (_, r) => `<tr>${s.todo.cols.map((_, j) => `<td data-pj="d${r}-${j}"></td>`).join('')}</tr>`).join('')}</tbody></table>
<dl class="pg-f pj-f pj-e">${s.tail.map((k, i) => cell(`e${i}`, k)).join('')}</dl>
${foot(p)}
</div></div>`;
  return { ctl, paper };
};

const sheetBlock = (p) => {
  const s = p.sheet;
  if (!s) return '';
  let ctl = '';
  let paper = '';
  if (s.kind === 'keiji') {
    const r0 = s.roles[0];
    ctl = `<div class="ks-ctl np">
<label for="kk-role">役目<select id="kk-role">${s.roles.map((r, i) => `<option value="${i}">${esc(r.name)}</option>`).join('')}</select></label>
<label for="kk-name">名前<input id="kk-name" type="text" maxlength="20" autocomplete="off" placeholder="名前を入れる"></label>
<p class="ks-hint">入れた名前はこの端末の中だけで使い、送りません</p>
${s.note ? `<p class="ks-hint">${esc(s.note)}</p>` : ''}
</div>
<script type="application/json" class="kk-d">${json(s.roles)}</script>`;
    paper = `<div class="psheet pk"><div class="tora" aria-hidden="true"></div><div class="ps-in">
<p class="pk-role" data-kk="role">${esc(r0.name)}</p>
<p class="pk-name" data-kk="name">　</p>
<p class="pk-sub">おもな職務</p>
<ol class="pk-duties" data-kk="duties">${r0.duties.map((d) => `<li>${esc(d)}</li>`).join('')}</ol>
<p class="pk-date">選任した日　　　　年　　月　　日</p>
${foot(p)}
</div></div>`;
  } else if (s.kind === 'form' && (s.input || s.examples || s.tally)) {
    ({ ctl, paper } = formPapers(p));
  } else if (s.kind === 'form') {
    paper = formPaper(p);
  } else if (s.kind === 'minutes') {
    ({ ctl, paper } = minutesPapers(p));
  } else if (s.kind === 'poster') {
    // 毎月のテーマの掲示と同じ形（決まり・確認欄・出典の1行）
    paper = `<div class="sheet"><div class="tora" aria-hidden="true"></div><div class="sheet-in">
<p class="s-kicker"><span>${esc(s.kicker[0])}</span><span>${esc(s.kicker[1])}</span></p>
<p class="s-title">${esc(s.title)}</p>
<ol class="rules">${s.rules.map(([a, b]) => `<li><div>${esc(a)}<span>${esc(b)}</span></div></li>`).join('')}</ol>
${s.senzai ? '<div class="sz-p" hidden><p class="sz-ph">うちの洗剤<span class="sz-more" hidden></span></p><ul class="sz-pl"></ul></div>\n' : ''}<table class="kakunin" aria-label="確認欄"><thead><tr><th>確認した日</th><th>名前</th><th>確認した日</th><th>名前</th></tr></thead><tbody>${'<tr><td></td><td></td><td></td><td></td></tr>'.repeat(5)}</tbody></table>
<p class="s-foot"><span>${esc(s.foot)}</span><span>${esc(SITE.name)}　${host}</span>${qr(p)}</p>
</div></div>`;
  } else if (s.kind === 'grid') {
    const first = s.first || [];
    if (s.fill === 'nenkan')
      ctl = `<div class="fuda pn-pick np" role="group" aria-label="業種">${GYOSHU.map((g) => `<button type="button" class="fuda-b" data-pg="${g.key}" aria-pressed="false">${fudaLabel(g.label)}</button>`).join('')}</div>`;
    paper = `<div class="psheet pg"><div class="ps-in">
<p class="ps-title">${esc(s.title)}</p>
${s.note ? `<p class="ps-note">${esc(s.note)}</p>` : ''}
${s.fields ? `<dl class="pg-f">${s.fields.map((f) => `<div><dt>${esc(f)}</dt><dd></dd></div>`).join('')}</dl>` : ''}
<table class="pg-t${s.fill === 'nenkan' ? ' pg-n' : s.fill === 'sokutei' ? ' pg-s' : ''}"><thead><tr>${s.cols.map((c) => `<th>${esc(c)}</th>`).join('')}</tr></thead>${s.fill === 'nenkan' ? nenkanBodies(s) : `<tbody>${Array.from({ length: s.rows }, (_, i) => `<tr>${s.cols.map((_, j) => `<td>${j === 0 && first[i] ? esc(first[i]) : ''}</td>`).join('')}</tr>`).join('')}</tbody>`}</table>
${s.fill === 'sokutei' ? '<p class="ps-note sk-more" hidden></p>' : ''}
${foot(p)}
</div></div>`;
  }
  return `<section class="sec sec-poster sec-sheet" aria-labelledby="ks-h">
<h2 class="sec-h" id="ks-h">${s.kind === 'keiji' || s.kind === 'poster' ? '掲示' : '用紙'}</h2>
${ctl}
${paper}
<button class="btn print-btn" type="button">A4で印刷</button>
</section>`;
};

// 何で測る？（#77）：何をどこで測るかを自分たちの言葉で1行、そのあとにそろえる物のページへ文字のリンク（楽天の商品はここに出さない）
const douguBlock = (p) =>
  p.dougu && p.dougu.length
    ? `<section class="sec paper np" aria-labelledby="kd-h">
<h2 class="sec-h" id="kd-h">何で測る？</h2>
<dl class="ktbl">${p.dougu.map((d) => `<div><dt>${esc(d.t)}</dt><dd>${esc(d.v)}<a class="law" href="${esc(d.href)}">${esc(d.a)}</a></dd></div>`).join('')}</dl>
</section>`
    : '';

const faqBlock = (p) => faqSec(p.faq, 'kf-h');

// そろえる物へ1行（#166）。データの kau の物のページがあるときだけ。文字のリンクだけ（理由の1行・「広告」は付けない）
const kauLineKihon = (p) => {
  const k = p.kau && KAU_READY.find((x) => x.key === p.kau);
  return k ? `<li><a href="${kauPath(k.key)}">そろえる物：${esc(k.t)}</a></li>` : '';
};

// 最後にこのページをつないだ読みもの（#98）
const relatedBlock = (p) => {
  const li = (p.related || []).map((r) => `<li><a href="${esc(r.href)}">${esc(r.t)}</a></li>`).join('') + kauLineKihon(p) + yomiBackLi(p.path);
  return li
    ? `<section class="sec paper np" aria-labelledby="kr-h">
<h2 class="sec-h" id="kr-h">あわせて見る</h2>
<ul class="krel">${li}</ul>
</section>`
    : '';
};

const srcBlock = (p) => `<section class="sec sec-src np" aria-labelledby="src-h">
<h2 class="sec-h" id="src-h">出典</h2>
<ol class="src">${p.src.map((s) => `<li><a href="${esc(s.u)}" rel="noopener">${esc(s.t)}</a></li>`).join('')}</ol>
<p class="src-note">確認日 ${fmtDate(p.checked)}。法令は改正されることがあります。最新の内容は e-Gov 法令検索と厚生労働省の公式ページで確認してください。</p>
</section>`;

// 目次のあるコーナー（/kihon/・/kagaku/）は、パンくずに目次をはさむ
const HUBS = { '/kihon/': '基本の決まり', '/kagaku/': '化学物質' };
const hubOf = (p) => Object.keys(HUBS).find((h) => p.path.startsWith(h));
const crumbsFor = (p) => (hubOf(p) ? [{ name: HUBS[hubOf(p)], href: hubOf(p) }, { name: p.h1 }] : [{ name: p.h1 }]);
const cornerFor = (p) => (p.path.startsWith('/anzen/') ? 'anzen' : p.path.startsWith('/kihon/') ? 'kihon' : p.path.startsWith('/kagaku/') ? 'kagaku' : 'kyotsu');

function one(p) {
  const body = `${bandHead(p.band || '基本の決まり', p.h1, `<p class="k-ans">${esc(p.answer)}</p>`)}
${pickBlock(p)}
${tool(p)}
${a8Block(p)}
${tableBlock(p)}
${douguBlock(p)}
${checkBlock(p)}
${sheetBlock(p)}
${faqBlock(p)}
${relatedBlock(p)}
${adSlot('end')}
${srcBlock(p)}`;
  return {
    path: p.path,
    html: page({
      title: `${p.title}｜${SITE.name}`.replace('｜｜', '｜'),
      description: p.description,
      path: p.path,
      corner: cornerFor(p),
      body,
      // 端末に残す記録帳（測る記録帳・ヒヤリハットの帳）は、部品（.mjs）とその画面の動き（.js）も入れる
      js: p.tool === 'sokutei' || p.tool === 'hiyari' ? `${clientLib(p.tool)}\n${script('kihon')}\n${script(p.tool)}` : p.tool === 'mazenai' ? `${clientLib('senzai')}\n${script('kihon')}\n${script('senzai')}` : script('kihon'),
      crumbs: crumbsFor(p),
    }),
  };
}

// 目次（/kihon/・/kagaku/）。できたページだけを並べる
function hub({ path, corner, band, h1, lead, title, description, list }) {
  const body = `${bandHead(band, h1, `<p class="pg-lead">${esc(lead)}</p>`, corner)}
<section class="sec paper" aria-labelledby="kh-h">
<h2 class="sec-h" id="kh-h">ページ</h2>
<ul class="khub">${list.map((p) => `<li><a href="${p.path}"><b>${esc(p.h1)}</b><span>${esc(p.answer)}</span></a></li>`).join('')}</ul>
</section>
${adSlot('end')}`;
  return { path, html: page({ title, description, path, corner, body, crumbs: [{ name: band }] }) };
}

export default function kihonPages() {
  const kihon = KIHON.filter((p) => !p.path.startsWith('/kagaku/'));
  const kagaku = KIHON.filter((p) => p.path.startsWith('/kagaku/'));
  const hubs = [];
  if (kihon.length)
    hubs.push(hub({ path: '/kihon/', corner: 'kihon', band: '基本の決まり', h1: '安全衛生の基本の決まり', lead: '人数・選任・記録の決まりを1ページずつ', title: `安全衛生の基本の決まり 早見と用紙（推進者・人数・記録・掲示）｜${SITE.name}`, description: kihonHubDesc(kihon), list: kihon }));
  if (kagaku.length)
    hubs.push(hub({ path: '/kagaku/', corner: 'kagaku', band: '化学物質', h1: '化学物質と洗剤の安全', lead: 'まぜない・SDS・管理者を1ページずつ', title: `化学物質の管理 まぜるな危険・SDSの見方・化学物質管理者｜${SITE.name}`, description: kagakuHubDesc(kagaku), list: kagaku }));
  return [...hubs, ...KIHON.map(one)];
}
