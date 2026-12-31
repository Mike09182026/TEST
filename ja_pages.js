window.LANG_PAGES = window.LANG_PAGES || {};
window.LANG_PAGES.ja = {};

window.LANG_PAGES.ja.index = {
  title: 'CB Tec | JBA256G3 v1.0 — 大切な私的ファイルには、あなた専用の鍵を',
  main: `
    <section class="hero">
      <div class="container">
        <span class="badge">100% ピュアネイティブ（1 MB 未満・即時起動） | 256-bit 独自暗号 &times; 32 MiB KDF | Electron・外部暗号ライブラリ一切不使用</span>
        <h1>大切な私的ファイルには、<br><span>共用ロックではなく、あなた専用の鍵を</span></h1>
        <p class="lead"><strong>32 MiB デュアルフェーズ・メモリハード KDF</strong>、カスタムデジタル資格情報、ローカル端末ロックを中核とした <strong>100% ピュアネイティブの完全オフライン暗号化システム</strong>です（ポータブル製品版：Windows <strong>291 KB</strong>、macOS Universal <strong>866 KB</strong>、Linux <strong>101 KB</strong>）。まずは <strong>JBA256G3 Trial v1.0</strong> で全機能を無料体験でき（復号は永久無料）、企業ワークフローには <strong>JBA256G3 v1.0</strong> およびネイティブ SDK をそのまま組み込めます。</p>
        <div class="cta-row">
          <a href="download.html" class="btn btn-primary">JBA256G3 Trial v1.0 をダウンロード（Win / macOS / Linux）</a>
          <a href="enterprise.html" class="btn btn-outline">法人導入・SDK 評価のご案内</a>
        </div>
        <div class="hierarchy-bar">
          <strong>CB Tec</strong>（独自暗号エンジン） &rarr; <strong>JBA256G3 v1.0</strong>（無制限フルエディション &amp; 企業向け SDK） &rarr; <strong>JBA256G3 Trial v1.0</strong>（500 MB 無料トライアル） + <strong>JBA256G3-Verify</strong>（正規性検証ツール） | 独立製品：<strong>Avalon ColdKey</strong>
        </div>
      </div>
    </section>

    <section class="section">
      <div class="container">
        <h2 class="section-title">なぜゼロから独自エンジンを設計したのか？</h2>
        <p class="section-desc">公的な標準暗号は、マンションの正面エントランスの錠前のようなものです。その錠前の良否を議論するのではなく、世界中で毎日（ものによっては20年以上）攻撃にさらされているのが現実です。ご自身の部屋の中にある大切な資産には、それとは別の、現代的で高変化な 100% ネイティブの専用ロックを備えるべきです。データを狙う攻撃者は、共用ゲートを越えた先に、さらにあなた専用の鍵という壁に直面することになります。</p>
        <div class="grid-3">
          <div class="card">
            <span class="card-num">01 / 共用ゲートと専用ロックを分離</span>
            <h3>共通オープンソース CVE から独立した新世代設計</h3>
            <p>多くの商用ソフトやクラウドツールは、ごく少数の同じオープンソース暗号ライブラリに依存しています。サプライチェーン上の欠陥が1つ見つかれば、数百万のシステムが一斉に危険にさらされます。100% ネイティブかつ高変化な独自設計により、独立した防御層を築きます。</p>
          </div>
          <div class="card">
            <span class="card-num">02 / ネットワーク通信とディスク保存の違い</span>
            <h3>耐量子通信規格は大量のローカル保存ファイル向けではない</h3>
            <p>耐量子格子暗号規格（NIST FIPS 203/204/205）は、ネットワークのハンドシェイクやデジタル署名のために設計されています。数キロバイトに及ぶ鍵サイズは、HDD・NAS・USB バックアップ上の数千の静的ファイルやプロジェクトフォルダを一括暗号化する用途には適していません。</p>
          </div>
          <div class="card">
            <span class="card-num">03 / 超軽量・データを人質にしない設計</span>
            <h3>1 MB 未満で即時起動 &amp; 独立して正規性を検証可能</h3>
            <p>Electron も Chromium も OpenSSL も使いません。1 MB 未満のネイティブ実行ファイルは完全オフラインで動作し、テレメトリもバックドアもゼロです。30日間または10回の試用暗号化を終えた後も、<strong>復号は永久無料</strong>。ミリ秒単位の起動時自己チェックと独立ツール <code>JBA256G3-Verify</code> を備えています。</p>
          </div>
          <div class="card card-accent">
            <span class="card-num">04 / 人間に優しいデジタル資格情報</span>
            <h3>複雑な記号パスワードの暗記から解放</h3>
            <p>従来のツールは、人間には覚えにくい記号の羅列を強いてきました。CB Tec はその常識を覆します。ご自身だけが知る写真、家族の動画クリップ、書類などを<strong>デジタル資格情報</strong>として指定でき、<strong>どのファイルを選んでも暗号強度は常に最大水準を維持します</strong>。</p>
          </div>
          <div class="card card-accent">
            <span class="card-num">05 / ワンクリック・ローカル端末ロック</span>
            <h3>iPhone のように、お使いの PC 本体へ強固に紐付け</h3>
            <p>iPhone がデータをハードウェアに結び付けるように、ローカル端末ロックを有効にすれば、暗号化ファイルはその特定のパソコン専用に固定されます。別のマシンへ持ち出しても復号は一切できず、内部の紐付けパラメータが外部に漏れることもありません。</p>
          </div>
        </div>
        <div class="quote-box">
          「建物の正面ゲートがあるからといって、自宅の玄関を無施錠のままにする人はいません。私的なデジタル資産にも、クラウドに頼らず、あなた自身が完全に管理できるオフラインの専用ロックが必要です。」
        </div>
      </div>
    </section>

    <section class="section">
      <div class="container">
        <h2 class="section-title">日常的に使われるツールと何が違うのか？</h2>
        <p class="section-desc">暗号の専門用語は不要です。実用面での違いを一目で比較できます。</p>

        <div class="table-wrap" style="margin-bottom: 36px;">
          <table>
            <thead>
              <tr>
                <th>特に気になるポイント</th>
                <th class="center">パスワード付き圧縮<br>(ZIP / 7z)</th>
                <th class="center">クラウドドライブ<br>(オンラインストレージ)</th>
                <th class="center">一般的なデスクトップ暗号ツール</th>
                <th class="center col-highlight">CB Tec / JBA256G3 v1.0</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>ファイルが自分の PC の外へ送信されますか？</td>
                <td class="center">&#x2705; いいえ</td>
                <td class="center">&#x274C; クラウドへアップロード</td>
                <td class="center">&#x2705; いいえ</td>
                <td class="center col-highlight">&#x2705; 100% エアギャップ完全オフライン</td>
              </tr>
              <tr>
                <td>アプリの容量と起動速度</td>
                <td class="center">&#x2705; 軽量</td>
                <td class="center">&#x26A0;&#xFE0F; 通信と同期が必要</td>
                <td class="center">&#x26A0;&#xFE0F; 数十〜100 MB 超が多い</td>
                <td class="center col-highlight">&#x2705; 1 MB 未満のネイティブ、ミリ秒起動</td>
              </tr>
              <tr>
                <td>ロックしたフォルダ内のファイル名は隠れますか？</td>
                <td class="center">&#x274C; ファイル名が見えることが多い</td>
                <td class="center">&#x26A0;&#xFE0F; 運営側が階層を閲覧可能</td>
                <td class="center">&#x26A0;&#xFE0F; 手動圧縮が必要なことが多い</td>
                <td class="center col-highlight">&#x2705; 全ファイル名・サブフォルダ階層を完全秘匿</td>
              </tr>
              <tr>
                <td>誤削除やファイル上書きのリスクは？</td>
                <td class="center">&#x26A0;&#xFE0F; 上書きしやすい</td>
                <td class="center">&#x26A0;&#xFE0F; 同期ルール次第で消失</td>
                <td class="center">&#x26A0;&#xFE0F; 上書きやロック事故の例あり</td>
                <td class="center col-highlight">&#x2705; 元フォルダを既定保持、重複時は自動で <code>(1)</code> 保存</td>
              </tr>
              <tr>
                <td>個人の写真やファイルをデジタル資格情報にできますか？</td>
                <td class="center">&#x274C; パスワードのみ</td>
                <td class="center">&#x274C; 非対応</td>
                <td class="center">&#x274C; 稀で痕跡が残りやすい</td>
                <td class="center col-highlight">&#x2705; あらゆるファイルを 256-bit 資格情報化（ヘッダー痕跡ゼロ）</td>
              </tr>
              <tr>
                <td>このパソコンでしか開けないように制限できますか？</td>
                <td class="center">&#x274C; 非対応</td>
                <td class="center">&#x274C; 非対応</td>
                <td class="center">&#x274C; 対応例はほぼなし</td>
                <td class="center col-highlight">&#x2705; ワンクリック端末ロックで他 PC での復号を遮断</td>
              </tr>
              <tr>
                <td>1 bit でも改ざんされた場合、破損データが出力されますか？</td>
                <td class="center">&#x26A0;&#xFE0F; 破損ファイルが出ることがある</td>
                <td class="center">&#x26A0;&#xFE0F; 事業者により異なる</td>
                <td class="center">&#x26A0;&#xFE0F; 検証前に復号する実装が多い</td>
                <td class="center col-highlight">&#x2705; 先に全ファイル認証シールを検証、改ざん時は 0 バイト出力</td>
              </tr>
              <tr>
                <td>試用期間が終わった後も古いファイルを復号できますか？</td>
                <td class="center">&#x2705; はい</td>
                <td class="center">&#x274C; 未払いでアカウント停止の恐れ</td>
                <td class="center">&#x26A0;&#xFE0F; 更新が必要な場合あり</td>
                <td class="center col-highlight">&#x2705; 復号は永久無料 — データを人質にしません</td>
              </tr>
            </tbody>
          </table>
        </div>

        <div class="grid-2" style="margin-bottom: 36px;">
          <div class="card">
            <span class="card-num">ネットワーク通信レイヤー</span>
            <h3>標準格子暗号（NIST FIPS 203 / 204 / 205）</h3>
            <p>インターネット上の通信ハンドシェイクやデジタル署名を守る現金輸送車のような役割です。数 KB に及ぶ鍵サイズは通信プロトコル向けであり、大容量の静的ローカルアーカイブを暗号化するためのものではありません。</p>
          </div>
          <div class="card card-accent">
            <span class="card-num">ローカルディスク &amp; アーカイブ保存レイヤー</span>
            <h3>CB Tec / JBA256G3 v1.0（ピュアネイティブ 256-bit オフライン暗号）</h3>
            <p>自宅の奥に備えるチタン製金庫のような存在です。<span class="mono">1 MB</span> 未満のネイティブ実行ファイル、極小の固定オーバーヘッド <span class="mono">&lt; 150 Bytes</span>、<span class="mono">32 MiB</span> メモリハード KDF（ピーク RAM 約 <span class="mono">33.3 MiB</span>）で、100 MB のフォルダを約 <span class="mono">1.3 秒</span>で封緘します。</p>
          </div>
        </div>

        <div class="grid-3">
          <div class="card">
            <span class="card-num">STEP 1</span>
            <h3>ファイルやフォルダをドラッグ＆ドロップ</h3>
            <p>単体ファイル最大 5 件、またはプロジェクトフォルダ丸ごと 1 つをドロップします。隠しファイル・シンボリックリンク・システム上のリスクファイルは自動スキップされ、<strong>任意の <code>.JBS</code> ファイルをダブルクリックして直接復号</strong>することも可能です。</p>
          </div>
          <div class="card">
            <span class="card-num">STEP 2</span>
            <h3>好みの保護方式を設定</h3>
            <p>サインイン後、用途に合わせて保護方式を選択します。ファイル専用キーの設定、お気に入りの写真・動画・書類をデジタル資格情報にする方法、ワンクリック・ローカル端末ロックの有効化を自由に選べます。</p>
          </div>
          <div class="card">
            <span class="card-num">STEP 3</span>
            <h3>改ざん防止の完全封緘＆上書きゼロ復元</h3>
            <p>単体ファイルは検証成功後に元ファイルを安全消去し、フォルダは既定で元フォルダを保持したまま確認後に削除を選べます。復元時に同名項目がある場合は自動で <code>ProjectFolder (1)</code> として保存されるため、既存ファイルを上書きする心配はありません。</p>
          </div>
        </div>
      </div>
    </section>

    <section class="section">
      <div class="container">
        <h2 class="section-title">経営層・調達部門向け 30秒エグゼクティブサマリー</h2>
        <p class="section-desc">ソースコードの精査は不要です。CB Tec が導入初日から解消する 4 つの運用コストをご覧ください。</p>
        <div class="grid-4" style="margin-bottom: 24px;">
          <div class="card">
            <span class="card-num">知財保護 &amp; 退職・外注統制</span>
            <h3>取引先納品とデータ持ち出しの安全化</h3>
            <p>設計図、AI モデルの重み、価格表などをデジタル資格情報やローカル端末ロックで保護。社給 PC から持ち出されたファイルは他端末では一切復号できません。</p>
          </div>
          <div class="card">
            <span class="card-num">CVE 緊急対応ゼロ</span>
            <h3>オープンソース脆弱性対応からの脱却</h3>
            <p>OpenSSL・BoringSSL・Electron への依存が一切ないため、外部ライブラリの緊急 CVE が発表されるたびに週末を潰して再ビルドする運用から解放されます。</p>
          </div>
          <div class="card">
            <span class="card-num">クラウド月額費用ゼロ</span>
            <h3>完全エアギャップ稼働でデータを社内完結</h3>
            <p>ユーザー単位のクラウド VDR 課金も、第三者鍵預託の漏えいリスクもゼロ。オフライン工場や分離ネットワーク環境へそのまま導入できます。</p>
          </div>
          <div class="card card-accent">
            <span class="card-num">専用ドメイン隔離 &amp; 真正性証明</span>
            <h3>企業専用ドメイン &amp; 偽造防止資格情報</h3>
            <p>135 KB 未満のネイティブ SDK コアにより、企業ごとの独立暗号ドメイン隔離と、外部から偽造不可能な送信元認証資格情報を迅速に展開できます。</p>
          </div>
        </div>
        <div style="display:flex; flex-wrap:wrap; gap:12px;">
          <a href="enterprise.html" class="btn btn-primary">法人評価・業界別導入モデル・導入ステップを見る &rarr;</a>
          <a href="contact.html" class="btn btn-outline">直接お問い合わせ</a>
        </div>
      </div>
    </section>
  `
};

window.LANG_PAGES.ja.g3 = {
  title: 'JBA256G3 v1.0 フラッグシップエンジン | CB Tec',
  main: `
    <div class="page-header">
      <div class="container">
        <span class="badge">JBA256G3 v1.0 フラッグシップ製品版 &middot; 100% ピュアネイティブエンジン</span>
        <h1><span>JBA256G3 v1.0</span>：1 MB 未満のネイティブエンジンに凝縮された 2<sup>256</sup> 独自暗号</h1>
        <p class="lead">個人利用からヘビーな法人業務まで支える CB Tec の無制限フラッグシップモデルです。Electron や外部暗号ライブラリを一切使わず、ホワイトノイズ級エントロピー出力、カスタムデジタル資格情報、ワンクリック端末ロック、32 MiB の総当たり攻撃防御を統合。数 KB の契約書から数十 GB の AI モデルまで軽快に処理します。</p>
      </div>
    </div>

    <section class="section" style="padding-top: 0;">
      <div class="container">
        <div class="grid-3" style="margin-bottom: 24px;">
          <div class="card card-accent">
            <span class="card-num">特長 01 | 2^256 鍵空間 &times; ホワイトノイズ級エントロピー</span>
            <h3>ホワイトノイズ水準の出力を実現する高強度暗号</h3>
            <p>独立した 256-bit 鍵空間（2<sup>256</sup>）を採用。全ビット 0 や全ビット 1 といった極端な退化入力テストでも、暗号文のシャノンエントロピーは理想値に近い <span class="mono">7.9998+ bits/byte</span> を達成し、構造的な情報漏えいはゼロです。</p>
          </div>
          <div class="card">
            <span class="card-num">特長 02 | 1 MB 未満のピュアネイティブ起動</span>
            <h3>Electron ゼロ &middot; 外部暗号ゼロ &middot; 100% オフライン</h3>
            <p>OS ネイティブ API を直接呼び出すためランタイムの肥大化が一切ありません。ポータブル Windows 単一ファイル <span class="mono">291 KB</span>（7言語対応版 <span class="mono">339 KB</span>）、macOS Universal <span class="mono">866 KB</span>、Linux <span class="mono">101 KB</span>。通信モジュールを持たずミリ秒で起動します。</p>
          </div>
          <div class="card card-accent">
            <span class="card-num">特長 03 | 使いやすい人間中心の保護方式</span>
            <h3>カスタムデジタル資格情報 &times; ローカル端末ロック</h3>
            <p>覚えにくい記号パスワードはもう不要です。写真・家族動画・書類などをフルエントロピーのデジタル資格情報として強度を落とさずに利用でき、ワンクリックで特定 PC のみに復号を限定することも可能です。</p>
          </div>
        </div>

        <div class="grid-3" style="margin-bottom: 28px;">
          <div class="card">
            <span class="card-num">特長 04 | 総当たり防御 &amp; 内部検証済み</span>
            <h3>32 MiB メモリハード KDF &amp; 内部セキュリティテスト</h3>
            <p>32 MiB デュアルフェーズの耐サイドチャネル KDF（1回の鍵導出あたり約 <span class="mono">146.3 ms</span>）により、従来の 16 MiB 設計と比べてオフライン総当たり攻撃コストを <strong>2.3 倍</strong>に引き上げました。サイドチャネル・雪崩効果・ファジングの各内部セキュリティテストで検証済みです。</p>
          </div>
          <div class="card">
            <span class="card-num">特長 05 | 一定メモリ消費 &amp; 安全復元</span>
            <h3>ファイルサイズ無制限 &amp; 自動 <code>(1)</code> 上書き防止</h3>
            <p>1 MiB から数十 GB までピークメモリは常に <span class="mono">約 33.3 MiB</span> で一定（オーバーヘッド <span class="mono">&lt; 150 Bytes</span>）。中断再開可能な暗号化とダブルクリック <code>.JBS</code> 復元に対応し、フォルダは元データを既定保持したまま同名重複を自動で <code>(1)</code> 別名保存します。</p>
          </div>
          <div class="card">
            <span class="card-num">特長 06 | 二重の改ざんロックアウト</span>
            <h3>バイナリ自己検査 &times; ファイル全体暗号認証シール</h3>
            <p>起動のたびにミリ秒単位で自身の完全性を検査し、実行ファイルが 1 bit でも改変されていれば即座に動作を停止します。暗号化ファイルも復号データを 1 バイトも書き出す前にファイル全体の認証シールを検証します。</p>
          </div>
        </div>

        <div class="quote-box">
          重要なお知らせ：CB Tec はバックドア一切なし・クラウド鍵預託ゼロを厳格に徹底しているため、マスター復旧鍵は存在しません。パスワードやデジタル資格情報は必ずオフラインでバックアップし、ローカル端末ロックを有効にしている場合は PC の買い替えや交換前に必ず復号してください。
        </div>

        <div style="display:flex; flex-wrap:wrap; gap:12px; margin-top: 24px;">
          <a href="download.html" class="btn btn-primary">JBA256G3 Trial v1.0 を無料で試す &rarr;</a>
          <a href="guide.html" class="btn btn-outline">図解ユーザーガイドを読む</a>
          <a href="technology.html" class="btn btn-outline">技術アーキテクチャと実測値を見る</a>
          <a href="contact.html?topic=enterprise" class="btn btn-outline">製品版・企業向け SDK について問い合わせる</a>
        </div>
      </div>
    </section>
  `
};

window.LANG_PAGES.ja.avalon = {
  title: 'Avalon ColdKey | Web3 シードフレーズ＆秘密鍵オフライン金庫 | CB Tec',
  main: `
    <div class="page-header">
      <div class="container">
        <span class="badge">AVALON COLDKEY | CB TEC 独立製品ライン</span>
        <h1><span>Avalon ColdKey</span>：Web3 シードフレーズと秘密鍵のためのオフライン・コールドバックアップ</h1>
        <p class="lead"><strong>Avalon ColdKey</strong> は、暗号資産ハードウェアウォレットのシードフレーズ（12 / 24 単語）や暗記不可能な長大な秘密鍵を守るために専用設計された CB Tec の独立オフライン製品です。完全エアギャップでの長期保管と、信頼できる相手への安全な資産承継を両立します。</p>
      </div>
    </div>

    <section class="section" style="padding-top: 0;">
      <div class="container">
        <div class="grid-3" style="margin-bottom: 28px;">
          <div class="card card-accent">
            <span class="card-num">秘密鍵保護 &amp; 安全な承継・引き継ぎ</span>
            <h3>紙や金属プレートの露出リスクを排除し、安全な引き継ぎを実現</h3>
            <p>公開アドレスとは別に、すべてのウォレットは誰も暗記できない長い秘密鍵や 24 単語のシードフレーズに依存しています。紙や金属板への平文メモは、一瞬見られたり写真に撮られたりするだけで資産を失うリスクがあります。Avalon ColdKey はシードフレーズ全体をデジタル資格情報や端末ロックで封緘でき、<strong>指定した相手へ権限を引き継ぐ必要がある際も、封緘済みカプセルと手順を渡すだけで安全に引き渡せます</strong>。</p>
          </div>
          <div class="card">
            <span class="card-num">デジタル資格情報 &times; 端末ロック</span>
            <h3>写真・動画・ハードウェアロック対応、ヘッダー痕跡ゼロ</h3>
            <p>32 MiB メモリハード KDF、カスタムデジタル資格情報、ローカル端末ロックを搭載。お気に入りの写真や動画クリップを 256-bit デジタル資格情報に設定でき、ファイルヘッダーにはヒントを一切残さないため、バックアップ用 USB が盗まれても手掛かりは与えません。</p>
          </div>
          <div class="card">
            <span class="card-num">ゼロ・テレメトリ &middot; 真のエアギャップ</span>
            <h3>LAN ケーブルを抜いた状態で作成から復元まで完結</h3>
            <p>通信モジュール一切なし、ディスクへの平文一時ファイル生成なし、使用直後の RAM 即時ゼロ消去を徹底。外部クラウドを一切信用せず、専用のオフライン PC 上でクリーンに運用できるよう設計されています。</p>
          </div>
        </div>

        <div style="display:flex; flex-wrap:wrap; gap:12px;">
          <a href="roadmap.html" class="btn btn-primary">Avalon ColdKey のロードマップを見る &rarr;</a>
          <a href="contact.html?topic=enterprise" class="btn btn-outline">機関・法人向けコールド保管のお問い合わせ</a>
        </div>
      </div>
    </section>
  `
};

window.LANG_PAGES.ja.technology = {
  title: '技術アーキテクチャ & 実測ベンチマーク | CB Tec & JBA256G3 v1.0',
  main: `
    <div class="page-header">
      <div class="container">
        <span class="badge">アーキテクト &amp; CISO 向け OPSEC 精査済みエンジニアリング資料</span>
        <h1>どのような構造か？ <span>実測値で確かめる</span></h1>
        <p class="lead">技術レビュアー向けの公開資料です。独自知財の保護のため、内部定数の選定やスケジュール詳細、ランタイム改ざん検知の内部構造は非公開としていますが、確立された暗号設計原則に基づき、<code>JBA256G3 v1.0</code>・Clang ASan + UBSan・内部セキュリティテストから得られた再現可能なネイティブ実測値を公開しています。</p>
      </div>
    </div>

    <section class="section" style="padding-top: 0;">
      <div class="container">
        <h2 class="section-title">6 つのコアセキュリティ柱（100% ピュアネイティブ、外部暗号ゼロ）</h2>
        <p class="section-desc">非 RSA・非 AES・ルックアップテーブル型 S-Box 不使用。Electron・Chromium・BoringSSL・OpenSSL・AES・SHA・Argon2 を一切含まず、1 MB 未満の単一ピュアネイティブバイナリで 7 言語自動検出に対応します。</p>
        <div class="grid-2">
          <div class="card">
            <span class="card-num">柱 01 | ドメイン分離型マルチプリミティブ設計</span>
            <h3>コアプリミティブ間の厳格な直交分離</h3>
            <p>Bellare &amp; Rogaway のドメイン分離および NUMS 原則に従い、対称ストリームコア、256-bit ハッシュ／MAC コア、メモリハード KDF を数学的に独立した直交定数ドメインで分離し、プリミティブ間の相関を防止します。ナンスは OS ネイティブの CSPRNG から直接取得します。</p>
          </div>
          <div class="card">
            <span class="card-num">柱 02 | ARX 拡散 &times; 高次元カオス混合</span>
            <h3>S-Box テーブル不使用・定数時間実行</h3>
            <p>キャッシュタイミング攻撃の温床となる S-Box ルックアップテーブルを排し、多倍長非線形フォールディング、動的素数モジュラ演算、ARX カオス混合を採用。秘密値に依存する分岐やメモリアクセスを排除しています（実測タイミング比はほぼ <span class="mono">1.00&times;</span>）。</p>
          </div>
          <div class="card">
            <span class="card-num">柱 03 | 動的モジュラ非線形レイヤー</span>
            <h3>線形・差分攻撃経路を断つビットマスク選択</h3>
            <p>鍵スケジュールとハッシュ吸収工程に動的大素数モジュラ非線形レイヤーを導入し、条件分岐を定数時間のビットマスク選択へ置換することで、タイミングサイドチャネルを漏らさずに差分トレイルや線形近似を撹乱します。</p>
          </div>
          <div class="card">
            <span class="card-num">柱 04 | 32 MiB デュアルフェーズ耐 TMTO KDF</span>
            <h3>GPU / ASIC 解析を阻むメモリウォール</h3>
            <p>100% 純粋 JBA 設計のデュアルフェーズ耐サイドチャネル・メモリハード KDF（作業メモリ <span class="mono">32 MiB</span>）を採用。カスタムデジタル資格情報、専用キー、ローカル端末ロックと組み合わせ可能です。Apple Silicon 単コアで中央値 <span class="mono">約 146.3 ms</span>（ピーク RAM <span class="mono">約 33.3 MiB</span>）に抑えつつ、従来の 16 MiB 設計比でオフライン総当たり耐性を <strong>2.3 倍</strong>高めています。</p>
          </div>
          <div class="card">
            <span class="card-num">柱 05 | 厳格な Encrypt-then-MAC（EtM）</span>
            <h3>書き込み前に全ファイル検証 — 改ざん時は 0 バイト出力</h3>
            <p>256-bit マスター鍵、128-bit OS CSPRNG ナンス、256-bit 全ファイル認証シールによる Encrypt-then-MAC 構造を採用。ファイルロックを伴う 2 パス検証で TOCTOU 競合を防ぎ、1 bit でも改ざんがあれば <strong>ディスクへ 0 バイトも平文を書き出さず</strong>即座に復号を中止します。</p>
          </div>
          <div class="card card-accent">
            <span class="card-num">柱 06 | デジタル資格情報 &amp; ランタイム自己検査</span>
            <h3>手掛かりゼロの統一ヘッダー・パストラバーサル防御・起動検査</h3>
            <p>任意の物理ファイルを 256-bit フルエントロピーのデジタル資格情報へ変換しつつ、全モードでメタデータを秘匿する均一なフレーミングを出力します。ストリーミング型フォルダコンテナは SSD に平文一時ファイルを作らず、パストラバーサルやシンボリックリンク脱出を遮断し、重複名を自動で <code>(1)</code> 保存。さらに起動時にバイナリ完全性をミリ秒で検査します。</p>
          </div>
        </div>
      </div>
    </section>

    <section class="section">
      <div class="container">
        <h2 class="section-title">構造的深掘り：従来型対称暗号で見落とされがちな 2 つの弱点</h2>
        <p class="section-desc">2026年後半以降の耐量子・AI 暗号解析時代において、公開鍵や格子暗号だけでなく、対称暗号・ハッシュ層にも 2 つの構造的課題が存在します。</p>
        <div class="grid-2" style="margin-bottom: 36px;">
          <div class="card card-accent">
            <span class="card-num">相違点 01 | 静的グローバル定数表 vs. ムービングターゲット</span>
            <h3>世界共通の固定定数テーブル vs. 企業専用の独立定数ドメイン</h3>
            <p style="margin-bottom: 10px;"><strong>従来規格の単一化リスク：</strong>世界中の何十億もの端末が、数十年前に固定された全く同じラウンド定数を共有しており、将来的な事前計算や解析上の突破口が見つかれば単一の巨大標的となります。</p>
            <p><strong>CB Tec のムービングターゲット優位性：</strong>コアプリミティブは数学的に<strong>独立した直交定数ドメイン</strong>に配置され、法人向け SDK では<strong>企業ごとに専用の独立定数ドメイン</strong>をコンパイル可能。さらにファイルごとの一意な 128-bit ナンスと組み合わせ、<strong>1社1専用ドメイン・1ファイル1独立鍵ストリーム</strong>を実現します。</p>
          </div>
          <div class="card">
            <span class="card-num">相違点 02 | 弱いパスワードというボトルネックの解消</span>
            <h3>2<sup>256</sup> フルエントロピー飽和 + 将来の 512-bit 拡張性</h3>
            <p style="margin-bottom: 10px;"><strong>最弱リンクの現実：</strong>実運用上の強度は <code>min(入力総エントロピー, コア鍵空間)</code> で決まります。人間が暗記する単独パスワードのエントロピーは通常 <strong>2<sup>30</sup>〜2<sup>50</sup></strong> 程度にとどまり、256-bit コアの潜在性能を活かし切れません。</p>
            <p><strong>フル飽和 &amp; 暗号アジリティ：</strong>物理ファイルによるデジタル資格情報は <strong>フルエントロピー 256-bit ダイジェスト</strong>を注入し（32 MiB デュアルフェーズ KDF コストを乗算）、古典 <strong>2<sup>256</sup></strong>（量子グローバー 2<sup>128</sup>）鍵空間を完全に満たします。コアを 100% 自社保有しているため、極めて高い要件には <strong>512-bit 状態・ハッシュ出力</strong>へもクリーンに拡張できます。</p>
          </div>
        </div>

        <h3 style="margin-bottom: 14px;">主要 5 アーキテクチャとの技術能力比較</h3>
        <div class="table-wrap">
          <table>
            <thead>
              <tr>
                <th>技術評価軸</th>
                <th class="center">エンタープライズ HSM / Cloud KMS</th>
                <th class="center">ネットワーク PQC 規格<br>(ML-KEM / ML-DSA)</th>
                <th class="center">OS フルディスク暗号化<br>(BitLocker / FileVault)</th>
                <th class="center">オープンソースツール<br>(7-Zip / VeraCrypt)</th>
                <th class="center col-highlight">CB Tec / JBA256G3 v1.0</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>完全エアギャップ・オフライン動作</td>
                <td class="center">&#x274C; ネットワーク／ラック依存</td>
                <td class="center">&#x26A0;&#xFE0F; 通信・署名プロトコル向け</td>
                <td class="center">&#x2705; ローカル</td>
                <td class="center">&#x2705; ローカル</td>
                <td class="center col-highlight">&#x2705; 100% オフライン、通信モジュールなし</td>
              </tr>
              <tr>
                <td>ログイン中ファイルの保護（インフォスティーラー対策）</td>
                <td class="center">&#x26A0;&#xFE0F; エンドポイント ACL 依存</td>
                <td class="center">&#x274C; ローカルファイルはロック不可</td>
                <td class="center">&#x274C; OS 解除後は平文露出</td>
                <td class="center">&#x26A0;&#xFE0F; マウント状態に依存</td>
                <td class="center col-highlight">&#x2705; ファイル単位隔離 + デジタル資格情報 + 端末ロック</td>
              </tr>
              <tr>
                <td>オープンソース暗号ライブラリ CVE 耐性</td>
                <td class="center">&#x26A0;&#xFE0F; ベンダー FW パッチ依存</td>
                <td class="center">&#x26A0;&#xFE0F; OpenSSL / liboqs 依存が多い</td>
                <td class="center">&#x26A0;&#xFE0F; 単一 OS 実装</td>
                <td class="center">&#x26A0;&#xFE0F; 公開標準パッケージ依存</td>
                <td class="center col-highlight">&#x2705; 外部暗号ライブラリ一切不使用</td>
              </tr>
              <tr>
                <td>暗号多様性（非格子・非公開鍵）</td>
                <td class="center">&#x274C; 単一標準規格</td>
                <td class="center">&#x26A0;&#xFE0F; 構造化格子暗号の進化途上</td>
                <td class="center">&#x274C; 単一 AES 規格</td>
                <td class="center">&#x274C; 単一公開規格</td>
                <td class="center col-highlight">&#x2705; 256-bit 純対称・非格子による多様性</td>
              </tr>
              <tr>
                <td>物理ファイル・デジタル資格情報（ヘッダー痕跡ゼロ）</td>
                <td class="center">&#x274C; なし</td>
                <td class="center">&#x274C; なし</td>
                <td class="center">&#x274C; TPM / PIN のみ</td>
                <td class="center">&#x26A0;&#xFE0F; 操作が煩雑</td>
                <td class="center col-highlight">&#x2705; あらゆるファイルを 256-bit 資格情報化</td>
              </tr>
              <tr>
                <td>書き込み前検証による改ざん防御（EtM）</td>
                <td class="center">&#x2705; あり（実装依存）</td>
                <td class="center">&#x2705; あり</td>
                <td class="center">&#x26A0;&#xFE0F; セクタ単位</td>
                <td class="center">&#x274C; 7-Zip は破損出力の恐れ</td>
                <td class="center col-highlight">&#x2705; 2 パス EtM シール、改ざん時 0 バイト</td>
              </tr>
              <tr>
                <td>国際標準との役割分担</td>
                <td class="center">基幹鍵管理・署名基盤</td>
                <td class="center">ネットワーク通信 &amp; PKI</td>
                <td class="center">OS ベースライン保護</td>
                <td class="center">基本的なローカル補助</td>
                <td class="center col-highlight"><strong>補完的な二層式静的データ金庫</strong></td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </section>

    <section class="section">
      <div class="container">
        <h2 class="section-title">実測ベンチマーク &amp; 内部セキュリティテスト結果</h2>
        <p class="section-desc"><code>JBA256G3 v1.0</code> および <code>JBA256G3 Trial v1.0</code> のピュアネイティブビルドで記録した実測値です。法人技術チームは PoC 評価時にすべての数値を自社環境で再現確認できます。</p>

        <h3 style="margin-bottom: 14px;">ベンチマーク 1 | 速度・バイナリサイズ・メモリプロファイル（0 B – 1 GiB）</h3>
        <div class="table-wrap" style="margin-bottom: 36px;">
          <table>
            <thead>
              <tr><th>評価項目</th><th class="center">実測値</th><th>エンジニアリング上の意義</th></tr>
            </thead>
            <tbody>
              <tr><td>ピュアネイティブ製品版サイズ（Win / Linux .deb / macOS、7言語対応）</td><td class="center mono">339 KB / 116 KB / 919 KB</td><td>7言語自動検出内蔵（EN/ZH/JA/ES/FR/DE/RU）、1 MB 未満で即時起動、外部 DLL ゼロ（Trial Win：356.5 KB）</td></tr>
              <tr><td>ピュアストリームコア処理スループット</td><td class="center mono">~208 MiB/s</td><td>専用のハードウェア暗号命令を使わない単コア純ソフトウェア処理</td></tr>
              <tr><td>100 MiB フォルダコンテナ暗号化（5 MiB &times; 20 ファイル）</td><td class="center mono">1.284 s (77.9 MiB/s)</td><td>SSD に平文一時ファイルを一切生成せず、リアルタイムストリーミング＋全ファイル認証シール封緘</td></tr>
              <tr><td>100 MiB フォルダコンテナ復号（2 パス検証）</td><td class="center mono">1.982 s (50.5 MiB/s)</td><td>Pass 1 で出力ディレクトリを作成する前にファイル全体の認証シールを完全検証</td></tr>
              <tr><td>100 MiB 単一ファイル E2E 暗号化（KDF + シール + 3パス消去）</td><td class="center mono">2.041 s (49.0 MiB/s)</td><td>元の平文ファイルに対する 3 パス安全上書き消去を含む実測時間</td></tr>
              <tr><td>100 MiB 単一ファイル E2E 復号（2 パス耐 TOCTOU）</td><td class="center mono">2.012 s (49.7 MiB/s)</td><td>競合状態による差し替え攻撃を防ぐ 2 パス再検証を完全実行</td></tr>
              <tr><td>1 GiB 大容量ファイル End-to-End 処理</td><td class="center mono">21.79 s (~47 MiB/s)</td><td>段階的進捗表示（解析 &rarr; 暗号化 &rarr; クリーンアップ）＋大容量映像・ゲノム向け中断再開に対応</td></tr>
              <tr><td>ピークメモリ消費（RSS、1 MiB 〜 1 GiB）</td><td class="center mono">~33.3 MiB（一定）</td><td>ファイルサイズが増えてもメモリ使用量は一定（KDF ピークのみ）で OOM を防止</td></tr>
              <tr><td>ファイルあたりの暗号文フレーミングオーバーヘッド</td><td class="center mono">極小固定（&lt; 150 Bytes）</td><td>1 KB でも 10 GB でも認証ヘッダーとシールの増加は常に 150 Bytes 未満の固定値</td></tr>
              <tr><td>32 MiB デュアルフェーズ耐 TMTO KDF レイテンシ</td><td class="center mono">~146.3 ms（Apple Silicon）</td><td>従来の 16 MiB KDF より 2.3 倍高い解析障壁を保ちつつ快適な操作感を維持</td></tr>
            </tbody>
          </table>
        </div>

        <h3 style="margin-bottom: 14px;">ベンチマーク 2 | 統計的乱数性・雪崩効果・サイドチャネル検証</h3>
        <div class="table-wrap" style="margin-bottom: 36px;">
          <table>
            <thead>
              <tr><th>検証テスト</th><th>実測結果</th><th class="center">判定</th></tr>
            </thead>
            <tbody>
              <tr><td>定数時間鍵スケジュール（2,000 回の平滑数 vs. 半素数計測）</td><td class="mono">1.000&times; – 1.046&times;（理想値：1.00&times;）</td><td class="center"><span class="pill-pass">PASS</span></td></tr>
              <tr><td>極端な退化入力ストレス（全ビット 0 / 全ビット 1）</td><td>シャノンエントロピー <span class="mono">7.9998+ bits/byte</span>（ホワイトノイズ級）、カイ二乗検定合格、漏えい 0</td><td class="center"><span class="pill-pass">PASS</span></td></tr>
              <tr><td>雪崩効果 &amp; ドメイン距離（単一パラメータ反転）</td><td>ハミング距離 <span class="mono">126 – 139 / 256 bits</span>（理想値：128 bits）</td><td class="center"><span class="pill-pass">PASS</span></td></tr>
              <tr><td>関連 IV 非重複テスト（<code>iv + delta</code> vs. <code>counter = delta</code>）</td><td><span class="mono">100 / 100 ペア</span>が完全に独立した鍵ストリームを生成</td><td class="center"><span class="pill-pass">PASS</span></td></tr>
              <tr><td>ハッシュ出力ビット活性度</td><td><span class="mono">256 / 256 bits</span> すべて活性、デッドビット 0、終了時コンテキスト即時消去</td><td class="center"><span class="pill-pass">PASS</span></td></tr>
            </tbody>
          </table>
        </div>

        <h3 style="margin-bottom: 14px;">ベンチマーク 3 | メモリ安全性・内部セキュリティテスト・ネイティブ改ざん防御</h3>
        <div class="table-wrap" style="margin-bottom: 32px;">
          <table>
            <thead>
              <tr><th>テストスイート</th><th>検証対象範囲</th><th class="center">結果</th></tr>
            </thead>
            <tbody>
              <tr>
                <td>Clang ASan + UBSan 演算・コールドスタート回帰試験</td>
                <td>定数時間パス、KDF 雪崩効果、NULL とゼロベクトルの分離、0 バイト境界、コールドスタート初期化順序、メモリ完全ゼロ消去</td>
                <td class="center"><span class="pill-pass">ALL PASS（エラー 0）</span></td>
              </tr>
              <tr>
                <td>内部セキュリティテスト &amp; ファジング</td>
                <td>定数時間モジュラ層・タイミング検証、32 MiB デュアルフェーズ KDF 検査、ヘッダー認証ビット反転試験、数万件の異常・再開ファズケース（完全報告書は NDA 下で法人向け提供）</td>
                <td class="center"><span class="pill-pass">CORE PASS</span></td>
              </tr>
              <tr>
                <td>フォルダコンテナ &amp; トライアル機能試験</td>
                <td>多階層 Unicode フォルダ、隠し／リスクファイル除外、元フォルダ保持／確認削除、重複復元時の自動 <code>(1)</code> 上書き防止、500 MB 上限、10回・30日後の復号専用モード切替（Linux コンテナで検証済み）</td>
                <td class="center"><span class="pill-pass">PASS</span></td>
              </tr>
              <tr>
                <td>3 プラットフォーム・ピュアネイティブ 1-bit 改ざん試験</td>
                <td>パッケージ済み Windows / macOS / Linux 実行ファイルに対し意図的に 1 bit を改変</td>
                <td class="center"><span class="pill-pass">起動時即時ロックアウト</span></td>
              </tr>
              <tr>
                <td>クロスプラットフォーム・バイナリ純度監査</td>
                <td>コンパイラ警告ゼロ、Electron / Chromium / BoringSSL / OpenSSL / AES / SHA / Argon2 一切不使用。macOS Universal、Windows x64（外部 DLL ゼロ）、Linux x64（GTK3 + TUI）、Android（純 SAF・危険権限ゼロ）</td>
                <td class="center"><span class="pill-pass">ALL PASS</span></td>
              </tr>
            </tbody>
          </table>
        </div>

        <div class="card">
          <h3>詳細な技術資料が必要ですか？</h3>
          <p>公開概要資料およびユーザーガイドは正式リリースと併せて公開予定です。完全な内部セキュリティテスト報告書は、法人向けに NDA 締結のうえご提供いたします。</p>
          <div class="grid-2" style="margin-top: 14px;">
            <button class="btn btn-outline" onclick="showToast('公開概要資料は最終調整中です。先行閲覧をご希望の場合はお問い合わせページよりご連絡ください')">アーキテクチャ比較：CB Tec vs. 従来型対称暗号（概要）</button>
            <button class="btn btn-outline" onclick="showToast('公開概要資料は最終調整中です。先行閲覧をご希望の場合はお問い合わせページよりご連絡ください')">補完的ポジショニング：CB Tec &amp; 耐量子格子暗号（概要）</button>
            <a href="guide.html" class="btn btn-outline">JBA256G3 v1.0 / Trial v1.0 図解ユーザーガイド &rarr;</a>
            <a href="contact.html?topic=enterprise" class="btn btn-primary">完全版・内部セキュリティテスト報告書を請求（法人 NDA） &rarr;</a>
          </div>
        </div>
      </div>
    </section>
  `
};

window.LANG_PAGES.ja.demo = {
  title: 'インタラクティブデモ | CB Tec & JBA256G3',
  main: `
    <div class="page-header">
      <div class="container">
        <span class="badge">ダウンロード不要 &middot; ブラウザ内で 100% ローカル動作</span>
        <h1>30 秒で体験する <span>ライブデモ</span></h1>
        <p class="lead">このページの動作はすべてブラウザ内でローカルにシミュレーションされます（ファイルやデータが外部へ送信されることはありません）。デジタル資格情報による封緘、1-bit 改ざん遮断、上書きゼロ復元、一定メモリ処理をご体験ください。</p>
      </div>
    </div>

    <section class="section" style="padding-top: 0;">
      <div class="container" style="display: flex; flex-direction: column; gap: 36px;">
        <div class="card card-accent demo-box">
          <span class="card-num">DEMO 01 | 封緘・改ざん検知・安全復元</span>
          <h3>ロックから改ざん遮断、上書き防止復元までをクリックで体験</h3>
          <div class="grid-2">
            <div style="display:flex; flex-direction:column; gap:14px;">
              <div>
                <strong style="font-size:13px;">1. サンプル対象を選択：</strong>
                <div class="pill-group" id="target-group" style="margin-top:6px;">
                  <button class="pill-opt active" onclick="setTarget(this, '機密契約書.pdf')">機密契約書.pdf</button>
                  <button class="pill-opt" onclick="setTarget(this, 'プロジェクトフォルダ/')">プロジェクトフォルダ/</button>
                </div>
              </div>
              <div>
                <strong style="font-size:13px;">2. 保護方式を選択：</strong>
                <div class="pill-group" id="mode-group" style="margin-top:6px;">
                  <button class="pill-opt active" onclick="setMode(this, 'カスタムデジタル資格情報（写真／動画／ファイル）')">写真／ファイルを資格情報にする</button>
                  <button class="pill-opt" onclick="setMode(this, 'ワンクリック・ローカル端末ロック')">このパソコンにロックする</button>
                  <button class="pill-opt" onclick="setMode(this, 'ファイル専用キー')">ファイル専用キーを設定</button>
                </div>
              </div>
              <div style="display:flex; flex-wrap:wrap; gap:10px; margin-top:4px;">
                <button class="btn btn-primary btn-sm" onclick="runEncryptSim()">&#9654; 暗号化をシミュレート</button>
                <button class="btn btn-outline btn-sm" onclick="runTamperSim()">&#9888;&#xFE0F; 1 bit 改ざんを試す</button>
                <button class="btn btn-outline btn-sm" onclick="runDecryptSim()">同名重複時の安全復元を試す</button>
              </div>
            </div>
            <div style="display:flex; flex-direction:column; gap:10px;">
              <div id="sim-status" class="sim-alert">準備完了 — 左側の「暗号化をシミュレート」をクリックして開始してください</div>
              <div id="sim-log" class="sim-output">操作待機中...<br>コンテナ仕様：極小固定オーバーヘッド（&lt; 150 Bytes）＋手掛かりゼロの均一フレーミング＋256-bit 全ファイル認証シール</div>
            </div>
          </div>
        </div>

        <div class="card demo-box">
          <span class="card-num">DEMO 02 | 大容量ファイルでメモリは膨らまないのか？</span>
          <h3>スライダーを動かしてファイルサイズ別のメモリ消費を比較</h3>
          <p>シミュレーション対象サイズ：<strong id="size-label" style="color:var(--accent);">100 MB</strong></p>
          <input type="range" id="size-slider" min="10" max="20480" value="100" step="10" oninput="updateScaleSim(this.value)">
          <div class="grid-2" style="margin-top:8px;">
            <div>
              <div style="display:flex; justify-content:space-between; font-size:13px;">
                <span><strong>CB Tec / JBA256G3 ピーク RAM</strong>（32 MiB KDF・一定ストリーミング）</span>
                <span class="mono" id="cb-mem">約 33.3 MiB</span>
              </div>
              <div class="bar-track"><div class="bar-fill" style="width:10%; background:var(--accent);"></div></div>
              <p style="margin-top:6px; font-size:12px;">推定所要時間：<strong id="cb-time">約 2.0 秒</strong>（中断再開対応）</p>
            </div>
            <div>
              <div style="display:flex; justify-content:space-between; font-size:13px;">
                <span><strong>従来の非ストリーミングツール</strong>（ファイルサイズに比例して増加）</span>
                <span class="mono" id="trad-mem" style="color:var(--warn);">約 140 MiB</span>
              </div>
              <div class="bar-track"><div class="bar-fill" id="trad-bar" style="width:20%; background:var(--warn);"></div></div>
              <p style="margin-top:6px; font-size:12px;">メモリ不足による強制終了リスク：<strong id="trad-risk">低</strong></p>
            </div>
          </div>
        </div>

        <div class="card demo-box">
          <span class="card-num">DEMO 03 | あなたに最適な構成はどれ？</span>
          <h3>最も近い利用シーンを選択してください</h3>
          <p>以下の選択肢から 1 つクリックしてください：</p>
          <div class="pill-group">
            <button class="pill-opt" onclick="showRec('personal')">個人の写真・契約書・フォルダを完全オフラインで守りたい</button>
            <button class="pill-opt" onclick="showRec('laptop')">出張が多く、ノート PC の盗難やストレージ抜き取りが心配</button>
            <button class="pill-opt" onclick="showRec('web3')">Web3 シードフレーズや秘密鍵のオフライン・コールド保管を作りたい</button>
            <button class="pill-opt" onclick="showRec('b2b')">自社ソフトへの組み込み、AI モデル保護、企業専用認証資格情報を導入したい</button>
          </div>
          <div id="rec-box" class="sim-alert" style="display:none;"></div>
        </div>
      </div>
    </section>
  `
};

window.LANG_PAGES.ja.download = {
  title: 'ダウンロード & 正規性検証 | JBA256G3 Trial v1.0 & JBA256G3-Verify',
  main: `
    <div class="page-header">
      <div class="container">
        <span class="badge">1 MB 未満ピュアネイティブ &amp; 独立した正規性検証</span>
        <h1><span>JBA256G3 Trial v1.0</span> をダウンロードし、ご自身で正規性を検証</h1>
        <p class="lead">左側から 100% ピュアネイティブの無料トライアル版をダウンロードして、すべての保護機能をすぐにお試しいただけます。右側には独立検証ツール <code>JBA256G3-Verify</code> と公式 SHA-256 チェックサムを用意しており、エアギャップ端末上でも 100% の真正性を確認できます。</p>
      </div>
    </div>

    <section class="section" style="padding-top: 0;">
      <div class="container">
        <div class="grid-2">
          <div class="card card-accent">
            <span class="card-num">左側 | 無料トライアルアプリ（100% ピュアネイティブ）</span>
            <h3>JBA256G3 Trial v1.0（Win / macOS / Linux）</h3>
            <p>全保護方式（ファイル専用キー／デジタル資格情報／ローカル端末ロック）およびフォルダコンテナ一括暗号化をすべて解放。既定で元フォルダを保持し、確認後に削除を選択可能。<code>.JBS</code> ダブルクリック復元と重複名の自動 <code>(1)</code> 保存にも対応します。明確な試用ルールは以下の通りです：</p>
            <ul class="clean-list">
              <li>暗号化可能回数：<strong>10 回</strong></li>
              <li>単一ファイル／フォルダの上限サイズ：<strong>500 MB</strong></li>
              <li>試用期間：<strong>30 日間</strong></li>
              <li><strong>復号は永久無料・回数無制限</strong> — データを人質にすることは一切ありません</li>
            </ul>
            <div style="display: flex; flex-direction: column; gap: 10px; margin-top: 22px;">
              <button class="btn btn-primary" onclick="showToast('Windows ポータブル試用版はまもなく公開予定です：JBA256G3_Trial_v1.0.exe')">
                &darr; JBA256G3_Trial_v1.0.exe（Windows 10/11 ポータブル単一ファイル）
              </button>
              <button class="btn btn-outline" onclick="showToast('macOS Universal 試用版はまもなく公開予定です：JBA256G3_Trial_v1.0.dmg')">
                &darr; JBA256G3_Trial_v1.0.dmg（macOS Intel / Apple Silicon）
              </button>
              <button class="btn btn-outline" onclick="showToast('Linux 試用版はまもなく公開予定です：JBA256G3_Trial_v1.0_amd64.deb / x86_64')">
                &darr; JBA256G3_Trial_v1.0_amd64.deb / Linux x86_64 バイナリ
              </button>
              <a href="guide.html" class="btn btn-outline">ステップ別・図解ユーザーガイドを読む &rarr;</a>
            </div>
          </div>

          <div class="card">
            <span class="card-num">右側 | 公式正規性検証ツール（標準 SHA-256）</span>
            <h3>独立検証ツール：JBA256G3-Verify</h3>
            <p><code>JBA256G3</code> 本体は起動のたびに純 JBA-256 による自己検査を実行します。一方、独立ツール <strong>JBA256G3-Verify</strong> は OS 標準の <strong>SHA-256</strong> のみを使用（独自の JBA コードを一切含まない構造）しており、ダウンロードしたバイナリの正規性をワンクリックで独立検証できます。</p>
            <div style="display: flex; flex-direction: column; gap: 10px; margin-top: 22px;">
              <button class="btn btn-outline" onclick="showToast('Windows 版検証ツールはまもなく公開予定です：JBA256G3-Verify.exe')">
                JBA256G3-Verify.exe（Windows x64 ポータブル単一ファイル）
              </button>
              <button class="btn btn-outline" onclick="showToast('macOS 版検証ツールはまもなく公開予定です：JBA256G3-Verify_macOS.dmg')">
                JBA256G3-Verify_macOS.dmg（macOS Universal）
              </button>
              <button class="btn btn-outline" onclick="showToast('Linux 版検証ツールはまもなく公開予定です：JBA256G3-Verify_linux_x86_64')">
                JBA256G3-Verify_linux_x86_64（Linux x64 バイナリ）
              </button>
              <button class="btn btn-outline" onclick="showToast('公式 SHA-256 チェックサム一覧は正式リリースと同時公開予定です')">
                SHA256SUMS_JBA256G3_Trial_v1.0.txt / JBA256G3_v1.0.txt
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="section" id="verify-vt" style="padding-top: 0;">
      <div class="container">
        <div class="card card-accent">
          <span class="card-num">独立検証 | VIRUSTOTAL &amp; 公式 SHA-256</span>
          <h3>実行前にフィンガープリントと独立コード解析を検証（Windows トライアル版）</h3>
          <p style="margin-bottom: 14px;">当社の説明を鵜呑みにする必要はありません。以下はパッケージ済み <code>JBA256G3_Trial_v1.0.exe</code> ビルドの公式 SHA-256 フィンガープリントと VirusTotal 公開レポートです（<code>JBA256G3-Verify</code>、macOS、Linux 各ビルドのハッシュとレポートも公開に合わせて順次追加します）：</p>
          <div class="vt-meta-pills">
            <span class="vt-pill">JBA256G3_Trial_v1.0.exe</span>
            <span class="vt-pill">Windows x64 ピュアネイティブ単一ファイル</span>
            <span class="vt-pill">356.50 KB</span>
            <span class="vt-pill ok">&#x2713; VirusTotal Code Insights：通信ゼロ &middot; 悪意ある挙動なし</span>
          </div>
          <div class="vt-hash-box">
            <div>
              <span class="vt-hash-label">公式 SHA-256 フィンガープリント</span>
              <span class="vt-hash-code">99ec1972de2af79215e4768cbe7a882b678d577a4a301051689674b3c1a836c5</span>
            </div>
            <button class="btn btn-outline btn-sm" onclick="copyText('99ec1972de2af79215e4768cbe7a882b678d577a4a301051689674b3c1a836c5', 'JBA256G3_Trial_v1.0.exe の公式 SHA-256 フィンガープリントをコピーしました')">SHA-256 をコピー</button>
          </div>
          <div class="vt-insights-box">
            <strong style="font-size: 13.5px; color: var(--accent);">VirusTotal Code Insights — 独立バイナリ解析判定：</strong>
            <p class="vt-insights-quote">&ldquo;The analyzed executable is a legitimate offline desktop file and folder encryption utility ('JBA256G3 Pure Native Storage Shield' by CBTec)... without exhibiting malicious behavior, network communication, or unauthorized background encryption.&rdquo;</p>
            <p style="font-size: 13px; margin: 0;">第三者の静的バイナリ解析により、<strong>正規のオフラインファイル／フォルダ暗号化ユーティリティ</strong>であり、<strong>悪意ある挙動ゼロ・ネットワーク通信ゼロ・無断のバックグラウンド暗号化ゼロ</strong>であることが独立して確認されています。</p>
          </div>
          <div style="display:flex; flex-wrap:wrap; align-items:center; gap:12px;">
            <a href="https://www.virustotal.com/gui/file/99ec1972de2af79215e4768cbe7a882b678d577a4a301051689674b3c1a836c5" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm">VirusTotal 公開レポートを見る &#8599;</a>
            <span style="font-size: 12.5px; color: var(--text-muted);">注記：暗号化と安全消去を兼ね備えた未署名のピュアネイティブバイナリは、一部エンジンで散発的なヒューリスティック誤検知が発生することがあります。上記の SHA-256 と Code Insights をご確認ください。現在も各セキュリティベンダーへの誤検知解除・許可リスト申請を継続しています。</span>
          </div>
        </div>
      </div>
    </section>

    <section class="section" id="smartscreen-guide" style="padding-top: 0;">
      <div class="container">
        <div class="card">
          <span class="card-num">初回起動ガイド | 未署名バイナリのシステム通知</span>
          <h3>初回起動時に Windows で青い画面が表示される理由と、安全に続行する手順</h3>
          <p style="margin-bottom: 18px;">当社は独立系の研究開発チームであり、高額な商用コード署名証明書はまだ購入していません（<a href="donate.html" style="color:var(--accent); font-weight:700;">研究開発を支援する</a>ページのマイルストーンとして掲載中です）。Windows SmartScreen は新しく公開された未署名実行ファイルに対して既定で青い確認画面を表示します。<strong>これは未署名の独立開発ビルドであることを示す通知であり、ウイルス警告ではありません</strong>。</p>
          <div class="ss-grid">
            <div class="ss-window" aria-label="Windows SmartScreen 青い確認画面の操作手順図">
              <div class="ss-title">Windows によって PC が保護されました</div>
              <div class="ss-body">Microsoft Defender SmartScreen は認識されないアプリの起動を停止しました。このアプリを実行すると、PC が危険にさらされる可能性があります。</div>
              <div class="ss-step-wrap">
                <span class="ss-badge">1</span>
                <span class="ss-more-link">詳細情報</span>
              </div>
              <div class="ss-meta">
                <div><strong>アプリ:</strong> JBA256G3_Trial_v1.0.exe</div>
                <div><strong>発行元:</strong> 不明な発行元（未署名の独立開発ビルド）</div>
              </div>
              <div class="ss-actions">
                <span class="ss-step-wrap">
                  <span class="ss-badge">2</span>
                  <span class="ss-btn-run">実行</span>
                </span>
                <span class="ss-btn-cancel">実行しない</span>
              </div>
            </div>
            <div>
              <ul class="guide-legend" style="margin-bottom: 14px;">
                <li><span class="guide-num">0</span><div><strong>盲目的に信頼せず、まず検証：</strong>上記の公式 <code>SHA-256</code> を照合し、VirusTotal の <code>Code Insights</code> レポートを確認してバイナリが改変されていないことを確かめます。</div></li>
                <li><span class="guide-num">1</span><div><strong>左側の「詳細情報」をクリック：</strong>ファイル名、発行元の表示、および下部の起動ボタンが表示されます。</div></li>
                <li><span class="guide-num">2</span><div><strong>「実行」をクリックして起動：</strong>この操作は初回のみ必要です。次回以降はこの画面は表示されず即座に起動します。</div></li>
              </ul>
              <div class="guide-callout tip"><strong>macOS 向けの補足（公開予定の <code>.dmg</code> ビルド）：</strong>macOS で「開発元を確認できないため開けません」と表示された場合は、アプリを右クリックして<strong>開く</strong>を選ぶか、<strong>システム設定 &rarr; プライバシーとセキュリティ &rarr; このまま開く</strong>から許可してください。</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  `
};

window.LANG_PAGES.ja.api = {
  title: 'ネイティブ SDK & API 統合 | CB Tec & JBA256G3 v1.0',
  main: `
    <div class="page-header">
      <div class="container">
        <span class="badge">企業向けネイティブ SDK &amp; 静的／動的ライブラリ統合</span>
        <h1><span>JBA256G3 v1.0</span> を自社製品へ直接組み込む</h1>
        <p class="lead">ネイティブ暗号コア全体が <code>135 KB</code> 未満に収まり、Electron・OpenSSL・外部暗号ライブラリへの依存はゼロ。クロスプラットフォームのクリーンなネイティブライブラリおよび CLI ツールとして提供するため、終わりのない CVE 緊急パッチ対応から解放され、迅速に製品化できます。</p>
      </div>
    </div>

    <section class="section" style="padding-top: 0;">
      <div class="container">
        <div class="grid-3" style="margin-bottom: 36px;">
          <div class="card">
            <span class="card-num">クロスプラットフォーム極小コア</span>
            <h3>静的・動的リンクの容易な統合</h3>
            <p>macOS、Windows x64（外部 DLL ゼロ）、Linux x64、Android NDK、iOS に対応。コアサイズは <span class="mono">135 KB</span> 未満、ピークメモリは <span class="mono">約 33.3 MiB</span> で一定（32 MiB KDF ピーク・一定ストリーミング処理）です。</p>
          </div>
          <div class="card card-accent">
            <span class="card-num">大容量対応 &middot; 書き込み前検証</span>
            <h3>ストリーミングコンテナ &amp; 中断再開ジョブ</h3>
            <p>小さな設定ファイルから数十 GB 規模の AI モデルやバックアップまで、固定 <span class="mono">&lt; 150 Bytes</span> の極小オーバーヘッドで処理。2 パスの全ファイル認証シール検証により、1 bit でも改ざんされていれば 0 バイト出力で停止します。</p>
          </div>
          <div class="card">
            <span class="card-num">専用ドメイン &amp; 偽造防止資格情報</span>
            <h3>企業別カスタムビルド &amp; 送信元証明</h3>
            <p>企業ごとに専用の独立暗号ドメインと外部から偽造不可能な送信元認証資格情報をコンパイル。ソースコードを公開することなく、組織間の暗号文を完全に隔離します。</p>
          </div>
        </div>

        <div class="card" style="margin-bottom: 24px;">
          <span class="card-num">知財保護 &middot; ソースコードおよび関数シグネチャ非公開</span>
          <h3>法人システム統合のシンプルな 3 ステップ</h3>
          <p style="margin-bottom: 18px;">独自知財を保護するため、SDK ヘッダーやソースコード断片は一般公開していません。開発チームにとって最短の導入フローは以下の通りです：</p>
          <div class="grid-3">
            <div class="card" style="box-shadow:none; background:#f8fafc;">
              <span class="card-num">STEP 01</span>
              <h3>要件と対象プラットフォームの確認</h3>
              <p>対象プラットフォーム（Windows / macOS / Linux / Android / iOS）、単一ファイル／フォルダストリーミングの用途、企業専用の送信元認証資格情報の要否をお知らせください。</p>
            </div>
            <div class="card" style="box-shadow:none; background:#f8fafc;">
              <span class="card-num">STEP 02</span>
              <h3>NDA 締結 &amp; 実機 PoC パッケージ提供</h3>
              <p>相互 NDA のもと、詳細なインターフェース仕様書、完全版・内部セキュリティテスト報告書、および自社環境でベンチマーク可能な評価用ネイティブ SDK パッケージをご提供します。</p>
            </div>
            <div class="card" style="box-shadow:none; background:#f8fafc;">
              <span class="card-num">STEP 03</span>
              <h3>企業専用ドメイン版の納品</h3>
              <p>ベンチマークと受入検証の完了後、貴社専用の独立暗号ドメインでビルドした本番用パッケージをコンパイルして納品いたします。</p>
            </div>
          </div>
          <div style="display:flex; flex-wrap:wrap; gap:12px; margin-top:22px;">
            <a href="contact.html?topic=enterprise" class="btn btn-primary">NDA 仕様書・SDK PoC 評価を申し込む &rarr;</a>
            <a href="technology.html" class="btn btn-outline">公開ベンチマークと 6 つの柱を見る</a>
          </div>
        </div>
      </div>
    </section>
  `
};

window.LANG_PAGES.ja.advisories = {
  title: 'セキュリティ勧告・最新脅威動向 | CB Tec',
  main: `
    <div class="page-header">
      <div class="container">
        <span class="badge">SECURITY ADVISORIES</span>
        <h1><span>セキュリティ勧告</span>：現場でいま何が起きているのか？</h1>
        <p class="lead">CISA・NIST などの公式勧告や、実際に発生している総当たり攻撃・暗号ライブラリ脆弱性の動向を継続的に追跡し、ローカルファイルをどう守るべきかを分かりやすく整理しています。</p>
      </div>
    </div>

    <section class="section" style="padding-top: 0;">
      <div class="container">
        <div class="grid-2">
          <div class="card card-accent">
            <span class="card-num">CISA 警告 | 今盗み、将来復号する（HNDL）</span>
            <h3>攻撃者は身代金要求だけでなく、バックアップを丸ごと窃取する</h3>
            <p>CISA は、攻撃者が無暗号または脆弱にロックされたバックアップを今のうちに持ち出し、将来の計算能力向上を待って解読する脅威を繰り返し警告しています。</p>
            <ul class="clean-list">
              <li><strong>CB Tec のアプローチ</strong>：<code>JBA256G3</code> の 256-bit オフライン暗号でフォルダごと封緘し、すべてのファイル名・階層構造をクラウドに一切触れさせず秘匿します。</li>
            </ul>
          </div>

          <div class="card">
            <span class="card-num">NIST 指針 | 長期保管データの対策は今すぐ着手すべき</span>
            <h3>何年も保管する機密データの移行を先送りできない</h3>
            <p>NIST は官民双方に対し、特に長期保存が求められる研究開発・法務・医療・金融アーカイブについて、レガシー暗号からの早期移行を強く促しています。</p>
            <ul class="clean-list">
              <li><strong>CB Tec のアプローチ</strong>：ネットワーク通信は NIST 格子暗号規格（FIPS 203/204/205）に任せ、ローカルディスクとコールドバックアップは 256-bit 鍵とフルエントロピー資格情報で保護します。</li>
            </ul>
          </div>

          <div class="card">
            <span class="card-num">計算能力の急伸 | GPU 解析速度の加速</span>
            <h3>人間が暗記できる単独パスワードだけでは、もはや不十分</h3>
            <p>マルチ GPU によるオフライン解析リグは弱いパスワードを驚異的な速度で総当たり試行するため、従来の ZIP 暗号や軽量ハッシュは数分で破られる恐れがあります。</p>
            <ul class="clean-list">
              <li><strong>CB Tec のアプローチ</strong>：従来の 16 MiB 設計比で 2.3 倍の障壁を持つ <strong>32 MiB デュアルフェーズ・メモリハード KDF ウォール</strong>に、カスタムデジタル資格情報・専用キー・ローカル端末ロックを組み合わせられます。</li>
            </ul>
          </div>

          <div class="card">
            <span class="card-num">サプライチェーン | 単一ライブラリ依存のモノカルチャーリスク</span>
            <h3>オープンソース暗号の 1 件の CVE が数百万アプリへ波及</h3>
            <p>広く共有されているオープンソース暗号パッケージや肥大化したブラウザシェル製アプリでは高深刻度 CVE が繰り返され、IT 部門は終わりのない緊急パッチ対応に追われています。</p>
            <ul class="clean-list">
              <li><strong>CB Tec のアプローチ</strong>：1 MB 未満でゼロから設計した 100% ピュアネイティブコア。Electron・Chromium・OpenSSL・BoringSSL への依存はゼロです。</li>
            </ul>
          </div>
        </div>
      </div>
    </section>

    <section class="section">
      <div class="container">
        <h2 class="section-title">米国政府機関の最新公式勧告（NIST / NSA / CISA）</h2>
        <p class="section-desc">当社の主張を鵜呑みにする必要はありません。以下の公式一次情報を新しい順にご確認ください。</p>
        <div class="table-wrap">
          <table>
            <thead>
              <tr>
                <th>機関 / 識別子</th>
                <th>日付</th>
                <th>勧告タイトル &amp; 要約</th>
                <th class="center">公式ソース</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>NIST</strong><br><span class="mono">移行タイムライン更新</span></td>
                <td>2026-12-30</td>
                <td><strong>Accelerated Cryptographic Algorithm Transition Timeline</strong><br>NIST は従来の公開鍵暗号の廃止スケジュールを大幅に前倒ししました。384 ビット未満の楕円曲線（広く使われている P-256 や Ed25519 を含む）は即時非推奨となり、2027年12月31日以降は新規保護での使用が禁止されます。また RSA および P-384/P-521 も 2028年12月31日以降の非推奨へと繰り上げられました。</td>
                <td class="center"><a href="https://www.nist.gov/pqc" target="_blank" rel="noopener noreferrer" class="btn btn-outline btn-sm">NIST公式を見る &#8599;</a></td>
              </tr>
              <tr>
                <td><strong>ODNI / ONCD / NSA / CISA / NIST</strong><br><span class="mono">米国政府共同声明</span></td>
                <td>2026-12-30</td>
                <td><strong>USG Follow-Up Joint Statement on Post-Quantum Cryptography</strong><br>米国 5 大インテリジェンス・サイバーセキュリティ機関が連携して続報声明を発出。DSA、非推奨 Diffie-Hellman 群、ペアリングベース暗号の即時対策を求めるとともに、P-256/Ed25519 の移行と暗号アジリティ（Crypto-Agility）の優先を強調しました。</td>
                <td class="center"><a href="https://www.nsa.gov/Press-Room/Press-Releases-Statements/" target="_blank" rel="noopener noreferrer" class="btn btn-outline btn-sm">NSA公式を見る &#8599;</a></td>
              </tr>
              <tr>
                <td><strong>CISA</strong><br><span class="mono">CISA Alert</span></td>
                <td>2026-12-15<br><span class="mono" style="font-size:11px; color:var(--text-muted);">初報：11/30</span></td>
                <td><strong>Defending Against Malicious Use of Agentic Offensive Frameworks</strong><br>CISA は、攻撃者が AI 駆動の自律型攻撃フレームワーク（AOF）を悪用し、脆弱性公開から自動侵入・データ窃取までの時間窓をわずか数分へ圧縮していると警告。事前にローカルファイルを暗号化しておくことが極めて重要な最終防衛線になると指摘しています。</td>
                <td class="center"><a href="https://www.cisa.gov/news-events/alerts/2026/11/30/defending-against-malicious-use-agentic-offensive-frameworks" target="_blank" rel="noopener noreferrer" class="btn btn-outline btn-sm">CISA公式を見る &#8599;</a></td>
              </tr>
              <tr>
                <td><strong>ONCD / NSA / CISA</strong><br><span class="mono">共同声明</span></td>
                <td>2026-12-02</td>
                <td><strong>Joint Statement on Recent Advances in Cryptographic and Cybersecurity Capabilities</strong><br>暗号解析およびセキュリティ分野における先端 AI 研究の急速な進展を受け、ONCD・NSA・CISA は各組織に対し、暗号モダナイゼーションを遠い数年先の計画ではなく直近の最優先課題として取り組むよう呼びかけました。</td>
                <td class="center"><a href="https://www.nsa.gov/Press-Room/Press-Releases-Statements/" target="_blank" rel="noopener noreferrer" class="btn btn-outline btn-sm">NSA公式を見る &#8599;</a></td>
              </tr>
              <tr>
                <td><strong>CISA KEV</strong><br><span class="mono">CVE-2026-123158</span></td>
                <td>2026-11-09<br><span class="mono" style="font-size:11px; color:var(--text-muted);">12月 KEV 急増</span></td>
                <td><strong>OpenSSH Authentication Bypass ("SSHole") &amp; Late-2026 KEV Surge</strong><br>CISA は実環境で悪用中の OpenSSH 認証バイパス脆弱性を KEV カタログへ追加。続いて 12 月には Cisco・F5・VMware・Microsoft 各製品で悪用脆弱性が急増し、単一スタックのサプライチェーン集中リスクが改めて浮き彫りになりました。</td>
                <td class="center"><a href="https://www.cisa.gov/known-exploited-vulnerabilities-catalog" target="_blank" rel="noopener noreferrer" class="btn btn-outline btn-sm">KEV一覧を見る &#8599;</a></td>
              </tr>
              <tr>
                <td><strong>CISA</strong><br><span class="mono">AA26-293A</span></td>
                <td>2026-10-20</td>
                <td><strong>#StopRansomware: SafePay Ransomware</strong><br>国際共同勧告により、SafePay が世界 600 以上の組織に被害を与えていると警告。露出した VPN 認証情報を悪用し、シャドウコピーの停止、NAS バックアップの初期化、二重恐喝を実行する手口が報告されています。</td>
                <td class="center"><a href="https://www.cisa.gov/stopransomware" target="_blank" rel="noopener noreferrer" class="btn btn-outline btn-sm">CISA公式を見る &#8599;</a></td>
              </tr>
              <tr>
                <td><strong>NIST</strong><br><span class="mono">NISTIR 8547</span></td>
                <td>2026-10</td>
                <td><strong>Transition to Post-Quantum Cryptography Standards</strong><br>従来の RSA・ECDSA などの公開鍵アルゴリズムを段階的に廃止する NIST の基礎ロードマップ（その後 2026年12月30日にさらに前倒しされました）。</td>
                <td class="center"><a href="https://www.nist.gov/pqc" target="_blank" rel="noopener noreferrer" class="btn btn-outline btn-sm">NIST公式を見る &#8599;</a></td>
              </tr>
              <tr>
                <td><strong>CISA</strong><br><span class="mono">AA26-222A</span></td>
                <td>2026-08-10</td>
                <td><strong>#StopRansomware: Gunra Ransomware</strong><br>重要インフラを標的とする二重恐喝型ランサムウェアへの勧告。CISA はオフラインかつ改変不能な独立バックアップの維持を明確に推奨しています。</td>
                <td class="center"><a href="https://www.cisa.gov/stopransomware" target="_blank" rel="noopener noreferrer" class="btn btn-outline btn-sm">CISA公式を見る &#8599;</a></td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </section>
  `
};

window.LANG_PAGES.ja.roadmap = {
  title: 'ロードマップ & 開発予定製品 | CB Tec',
  main: `
    <div class="page-header">
      <div class="container">
        <span class="badge">今後の開発計画</span>
        <h1><span>ロードマップ</span> &amp; 次期製品プレビュー</h1>
        <p class="lead">中核となるピュアネイティブ暗号エンジンが完成した現在、チームは用途特化型のオフラインワークフローへ展開を進めています。以下は現在開発中の製品および法人向け機能であり、厳格な内部セキュリティテストを経て順次リリース予定です。</p>
      </div>
    </div>

    <section class="section" style="padding-top: 0;">
      <div class="container">
        <div class="grid-2">
          <div class="card card-accent">
            <span class="card-num">フラッグシップ展開 | 多言語 &amp; モバイル拡張</span>
            <h3>JBA256G3（多言語対応 &amp; モバイル拡張）</h3>
            <p>フラッグシップのファイル／フォルダ暗号化エンジンを 7 言語自動検出およびモバイルネイティブアプリ（危険権限ゼロの Android 純 SAF 版・ネイティブ iOS 版）へ拡張し、シームレスなオフライン <code>.JBS</code> 互換を実現します。<a href="g3.html" style="color:var(--accent); font-weight:700;">JBA256G3 の詳細を見る &rarr;</a></p>
          </div>
          <div class="card card-accent">
            <span class="card-num">独立製品 | Web3 コールドバックアップ</span>
            <h3>Avalon ColdKey（オフライン・シードフレーズ＆秘密鍵保管）</h3>
            <p>Web3 シードフレーズや中核秘密鍵のために専用設計されたエアギャップ保管庫。デジタル資格情報とローカル端末ロックを組み合わせ、長期保管と信頼できる相手への安全な引き継ぎを両立します。<a href="avalon.html" style="color:var(--accent); font-weight:700;">Avalon ColdKey の詳細を見る &rarr;</a></p>
          </div>
          <div class="card">
            <span class="card-num">企画中 | 一元型オフラインアーカイブ</span>
            <h3>CB Tec Vault（長期オフライン金庫）</h3>
            <p>個人やチームが身分証明書類、会計記録、高機密資産を 1 つの整理されたオフライン保管庫で長期管理できるよう設計された専用アーカイブ金庫です。</p>
          </div>
          <div class="card">
            <span class="card-num">法人ロードマップ | 偽造防止認証</span>
            <h3>企業向け偽造防止資格情報 &amp; 送信元真正性検証</h3>
            <p>単なるファイル改変検知にとどまる公開ハッシュを超え、対象ファイルが 100% 自社の専用サーバーから発行されたものであり外部で偽造不可能であることを証明する企業専用の認証資格情報です。<a href="enterprise.html" style="color:var(--accent); font-weight:700;">法人向けソリューションを見る &rarr;</a></p>
          </div>
        </div>
      </div>
    </section>
  `
};

window.LANG_PAGES.ja.enterprise = {
  title: '法人ソリューション & 導入評価 | CB Tec',
  main: `
    <div class="page-header">
      <div class="container">
        <span class="badge">法人導入・B2B ネイティブ SDK &amp; 偽造防止認証資格情報</span>
        <h1>経営層・IT・調達部門のための <span>法人導入評価</span></h1>
        <p class="lead">2026〜2027年の世界的な暗号アップグレード潮流（<strong>NIST FIPS 203/204/205</strong>、<strong>NSA CNSA 2.0 2027年1月要件</strong>、<strong>EU DORA / NIS2</strong>、<strong>CIRG の暗号多様性指針</strong>）の中で、CB Tec は既存のファイアウォール、フルディスク暗号化、クラウド基盤の置き換えを強いることなく、1 MB 未満の軽量構成でオフライン大容量ファイル保護・ログイン後ファイル隔離・偽造防止送信元認証のラストワンマイルを補完します。</p>
      </div>
    </div>

    <section class="section" style="padding-top: 0;">
      <div class="container">
        <h2 class="section-title">CB Tec が即座に解決する 4 つの運用課題</h2>
        <p class="section-desc">多くの組織が BitLocker や FileVault だけで十分だと考えがちですが、フルディスク暗号化が有効なのは PC の電源が切れている間だけです。<strong>ログイン後は、インフォスティーラー型マルウェア、誤アップロード、USB 複製によってファイルが平文のまま読み取られてしまいます。</strong></p>
        <div class="grid-4" style="margin-bottom: 36px;">
          <div class="card">
            <span class="card-num">価値 01 | フルディスク暗号化の盲点を解消</span>
            <h3>ログイン中でもファイル単位で隔離保護</h3>
            <p>稼働中の端末上でも、設計図・価格表・AI モデル重みを個別に封緘。デジタル資格情報とローカル端末ロックにより、社外へ複製されたファイルは一切復号できません。</p>
          </div>
          <div class="card">
            <span class="card-num">価値 02 | CVE 緊急パッチ作業をゼロに</span>
            <h3>オープンソース暗号ライブラリの保守負担を解消</h3>
            <p>OpenSSL・BoringSSL・liboqs・Electron への依存がゼロ。外部ライブラリの脆弱性対応で開発ロードマップが度々中断されるリスクを防ぎます。</p>
          </div>
          <div class="card">
            <span class="card-num">価値 03 | クラウド課金ゼロ &middot; エアギャップ対応</span>
            <h3>オフライン工場と越境ファイル受渡に最適</h3>
            <p>ユーザー課金型クラウド VDR も鍵預託リスクも不要。7 言語（EN/ZH/JA/ES/FR/DE/RU）を自動検出し、ネットワークを完全に遮断した環境でも同一に動作します。</p>
          </div>
          <div class="card card-accent">
            <span class="card-num">価値 04 | 専用ドメイン隔離 &amp; 真正性証明</span>
            <h3>1 社 1 専用ドメイン + 送信元証明</h3>
            <p>135 KB 未満のネイティブ SDK コアにより、企業ごとの独立暗号隔離と、正規の自社ホストから発行されたことを証明する <strong>偽造不可能な送信元認証資格情報</strong>を実現します。</p>
          </div>
        </div>

        <h2 class="section-title">業界別 6 つの導入プレイブック</h2>
        <p class="section-desc">研究開発知財、M&amp;A 案件授受、数十 GB 規模のゲノムデータから、金融の二層アーカイブ、エアギャップ拠点、Web3 コールドカストディまで幅広く対応します。</p>
        <div class="grid-2" style="margin-bottom: 36px;">
          <div class="card">
            <span class="card-num">PLAYBOOK 01 | ハイテク・半導体・AI・ゲーム開発知財</span>
            <h3>モデル重み・設計データ・未公開アセットを保護</h3>
            <p>AI モデル重み（<code>.safetensors</code> / <code>.gguf</code>）、チップ設計データ、未公開ゲームアセットをログイン後インフォスティーラーや圧縮ファイル名露出から防衛。ディレクトリ階層ごと秘匿でき、<code>&lt; 135 KB</code> の専用ドメイン版ネイティブ SDK を社内ツールへ直接組み込むことも可能です。</p>
          </div>
          <div class="card card-accent">
            <span class="card-num">PLAYBOOK 02 | 法務・会計・M&amp;A・アドバイザリー</span>
            <h3>クラウド VDR を代替し、相手先復号コストをゼロに</h3>
            <p>高機密の M&amp;A や訴訟資料では第三者クラウド VDR へのアップロードが禁じられるケースが少なくありません。アドバイザー側が <code>JBA256G3 v1.0</code> でフォルダ一括封緘すれば、<strong>社外クライアントは課金もインストールも不要</strong>。<span class="mono">356.5 KB</span> の 7 言語対応 <code>JBA256G3 Trial v1.0</code> だけで <strong>永久無料・回数無制限に復号</strong>でき、ダブルクリック復元と自動 <code>(1)</code> 上書き防止にも対応します。</p>
          </div>
          <div class="card">
            <span class="card-num">PLAYBOOK 03 | 医療・バイオテック・ゲノム解析</span>
            <h3>数十 GB 級・長期秘匿オフライン受け渡し</h3>
            <p>ゲノムシーケンス（FASTQ）、医用画像（DICOM）、臨床試験アーカイブは 10〜500 GB に達し <strong>30〜50 年間の秘匿保持</strong>が求められ、クラウド KMS の届かないオフライン搬送も一般的です。<code>JBA256G3 v1.0</code> は Win / macOS / Linux / Android でネイティブ動作し、一定 <span class="mono">約 33.3 MiB</span> RAM、段階的進捗表示、中断再開処理を備えます。</p>
          </div>
          <div class="card">
            <span class="card-num">PLAYBOOK 04 | 銀行・金融・保険</span>
            <h3>コンプライアンス基盤と両立する二層式暗号多様性</h3>
            <p>既存の FIPS 140-3 HSM、ハイブリッド PKI（ECDSA + ML-DSA）、Cloud KMS を補完する形で、中核モデル・経営／法務文書・オフライン監査アーカイブ・送信元証明文書を独立した JBA-256 第 2 層で包みます。規制準拠を維持しつつ <strong>単一アルゴリズム集中リスクを大幅に分散</strong>できます。</p>
          </div>
          <div class="card">
            <span class="card-num">PLAYBOOK 05 | 官公庁・重要インフラ・エアギャップ拠点</span>
            <h3>分離媒体および現場携行 PC への二層防御</h3>
            <p>公的コンプライアンス規格や分離ネットワークに加え、通信モジュールゼロ、1 MB 未満の軽量性、7 言語対応、起動時 1-bit 改ざんロックアウト、オフライン SHA-256 検証を現場 PC・可搬媒体・取引先納品物へ提供します。</p>
          </div>
          <div class="card card-accent">
            <span class="card-num">PLAYBOOK 06 | Web3 カストディ &amp; 富裕層資産管理</span>
            <h3>Avalon ColdKey：紙・金属プレート露出の時代を終わらせる</h3>
            <p>平文の紙や金属プレートのシードフレーズは、一瞬の覗き見や撮影で永久に危険にさらされます。独立製品 <a href="avalon.html" style="color:var(--accent); font-weight:700;">Avalon ColdKey</a> は、オフライン BIP-39 ランダム仮想キーボード（キーロガー対策）、改ざん防止コールドカプセル、安全な承継フローに加え、公開テストシード内蔵の <code>Avalon ColdKey Trial</code> による無料リハーサルを提供します。</p>
          </div>
        </div>

        <h2 class="section-title">調達比較：CB Tec vs. 主要 5 つの法人セキュリティカテゴリ</h2>
        <p class="section-desc">最小限の導入コストでオフライン・ファイル単位の空白を埋め、既存スタックをどのように補完できるか比較してください。</p>
        <div class="table-wrap" style="margin-bottom: 36px;">
          <table>
            <thead>
              <tr>
                <th>評価項目</th>
                <th class="center">エンタープライズ HSM / Cloud KMS<br>(Thales / AWS / Azure)</th>
                <th class="center">ネットワーク PQC 規格<br>(NIST ML-KEM / ML-DSA)</th>
                <th class="center">OS フルディスク暗号化<br>(BitLocker / FileVault)</th>
                <th class="center">オープンソースツール<br>(VeraCrypt / 7-Zip)</th>
                <th class="center">クラウド DRM / VDR<br>(Purview / Box / VDR)</th>
                <th class="center col-highlight">CB Tec / JBA256G3 v1.0</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>主な適用領域</td>
                <td class="center">サーバー鍵預託・API 署名</td>
                <td class="center">通信ハンドシェイク・PKI</td>
                <td class="center">電源オフ時の端末盗難対策</td>
                <td class="center">ローカル仮想ディスク／圧縮</td>
                <td class="center">クラウド上のファイル ACL</td>
                <td class="center col-highlight">クロスプラットフォーム静的ファイル・フォルダ・コールド保管</td>
              </tr>
              <tr>
                <td>完全エアギャップ対応</td>
                <td class="center">&#x274C; 通信／DC 依存</td>
                <td class="center">&#x26A0;&#xFE0F; 通信・署名向け</td>
                <td class="center">&#x2705; ローカル</td>
                <td class="center">&#x2705; ローカル</td>
                <td class="center">&#x274C; オンライン認証必須</td>
                <td class="center col-highlight">&#x2705; 100% 純オフライン、通信モジュールなし</td>
              </tr>
              <tr>
                <td>導入コスト &amp; フットプリント</td>
                <td class="center">高（専用機器／月額費）</td>
                <td class="center">PKI / TLS / FW 全面刷新</td>
                <td class="center">OS 標準搭載</td>
                <td class="center">中（数十 MB / ドライバ）</td>
                <td class="center">高（ユーザー単位継続課金）</td>
                <td class="center col-highlight">極小（ポータブル 339 KB / SDK &lt; 135 KB）</td>
              </tr>
              <tr>
                <td>ログイン中ファイルの防御（窃取・漏えい対策）</td>
                <td class="center">&#x26A0;&#xFE0F; エンドポイント ACL 依存</td>
                <td class="center">&#x274C; 通信経路のみ</td>
                <td class="center">&#x274C; ログイン後は平文</td>
                <td class="center">&#x2705; アンマウント中のみ</td>
                <td class="center">&#x26A0;&#xFE0F; クラウドアカウント依存</td>
                <td class="center col-highlight">&#x2705; ファイル単位隔離 + デジタル資格情報 + 端末ロック</td>
              </tr>
              <tr>
                <td>オープンソース暗号ライブラリ CVE 影響</td>
                <td class="center">&#x26A0;&#xFE0F; ベンダー FW パッチ依存</td>
                <td class="center">&#x26A0;&#xFE0F; OpenSSL / liboqs 依存が多い</td>
                <td class="center">&#x26A0;&#xFE0F; 単一 OS スタック</td>
                <td class="center">&#x26A0;&#xFE0F; 公開標準パッケージ</td>
                <td class="center">&#x26A0;&#xFE0F; クラウド基盤依存</td>
                <td class="center col-highlight">&#x2705; 外部暗号ライブラリ一切不使用</td>
              </tr>
              <tr>
                <td>暗号多様性（非単一アルゴリズム）</td>
                <td class="center">&#x274C; 単一標準規格</td>
                <td class="center">&#x26A0;&#xFE0F; 構造化格子暗号の進化途上</td>
                <td class="center">&#x274C; 単一 AES 規格</td>
                <td class="center">&#x274C; 単一公開規格</td>
                <td class="center">&#x274C; 単一公開規格</td>
                <td class="center col-highlight">&#x2705; 256-bit 純対称 + 企業専用ドメイン</td>
              </tr>
              <tr>
                <td>ファイルデジタル資格情報 &amp; 偽造防止送信元証明</td>
                <td class="center">&#x274C; なし</td>
                <td class="center">&#x274C; なし</td>
                <td class="center">&#x274C; TPM / PIN のみ</td>
                <td class="center">&#x26A0;&#xFE0F; 操作が煩雑</td>
                <td class="center">&#x274C; なし</td>
                <td class="center col-highlight">&#x2705; 任意ファイルの 256-bit 資格情報化 + 専用送信元証明</td>
              </tr>
              <tr>
                <td>書き込み前検証による改ざん保護</td>
                <td class="center">&#x2705; あり（実装依存）</td>
                <td class="center">&#x2705; あり</td>
                <td class="center">&#x26A0;&#xFE0F; セクタ単位</td>
                <td class="center">&#x274C; 7-Zip は破損出力の恐れ</td>
                <td class="center">&#x2705; あり</td>
                <td class="center col-highlight">&#x2705; 2 パス EtM シール、改ざん時 0 バイト</td>
              </tr>
              <tr>
                <td>法人セキュリティ基盤での位置付け</td>
                <td class="center">基幹鍵管理・署名基盤</td>
                <td class="center">通信準拠レイヤー</td>
                <td class="center">端末ディスク基盤層</td>
                <td class="center">ローカル補助ツール</td>
                <td class="center">オンライン共有 ACL</td>
                <td class="center col-highlight"><strong>既存基盤を補完し、オフラインの最終防衛線を封緘</strong></td>
              </tr>
            </tbody>
          </table>
        </div>

        <h2 class="section-title">透明性の高い 3 ステップ法人導入プロセス</h2>
        <p class="section-desc">事前の長期契約ロックインは一切不要です。まず自社ハードウェア上で実性能を確認したうえで、ライセンスや専用ドメイン構築をご相談いただけます。</p>
        <div class="grid-3" style="margin-bottom: 26px;">
          <div class="card">
            <span class="card-num">STEP 01 | 無料エアギャップ試用</span>
            <h3>LAN ケーブルを抜いて 3 分で実機テスト</h3>
            <p><a href="download.html" style="color:var(--accent); font-weight:700;">JBA256G3 Trial v1.0</a> と公式検証ツールをダウンロードし、自社プロジェクトフォルダや大容量ファイルでの処理速度・上書き防止復元を完全無料で検証できます。</p>
          </div>
          <div class="card">
            <span class="card-num">STEP 02 | NDA 技術審査 &amp; SDK PoC</span>
            <h3>内部セキュリティテスト報告書 &amp; SDK PoC を確認</h3>
            <p>相互 NDA 締結後、完全版・内部セキュリティテスト報告書、ピュアネイティブ SDK 評価パッケージ、技術仕様書をお渡しし、社内技術レビューを支援します。</p>
          </div>
          <div class="card card-accent">
            <span class="card-num">STEP 03 | 企業専用ドメイン納品</span>
            <h3>貴社専用ビルド &amp; 偽造防止検証ツールの展開</h3>
            <p>対象プラットフォーム（Win / macOS / Linux / Android NDK / iOS）に合わせて独立した企業専用ドメイン版と送信元検証ツールをコンパイルし、即座に展開可能な形で納品します。</p>
          </div>
        </div>
        <div style="display:flex; flex-wrap:wrap; gap:12px;">
          <a href="contact.html?topic=enterprise" class="btn btn-primary">法人導入・NDA 報告書のお問い合わせ &rarr;</a>
          <a href="api.html" class="btn btn-outline">ネイティブ SDK / API 統合を見る</a>
          <a href="faq.html" class="btn btn-outline">よくある質問（FAQ）を読む</a>
        </div>
      </div>
    </section>
  `
};

window.LANG_PAGES.ja.faq = {
  title: 'よくある質問（FAQ） | CB Tec',
  main: `
    <div class="page-header">
      <div class="container">
        <span class="badge">FREQUENTLY ASKED QUESTIONS</span>
        <h1><span>FAQ</span>：よくある疑問への率直な回答</h1>
        <p class="lead">曖昧な表現は一切なし。鍵の紛失、フォルダの安全性、デジタル資格情報、オフライン検証、不具合や改善要望の報告方法まで明確にお答えします。</p>
      </div>
    </div>

    <section class="section" style="padding-top: 0;">
      <div class="container">
        <div class="grid-2" style="margin-bottom: 32px;">
          <div class="card">
            <span class="card-num">Q1 | 鍵の紛失 &amp; 端末ロック</span>
            <h3>パスワードやデジタル資格情報を紛失した場合、あるいは PC を買い替えた場合、復旧できますか？</h3>
            <p><strong>いいえ、一切復旧できません。</strong>CB Tec はバックドア一切なし・クラウド鍵預託ゼロを厳格に貫いており、マスター復旧鍵も保持していません。パスワードとデジタル資格情報ファイルは必ずオフラインでバックアップし、ローカル端末ロックを有効にしている場合は、<strong>ハードウェアを交換する前に必ず復号してください</strong>。</p>
          </div>

          <div class="card">
            <span class="card-num">Q2 | フォルダ保護 &amp; 上書き防止</span>
            <h3>フォルダの暗号化や復号で、既存ファイルが誤って削除・上書きされることはありませんか？</h3>
            <p><strong>自動で削除・上書きすることは決してありません。</strong>フォルダ暗号化は既定で元のディレクトリをそのまま保持し、検証成功後に確認のうえで削除するかどうかを選べます（復号後の元 <code>.JBS</code> ファイルの扱いも同様です）。復元時に同名ファイルやフォルダが存在する場合は自動的に <code>ProjectFolder (1)</code> のように別名保存され、既存データを上書きしません。また、隠しファイル・シンボリックリンク・システムリスクファイルは事前スキャン結果を表示したうえで自動スキップされます。</p>
          </div>

          <div class="card card-accent">
            <span class="card-num">Q3 | デジタル資格情報</span>
            <h3>「デジタル資格情報」とは何ですか？写真と動画で強度は変わりますか？</h3>
            <p>覚えにくい記号パスワードの代わりに、ご自身だけが知っている写真・家族動画クリップ・書類などを認証キーとして指定できる仕組みです。<strong>どのファイルを選んでもまったく同一の 256-bit フルエントロピー鍵素材へ変換されるため強度が低下することは一切なく</strong>、暗号文ヘッダーにも手掛かりは一切残りません。</p>
          </div>

          <div class="card">
            <span class="card-num">Q4 | 100% オフラインの実証</span>
            <h3>CB Tec が外部通信やファイル送信を行わないことを、自分で確認できますか？</h3>
            <p>1 MB 未満のピュアネイティブバイナリにはネットワーク機能やテレメトリモジュールが一切含まれていません。<strong>LAN ケーブルを抜き、Wi-Fi をオフにした完全エアギャップ環境</strong>でも、暗号化・復号・<code>JBA256G3-Verify</code> による正規性検証まで全機能をそのまま実行できます。</p>
          </div>

          <div class="card">
            <span class="card-num">Q5 | 2 種類の検証の役割分担</span>
            <h3>なぜ公開パッケージ検証には標準 SHA-256 を使い、内部処理は純 JBA-256 なのですか？</h3>
            <p>それぞれの目的に最適だからです。<strong>外部ダウンロード検証</strong>では誰もが OS 標準コマンドや <code>JBA256G3-Verify</code> で正規パッケージを確認できるよう標準 SHA-256 を採用し、<strong>内部暗号化と起動時自己検査</strong>は外部ライブラリ依存を断ち独自設計を守るため 100% 純 JBA で完結させています。</p>
          </div>

          <div class="card">
            <span class="card-num">Q6 | ご要望 &amp; セキュリティ報告</span>
            <h3>機能リクエストや不具合報告、セキュリティ検証結果を伝えるにはどうすればよいですか？</h3>
            <p>率直なフィードバックや実機検証を歓迎しています。使い勝手の改善提案、不具合報告、法人導入のご相談、セキュリティテスト結果のご連絡は、<a href="contact.html" style="color:var(--accent); font-weight:700;">お問い合わせ</a>ページから該当カテゴリを選んでご連絡ください。</p>
          </div>

          <div class="card card-accent">
            <span class="card-num">Q7 | 未署名バイナリの青い警告画面</span>
            <h3>初回実行時に Windows で青い「Windows によって PC が保護されました」画面が出ますが、マルウェアですか？</h3>
            <p><strong>いいえ、マルウェアではありません。</strong>当社は独立系の研究開発チームであり、商用の Microsoft コード署名証明書をまだ購入していないため（研究開発支援のマイルストーンとして掲載中）、Windows SmartScreen は新しく公開された未署名バイナリに対して既定でこの通知を表示します。まず<a href="download.html#verify-vt" style="color:var(--accent); font-weight:700;">公式 SHA-256 フィンガープリント</a>を照合したうえで、初回のみ <strong>詳細情報 &rarr; 実行</strong> をクリックして起動してください。</p>
          </div>

          <div class="card">
            <span class="card-num">Q8 | VIRUSTOTAL &amp; ヒューリスティック誤検知</span>
            <h3>なぜ未署名の暗号化バイナリは散発的なヒューリスティック誤検知を起こすことがあるのですか？安全性はどう確認できますか？</h3>
            <p>暗号化ルーチンと安全ファイル消去機能を併せ持つ超軽量の未署名ピュアネイティブバイナリは、一部の AI／ヒューリスティックエンジンで散発的な誤検知を引き起こすことがあります。<a href="download.html#verify-vt" style="color:var(--accent); font-weight:700;">ダウンロード &amp; 正規性検証</a>ページでは正確な <code>SHA-256</code> と VirusTotal の公開レポートリンクを掲載しており、VirusTotal 自身の <strong>Code Insights</strong> 静的解析によって<strong>ネットワーク通信ゼロ・悪意ある挙動ゼロ</strong>の正規オフライン暗号化ツールであることが確認されています。同時に、各セキュリティベンダーへの許可リスト申請も進めています。</p>
          </div>
        </div>

        <div class="card card-accent">
          <h3>まだ疑問が残っていますか？チームへ直接ご相談いただけます</h3>
          <p style="margin-bottom: 16px;">製品のご利用相談、法人向けカスタム導入、不具合やセキュリティ検証結果のご報告など、目的別の専用窓口をご用意しています。</p>
          <div style="display:flex; flex-wrap:wrap; gap:12px;">
            <a href="guide.html" class="btn btn-primary">図解ユーザーガイドを読む &rarr;</a>
            <a href="contact.html" class="btn btn-outline">お問い合わせページへ</a>
            <a href="contact.html?topic=security" class="btn btn-outline">不具合・セキュリティ検証を報告する</a>
          </div>
        </div>
      </div>
    </section>
  `
};

window.LANG_PAGES.ja.contact = {
  title: 'お問い合わせ | CB Tec',
  main: `
    <div class="page-header">
      <div class="container">
        <span class="badge">CONTACT US | 目的別お問い合わせ窓口</span>
        <h1><span>お問い合わせ</span>：法人導入・ご要望・セキュリティ報告</h1>
        <p class="lead">該当するトピックを以下から選択すると、当社チーム宛て（<code>support@cerbertec.com</code>）の適切な件名・事前確認チェックリスト・そのままコピーできる本文テンプレートが表示されます。</p>
      </div>
    </div>

    <section class="section" style="padding-top: 0;">
      <div class="container">
        <h2 class="section-title">1. お問い合わせ種別を選択</h2>
        <p class="section-desc">下のカテゴリをクリックすると、対応するチェックリストとメールテンプレートが読み込まれます。</p>

        <div class="topic-grid" id="topic-grid">
          <button class="topic-btn active" data-topic="enterprise" onclick="selectTopic('enterprise')">
            <strong>法人導入・カスタムソリューション</strong>
            <span>JBA256G3 フルエディション、ネイティブ SDK、企業専用ドメイン＆偽造防止資格情報、NDA 内部セキュリティテスト報告書</span>
          </button>
          <button class="topic-btn" data-topic="support" onclick="selectTopic('support')">
            <strong>製品のご質問・フィードバック</strong>
            <span>使い方のサポート、機能リクエスト、Avalon ColdKey に関するご質問、一般的なご意見</span>
          </button>
          <button class="topic-btn" data-topic="security" onclick="selectTopic('security')">
            <strong>不具合報告・セキュリティ情報提供</strong>
            <span>ソフトの不具合、動作異常、または保護機構の検証結果を発見された場合は開発チームへ直接ご連絡ください</span>
          </button>
          <button class="topic-btn" data-topic="other" onclick="selectTopic('other')">
            <strong>協業・取材・その他のお問い合わせ</strong>
            <span>メディア取材、販売・導入パートナーシップ、コミュニティ連携、研究開発支援など</span>
          </button>
        </div>

        <div class="card card-accent" id="contact-panel">
          <span class="card-num" id="panel-tag">選択中：法人導入・カスタムソリューション</span>
          <h3 id="panel-title">法人展開・ネイティブ SDK・偽造防止認証資格情報</h3>
          <p id="panel-desc" style="margin-bottom: 12px;">オフライン暗号化、ネイティブ SDK 組み込み、または企業専用ドメインの偽造防止検証をご検討中ですか？NDA 締結後の内部セキュリティテスト報告書や PoC パッケージをご請求いただけます。</p>
          <ul class="clean-list" id="panel-checklist"></ul>

          <div style="display:flex; flex-wrap:wrap; gap:12px; margin-top: 22px;">
            <a id="mailto-btn" href="mailto:support@cerbertec.com" class="btn btn-primary">メールアプリを開く</a>
            <button class="btn btn-outline" onclick="copyText('support@cerbertec.com', 'メールアドレスをコピーしました：support@cerbertec.com')">メールアドレスをコピー（support@cerbertec.com）</button>
            <button class="btn btn-outline" onclick="copyCurrentTemplate()">メッセージテンプレートをコピー</button>
          </div>
        </div>

        <div class="grid-3" style="margin-top: 28px;">
          <div class="card">
            <span class="card-num">すぐ分かる疑問集</span>
            <h3>まずは FAQ を確認</h3>
            <p style="margin-bottom: 14px;">鍵紛失時の扱い、フォルダの上書き防止、デジタル資格情報の強度、オフライン確認方法などをまとめています。</p>
            <a href="faq.html" class="btn btn-outline btn-sm">FAQ を見る &rarr;</a>
          </div>
          <div class="card">
            <span class="card-num">導入検討資料</span>
            <h3>カテゴリ比較 &amp; 導入モデル</h3>
            <p style="margin-bottom: 14px;">5 カテゴリ比較表、6 業界の導入プレイブック、3 ステップ法人導入フローをご確認いただけます。</p>
            <a href="enterprise.html" class="btn btn-outline btn-sm">法人向けページへ &rarr;</a>
          </div>
          <div class="card">
            <span class="card-num">独立研究開発を応援</span>
            <h3>純オフライン・プライバシーを支援</h3>
            <p style="margin-bottom: 14px;">Ko-fi を通じて J Will Team のマルチプラットフォーム開発と継続的なセキュリティ検証をご支援いただけます。</p>
            <a href="donate.html" class="btn btn-outline btn-sm">研究開発を支援する &rarr;</a>
          </div>
        </div>
      </div>
    </section>
  `
};

window.LANG_PAGES.ja.donate = {
  title: '研究開発を支援する | CB Tec の独立オフラインセキュリティを応援',
  main: `
    <div class="page-header">
      <div class="container">
        <span class="badge">独立オフラインセキュリティ研究開発へのご支援</span>
        <h1>私たちの理念に共感いただけたら、<span>独立研究開発をぜひご支援ください</span></h1>
        <p class="lead">J Will Team は大企業資本・広告・ユーザー追跡に一切頼らない独立系サイバーセキュリティ研究開発チームです。いただいたご支援は、<strong>JBA256G3</strong> の改良、<strong>Avalon ColdKey</strong> の開発、クロスプラットフォームのネイティブビルド維持、および内部セキュリティテストへ直接充当されます。</p>
        <div style="margin-top: 20px;">
          <a href="https://ko-fi.com/cerbertec" target="_blank" rel="noopener noreferrer" class="btn btn-primary">
            Ko-fi で直接支援する（ko-fi.com/cerbertec） &#8599;
          </a>
        </div>
      </div>
    </div>

    <section class="section" style="padding-top: 0;">
      <div class="container">
        <div class="grid-4">
          <div class="card">
            <span class="card-num">コーヒーを 1 杯差し入れ</span>
            <h3>US$ 5</h3>
            <p>開発メンバーへコーヒーを 1 杯。1 MB 未満のネイティブツールの細かな磨き上げを後押しします。</p>
            <a href="https://ko-fi.com/cerbertec" target="_blank" rel="noopener noreferrer" class="btn btn-outline" style="width:100%; margin-top:16px;">Ko-fi で支援する &#8599;</a>
          </div>
          <div class="card card-accent">
            <span class="card-num">研究開発を加速 &#9733;</span>
            <h3>US$ 50</h3>
            <p>Windows・macOS・Linux 各ネイティブビルド環境、検証実機、コード署名コストの維持に役立ちます。</p>
            <a href="https://ko-fi.com/cerbertec" target="_blank" rel="noopener noreferrer" class="btn btn-primary" style="width:100%; margin-top:16px;">Ko-fi で支援する &#8599;</a>
          </div>
          <div class="card">
            <span class="card-num">徹底検証サポーター</span>
            <h3>US$ 100</h3>
            <p>継続的なサイドチャネル検証、大規模ファジング、内部セキュリティテストスイートの運用を直接支えます。</p>
            <a href="https://ko-fi.com/cerbertec" target="_blank" rel="noopener noreferrer" class="btn btn-outline" style="width:100%; margin-top:16px;">Ko-fi で支援する &#8599;</a>
          </div>
          <div class="card">
            <span class="card-num">自由金額</span>
            <h3>任意のご支援</h3>
            <p>金額の大小にかかわらず大きな励みになります。完全オフライン・バックドアゼロのプライバシー技術に価値を感じていただける皆様のご支援に心より感謝いたします。</p>
            <a href="https://ko-fi.com/cerbertec" target="_blank" rel="noopener noreferrer" class="btn btn-outline" style="width:100%; margin-top:16px;">Ko-fi で金額を指定 &#8599;</a>
          </div>
        </div>
      </div>
    </section>
  `
};

window.LANG_PAGES.ja.guide = {
  title: 'JBA256G3 図解ユーザーガイド | CB Tec',
  main: `
    <div class="page-header">
      <div class="container">
        <span class="badge">JBA256G3 v1.0 公式図解ユーザーガイド | 2026-12-31 更新</span>
        <h1><span>JBA256G3</span> ステップ別・図解ユーザーガイド</h1>
        <p class="lead">正規パッケージ検証、サインイン、ウィンドウのスムーズな拡大縮小、ファイル／フォルダ暗号化、デジタル資格情報、ローカル端末ロックの注意事項、改ざん防御付き復号復元まで順を追って解説します。</p>
      </div>
    </div>

    <section class="section" style="padding-top: 0;">
      <div class="container">
        <div class="guide-layout">
          <nav class="guide-toc" aria-label="ガイド目次">
            <h3>目次</h3>
            <a href="#overview">エディション概要 &amp; 試用ルール</a>
            <a href="#step01">Step 1 | 正規パッケージの検証</a>
            <a href="#step02">Step 2 | 起動とサインイン</a>
            <a href="#step03">Step 3 | メイン画面と拡大縮小</a>
            <a href="#step04">Step 4 | ファイル／フォルダ選択</a>
            <a href="#step05">Step 5 | 鍵・資格情報・端末ロック</a>
            <a href="#step06">Step 6 | 端末ロック確認警告</a>
            <a href="#step07">Step 7 | 進捗表示と封緘完了</a>
            <a href="#step08">Step 8 | 元フォルダの保持／削除</a>
            <a href="#step09">Step 9 | 復号と改ざん防御</a>
            <a href="#guide-faq">トラブルシューティング FAQ</a>
            <button class="btn btn-primary btn-sm" style="width:100%; margin-top:12px;" onclick="window.print()">印刷 / PDF 保存</button>
          </nav>

          <div class="guide-main">
            <section id="overview" class="card">
              <h2>エディション概要 &amp; 試用ルール</h2>
              <p style="margin-bottom: 14px;">JBA256G3 は 100% ピュアネイティブのオフラインファイル保護ツールです（ポータブル即時起動、通信ゼロ、テレメトリゼロ、バックドアゼロ）。ご利用開始前にエディションの違いをご確認ください：</p>
              <div class="table-wrap" style="margin-bottom: 16px;">
                <table>
                  <thead>
                    <tr>
                      <th>エディション</th>
                      <th>主な対象</th>
                      <th>暗号化回数 &amp; サイズ上限</th>
                      <th>利用期間</th>
                      <th>復号復元</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td><strong>JBA256G3 v1.0（製品版）</strong></td>
                      <td>個人常用・法人業務全般</td>
                      <td>無制限</td>
                      <td>買い切り永久ライセンス</td>
                      <td>永久無制限</td>
                    </tr>
                    <tr>
                      <td><strong>JBA256G3 Trial v1.0</strong></td>
                      <td>評価試用・受信者側の復号</td>
                      <td>最大 <strong>10 回</strong>暗号化 | 単一ファイル／フォルダ <strong>500 MB</strong> まで</td>
                      <td><strong>30 日間</strong>試用</td>
                      <td><strong>試用期限後も永久無料・無制限</strong></td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <div class="guide-callout tip"><strong>ヒント：</strong>Windows（ポータブル <code>.exe</code>）、macOS（Universal <code>.dmg</code>）、Linux（<code>.deb</code>／単体バイナリ）のネイティブ版を提供しています。下のスクリーンショット内の赤い番号マーカーが、各手順の説明番号と対応しています。</div>
            </section>

            <section id="step01" class="card">
              <div class="step-head">
                <span class="step-pill">Step 1</span>
                <h2>ダウンロードした正規パッケージの検証（JBA256G3-Verify）</h2>
              </div>
              <p style="margin-bottom: 12px;">ダウンロード後、まずは独立したオフライン検証ツール（<code>JBA256G3-Verify</code>）を実行し、ファイルが破損・改ざんされていない正規版であることを確認します。</p>
              <figure class="guide-shot">
                <img src="guide_imgs/step_01.webp" alt="JBA256G3-Verify 正規パッケージ検証画面" loading="lazy">
              </figure>
              <ul class="guide-legend">
                <li><span class="guide-num">1</span><div><strong>ダウンロード済みバイナリを選択：</strong>同一フォルダ内の実行ファイルを自動検出するほか、右側のボタンから任意の <code>.exe</code>・<code>.dmg</code>・<code>.deb</code> ファイルを手動指定できます。</div></li>
                <li><span class="guide-num">2</span><div><strong>緑色の「正規性検証完了」カードを確認：</strong>緑色のチェック表示が出れば完全性確認済みです。赤い警告が表示された場合は直ちにファイルを削除し、公式配布元から再ダウンロードしてください。</div></li>
                <li><span class="guide-num">3</span><div><strong>任意の手動 SHA256SUMS 照合：</strong>表示された SHA-256 フィンガープリントを公式の <code>SHA256SUMS_*.txt</code> と目視照合することもできます。</div></li>
              </ul>
              <div class="guide-callout tip"><strong>ヒント：</strong><code>JBA256G3-Verify</code> は OS 標準の SHA-256 を使ってネイティブに動作するため、インストール不要かつ完全オフラインで検証できます。</div>
            </section>

            <section id="step02" class="card">
              <div class="step-head">
                <span class="step-pill">Step 2</span>
                <h2>起動・利用規約への同意とサインイン</h2>
              </div>
              <p style="margin-bottom: 12px;">ダブルクリックで起動します（初回起動時はライセンスおよび免責事項が表示されるため、「同意する」をクリックしてサインイン画面へ進みます）。</p>
              <div class="guide-callout tip" style="margin-bottom: 14px;"><strong>青い「Windows によって PC が保護されました」画面が表示されましたか？</strong>独立開発ビルドには商用コード署名証明書がまだ付与されていないため、Windows は既定でこの SmartScreen 通知を表示します（ウイルスではありません）。公式 <code>SHA-256</code> を照合したうえで、初回のみ <strong>詳細情報 &rarr; 実行</strong> をクリックして起動してください。詳しくは <a href="download.html#smartscreen-guide" style="color:#065f46; font-weight:700; text-decoration:underline;">ダウンロード &amp; 正規性検証の図解ガイド &rarr;</a> をご覧ください。</div>
              <figure class="guide-shot">
                <img src="guide_imgs/step_02.webp" alt="JBA256G3 サインインダイアログ" loading="lazy">
              </figure>
              <ul class="guide-legend">
                <li><span class="guide-num">1</span><div><strong>アカウント名（4〜64 文字、大文字・小文字を区別）：</strong>お好みの識別名を入力します。クラウドサーバーにもローカルのアカウントデータベースにも一切保存されません。</div></li>
                <li><span class="guide-num">2</span><div><strong>パスワード（8〜128 文字、大文字・小文字を区別）：</strong>英大文字・小文字・数字・記号を組み合わせた 8 文字以上を推奨します。</div></li>
                <li><span class="guide-num">3</span><div><strong>パスワード表示切替：</strong>入力ミスや Caps Lock の押し間違いを防ぐため一時的に文字を確認できます。</div></li>
                <li><span class="guide-num">4</span><div><strong>重要な注意事項：</strong>両項目とも大文字・小文字が厳密に区別されます。入力情報は RAM 内のみに保持され、アプリ終了時に自動でゼロ消去されます。</div></li>
                <li><span class="guide-num">5</span><div><strong>サインイン確定：</strong>メイン画面に入った後も、右上のアカウントバッジをクリックしていつでもプロファイルを切り替えられます。</div></li>
              </ul>
              <div class="guide-callout warn"><strong>セキュリティ注意：</strong>「パスワードを忘れた場合」のリセット機能やクラウド復旧は存在しません。サインイン情報とデジタル資格情報ファイルは必ず安全なオフライン環境へバックアップしてください。</div>
            </section>

            <section id="step03" class="card">
              <div class="step-head">
                <span class="step-pill">Step 3</span>
                <h2>メイン画面の構成とスムーズな拡大縮小</h2>
              </div>
              <p style="margin-bottom: 12px;">サインイン後、すっきりとしたシングルビュー画面が表示されます。Windows・macOS・Linux のいずれでもウィンドウ枠をドラッグまたは最大化すると、文字とボタンが比率を保って滑らかに拡大縮小されます。</p>
              <figure class="guide-shot">
                <img src="guide_imgs/step_03.webp" alt="JBA256G3 メイン画面概要とスケーリングガイド" loading="lazy">
              </figure>
              <ul class="guide-legend">
                <li><span class="guide-num">1</span><div><strong>アカウント切替：</strong>現在使用中のセッション名（例：<code>demo_user</code>）を表示。クリックで切り替えられます。</div></li>
                <li><span class="guide-num">2</span><div><strong>トライアル残量バー（Trial 版のみ）：</strong>残りの暗号化回数・残日数・サイズ上限（<strong>10/10 回 &middot; 30 日間 &middot; 500 MB</strong>）を表示します。</div></li>
                <li><span class="guide-num">3</span><div><strong>暗号化／復号モード切替：</strong>ファイルをドロップすると自動判定されますが、手動で切り替えることもできます。</div></li>
                <li><span class="guide-num">4</span><div><strong>ドロップ領域 &amp; ファイル参照ボタン：</strong>ファイルやフォルダを直接ドラッグ＆ドロップするか、参照ボタンから選択します。</div></li>
                <li><span class="guide-num">5</span><div><strong>実行ボタン：</strong>有効な対象ファイルがキューに入ると強調表示されます。</div></li>
                <li><span class="guide-num">6</span><div><strong>バージョン情報 &amp; 技術情報：</strong>バージョン詳細とライセンス条項を確認できます。</div></li>
              </ul>
              <div class="guide-callout tip"><strong>高解像度（HiDPI）ヒント：</strong>文字を大きく見たい場合はウィンドウを広げるか最大化してください。DPI の異なるマルチモニター環境でも、メイン画面・ポップアップともに鮮明にスケーリングされます。</div>
            </section>

            <section id="step04" class="card">
              <div class="step-head">
                <span class="step-pill">Step 4</span>
                <h2>暗号化するファイルまたはフォルダを選択</h2>
              </div>
              <p style="margin-bottom: 12px;">1 回の実行につき単体ファイル最大 5 個、またはフォルダ丸ごと 1 つを単一の <code>.JBS</code> コンテナへ封緘できます。通常ファイル・フォルダ・<code>.JBS</code> ファイルを同時に混在させないでください。</p>
              <figure class="guide-shot">
                <img src="guide_imgs/step_04.webp" alt="選択済みファイルおよびフォルダモードのプレビュー" loading="lazy">
              </figure>
              <ul class="guide-legend">
                <li><span class="guide-num">1</span><div><strong>ファイル／フォルダを選択（またはドラッグ＆ドロップ）：</strong>ファイルは <code>[FILE]</code>、フォルダは <code>[DIR]</code> として事前スキャン結果（例：28 files | 18.6 MB）付きで一覧表示され、隠しファイル・シンボリックリンク・システムリスクファイルは自動でスキップされます。</div></li>
                <li><span class="guide-num">2</span><div><strong>キューをクリア：</strong>誤って選択した場合もいつでも一覧をリセットできます。</div></li>
                <li><span class="guide-num">3</span><div><strong>暗号化を開始：</strong>メインの実行ボタンをクリックし、ファイル保護方式の設定画面へ進みます。</div></li>
              </ul>
              <div class="guide-callout tip"><strong>ワンポイント：</strong>単一ファイル暗号化では検証成功後に元ファイルを 3 パス安全消去します。フォルダ暗号化ではユーザーが削除を確定するまで元のフォルダをそのまま保持します。</div>
            </section>

            <section id="step05" class="card">
              <div class="step-head">
                <span class="step-pill">Step 5</span>
                <h2>ファイル専用キー・デジタル資格情報・端末ロックを設定</h2>
              </div>
              <p style="margin-bottom: 12px;">「ファイル専用キー」「デジタル資格情報ファイル」「ローカル端末ロック」から少なくとも 1 つを選択します（用途に応じて組み合わせも可能です）。</p>
              <figure class="guide-shot">
                <img src="guide_imgs/step_05.webp" alt="ファイルパスワード・デジタル資格情報・端末ロック設定ダイアログ" loading="lazy">
              </figure>
              <ul class="guide-legend">
                <li><span class="guide-num">1</span><div><strong>ファイル専用パスワード（8〜128 文字）：</strong>確認のため 2 回入力します。ここに文字を入力すると、誤設定を防ぐため下の資格情報ファイル選択欄は自動的に無効化されます。</div></li>
                <li><span class="guide-num">2</span><div><strong>またはデジタル資格情報ファイルを選択：</strong>パスワード欄を空のままにし、任意の個人写真・動画・書類を 256-bit デジタル資格情報として指定します。復号時は変更されていない全く同じファイルを選択してください。</div></li>
                <li><span class="guide-num">3</span><div><strong>任意のローカル端末ロック：</strong>このパソコン本体でのみ復号できるように制限します（Step 6 の警告参照）。</div></li>
                <li><span class="guide-num">4</span><div><strong>確定して実行：</strong>即座に暗号化処理を開始します。</div></li>
              </ul>
              <div class="guide-callout warn"><strong>重要：</strong>デジタル資格情報に選んだファイルは必ず別のオフライン媒体へバックアップし、1 バイトも変更しないでください（JPEG の再保存や書類の編集を行うと復号できなくなります）。</div>
            </section>

            <section id="step06" class="card">
              <div class="step-head">
                <span class="step-pill">Step 6</span>
                <h2>ローカル端末ロックの確認警告（オプション）</h2>
              </div>
              <p style="margin-bottom: 12px;">この安全確認ダイアログは、「ローカル端末ロック」にチェックを入れた場合のみ表示されます。</p>
              <figure class="guide-shot">
                <img src="guide_imgs/step_06.webp" alt="ローカル端末ロック確認警告ダイアログ" loading="lazy">
              </figure>
              <ul class="guide-legend">
                <li><span class="guide-num">1</span><div><strong>初期選択は「いいえ (N)」：</strong>誤操作による端末ロックを防ぐため「いいえ」が既定選択されています。このハードウェアのみに復号を限定したい場合のみ「はい (Y)」をクリックしてください。</div></li>
              </ul>
              <div class="guide-callout warn"><strong>必読：</strong>PC の買い替え、マザーボード交換、OS のクリーン再インストールを行う前には、必ず元の端末上で端末ロック済みのすべての <code>.JBS</code> ファイルを復号しておいてください。ハードウェア構成が変わると永久に復号できなくなります。</div>
            </section>

            <section id="step07" class="card">
              <div class="step-head">
                <span class="step-pill">Step 7</span>
                <h2>処理進捗の確認と封緘完了</h2>
              </div>
              <p style="margin-bottom: 12px;">実行中は二重起動を防ぐためボタンが一時的にロックされます。大容量ファイル（数百 MB 以上）では最初に「ファイル解析中...」フェーズが走りますが、正常な事前チェックでありフリーズではありません。</p>
              <figure class="guide-shot">
                <img src="guide_imgs/step_07.webp" alt="暗号化処理中および完了画面" loading="lazy">
              </figure>
              <ul class="guide-legend">
                <li><span class="guide-num">1</span><div><strong>段階的ステータス &amp; 進捗バー：</strong>解析 &rarr; 暗号化 &rarr; 安全クリーンアップの順に進みます。完了前にウィンドウを強制終了しないでください。</div></li>
                <li><span class="guide-num">2</span><div><strong>緑色の 100.0% シール確定表示：</strong>暗号化と JBA-256 改ざん防止認証シールの生成が完了し、<code>.JBS</code> ファイルが出力されたことを示します。</div></li>
                <li><span class="guide-num">3</span><div><strong>保存先を開く：</strong>新しく作成された <code>.JBS</code> ファイルを選択した状態でエクスプローラー／Finder を直接開きます。</div></li>
              </ul>
              <div class="guide-callout tip"><strong>SSD 安全消去に関する補足：</strong>単一ファイルモードでは元ファイルを 3 回上書きした後に削除します。SSD のウェアレベリング特性上、フラッシュブロックに一時的な痕跡が残る可能性があるため、最高機密環境ではフルディスク暗号化（BitLocker / FileVault）との併用を推奨します。</div>
            </section>

            <section id="step08" class="card">
              <div class="step-head">
                <span class="step-pill">Step 8</span>
                <h2>封緘後の元フォルダを保持するか削除するか選択</h2>
              </div>
              <p style="margin-bottom: 12px;">フォルダ暗号化では対象ファイルを 1 つの <code>.JBS</code> アーカイブへ封緘した後も元フォルダを自動削除せず、封緘完了後に確認ダイアログを表示します。</p>
              <figure class="guide-shot">
                <img src="guide_imgs/step_08.webp" alt="元フォルダの保持または削除を確認するダイアログ" loading="lazy">
              </figure>
              <ul class="guide-legend">
                <li><span class="guide-num">1</span><div><strong>初期選択は「元フォルダを保持」：</strong>初回利用や重要データの場合は、まず出力された <code>.JBS</code> コンテナをテスト復号して中身が正しく復元できることを確認するまで元フォルダを残しておくことをお勧めします。</div></li>
              </ul>
              <div class="guide-callout tip"><strong>復号時も同じ安全設計：</strong>フォルダを復号した際も、元の <code>.JBS</code> アーカイブを保持するか削除するかを同様に確認します。</div>
            </section>

            <section id="step09" class="card">
              <div class="step-head">
                <span class="step-pill">Step 9</span>
                <h2>復号復元と検証失敗時の保護動作</h2>
              </div>
              <p style="margin-bottom: 12px;">任意の <code>.JBS</code> ファイルを直接ダブルクリック（またはメイン画面へドラッグ＆ドロップ）し、暗号化時と完全に一致する認証情報を指定して復元します。</p>
              <figure class="guide-shot">
                <img src="guide_imgs/step_09.webp" alt="復号成功画面と検証失敗時の保護警告" loading="lazy">
              </figure>
              <ul class="guide-legend">
                <li><span class="guide-num">1</span><div><strong>復号成功（緑色 100.0%）：</strong>ファイル全体の認証シール検証に合格して初めて出力ファイルが書き込まれます。同名の項目がすでに存在する場合は <code>(1)</code> などの連番を付けて自動保存されるため、誤って上書きされることはありません。</div></li>
                <li><span class="guide-num">2</span><div><strong>保存先を開く：</strong>復元されたファイルまたはフォルダをすぐに表示します。</div></li>
                <li><span class="guide-num">3</span><div><strong>失敗時保護（赤色アラート）：</strong>認証情報の不一致、端末ロックのハードウェア不一致、あるいはファイル改ざんを検知した場合、ディスクへ平文一時ファイルを 1 バイトも書き出さずに即座に中断します。連続 1,000 回の失敗に達すると厳重警告の確認ロックが作動します。</div></li>
              </ul>
              <div class="guide-callout warn"><strong>注意：</strong>端末ロックされたファイルを PC-A から PC-B へ移動して復号しようとすると、平文を一切出力せずに検証失敗となります。これは想定通りの正常な保護動作です。</div>
            </section>

            <section id="guide-faq" class="card">
              <h2>運用トラブルシューティング（FAQ）</h2>
              <div class="guide-faq-item">
                <h3>Q1：macOS の初回起動時に「開発元を確認できないため開けません」と表示されたら？</h3>
                <p>まず <code>JBA256G3-Verify</code> で正規性を検証したうえで、「システム設定」&rarr;「プライバシーとセキュリティ」を開き、下へスクロールして「このまま開く」をクリックしてください（初回のみの操作です）。</p>
              </div>
              <div class="guide-faq-item">
                <h3>Q2：Windows で青い SmartScreen「Windows によって PC が保護されました」と表示されたら？</h3>
                <p>商用コード署名証明書の発行手続き期間中は、先に <code>JBA256G3-Verify</code> で SHA-256 フィンガープリントを検証したうえで、「詳細情報 &rarr; 実行」をクリックしてください。</p>
              </div>
              <div class="guide-faq-item">
                <h3>Q3：一部の小規模ウイルス対策エンジンが誤検知した場合は？</h3>
                <p>主要なエンタープライズセキュリティエンジン（CrowdStrike、BitDefender、TrendMicro、Avast、AVG、Avira、Trellix、Trapmine 等）ではクリーンと判定されています。未署名のピュアネイティブ暗号化ツールは一部のヒューリスティック判定で誤検知されることがあるため、必ず公式配布元から取得し <code>JBA256G3-Verify</code> で検証してください。</p>
              </div>
              <div class="guide-faq-item">
                <h3>Q4：JBA256G3 Trial の 30 日間または 10 回を超えた後も、自分のファイルは復号できますか？</h3>
                <p>はい、もちろんです。試用上限に達した後は新規暗号化のみ無効になり、永久の復号専用モードへ切り替わります。作成済みのすべての <code>.JBS</code> アーカイブは永久無料で何度でも復号できます。</p>
              </div>
              <div class="guide-faq-item">
                <h3>Q5：忘れたパスワードやアカウントをサポートにリセットしてもらえますか？</h3>
                <p>いいえ、できません。本ソフトは 100% オフラインでサーバーもアカウントデータベースもバックドアも存在しないため、設定したすべての認証情報が必須です。必ずオフラインでバックアップしてください。</p>
              </div>
              <div class="guide-faq-item">
                <h3>Q6：PC の買い替えや OS 再インストール前に端末ロック済みファイルをどう扱うべきですか？</h3>
                <p>ハードウェア交換や OS 再インストールを<em>行う前</em>に、元のパソコン上で端末ロック済みの全 <code>.JBS</code> ファイルを復号し、新しい環境の準備が整ってから再度暗号化してください。</p>
              </div>

              <div style="display:flex; flex-wrap:wrap; gap:12px; margin-top:22px;">
                <a href="download.html" class="btn btn-primary">JBA256G3 Trial &amp; Verify をダウンロード &rarr;</a>
                <a href="contact.html?topic=support" class="btn btn-outline">お困りですか？お問い合わせへ</a>
              </div>
            </section>
          </div>
        </div>
      </div>
    </section>
  `
};

window.LANG_DEMO = window.LANG_DEMO || {};
window.LANG_DEMO.ja = {
  defaultTarget: '機密契約書.pdf',
  defaultMode: 'カスタムデジタル資格情報（写真／動画／ファイル）',
  encStatus: '封緘完了！32 MiB デュアルフェーズ KDF が完了し、ファイル名と階層構造を完全に秘匿しました',
  encOrigFolder: '元のプロジェクトフォルダは既定でそのまま保持（検証後に削除するか確認可能）',
  encOrigFile: '単一ファイルは検証成功後に元の平文ファイルを 3 パス安全消去',
  encLogTarget: '対象',
  encLogMode: '保護方式',
  encLogModeNote: '（ヘッダーに保護方式の手掛かりは一切残りません）',
  encLogContainer: '出力コンテナ：vault_archive.jbs（極小固定オーバーヘッド &lt; 150 Bytes）',
  encLogOrig: '元ファイルの扱い',
  tamperStatus: 'ブロックしました！1 bit の改ざんを検知し、復号を即座に中止しました',
  tamperLog: 'Pass 1 の 2 パス認証シール検証に失敗しました（256-bit 全ファイル認証不一致）<br>処理結果：即座に復号を中止し、<strong>ディスクへの平文書き込みは 0 バイト</strong>。破損ファイルや差し替えファイルは一切出力しません。',
  decStatus: '.JBS ダブルクリック検証に合格！同名項目を検知したため、上書きせず安全に別名保存しました',
  decOutFolder: 'プロジェクトフォルダ (1)/',
  decOutFile: '機密契約書 (1).pdf',
  decLogVerify: '検証フロー：Pass 1 全ファイル認証シール合格 &rarr; 安全に復元書き込み',
  decLogGuard: '上書き防止機能：自動的に',
  decLogGuardTail: ' として保存され、既存ファイルは上書きされません',
  decLogBackup: '元アーカイブ：元の .JBS ファイルは既定で保持され、復元後に削除するかどうかを確認できます。',
  secFmt: '約 {s} 秒',
  gibFmt: '約 {v} GiB',
  mibFmt: '約 {v} MiB',
  riskHigh: '非常に高い（メモリ不足で強制終了しやすい）',
  riskMed: 'やや高い',
  riskLow: '低',
  rec: {
    personal: 'おすすめ構成：<strong>JBA256G3 Trial v1.0 ＋ カスタムデジタル資格情報</strong>。1 MB 未満で即座に起動し、お気に入りの写真や動画クリップを 256-bit 資格情報として利用可能。100% オフラインで復号は永久無料です。',
    laptop: 'おすすめ構成：<strong>JBA256G3 ＋ ワンクリック・ローカル端末ロック</strong>。そのノート PC 本体だけに復号を限定するため、ドライブを持ち出されても他端末では開けません（ハードウェア交換前に必ず復号してください）。',
    web3: 'おすすめ製品：<strong>Avalon ColdKey</strong> — Web3 シードフレーズと秘密鍵のために専用設計された独立エアギャップ保管庫。長期コールド保管と信頼できる相手への安全な引き継ぎに対応します。',
    b2b: 'おすすめ構成：<strong>JBA256G3 v1.0 ネイティブ SDK（&lt; 135 KB）</strong>。NDA 締結後の内部セキュリティテスト報告書、企業専用ドメイン版ビルド、偽造防止認証資格情報についてお気軽にお問い合わせください。'
  }
};

window.LANG_CONTACT = window.LANG_CONTACT || {};
window.LANG_CONTACT.ja = {
  toLabel: '宛先：support@cerbertec.com',
  subjectLabel: '件名：',
  copiedMsg: 'お問い合わせテンプレートをコピーしました。メールに貼り付けてそのまま送信できます。',
  topics: {
    enterprise: {
      tag: '選択中：法人導入・カスタムソリューション',
      title: '法人展開・ネイティブ SDK・偽造防止認証資格情報',
      desc: 'オフライン暗号化、ネイティブ SDK 組み込み、または企業専用ドメインの偽造防止検証をご検討中ですか？NDA 締結後の内部セキュリティテスト報告書および PoC パッケージをご請求いただけます。',
      checklist: [
        '貴社名・ご担当者様のお名前（およびご希望の返信方法）',
        '対象プラットフォーム（Windows / macOS / Linux / Android / iOS / NAS）',
        'ご利用用途（ファイル保護、ネイティブ SDK 組み込み、企業向け偽造防止資格情報など）',
        'NDA 締結による完全版・内部セキュリティテスト報告書および PoC 提供のご希望有無'
      ],
      subject: '[法人お問い合わせ] CB Tec / JBA256G3 導入評価・カスタム相談',
      body: 'CB Tec ご担当者様\n\nCB Tec / JBA256G3 の導入評価について相談させてください。\n\n1. 貴社名・部署名：\n2. ご担当者様氏名・役職：\n3. 対象プラットフォーム（Win / macOS / Linux / モバイル）：\n4. ご要望内容（製品版ライセンス / ネイティブ SDK / 専用偽造防止資格情報 / NDA セキュリティ報告書）：\n'
    },
    support: {
      tag: '選択中：製品のご質問・フィードバック',
      title: '使い方サポート・機能リクエスト・ご意見',
      desc: 'JBA256G3 Trial、JBA256G3-Verify、Avalon ColdKey の操作に関するご質問や、今後の機能アイデアがありましたらいつでもご連絡ください。',
      checklist: [
        'ご利用製品名と OS バージョン（例：Windows 11 / macOS / Linux）',
        'ご質問内容または機能改善のご提案',
        '迅速なサポートに役立つ具体的な操作手順や状況'
      ],
      subject: '[製品フィードバック] CB Tec へのご質問・ご提案',
      body: 'CB Tec サポートご担当者様\n\n製品について質問／提案があります。\n\n1. 製品名・OS 環境（例：Windows 11 / macOS）：\n2. 詳細内容：\n'
    },
    security: {
      tag: '選択中：不具合報告・セキュリティ情報提供',
      title: '不具合報告・異常動作・暗号／検証テスト結果のご提供',
      desc: '実環境での検証を歓迎しています。ソフトウェアの不具合、異常動作、あるいは暗号・検証機構に関する発見がありましたら、開発チームへ直接お知らせください。',
      checklist: [
        '報告区分（ソフトウェア不具合 / ロジック問題 / セキュリティまたは改ざん検証結果）',
        '検証環境（OS、アプリバージョン、設定構成）',
        '再現手順または PoC の概要（実運用中の個人機密情報は含めないでください）'
      ],
      subject: '[セキュリティ／不具合報告] CB Tec 検証レポート',
      body: 'CB Tec セキュリティチームご担当者様\n\n不具合またはセキュリティ検証結果をご報告いたします。\n\n1. 報告区分（不具合 / 脆弱性 / 検証テスト）：\n2. アプリバージョン・OS 環境：\n3. 再現手順および観測結果：\n'
    },
    other: {
      tag: '選択中：協業・取材・その他のお問い合わせ',
      title: 'メディア取材・パートナーシップ・一般お問い合わせ',
      desc: '報道・取材のご依頼、販売・導入パートナーシップ、技術交流、その他のご相談はこちらからお気軽にご連絡ください。',
      checklist: [
        'お名前・ご所属（個人の場合はご所属不要）',
        'お問い合わせ内容の概要',
        'ご希望の連絡手段およびタイムゾーン'
      ],
      subject: '[一般お問い合わせ] CB Tec へのご連絡',
      body: 'CB Tec ご担当者様\n\n1. お名前・ご所属：\n2. ご連絡内容：\n'
    }
  }
};
