# **🎨 Bio-Edu Suite 統合UI/UX・開発ガイドライン (v39.2_2026-12-31: 3層SSOTスリムマスター版)**

本ガイドラインは、Bio-Edu Suite 全18画面におけるUI一貫性、UX、データ連携、および日本学術会議『高等学校の生物教育における重要用語の選定について（2025年版）』準拠を担保する「仕様の単一正本（SSOT）」である。

> **【3層SSOT・ドキュメント運用原則（ゾンビ規定の物理遮断）】**
> * 実装用HTML/CSS/JSコピペ用スニペットは **`docs/templates_ref.md`** へ分離している（実装時のみ参照）。
> * モデルルーティングおよびTrack A/B開発手順の正本は **`docs/workflow.md`** に一元化している。
> * 過去の改訂履歴（v25.1〜v39.2）は **`docs/changelog.md`** へ分離保管している。
> * 仕様変更時は旧規定を残さず該当箇所を上書き統合し、`python3 scripts/master_compliance_audit.py`（Gate 5）で整合性を検証すること。

---

## **0. 開発基本理念（Anti-Hallucination & Zero-Modification）**

* **破壊なき進化 (Zero-Modification)**: 既存のHTML構造、CSSレイアウト、D3.js描画・アニメーションロジック、計算エンジンは、**指定がない限り1文字も変更してはならない**。最小差分パッチのみ適用する。
* **勝手なリファクタリング禁止**: 指示なきコード近代化・CSS整理・独自装飾追加を一切禁ずる。
* **共通エンジンへのMVC集約**: 高度な数学計算（PCA、フーリエ変換、ダイアレル分析等）は `lib/bio_math_engine.js` に集約し、各画面は純粋なビューワーとして設計する。
* **教育的ハリボテ（計算偽装）の絶対禁止**: 60fps維持のために数理・確率モデルを固定値や簡易モック式で偽装することを厳禁とする。事前一括計算（プレキャッシュ）等で本物のモデルを回すこと。
* **用途・コンテキスト2軸分岐SOP（Pythonハイブリッド vs Cline Act直接編集）**:
  * **Pythonスクリプト駆動ハイブリッドSOP（手動コピペ実行0円・第一推奨）**: 「(a) 全18画面の横断スキャン・静的監査」および「(b) 5画面以上への同型・定型一括パッチ（共通タグ・属性・用語・スクリプト挿入など機械規則で一発適用できる作業）」に適用する。冪等性を備えた `scripts/_patch_runner.py` を用い、**ルート①（手動コピペ実行・第一推奨・APIコスト0円）** と **ルート②（Cline無人代行：`gemini-4-hydrogen`）** の二段構えとする。実行後は `git diff` 監査のうえ `python3 scripts/cleanup_audit.py --apply` で `scripts/_patch_runner.py` を即時自動消去し、`scripts/` 内は常駐2ファイル（`master_compliance_audit.py`・`cleanup_audit.py`）のみのクリーン状態を維持する。
  * **Cline Act 直接差分編集（パターン1 または Plan→Act 継続切替）**: 「(a) Track B（Planモード横断調査）完了・承認直後の実装（Prompt Cache維持のまま同一チャットを Act へ切替えて実行。複数ファイル・3箇所以上の構造改修でも可）」および「(b) 1〜3ファイル以内のロジック・構造改修（関数分離・状態管理・イベント連動など。ファイル内3箇所以上でも定型置換でない構造改修）」は、Cline Act による直接差分編集を推奨・適用する。
* **2トラック開発（Track A / Track B）**: 1〜3ファイル以内の局所・構造改修（Track A）とアプリ横断・状態保存改修（Track B：Web大枠設計 → Cline Planモード実コード横断調査 → 承認 → Plan→Act継続またはPython一括実行）の使い分けは `docs/workflow.md` に従う。
* **事前法制化・即時法制化・三位一体監査**: 大規模改修前は本ガイドライン改訂を先行コミットし、完了時は `docs/guideline.md`・`docs/workflow.md`・`docs/instruction.md`（および `AGENTS.md` ミラー群）の整合性を点検する。また、コード受領前にTrack AのAct実装指示書（パターン1）を先行発行してはならない（Track B の読み取り専用 Plan 調査指示書は例外）。

---

## **1. 日本学術会議（2025年版）用語・概念規格【絶対死守】**

UIテキスト、ラベル、プレースホルダー、`.rationale-text`、`.bench-tip` に以下を強制適用する。

1. **mutation / variation / mutant の厳格な区別**:
   * **突然変異 (mutation)**: 遺伝情報（塩基配列）が変化するプロセス（別名: 変異）。
   * **変異 (variation)**: mutationの結果として生じた集団内の形質差・多様性（別名: 多様性）。`biodiversity`（生物多様性）とは明確に区別する。
   * **突然変異体 (mutant)**: 突然変異によって通常と異なる形質を持つ生物（別名: 変異体）。
2. **免疫系**: 「細胞性免疫」「液性免疫（体液性免疫）」は優先せず、**自然免疫** と **獲得免疫（適応免疫）** の協調を最優先で記述する。
3. **分類群と遺伝**: 「古細菌」禁止 → **アーキア**。「優性・劣性」禁止 → **顕性**・**潜性**（**顕性効果**・**顕性分散**）。
4. **対象分子・配列**: UI上で「1D配列」「Sequence」禁止（英語副題・論文引用・コード内変数名除く）。**DNA**・**mRNA**・**タンパク質**、**塩基配列**・**アミノ酸配列** と明記する。
5. **常用漢字外の平仮名表記**: 「血漿」→ **血しょう**、「攪乱」→ **かく乱**、「胚囊/胚嚢」→ **胚のう**。
6. **同義語・別名**: 「T細胞 / B細胞」（またはT/Bリンパ球）は画面内表記統一。**複製**、**細胞質基質**、**調節タンパク質**、**アレル**、**遺伝子座**、**遺伝子頻度**、**個体群**、**生息場所**、**バイオマス** はPDF語名を優先し必要に応じ括弧で補足する。

---

## **2. アイコン（SVG）およびタイポグラフィ規格**（スニペット: `docs/templates_ref.md` §1）

* **絵文字の完全廃止**: HTMLテキスト、`<title>`、`<h1>`、動的ヒント等での装飾絵文字を全面禁止し、親色に同期するインラインSVG（`stroke="currentColor"`）へ完全移行する。
* **ヘッダーSVG寸法固定**: `.header-icon` は `width: 24px; height: 24px; flex-shrink: 0;` とする。
* **SVGセマンティクス固定**: 気づき（ライトバルブ / `.svg-hint`）、情報（`.svg-info`）、実行（▶︎）、データ読込（ドキュメント＋矢印型）、コピー（二重シート型）、保存/ダウンロード（フロッピー型）、および Phase 1〜6 / Extra 公式SVGの用途混用を禁止する。

---

## **3. テーマカラー規格**（CSS変数定義: `docs/templates_ref.md` §2）

* **共通**: `--primary:#2c3e50`, `--secondary:#34495e`, `--bg-color:#f0f3f4`, `--card-bg:#ffffff`, `--text-main:#2c3e50`, `--text-muted:#7f8c8d`, `--border-color:#bdc3c7`, `--success:#27ae60`, `--danger:#e74c3c`, `--warning:#f39c12`。
* **フェーズカラー (`--phase-color`)**: Phase 1 & 2 `#1abc9c` / Phase 3 `#3498db`（ホバー `#2980b9`：`⑨ Morphometrics Studio`・`Morphological_Evolution_Lab.html`・`Human_Evolution_Lab.html`） / Phase 4 `#8e44ad` / Phase 5 `#e74c3c` / Phase 6 `#e67e22` / Extra `#f1c40f`（`lab_packs.html`）。なお、`Morphological_Evolution_Lab.html` / `Human_Evolution_Lab.html` は旧 Extra 所属から Phase 3（青）へ統合済みであり、2Dデジタイザ全画面モードの計測値点灯表示のみ暗背景上の視認性維持のため `#f1c40f` 固定とする。

---

## **4. ボタン・カラー意味論（5分類）**

1. **Primary（青 `#3498db` 等）**: 前進・主要アクション（検索、解析を実行、次へ）。
2. **Success（緑 `var(--success)`）**: 完了・保存・ファイル出力（FASTA保存、CSV保存、PDF出力）。
3. **Danger（赤 `var(--danger)`）**: 破壊・削除・警告（削除、初期化）。
4. **Theme / Info（`var(--phase-color)`）**: 案内・教育的ヘルプ（`[?]` ボタン、現場のコツ枠線）。
5. **Secondary（白・グレー）**: 補助・キャンセル・クリップボードコピー（クリア、FASTAコピー、キャンセル）。

---

## **5. 共通レイアウトとグローバル・ドロワー（Peg Menu）規格**（雛形: `docs/templates_ref.md` §3）

* **単一エコシステム**: 内部遷移の `target="_blank"` とアプリ独自「戻る」ボタンを禁止し、全画面共通のグローバルヘッダー・ドロワー・フッターへ統一する（`<body class="dashboard-mode">` / `<body class="app-mode">` 切替）。ただし、`lab_packs.html` 内の印刷用HTML（`./print_materials/`）・授業スライドおよび外部リンク（GitHub README 等）は作業状態保護のため `target="_blank" rel="noopener noreferrer"` を必須とする。
* **ヘッダー右側スロット**: `#accountBtn` 1ボタンのみ配置（768px以下はアイコンのみ縮小）。ヘッダー内への `[?]` や `.version-badge` 配置は禁止（版数はフッターへ集約）。
* **Peg Menu絶対仕様**:
  1. フルードヘッダー（`max-width` 撤廃）＋PC（`min-width: 1025px`）左余白 `60px`。
  2. ハンバーガー（`.hamburger-btn`）はホバー時も白文字＆「≡」を維持し、`.pinned` / `.open` 時のみ「×」へ切替。
  3. 閉鎖時（幅60px）の全アイコン中心を **左端から30px** に厳密統一。
  4. 区切り線は共通の `rgba(255,255,255,0.05)` とし、閉鎖時は透明化、展開時のみ表示（先頭見出しは枠線なし）。
  5. タブレット縦・スマホ（`max-width: 1024px`）はドロワーを `left: -280px` へ完全隠蔽し、ヘッダー左端の `.mobile-hamburger` で開閉する。ナビテキストにはアプリ番号（①〜⑭）を明記する。
  6. **Phase 3 形態ラボ常設配置**: `Morphological_Evolution_Lab.html` および `Human_Evolution_Lab.html` は `Phase 3: 形態ラボ`（`nav-item p3`、テーマカラー `#3498db` / `#2980b9`）に所属し、全18画面サイドバーの「⑨ Morphometrics Studio」直下に常設配置する。
* **`lab_packs.html` 3層構成とリンク保護**: ページ内は ①**生徒開放エリア**（`Morphological_Evolution_Lab.html` / `Human_Evolution_Lab.html` への3Dラボ導線＋配布マテリアル一覧：常時表示）、②**折りたたみ5分クイックスタート（`#quickstart`）**（通常時は折りたたみ、`#quickstart` ハッシュ遷移時は自動展開＆スクロール）、③**教員専用エリア（`TEACHER-*`）**（`#teacherGateNotice`＋`.teacher-only-block`／`.teacher-only-inline` によるソフトゲート）の3層構成とし、印刷用HTML・スライド・外部リンクへ `target="_blank" rel="noopener noreferrer"` を必須適用する。
* **`index.html` 初回案内バー**: ダッシュボード上部に非侵入型の初回案内バー（`#firstVisitBanner`、`lab_packs.html#quickstart` への導線付き）を配置し、「閉じる」押下時は `localStorage: bio_edu_hide_intro_banner`（`'true'`）を保存して非表示状態を保持する。

---

## **6. 教育的UIモジュールの完全標準化**（CSS/JS: `docs/templates_ref.md` §4）

1. **根拠ポップオーバー（`.rationale-text`）**: `:hover` 禁止・クリック駆動専用。動的幅算出と上下フリップ・尻尾付き。見出しは `<strong>【根拠：〇〇】</strong>`（直後 `<br>` 禁止）、インライン強調は `<b>`、箇条書きは「・（中黒）」。
2. **現場のコツ（`.bench-tip`）**: 青い左アクセントライン（`border-left: 4px solid #3498db`）専用デザイン＋ `.svg-hint`。
3. **アシストパネル（`.assist-panel`）**: 赤左ライン警告パネル（タイトル・理由・修正アクションの3段構成）。
4. **カスタムツールチップ（`data-tooltip`）**: `title="..."` 全廃。日本語折り返し対応（`white-space: normal; max-width: min(320px, 90vw);`）。
5. **トースト通知（`#toast`）**: ネイティブ `alert()` 全廃。
6. **動的ヒント（`.dynamic-hint`）**: 赤枠フラット・プレーンテキストのみ（絵文字・SVG・インラインスタイル禁止）。
7. **より高度な解析ツールへ（`.step-up-card`）**: `.content-area` 最下部（References直前）に配置し、見出しは「より高度な解析ツールへ」に固定。
8. **動的文脈適応＆解答表示禁止**: 設定切替時に古い `[?]` やコツを動的更新/非表示化し、思考を奪う「解答表示」ボタンは原則禁止とする。

---

## **7. データ連携・手動バケツリレー・ローカル要塞＆オンデマンド同期規格**

### **7.1 デジタル野帳（LIMS）と手動バケツリレー原則**
1. **ダッシュボード（①）の役割限定**: 未処理生データ（`.ab1`、塩基配列・アミノ酸配列、形態画像、環境メタデータ）の一元保管に徹する。
2. **解析アプリ（⑤〜⑭）の完全空箱化**: デモデータ呼出ボタンや固定プリセットを配置しない。
3. **手動バケツリレー**: 初期分配（①→④/⑤/⑨）のみ `sessionStorage` / `IndexedDB` ディスパッチを許可。解析アプリ間は生徒の「コピー＆ペースト」または「ローカル保存＆ファイルドロップ」で連携させる。
4. **メタデータ自動刻印**: 出力JSON（`"source"`, `"timestamp"`）やTSV先頭（`# Source`）へ出所を自動刻印し、受入先でトースト通知する。
5. **共通環境TSVパイプライン**: ①出力の3列TSV（`Sample_ID \t 系統・個体群 \t 環境カテゴリ`）は⑩と⑫の双方で直接受入可能とする。
6. **サンプルID内部結合（Inner Join）**: ⑪等の統合解析では行順ではなく `Sample_ID` で内部結合し、片側欠損サンプルはエラー停止せず安全除外＋トースト警告する。

### **7.2 階層型サンプルハブ＆スマート・ディスパッチ**
1. **Nested Entity**: 1サンプル内に `id`, `name`/`species`, `metadata`, `traces`（`.ab1` 方向・マーカー付き）, `sequences`（FASTA・マーカー付き）, `images` を保持する。
2. **マーカー選択送信**: 複数マーカー混在時は選択モーダルを表示し、選択マーカーのみ `>[Sample_ID]_[Marker] [Species]` で送信する。
3. **初期サンプル復元導線**: 未保存時（`bio_edu_samples_cleared` 不在時）の自動復元と空状態時の手動復元ボタン（`restoreDefaultSamples`）を常備する。

### **7.3 ローカル要塞化（Local Fortress）＆同一セッション内ステート完全保持**
1. **100%ローカル完結・大容量 `IndexedDB` 定着・リッチステート保存**: 日常保存と画面遷移は外部通信ゼロで `localStorage` / `sessionStorage` / `IndexedDB`（`BioEdu_IndexedDB`：`.ab1` 波形やカスタムDB等）のみで完結させる。テキストだけでなく描画・解析オブジェクト（⑧の `clusters`/`distanceMatrix`/`newick` 等、⑦の `localDB`/`currentResults` 等）を丸ごと保存・復元する。
2. **原則1：カスタム永続化オプトイン宣言（`BIO_EDU_CUSTOM_PERSISTENCE`）の義務化**: 独自の専用セッション保存（`saveAppXSession`、React `useEffect`＋IndexedDB 等）を持つ全13画面（App 4〜14、`Human_Evolution_Lab.html`、`Morphological_Evolution_Lab.html`）は、共通JS（`js/session_workspace.js`, `js/workspace_sync.js`）読込より前に必ず `window.BIO_EDU_CUSTOM_PERSISTENCE = true;` を宣言する。共通JS側は汎用フォーム監視・ハイドレーションだけでなく、アプリ固有レガシーブロック（App 4 / App 7 ブロック等）を含む全フック冒頭で `if (window.BIO_EDU_CUSTOM_PERSISTENCE === true) return;` により物理遮断する。
3. **原則2：1画面1正本キー原則とレガシー `bio_edu_draft_*` の廃止**:
   - **専用永続化画面**: 各アプリの専用正本キー（`bio_edu_workspace_app4`, `bio_edu_autosave_app5`, `bio_edu_autosave_app6`, `bio_edu_autosave_app7_full`〜`app14_full`, `bio_edu_workspace_human_evolution`, `bio_edu_workspace_evolution_lab`）を唯一の正本とし、インラインの `bio_edu_draft_*` ブロックを新設・併存させない。
   - **汎用フォーム画面（App 1〜3、`lab_packs.html`）**: `js/workspace_sync.js`（共通キー `bio_edu_workspace_<app_name>`）を単一正本とし、インライン `bio_edu_draft_*` および `js/session_workspace.js` との多重イベント発火を解消する（`input`/`change` 150msデバウンス＋`pagehide`/`visibilitychange` 保存）。
   - **ダッシュボード（`index.html`）**: `bio_edu_workspace_dashboard` 正規化および `bio_edu_workspace_dashboard_samples` 等との重複 `pagehide` リスナーを単一化する。
4. **原則3：非破壊ハイドレーション・二重再計算防止・`pagehide` 退避保証**: 復元処理は必ず `window.isHydrating = true` ガード下で実行し、復元後の描画は `pageshow` と `load` で二重発火させない（`e.persisted` 判定または実行済みフラグで1回に制御）。重い解析計算（Mantel検定・系統樹構築・3D描画等）の再実行を誘発する強制 `runBtn.click()` は避け、保存済み解析オブジェクトから描画関数のみを再駆動する。また、`unload` / `beforeunload` は全面禁止とし、専用永続化画面は `pagehide` での退避経路を必ず確保する。
5. **原則4：`auth_sync.js` との完全同期（除外・パージリスト網羅＋イベント購読）**: `auth_sync.js` の `sanitizeSessionMap()`（汎用キー除外）および `applySessionMapToBrowser()`（競合キャッシュパージ）に、専用正本キーを持つ全13画面（App 4〜14、`Human_Evolution_Lab`、`Morphological_Evolution_Lab`）を網羅登録し、クラウド復元時の過去キャッシュ巻き戻りを根絶する。専用永続化画面はすべて `bio_edu_cloud_synced` および `bio_edu_preset_loaded` イベントを購読して自身の復元関数を呼び出す。
6. **長時間処理中の離脱警告**: Worker計算・外部API実行中の遷移時は `#confirmModal` で警告し、同意時は計算前状態へ戻す（完了済み結果は破棄しない）。

### **7.4 全アプリ共通「コピー」＋「ローカルファイル保存」ペア義務化**
1. データ出力画面は「コピーボタン（二重シート型SVG / `.btn-secondary`）」と「ローカルファイル保存ボタン（フロッピー型SVG / `.btn-success` or `.btn-secondary`）」を必ずペア並置する。
2. 保存ファイルは次工程の `.drop-zone` へドロップして100%解析継続できることを保証し、①には全サンプルJSONバックアップ/復元を備える。

### **7.5 Kahoot方式ルーム接続＆完全手動（オンデマンド）クラウド同期**
1. **認証一本化**: Google OAuth完全廃止。Firebase匿名認証＋「ルームコード」＋「参加者ID」のKahoot方式へ一本化する。
2. **バックグラウンド自動同期の全面禁止**: `onSnapshot` 常時監視、`bio_edu_request_save` 自動送信、入室時自動上書きを完全禁止。Firestore通信は `#accountModal` 内の明示ボタン手動押下時のみ実行し、復元/読込完了時に `bio_edu_cloud_synced` / `bio_edu_preset_loaded` を発火してサイレント再描画する。
3. **隠れ教師モード＆`/master_tasks` 単一正本**: 参加者ID先頭が `TEACHER`（大小不問）の端末のみ `#teacherPresetSection` を表示。教材正本は `/master_tasks/{taskCode}` のみ（ルーム配下への二重保存禁止）。未入室・入室中とも課題読込窓を常設し、インポート時に `.ab1` 波形があればバックグラウンドで `IndexedDB`（`sample_binaries`）へ自動書き込みする。
4. **Firestore通信安全防壁**: キー名内の `.` を `__dot__`（または `_html`）へ自動サニタイズ/復元、`setDoc({ merge: true })` の型コンフリクト時は `try-catch` で完全上書き再試行。`.ab1` 等の超重量バイナリはペイロードから分離し、画像許容枠は **150,000文字（約110KB）以下**（超過分は通信時のみ間引き、端末ローカル実データは非破壊でマージ保護）。
5. **`auth_sync.js` 防壁**: 必須グローバル関数群（`joinRoom`, `leaveRoom`, `importMasterPreset`, `registerMasterPreset`, `saveCurrentWorkspace`, `syncFromCloud`, `manualSaveToCloud`, `manualLoadFromCloud` および `handle*` 別名）を `window` へ完全バインド。引数省略時のDOM自律解決・新旧ID両対応・静的ボタン存在時の動的注入スキップ・`insertBefore` 直接子要素チェックを徹底する。

### **7.6 スマート初期化・ルーム解散・デッドロック防止＆ゾンビ復活遮断**
1. 確認ダイアログ表示段階では保存を止めず、「実行（OK）」コールバック内で初めて `window.isResetting = true` と `Storage.prototype.setItem` 遮断を発動する。
2. `localStorage.clear()` / `sessionStorage.clear()` 直後にネイティブ `setItem` で `bio_edu_samples_cleared='true'` と `bio_edu_finch_alx1_version='v37.3'` を再書込して初期サンプルのゾンビ復活を遮断。`IndexedDB` クリアにはタイムアウト（800ms）付きPromiseフェイルセーフを設け確実にリロードする。
3. ロール別クラウド処理：生徒は自身のスナップショット削除＆退出、教員（`TEACHER-*`）は該当ルーム（`rooms/{roomCode}`）を一括消去して解散（`/master_tasks` は保護）。

### **7.7 外部解析APIとのハイブリッド・デュアルエンジン（BLAST等）**
ローカルJS（Web Worker）オフラインモードと外部REST API（NCBI QBLAST等）オンラインモードを同一UIで切替可能とし、通信失敗時はトースト通知＋ローカル自動フォールバックで共通Viewへ描画する。

---

## **8. モーダル・ファイル出力規格**（HTML/JS雛形: `docs/templates_ref.md` §5）

* モーダル幅は `width: 400px` / `max-width: 400px`（`!important` なし）へ統一。FASTA出力名は `BioEdu_Export_YYYYMMDD.fasta` 固定。ホバー色は `--primary` / `--phase-color` 連動。
* 全アプリの `</body>` 直前に `#confirmModal` および `#accountModal`（必須ID: `modalLoggedOutView`, `modalLoggedInView`, `manualCloudSaveBtn`, `manualCloudLoadBtn`, `presetImportSection`, `teacherPresetSection`）を配置する。

---

## **9. 共通UIコンポーネント規格**（CSS/HTML: `docs/templates_ref.md` §6）

1. **読込枠**: `.drop-zone`（ドキュメント＋矢印SVG、文言 `ここをクリック、または [対象データ名] をドラッグ＆ドロップ`、`max-width: 450px`〔Print Studio例外〕）および `.paste-area`（等幅フォント）。
2. **動的発色ボタン（`.btn-dynamic`）**: 無効時は白背景、有効時（`:not(:disabled)`）のみ緑発色。
3. **タイトル・メタ情報**: `<title>` は絵文字廃止・丸数字先頭 `[番号] [アプリ名] | Bio-Edu Suite`（DashboardとLab Packsは丸数字なし）。`<h1>` はPhase公式SVG＋プレーンテキスト（丸数字なし）。ステータスバーは `ステータス: [状況] | [メタデータ1] | [メタデータ2]`。
4. **見出し階層**: 大階層はローマ数字（`Ⅰ.`, `Ⅱ.`）、中階層はアラビア数字（`1.`, `2.`）。
5. **学術クレジット**: `.step-up-card` 直下に装飾なし `<details><summary>References &amp; Algorithms</summary>` で完全APA引用を記載する。

---

## **10. レイアウト・余白・アプリ連番体系規格**

* **分割比＆グリッド**: シミュレーター型 `35:65`、比較型 `50:50` に加え、`grid-template-columns: repeat(auto-fit, minmax(320px, 1fr)); gap: 24px;` で900px以下は自動1カラム縦積み。余白は **8px倍数ルール**（24/16/8/4px）。
* **Phase 4〜6 正式連番**: ⑩ Integrative Taxonomy Studio (`#8e44ad`)、⑪ Comparative Variant Analyzer (`#8e44ad`)、⑫ Statistical Genetics Lab (`#e74c3c`)、⑬ Central Dogma Simulator (`#e67e22`)、⑭ Protein Structure Explorer (`#e67e22`)。
* **出力ボタングループ（`.export-btn-group`）**: 初期 `disabled`、解析完了時のみ一括活性、入力変更・再解析開始で即 `disabled` へ戻す。

---

## **11. タイポグラフィ・形状・状態・テーブル規格**（CSS: `docs/templates_ref.md` §7）

* **フォント**: 通常は `'Segoe UI', Tahoma, Geneva, Verdana, sans-serif, 'Noto Sans JP'`（14px）、配列（`.sequence-text`）は `'Courier New', Consolas, monospace`。
* **ボタン形状＆統一無効化**: `border-radius: 4px`・通常時影なし・`fit-content`（サイドパネル主実行ボタンのみ `width: 100%` 可）。`:disabled` のボタン・`select`・`input` は UNIFIED DISABLED MASTER CSS で完全同一化。
* **タッチターゲット**: タップ要素は最小高さ `44px`（`1024px` 以下 `48px`）。
* **テーブル行＆解析ログタイムマシン**: 選択行 `.active-log` はボーダー全廃・フラット背景色 `#d1f2eb !important` のみ。ログ領域は `max-height: 380px`、`analysisLogs` に完全スナップショットをディープコピー保持し、過去行クリックで描画とエクスポートデータを完全再充填する。

---

## **12. Z-index 階層管理規格**

`10`（浮遊UI） / `30`（`.header-container`） / `100`（ドロップダウン） / `1000`（`.modal-overlay`, `.sidebar-overlay`） / `1002`（`.sidebar`） / `1010`（`.modal-content`） / `9000`（`.rationale-text`） / `9999`（`.custom-tooltip`, PWA更新バナー） / `99999`（2Dデジタイザ全画面） / `100000`（`#toast`）。

---

## **13. エッジオートスクロール仕様**（JS: `docs/templates_ref.md` §8）

波形・配列ドラッグ選択時はコンテナ両端内側 `50px` を検知エリアとし、`requestAnimationFrame` で線形補間スクロール（最大 `30px/フレーム`）を行う（`setInterval` 禁止）。

---

## **14. Web Worker・計算エンジン規格**

重負荷計算（最尤法・最大節約法・ブートストラップ等）は専用Web Workerへ分離して `PROGRESS` 通知を行い、上限リミッターとUI動的ガードレール（例: 最尤法時はブートストラップ100回以上 `disabled`）を連動させる。スライダー連動シミュレーターは事前一括計算（プレキャッシュ）で `O(1)` 参照描画する。

---

## **15. PWA・ネイティブアプリ化規格**（メタ/CSS/JS: `docs/templates_ref.md` §9）

1. **質感・遷移**: `100dvh` 固定、`overscroll-behavior: none`、View Transitions API（`@view-transition { navigation: auto; }`）、ハプティクス（`navigator.vibrate(10)`）。
2. **端末制御7大規格**: 入力欄以外の `contextmenu` 封印、`inputmode`/`enterkeyhint` 最適化、`overscroll-behavior-x: none`、極細スクロールバー、Web Share API、Screen Wake Lock API、`@media (hover: hover)` によるSticky Hover対策。
3. **SW自律更新**: `js/pwa_updater.js` ＋ `sw.js` で `waiting` 検知時に非侵入型フローティングバナーを表示し、「今すぐ更新」押下時のみ `skipWaiting` で Zero Data Loss 更新する。

---

## **16. 教育的シミュレーション・分野別専用UX規格**

* **5大UX基本原則**: ①ソフトな足場掛け（ハードブロック禁止）、②動的解釈パネル、③ブラッシング＆リンキング、④What-If仮説検証、⑤Progressive UI/UX（カセット方式）。
* **16.1 2Dデジタイザ（Fluid Digitizer UX）**: 初期未選択 → 部位ボタン（A/B/C）押下で自動全画面（`z-[99999]`、独立全画面ボタン禁止） → ツールバー右寄せ → プロット完了時に数値を黄色点滅（`#f1c40f` / `animate-pulse`：Phase 3青テーマ統合後も暗背景上の視認性維持のため `#f1c40f` 固定） → 数値タップで純粋数値コピー＋全画面自動復帰＆点滅停止 → クリアで初期化復帰。
* **16.2 3Dタンパク質可視化（Trans-Surface）**: ワンクリック「半透明表面」モードで、半透明分子表面＋内部不透明リボンを複合描画し、リガンド・DNA・突然変異部位を不透明Sphere/Stickで透過強調する。
* **16.3 環境メタデータ動的カラーマッピング＆学術凡例**: ⑩で環境TSVによるタングルグラム/PCA動的着色、絵文字フリー凡例（`<circle r="5">`＋11px太字）、宿主-寄生虫表と環境メタデータのハイブリッド自動判別を実装する。

---

## **17. トークン極限圧縮＆ハルシネーション物理防止アーキテクチャ**

* **モデル・ルーティング＆2トラック運用（Track A / Track B）の正本**: **`docs/workflow.md`（第1章・第3章）** を唯一の正本として参照すること（本ファイルでの重複記載は廃止）。
* **トークン圧縮・保護12大プロトコル**: **`docs/workflow.md`（第2章3）** に定義された全12項目（キャッシュ、ポインタ参照、Planモード `search_files` 先行、生ログWeb受容、厳格ルーティング、ワンショットClear、骨格化、Batch API、XML化、巨大データ切り詰め、AST抽出、Python/ローカル処理＆憲法自動監査Gate 5）を遵守する。
* **クレジット安全＆防壁**: Google AI StudioのUsage Limits/Budget Alerts有効化、および `AGENTS.md`＝`CLAUDE.md`＝`.clinerules` の完全ミラー同期を `master_compliance_audit.py`（Gate 5）で常時自動監視する。

---

## **18. ダイアレル交配分析（Diallel Analysis）・G×Eモデル拡張規格**

1. **数理モデル（`lib/bio_math_engine.js`）**: Griffing Method 2 / Model I（親 $p$ 系統＋片側F1、計 $p(p+1)/2$ 組合せ）で **GCA（相加的遺伝効果）**、**SCA（顕性効果・非相加的相互作用）**、**高親ヘテロシス（%）**、**ダイアレルANOVA表（SS, df, MS, F）** を算出する。
2. **用語厳守**: 「優性効果」「優性分散」を完全禁止し、**顕性効果**・**顕性分散**・**相加的効果（相加的変異）** を使用する。
3. **UI分離**: ⑫上部のタブ/ラジオで「G×E相互作用解析」と「ダイアレル交配分析」を分離し、ハーフマトリクス/TSV入力、GCA棒グラフ、SCAヒートマップ/散布図、ANOVA表を提示する。
