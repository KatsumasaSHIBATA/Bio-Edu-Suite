# 📐 Bio-Edu Suite 実装用マスターテンプレート辞書 (v39.1)

本ファイルは、`docs/guideline.md` から分離した「実装・UI改修時のみ参照するHTML/CSS/JSコピペ用スニペット辞書」である。
日常の設計相談やロジック調査では読み込まず、共通UI・モーダル・PWA・ドロワー等を実装・修復する際のみ該当セクションを参照すること。

---

## §1. 標準インラインSVG・カラークラス（guideline.md 第2項）

```css
/* インラインSVGアイコン用 共通カラークラス */
.svg-hint { color: var(--warning); }   /* 気づき・推奨用 (#f39c12) */
.svg-info { color: inherit; }          /* 情報・ルール用 (親要素のテキスト色を継承) */
.svg-danger { color: var(--danger); }  /* 警告・エラー用 (#e74c3c) */
.header-icon { width: 24px; height: 24px; flex-shrink: 0; }
```

* **気づき（ライトバルブ / `.svg-hint`）**:
  `<svg class="svg-hint" xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18h6"/><path d="M10 22h4"/><path d="M15.09 14c.18-.98.65-1.74 1.41-2.5A4.65 4.65 0 0 0 18 8 6 6 0 0 0 6 8c0 1.45.62 2.84 1.5 3.5.76.76 1.23 1.52 1.41 2.5"/></svg>`
* **情報（インフォメーション / `.svg-info`）**:
  `<svg class="svg-info" xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/></svg>`
* **[実行] ボタン**:
  `<svg class="btn-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><polygon points="5 3 19 12 5 21 5 3"></polygon></svg>`
* **[データ読込 / D&D] エリア（ドキュメント＋矢印型）**:
  `<svg class="btn-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="12" y1="18" x2="12" y2="12"/><line x1="9" y1="15" x2="15" y2="15"/></svg>`
* **[コピー] ボタン（二重シート型）**:
  `<svg class="btn-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path></svg>`
* **[保存 / ダウンロード] ボタン（フロッピー型）**:
  `<svg class="btn-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z"></path><polyline points="17 21 17 13 7 13 7 21"></polyline><polyline points="7 3 7 8 15 8"></polyline></svg>`
* **PHASE 1 (ダッシュボード)**:
  `<svg class="header-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><rect x="3" y="3" width="7" height="7"></rect><rect x="14" y="3" width="7" height="7"></rect><rect x="14" y="14" width="7" height="7"></rect><rect x="3" y="14" width="7" height="7"></rect></svg>`
* **PHASE 2 (Wet-Lab / 分子生物学的処理)**:
  `<svg class="header-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M8 3c0 4.5 8 4.5 8 9s-8 4.5-8 9"/><path d="M16 3c0 4.5-8 4.5-8 9s8 4.5 8 9"/><path d="M10 7.5h4M10 16.5h4"/></svg>`
* **PHASE 3 (Dry-Lab / 系統・形態解析)**:
  `<svg class="header-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M3 21h18L3 3z"/><path d="M7 21v-2M11 21v-2M15 21v-2"/></svg>`
* **PHASE 4 (統合検証ルーム)**:
  `<svg class="header-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M12 3v18M8 21h8M4 7h16"/><path d="M4 7l-2 5h4z"/><path d="M20 7l-2 5h4z"/></svg>`
* **PHASE 5 (統計遺伝学ラボ)**:
  `<svg class="header-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M3 21h18"/><path d="M7 21V10M12 21V4M17 21V14"/></svg>`
* **PHASE 6 (分子構造・セントラルドグマ / 六角形)**:
  `<svg class="header-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/><polyline points="3.27 6.96 12 12.01 20.73 6.96"/><line x1="12" y1="22.08" x2="12" y2="12"/></svg>`
* **EXTRA (Lab Packs用・アーカイブ型)**:
  `<svg class="header-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><rect x="3" y="4" width="18" height="4" rx="2" ry="2"/><path d="M5 8v10a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8"/><path d="M10 12h4"/></svg>`

---

## §2. テーマカラーCSS変数（guideline.md 第3項）

```css
:root {
  --primary: #2c3e50;
  --secondary: #34495e;
  --bg-color: #f0f3f4;
  --card-bg: #ffffff;
  --text-main: #2c3e50;
  --text-muted: #7f8c8d;
  --border-color: #bdc3c7;
  --success: #27ae60;
  --danger: #e74c3c;
  --warning: #f39c12;
  /* --phase-color: Phase 1&2:#1abc9c / Phase 3:#3498db / Phase 4:#8e44ad / Phase 5:#e74c3c / Phase 6:#e67e22 / Extra:#f1c40f */
}
```

---

## §3. グローバル・ドロワー（Peg Menu）＆外箱テンプレート（guideline.md 第5項）

```css
* { box-sizing: border-box; }
body, .card, p, div, .bench-tip, .step-up-card, .rationale-text, .assist-panel, .dynamic-hint {
    word-break: normal; overflow-wrap: anywhere; line-height: 1.6;
}
.label-title, .no-wrap { white-space: nowrap; }

body { display: flex; margin: 0; overflow: hidden; background-color: var(--bg-color); }
.main-wrapper {
    flex: 1; margin-left: 60px; display: flex; flex-direction: column;
    height: 100dvh; max-height: 100dvh; overflow-y: auto; overflow-x: hidden;
    position: relative; width: 100%; box-sizing: border-box;
    transition: margin-left 0.4s cubic-bezier(0.25, 1, 0.5, 1);
}
.card, .sample-thumbnail { will-change: transform; backface-visibility: hidden; }

.header-container {
    width: 100%; background: #1a252f; border-bottom: 4px solid var(--phase-color);
    z-index: 30; box-shadow: 0 2px 10px rgba(0,0,0,0.15); flex-shrink: 0;
    padding-top: env(safe-area-inset-top, 0px);
}
.header {
    width: 100%; margin: 0; padding: 12px 24px; box-sizing: border-box;
    display: flex; align-items: center; justify-content: space-between;
}
.header-left { display: flex; align-items: center; gap: 12px; flex: 1; justify-content: flex-start; }
.header h1 { margin: 0; font-size: 20px; font-weight: 700; color: #fff; white-space: nowrap; display: flex; align-items: center; gap: 8px; }
.header p { margin: 4px 0 0 0; font-size: 11px; color: var(--phase-color); font-weight: 600; }
.header-right { display: flex; justify-content: flex-end; }
.header-right .btn-primary, .header-right .account-btn {
    display: flex; align-items: center; gap: 6px; padding: 6px 16px;
    font-size: 12px; border-radius: 20px; white-space: nowrap;
}
@media (max-width: 768px) {
    .header-right .btn-text { display: none; }
    .header-right .btn-primary, .header-right .account-btn {
        padding: 8px; border-radius: 50%; width: 36px; height: 36px; justify-content: center; font-size: 16px;
    }
}

.sidebar {
    position: fixed; top: 0; left: 0; bottom: 0; width: 60px;
    background-color: var(--primary); color: white; display: flex; flex-direction: column;
    z-index: 1002; transition: width 0.4s cubic-bezier(0.25, 1, 0.5, 1), left 0.4s cubic-bezier(0.25, 1, 0.5, 1);
    box-shadow: 4px 0 15px rgba(0,0,0,0.1); overflow-x: hidden;
    scrollbar-width: none; -ms-overflow-style: none;
    padding-top: env(safe-area-inset-top, 0px); padding-bottom: env(safe-area-inset-bottom, 0px);
}
.sidebar::-webkit-scrollbar { display: none; }

.sidebar-header {
    height: 60px; display: flex; align-items: center; justify-content: flex-end; padding-right: 12px;
    border-bottom: 1px solid rgba(255,255,255,0.05); flex-shrink: 0;
}
.sidebar .hamburger-btn {
    background: transparent; border: none; color: #fff; cursor: pointer; padding: 6px;
    display: flex; align-items: center; justify-content: center; border-radius: 4px; transition: background 0.2s;
}
.sidebar .hamburger-btn:hover { background: rgba(255, 255, 255, 0.1); color: #fff; }
.sidebar .hamburger-btn .icon-menu { display: block; color: inherit; }
.sidebar .hamburger-btn .icon-close { display: none; color: inherit; }
.sidebar:hover .hamburger-btn .icon-menu { display: block; }
.sidebar:hover .hamburger-btn .icon-close { display: none; }
.sidebar.pinned .hamburger-btn .icon-menu, .sidebar.open .hamburger-btn .icon-menu { display: none; }
.sidebar.pinned .hamburger-btn .icon-close, .sidebar.open .hamburger-btn .icon-close { display: block; }

.mobile-hamburger {
    display: none; background: transparent; border: none; color: #fff;
    cursor: pointer; padding: 4px; border-radius: 4px; margin-left: -8px;
}
.mobile-hamburger:hover { background: rgba(255, 255, 255, 0.1); color: #fff; }

.nav-menu { flex: 1; padding: 15px 0; overflow-y: auto; overflow-x: hidden; scrollbar-width: none; -ms-overflow-style: none; }
.nav-menu::-webkit-scrollbar { display: none; }
.nav-header {
    font-size: 11px; font-weight: bold; color: var(--phase-color); padding: 15px 20px 5px;
    text-transform: uppercase; letter-spacing: 1px; white-space: nowrap; opacity: 0;
    border-top: 1px solid transparent; transition: opacity 0.3s, border-top-color 0.25s ease;
}
.sidebar:hover .nav-header, .sidebar.pinned .nav-header, .sidebar.open .nav-header { opacity: 1; }
.sidebar .nav-menu .nav-header, .sidebar .sidebar-footer-actions {
    border-top: 1px solid transparent; transition: border-top-color 0.25s ease;
}
.sidebar:hover .nav-menu .nav-header, .sidebar.pinned .nav-menu .nav-header, .sidebar.open .nav-menu .nav-header,
.sidebar:hover .sidebar-footer-actions, .sidebar.pinned .sidebar-footer-actions, .sidebar.open .sidebar-footer-actions {
    border-top-color: rgba(255, 255, 255, 0.05);
}
.sidebar .nav-menu .nav-header.p1, .sidebar .nav-menu .nav-header:first-child { border-top: none; }

.sidebar .nav-menu .nav-item {
    padding: 12px 20px 12px 16px; border-left: 4px solid transparent;
    display: flex; align-items: center; gap: 15px; width: 100%; box-sizing: border-box;
    color: #bdc3c7; text-decoration: none; font-size: 13px; transition: 0.2s; white-space: nowrap;
}
.nav-item svg { width: 20px; height: 20px; flex-shrink: 0; }
.nav-text, .sidebar-action-text { opacity: 0; transition: opacity 0.3s cubic-bezier(0.25, 1, 0.5, 1); }
.sidebar:hover .nav-text, .sidebar.pinned .nav-text, .sidebar.open .nav-text,
.sidebar:hover .sidebar-action-text, .sidebar.pinned .sidebar-action-text, .sidebar.open .sidebar-action-text { opacity: 1; }
.nav-item:hover { background-color: rgba(255,255,255,0.05); color: white; }
.nav-item.active { border-left: 4px solid var(--phase-color); padding-left: 16px; color: white; background-color: rgba(255,255,255,0.05); font-weight: bold; }

.nav-header.p1, .nav-header.p2 { color: #1abc9c; }
.nav-item.p1:hover, .nav-item.p1.active, .nav-item.p2:hover, .nav-item.p2.active { color: #1abc9c; border-left-color: #1abc9c; background-color: rgba(255,255,255,0.05); font-weight: bold; }
.nav-header.p3 { color: #3498db; }
.nav-item.p3:hover, .nav-item.p3.active { color: #3498db; border-left-color: #3498db; background-color: rgba(255,255,255,0.05); font-weight: bold; }
.nav-header.p4 { color: #8e44ad; }
.nav-item.p4:hover, .nav-item.p4.active { color: #8e44ad; border-left-color: #8e44ad; background-color: rgba(255,255,255,0.05); font-weight: bold; }
.nav-header.p5 { color: #e74c3c; }
.nav-item.p5:hover, .nav-item.p5.active { color: #e74c3c; border-left-color: #e74c3c; background-color: rgba(255,255,255,0.05); font-weight: bold; }
.nav-header.p6 { color: #e67e22; }
.nav-item.p6:hover, .nav-item.p6.active { color: #e67e22; border-left-color: #e67e22; background-color: rgba(255,255,255,0.05); font-weight: bold; }
.nav-header.extra { color: #f1c40f; }
.nav-item.extra:hover, .nav-item.extra.active { color: #f1c40f; border-left-color: #f1c40f; background-color: rgba(255,255,255,0.05); font-weight: bold; }

.sidebar-footer-actions { padding: 10px 0; }
.sidebar-action-btn {
    display: flex; align-items: center; width: 100%; box-sizing: border-box;
    gap: 15px; padding: 12px 20px; background: transparent; border: none;
    color: #bdc3c7; cursor: pointer; text-align: left; transition: 0.2s; font-size: 13px; white-space: nowrap;
}
.sidebar-action-btn svg { width: 20px; height: 20px; flex-shrink: 0; }
.sidebar-action-btn:hover { background: rgba(255,255,255,0.05); color: #fff; }
.sidebar-action-btn.danger:hover { color: var(--danger); }

@media (min-width: 1025px) {
    .sidebar:hover, .sidebar.pinned { width: 280px; }
    .mobile-hamburger { display: none; }
}
@media (max-width: 1024px) {
    .sidebar { left: -280px; width: 280px; }
    .sidebar.open { left: 0; }
    .main-wrapper { margin-left: 0; padding-left: 0; }
    .sidebar-header { display: none; }
    .mobile-hamburger { display: flex; align-items: center; justify-content: center; }
}

.footer {
    width: 100%; background: #1a252f;
    padding: 15px 20px calc(15px + env(safe-area-inset-bottom, 0px)) 20px;
    text-align: center; font-size: 11px; color: #7f8c8d; letter-spacing: 1px;
    margin-top: auto; border-top: 1px solid #2c3e50; flex-shrink: 0;
}
```

```javascript
function toggleSidebarPin() {
    const sidebar = document.querySelector('.sidebar');
    const overlay = document.querySelector('.sidebar-overlay');
    const isMobile = window.innerWidth <= 1024;
    if (!isMobile) {
        sidebar.classList.toggle('pinned');
        const isPinned = sidebar.classList.contains('pinned');
        document.body.classList.toggle('has-pinned-sidebar', isPinned);
        localStorage.setItem('bio_edu_sidebar_pinned', isPinned);
    } else {
        sidebar.classList.toggle('open');
        if (overlay) overlay.classList.toggle('open', sidebar.classList.contains('open'));
    }
}

document.addEventListener('DOMContentLoaded', () => {
    const isMobile = window.innerWidth <= 1024;
    if (!isMobile && localStorage.getItem('bio_edu_sidebar_pinned') === 'true') {
        const sidebar = document.querySelector('.sidebar');
        if (sidebar) {
            sidebar.classList.add('pinned');
            document.body.classList.add('has-pinned-sidebar');
        }
    }
});

function openFeedbackForm() {
    const baseUrl = "[https://docs.google.com/forms/d/e/YOUR_FORM_ID/viewform](https://docs.google.com/forms/d/e/YOUR_FORM_ID/viewform)";
    const appName = document.title;
    window.open(`${baseUrl}?entry.12345678=${encodeURIComponent(appName)}`, '_blank');
}
```

```html
<!-- 外箱HTML構造（全アプリ共通） -->
<div class="sidebar-overlay" onclick="toggleSidebarPin(); triggerHapticFeedback();"></div>

<div class="sidebar">
  <div class="sidebar-header">
    <button class="hamburger-btn" onclick="toggleSidebarPin(); triggerHapticFeedback();" aria-label="メニューを開く/閉じる">
      <svg class="icon-menu" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><line x1="3" y1="12" x2="21" y2="12"></line><line x1="3" y1="6" x2="21" y2="6"></line><line x1="3" y1="18" x2="21" y2="18"></line></svg>
      <svg class="icon-close" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
    </button>
  </div>
  <div class="nav-menu">
    <!-- 各Phase見出し（.nav-header.p1〜.extra）と各アプリリンク（.nav-item） -->
  </div>
  <div class="sidebar-footer-actions">
    <button class="sidebar-action-btn" onclick="openFeedbackForm(); triggerHapticFeedback();">
      <svg class="nav-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path></svg>
      <span class="sidebar-action-text">ご意見・フィードバック</span>
    </button>
    <button class="sidebar-action-btn danger" onclick="confirmDataReset(); triggerHapticFeedback();">
      <svg class="nav-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path></svg>
      <span class="sidebar-action-text">データを初期化</span>
    </button>
  </div>
</div>

<div class="main-wrapper">
  <div class="header-container">
    <div class="header">
      <div class="header-left">
        <button class="mobile-hamburger" onclick="toggleSidebarPin(); triggerHapticFeedback();" aria-label="メニューを開く">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><line x1="3" y1="12" x2="21" y2="12"></line><line x1="3" y1="6" x2="21" y2="6"></line><line x1="3" y1="18" x2="21" y2="18"></line></svg>
        </button>
        <div class="header-title-group">
          <h1>
            <svg class="header-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">...</svg>
            アプリ名をここに記述
          </h1>
          <p>Bio-Edu Suite: Phase X / サブタイトル</p>
        </div>
      </div>
      <div class="header-right">
        <button id="accountBtn" class="account-btn" onclick="openAccountSettings(); triggerHapticFeedback();" data-tooltip="ルーム・同期設定">
          <svg id="accountUserIcon" class="account-user-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg>
          <span id="accountStatusText" class="btn-text" style="font-size: 13px; font-weight: bold; color: #bdc3c7;">ローカル保存中</span>
        </button>
      </div>
    </div>
  </div>
  <div class="content-area"><!-- 各アプリ本体 --></div>
  <div class="footer">
    &copy; 2026 Bio-Edu Suite v38.2 | Developed for Bioinformatics &amp; Wet-Lab Education
  </div>
</div>
```

---

## §4. 教育的UIモジュール CSS / JS（guideline.md 第6項）

```css
/* Rationale ポップオーバー */
.rationale-btn { background: var(--phase-color); color: white; border-radius: 50%; width: 16px; height: 16px; display: inline-flex; align-items: center; justify-content: center; font-size: 11px; cursor: pointer; margin-left: 5px; border: none; font-weight: bold; transition: 0.2s; flex-shrink: 0; }
.rationale-btn:hover { transform: scale(1.1); filter: brightness(1.2); }
.rationale-text { position: fixed; background: #fef9e7; border: 1px solid var(--warning); padding: 12px; border-radius: 6px; font-size: 11px; color: #7e5109; line-height: 1.5; box-shadow: 0 4px 15px rgba(0,0,0,0.2); z-index: 9000; width: max-content; max-width: min(320px, calc(100vw - 24px)); opacity: 0; visibility: hidden; transition: opacity 0.2s, transform 0.2s; transform: translateY(-10px); margin: 0; pointer-events: none; box-sizing: border-box; }
.rationale-text.show { opacity: 1; visibility: visible; transform: translateY(0); pointer-events: auto; }
.rationale-text strong { color: #d35400; display: block; margin-bottom: 4px; font-size: 12px; }
.rationale-text::after { content: ''; position: absolute; border-width: 6px; border-style: solid; left: var(--arrow-left, 50%); }
.rationale-text.arrow-top::after { top: -12px; border-color: transparent transparent #fef9e7 transparent; }
.rationale-text.arrow-bottom::after { bottom: -12px; border-color: #fef9e7 transparent transparent transparent; }
.rationale-text::before { content: ''; position: absolute; border-width: 7px; border-style: solid; left: calc(var(--arrow-left, 50%) - 1px); }
.rationale-text.arrow-top::before { top: -14px; border-color: transparent transparent var(--warning) transparent; }
.rationale-text.arrow-bottom::before { bottom: -14px; border-color: var(--warning) transparent transparent transparent; }

/* 現場のコツ / アシストパネル / ツールチップ / トースト / 動的ヒント / ステップアップ */
.bench-tip { background: #f0f8ff; border-left: 4px solid #3498db; padding: 12px 15px; border-radius: 0 4px 4px 0; font-size: 12px; color: var(--text-main); line-height: 1.6; margin: 15px 0; box-shadow: 0 2px 5px rgba(0,0,0,0.02); }
.bench-tip strong { color: #2980b9; display: flex; align-items: center; gap: 6px; margin-bottom: 4px; font-size: 13px; }
.assist-panel { background: #fadbd8; border-left: 4px solid var(--danger); padding: 15px; margin-top: 15px; border-radius: 4px; }
.assist-title { font-weight: bold; color: #c0392b; display: flex; align-items: center; gap: 5px; font-size: 14px; }
.assist-reason { font-size: 13px; color: #7f8c8d; margin-top: 5px; }
.assist-fix { font-size: 13px; color: var(--primary); font-weight: bold; margin-top: 8px; background: #fff; padding: 10px; border-radius: 4px; border: 1px solid var(--danger); }
.custom-tooltip { position: fixed; top: 0; left: 0; background: rgba(44, 62, 80, 0.95); color: #fff; padding: 6px 10px; border-radius: 4px; font-size: 11px; pointer-events: none; z-index: 9999; opacity: 0; transition: opacity 0.2s; box-shadow: 0 2px 5px rgba(0,0,0,0.2); font-weight: normal; line-height: 1.4; display: none; white-space: normal; width: max-content; max-width: min(320px, 90vw); text-align: center; box-sizing: border-box; }
.custom-tooltip::after { content: ''; position: absolute; border-width: 5px; border-style: solid; left: 50%; transform: translateX(-50%); }
.custom-tooltip.show-top::after { top: 100%; border-color: rgba(44, 62, 80, 0.95) transparent transparent transparent; }
.custom-tooltip.show-bottom::after { bottom: 100%; border-color: transparent transparent rgba(44, 62, 80, 0.95) transparent; }
#toast { position: fixed; bottom: 30px; left: 50%; transform: translateX(-50%) translateY(100px); background: var(--success); color: white; padding: 12px 24px; border-radius: 30px; font-weight: bold; font-size: 13px; box-shadow: 0 4px 15px rgba(0,0,0,0.2); opacity: 0; transition: all 0.3s cubic-bezier(0.68, -0.55, 0.265, 1.55); z-index: 100000; pointer-events: none; text-align: center; max-width: 90vw; box-sizing: border-box; word-break: auto-phrase; }
#toast.show { transform: translateX(-50%) translateY(0); opacity: 1; }
#toast.error { background: var(--danger); }
#toast.warning { background: var(--warning); color: #7e5109; }
#toast.info { background: var(--phase-color); }
.dynamic-hint { background: #fdf2f2; border: 1px solid #f8d7da; color: #721c24; padding: 10px 12px; border-radius: 6px; font-weight: bold; font-size: 11px; text-align: left; }
.step-up-card { background: #f8f9fa; border: 1px solid #d1d5db; padding: 20px; border-radius: 8px; margin-top: 25px; color: #2c3e50; box-shadow: 0 2px 4px rgba(0,0,0,0.02); }
.step-up-card h3 { color: #2c3e50; margin-top: 0; font-size: 15px; display: flex; align-items: center; border-bottom: 1px solid #e5e7eb; padding-bottom: 10px; margin-bottom: 12px; }
.step-up-card h3 svg { margin-right: 8px; width: 20px; height: 20px; flex-shrink: 0; }
.step-up-card h3 span { font-size: 0.8em; opacity: 0.7; margin-left: 8px; font-weight: normal; }
.step-up-card p { margin: 0; font-size: 13px; line-height: 1.6; }
.step-up-card p span { display: block; margin-top: 4px; }
.step-up-card p span:first-of-type { margin-top: 6px; }
```

```javascript
function toggleRationale(event, id) {
  event.stopPropagation();
  const el = document.getElementById(id);
  const btn = event.currentTarget;
  const isShown = el.classList.contains('show');
  document.querySelectorAll('.rationale-text').forEach(e => e.classList.remove('show', 'arrow-top', 'arrow-bottom'));
  if (!isShown) {
    if (el.parentNode !== document.body) document.body.appendChild(el);
    el.style.top = '0px'; el.style.left = '0px';
    el.classList.add('show');
    const elHeight = el.offsetHeight;
    const elWidth = el.offsetWidth;
    const rect = btn.getBoundingClientRect();
    let topPos = rect.bottom + 12;
    let arrowClass = 'arrow-top';
    if (rect.bottom + elHeight + 20 > window.innerHeight) {
      topPos = rect.top - elHeight - 12;
      arrowClass = 'arrow-bottom';
    }
    el.classList.add(arrowClass);
    el.style.top = topPos + 'px';
    let leftPos = rect.left - (elWidth / 2) + (rect.width / 2);
    if (leftPos + elWidth > window.innerWidth) leftPos = window.innerWidth - elWidth - 10;
    if (leftPos < 10) leftPos = 10;
    el.style.left = leftPos + 'px';
    el.style.setProperty('--arrow-left', (rect.left - leftPos + (rect.width / 2) - 6) + 'px');
  }
}
document.addEventListener('click', (e) => {
  if (!e.target.closest('.rationale-text') && !e.target.closest('.rationale-btn')) {
    document.querySelectorAll('.rationale-text').forEach(el => el.classList.remove('show', 'arrow-top', 'arrow-bottom'));
  }
});
document.addEventListener('scroll', () => {
  document.querySelectorAll('.rationale-text').forEach(el => el.classList.remove('show', 'arrow-top', 'arrow-bottom'));
}, true);

function initTooltips() {
  const tooltip = document.createElement('div');
  tooltip.className = 'custom-tooltip';
  document.body.appendChild(tooltip);
  document.body.addEventListener('mouseover', (e) => {
    const target = e.target.closest('[data-tooltip]');
    if (target && !target.classList.contains('rationale-btn')) {
      tooltip.innerHTML = target.getAttribute('data-tooltip');
      tooltip.style.display = 'block';
      const rect = target.getBoundingClientRect();
      const ttRect = tooltip.getBoundingClientRect();
      let topPos = rect.top - ttRect.height - 8;
      let leftPos = rect.left + (rect.width / 2);
      let arrowClass = 'show-top';
      if (topPos < 0) { topPos = rect.bottom + 8; arrowClass = 'show-bottom'; }
      if (leftPos - ttRect.width / 2 < 5) leftPos = 5 + ttRect.width / 2;
      else if (leftPos + ttRect.width / 2 > window.innerWidth - 5) leftPos = window.innerWidth - ttRect.width / 2 - 5;
      tooltip.className = `custom-tooltip ${arrowClass}`;
      tooltip.style.top = topPos + 'px';
      tooltip.style.left = leftPos + 'px';
      tooltip.style.transform = 'translateX(-50%)';
      tooltip.style.opacity = '1';
    }
  });
  document.body.addEventListener('mouseout', (e) => {
    if (e.target.closest('[data-tooltip]')) {
      tooltip.style.opacity = '0';
      setTimeout(() => { if (tooltip.style.opacity === '0') tooltip.style.display = 'none'; }, 200);
    }
  });
}
```

---

## §5. システム必須モーダルHTML / JS（guideline.md 第8項）

```html
<div class="modal-overlay" id="confirmModal">
  <div class="modal-content" style="max-width: 400px; border-top: none; text-align: center;">
    <div class="modal-body" style="padding: 30px 20px 10px;">
      <svg class="svg-danger" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="width: 42px; height: 42px; margin-bottom: 12px; opacity: 0.9;"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="8" x2="12" y2="12"></line><line x1="12" y1="16" x2="12.01" y2="16"></line></svg>
      <h3 id="confirmTitle" style="margin: 0 0 10px 0; font-size: 16px; color: var(--primary);">確認</h3>
      <div id="confirmMessage" style="font-size: 13px; line-height: 1.6; color: var(--text-main);"></div>
    </div>
    <div class="modal-footer" style="border-top: none; background: white; justify-content: center; gap: 12px; padding-bottom: 30px;">
      <button class="btn btn-secondary" onclick="closeConfirm(); triggerHapticFeedback();">キャンセル</button>
      <button class="btn" id="confirmOkBtn" style="background: var(--danger); color: white;">実行する</button>
    </div>
  </div>
</div>

<div class="modal-overlay" id="accountModal">
  <div class="modal-content" style="max-width: 400px;">
    <div class="modal-header">
      <h3 style="margin: 0; font-size: 16px;">ルーム接続・クラウド同期・課題設定</h3>
      <button class="modal-close" onclick="closeAccountSettings(); triggerHapticFeedback();" data-tooltip="閉じる">
        <svg class="btn-icon" style="margin:0;" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M18 6L6 18M6 6l12 12"/></svg>
      </button>
    </div>
    <div class="modal-body" style="padding: 20px;">
      <div id="modalLoggedOutView">
        <div style="display: flex; align-items: center; gap: 8px; margin-bottom: 10px;">
          <span style="font-size: 14px; font-weight: bold; color: var(--text-main);"><svg class="btn-icon" style="width:16px;height:16px;vertical-align:-3px;margin-right:4px;" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>ローカル自動保存モード（端末内保存）</span>
        </div>
        <p style="font-size: 12px; color: var(--text-muted); margin: 0 0 12px 0; line-height: 1.6;">
          日常の作業は通信なしで端末内に自動保存されます。班での共有や別端末への引き継ぎを行う場合は、ルームコードとIDを入力して入室してください。
        </p>
        <div style="display: flex; flex-direction: column; gap: 8px; margin-bottom: 12px;">
          <input type="text" id="roomCodeInput" placeholder="ルームコード (例: BIO-101)" style="width: 100%; padding: 8px 12px; border: 1px solid var(--border-color); border-radius: 4px; font-size: 13px;">
          <input type="text" id="participantIdInput" placeholder="参加者ID (例: Team-A / No-12)" style="width: 100%; padding: 8px 12px; border: 1px solid var(--border-color); border-radius: 4px; font-size: 13px;">
        </div>
        <button class="btn btn-primary" style="width: 100%; justify-content: center;" onclick="if(window.joinRoom) window.joinRoom(); triggerHapticFeedback();">ルームに入室する</button>
      </div>

      <div id="modalLoggedInView" style="display: none;">
        <div style="display: flex; align-items: center; gap: 8px; margin-bottom: 10px;">
          <span id="syncStatusBadge" style="font-size: 14px; font-weight: bold; color: var(--phase-color);"><svg class="btn-icon" style="width:12px;height:12px;vertical-align:-1px;margin-right:4px;" viewBox="0 0 24 24" fill="currentColor" stroke="none" aria-hidden="true"><circle cx="12" cy="12" r="8"/></svg>ルーム接続中</span>
        </div>
        <div style="background: #f8f9fa; border: 1px solid #e1e8ed; border-radius: 6px; padding: 12px; margin-bottom: 12px;">
          <div id="userNameDisplay" style="font-weight: bold; font-size: 14px; color: var(--primary);"></div>
          <div id="userEmailDisplay" style="font-size: 11px; color: var(--text-muted); margin-top: 2px;"></div>
          <div id="syncStatusNote" style="font-size: 11px; color: var(--danger); margin-top: 6px; display: none;"></div>
        </div>
        <div style="display: flex; flex-direction: column; gap: 8px; margin-bottom: 16px;">
          <button id="manualCloudSaveBtn" class="btn btn-primary" style="width: 100%; justify-content: center;" onclick="if(window.manualSaveToCloud) window.manualSaveToCloud(); triggerHapticFeedback();">
            <svg class="btn-icon" style="width:16px;height:16px;margin-right:6px;" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 10h-1.26A8 8 0 1 0 9 20h9a5 5 0 0 0 0-10z"/><polyline points="16 16 12 12 8 16"/><line x1="12" y1="12" x2="12" y2="21"/></svg>現在の作業をクラウドに保存
          </button>
          <button id="manualCloudLoadBtn" class="btn btn-secondary" style="width: 100%; justify-content: center;" onclick="if(window.manualLoadFromCloud) window.manualLoadFromCloud(); triggerHapticFeedback();">
            <svg class="btn-icon" style="width:16px;height:16px;margin-right:6px;" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>クラウドから作業を復元
          </button>
        </div>
        <button class="btn btn-secondary" style="width: 100%; justify-content: center; color: var(--danger); border-color: #f5b7b1;" onclick="if(window.leaveRoom) window.leaveRoom(); else if(window.handleLogout) window.handleLogout(); triggerHapticFeedback();">ルームから退出する</button>
      </div>

      <div id="presetImportSection" style="margin-top: 16px; padding-top: 16px; border-top: 1px solid #e1e8ed;">
        <div style="font-size: 12px; font-weight: bold; color: var(--primary); margin-bottom: 8px;"><svg class="btn-icon" style="width:15px;height:15px;vertical-align:-2px;margin-right:4px;" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>課題データを読込（教員プリセット展開）</div>
        <div style="display: flex; gap: 8px;">
          <input type="text" id="presetTaskCodeInput" placeholder="課題コード (例: TASK-01)" style="flex: 1; padding: 8px 10px; border: 1px solid var(--border-color); border-radius: 4px; font-size: 13px;">
          <button id="importPresetBtn" class="btn btn-secondary" onclick="if(window.importMasterPreset) window.importMasterPreset(); triggerHapticFeedback();">読込</button>
        </div>
      </div>

      <div id="teacherPresetSection" style="display: none; margin-top: 16px; padding-top: 16px; border-top: 2px dashed var(--warning);">
        <div style="font-size: 12px; font-weight: bold; color: #d35400; margin-bottom: 8px;"><svg class="btn-icon" style="width:15px;height:15px;vertical-align:-2px;margin-right:4px;" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="8" r="7"/><polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88"/></svg>教員専用：現在の画面データを課題として発行</div>
        <div style="display: flex; gap: 8px;">
          <input type="text" id="publishTaskCodeInput" placeholder="発行コード (例: TASK-01)" style="flex: 1; padding: 8px 10px; border: 1px solid var(--warning); border-radius: 4px; font-size: 13px;">
          <button id="publishPresetBtn" class="btn btn-primary" style="background: var(--warning); border-color: var(--warning); color: #fff;" onclick="if(window.registerMasterPreset) window.registerMasterPreset(); triggerHapticFeedback();">登録・発行</button>
        </div>
      </div>
    </div>
  </div>
</div>
```

```javascript
function openAccountSettings() { document.getElementById('accountModal').style.display = 'flex'; }
function closeAccountSettings() { document.getElementById('accountModal').style.display = 'none'; }
```

---

## §6. 共通UIコンポーネント・References（guideline.md 第9項）

```css
.drop-zone { border: 2px dashed var(--border-color); border-radius: 8px; padding: 16px; background: #f8f9fa; display: flex; flex-direction: row; flex-wrap: nowrap; align-items: center; justify-content: center; gap: 8px; width: 100%; max-width: 450px; min-height: 60px; box-sizing: border-box; cursor: pointer; transition: 0.2s; overflow: hidden; }
.drop-zone p { margin: 0; font-size: 12px; font-weight: bold; color: var(--text-muted); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; pointer-events: none; }
.drop-zone svg { flex-shrink: 0; }
.paste-area { border: 1px solid var(--border-color); border-radius: 4px; padding: 12px; background: #fdfefe; width: 100%; max-width: 450px; min-height: 100px; font-family: 'Courier New', Consolas, monospace; font-size: 12px; resize: vertical; box-sizing: border-box; }
.btn-dynamic:disabled { background-color: var(--card-bg) !important; color: var(--text-muted) !important; border: 1px solid var(--border-color) !important; opacity: 0.6; cursor: not-allowed !important; box-shadow: none !important; transform: none !important; }
.btn-dynamic:not(:disabled) { background-color: var(--success); color: white; border-color: var(--success); opacity: 1; cursor: pointer; }
.btn-dynamic:not(:disabled):hover { filter: brightness(1.05); box-shadow: 0 2px 4px rgba(0,0,0,0.1); }
```

```html
<div style="margin-top: 20px; width: 100%; text-align: left;">
  <details style="cursor: pointer;">
    <summary style="font-weight: bold; color: var(--text-muted); font-size: 13px;">References &amp; Algorithms</summary>
    <div style="padding: 10px 0 0 15px; font-size: 11px; color: var(--text-muted); line-height: 1.6;">
      <p style="margin-bottom: 8px;">本アプリケーションの計算エンジンは、以下のアルゴリズムおよび進化モデルに基づき実装されています。</p>
      <ul style="padding-left: 20px; margin: 0; display: flex; flex-direction: column; gap: 6px;">
        <li><strong>[手法名]:</strong> [完全なAPAフォーマットの引用表記]</li>
      </ul>
    </div>
  </details>
</div>
```

---

## §7. UNIFIED DISABLED ＆ タッチターゲット CSS（guideline.md 第11項）

```css
button:disabled, .btn:disabled, select:disabled, .form-select:disabled, input:disabled {
    background-color: #ffffff !important; color: #bdc3c7 !important; border: 1px solid #d5dbdb !important;
    opacity: 0.6; cursor: not-allowed !important; filter: grayscale(50%); box-shadow: none !important; transform: none !important;
}
.btn, .hamburger-btn, select, input[type="button"], input[type="submit"] { min-height: 44px; display: inline-flex; align-items: center; box-sizing: border-box; }
.nav-item, .sidebar-action-btn { min-height: 44px; display: flex; align-items: center; width: 100%; box-sizing: border-box; }
@media (max-width: 1024px) { .btn, .sidebar-action-btn, .nav-item, .hamburger-btn, select { min-height: 48px; } }
```

---

## §8. エッジオートスクロール JS（guideline.md 第13項）

```javascript
function checkAutoScroll() {
    if (!isDragging) return;
    const wrap = document.getElementById('scrollContainer');
    const rect = wrap.getBoundingClientRect();
    const scrollTriggerArea = 50;
    const maxSpeed = 30;
    let scrollSpeed = 0;
    if (currentMouseX > rect.right - scrollTriggerArea) {
        scrollSpeed = Math.min(maxSpeed, ((currentMouseX - (rect.right - scrollTriggerArea)) / scrollTriggerArea) * maxSpeed);
    } else if (currentMouseX < rect.left + scrollTriggerArea) {
        scrollSpeed = -Math.min(maxSpeed, (((rect.left + scrollTriggerArea) - currentMouseX) / scrollTriggerArea) * maxSpeed);
    }
    if (scrollSpeed !== 0) wrap.scrollLeft += scrollSpeed;
    autoScrollFrame = requestAnimationFrame(checkAutoScroll);
}
```

---

## §9. PWA・View Transitions・ハプティクス（guideline.md 第15項）

```html
<meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover">
<link rel="manifest" href="manifest.json">
<meta name="theme-color" content="#1a252f">
<meta name="apple-mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-status-bar-style" content="black-translucent">
<meta name="apple-mobile-web-app-title" content="BioEdu">
<link rel="apple-touch-icon" href="icon-192.png">
```

```css
html { background-color: #1a252f; overscroll-behavior: none; touch-action: manipulation; height: 100%; height: 100dvh; }
body { background-color: var(--bg-color); overscroll-behavior: none; touch-action: manipulation; height: 100%; height: 100dvh; animation: pageFadeIn 0.15s ease-out forwards; }
@keyframes pageFadeIn { from { opacity: 0.85; } to { opacity: 1; } }
*, *::before, *::after { box-sizing: border-box; -webkit-tap-highlight-color: transparent; }
body.no-select-ui { user-select: none; -webkit-user-select: none; -webkit-touch-callout: none; }
input, textarea, [contenteditable="true"] { user-select: text; -webkit-user-select: text; }
.content-area { flex: 1; overflow-y: auto; -webkit-overflow-scrolling: touch; overscroll-behavior-y: contain; padding-bottom: calc(120px + env(safe-area-inset-bottom, 0px)); }
@view-transition { navigation: auto; }
::view-transition-old(root) { animation: 90ms cubic-bezier(0.4, 0, 1, 1) both fade-out; }
::view-transition-new(root) { animation: 210ms cubic-bezier(0, 0, 0.2, 1) 90ms both fade-in; }
@keyframes fade-out { from { opacity: 1; } to { opacity: 0; } }
@keyframes fade-in { from { opacity: 0; } to { opacity: 1; } }
.btn:active, .sidebar-action-btn:active { transform: scale(0.97); }
```

```javascript
function triggerHapticFeedback() { if (navigator.vibrate) navigator.vibrate(10); }
```
