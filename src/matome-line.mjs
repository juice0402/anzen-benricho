// 月の紙をまとめて印刷するページ（/anzen/<月>/insatsu/）への入口の1行。文字のリンクだけで、ページの作りは変えない
// ページの本体は src/pages/matome.mjs（くわしくは docs/matome.md）
export const matomePath = (m) => `/anzen/${m}/insatsu/`;

// ◯月号：「今月の委員会で話すこと」の説明のすぐ下
export const matomeLine = (m) => `<p class="pk-one">この月の掲示・朝礼・委員会の資料・記録表を、会社名入りでまとめて印刷：<a href="${matomePath(m)}">${m}月の紙をまとめて印刷</a></p>`;

// テーマの入口・業種のページ：「続けて準備する」の最後の行
export const matomeLi = (m) => `<li><a href="${matomePath(m)}">${m}月の紙をまとめて印刷<span class="ym-d">掲示・朝礼・委員会の資料・記録表を会社名入りで</span></a></li>`;
