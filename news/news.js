/*
 * お知らせ一覧データ
 * 今後お知らせを追加・修正する場合は、このファイル内の <li>...</li> を編集してください。
 * ※ テンプレートリテラル（`...`）で囲んでいるため、本文中にバッククォート（`）は使用しないでください。
 * ※ 画像やPDFのパスは index.html から見た相対パス（news/...、images/...、pdf/...）で記述してください。
 */


/*
【新規お知らせ追加用テンプレート】

<li>
    <div class="news-title">YYYY年MM月：タイトル</div>
    <div class="news-detail">
        本文
    </div>
</li>

以下の要素も本文に記載してください。
【画像】
<img src="news/ファイル名.jpg" alt="画像説明" width="300">

【PDF】
<a href="news/ファイル名.pdf"
   target="_blank"
   rel="noopener noreferrer">資料はこちら</a>

【外部リンク】
<a href="https://www・・・（リンク先を記載）"
   target="_blank"
   rel="noopener noreferrer">説明を記載</a>


※ window.newsHtml = ` と最後の `; は変更しないでください。
※ 本文中ではバッククォート（`）を使用しないでください。
※ ファイルのパスは index.html から見た相対パスで記述してください。
*/

window.newsHtml = `
<li>
    <div class="news-title">2026年11月：デジタル情報人材育成経費による資格取得支援</div>
    <div class="news-detail">
        デジタル情報人材育成経費により、1名の申請者に対して受験費用を支援しました。<BR>内訳：基本情報技術者試験　1名
    </div>
</li>
<li>
    <div class="news-title">2026年10月：デジタル情報人材育成経費による資格取得支援</div>
    <div class="news-detail">
        デジタル情報人材育成経費により、1名の申請者に対して受験費用を支援しました。<BR>内訳：生成AIパスポート試験　1名
    </div>
</li>
<li>
    <div class="news-title">2026年9月：デジタル情報人材育成経費による資格取得支援</div>
    <div class="news-detail">
        デジタル情報人材育成経費により、1名の申請者に対して受験費用を支援しました。<BR>内訳：ITパスポート試験　1名
    </div>
</li>
<li>
    <div class="news-title">2026年8月：デジタル情報人材育成経費による資格取得支援</div>
    <div class="news-detail">
        デジタル情報人材育成経費により、3名の申請者に対して受験費用を支援しました。<BR>内訳：基本情報技術者試験　3名
    </div>
</li>
<li>
    <div class="news-title">2026年7月：留学支援経費による短期交流派遣プログラム参加者へ支援</div>
    <div class="news-detail">
        留学支援経費により、短期交流派遣プログラム参加者11名へ、各5万円を支援しました。
    </div>
</li>
<li>
    <div class="news-title">2026年7月：デジタル情報人材育成経費によるIT系資格取得支援制度の運用を開始</div>
    <div class="news-detail">
        ITパスポートや基本情報技術者等の資格取得を応援するため、受験費用補助制度の運用を開始しました。<BR>
        <a href="news/digital_bosyu.pdf" target="_blank" rel="noopener noreferrer">詳細はこちら</a><BR><img src="news/digital_poster.png" alt="ポスター" width="300">
    </div>
</li>
<li>
    <div class="news-title">2026年6月：後援会総会を実施しました</div>
    <div class="news-detail">
        2026年6月20日（土）に工学部後援会総会を開催し、事業報告および今後の活動について審議を行いました。<BR>
        総会終了後には、保護者と工学部との交流会、個別懇談会を実施しました。<BR>
        <a href="https://www.eng.ehime-u.ac.jp/news/%e5%b7%a5%e5%ad%a6%e9%83%a8%e5%be%8c%e6%8f%b4%e4%bc%9a%e7%b7%8f%e4%bc%9a%e3%83%bb%e4%bf%9d%e8%ad%b7%e8%80%85%e3%81%a8%e5%b7%a5%e5%ad%a6%e9%83%a8%e3%81%a8%e3%81%ae%e4%ba%a4%e6%b5%81%e4%bc%9a%e3%83%bb/" target="_blank" rel="noopener noreferrer">工学部お知らせ</a>
　　    <a href="https://moodle41.lms.ehime-u.ac.jp/moodle/course/view.php?id=25785" target="_blank" rel="noopener noreferrer">後援会総会動画・資料</a>　
    </div>
</li>
<li>
    <div class="news-title">2026年5月：後援会役員会を実施しました</div>
    <div class="news-detail">
        2026年5月22日（金）に役員会を実施し、令和7年度事業報告・収支報告、令和8年度事業計画・予算計画を協議しました。
    </div>
</li>
`;
