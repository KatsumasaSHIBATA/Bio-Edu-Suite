# **🧬 Bio-Edu Suite AI開発マスター・ワークフロー v5.18 (3層SSOT統合版：Instruction v39.2・Track A/B 2トラック運用・Planモード連携)**

本ワークフローは、「Web版Gemini（司令塔・統括アーキテクト）」と「VS Code上の Cline（現場職人：Plan / Actモード）」を連携させるための**モデルルーティング・開発手順の単一正本（SSOT）**である。

---

## **🏛️ 第1章：体制・2トラック運用・モデルルーティング（SSOT）**

### **1. 🧠 司令塔（Web版 Gemini）**
* **役割**: 教育的・アーキテクチャ大枠設計、2025年版生物用語準拠チェック、Track A向け単一パッチ指示書／100%完成形Pythonスクリプト生成、Track B向けPlan調査指示書生成、生ログ解析・リカバリー策策定。
* **Web司令塔デュアルモード運用**:
  * **前衛頭脳**: `Neon`（思考レベル：`低`〜`標準`）— 日常相談・UI/UX微調整・指示書生成・生ログ一次解析（※超軽微確認は `Helium` 可）。
  * **後衛頭脳**: `Neon`（思考レベル：`高`）— 深淵設計・量的遺伝学数理モデル・原因不明バグ解析特例（Web版 `Carbon` ロック中の最高位）。
* **絶対出力規律**:
  1. アプリHTML/JS全文をWebチャットで直接出力せず、Cline指示書または完成形Pythonスクリプトを独立した単一コードブロックで出力する。
  2. **勇み足禁止**: Track A の Act実装指示書は、対象アプリの最新コード（該当関数または骨格）受領後に出力する（※Track B の読み取り専用 Plan 調査指示書はコード受領前の発行を許可）。
  3. 実装指示書には必ず「動作確認用デモデータ」「確認ステップ」「ネクストアクション3分岐（Case A / B / C）」を併記する。
  4. **git push ログ自動総括ゲート**: 改修完了後の `git push` 実行ログを受領したら、個別指示を待たず自動でコンパクト4点総括（①改修総括1〜3行、②他機能・関連画面への波及チェック、③憲法3層SSOT・`docs/changelog.md` 明文化要否、④Clear可否のクローズ判定）を出力する。
  5. **文脈照合・汎用性検証＆代替案提示ゲート**: 改修相談時に対象コードに加え授業案（Gemini Notebook 等）が添付されている場合は、対象単元の作業表・レポート要件との整合性、他単元での汎用性、他アプリ（Suite 全体）との責務分離を点検し、「要望外の推奨案」と「あえて見送る案（スコープ肥大防止）」も併記提示したうえで仕様確定する（Notebook 内の他アプリ仕様は旧版の可能性があるため、機能重複が論点となる場合は実コードまたは実画面で最新挙動を確認する）。

### **2. 🔀 2トラック開発ルーティング（Track A / Track B）**

| トラック | 対象タスク | 標準フロー |
| :--- | :--- | :--- |
| **Track A（局所・構造改修）** | 1〜3ファイル以内のロジック・構造改修（関数分離・状態管理・イベント連動など。ファイル内3箇所以上でも定型置換でない構造改修を含む）、定型ドキュメント更新 | Web `Neon` → コード受領後 Cline `Act` 直接編集（パターン1） |
| **Track B（横断・複合改修）** | アプリ間データ保持・遷移バグ、共通JS（`workspace_sync.js` / `auth_sync.js`）改修、全18画面横断の依存バグ・5画面以上への同型一括パッチ | **① Web `Neon`（大枠方針・死守制約・Plan調査指示書出力）→ ② Cline `Plan`（実コード横断調査＆修正計画作成）→ ③ ユーザー/Web承認 → ④ 同一チャット Plan→Act 継続切替（複数ファイル・3箇所以上の構造改修可）または 手動Python 0円（全18画面監査・5画面以上定型一括）** |

### **3. 🛠️ 現場職人（VS Code Cline）モデルルーティング**
* **Plan / Act モード分離設定（`Use different models for Plan and Act modes`）**:
  * **Track A 常用時**: OFF 維持（`gemini-4-hydrogen / Reasoning Effort: None`）。
  * **Track B 実行時（推奨）**: **ON** にし、**Plan＝`gemini-4-hydrogen`（`Reasoning Effort: Medium`）**、**Act＝`gemini-4-hydrogen`（`Reasoning Effort: None`）** を設定する。同一プロバイダー・同一モデルにより **Prompt Cache（Cache Reads）を維持したまま**、Plan時は深く推論し Act時は思考トークン課金を抑えて高速適用できる。
  * **難解横断バグ特例**: Planモードのみ `Anthropic API (claude-sonnet-5-6)`（$2/$10）で調査計画書を出力させ、承認後にチャットをClearしてから Act / Python へ渡す。
* **段階的エスカレーション基準（Level 0〜4 & Local）**:
  * **Level 0（標準精度巡航・常用）**: Google Gemini `gemini-4-hydrogen`（$1.50/$7.50 per 1M / `Reasoning Effort: None` 既定）。局所パッチ・Doc更新・Python代行。リカバリー上限1回。
  * **Level 1〜2（ファストフェイル昇格・難所）**: Google Gemini `gemini-4-carbon`（$4.00/$20.00 per 1M / `Reasoning Effort: Low` 推奨）。Level 0で1回失敗時・長考兆候・複雑D3.js/DOM操作時に継続チャットのまま同プロバイダー内昇格（高単価のため1タスク完結・長考即遮断）。
  * **Level Local（オフライン・制限時安全弁）**: `Ollama` (`qwen2.5-coder:32b`)。1ファイル・1関数限定。
    * *運用SOP*: ①ターミナルで `ollama serve` 起動 → ②Clineを `Ollama / qwen2.5-coder:32b` へ切替＆Clear → ③完了後 `Ctrl + C` で停止 → ④ `gemini-4-hydrogen (Reasoning Effort: None)` へ復帰＆Clear。
  * **Level 3（外科手術・別脳セカンドオピニオン）**: Anthropic API `claude-sonnet-5-6`（$2.00/$10.00 per 1M / Cache読込 $0.10）。Gemini系で堂々巡りした際の視座切替・D3.js競合修正に単一ファイル限定投入。**投入前に必ずClear**。
  * **Level 4（緊急脳外科手術・最終奥義）**: Anthropic API `claude-opus-5-6`（$4.00/$20.00 per 1M / Cache読込 $0.20）。モジュール崩壊等の最終切り札。単一ファイル限定・**投入前に必ずClear**（生物学文脈での安全フィルタ誤検知時は `claude-sonnet-5-6` または `gemini-4-carbon` へ即戻し）。
  * **【雪だるま式課金の物理遮断（必須）】**: 別プロバイダー（Level 3/4）切替時は必ずClineチャットをClearして投入し、完了後は即座に Level 0（`gemini-4-hydrogen / None`）へ復帰する。

---

## **🛡️ 第2章：AI開発・品質保証の運用防壁規格**

### **1. ワンショット・コンテキストリセット原則**
* Case A（完了）または Case C（白紙撤回）ごとに Web・Cline 両チャットを Clear する。
* Case B（リカバリー継続）で `gemini-4-hydrogen` が1回失敗した場合は継続チャットのまま `gemini-4-carbon`（`Low`）へ昇格。未解決なら Clear して Level 3 `claude-sonnet-5-6` へ移行する。

### **2. 空箱化・手動バケツリレー・UI非侵食・2段階分離開発**
* 解析画面（⑤〜⑭）は完全空箱とし、本番UIへ検証用ボタンを混入させない。
* 新規数理機能は **Step A（`lib/bio_math_engine.js`＋単体テストPASS）** → チャットClear → **Step B（View/UI実装）** の2段階で開発する。

### **3. トークン極限圧縮＆ハルシネーション物理防止 12大プロトコル**
1. **コンテキストキャッシュ活用**: 軽量化した `AGENTS.md` と同一プロバイダーPlan/Act運用でキャッシュ効率を最大化する。
2. **ポインタ参照（差分指定）**: 100行超のファイル全体 `read_file` を禁じ、行番号範囲・`git diff` のみを扱う（※Web初期相談時の全文貼付のみ特例許容）。
3. **Planモード `search_files` 先行原則**: Track Bの横断調査では、まず正規表現 `search_files` で全18画面・共通JSの該当箇所を一覧抽出し、必要な関数だけを読む。
4. **Web側生ログ丸ごと受容**: 不具合時はエラーログ・Cline報告を丸ごとWeb司令塔へ貼り付け、司令塔側で核心原因を蒸留する。
5. **厳格モデルルーティング**: Webデュアルモード・Cline段階昇格・別プロバイダー前Clearを徹底する。
6. **ワンショット・リセット**: タスク完了/撤回ごとにチャット履歴をClearする。
7. **コード骨格化**: 設計時は実装を省略したインターフェース骨格のみを扱う。
8. **非同期バッチAPI**: 即時不要な大量一括生成はBatch APIを活用する。
9. **プロンプトXML化**: Cline指示書は `<task>`, `<instruction>` 等の高密度XMLで構造化する。
10. **巨大データの切り詰め**: 長大なFASTA・Base64・JSONは先頭5行・末尾5行＋長さハッシュへ切り詰める。
11. **AST関数スコープ抽出**: 複雑改修は対象関数単位で切り出し副作用を遮断する。
12. **2軸分岐＆自動監査ゲート**: 「全18画面の横断スキャン・静的監査」および「5画面以上への同型・定型一括パッチ」は手動Python（0円）を第一推奨とし、Plan承認直後の実装（複数ファイル・3箇所以上の構造改修可）や1〜3ファイル内のロジック・構造改修はCline `Act` 直接編集とする。Python実行後は `cleanup_audit.py --apply` と `master_compliance_audit.py`（HTML/JS/聖域＋Gate 5 憲法整合性）で毎回自動監査する。

### **4. 受け入れテスト規格（Acceptance Testing SOP）**
1. **ローカル要塞＆往復遷移テスト**: オフライン状態で編集・削除→別画面へ遷移→元の画面へ戻り、通信ゼロで最新状態が100%復元されゾンビ復活や初期値巻き戻しがないことを確認する。
2. **出力ペア導通テスト**: コピーボタン＋ローカル保存ボタンがペア配置され、ダウンロードファイルの次画面ドロップで解析継続できることを確認する。
3. **手動クラウド同期＆隠れ教師モードテスト**: `TEACHER-*` のみ `#teacherPresetSection` 表示＆`/master_tasks/{taskCode}` 発行、生徒IDでの読込・`.ab1` の `IndexedDB` 自動ハイドレーション、手動保存/復元の非破壊動作を確認する。
4. **タイムマシン復元＆3D複合描画テスト**: 該当画面で過去ログ行のフラットハイライト復元・半透明表面＋内部リボンの重畳描画を確認する。

---

## **🧭 第3章：開発フェーズ別 実行プロトコル (Phase Pre-A 〜 Phase E)**

* **Phase Pre-A（事前法制化）**: 大規模改修前に `docs/guideline.md` / `docs/workflow.md` を上書き統合・コミットする。
* **Phase A（構想・大枠設計 / Web `Neon`）**: 教育的意義・仕様方針・死守制約を確定し、Track A か Track B かを判定する。基本相談セットは「対象アプリの実コード＋（該当時）授業案 Gemini Notebook＋対象単元の一言」とし、授業案との整合性・他単元汎用性・他アプリ責務分離を点検して推奨案／見送り案を提示する。
* **Phase B（Track B専用：Cline Planモード横断調査＆計画承認）**:
  1. Web司令塔が「大枠方針＋調査観点＋死守すべき憲法」を記載した **パターン5（Plan調査指示書）** を出力する。
  2. Clineを **Planモード**（`gemini-4-hydrogen / Medium`）にして投入し、`search_files` による全18画面・共通JSの実態調査と修正計画書を出力させる。
  3. ユーザーが計画書を確認（必要に応じWeb司令塔へ丸ごと貼って憲法違反・抜け漏れをセカンドオピニオン監査）し、承認後に Phase C（同一チャット Plan→Act 継続切替含む）または Phase C-Batch へ移行する。
* **Phase C（Cline Act 直接差分編集：Track B Plan承認直後 ／ Track A 1〜3ファイル構造改修）**: Cline **Actモード**（`gemini-4-hydrogen / None`。Track B時は Prompt Cache を維持したまま同一チャットで Plan→Act へ継続切替し、複数ファイル・3箇所以上の構造改修も実行可）で差分適用→デモデータ検証→3分岐アクション（Case A: 監査＆Commit/Push→Pushログ貼付で自動総括確認＆Clear / Case B: 生ログ丸ごと貼付＆継続→1回失敗で `gemini-4-carbon / Low` 昇格→未解決ならClearし `claude-sonnet-5-6` / Case C: 即Stop＆`git restore .`＆Clear）。
* **Phase C-Batch（PythonハイブリッドSOP：全18画面横断スキャン・静的監査 ／ 5画面以上の同型・定型一括パッチ）**:
  * **ルート①（手動コピペ・第一推奨・0円）**: `scripts/_patch_runner.py` 保存 → `python3 scripts/_patch_runner.py` → `git diff` → `python3 scripts/cleanup_audit.py --apply && python3 scripts/master_compliance_audit.py`。
  * **ルート②（Cline無人代行）**: Actモード `gemini-4-hydrogen / None` で作成・実行・消去・監査まで実施。
* **Phase D（ログ解析リカバリー）**: Case B時はWebチャット継続で生ログ丸ごと貼付→司令塔が最小差分リカバリー指示を発行。
* **Phase E（三位一体監査＆Gate 5・自動総括クローズ）**: 改修完了・`master_compliance_audit.py` ALL GREEN・`git push` の直後に、`git push` ログを Web 司令塔へ貼付する。司令塔が自動でコンパクト4点総括（改修総括・波及チェック・`docs/guideline.md` / `docs/workflow.md` / `docs/instruction.md` / `AGENTS.md` ミラー群および `docs/changelog.md` の追従要否・Clear可否判定）を出力し、明文化不要なら Web・Cline 両チャットを Clear してクローズする。

---

## **⚙️ AI常時読込ルール（`AGENTS.md` / `CLAUDE.md` / `.clinerules`）の同期原則**
ルート直下の `AGENTS.md` を正本とし、`CLAUDE.md` および `.clinerules` はバイト単位で完全一致するミラーとして維持する。3ファイル間のズレ・肥大化（120行超）・ゾンビ規定は `python3 scripts/master_compliance_audit.py`（Gate 5）により毎回自動検知される。
