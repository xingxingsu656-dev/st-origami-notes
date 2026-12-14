(() => {
    const M = 'st_feb_box_v34';
    const EYE_OPEN_SVG = `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>`;
    const EYE_HIDE_SVG = `<svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94"/><path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19"/><line x1="1" y1="1" x2="23" y2="23"/></svg>`;
    const BOOKMARK_SVG = `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/></svg>`;

    const PAPER_THEMES = {
        cream: { name: '复古信纸', bg: '#f7f1e3', ink: '#3b3228', accent: '#8c6d46', line: 'rgba(140, 109, 70, 0.16)' },
        paper: { name: '素雅宣纸', bg: '#faf9f6', ink: '#262626', accent: '#666666', line: 'rgba(100, 100, 100, 0.14)' },
        kraft: { name: '牛皮手账', bg: '#e3cfa8', ink: '#3a2b1c', accent: '#7a5836', line: 'rgba(122, 88, 54, 0.18)' },
        sakura: { name: '樱粉信笺', bg: '#fdf0f3', ink: '#4a2c35', accent: '#b86b82', line: 'rgba(184, 107, 130, 0.16)' },
        night: { name: '暗夜鎏金', bg: '#1b1d24', ink: '#e8dfc8', accent: '#c9a86a', line: 'rgba(201, 168, 106, 0.18)' },
        custom: { name: '自定义色', bg: '#f7f1e3', ink: '#3b3228', accent: '#8c6d46', line: 'rgba(128, 128, 128, 0.18)' }
    };

    const DEFAULT_PAPER_STYLE = {
        theme: 'cream',
        texture: 'lines',
        border: 'double',
        font: 'serif',
        fontSize: 16,
        showAuthor: true,
        showDate: true,
        customBg: '#f7f1e3',
        customInk: '#3b3228'
    };

    let s = null, em = false, cv = 'list', eid = null, pc = '', prevItem = null;
    let lastDeletedId = null, toastTimer = null, countdownTimer = null;

    function getNow() {
        const d = new Date();
        const pad = n => String(n).padStart(2, '0');
        return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())} ${pad(d.getHours())}:${pad(d.getMinutes())}`;
    }

    function load() {
        let sv = window.SillyTavern?.getContext?.()?.extensionSettings?.[M];
        if (!sv) {
            try { const l = localStorage.getItem(M); if (l) sv = JSON.parse(l); } catch (e) {}
        }
        if (sv && Array.isArray(sv.categories) && Array.isArray(sv.items)) {
            s = sv;
        } else {
            s = {
                panelPos: null,
                panelSize: { w: 280, h: 350 },
                eyePos: null,
                activeCatId: 'cat_memory',
                activeSubId: '',
                categories: [
                    { id: 'cat_memory', name: '回忆', subs: [] },
                    { id: 'cat_emoji', name: '表情包', subs: [
                        { id: 'sub_happy', name: '开心' },
                        { id: 'sub_sad', name: '难过' },
                        { id: 'sub_super', name: '超级' }
                    ]},
                    { id: 'cat_kaomoji', name: '颜文字', subs: [] },
                    { id: 'cat_cmd', name: '常用指令', subs: [] }
                ],
                items: [
                    { id: 'd1', catId: 'cat_kaomoji', subId: '', label: '委屈', content: '(´；ω；`)', editTime: getNow() }
                ]
            };
        }
        if (!s.trash) s.trash = [];
        if (!s.panelSize || typeof s.panelSize.w !== 'number') s.panelSize = { w: 280, h: 350 };
        s.paperStyle = Object.assign({}, DEFAULT_PAPER_STYLE, s.paperStyle || {});

        // 确保第一排有「回忆」分类
        if (!s.categories.some(c => c.id === 'cat_memory' || c.name === '回忆')) {
            s.categories.unshift({ id: 'cat_memory', name: '回忆', subs: [] });
        }
        s.categories.forEach(c => { if (!Array.isArray(c.subs)) c.subs = []; });
        if (!s.categories.some(c => c.id === s.activeCatId)) {
            s.activeCatId = s.categories[0].id;
            s.activeSubId = '';
        }
        const curCat = s.categories.find(c => c.id === s.activeCatId);
        if (s.activeSubId && !curCat?.subs.some(sub => sub.id === s.activeSubId)) {
            s.activeSubId = '';
        }
    }

    function save() {
        try { localStorage.setItem(M, JSON.stringify(s)); } catch (e) {}
        const c = window.SillyTavern?.getContext?.();
        if (c?.extensionSettings) {
            c.extensionSettings[M] = s;
            c.saveSettingsDebounced?.();
        }
    }

    function esc(t) {
        return String(t ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
    }

    function uid(p) {
        return p + '_' + Date.now() + '_' + Math.random().toString(36).slice(2, 6);
    }

    function getImgSrc(text) {
        if (!text) return '';
        const t = text.trim();
        const md = t.match(/!\[[^\]]*\]\((https?:\/\/[^\s)]+)\)/i);
        if (md) return md[1];
        const html = t.match(/<img[^>]+src=["'](https?:\/\/[^"']+)["']/i);
        if (html) return html[1];
        return t;
    }

    // 净化酒馆消息：剔除标签、思考块、代码块与状态栏装饰条，整理正文段落
    function cleanStoryText(rawText) {
        if (!rawText) return '';
        let txt = String(rawText);
        txt = txt.replace(/<style[\s\S]*?<\/style>/gi, '');
        txt = txt.replace(/<script[\s\S]*?<\/script>/gi, '');
        txt = txt.replace(/<details[\s\S]*?<\/details>/gi, '');
        txt = txt.replace(/<(thinking|thought|status|statusbar)[\s\S]*?<\/\1>/gi, '');
        txt = txt.replace(/<!--[\s\S]*?-->/g, '');
        txt = txt.replace(/```[\s\S]*?```/g, '');
        txt = txt.replace(/【思考[\s\S]*?】/g, '');
        txt = txt.replace(/<br\s*\/?>/gi, '\n');
        txt = txt.replace(/<\/p>/gi, '\n\n');
        txt = txt.replace(/<[^>]+>/g, '');
        txt = txt.replace(/&nbsp;/g, ' ').replace(/&quot;/g, '"').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>');

        const lines = txt.split(/\r?\n/);
        const cleanedLines = [];
        for (let line of lines) {
            const trimmed = line.trim();
            if (!trimmed) {
                cleanedLines.push('');
                continue;
            }
            if (/^\|.*\|$/.test(trimmed)) continue;
            if (/^[=\-*~_#◆◇◈❖•·|｜【】\[\]（）()《》<>「」『』\s]+$/.test(trimmed)) continue;
            if (trimmed.length <= 24 && /^[》〉•·✦✧※★☆].*[《〈•·✦✧※★☆]$/.test(trimmed)) continue;
            if (/^[.#]?[\w-]+\s*\{[^}]*\}\s*$/.test(trimmed)) continue;

            cleanedLines.push(trimmed);
        }

        return cleanedLines
            .join('\n')
            .replace(/\n{3,}/g, '\n\n')
            .trim();
    }

    function showToast(msg, undoId = null) {
        lastDeletedId = undoId;
        const t = document.getElementById('st-feb-toast');
        const txt = document.getElementById('toast-txt');
        const undoBtn = document.getElementById('undo-b');
        if (!t || !txt) return;
        if (countdownTimer) clearInterval(countdownTimer);
        if (toastTimer) clearTimeout(toastTimer);

        if (undoId) {
            undoBtn.style.display = 'inline-block';
            let timeLeft = 4;
            txt.textContent = `${timeLeft} 秒后移入回收站`;
            t.classList.add('show');
            countdownTimer = setInterval(() => {
                timeLeft--;
                if (timeLeft > 0) txt.textContent = `${timeLeft} 秒后移入回收站`;
                else { clearInterval(countdownTimer); txt.textContent = `已移入回收站`; }
            }, 1000);
            toastTimer = setTimeout(() => {
                t.classList.remove('show');
                lastDeletedId = null;
                if (countdownTimer) clearInterval(countdownTimer);
            }, 4000);
        } else {
            undoBtn.style.display = 'none';
            txt.textContent = msg;
            t.classList.add('show');
            toastTimer = setTimeout(() => { t.classList.remove('show'); }, 2400);
        }
    }

    // 在酒馆每条消息的小铅笔旁注入收藏按钮
    function injectMessageButtons() {
        const mesList = document.querySelectorAll('#chat .mes');
        mesList.forEach(mesEl => {
            const btnBar = mesEl.querySelector('.mes_buttons');
            if (!btnBar || btnBar.querySelector('.st-feb-fav-btn')) return;

            const favBtn = document.createElement('div');
            favBtn.className = 'mes_button st-feb-fav-btn interactable';
            favBtn.title = '一键净化正文并存入「回忆」';
            favBtn.innerHTML = BOOKMARK_SVG;

            favBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                e.preventDefault();
                captureMessageToMemory(mesEl);
            });

            const editBtn = btnBar.querySelector('.mes_edit');
            if (editBtn) {
                btnBar.insertBefore(favBtn, editBtn);
            } else {
                btnBar.appendChild(favBtn);
            }
        });
    }

    function captureMessageToMemory(mesEl) {
        const mesIdAttr = mesEl.getAttribute('mesid');
        const ctx = window.SillyTavern?.getContext?.();
        const chatEntry = (mesIdAttr !== null && ctx?.chat) ? ctx.chat[Number(mesIdAttr)] : null;

        const author = chatEntry?.name || mesEl.querySelector('.name_text')?.textContent?.trim() || '未知角色';
        const floor = mesIdAttr !== null ? `#${mesIdAttr}` : '';
        const rawContent = chatEntry?.mes ?? mesEl.querySelector('.mes_text')?.innerText ?? '';
        const cleaned = cleanStoryText(rawContent);

        if (!cleaned) {
            showToast('该消息未提取到有效正文');
            return;
        }

        let memCat = s.categories.find(c => c.id === 'cat_memory' || c.name === '回忆');
        if (!memCat) {
            memCat = { id: 'cat_memory', name: '回忆', subs: [] };
            s.categories.unshift(memCat);
        }

        const now = getNow();
        s.items.unshift({
            id: uid('mem'),
            catId: memCat.id,
            subId: '',
            label: '',
            author: author,
            floor: floor,
            content: cleaned,
            editTime: now
        });

        save();
        if (document.getElementById('ov')?.classList.contains('open')) {
            render();
        }
        showToast(`✨ 已提取「${author}」正文存入回忆`);
    }

    function observeChatMessages() {
        injectMessageButtons();
        const observer = new MutationObserver(() => {
            injectMessageButtons();
        });
        observer.observe(document.body, { childList: true, subtree: true });
    }

    function ins(c) {
        const t = document.getElementById('send_textarea');
        if (!t) return;
        const st = t.selectionStart ?? t.value.length;
        const en = t.selectionEnd ?? t.value.length;
        const v = t.value;
        t.value = v.slice(0, st) + c + v.slice(en);
        t.selectionStart = t.selectionEnd = st + c.length;
        t.dispatchEvent(new Event('input', { bubbles: true }));
        t.dispatchEvent(new Event('change', { bubbles: true }));
        t.focus();
    }

    function flashInserted(cardEl) {
        const btn = cardEl?.querySelector('.i-btn.ins');
        if (!btn) return;
        btn.textContent = '✅';
        setTimeout(() => { if (btn) btn.textContent = '📥'; }, 800);
    }

    function applyEyePos(eyeFloat) {
        const maxX = Math.max(14, window.innerWidth - 60);
        const maxY = Math.max(14, window.innerHeight - 60);
        if (s.eyePos && typeof s.eyePos.x === 'number' && typeof s.eyePos.y === 'number') {
            s.eyePos = {
                x: Math.min(Math.max(14, s.eyePos.x), maxX),
                y: Math.min(Math.max(14, s.eyePos.y), maxY)
            };
            eyeFloat.style.left = s.eyePos.x + 'px';
            eyeFloat.style.top = s.eyePos.y + 'px';
            eyeFloat.style.right = 'auto';
            eyeFloat.style.bottom = 'auto';
        }
    }

    function applyPanelRect(p) {
        const maxW = Math.max(210, window.innerWidth - 12);
        const maxH = Math.max(220, window.innerHeight - 16);
        const w = Math.min(Math.max(210, s.panelSize.w || 280), maxW);
        const h = Math.min(Math.max(220, s.panelSize.h || 350), maxH);
        s.panelSize = { w, h };
        if (!s.panelPos || typeof s.panelPos.x !== 'number') {
            s.panelPos = {
                x: Math.max(6, Math.round((window.innerWidth - w) / 2)),
                y: Math.max(8, Math.round((window.innerHeight - h) / 2))
            };
        }
        const x = Math.min(Math.max(4, s.panelPos.x), Math.max(4, window.innerWidth - w - 4));
        const y = Math.min(Math.max(4, s.panelPos.y), Math.max(4, window.innerHeight - h - 4));
        s.panelPos = { x, y };
        p.style.width = w + 'px';
        p.style.height = h + 'px';
        p.style.left = x + 'px';
        p.style.top = y + 'px';
    }

    function hideToEye() {
        const p = document.getElementById('panel');
        const ov = document.getElementById('ov');
        const eyeFloat = document.getElementById('eye-float');
        const eyeBtn = p?.querySelector('.eye-btn');
        if (!eyeFloat) return;
        if (p && ov?.classList.contains('open')) {
            const r = eyeBtn ? eyeBtn.getBoundingClientRect() : p.getBoundingClientRect();
            if (r.width > 0) {
                s.eyePos = { x: Math.round(r.left), y: Math.round(r.top) };
            }
        }
        ov?.classList.remove('open');
        applyEyePos(eyeFloat);
        eyeFloat.classList.add('show');
        save();
    }

    function openFromEye() {
        const p = document.getElementById('panel');
        const ov = document.getElementById('ov');
        const eyeFloat = document.getElementById('eye-float');
        if (!p || !ov || !eyeFloat) return;
        const r = eyeFloat.getBoundingClientRect();
        if (r.width > 0) {
            s.eyePos = { x: Math.round(r.left), y: Math.round(r.top) };
            s.panelPos = { x: s.eyePos.x - 8, y: s.eyePos.y - 6 };
        }
        eyeFloat.classList.remove('show');
        cv = 'list';
        eid = null;
        render();
        applyPanelRect(p);
        ov.classList.add('open');
        save();
            }
  // 高清纸张美图绘制引擎
    function drawMemoryPaperImage(item, styleCfg) {
        const theme = PAPER_THEMES[styleCfg.theme] || PAPER_THEMES.cream;
        const bgColor = styleCfg.theme === 'custom' ? styleCfg.customBg : theme.bg;
        const inkColor = styleCfg.theme === 'custom' ? styleCfg.customInk : theme.ink;
        const accentColor = styleCfg.theme === 'custom' ? styleCfg.customInk : theme.accent;
        const lineColor = styleCfg.theme === 'custom' ? 'rgba(128,128,128,0.18)' : theme.line;

        const logicalW = 360;
        const padX = 28;
        const padTop = 30;
        const padBottom = 30;
        const contentW = logicalW - padX * 2;
        const fontSize = Number(styleCfg.fontSize) || 16;
        const lineHeight = Math.round(fontSize * 1.72);
        const fontFamily = styleCfg.font === 'sans'
            ? '"PingFang SC", "Microsoft YaHei", sans-serif'
            : '"Songti SC", "Noto Serif SC", "SimSun", Georgia, serif';

        const measureCanvas = document.createElement('canvas');
        const mCtx = measureCanvas.getContext('2d');
        mCtx.font = `${fontSize}px ${fontFamily}`;

        const rawParas = String(item.content || '').split(/\n/);
        const wrappedLines = [];
        rawParas.forEach((para, idx) => {
            const pText = para.trim();
            if (!pText) {
                if (idx > 0 && wrappedLines[wrappedLines.length - 1] !== '') {
                    wrappedLines.push('');
                }
                return;
            }
            let curLine = '';
            for (const ch of pText) {
                const testLine = curLine + ch;
                if (mCtx.measureText(testLine).width > contentW && curLine.length > 0) {
                    wrappedLines.push(curLine);
                    curLine = ch;
                } else {
                    curLine = testLine;
                }
            }
            if (curLine) wrappedLines.push(curLine);
            if (idx < rawParas.length - 1) {
                wrappedLines.push('');
            }
        });
        while (wrappedLines.length > 0 && wrappedLines[wrappedLines.length - 1] === '') {
            wrappedLines.pop();
        }

        const titleText = (item.label?.trim() || item.author || '').trim();
        const hasHeader = styleCfg.showAuthor && titleText.length > 0;
        const headerH = hasHeader ? 42 : 8;
        const dateStr = item.editTime || getNow();
        const hasFooter = styleCfg.showDate;
        const footerH = hasFooter ? 36 : 10;

        const bodyH = Math.max(lineHeight * 2, wrappedLines.length * lineHeight);
        const logicalH = padTop + headerH + bodyH + footerH + padBottom;

        const dpr = 2.5;
        const canvas = document.createElement('canvas');
        canvas.width = Math.round(logicalW * dpr);
        canvas.height = Math.round(logicalH * dpr);
        const ctx = canvas.getContext('2d');
        ctx.scale(dpr, dpr);

        ctx.fillStyle = bgColor;
        ctx.fillRect(0, 0, logicalW, logicalH);

        for (let i = 0; i < 650; i++) {
            const nx = (Math.sin(i * 12.9898) * 43758.5453 % 1 + 1) % 1 * logicalW;
            const ny = (Math.sin(i * 78.233) * 29413.123 % 1 + 1) % 1 * logicalH;
            ctx.fillStyle = i % 2 === 0 ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.035)';
            ctx.fillRect(nx, ny, 1.2, 1.2);
        }

        if (styleCfg.texture === 'grid') {
            ctx.strokeStyle = lineColor;
            ctx.lineWidth = 0.7;
            for (let gx = 18; gx < logicalW; gx += 18) {
                ctx.beginPath(); ctx.moveTo(gx, 0); ctx.lineTo(gx, logicalH); ctx.stroke();
            }
            for (let gy = 18; gy < logicalH; gy += 18) {
                ctx.beginPath(); ctx.moveTo(0, gy); ctx.lineTo(logicalW, gy); ctx.stroke();
            }
        } else if (styleCfg.texture === 'dots') {
            ctx.fillStyle = lineColor;
            for (let dx = 18; dx < logicalW; dx += 18) {
                for (let dy = 18; dy < logicalH; dy += 18) {
                    ctx.beginPath(); ctx.arc(dx, dy, 1, 0, Math.PI * 2); ctx.fill();
                }
            }
        }

        ctx.strokeStyle = accentColor;
        if (styleCfg.border === 'double') {
            ctx.globalAlpha = 0.45;
            ctx.lineWidth = 1.2;
            ctx.strokeRect(12, 12, logicalW - 24, logicalH - 24);
            ctx.lineWidth = 0.7;
            ctx.strokeRect(16, 16, logicalW - 32, logicalH - 32);
            ctx.globalAlpha = 1;
        } else if (styleCfg.border === 'dashed') {
            ctx.save();
            ctx.globalAlpha = 0.5;
            ctx.setLineDash([4, 4]);
            ctx.lineWidth = 1.1;
            ctx.strokeRect(14, 14, logicalW - 28, logicalH - 28);
            ctx.restore();
        } else if (styleCfg.border === 'minimal') {
            ctx.globalAlpha = 0.35;
            ctx.lineWidth = 1;
            ctx.strokeRect(14, 14, logicalW - 28, logicalH - 28);
            ctx.globalAlpha = 1;
        }

        let curY = padTop;

        if (hasHeader) {
            ctx.fillStyle = accentColor;
            ctx.font = `bold ${Math.max(13, fontSize - 1)}px ${fontFamily}`;
            ctx.textBaseline = 'top';
            ctx.fillText(`「 ${titleText} 」`, padX, curY);

            ctx.strokeStyle = accentColor;
            ctx.globalAlpha = 0.3;
            ctx.lineWidth = 0.8;
            ctx.beginPath();
            ctx.moveTo(padX, curY + 26);
            ctx.lineTo(logicalW - padX, curY + 26);
            ctx.stroke();
            ctx.globalAlpha = 1;
            curY += headerH;
        }

        ctx.font = `${fontSize}px ${fontFamily}`;
        ctx.textBaseline = 'top';

        wrappedLines.forEach((lineStr) => {
            if (styleCfg.texture === 'lines') {
                ctx.strokeStyle = lineColor;
                ctx.lineWidth = 0.8;
                ctx.beginPath();
                ctx.moveTo(padX, curY + lineHeight - 4);
                ctx.lineTo(logicalW - padX, curY + lineHeight - 4);
                ctx.stroke();
            }
            if (lineStr) {
                ctx.fillStyle = inkColor;
                ctx.fillText(lineStr, padX, curY + 2);
            }
            curY += lineHeight;
        });

        if (hasFooter) {
            curY += 12;
            ctx.fillStyle = accentColor;
            ctx.globalAlpha = 0.78;
            ctx.font = `11px ${fontFamily}`;
            ctx.textAlign = 'right';
            ctx.fillText(`—— ${dateStr}`, logicalW - padX, curY);
            ctx.textAlign = 'left';
            ctx.globalAlpha = 1;
        }

        return canvas.toDataURL('image/png');
    }

    function openDiyModal(item) {
        const modal = document.getElementById('st-feb-diy');
        if (!modal || !item) return;

        let draft = Object.assign({}, s.paperStyle);

        const refreshDiy = () => {
            const dataUrl = drawMemoryPaperImage(item, draft);
            const imgEl = modal.querySelector('#diy-out-img');
            if (imgEl) imgEl.src = dataUrl;

            modal.querySelectorAll('[data-theme]').forEach(el => el.classList.toggle('on', el.dataset.theme === draft.theme));
            modal.querySelectorAll('[data-tex]').forEach(el => el.classList.toggle('on', el.dataset.tex === draft.texture));
            modal.querySelectorAll('[data-bdr]').forEach(el => el.classList.toggle('on', el.dataset.bdr === draft.border));
            modal.querySelectorAll('[data-fnt]').forEach(el => el.classList.toggle('on', el.dataset.fnt === draft.font));
            modal.querySelectorAll('[data-fsz]').forEach(el => el.classList.toggle('on', Number(el.dataset.fsz) === Number(draft.fontSize)));

            const customRow = modal.querySelector('#diy-custom-colors');
            if (customRow) customRow.style.display = draft.theme === 'custom' ? 'flex' : 'none';
        };

        const themePills = Object.entries(PAPER_THEMES).map(([k, v]) =>
            `<button class="diy-pill" data-theme="${k}">${v.name}</button>`
        ).join('');

        modal.innerHTML = `
            <div class="diy-box">
                <div class="diy-hd">
                    <span>📜 纸张美图 DIY</span>
                    <button class="feb-btn" id="diy-close">×</button>
                </div>
                <div class="diy-preview-wrap">
                    <img id="diy-out-img" alt="回忆卡片预览" />
                    <div class="diy-tip">📱 手机长按上方预览图即可直接保存到相册</div>
                </div>
                <div class="diy-controls">
                    <div class="diy-row">
                        <span class="diy-row-lbl">纸张底色</span>
                        <div class="diy-pills">${themePills}</div>
                    </div>
                    <div class="diy-row" id="diy-custom-colors" style="display:none;">
                        <span class="diy-row-lbl">自选颜色</span>
                        <div style="display:flex;gap:12px;align-items:center;">
                            <label>纸色 <input type="color" id="diy-c-bg" value="${esc(draft.customBg)}"></label>
                            <label>字色 <input type="color" id="diy-c-ink" value="${esc(draft.customInk)}"></label>
                        </div>
                    </div>
                    <div class="diy-row">
                        <span class="diy-row-lbl">纸张纹理</span>
                        <div class="diy-pills">
                            <button class="diy-pill" data-tex="lines">信纸横线</button>
                            <button class="diy-pill" data-tex="grid">方格稿纸</button>
                            <button class="diy-pill" data-tex="dots">点阵手账</button>
                            <button class="diy-pill" data-tex="plain">纯净留白</button>
                        </div>
                    </div>
                    <div class="diy-row">
                        <span class="diy-row-lbl">边框样式</span>
                        <div class="diy-pills">
                            <button class="diy-pill" data-bdr="double">双线书摘</button>
                            <button class="diy-pill" data-bdr="dashed">手账虚线</button>
                            <button class="diy-pill" data-bdr="minimal">极简单线</button>
                            <button class="diy-pill" data-bdr="none">无边框</button>
                        </div>
                    </div>
                    <div class="diy-row">
                        <span class="diy-row-lbl">字体字号</span>
                        <div class="diy-pills">
                            <button class="diy-pill" data-fnt="serif">文艺衬线</button>
                            <button class="diy-pill" data-fnt="sans">现代无衬线</button>
                            <button class="diy-pill" data-fsz="14">小</button>
                            <button class="diy-pill" data-fsz="16">中</button>
                            <button class="diy-pill" data-fsz="18">大</button>
                        </div>
                    </div>
                    <div class="diy-row">
                        <span class="diy-row-lbl">署名落款</span>
                        <div style="display:flex;gap:14px;align-items:center;">
                            <label style="cursor:pointer;"><input type="checkbox" id="diy-chk-author" ${draft.showAuthor ? 'checked' : ''}> 显示角色名</label>
                            <label style="cursor:pointer;"><input type="checkbox" id="diy-chk-date" ${draft.showDate ? 'checked' : ''}> 显示日期</label>
                        </div>
                    </div>
                </div>
                <div class="diy-ft">
                    <button class="feb-btn" id="diy-save-preset">💾 保存为默认样式</button>
                    <button class="feb-btn on" id="diy-download">⬇️ 下载 PNG</button>
                </div>
            </div>
        `;

        modal.querySelector('#diy-close').onclick = () => modal.classList.remove('open');
        modal.onclick = (e) => { if (e.target === modal) modal.classList.remove('open'); };

        modal.querySelectorAll('[data-theme]').forEach(b => b.onclick = () => { draft.theme = b.dataset.theme; refreshDiy(); });
        modal.querySelectorAll('[data-tex]').forEach(b => b.onclick = () => { draft.texture = b.dataset.tex; refreshDiy(); });
        modal.querySelectorAll('[data-bdr]').forEach(b => b.onclick = () => { draft.border = b.dataset.bdr; refreshDiy(); });
        modal.querySelectorAll('[data-fnt]').forEach(b => b.onclick = () => { draft.font = b.dataset.fnt; refreshDiy(); });
        modal.querySelectorAll('[data-fsz]').forEach(b => b.onclick = () => { draft.fontSize = Number(b.dataset.fsz); refreshDiy(); });

        modal.querySelector('#diy-c-bg').oninput = (e) => { draft.customBg = e.target.value; refreshDiy(); };
        modal.querySelector('#diy-c-ink').oninput = (e) => { draft.customInk = e.target.value; refreshDiy(); };
        modal.querySelector('#diy-chk-author').onchange = (e) => { draft.showAuthor = e.target.checked; refreshDiy(); };
        modal.querySelector('#diy-chk-date').onchange = (e) => { draft.showDate = e.target.checked; refreshDiy(); };

        modal.querySelector('#diy-save-preset').onclick = () => {
            s.paperStyle = Object.assign({}, draft);
            save();
            showToast('✅ 已保存你的专属纸张样式');
        };

        modal.querySelector('#diy-download').onclick = () => {
            const imgSrc = modal.querySelector('#diy-out-img')?.src;
            if (!imgSrc) return;
            const a = document.createElement('a');
            a.href = imgSrc;
            a.download = `memory-${Date.now()}.png`;
            a.click();
        };

        refreshDiy();
        modal.classList.add('open');
    }

    function init() {
        if (document.getElementById('eye-float')) return;

        const o = document.createElement('div');
        o.id = 'ov';
        o.innerHTML = '<div id="panel"></div>';
        document.body.appendChild(o);

        const prev = document.createElement('div');
        prev.id = 'prev';
        prev.innerHTML = `<div id="prev-c"><div id="prev-t"></div><div class="f-foot"><button class="feb-btn" id="prev-x">关闭</button><button class="feb-btn" id="prev-diy">🖼️ 纸张存图</button><button class="feb-btn on" id="prev-i">填入输入框</button></div></div>`;
        document.body.appendChild(prev);

        const diy = document.createElement('div');
        diy.id = 'st-feb-diy';
        document.body.appendChild(diy);

        const toast = document.createElement('div');
        toast.id = 'st-feb-toast';
        toast.innerHTML = `<span id="toast-txt"></span><button id="undo-b">撤销</button>`;
        document.body.appendChild(toast);

        const eyeFloat = document.createElement('div');
        eyeFloat.id = 'eye-float';
        eyeFloat.title = '轻点打开折纸集，按住拖动位置';
        eyeFloat.innerHTML = EYE_HIDE_SVG;
        document.body.appendChild(eyeFloat);
        applyEyePos(eyeFloat);
        eyeFloat.classList.add('show');

        let esx = 0, esy = 0, eox = 0, eoy = 0, emv = false, epressing = false;
        eyeFloat.onpointerdown = e => {
            epressing = true;
            emv = false;
            const r = eyeFloat.getBoundingClientRect();
            esx = e.clientX; esy = e.clientY; eox = r.left; eoy = r.top;
            try { eyeFloat.setPointerCapture(e.pointerId); } catch (err) {}
        };
        eyeFloat.onpointermove = e => {
            if (!epressing) return;
            const dx = e.clientX - esx, dy = e.clientY - esy;
            if (!emv && Math.hypot(dx, dy) > 18) emv = true;
            if (emv) {
                const maxX = Math.max(14, window.innerWidth - 60);
                const maxY = Math.max(14, window.innerHeight - 60);
                s.eyePos = { x: Math.min(Math.max(14, eox + dx), maxX), y: Math.min(Math.max(14, eoy + dy), maxY) };
                eyeFloat.style.left = s.eyePos.x + 'px';
                eyeFloat.style.top = s.eyePos.y + 'px';
                eyeFloat.style.right = 'auto';
                eyeFloat.style.bottom = 'auto';
            }
        };
        const endEyePress = e => {
            if (!epressing) return;
            epressing = false;
            try { if (eyeFloat.hasPointerCapture(e.pointerId)) eyeFloat.releasePointerCapture(e.pointerId); } catch (err) {}
            if (emv) save();
            else openFromEye();
        };
        eyeFloat.onpointerup = endEyePress;
        eyeFloat.onpointercancel = endEyePress;

        window.addEventListener('resize', () => {
            applyEyePos(eyeFloat);
            const p = document.getElementById('panel');
            if (p && o.classList.contains('open')) applyPanelRect(p);
        });

        document.getElementById('prev-x').onclick = () => prev.classList.remove('open');
        document.getElementById('prev-i').onclick = () => { ins(pc); prev.classList.remove('open'); };
        document.getElementById('prev-diy').onclick = () => {
            prev.classList.remove('open');
            if (prevItem) openDiyModal(prevItem);
        };
        document.getElementById('undo-b').onclick = () => {
            if (lastDeletedId) {
                const idx = s.trash.findIndex(x => x.id === lastDeletedId);
                if (idx > -1) {
                    const item = s.trash.splice(idx, 1)[0];
                    const targetCat = s.categories.find(c => c.id === item.catId);
                    if (!targetCat) { item.catId = s.activeCatId; item.subId = ''; }
                    else if (item.subId && !targetCat.subs.some(sub => sub.id === item.subId)) { item.subId = ''; }
                    delete item.delTime;
                    s.items.unshift(item);
                    save();
                    render();
                }
                toast.classList.remove('show');
                lastDeletedId = null;
                if (toastTimer) clearTimeout(toastTimer);
                if (countdownTimer) clearInterval(countdownTimer);
            }
        };
          }
  function addSubCategory(cat) {
        if (!cat) return;
        const n = prompt(`在「${cat.name}」下新建子分类（如：开心、难过）：`);
        if (!n || !n.trim()) return;
        const ns = { id: uid('sub'), name: n.trim() };
        cat.subs.push(ns);
        s.activeSubId = ns.id;
        save();
        render();
    }

    function render() {
        const p = document.getElementById('panel');
        if (!p) return;
        if (cv === 'form') { renderForm(p); return; }
        if (cv === 'trash') { renderTrash(p); return; }

        const curCat = s.categories.find(c => c.id === s.activeCatId);
        const isImgCat = curCat && (curCat.name.includes('表情') || curCat.name.toLowerCase().includes('emoji') || curCat.name.toLowerCase().includes('pic'));
        const isMemoryCat = curCat && (curCat.id === 'cat_memory' || curCat.name === '回忆');

        const ai = s.items.filter(i => {
            if (i.catId !== s.activeCatId) return false;
            if (s.activeSubId && i.subId !== s.activeSubId) return false;
            return true;
        });

        const th = s.categories.map(c => {
            const ac = c.id === s.activeCatId ? 'on' : '';
            const de = em && c.id !== 'cat_memory' && s.categories.length > 1 ? `<span class="t-del" data-dc="${c.id}">×</span>` : '';
            return `<div class="tab ${ac}" data-c="${c.id}">${esc(c.name)}${de}</div>`;
        }).join('');

        let subBarHtml = '';
        if (curCat && curCat.subs.length > 0) {
            const allOn = !s.activeSubId ? 'on' : '';
            const subItemsHtml = curCat.subs.map(sub => {
                const son = s.activeSubId === sub.id ? 'on' : '';
                const sdel = em ? `<span class="st-del" data-ds="${sub.id}">×</span>` : '';
                return `<div class="sub-tab ${son}" data-sc="${sub.id}">${esc(sub.name)}${sdel}</div>`;
            }).join('');
            subBarHtml = `
                <div class="sub-tabs">
                    <div class="sub-tab ${allOn}" data-sc="">全部</div>
                    ${subItemsHtml}
                    <button class="feb-btn" id="add-sub-inline" style="padding:1px 6px;font-size:11px;border-radius:10px;">+</button>
                </div>
            `;
        }

        let bh = '';
        if (ai.length === 0) {
            bh = isMemoryCat
                ? '<div class="empty">还没有收藏回忆，去酒馆消息右上角点小铅笔旁的书签按钮试试吧</div>'
                : '<div class="empty">空的，点上方「+ 添加」存入内容</div>';
        } else if (isImgCat) {
            bh = `<div class="img-section"><div class="img-row">${ai.map(i => {
                const l = i.label?.trim() || '表情';
                const imgSrc = getImgSrc(i.content);
                return `<div class="feb-item img" data-i="${i.id}">
                            <div class="tool">
                                <button class="i-btn ins" data-a="ins">📥</button>
                                <div style="display:flex;gap:2px">
                                    <button class="i-btn del" data-a="del">🗑️</button>
                                    <button class="i-btn ed" data-a="ed">✏️</button>
                                </div>
                            </div>
                            <img src="${esc(imgSrc)}" referrerpolicy="no-referrer" loading="lazy">
                            <div class="lbl">${esc(l)}</div>
                        </div>`;
            }).join('')}</div></div>`;
        } else {
            bh = `<div class="txt-section">${ai.map(i => {
                const displayTxt = i.label?.trim() ? `【${i.label.trim()}】\n${i.content}` : i.content;
                const subObj = curCat?.subs.find(sub => sub.id === i.subId);
                const subTag = subObj ? `<span class="sub-badge">${esc(subObj.name)}</span>` : '';
                const metaLeft = i.author ? `${esc(i.author)} ${esc(i.floor || '')} · ${i.editTime || ''}` : (i.editTime ? `编辑:${i.editTime}` : '');
                const timeTag = (metaLeft || subTag)
                    ? `<div class="time-tag"><span>${metaLeft}</span>${subTag}</div>`
                    : '';
                const imgGenBtn = isMemoryCat ? `<button class="i-btn img-gen" data-a="diy">🖼️ 存图</button>` : '';
                return `<div class="feb-item txt" data-i="${i.id}">
                            <div class="tool">
                                <div style="display:flex;gap:4px;align-items:center;">
                                    <button class="i-btn ins" data-a="ins">📥</button>
                                    ${imgGenBtn}
                                </div>
                                <div style="display:flex;gap:4px">
                                    <button class="i-btn del" data-a="del">🗑️</button>
                                    <button class="i-btn ed" data-a="ed">✏️</button>
                                </div>
                            </div>
                            ${timeTag}
                            <div class="lbl">${esc(displayTxt)}</div>
                        </div>`;
            }).join('')}</div>`;
        }

        p.innerHTML = `
            <div class="hd-title-row">
                <button class="eye-btn" id="eye-hide" title="收起为悬浮小眼睛">${EYE_OPEN_SVG}</button>
                <div class="hd-title" id="drag-handle">折纸集</div>
                <button class="close-x" id="cls" title="收起为悬浮小眼睛">×</button>
            </div>
            <div class="hd-tools">
                <button class="feb-btn" id="add-i">+ 添加</button>
                <button class="feb-btn" id="add-sc">+ 子分类</button>
                <button class="feb-btn" id="go-trash">♻️ 回收站</button>
                <button class="feb-btn ${em ? 'on' : ''}" id="tog-ed">${em ? '完成' : '管理'}</button>
            </div>
            <div class="tabs">${th}<button class="feb-btn" id="add-c" style="padding:2px 8px;">+</button></div>
            ${subBarHtml}
            <div class="body">${bh}</div>
            ${em ? `<div class="b-bar"><span style="opacity:.75">管理模式</span><div style="display:flex;gap:4px"><button class="feb-btn" id="exp">导出</button><button class="feb-btn" id="imp">导入</button><input type="file" id="f-inp" accept=".json" style="display:none"></div></div>` : ''}
        `;
        bindDrag(p);
        bindResize(p);
        bind(p);
    }

    function bindDrag(p) {
        const handle = p.querySelector('#drag-handle');
        if (!handle) return;
        let sx = 0, sy = 0, ox = 0, oy = 0, dragging = false;
        handle.onpointerdown = e => {
            dragging = true;
            try { handle.setPointerCapture(e.pointerId); } catch (err) {}
            sx = e.clientX; sy = e.clientY;
            ox = s.panelPos.x; oy = s.panelPos.y;
        };
        handle.onpointermove = e => {
            if (!dragging) return;
            const maxX = Math.max(4, window.innerWidth - p.offsetWidth - 4);
            const maxY = Math.max(4, window.innerHeight - p.offsetHeight - 4);
            s.panelPos.x = Math.min(Math.max(4, ox + (e.clientX - sx)), maxX);
            s.panelPos.y = Math.min(Math.max(4, oy + (e.clientY - sy)), maxY);
            p.style.left = s.panelPos.x + 'px';
            p.style.top = s.panelPos.y + 'px';
        };
        const endDrag = e => {
            if (!dragging) return;
            dragging = false;
            try { if (handle.hasPointerCapture(e.pointerId)) handle.releasePointerCapture(e.pointerId); } catch (err) {}
            save();
        };
        handle.onpointerup = endDrag;
        handle.onpointercancel = endDrag;
    }

    function bindResize(p) {
        const handles = [
            { cls: 'rz-r', dir: 'r' }, { cls: 'rz-b', dir: 'b' },
            { cls: 'rz-l', dir: 'l' }, { cls: 'rz-t', dir: 't' },
            { cls: 'rz-br', dir: 'br' }, { cls: 'rz-bl', dir: 'bl' }
        ];
        handles.forEach(h => {
            const el = document.createElement('div');
            el.className = `rz-handle ${h.cls}`;
            p.appendChild(el);
            let sx = 0, sy = 0, sw = 0, sh = 0, sl = 0, st = 0, resizing = false;
            el.onpointerdown = e => {
                e.stopPropagation();
                resizing = true;
                try { el.setPointerCapture(e.pointerId); } catch (err) {}
                sx = e.clientX; sy = e.clientY;
                sw = p.offsetWidth; sh = p.offsetHeight;
                sl = s.panelPos.x; st = s.panelPos.y;
            };
            el.onpointermove = e => {
                if (!resizing) return;
                const dx = e.clientX - sx, dy = e.clientY - sy;
                const minW = 210, minH = 220;
                const maxW = window.innerWidth - 12, maxH = window.innerHeight - 12;
                let nw = sw, nh = sh, nx = sl, ny = st;

                if (h.dir.includes('r')) nw = Math.min(Math.max(minW, sw + dx), maxW - sl);
                if (h.dir.includes('l')) {
                    const rawW = sw - dx;
                    nw = Math.min(Math.max(minW, rawW), sl + sw - 6);
                    nx = sl + (sw - nw);
                }
                if (h.dir.includes('b')) nh = Math.min(Math.max(minH, sh + dy), maxH - st);
                if (h.dir.includes('t')) {
                    const rawH = sh - dy;
                    nh = Math.min(Math.max(minH, rawH), st + sh - 6);
                    ny = st + (sh - nh);
                }

                s.panelSize = { w: Math.round(nw), h: Math.round(nh) };
                s.panelPos = { x: Math.round(nx), y: Math.round(ny) };
                p.style.width = s.panelSize.w + 'px';
                p.style.height = s.panelSize.h + 'px';
                p.style.left = s.panelPos.x + 'px';
                p.style.top = s.panelPos.y + 'px';
            };
            const endResize = e => {
                if (!resizing) return;
                resizing = false;
                try { if (el.hasPointerCapture(e.pointerId)) el.releasePointerCapture(e.pointerId); } catch (err) {}
                save();
            };
            el.onpointerup = endResize;
            el.onpointercancel = endResize;
        });
    }

    function renderTrash(p) {
        let bh = '';
        if (!s.trash || s.trash.length === 0) {
            bh = '<div class="empty">回收站是空的~</div>';
        } else {
            const trashItems = [...s.trash].reverse();
            bh = `<div>${trashItems.map((i, revIdx) => {
                const realIdx = s.trash.length - 1 - revIdx;
                const l = i.label?.trim() || i.content;
                const shortL = l.length > 20 ? l.substring(0, 20) + '...' : l;
                const catObj = s.categories.find(c => c.id === i.catId);
                const subObj = catObj?.subs.find(sub => sub.id === i.subId);
                const pathName = catObj ? (subObj ? `${catObj.name} · ${subObj.name}` : catObj.name) : '未知';
                return `
                <div class="feb-item trash-item">
                    <div class="time-tag"><span>原:${esc(pathName)}</span><span style="color:#ff9999">删:${i.delTime ? i.delTime.substring(11) : '无'}</span></div>
                    <div class="lbl" style="margin-top:2px">${esc(shortL)}</div>
                    <div class="trash-act">
                        <button class="feb-btn danger" style="padding:2px 6px;font-size:10px" data-tdel="${realIdx}">彻底删除</button>
                        <button class="feb-btn on" style="padding:2px 6px;font-size:10px" data-tres="${realIdx}">恢复</button>
                    </div>
                </div>`;
            }).join('')}</div>`;
        }
        p.innerHTML = `
            <div class="hd-title-row">
                <button class="eye-btn" id="eye-hide" title="收起为悬浮小眼睛">${EYE_OPEN_SVG}</button>
                <div class="hd-title" id="drag-handle">回收站 ♻️</div>
                <button class="close-x" id="cls" title="收起为悬浮小眼睛">×</button>
            </div>
            <div class="hd-tools" style="border-bottom:none; padding-bottom:0;">
                <button class="feb-btn" id="back-list">返回列表</button>
            </div>
            <div class="body" style="margin-top:8px">${bh}</div>
        `;
        bindDrag(p);
        bindResize(p);
        p.querySelector('#eye-hide').onclick = hideToEye;
        p.querySelector('#cls').onclick = hideToEye;
        p.querySelector('#back-list').onclick = () => { cv = 'list'; render(); };
        p.querySelectorAll('.feb-btn[data-tdel]').forEach(b => {
            b.onclick = e => {
                e.stopPropagation();
                if (confirm('彻底删除无法恢复，确定吗？')) {
                    s.trash.splice(b.dataset.tdel, 1);
                    save();
                    renderTrash(p);
                }
            };
        });
        p.querySelectorAll('.feb-btn[data-tres]').forEach(b => {
            b.onclick = e => {
                e.stopPropagation();
                const item = s.trash.splice(b.dataset.tres, 1)[0];
                const targetCat = s.categories.find(c => c.id === item.catId);
                if (!targetCat) { item.catId = s.activeCatId; item.subId = ''; }
                else if (item.subId && !targetCat.subs.some(sub => sub.id === item.subId)) { item.subId = ''; }
                delete item.delTime;
                s.items.unshift(item);
                save();
                renderTrash(p);
            };
        });
    }

    function renderForm(p) {
        const ed = eid ? s.items.find(i => i.id === eid) : null;
        const initCatId = ed ? ed.catId : s.activeCatId;
        const initSubId = ed ? (ed.subId || '') : (s.activeSubId || '');
        const co = s.categories.map(c => `<option value="${c.id}" ${initCatId === c.id ? 'selected' : ''}>${esc(c.name)}</option>`).join('');

        const buildSubOptions = (catId, selectedSubId) => {
            const cat = s.categories.find(c => c.id === catId);
            let opts = `<option value="">不指定子分类（仅在「全部」显示）</option>`;
            if (cat && cat.subs.length > 0) {
                opts += cat.subs.map(sub => `<option value="${sub.id}" ${selectedSubId === sub.id ? 'selected' : ''}>${esc(sub.name)}</option>`).join('');
            }
            return opts;
        };

        p.innerHTML = `
            <div class="hd-title-row">
                <button class="eye-btn" id="eye-hide" title="收起为悬浮小眼睛">${EYE_OPEN_SVG}</button>
                <div class="hd-title" id="drag-handle">${ed ? '编辑条目' : '添加条目'}</div>
                <button class="close-x" id="cls" title="收起为悬浮小眼睛">×</button>
            </div>
            <div class="hd-tools" style="border-bottom:none; padding-bottom:0;">
                <button class="feb-btn" id="bk">返回列表</button>
            </div>
            <div class="body"><div class="form">
                <div>
                    <span class="form-lbl">一级主分类</span>
                    <select class="sel" id="f-c">${co}</select>
                </div>
                <div>
                    <span class="form-lbl">二级子分类</span>
                    <select class="sel" id="f-sc">${buildSubOptions(initCatId, initSubId)}</select>
                </div>
                <div>
                    <span class="form-lbl">标题 / 角色名 / 表情意思（选填）</span>
                    <input class="inp" id="f-l" placeholder="例如：苏苏 · 涵洞分车 / 开心拍手" value="${esc(ed?.label || ed?.author || '')}">
                </div>
                <div>
                    <span class="form-lbl">正文内容或图床链接</span>
                    <textarea class="txt" id="f-t" placeholder="填入正文、指令或图片链接...">${esc(ed?.content || '')}</textarea>
                </div>
                <div class="f-foot"><button class="feb-btn" id="cx">取消</button><button class="feb-btn on" id="sv">保存</button></div>
            </div></div>
        `;
        bindDrag(p);
        bindResize(p);
        p.querySelector('#eye-hide').onclick = hideToEye;
        p.querySelector('#cls').onclick = hideToEye;
        const catSel = p.querySelector('#f-c');
        const subSel = p.querySelector('#f-sc');
        catSel.onchange = () => {
            subSel.innerHTML = buildSubOptions(catSel.value, '');
        };
        const bk = () => { cv = 'list'; eid = null; render(); };
        p.querySelector('#bk').onclick = bk;
        p.querySelector('#cx').onclick = bk;
        p.querySelector('#sv').onclick = () => {
            const c = catSel.value, sc = subSel.value, l = p.querySelector('#f-l').value.trim(), t = p.querySelector('#f-t').value;
            if (!t.trim()) { alert('请先填写内容'); return; }
            const now = getNow();
            if (ed) {
                ed.catId = c; ed.subId = sc; ed.label = l; ed.content = t; ed.editTime = now;
            } else {
                s.items.unshift({ id: uid('item'), catId: c, subId: sc, label: l, content: t, editTime: now });
            }
            s.activeCatId = c;
            s.activeSubId = sc;
            save();
            bk();
        };
    }

    function bind(p) {
        const curCat = s.categories.find(c => c.id === s.activeCatId);
        p.querySelector('#eye-hide').onclick = hideToEye;
        p.querySelector('#cls').onclick = hideToEye;
        p.querySelector('#tog-ed').onclick = () => { em = !em; render(); };
        p.querySelector('#add-i').onclick = () => { eid = null; cv = 'form'; render(); };
        p.querySelector('#add-sc').onclick = () => addSubCategory(curCat);
        p.querySelector('#add-sub-inline')?.addEventListener('click', () => addSubCategory(curCat));
        p.querySelector('#go-trash').onclick = () => { cv = 'trash'; render(); };
        p.querySelector('#add-c').onclick = () => {
            const n = prompt('请输入新主分类名称：');
            if (!n || !n.trim()) return;
            const nc = { id: uid('cat'), name: n.trim(), subs: [] };
            s.categories.push(nc);
            s.activeCatId = nc.id;
            s.activeSubId = '';
            save();
            render();
        };
        p.querySelectorAll('.tab').forEach(t => {
            t.onclick = e => {
                const d = e.target.closest('.t-del');
                if (d) {
                    if (confirm('删除该主分类会一并删除里面的条目，确定吗？')) {
                        const c = d.dataset.dc;
                        s.categories = s.categories.filter(x => x.id !== c);
                        s.items = s.items.filter(x => x.catId !== c);
                        if (s.activeCatId === c) {
                            s.activeCatId = s.categories[0]?.id || '';
                            s.activeSubId = '';
                        }
                        save();
                        render();
                    }
                    return;
                }
                s.activeCatId = t.dataset.c;
                s.activeSubId = '';
                save();
                render();
            };
        });
        p.querySelectorAll('.sub-tab').forEach(st => {
            st.onclick = e => {
                const d = e.target.closest('.st-del');
                if (d && curCat) {
                    const subId = d.dataset.ds;
                    const subObj = curCat.subs.find(x => x.id === subId);
                    if (confirm(`删除子分类「${subObj?.name || ''}」会一并删除里面的条目，确定吗？`)) {
                        curCat.subs = curCat.subs.filter(x => x.id !== subId);
                        s.items = s.items.filter(it => !(it.catId === curCat.id && it.subId === subId));
                        if (s.activeSubId === subId) s.activeSubId = '';
                        save();
                        render();
                    }
                    return;
                }
                s.activeSubId = st.dataset.sc;
                save();
                render();
            };
        });
        p.querySelectorAll('.feb-item').forEach(c => {
            c.onclick = e => {
                const id = c.dataset.i;
                const it = s.items.find(x => x.id === id);
                if (!it) return;
                const ab = e.target.closest('.i-btn');
                if (ab) {
                    const a = ab.dataset.a;
                    if (a === 'ins') { ins(it.content); flashInserted(c); }
                    else if (a === 'diy') { openDiyModal(it); }
                    else if (a === 'ed') { eid = it.id; cv = 'form'; render(); }
                    else if (a === 'del') {
                        s.items = s.items.filter(x => x.id !== it.id);
                        it.delTime = getNow();
                        s.trash.push(it);
                        save();
                        render();
                        showToast('', it.id);
                    }
                    return;
                }
                const isImgCat = curCat && (curCat.name.includes('表情') || curCat.name.toLowerCase().includes('emoji') || curCat.name.toLowerCase().includes('pic'));
                if (isImgCat) {
                    ins(it.content);
                    flashInserted(c);
                } else {
                    pc = it.content;
                    prevItem = it;
                    document.getElementById('prev-t').textContent = pc;
                    document.getElementById('prev').classList.add('open');
                }
            };
        });
        p.querySelector('#exp')?.addEventListener('click', () => {
            const b = new Blob([JSON.stringify(s, null, 2)], { type: 'application/json' });
            const u = URL.createObjectURL(b);
            const a = document.createElement('a');
            a.href = u;
            a.download = `st-origami-notes-backup-${new Date().toISOString().slice(0, 10)}.json`;
            a.click();
            URL.revokeObjectURL(u);
        });
        const f = p.querySelector('#f-inp');
        p.querySelector('#imp')?.addEventListener('click', () => f?.click());
        f?.addEventListener('change', e => {
            const file = e.target.files?.[0];
            if (!file) return;
            const r = new FileReader();
            r.onload = () => {
                try {
                    const pd = JSON.parse(r.result);
                    if (!Array.isArray(pd.categories) || !Array.isArray(pd.items)) throw new Error();
                    pd.categories.forEach(c => { if (!Array.isArray(c.subs)) c.subs = []; });
                    s.categories = pd.categories;
                    s.items = pd.items;
                    s.trash = pd.trash || [];
                    s.activeCatId = s.categories[0]?.id || '';
                    s.activeSubId = '';
                    save();
                    render();
                    showToast('✅ 备份导入成功');
                } catch (err) {
                    alert('备份文件格式有误！');
                }
            };
            r.readAsText(file);
        });
    }

    jQuery(() => {
        load();
        init();
        observeChatMessages();
    });
})();
