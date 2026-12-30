// 読みもの（/yomimono/）。1本1ファイル、ここに新しい順に並べる（目次とトップの「調べる」の本数はここから）
// 書き方とネタの山は docs/yomimono-neta.md。決まりは tests/yomimono.test.mjs
import stressCheckJunbi from './stress-check-junbi.mjs';
import kasuharaMise from './kasuhara-mise.mjs';
import kaisei202704 from './kaisei-2027-04.mjs';
import hiyariAtsumaranai from './hiyari-atsumaranai.mjs';
import yubisashiTouchCall from './yubisashi-touch-call.mjs';
import iinkai50ninMiman from './iinkai-50nin-miman.mjs';
import kagoshaAnzen from './kagosha-anzen.mjs';
import youtsuOmosaMeyasu from './youtsu-omosa-meyasu.mjs';
import koureiTentouMinaoshi from './kourei-tentou-minaoshi.mjs';
import chuboYukaKutsu from './chubo-yuka-kutsu.mjs';
import touketsuIriguchi from './touketsu-iriguchi.mjs';
import kashitsukiTeire from './kashitsuki-teire.mjs';
import fuyuNeta from './fuyu-neta.mjs';

export const YOMIMONO = [stressCheckJunbi, kasuharaMise, kaisei202704, hiyariAtsumaranai, yubisashiTouchCall, iinkai50ninMiman, kagoshaAnzen, youtsuOmosaMeyasu, koureiTentouMinaoshi, chuboYukaKutsu, touketsuIriguchi, kashitsukiTeire, fuyuNeta];
export const yomimonoPath = (y) => `/yomimono/${y.slug}/`;
