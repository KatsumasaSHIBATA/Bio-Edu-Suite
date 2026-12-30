document.addEventListener("DOMContentLoaded", () => {
    const runBtn = document.getElementById("run-analysis-btn");
    const mutationInput = document.getElementById("mutation-data");
    const variationInput = document.getElementById("variation-data");
    const resultArea = document.getElementById("result-area");
    const mantelRDisplay = document.getElementById("mantel-r");
    const ctx = document.getElementById("mantelChart").getContext("2d");
    window.mantelChartInstance = null;

    let baseMutMatrix = null;
    let baseVarMatrix = null;
    let lastMutScatterData = null;
    let lastVarScatterData = null;
    let lastApp11Snapshot = null;
    const noiseSlider = document.getElementById("noise-slider");
    const noiseValueDisplay = document.getElementById("noise-value");

    // データのパース関数
    function parseData(text) {
        const lines = text.trim().split('\n');
        let data = [];
        for (let line of lines) {
            const trimmed = line.trim();
            if (!trimmed || trimmed.startsWith('#')) continue; // メタデータ行・コメント行を完全無視
            // カンマ、タブ、スペースで区切る
            const parts = trimmed.split(/[\t, ]+/);
            if (parts.length < 2) continue;
            const id = parts[0];
            // 数値に変換可能なものだけを抽出する (2列目以降)
            const values = parts.slice(1).map(Number);
            if (values.some(n => isNaN(n))) continue; // ヘッダー行などの非数値行をスキップ
            if (values.length > 0) {
                data.push({ id: id, values: values });
            }
        }
        return data;
    }

    // メタデータ自動検知（イベントリスナー追加）
    function setupMetadataDetector(inputElement) {
        if (!inputElement) return;
        const checkMetadata = (e) => {
            const text = e.target.value;
            if (text.includes('# source: App_8')) {
                showToast('アプリ⑧の系統樹データを受信しました');
            } else if (text.includes('# source: App_5')) {
                showToast('アプリ⑤のアライメントデータを受信しました');
            } else if (text.includes('# source: App_9')) {
                showToast('アプリ⑨の形態PCAデータを受信しました');
            }
        };
        inputElement.addEventListener('input', checkMetadata);
        inputElement.addEventListener('paste', checkMetadata);
    }

    setupMetadataDetector(mutationInput);
    setupMetadataDetector(variationInput);

    // 距離マトリクスから下三角要素（対角線を除く）のペアを抽出
    function extractPairs(matrixA, matrixB) {
        const N = matrixA.length;
        let points = [];
        for (let i = 1; i < N; i++) {
            for (let j = 0; j < i; j++) {
                points.push({
                    x: matrixA[i][j], // Mutation (Genetic distance)
                    y: matrixB[i][j]  // Variation (Morphological distance)
                });
            }
        }
        return points;
    }

    function renderInputScatterCharts(mutScatterData, varScatterData) {
        const mutCtx = document.getElementById("mutationChart").getContext("2d");
        if (window.mutationChartInstance) window.mutationChartInstance.destroy();
        window.mutationChartInstance = new Chart(mutCtx, {
            type: 'scatter',
            data: {
                datasets: [{
                    label: '突然変異 (Genetic)',
                    data: mutScatterData,
                    backgroundColor: 'rgba(26, 188, 156, 0.8)',
                    borderColor: '#1abc9c',
                    pointRadius: 5
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: { legend: { display: false } },
                scales: {
                    x: { title: { display: true, text: 'X 座標' } },
                    y: { title: { display: true, text: 'Y 座標' } }
                }
            }
        });

        const varCtx = document.getElementById("variationChart").getContext("2d");
        if (window.variationChartInstance) window.variationChartInstance.destroy();
        window.variationChartInstance = new Chart(varCtx, {
            type: 'scatter',
            data: {
                datasets: [{
                    label: '変異 (Morphological)',
                    data: varScatterData,
                    backgroundColor: 'rgba(230, 126, 34, 0.8)',
                    borderColor: '#e67e22',
                    pointRadius: 5
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: { legend: { display: false } },
                scales: {
                    x: { title: { display: true, text: 'X 特徴量' } },
                    y: { title: { display: true, text: 'Y 特徴量' } }
                }
            }
        });
    }

    function renderMantelView(r, noiseLevel, scatterData) {
        mantelRDisplay.textContent = r.toFixed(4);

        const placeholder = document.getElementById("mantel-placeholder");
        if (placeholder) placeholder.style.display = "none";
        resultArea.style.display = "block";

        const bgColors = scatterData.map(d => d.isOutlier ? 'rgba(231, 76, 60, 0.9)' : 'rgba(142, 68, 173, 0.8)');
        const borderColors = scatterData.map(d => d.isOutlier ? '#c0392b' : '#8e44ad');
        const radii = scatterData.map(d => d.isOutlier ? 7 : 5);
        const hoverRadii = scatterData.map(d => d.isOutlier ? 9 : 7);

        if (window.mantelChartInstance) {
            window.mantelChartInstance.destroy();
        }

        window.mantelChartInstance = new Chart(ctx, {
            type: 'scatter',
            data: {
                datasets: [{
                    label: '個体間ペア距離',
                    data: scatterData,
                    backgroundColor: bgColors,
                    borderColor: borderColors,
                    borderWidth: 1,
                    pointRadius: radii,
                    pointHoverRadius: hoverRadii
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: { display: false },
                    tooltip: {
                        callbacks: {
                            label: (context) => {
                                const d = context.raw;
                                let lines = [`Mutation: ${d.x.toFixed(3)}, Variation: ${d.y.toFixed(3)}`];
                                if (d.isOutlier) {
                                    lines.push('【特異な適応個体】全体の相関トレンドから逸脱しています。');
                                    lines.push('局所適応、交雑、または測定ノイズの可能性があります。');
                                }
                                return lines;
                            }
                        }
                    }
                },
                scales: {
                    x: {
                        title: { display: true, text: '遺伝的距離 (Mutation)' },
                        grid: { color: '#e9ecef' }
                    },
                    y: {
                        title: { display: true, text: '形態的距離 (Variation)' },
                        grid: { color: '#e9ecef' }
                    }
                }
            }
        });

        // 動的観察ポイント（ダイナミック・フィードバック）の更新
        updateMantelDynamicInsight(r, noiseLevel, scatterData);
    }

    function executeAnalysis({ silent = false } = {}) {
        const mutText = mutationInput.value;
        const varText = variationInput.value;

        if (!mutText || !varText) {
            if (!silent) showSmartAlert("突然変異データと変異データの両方を入力してください。");
            return false;
        }

        const mutDataRaw = parseData(mutText);
        const varDataRaw = parseData(varText);

        if (mutDataRaw.length < 3 || varDataRaw.length < 3) {
            if (!silent) showSmartAlert("Mantel検定を実行するには、少なくとも3個体以上のデータが必要です。");
            return false;
        }

        // サンプルIDによる内部結合（Inner Join）と欠損サンプルのアラート提示
        const mutMap = new Map(mutDataRaw.map(d => [d.id, d.values]));
        const varMap = new Map(varDataRaw.map(d => [d.id, d.values]));

        const mutIds = new Set(mutMap.keys());
        const varIds = new Set(varMap.keys());

        const missingInVar = [...mutIds].filter(id => !varIds.has(id));
        const missingInMut = [...varIds].filter(id => !mutIds.has(id));
        const allMissing = [...new Set([...missingInVar, ...missingInMut])];

        if (allMissing.length > 0 && !silent) {
            showSmartAlert(`以下のサンプルのデータが不足しているため解析から除外されました: ${allMissing.join(', ')}`);
        }

        const commonIds = [...mutIds].filter(id => varIds.has(id)).sort();

        if (commonIds.length < 3) {
            if (!silent) showSmartAlert(`共通する有効なサンプルが ${commonIds.length} 個しかありません。Mantel検定には少なくとも3個体以上の共通サンプルが必要です。`);
            return false;
        }

        const mutData = commonIds.map(id => mutMap.get(id));
        const varData = commonIds.map(id => varMap.get(id));

        try {
            // --- 追加: 入力データのプロット ---
            const mutScatterData = mutData.map(d => ({ x: d[0] || 0, y: d[1] || 0 }));
            const varScatterData = varData.map(d => ({ x: d[0] || 0, y: d[1] || 0 }));
            lastMutScatterData = mutScatterData;
            lastVarScatterData = varScatterData;
            renderInputScatterCharts(mutScatterData, varScatterData);
            // ---------------------------------

            // 1. 距離マトリクスの計算
            const mutMatrix = calculateEuclideanDistanceMatrix(mutData);
            const varMatrix = calculateEuclideanDistanceMatrix(varData);

            baseMutMatrix = mutMatrix;
            baseVarMatrix = varMatrix;

            if (noiseSlider) {
                noiseSlider.value = 0;
                if (noiseValueDisplay) noiseValueDisplay.textContent = "0";
            }

            updateMantelChartAndR();

            // 4. 解析完了時に画面下部へスムーススクロール（復元時はスキップ）
            if (!silent) {
                setTimeout(() => {
                    resultArea.scrollIntoView({ behavior: 'smooth', block: 'center' });
                }, 100);
            }
            return true;
        } catch (error) {
            console.error(error);
            if (!silent) showSmartAlert("解析中にエラーが発生しました。データフォーマットを確認してください。");
            return false;
        }
    }

    runBtn.addEventListener("click", () => {
        executeAnalysis({ silent: false });
    });

    if (noiseSlider) {
        noiseSlider.addEventListener("input", (e) => {
            if (noiseValueDisplay) noiseValueDisplay.textContent = e.target.value;
            updateMantelChartAndR();
        });
    }

    function updateMantelChartAndR() {
        if (!baseMutMatrix || !baseVarMatrix) return;

        const noiseLevel = noiseSlider ? parseInt(noiseSlider.value, 10) : 0;
        const N = baseMutMatrix.length;

        let maxVar = 0;
        for (let i = 0; i < N; i++) {
            for (let j = 0; j < N; j++) {
                if (baseVarMatrix[i][j] > maxVar) maxVar = baseVarMatrix[i][j];
            }
        }

        const noisedVarMatrix = [];
        for (let i = 0; i < N; i++) {
            noisedVarMatrix[i] = [];
            for (let j = 0; j < N; j++) {
                if (i === j) {
                    noisedVarMatrix[i][j] = 0;
                } else if (j < i) {
                    const base = baseVarMatrix[i][j];
                    const noise = (Math.random() - 0.5) * 2 * (maxVar * (noiseLevel / 100));
                    noisedVarMatrix[i][j] = Math.max(0, base + noise);
                }
            }
        }
        for (let i = 0; i < N; i++) {
            for (let j = i + 1; j < N; j++) {
                noisedVarMatrix[i][j] = noisedVarMatrix[j][i];
            }
        }

        // 2. Mantel相関係数の再計算
        const r = calculateMantelCorrelation(baseMutMatrix, noisedVarMatrix);

        // 3. 散布図データ抽出
        const scatterData = extractPairs(baseMutMatrix, noisedVarMatrix);

        // --- 外れ値検出 (線形回帰による残差から) ---
        let sumX = 0, sumY = 0, sumXY = 0, sumXX = 0;
        const len = scatterData.length;
        if (len > 1) {
            for (let i = 0; i < len; i++) {
                sumX += scatterData[i].x;
                sumY += scatterData[i].y;
                sumXY += scatterData[i].x * scatterData[i].y;
                sumXX += scatterData[i].x * scatterData[i].x;
            }
            const meanX = sumX / len;
            const meanY = sumY / len;
            const slope = (sumXX - len * meanX * meanX === 0) ? 0 : (sumXY - len * meanX * meanY) / (sumXX - len * meanX * meanX);
            const intercept = meanY - slope * meanX;

            let residuals = [];
            for (let i = 0; i < len; i++) {
                const predictedY = slope * scatterData[i].x + intercept;
                const resid = scatterData[i].y - predictedY;
                residuals.push(resid);
                scatterData[i]._resid = resid;
            }
            const meanResid = residuals.reduce((a,b)=>a+b, 0) / len;
            const varResid = residuals.reduce((a,b)=>a + Math.pow(b - meanResid, 2), 0) / len;
            const stdResid = Math.sqrt(varResid);

            const threshold = stdResid * 1.5;
            for (let i = 0; i < len; i++) {
                scatterData[i].isOutlier = Math.abs(scatterData[i]._resid) > threshold;
            }
        } else {
            for (let i = 0; i < len; i++) scatterData[i].isOutlier = false;
        }

        renderMantelView(r, noiseLevel, scatterData);

        if (N <= 80 && lastMutScatterData && lastVarScatterData) {
            lastApp11Snapshot = {
                mutScatterData: lastMutScatterData,
                varScatterData: lastVarScatterData,
                baseMutMatrix: baseMutMatrix,
                baseVarMatrix: baseVarMatrix,
                noiseLevel: noiseLevel,
                r: r,
                scatterData: scatterData
            };
        } else {
            lastApp11Snapshot = null;
        }

        if (!window.isHydrating && typeof window.saveApp11Session === 'function') {
            window.saveApp11Session();
        }
    }

    window.getApp11AnalysisSnapshot = () => lastApp11Snapshot;

    window.renderApp11FromSnapshot = (snap) => {
        if (
            !snap ||
            !Array.isArray(snap.mutScatterData) ||
            !Array.isArray(snap.varScatterData) ||
            !Array.isArray(snap.baseMutMatrix) ||
            !Array.isArray(snap.baseVarMatrix) ||
            !Array.isArray(snap.scatterData) ||
            typeof snap.r !== 'number' ||
            isNaN(snap.r)
        ) {
            return false;
        }
        try {
            const noiseLevel = typeof snap.noiseLevel === 'number' ? snap.noiseLevel : 0;
            lastMutScatterData = snap.mutScatterData;
            lastVarScatterData = snap.varScatterData;
            baseMutMatrix = snap.baseMutMatrix;
            baseVarMatrix = snap.baseVarMatrix;
            lastApp11Snapshot = snap;

            if (noiseSlider) {
                noiseSlider.value = noiseLevel;
                if (noiseValueDisplay) noiseValueDisplay.textContent = String(noiseLevel);
            }

            renderInputScatterCharts(snap.mutScatterData, snap.varScatterData);
            renderMantelView(snap.r, noiseLevel, snap.scatterData);
            return true;
        } catch (err) {
            console.warn('[App11] Snapshot render failed:', err);
            return false;
        }
    };

    window.runApp11AnalysisSilent = () => executeAnalysis({ silent: true });

    // ==========================================
    // Dynamic Insight Logic (絵文字ゼロ・学術レポート仕様)
    // ==========================================
    function updateMantelDynamicInsight(r, noiseLevel, scatterData) {
        const badge = document.getElementById('insight-status-badge');
        const content = document.getElementById('insight-dynamic-content');
        if (!badge || !content) return;

        if (r === null || isNaN(r) || !scatterData || scatterData.length === 0) {
            badge.style.background = '#f1f5f9';
            badge.style.color = '#64748b';
            badge.style.border = '1px solid #e2e8f0';
            badge.innerText = '解析待機中';
            content.innerHTML = '<p style="margin: 0; color: var(--text-muted);">データ待機中：Mantel検定を実行すると、相関係数 r の強度、回帰トレンドから乖離した外れ値ペアの有無、環境ノイズ・遺伝的浮動による相関崩壊のシミュレーション結果に基づく具体的な着眼点がここに表示されます。</p>';
            return;
        }

        const outlierCount = scatterData.filter(d => d.isOutlier).length;

        // ステータスバッジ
        if (r >= 0.7) {
            badge.style.background = '#f0fdf4';
            badge.style.color = '#15803d';
            badge.style.border = '1px solid #bbf7d0';
            badge.innerText = `強い正の相関 (r = ${r.toFixed(4)})`;
        } else if (r >= 0.4) {
            badge.style.background = '#eff6ff';
            badge.style.color = '#1d4ed8';
            badge.style.border = '1px solid #bfdbfe';
            badge.innerText = `中程度の相関 (r = ${r.toFixed(4)})`;
        } else {
            badge.style.background = '#fff7ed';
            badge.style.color = '#c2410c';
            badge.style.border = '1px solid #fed7aa';
            badge.innerText = `相関が低い/崩壊 (r = ${r.toFixed(4)})`;
        }

        // 相関強度に応じた進化シナリオ
        let scenarioText = "";
        if (r >= 0.7) {
            scenarioText = "遺伝的距離（突然変異の蓄積）と形態的距離（変異）の間に<strong>強い正の相関</strong>が成立しています。集団が隔離されて以降、時間の経過に応じて徐々に形態の分化が進んだ標準的な分岐進化シナリオが支持されます。";
        } else if (r >= 0.4) {
            scenarioText = "遺伝と形態の間にある程度の連動は見られるものの、ばらつきが存在します。遺伝的な分化だけでなく、環境要因による変異（表現型可塑性）や、特定の形質に対する選択圧が複合的に働いている可能性があります。";
        } else {
            scenarioText = "遺伝的距離と形態的距離の相関が著しく低くなっています。形態差が遺伝的距離を反映していないため、急速な局所適応、収斂進化（しゅうれんしんか）、あるいは強い遺伝的浮動や環境ノイズの影響が示唆されます。";
        }

        // 外れ値に関する記述
        let outlierText = "";
        if (outlierCount > 0) {
            outlierText = `<p style="margin-bottom: 6px;"><strong>特異な適応ペア (外れ値: ${outlierCount}組):</strong> 全体の相関トレンドから外れた赤いプロットが存在します。「遺伝的に近いのに形態差が大きい」ペアは急激な局所適応、「遺伝的に遠いのに形態差が小さい」ペアは収斂進化の有力な候補です。プロットにホバーして具体的な距離を確認してみましょう。</p>`;
        } else {
            outlierText = `<p style="margin-bottom: 6px;"><strong>外れ値の検証:</strong> 極端な回帰残差を示す特異ペアは検出されず、全体として整った距離相関を示しています。</p>`;
        }

        // シミュレーション（ノイズ）
        let noiseText = "";
        if (noiseLevel > 0) {
            noiseText = `<p style="margin-bottom: 0;"><strong>環境ノイズ・遺伝的浮動のシミュレーション:</strong> 現在 <strong>${noiseLevel}%</strong> のノイズが付加されています。自然界において環境由来のばらつきや偶然の浮動が大きくなると、本来の遺伝的シグナルがどのようにかき乱され、相関（r値）が崩れていくかを観察できます。</p>`;
        } else {
            noiseText = `<p style="margin-bottom: 0;"><strong>シミュレーションの試行:</strong> 上のスライダーを動かして環境要因のノイズや遺伝的浮動の強さを高め、相関係数 r がどのように低下していくか（相関の崩壊）を体感してみましょう。</p>`;
        }

        content.innerHTML = `
            <p style="margin-bottom: 6px;"><strong>進化シナリオの判定:</strong> ${scenarioText}</p>
            ${outlierText}
            ${noiseText}
        `;
    }
});
// [Bio-Edu Suite v36.2] Universal Cloud Hydration
(function() {
    const tryRestore = () => {
        try {
            if (typeof None === 'function') {
                None();
                return;
            }
            // グローバル登録された復元関数のフォールバック探索
            const possibleFns = ['restoreWorkspace', 'restoreState', 'restoreSession', 'initWorkspace'];
            for (const fn of possibleFns) {
                if (typeof window[fn] === 'function') {
                    window[fn]();
                    return;
                }
            }
        } catch (e) {
            console.warn('[SyncHydration] Restore warning:', e);
        }
    };

    window.addEventListener('bio_edu_cloud_synced', tryRestore);
    window.addEventListener('bio_edu_preset_loaded', tryRestore);
})();
