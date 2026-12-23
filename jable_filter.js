(function() {
    'use strict';

    // ==================== 1. 影片篩選器模組 ====================
    const LAST_UPDATED = "2026-10-14 08:30";

    const rawNames = [
        "小栗操","朝妃莉緒","清野咲","白峰美羽","香川杏","三雲彩葉","白石茉莉奈","皆瀨明里","竹内有紀","月野江翠","三葉千春","月乃露娜","釋愛麗絲","幸村泉希","天音流菜","日高由愛","田村香奈","松岡美櫻","白石麻友","春日日音","與田鈴","山石麻衣香","井上桃",
        "篠宮留衣","東條夏","根尾明里","久遠美緒","矢埜愛茉","櫻美櫻","倉本蓳","一宮留衣","柴崎春","明里紬","宮下玲奈","虹村由美","森彩美","黑咲華","天音蜜雪兒","鈴河惠","小倉美希音","夢實香苗","白石純","石川澪","逢澤美優","月神花梨","京本晴美","佐佐木明希",
        "花守夏步","尾崎惠梨香","小那海綾","望實佳苗","真宮詩織","七瀨愛麗絲","七森莉莉","千石萌奈果","足立友梨","安野由美","林芽依","安西澪","甘夏唯","白森胡桃","桐岡皐月","美之邊沙也加","朝宮來奈","古川穗花","石田紗季","天馬由衣","鳳美優","松本一香","辻美衣奈",
        "初美菜乃花","七瀨温","多田有花","夏目彩春","野野浦暖","中森七海","八掛海","吉永塔子","馬場紗奈","花狩舞","春陽萌花","二宮桃","小野六花","百瀨飛鳥","横宮七海","早見奈奈","紺野光","花宮麗","玉木久留美","市川愛茉","黑川紗里奈","山井鈴","大浦真奈美",
        "成澤妃","葉月萌","愛乃零","南乃空","明海香","廣仲南","未步奈奈","八木奈奈","渚愛梨","榊原萌","結城希","水戶香奈","篠崎沙帆","結城花乃羽","仲村美羽","古東真理子","天使萌","明日葉三葉","白上咲花","日向夏","瀧本雫葉","美咲園香","美咲佳奈","花咲澪","藤咲舞",
        "瀨緒凜","北川遥","響蓮","唯井真尋","青空光","宮島芽衣","新川空","天川空","綾瀨天","淺野心","河北彩花","河北彩伽","倉木華","園梨音","本庄鈴","佐久間津奈","音無鈴","大島優香","葵百合香","木戶薫","渚戀生","兒玉七海","白石透羽","佐佐倉日和","谷村凪咲",
        "葉月保奈美","愛才莉亞","瀨緒凛","白石奈美","輝星綺羅","石川胡桃","北岡果林","佐藤愛瑠","雪奈真冬","前田美波","柏木雫","巴煇","凰華鈴","小早川怜子","生田紗奈","新木希空","三田真鈴","小松本果","新垣美琉","川口櫻","Maria Valentine","秋山美杏","泉百華",
        "白月里美","三好佑香","香水純","鈴村愛里","七嶋舞","紗紗原百合","稻富詩音","加藤綾乃","永峰椿","笹倉彩","木下日葵","木村玲衣","佐佐木紗希","藤咲紫","佐伯里櫻","小島南","水原冴香","清水夏希","山田鈴奈","白石流菜","山田百合","天澤鈴","七澤米亞","天神羽衣",
        "大門憐耶","朝比奈沙良","白川美玲","渚愛里","杉咲穂果","春原未來","廣瀨百合","小野梨花","水原和子","櫻乃莉乃","永野紬","里美百音","稻森雅","永崎麗香","星冬香","伊奈美泉那","星宮一花","青峰心","櫻坂風花","Himari","矢野愛美","寶生美里","檜山雫","小泉玖美",
        "谷原希美","吹石玲奈","秋月夕","白戶鈴香","藤川乃風","濱邊彌生","白石小春","古賀凪咲","上原亞衣奈","夏花栗","小澤菜穂","友田真希","小豆麻糬","和香夏樹","長澤史華","篠原天音","大谷雙葉","神田由衣","三枝玲","相河芽衣奈","清宮菜花","椎名惠美","新田雪",
        "小田倉麗華","竹内咲奈","桃瀨日葵","深雪詩織","邊見奈緒","十和光","凪明日香","森日向子","北村海智","白羽舞菜"
    ];

    const duplicates = rawNames.filter((name, index) => rawNames.indexOf(name) !== index);
    const uniqueDuplicates = [...new Set(duplicates)];
    const filterNames = [...new Set(rawNames)];

    console.log(`[遠端腳本] 最後更新時間: ${LAST_UPDATED}`);
    console.log(`[遠端腳本] 目前載入名單共 ${rawNames.length} 人（去重後 ${filterNames.length} 人）`);
    if (uniqueDuplicates.length > 0) {
        console.warn(`[遠端腳本] ⚠️ 發現重複人名 (${uniqueDuplicates.length} 個)：`, uniqueDuplicates);
    } else {
        console.log(`[遠端腳本] 名單檢查正常，無重複人名。`);
    }

    function shouldHide(title, name) {
        if (!title.includes(name)) return false;

        const otherNamesFound = filterNames.filter(n => n !== name && title.includes(n));
        if (otherNamesFound.length > 0) return false;

        const parts = title.trim().split(/\s+/);
        const nameIndex = parts.indexOf(name);

        if (nameIndex !== -1) {
            const blacklistKeywords = ['中出', '無套', '巨乳', '解禁', '新人', '作品', '限定', '特別', '完全'];
            if (nameIndex > 0) {
                const prevPart = parts[nameIndex - 1];
                if (prevPart.length >= 2 && prevPart.length <= 5 &&
                    !blacklistKeywords.some(k => prevPart.includes(k)) &&
                    !/[A-Z0-9:-]+/i.test(prevPart)) {
                    return false;
                }
            }
            if (nameIndex < parts.length - 1) return false;
        }
        return true;
    }

    function filterCards() {
        const cards = document.querySelectorAll('.col-6.col-sm-4.col-lg-3');
        cards.forEach(card => {
            const titleElement = card.querySelector('.title a');
            if (titleElement) {
                const titleText = titleElement.innerText;
                filterNames.forEach(name => {
                    if (shouldHide(titleText, name)) {
                        card.style.display = 'none';
                    }
                });
            }
        });
    }

    function initObserver() {
        const observerTarget = document.getElementById('site-content') || document.body;

        if (!observerTarget || (observerTarget === document.body && !document.getElementById('site-content'))) {
            setTimeout(initObserver, 50);
            return;
        }

        if (window.jableObserver) window.jableObserver.disconnect();
        window.jableObserver = new MutationObserver(() => filterCards());
        window.jableObserver.observe(observerTarget, { childList: true, subtree: true });
        filterCards();
        console.log('[遠端腳本] 篩選器與監聽器已安全啟動成功');
    }

    initObserver();

    // ==================== 2. m3u8 偵測與 AES-128 硬碟直寫下載器 ====================
    const TAB_ID = 'jable_tab_' + Math.random().toString(36).slice(2, 9);
    const QUEUE_KEY = 'jable_dl_queue';
    const MGR_KEY = 'jable_dl_manager';
    const foundUrls = new Set();
    let localWorking = false;
    let dirHandle = null;

    function getTitle() {
        const h4 = document.querySelector('.header-left h4, .video-info h4, h1');
        const ogTitle = document.querySelector('meta[property="og:title"]')?.content;
        const raw = (h4 ? h4.textContent.trim() : '') || ogTitle || document.title;
        return raw.replace(/[\\/:*?"<>|]/g, '_').substring(0, 80) || 'jable_video';
    }

    function getQueue() {
        return GM_getValue(QUEUE_KEY, []);
    }

    function saveQueue(q) {
        GM_setValue(QUEUE_KEY, q);
    }

    function addToQueue(url, title, pageUrl) {
        const q = getQueue();
        if (q.some(item => item.url === url)) return false;
        q.push({ url, title, pageUrl, status: '等待中' });
        saveQueue(q);
        return true;
    }

    function isManagerAlive() {
        const mgr = GM_getValue(MGR_KEY, null);
        return mgr && (Date.now() - mgr.heartbeat < 10000);
    }

    function gmFetchWithRetry(url, pageUrl, responseType = 'text', retries = 3) {
        return new Promise((resolve, reject) => {
            const origin = pageUrl ? new URL(pageUrl).origin : window.location.origin;
            const referer = pageUrl || (origin + '/');

            function attempt(left) {
                GM_xmlhttpRequest({
                    method: 'GET',
                    url: url,
                    responseType: responseType,
                    headers: {
                        'Referer': referer,
                        'Origin': origin
                    },
                    timeout: 30000,
                    onload: (res) => {
                        if (res.status >= 200 && res.status < 300) {
                            resolve(responseType === 'text' ? res.responseText : res.response);
                        } else if (left > 0) {
                            setTimeout(() => attempt(left - 1), 2500);
                        } else {
                            reject(new Error(`HTTP ${res.status}`));
                        }
                    },
                    onerror: () => {
                        if (left > 0) {
                            setTimeout(() => attempt(left - 1), 2500);
                        } else {
                            reject(new Error('網路錯誤'));
                        }
                    },
                    ontimeout: () => {
                        if (left > 0) {
                            setTimeout(() => attempt(left - 1), 2500);
                        } else {
                            reject(new Error('請求逾時'));
                        }
                    }
                });
            }
            attempt(retries);
        });
    }

    function hexToBytes(hex) {
        const cleanHex = hex.replace(/^0x/i, '').padStart(32, '0');
        const bytes = new Uint8Array(16);
        for (let i = 0; i < 16; i++) {
            bytes[i] = parseInt(cleanHex.slice(i * 2, i * 2 + 2), 16);
        }
        return bytes;
    }

    function seqToIvBytes(seq) {
        const bytes = new Uint8Array(16);
        let n = BigInt(seq);
        for (let i = 15; i >= 0; i--) {
            bytes[i] = Number(n & 0xffn);
            n >>= 8n;
        }
        return bytes;
    }

    async function processQueue() {
        if (!dirHandle || localWorking) return;

        const q = getQueue();
        let taskIdx = q.findIndex(item => item.status.startsWith('下載中'));
        if (taskIdx === -1) {
            taskIdx = q.findIndex(item => item.status === '等待中');
        }
        if (taskIdx === -1) return;

        localWorking = true;
        const task = q[taskIdx];
        task.status = '下載中 0%';
        saveQueue(q);

        let writable = null;

        try {
            const fileHandle = await dirHandle.getFileHandle(`${task.title}.ts`, { create: true });
            writable = await fileHandle.createWritable();

            const text = await gmFetchWithRetry(task.url, task.pageUrl, 'text', 3);
            const baseUrl = task.url.substring(0, task.url.lastIndexOf('/') + 1);
            const lines = text.split('\n').map(l => l.trim()).filter(Boolean);

            let mediaSequence = 0;
            let keyInfo = null;
            const tsItems = [];

            for (const line of lines) {
                if (line.startsWith('#EXT-X-MEDIA-SEQUENCE:')) {
                    mediaSequence = parseInt(line.split(':')[1], 10) || 0;
                } else if (line.startsWith('#EXT-X-KEY')) {
                    const methodMatch = line.match(/METHOD\s*=\s*([^,\s]+)/i);
                    const method = methodMatch ? methodMatch[1].toUpperCase() : 'NONE';
                    if (method === 'AES-128') {
                        const uriMatch = line.match(/URI\s*=\s*["']?([^"',\s]+)["']?/i);
                        const ivMatch = line.match(/IV\s*=\s*(0x[0-9a-fA-F]+)/i);
                        if (uriMatch) {
                            const keyUrl = uriMatch[1].startsWith('http')
                                ? uriMatch[1]
                                : new URL(uriMatch[1], baseUrl).href;
                            keyInfo = {
                                uri: keyUrl,
                                ivBytes: ivMatch ? hexToBytes(ivMatch[1]) : null
                            };
                            console.log('[Jable DL] 偵測到 AES-128 加密:', keyInfo);
                        } else {
                            throw new Error('解析 #EXT-X-KEY 的 URI 失敗: ' + line);
                        }
                    } else if (method === 'NONE') {
                        keyInfo = null;
                    }
                } else if (!line.startsWith('#')) {
                    const segUrl = line.startsWith('http')
                        ? line
                        : new URL(line, baseUrl).href;
                    tsItems.push({
                        url: segUrl,
                        seq: mediaSequence + tsItems.length,
                        keyInfo: keyInfo
                    });
                }
            }

            if (tsItems.length === 0) throw new Error('無切片內容');

            const keyCache = new Map();
            async function getCryptoKey(uri) {
                if (keyCache.has(uri)) return keyCache.get(uri);
                const keyBuf = await gmFetchWithRetry(uri, task.pageUrl, 'arraybuffer', 3);
                const keyBytes = new Uint8Array(keyBuf);
                if (keyBytes.length !== 16) {
                    throw new Error(`金鑰長度異常 (${keyBytes.length} bytes)`);
                }
                const cryptoKey = await crypto.subtle.importKey(
                    'raw',
                    keyBytes,
                    { name: 'AES-CBC' },
                    false,
                    ['decrypt']
                );
                keyCache.set(uri, cryptoKey);
                return cryptoKey;
            }

            const batchSize = 8;
            for (let i = 0; i < tsItems.length; i += batchSize) {
                if (!getQueue().some(item => item.url === task.url)) {
                    throw new Error('任務已取消');
                }

                const batch = tsItems.slice(i, i + batchSize);
                const chunks = await Promise.all(
                    batch.map(async (seg, idx) => {
                        const rawBuf = await gmFetchWithRetry(seg.url, task.pageUrl, 'arraybuffer', 3);
                        let outBuf = rawBuf;
                        if (seg.keyInfo) {
                            const cryptoKey = await getCryptoKey(seg.keyInfo.uri);
                            const iv = seg.keyInfo.ivBytes || seqToIvBytes(seg.seq);
                            outBuf = await crypto.subtle.decrypt(
                                { name: 'AES-CBC', iv },
                                cryptoKey,
                                new Uint8Array(rawBuf)
                            );
                        }
                        if (i === 0 && idx === 0) {
                            const firstByte = new Uint8Array(outBuf)[0];
                            if (firstByte !== 0x47) {
                                throw new Error(`解密後檔頭異常: 0x${firstByte.toString(16)} (非 0x47)`);
                            }
                        }
                        return outBuf;
                    })
                );

                for (const buf of chunks) {
                    await writable.write(buf);
                }

                const pct = Math.min(100, Math.round(((i + batchSize) / tsItems.length) * 100));
                const latestQ = getQueue();
                const cur = latestQ.find(item => item.url === task.url);
                if (cur) {
                    cur.status = `下載中 ${pct}%`;
                    saveQueue(latestQ);
                }

                await new Promise(r => setTimeout(r, 300));
            }

            await writable.close();
            writable = null;

            saveQueue(getQueue().filter(item => item.url !== task.url));
        } catch (e) {
            console.error('[Jable Disk DL Error]', e);
            if (writable) {
                try { await writable.abort(); } catch (_) {}
            }
            if (e.message !== '任務已取消') {
                const latestQ = getQueue();
                const cur = latestQ.find(item => item.url === task.url);
                if (cur) {
                    cur.status = `失敗(${e.message})`;
                    saveQueue(latestQ);
                }
            }
        } finally {
            localWorking = false;
            setTimeout(processQueue, 3000);
        }
    }

    function updatePanel() {
        const listDiv = document.getElementById('jable-m3u8-queue-list');
        const statusBadge = document.getElementById('jable-m3u8-mgr-status');
        if (statusBadge) {
            if (dirHandle) {
                statusBadge.textContent = '🟢 本頁為總管分頁 (請勿關閉)';
                statusBadge.style.color = '#4ade80';
            } else if (isManagerAlive()) {
                statusBadge.textContent = '🔵 總管運作中 (本頁加入後可關閉)';
                statusBadge.style.color = '#60a5fa';
            } else {
                statusBadge.textContent = '🔴 尚未指定總管分頁';
                statusBadge.style.color = '#f87171';
            }
        }

        if (!listDiv) return;
        const q = getQueue();
        listDiv.innerHTML = q.length === 0 ? '<div style="color:#888;">佇列目前為空</div>' : '';
        q.forEach((item, idx) => {
            const isRunning = item.status.startsWith('下載中');
            const isFailed = item.status.startsWith('失敗');
            const color = isRunning ? '#4ade80' : (isFailed ? '#f87171' : '#a1a1aa');
            const row = document.createElement('div');
            row.style.cssText = 'display:flex;justify-content:space-between;align-items:center;margin-top:4px;padding-top:4px;border-top:1px solid #333;gap:6px;';
            row.innerHTML = `<span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;max-width:210px;" title="${item.title}">${idx + 1}. ${item.title}</span><span style="color:${color};white-space:nowrap;">${item.status}</span>`;
            const delBtn = document.createElement('button');
            delBtn.textContent = '✕';
            delBtn.style.cssText = 'background:transparent;color:#f87171;border:none;cursor:pointer;';
            delBtn.onclick = () => saveQueue(getQueue().filter(t => t.url !== item.url));
            row.appendChild(delBtn);
            listDiv.appendChild(row);
        });
    }

    function ensureBox() {
        let box = document.getElementById('jable-m3u8-sniffer-box');
        if (box || !document.body) return box;
        box = document.createElement('div');
        box.id = 'jable-m3u8-sniffer-box';
        box.style.cssText = 'position:fixed;bottom:20px;right:20px;z-index:99999;background:#18181b;color:#4ade80;padding:12px;border:1px solid #4ade80;border-radius:8px;width:430px;font-size:12px;box-shadow:0 4px 12px rgba(0,0,0,0.6);font-family:sans-serif;';
        box.innerHTML = `
            <div style="font-weight:bold;margin-bottom:4px;display:flex;justify-content:space-between;align-items:center;gap:4px;">
                <span>Jable m3u8 偵測與硬碟直寫佇列</span>
                <div>
                    <button id="jable-m3u8-retry-btn" style="background:#2563eb;color:#fff;border:none;padding:2px 6px;border-radius:4px;cursor:pointer;font-size:11px;margin-right:4px;">重試失敗項</button>
                    <button id="jable-m3u8-clear-btn" style="background:#3f3f46;color:#fff;border:none;padding:2px 6px;border-radius:4px;cursor:pointer;font-size:11px;">清空</button>
                </div>
            </div>
            <div id="jable-m3u8-mgr-status" style="font-size:11px;margin-bottom:8px;font-weight:bold;"></div>
            <button id="jable-m3u8-dir-btn" style="background:#f59e0b;color:#000;border:none;padding:5px 10px;border-radius:4px;cursor:pointer;font-weight:bold;width:100%;margin-bottom:8px;">
                📁 1. 設此分頁為總管並選擇資料夾 (建議在首頁點擊)
            </button>
            <div id="jable-m3u8-detected-list"></div>
            <div id="jable-m3u8-queue-list" style="margin-top:6px;"></div>
        `;
        document.body.appendChild(box);

        const dirBtn = document.getElementById('jable-m3u8-dir-btn');
        dirBtn.onclick = async () => {
            try {
                dirHandle = await window.showDirectoryPicker({ mode: 'readwrite' });
                dirBtn.textContent = `✅ 寫入資料夾：${dirHandle.name} (請勿關閉此頁)`;
                dirBtn.style.background = '#16a34a';
                dirBtn.style.color = '#fff';
                GM_setValue(MGR_KEY, { tabId: TAB_ID, heartbeat: Date.now() });
                updatePanel();
                processQueue();
            } catch (e) {
                console.warn('取消選擇資料夾', e);
            }
        };

        document.getElementById('jable-m3u8-retry-btn').onclick = () => {
            const q = getQueue().map(item =>
                item.status.startsWith('失敗') ? { ...item, status: '等待中' } : item
            );
            saveQueue(q);
            processQueue();
        };

        document.getElementById('jable-m3u8-clear-btn').onclick = () => {
            saveQueue([]);
        };

        updatePanel();
        return box;
    }

    function showUrlBox(url) {
        if (!url || foundUrls.has(url)) return;
        foundUrls.add(url);

        const init = () => {
            if (!ensureBox()) return;
            const detected = document.getElementById('jable-m3u8-detected-list');
            const row = document.createElement('div');
            row.style.cssText = 'margin-bottom:6px;padding:6px;background:#27272a;border-radius:4px;';

            const urlText = document.createElement('div');
            urlText.textContent = url;
            urlText.title = url;
            urlText.style.cssText = 'color:#e4e4e7;font-size:11px;word-break:break-all;margin-bottom:6px;background:#09090b;padding:4px 6px;border-radius:4px;max-height:48px;overflow:auto;';

            const btnGroup = document.createElement('div');
            btnGroup.style.cssText = 'display:flex;gap:6px;';

            const copyBtn = document.createElement('button');
            copyBtn.textContent = '複製路徑';
            copyBtn.style.cssText = 'background:#3f3f46;color:#fff;border:none;padding:4px 10px;border-radius:4px;cursor:pointer;font-size:11px;white-space:nowrap;';
            copyBtn.onclick = () => {
                navigator.clipboard.writeText(url).then(() => {
                    copyBtn.textContent = '已複製！';
                    setTimeout(() => { copyBtn.textContent = '複製路徑'; }, 1500);
                });
            };

            const quality = url.match(/(\d+p)/)?.[1] || '串流';
            const addBtn = document.createElement('button');
            addBtn.textContent = `+ 2. 加入佇列 (${quality})`;
            addBtn.style.cssText = 'background:#4ade80;color:#000;border:none;padding:4px 10px;border-radius:4px;cursor:pointer;font-weight:bold;flex:1;';
            addBtn.onclick = () => {
                if (!dirHandle && !isManagerAlive()) {
                    alert('請先在「Jable 首頁分頁」點擊橘色按鈕選擇儲存資料夾並設為總管，再回到影片分頁加入佇列！');
                    return;
                }
                const added = addToQueue(url, getTitle(), window.location.href);
                addBtn.textContent = added ? '已加入！可安全關閉此分頁' : '已在佇列中';
                processQueue();
            };

            btnGroup.appendChild(copyBtn);
            btnGroup.appendChild(addBtn);
            row.appendChild(urlText);
            row.appendChild(btnGroup);
            detected.appendChild(row);
        };

        if (document.readyState === 'loading') {
            window.addEventListener('DOMContentLoaded', init);
        } else {
            init();
        }
    }

    function scanExistingM3u8() {
        try {
            const entries = performance.getEntriesByType('resource');
            entries.forEach(entry => {
                if (entry.name && entry.name.includes('.m3u8')) {
                    showUrlBox(entry.name);
                }
            });
        } catch (_) {}

        try {
            const scripts = document.querySelectorAll('script');
            scripts.forEach(s => {
                const match = s.textContent.match(/https?:\/\/[^\s"'`<>]+\.m3u8[^\s"'`<>]*/g);
                if (match) {
                    match.forEach(u => showUrlBox(u));
                }
            });
        } catch (_) {}
    }

    function initDownloaderUI() {
        ensureBox();
        scanExistingM3u8();
        GM_addValueChangeListener(QUEUE_KEY, updatePanel);
        GM_addValueChangeListener(MGR_KEY, updatePanel);

        setInterval(() => {
            scanExistingM3u8();
            if (dirHandle) {
                GM_setValue(MGR_KEY, { tabId: TAB_ID, heartbeat: Date.now() });
                processQueue();
            }
            updatePanel();
        }, 3000);
    }

    window.addEventListener('beforeunload', () => {
        if (dirHandle) {
            GM_setValue(MGR_KEY, null);
        }
    });

    if (document.readyState === 'loading') {
        window.addEventListener('DOMContentLoaded', initDownloaderUI);
    } else {
        initDownloaderUI();
    }

    const origFetch = window.fetch;
    window.fetch = async function (...args) {
        const url = typeof args[0] === 'string' ? args[0] : (args[0] && args[0].url);
        if (url && url.includes('.m3u8')) showUrlBox(url);
        return origFetch.apply(this, args);
    };

    const origOpen = XMLHttpRequest.prototype.open;
    XMLHttpRequest.prototype.open = function (method, url) {
        if (typeof url === 'string' && url.includes('.m3u8')) showUrlBox(url);
        return origOpen.apply(this, arguments);
    };
})();
