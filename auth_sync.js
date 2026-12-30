import { initializeApp } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-app.js";
import { getAuth, onAuthStateChanged, signInAnonymously } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-auth.js";
import { getFirestore, enableIndexedDbPersistence, doc, setDoc, getDoc, deleteDoc, Timestamp } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyAFJ8dH4K50MCLAkHgaS6pqdvsTNUzAzHk",
  authDomain: "bio-edu-suite.firebaseapp.com",
  projectId: "bio-edu-suite",
  storageBucket: "bio-edu-suite.firebasestorage.app",
  messagingSenderId: "908113234082",
  appId: "1:908113234082:web:c091f57a7ea365ca70affb",
  measurementId: "G-D3B95LYZDQ"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

enableIndexedDbPersistence(db).catch((err) => {
  console.warn("オフライン永続化の警告:", err.code);
});

let currentRoomCode = localStorage.getItem('bio_edu_room_code') || "";
let currentParticipantId = localStorage.getItem('bio_edu_participant_id') || "";
let isConnected = !!(currentRoomCode && currentParticipantId);
let isTeacher = currentParticipantId.toUpperCase().startsWith("TEACHER");

// [ガイドライン第2項準拠] 絵文字を完全排除したインラインSVG線画アイコン
const SVG_CLOUD_UPLOAD = `<svg class="btn-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M18 10h-1.26A8 8 0 1 0 9 20h9a5 5 0 0 0 0-10z"></path><polyline points="16 16 12 12 8 16"></polyline><line x1="12" y1="12" x2="12" y2="21"></line></svg>`;
const SVG_CLOUD_DOWNLOAD = `<svg class="btn-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M18 10h-1.26A8 8 0 1 0 9 20h9a5 5 0 0 0 0-10z"></path><polyline points="8 17 12 21 16 17"></polyline><line x1="12" y1="12" x2="12" y2="21"></line></svg>`;

// [v38.0] モーダル内への手動クラウド保存・復元ボタンの動的配備（インラインSVG搭載・完全冪等）
// [全アプリ共通規格] #accountModal の余白バグ解消＆入力フォントの完全統一 (Segoe UI / Noto Sans JP)
function ensureAccountModalUnifiedStyles() {
  if (document.getElementById("bio_edu_account_modal_unified_styles")) return;
  const style = document.createElement("style");
  style.id = "bio_edu_account_modal_unified_styles";
  style.textContent = `
    #accountModal > .modal-content {
      padding: 0 !important;
      border-radius: 8px !important;
      box-shadow: 0 10px 30px rgba(0, 0, 0, 0.2) !important;
      overflow: hidden !important;
    }
    #accountModal .modal-header {
      padding: 15px 20px !important;
      background: #f8f9f9 !important;
      border-bottom: 1px solid #ecf0f1 !important;
      margin: 0 !important;
    }
    #accountModal .modal-body {
      padding: 20px !important;
    }
    #accountModal input,
    #accountModal .primer-input {
      font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif, 'Noto Sans JP' !important;
      font-size: 13px !important;
      font-weight: 600 !important;
      letter-spacing: 0.5px !important;
      padding: 8px 10px !important;
      border: 1px solid var(--border-color, #bdc3c7) !important;
      border-radius: 4px !important;
      background: #fafafa !important;
      color: var(--text-main, #2c3e50) !important;
      box-sizing: border-box !important;
      outline: none !important;
    }
    #accountModal input:focus,
    #accountModal .primer-input:focus {
      border-color: var(--phase-color, #1abc9c) !important;
      background: #ffffff !important;
      box-shadow: 0 0 0 2px rgba(26, 188, 156, 0.2) !important;
    }
  `;
  document.head.appendChild(style);
}

function ensureManualSyncButtons() {
  const loggedInView = document.getElementById("modalLoggedInView");
  if (!loggedInView || document.getElementById("manualCloudSyncSection") || document.getElementById("manualCloudSaveBtn")) return;

  const section = document.createElement("div");
  section.id = "manualCloudSyncSection";
  section.style.cssText = "border-top: 1px dashed var(--border-color); padding-top: 12px; margin-bottom: 14px;";
  section.innerHTML = `
    <label style="font-size: 11px; font-weight: bold; color: var(--primary); display: block; margin-bottom: 6px;">手動クラウド同期（セーブ／ロード）</label>
    <div style="display: flex; gap: 8px; width: 100%;">
      <button type="button" id="btnManualCloudSave" class="btn btn-primary" style="flex: 1; font-size: 12px; padding: 8px 10px; justify-content: center; background: #27ae60; border-color: #1e8449; color: #fff;" onclick="window.handleManualCloudSave && window.handleManualCloudSave()">
        ${SVG_CLOUD_UPLOAD}
        <span>クラウドに保存</span>
      </button>
      <button type="button" id="btnManualCloudLoad" class="btn btn-secondary" style="flex: 1; font-size: 12px; padding: 8px 10px; justify-content: center;" onclick="window.handleManualCloudLoad && window.handleManualCloudLoad()">
        ${SVG_CLOUD_DOWNLOAD}
        <span>クラウドから復元</span>
      </button>
    </div>
    <div style="font-size: 10px; color: var(--text-muted); margin-top: 4px; line-height: 1.4;">
      ※アプリ移動時のデータ消失を防ぐため自動通信は停止しています。別端末へ引き継ぐ際やバックアップ時に押してください。
    </div>
  `;

  const teacherSec = document.getElementById("teacherPresetSection");
  if (teacherSec && teacherSec.parentNode === loggedInView) {
    loggedInView.insertBefore(section, teacherSec);
  } else {
    const directLeaveBtn = Array.from(loggedInView.children).find(el => el.tagName === "BUTTON");
    if (directLeaveBtn) loggedInView.insertBefore(section, directLeaveBtn);
    else loggedInView.appendChild(section);
  }
}

export function renderAuthStatus() {
  ensureAccountModalUnifiedStyles();
  ensureManualSyncButtons();

  const icon = document.getElementById("accountUserIcon");
  const text = document.getElementById("accountStatusText");
  const modalLoggedOut = document.getElementById("modalLoggedOutView");
  const modalLoggedIn = document.getElementById("modalLoggedInView");
  const roomDisplay = document.getElementById("roomDisplay") || document.getElementById("userNameDisplay");
  const participantDisplay = document.getElementById("participantDisplay") || document.getElementById("userEmailDisplay");
  const syncBadge = document.getElementById("syncStatusBadge");
  const syncNote = document.getElementById("syncStatusNote");
  const teacherSection = document.getElementById("teacherPresetSection");

  const isOnline = navigator.onLine;

  if (!isConnected) {
    if (icon) {
      icon.style.color = "#bdc3c7";
      icon.style.fill = "#bdc3c7";
    }
    if (text) {
      text.textContent = "未接続（ローカル）";
      text.style.color = "#bdc3c7";
    }
    if (modalLoggedOut) modalLoggedOut.style.display = "block";
    if (modalLoggedIn) modalLoggedIn.style.display = "none";
    if (teacherSection) teacherSection.style.display = "none";
  } else {
    if (isOnline) {
      if (icon) {
        icon.style.color = isTeacher ? "#f39c12" : "#2ecc71";
        icon.style.fill = isTeacher ? "#f39c12" : "#2ecc71";
      }
      if (text) {
        text.textContent = isTeacher 
          ? `${currentRoomCode} (${currentParticipantId}) [教員]` 
          : `${currentRoomCode} (${currentParticipantId})`;
        text.style.color = isTeacher ? "#f39c12" : "var(--phase-color)";
      }
      if (syncBadge) {
        syncBadge.textContent = isTeacher ? "[同期] 教員モード接続中（手動同期）" : "[同期] ルーム接続中（手動同期）";
        syncBadge.style.color = isTeacher ? "#f39c12" : "#2ecc71";
      }
      if (syncNote) syncNote.style.display = "none";
    } else {
      if (icon) {
        icon.style.color = "var(--danger)";
        icon.style.fill = "var(--danger)";
      }
      if (text) {
        text.textContent = "オフライン（ローカル要塞稼働中）";
        text.style.color = "var(--danger)";
      }
      if (syncBadge) {
        syncBadge.textContent = "[オフライン] ローカル保存のみ";
        syncBadge.style.color = "var(--danger)";
      }
      if (syncNote) syncNote.style.display = "block";
    }

    if (roomDisplay) {
      roomDisplay.textContent = `ルーム: ${currentRoomCode}`;
      roomDisplay.style.display = "block";
    }
    if (participantDisplay) {
      participantDisplay.textContent = `参加者ID: ${currentParticipantId} ${isTeacher ? '（教員権限）' : ''}`;
      participantDisplay.style.display = "block";
    }

    if (teacherSection) {
      teacherSection.style.display = isTeacher ? "block" : "none";
    }

    if (modalLoggedOut) modalLoggedOut.style.display = "none";
    if (modalLoggedIn) modalLoggedIn.style.display = "block";
  }
}

onAuthStateChanged(auth, (user) => {
  if (!user) {
    signInAnonymously(auth).catch((e) => console.warn("匿名認証待機:", e));
  }
  renderAuthStatus();
});

window.addEventListener("offline", renderAuthStatus);
window.addEventListener("online", renderAuthStatus);
document.addEventListener("DOMContentLoaded", renderAuthStatus);

export function joinRoom(roomCode, participantId) {
  const rEl = document.getElementById('roomCodeInput');
  const pEl = document.getElementById('participantIdInput');
  const resolvedRoom = (typeof roomCode === 'string' && roomCode.trim()) ? roomCode.trim() : (rEl ? rEl.value.trim() : '');
  const resolvedId = (typeof participantId === 'string' && participantId.trim()) ? participantId.trim() : (pEl ? pEl.value.trim() : '');

  if (!resolvedRoom || !resolvedId) {
    if (typeof showToast === 'function') showToast('ルームコードと参加者IDを入力してください', 'warning');
    return;
  }
  currentRoomCode = resolvedRoom.toUpperCase().trim();
  currentParticipantId = resolvedId.trim();
  isConnected = true;
  isTeacher = currentParticipantId.toUpperCase().startsWith("TEACHER");

  localStorage.setItem('bio_edu_room_code', currentRoomCode);
  localStorage.setItem('bio_edu_participant_id', currentParticipantId);

  renderAuthStatus();

  if (typeof showToast === 'function') {
    const roleMsg = isTeacher ? "【教員モード】" : "";
    showToast(`${roleMsg}ルーム「${currentRoomCode}」に接続しました（手動同期モード）`, "success");
  }
  if (typeof closeAccountSettings === 'function') closeAccountSettings();
}

export function leaveRoom() {
  const oldRoom = currentRoomCode;
  currentRoomCode = "";
  currentParticipantId = "";
  isConnected = false;
  isTeacher = false;

  localStorage.removeItem('bio_edu_room_code');
  localStorage.removeItem('bio_edu_participant_id');

  renderAuthStatus();

  if (typeof showToast === 'function') {
    showToast(`ルーム「${oldRoom}」から退出しました`, "info");
  }
  if (typeof closeAccountSettings === 'function') closeAccountSettings();
}

function getUtf8ByteSize(str) {
  try {
    return new Blob([str]).size;
  } catch (e) {
    return str ? str.length * 2 : 0;
  }
}

function flushCurrentAppSession() {
  try {
    if (typeof window.saveApp4Session === 'function') window.saveApp4Session();
    if (typeof window.saveApp7Session === 'function') window.saveApp7Session();
    if (typeof window.saveWorkspaceDraft === 'function') window.saveWorkspaceDraft();
    if (typeof window.saveApp8Session === 'function') window.saveApp8Session();
    if (typeof window.saveApp10Session === 'function') window.saveApp10Session();
  } catch (e) {
    console.warn("Flush session warning:", e);
  }
}

function triggerCurrentAppRestore() {
  try {
    if (typeof window.restoreApp4Session === 'function') window.restoreApp4Session(true);
    if (typeof window.restoreApp7Session === 'function') {
      window.restoreApp7Session();
      setTimeout(() => window.restoreApp7Session(), 120);
    }
    if (typeof window.restoreFromAutosave === 'function') window.restoreFromAutosave();
    if (typeof window.restoreWorkspace === 'function') window.restoreWorkspace();
    if (typeof window.restoreApp8Session === 'function') window.restoreApp8Session();
    if (typeof window.restoreApp10Session === 'function') window.restoreApp10Session();
    if (typeof window.loadSamples === 'function' && typeof window.renderSamples === 'function') {
      window.loadSamples();
      window.renderSamples();
    }
  } catch (e) {
    console.warn("Restore trigger warning:", e);
  }
}

const CUSTOM_PERSISTENCE_RULES = [
  { primaryKey: 'bio_edu_workspace_app4', fileToken: '4_Sanger_Trace_Editor', extraKeys: [] },
  { primaryKey: 'bio_edu_autosave_app5', fileToken: '5_DNA_Alignment_Studio', extraKeys: [] },
  { primaryKey: 'bio_edu_autosave_app6', fileToken: '6_Alignment_Print_Studio', extraKeys: [] },
  { primaryKey: 'bio_edu_autosave_app7_full', fileToken: '7_Virtual_BLAST_Explorer', extraKeys: [] },
  { primaryKey: 'bio_edu_autosave_app8_full', fileToken: '8_Phylogenetic_Tree_Builder', extraKeys: ['bio_edu_workspace_app8_custom'] },
  { primaryKey: 'bio_edu_autosave_app9_full', fileToken: '9_Morphometrics_Studio', extraKeys: [] },
  { primaryKey: 'bio_edu_autosave_app10_full', fileToken: '10_integrative_taxonomy_studio', extraKeys: [] },
  { primaryKey: 'bio_edu_autosave_app11_full', fileToken: '11_Comparative_Variant_Analyzer', extraKeys: [] },
  { primaryKey: 'bio_edu_autosave_app12_full', fileToken: '12_Statistical_Genetics_Lab', extraKeys: [] },
  { primaryKey: 'bio_edu_autosave_app13_full', fileToken: '13_Central_Dogma_Simulator', extraKeys: [] },
  { primaryKey: 'bio_edu_autosave_app14_full', fileToken: '14_Protein_Structure_Explorer', extraKeys: [] },
  { primaryKey: 'bio_edu_workspace_human_evolution', fileToken: 'Human_Evolution_Lab', extraKeys: [] },
  { primaryKey: 'bio_edu_workspace_evolution_lab', fileToken: 'Morphological_Evolution_Lab', extraKeys: [] }
];

function isConflictingGenericKey(origKey, rule) {
  if (!origKey || origKey === rule.primaryKey || origKey === rule.primaryKey + '_backup') {
    return false;
  }
  if (origKey.toLowerCase().includes(rule.fileToken.toLowerCase())) return true;
  if (Array.isArray(rule.extraKeys) && rule.extraKeys.includes(origKey)) return true;
  return false;
}

function sanitizeSessionMap(rawSessionObj) {
  if (!rawSessionObj || typeof rawSessionObj !== 'object') return {};
  const cleaned = {};
  const allOrigKeys = Object.keys(rawSessionObj).map(k => k.replace(/__dot__/g, '.'));
  const activeRules = CUSTOM_PERSISTENCE_RULES.filter(rule => allOrigKeys.includes(rule.primaryKey));

  Object.keys(rawSessionObj).forEach((rawKey) => {
    const origKey = rawKey.replace(/__dot__/g, '.');
    if (origKey === 'bio_edu_just_joined' || origKey === 'bio_edu_last_user_edit') {
      return;
    }

    if (activeRules.some(rule => isConflictingGenericKey(origKey, rule))) return;

    let val = rawSessionObj[rawKey];
    if (typeof val !== 'string') {
      try { val = JSON.stringify(val); } catch (e) { val = ""; }
    }
    if (!val) return;

    if (origKey === 'bio_edu_workspace_app4') {
      try {
        const app4 = JSON.parse(val);
        if (app4 && Array.isArray(app4.queue)) {
          app4.queue = app4.queue.map(item => {
            const copy = { ...item };
            if (copy.editedAb1Data && copy.editedAb1Data.traces && copy.editedAb1Data.bases) {
              copy.data = null;
              copy.savedHistoryStack = [];
              copy.savedHistoryIndex = 0;
            }
            return copy;
          });
          val = JSON.stringify(app4);
        }
      } catch (e) {}
    }
    else if (origKey === 'bio_edu_autosave_app7_full' || (val && val.includes('"localDB"'))) {
      try {
        const app7 = JSON.parse(val);
        if (app7 && typeof app7 === 'object') {
          app7.alignmentHtml = "";
          app7.ncbiLinkHtml = "";
          val = JSON.stringify(app7);
        }
      } catch (e) {}
    }
    else if (origKey.includes('dashboard_samples')) {
      try {
        const arr = JSON.parse(val);
        if (Array.isArray(arr)) {
          const sanitizedArr = arr.map(item => {
            const copy = { ...item };
            if (copy.image_data && typeof copy.image_data === 'string' && copy.image_data.length > 120000) {
              copy.image_data = "";
            }
            return copy;
          });
          val = JSON.stringify(sanitizedArr);
        }
      } catch (e) {}
    }
    else if (val.length > 150000) {
      try {
        const parsed = JSON.parse(val);
        if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) {
          ['uploadedImage', 'image_data', 'image', 'rawData', 'fullCoeffs', 'alignmentHtml'].forEach(prop => {
            if (parsed[prop] && typeof parsed[prop] === 'string' && parsed[prop].length > 100000) {
              parsed[prop] = "";
            }
          });
          val = JSON.stringify(parsed);
        }
      } catch (e) {}
    }

    const safeKey = origKey.replace(/\./g, '__dot__');
    cleaned[safeKey] = val;
  });

  if (!_skipSizeTruncationForMaster && getUtf8ByteSize(JSON.stringify(cleaned)) > 850000) {
    const dsKey = 'bio_edu_workspace_dashboard_samples';
    if (cleaned[dsKey]) {
      try {
        const arr = JSON.parse(cleaned[dsKey]);
        if (Array.isArray(arr)) {
          arr.forEach(s => {
            s.image_data = "";
            if (cleaned['bio_edu_workspace_app4'] && Array.isArray(s.traces)) {
              s.traces.forEach(t => { if (t && t.data && t.data.length > 100000) t.data = ""; });
            }}
          );
          cleaned[dsKey] = JSON.stringify(arr);
        }
      } catch (e) {}
    }
  }

  return cleaned;
}

// [CHUNK_STORAGE_V1] マスター課題発行時は .ab1 / 画像を縮減せずチャンク分割で安全配布する
let _skipSizeTruncationForMaster = false;

function splitStringByUtf8Bytes(str, maxBytes = 680000) {
  const chunks = [];
  let start = 0;
  const len = str.length;
  while (start < len) {
    let end = Math.min(len, start + Math.floor(maxBytes / 4));
    if (end < len) {
      let lo = end;
      let hi = Math.min(len, start + maxBytes);
      while (lo < hi) {
        const mid = Math.ceil((lo + hi) / 2);
        const safeMid = (mid < len && str.charCodeAt(mid - 1) >= 0xD800 && str.charCodeAt(mid - 1) <= 0xDBFF)
          ? mid - 1
          : mid;
        if (safeMid <= lo) break;
        if (getUtf8ByteSize(str.slice(start, safeMid)) <= maxBytes) {
          lo = safeMid;
        } else {
          hi = safeMid - 1;
        }
      }
      end = lo;
    }
    if (end <= start) end = Math.min(len, start + 1);
    if (end < len && str.charCodeAt(end - 1) >= 0xD800 && str.charCodeAt(end - 1) <= 0xDBFF) {
      end = Math.max(start + 1, end - 1);
    }
    chunks.push(str.slice(start, end));
    start = end;
  }
  return chunks;
}

function requestPresetOverwriteConfirm(cleanCode, existingCount) {
  return new Promise((resolve) => {
    const prev = document.getElementById('bioEduPresetConfirmOverlay');
    if (prev) prev.remove();

    const overlay = document.createElement('div');
    overlay.id = 'bioEduPresetConfirmOverlay';
    overlay.style.cssText = 'position:fixed;inset:0;background:rgba(15,23,42,0.72);display:flex;align-items:center;justify-content:center;z-index:2147483647;padding:16px;';

    const dialog = document.createElement('div');
    dialog.style.cssText = 'background:#ffffff;color:#1e293b;max-width:440px;width:100%;border-radius:12px;padding:20px 22px;box-shadow:0 20px 40px rgba(0,0,0,0.35);font-family:sans-serif;line-height:1.6;';
    dialog.innerHTML = `
      <div style="font-size:16px;font-weight:700;margin-bottom:8px;color:#0f172a;">課題データの上書き確認</div>
      <div style="font-size:13.5px;color:#334155;margin-bottom:18px;">
        現在このブラウザには <strong>${existingCount}件</strong> のサンプルデータが保存されています。<br>
        課題コード「<strong>${cleanCode}</strong>」を読み込むと、現在の作業データが上書きされます。続行しますか？
      </div>
      <div style="display:flex;justify-content:flex-end;gap:10px;">
        <button type="button" id="bioEduPresetCancelBtn" style="padding:8px 14px;border-radius:8px;border:1px solid #cbd5e1;background:#f8fafc;color:#334155;cursor:pointer;font-size:13px;font-weight:600;">キャンセル</button>
        <button type="button" id="bioEduPresetOkBtn" style="padding:8px 14px;border-radius:8px;border:none;background:#2563eb;color:#ffffff;cursor:pointer;font-size:13px;font-weight:600;">上書きして読込</button>
      </div>
    `;
    overlay.appendChild(dialog);
    document.body.appendChild(overlay);

    const cleanup = (result) => {
      overlay.remove();
      resolve(result);
    };
    overlay.querySelector('#bioEduPresetCancelBtn').addEventListener('click', () => cleanup(false));
    overlay.querySelector('#bioEduPresetOkBtn').addEventListener('click', () => cleanup(true));
    overlay.addEventListener('click', (ev) => {
      if (ev.target === overlay) cleanup(false);
    });
  });
}

export async function registerMasterPreset(taskCode, payload) {
  const tEl = document.getElementById('publishTaskCodeInput') || document.getElementById('newMasterTaskCodeInput') || document.getElementById('loggedInMasterTaskCodeInput');
  const resolvedCode = (typeof taskCode === 'string' && taskCode.trim()) ? taskCode.trim() : (tEl ? tEl.value.trim() : '');
  if (!resolvedCode) {
    if (typeof showToast === 'function') showToast('発行する課題コードを入力してください', 'warning');
    return;
  }
  const cleanCode = resolvedCode.toUpperCase().trim();
  const btn = document.getElementById('publishPresetBtn') || document.querySelector('#teacherPresetSection button.btn-primary');
  const origBtnText = btn ? btn.innerText : '登録・発行';
  if (btn) {
    btn.disabled = true;
    btn.innerText = '登録中...';
  }
  try {
    if (!auth.currentUser) {
      try { await signInAnonymously(auth); } catch (e) {}
    }
    flushCurrentAppSession();
    const freshSessionSnap = {};
    for (let i = 0; i < sessionStorage.length; i++) {
      const k = sessionStorage.key(i);
      if (k) freshSessionSnap[k] = sessionStorage.getItem(k);
    }
    if (!freshSessionSnap['bio_edu_workspace_dashboard_samples']) {
      const lsSamples = localStorage.getItem('bio_edu_samples');
      if (lsSamples && lsSamples !== '[]') {
        freshSessionSnap['bio_edu_workspace_dashboard_samples'] = lsSamples;
      }
    }

    let basePayload = payload;
    if (!basePayload || typeof basePayload !== 'object') {
      const activeTextarea = document.querySelector('textarea.paste-area, textarea#dnaInput, textarea#fastaInput, textarea#chain-code-input, textarea#pasteArea, textarea#queryInput, input#pdbId');
      const seq = activeTextarea ? activeTextarea.value.trim() : '';
      basePayload = {
        sequence: seq,
        sessionData: freshSessionSnap,
        appName: document.title,
        registeredAt: Date.now()
      };
    }

    const sanitizedPayload = JSON.parse(JSON.stringify(basePayload));
    try {
      _skipSizeTruncationForMaster = true;
      sanitizedPayload.sessionData = sanitizeSessionMap(freshSessionSnap);
    } finally {
      _skipSizeTruncationForMaster = false;
    }

    if (sanitizedPayload.samples && sanitizedPayload.sessionData['bio_edu_workspace_dashboard_samples']) {
      delete sanitizedPayload.samples;
    }
    if (sanitizedPayload.traces) {
      delete sanitizedPayload.traces;
    }

    // 教員向け発行サマリー集計（サンプル数 / .ab1件数 / アプリ⑦DB種数）
    let sampleCount = 0;
    let traceCount = 0;
    let app7DbCount = 0;
    try {
      const dsRaw = sanitizedPayload.sessionData['bio_edu_workspace_dashboard_samples'];
      if (dsRaw) {
        const dsArr = JSON.parse(dsRaw);
        if (Array.isArray(dsArr)) {
          sampleCount = dsArr.length;
          dsArr.forEach((s) => {
            if (s && Array.isArray(s.traces)) {
              traceCount += s.traces.filter((t) => t && t.data && t.data.length > 0).length;
            }
          });
        }
      }
    } catch (e) {}
    try {
      const app7Raw = sanitizedPayload.sessionData['bio_edu_autosave_app7_full'];
      if (app7Raw) {
        const app7Obj = JSON.parse(app7Raw);
        if (app7Obj && Array.isArray(app7Obj.localDB)) {
          app7DbCount = app7Obj.localDB.length;
        }
      }
    } catch (e) {}

    const createdAt = Date.now();
    const ownerUid = auth.currentUser ? auth.currentUser.uid : "";
    const taskData = {
      taskCode: cleanCode,
      payload: sanitizedPayload,
      creatorRoom: currentRoomCode || "",
      creatorId: currentParticipantId || "",
      ownerUid: ownerUid,
      createdAt: createdAt
    };

    const globalDocRef = doc(db, "master_tasks", cleanCode);
    const totalSingleDocBytes = getUtf8ByteSize(JSON.stringify(taskData));
    let chunkNote = "";

    if (totalSingleDocBytes <= 750000) {
      await setDoc(globalDocRef, taskData);
    } else {
      const serializedPayload = JSON.stringify(sanitizedPayload);
      const chunks = splitStringByUtf8Bytes(serializedPayload, 680000);
      const chunkPrefix = `${cleanCode}__CHUNK_`;
      for (let i = 0; i < chunks.length; i++) {
        const chunkRef = doc(db, "master_tasks", `${chunkPrefix}${i}`);
        await setDoc(chunkRef, {
          parentTaskCode: cleanCode,
          chunkIndex: i,
          chunkCount: chunks.length,
          chunk: chunks[i],
          ownerUid: ownerUid,
          createdAt: createdAt
        });
      }
      const manifestData = {
        taskCode: cleanCode,
        chunked: true,
        chunkCount: chunks.length,
        chunkPrefix: chunkPrefix,
        totalBytes: getUtf8ByteSize(serializedPayload),
        creatorRoom: currentRoomCode || "",
        creatorId: currentParticipantId || "",
        ownerUid: ownerUid,
        createdAt: createdAt
      };
      await setDoc(globalDocRef, manifestData);
      chunkNote = ` / ${chunks.length}分割保存`;
    }

    if (tEl) tEl.value = '';
    if (typeof showToast === 'function') {
      showToast(`課題「${cleanCode}」を発行しました（サンプル:${sampleCount}件 / .ab1:${traceCount}件 / アプリ⑦DB:${app7DbCount}種${chunkNote}）`, "success");
    }
    if (typeof closeAccountSettings === 'function') closeAccountSettings();
  } catch (e) {
    console.error("Master task registration error:", e);
    if (typeof showToast === 'function') {
      if (e && (e.code === 'permission-denied' || String(e.message || '').includes('permission-denied') || String(e.message || '').includes('Missing or insufficient permissions'))) {
        showToast(`課題コード「${cleanCode}」は保護されているか他端末で発行済みです。学校略称を付けた別名（例: BIO-${cleanCode}）で発行してください`, "warning");
      } else {
        showToast("課題の登録に失敗しました: " + (e.message || e), "error");
      }
    }
    throw e;
  } finally {
    if (btn) {
      btn.disabled = false;
      btn.innerText = origBtnText;
    }
  }
}

function applySessionMapToBrowser(sessionSource, remoteTime) {
  if (!sessionSource || typeof sessionSource !== 'object') return false;
  const merged = mergeLocalImageData({ ...sessionSource });
  const metaSkip = ['taskCode', 'payload', 'creatorRoom', 'creatorId', 'createdAt', 'sequence', 'appName', 'registeredAt'];
  let changed = false;

  Object.keys(merged).forEach((k) => {
    if (metaSkip.includes(k)) return;
    const restoredKey = k.replace(/__dot__/g, '.');
    const val = typeof merged[k] === 'string' ? merged[k] : JSON.stringify(merged[k]);
    if (val !== undefined && val !== null && val !== "") {
      try { sessionStorage.setItem(restoredKey, val); } catch (e) { console.warn('sessionStorage quota warning:', restoredKey, e); }
      if (restoredKey === 'bio_edu_workspace_dashboard_samples') {
        try { localStorage.setItem('bio_edu_samples', val); } catch (e) {}
      } else if (restoredKey === 'bio_edu_workspace_app4' || restoredKey === 'bio_edu_autosave_app7_full') {
        try { localStorage.setItem(restoredKey + '_backup', val); } catch (e) {}
      }
      changed = true;
    }
  });

  const activeRestoreRules = CUSTOM_PERSISTENCE_RULES.filter(rule => sessionStorage.getItem(rule.primaryKey));
  if (activeRestoreRules.length > 0) {
    Object.keys(sessionStorage).forEach((k) => {
      if (activeRestoreRules.some(rule => isConflictingGenericKey(k, rule))) {
        sessionStorage.removeItem(k);
      }
    });
  }

  const ts = (remoteTime || Date.now()).toString();
  localStorage.setItem('bio_edu_last_user_edit', ts);
  sessionStorage.setItem('bio_edu_last_user_edit', ts);

  return changed;
}

export async function importMasterPreset(taskCode) {
  const tEl = document.getElementById('presetTaskCodeInput') || document.getElementById('masterTaskCodeInput');
  let resolvedCode = '';
  if (typeof taskCode === 'string' && taskCode.trim()) {
    const maybeInput = document.getElementById(taskCode.trim());
    resolvedCode = maybeInput ? maybeInput.value.trim() : taskCode.trim();
  } else if (tEl) {
    resolvedCode = tEl.value.trim();
  }
  if (!resolvedCode) {
    if (typeof showToast === 'function') showToast('課題コードを入力してください', 'warning');
    return;
  }
  const cleanCode = resolvedCode.toUpperCase();
  const btn = document.getElementById('importPresetBtn');
  const origBtnText = btn ? btn.innerText : '読込';
  if (btn) {
    btn.disabled = true;
    btn.innerText = '読込中...';
  }
  try {
    if (!auth.currentUser) {
      try { await signInAnonymously(auth); } catch (e) {}
    }
    if (typeof showToast === 'function') showToast(`課題「${cleanCode}」を取得中...`, "info");

    const globalTaskRef = doc(db, "master_tasks", cleanCode);
    const snap = await getDoc(globalTaskRef);

    if (snap.exists()) {
      let existingSampleCount = 0;
      try {
        const existingRaw = sessionStorage.getItem('bio_edu_workspace_dashboard_samples') || localStorage.getItem('bio_edu_samples');
        if (existingRaw) {
          const parsedExisting = JSON.parse(existingRaw);
          if (Array.isArray(parsedExisting)) existingSampleCount = parsedExisting.length;
        }
      } catch (e) {}

      if (existingSampleCount > 0) {
        const confirmed = await requestPresetOverwriteConfirm(cleanCode, existingSampleCount);
        if (!confirmed) {
          if (typeof showToast === 'function') showToast('課題の読込をキャンセルしました', 'info');
          return;
        }
      }

      const data = snap.data();
      let payload = data.payload || data;
      if (data.chunked === true && Number.isInteger(data.chunkCount) && data.chunkCount > 0) {
        const prefix = data.chunkPrefix || `${cleanCode}__CHUNK_`;
        const chunkPromises = [];
        for (let i = 0; i < data.chunkCount; i++) {
          chunkPromises.push(getDoc(doc(db, "master_tasks", `${prefix}${i}`)));
        }
        const chunkSnaps = await Promise.all(chunkPromises);
        const parts = [];
        for (let i = 0; i < chunkSnaps.length; i++) {
          if (!chunkSnaps[i].exists()) {
            throw new Error(`分割データ(${i + 1}/${data.chunkCount})が見つかりません`);
          }
          parts.push(chunkSnaps[i].data().chunk || "");
        }
        payload = JSON.parse(parts.join(""));
      } else if (typeof payload === 'string') {
        try { payload = JSON.parse(payload); } catch (e) {}
      }

      if (payload) {
        if (payload.sequence && payload.appName && payload.appName === document.title) {
          const activeTextarea = document.querySelector('textarea.paste-area, textarea#dnaInput, textarea#chain-code-input, textarea#pasteArea, textarea#queryInput, input#pdbId');
          if (activeTextarea && activeTextarea.id !== 'fastaInput') {
            activeTextarea.value = payload.sequence;
            activeTextarea.dispatchEvent(new Event('input', { bubbles: true }));
            activeTextarea.dispatchEvent(new Event('change', { bubbles: true }));
          }
        }

        const sessionSource = (payload.sessionData && typeof payload.sessionData === 'object') ? payload.sessionData : payload;
        applySessionMapToBrowser(sessionSource, data.createdAt || Date.now());

        if (payload.samples && !sessionStorage.getItem('bio_edu_workspace_dashboard_samples')) {
          const sJson = JSON.stringify(payload.samples);
          try { sessionStorage.setItem('bio_edu_workspace_dashboard_samples', sJson); } catch (e) {}
          try { localStorage.setItem('bio_edu_samples', sJson); } catch (e) {}
        }

        window.dispatchEvent(new CustomEvent('bio_edu_preset_loaded', { detail: { taskCode: cleanCode, payload: payload } }));
        window.dispatchEvent(new CustomEvent('bio_edu_cloud_synced', { detail: sessionSource }));
        triggerCurrentAppRestore();

        if (tEl) tEl.value = '';
        if (typeof showToast === 'function') showToast(`課題「${cleanCode}」を展開しました`, "success");
        if (typeof closeAccountSettings === 'function') closeAccountSettings();
      }
    } else {
      if (typeof showToast === 'function') showToast(`課題コード「${cleanCode}」が見つかりませんでした`, "error");
    }
  } catch (e) {
    console.error("Preset import error:", e);
    if (typeof showToast === 'function') showToast("課題の取得に失敗しました", "error");
    throw e;
  } finally {
    if (btn) {
      btn.disabled = false;
      btn.innerText = origBtnText;
    }
  }
}

function parseWorkspacePayload(raw) {
  if (!raw) return null;
  if (typeof raw === 'string') {
    try { return JSON.parse(raw); } catch (e) { return null; }
  }
  return raw;
}

function mergeLocalImageData(targetWorkspace) {
  if (!targetWorkspace || typeof targetWorkspace !== 'object') return targetWorkspace;
  try {
    const rawLocalSamples = localStorage.getItem('bio_edu_samples');
    if (!rawLocalSamples) return targetWorkspace;
    const localSamples = JSON.parse(rawLocalSamples);
    if (!Array.isArray(localSamples)) return targetWorkspace;

    const imgMap = {};
    const traceMap = {};
    localSamples.forEach(s => {
      if (s && s.id) {
        if (s.image_data) imgMap[s.id] = s.image_data;
        if (Array.isArray(s.traces) && s.traces.length > 0) traceMap[s.id] = s.traces;
      }
    });

    Object.keys(targetWorkspace).forEach(k => {
      if (k.includes('dashboard_samples') && targetWorkspace[k]) {
        try {
          const wsSamples = typeof targetWorkspace[k] === 'string' ? JSON.parse(targetWorkspace[k]) : targetWorkspace[k];
          if (Array.isArray(wsSamples)) {
            let patched = false;
            wsSamples.forEach(ws => {
              if (ws && ws.id) {
                if ((!ws.image_data || ws.image_data === '') && imgMap[ws.id]) {
                  ws.image_data = imgMap[ws.id];
                  patched = true;
                }
                if (traceMap[ws.id] && Array.isArray(ws.traces)) {
                  ws.traces.forEach((tr, idx) => {
                    if (tr && (!tr.data || tr.data === '') && traceMap[ws.id][idx] && traceMap[ws.id][idx].data) {
                      tr.data = traceMap[ws.id][idx].data;
                      patched = true;
                    }
                  });
                }
              }
            });
            if (patched) {
              targetWorkspace[k] = JSON.stringify(wsSamples);
            }
          }
        } catch (e) {}
      }
    });
  } catch (e) {
    console.warn("mergeLocalImageData error:", e);
  }
  return targetWorkspace;
}

export async function syncFromCloud(isManual = false) {
  if (!isManual) return;
  if (!isConnected) {
    if (typeof showToast === 'function') showToast("先にルームへ入室してください", "warning");
    return;
  }
  if (!auth.currentUser) {
    try { await signInAnonymously(auth); } catch (e) {}
  }
  const btn = document.getElementById("manualCloudLoadBtn") || document.getElementById("btnManualCloudLoad");
  const origHtml = btn ? btn.innerHTML : "";
  if (btn) { btn.disabled = true; btn.innerText = "復元中..."; }
  try {
    const roomRef = doc(db, "rooms", currentRoomCode);
    const docRef = doc(db, `rooms/${currentRoomCode}/participants`, currentParticipantId);

    const [roomSnap, userSnap] = await Promise.all([getDoc(roomRef), getDoc(docRef)]);

    let remoteUpdatedAt = 0;
    let targetWorkspace = null;

    if (userSnap.exists() && userSnap.data()?.workspace) {
      targetWorkspace = parseWorkspacePayload(userSnap.data().workspace);
      remoteUpdatedAt = userSnap.data().lastUpdated || Date.now();
    } else if (roomSnap.exists() && roomSnap.data()?.teacherLiveState) {
      targetWorkspace = parseWorkspacePayload(roomSnap.data().teacherLiveState);
      remoteUpdatedAt = roomSnap.data().teacherUpdatedAt || roomSnap.data().lastActive || Date.now();
    }

    if (targetWorkspace && typeof targetWorkspace === 'object' && Object.keys(targetWorkspace).length > 0) {
      applySessionMapToBrowser(targetWorkspace, remoteUpdatedAt);
      window.dispatchEvent(new CustomEvent('bio_edu_cloud_synced', { detail: targetWorkspace }));
      triggerCurrentAppRestore();
      if (typeof showToast === 'function') showToast("クラウドから作業状態を復元しました", "success");
      if (typeof closeAccountSettings === 'function') closeAccountSettings();
    } else {
      if (typeof showToast === 'function') showToast("クラウド上に保存されたデータがありません", "warning");
    }
  } catch (e) {
    console.error("Cloud manual load error:", e);
    if (typeof showToast === 'function') showToast("クラウドからの復元に失敗しました: " + (e.message || e), "error");
  } finally {
    if (btn) { btn.disabled = false; btn.innerHTML = origHtml; }
  }
}

export async function saveCurrentWorkspace(isManual = false) {
  if (window.isResetting === true) return;
  if (isManual !== true) return;

  if (!isConnected) {
    if (typeof showToast === 'function') showToast("先にルームへ入室してください", "warning");
    return;
  }
  if (!auth.currentUser) {
    try { await signInAnonymously(auth); } catch (e) {}
  }

  const btn = document.getElementById("manualCloudSaveBtn") || document.getElementById("btnManualCloudSave");
  const origHtml = btn ? btn.innerHTML : "";
  if (btn) { btn.disabled = true; btn.innerText = "保存中..."; }

  try {
    flushCurrentAppSession();

    const rawSession = {};
    for (let i = 0; i < sessionStorage.length; i++) {
      const k = sessionStorage.key(i);
      if (k) rawSession[k] = sessionStorage.getItem(k);
    }
    if (!rawSession['bio_edu_workspace_dashboard_samples']) {
      const lsSamples = localStorage.getItem('bio_edu_samples');
      if (lsSamples && lsSamples !== '[]') {
        rawSession['bio_edu_workspace_dashboard_samples'] = lsSamples;
      }
    }

    const snap = sanitizeSessionMap(rawSession);
    const nowTime = Date.now();
    const expireAt = Timestamp.fromMillis(nowTime + 30 * 24 * 60 * 60 * 1000);
    localStorage.setItem('bio_edu_last_user_edit', nowTime.toString());
    sessionStorage.setItem('bio_edu_last_user_edit', nowTime.toString());

    const roomRef = doc(db, "rooms", currentRoomCode);
    if (isTeacher) {
      const roomPayload = {
        roomCode: currentRoomCode,
        lastActive: nowTime,
        expireAt: expireAt,
        teacherId: currentParticipantId,
        teacherUpdatedAt: nowTime,
        teacherLiveState: snap
      };
      await setDoc(roomRef, roomPayload);
    } else {
      await setDoc(roomRef, { roomCode: currentRoomCode, lastActive: nowTime, expireAt: expireAt }, { merge: true });
    }

    const docRef = doc(db, `rooms/${currentRoomCode}/participants`, currentParticipantId);
    await setDoc(docRef, {
      workspace: snap,
      participantId: currentParticipantId,
      isTeacher: isTeacher,
      lastUpdated: nowTime,
      expireAt: expireAt
    });

    if (typeof showToast === 'function') showToast("現在の作業状態をクラウドに保存しました", "success");
    if (typeof closeAccountSettings === 'function') closeAccountSettings();
  } catch (e) {
    console.error("Cloud manual write error:", e);
    if (typeof showToast === 'function') showToast("クラウド保存エラー: " + (e.message || e), "error");
  } finally {
    if (btn) { btn.disabled = false; btn.innerHTML = origHtml; }
  }
}

function bindAuthSyncGlobals() {
  window.joinRoom = joinRoom;
  window.leaveRoom = leaveRoom;
  window.importMasterPreset = importMasterPreset;
  window.registerMasterPreset = registerMasterPreset;
  window.saveCurrentWorkspace = saveCurrentWorkspace;
  window.syncFromCloud = syncFromCloud;
  window.manualSaveToCloud = () => saveCurrentWorkspace(true);
  window.manualLoadFromCloud = () => syncFromCloud(true);
  window.handleManualCloudSave = () => saveCurrentWorkspace(true);
  window.handleManualCloudLoad = () => syncFromCloud(true);
  window.handleJoinRoom = joinRoom;
  window.handleLeaveRoom = leaveRoom;
  window.handleImportPreset = importMasterPreset;
  window.handleRegisterCurrentPreset = registerMasterPreset;
}
bindAuthSyncGlobals();
document.addEventListener("DOMContentLoaded", bindAuthSyncGlobals);

export async function executeHybridReset() {
  if (!isConnected || !auth.currentUser) return;
  try {
    const targetRoom = currentRoomCode;
    const targetId = currentParticipantId;
    const wasTeacher = isTeacher;

    currentRoomCode = "";
    currentParticipantId = "";
    isConnected = false;
    isTeacher = false;

    if (wasTeacher) {
      const roomRef = doc(db, "rooms", targetRoom);
      await deleteDoc(roomRef);
      if (typeof showToast === 'function') showToast(`ルーム「${targetRoom}」を解散しました`, "success");
    } else {
      const docRef = doc(db, `rooms/${targetRoom}/participants`, targetId);
      await deleteDoc(docRef);
      if (typeof showToast === 'function') showToast("自分のクラウドデータを消去しました", "success");
    }
  } catch (e) {
    console.warn("Hybrid reset error:", e);
  }
}
window.executeHybridReset = executeHybridReset;

export { app, auth, db };
