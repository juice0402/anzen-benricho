// データからページを作って dist/ に書き出す（依存パッケージなし）
import { rmSync, mkdirSync, writeFileSync, cpSync, existsSync, readFileSync } from 'node:fs';
import { join, dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { MONTH, THEMES, ALL_THEMES, themesInOrder } from '../src/data/themes.mjs';
import { nextKaisei } from '../src/data/hourei.mjs';
import home from '../src/pages/home.mjs';
import theme from '../src/pages/theme.mjs';
import gyoshuPages from '../src/pages/gyoshu.mjs';
import infoPages from '../src/pages/info.mjs';
import houreiPages from '../src/pages/hourei.mjs';
import shikakuPages from '../src/pages/shikaku.mjs';
import kihonPages from '../src/pages/kihon.mjs';
import monthPages from '../src/pages/months.mjs';
import kirokuPage from '../src/pages/kiroku.mjs';
import yomimonoPages, { feedXml, FEED } from '../src/pages/yomimono.mjs';
import soroeruPages from '../src/pages/soroeru.mjs';
import packPages from '../src/pages/pack.mjs';
import { PRODUCTS_PATH } from '../src/rakuten.mjs';
import { SITE } from '../src/site.mjs';
import { calendarIcs, shikouIcs, shikouTargets } from '../src/koyomi.mjs';
import { shikouPath } from '../src/data/hourei.mjs';
import { PACK_ROUTES } from '../src/pack-check.mjs';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const DIST = join(ROOT, 'dist');
// 楽天の商品（Actions がビルドの前に取る。コミットしない。#66）。REQUIRE_RAKUTEN=1（main・作り直し）でなければ止める
const productsFile = join(ROOT, PRODUCTS_PATH);
const products = existsSync(productsFile) ? JSON.parse(readFileSync(productsFile, 'utf8')) : null;
if (!products && process.env.REQUIRE_RAKUTEN === '1') {
  console.error('楽天の商品（data/rakuten/products.json）がありません');
  process.exit(1);
}
rmSync(DIST, { recursive: true, force: true });
mkdirSync(DIST, { recursive: true });

const write = (path, html, name) => {
  const file = name ? join(DIST, name) : join(DIST, path, 'index.html');
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, html);
};

const ctx = { month: MONTH, themes: THEMES, allThemes: themesInOrder(), kaisei: nextKaisei() };
const pages = [home(ctx), ...gyoshuPages(ctx), ...monthPages(ALL_THEMES, MONTH), kirokuPage(ALL_THEMES), ...ALL_THEMES.flatMap(theme), ...houreiPages(), ...shikakuPages(), ...kihonPages(), ...yomimonoPages(), ...soroeruPages(ALL_THEMES, MONTH, products), ...infoPages(), ...packPages()];

for (const p of pages) write(p.path, p.html, p.file);
// AdSense の運営者IDを入れたら ads.txt を置く（Google の決まった書き方）
if (SITE.adsense) writeFileSync(join(DIST, 'ads.txt'), `google.com, ${SITE.adsense.replace('ca-', '')}, DIRECT, f08c47fec0942fa0\n`);
if (existsSync(join(ROOT, 'public'))) cpSync(join(ROOT, 'public'), DIST, { recursive: true });
// カレンダーの購読（毎月1日の◯月号・運動の期間・法改正の施行日。#42）
writeFileSync(join(DIST, 'calendar.ics'), calendarIcs({ themes: ALL_THEMES }));
// 法改正の施行日を1件だけ入れる .ics（まだ施行されていない改正だけ。サイトマップには入れない。#139）
for (const h of shikouTargets()) {
  const file = join(DIST, shikouPath(h).slice(1));
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, shikouIcs(h));
}
// 読みものの RSS（#106）。読みものがあるときだけ。サイトマップには入れない
const feed = feedXml();
if (feed) writeFileSync(join(DIST, FEED.slice(1)), feed);
// Pages Functions（functions/pack/_middleware.js）を動かすのは /pack/ の下だけ。/pack/ そのものと、ほかのページは静的なまま（#82）
writeFileSync(join(DIST, '_routes.json'), JSON.stringify(PACK_ROUTES, null, 2) + '\n');
// 公開したら sitemap.xml（404 はのぞく）。lastmod は作り直した日
if (SITE.launched) {
  const day = new Date(Date.now() + 9 * 3600000).toISOString().slice(0, 10);
  // lastmod は中身を確かめた日（データの checked）。ないページは作り直した日
  const urls = pages.filter((p) => !p.file && !p.noSitemap).map((p) => `<url><loc>${SITE.url}${p.path}</loc><lastmod>${p.lastmod || day}</lastmod></url>`);
  writeFileSync(join(DIST, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>\n`);
}

console.log(`${pages.length} ページを作りました`);
