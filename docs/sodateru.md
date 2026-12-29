# 育てる山（夜の作業が上から1つずつ取る）
しょーくんが OK したものだけ。順番は上から。2026-11-04 に5つ OK（プロジェクトの資料 claude/sodatsu-spec.md）、11/6 に「買う理由」（連絡 C-025・claude/site-principles.md の「買いに来る理由がある人を集める」）を OK し、同じ日に楽天を API に変えて3つに分けた。同じ日の夜、12月号がトップに出る 11/15 より前に出すため、そろえる物の1つ目を1月のポスターより上にした（1月のポスターは 12/15 までに）。
1つの項目は、そのまま夜の issue の本文になる（claude/night-rules.md の「issue の書き方」の形）。出典の URL は、夜も開けるように項目に書いてある。

## 山

### [x] 読みものの置き場所（/yomimono/）と最初の1本（#59）
- やること：読みもののコーナーを作り、1本目を書く。データ `src/data/yomimono/index.mjs`（`YOMIMONO`・新しい順）と `src/data/yomimono/fuyu-neta.mjs`、ページ `src/pages/yomimono.mjs`（目次 `/yomimono/` と記事 `/yomimono/<slug>/`）、`src/site.mjs` のコーナーに「読みもの」、トップの「調べる」に1行（「季節のネタ・法改正のまとめなど◯本」）、サイトマップ、出典の点検（`scripts/check-sources.mjs` に記事の src を足す）、`tests/yomimono.test.mjs`、CLAUDE.md（いまの状態とファイルの表に1行ずつ）。1本目は docs/yomimono-neta.md のネタの山の1番目「冬の安全衛生ネタ 12〜2月の朝礼で話せること」を、同じファイルの書き方で書き、ネタの行を `[x]` にする
- できあがりの条件：`npm run check` が緑。`/yomimono/` と `/yomimono/fuyu-neta/` が出る。テストが docs/yomimono-neta.md のひな形の項目（slug・h1・title・description・d・published・checked・photo・lead・sections・voice・links・src）と、本文900字以上・出典2つ以上・links 1〜3・photo が photos.mjs にあることを見る。スマホ（390×660）とパソコン（1280×800）のスクショを並べて1枚にし、claude/site-principles.md の「使わないもの」と照らす
- 決まったこと：コーナーの名前は「読みもの」。データの形は docs/yomimono-neta.md のひな形のとおり（読みもの書きの予約タスクがそれで書く）。見た目はいまの部品だけで、新しい形は作らない：記事の頭は知識のページ・資格のページと同じ（パンくず・見出し・16:9 の写真）、目次の1行はトップの「こんなときは」と同じ形（写真 96×54・下線の太字・灰色の1行 d）。記事の中の並びは、はじめの答え（lead）→ 節（h2.sec-h、表があれば表）→ 運営者のひとこと（voice があるときだけ。見出し「運営者のひとこと」）→ 職場で確かめる（links）→ 広告の枠 adSlot('end') → 出典（ol.src。公開日と「◯年◯月◯日に確かめた内容です」）。記事は確認日の90日のテストと見張り（mihari の C）の対象外、毎週の出典の点検には入れる。説明文はデータの description をそのまま。印刷は作らない。写真は1本1枚で `ym-<slug>`（ほかのページと同じ写真は使わない）。パソコンの右の柱は、いまの rail（このページの中）がそのまま出る
- 迷ったら：ヘッダーのコーナーに6つめが1行に入らない幅があれば、ヘッダーには足さず、フッターとトップの「調べる」だけにする（スクショで見る）。はじめの答えの段落に `.pg-lead` は使わない（全ページ点検の22字の決まりがあるため。別のクラスにする）。本文の字数は lead・節の段落・表・voice の合計（出典とリンクの字は数えない）。出典のドメインはテストで見る（go.jp・lg.jp・jaish.gr.jp・jisha.or.jp・j-bma.or.jp。足すときは理由をコメントに）
- 読むファイル：docs/yomimono-neta.md、CLAUDE.md、src/pages/kihon.mjs と src/pages/shikaku.mjs（記事の頭と部品）、src/pages/home.mjs（「こんなときは」の行）、src/rail.mjs、scripts/check-sources.mjs、tests/photos.test.mjs、プロジェクトの資料 claude/anzen-handoff.md の「写真の作り方」
- 画像：1枚 `ym-fuyu-neta`。冬の朝の会社の通用口の前に立てかけた雪かきのスコップと、まいた融雪剤（写真ふう・16:9・人と文字なし。1月の転倒の写真〔入口のマットと手すり〕と見分けがつく絵に）
- マージ：する

### [x] 1月の2つ目のテーマ「暖房と一酸化炭素」（#61）
- やること：テーマを1つ足す。`src/data/issanka.mjs`（4業種の掲示・朝礼・やること・出典・memo、quiz、gidai、note、related など、いまのテーマと同じ項目）と `src/data/themes.mjs` の `ALL_THEMES`（TENTOU の次）。写真1枚。ポスターは次の項目
- できあがりの条件：`npm run check` が緑（data・koyomi・photos のテスト）。`/anzen/theme/issanka/` と4業種のページが出て、1月の月のページと業種の入口に並ぶ。業種のページの印刷が A4 1枚（Playwright で PDF にして数える）。書いていない別の Claude 2人（業種2つずつ）が、出典と照らして現場の目線で点検し、直した。quiz と gidai も作っていない軽いモデルが点検した
- 決まったこと：テーマ名「暖房と一酸化炭素」、slug `issanka`、month 1。業種の切り口：事務所・店舗＝石油ストーブ・ファンヒーターを使う部屋の換気と給油／飲食＝客席の炭火・七輪と、冬に閉めきった店内の暖房／製造＝屋内や低温の倉庫でエンジン式の機械（フォークリフト・発電機）を使わない・換気する／清掃・ビルメン＝エンジン式の機械（高圧洗浄機・発電機）を屋内・地下で使わない。10月の空気と換気（`kanki.mjs`）の飲食は業務用の厨房の CO 中毒を書いているので、1月は厨房の換気扇の話をくり返さず、つなぐ（related）。言い方は kanki と同じ「呼吸器のない人は入らず119番」「換気→外から測る→基準の内か確かめる」「症状が出た人は火や窓に向かわず外へ出て知らせる」。屋内で換気が足りない所の内燃機関は、法令の区分では安衛則578条（法令の義務）。石油ストーブなどの火災予防条例の話は「法令の区分では」「消防署に確認」。症状は書いても、病名と手当の判断は書かない
- 迷ったら：業種ごとの CO 中毒の数字が見つからなければ、出典の全体の数字か事例の件数を memo の「数字の入った1文」にする（memo に数字がないと業種の入口の説明文が80字に足りない）。一酸化炭素の警報器は法令の義務と書かない（職場で決めること）。運動（undo）は null にする（CO の全国の運動は見つかっていない。冬の感染症 kansen.mjs と同じ形）
- 出典（11/4 にチャットで開いた）：東京労働局「一酸化炭素中毒を起こさないためにチェックしましょう」https://jsite.mhlw.go.jp/tokyo-roudoukyoku/var/rev0/0145/1247/cochuudoku.pdf （飲食店・パン菓子店の厨房、換気・警報器・点検）／厚労省「一酸化炭素による労働災害の防止について」平成23年 https://www.mhlw.go.jp/web/t_doc?dataId=00tb7875&dataType=1&pageNo=1 （安衛則578条、発電機の排気が流れこんだ事例）／職場のあんぜんサイト 災害事例 No.687 屋内でガソリンエンジン付き機械を使って中毒 https://anzeninfo.mhlw.go.jp/anzen_pg/SAI_DET.aspx?joho_no=000687 ／厚労省「一酸化炭素による中毒」平成19年 https://www.mhlw.go.jp/bunya/roudoukijun/anzeneisei10/11.html （低温倉庫のフォークリフトの排ガスの事例）／長野労働局「一酸化炭素中毒（CO中毒）を防ごう」令和3年 https://jsite.mhlw.go.jp/nagano-roudoukyoku/content/contents/co_tyuudoku-boushi20211118.pdf （炭火・練炭・石油ストーブ・エンジンの機械）／消防庁 消防研究センター「火気器具等の取扱いについて」https://nrifd.fdma.go.jp/news/caution/heat_generator/index.html ／消費者庁「携帯発電機・カセットこんろ・モバイルバッテリーの使用にご注意ください」令和4年 https://www.caa.go.jp/policies/policy/consumer_safety/caution/caution_063 ／厚労省 業務用厨房の CO 中毒の注意喚起 平成22年 https://www.mhlw.go.jp/web/t_doc?dataId=00tb6263&dataType=1&pageNo=1
- 読むファイル：CLAUDE.md、src/data/kanki.mjs（形と言い方）、src/data/tentou.mjs（1月の形）、tests/data.test.mjs・tests/koyomi.test.mjs、プロジェクトの資料 claude/anzen-handoff.md の「テーマの作り方のメモ」「写真の作り方」
- 画像：1枚 `issanka`。事務所のすみに置いた石油ファンヒーターと、少し開けた窓（写真ふう・16:9・人と文字なし）
- マージ：する

### [x] そろえる物のページと楽天の取得（買う理由・その1）（#66）
- やること：楽天API で商品を取り、物ごとの「そろえる物」のページに出すしくみを作り、12月・1月・2月の3つの物のページを中身つきで作る。月のページ（◯月号）には、物の名前・なぜ今かの1行・そのページへの文字のリンクだけを出す（楽天の商品は出さない）。作るもの：`src/data/kau.mjs`（下の形）、`src/rakuten.mjs` と `scripts/fetch-rakuten.mjs`（machi-shakaika の同じ名前のファイルを写して、この形に合わせる）、`.github/workflows/deploy.yml`（ビルドの前に取得・毎日1回の作り直しを足す）、`.gitignore` に `data/rakuten/`、ページ `src/pages/soroeru.mjs`（目次 `/soroeru/` と物のページ `/soroeru/<key>/`）、月のページの「今月そろえる物」、`scripts/verify-dist.mjs` の楽天のページの点検、テスト `tests/rakuten.test.mjs`・`tests/kau.test.mjs`、プライバシーポリシー、フッターに「そろえる物」、CLAUDE.md（いまの状態とファイルの表）
- できあがりの条件：`npm run check` が緑（Secrets がない手元では商品の節が出ないだけで通る）。PR の build-deploy で取得が動き、check-run の注記に「呼び出し◯回・物ごとの件数」だけが出る（商品名は出ない）。プレビューの `/soroeru/hakimono/`・`suberidome/`・`daisha/` に商品3つずつ・「広告」の表示・クレジットが出て、AdSense のコードがない。12月・1月・2月の月のページに「今月そろえる物」が出て、AdSense はそのまま。スマホ（390×660）とパソコン（1280×800）のスクショを並べて1枚にし、claude/site-principles.md の「使わないもの」と照らす。物のページの文は、書いていない別の Claude が出典と照らして点検した
- 決まったこと（11/6 しょーくん。楽天は API に変えた・置き方は見本2案から案1「別のページ」）
  - 楽天API のアプリは anzen 専用に1つ（楽天ウェブサービスの最後の枠。許可するサイトは anzen-benricho.com）。Secrets は `RAKUTEN_APPLICATION_ID`・`RAKUTEN_ACCESS_KEY`・`RAKUTEN_AFFILIATE_ID`（11/6 にしょーくんが入れた。アプリの有効期限は 2027-11-06）。呼び方は machi と同じ新方式（applicationId＋accessKey、Referer と Origin は `https://anzen-benricho.com`）。1.1秒以上あけて呼び、429・5xx は待って3回まで
  - このリポジトリは公開なので、取ったものは `data/rakuten/`（.gitignore）に置いて HTML にするだけ。コミット・Actions の成果物（artifact）・ログに商品名や URL を出さない（楽天ウェブサービス規約 第10条9号）。ログと注記は件数だけ
  - 取得はビルドの前に毎回（push・PR・毎月1日と15日・毎日1回。毎日の分は分をずらす）。main と毎日の作り直しで取れなければ止める（終了コード1。前の公開がそのまま残る）。物ごとに3件に届かない物は、その物の商品の節だけ出さずに公開する。3件以上の物が半分より少なければ止める（楽天の仕様が変わったと見る）。Secrets のない PR・手元では取らず、商品の節を出さずにビルドする
  - AdSense は楽天の商品を出すページ（`/soroeru/<key>/`）に置かない（layout の `noAds`）。目次 `/soroeru/` は商品を出さないので AdSense はそのまま。月のページと記録帳は文字のリンクだけなので AdSense はそのまま
  - 物のページの並び：パンくず → 見出し（小さな字「◯月にそろえる物」か「測る道具」）→ 1行「広告　楽天アフィリエイトを利用しています」（1画面めに入れる）→ なぜ今か → 選ぶときに見る所（3つ）→ 楽天市場の商品（3つ。画像 128px・商品名・値段の幅「2,000円台」・「楽天市場で見る」）→ 値段を見た日 → クレジット（楽天の文字版のスニペットをそのまま）→ あわせて見る（月のページ・記録帳。サイトの中だけ）。商品の節の中のリンクは楽天のドメインだけ、`rel="sponsored nofollow noopener" target="_blank"`。画像は楽天の URL のまま（保存し直さない）、width と height を書き、loading="lazy"。見た目は目次の行と同じ部品（写真の行の形）で、新しい形は作らない
  - 商品のえらび方：物ごとのさがす言葉で商品検索（レビューの多い順・買えるものだけ・画像あり）→ must の言葉が入り ng の言葉が入らない・レビュー10件以上・評価4.0以上（物ごとに kau.mjs の minReviews・minRating で変えられる。吐いた物の処理セットは3件以上・3.5以上＝11/7）→ 同じお店は1つまで → 値段がまん中の3倍をこえるものは外す → 上から3つ（3つに届かない物は出さない。kau.mjs の minShow で下げられる＝吐いた物の処理セットは2つでも出す・11/7）。商品名は【】や★の飾りと絵文字を外す（machi の cleanName）
  - なぜ今かの数字は、そのテーマのデータ（memo・多いけが・note）にある数字だけを使い、新しい数字を足さない。選ぶときに見る所は、公的な資料かメーカーのカタログ・取扱説明書で2つ以上一致したことだけ（出典と確認日を物のデータに）。機種の名前やくらべ・順位は書かない。言葉は「文章」の決まりのとおり（おすすめ・お得・最安・今すぐ を使わない、あおらない）
  - `src/data/kau.mjs` の形：`KAU` は key → `{ t: 物の名前, kw: [さがす言葉], must: [], ng: [], why, theme, month, points: [選ぶときに見る所×3], src: [{ t, url }], checked }`（測る道具は month と theme の代わりに `sokutei: true`、why は記録帳の言い方）。`KAU_MONTH` は月 → key。はじめの key とさがす言葉：hakimono 吐いた物の処理セット（嘔吐物処理セット）12月・kansen／suberidome 出入口のすべり止めマット（玄関マット 業務用 滑り止め）1月・tentou／daisha 台車（台車 業務用）2月・youtsu／dansa 階段の段を見やすくするテープ（階段 滑り止め テープ）4月・kourei／wbgt 暑さ指数（WBGT）計（WBGT 熱中症 計）5月・necchu／tebukuro 切れにくい手袋（耐切創 手袋）6月・te／horeizai 保冷剤とクーラーボックス（保冷剤 クーラーボックス）7月・necchu-taiou／konsento コンセントのほこりよけカバー（コンセント カバー ほこり）8月・kanden／co2 CO2モニター（CO2モニター 二酸化炭素濃度計）10月・kanki／shokaki 業務用の消火器（消火器 業務用）11月・kasai／ondo 温湿度計（温湿度計）測る道具／shodo 照度計（照度計）測る道具。3月と9月はなし
  - この項目で中身まで作るのは hakimono・suberidome・daisha の3つ。ほかの key は `kw`・`must`・`ng`・`t` だけ先に入れ、points がない物はページも月のリンクも出さない（次の項目で足す）
- 迷ったら：PR の build-deploy で取得がキーの誤りで止まったら、PR の本文に書いて止める（main で取得が止まると公開が止まるため。キーはしょーくんに入れ直してもらう）。さがす言葉で3件に届かないときは、言葉を1つ足すか must をゆるめて、PR に書く（商品名は書かない）。商品が合っているかは夜には見られないので、マージのあとにしょーくんが本番の物のページを見て、合わない商品があればこのサイトのチャットで must・ng を直す。吐いた物の処理セットは病気を防ぐ・治すと書かない（備えの道具として）
- 読むファイル：CLAUDE.md、machi-shakaika（公開リポジトリ。`git clone --depth 1 https://github.com/juice0402/machi-shakaika`）の `src/rakuten.mjs`・`scripts/fetch-rakuten.mjs`・`.github/workflows/deploy.yml`（楽天の部分）・`scripts/verify-dist.mjs`（楽天のページの点検）・`tests/rakuten.test.mjs`、src/layout.mjs（noAds）、src/pages/months.mjs（月のページ）、src/pages/info.mjs（プライバシーポリシー）、src/data/themes.mjs と各テーマのデータ、プロジェクトの資料 claude/oshi-techo-spec.md の「楽天API・アフィリエイトのルール」と claude/sakutto-tougou-plan.md の「外部読み込みの点検」
- マージ：する（PR の build-deploy で取得が通ってから）

### [x] 1月「暖房と一酸化炭素」のポスター4枚（#70）
- やること：4業種のポスター（A4 の PDF）を作り、業種のデータに `poster` を入れる。絵は `art/poster/issanka/art.mjs`、Canva は大掃除の本番 DAHZG1vSiIU を copy-design して `node art/poster/canva-ops.mjs issanka` の操作で組む
- 順番：「1月の2つ目のテーマ『暖房と一酸化炭素』」のあと（そちらがマージ待ちなら、そのブランチの上に積む）
- できあがりの条件：`public/poster/<年-月>/issanka-<業種>.pdf` が4つ入り、業種のページの「A4で印刷」の下にリンクが出る。pdftotext で掲示の決まりの文が入っていることを確かめ、pdftoppm で4枚を並べて目で見た。`npm run check` が緑
- 決まったこと：形は案B「月めくりの1枚」（いまの68枚と同じ）。デザイン名「1月 暖房と一酸化炭素 ポスター（4業種・案B）」。絵は黒い太い線と赤1色で、人も手も描かない（ストーブ・窓・換気扇・エンジンの機械など）。顔に見える配置にしない。QR は入れない。Canva の素材は入れない（自分たちの絵とサイトの文字だけ）
- 迷ったら：Canva の取りこみ結果の smart_tags で、別の物に見えていないか確かめる。書き出しの URL は約1時間で切れるので、すぐ import.json で取りこむ
- 読むファイル：CLAUDE.md（ポスターの2行）、art/poster/ の lib.mjs・render.mjs・canva-ops.mjs・template-b.json、プロジェクトの資料 claude/anzen-handoff.md の「ポスターの作り方」
- マージ：する

### [x] そろえる物のページの残り（買う理由・その2）（#75）
- やること：前の項目で中身を作らなかった物のページ9つ（dansa・wbgt・tebukuro・horeizai・konsento・co2・shokaki・ondo・shodo）に、なぜ今か・選ぶときに見る所・出典を足し、月のページ（4・5・6・7・8・10・11月）の「今月そろえる物」を出す
- 順番：「そろえる物のページと楽天の取得」のあと（そちらがマージ待ちなら、そのブランチの上に積む）
- できあがりの条件：`npm run check` が緑。9ページに商品3つずつが出る（3件に届かない物は商品の節がなく、PR に書く）。書いていない別の Claude が出典と照らして点検した
- 決まったこと：前の項目の「決まったこと」のとおり。WBGT計・CO2モニター・温湿度計・照度計は、記録帳（次の項目）からもつなぐので、why は月のテーマの数字と記録帳の言い方の両方に合う1行に。保冷剤は病気を防ぐ・治すと書かない。消火器の設置の決まりはなぜ今かに書かない（火事のテーマのページにある）
- 迷ったら：テーマの掲示の決まり・やること・朝礼に、その物とつながる行がない月は月のリンクを出さず、PR の本文に書く（つながりを作り話で書かない）
- 読むファイル：CLAUDE.md、src/data/kau.mjs、src/pages/soroeru.mjs、各テーマのデータ
- マージ：する

### [x] 職場を測る記録帳（買う理由・その3）（#77）
- やること：知識のページを1つ足す。`src/data/kihon/sokutei.mjs`（index.mjs の setsubi の次）・`/kihon/sokutei/`。問いは「測った空気・暑さ・明るさは基準の内か」。測った数字（二酸化炭素 ppm・温度・湿度・照度 ルクス・WBGT）を入れると、決まりの数字とくらべて内か外かを出す（業種で事務所衛生基準規則か労働安全衛生規則かを切りかえる）。入れた数字は日付・場所といっしょに端末の中だけに残す（localStorage の新しいキー `anzen-sokutei-v1`。送らない）。今年度（4月〜3月）の月ごとの記録の表と、A4 1枚の測定記録表（印刷・すみに QR）。「何で測る？」の節に、4つの測る道具（CO2モニター・温湿度計・照度計・WBGT計）を1行ずつ、そろえる物のページ（`/soroeru/co2/`・`ondo/`・`shodo/`・`wbgt/`）への文字のリンクで（楽天の商品はこのページに出さない）。設備のページ（/kihon/setsubi/）・10月の空気と換気・5月の熱中症から1行のリンク。プライバシーポリシーの「保存する情報」に1行
- 順番：「そろえる物のページの残り」のあと（測る道具のページを使うため。マージ待ちなら、そのブランチの上に積む）
- できあがりの条件：`npm run check` が緑（kihon のテストの決まり：答えは40字まで・判定と印刷がある・条文は e-Gov を出典に）。記録のテスト（キーの名前・送らない・年度の切りかえ）を足した。このページに AdSense のコードがあり、楽天の商品・クレジットはない。印刷が A4 1枚（Playwright で PDF にして数える）。書いていない別の Claude が出典と照らして点検した。スマホとパソコンのスクショを並べて1枚
- 決まったこと（11/6 しょーくん）：基準の数字は、いまのサイトのデータと同じ出典・同じ言い方にそろえる（setsubi.mjs の照度・温度・湿度、kanki.mjs の二酸化炭素 5000ppm 以下と、空調や機械換気の設備が送る空気は 1000ppm 以下、hourei.mjs の necchusho の「WBGT 28度以上か気温31度以上の場所で、1時間以上続くか、1日4時間をこえる作業」）。表の行に区分（法令の義務・努力義務・職場で決めること）をつける（温度18〜28℃・湿度40〜70%は努力義務）。WBGT は「熱中症の報告の体制と手順の対象になる暑さか」だけを判定し、作業の重さごとの基準値の判定はしない（5月の熱中症のテーマへつなぐ）。測る道具は、何をどこで測るかを自分たちの言葉で書いたあとに、そろえる物のページへの文字のリンクで置く。機種の名前やくらべは書かない
- 迷ったら：事務所でない作業場（店の売り場・厨房・工場）で法令の数字がちがう・ないものは、事務所の数字を「目安」として出し、「法令の区分では業種で変わるので、労働基準監督署に確認」。中央管理方式の空気調和設備の2か月ごとの測定（事務所衛生基準規則）を書くなら、条文と労働局の資料の2つで確かめてから（確かめられなければ書かない）。記録は1か月・1場所・1件（同じ月と場所は上書き）
- 読むファイル：CLAUDE.md、src/data/kihon/setsubi.mjs・hiyari.mjs（印刷する紙）、src/data/kanki.mjs、src/data/hourei.mjs（necchusho）、src/pages/kihon.mjs・kihon-tools.mjs、src/client/kihon.js、src/client/rec.mjs（端末の中の記録の形）、tests/kihon.test.mjs、src/data/kau.mjs
- マージ：する

### [x] 委員会の議事録の紙（#80）
- やること：知識のページを1つ足す。`src/data/kihon/gijiroku.mjs`（index.mjs の junshi の次）・`/kihon/gijiroku/`。問いは「安全衛生の委員会の議事録は何を書き、何年残す？」。人数をえらぶ判定、決まりの表、A4 1枚の議事録の紙（日時・場所・出席者・議題・話したこと・決めたこと〔担当・いつまで〕・次の回・確認欄）。紙は画面で書いてそのまま印刷（入力した字は送らない・保存しない。ヒヤリハットの紙と同じ）。月をえらぶと、そのテーマの gidai（今月の委員会で話すこと）が議題に入る。月のページの「今月の委員会で話すこと」の下に、その月の議題が入った紙へのリンク
- できあがりの条件：`npm run check` が緑（kihon のテストの決まり：答えは40字まで・判定と印刷がある・条文は e-Gov を出典に）。印刷が A4 1枚（Playwright で数える）。書いていない別の Claude が出典と照らして点検した
- 決まったこと：URL `/kihon/gijiroku/`。50人以上の委員会の議事録は3年保存（安衛則23条）。50人未満は委員会の義務はなく、関係労働者の意見を聴くための機会を設ける（安衛則23条の2）。写真は付けない（ほかの知識のページと同じ）
- 迷ったら：23条の2 の区分は、厚労省の資料の言い方に合わせる。資料が義務と言い切っていなければ、表の行は区分（kb）を付けず条文の言い方を書き、「労働基準監督署に確認」。50人未満の議事録の残し方は「職場で決めること」。「議事の概要の周知」など出典で確かめられないことは書かない。e-Gov の安衛則の URL は、ほかの知識のページ（hozon.mjs など）と同じものを使う
- 出典（11/4 にチャットで開いた）：厚労省 FAQ「安全委員会、衛生委員会について教えてください。」https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/koyou_roudou/roudoukijun/faq/1.html （記録の3年保存、50人未満は意見を聴く機会）／厚労省「安衛則第23条の2に基づく関係労働者の意見を聴く機会の活用について」令和7年10月10日 https://www.mhlw.go.jp/content/11303000/001576427.pdf （朝礼・ミーティングなどの活用の例）／滋賀労働局「職場の安全衛生管理 小規模事業場における労働安全衛生関係法令のポイント」2022年 https://jsite.mhlw.go.jp/shiga-roudoukyoku/content/contents/001157032.pdf
- 読むファイル：CLAUDE.md、src/data/kihon/hiyari.mjs（画面で書いて印刷する紙）・hozon.mjs、src/pages/kihon.mjs・kihon-tools.mjs、src/client/kihon.js、tests/kihon.test.mjs、src/pages/months.mjs（月のページの議題）
- マージ：する

### [x] 今月の1問の問題集（#88）
- やること：全テーマの今月の1問（テーマの `quiz`）を、1ページでまとめて解けるようにする。`/anzen/quiz/`。月の順に並べ、答えると今月の1問と同じ赤ペンの丸（`src/client/quiz.js` の部品）。正解した問いを端末の中だけに覚え（localStorage の新しいキー `anzen-quiz-v1`。送らない）、上に「◯問中◯問正解」と、12か月のスタンプ（今年度の記録のスタンプ帳と同じ形）。月のページの今月の1問の下と、`/anzen/`（月ごとのテーマの一覧）から1行のリンク。プライバシーポリシーの「保存する情報」に1行
- できあがりの条件：`npm run check` が緑。テスト（全テーマの quiz が出る・キーの名前・送らない）を足した。スマホとパソコンのスクショで「使わないもの」と照らした
- 決まったこと：楽しさの「積み上がる」（claude/site-principles.md）。新しい形は作らず、1問の部品とスタンプ帳の部品を使う。写真は付けない。広告の枠は置かない。答えの解説（why）と出典は、いまの1問と同じに出す
- 迷ったら：1ページが長くなりすぎるとき（スマホで20画面より長い）は、月ごとに折りたたむ（details）。テーマが2つある月は、スタンプは両方正解で1つ
- 読むファイル：CLAUDE.md、src/client/quiz.js、src/client/rec.mjs・rec.js（スタンプ帳）、src/pages/months.mjs、src/pages/home.mjs、src/pages/info.mjs（プライバシーポリシー）、tests/koyomi.test.mjs・tests/rec.test.mjs
- マージ：する

### [x] テーマのページと問題集から、そろえる物へ1行（買う理由・その4）（#94）
- やること：テーマの入口 `/anzen/theme/<slug>/` と業種のページ `/anzen/theme/<slug>/<業種>/` の「あわせて見る」（src/pages/theme.mjs の `links()`）の最後に、そのテーマのそろえる物へ「そろえる物：<物の名前>」の文字のリンクを1行足す。物は src/data/kau.mjs の `theme` がそのテーマの slug で、ページがあり（points がある）、`monthLink` が false でないもの。今月の1問の問題集 `/anzen/quiz/`（src/pages/months.mjs の `quizPage`）の月の節の「◯月号へ」の行の下にも、その月のそろえる物（`kauOfMonth`）へ同じ形の1行（u-note）を足す。テストは tests/kau.test.mjs に
- 順番：「今月の1問の問題集」（PR #89）のあと（マージ待ちなら、そのブランチの上に積む）
- できあがりの条件：`npm run check` が緑。テスト（dist を読む）で、そろえる物のある各テーマの入口と4業種のページに、その物の /soroeru/<key>/ へのリンクがある・kanki（co2 は monthLink: false）のページにはない・問題集の月の節にその月の物へのリンクがある・これらのページに楽天の商品とクレジットがなく、AdSense のコードは今までどおりある、を見る。業種のページの印刷が A4 1枚のまま（「あわせて見る」は np で印刷に出ない）。スマホ（390×660）とパソコン（1280×800）のスクショを並べて1枚にし、claude/site-principles.md の「使わないもの」と照らした
- 決まったこと：楽天の商品はそろえる物のページだけ。ほかのページからは文字のリンクだけで、AdSense はそのまま（CLAUDE.md・この山の「そろえる物のページと楽天の取得」の決まったこと）。テーマの掲示・やること・朝礼につながる行がない物は月のリンクを出さない（kau.mjs の monthLink: false・この山の「そろえる物のページの残り」の迷ったら）。遊びに来た人に、いまの買う理由を渡すもの（両方に当たるもの）を先に作る（claude/site-principles.md の「買いに来る理由がある人を集める」）
- 迷ったら：物の名前は kau.mjs の `t` のまま、なぜ今か（why）は足さない（月のページにあるため）。テーマが2つある月は、物の `theme` のテーマのページにだけ出す（問題集は月の節に1行）。測る道具（温湿度計・照度計。month と theme がない）は出さない。掲示・朝礼・やること・ボタンのそばには置かず、「あわせて見る」の中と問題集の月の節の下だけ。1年の実施記録（/anzen/kiroku/）はこの山の別の項目なので、さわらない。新しい見た目の形は作らない（いまの .krel と .u-note）
- 読むファイル：CLAUDE.md、src/pages/theme.mjs（links）、src/pages/months.mjs（quizPage・「今月そろえる物」の出し方）、src/data/kau.mjs（kauOfMonth・monthLink）、tests/kau.test.mjs、scripts/verify-dist.mjs（楽天のページの点検）
- マージ：する
- 足した：育てる山の補充（自動・2026-11-12）

### [x] 読みものから、つないだページへ戻るリンク（#98）
- やること：読みものの「職場で確かめる」（データの `links`）でつないだサイトの中のページに、その読みものへ戻るリンクを自動で出す。`src/data/yomimono/index.mjs` の `YOMIMONO` から、`links` の href がそのページのパスと同じ読みものをさがす部品を1つ（例 `yomiBack(path)`。src/parts.mjs に）作り、テーマの入口と業種のページ（theme.mjs の links）・知識のページ（kihon.mjs）・資格のページ（shikaku.mjs の2か所）・法改正のページ（hourei.mjs）の「あわせて見る」の最後に「読みもの：<h1>」の文字のリンクで足す。「あわせて見る」の節がないページ（月のページ /anzen/<月>/・業種の入口など）は、読みものがあるときだけ同じ形の節（h2.sec-h「あわせて見る」と ul.krel）を広告の枠 adSlot('end') の前（広告の枠がないページはいちばん下）に足す。読みもの書きが記事を足すと、つないだページにも自動で出る
- 順番：「テーマのページと問題集から、そろえる物へ1行」のあと（同じ theme.mjs の links をさわる。マージ待ちなら、そのブランチの上に積む）。前の項目がまだ PR になっていなければ、この項目は取らずに止める
- できあがりの条件：`npm run check` が緑。tests/yomimono.test.mjs に、どの読みものの links の先のページ（/ から始まるもの）にも、その読みもの /yomimono/<slug>/ へのリンクがある（dist を読む）・読みものがつないでいないページには出ない、を足した。いまの3本で /anzen/12/・/anzen/1/・/anzen/2/・/anzen/theme/kanki/・/kihon/setsubi/・/anzen/theme/tentou/・/anzen/theme/tentou/seisou/ に出る。スマホ（390×660）とパソコン（1280×800）のスクショを並べて1枚にし、claude/site-principles.md の「使わないもの」と照らした
- 決まったこと：連絡 C-026（11/6 しょーくん「読み物を拡充、答えに関する読み物とか、記事のボリューム、自分で計算できるなどの来る理由を継続していくことが大切」）のやること2の「答えのページと読みものを相互にリンクする」（claude/common-tasks.md）。内部リンクでたどれるようにする（claude/site-principles.md の「楽しさで、わざわざ来てもらう」の入口の検索）。読みものの書き方（docs/yomimono-neta.md）は変えない（予約タスクがそのまま書ける）
- 迷ったら：1ページに出す読みものは新しい順に2本まで。パスはそのまま比べる（入口 /anzen/theme/tentou/ と業種のページ /anzen/theme/tentou/seisou/ は別のページ）。サイトの外（サクッと計算など）への links は数えない。トップと読みもののページには出さない。リンクの文字は h1 のまま（灰色の1行 d は足さない）。月のページの「あわせて見る」は広告の枠の前・法改正の節のあと。新しい見た目の形は作らない（いまの .krel）
- 読むファイル：CLAUDE.md、docs/yomimono-neta.md（ひな形の links）、src/data/yomimono/index.mjs、src/parts.mjs、src/pages/theme.mjs・kihon.mjs・shikaku.mjs・hourei.mjs・months.mjs・gyoshu.mjs、tests/yomimono.test.mjs
- マージ：する
- 足した：育てる山の補充（自動・2026-11-12）

### [x] このテーマを深く（「あわせて見る」に理由の1行・同じテーマのほかの月・道具）（#100）
- やること：テーマの入口と業種のページ（src/pages/theme.mjs の links）・資格のページ（src/pages/shikaku.mjs の「あわせて見る」）で、並べるリンクにそれぞれ理由の1行（`.ym-d` の灰色の1行。いまの読みもの・「続けて準備する」と同じ形）をつけ、次の2つを足す。①同じテーマのほかの月（下の組）②そのテーマで使う道具・知識のページ（src/data/kihon/ の判定・記録・用紙）。つなぎ方は新しいデータ `src/data/kanren.mjs`（テーマの slug → [{ href, t, d }]。資格は koushin のページの key → 同じ形）にまとめ、いまのテーマのデータの `related`（法改正など）は残して、表示のときに読みもの（前の項目の部品）→ 同じテーマのほかの月 → 道具・知識 → 同じ月のほかのテーマ → related の順に、1ページ5本まで
- 順番：「読みものから、つないだページへ戻るリンク」のあと（同じ theme.mjs の links をさわる。マージ待ちなら、そのブランチの上に積む。前の項目がまだ PR になっていなければ、この項目は取らずに止める）
- できあがりの条件：`npm run check` が緑。tests/ に、kanren.mjs の href がどれも dist にあるページ・自分のページへのリンクなし・1ページ5本まで・どの行にも d がある（全角30字まで）、を足した。tentou/seisou・necchu/seisou・kasai・/shikaku/koushin/bouka/ のスマホ（390×660）とパソコン（1280×800）のスクショを並べて1枚にし、claude/site-principles.md の「使わないもの」と照らした
- 決まったこと：連絡 C-027「サイトの中の沼」（claude/common-tasks.md）の案B「このテーマを深く（テーマの道）」。しょーくんが 11/12 に見本を見て「両方（Aは今、Bは夜）」に決めた（案A「続けて準備する・ほかの号・ほかの読みもの」は PR #91）。読み終えた人が「戻る」を押さずに、関係の理由が分かる次のページへ進めるように。数はしぼる・並べるだけにしない・水増ししない
  - ①同じテーマのほかの月の組（両方向に出す。理由の1行の例）：冬の転倒（1月）↔ 高年齢の人の安全（4月）「転倒は高年齢の人に多い」／熱中症の準備（5月）↔ 熱中症を見つけたら（7月）「準備と、見つけたとき」／夏の感電と電気の火事（8月）↔ 職場の火事に備える（11月）「電気からの火事」／心の健康（3月）↔ 働きすぎを防ぐ（11月）↔ ハラスメントとカスハラ（12月）「心の健康につながる」／冬の感染症（12月）↔ 職場の空気と換気（10月）「換気で感染を減らす」／暖房と一酸化炭素（1月）↔ 職場の空気と換気（10月）「換気」。組のないテーマには足さない（無理に作らない）
  - ②道具・知識のページの例：冬の転倒 → ヒヤリハットの報告書（/kihon/hiyari/）「すべった・つまずいたを書いて残す」・KY（/kihon/ky/）／熱中症の準備・見つけたら → 職場を測る記録帳（/kihon/sokutei/）「WBGT を測って残す」／職場の空気と換気 → 職場を測る記録帳「CO2 を測って残す」／年末の大掃除 → まぜると危ない（/kagaku/mazenai/）「洗剤を2つ使う前に」。ほかのテーマは、そのテーマの掲示・やることに出てくる道具のページだけ（なければ足さない）
  - 資格のページ：清掃作業監督者 ↔ 病院清掃受託責任者「同じ全国ビルメンテナンス協会の再講習」、甲種防火管理・防災管理 → 職場の火事に備える（11月・/anzen/theme/kasai/）「防火管理者が月のテーマで話すこと」、病院清掃受託責任者 → 冬の感染症（清掃・ビルメン）「おう吐物の処理」。講習の日程と受講料の表（#87）のあるページは、表の下の「申し込みの前に」の1行はそのまま
- 迷ったら：理由の1行は、リンクの先に何があるかを書く（「おすすめ」「便利」など使わない言葉は使わない）。1ページ5本をこえるときは related（法改正）を後ろから落とす。業種のページの組の先は同じ業種のページ（/anzen/theme/<slug>/<業種>/）、テーマの入口の組の先はテーマの入口。月のページ・読みもの・トップはさわらない
- 読むファイル：CLAUDE.md、src/pages/theme.mjs（links・nextLinks）、src/pages/shikaku.mjs、src/data/themes.mjs、src/data/kihon/index.mjs、tests/numa.test.mjs、claude/site-principles.md
- マージ：する
- 足した：連絡 C-027（11/12 しょーくん「両方（Aは今、Bは夜）」）

### [x] 資格の期限を何人分も残す台帳（資格の更新・その1：記録と表）（#102）
- やること：資格の更新の期限 `/shikaku/koushin/` で出した期限を、職場の何人分でも端末の中に残せるようにする。期限の結果の下に「台帳に残す」のボタンと呼び名の欄（入れなくてもよい・`inputmode="text"`・`maxlength="10"`）。入口のページの計算の下に「資格の期限の台帳」の節を足し、呼び名・資格・修了日・期限・あと何日を期限の近い順の表に出す（1行ずつ消せる。期限が過ぎた行は「期限切れ」と出して残す）。記録は localStorage の新しいキー `anzen-shikaku-v1`（送らない。いまの `koushin` のキーはそのまま残す）。期限の計算はいまの koushin.js と `icsLimit`（ics.mjs）を使い、足す・消す・並べかえは新しい部品 `src/client/daicho.mjs`（sokutei.mjs と同じく、ページでは export を外して入れる）。プライバシーポリシーの「ブラウザに保存する情報」（info.mjs の `STORED`）に1行。印刷の紙と資格ごとのページへの足しは次の項目
- できあがりの条件：`npm run check` が緑。tests/shikaku.test.mjs にテストを足した（キーの名前・送らない〔fetch・sendBeacon・XMLHttpRequest がない〕・期限の近い順・同じ呼び名と資格は上書き・防火・防災の4月1日の数え方が台帳でも同じ）。計算の部分はいままでどおりスマホの1画面（390×660）に入る。呼び名に `<b>` などを入れても HTML にならない（エスケープ）。スマホ（390×660）とパソコン（1280×800）のスクショを並べて1枚にし、claude/site-principles.md の「使わないもの」と照らした
- 決まったこと：連絡 C-026（11/6 しょーくん「読み物を拡充、答えに関する読み物とか、記事のボリューム、自分で計算できるなどの来る理由を継続していくことが大切」）の③「自分で計算できる・自分の数字が残る」を、いちばん表示の多い /shikaku/koushin/（claude/search-data-anzen.md の 11/6 の回で 61表示・7.8位・0クリック）に足す。計算と記録は端末の中だけで送らない（CLAUDE.md）。資格の更新には講座の広告を置かない（claude/anzen-handoff.md の「広告・アフィリエイト」）。title の頭「清掃作業監督者・病院清掃受託責任者」は変えない（docs/shikumi.md の「資格の更新の期限」）
- 迷ったら：呼び名が空なら「1人目」「2人目」のように番号で出す（名前を入れさせない）。同じ呼び名・同じ資格は上書き（職場を測る記録帳の「同じ月と場所は上書き」と同じ考え。呼び名が空の行どうしは上書きせず足す）。台帳から .ics をまとめて作る機能は作らない（1件ずつのいまの「カレンダーに入れる」のまま）。台帳が0件のときは節の見出しと1行だけにする。全ページ点検の1行の決まり（.u-note は26字など）にかかったら文を短くする。新しい見た目の形は作らず、いまの表（pg-t）を使う
- 読むファイル：CLAUDE.md、docs/shikumi.md の「資格の更新の期限」、src/pages/shikaku.mjs、src/client/koushin.js・ics.mjs、src/data/shikaku.mjs、src/client/sokutei.mjs・sokutei.js（端末の中の記録の形）、src/pages/info.mjs（STORED）、tests/shikaku.test.mjs・tests/sokutei.test.mjs
- マージ：する
- 足した：育てる山の補充（自動・2026-11-10）

### [x] 資格の期限の台帳（その2：A4の紙と資格ごとのページ）（#104）
- やること：「資格の期限を何人分も残す台帳（その1）」でできた台帳を、A4 1枚の台帳の紙にして印刷できるようにする（`.psheet`・紙のすみにサイト名と QR）。台帳が1件以上あるときだけ「印刷する」のボタンを出す。資格ごとのページ（kantoku・byouin・bouka）には「台帳に残す」と、入口の台帳への1行のリンクだけを足す。
- できあがりの条件：`npm run check` が緑。印刷が A4 1枚（Playwright で PDF にして数える）。呼び名に `<b>` などを入れても紙の上で HTML にならない。資格ごとのページの計算の部分もスマホの1画面（390×660）に入る。スマホとパソコンのスクショを並べて1枚にし、claude/site-principles.md の「使わないもの」と照らした
- 決まったこと：印刷は A4 1枚で、紙のすみにサイト名と QR（CLAUDE.md・claude/anzen-handoff.md の「大事な決めごと」）。記録は端末の中だけで送らない（CLAUDE.md）
- 迷ったら：A4 に入りきらない行は、期限の近い順に入るだけ入れ、紙の下に「ほかの◯件は画面の台帳で見る」の1行（職場を測る記録帳の紙と同じ形）。新しい見た目の形は作らず、いまの紙（.psheet）を使う。0件のときは紙もボタンも出さない
- 順番：「資格の期限を何人分も残す台帳（その1：記録と表）」のあと（そのブランチがマージ待ちなら、その上に作る）
- 読むファイル：CLAUDE.md、src/pages/shikaku.mjs、src/client/daicho.mjs（その1で作る）、src/pages/kihon.mjs（印刷の紙）、src/client/sokutei.mjs・sokutei.js（A4 の紙の形）、tests/shikaku.test.mjs
- マージ：する
- 足した：育てる山の補充（自動・2026-11-10）

### [x] 読みものの RSS（#106）
- やること：読みものの RSS `/yomimono/feed.xml` をビルドで作る（RSS 2.0。記事ごとに題・URL・説明文〔データの description〕・公開日〔published〕。新しい順・全部）。読みものの目次と記事のページ、トップの head に `<link rel="alternate" type="application/rss+xml">`（読みものが1本以上あるときだけ）。目次 /yomimono/ の下に「RSS で読む」の文字のリンクを1行。テストは tests/yomimono.test.mjs に足す。CLAUDE.md の「読みもの」の行と docs/shikumi.md の「読みもの」に RSS のことを短く
- できあがりの条件：`npm run check` が緑。テストで、feed.xml の件数が `YOMIMONO` と同じ・リンクが https://anzen-benricho.com/ から始まる・pages.dev が入らない・XML の特別な字（& < >）がエスケープされている、を見る。docs/yomimono-neta.md の書き方は変えずに、記事を足すと RSS にも入る
- 決まったこと：楽しさの「呼び戻せる入口：ホーム画面に追加・カレンダーの購読（.ics）・RSS」（claude/site-principles.md の「楽しさで、わざわざ来てもらう」）。ホーム画面に追加（/manifest.webmanifest）とカレンダーの購読（/calendar.ics）はもうあるので、まだの RSS を足す。形はサクッと計算の読みものの RSS（公開リポジトリ juice0402/sakutto-keisan の src/pages/yomimono.mjs の `FEED`・`feedXml`、src/layout.mjs の `feed`）に合わせる。外部のファイルは読まない（CLAUDE.md）
- 迷ったら：◯月号（月のページ）は入れず、読みものだけにする（サクッと計算と同じ。◯月号はカレンダーの購読が毎月1日に知らせている）。RSS の説明文はデータの description をそのまま使い、新しい文を書かない。サイトマップには入れない。ページの関数から xml を書き出す口がなければ、calendar.ics と同じく scripts/build.mjs で書き出す（全ページ点検は .html だけを見るので、xml は点検にかからない）
- 読むファイル：CLAUDE.md、docs/shikumi.md の「読みもの」、src/pages/yomimono.mjs、src/data/yomimono/index.mjs、src/layout.mjs（head）、scripts/build.mjs（calendar.ics の書き出し）、scripts/verify-dist.mjs、tests/yomimono.test.mjs、サクッと計算の src/pages/yomimono.mjs・src/layout.mjs（`git clone --depth 1 https://github.com/juice0402/sakutto-keisan`）
- マージ：する
- 足した：育てる山の補充（自動・2026-11-10）

### [x] 1年の実施記録に、月ごとのそろえる物（#110）
- やること：1年の実施記録 `/anzen/kiroku/` の「◯年度の12か月のテーマ」の各月の行に、その月のそろえる物（`kauOfMonth`。ページのある物だけ）を「そろえる物：物の名前」の文字のリンクで足す。印刷の紙（.kr-sheet）には足さない。テストを足す（tests/kau.test.mjs か新しい tests/kiroku.test.mjs）
- できあがりの条件：`npm run check` が緑。テストで、記録帳のページに `KAU_MONTH` の月のうちページのある物すべてへのリンクがあり、紙（.kr-sheet）の中に /soroeru/ のリンクがない・楽天の商品とクレジットがない・AdSense のコードはある、を見る。スマホ（390×660）とパソコン（1280×800）のスクショを並べて1枚にし、claude/site-principles.md の「使わないもの」と照らした
- 決まったこと：月のページと記録帳は、そろえる物へ文字のリンクだけを出し、AdSense はそのまま（この山の「そろえる物のページと楽天の取得」の決まったこと・CLAUDE.md の「月のページ・記録帳からは文字のリンクだけ」）。楽天の商品はそろえる物のページだけ（CLAUDE.md）。物のページの「あわせて見る」はもう記録帳へリンクしている（src/pages/soroeru.mjs）ので、記録帳からも返す。二大テーマの両方に当たる（積み上がる記録と、季節の備えの買う理由。claude/site-principles.md の「買いに来る理由がある人を集める」）
- 迷ったら：そろえる物のない月（3月・9月）は何も足さない。物の名前は kau.mjs の `t` のまま、なぜ今か（why）は足さない（月のページにあるため）。いまの .krel のリンクは1行いっぱいの形なので、テーマのリンクの下にそろえる物のリンクが行として並ぶ形でよい（新しい形は作らない）。ページの description は変えない。測る道具（温湿度計・照度計）は月がないので足さない
- 読むファイル：CLAUDE.md、src/pages/kiroku.mjs、src/data/kau.mjs、src/pages/months.mjs（今月そろえる物の出し方）、src/pages/soroeru.mjs（あわせて見る）、scripts/verify-dist.mjs（楽天のページの点検）、tests/kau.test.mjs
- マージ：する
- 足した：育てる山の補充（自動・2026-11-10）

### [x] CLAUDE.md を1万字以内に戻す（問題集と資格の日程は docs/shikumi.md へ）（#112）
- やること：CLAUDE.md（2026-11-12 の main で `wc -m` が 19,343。決まりは1万字以内）を1万字以内に戻す。「いまの状態」の長い行（AdSense・A8・お問い合わせ・検索結果での見え方・法人パック・自動で育つしくみ・そろえる物 など）は、くわしい所を docs/shikumi.md の節（なければ新しい節）か docs/pack.md へ文のまま移し、CLAUDE.md には1行と「くわしくは docs/shikumi.md の「◯◯」」だけ残す。あわせて、今月の1問の問題集（PR #89。/anzen/quiz/・localStorage `anzen-quiz-v1`）を docs/shikumi.md の「◯月号」の節に、資格の再講習の日程と受講料（PR #87）が docs/shikumi.md の「資格の更新の期限」にあるかを確かめ、ないものを足す
- 順番：PR #87・#89 のマージのあと（どちらも docs/shikumi.md か同じ話にかかる。まだ開いていれば main の上に作り、PR の本文に「#87・#89 のあとにマージ」と書く）
- できあがりの条件：`wc -m CLAUDE.md` が 10000 以下。`npm run check` が緑（コードは変えない）。CLAUDE.md から外した文が、すべて docs/ のどこかにある（PR の本文に、移した行と移した先の表）。書いていない別の Claude が、前と後の CLAUDE.md と docs をくらべて、なくなった決めごとがないかを点検した
- 決まったこと：CLAUDE.md は1万字以内に保ち、経緯・くわしいことは docs/ へ書く（CLAUDE.md の頭）。前に夜 #73（PR #74）で 11,877字 → 9,086字にした形と同じく、くわしい行は docs/shikumi.md へ（claude/reports/anzen.md の 2026-11-09「夜の作業」）。scripts/mihari.mjs の夜のメモと予約タスクが「リポジトリの CLAUDE.md」を読むので、ファイルの名前と場所は変えない
- 迷ったら：CLAUDE.md の「サイト作りの方針」「中身の決まり」「しくみ」の節にある決まり（送らない・外部を読まない・楽天は物のページだけ・AdSense を置かないページ・使わない言葉・出典と確認日・印刷は A4 1枚・マージの流れ・秘密）は CLAUDE.md に短く残し、経緯・日付・連絡の番号・細かいファイル名を docs へ移す。ファイルの表は残す。移すときは言いかえず、文をそのまま。docs/shikumi.md が2万字をこえそうなら、docs/ に新しいファイル（例 docs/kokoku.md）を作り、CLAUDE.md の「くわしいことは docs/ の」の行に名前を足す。1万字に届かないときは、届くまで「いまの状態」の行を docs へ回す（決まりの行は削らない）
- 読むファイル：CLAUDE.md、docs/shikumi.md、docs/pack.md、docs/mihari.md、scripts/mihari.mjs（CLAUDE.md を指す行）、プロジェクトの資料 claude/reports/anzen.md の 2026-11-09「夜 #73」の行
- マージ：する
- 足した：育てる山の補充（自動・2026-11-12）

### [x] 法改正のページに、よくある質問（#117）
- やること：法改正のページ `/hourei/<改正>/`（src/data/hourei.mjs の9つ）のデータに `faq: [{ q, a }]` を2〜3つずつ足し、src/pages/hourei.mjs の detail で「職場ですること」の下・「あわせて見る」の上に「よくある質問」の節を出す（知識のページの faqBlock と同じ形の dl.faq・印刷に出さない np）。問いは、その改正で担当者が聞きそうなこと（うちは対象か・いつの分から・何を用意するか・50人未満はどうか など）と、claude/search-data-anzen.md の検索語（「健康診断 項目変更 2027」「2023年に安全衛生法が改正されますが」など）。答えは1〜2文
- できあがりの条件：`npm run check` が緑。tests/hourei.test.mjs に、faq は0〜3つ・問いは「？」で終わる・答えは全角120字まで・同じ問いがほかの改正のページと重ならない、を足した。PR の check-run の出典の点検が通った（src/data を変えるので動く）。書いていない別の Claude が、各ページのデータの出典（src）と照らして点検し、直した
- 決まったこと：連絡 C-026 の②「ページ・記事のボリューム（水増しはしない）」を、クリックの多い /hourei/（claude/search-data-anzen.md の 11/11 の回で 6ページ・34表示・2クリック。/hourei/kagaku-2027/ は 3.3位で2クリック、/hourei/kenshin-2027/ は 11表示・16.5位・0クリック）に。答えはそのページのデータの出典にあることだけで、2つ以上で一致したもの（CLAUDE.md の中身の決まり）。罰則・届出は2つ以上の公的な資料で確かめたものだけ（CLAUDE.md の法改正の行）なので、データの bassoku・todokede にないことは FAQ にも書かない。言葉は「法令の義務」「努力義務」「職場で決めること」（claude/anzen-handoff.md の「義務の区別」）
- 迷ったら：2つの出典で一致しない問いは入れない（FAQ が0〜1つのページがあってよい）。新しい出典は足さない。施行日がまだ先で、国の Q&A が出ていないことは書かない。title・説明文（describe）・確認日（HOUREI_CHECKED）は変えない（全部の行を確かめ直したわけではないため）。読みもののネタの山にある題（2027年4月のまとめ・カスハラ・ストレスチェックの準備）とは重なってよいが、FAQ では長く説明せず1〜2文で答える。区分に迷う業種は「労働基準監督署に確認」。FAQPage の構造化データは作らない（知識のページにもないため）。時間が足りなければ、検索に出ている kagaku-2027・kenshin-2027 のページから先に書き、残りのページは PR の本文に「残り」と書く。
- 読むファイル：CLAUDE.md、src/data/hourei.mjs、src/pages/hourei.mjs、src/pages/kihon.mjs（faqBlock）、tests/hourei.test.mjs、scripts/check-sources.mjs、プロジェクトの資料 claude/anzen-handoff.md の「義務の区別」
- マージ：する
- 足した：育てる山の補充（自動・2026-11-12）

### [x] 月ごとのテーマの一覧に「12か月の委員会で話すこと」（#120）
- やること：月ごとのテーマの一覧 `/anzen/`（src/pages/months.mjs の `index`）の「月」の節の下・広告の枠 `adSlot('end')` の上に、「12か月の委員会で話すこと」の節を足す。月の順（`monthsOf` のいまの並び）に、月ごとの h3「◯月」→ テーマごとにテーマの名前（テーマが2つ以上の月だけ。月のページの `gidaiHtml` と同じ）→ そのテーマの `gidai` の3行（いまの `ul.gd`）→ 月のページと同じ議事録の紙へのリンク1行（いまの `p.gd-a`「この議題が入った議事録の紙（A4）」・`/kihon/gijiroku/?t=<slug>`。できれば月のページの gidaiHtml の中身を共通の関数にして両方で使う）。中身はテーマのデータの gidai だけで、新しい文は書かない。テストを足す（tests/numa.test.mjs か新しい tests/months.test.mjs。dist を読む）
- できあがりの条件：`npm run check` が緑。テストで、/anzen/ に gidai のある全テーマの gidai の文がすべてある・各テーマの /kihon/gijiroku/?t=<slug> へのリンクがある・節は広告の枠より上、を見る。/anzen/ の title・説明文（describe）は変えない。スマホ（390×660）とパソコン（1280×800）のスクショを並べて1枚にし、claude/site-principles.md の「使わないもの」と照らした
- 決まったこと：/anzen/ の title はもう「月ごとの安全衛生テーマ一覧｜朝礼ネタ・掲示物・委員会の議題」なのに、議題はページにない（src/pages/months.mjs）。検索語「11月 安全衛生委員会 テーマ」が1表示・1.0位で出ていて、/anzen/ のまとまりが表示いちばん（claude/search-data-anzen.md の 11/11 の回：39ページ・162表示）。1画面めの下に、そのページにしかない中身を置く（claude/site-principles.md の「広告の審査（AdSense）」）。どのページにも印刷・道具・チェックのどれかを持たせる（claude/anzen-handoff.md の「大事な決めごと」）＝議事録の紙へつなぐ。gijiroku は ?t=<テーマ> でえらんだ形で開く（src/pages/kihon.mjs の186行めの説明・src/client/kihon.js）。anzen は検索の落ちこみの「くらべ役」で、ふだんの足しはしてよい（claude/common-tasks.md の C-028）
- 迷ったら：gidai のないテーマは出さない（議事録のリンクも出さない）。h3 の「◯月」は月のページ /anzen/<月>/#gd-h への文字のリンクにする。新しい見た目の形は作らず、いまの `.gd`・`.gd-t`・`.gd-a` を使う。月のページの説明の1行（pg-lead・「委員会のない職場は…」の u-note）は節の頭に1回だけにする。トップと月のページはさわらない。印刷には出さない（np。/anzen/ に紙はないので、ふつうはなにもしなくてよい）。テーマの名前は `t.title`（seoName ではない。月のページと同じ）
- 読むファイル：CLAUDE.md、src/pages/months.mjs（index・gidaiHtml）、src/pages/kihon.mjs・src/client/kihon.js（gijiroku の ?t=）、src/data/themes.mjs、tests/numa.test.mjs
- マージ：する
- 足した：育てる山の補充（自動・2026-11-15）

### [x] 読みものから、つないだテーマのそろえる物へ1行（買う理由・その5）（#122）
- やること：読みもののページ（src/pages/yomimono.mjs の「あわせて見る」の `ul.krel`）の、links の行のあと・法人パックの行（`packLineReading`）の前に、そろえる物へ「そろえる物：<物の名前>」の文字のリンクを1行足す。物は、その読みものの links の href のうち `/anzen/theme/<slug>/`（業種のページ `/anzen/theme/<slug>/<業種>/` も）の slug を上から見て、`kauOfTheme(slug)` が最初に返した物（1本に1行まで）。links にテーマのページがない読みもの・物のないテーマだけの読みものには出さない。テストを足す（tests/kau.test.mjs か tests/yomimono.test.mjs。dist を読む）
- 順番：「1年の実施記録に、月ごとのそろえる物」のあと（同じ tests/kau.test.mjs をさわることがある。マージ待ちなら、そのブランチの上に積む）
- できあがりの条件：`npm run check` が緑。テストで、テーマのページにつないでいて物のある読みものには、その物の /soroeru/<key>/ へのリンクが1つだけある・そうでない読みものにはない・読みもののページに楽天の商品とクレジットがなく、AdSense のコードは今までどおりある、を見る。いまの3本（fuyu-neta・kashitsuki-teire・touketsu-iriguchi）のどれに出るかを PR の本文に書く。スマホ（390×660）とパソコン（1280×800）のスクショを並べて1枚にし、claude/site-principles.md の「使わないもの」と照らした
- 決まったこと：楽天の商品はそろえる物のページだけ。ほかのページからは文字のリンクだけで、AdSense はそのまま（CLAUDE.md・この山の「テーマのページと問題集から、そろえる物へ1行」の決まったこと）。物は kau.mjs の `kauOfTheme`（ページがあり monthLink が false でない物。#94）。遊びに来た人・読みに来た人に、いまの買う理由を渡すもの（claude/site-principles.md の「買いに来る理由がある人を集める」）。読みものの書き方（docs/yomimono-neta.md）は変えない（予約タスクがそのまま書ける。この山の「読みものから、つないだページへ戻るリンク」の決まったこと）
- 迷ったら：物の名前は kau.mjs の `t` のまま、なぜ今か（why）や灰色の1行（.ym-d）は足さない。読みもののデータに新しい欄は足さず、links から決める。links に同じテーマが2回あっても1行。新しい見た目の形は作らない（いまの .krel の li）。本文の中・最初の画面・ボタンのそばには置かない
- 読むファイル：CLAUDE.md、src/pages/yomimono.mjs、src/pack-line.mjs（packLineReading の入れ方）、src/data/kau.mjs（kauOfTheme）、src/data/yomimono/index.mjs、tests/kau.test.mjs、tests/yomimono.test.mjs、scripts/verify-dist.mjs（楽天のページの点検）
- マージ：する
- 足した：育てる山の補充（自動・2026-11-15）

### [x] テーマの入口に、よくある質問（その1：しくみと12月の4テーマ）（#125）
- やること：テーマの入口 `/anzen/theme/<slug>/`（src/pages/theme.mjs）に「よくある質問」の節を出すしくみを作り、12月の4テーマ（oosouji・koutsu・harassment・kansen）のデータ（src/data/<テーマ>.mjs のテーマの1段め）に `faq: [{ q, a }]` を2〜3つずつ足す。節は入口のページ（src/pages/theme.mjs の入口を作る所）の「出典」の節（`src-h`）のすぐ上。業種をえらぶ所・掲示より下。形は法改正のページのよくある質問（この山の「法改正のページに、よくある質問」で作るもの）と同じ dl.faq・印刷に出さない np。kihon.mjs の faqBlock が export されていなければ、export して使う（前の項目で共通の部品になっていれば、それを使う）。問いは、そのテーマで担当者が聞きそうなこと（法令の義務か・どの業種に多いか・掲示はいつ貼るか など）。答えは1〜2文。出典は、そのテーマの4業種の src を合わせたもの（どの業種の出典でもよい）から2つ以上で一致したことだけ
- 順番：「法改正のページに、よくある質問」のあと（同じ形の部品を使う。そちらがマージ待ちなら、そのブランチの上に積む。まだ PR になっていなければ、この項目は取らずに止める）
- できあがりの条件：`npm run check` が緑。テスト（tests/data.test.mjs か新しい tests/faq.test.mjs）に、faq は0〜3つ・問いは「？」で終わる・答えは全角120字まで・同じ問いがほかのテーマや法改正のページと重ならない、を足した。業種のページの印刷が A4 1枚のまま。PR の check-run の出典の点検が通った（src/data を変えるので動く）。書いていない別の Claude（サブエージェント）が、各テーマの業種のデータの出典（src）と照らして点検し、直した（点検ができなかったときは、その FAQ を入れずに PR の本文に「点検できず外した」と書く）。スマホ（390×660）のスクショで、入口の1画面めが変わっていないことを見た
- 決まったこと：答えのページを育てる（連絡 C-026 の②「ページ・記事のボリューム（水増しはしない）」・claude/common-tasks.md）。12月のテーマが今いちばんの波（claude/search-data-anzen.md の 11/11 の回：/anzen/theme/koutsu/ 22表示・1クリック・8.2位、「12月 安全衛生 ネタ」21表示、「交通安全 冬 ネタ」5表示）。答えはそのテーマのデータの出典（各業種の src）にあることだけで、2つ以上で一致したもの（CLAUDE.md の中身の決まり）。言葉は「法令の義務」「努力義務」「職場で決めること」（claude/anzen-handoff.md の「義務の区別」）。勧めは「呼びかけている」「すすめている」と書く（claude/anzen-handoff.md の「テーマの作り方のメモ」）。年末年始無災害運動は 12月1日〜1月15日（claude/anzen-handoff.md の「大事な決めごと」）。年末の交通安全運動の期間は都道府県ごとで決めつけない（claude/anzen-seisou-tougou-plan.md の「公開のあとに残っていること」）
- 迷ったら：2つの出典で一致しない問いは入れない（FAQ が0〜1つのテーマがあってよい）。新しい出典は足さない。title・説明文・確認日（checked）は変えない。読みもののネタの山にある題（インフルエンザで休ませるのは法令の決まり？・カスハラ対策の義務化）とは重なってよいが、FAQ では長く説明せず1〜2文で答え、ネタの題そのものの問い（年末年始無災害運動とは、も）は入れない。区分に迷う業種は「労働基準監督署に確認」。FAQPage の構造化データは作らない。業種のページ（/anzen/theme/<slug>/<業種>/）と月のページには出さない（入口だけ）。時間が足りなければ koutsu・oosouji から先に書き、残りのテーマは PR の本文に「残り」と書く
- 読むファイル：CLAUDE.md、src/pages/theme.mjs、src/pages/hourei.mjs（前の項目のよくある質問の部品）、src/pages/kihon.mjs（faqBlock）、src/data/oosouji.mjs・koutsu.mjs・harassment.mjs・kansen.mjs、tests/data.test.mjs、scripts/check-sources.mjs、プロジェクトの資料 claude/anzen-handoff.md の「義務の区別」「大事な決めごと」
- マージ：する
- 足した：育てる山の補充（自動・2026-11-15）

### [x] テーマの入口に、よくある質問（その2：1月・2月のテーマ）（#127）
- やること：その1で作ったしくみのまま、1月・2月のテーマ（tentou・issanka・youtsu）のデータに `faq: [{ q, a }]` を2〜3つずつ足す。コードは変えない（データとテストだけ）
- 順番：「テーマの入口に、よくある質問（その1）」のあと（マージ待ちなら、そのブランチの上に積む。まだ PR になっていなければ、この項目は取らずに止める）
- できあがりの条件：その1と同じ（`npm run check` が緑・テストの決まりが通る・出典の点検が通った・書いていない別の Claude が出典と照らして点検し直した）
- 決まったこと：その1の決まったことと同じ。1月・2月のネタは早めに（claude/search-data-anzen.md の 11/11 の回の見立て「1月・2月のネタも早めに」・「2月 安全衛生 ネタ」3表示・6.3位）。酸欠・一酸化炭素は「呼吸器のない人は入らず119番」「換気→外から測る→基準の内か確かめて入る」「症状が出た人は火や窓に向かわず外へ出て知らせる」のとおり（claude/anzen-handoff.md の「大事な決めごと」）。冬の転倒は「12月から2月か3月まで」（claude/anzen-handoff-old.md の PR #49）
- 迷ったら：その1の迷ったらと同じ。読みもののネタの山にある「腰痛を防ぐ重さの目安（国の指針）」とは重なってよいが、重さの数字の表は FAQ に入れず1〜2文で答える。2月の2つ目のテーマ「洗剤と薬品のラベル」はまだないので、さわらない
- 読むファイル：その1と同じ（データは src/data/tentou.mjs・issanka.mjs・youtsu.mjs）
- マージ：する
- 足した：育てる山の補充（自動・2026-11-15）

### [x] テーマの入口に、よくある質問（その3：火事・手のけが・心の健康）（#134）
- やること：その1で作ったしくみのまま、検索で表示のあるテーマ（kasai・te・kokoro）のデータ（src/data/kasai.mjs・te.mjs・kokoro.mjs のテーマの1段め）に `faq: [{ q, a }]` を2〜3つずつ足す。コードは変えない（データとテストだけ）
- 順番：「テーマの入口に、よくある質問（その2）」のあと（マージ待ちなら、そのブランチの上に積む。その1がまだ PR になっていなければ、この項目は取らずに止める）
- できあがりの条件：その1と同じ（`npm run check` が緑・テストの決まりが通る・PR の check-run の出典の点検が通った・下書きを見ていない別の Claude〔サブエージェント〕が各業種のデータの出典〔src〕と照らして点検し直した・業種のページの印刷が A4 1枚のまま）
- 決まったこと：その1の決まったことと同じ（答えのページを育てる＝連絡 C-026 の②）。表示のあるテーマから選んだ（claude/search-data-anzen.md の 11/11 の回：/anzen/theme/kasai/ 8表示・4.9位、「飲食店 手の怪我」3表示・10.7位、11/6 の回：/anzen/theme/te/inshoku/ 4表示、/anzen/theme/kokoro/seizo/ 3表示）。火事は、消防法と火災予防条例の決まりを「法令の区分では」と書き、迷うときは「消防署に確認」（CLAUDE.md の中身の決まり）。防火管理者は、収容人員が店や飲食店の入る建物は30人以上・事務所だけは50人以上。少量危険物は何Lからは書かない（claude/anzen-handoff.md の「大事な決めごと」の火事）。anzen は検索の「くらべ役」で、ふだんの小さな足しはしてよい（claude/sodatsu-spec.md の「検索が落ちたあいだの決まり」）
- 迷ったら：その1の迷ったらと同じ（2つの出典で一致しない問いは入れない・FAQ が0〜1つのテーマがあってよい・新しい出典は足さない・title・説明文・確認日は変えない・FAQPage の構造化データは作らない・入口だけに出す）。心の健康は、相談の窓口の電話番号を書かず、ストレスチェックの50人未満の義務化（2028年4月1日から）は「法改正のページ」へのつなぎで済ませて、FAQ では長く説明しない（読みもののネタの山に「50人未満のストレスチェック義務化への準備」があるため）。手のけがは、業種ごとの数字（割合）を FAQ に入れない（数字の出典の年と条件を1〜2文で言い切れないため）。時間が足りなければ kasai・te から先に書き、残りは PR の本文に「残り」と書く
- 読むファイル：その1と同じ（データは src/data/kasai.mjs・te.mjs・kokoro.mjs）、src/data/hourei.mjs（stress-check の slug）
- マージ：する
- 足した：育てる山の補充（自動・2026-11-17）

### [x] 1年の実施記録に「今月の1問」の欄（#136）
- やること：1年の実施記録 `/anzen/kiroku/`（src/pages/kiroku.mjs の紙の表 `kr-t`）の「やること」と「確認」のあいだに「1問」の欄を足す。ビルドで各月の行（`tr data-m`）に、その月のテーマのうち quiz のあるテーマの slug を `data-q="slug,slug"` で入れ、ページでは端末の問題集の記録（localStorage の anzen-quiz-v1・src/client/quiz.mjs の `quizStamp`）を読んで、その月の問いが全部正解なら「○」を入れる（○を入れる処理は src/client/rec.js の `.kr-t` を埋める所に足す）（まだなら空欄＝手で書ける）。quiz.mjs はページでは export を外して入れる（`clientLib('quiz')` のいまの入れ方。rec と同じ）。紙の下の注記（.ps-note）に「1問は問題集で正解した月に○（年度では分けません）」を足す（1行の決まりにかかったら短くする）。記録を新しく保存しない（読むだけ）
- できあがりの条件：`npm run check` が緑。テスト（tests/rec.test.mjs か tests/quiz.test.mjs）で、/anzen/kiroku/ の表に「1問」の列がある・quiz のある月の行に data-q がありテーマの slug と合う・quiz のない月は data-q が空か無い、を見る。Playwright で anzen-quiz-v1 に1つの月の全部の slug を入れて開き、その月の行だけに「○」が出る。印刷が A4 1枚のまま（Playwright で PDF にしてページ数を数える）。スマホ（390×660）とパソコン（1280×800）のスクショを並べて1枚にし、claude/site-principles.md の「使わないもの」と照らした
- 決まったこと：楽しさの7つの③「積み上がるもの」④「ここにしかない記録」（連絡 C-016・claude/site-principles.md の「楽しさで、わざわざ来てもらう」）。問題集は正解した問いを端末の中だけに覚える（#88・src/client/quiz.mjs）。今年度の記録は端末の中だけで送らない（CLAUDE.md）。印刷は A4 1枚（CLAUDE.md）。新しい保存のキーは作らないので、プライバシーポリシーの STORED は変えない
- 迷ったら：問題集の記録には年度がないので、年度で分けずに「その月の問いが全部正解なら○」とする（年度の切りかえで消さない）。テーマが2つ以上ある月は、全部正解のときだけ○（quizStamp のまま）。欄が増えて紙が A4 2枚になるときは、列の幅をせばめ、「テーマ」の字を小さくしない（ほかの列の幅で合わせる）。それでも収まらなければ PR の本文に書いて止める。○の字は記号の「○」を使い、絵文字や色の印は使わない。ページの一覧（12か月のテーマ）には○を出さない（紙だけ）
- 読むファイル：CLAUDE.md、src/pages/kiroku.mjs、src/client/rec.js・rec.mjs、src/client/quiz.mjs・quiz.js、src/pages/months.mjs（QUIZ_PATH と問題集の作り）、tests/rec.test.mjs・tests/quiz.test.mjs、docs/shikumi.md の「今年度の記録」「印刷」の節
- マージ：する
- 足した：育てる山の補充（自動・2026-11-17）

### [x] 法改正のページに「施行日をカレンダーに入れる」（#139）
- やること：法改正のページ `/hourei/<改正>/`（src/pages/hourei.mjs の detail）の、まだ施行されていない改正だけ、上の表（hr-facts）の施行日の下に「施行日をカレンダーに入れる」の文字のリンクを1つ出す。リンク先はビルドで作る `/hourei/<slug>/shikou.ics`（終日の予定1つ。SUMMARY は「施行：<改正の題>」、DESCRIPTION はページの URL と NOTE の1文。DTEND は施行日の翌日（koyomi.mjs の `DTEND;VALUE=DATE` と同じ）。書き出しは scripts/build.mjs で calendar.ics と同じく `writeFileSync` で（フォルダは `mkdirSync` の recursive で作る）。作り方は src/koyomi.mjs の calendarIcs と同じく src/client/ics.mjs の icsDay・icsStamp・icsText・icsFold を使う）。public/_headers に `/hourei/*/shikou.ics` の Content-Type（text/calendar; charset=utf-8。/calendar.ics と同じ）を足す
- できあがりの条件：`npm run check` が緑。tests/hourei.test.mjs に、施行済みの改正にはリンクも .ics もない・これからの改正には .ics があり DTSTART がデータの date と同じ・SUMMARY に題が入る・行の長さが75オクテット以内（icsFold）、を足した。ics の形は tests/ics.test.mjs のいまの決まりに合う。.ics はサイトマップに入れない。スマホ（390×660）で上の表の高さが大きく変わっていないことをスクショで見た
- 決まったこと：楽しさの7つの②「呼び戻せる入口（カレンダーの購読など）」（連絡 C-016・claude/site-principles.md の「楽しさで、わざわざ来てもらう」）。法改正のページは押されている（claude/search-data-anzen.md の 11/11 の回：/hourei/ 6ページ・34表示・2クリック、/hourei/kagaku-2027/ 3.3位・2クリック）。施行日はもう /calendar.ics の購読にも入っている（src/koyomi.mjs）ので、このリンクは1件だけ入れたい人のためのもの。外のスクリプトは読まない・何も送らない（CLAUDE.md）
- 迷ったら：「施行済み」かどうかは、ページの「施行済み／これから」と同じ判定（inForce と作り直しの日）。リンクは .hr-facts の施行日の dd の中に置き、新しい見た目の形は作らない（いまのリンクの下線のまま・ボタンにしない）。購読のほうへの案内は足さない（1行に1つ）。UID は `hourei-<slug>@anzen-benricho.com` のように決まった形にする（作り直しても同じ）。VALARM（通知）は入れない
- 読むファイル：CLAUDE.md、src/pages/hourei.mjs、src/data/hourei.mjs、src/koyomi.mjs（calendarIcs）、src/client/ics.mjs、scripts/build.mjs（calendar.ics を書く所）、public/_headers、tests/hourei.test.mjs・tests/ics.test.mjs
- マージ：する
- 足した：育てる山の補充（自動・2026-11-17）

### [x] 法改正のページの「職場ですること」のチェックを端末に残す（#141）
- やること：法改正のページ `/hourei/<改正>/` の「職場ですること」（`ul.todo` のチェック欄）で付けたチェックを、端末の localStorage の新しいキー `anzen-hourei-todo-v1` に残し、次に開いたときにも付いているようにする。中身は `{ <改正の slug>: [チェックした行の文] }`（行の番号ではなく文で覚える）。新しい `src/client/hourei-todo.js` を作り、detail の `page({ ... js: script('hourei-todo') })` で読ませる（いまの src/client/hourei.js は一覧のページ専用で、個別のページには読まれていない）。対象は `.sec-todo .todo` の中のチェック欄だけ（一覧の「うちの職場」の `ul.todo` とまぜない）。localStorage の読み書きは try/catch で包む（hourei.js の `hourei-u` の作りを写すだけ）。プライバシーポリシー（src/pages/info.mjs の `STORED`）に「法改正のページの『職場ですること』で付けたチェック」を1行足す
- 順番：「法改正のページに「施行日をカレンダーに入れる」」のあと（同じ src/pages/hourei.mjs・tests/hourei.test.mjs をさわることがある。マージ待ちなら、そのブランチの上に積む）
- できあがりの条件：`npm run check` が緑。テストで、キーの名前・送らない（fetch・sendBeacon・XMLHttpRequest がない）・プライバシーポリシーの STORED にある、を見る。Playwright で1つの改正のページのチェックを2つ付けて開き直すと付いたまま・ほかの改正のページには付かない、を確かめた。印刷に出る所は変わらない
- 決まったこと：連絡 C-026 の③「自分の数字が残る」（11/6 しょーくん「自分で計算できるなどの来る理由を継続していくことが大切」・claude/common-tasks.md）。利用者のデータは端末の中だけで送らない（CLAUDE.md の方針の前提）。プライバシーポリシーの「ブラウザに保存する情報」に足す（資格の期限の台帳 #102 と同じ）
- 迷ったら：チェックを全部外したら、その改正の slug をキーの中から消す（空の配列を残さない）。「チェックを全部消す」ボタンは作らない。チェックした日付は残さない。localStorage が使えないときは、いままでどおり残らないだけにする（エラーを出さない）。一覧のページ（/hourei/）に「◯つ済み」などは出さない。データの文を直したときは、その行のチェックが外れてよい（番号で覚えない）
- 読むファイル：CLAUDE.md、src/pages/hourei.mjs、src/layout.mjs（page の js と script() の渡し方）、src/client/hourei.js（作りを写すだけ）、src/pages/info.mjs（STORED）、tests/hourei.test.mjs、tests/shikaku.test.mjs（送らないの見方の例）
- マージ：する
- 足した：育てる山の補充（自動・2026-11-17）

### [x] ヒヤリハットを端末に残す帳（その1：入力と一覧）（#143）
- やること：ヒヤリハットのページ `/kihon/hiyari/`（src/data/kihon/hiyari.mjs）に、職場を測る記録帳（/kihon/sokutei/・#77）と同じ形の「ヒヤリハットの帳」の入力と一覧を足す。欄は 日付（はじめは今日）・場所（`inputmode="text"`・`maxlength="20"`）・何が起きそうだったか（`maxlength="60"`）・事故の型（月のヒヤリハットの紙の `tally.types` の21分類から1つえらぶ。えらばなくてもよい）・対策（`maxlength="40"`）。「帳に残す」で localStorage の新しいキー `anzen-hiyari-v1` に残す（送らない）。その下に、残した記録の一覧（日付の新しい順・1行ずつ消せる）を、いまの表（pg-t）で出す。足す・消す・読み書きは新しい部品 `src/client/hiyari.mjs`（sokutei.mjs と同じく、ページでは export を外して `clientLib('hiyari')` で入れる）、画面の動きは `src/client/hiyari.js`。kihon-tools.mjs の TOOLS に `hiyari` を足し、hiyari.mjs のデータに `tool: 'hiyari'` と toolData（欄の名前）。kihon.mjs の js の読み分け（いまは sokutei だけ）に hiyari を足す。プライバシーポリシー（src/pages/info.mjs の `STORED`）に「ヒヤリハットの帳に残した記録」を1行。月ごとの表はその2、印刷の紙に入れるのはその3
- できあがりの条件：`npm run check` が緑。新しい tests/hiyari.test.mjs で、キーの名前・送らない（fetch・sendBeacon・XMLHttpRequest がない）・足すと消すの動き・日付か「何が起きそうだったか」が空なら残さない・500件をこえたら残さない・21分類にない型は残さない（空にする）・STORED にある、を見る。場所や「何が起きそうだったか」・対策に `<b>` などを入れても HTML にならない（エスケープ）。用紙（報告書の紙・月の紙）の印刷はいままでどおり A4 1枚ずつ（Playwright で PDF にして数える）。スマホ（390×660）とパソコン（1280×800）のスクショを並べて1枚にし、claude/site-principles.md の「使わないもの」と照らした
- 決まったこと：連絡 C-026 の③「自分で計算できる・自分の数字が残る」（11/6 しょーくん「自分で計算できるなどの来る理由を継続していくことが大切」・claude/common-tasks.md）と、楽しさの7つの③「積み上がるもの」④「ここにしかない記録」（連絡 C-016・claude/site-principles.md の「楽しさで、わざわざ来てもらう」）。/kihon/hiyari/ は「ヒヤリハット 書き方」「ヒヤリハット報告書」で出ているのに 66.5位（claude/search-data-anzen.md の 11/11 の回：8表示）。記入例は職場のあんぜんサイトの事例だけ・事故の型は職場のあんぜんサイトの21分類の名前・集計と委員会での話し合いは法令の義務ではない（claude/anzen-handoff.md の「大事な決めごと」のヒヤリハット）。利用者のデータは端末の中だけで送らない（CLAUDE.md）。プライバシーポリシーの「ブラウザに保存する情報」に足す（資格の期限の台帳 #102 と同じ）
- 迷ったら：placeholder に自分で作った例文は入れない（記入例は職場のあんぜんサイトの事例だけのため。欄の名前だけでよい）。帳の頭の1行は「人の名前は書かない。記録はこの端末の中だけ」の形で、.u-note の26字に収める。日付と「何が起きそうだったか」が空なら残さない（1行の案内）。同じ日・同じ文でも上書きせず足す（ヒヤリハットは同じことが2回起きてよいため）。記録は500件まで。こえたら残さず「古い記録を消してから」の1行（だまって消さない）。書きかえの機能は作らない（消して入れ直す）。帳が0件のときは見出しと1行だけ。新しい見た目の形は作らず、記録帳（sokutei）の部品と表（pg-t）を使う。帳の入力の欄までがスマホの1画面に入ればよい（一覧は下へ）。「ヒヤリハットの集計は義務？」の FAQ の答えはそのまま
- 読むファイル：CLAUDE.md、src/data/kihon/hiyari.mjs、src/pages/kihon.mjs・kihon-tools.mjs、src/client/sokutei.mjs・sokutei.js（作りを写す）、src/pages/info.mjs（STORED）、tests/sokutei.test.mjs、docs/shikumi.md の「知識のページ」
- マージ：する
- 足した：育てる山の補充（自動・2026-11-22）

### [x] ヒヤリハットを端末に残す帳（その2：月ごとの件数と事故の型の表）（#146）
- やること：その1の帳の一覧の上に、月をえらぶ欄（記録のある月だけをえらべる。はじめは記録のいちばん新しい月）を足し、一覧をえらんだ月の記録だけにする（日付の順）。その下に、その月の件数と、事故の型ごとの件数（多い順。型をえらばなかった記録は「型なし」で最後）を、いまの表（pg-t）で出す。月ごとに分ける・数えるは src/client/hiyari.mjs に関数を足し、画面は src/client/hiyari.js
- 順番：「ヒヤリハットを端末に残す帳（その1）」のあと（同じ hiyari.mjs・hiyari.js・tests/hiyari.test.mjs をさわる。マージ待ちなら、そのブランチの上に積む。その1がまだ PR になっていなければ、この項目は取らずに止める）
- できあがりの条件：`npm run check` が緑。tests/hiyari.test.mjs に、月は日付の年と月で分ける・えらべる月は記録のある月だけ・その月の件数・事故の型ごとの件数が多い順・同じ数なら21分類の並び・型なしは最後、を足した。Playwright で2つの月に記録を入れ、月をえらびかえると一覧と表が変わる、を確かめた。スマホ（390×660）とパソコン（1280×800）のスクショを並べて1枚にし、claude/site-principles.md の「使わないもの」と照らした
- 決まったこと：その1の決まったことと同じ（集計は法令の義務ではない・事故の型は21分類の名前のまま）
- 迷ったら：月は年度では分けない（日付の年と月）。月をえらぶ欄はいまの選択の欄（select）で、付箋や四角いボタンを並べた切りかえにしない。グラフや色の帯は足さない（表だけ）。型の名前は21分類のまま略さない。記録が0件のときは月の欄も表も出さない
- 読むファイル：CLAUDE.md、src/client/hiyari.mjs・hiyari.js（その1で作る）、src/data/kihon/hiyari.mjs（tally.types）、src/client/sokutei.mjs（月ごとの扱い）、tests/hiyari.test.mjs
- マージ：する
- 足した：育てる山の補充（自動・2026-11-22）

### [x] ヒヤリハットを端末に残す帳（その3：月の紙に入れて印刷）（#148）
- やること：その2でえらんだ月の記録を、いまの「月のヒヤリハット」の紙（hiyari.mjs の `sheet.tally`・委員会用の1か月の集計表）に入れて印刷できるようにする。紙の表の 日付・場所・何が起きそうだったか・事故の型・対策 の欄に日付の順で入れ、件数の欄に数を入れる（「対策をした日」と「委員会で話したこと」は手で書くので空のまま）。記録のない月や帳が0件のときは、いまの白紙の紙のまま。kihon.mjs の紙の表の作り（`s.fill === 'sokutei'` の形）に `fill: 'hiyari'` を足し、紙を埋めるのは src/client/hiyari.js
- 順番：「ヒヤリハットを端末に残す帳（その2）」のあと（同じ hiyari.js・tests/hiyari.test.mjs をさわる。マージ待ちなら、そのブランチの上に積む。その2がまだ PR になっていなければ、この項目は取らずに止める）
- できあがりの条件：`npm run check` が緑。印刷が A4 1枚のまま（Playwright で、記録0件・5件・12件で PDF にしてページ数を数える）。tests/hiyari.test.mjs に、紙の行に入るのは `tally.rows`（いまは10行）まで・こえた分の数の1行・記録のない月は空の紙、を足した。紙の上でも `<b>` などが HTML にならない。紙の下の事故の型の21分類（この並び・名前のまま）は変わらない。スマホ（390×660）のスクショと PDF の1ページめの絵を並べて1枚にした
- 決まったこと：その1の決まったことと同じ。印刷は A4 1枚で、紙のすみにサイト名と QR（CLAUDE.md・claude/anzen-handoff.md の「大事な決めごと」）。資格の期限の台帳の紙（#104）・職場を測る記録帳の紙（#77）と同じ形
- 迷ったら：紙に入りきらない月は、日付の古い順に10行入れ、紙の下に「ほかの◯件は画面の帳で見る」の1行（記録帳と台帳の紙と同じ形・.ps-note）。件数の欄は、紙に入らなかった分も入れた、その月の全部の数。事故の型の欄は21分類の名前のまま（略さない）。字が欄に入りきらないときは、字を小さくせず折り返す（それで2枚になるときは「何が起きそうだったか」の列を広げ、ほかの列でせばめる。それでも収まらなければ PR の本文に書いて止める）。報告書の紙（1件ずつの用紙）には入れない
- 読むファイル：CLAUDE.md、src/data/kihon/hiyari.mjs（tally）、src/pages/kihon.mjs（紙の表・fill）、src/client/hiyari.mjs・hiyari.js（その1・その2で作る）、src/client/sokutei.js（紙を埋める形）、tests/hiyari.test.mjs、docs/shikumi.md の「印刷」
- マージ：する
- 足した：育てる山の補充（自動・2026-11-22）

### [x] 業種の入口に「この業種で使う道具と知識」（#151）
- やること：業種の入口 `/anzen/gyoshu/<業種>/`（src/pages/gyoshu.mjs）の「ほかの月のテーマ」の下・広告の枠 `adSlot('end')` の上の「あわせて見る」の節に、その業種の担当者が使う知識のページ・道具へのリンクを、理由の1行（`.ym-d` の灰色の1行。テーマのページの「あわせて見る」と同じ形）つきで足す。つなぎ方は src/data/kanren.mjs に新しい `GYOSHU_KANREN`（業種の key → [{ href, t, d }]）を足し、d はなるべく今の `D`（relD）の言い方を使う。置き場所は4業種とも1つの「あわせて見る」の節（いまの清掃・ビルメンの節 `rel-h` の形）にそろえ、並びは 道具と知識（GYOSHU_KANREN）→ 清掃・ビルメンだけ いまの資格の更新・サクッと計算の2つ → 読みもの（yomiBackLi）。事務所・店舗・飲食・製造は、いまの読みものだけの節（yomiBackSec）をやめて、この節の中に読みものを入れる（同じ見出し「あわせて見る」を2つ出さない）。本数は、清掃・ビルメンはいまの3本（資格の更新・サクッと計算2つ）があるので足すのは1本だけ、ほかの3業種は読みもの（yomiBack の2本まで）とあわせて5本までなので足すのは3本まで。GYOSHU_KANREN に入れるのは中身のある業種だけで、0本の業種は節をいままでどおりにする（読みものがあれば読みものだけ・なければ節を出さない）。テストは tests/numa.test.mjs に足す（dist を読む）
- できあがりの条件：`npm run check` が緑。tests/numa.test.mjs で、GYOSHU_KANREN の href がどれも dist にあるページ・GYOSHU_KANREN にある業種の入口にだけその本数のリンクがある・清掃・ビルメンは1本まで・ほかは3本まで・1つの入口の「あわせて見る」の中のリンクが dist で5本まで・「あわせて見る」の見出しは1ページに1つ・どの行にも d がある（全角30字まで）・節は広告の枠より上、を見る。入口の title・説明文（gyoshuDesc）は変えない。4業種の入口のスマホ（390×660）とパソコン（1280×800）のスクショを並べて1枚にし、claude/site-principles.md の「使わないもの」と照らした
- 決まったこと：連絡 C-027「サイトの中の沼」（claude/common-tasks.md）の決まり「自分のサイトの中だけで渡り歩ける道を、理由の分かる形で、数をしぼって（ほかのサイトへのリンクは作らない）」。並べるだけにしない・水増ししない（この山の「このテーマを深く」の決まったこと）。業種の入口はクリックの出ているページ（claude/search-data-anzen.md の 11/11 の回：/anzen/gyoshu/seizo/ 7表示・2クリック・3.7位）で、答えのページを育てる（連絡 C-026）。C-027 のつなぎは検索の落ちこみのあいだもしてよい（claude/common-tasks.md の C-028）。つなぎのリストは .krel＋.ym-d で、新しい形は作らない（claude/anzen-handoff.md の「デザイン」）
- 迷ったら：えらぶページは、その業種の中身があるもの（業種ごとの事例・判定のある知識のページ）か、その業種のテーマの掲示・やることに出てくる道具だけにする。候補の例：事務所・店舗 → /kihon/setsubi/（照度・トイレの数・救急箱）・/kihon/sokutei/、飲食 → /kihon/hiyari/・/kagaku/mazenai/、製造 → /kihon/ky/・/kagaku/sds/・/shikaku/tokubetsu/、清掃・ビルメン → /kagaku/mazenai/。データを開いてその業種の中身がなければ候補から外し、外した結果0本になった業種は GYOSHU_KANREN に入れない（無理に足さない）。清掃・ビルメンのサクッと計算の2つはいままでどおり残す（新しく足すものではないため）。D にないページの d は、そのページの h1 か title の言い方から短く作り、「おすすめ」「便利」など使わない言葉を使わない。いま読みものの節が np（印刷に出さない）なので、まとめた節も np にする。トップ・月のページ・テーマのページはさわらない
- 読むファイル：CLAUDE.md、src/pages/gyoshu.mjs、src/data/kanren.mjs（D・relD・MAX_KANREN）、src/parts.mjs（yomiBackSec・yomiBackLi）、src/data/kihon/ の各ファイル（業種の中身があるかを見る）、tests/numa.test.mjs
- マージ：する
- 足した：育てる山の補充（自動・2026-11-22）

### [x] トップに「資格の期限が近い人」の1行（台帳から）（#153）
- やること：トップ（src/pages/home.mjs）の「これからの予定」の節の終わり（`calSub()` のあと）に、ふだんは隠した1行 `<p class="u-note dai-near" hidden>` を置き、端末の資格の期限の台帳（localStorage `anzen-shikaku-v1`・#102）に、期限まで180日以内か期限切れの行があるときだけ、「資格の期限が近い人 ◯人・あと◯日」（いちばん近い行の残りの日数。期限切れなら「期限切れ」）を、台帳 `/shikaku/koushin/#db-h` への文字のリンクで出す。台帳の読み取りと日数はいまの src/client/daicho.mjs（daiLoad・daiRows・daiLeft）を使い、トップの js に `clientLib('ics')`・`clientLib('daicho')` と新しい小さな `src/client/dai-near.js` を足す（同じ計算を2か所に書かない）。記録を新しく保存しない（読むだけ）
- できあがりの条件：`npm run check` が緑。テスト（tests/shikaku.test.mjs か新しいテスト）で、トップに `dai-near` の行が hidden で入っている・送らない（fetch・sendBeacon・XMLHttpRequest がない）を見る。Playwright で、台帳が0件・期限が200日先の1件だけ・30日先と期限切れの2件、の3つで開き、1つめと2つめは出ない・3つめは「2人・期限切れ」が出る、を確かめた。トップのページの重さ（gzip）の増え方を PR の本文に書いた。スマホ（390×660）でトップの1画面めが変わっていないことをスクショで見た
- 決まったこと：楽しさの7つの②「呼び戻せる入口」③「積み上がるもの」（連絡 C-016・claude/site-principles.md の「楽しさで、わざわざ来てもらう」）と、連絡 C-026 の③「自分の数字が残る」：台帳に残した数字が、次にトップを開いたときに見える。資格の更新はいちばん表示の多いページ（claude/search-data-anzen.md の 11/11 の回：/shikaku/koushin/ 69表示・8.0位）。記録は端末の中だけで送らない（CLAUDE.md）。新しい保存のキーは作らないので、プライバシーポリシーの STORED は変えない。トップのいちばん上は「◯月の掲示と朝礼」のまま（CLAUDE.md の「トップ」）。anzen は検索の「くらべ役」で作りを大きく変えない（claude/common-tasks.md の C-028）＝1行だけ足す
- 迷ったら：180日は、ふだん隠した行が出る目安として決めた（台帳の表の「期限切れ」の出し方は変えない）。呼び名はトップに出さない（人数と日数だけ）。ボタンや色の印・「NEW」などは付けず、いまの .u-note の文字のリンクのまま。.u-note の26字に収める。localStorage が使えないときは、なにも出さない（エラーを出さない）。「今年度の記録」の節には置かない（掲示・朝礼の記録とまぜない）。daicho.mjs が ics.mjs の icsLimit を使うので、ics を先に入れる（資格のページと同じ順）。トップのほかの節はさわらない
- 読むファイル：CLAUDE.md、src/pages/home.mjs、src/pages/shikaku.mjs（DAI_HREF・js の入れ方）、src/client/daicho.mjs・daicho.js、src/layout.mjs（clientLib）、tests/shikaku.test.mjs、docs/shikumi.md の「トップ」「資格の更新の期限」
- マージ：する
- 足した：育てる山の補充（自動・2026-11-22）

### [x] 資格の期限の台帳を、まとめてカレンダーに入れる（#155）
- やること：資格の更新の入口 `/shikaku/koushin/` の台帳の節（src/pages/shikaku.mjs の `daichoBlock`）に、「台帳をカレンダーに入れる」のボタンを1つ足す。押すと、台帳の全部の行について、いまの「カレンダーに入れる」と同じ予定（期限・6か月前・1か月前の終日の予定・朝9時の通知・今日より前の日は入れない）を1つの .ics にまとめ、端末の中で作ってダウンロードする（ファイル名 `shikaku-daicho.ics`。送らない）。予定の名前は「<呼び名>：<資格>の期限まで6か月」の形（呼び名は daiRows の who のまま。呼び名のない行は「1人目」など）。作り方は src/client/ics.mjs：いまの icsMake の VEVENT を作る所を関数に分けて、行ごとに使う（icsMake の出力は1文字も変えない）。行を集めるのは src/client/daicho.mjs に小さな関数を足し、ボタンの動きは src/client/daicho.js（ダウンロードの形は koushin.js の .ics と同じ Blob と a.download）。記録を新しく保存しない（読むだけ）
- できあがりの条件：`npm run check` が緑。tests/ics.test.mjs のいまのテストがそのまま通る（icsMake が変わっていない）。テスト（tests/shikaku.test.mjs か tests/ics.test.mjs）に、2行の台帳から1つの VCALENDAR ができ、VEVENT の数が過ぎた日を除いた数・UID がどれもちがう・SUMMARY に呼び名と資格が入る・期限切れの行からは予定が入らない・どの行も75オクテット以内（icsFold）、送らない（fetch・sendBeacon・XMLHttpRequest がない）、を足した。Playwright で anzen-shikaku-v1 に2件入れて開き、ボタンを押すとダウンロードが1つ起き、中の VEVENT の数が合う。台帳が0件のときはボタンが出ない。印刷（台帳の A4 の紙）は1枚のまま。スマホ（390×660）とパソコン（1280×800）のスクショを並べて1枚にし、claude/site-principles.md の「使わないもの」と照らした
- 決まったこと：楽しさの7つの②「呼び戻せる入口（カレンダーの購読など）」③「積み上がるもの」（連絡 C-016・claude/site-principles.md の「楽しさで、わざわざ来てもらう」）と、連絡 C-026 の③「自分の数字が残る」（11/6 しょーくん「自分で計算できるなどの来る理由を継続していくことが大切」・claude/common-tasks.md）。資格の更新はいちばん表示の多いページ（claude/search-data-anzen.md の 11/11 の回：/shikaku/koushin/ 69表示・8.0位・0クリック）。期限の予定は「期限・6か月前・1か月前の終日の予定（朝9時に通知、過ぎた日は入れない）」（docs/shikumi.md の「資格の更新の期限」）。記録は端末の中だけで送らない（CLAUDE.md）。新しい保存のキーは作らないので、プライバシーポリシーの STORED は変えない
- 迷ったら：UID は `dai-<資格のkey>-<行のid>-<期限の日>-<m6|m1|lim>@anzen-benricho.com` の形にする（1件ずつの「カレンダーに入れる」とは別の UID でよい。2回入れたら2つになるのは受け入れる）。DESCRIPTION は入口の URL だけ（6か月前の memo6 は入れない）。過ぎた日しかない行（期限切れ）はとばし、全部の行が期限切れで予定が0のときはダウンロードせず、いまの .ks-hint の1行で「入れる予定がありません」の形にする。ボタンは「A4で印刷」の上に、いまの「カレンダーに入れる」と同じ形（ks-cal-b）で1つだけ置き、台帳が1件以上のときだけ出す。ボタンの横に説明の1行は足さない。資格ごとのページ（kantoku・byouin・bouka）には置かない（表と紙は入口だけの決まりと同じ）
- 読むファイル：CLAUDE.md、src/pages/shikaku.mjs（daichoBlock・js）、src/client/ics.mjs、src/client/daicho.mjs・daicho.js、src/client/koushin.js（.ics のダウンロードの形）、tests/ics.test.mjs・tests/shikaku.test.mjs、docs/shikumi.md の「資格の更新の期限」
- マージ：する
- 足した：育てる山の補充（自動・2026-12-01）

### [x] 知識のページの「職場で確かめる」のチェックを端末に残す（#159）
- やること：知識のページ（src/pages/kihon.mjs で作る `/kihon/*`・`/kagaku/*`・`/anzen/nenkan/`。/anzen/nenkan/ も src/data/kihon/nenkan.mjs の check を checkBlock で出すので入れる。法改正のページ /hourei/ は含めない＝法改正の項目の anzen-hourei-todo-v1 が受け持つ）のチェック欄（`checkBlock` が作る `.sec-todo .todo` の中のチェック欄）で付けたチェックを、端末の localStorage の新しいキー `anzen-kihon-todo-v1` に残し、次に開いたときにも付いているようにする。中身は `{ <ページのパス>: [チェックした行の文] }`（行の番号ではなく文で覚える。法改正のページの anzen-hourei-todo-v1 と同じ考え方）。どのページにも読まれている src/client/kihon.js に小さな塊を足す（新しいファイルは作らない）。対象は `.sec-todo .todo` の中のチェック欄だけ（道具の欄・紙の欄はまぜない）。読み書きは try/catch で包む。プライバシーポリシー（src/pages/info.mjs の `STORED`）に「知識のページのチェック欄で付けたチェック」を1行足す
- 順番：「法改正のページの「職場ですること」のチェックを端末に残す」と「ヒヤリハットを端末に残す帳（その1）」のあと（同じ src/pages/info.mjs の STORED をさわる。マージ待ちなら、いちばん新しいそのブランチの上に積み、PR の本文に「#◯ のあとにマージ」）
- できあがりの条件：`npm run check` が緑。テスト（tests/kihon.test.mjs か新しいテスト）で、キーの名前・送らない（fetch・sendBeacon・XMLHttpRequest がない）・プライバシーポリシーの STORED にある、を見る。Playwright で /kihon/setsubi/ のチェックを2つ付けて開き直すと付いたまま・/kagaku/mazenai/ には付かない・業種をえらびかえて見えなくなった節のチェックも消えない、を確かめた。印刷（.psheet の紙）は変わらない
- 決まったこと：連絡 C-026 の③「自分の数字が残る」（11/6 しょーくん「自分で計算できるなどの来る理由を継続していくことが大切」・claude/common-tasks.md）と、楽しさの7つの③「積み上がるもの」（連絡 C-016・claude/site-principles.md の「楽しさで、わざわざ来てもらう」）。知識のページは「判定・道具・チェック・印刷のどれかが必ずある」（CLAUDE.md・docs/shikumi.md の「知識のページ」）ので、チェックが残ると次に来る理由になる。利用者のデータは端末の中だけで送らない（CLAUDE.md）。プライバシーポリシーの「ブラウザに保存する情報」に足す（資格の期限の台帳 #102 と同じ）
- 迷ったら：ページのチェックを全部外したら、そのページのパスをキーの中から消す（空の配列を残さない）。「チェックを全部消す」ボタン・チェックした日付・「◯つ済み」の数は作らない。データの文を直したときは、その行のチェックが外れてよい（番号で覚えない）。localStorage が使えないときは、いままでどおり残らないだけ（エラーを出さない）。プライバシーポリシーの「業種のページの『担当者のやること』の1つずつのチェックは保存しません」の文は、業種のページのことなのでそのまま残す（業種のページのチェックは残さない）
- 読むファイル：CLAUDE.md、src/pages/kihon.mjs（checkBlock・todoLi）、src/client/kihon.js（業種と人数の帯の localStorage の扱い）、src/client/hourei-todo.js（その項目で作ったもの。あれば作りを写す）、src/pages/info.mjs（STORED）、tests/kihon.test.mjs、tests/shikaku.test.mjs（送らないの見方の例）
- マージ：する
- 足した：育てる山の補充（自動・2026-12-01）

### [x] 洗剤をまぜない：うちの洗剤の表（その1：表に残す・消す）（#161）
- やること：まぜない判定のページ `/kagaku/mazenai/`（src/data/kihon/mazenai.mjs・道具 `mazenai`）の道具の下（kihon-tools.mjs の TOOLS の `after`。記録帳 sokutei と同じ置き方）に「うちの洗剤の表」を足す。欄は 呼び名（`inputmode="text"`・`maxlength="20"`）と 種類（toolData.types の7つから1つ。いまの2つの欄と同じ選択の欄）と「表に残す」。localStorage の新しいキー `anzen-senzai-v1` に残し（送らない）、その下に残した洗剤の表（呼び名・種類・1行ずつ消せる。表は記録帳と同じ sk-t）。足す・消す・読み書きは新しい部品 `src/client/senzai.mjs`（sokutei.mjs と同じく、ページでは export を外して `clientLib('senzai')` で入れる）、画面の動きは `src/client/senzai.js`。kihon.mjs の js の読み分けに mazenai を足す。プライバシーポリシー（src/pages/info.mjs の `STORED`）に「洗剤の表に残した呼び名と種類」を1行。危ない組み合わせを出すのはその2
- 順番：「ヒヤリハットを端末に残す帳（その1）」と「知識のページの「職場で確かめる」のチェックを端末に残す」のあと（どれも src/pages/kihon.mjs の js の読み分けか src/client/kihon.js と、info.mjs の STORED をさわる。マージ待ちなら、いちばん新しいそのブランチの上に積み、PR の本文に「#◯ のあとにマージ」）
- できあがりの条件：`npm run check` が緑。新しい tests/senzai.test.mjs で、キーの名前・送らない（fetch・sendBeacon・XMLHttpRequest がない）・足すと消すの動き・呼び名が空なら残さない・30件をこえたら残さない・types にない種類は残さない・STORED にある、を見る。呼び名に `<b>` などを入れても HTML にならない（textContent）。紙（いまの「洗剤をまぜない」のポスター）の印刷はいままでどおり A4 1枚（Playwright で PDF にして数える）。スマホ（390×660）とパソコン（1280×800）のスクショを並べて1枚にし、claude/site-principles.md の「使わないもの」と照らした
- 決まったこと：連絡 C-026 の③「自分の数字が残る」（11/6 しょーくん・claude/common-tasks.md）と、楽しさの7つの③「積み上がるもの」④「ここにしかない記録」（連絡 C-016・claude/site-principles.md）。/kagaku/mazenai/ は表示の多い答えのページ（claude/search-data-anzen.md の 11/11 の回：10表示・7.2位・0クリック）で、答えだけで帰られないよう「自分の数字・条件で何度も使う道具（入れた数字は端末の中に覚え、どこにも送らない）」を持たせる（claude/site-principles.md の「AIの検索の答えに負けない作り」）。利用者のデータは端末の中だけで送らない（CLAUDE.md）。プライバシーポリシーの「ブラウザに保存する情報」に足す（資格の期限の台帳 #102 と同じ）
- 迷ったら：placeholder は「例：トイレの洗剤」の形にし、商品やメーカーの名前は入れない。同じ呼び名でも上書きせず足す（消して入れ直す。書きかえの機能は作らない）。30件をこえたら残さず「古い物を消してから」の1行（だまって消さない）。表が0件のときは見出しと1行だけ（.ks-hint）。紙は作らない（印刷はいまのポスターのまま）。新しい見た目の形は作らず、記録帳（sokutei）の部品と表（sk-t）を使う。表に残す欄までがスマホの1画面に入ればよい（表は下へ）。1行の文は .u-note・.ks-hint の長さの決まり（verify-dist）に収める。この項目では組み合わせの判定は出さない（その2）
- 読むファイル：CLAUDE.md、src/data/kihon/mazenai.mjs（toolData）、src/pages/kihon.mjs（js の読み分け）・kihon-tools.mjs（TOOLS の after）、src/client/sokutei.mjs・sokutei.js（作りを写す）、src/pages/info.mjs（STORED）、tests/sokutei.test.mjs、docs/shikumi.md の「知識のページ」「化学物質のコーナー」
- マージ：する
- 足した：育てる山の補充（自動・2026-12-01）

### [x] 洗剤をまぜない：うちの洗剤の表（その2：危ない組み合わせを出す）（#163）
- やること：その1の表の下に、表の中のどの2つがまぜると危ないかを出す：toolData.rules の `pair` に当たる2つを「<呼び名A>と<呼び名B>：<その rule の text>」の1行ずつ、「わからない」の物があれば `any: 'other'` の rule の text を1行（呼び名を並べる）。危ない組み合わせがないときは、いちばん最後の rule の text を1行。組み合わせを出す関数は src/client/senzai.mjs に足し、画面は src/client/senzai.js。rules はページの kt-d（toolData の JSON）から読む
- 順番：「洗剤をまぜない：うちの洗剤の表（その1）」のあと（同じ senzai.mjs・senzai.js・tests/senzai.test.mjs をさわる。マージ待ちなら、そのブランチの上に積む。その1がまだ PR になっていなければ、この項目は取らずに止める）
- できあがりの条件：`npm run check` が緑。tests/senzai.test.mjs に、塩素系と酸性タイプ／クエン酸・酢／酸素系漂白剤（液体）の組み合わせが「危ない」の行に出る・塩素系が1つだけなら出ない・同じ2つを2回出さない・出る文が toolData.rules の text と同じ（文を新しく作っていない）、を足した。Playwright で塩素系と酸性タイプを1つずつ残すと行が1つ出て、片方を消すと消える。呼び名に `<b>` などを入れても HTML にならない。スマホ（390×660）とパソコン（1280×800）のスクショを並べて1枚にし、claude/site-principles.md の「使わないもの」と照らした
- 決まったこと：その1の決まったことと同じ。判定は、いまのデータ（toolData.rules・出典は厚生労働省・労働局・消費者庁ほか）の範囲だけで、新しい判定や文は作らない（出典は公的なサイトだけ・2つ以上で一致するものだけ：CLAUDE.md の「中身の決まり」）
- 迷ったら：同じ種類どうし（same の rule）は表の組み合わせには出さない（いまの2つの判定の中だけの文のため）。組み合わせの行は、表の中の並び（残した順）で出す。行が多くても省かず全部出す（30件までなので）。色の帯・赤い札などは付けず、いまの判定の結果（kt-out）と同じ字の形にする。表が0件・1件のときは何も出さない
- 読むファイル：CLAUDE.md、src/data/kihon/mazenai.mjs（toolData.rules）、src/client/kihon.js（mazenai の判定）、src/client/senzai.mjs・senzai.js（その1で作る）、tests/senzai.test.mjs
- マージ：する
- 足した：育てる山の補充（自動・2026-12-01）

### [x] 設備の決まりのページから、そろえる物（照度計）へ1行（買う理由・その6）（#166）
- やること：知識のページ `/kihon/setsubi/`（職場の明るさ・トイレの数・救急箱。src/data/kihon/setsubi.mjs）の「あわせて見る」（src/pages/kihon.mjs の `relatedBlock`）の最後・読みものの行（yomiBackLi）の前に、「そろえる物：照度計」の文字のリンク（`/soroeru/shodo/`）を1行足す。知識のページのデータに、なくてもよい欄 `kau: '<KAU の key>'` を足し、relatedBlock がその物のページがあるとき（KAU_READY にあるとき）だけ `<li><a href="/soroeru/<key>/">そろえる物：<物の名前></a></li>` を出す（読みものの kauLineReading と同じ形）。setsubi に `kau: 'shodo'` を入れる。ほかの知識のページには入れない
- できあがりの条件：`npm run check` が緑。tests/kau.test.mjs に、kau のある知識のページの dist に /soroeru/<key>/ へのリンクが1つだけある・kau の key が KAU_READY にある・kau のない知識のページには「そろえる物：」の行がない、を足した。/kihon/setsubi/ の title・説明文・1画面めは変わらない。スマホ（390×660）で「あわせて見る」のスクショを撮り、claude/site-principles.md の「使わないもの」と照らした
- 決まったこと：連絡 C-025「買いに来る理由がある人を集める」（claude/site-principles.md の同じ節：仕事で要るもの・なぜ今かを数字で）。照度計の why の数字（事務作業の机の上は300ルクス以上）は知識のページ setsubi の事務所則の数字（src/data/kau.mjs の頭の注記）で、setsubi のチェックに「机の上や手元の明るさを、照度計で測った」（法令の義務）がある。楽天の商品はそろえる物のページだけ、ほかのページからは文字のリンクだけ（CLAUDE.md の「中身の決まり」）。テーマのページ（#94）・読みもの（#122）・1年の実施記録（#110）の「そろえる物：」の1行と同じ形（docs/shikumi.md の「読みもの」「そろえる物」）。/kihon/setsubi/ は「事務所衛生基準規則 トイレ」などで出ている（claude/search-data-anzen.md の 11/6 の回：5表示・51.8位）
- 迷ったら：1ページに1行まで（照度計だけ。温湿度計は足さない）。理由の1行（.ym-d）は付けない（知識のページの「あわせて見る」はいまどれも文字だけのため）。「広告」の表示は付けない（リンク先のそろえる物のページの頭にある）。測る記録帳（/kihon/sokutei/）の「何で測る？」のリンクはそのまま。12月のくらべの決まり（claude/common-tasks.md の C-028）で、まとめて多くのページに足さない
- 読むファイル：CLAUDE.md、src/data/kihon/setsubi.mjs、src/pages/kihon.mjs（relatedBlock）、src/data/kau.mjs（KAU_READY・kauPath）、src/pages/yomimono.mjs（kauLineReading の形）、tests/kau.test.mjs、docs/shikumi.md の「そろえる物」
- マージ：する
- 足した：育てる山の補充（自動・2026-12-01）

### [ ] 1年の実施記録に「ヒヤリハット」の欄（帳の件数）
- やること：1年の実施記録 `/anzen/kiroku/`（src/pages/kiroku.mjs）の A4 の表に、「1問」と「確認」のあいだに「ヒヤリハット」の列を足し、各月の行に、ヒヤリハットの帳（localStorage `anzen-hiyari-v1`・#143）に残した、その年度のその月の件数を「◯件」で入れる（読むだけ）。月は表の年度に合わせる（4〜12月は表の年度の年、1〜3月は次の年。帳の日付の年と月でくらべる）。数えるのは src/client/hiyari.mjs に小さな関数（例 `hyFyCount(list, fy, m)`）を足し、表に入れるのは src/client/rec.js の「1年の実施記録の表」の塊（1問の欄と同じく `typeof hyLoad === 'function'` のときだけ）。kiroku.mjs の js に `clientLib('hiyari')` を rec の前に足す（1問の `clientLib('quiz')` と同じ形）。紙の下の注記（.ps-note）に「ヒヤリハットは帳に残した件数」の意味を足す。記録を新しく保存しない
- できあがりの条件：`npm run check` が緑。tests/hiyari.test.mjs（か tests/rec.test.mjs）に、年度の月の数え方（2026年度の4月は 2026-04、1月は 2027-01、3月は 2027-03 の記録）・ほかの年度の記録は数えない・0件の月は空、を足した。Playwright で帳に 2026-11 の2件・2027-01 の1件・2025-11 の1件を入れて /anzen/kiroku/ を開くと、11月に「2件」・1月に「1件」・ほかの月は空欄、を確かめた（2026年度で開いたとき）。印刷は A4 1枚のまま（Playwright で、帳が0件のときと12か月すべてに記録があるときの2つを PDF にしてページ数を数える）。トップのスタンプ帳と業種のページの「今月の実施」は変わらない（rec.js のほかの塊はさわらない）。スマホ（390×660）とパソコン（1280×800）のスクショを並べて1枚にし、claude/site-principles.md の「使わないもの」と照らした
- 決まったこと：楽しさの7つの③「積み上がるもの」④「ここにしかない記録」（連絡 C-016・claude/site-principles.md の「楽しさで、わざわざ来てもらう」）と、連絡 C-026 の③「自分の数字が残る」（11/6 しょーくん「自分で計算できるなどの来る理由を継続していくことが大切」・claude/common-tasks.md）。1年の実施記録の表に、ほかの道具の端末の記録を読むだけで入れる形は、#136 の「1問」の欄と同じ（docs/shikumi.md の「今年度の記録」）。ヒヤリハットの集計と委員会での話し合いは法令の義務ではない（claude/anzen-handoff.md の「大事な決めごと」）。印刷は A4 1枚（CLAUDE.md）。利用者のデータは端末の中だけで送らない（CLAUDE.md）。新しい保存のキーは作らないので、プライバシーポリシーの STORED は変えない。/kihon/hiyari/ は「ヒヤリハット 書き方」「ヒヤリハット報告書」で出ているのに 66.5位（claude/search-data-anzen.md の 11/11 の回）
- 迷ったら：0件の月は「0件」と書かず空欄にする（帳を使っていない月と見分けられないため。空欄は手で書ける表の決まり）。列の見出しは「ヒヤリハット」のまま略さない。字は小さくしない。列が入らず2枚になるときは、テーマの列（.kr-th）をせばめて折り返す。それでも2枚になるなら PR の本文に書いて止める。1問の欄は年度で分けないが、この欄は表の題の年度で数える（件数は日付のある記録のため）。ページの「12か月のテーマ」の一覧には件数を出さない（紙だけ）。title・説明文は変えない。トップと業種のページには `clientLib('hiyari')` を足さない（rec.js は hyLoad がないときは何もしない）
- 読むファイル：CLAUDE.md、src/pages/kiroku.mjs、src/client/rec.js・rec.mjs、src/client/hiyari.mjs、src/layout.mjs（clientLib）、tests/rec.test.mjs・tests/hiyari.test.mjs、docs/shikumi.md の「今年度の記録」「化学物質のコーナー」（ヒヤリハットの帳の行）「印刷」
- マージ：する
- 足した：育てる山の補充（自動・2026-12-09）

### [ ] ヒヤリハットの帳を CSV で持ち帰る
- やること：ヒヤリハットのページ `/kihon/hiyari/` の帳の事故の型の表（hy-nw）の下に「CSVで保存」のボタン（いまの「帳に残す」と同じ ks-cal-b）を1つ足し、押すと帳の全部の記録を日付の古い順に CSV にして、端末の中で作ってダウンロードする（ファイル名 `hiyari-<今日の日付>.csv`。送らない）。列は 日付・場所・何が起きそうだったか・事故の型・対策 の5つで、1行目は見出し。表計算のソフトで字が化けないよう、頭に UTF-8 の BOM をつけ、行の区切りは CRLF にする。どの欄も `"` で囲み、中の `"` は `""` にする。`=`・`+`・`-`・`@` ではじまる欄は頭に `'` を足す（式として動かないように）。CSV の文を作るのは src/client/hiyari.mjs の新しい関数（例 `hyCsv(list)`）、ボタンの動きは src/client/hiyari.js（ダウンロードの形は src/client/koushin.js の .ics と同じ Blob と a.download）、ボタンの置き場所は src/pages/kihon-tools.mjs の hiyari の after。記録を新しく保存しない
- 順番：「1年の実施記録に「ヒヤリハット」の欄（帳の件数）」のあと（同じ src/client/hiyari.mjs・tests/hiyari.test.mjs をさわる。マージ待ちなら、そのブランチの上に積み、PR の本文に「#◯ のあとにマージ」）
- できあがりの条件：`npm run check` が緑。tests/hiyari.test.mjs に、hyCsv の出力が BOM ではじまる・1行目が5つの見出し・行の区切りが CRLF・日付の古い順・`"` が `""` になる・改行や `,` の入った欄も1つの欄のまま・`=`・`+`・`-`・`@` ではじまる欄の頭に `'`・事故の型が空の記録は空の欄、を足した。送らない（fetch・sendBeacon・XMLHttpRequest がない）は、いまの見方のまま通る。Playwright で帳に2件入れてボタンを押すとダウンロードが1つ起き、中の行が3つ（見出しと2件）。帳が0件のときはボタンが出ない。報告書の紙と月の紙の印刷は A4 1枚のまま（PDF で数える）。スマホ（390×660）とパソコン（1280×800）のスクショを並べて1枚にし、claude/site-principles.md の「使わないもの」と照らした
- 決まったこと：連絡 C-026 の③「自分で計算できる・自分の数字が残る（自分の条件で出す・残す・持ち帰る）」（11/6 しょーくん・claude/common-tasks.md）。利用者のデータは端末の中だけで送らない（CLAUDE.md）。新しい保存のキーは作らないので、プライバシーポリシーの STORED は変えない。帳は500件まで・書きかえなし（docs/shikumi.md の「化学物質のコーナー」のヒヤリハットの帳の行）。.ics を端末の中で作ってダウンロードする形は資格の更新の期限と同じ（docs/shikumi.md の「資格の更新の期限」）。選んだ理由の数字：クリックの多くが職場の PC から（claude/search-data-anzen.md の 11/11 の回：13クリックのうち12が PC）
- 迷ったら：CSV の読みこみ（帳に戻す）は作らない。えらんだ月だけでなく、帳の全部の記録を出す（月の分は月の紙で印刷できるため。CSV は控えと表計算用）。ボタンの名前は「CSVで保存」で、ボタンの横に説明の行は足さない。表計算のソフトの名前は画面に出さない。帳が0件のときはボタンを hidden にする（一覧と同じ）。id は出さない（5つの列だけ）。帳の頭の「記録はこの端末の中だけ」の1行はそのまま
- 読むファイル：CLAUDE.md、src/client/hiyari.mjs・hiyari.js、src/pages/kihon-tools.mjs（hiyari の after）、src/client/koushin.js（Blob と a.download の形）、tests/hiyari.test.mjs、docs/shikumi.md の「化学物質のコーナー」（ヒヤリハットの帳の行）
- マージ：する
- 足した：育てる山の補充（自動・2026-12-09）

### [ ] 議事録の紙に、ヒヤリハットの帳の件数を議題として入れる
- やること：議事録のページ `/kihon/gijiroku/`（src/pages/kihon.mjs の `minutesPapers` の ctl）の議題の欄（pj-fs）の下に「ヒヤリハットの帳から入れる」のボタン（ks-cal-b）を1つ置き、ヒヤリハットの帳（localStorage `anzen-hiyari-v1`）に記録があるときだけ出す。押すと、帳のいちばん新しい月（hyMonths の先頭）の件数と、事故の型の多い順の上位を、議題の空いたいちばん上の行（pj-g0〜pj-g3）に「ヒヤリハット ◯月 ◯件（転倒2、激突1）」の形で入れ、紙の議題にも入れる（いまの pjPut と同じ）。字は議題の1行の字数（sheet.gidai.max＝36字）まで：型は多い順に入るだけ入れ、入らない型は書かない（型の名前は略さない・型なしは書かない）。文を作るのは src/client/hiyari.mjs の新しい関数（例 `hyGidai(list, types, max)`。いまの hyMonths・hyOfMonth・hyCount を使う）、ボタンの動きは src/client/kihon.js の議事録の塊。src/pages/kihon.mjs の js の読み分けで、gijiroku のときも `clientLib('hiyari')` を kihon.js の前に入れる。事故の型の並び（hiyari のデータの21分類）は ctl の JSON で渡す（pj-d とは別の `<script type="application/json">`）。記録を新しく保存しない。議事録に書いた字は、いままでどおり送らず残さない
- 順番：「ヒヤリハットの帳を CSV で持ち帰る」「知識のページの「職場で確かめる」のチェックを端末に残す」「洗剤をまぜない：うちの洗剤の表（その1：表に残す・消す）」のあと（src/client/hiyari.mjs・tests/hiyari.test.mjs、src/client/kihon.js、src/pages/kihon.mjs の js の読み分けが重なる。マージ待ちなら、いちばん新しいそのブランチの上に積み、PR の本文に「#◯ のあとにマージ」）
- できあがりの条件：`npm run check` が緑。tests/hiyari.test.mjs に、hyGidai が、いちばん新しい月の件数を出す・型は多い順で同じ数なら21分類の並び・max の字数をこえない（長い型の名前が入らないときは、その型から後ろを書かない）・型なしは書かない・帳が0件なら空、を足した。tests/kihon.test.mjs に、/kihon/gijiroku/ の dist にボタンが hidden で入っている、を足した。Playwright で帳に2件入れて開き、テーマをえらばずに押すと議題の1行目に、テーマ（議題3つ）をえらんでから押すと4行目に入り、どちらも紙の議題に出る。議題の行が全部うまっているときは入れずに1行の案内が出る。帳が0件のときはボタンが出ない。議事録の紙の印刷は A4 1枚のまま（PDF で数える）。スマホ（390×660）とパソコン（1280×800）のスクショを並べて1枚にし、claude/site-principles.md の「使わないもの」と照らした
- 決まったこと：月のテーマをえらぶと議題にそのテーマの gidai が入る形（#80・docs/shikumi.md の「知識のページ」）に、帳の数を足すだけ。議事録の紙は画面で書いて印刷し、字は送らない・残さない（src/data/kihon/gijiroku.mjs の頭の注記）。ヒヤリハットの集計と委員会での話し合いは法令の義務ではない（claude/anzen-handoff.md の「大事な決めごと」）ので、ボタンや紙に「義務」と書かない。事故の型は職場のあんぜんサイトの21分類の名前のまま（同じ「大事な決めごと」）。楽しさの7つの③「積み上がるもの」（連絡 C-016）と、連絡 C-026 の③「自分の数字が残る」（claude/common-tasks.md）。新しい保存のキーは作らないので、プライバシーポリシーの STORED は変えない
- 迷ったら：月は帳のいちばん新しい月だけ（月をえらぶ欄は足さない。ちがう月にしたいときは議題の欄を手で直す）。型と型のあいだは「、」（型の名前に「・」があるため）。型が1つも入らないときは「ヒヤリハット ◯月 ◯件」だけ。押すたびに空いた行へ足す（同じ文が2回入るのは受け入れる）。空いた行がないときは書きかえず、.ks-hint の1行「議題の空いた行がありません」（verify-dist の長さの決まりに収める）。テーマをえらび直すと議題が全部入れかわるのと、「書いた字を消す」で全部消えるのは、いまのまま（ヒヤリハットの行も消える）。ボタンの横に説明の行は足さない。印刷には出さない（ctl はいまのまま np）
- 読むファイル：CLAUDE.md、src/data/kihon/gijiroku.mjs（sheet.gidai）、src/data/kihon/hiyari.mjs（TYPES）、src/pages/kihon.mjs（minutesPapers・js の読み分け）、src/client/kihon.js（議事録の塊）、src/client/hiyari.mjs、tests/hiyari.test.mjs・tests/kihon.test.mjs、docs/shikumi.md の「知識のページ」「化学物質のコーナー」（ヒヤリハットの帳の行）
- マージ：する
- 足した：育てる山の補充（自動・2026-12-09）

### [ ] 洗剤をまぜない：うちの洗剤の表（その3：置き場の紙に、うちの洗剤を入れる）
- やること：`/kagaku/mazenai/` の掲示の紙（src/pages/kihon.mjs の sheetBlock の `kind: 'poster'`・`.sheet`）の決まり（ol.rules）と確認欄（table.kakunin）のあいだに、うちの洗剤の表（localStorage `anzen-senzai-v1`・#161）に残した洗剤を「種類：呼び名、呼び名」の形で、種類ごとに1行ずつ入れる（見出しの1行は「うちの洗剤」）。種類の並びは toolData.types の並び、同じ種類の中は表に残した順。入れる場所の空の入れ物は、データ src/data/kihon/mazenai.mjs の sheet に、なくてもよい欄 `senzai: true` を足し、sheetBlock の poster が `s.senzai` のときだけ hidden で出す（いま poster の紙は mazenai だけだが、あとで足す poster のページに出ないように欄で分ける）。字を入れるのは src/client/senzai.js（表を描く draw のあとに紙も描き直す）。種類ごとの行を作る関数は src/client/senzai.mjs に足す（例 `szByType(list, types)`）。記録を新しく保存しない（読むだけ）
- 順番：「洗剤をまぜない：うちの洗剤の表（その2：危ない組み合わせを出す）」のあと（同じ senzai.mjs・senzai.js・tests/senzai.test.mjs をさわる。マージ待ちなら、そのブランチの上に積み、PR の本文に「#◯ のあとにマージ」。その2がまだ PR になっていなければ、この項目は取らずに止める）
- できあがりの条件：`npm run check` が緑。tests/senzai.test.mjs に、szByType が種類の並び（types の並び）で行を出す・同じ種類の呼び名は残した順で「、」でつなぐ・表にない種類の行は出さない・0件なら空、を足した。tests/kihon.test.mjs（か senzai.test.mjs）に、/kagaku/mazenai/ の dist の紙に入れ物が hidden で1つある・ほかの知識のページの dist には入れ物がない、を足した。Playwright で表に3件（2種類）残して開くと紙に2行入り、1件消すと紙も変わる。呼び名に `<b>` などを入れても HTML にならない（textContent）。印刷は A4 1枚のまま（Playwright で、表が0件・30件〔全部ちがう種類に分けられるだけ分けたもの〕の2つを PDF にしてページ数を数える）。スマホ（390×660）とパソコン（1280×800）のスクショ（画面と印刷の PDF の1ページめ）を並べて1枚にし、claude/site-principles.md の「使わないもの」と照らした
- 決まったこと：うちの洗剤の表は端末の中だけで送らない・30件まで・呼び名は20字まで（src/client/senzai.mjs の頭の注記・CLAUDE.md の「今年度の記録は端末の中だけ」と同じ考え）。掲示の紙は「決まり・確認欄・出典の1行」の毎月の掲示と同じ形（sheetBlock の poster の注記）で、印刷は A4 1枚（CLAUDE.md）。紙の決まりの3つめ「置き場を分け、表示を確かめる」と、出典の厚生労働省のマニュアルの「異なる種類の洗浄剤は同じ場所に置かない」（mazenai.mjs の src）に、うちの洗剤の名前をそえるだけで、判定や文は新しく作らない。連絡 C-026 の③「自分の数字が残る（自分の条件で出す・残す・持ち帰る）」（11/6 しょーくん・claude/common-tasks.md）。/kagaku/mazenai/ は検索で 10表示・7.2位（claude/search-data-anzen.md の 11/11 の回）。新しい保存のキーは作らないので、プライバシーポリシーの STORED は変えない
- 迷ったら：紙に入れるのは呼び名と種類だけ（危ない組み合わせの行〔その2〕は紙に入れない。紙の決まりと重なるため）。1行が長いときは折り返してよいが、確認欄の行の数（5行）は変えない。それでも A4 2枚になるときは、紙に入れる行を上から6行までにして、入りきらない分は紙の下に1行「ほかの◯件は画面の表で見る」（職場を測る記録帳の `.sk-more` と同じ形）。それでも2枚なら PR の本文に書いて止める。0件のときは入れ物ごと hidden（紙はいまのまま）。種類の名前は toolData.types の t をそのまま（略さない）。色の帯・赤い札・枠の太線は付けず、決まりの字より小さい字（確認欄の見出しと同じくらい）にする。画面の表（sz-t）の形と「表に残す」の動きは変えない
- 読むファイル：CLAUDE.md、src/data/kihon/mazenai.mjs（types・senzai・sheet・src）、src/pages/kihon.mjs（sheetBlock の poster）、src/pages/kihon-tools.mjs（mazenai）、src/client/senzai.mjs・senzai.js、src/client/sokutei.js（.sk-more の形）、tests/senzai.test.mjs・tests/kihon.test.mjs、docs/shikumi.md の「化学物質のコーナー」「印刷」
- マージ：する
- 足した：育てる山の補充（自動・2026-12-12）

### [ ] 職場を測る記録帳を CSV で持ち帰る
- やること：職場を測る記録帳 `/kihon/sokutei/`（src/pages/kihon-tools.mjs の sokutei の after）の「今年度の記録」の表（.sk-wrap）の下に「CSVで保存」のボタン（ks-cal-b）を1つ足し、押すと、端末に残した全部の年度の記録（localStorage `anzen-sokutei-v1`）を CSV にして、端末の中で作ってダウンロードする（ファイル名 `sokutei-<今日の日付>.csv`。送らない）。列は 年度・月・測った日・場所・CO2・気温・湿度・照度・WBGT の9つ（月・場所と5つの数字の見出しは画面の表の見出しと同じ言葉）で、1行目は見出し。並びは年度の古い順、同じ年度の中は sokRows と同じ（4月から3月・同じ月は場所の順）。入れていない数字は空の欄。CSV の形は「ヒヤリハットの帳を CSV で持ち帰る」と同じ決まり（頭に UTF-8 の BOM・行の区切りは CRLF・どの欄も `"` で囲み中の `"` は `""`・`=`・`+`・`-`・`@` ではじまる欄は頭に `'`）。CSV の文を作るのは src/client/sokutei.mjs の新しい関数（例 `sokCsv(store)`）、ボタンの動きは src/client/sokutei.js（ダウンロードの形は src/client/koushin.js の .ics と同じ Blob と a.download）。記録を新しく保存しない
- 順番：「ヒヤリハットの帳を CSV で持ち帰る」のあと（CSV の決まりをそろえるため。ファイルは重ならないので、マージ待ちでも main から作ってよい。PR の本文に「#◯ のあとにマージ」）
- できあがりの条件：`npm run check` が緑。tests/sokutei.test.mjs に、sokCsv の出力が BOM ではじまる・1行目が9つの見出し・行の区切りが CRLF・2つの年度の記録が年度の古い順で、同じ年度は4月から3月の順・入れていない数字は空の欄・場所に `"`・`,`・改行が入っても1つの欄のまま・`=` ではじまる場所の頭に `'`、を足した。送らない（fetch・sendBeacon・XMLHttpRequest がない）は、いまの見方のまま通る。Playwright で 2025年度と2026年度の記録を1件ずつ入れてボタンを押すと、ダウンロードが1つ起き、中の行が3つ（見出しと2件）。記録が0件のときはボタンが出ない。A4 の測定記録表の印刷は1枚のまま（PDF で数える）。スマホ（390×660）とパソコン（1280×800）のスクショを並べて1枚にし、claude/site-principles.md の「使わないもの」と照らした
- 決まったこと：連絡 C-026 の③「自分で計算できる・自分の数字が残る（自分の条件で出す・残す・持ち帰る）」（11/6 しょーくん・claude/common-tasks.md）と、楽しさの7つの③「積み上がるもの」（連絡 C-016・claude/site-principles.md の「楽しさで、わざわざ来てもらう」）。記録帳は1か月・1場所・1件で上書き、送らない（docs/shikumi.md の「職場を測る記録帳」の行・src/client/sokutei.mjs の頭の注記）。利用者のデータは端末の中だけで送らない（CLAUDE.md）。新しい保存のキーは作らないので、プライバシーポリシーの STORED は変えない。クリックの多くが職場の PC から（claude/search-data-anzen.md の 11/11 の回：13クリックのうち12が PC）で、表計算に移して残す人に合う
- 迷ったら：今年度だけでなく全部の年度を出す（画面と紙は今年度だけなので、前の年度を持ち帰る道がほかにないため）。決まりとの判定（内・外）は CSV に入れない（数字だけ。判定は業種で変わるため）。数字は入れたままの値で、単位は列の見出しにも付けない（画面の表と同じ）。CSV の読みこみ（記録帳に戻す）は作らない。ボタンの名前は「CSVで保存」で、横に説明の行は足さない。記録が0件のときは hidden（表と同じ）。ボタンは印刷に出さない（np）。ヒヤリハットの hyCsv を読みこまず、sokutei.mjs の中で書く（ページで入る部品を増やさないため。中の小さな関数の名前も sok ではじめる）
- 読むファイル：CLAUDE.md、src/client/sokutei.mjs・sokutei.js、src/pages/kihon-tools.mjs（sokutei の after）、src/client/koushin.js（Blob と a.download の形）、src/client/hiyari.mjs（hyCsv の形。マージ済みなら）、tests/sokutei.test.mjs、docs/shikumi.md の「職場を測る記録帳」の行
- マージ：する
- 足した：育てる山の補充（自動・2026-12-12）

### [ ] 資格の期限の台帳を CSV で持ち帰る
- やること：資格の更新の入口 `/shikaku/koushin/` の台帳の節（src/pages/shikaku.mjs の `daichoBlock`）の「台帳をカレンダーに入れる」（db-cal）の下に「CSVで保存」のボタン（ks-cal-b・np）を1つ足し、押すと台帳の全部の行（localStorage `anzen-shikaku-v1`）を CSV にして、端末の中で作ってダウンロードする（ファイル名 `shikaku-daicho-<今日の日付>.csv`。送らない）。列は 呼び名・資格・修了日・期限 の4つで、1行目は見出し。並びと呼び名は daiRows と同じ（期限の近い順・呼び名のない行は「1人目」など）。CSV の形は「ヒヤリハットの帳を CSV で持ち帰る」と同じ決まり（BOM・CRLF・`"` で囲む・`=`・`+`・`-`・`@` ではじまる欄の頭に `'`）。CSV の文を作るのは src/client/daicho.mjs の新しい関数（例 `daiCsv(list, today)`）、ボタンの動きは src/client/daicho.js（ダウンロードの形は「台帳をカレンダーに入れる」の .ics と同じ Blob と a.download）。記録を新しく保存しない
- 順番：「ヒヤリハットの帳を CSV で持ち帰る」のあと（CSV の決まりをそろえるため。ファイルは重ならないので、マージ待ちでも main から作ってよい。PR の本文に「#◯ のあとにマージ」）
- できあがりの条件：`npm run check` が緑。tests/shikaku.test.mjs に、daiCsv の出力が BOM ではじまる・1行目が4つの見出し・行の区切りが CRLF・期限の近い順・呼び名のない行が「1人目」の形・期限切れの行も入る・呼び名に `"`・`,` が入っても1つの欄のまま・`=` ではじまる呼び名の頭に `'`、を足した。tests/ics.test.mjs のいまのテストがそのまま通る。Playwright で台帳に2件入れてボタンを押すと、ダウンロードが1つ起き、中の行が3つ。台帳が0件のときはボタンが出ない。台帳の A4 の紙は1枚のまま（PDF で数える）。資格ごとのページ（kantoku・byouin・bouka）にはボタンが出ない。スマホ（390×660）とパソコン（1280×800）のスクショを並べて1枚にし、claude/site-principles.md の「使わないもの」と照らした
- 決まったこと：連絡 C-026 の③「自分で計算できる・自分の数字が残る（自分の条件で出す・残す・持ち帰る）」（11/6 しょーくん・claude/common-tasks.md）と、楽しさの7つの③「積み上がるもの」（連絡 C-016）。資格の更新はいちばん表示の多いページ（claude/search-data-anzen.md の 11/11 の回：/shikaku/koushin/ 69表示・8.0位）。台帳の表と紙は入口だけで、資格ごとのページには置かない（#155 の「迷ったら」）。記録は端末の中だけで送らない（CLAUDE.md）。新しい保存のキーは作らないので、プライバシーポリシーの STORED は変えない
- 迷ったら：「あと◯日」の列は入れない（開いた日で変わるため。期限の日があれば表計算で出せる）。資格の名前は台帳に残した名前（s）のまま。CSV の読みこみ（台帳に戻す）は作らない。ボタンの名前は「CSVで保存」で、横に説明の行は足さない。台帳が0件のときは hidden（「台帳をカレンダーに入れる」と同じ）。全部の行が期限切れでも出す（記録として持ち帰るため。カレンダーとはちがう）。ヒヤリハットの hyCsv を読みこまず、daicho.mjs の中で書く（中の小さな関数の名前も dai ではじめる）
- 読むファイル：CLAUDE.md、src/pages/shikaku.mjs（daichoBlock）、src/client/daicho.mjs・daicho.js、src/client/hiyari.mjs（hyCsv の形。マージ済みなら）、tests/shikaku.test.mjs・tests/ics.test.mjs、docs/shikumi.md の「資格の更新の期限」
- マージ：する
- 足した：育てる山の補充（自動・2026-12-12）

### [ ] 開けなくなった出典4つを、いま開ける公的なページに差しかえる
- やること：毎週の出典の点検（Issue #114・2026-12-28 の回）で「返事 404」になった4つを直す。直す中身は、12/29 に開いて確かめたものを下に写してある
  1. src/data/yomimono/touketsu-iriguchi.mjs の京都労働局のリーフレット（令和7年10月）→ 同じ題の新しい版 https://jsite.mhlw.go.jp/kyoto-roudoukyoku/content/contents/002889551.pdf （京都労働局 労働基準部 健康安全課・資料番号 R8.11。令和8年10月末の速報）。本文と description の数字も新しい版に入れかえる：令和8年の京都府の転倒は484人、積雪・凍結による転倒は29人、1月は転倒61人のうち11人、2月は64人のうち18人。いまの「2月が96人でいちばん多く、そのうち40人」「転倒の4割ほど」は令和7年の数字なので残さない。対策（天気予報・除雪・凍結防止剤・出入口のマット・残った水の清掃・時間の余裕・滑りにくい履物・歩き方・滑りやすい場所）は新しい版にも同じ内容がある
  2. src/data/yomimono/kashitsuki-teire.mjs の福岡市の PDF → 福岡市「レジオネラ症の防止について」（2026年6月1日更新） https://www.city.fukuoka.lg.jp/hofuku/hokensho/kurashinoeisei/shimin/legionnaires/007.html 。このページに書いてあること：超音波式は吹出口とタンクを定期的に洗う・タンクの水は毎日新しい水道水に替える・使わないときは水を抜き、中を洗って乾かしてしまう・超音波式以外も手入れが足りないとカビや雑菌が増えるおそれがあり、取扱説明書に従う。本文の「タンクの内側にぬめりがあるときは、ぬめりがなくなるまで洗う」はこのページにないので外す
  3. src/data/hourei.mjs の kenshin-2027 の安全衛生情報センターの条文 → 厚生労働省 法令等データベース 労働安全衛生法 https://www.mhlw.go.jp/web/t_doc?dataId=74001000 （第120条「五十万円以下の罰金」の第1号に「第六十六条第一項から第三項まで」がある）
  4. src/data/kasai.mjs の埼玉県のページ → 外す。同じ中身（11月9日〜15日・全国統一防火標語）は、すぐ上の消防庁の通知（消防予第397号・令和8年9月7日）にあり、標語も載っている
- できあがりの条件：`npm run check` が緑。上の4つの古い URL が src/data に残っていない（grep）。touketsu-iriguchi の本文・description・データの頭の注記に令和7年の数字が残っていない。PR の check-run「出典の点検」の注記で、差しかえた3つが 404 でない。PR の本文に、前の文と新しい文を並べた表
- 決まったこと：消えた出典は同じ発行元の新しいページに差しかえる（claude/site-principles.md の「出典とリンク」）。WebFetch で開けても GitHub からは 404 の出典があるので、PR の注記で確かめる（CLAUDE.md の「自動」の行）。罰則は2つ以上の公的な資料で確かめたものだけ（CLAUDE.md の「法改正」の行。もう1つは今ある厚生労働省の関係参照条文）。文章は写さない（CLAUDE.md の「中身の決まり」）
- 迷ったら：上の URL を夜に開き直して、写した数字とちがったら、開いたページのほうを使う。差しかえた先が GitHub から 404 や 403 なら、同じ事実が本文のほかの出典（職場のあんぜんサイト・広島市・厚生労働省）にあるときは出典をその1つにし、ないときは PR に「しょーくんに見てもらう」と書いて前のままにする（自分で作った URL は開かない）。記事の checked は直した日に、published は変えない。kasai・hourei の確認日は変えない（全部を確かめ直したわけではないため）。title・h1・ほかの節は変えない。#114 は、次の点検で自動で書きかわるので閉じない。その後に増えた開けない出典は、この項目ではさわらない
- 読むファイル：CLAUDE.md、src/data/yomimono/touketsu-iriguchi.mjs・kashitsuki-teire.mjs、src/data/hourei.mjs（kenshin-2027）、src/data/kasai.mjs（出典）、tests/yomimono.test.mjs・tests/hourei.test.mjs・tests/data.test.mjs、docs/yomimono-neta.md の「書き方」
- マージ：する
- 足した：育てる山の補充（自動・2026-12-29）

### [ ] 記録の保存期間のページに「いつまで残すか」を出す道具
- やること：`/kihon/hozon/`（src/data/kihon/hozon.mjs。いまは `tool: null` で、表とチェックだけ）に、記録の種類と作った日を入れると残す日が出る道具を足す。道具の形は死傷病報告（shishobyo）と同じ：src/pages/kihon-tools.mjs の TOOLS に `hozon`（見出し「いつまで残すか」・種類の選択の欄 `pick` と日付の欄 `date`）、計算は src/client/kihon.js の calc に `hozon`。種類は、いまの表 table.rows にある記録のうち年数が決まっている9つ（委員会の議事録3年・健康診断個人票5年・長時間労働の面接指導5年・同意のあるストレスチェックの結果5年・高ストレスの面接指導5年・特別教育の記録3年・化学物質のリスクアセスメント3年・有機溶剤の健康診断5年・特定化学物質の健康診断5年）と、特別管理物質の健康診断30年。答えは「2029年12月29日まで」を大きく、その下に「作った日から3年（安衛則23条4項）」の1行。toolData に種類ごとの年数・条文と計算例（examples）を書く
- できあがりの条件：`npm run check` が緑。tests/kihon.test.mjs に、toolData の年数と条文が同じ名前の table.rows の v・law と合う・計算例（2026-12-29 に作った議事録 → 2029-12-29、2024-02-29 に作った個人票 → 2029-02-28、30年の分）が合う、を足した。Playwright で種類と日付を入れると答えが出て、どちらかを空にすると消える。スマホ（390×660）で入力から答えまでが1画面に入る。スマホとパソコン（1280×800）のスクショを並べて1枚にし、claude/site-principles.md の「使わないもの」と照らした
- 決まったこと：連絡 C-026 の③「自分で計算できる・自分の数字が残る」（11/6 しょーくん「自分で計算できるなどの来る理由を継続していくことが大切」・claude/common-tasks.md）と、連絡 C-029 の「1ページを濃くする」（ページは増やさない）。知識のページは1ページ1つの問い・条文は e-Gov を出典に（CLAUDE.md の「知識のページ」の行）。計算は端末の中だけで送らない（CLAUDE.md）。年数と条文は、いまの表と出典にあるものだけ
- 迷ったら：数えはじめの日は、いまの出典に書いていないので「作った日から数えためやす」と道具の下の1行に書く（言い切らない）。リスクアセスメントは「3年。次に行うのが3年より先なら、次に行うまで」を答えの下に出す。「50人未満の意見を聴く機会」と「同意のない結果」は種類に入れない（会社の保存年数の決まりではないため。表にはある）。有機溶剤・特定化学物質は業種をえらばなくても種類に出す。その日がない年（2月29日）は月末にそろえる（src/client/ics.mjs の icsShift と同じ考え。ics.mjs は読みこまず、kihon.js の中に小さく書く）。答えを端末に残す・カレンダーに入れるは作らない。title・h1・説明文・表・よくある質問は変えない。道具の場所は shishobyo と同じ（業種をえらぶ所の下）
- 読むファイル：CLAUDE.md、src/data/kihon/hozon.mjs・shishobyo.mjs（toolData の形）、src/pages/kihon-tools.mjs、src/client/kihon.js（calc）、tests/kihon.test.mjs、docs/shikumi.md の「知識のページ」
- マージ：する
- 足した：育てる山の補充（自動・2026-12-29）

### [ ] 法改正の一覧を A4 1枚で印刷する（委員会で配る紙）
- やること：法改正の一覧 `/hourei/`（src/pages/hourei.mjs の list）の「改正」の一覧の下に、A4 1枚の紙（.psheet）と「A4で印刷」のボタンを足す。紙の題は「法改正の予定と確認」、表の列は 施行日・改正・区分（義務か努力義務）・対象・担当（空欄）・済んだ日（空欄）。行は一覧と同じ並び（これからを近い順 → 施行済みを新しい順）で、データ src/data/hourei.mjs の date・title・kind・who をそのまま使う。「うちの職場」の印でしぼると、紙の行も同じように減る（src/client/hourei.js の apply で、紙の行にも同じ data-cond を付けて隠す）。紙のすみのサイト名・QR・確認日は、知識のページの紙と同じ部品
- できあがりの条件：`npm run check` が緑。tests/hourei.test.mjs に、/hourei/ の dist の紙の行の数が HOUREI の数と同じ・どの行にも施行日と区分がある・改正ごとのページには紙がない、を足した。Playwright で、印なしと、印を1つ付けたときの2つを PDF にして、どちらも A4 1枚・隠した改正が紙に出ない、を確かめた。「うちの職場に関係する改正は◯件」の数は今のまま（紙の行を数えない）。スマホ（390×660）とパソコン（1280×800）のスクショを並べて1枚にし、claude/site-principles.md の「使わないもの」と照らした
- 決まったこと：どのページにも、印刷・道具・チェックのどれかを持たせる（claude/anzen-handoff.md の「大事な決めごと」・claude/site-principles.md の「AIの検索の答えに負けない作り」の「持ち帰れるもの」）。連絡 C-029 の「1ページを濃くする」（ページは増やさない）。印刷は A4 1枚（CLAUDE.md）。義務か努力義務か・対象・出典が必須で、罰則は2つ以上の資料で確かめたものだけ（CLAUDE.md の「法改正」の行）。法改正のページは検索から押されている（claude/search-data-anzen.md の 11/11 の回：/hourei/kagaku-2027/ 8表示・2クリック・3.3位）
- 迷ったら：紙に罰則・届出は書かない（行が長くなるため。改正ごとのページにある）。対象の文が長くて A4 2枚になるときは、施行済みの古いものから紙の行を外し、紙の下に1行「施行済みの◯件は一覧で見る」。それでも2枚なら PR の本文に書いて止める。字は知識のページの表の紙（.pg-t）より小さくしない。印刷に出すのは紙だけ（一覧・印・出典は np）。改正ごとのページの印刷は今のまま。紙は画面にも今の用紙と同じ大きさで見せる。担当・済んだ日は手書きの欄で、端末に残さない。title・説明文・1画面めは変えない
- 読むファイル：CLAUDE.md、src/pages/hourei.mjs（list）、src/client/hourei.js、src/data/hourei.mjs、src/pages/kihon.mjs（sheetBlock の grid・紙のすみの foot）、src/styles/base.css（.psheet・.pg-t）・print.css、tests/hourei.test.mjs、docs/shikumi.md の「法改正」「印刷」
- マージ：する
- 足した：育てる山の補充（自動・2026-12-29）

### [ ] 特別教育のページに、受けた人と科目を書く記録の紙（A4）
- やること：`/shikaku/tokubetsu/`（src/data/kihon/tokubetsu.mjs。いまは `sheet: null` で、記録を3年残すと書いてあるのに紙がない）に、いまある表の用紙（`sheet.kind: 'grid'`。化学物質のリスクアセスメントの記録 src/data/kihon/risk.mjs と同じ形）を足す。題は「特別教育の記録」、注記は「受けた人と科目などを書き、3年残す（安衛則38条）」、上の欄は 業務の名前・行った日・場所・教えた人、表の列は 受けた人・科目・時間・省いた科目とわけ、行は12。あわせて hozon.mjs の related に「特別教育の記録の紙」（/shikaku/tokubetsu/）を1行足す
- できあがりの条件：`npm run check` が緑。tests/kihon.test.mjs に、tokubetsu の sheet が grid で「科目」「受けた人」の列がある・dist に「A4で印刷」のボタンが1つある、を足した。Playwright で PDF にすると A4 1枚で、紙だけが出る。スマホ（390×660）とパソコン（1280×800）で用紙の所のスクショを撮り、並べて1枚にして claude/site-principles.md の「使わないもの」と照らした
- 決まったこと：どのページにも、印刷・道具・チェックのどれかを持たせ、持ち帰れるものを足す（claude/anzen-handoff.md の「大事な決めごと」・claude/site-principles.md の「AIの検索の答えに負けない作り」）。連絡 C-029 の「1ページを濃くする」（ページは増やさない）。記録は3年・受けた人と科目などを書く（いまの表の「記録」の行・安衛則38条）。科目の省略は、十分な知識・技能がある人だけ（同じ表の「科目の省略」の行・安衛則37条）。印刷は A4 1枚（CLAUDE.md）
- 迷ったら：国が決めた様式とは書かない（出典にない。「記録の例」と紙の注記に入れる）。場所・時間・教えた人は職場で決めて書く欄なので「法令の義務」と書かない。業務ごとの科目と時間は紙に刷らない（告示で業務ごとにちがい、いまの出典で確かめていないため）。画面で字を入れる欄は作らない（手書きの紙だけ）。title・h1・説明文・業務の表は変えない。A4 2枚になるときは行を10に減らす
- 読むファイル：CLAUDE.md、src/data/kihon/tokubetsu.mjs・risk.mjs（sheet の形）・hozon.mjs（related）、src/pages/kihon.mjs（sheetBlock の grid）、tests/kihon.test.mjs、docs/shikumi.md の「知識のページ」「印刷」
- マージ：する
- 足した：育てる山の補充（自動・2026-12-29）

### [ ] CLAUDE.md を1万字以内に戻す（その2・AdSense の行もいまに合わせる）
- やること：CLAUDE.md（2026-12-29 の main で `wc -m` が 11,435。決まりは1万字以内）を、#112 と同じやり方で1万字以内に戻す。「いまの状態」の長い行（自動〔698字〕・広告〔502字〕・業種の切りかえ〔438字〕・テーマ〔422字〕・法改正〔405字〕・知識のページ〔383字〕）と「中身の決まり」の楽天の行（639字）から、くわしい所を docs/shikumi.md の合う節（楽天の行は docs/shikumi.md の「そろえる物」）へ文のまま移し、CLAUDE.md には要る決まりと「くわしくは shikumi「◯◯」」だけ残す。docs に同じ文がもうあれば、移さずに CLAUDE.md から外す。あわせて「AdSense は審査待ち」の行を、いまの状態（11/30 に「有用性の低いコンテンツ」で不合格。直し切るまで審査をリクエストしない）に直す
- できあがりの条件：`wc -m CLAUDE.md` が 10000 以下。`npm run check` が緑（コードは変えない）。CLAUDE.md から外した文が、すべて docs/ のどこかにある（PR の本文に、移した行と移した先の表）。書いていない別の Claude が、前と後の CLAUDE.md と docs をくらべて、なくなった決めごとがないかを点検した
- 決まったこと：CLAUDE.md は5,000字くらい（1万字以内）に保ち、経緯・くわしいことは docs/ へ書く（CLAUDE.md の頭）。AdSense は 11/30 に不合格で、直し切るまで審査をリクエストしない（claude/anzen-handoff.md の「いまの状態と次」・連絡 C-029）。前の回の形は、この山の「CLAUDE.md を1万字以内に戻す（問題集と資格の日程は docs/shikumi.md へ）」（#112）
- 迷ったら：決まり（送らない・外部を読まない・楽天は物のページだけ・取った楽天のデータを残さない・AdSense を置かないページ・使わない形・出典と確認日・印刷は A4 1枚・マージの流れ・秘密）は CLAUDE.md に短く残し、経緯・日付・連絡の番号・細かいファイル名を docs へ移す。移すときは言いかえず、文をそのまま。「職場の名前や具体的な情報、体験談は載せない」の行は変えない（12/25 の方針の変更は、現場のひとことを入れる夜の issue でいっしょに直すと決まっているため。claude/anzen-handoff.md の「運営者」）。docs/shikumi.md をさわる PR が開いていれば、main の上に作り、PR の本文に「#◯ のあとにマージ」と書く。ファイルの名前と場所は変えない
- 読むファイル：CLAUDE.md、docs/shikumi.md、docs/MAP.md、docs/sodateru.md の #112 の項目、プロジェクトの資料 claude/anzen-handoff.md の「いまの状態と次」
- マージ：する
- 足した：育てる山の補充（自動・2026-12-29）
