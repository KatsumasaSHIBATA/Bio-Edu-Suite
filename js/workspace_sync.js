// js/workspace_sync.js
// Bio-Edu Suite: Session-Persistent Workspace Standard (v36.4 準拠)
// 全アプリ共通の作業状態永続化・自動ハイドレーション機構

(function() {
    window.BIO_EDU_WORKSPACE_SYNC_ACTIVE = true;
    // 1. キーの動的生成（ダッシュボード例外を安全にハンドリング）
    const path = window.location.pathname;
    let fileName = path.split('/').pop().replace('.html', '');
    if (!fileName || fileName === 'index') {
        fileName = 'dashboard';
    }
    const STORE_KEY = 'bio_edu_workspace_' + fileName;
    const EXCLUDED_MODAL_SELECTOR = '#confirmModal, #accountModal, #feedbackModal, .modal, .modal-overlay, [id$="Modal"], [role="dialog"]';
    
    let saveTimeout;
    
    // 2. 状態収集関数
    function collectState() {
        const state = {};
        document.querySelectorAll('input, select, textarea').forEach(el => {
            if (!el.id && !el.name) return;
            // セキュリティ、送信ボタン、モーダル一時要素を除外
            if (['password', 'file', 'submit', 'button'].includes(el.type)) return;
            if (el.closest(EXCLUDED_MODAL_SELECTOR)) return;
            
            const key = el.id || el.name;
            if (el.type === 'checkbox' || el.type === 'radio') {
                state[key] = el.checked;
            } else {
                state[key] = el.value;
            }
        });
        return state;
    }

    // 3. デバウンス付き保存（入力中）
    function saveWorkspace() {
        if (window.isResetting || window.BIO_EDU_CUSTOM_PERSISTENCE === true) return;
        clearTimeout(saveTimeout);
        saveTimeout = setTimeout(() => {
            sessionStorage.setItem(STORE_KEY, JSON.stringify(collectState()));
            // 他スクリプト（auth_sync等）へ保存要求を伝播
            (()=>{})();
        }, 150);
    }

    // 4. 瞬間保存（離脱時）
    function instantSave() {
        if (window.isResetting || window.BIO_EDU_CUSTOM_PERSISTENCE === true) return;
        sessionStorage.setItem(STORE_KEY, JSON.stringify(collectState()));
        if (typeof window.saveCurrentWorkspace === 'function') {
            window.saveCurrentWorkspace();
        }
    }

    // 5. ハイドレーション（復元）
    function restoreWorkspace() {
        if (window.BIO_EDU_CUSTOM_PERSISTENCE === true) return;
        const stored = sessionStorage.getItem(STORE_KEY);
        if (!stored) return;
        
        window.isHydrating = true;
        try {
            const state = JSON.parse(stored);
            const restoredElements = [];
            Object.keys(state).forEach(key => {
                const el = document.getElementById(key) || document.querySelector(`[name="${key}"]`);
                if (el && !el.closest(EXCLUDED_MODAL_SELECTOR)) {
                    if (el.type === 'checkbox' || el.type === 'radio') {
                        el.checked = state[key];
                    } else {
                        el.value = state[key];
                    }
                    restoredElements.push(el);
                }
            });

            // 各要素に対して input および change イベントをディスパッチして計算・描画エンジンを再実行
            restoredElements.forEach(el => {
                if (el.closest(EXCLUDED_MODAL_SELECTOR)) return;
                try {
                    el.dispatchEvent(new Event('input', { bubbles: true }));
                    el.dispatchEvent(new Event('change', { bubbles: true }));
                } catch(err) {}
            });

            // 復元後、D3.js等の描画関数をキックするためのカスタムイベントをディスパッチ
            window.dispatchEvent(new CustomEvent('bio_edu_workspace_restored', { detail: state }));
        } catch (e) {
            console.error("Workspace restore error:", e);
        } finally {
            window.isHydrating = false;
        }
    }

    // 6. ライフサイクルイベントの監視
    function handleUserEdit() {
        if (window.isHydrating || window.BIO_EDU_CUSTOM_PERSISTENCE === true) return;
        try {
            localStorage.setItem('bio_edu_last_user_edit', Date.now().toString());
        } catch(e) {}
        saveWorkspace();
    }

    document.addEventListener('input', handleUserEdit);
    document.addEventListener('change', handleUserEdit);
    
    document.addEventListener('visibilitychange', () => {
        if (document.visibilityState === 'hidden') instantSave();
    });
    window.addEventListener('pagehide', instantSave);
    
    document.addEventListener('DOMContentLoaded', restoreWorkspace);
    
    // BFCache (戻る/進む) 対策
    window.addEventListener('pageshow', (e) => {
        if (e.persisted) restoreWorkspace();
    });

    // クラウド同期受信時の連動
    window.addEventListener('bio_edu_cloud_synced', () => {
        restoreWorkspace();
    });

    // 7. 初期化処理時の物理遮断（Anti-Rollback / パージ対応）
    document.addEventListener('click', (e) => {
        const btn = e.target.closest('.sidebar-action-btn.danger');
        if(btn && btn.textContent.includes('データを初期化')) {
            window.isResetting = true;
            Storage.prototype.setItem = function() {}; 
            sessionStorage.removeItem(STORE_KEY);
        }
    });
})();
