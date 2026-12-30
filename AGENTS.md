# Bio-Edu Suite - Universal AI Agent Rules (v39.2 Slim Core)

本ファイル（`AGENTS.md` 正本 / `CLAUDE.md`・`.clinerules` 完全ミラー）は、本リポジトリで稼働する全AIエージェントが絶対遵守すべき軽量コア憲法である。
詳細なUI/UX・データ仕様は `docs/guideline.md`、HTML/CSS/JS雛形は `docs/templates_ref.md`、モデル・開発手順は `docs/workflow.md` を単一正本（SSOT）として参照すること。

---

## 1. 破壊なき進化（Zero-Modification）と聖域保護
- **勝手なリファクタリング禁止**: 既存のHTML構造、CSS、D3.js描画ロジック、計算アルゴリズムは明示的指示がない限り1文字も変更・整形しない。指定箇所への最小差分（Diff）のみ適用する。
- **計算偽装の禁止**: 60fps維持のために裏側の数理・確率モデルを固定値や簡易式で偽装しない。重い計算は `lib/bio_math_engine.js` へ集約し、必要に応じて事前計算（プレキャッシュ）やWeb Workerを使う。
- **コア資産・聖域保護**: 全18画面HTML、`lib/`、`js/`、`docs/`、および恒久アセット（`arm.jpg`, `skull.jpg`, `print_materials`, `cartridges`, `images`, `preset_db.js`）を削除・改変しない。

## 2. 2トラック作業規範・トークン防壁・Python SOP
- **Track A（1〜3ファイル以内の局所・構造改修）**: コード受領後に Act モードで最小差分を直接適用する（ファイル内3箇所以上でも定型置換でない関数分離・状態管理・イベント連動等の構造改修は Act 直接編集）。
- **Track B（アプリ横断・複数ファイル依存の調査と設計）**: まず **Planモード（読み取り専用）** で `search_files`（正規表現検索）により全18画面・共通JSの該当箇所を一覧抽出し、必要な関数・行範囲だけをピンポイントで読んで影響範囲と修正計画を提示する。承認直後は Prompt Cache を維持したまま同一チャットを **Actモード** へ切替えて実装してよい（複数ファイル・3箇所以上の構造改修も可）。
- **全行読込の禁止**: 100行超のファイル全体 `read_file` を禁止する。行範囲（Offset/Limit）、`search_files`、AST骨格、`git diff` のみで参照する。
- **PythonハイブリッドSOP（2軸分岐）**: 「全18画面の横断スキャン・静的監査」および「5画面以上への同型・定型一括パッチ（共通タグ・属性・用語・スクリプト挿入等の機械適用）」は、手動コピペ実行（0円・第一推奨）または Act 代行で冪等性のある `scripts/_patch_runner.py` により一括適用する。
- **自律クリーンアップ＆監査義務**: Python実行・`git diff` 確認直後に `python3 scripts/cleanup_audit.py --apply` で `scripts/_patch_runner.py` を即時自動消去し（`scripts/` は常駐2ファイル制）、`python3 scripts/master_compliance_audit.py` で全ゲートPASSを確認する。
- **チャットリセット規律**: 1タスク完了または白紙撤回（`git restore .`）ごと、および別プロバイダー切替時は必ずチャット履歴をClearする。

## 3. 日本学術会議（2025年版）重要用語規格【絶対死守】
UIテキスト・ラベル・`.rationale-text`・`.bench-tip` では以下を厳守する。
1. **顕性・潜性**: 「優性」「劣性」「優性効果」「優性分散」禁止 → **顕性**・**潜性**（**顕性効果**・**顕性分散**）。
2. **突然変異と変異**: **突然変異**（mutation：塩基配列の変化プロセス）／**変異**（variation：集団内の形質差・多様性）／**突然変異体**（mutant）。`biodiversity`（生物多様性）と区別する。
3. **免疫**: 「細胞性免疫」「液性免疫（体液性免疫）」を優先せず、**自然免疫** と **獲得免疫（適応免疫）** の協調を記述する。
4. **分類群**: 「古細菌」禁止 → **アーキア**。
5. **分子・配列**: UI上で「1D配列」「Sequence」禁止（英語副題・論文引用・変数名除く）。**DNA**・**mRNA**・**タンパク質**、**塩基配列**・**アミノ酸配列** と明記する。
6. **平仮名表記**: 「血漿」→ **血しょう**、「攪乱」→ **かく乱**、「胚囊/胚嚢」→ **胚のう**。

## 4. ローカル要塞化（Local Fortress）＆手動オンデマンド同期
- **自動クラウド通信・OAuthの全面禁止**: `onSnapshot` 常時監視、`bio_edu_request_save` 自動送信、入室時自動上書き、Googleログイン、およびBFCacheを阻害する `beforeunload` / `unload` を混入させない。
- **100%ローカル完結**: 日常保存と画面遷移は `localStorage` / `sessionStorage` / `IndexedDB`（`BioEdu_IndexedDB`）のみで完結させる（汎用キー: `bio_edu_workspace_<app_name>`、`index.html` は `bio_edu_workspace_dashboard` 正規化）。
- **`window.BIO_EDU_CUSTOM_PERSISTENCE = true` 義務化**: 専用保存を持つ全13画面（App 4〜14、`Human_Evolution_Lab`、`Morphological_Evolution_Lab`）は共通JS読込前に `window.BIO_EDU_CUSTOM_PERSISTENCE = true;` を宣言し、共通JS全フックを物理遮断＋`pagehide` 退避・`isHydrating` ガード（二重再計算/強制クリック禁止）を徹底する。
- **1画面1正本キー（`bio_edu_draft_*` 新設禁止）**: 専用永続化画面は各専用キーを唯一の正本とし、`bio_edu_draft_*` を新設・併存させない。汎用画面（App 1〜3、`lab_packs.html`）は `js/workspace_sync.js` 単一正本、`index.html` は重複 `pagehide` を単一化する。
- **`auth_sync.js` 除外・パージ同期**: `sanitizeSessionMap()` と `applySessionMapToBrowser()` に専用正本キーを持つ全13画面を網羅登録し、全専用画面で `bio_edu_cloud_synced` / `bio_edu_preset_loaded` を購読して復元・再描画する。
- **完全手動同期＆単一正本**: Firestore通信は `#accountModal` 内の明示ボタン（「現在の作業をクラウドに保存」「クラウドから作業を復元」「登録・発行」「読込」）押下時のみ実行する。教員プリセットの正本は `/master_tasks/{taskCode}` のみに一元化する。
- **非破壊ストレージ＆出力ペア義務**: 通信最適化のためにローカル実画像・元データを消去しない。データ出力画面は「コピーボタン（二重シート型SVG）」＋「ローカルファイル保存ボタン（フロッピー型SVG）」のペア設置を徹底し、解析画面（⑤〜⑭）は完全空箱（デモボタン禁止）とする。

## 5. UI/UX・グローバルドロワー（Peg Menu）絶対仕様
- **絵文字・alert・title属性の全廃**: HTML/JS UIでのネイティブ装飾絵文字を全面禁止し、インラインSVG（`stroke="currentColor"`）へ統一する。`alert()` は `#toast`、`title="..."` は `data-tooltip="..."` へ統一する。
- **グローバル・ドロワー（`.sidebar`）**: PC（`min-width: 1025px`）は閉鎖時幅 `60px`（全アイコン中心を左端30pxに統一）・ホバー/ピン留めで `280px` 展開。タブレット縦・スマホ（`max-width: 1024px`）は `left: -280px` 完全隠蔽＋`.mobile-hamburger` 開閉。ホバーでは「≡」を維持し、`.pinned` / `.open` 時のみ「×」へ切替。
- **タッチターゲット＆ポップオーバー**: タップ要素は最小高さ `44px`（`1024px` 以下 `48px`）。`.rationale-text` はクリック駆動専用、見出し `<strong>【根拠：〇〇】</strong>` 直後の `<br>` 禁止、インライン強調は `<b>`、箇条書きは「・」。
