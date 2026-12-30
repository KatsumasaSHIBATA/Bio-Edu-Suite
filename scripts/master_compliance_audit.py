#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
Bio-Edu Suite 統合コンプライアンス診断システム (master_compliance_audit.py)
【100% 読み取り専用】
- 【1】全18画面 HTMLファイル診断（2025年版用語・絵文字・外箱DOM・v38.2フッター・モーダル・禁止通信）
- 【2】共通JSモジュール診断
- 【3】恒久保護アセット（聖域）維持確認
- 【4】憲法・ドキュメント整合性 自動監査ゲート（Gate 5: 3層SSOTミラー一致・行数肥大化・版数同期・ゾンビ規定スキャン）
"""
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent

TARGET_HTML_FILES = [
    "index.html",
    "1_Master_Mix_Studio.html",
    "2_Thermal_Cycler_Simulator.html",
    "3_Virtual_PCR_RFLP.html",
    "4_Sanger_Trace_Editor.html",
    "5_DNA_Alignment_Studio.html",
    "6_Alignment_Print_Studio.html",
    "7_Virtual_BLAST_Explorer.html",
    "8_Phylogenetic_Tree_Builder.html",
    "9_Morphometrics_Studio.html",
    "10_integrative_taxonomy_studio.html",
    "11_Comparative_Variant_Analyzer.html",
    "12_Statistical_Genetics_Lab.html",
    "13_Central_Dogma_Simulator.html",
    "14_Protein_Structure_Explorer.html",
    "lab_packs.html",
    "Human_Evolution_Lab.html",
    "Morphological_Evolution_Lab.html",
]

CUSTOM_PERSISTENCE_13 = {
    "4_Sanger_Trace_Editor.html",
    "5_DNA_Alignment_Studio.html",
    "6_Alignment_Print_Studio.html",
    "7_Virtual_BLAST_Explorer.html",
    "8_Phylogenetic_Tree_Builder.html",
    "9_Morphometrics_Studio.html",
    "10_integrative_taxonomy_studio.html",
    "11_Comparative_Variant_Analyzer.html",
    "12_Statistical_Genetics_Lab.html",
    "13_Central_Dogma_Simulator.html",
    "14_Protein_Structure_Explorer.html",
    "Human_Evolution_Lab.html",
    "Morphological_Evolution_Lab.html",
}
# React useEffect で全state変更を即時同期するため pagehide 必須対象から除外する画面
PAGEHIDE_EXEMPT_APPS = {"Human_Evolution_Lab.html"}

PERMANENT_ASSETS = {
    "arm.jpg",
    "skull.jpg",
    "print_materials",
    "cartridges",
    "images",
    "preset_db.js",
}

FORBIDDEN_TERMS = [
    (r"優性(?!種)", "「優性」→「顕性」（優性効果→顕性効果、優性分散→顕性分散）"),
    (r"劣性", "「劣性」→「潜性」"),
    (r"古細菌", "「古細菌」→「アーキア」"),
    (r"細胞性免疫", "「細胞性免疫」→ 削除語（自然免疫と獲得免疫の協調へ）"),
    (r"(?:体)?液性免疫", "「液性免疫/体液性免疫」→ 削除語（自然免疫と獲得免疫の協調へ）"),
    (r"血漿", "「血漿」→「血しょう」"),
    (r"[攪撹]乱", "「攪乱/撹乱」→「かく乱」"),
    (r"胚[囊嚢]", "「胚囊/胚嚢」→「胚のう」"),
    (r"1D配列", "「1D配列」→「塩基配列 / アミノ酸配列」"),
]

ALLOWED_SYMBOLS = set(
    "❶❷❸❹❺❻❼❽❾❿"
    "①②③④⑤⑥⑦⑧⑨⑩⑪⑫⑬⑭⑮⑯⑰⑱⑲⑳"
    "➡➔→←↑↓⇒⇔"
    "✕×"
    "✓✔"
    "★☆"
    "▲▼◀▶■●◆"
    "ⅠⅡⅢⅣⅤⅥⅦⅧⅨⅩ"
)

# Gate 5: 憲法整合性監査定義
CONSTITUTION_REQUIRED_FILES = [
    "AGENTS.md",
    "CLAUDE.md",
    ".clinerules",
    "docs/guideline.md",
    "docs/workflow.md",
    "docs/instruction.md",
    "docs/templates_ref.md",
    "docs/changelog.md",
]

CONSTITUTION_MIRROR_FILES = ["AGENTS.md", "CLAUDE.md", ".clinerules"]
CONSTITUTION_VERSION_SYNC_FILES = [
    "AGENTS.md",
    "docs/guideline.md",
    "docs/instruction.md",
    "docs/templates_ref.md",
]
CONSTITUTION_ACTIVE_SCAN_FILES = [
    "AGENTS.md",
    "CLAUDE.md",
    ".clinerules",
    "docs/guideline.md",
    "docs/workflow.md",
    "docs/instruction.md",
    "docs/templates_ref.md",
]
AGENTS_MAX_LINES = 120

CONSTITUTION_ZOMBIE_PATTERNS = [
    (r"gemini-3\.6-flash", "旧モデル名残存: gemini-3.6-flash"),
    (r"gemini-3\.8-flash", "旧モデル名残存: gemini-3.8-flash"),
    (r"gemini-3\.1-pro-preview", "旧モデル名残存: gemini-3.1-pro-preview"),
    (r"Claude 3\.7", "旧モデル名残存: Claude 3.7"),
    (r"4 Argon", "旧モデル名残存: 4 Argon"),
    (r"scripts/archive/", "廃止済み退避先規定の残存: scripts/archive/"),
    (r"全14アプリ", "旧画面数表記の残存: 全14アプリ（全18画面/複数画面へ統一）"),
    (r"[\"\']\[https?://", "コード内へのMarkdownリンク構文混入"),
]

AGENTS_FORBIDDEN_BUTTON_EMOJIS = ["☁", "📥", "👑", "📖"]


def find_decorative_emojis(text: str):
    found = []
    for ch in text:
        if ch in ALLOWED_SYMBOLS:
            continue
        cp = ord(ch)
        if (0x1F300 <= cp <= 0x1FAFF) or (cp in {0x26A0, 0x26A1, 0x2705, 0x2728, 0x2601, 0x260E}):
            found.append(ch)
    return list(dict.fromkeys(found))


def scan_html_file(filepath: Path):
    raw_content = filepath.read_text(encoding="utf-8", errors="ignore")

    def repl_newlines(m):
        return "\n" * m.group(0).count("\n")

    sanitized = re.sub(r"/\*[\s\S]*?\*/", repl_newlines, raw_content)
    sanitized = re.sub(r"<!--[\s\S]*?-->", repl_newlines, sanitized)

    lines = sanitized.splitlines()
    raw_lines = raw_content.splitlines()
    findings = []
    in_references = False

    for line_no, line in enumerate(lines, start=1):
        stripped = line.strip()
        if stripped.startswith("//"):
            continue

        if "<details" in stripped and ("References" in stripped or "Algorithms" in stripped):
            in_references = True
        if in_references:
            if "</details>" in stripped:
                in_references = False
            continue

        for pat, desc in FORBIDDEN_TERMS:
            if re.search(pat, stripped):
                findings.append((line_no, "Gate1:用語", desc, raw_lines[line_no - 1][:80]))

        emojis = find_decorative_emojis(stripped)
        if emojis:
            findings.append((line_no, "Gate2:絵文字", f"絵文字残存: {' '.join(emojis)}", raw_lines[line_no - 1][:80]))

        if "<svg" not in stripped and re.search(r"<(?:h[1-6]|p|label|li|th|td|button|span|div|a|input|select)[^>]*?\stitle=", stripped):
            findings.append((line_no, "Gate2:title属性", "data-tooltip未移行のtitle属性", raw_lines[line_no - 1][:80]))

        if re.search(r"【根拠：[^】]*】\s*</strong>\s*<br", stripped):
            findings.append((line_no, "Gate2:根拠<br>", "【根拠：〇〇】</strong>直後の<br>禁止（§6.1）", raw_lines[line_no - 1][:80]))

        if re.search(r"(?<![a-zA-Z0-9_.\$])alert\s*\(", stripped):
            findings.append((line_no, "Gate2:alert", "ネイティブ alert() の使用", raw_lines[line_no - 1][:80]))

        for forbidden in ["onSnapshot", "bio_edu_request_save", "beforeunload"]:
            if forbidden in stripped:
                findings.append((line_no, "Gate4:通信/イベント", f"禁止キーワード: {forbidden}", raw_lines[line_no - 1][:80]))

        if re.search(r"['\"]unload['\"]|\bonunload\b", stripped):
            findings.append((line_no, "Gate4:通信/イベント", "禁止イベント: unload（§7.3）", raw_lines[line_no - 1][:80]))

    for req_cls in ["sidebar", "main-wrapper", "header-container", "footer"]:
        if f'class="{req_cls}"' not in raw_content and f" {req_cls}" not in raw_content:
            findings.append((0, "Gate3:外箱DOM", f".{req_cls} クラスの欠落", "DOM構造確認"))

    if "Bio-Edu Suite v38.2" not in raw_content:
        ver_m = re.search(r"Bio-Edu Suite v[0-9]+\.[0-9]+", raw_content)
        current_v = ver_m.group(0) if ver_m else "表記なし"
        findings.append((0, "Gate3:フッター版数", f"版数不一致: {current_v} (期待値: v38.2)", "フッター表記"))

    for req_id in [
        "confirmModal",
        "accountModal",
        "modalLoggedOutView",
        "modalLoggedInView",
        "manualCloudSaveBtn",
        "manualCloudLoadBtn",
        "presetImportSection",
        "teacherPresetSection",
    ]:
        if f'id="{req_id}"' not in raw_content and f"id='{req_id}'" not in raw_content:
            findings.append((0, "Gate4:モーダル要素", f"必須要素 #{req_id} の欠落", "モーダル構造"))

    if "pwa_updater.js" not in sanitized:
        findings.append((0, "Gate4:PWA更新", "js/pwa_updater.js 未読込（§15.3）", "</body>直前の読込確認"))

    if filepath.name in CUSTOM_PERSISTENCE_13:
        m_flag = re.search(r"BIO_EDU_CUSTOM_PERSISTENCE\s*=\s*true", sanitized)
        m_ws = re.search(r'<script\b[^>]*src="[^"]*(?:workspace_sync|session_workspace)\.js', sanitized)
        if not m_flag:
            findings.append((0, "Gate4:永続化宣言", "BIO_EDU_CUSTOM_PERSISTENCE = true 未宣言（§7.3）", "専用永続化13画面"))
        elif m_ws and m_flag.start() > m_ws.start():
            findings.append((0, "Gate4:永続化順序", "BIO_EDU_CUSTOM_PERSISTENCE が共通JS読込より後（§7.3）", "読込順序確認"))
        for ev in ("bio_edu_cloud_synced", "bio_edu_preset_loaded"):
            if ev not in sanitized:
                findings.append((0, "Gate4:クラウド購読", f"{ev} リスナー未購読（§7.3 原則4）", "クラウド同期再描画"))
        if filepath.name not in PAGEHIDE_EXEMPT_APPS and "pagehide" not in sanitized:
            findings.append((0, "Gate4:退避経路", "pagehide 退避リスナー未検出（§7.3 原則3）", "遷移時自動退避"))

    return findings


def scan_js_files():
    js_findings = {}
    targets = [ROOT / "auth_sync.js"]
    for sub in ["js", "lib"]:
        d = ROOT / sub
        if d.exists():
            targets.extend(sorted(d.glob("*.js")))

    for jp in targets:
        if not jp.exists():
            continue
        raw_text = jp.read_text(encoding="utf-8", errors="ignore")

        def repl_newlines(m):
            return "\n" * m.group(0).count("\n")

        sanitized = re.sub(r"/\*[\s\S]*?\*/", repl_newlines, raw_text)
        lines = sanitized.splitlines()
        raw_lines = raw_text.splitlines()
        f_list = []
        for line_no, raw_line in enumerate(lines, start=1):
            line = raw_line.strip()
            if line.startswith("//"):
                continue

            for pat, desc in FORBIDDEN_TERMS:
                if re.search(pat, line):
                    f_list.append((line_no, "Gate1:用語", desc, raw_lines[line_no - 1][:80]))

            emojis = find_decorative_emojis(line)
            if emojis:
                f_list.append((line_no, "Gate2:絵文字", f"絵文字残存: {' '.join(emojis)}", raw_lines[line_no - 1][:80]))

            for forbidden in ["onSnapshot", "bio_edu_request_save"]:
                if forbidden in line:
                    f_list.append((line_no, "Gate4:禁止通信", forbidden, raw_lines[line_no - 1][:80]))

        if f_list:
            js_findings[str(jp.relative_to(ROOT))] = f_list
    return js_findings


def scan_constitution_ssot():
    issues = []

    # 5-1. 必須ファイル存在確認
    for rel in CONSTITUTION_REQUIRED_FILES:
        if not (ROOT / rel).exists():
            issues.append((rel, 0, "Gate5:欠落", f"必須憲法ファイルが存在しません: {rel}"))

    # 5-2. AGENTS.md / CLAUDE.md / .clinerules 完全ミラー一致 & 行数上限
    agents_path = ROOT / "AGENTS.md"
    if agents_path.exists():
        agents_text = agents_path.read_text(encoding="utf-8", errors="ignore")
        line_cnt = len(agents_text.splitlines())
        if line_cnt > AGENTS_MAX_LINES:
            issues.append(("AGENTS.md", 0, "Gate5:肥大化", f"行数超過: {line_cnt}行 (上限: {AGENTS_MAX_LINES}行)"))
        for mirror in CONSTITUTION_MIRROR_FILES[1:]:
            mp = ROOT / mirror
            if mp.exists() and mp.read_text(encoding="utf-8", errors="ignore") != agents_text:
                issues.append((mirror, 0, "Gate5:ミラー不一致", f"AGENTS.md と内容が一致しません（同期が必要）"))

    # 5-3. 主要憲法4ファイルのバージョン同期チェック
    detected_versions = {}
    for rel in CONSTITUTION_VERSION_SYNC_FILES:
        p = ROOT / rel
        if not p.exists():
            continue
        first_line = p.read_text(encoding="utf-8", errors="ignore").splitlines()[0] if p.stat().st_size > 0 else ""
        m = re.search(r"v(\d+\.\d+)", first_line)
        detected_versions[rel] = f"v{m.group(1)}" if m else "未検出"
    unique_vers = set(detected_versions.values())
    if len(unique_vers) > 1 or "未検出" in unique_vers:
        detail = ", ".join(f"{k}={v}" for k, v in detected_versions.items())
        issues.append(("憲法版数同期", 0, "Gate5:版数不整合", f"ファイル間で版数が一致しません ({detail})"))

    # 5-4. 現役憲法ファイルのゾンビ規定・破損構文・旧絵文字スキャン
    for rel in CONSTITUTION_ACTIVE_SCAN_FILES:
        p = ROOT / rel
        if not p.exists():
            continue
        lines = p.read_text(encoding="utf-8", errors="ignore").splitlines()
        for idx, line in enumerate(lines, start=1):
            for pat, desc in CONSTITUTION_ZOMBIE_PATTERNS:
                if re.search(pat, line):
                    issues.append((rel, idx, "Gate5:ゾンビ規定", desc))
            if rel in CONSTITUTION_MIRROR_FILES:
                for em in AGENTS_FORBIDDEN_BUTTON_EMOJIS:
                    if em in line:
                        issues.append((rel, idx, "Gate5:旧絵文字", f"ボタン表記の旧絵文字残存: {em}"))

    return issues, detected_versions


def main():
    print("=" * 80)
    print("🛡️  Bio-Edu Suite Master Compliance Diagnostic System (Read-Only Mode)")
    print("=" * 80)

    total_issues = 0

    print("\n【1. 全18画面 HTMLファイル 診断レポート】")
    for hname in TARGET_HTML_FILES:
        hp = ROOT / hname
        if not hp.exists():
            print(f"  ❌ {hname:<38} : ファイルが存在しません")
            total_issues += 1
            continue
        findings = scan_html_file(hp)
        if not findings:
            print(f"  ✅ {hname:<38} : 完全準拠 (指摘 0件)")
        else:
            total_issues += len(findings)
            print(f"\n  ⚠️  {hname:<38} : {len(findings)} 件の確認項目")
            for line_no, gate, desc, snippet in findings:
                loc = f"Line {line_no:<4}" if line_no > 0 else "全体  "
                print(f"       [{loc}] [{gate:<12}] {desc}")
                if line_no > 0:
                    print(f"              コード: {snippet.strip()}")

    print("\n" + "-" * 80)
    print("【2. 共通JSモジュール 診断レポート】")
    js_findings = scan_js_files()
    if not js_findings:
        print("  ✅ 全JSモジュール : 完全準拠 (指摘 0件)")
    else:
        for jname, f_list in js_findings.items():
            total_issues += len(f_list)
            print(f"\n  ⚠️  {jname:<38} : {len(f_list)} 件の確認項目")
            for line_no, gate, desc, snippet in f_list:
                print(f"       [Line {line_no:<4}] [{gate:<12}] {desc}")
                print(f"              コード: {snippet.strip()}")

    print("\n" + "-" * 80)
    print("【3. 恒久保護アセット（聖域）の維持確認】")
    for asset in sorted(PERMANENT_ASSETS):
        ap = ROOT / asset
        status = "保護維持（存在確認）" if ap.exists() else "未配置"
        print(f"  🛡️  {asset:<24} : {status}")

    print("\n" + "-" * 80)
    print("【4. 憲法・ドキュメント整合性 自動監査ゲート（Gate 5: 3層SSOT）】")
    const_issues, detected_vers = scan_constitution_ssot()
    agents_lines = len((ROOT / "AGENTS.md").read_text(encoding="utf-8", errors="ignore").splitlines()) if (ROOT / "AGENTS.md").exists() else 0
    if not const_issues:
        ver_label = next(iter(set(detected_vers.values())), "v?")
        print(f"  ✅ 憲法3層SSOT ({ver_label}) : 完全整合 (ミラー一致 / AGENTS.md {agents_lines}行 / ゾンビ規定 0件)")
    else:
        total_issues += len(const_issues)
        print(f"  ⚠️  憲法3層SSOT : {len(const_issues)} 件の整合性エラー")
        for fname, line_no, gate, desc in const_issues:
            loc = f"Line {line_no:<4}" if line_no > 0 else "全体  "
            print(f"       [{fname}] [{loc}] [{gate}] {desc}")

    print("=" * 80)
    if total_issues == 0:
        print("🎉 診断完了: ALL GREEN! 全18画面・共通JS (v38.2) および 憲法3層SSOT が完全準拠しています。")
        print("※本スクリプトは読み取り専用です。コードの書き換えは一切行われていません。")
        print("=" * 80)
        return 0
    else:
        print(f"📋 診断完了: 合計 {total_issues} 箇所の確認項目が検出されました（修正後に再実行してください）。")
        print("※本スクリプトは読み取り専用です。コードの書き換えは一切行われていません。")
        print("=" * 80)
        return 1


if __name__ == "__main__":
    sys.exit(main())
