// === 第1段开始 ===
(() => {
    const M = 'st_feb_box_v34';
    const EYE_OPEN_SVG = `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>`;
    const getEyeHideSvg = (sz = 22) => `<svg class="feb-eye-svg" width="${sz}" height="${sz}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" style="overflow:visible;"><style>@keyframes febEyeBlink{0%,42%,48%,82%,87%,92%,100%{transform:scaleY(1)}45%,84.5%,89.5%{transform:scaleY(0.1)}}@keyframes febEyeLook{0%,16%,42%,56%,96%,100%{transform:translate(0,0)}22%,36%{transform:translate(-2.2px,-0.3px)}62%,76%{transform:translate(2.2px,-0.3px)}82%,90%{transform:translate(-1.2px,0.4px)}}.feb-eye-lid{transform-box:view-box;transform-origin:12px 12px;animation:febEyeBlink 5s ease-in-out infinite}.feb-eye-pupil{animation:febEyeLook 7.5s ease-in-out infinite}</style><g class="feb-eye-lid"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><g class="feb-eye-pupil"><circle cx="12" cy="12" r="4" fill="#2f80ed" stroke="#a6d8ff" stroke-width="0.8"/><circle cx="12" cy="12.8" r="2.8" fill="#6ecbff" fill-opacity="0.72" stroke="none"/><circle cx="12" cy="12" r="1.85" fill="#0b1d36" stroke="none"/><circle cx="10.75" cy="10.65" r="0.95" fill="#ffffff" stroke="none"/><circle cx="13.2" cy="13.15" r="0.45" fill="#e6f7ff" stroke="none"/></g></g></svg>`;
    const BOOKMARK_SVG = `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/></svg>`;

    const svgIcon = (inner, sz = 13) => `<svg xmlns="http://www.w3.org/2000/svg" width="${sz}" height="${sz}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="display:inline-block;vertical-align:middle;flex-shrink:0;">${inner}</svg>`;
    const ICON_EDIT = (sz = 13) => svgIcon(`<path d="M13.4 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-7.4"/><path d="M2 6h4"/><path d="M2 10h4"/><path d="M2 14h4"/><path d="M2 18h4"/><path d="M21.378 5.626a1 1 0 1 0-3.004-3.004l-5.01 5.012a2 2 0 0 0-.506.854l-.837 2.87a.5.5 0 0 0 .62.62l2.87-.837a2 2 0 0 0 .854-.506z"/>`, sz);
    const ICON_DEL = (sz = 13) => svgIcon(`<path d="M10 11v3.123"/><path d="M12 22c0-1.333.84-2.382 2.31-2.667 1.1-.213 2.236-.889 2.69-1.333"/><path d="M14 11h.01"/><path d="M17 22a4 4 0 0 1-.847-7.91c2.723-.587 3.621-.885 4.568-1.996a.253.253 0 0 1 .426.053c.46 1.067.853 2.459.853 4.353 0 3-2.239 5.5-5 5.5"/><path d="M19 6v2.483"/><path d="M3 6h18"/><path d="M8 22H7a2 2 0 0 1-2-2V6"/><path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>`, sz);
    const ICON_INS = (sz = 13) => svgIcon(`<path d="M12 7v15"/><path d="M2 12a1 1 0 0 0 .58.91l5.093 2.316"/><path d="M22 12a1 1 0 0 1-.59.92l-5.077 2.308"/><path d="M8 10.37 2.6 7.91a1 1 0 0 1 0-1.831l8.57-3.9a2 2 0 0 1 1.66.001l8.59 3.91a1 1 0 0 1 0 1.831l-5.392 2.45"/><path d="m9 19 3 3 3-3"/>`, sz);
    const ICON_COPY = (sz = 13) => svgIcon(`<line x1="15" x2="15" y1="12" y2="18"/><line x1="12" x2="18" y1="15" y2="15"/><rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/>`, sz);
    const ICON_CLOCK_FADING = (sz = 14) => svgIcon(`<path class="clk-arc" d="M12 2a10 10 0 0 1 7.38 16.75"/><path class="clk-hand" d="M12 6v6l4 2"/><path class="clk-dash" d="M2.5 8.875a10 10 0 0 0-.5 3"/><path class="clk-dash" d="M2.83 16a10 10 0 0 0 2.43 3.4"/><path class="clk-dash" d="M4.636 5.235a10 10 0 0 1 .891-.857"/><path class="clk-dash" d="M8.644 21.42a10 10 0 0 0 7.631-.38"/>`, sz);
    const ICON_CHECK = (sz = 13) => svgIcon(`<path d="M20 6 9 17l-5-5"/>`, sz);
    const ICON_IMG = (sz = 12) => svgIcon(`<rect width="18" height="18" x="3" y="3" rx="2" ry="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21"/>`, sz);
    const ICON_PHONE = (sz = 12) => svgIcon(`<rect width="14" height="20" x="5" y="2" rx="2" ry="2"/><path d="M12 18h.01"/>`, sz);
    const ICON_ZOOM = (sz = 12) => svgIcon(`<polyline points="15 3 21 3 21 9"/><polyline points="9 21 3 21 3 15"/><line x1="21" x2="14" y1="3" y2="10"/><line x1="3" x2="10" y1="21" y2="14"/>`, sz);
    const ICON_TRASH_BIN = (sz = 12) => svgIcon(`<path d="M7 19H4.815a1.83 1.83 0 0 1-1.57-.881 1.785 1.785 0 0 1-.004-1.784L7.196 9.5"/><path d="M11 19h8.203a1.83 1.83 0 0 0 1.556-.89 1.784 1.784 0 0 0 0-1.775l-1.226-2.12"/><path d="m14 16-3 3 3 3"/><path d="M8.293 13.596 7.196 9.5 3.1 10.598"/><path d="m9.344 5.811 1.093-1.892A1.83 1.83 0 0 1 11.985 3a1.784 1.784 0 0 1 1.546.888l3.943 6.843"/><path d="m13.378 9.633 4.096 1.098 1.097-4.096"/>`, sz);
    const ICON_PACK = (sz = 13) => svgIcon(`<path d="M11 21.73a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73z"/><path d="M12 22V12"/><polyline points="3.29 7 12 12 20.71 7"/><path d="m7.5 4.27 9 5.15"/>`, sz);
    const ICON_FILE = (sz = 13) => svgIcon(`<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="M10 9H8"/><path d="M16 13H8"/><path d="M16 17H8"/>`, sz);
    const ICON_SUMMARY = (sz = 13) => svgIcon(`<path d="M12 7v14"/><path d="M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z"/>`, sz);
    const ICON_SKIN = (sz = 12) => svgIcon(`<path d="M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z"/>`, sz);
    const ICON_LOCATE = (sz = 13) => svgIcon(`<circle cx="12" cy="12" r="3"/><path d="M12 2v3"/><path d="M12 19v3"/><path d="M2 12h3"/><path d="M19 12h3"/>`, sz);

    const CSS_1 = `
:root{--feb-bg:rgba(16,18,24,.36);--feb-bd:rgba(255,255,255,.35);--feb-txt:#fff;--feb-shd:0 1px 2px rgba(0,0,0,.95),0 0 4px rgba(0,0,0,.8)}
.st-feb-fav-btn{display:inline-flex!important;align-items:center;justify-content:center;cursor:pointer;color:#ffd166!important;opacity:.92!important}
@keyframes febFloorHighlight{0%{box-shadow:0 0 0 2px #ffd166,0 0 22px rgba(255,209,102,.55);background-color:rgba(255,209,102,.16)}75%{box-shadow:0 0 0 2px rgba(255,209,102,.65);background-color:rgba(255,209,102,.08)}100%{box-shadow:none}}
.st-feb-floor-flash{animation:febFloorHighlight 2.6s ease-out forwards!important;border-radius:10px!important}
#eye-float{-webkit-tap-highlight-color:transparent!important;touch-action:none!important;user-select:none!important;transition:transform .28s cubic-bezier(.22,1,.36,1),opacity .28s ease,left .22s ease,right .22s ease!important}
#ov{position:fixed!important;inset:0!important;background:transparent!important;pointer-events:none!important;z-index:2147483645!important;display:none}
#ov.open{display:block!important}
#panel{pointer-events:auto!important;width:280px;height:350px;background:var(--feb-bg);color:var(--feb-txt);border:1px solid var(--feb-bd);border-radius:12px;box-shadow:0 6px 24px rgba(0,0,0,.5);display:flex;flex-direction:column;overflow:hidden;box-sizing:border-box;font-size:12px;position:fixed!important}
#panel *{box-sizing:border-box}
.rz-handle{position:absolute;z-index:25;touch-action:none}
.rz-r{right:0;top:30px;bottom:18px;width:10px;cursor:ew-resize}.rz-l{left:0;top:30px;bottom:18px;width:10px;cursor:ew-resize}
.rz-b{bottom:0;left:18px;right:18px;height:10px;cursor:ns-resize}.rz-t{top:0;left:38px;right:34px;height:8px;cursor:ns-resize}
.rz-br{right:0;bottom:0;width:20px;height:20px;cursor:nwse-resize}.rz-bl{left:0;bottom:0;width:18px;height:18px;cursor:nesw-resize}
.rz-br::after{content:'';position:absolute;right:4px;bottom:4px;width:8px;height:8px;border-right:2px solid rgba(255,255,255,.6);border-bottom:2px solid rgba(255,255,255,.6)}
.hd-title-row{display:flex;align-items:center;justify-content:center;position:relative;padding:9px 0 5px;user-select:none;flex-shrink:0;background:rgba(12,14,20,.34)}
.hd-title{font-weight:600;font-size:13px;cursor:grab;touch-action:none;padding:0 36px;text-shadow:var(--feb-shd)}
.eye-btn,.close-x{position:absolute;top:6px;background:rgba(20,22,30,.62);border:1px solid rgba(255,255,255,.32);color:#fff;border-radius:6px;height:24px;display:flex;align-items:center;justify-content:center;cursor:pointer;z-index:30}
.eye-btn{left:8px;width:30px;padding:0}.close-x{right:8px;width:24px;font-size:14px;text-shadow:var(--feb-shd)}
.hd-tools{display:flex;justify-content:center;align-items:center;gap:4px;padding:0 6px 7px;border-bottom:1px solid rgba(255,255,255,.18);flex-shrink:0;flex-wrap:wrap;background:rgba(12,14,20,.34)}
.feb-btn{background:rgba(20,22,30,.62);color:inherit;border:1px solid rgba(255,255,255,.3);border-radius:6px;padding:4px 6px;font-size:11px;cursor:pointer;line-height:1.2;text-shadow:var(--feb-shd);display:inline-flex;align-items:center;gap:3px;white-space:nowrap}
.feb-btn.on,.feb-btn:hover{background:rgba(90,140,255,.65);border-color:rgba(140,180,255,.9)}
.feb-btn.gold{border-color:rgba(255,209,102,.65);color:#ffd166}
.feb-btn.danger{background:rgba(230,75,75,.65);border-color:rgba(255,110,110,.85)}
.tabs{display:flex;align-items:center;gap:4px;padding:5px 10px;overflow-x:auto;border-bottom:1px solid rgba(255,255,255,.16);flex-shrink:0;height:34px;background:rgba(12,14,20,.28)}
.tabs::-webkit-scrollbar,.sub-tabs::-webkit-scrollbar{display:none}
.tab{flex-shrink:0;padding:3px 9px;border-radius:8px;background:rgba(20,22,30,.55);cursor:pointer;font-size:12px;display:inline-flex;align-items:center;gap:4px;border:1px solid rgba(255,255,255,.2);position:relative;text-shadow:var(--feb-shd)}
.tab.on{background:rgba(85,135,255,.62);border-color:rgba(140,180,255,.9);font-weight:600}
.t-del{position:absolute;top:-5px;right:-5px;font-size:11px;color:#fff;background:#e04f4f;width:15px;height:15px;border-radius:50%;display:flex;align-items:center;justify-content:center;cursor:pointer;z-index:10;text-shadow:none}
.sub-tabs{display:flex;align-items:center;gap:5px;padding:4px 10px;overflow-x:auto;background:rgba(10,12,18,.24);border-bottom:1px solid rgba(255,255,255,.14);flex-shrink:0;height:28px}
.sub-tab{flex-shrink:0;padding:2px 8px;border-radius:10px;background:rgba(20,22,30,.52);color:#eee;cursor:pointer;font-size:11px;display:inline-flex;align-items:center;gap:3px;border:1px solid rgba(255,255,255,.18);text-shadow:var(--feb-shd)}
.sub-tab.on{background:rgba(80,185,135,.58);border-color:rgba(130,225,175,.85);color:#fff;font-weight:600}
.st-del{margin-left:3px;font-size:10px;color:#fff;background:#e04f4f;width:13px;height:13px;border-radius:50%;display:inline-flex;align-items:center;justify-content:center;cursor:pointer;text-shadow:none}
.body{padding:8px 10px;overflow-y:auto;flex:1;-webkit-overflow-scrolling:touch;display:flex;flex-direction:column}
.pack-card{background:rgba(16,20,32,.92)!important;border:1px solid rgba(130,185,255,.55)!important;border-radius:10px;padding:10px;margin-bottom:8px;flex-shrink:0;display:flex;flex-direction:column;gap:8px;box-shadow:0 4px 14px rgba(0,0,0,.55)}
.pack-card.jump-card{border-color:rgba(255,209,102,.55)!important;gap:7px}
.pack-hd{display:flex;justify-content:space-between;align-items:center;font-size:12px;color:#9cd0ff;font-weight:600;gap:6px}
.pack-range{display:flex;align-items:center;gap:5px;flex-wrap:wrap;font-size:12px;color:#fff}
.pack-num{width:58px;background:#0d1018;color:#fff;border:1px solid rgba(255,255,255,.38);border-radius:6px;padding:4px 5px;font-size:12px;text-align:center}
.pack-quick{display:flex;gap:5px;flex-wrap:wrap}
.pack-actions{display:flex;flex-direction:column;gap:6px}
.pack-go{width:100%;padding:7px 8px;border-radius:7px;font-size:12px;font-weight:600;cursor:pointer;text-align:center;border:1px solid rgba(150,200,255,.85);background:#356ae6;color:#fff;display:inline-flex;align-items:center;justify-content:center;gap:6px}
.pack-go.alt{background:#238a5e;border-color:rgba(120,235,180,.85)}
.pack-tip{font-size:11.5px;color:#f2f5ff;line-height:1.5;background:rgba(255,255,255,.07);padding:6px 8px;border-radius:6px}`;
// === 第1段结束 ===
// === 第2段开始 ===
    const CSS_2 = `
.img-section{margin-bottom:10px;border-bottom:1px dashed rgba(255,255,255,.22);padding-bottom:8px;flex-shrink:0}
.img-row{display:grid;grid-template-columns:repeat(auto-fill,minmax(76px,1fr));gap:7px;padding-top:2px}
.feb-item.img{position:relative;background:rgba(16,18,24,.48);border:1px solid rgba(255,255,255,.22);border-radius:8px;padding:8px 5px 6px;display:flex;flex-direction:column;align-items:center;cursor:pointer;min-height:90px;transition:border-color .2s}
.feb-item.img.sent{border-color:#7ce0b0}
.img-corner-acts{position:absolute;top:4px;right:4px;display:flex;gap:3px;z-index:5}
.img-mini-btn{width:20px;height:20px;border-radius:50%;background:rgba(16,18,24,.72);border:1px solid rgba(255,255,255,.26);color:rgba(255,255,255,.88);display:inline-flex;align-items:center;justify-content:center;padding:0;cursor:pointer}
.img-mini-btn:active{background:rgba(90,140,255,.75)}
.feb-item.img img{width:58px;height:58px;object-fit:contain;border-radius:6px;pointer-events:none;background:rgba(255,255,255,.06);margin-top:4px}
.feb-item.img .lbl{font-size:10.5px;color:#fff;margin-top:5px;width:100%;text-align:center;overflow:hidden;white-space:nowrap;text-overflow:ellipsis;pointer-events:none;text-shadow:var(--feb-shd)}
.txt-section{flex:1}
.feb-item.txt{position:relative;background:rgba(16,18,24,.56);border:1px solid rgba(255,255,255,.28);border-radius:8px;padding:6px 10px;cursor:pointer;display:flex;flex-direction:column;text-align:left;width:100%;overflow:hidden;margin-bottom:6px}
.tool{display:flex;justify-content:space-between;align-items:center;width:100%;margin-bottom:4px;padding-bottom:4px;border-bottom:1px solid rgba(255,255,255,.15);flex-wrap:wrap;gap:4px}
.i-btn{background:rgba(255,255,255,.07);border:1px solid rgba(255,255,255,.16);font-size:11px;padding:3px 6px;cursor:pointer;border-radius:5px;color:rgba(255,255,255,.92);display:inline-flex;align-items:center;justify-content:center;gap:4px;line-height:1.1}
.i-btn.cpy-pill{background:rgba(90,155,255,.32);border-color:rgba(135,185,255,.6);text-shadow:var(--feb-shd)}
.i-btn.img-gen{background:rgba(255,195,90,.28);border-color:rgba(255,195,90,.52);text-shadow:var(--feb-shd)}
.i-btn.phone-gen{background:rgba(100,200,255,.28);border-color:rgba(100,200,255,.55);text-shadow:var(--feb-shd)}
.i-btn.del-sub{color:rgba(255,175,175,.92);border-color:rgba(255,130,130,.28)}
.lbl{font-size:12px;line-height:1.45;word-break:break-word;white-space:pre-wrap;width:100%;display:-webkit-box;-webkit-line-clamp:4;-webkit-box-orient:vertical;overflow:hidden;pointer-events:none;text-shadow:var(--feb-shd)}
.mem-phone-box{margin-top:4px;width:100%;border-radius:14px;border:1px solid rgba(255,255,255,.25);background:rgba(0,0,0,.25);overflow:hidden}
.mem-phone-tag{font-size:10px;color:#8ad8ff;margin-bottom:4px;display:flex;align-items:center;justify-content:space-between;text-shadow:var(--feb-shd)}
.time-tag{font-size:10px;color:#e2e2e2;margin-bottom:4px;display:flex;justify-content:space-between;gap:4px;flex-wrap:wrap;text-shadow:var(--feb-shd)}
.sub-badge{background:rgba(70,175,125,.52);color:#fff;padding:0 5px;border-radius:4px;font-size:10px;text-shadow:var(--feb-shd)}
.empty{text-align:center;color:#f0f4ff;padding:18px 8px;font-size:12px;line-height:1.5;text-shadow:var(--feb-shd)}
.form-lbl{font-size:11.5px;color:#d6dce8;margin-bottom:4px;display:block}
.inp,.txt,.sel{width:100%;background:#12141c;color:#f4f6fb;border:1px solid rgba(255,255,255,.24);border-radius:8px;padding:7px 9px;font-size:13px;font-family:inherit;box-sizing:border-box}
.f-foot{display:flex;justify-content:flex-end;gap:6px;margin-top:4px;flex-wrap:wrap;flex-shrink:0}
.b-bar{display:flex;justify-content:space-between;align-items:center;padding:6px 12px;border-top:1px solid rgba(255,255,255,.18);font-size:11px;gap:6px;flex-shrink:0;height:34px;background:rgba(12,14,20,.42);text-shadow:var(--feb-shd)}
#prev,#edit-modal{position:fixed!important;inset:0!important;width:100vw!important;height:100dvh!important;background:rgba(0,0,0,.86)!important;z-index:2147483647!important;display:none;align-items:center!important;justify-content:center!important;padding:10px!important;box-sizing:border-box!important}
#prev.open,#edit-modal.open{display:flex!important}
#prev-c{background:#1b1d26!important;color:#f0f0f0!important;width:100%!important;max-width:440px!important;max-height:90dvh!important;border-radius:14px!important;border:1px solid rgba(255,255,255,.26)!important;display:flex!important;flex-direction:column!important;overflow:hidden!important;box-shadow:0 12px 36px rgba(0,0,0,.88)!important;font-size:12px!important;padding:12px!important;box-sizing:border-box!important}
#edit-c{background:#1b1d26!important;color:#f0f0f0!important;width:100%!important;max-width:460px!important;height:88dvh!important;max-height:88dvh!important;border-radius:14px!important;border:1px solid rgba(255,255,255,.26)!important;display:flex!important;flex-direction:column!important;overflow:hidden!important;box-shadow:0 12px 36px rgba(0,0,0,.92)!important;font-size:12px!important;padding:12px!important;box-sizing:border-box!important;gap:9px!important}
.skin-box{background:#1b1d26!important;color:#f0f0f0!important;width:100%!important;max-width:400px!important;max-height:88dvh!important;border-radius:14px!important;border:1px solid rgba(255,255,255,.22)!important;display:flex!important;flex-direction:column!important;overflow-y:auto!important;box-shadow:0 12px 36px rgba(0,0,0,.92)!important;font-size:12px!important;padding:14px!important;box-sizing:border-box!important;gap:10px!important}
.skin-prev-area{height:108px;flex-shrink:0;border-radius:10px;background:radial-gradient(circle at center,#252936 0%,#12141c 100%);border:1px dashed rgba(255,255,255,.18);display:flex;align-items:center;justify-content:center;overflow:hidden}
.sk-saved-grid{display:grid;grid-template-columns:repeat(5,1fr);gap:7px;max-height:118px;overflow-y:auto;padding:5px 2px 2px}
.sk-tile{position:relative;aspect-ratio:1/1;border-radius:8px;background:rgba(255,255,255,.05);border:1.5px solid rgba(255,255,255,.15);display:flex;align-items:center;justify-content:center;cursor:pointer;padding:5px;box-sizing:border-box}
.sk-tile.on{border-color:rgba(140,185,255,.95);background:rgba(90,140,255,.22)}
.sk-tile img{width:100%;height:100%;object-fit:contain;pointer-events:none;border-radius:4px}
.sk-tile-del{position:absolute;top:-4px;right:-4px;width:16px;height:16px;border-radius:50%;background:#d94848;color:#fff;border:1px solid #1b1d26;font-size:11px;line-height:1;display:flex;align-items:center;justify-content:center;cursor:pointer;padding:0;z-index:4}
.skin-slider-wrap{display:flex;align-items:center;gap:10px;padding:4px 0}
.feb-range{-webkit-appearance:none;appearance:none;flex:1;height:6px;border-radius:99px;background:rgba(255,255,255,.16);outline:none;touch-action:pan-x;cursor:pointer}
.feb-range::-webkit-slider-thumb{-webkit-appearance:none;appearance:none;width:18px;height:18px;border-radius:50%;background:#ffd166;border:2px solid #1b1d26;box-shadow:0 0 0 2px rgba(255,209,102,.4),0 2px 5px rgba(0,0,0,.6);cursor:pointer}
.feb-range::-moz-range-thumb{width:18px;height:18px;border-radius:50%;background:#ffd166;border:2px solid #1b1d26;box-shadow:0 0 0 2px rgba(255,209,102,.4),0 2px 5px rgba(0,0,0,.6);cursor:pointer}
.skin-size-val{min-width:44px;text-align:right;font-variant-numeric:tabular-nums;color:#e6ecf8;font-weight:600;font-size:11.5px}
.em-hd{display:flex;justify-content:space-between;align-items:center;padding-bottom:8px;border-bottom:1px solid rgba(255,255,255,.14);font-size:14px;font-weight:600;flex-shrink:0}
.em-grid{display:grid;grid-template-columns:1fr 1fr;gap:8px;flex-shrink:0}
.em-body{flex:1 1 auto;min-height:0;display:flex;flex-direction:column}
#em-t{flex:1 1 auto;min-height:180px;resize:none;font-size:13.5px;line-height:1.68;overflow-y:auto;-webkit-overflow-scrolling:touch}
#prev-body{flex:1 1 auto;min-height:0;overflow-y:auto;-webkit-overflow-scrolling:touch;margin-bottom:10px;display:flex;flex-direction:column;gap:8px}
#prev-t{font-size:13px;line-height:1.65;white-space:pre-wrap;word-break:break-word}
#prev-phone-wrap{width:100%;flex:1 1 auto;border-radius:14px;border:1px solid rgba(255,255,255,.24);background:rgba(0,0,0,.28);overflow:hidden}
#st-feb-diy{position:fixed!important;inset:0!important;width:100vw!important;height:100dvh!important;background:#1b1d26!important;z-index:2147483647!important;display:none;flex-direction:column!important;padding:0!important;margin:0!important;box-sizing:border-box!important}
#st-feb-diy.open{display:flex!important}
#st-feb-diy .diy-box{background:#1b1d26!important;color:#f0f0f0!important;width:100%!important;max-width:100%!important;height:100%!important;max-height:100%!important;border-radius:0!important;border:none!important;display:flex!important;flex-direction:column!important;overflow:hidden!important;box-shadow:none!important;font-size:12px!important;box-sizing:border-box!important}
.diy-hd{flex-shrink:0!important;display:flex!important;justify-content:space-between!important;align-items:center!important;padding:max(10px,env(safe-area-inset-top)) 12px 10px!important;background:#232633!important;border-bottom:1px solid rgba(255,255,255,.15)!important;font-weight:600;font-size:14px;gap:8px}
.diy-preview-wrap{flex:0 0 47%!important;height:47%!important;min-height:160px!important;background:#101116!important;padding:18px 14px 24px!important;overflow-y:auto!important;-webkit-overflow-scrolling:touch!important;touch-action:pan-y!important;display:block!important;text-align:center!important;border-bottom:1px solid rgba(255,255,255,.15)!important;box-sizing:border-box!important}
.diy-preview-wrap img{width:92%!important;max-width:360px!important;height:auto!important;display:inline-block!important;border-radius:6px;box-shadow:0 8px 26px rgba(0,0,0,.72)}
.diy-tip{font-size:11px;color:#ffd166;margin-top:10px;text-align:center}
.diy-controls{flex:1 1 auto!important;min-height:0!important;padding:12px 14px!important;overflow-y:auto!important;-webkit-overflow-scrolling:touch!important;touch-action:pan-y!important;display:flex!important;flex-direction:column!important;gap:10px!important}
.diy-row{display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;flex-shrink:0}
.diy-row-lbl{color:#bbb;font-size:11px;min-width:56px}.diy-pills{display:flex;gap:6px;flex-wrap:wrap;flex:1}
.diy-pill{padding:5px 9px;border-radius:6px;background:rgba(255,255,255,.08);border:1px solid rgba(255,255,255,.16);color:#eee;font-size:11px;cursor:pointer}
.diy-pill.on{background:rgba(100,155,255,.35);border-color:rgba(130,180,255,.85);font-weight:600}
.diy-ft{flex-shrink:0!important;display:flex!important;justify-content:space-between!important;align-items:center!important;padding:10px 14px max(12px,env(safe-area-inset-bottom))!important;background:#232633!important;border-top:1px solid rgba(255,255,255,.15)!important;gap:8px!important}
.trash-item{background:rgba(60,15,15,.55);border-color:rgba(255,90,90,.42);margin-bottom:6px}
.trash-act{display:flex;justify-content:flex-end;gap:6px;margin-top:6px;border-top:1px dashed rgba(255,255,255,.18);padding-top:6px}
@keyframes febDashBreathe{0%,100%{opacity:1}50%{opacity:.26}}
@keyframes febHandSwing{0%,100%{transform:rotate(0deg)}35%{transform:rotate(-16deg)}70%{transform:rotate(8deg)}}
@keyframes febClockRewind{0%{transform:rotate(0deg) scale(1)}45%{transform:rotate(-200deg) scale(1.2)}100%{transform:rotate(-360deg) scale(1)}}
@keyframes febBarShrink{from{transform:scaleX(1)}to{transform:scaleX(0)}}
#st-feb-toast{position:fixed!important;top:64px!important;left:50%!important;transform:translateX(-50%) translateY(-14px)!important;width:max-content!important;max-width:calc(100vw - 32px)!important;height:auto!important;background:rgba(20,23,34,.96)!important;color:#f5f6fa!important;padding:9px 16px!important;border-radius:24px!important;display:inline-flex!important;flex-direction:row!important;flex-wrap:nowrap!important;align-items:center!important;justify-content:center!important;gap:10px!important;box-shadow:0 8px 26px rgba(0,0,0,.9)!important;z-index:2147483647!important;font-size:12.5px!important;font-weight:500!important;line-height:1.4!important;opacity:0;pointer-events:none;transition:all .24s ease;border:1px solid rgba(255,209,102,.68)!important;overflow:hidden!important;box-sizing:border-box!important}
#st-feb-toast.show{opacity:1!important;pointer-events:auto!important;transform:translateX(-50%) translateY(0)!important}
#toast-txt{display:inline-block!important;color:#f5f6fa!important;font-size:12.5px!important;line-height:1.4!important;white-space:nowrap!important}
#toast-bar{position:absolute!important;left:0!important;bottom:0!important;width:100%!important;height:2.5px!important;background:linear-gradient(90deg,#ffd166,#fff0b8)!important;transform-origin:left center!important;display:none}
#toast-bar.active{display:block!important;animation:febBarShrink 4s linear forwards!important}
#undo-b{background:rgba(255,209,102,.15)!important;color:#ffd166!important;border:1px solid rgba(255,209,102,.78)!important;padding:3px 11px!important;border-radius:20px!important;font-size:12px!important;font-weight:600!important;line-height:1.2!important;cursor:pointer;flex-shrink:0!important;display:inline-flex!important;align-items:center!important;gap:4px!important;white-space:nowrap!important}
#undo-b .undo-clk{display:inline-flex;align-items:center;justify-content:center}
#undo-b .clk-dash{animation:febDashBreathe 1.4s ease-in-out infinite}
#undo-b .clk-hand{transform-origin:12px 12px;animation:febHandSwing 1.6s ease-in-out infinite}
#undo-b.rewinding .undo-clk{animation:febClockRewind .34s cubic-bezier(.34,1.56,.64,1) forwards}`;

    if (!document.getElementById('st-origami-inline-css')) {
        const st = document.createElement('style');
        st.id = 'st-origami-inline-css';
        st.textContent = CSS_1 + CSS_2;
        (document.head || document.documentElement).appendChild(st);
    }

    const PAPER_THEMES = {
        cream: { name: '复古信纸', bg: '#f4ebd4', edge: '#cfb88e', ink: '#362c20', accent: '#7d5e37', line: 'rgba(125, 94, 55, 0.17)' },
        paper: { name: '素雅宣纸', bg: '#f7f4ec', edge: '#dad2c2', ink: '#262421', accent: '#635d54', line: 'rgba(99, 93, 84, 0.15)' },
        kraft: { name: '牛皮手账', bg: '#dec392', edge: '#b08b54', ink: '#332314', accent: '#6e4a27', line: 'rgba(110, 74, 39, 0.2)' },
        sakura: { name: '樱粉信笺', bg: '#fbebef', edge: '#e0bac5', ink: '#452831', accent: '#ad5e76', line: 'rgba(173, 94, 118, 0.17)' },
        night: { name: '暗夜鎏金', bg: '#1b1d24', edge: '#0c0e12', ink: '#e8dfc8', accent: '#c9a86a', line: 'rgba(201, 168, 106, 0.18)' },
        custom: { name: '自定义色', bg: '#f4ebd4', edge: '#cfb88e', ink: '#362c20', accent: '#7d5e37', line: 'rgba(128, 128, 128, 0.18)' }
    };

    const DEFAULT_PAPER_STYLE = {
        theme: 'cream', texture: 'newspaper', border: 'double',
        font: 'serif', fontSize: 16, paraSpacing: 'tight',
        showAuthor: true, showDate: true,
        customBg: '#f4ebd4', customInk: '#362c20',
        wallpaperUrl: '', wallpaperOpacity: 45
    };

    const NO_LINE_START = new Set([...'，。！？；：、”’》）」』】）.,!?;:)]}>…—~·']);
    let s = null, em = false, cv = 'list', eid = null, pc = '', prevItem = null;
    let lastDeletedId = null, toastTimer = null, countdownTimer = null, eyeIdleTimer = null;

    function isolateEvents(el) {
        if (!el) return;
        ['pointerdown', 'pointerup', 'mousedown', 'mouseup', 'touchstart', 'touchend', 'click'].forEach(evt => {
            el.addEventListener(evt, e => e.stopPropagation(), false);
        });
    }

    function getNow() {
        const d = new Date(), pad = n => String(n).padStart(2, '0');
        return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())} ${pad(d.getHours())}:${pad(d.getMinutes())}`;
    }

    function load() {
        let sv = window.SillyTavern?.getContext?.()?.extensionSettings?.[M];
        if (!sv) { try { const l = localStorage.getItem(M); if (l) sv = JSON.parse(l); } catch (e) {} }
        if (sv && Array.isArray(sv.categories) && Array.isArray(sv.items)) {
            s = sv;
        } else {
            s = {
                panelPos: null, panelSize: { w: 280, h: 350 }, eyePosV2: null, packProgress: {},
                floatSkin: { url: '', size: 50, borderless: true, saved: [] },
                activeCatId: 'cat_memory', activeSubId: '',
                categories: [
                    { id: 'cat_memory', name: '回忆', subs: [] },
                    { id: 'cat_pack', name: '楼层', subs: [] },
                    { id: 'cat_emoji', name: '表情包', subs: [{ id: 'sub_happy', name: '开心' }, { id: 'sub_sad', name: '难过' }, { id: 'sub_super', name: '超级' }] },
                    { id: 'cat_cmd', name: '番外指令', subs: [] }
                ],
                items: []
            };
        }
        if (!s.trash) s.trash = [];
        if (!s.packProgress) s.packProgress = {};
        if (!s.panelSize || typeof s.panelSize.w !== 'number') s.panelSize = { w: 280, h: 350 };
        s.floatSkin = Object.assign({ url: '', size: 50, borderless: true, saved: [] }, s.floatSkin || {});
        if (!Array.isArray(s.floatSkin.saved)) s.floatSkin.saved = [];
        if (s.floatSkin.url && !s.floatSkin.saved.some(x => x.url === s.floatSkin.url)) {
            s.floatSkin.saved.unshift({ id: uid('sk'), url: s.floatSkin.url });
        }
        s.paperStyle = Object.assign({}, DEFAULT_PAPER_STYLE, s.paperStyle || {});
        let needSave = false;
        if (!s._tabsUpdatedV2) {
            s.categories.forEach(c => {
                if (c.id === 'cat_pack' || c.name === '楼层/摘要') c.name = '楼层';
                if (c.id === 'cat_cmd' || c.name === '常用指令') c.name = '番外指令';
            });
            const removedIds = new Set(
                s.categories.filter(c => c.id === 'cat_kaomoji' || c.name === '颜文字').map(c => c.id)
            );
            if (removedIds.size > 0) {
                s.categories = s.categories.filter(c => !removedIds.has(c.id));
                s.items = s.items.filter(it => !removedIds.has(it.catId));
            }
            s._tabsUpdatedV2 = true;
            needSave = true;
        }
        if (!s.categories.some(c => c.id === 'cat_memory' || c.name === '回忆')) s.categories.unshift({ id: 'cat_memory', name: '回忆', subs: [] });
        if (!s.categories.some(c => c.id === 'cat_pack' || c.name === '楼层' || c.name === '楼层/摘要')) s.categories.splice(1, 0, { id: 'cat_pack', name: '楼层', subs: [] });
        s.categories.forEach(c => { if (!Array.isArray(c.subs)) c.subs = []; });
        if (!s.categories.some(c => c.id === s.activeCatId)) { s.activeCatId = s.categories[0].id; s.activeSubId = ''; }
        const curCat = s.categories.find(c => c.id === s.activeCatId);
        if (s.activeSubId && !curCat?.subs.some(sub => sub.id === s.activeSubId)) s.activeSubId = '';
        if (needSave) save();
    }

    function save() {
        try { localStorage.setItem(M, JSON.stringify(s)); } catch (e) {}
        const c = window.SillyTavern?.getContext?.();
        if (c?.extensionSettings) { c.extensionSettings[M] = s; c.saveSettingsDebounced?.(); }
    }

    function esc(t) { return String(t ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
    function uid(p) { return p + '_' + Date.now() + '_' + Math.random().toString(36).slice(2, 6); }
    function getImgSrc(text) {
        if (!text) return '';
        const t = text.trim();
        if (t.startsWith('data:')) return t;
        const url = t.match(/https?:\/\/[^\s"'<>)\]]+/i);
        if (url) return url[0];
        const shortFile = t.match(/([a-z0-9_-]{4,20}\.(?:jpg|jpeg|png|gif|webp))/i);
        if (shortFile) return 'https://files.catbox.moe/' + shortFile[1];
        return t;
    }

    function copyToMobileClipboard(text) {
        if (!text) return false;
        let ok = false;
        try {
            const ta = document.createElement('textarea');
            ta.value = text;
            ta.setAttribute('readonly', '');
            ta.style.cssText = 'position:fixed;left:-9999px;top:0;font-size:16px;opacity:0;';
            document.body.appendChild(ta);
            ta.focus(); ta.select(); ta.setSelectionRange(0, ta.value.length);
            ok = document.execCommand('copy');
            document.body.removeChild(ta);
        } catch (e) {}
        if (navigator.clipboard?.writeText) { navigator.clipboard.writeText(text).catch(() => {}); ok = true; }
        return ok;
    }
// === 第2段结束 ===
// === 第3段开始 ===
    function getChatSpeakerNames(entry) {
        const ctx = window.SillyTavern?.getContext?.();
        const invalid = new Set(['', '未知角色', 'Assistant', 'System', 'You', 'User']);
        const pick = (v) => {
            const t = String(v || '').trim();
            return invalid.has(t) ? '' : t;
        };
        let charName = !entry?.is_user ? pick(entry?.name) : '';
        let userName = entry?.is_user ? pick(entry?.name) : '';
        if (!charName) charName = pick(ctx?.name2);
        if (!userName) userName = pick(ctx?.name1);
        if ((!charName || !userName) && Array.isArray(ctx?.chat)) {
            for (let i = ctx.chat.length - 1; i >= 0; i--) {
                const m = ctx.chat[i];
                if (!m || m.is_system) continue;
                if (!charName && !m.is_user) charName = pick(m.name);
                if (!userName && m.is_user) userName = pick(m.name);
                if (charName && userName) break;
            }
        }
        if (!charName) charName = pick(document.querySelector('#chat .mes[is_user="false"] .name_text')?.textContent);
        if (!userName) userName = pick(document.querySelector('#chat .mes[is_user="true"] .name_text')?.textContent);
        return { charName: charName || '对方', userName: userName || '我' };
    }

    function findRenderedPhoneEl(mesText) {
        if (!mesText) return null;
        const mesRoot = mesText.closest('.mes') || mesText;
        const iframes = Array.from(mesRoot.querySelectorAll('iframe'));
        for (const ifr of iframes) {
            const r = ifr.getBoundingClientRect();
            if (r.width >= 120 && r.height >= 100) return ifr;
        }
        const candidates = Array.from(mesText.querySelectorAll('div, section, article, table')).filter(el => {
            if (el.closest('details, pre, code')) return false;
            const rect = el.getBoundingClientRect();
            if (rect.width < 140 || rect.height < 120) return false;
            let cs;
            try { cs = window.getComputedStyle(el); } catch (e) { return false; }
            if (cs.display === 'none' || cs.visibility === 'hidden') return false;
            const radius = parseFloat(cs.borderTopLeftRadius) || 0;
            const bWidth = parseFloat(cs.borderTopWidth) || 0;
            const hasBg = (cs.backgroundImage && cs.backgroundImage !== 'none') || (cs.backgroundColor && cs.backgroundColor !== 'rgba(0, 0, 0, 0)' && cs.backgroundColor !== 'transparent');
            const hasInput = !!el.querySelector('input, textarea, [contenteditable="true"], [placeholder]');
            const hasMsgs = el.querySelectorAll('img, [class*="msg"], [class*="chat"], [class*="bubble"], [class*="message"], [class*="phone"], [class*="wechat"], [class*="line"]').length >= 1;
            const hasTime = /\b\d{1,2}:\d{2}\b/.test(el.innerText || '');
            let score = 0;
            if (radius >= 10) score += 2;
            if (bWidth >= 1.5) score += 2;
            if (hasBg) score += 1;
            if (hasInput) score += 3;
            if (hasMsgs) score += 2;
            if (hasTime) score += 2;
            return score >= 3;
        });
        if (candidates.length === 0) return null;
        const topLevel = candidates.filter(el => !candidates.some(other => other !== el && el.contains(el)));
        const pool = topLevel.length > 0 ? topLevel : candidates;
        pool.sort((a, b) => b.getBoundingClientRect().height - a.getBoundingClientRect().height);
        return pool[0];
    }

    function serializePhoneHtml(phoneEl) {
        if (!phoneEl) return '';
        if (phoneEl.tagName === 'IFRAME') {
            try {
                const idoc = phoneEl.contentDocument || phoneEl.contentWindow?.document;
                if (idoc && idoc.documentElement) {
                    const cloneDoc = idoc.documentElement.cloneNode(true);
                    cloneDoc.querySelectorAll('script').forEach(n => n.remove());
                    cloneDoc.querySelectorAll('input, textarea').forEach(n => n.setAttribute('readonly', 'true'));
                    return '<!DOCTYPE html>' + cloneDoc.outerHTML;
                }
            } catch (e) {}
            const srcdoc = phoneEl.getAttribute('srcdoc');
            if (srcdoc) return String(srcdoc).replace(/<script[\s\S]*?<\/script>/gi, '');
            return '';
        }
        const clone = phoneEl.cloneNode(true);
        clone.querySelectorAll('script, iframe').forEach(n => n.remove());
        clone.querySelectorAll('input, textarea').forEach(n => n.setAttribute('readonly', 'true'));
        const mesText = phoneEl.closest('.mes_text');
        const extraStyles = mesText ? Array.from(mesText.querySelectorAll('style')).map(st => st.outerHTML).join('') : '';
        return extraStyles + clone.outerHTML;
    }

    function buildPhoneIframeHtml(phoneHtml, isLarge) {
        if (!phoneHtml) return '';
        let docHtml = String(phoneHtml);
        const zoomRule = isLarge ? 'zoom:0.96;' : 'zoom:0.78;';
        const fixCss = `<style>html,body{margin:0!important;padding:4px 0!important;width:100%!important;min-height:100%!important;overflow-x:hidden!important;overflow-y:auto!important;-webkit-overflow-scrolling:touch!important;background:transparent!important}body{display:flex!important;flex-direction:column!important;align-items:center!important;${zoomRule}}body>*{max-width:100%!important}input,textarea,button{pointer-events:none!important}</style>`;
        if (/<\/head>/i.test(docHtml)) docHtml = docHtml.replace(/<\/head>/i, fixCss + '</head>');
        else if (/<html[\s>]/i.test(docHtml)) docHtml = docHtml.replace(/<html[^>]*>/i, '$&<head>' + fixCss + '</head>');
        else docHtml = `<!DOCTYPE html><html><head><meta charset="utf-8">${fixCss}</head><body>${docHtml}</body></html>`;
        const h = isLarge ? '66dvh' : '250px';
        return `<iframe class="mem-phone-ifr" sandbox="allow-same-origin" scrolling="yes" style="width:100%;height:${h};border:none;display:block;border-radius:12px;background:transparent;" srcdoc="${esc(docHtml)}"></iframe>`;
    }

    function detectBubbleSide(el, containerRect, win) {
        let cur = el;
        for (let depth = 0; depth < 4 && cur && cur.nodeType === 1; depth++) {
            const cls = (typeof cur.className === 'string' ? cur.className : '') + ' ' + (cur.getAttribute('data-sender') || '') + ' ' + (cur.getAttribute('data-role') || '');
            if (/(?:^|[\s_-])(right|self|user|me|sent|outgoing|mine|own)(?:$|[\s_-])/i.test(cls)) return 'right';
            if (/(?:^|[\s_-])(left|other|char|bot|recv|received|incoming|friend|them)(?:$|[\s_-])/i.test(cls)) return 'left';
            try {
                const cs = win.getComputedStyle(cur);
                if (cs.justifyContent === 'flex-end' || cs.alignSelf === 'flex-end' || cs.float === 'right' || cs.flexDirection === 'row-reverse') return 'right';
                if (cs.justifyContent === 'flex-start' || cs.alignSelf === 'flex-start' || cs.float === 'left') return 'left';
            } catch (e) {}
            cur = cur.parentElement;
        }
        if (containerRect && containerRect.width > 40) {
            const r = el.getBoundingClientRect();
            if (r.width > 0 && r.width < containerRect.width * 0.88) {
                const leftGap = r.left - containerRect.left;
                const rightGap = containerRect.right - r.right;
                if (rightGap + 10 < leftGap) return 'right';
                if (leftGap + 10 < rightGap) return 'left';
            }
        }
        return '';
    }

    function extractPhoneReadableTextFromBody(bodyEl, names) {
        if (!bodyEl) return '';
        const win = bodyEl.ownerDocument?.defaultView || window;
        const { charName, userName } = names || getChatSpeakerNames(null);
        const noiseRe = /^(オンライン|オフライン|相手は入力中.*|对方正在输入.*|メッセージを入力.*|请输入.*|Send|发送|\d{1,3}%|5G|4G|Wi-?Fi)$/i;
        const timeRe = /^\d{1,2}:\d{2}$/;
        const containerRect = bodyEl.getBoundingClientRect();

        const isChromeUi = (el) => {
            if (!el || el.nodeType !== 1) return true;
            if (el.closest('script, style, noscript, input, textarea, select, button')) return true;
            if (el.querySelector('input, textarea')) return true;
            const cls = typeof el.className === 'string' ? el.className : '';
            if (/(?:header|navbar|status-?bar|top-?bar|footer|input-?bar|bottom-?bar|toolbar|keyboard)/i.test(cls)) return true;
            const r = el.getBoundingClientRect();
            if (containerRect.height > 80 && r.height > 0 && r.height < 64 && (r.top - containerRect.top) < 52) return true;
            return false;
        };

        const rawUnits = Array.from(bodyEl.querySelectorAll('div, p, li, span, article, section')).filter(el => {
            if (isChromeUi(el)) return false;
            try {
                const cs = win.getComputedStyle(el);
                if (cs.display === 'none' || cs.visibility === 'hidden') return false;
            } catch (e) {}
            const txt = (el.innerText || el.textContent || '').trim();
            if (!txt || noiseRe.test(txt) || timeRe.test(txt) || txt === charName) return false;
            const r = el.getBoundingClientRect();
            if (containerRect.width > 0 && (r.width <= 0 || r.height <= 0)) return false;
            if (containerRect.width > 0 && r.width > containerRect.width * 0.88) return false;
            return true;
        });

        const leafBubbles = rawUnits.filter(el => !rawUnits.some(other => other !== el && el.contains(other)));
        if (leafBubbles.length > 0) {
            const formatted = [];
            leafBubbles.forEach(el => {
                const lines = (el.innerText || el.textContent || '').split(/\r?\n/).map(l => l.trim()).filter(l => l && !noiseRe.test(l) && l !== charName);
                if (lines.length === 0) return;
                let msgTime = '';
                const msgLines = [];
                lines.forEach(l => {
                    if (timeRe.test(l)) { if (!msgTime) msgTime = l; }
                    else msgLines.push(l);
                });
                if (msgLines.length === 0) return;
                if (!msgTime && el.parentElement) {
                    const sibTexts = Array.from(el.parentElement.children).map(ch => (ch.innerText || '').trim());
                    const foundT = sibTexts.find(st => timeRe.test(st));
                    if (foundT) msgTime = foundT;
                }
                const side = detectBubbleSide(el, containerRect, win);
                const speaker = side === 'right' ? userName : (side === 'left' ? charName : '');
                const contentStr = msgLines.join(' ');
                if (speaker) formatted.push(msgTime ? `${speaker} (${msgTime})：${contentStr}` : `${speaker}：${contentStr}`);
                else formatted.push(msgTime ? `(${msgTime}) ${contentStr}` : contentStr);
            });
            if (formatted.length > 0) return formatted.join('\n');
        }

        const raw = bodyEl.innerText || bodyEl.textContent || '';
        return raw.split(/\r?\n/).map(l => l.trim()).filter(l => l && !noiseRe.test(l)).join('\n');
    }

    function extractPhoneReadableText(phoneEl, names) {
        if (!phoneEl) return '';
        if (phoneEl.tagName === 'IFRAME') {
            try {
                const idoc = phoneEl.contentDocument || phoneEl.contentWindow?.document;
                if (idoc?.body) return extractPhoneReadableTextFromBody(idoc.body, names);
            } catch (e) {}
            const srcdoc = phoneEl.getAttribute('srcdoc');
            if (srcdoc) {
                const host = document.createElement('div');
                host.style.cssText = 'position:fixed;left:-9999px;top:0;width:360px;visibility:hidden;pointer-events:none;';
                host.innerHTML = String(srcdoc).replace(/<script[\s\S]*?<\/script>/gi, '');
                document.body.appendChild(host);
                const res = extractPhoneReadableTextFromBody(host, names);
                host.remove();
                return res;
            }
            return '';
        }
        return extractPhoneReadableTextFromBody(phoneEl, names);
    }
// === 第3段结束 ===
// === 第4段开始 ===
    function extractVisibleStoryText(mesEl, skipEl) {
        const mesText = mesEl.querySelector('.mes_text');
        if (!mesText) return '';
        const skipTags = new Set(['STYLE', 'SCRIPT', 'NOSCRIPT', 'DETAILS', 'SUMMARY', 'PRE', 'CODE', 'IFRAME', 'SVG', 'TABLE', 'BUTTON', 'INPUT', 'SELECT', 'TEXTAREA']);
        const blockTags = new Set(['P', 'DIV', 'BR', 'LI', 'BLOCKQUOTE', 'H1', 'H2', 'H3', 'H4', 'H5', 'H6', 'SECTION', 'ARTICLE']);
        let out = '';
        function walk(node) {
            if (skipEl && (node === skipEl || (node.nodeType === 1 && skipEl.contains(node)))) return;
            if (node.nodeType === 3) { out += node.nodeValue || ''; return; }
            if (node.nodeType !== 1) return;
            const tag = node.tagName.toUpperCase();
            if (skipTags.has(tag)) return;
            try {
                const cs = window.getComputedStyle(node);
                if (cs.display === 'none' || cs.visibility === 'hidden' || cs.opacity === '0') return;
            } catch (e) {}
            if (tag === 'BR') { out += '\n'; return; }
            const isBlock = blockTags.has(tag);
            if (isBlock && out && !out.endsWith('\n')) out += '\n';
            for (const child of node.childNodes) walk(child);
            if (tag === 'P') out += '\n\n';
            else if (isBlock && out && !out.endsWith('\n')) out += '\n';
        }
        walk(mesText);
        return out;
    }

    function cleanStoryText(rawText) {
        if (!rawText) return '';
        let txt = String(rawText)
            .replace(/<style[\s\S]*?<\/style>/gi, '').replace(/<script[\s\S]*?<\/script>/gi, '')
            .replace(/<details[\s\S]*?<\/details>/gi, '').replace(/<(thinking|thought|status|statusbar|memory|facts|summary|update|recap|abstract|plot|synopsis)[\s\S]*?<\/\1>/gi, '')
            .replace(/<!--[\s\S]*?-->/g, '').replace(/```[\s\S]*?```/g, '').replace(/【思考[\s\S]*?】/g, '')
            .replace(/<br\s*\/?>/gi, '\n').replace(/<\/p>/gi, '\n\n').replace(/<[^>]+>/g, '')
            .replace(/&nbsp;/g, ' ').replace(/&quot;/g, '"').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>');
        const cleanedLines = [];
        for (let line of txt.split(/\r?\n/)) {
            const trimmed = line.trim();
            if (!trimmed) { cleanedLines.push(''); continue; }
            if (/^[\{\[]/.test(trimmed) && /"\w+"\s*:/.test(trimmed)) continue;
            if (/"(id|entities|keywords|isSecret|anchor|supersedesFactId|grants|npcId|factId|sourceType|confidence|basisFactIds)"\s*:/.test(trimmed)) continue;
            if (/^\|.*\|$/.test(trimmed)) continue;
            if (/^[❖◆◇◈•·✦✧※★☆❅❄\s]*摘要[：:]/.test(trimmed)) continue;
            if (/^[》〉•·✦✧※★☆\s]*故事未定/.test(trimmed)) continue;
            if (/^[=\-*~_#◆◇◈❖•·❅❄|｜【】\[\]（）()《》<>「」『』\s]+$/.test(trimmed)) continue;
            if (trimmed.length <= 24 && /^[》〉•·✦✧※★☆❅❄].*[《〈•·✦✧※★☆❅❄]$/.test(trimmed)) continue;
            if (/^[.#]?[\w-]+\s*\{[^}]*\}\s*$/.test(trimmed)) continue;
            cleanedLines.push(trimmed);
        }
        return cleanedLines.join('\n').replace(/\n{3,}/g, '\n\n').trim();
    }

    function extractAllTextFromElement(el) {
        if (!el) return '';
        const clone = el.cloneNode(true);
        clone.querySelectorAll('style, script, noscript').forEach(n => n.remove());
        let out = '';
        const blockTags = new Set(['P', 'DIV', 'BR', 'LI', 'BLOCKQUOTE', 'H1', 'H2', 'H3', 'H4', 'H5', 'H6', 'SECTION', 'ARTICLE', 'SUMMARY', 'TR', 'DT', 'DD']);
        function walk(node) {
            if (node.nodeType === 3) { out += node.nodeValue || ''; return; }
            if (node.nodeType !== 1) return;
            const tag = node.tagName.toUpperCase();
            if (tag === 'BR') { out += '\n'; return; }
            const isBlock = blockTags.has(tag);
            if (isBlock && out && !out.endsWith('\n')) out += '\n';
            for (const child of node.childNodes) walk(child);
            if (isBlock && out && !out.endsWith('\n')) out += '\n';
        }
        walk(clone);
        return out;
    }

    function parseSummaryPlainText(rawPlain, keepLatestChars) {
        const outLines = [];
        let skipPersonBlock = false;
        for (const line of String(rawPlain || '').split(/\r?\n/)) {
            let t = line.trim();
            if (!t) { skipPersonBlock = false; continue; }
            if (/^[》〉•·✦✧※★☆\s]*故事未定/.test(t)) continue;
            if (/^[=\-*~_#◆◇◈❖•·❅❄|｜【】\[\]（）()《》<>「」『』\s]+$/.test(t)) continue;
            t = t.replace(/^[❖◆◇◈•·✦✧※★☆❅❄\s]+/, '').replace(/[\s❖◆◇◈•·✦✧※★☆❅❄]+$/, '').trim();
            if (!t) continue;
            if (/^人物(?:[：:\s]|$)/.test(t)) {
                if (!keepLatestChars) { skipPersonBlock = true; continue; }
            }
            if (skipPersonBlock) {
                if (/^(时间|地点|摘要|事件|剧情|经过|状态|物品|线索)[：:\s]/.test(t) || t.length > 42) skipPersonBlock = false;
                else continue;
            }
            outLines.push(t);
        }
        return outLines.join('\n').trim();
    }

    function extractFloorSummary(floorIdx, entry, keepLatestChars) {
        const mesText = document.querySelector(`#chat .mes[mesid="${floorIdx}"] .mes_text`);
        if (mesText) {
            const detailsList = Array.from(mesText.querySelectorAll('details'));
            for (const d of detailsList) {
                const fullTxt = extractAllTextFromElement(d);
                if (/摘要|时间|人物/.test(fullTxt)) {
                    const parsed = parseSummaryPlainText(fullTxt, keepLatestChars);
                    if (parsed) return parsed;
                }
            }
        }
        const raw = String(entry?.mes || '');
        if (!raw) return '';
        let targetHtml = '';
        const detailsMatches = raw.match(/<details[\s\S]*?<\/details>/gi) || [];
        for (const d of detailsMatches) {
            if (/摘要|时间|人物/.test(d)) { targetHtml = d; break; }
        }
        if (!targetHtml) {
            const customTagRe = /<([a-zA-Z][\w-]*)[^>]*>([\s\S]*?)<\/\1>/gi;
            const skipHtmlTags = new Set(['div', 'span', 'p', 'font', 'b', 'i', 'u', 'strong', 'em', 'br', 'img', 'a', 'ul', 'ol', 'li', 'table', 'tr', 'td', 'th', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'blockquote', 'pre', 'code', 'style', 'script', 'iframe', 'thinking', 'thought']);
            let m;
            while ((m = customTagRe.exec(raw)) !== null) {
                const tagName = m[1].toLowerCase();
                if (skipHtmlTags.has(tagName)) continue;
                const inner = m[2] || '';
                if (/摘要|时间|人物|故事未定/.test(inner) || /^(summary|recap|abstract|memory|plot|synopsis|outline|log|note|archive|chapter|scene)$/i.test(tagName)) {
                    targetHtml = inner;
                    break;
                }
            }
        }
        if (!targetHtml) {
            const lines = raw.split(/\r?\n/);
            const timeLineIdx = lines.findIndex(l => /^[\s>*#-]*时间[：:\s]/.test(l));
            const sumLineIdx = lines.findIndex(l => /^[❖◆◇◈•·✦✧※★☆❅❄【\[#\s]*摘要[】\]：:\s]/.test(l));
            let startLine = -1;
            if (sumLineIdx !== -1) startLine = sumLineIdx;
            else if (timeLineIdx !== -1) startLine = Math.max(0, timeLineIdx - 1);
            if (startLine !== -1) targetHtml = lines.slice(startLine).join('\n');
        }
        if (!targetHtml) return '';
        const plain = targetHtml
            .replace(/<style[\s\S]*?<\/style>/gi, '').replace(/<script[\s\S]*?<\/script>/gi, '')
            .replace(/<br\s*\/?>/gi, '\n').replace(/<\/(p|div|li|summary|tr|h[1-6])>/gi, '\n').replace(/<[^>]+>/g, '')
            .replace(/&nbsp;/g, ' ').replace(/&quot;/g, '"').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>');
        return parseSummaryPlainText(plain, keepLatestChars);
    }

    function extractFloorStoryAndPhone(floorIdx, entry) {
        const names = getChatSpeakerNames(entry);
        const author = entry?.name || (entry?.is_user ? names.userName : names.charName);
        const mesEl = document.querySelector(`#chat .mes[mesid="${floorIdx}"]`);
        let story = '', phoneTxt = '';
        if (mesEl) {
            const mesText = mesEl.querySelector('.mes_text');
            const phoneEl = findRenderedPhoneEl(mesText);
            story = cleanStoryText(extractVisibleStoryText(mesEl, phoneEl));
            if (phoneEl) phoneTxt = extractPhoneReadableText(phoneEl, names);
        } else {
            const raw = String(entry?.mes || '');
            const doc = new DOMParser().parseFromString(raw, 'text/html');
            const phoneParts = [];
            doc.querySelectorAll('iframe').forEach(ifr => {
                const sd = ifr.getAttribute('srcdoc');
                if (sd) {
                    const host = document.createElement('div');
                    host.style.cssText = 'position:fixed;left:-9999px;top:0;width:360px;visibility:hidden;pointer-events:none;';
                    host.innerHTML = String(sd).replace(/<script[\s\S]*?<\/script>/gi, '');
                    document.body.appendChild(host);
                    const pt = extractPhoneReadableTextFromBody(host, names);
                    host.remove();
                    if (pt) phoneParts.push(pt);
                }
                ifr.remove();
            });
            phoneTxt = phoneParts.join('\n');
            doc.querySelectorAll('details, thinking, thought, status, statusbar, memory, summary, recap, abstract, plot, synopsis, style, script').forEach(n => n.remove());
            const bodyHtml = doc.body ? doc.body.innerHTML : raw;
            const timePos = bodyHtml.search(/(?:^|\n|<br\s*\/?>|<p[^>]*>|<div[^>]*>)\s*时间[：:\s]/i);
            const storyPart = timePos > 20 ? bodyHtml.slice(0, timePos) : bodyHtml;
            story = cleanStoryText(storyPart);
        }
        let combined = story;
        if (phoneTxt) combined += (combined ? '\n\n' : '') + `[手机消息]\n${phoneTxt}`;
        if (!combined.trim()) return '';
        return `【#${floorIdx}楼 · ${author}】\n${combined.trim()}`;
    }
// === 第4段结束 ===
// === 第5段开始 ===
    function getCurrentChatKey() {
        const ctx = window.SillyTavern?.getContext?.();
        return String(ctx?.chatId || ctx?.characterId || 'default');
    }

    async function jumpToFloor(rawVal) {
        const ctx = window.SillyTavern?.getContext?.();
        const chat = ctx?.chat;
        if (!Array.isArray(chat) || chat.length === 0) { showToast('暂无聊天记录'); return; }
        const maxIdx = chat.length - 1;
        const num = parseInt(String(rawVal ?? '').replace(/[^\d]/g, ''), 10);
        if (!Number.isFinite(num)) { showToast('请输入楼层数字'); return; }
        const target = Math.max(0, Math.min(num, maxIdx));
        let targetEl = document.querySelector(`#chat .mes[mesid="${target}"]`);
        if (!targetEl) {
            showToast(`正在加载 #${target} 楼`);
            for (let attempt = 0; attempt < 18; attempt++) {
                const moreBtn = document.getElementById('show_more_messages');
                if (!moreBtn || moreBtn.offsetParent === null) break;
                moreBtn.click();
                await new Promise(r => setTimeout(r, 180));
                targetEl = document.querySelector(`#chat .mes[mesid="${target}"]`);
                if (targetEl) break;
            }
        }
        if (!targetEl) { showToast(`未找到 #${target} 楼`); return; }
        hideToEye();
        document.querySelectorAll('.st-feb-floor-flash').forEach(el => el.classList.remove('st-feb-floor-flash'));
        targetEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
        void targetEl.offsetWidth;
        targetEl.classList.add('st-feb-floor-flash');
        setTimeout(() => targetEl?.classList.remove('st-feb-floor-flash'), 2700);
        showToast(`已定位至 #${target} 楼`);
    }

    function runPackToCard(mode, startF, endF) {
        const ctx = window.SillyTavern?.getContext?.();
        const chat = ctx?.chat;
        if (!Array.isArray(chat) || chat.length === 0) { showToast('暂无聊天记录'); return; }
        const maxIdx = chat.length - 1;
        const sf = Math.max(0, Math.min(Number(startF) || 0, maxIdx));
        const ef = Math.max(sf, Math.min(Number(endF) ?? maxIdx, maxIdx));
        const chunks = [];
        for (let i = sf; i <= ef; i++) {
            const entry = chat[i];
            if (!entry || entry.is_system) continue;
            if (mode === 'summary') {
                const sum = extractFloorSummary(i, entry, i === ef);
                if (sum) chunks.push(`【#${i}楼】\n${sum}`);
            } else {
                const full = extractFloorStoryAndPhone(i, entry);
                if (full) chunks.push(full);
            }
        }
        if (chunks.length === 0) { showToast(mode === 'summary' ? '未检测到摘要' : '未检测到正文'); return; }
        const finalStr = chunks.join('\n\n---\n\n');
        let packCat = s.categories.find(c => c.id === 'cat_pack' || c.name === '楼层/摘要');
        if (!packCat) {
            packCat = { id: 'cat_pack', name: '楼层/摘要', subs: [{ id: 'sub_pack_story', name: '正文内容打包' }, { id: 'sub_pack_summary', name: '摘要内容打包' }] };
            s.categories.splice(1, 0, packCat);
        }
        const targetSubId = mode === 'summary'
            ? (packCat.subs.find(sub => sub.id === 'sub_pack_summary' || sub.name.includes('摘要'))?.id || s.activeSubId || '')
            : (packCat.subs.find(sub => sub.id === 'sub_pack_story' || sub.name.includes('正文'))?.id || s.activeSubId || '');
        const modeLabel = mode === 'summary' ? '摘要打包' : '正文打包';
        s.items.unshift({ id: uid('pack'), catId: packCat.id, subId: targetSubId, label: `#${sf}~#${ef}楼 ${modeLabel}（共${chunks.length}楼·约${finalStr.length}字）`, content: finalStr, editTime: getNow() });
        s.packProgress[getCurrentChatKey()] = ef;
        if (s.activeCatId === packCat.id && s.activeSubId && s.activeSubId !== targetSubId) s.activeSubId = targetSubId;
        save(); render(); showToast('已打包生成卡片');
    }

    function showToast(msg, undoId = null) {
        lastDeletedId = undoId;
        const t = document.getElementById('st-feb-toast'), txt = document.getElementById('toast-txt');
        const undoBtn = document.getElementById('undo-b'), bar = document.getElementById('toast-bar');
        if (!t || !txt) return;
        if (countdownTimer) clearInterval(countdownTimer);
        if (toastTimer) clearTimeout(toastTimer);
        if (bar) { bar.classList.remove('active'); void bar.offsetWidth; }
        if (undoBtn) undoBtn.classList.remove('rewinding');
        if (undoId) {
            undoBtn.style.display = 'inline-flex';
            if (bar) bar.classList.add('active');
            let timeLeft = 4;
            txt.textContent = `${timeLeft}s 后移入回收站`;
            t.classList.add('show');
            countdownTimer = setInterval(() => {
                timeLeft--;
                if (timeLeft > 0) txt.textContent = `${timeLeft}s 后移入回收站`;
                else { clearInterval(countdownTimer); txt.textContent = '已移入回收站'; }
            }, 1000);
            toastTimer = setTimeout(() => { t.classList.remove('show'); if (bar) bar.classList.remove('active'); lastDeletedId = null; if (countdownTimer) clearInterval(countdownTimer); }, 4000);
        } else {
            undoBtn.style.display = 'none'; txt.textContent = msg; t.classList.add('show');
            toastTimer = setTimeout(() => { t.classList.remove('show'); }, 2600);
        }
    }

    function injectMessageButtons() {
        document.querySelectorAll('#chat .mes').forEach(mesEl => {
            const btnBar = mesEl.querySelector('.mes_buttons');
            if (!btnBar || btnBar.querySelector('.st-feb-fav-btn')) return;
            const favBtn = document.createElement('div');
            favBtn.className = 'mes_button st-feb-fav-btn interactable';
            favBtn.title = '一键提取纯正文与小手机存入「回忆」';
            favBtn.innerHTML = BOOKMARK_SVG;
            favBtn.addEventListener('click', (e) => { e.stopPropagation(); e.preventDefault(); captureMessageToMemory(mesEl); });
            const editBtn = btnBar.querySelector('.mes_edit');
            if (editBtn) btnBar.insertBefore(favBtn, editBtn);
            else btnBar.appendChild(favBtn);
        });
    }

    function captureMessageToMemory(mesEl) {
        const mesIdAttr = mesEl.getAttribute('mesid');
        const ctx = window.SillyTavern?.getContext?.();
        const chatEntry = (mesIdAttr !== null && ctx?.chat) ? ctx.chat[Number(mesIdAttr)] : null;
        const author = chatEntry?.name || mesEl.querySelector('.name_text')?.textContent?.trim() || '未知角色';
        const floor = mesIdAttr !== null ? `#${mesIdAttr}` : '';
        const mesText = mesEl.querySelector('.mes_text');
        const phoneEl = findRenderedPhoneEl(mesText);
        const phoneHtml = phoneEl ? serializePhoneHtml(phoneEl) : '';
        const visibleText = extractVisibleStoryText(mesEl, phoneEl);
        const cleaned = cleanStoryText(visibleText || (phoneEl ? '' : (chatEntry?.mes || '')));
        if (!cleaned && !phoneHtml) { showToast('未提取到内容'); return; }
        let memCat = s.categories.find(c => c.id === 'cat_memory' || c.name === '回忆');
        if (!memCat) { memCat = { id: 'cat_memory', name: '回忆', subs: [] }; s.categories.unshift(memCat); }
        const now = getNow();
        if (phoneHtml) s.items.unshift({ id: uid('mem_p'), catId: memCat.id, subId: '', label: '小手机聊天', author, floor, content: '', phoneHtml, editTime: now });
        if (cleaned) s.items.unshift({ id: uid('mem'), catId: memCat.id, subId: '', label: '', author, floor, content: cleaned, phoneHtml: '', editTime: now });
        save();
        if (document.getElementById('ov')?.classList.contains('open')) render();
        if (cleaned && phoneHtml) showToast('已存入正文与小手机');
        else if (phoneHtml) showToast('已存入小手机');
        else showToast('已存入回忆');
    }
// === 第5段结束 ===
// === 第6段开始 ===
    let lastEditTarget = null, lastEditFrame = null;
    function isEditableEl(el) {
        if (!el || el.nodeType !== 1) return false;
        if (el.closest && el.closest('#panel, #prev, #edit-modal, #st-feb-diy')) return false;
        if (el.tagName === 'TEXTAREA') return !el.disabled && !el.readOnly;
        if (el.tagName === 'INPUT') {
            const tp = (el.type || 'text').toLowerCase();
            return !['button', 'submit', 'checkbox', 'radio', 'file', 'color', 'range', 'hidden'].includes(tp) && !el.disabled && !el.readOnly;
        }
        return !!el.isContentEditable;
    }
    document.addEventListener('focusin', e => { if (isEditableEl(e.target)) { lastEditTarget = e.target; lastEditFrame = null; } }, true);
    window.addEventListener('blur', () => {
        const ae = document.activeElement;
        if (ae && ae.tagName === 'IFRAME' && !ae.classList.contains('mem-phone-ifr')) { lastEditFrame = ae; lastEditTarget = null; }
    });

    function ins(c) {
        let t = (lastEditTarget && lastEditTarget.isConnected) ? lastEditTarget : null;
        if (!t && lastEditFrame && lastEditFrame.isConnected) {
            try {
                const doc = lastEditFrame.contentDocument;
                if (doc) t = isEditableEl(doc.activeElement) ? doc.activeElement : doc.querySelector('textarea, input[type="text"], input:not([type]), [contenteditable="true"]');
            } catch (e) { copyToMobileClipboard(c); showToast('已复制到剪贴板'); return; }
        }
        if (!t) t = document.getElementById('send_textarea');
        if (!t) return;
        if (t.isContentEditable) {
            t.focus();
            const doc = t.ownerDocument;
            if (!doc.execCommand || !doc.execCommand('insertText', false, c)) t.textContent = (t.textContent || '') + c;
            t.dispatchEvent(new Event('input', { bubbles: true }));
            return;
        }
        const st = t.selectionStart ?? t.value.length, en = t.selectionEnd ?? t.value.length, v = t.value;
        const nextVal = v.slice(0, st) + c + v.slice(en);
        const win = t.ownerDocument.defaultView || window;
        const proto = t.tagName === 'TEXTAREA' ? win.HTMLTextAreaElement.prototype : win.HTMLInputElement.prototype;
        const setter = Object.getOwnPropertyDescriptor(proto, 'value')?.set;
        if (setter) setter.call(t, nextVal); else t.value = nextVal;
        try { t.selectionStart = t.selectionEnd = st + c.length; } catch (e) {}
        t.dispatchEvent(new Event('input', { bubbles: true }));
        t.dispatchEvent(new Event('change', { bubbles: true }));
        t.focus();
    }

    function flashBtn(cardEl, selector, doneHtml, origHtml) {
        const btn = cardEl?.querySelector(selector);
        if (!btn) return;
        btn.innerHTML = doneHtml;
        setTimeout(() => { if (btn) btn.innerHTML = origHtml; }, 850);
    }

    function wakeEye(eyeFloat) {
        if (!eyeFloat) return;
        if (eyeIdleTimer) { clearTimeout(eyeIdleTimer); eyeIdleTimer = null; }
        eyeFloat.style.setProperty('transform', 'translateX(0) scale(1)', 'important');
        eyeFloat.style.setProperty('opacity', '1', 'important');
    }

    function scheduleEyeIdleHide(eyeFloat) {
        if (s.floatSkin?.pinned) return;
        if (!eyeFloat || eyeFloat.style.display === 'none') return;
        if (eyeIdleTimer) clearTimeout(eyeIdleTimer);
        eyeIdleTimer = setTimeout(() => {
            if (!eyeFloat || eyeFloat.style.display === 'none') return;
            const side = s.eyePosV2?.side || 'right';
            const shift = side === 'left' ? '-48%' : '48%';
            eyeFloat.style.setProperty('transform', `translateX(${shift}) scale(0.96)`, 'important');
            eyeFloat.style.setProperty('opacity', '0.52', 'important');
        }, 2500);
    }
    function setEyeStyle(eyeFloat, visible) {
        if (!eyeFloat) return;
        window._febEyeEl = eyeFloat;
        const skinUrl = getImgSrc(s.floatSkin?.url || '');
        const hasCustom = Boolean(skinUrl);
        const sz = Math.min(Math.max(32, Number(s.floatSkin?.size) || 50), 100);
        const borderless = s.floatSkin?.borderless !== false;
        const pinned = Boolean(s.floatSkin?.pinned);
        let side = 'right';
        let y = Math.max(80, Math.round(window.innerHeight * 0.62));
        if (s.eyePosV2) {
            if (s.eyePosV2.side === 'left' || s.eyePosV2.side === 'right') side = s.eyePosV2.side;
            else if (Number.isFinite(s.eyePosV2.x)) side = s.eyePosV2.x < window.innerWidth / 2 ? 'left' : 'right';
            if (Number.isFinite(s.eyePosV2.y)) y = s.eyePosV2.y;
        }
        const maxY = Math.max(50, window.innerHeight - sz - 12);
        y = Math.min(Math.max(50, y), maxY);
        s.eyePosV2 = { side, y };
        let posCss;
        if (pinned) {
            const rawX = Number.isFinite(s.floatSkin?.pinPos?.x)
                ? s.floatSkin.pinPos.x
                : (side === 'left' ? 18 : Math.max(18, window.innerWidth - sz - 18));
            const rawY = Number.isFinite(s.floatSkin?.pinPos?.y) ? s.floatSkin.pinPos.y : y;
            const px = Math.round(Math.min(Math.max(4, rawX), Math.max(4, window.innerWidth - sz - 4)));
            const py = Math.round(Math.min(Math.max(4, rawY), Math.max(4, window.innerHeight - sz - 4)));
            posCss = `left:${px}px !important; right:auto !important; top:${py}px !important; bottom:auto !important; opacity:1 !important; transform:none !important;`;
        } else {
            const edgeCss = side === 'left' ? `left:0px !important; right:auto !important;` : `right:0px !important; left:auto !important;`;
            posCss = `${edgeCss} top:${y}px !important; bottom:auto !important;`;
        }
        eyeFloat.innerHTML = hasCustom
            ? `<img src="${esc(skinUrl)}" referrerpolicy="no-referrer" style="width:100%;height:100%;object-fit:contain;pointer-events:none;display:block;border-radius:${borderless ? '10px' : '50%'};" />`
            : getEyeHideSvg(Math.round(sz * (borderless ? 0.8 : 0.48)));
        const lookCss = hasCustom
            ? (borderless
                ? `border-radius:10px !important; background:transparent !important; border:none !important; box-shadow:none !important; filter:drop-shadow(0 3px 8px rgba(0,0,0,0.6)) !important;`
                : `border-radius:50% !important; background:rgba(20,22,30,0.66) !important; border:1px solid rgba(255,255,255,0.26) !important; box-shadow:0 4px 14px rgba(0,0,0,0.5) !important; filter:none !important; overflow:hidden !important;`)
            : (borderless
                ? `border-radius:0 !important; background:transparent !important; backdrop-filter:none !important; -webkit-backdrop-filter:none !important; border:none !important; box-shadow:none !important; color:rgba(255,255,255,0.96) !important; filter:drop-shadow(0 2px 6px rgba(0,0,0,0.92)) drop-shadow(0 0 6px rgba(72,160,255,0.45)) !important; overflow:visible !important;`
                : `border-radius:50% !important; background:rgba(20,22,30,0.62) !important; backdrop-filter:blur(6px) !important; -webkit-backdrop-filter:blur(6px) !important; border:1px solid rgba(255,255,255,0.24) !important; color:rgba(255,255,255,0.9) !important; box-shadow:0 3px 12px rgba(0,0,0,0.45) !important; filter:none !important; overflow:hidden !important;`);
        eyeFloat.style.cssText = `position:fixed !important; ${posCss} width:${sz}px !important; height:${sz}px !important; ${lookCss} display:${visible ? 'flex' : 'none'} !important; align-items:center !important; justify-content:center !important; cursor:grab !important; user-select:none !important; -webkit-tap-highlight-color:transparent !important; touch-action:none !important; z-index:2147483646 !important; transition:${pinned ? 'none' : 'transform .28s cubic-bezier(.22,1,.36,1),opacity .28s ease,left .22s ease,right .22s ease'} !important;`;
        if (!eyeFloat.dataset.pinHooked) {
            eyeFloat.dataset.pinHooked = '1';
            let pd = false, pmoved = false, sx = 0, sy = 0, ox = 0, oy = 0, pid = null;
            eyeFloat.addEventListener('pointerdown', e => {
                if (!s.floatSkin?.pinned) return;
                e.stopImmediatePropagation();
                pd = true; pmoved = false; pid = e.pointerId;
                sx = e.clientX; sy = e.clientY;
                const r = eyeFloat.getBoundingClientRect();
                ox = r.left; oy = r.top;
                eyeFloat.style.setProperty('transition', 'none', 'important');
                eyeFloat.style.setProperty('opacity', '1', 'important');
                eyeFloat.style.setProperty('transform', 'none', 'important');
                eyeFloat.style.setProperty('cursor', 'grabbing', 'important');
                try { eyeFloat.setPointerCapture(e.pointerId); } catch (_) {}
            }, true);
            eyeFloat.addEventListener('pointermove', e => {
                if (!s.floatSkin?.pinned || !pd || e.pointerId !== pid) return;
                e.stopImmediatePropagation();
                e.preventDefault();
                const dx = e.clientX - sx, dy = e.clientY - sy;
                if (!pmoved && Math.hypot(dx, dy) < 6) return;
                pmoved = true;
                const curSz = eyeFloat.offsetWidth || (Number(s.floatSkin?.size) || 50);
                const nx = Math.min(Math.max(4, ox + dx), Math.max(4, window.innerWidth - curSz - 4));
                const ny = Math.min(Math.max(4, oy + dy), Math.max(4, window.innerHeight - curSz - 4));
                eyeFloat.style.setProperty('left', nx + 'px', 'important');
                eyeFloat.style.setProperty('right', 'auto', 'important');
                eyeFloat.style.setProperty('top', ny + 'px', 'important');
                eyeFloat.style.setProperty('bottom', 'auto', 'important');
            }, true);
            const endPinDrag = e => {
                if (!s.floatSkin?.pinned || !pd || e.pointerId !== pid) return;
                e.stopImmediatePropagation();
                pd = false;
                try { if (eyeFloat.hasPointerCapture(e.pointerId)) eyeFloat.releasePointerCapture(e.pointerId); } catch (_) {}
                eyeFloat.style.setProperty('cursor', 'grab', 'important');
                if (!pmoved) {
                    if (e.type !== 'pointercancel' && typeof openFromEye === 'function') openFromEye();
                    return;
                }
                const curSz = eyeFloat.offsetWidth || (Number(s.floatSkin?.size) || 50);
                const r = eyeFloat.getBoundingClientRect();
                const nx = Math.round(Math.min(Math.max(4, r.left), Math.max(4, window.innerWidth - curSz - 4)));
                const ny = Math.round(Math.min(Math.max(4, r.top), Math.max(4, window.innerHeight - curSz - 4)));
                s.floatSkin.pinPos = { x: nx, y: ny };
                s.eyePosV2 = { side: (nx + curSz / 2) < window.innerWidth / 2 ? 'left' : 'right', y: ny };
                save();
            };
            eyeFloat.addEventListener('pointerup', endPinDrag, true);
            eyeFloat.addEventListener('pointercancel', endPinDrag, true);
            eyeFloat.addEventListener('click', e => {
                if (!s.floatSkin?.pinned) return;
                e.stopImmediatePropagation();
                e.preventDefault();
            }, true);
        }
        if (visible && !pinned) { wakeEye(eyeFloat); scheduleEyeIdleHide(eyeFloat); }
        else if (eyeIdleTimer) { clearTimeout(eyeIdleTimer); eyeIdleTimer = null; }
    }
 
    function applyPanelRect(p) {
        const maxW = Math.max(210, window.innerWidth - 12), maxH = Math.max(220, window.innerHeight - 16);
        const w = Math.min(Math.max(210, s.panelSize.w || 280), maxW), h = Math.min(Math.max(220, s.panelSize.h || 350), maxH);
        s.panelSize = { w, h };
        if (!s.panelPos || !Number.isFinite(s.panelPos.x)) s.panelPos = { x: Math.max(6, Math.round((window.innerWidth - w) / 2)), y: Math.max(8, Math.round((window.innerHeight - h) / 2)) };
        const x = Math.min(Math.max(4, s.panelPos.x), Math.max(4, window.innerWidth - w - 4));
        const y = Math.min(Math.max(4, s.panelPos.y), Math.max(4, window.innerHeight - h - 4));
        s.panelPos = { x, y };
        p.style.width = w + 'px'; p.style.height = h + 'px'; p.style.left = x + 'px'; p.style.top = y + 'px';
    }

    function hideToEye() {
        const ov = document.getElementById('ov'), eyeFloat = document.getElementById('eye-float');
        if (!eyeFloat) return;
        ov?.classList.remove('open'); setEyeStyle(eyeFloat, true); save();
    }

    function openFromEye() {
        const p = document.getElementById('panel'), ov = document.getElementById('ov'), eyeFloat = document.getElementById('eye-float');
        if (!p || !ov || !eyeFloat) return;
        setEyeStyle(eyeFloat, false); cv = 'list'; eid = null; render(); applyPanelRect(p); ov.classList.add('open'); save();
    }

    async function exportRenderedPhoneImage(phoneHtml) {
        if (!phoneHtml) return;
        showToast('正在生成长截屏…');
        let docHtml = String(phoneHtml);
        const expandCss = `<style>*,*::before,*::after{animation:none!important;transition:none!important;mask-image:none!important;-webkit-mask-image:none!important;backdrop-filter:none!important;-webkit-backdrop-filter:none!important}html,body{margin:0!important;padding:12px!important;width:390px!important;height:auto!important;min-height:0!important;max-height:none!important;overflow:visible!important;background:#14161e!important}body{display:flex!important;flex-direction:column!important;align-items:center!important}</style>`;
        if (/<\/head>/i.test(docHtml)) docHtml = docHtml.replace(/<\/head>/i, expandCss + '</head>');
        else docHtml = `<!DOCTYPE html><html><head><meta charset="utf-8">${expandCss}</head><body>${docHtml}</body></html>`;

        const ifr = document.createElement('iframe');
        ifr.setAttribute('sandbox', 'allow-same-origin');
        ifr.style.cssText = 'position:fixed;left:-9999px;top:0;width:390px;height:200px;border:none;z-index:-1;';
        document.body.appendChild(ifr);
        try {
            await new Promise(resolve => {
                let done = false;
                const finish = () => { if (!done) { done = true; resolve(); } };
                ifr.onload = () => setTimeout(finish, 300);
                ifr.srcdoc = docHtml;
                setTimeout(finish, 1400);
            });
            if (!window.html2canvas) {
                await new Promise((resolve, reject) => {
                    const sc = document.createElement('script');
                    sc.src = 'https://cdnjs.cloudflare.com/ajax/libs/html2canvas/1.4.1/html2canvas.min.js';
                    sc.onload = resolve; sc.onerror = reject; document.head.appendChild(sc);
                });
            }
            const idoc = ifr.contentDocument, iwin = ifr.contentWindow, targetBody = idoc?.body;
            if (!targetBody) throw new Error('no body');

            // 提前把允许跨域的图片和背景图内嵌进来，避免导出超时或丢图
            const normUrl = (u) => {
                let x = String(u || '').trim();
                if (!x || /^data:/i.test(x) || /^blob:/i.test(x) || x.startsWith('#')) return '';
                if (x.startsWith('//')) x = 'https:' + x;
                return /^https?:\/\//i.test(x) ? x : '';
            };
            const makeCssUrlRe = () => /url\(\s*(['"]?)(https?:\/\/[^'")\s]+|\/\/[^'")\s]+)\1\s*\)/gi;
            const collectUrls = (txt, set) => {
                const re = makeCssUrlRe();
                let m;
                while ((m = re.exec(String(txt || ''))) !== null) {
                    const nu = normUrl(m[2]);
                    if (nu) set.add(nu);
                }
            };
            const urlSet = new Set();
            idoc.querySelectorAll('img[src]').forEach(img => {
                const nu = normUrl(img.getAttribute('src'));
                if (nu) urlSet.add(nu);
            });
            idoc.querySelectorAll('[style]').forEach(el => collectUrls(el.getAttribute('style'), urlSet));
            idoc.querySelectorAll('style').forEach(st => collectUrls(st.textContent, urlSet));

            const urlCache = new Map();
            let keptOnline = 0;
            const blobToDataUrl = (blob) => new Promise((resolve, reject) => {
                const fr = new FileReader();
                fr.onload = () => resolve(fr.result);
                fr.onerror = () => reject(fr.error || new Error('read failed'));
                fr.readAsDataURL(blob);
            });
            const urlList = Array.from(urlSet);
            let cursor = 0;
            const workers = Array.from({ length: Math.min(4, urlList.length) }, async () => {
                while (cursor < urlList.length) {
                    const u = urlList[cursor++];
                    const ac = typeof AbortController === 'function' ? new AbortController() : null;
                    const timer = setTimeout(() => ac?.abort(), 8000);
                    try {
                        const res = await fetch(u, { mode: 'cors', credentials: 'omit', signal: ac?.signal });
                        if (!res.ok) throw new Error('HTTP ' + res.status);
                        const blob = await res.blob();
                        if (!blob || !blob.size) throw new Error('empty');
                        if (blob.type && !/^image\//i.test(blob.type) && !/\.(jpg|jpeg|png|gif|webp|apng|avif|svg)(\?|$)/i.test(u)) {
                            throw new Error('not image');
                        }
                        if (blob.size > 10 * 1024 * 1024) {
                            keptOnline++;
                            urlCache.set(u, null);
                            continue;
                        }
                        urlCache.set(u, await blobToDataUrl(blob));
                    } catch (e) {
                        keptOnline++;
                        urlCache.set(u, null);
                    } finally {
                        clearTimeout(timer);
                    }
                }
            });
            if (urlList.length > 0) await Promise.all(workers);

            const replaceCssUrls = (cssTxt) => String(cssTxt || '').replace(makeCssUrlRe(), (full, q, rawU) => {
                const nu = normUrl(rawU);
                const dataUrl = nu ? urlCache.get(nu) : null;
                return dataUrl ? `url('${dataUrl}')` : full;
            });
            idoc.querySelectorAll('[style]').forEach(el => {
                const oldSt = el.getAttribute('style');
                const newSt = replaceCssUrls(oldSt);
                if (newSt !== oldSt) el.setAttribute('style', newSt);
            });
            idoc.querySelectorAll('style').forEach(st => {
                const oldTxt = st.textContent;
                const newTxt = replaceCssUrls(oldTxt);
                if (newTxt !== oldTxt) st.textContent = newTxt;
            });
            idoc.querySelectorAll('img[src]').forEach(img => {
                const nu = normUrl(img.getAttribute('src'));
                if (!nu) return;
                const dataUrl = urlCache.get(nu);
                if (dataUrl) {
                    img.setAttribute('src', dataUrl);
                    img.removeAttribute('srcset');
                } else {
                    img.setAttribute('referrerpolicy', 'no-referrer');
                }
            });

            const allImgs = Array.from(idoc.querySelectorAll('img'));
            if (allImgs.length > 0) {
                await Promise.all(allImgs.map(img => new Promise(resolve => {
                    if (img.complete) return resolve();
                    const t = setTimeout(resolve, 1500);
                    const done = () => { clearTimeout(t); resolve(); };
                    img.addEventListener('load', done, { once: true });
                    img.addEventListener('error', done, { once: true });
                })));
            }

            // 展开滚动容器、修正透明度与固定背景
            const keepBoxTags = new Set(['IMG', 'SVG', 'PATH', 'CIRCLE', 'RECT', 'LINE', 'POLYLINE', 'POLYGON', 'HR', 'BR']);
            targetBody.querySelectorAll('*').forEach(el => {
                try {
                    const cs = iwin.getComputedStyle(el);
                    if (parseFloat(cs.opacity) < 0.96 && (el.innerText?.trim().length > 0 || el.querySelector('img') || el.tagName === 'IMG')) el.style.setProperty('opacity', '1', 'important');
                    if (cs.backgroundColor === 'rgba(255, 255, 255, 0.7)' || cs.backgroundColor === 'rgba(255, 255, 255, 0.75)' || cs.backgroundColor === 'rgba(255, 255, 255, 0.8)') el.style.setProperty('background-color', 'rgba(255, 255, 255, 0.94)', 'important');
                    if (cs.backgroundAttachment === 'fixed') el.style.setProperty('background-attachment', 'scroll', 'important');
                    if (!keepBoxTags.has(el.tagName) && (el.children.length > 0 || (el.textContent || '').trim().length > 0 || el.scrollHeight > el.clientHeight + 2)) {
                        el.style.setProperty('height', 'auto', 'important'); el.style.setProperty('min-height', '0', 'important'); el.style.setProperty('max-height', 'none', 'important');
                        el.style.setProperty('aspect-ratio', 'auto', 'important'); el.style.setProperty('overflow', 'visible', 'important'); el.style.setProperty('overflow-y', 'visible', 'important');
                        el.style.setProperty('clip-path', 'none', 'important'); el.style.setProperty('contain', 'none', 'important');
                    }
                } catch (e) {}
            });
            await new Promise(r => setTimeout(r, 200));

            let maxBottom = Math.max(targetBody.scrollHeight, idoc.documentElement?.scrollHeight || 0);
            targetBody.querySelectorAll('*').forEach(el => {
                const r = el.getBoundingClientRect();
                if (r.width > 0 && r.height > 0 && r.bottom > maxBottom) maxBottom = Math.ceil(r.bottom);
            });
            const fullH = Math.max(maxBottom + 32, 300);
            ifr.style.height = fullH + 'px';
            await new Promise(r => setTimeout(r, 160));

            // 仅在长聊天时把 cover / no-repeat 背景改为纵向平铺，短聊天维持原样
            if (fullH > 1600) {
                [idoc.documentElement, targetBody, ...targetBody.querySelectorAll('*')].forEach(el => {
                    if (!el) return;
                    try {
                        const cs = iwin.getComputedStyle(el);
                        if (cs.backgroundImage && cs.backgroundImage.includes('url(')) {
                            const r = el.getBoundingClientRect();
                            if (r.height > 1200 || el === targetBody) {
                                el.style.setProperty('background-attachment', 'scroll', 'important');
                                if (cs.backgroundSize === 'cover' || cs.backgroundRepeat === 'no-repeat' || cs.backgroundRepeat === 'no-repeat no-repeat') {
                                    el.style.setProperty('background-size', '100% auto', 'important');
                                    el.style.setProperty('background-repeat', 'repeat-y', 'important');
                                    el.style.setProperty('background-position', 'top center', 'important');
                                }
                            }
                        }
                    } catch (e) {}
                });
                await new Promise(r => setTimeout(r, 80));
            }

            // 尽量保持 2 倍高清（宽 780px），最高放宽到 30000px；浏览器撑不住时自动降一档到 16000px
            const SLICE_H = 2000;
            const capsToTry = [30000, 16000];
            let blob = null, dataUrl = '', outW = 0, outH = 0;

            for (const maxH of capsToTry) {
                const safeScale = fullH * 2 <= maxH ? 2 : Math.max(1, Math.min(2, maxH / fullH));
                const tryW = Math.round(390 * safeScale);
                const tryH = Math.round(fullH * safeScale);
                let outCanvas = null;
                try {
                    outCanvas = document.createElement('canvas');
                    outCanvas.width = tryW;
                    outCanvas.height = tryH;
                    const outCtx = outCanvas.getContext('2d');
                    if (!outCtx) throw new Error('no 2d context');
                    outCtx.fillStyle = '#14161e';
                    outCtx.fillRect(0, 0, tryW, tryH);

                    if (fullH <= 2600) {
                        const single = await window.html2canvas(targetBody, {
                            useCORS: true, allowTaint: false, backgroundColor: '#14161e',
                            scale: safeScale, width: 390, height: fullH, windowWidth: 390, windowHeight: fullH, scrollX: 0, scrollY: 0
                        });
                        outCtx.drawImage(single, 0, 0, tryW, tryH);
                        single.width = 0; single.height = 0;
                    } else {
                        const totalSlices = Math.ceil(fullH / SLICE_H);
                        for (let idx = 0; idx < totalSlices; idx++) {
                            const sliceY = idx * SLICE_H;
                            const curH = Math.min(SLICE_H, fullH - sliceY);
                            showToast(`正在生成高清长截屏 (${idx + 1}/${totalSlices})…`);
                            const chunk = await window.html2canvas(targetBody, {
                                useCORS: true, allowTaint: false, backgroundColor: '#14161e',
                                scale: safeScale, x: 0, y: sliceY, width: 390, height: curH,
                                windowWidth: 390, windowHeight: fullH, scrollX: 0, scrollY: 0
                            });
                            const destY = Math.round(sliceY * safeScale);
                            const destH = Math.max(1, Math.min(tryH - destY, Math.round((sliceY + curH) * safeScale) - destY));
                            outCtx.drawImage(chunk, 0, destY, tryW, destH);
                            chunk.width = 0; chunk.height = 0;
                        }
                    }

                    const tryBlob = await new Promise(resolve => {
                        try { outCanvas.toBlob(resolve, 'image/png'); } catch (e) { resolve(null); }
                    });
                    if (tryBlob && tryBlob.size > 0) {
                        blob = tryBlob;
                        outW = tryW; outH = tryH;
                        break;
                    }
                    let tryUrl = '';
                    try { tryUrl = outCanvas.toDataURL('image/png'); } catch (e) {}
                    if (tryUrl && tryUrl.length > 100) {
                        dataUrl = tryUrl;
                        outW = tryW; outH = tryH;
                        break;
                    }
                } catch (capErr) {
                    console.warn(`[折纸集] maxH=${maxH} 导出失败，尝试降档:`, capErr);
                } finally {
                    if (outCanvas) { outCanvas.width = 0; outCanvas.height = 0; }
                }
            }

            const dlUrl = blob ? URL.createObjectURL(blob) : dataUrl;
            const prevSrc = dlUrl;
            if (!prevSrc) throw new Error('export empty');
            const szTxt = blob ? `${(blob.size / (1024 * 1024)).toFixed(1)} MB` : '';

            const modal = document.getElementById('st-feb-diy');
            if (modal) {
                modal.innerHTML = `<div class="diy-box"><div class="diy-hd"><button class="feb-btn" id="diy-back" style="font-size:12px;padding:5px 10px;">← 返回</button><span>小手机高清长截屏</span><button class="feb-btn danger" id="diy-close" style="font-size:12px;padding:5px 10px;">× 关闭</button></div><div class="diy-preview-wrap" style="flex:1 1 auto!important;height:auto!important;"><img src="${prevSrc}" alt="小手机聊天长截屏" /><div class="diy-tip">分辨率 ${outW}×${outH}px${szTxt ? ` · ${szTxt}` : ''}，上下滑动查看，长按或点下方下载</div></div><div class="diy-ft"><button class="feb-btn" id="diy-close-b" style="padding:6px 12px;">← 返回</button><button class="feb-btn on" id="diy-download" style="padding:6px 14px;">下载高清 PNG</button></div></div>`;
                const closeDiy = () => {
                    modal.classList.remove('open');
                    if (blob && dlUrl) setTimeout(() => URL.revokeObjectURL(dlUrl), 15000);
                };
                modal.querySelector('#diy-back').onclick = closeDiy; modal.querySelector('#diy-close').onclick = closeDiy; modal.querySelector('#diy-close-b').onclick = closeDiy;
                modal.querySelector('#diy-download').onclick = () => {
                    const a = document.createElement('a');
                    a.href = dlUrl;
                    a.download = `phone-longshot-${Date.now()}.png`;
                    document.body.appendChild(a);
                    a.click();
                    setTimeout(() => a.remove(), 500);
                };
                modal.classList.add('open');
            }
            const infoStr = `${outW}×${outH}px${szTxt ? ` · ${szTxt}` : ''}`;
            if (keptOnline > 0) showToast(`长截屏已生成（${infoStr}，${keptOnline}张外链受限）`);
            else showToast(`长截屏已生成（${infoStr}）`);
        } catch (err) {
            console.error('[折纸集] 长截屏失败:', err);
            showToast('长截屏导出受限，可试试旁边的「存网页」');
        } finally {
            ifr.remove();
        }
    }
// === 第6段结束 ===
// === 第7段开始 ===
    const wpImgCache = {};
    function loadCorsImage(src) {
        if (!src) return Promise.resolve(null);
        if (wpImgCache[src]) return Promise.resolve(wpImgCache[src]);
        return new Promise((resolve) => {
            const img = new Image();
            if (!src.startsWith('data:')) img.crossOrigin = 'anonymous';
            img.onload = () => { wpImgCache[src] = img; resolve(img); };
            img.onerror = () => resolve(null);
            img.src = src;
        });
    }

    function sampleImageBottomColor(img) {
        try {
            const sw = Math.min(64, img.width || 1);
            const sh = Math.min(12, img.height || 1);
            const c = document.createElement('canvas');
            c.width = sw; c.height = sh;
            const g = c.getContext('2d');
            g.drawImage(img, 0, Math.max(0, (img.height || sh) - sh), img.width || sw, sh, 0, 0, sw, sh);
            const data = g.getImageData(0, 0, sw, sh).data;
            const rs = [], gs = [], bs = [];
            for (let i = 0; i < data.length; i += 4) {
                if (data[i + 3] > 20) { rs.push(data[i]); gs.push(data[i + 1]); bs.push(data[i + 2]); }
            }
            if (rs.length === 0) return null;
            rs.sort((a, b) => a - b); gs.sort((a, b) => a - b); bs.sort((a, b) => a - b);
            const mid = Math.floor(rs.length / 2);
            return `rgb(${rs[mid]},${gs[mid]},${bs[mid]})`;
        } catch (e) {
            return null;
        }
    }

    function createFeatheredWp(img, w, h, fadeTop, fadeBottom) {
        const c = document.createElement('canvas');
        c.width = Math.max(1, Math.round(w));
        c.height = Math.max(1, Math.round(h));
        const g = c.getContext('2d');
        g.drawImage(img, 0, 0, c.width, c.height);
        g.globalCompositeOperation = 'destination-in';
        const grad = g.createLinearGradient(0, 0, 0, c.height);
        const topRatio = fadeTop ? 0.28 : 0;
        const botRatio = fadeBottom ? 0.28 : 0;
        grad.addColorStop(0, fadeTop ? 'rgba(0,0,0,0)' : 'rgba(0,0,0,1)');
        if (topRatio > 0) grad.addColorStop(topRatio, 'rgba(0,0,0,1)');
        if (botRatio > 0) grad.addColorStop(1 - botRatio, 'rgba(0,0,0,1)');
        grad.addColorStop(1, fadeBottom ? 'rgba(0,0,0,0)' : 'rgba(0,0,0,1)');
        g.fillStyle = grad;
        g.fillRect(0, 0, c.width, c.height);
        g.globalCompositeOperation = 'source-over';
        return c;
    }

    async function drawMemoryPaperImage(item, styleCfg, skipExternal = false) {
        const theme = PAPER_THEMES[styleCfg.theme] || PAPER_THEMES.cream;
        const bgColor = styleCfg.theme === 'custom' ? styleCfg.customBg : theme.bg;
        const edgeColor = styleCfg.theme === 'custom' ? 'rgba(0,0,0,0.16)' : theme.edge;
        const inkColor = styleCfg.theme === 'custom' ? styleCfg.customInk : theme.ink;
        const accentColor = styleCfg.theme === 'custom' ? styleCfg.customInk : theme.accent;
        const lineColor = styleCfg.theme === 'custom' ? 'rgba(128,128,128,0.18)' : theme.line;

        const logicalW = 360, padX = 28, padTop = 32, padBottom = 32, contentW = logicalW - padX * 2;
        const fontSize = Number(styleCfg.fontSize) || 16, lineHeight = Math.round(fontSize * 1.72);
        const paraGap = styleCfg.paraSpacing === 'cozy' ? Math.round(lineHeight * 0.35) : 0;
        const fontFamily = styleCfg.font === 'sans' ? '"PingFang SC","Microsoft YaHei",sans-serif' : '"Songti SC","Noto Serif SC","SimSun",Georgia,serif';

        const mCtx = document.createElement('canvas').getContext('2d');
        mCtx.font = `${fontSize}px ${fontFamily}`;
        const rawParas = String(item.content || '').split(/\r?\n/).map(p => p.trim()).filter(Boolean);
        const wrappedLines = [];
        rawParas.forEach((pText) => {
            let curLine = '';
            for (let i = 0; i < pText.length; i++) {
                const ch = pText[i], testLine = curLine + ch;
                if (mCtx.measureText(testLine).width > contentW && curLine.length > 0) {
                    if (NO_LINE_START.has(ch)) curLine += ch;
                    else { wrappedLines.push({ text: curLine, isParaEnd: false }); curLine = ch; }
                } else curLine = testLine;
            }
            if (curLine) wrappedLines.push({ text: curLine, isParaEnd: true });
            else if (wrappedLines.length > 0) wrappedLines[wrappedLines.length - 1].isParaEnd = true;
        });

        const titleText = (item.label?.trim() || item.author || '').trim();
        const hasHeader = styleCfg.showAuthor && titleText.length > 0, headerH = hasHeader ? 42 : 8;
        const dateStr = item.editTime || getNow(), hasFooter = styleCfg.showDate, footerH = hasFooter ? 36 : 10;
        const totalParaGaps = wrappedLines.reduce((acc, l, idx) => acc + (l.isParaEnd && idx < wrappedLines.length - 1 ? paraGap : 0), 0);
        const bodyH = Math.max(lineHeight * 2, wrappedLines.length * lineHeight + totalParaGaps);
        const logicalH = padTop + headerH + bodyH + footerH + padBottom;

        const dpr = 2.5, canvas = document.createElement('canvas');
        canvas.width = Math.round(logicalW * dpr); canvas.height = Math.round(logicalH * dpr);
        const ctx = canvas.getContext('2d'); ctx.scale(dpr, dpr);

        ctx.fillStyle = bgColor; ctx.fillRect(0, 0, logicalW, logicalH);

        if (!skipExternal && styleCfg.wallpaperUrl) {
            const wpImg = await loadCorsImage(getImgSrc(styleCfg.wallpaperUrl));
            if (wpImg) {
                const wpAlpha = Math.min(0.85, Math.max(0.15, (Number(styleCfg.wallpaperOpacity) || 45) / 100));
                const wpMode = styleCfg.wallpaperMode || 'repeat';
                const scale = logicalW / wpImg.width, drawH = Math.max(40, wpImg.height * scale);

                const wpLayer = document.createElement('canvas');
                wpLayer.width = canvas.width; wpLayer.height = canvas.height;
                const wCtx = wpLayer.getContext('2d'); wCtx.scale(dpr, dpr);

                const drawMirroredTile = (targetCtx, wy, flip) => {
                    const th = drawH + 0.6;
                    if (!flip) {
                        targetCtx.drawImage(wpImg, 0, wy, logicalW, th);
                    } else {
                        targetCtx.save();
                        targetCtx.translate(0, wy + th);
                        targetCtx.scale(1, -1);
                        targetCtx.drawImage(wpImg, 0, 0, logicalW, th);
                        targetCtx.restore();
                    }
                };

                if (wpMode === 'mirror') {
                    let idx = 0;
                    for (let wy = 0; wy < logicalH; wy += drawH) {
                        drawMirroredTile(wCtx, wy, idx % 2 === 1);
                        idx++;
                    }
                } else if (wpMode === 'header_footer') {
                    if (logicalH <= drawH) {
                        wCtx.drawImage(wpImg, 0, 0, logicalW, drawH);
                    } else {
                        const edgeCol = sampleImageBottomColor(wpImg);
                        if (edgeCol) { wCtx.fillStyle = edgeCol; wCtx.fillRect(0, 0, logicalW, logicalH); }
                        const topSoft = createFeatheredWp(wpImg, logicalW * dpr, drawH * dpr, false, true);
                        wCtx.drawImage(topSoft, 0, 0, logicalW, drawH);
                        wCtx.save();
                        wCtx.translate(0, logicalH);
                        wCtx.scale(1, -1);
                        wCtx.drawImage(topSoft, 0, 0, logicalW, drawH);
                        wCtx.restore();
                    }
                } else if (wpMode === 'watermark_ext') {
                    if (logicalH <= drawH) {
                        wCtx.drawImage(wpImg, 0, 0, logicalW, drawH);
                    } else {
                        const edgeCol = sampleImageBottomColor(wpImg);
                        if (edgeCol) { wCtx.fillStyle = edgeCol; wCtx.fillRect(0, 0, logicalW, logicalH); }
                        wCtx.save();
                        wCtx.globalAlpha = 0.16;
                        let idx = 1;
                        for (let wy = drawH * 0.72; wy < logicalH; wy += drawH) {
                            drawMirroredTile(wCtx, wy, idx % 2 === 1);
                            idx++;
                        }
                        wCtx.restore();
                        const topSoft = createFeatheredWp(wpImg, logicalW * dpr, drawH * dpr, false, true);
                        wCtx.drawImage(topSoft, 0, 0, logicalW, drawH);
                    }
                } else {
                    for (let wy = 0; wy < logicalH; wy += drawH) wCtx.drawImage(wpImg, 0, wy, logicalW, drawH + 0.5);
                }

                ctx.save();
                ctx.globalAlpha = wpAlpha;
                ctx.drawImage(wpLayer, 0, 0, logicalW, logicalH);
                ctx.restore();
            }
        }

        const topG = ctx.createLinearGradient(0, 0, 0, 26); topG.addColorStop(0, edgeColor); topG.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.globalAlpha = 0.34; ctx.fillStyle = topG; ctx.fillRect(0, 0, logicalW, 26);
        const botG = ctx.createLinearGradient(0, logicalH - 28, 0, logicalH); botG.addColorStop(0, 'rgba(0,0,0,0)'); botG.addColorStop(1, edgeColor);
        ctx.fillStyle = botG; ctx.fillRect(0, logicalH - 28, logicalW, 28);
        const lftG = ctx.createLinearGradient(0, 0, 22, 0); lftG.addColorStop(0, edgeColor); lftG.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.fillStyle = lftG; ctx.fillRect(0, 0, 22, logicalH);
        const rgtG = ctx.createLinearGradient(logicalW - 22, 0, logicalW, 0); rgtG.addColorStop(0, 'rgba(0,0,0,0)'); rgtG.addColorStop(1, edgeColor);
        ctx.fillStyle = rgtG; ctx.fillRect(logicalW - 22, 0, 22, logicalH);
        ctx.globalAlpha = 1;

        const count = Math.min(1500, Math.round(logicalH * 1.1));
        for (let i = 0; i < count; i++) {
            const nx = ((Math.sin(i * 12.9898) * 43758.5453) % 1 + 1) % 1 * logicalW;
            const ny = ((Math.sin(i * 78.233) * 29413.123) % 1 + 1) % 1 * logicalH;
            ctx.fillStyle = i % 2 === 0 ? 'rgba(255,255,255,0.08)' : 'rgba(60,40,20,0.04)';
            ctx.fillRect(nx, ny, 1.1, 1.1);
            if (i % 8 === 0) {
                const ang = (i * 1.7) % 6.28;
                ctx.strokeStyle = i % 16 === 0 ? 'rgba(255,255,255,0.09)' : 'rgba(70,50,30,0.045)';
                ctx.lineWidth = 0.6; ctx.beginPath(); ctx.moveTo(nx, ny); ctx.lineTo(nx + Math.cos(ang) * 5.5, ny + Math.sin(ang) * 5.5); ctx.stroke();
            }
        }

        ctx.strokeStyle = accentColor;
        if (styleCfg.border === 'double') {
            ctx.globalAlpha = 0.45; ctx.lineWidth = 1.2; ctx.strokeRect(12, 12, logicalW - 24, logicalH - 24);
            ctx.lineWidth = 0.7; ctx.strokeRect(16, 16, logicalW - 32, logicalH - 32); ctx.globalAlpha = 1;
        } else if (styleCfg.border === 'dashed') {
            ctx.save(); ctx.globalAlpha = 0.5; ctx.setLineDash([4, 4]); ctx.lineWidth = 1.1; ctx.strokeRect(14, 14, logicalW - 28, logicalH - 28); ctx.restore();
        } else if (styleCfg.border === 'minimal') {
            ctx.globalAlpha = 0.35; ctx.lineWidth = 1; ctx.strokeRect(14, 14, logicalW - 28, logicalH - 28); ctx.globalAlpha = 1;
        }

        let curY = padTop;
        if (hasHeader) {
            ctx.fillStyle = accentColor; ctx.font = `bold ${Math.max(13, fontSize - 1)}px ${fontFamily}`; ctx.textBaseline = 'top';
            ctx.fillText(`「 ${titleText} 」`, padX, curY);
            ctx.strokeStyle = accentColor; ctx.globalAlpha = 0.3; ctx.lineWidth = 0.8;
            ctx.beginPath(); ctx.moveTo(padX, curY + 26); ctx.lineTo(logicalW - padX, curY + 26); ctx.stroke();
            ctx.globalAlpha = 1; curY += headerH;
        }

        ctx.font = `${fontSize}px ${fontFamily}`; ctx.textBaseline = 'top';
        wrappedLines.forEach((lineObj, idx) => {
            if (styleCfg.texture === 'lines') {
                ctx.strokeStyle = lineColor; ctx.lineWidth = 0.8;
                ctx.beginPath(); ctx.moveTo(padX, curY + lineHeight - 4); ctx.lineTo(logicalW - padX, curY + lineHeight - 4); ctx.stroke();
            }
            if (lineObj.text) { ctx.fillStyle = inkColor; ctx.fillText(lineObj.text, padX, curY + 2); }
            curY += lineHeight + (lineObj.isParaEnd && idx < wrappedLines.length - 1 ? paraGap : 0);
        });

        if (hasFooter) {
            curY += 12; ctx.fillStyle = accentColor; ctx.globalAlpha = 0.8; ctx.font = `11px ${fontFamily}`; ctx.textAlign = 'right';
            ctx.fillText(`—— ${dateStr}`, logicalW - padX, curY); ctx.textAlign = 'left'; ctx.globalAlpha = 1;
        }
        try { return canvas.toDataURL('image/png'); }
        catch (err) {
            if (!skipExternal) { showToast('外链壁纸跨域受限，已改用纯底纹'); return drawMemoryPaperImage(item, styleCfg, true); }
            return '';
        }
    }
// === 第7段结束 ===
// === 第8段开始 ===
    const ICON_HTML_FILE = (sz = 12) => svgIcon(`<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><path d="M12 18v-6"/><polyline points="9 15 12 18 15 15"/>`, sz);
    const ICON_EYE_OFF = (sz = 13) => svgIcon(`<path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94"/><path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19"/><path d="M14.12 14.12a3 3 0 1 1-4.24-4.24"/><line x1="1" y1="1" x2="23" y2="23"/>`, sz);

    function openDiyModal(item) {
        const modal = document.getElementById('st-feb-diy');
        if (!modal || !item) return;
        if (!s.paperStyle) s.paperStyle = Object.assign({}, DEFAULT_PAPER_STYLE);
        if (!Array.isArray(s.paperStyle.savedWallpapers)) s.paperStyle.savedWallpapers = [];
        let draft = Object.assign({ wallpaperUrl: '', wallpaperOpacity: 45, wallpaperMode: 'repeat' }, s.paperStyle);
        if (!draft.wallpaperMode) draft.wallpaperMode = 'repeat';
        if (draft.texture !== 'lines' && draft.texture !== 'plain') draft.texture = 'plain';
        let wpOpTimer = null, isRendering = false, pendingRender = false;

        const rememberWallpaper = (rawUrl) => {
            const u = String(rawUrl || '').trim();
            if (!u) return;
            s.paperStyle.savedWallpapers = [u, ...s.paperStyle.savedWallpapers.filter(x => x !== u)].slice(0, 10);
            save();
        };
        if (draft.wallpaperUrl) rememberWallpaper(draft.wallpaperUrl);

        const syncWpSliderUi = () => {
            const wpOpRow = modal.querySelector('#diy-wp-op-row');
            const wpModeRow = modal.querySelector('#diy-wp-mode-row');
            const wpSlider = modal.querySelector('#diy-wp-op');
            const wpVal = modal.querySelector('#diy-wp-op-val');
            const hasWp = Boolean(draft.wallpaperUrl);
            if (wpOpRow) wpOpRow.style.display = hasWp ? 'flex' : 'none';
            if (wpModeRow) wpModeRow.style.display = hasWp ? 'flex' : 'none';
            if (wpSlider && wpVal) {
                const v = Number(draft.wallpaperOpacity) || 45;
                wpSlider.value = v;
                wpVal.textContent = `${v}%`;
                const pct = Math.round(((v - 15) / (85 - 15)) * 100);
                wpSlider.style.background = `linear-gradient(90deg, #ffd166 ${pct}%, rgba(255,255,255,.16) ${pct}%)`;
            }
        };

        const renderSavedWallpapers = () => {
            const row = modal.querySelector('#diy-wp-saved-row');
            const listEl = modal.querySelector('#diy-wp-saved-list');
            if (!row || !listEl) return;
            const list = s.paperStyle.savedWallpapers || [];
            if (list.length === 0) { row.style.display = 'none'; listEl.innerHTML = ''; return; }
            row.style.display = 'flex';
            listEl.innerHTML = list.map((u, idx) => {
                const cleanPart = u.startsWith('data:') ? '' : u.split('?')[0].split('/').pop();
                const label = (cleanPart && cleanPart.length <= 16) ? cleanPart : `壁纸${idx + 1}`;
                const isOn = draft.wallpaperUrl === u;
                return `<span class="diy-pill ${isOn ? 'on' : ''}" data-wppick="${esc(u)}" style="display:inline-flex;align-items:center;gap:6px;padding:4px 8px;"><span>${esc(label)}</span><span data-wpdel="${esc(u)}" data-wplbl="${esc(label)}" style="opacity:.75;font-size:12px;line-height:1;margin-left:2px;padding:1px 4px;border-radius:4px;background:rgba(255,255,255,.1);">×</span></span>`;
            }).join('');
            listEl.querySelectorAll('[data-wppick]').forEach(chip => {
                chip.onclick = e => {
                    if (e.target.closest('[data-wpdel]')) return;
                    const picked = chip.dataset.wppick || '';
                    const inp = modal.querySelector('#diy-wp-url');
                    if (inp) inp.value = picked;
                    draft.wallpaperUrl = picked;
                    refreshDiy();
                };
            });
            listEl.querySelectorAll('[data-wpdel]').forEach(delBtn => {
                delBtn.onclick = e => {
                    e.stopPropagation();
                    const target = delBtn.dataset.wpdel;
                    const lbl = delBtn.dataset.wplbl || '该壁纸';
                    if (!confirm(`确定要从常用壁纸中删除「${lbl}」吗？`)) return;
                    s.paperStyle.savedWallpapers = s.paperStyle.savedWallpapers.filter(x => x !== target);
                    save();
                    renderSavedWallpapers();
                    showToast('已删除常用壁纸');
                };
            });
        };

        const renderDiyCanvas = async () => {
            if (isRendering) { pendingRender = true; return; }
            isRendering = true;
            try {
                const imgEl = modal.querySelector('#diy-out-img');
                if (imgEl) imgEl.src = await drawMemoryPaperImage(item, draft);
            } finally {
                isRendering = false;
                if (pendingRender) { pendingRender = false; renderDiyCanvas(); }
            }
        };

        const refreshDiy = async () => {
            modal.querySelectorAll('[data-theme]').forEach(el => el.classList.toggle('on', el.dataset.theme === draft.theme));
            modal.querySelectorAll('[data-tex]').forEach(el => el.classList.toggle('on', el.dataset.tex === draft.texture));
            modal.querySelectorAll('[data-wpmode]').forEach(el => el.classList.toggle('on', el.dataset.wpmode === (draft.wallpaperMode || 'repeat')));
            modal.querySelectorAll('[data-bdr]').forEach(el => el.classList.toggle('on', el.dataset.bdr === draft.border));
            modal.querySelectorAll('[data-fnt]').forEach(el => el.classList.toggle('on', el.dataset.fnt === draft.font));
            modal.querySelectorAll('[data-fsz]').forEach(el => el.classList.toggle('on', Number(el.dataset.fsz) === Number(draft.fontSize)));
            modal.querySelectorAll('[data-psp]').forEach(el => el.classList.toggle('on', el.dataset.psp === (draft.paraSpacing || 'tight')));
            const customRow = modal.querySelector('#diy-custom-colors');
            if (customRow) customRow.style.display = draft.theme === 'custom' ? 'flex' : 'none';
            syncWpSliderUi();
            renderSavedWallpapers();
            await renderDiyCanvas();
        };

        const themePills = Object.entries(PAPER_THEMES).map(([k, v]) => `<button class="diy-pill" data-theme="${k}">${v.name}</button>`).join('');
        modal.innerHTML = `<div class="diy-box"><div class="diy-hd"><button class="feb-btn" id="diy-back" style="font-size:12px;padding:5px 10px;">← 返回</button><span>纸张美图 DIY</span><button class="feb-btn danger" id="diy-close" style="font-size:12px;padding:5px 10px;">× 关闭</button></div><div class="diy-preview-wrap"><img id="diy-out-img" alt="回忆卡片预览" /><div class="diy-tip">上下滑动查看全图，长按图片也可直接存相册</div></div><div class="diy-controls"><div class="diy-row"><span class="diy-row-lbl">底纸</span><div class="diy-pills"><button class="diy-pill" data-tex="lines">信纸横线</button><button class="diy-pill" data-tex="plain">纯净留白</button></div></div><div class="diy-row"><span class="diy-row-lbl">自选壁纸</span><div style="flex:1;display:flex;gap:4px;min-width:0;"><input class="inp" id="diy-wp-url" style="flex:1;min-width:0;padding:5px 7px;font-size:12px;" placeholder="粘贴壁纸图链" value="${esc(draft.wallpaperUrl || '')}"><button class="diy-pill on" id="diy-wp-ok" style="flex-shrink:0;padding:5px 8px;">确定</button><button class="diy-pill" id="diy-wp-clr" style="flex-shrink:0;padding:5px 8px;">清空</button></div></div><div class="diy-row" id="diy-wp-saved-row" style="display:none;"><span class="diy-row-lbl">常用壁纸</span><div class="diy-pills" id="diy-wp-saved-list"></div></div><div class="diy-row" id="diy-wp-op-row" style="display:none;"><span class="diy-row-lbl">壁纸浓淡</span><div class="skin-slider-wrap" style="flex:1;padding:0;"><input type="range" class="feb-range" id="diy-wp-op" style="touch-action:pan-y;" min="15" max="85" value="${Number(draft.wallpaperOpacity) || 45}"><span class="skin-size-val" id="diy-wp-op-val">${Number(draft.wallpaperOpacity) || 45}%</span></div></div><div class="diy-row" id="diy-wp-mode-row" style="display:none;"><span class="diy-row-lbl">壁纸铺法</span><div class="diy-pills"><button class="diy-pill" data-wpmode="repeat">重复平铺</button><button class="diy-pill" data-wpmode="mirror">上下镜像</button><button class="diy-pill" data-wpmode="header_footer">首尾呼应</button><button class="diy-pill" data-wpmode="watermark_ext">延伸暗纹</button></div></div><div class="diy-row"><span class="diy-row-lbl">段落排版</span><div class="diy-pills"><button class="diy-pill" data-psp="tight">紧凑连贯</button><button class="diy-pill" data-psp="cozy">微距分段</button></div></div><div class="diy-row"><span class="diy-row-lbl">纸张底色</span><div class="diy-pills">${themePills}</div></div><div class="diy-row" id="diy-custom-colors" style="display:none;"><span class="diy-row-lbl">自选颜色</span><div style="display:flex;gap:12px;align-items:center;"><label>纸色 <input type="color" id="diy-c-bg" value="${esc(draft.customBg)}"></label><label>字色 <input type="color" id="diy-c-ink" value="${esc(draft.customInk)}"></label></div></div><div class="diy-row"><span class="diy-row-lbl">边框样式</span><div class="diy-pills"><button class="diy-pill" data-bdr="double">双线书摘</button><button class="diy-pill" data-bdr="minimal">极简单线</button><button class="diy-pill" data-bdr="dashed">手账虚线</button><button class="diy-pill" data-bdr="none">无边框</button></div></div><div class="diy-row"><span class="diy-row-lbl">字体字号</span><div class="diy-pills"><button class="diy-pill" data-fnt="serif">文艺衬线</button><button class="diy-pill" data-fnt="sans">现代无衬线</button><button class="diy-pill" data-fsz="14">小</button><button class="diy-pill" data-fsz="16">中</button><button class="diy-pill" data-fsz="18">大</button></div></div><div class="diy-row"><span class="diy-row-lbl">署名落款</span><div style="display:flex;gap:14px;align-items:center;"><label style="cursor:pointer;"><input type="checkbox" id="diy-chk-author" ${draft.showAuthor ? 'checked' : ''}> 显示角色名</label><label style="cursor:pointer;"><input type="checkbox" id="diy-chk-date" ${draft.showDate ? 'checked' : ''}> 显示日期</label></div></div></div><div class="diy-ft"><button class="feb-btn" id="diy-close-b" style="padding:6px 12px;">← 返回</button><button class="feb-btn" id="diy-save-preset" style="padding:6px 12px;">存样式</button><button class="feb-btn on" id="diy-download" style="padding:6px 14px;">下载 PNG</button></div></div>`;

        const closeDiy = () => { if (wpOpTimer) clearTimeout(wpOpTimer); modal.classList.remove('open'); };
        modal.querySelector('#diy-back').onclick = closeDiy; modal.querySelector('#diy-close').onclick = closeDiy; modal.querySelector('#diy-close-b').onclick = closeDiy;
        const wpInp = modal.querySelector('#diy-wp-url');
        const applyWallpaperInput = () => {
            const val = wpInp.value.trim();
            draft.wallpaperUrl = val;
            if (val) rememberWallpaper(val);
            refreshDiy();
        };
        wpInp.onchange = applyWallpaperInput;
        wpInp.onkeydown = e => { if (e.key === 'Enter') { e.preventDefault(); applyWallpaperInput(); } };
        modal.querySelector('#diy-wp-ok').onclick = applyWallpaperInput;
        modal.querySelector('#diy-wp-clr').onclick = () => {
            const prev = (wpInp.value || draft.wallpaperUrl || '').trim();
            if (prev) rememberWallpaper(prev);
            wpInp.value = '';
            draft.wallpaperUrl = '';
            refreshDiy();
        };
        const wpSliderEl = modal.querySelector('#diy-wp-op');
        const flushWpRender = () => {
            draft.wallpaperOpacity = Number(wpSliderEl.value);
            syncWpSliderUi();
            if (wpOpTimer) { clearTimeout(wpOpTimer); wpOpTimer = null; }
            renderDiyCanvas();
        };
        wpSliderEl.oninput = e => {
            draft.wallpaperOpacity = Number(e.target.value);
            syncWpSliderUi();
            if (wpOpTimer) clearTimeout(wpOpTimer);
            wpOpTimer = setTimeout(() => { wpOpTimer = null; renderDiyCanvas(); }, 200);
        };
        wpSliderEl.onchange = flushWpRender;
        wpSliderEl.addEventListener('pointerup', flushWpRender);
        wpSliderEl.addEventListener('touchend', flushWpRender);
        modal.querySelectorAll('[data-wpmode]').forEach(b => b.onclick = () => { draft.wallpaperMode = b.dataset.wpmode; refreshDiy(); });
        modal.querySelectorAll('[data-psp]').forEach(b => b.onclick = () => { draft.paraSpacing = b.dataset.psp; refreshDiy(); });
        modal.querySelectorAll('[data-theme]').forEach(b => b.onclick = () => { draft.theme = b.dataset.theme; refreshDiy(); });
        modal.querySelectorAll('[data-tex]').forEach(b => b.onclick = () => { draft.texture = b.dataset.tex; refreshDiy(); });
        modal.querySelectorAll('[data-bdr]').forEach(b => b.onclick = () => { draft.border = b.dataset.bdr; refreshDiy(); });
        modal.querySelectorAll('[data-fnt]').forEach(b => b.onclick = () => { draft.font = b.dataset.fnt; refreshDiy(); });
        modal.querySelectorAll('[data-fsz]').forEach(b => b.onclick = () => { draft.fontSize = Number(b.dataset.fsz); refreshDiy(); });
        modal.querySelector('#diy-c-bg').oninput = e => { draft.customBg = e.target.value; refreshDiy(); };
        modal.querySelector('#diy-c-ink').oninput = e => { draft.customInk = e.target.value; refreshDiy(); };
        modal.querySelector('#diy-chk-author').onchange = e => { draft.showAuthor = e.target.checked; refreshDiy(); };
        modal.querySelector('#diy-chk-date').onchange = e => { draft.showDate = e.target.checked; refreshDiy(); };
        modal.querySelector('#diy-save-preset').onclick = () => {
            const savedList = Array.isArray(s.paperStyle.savedWallpapers) ? s.paperStyle.savedWallpapers.slice() : [];
            s.paperStyle = Object.assign({}, draft, { savedWallpapers: savedList });
            save();
            showToast('已保存纸张样式');
        };
        modal.querySelector('#diy-download').onclick = () => {
            const imgSrc = modal.querySelector('#diy-out-img')?.src;
            if (!imgSrc) return;
            const a = document.createElement('a'); a.href = imgSrc; a.download = `memory-${Date.now()}.png`; a.click();
        };
        refreshDiy(); modal.classList.add('open');
    }
function openItemPreview(it) {
        if (!it) return;
        pc = it.content || ''; prevItem = it;
        const prevT = document.getElementById('prev-t'), prevPhone = document.getElementById('prev-phone-wrap');
        if (prevT) { prevT.textContent = pc; prevT.style.display = pc ? 'block' : 'none'; }
        if (prevPhone) {
            if (it.phoneHtml) { prevPhone.innerHTML = buildPhoneIframeHtml(it.phoneHtml, true); prevPhone.style.display = 'block'; }
            else { prevPhone.innerHTML = ''; prevPhone.style.display = 'none'; }
        }
        ['prev-diy', 'prev-i', 'prev-copy'].forEach(id => { const el = document.getElementById(id); if (el) el.style.display = pc ? 'inline-flex' : 'none'; });
        const pImg = document.getElementById('prev-phone-img'); if (pImg) pImg.style.display = it.phoneHtml ? 'inline-flex' : 'none';
        const pHtml = document.getElementById('prev-phone-html'); if (pHtml) pHtml.style.display = it.phoneHtml ? 'inline-flex' : 'none';
        document.getElementById('prev')?.classList.add('open');
    }

        function parseBatchEntries(rawText, isImgMode) {
        const prepared = String(rawText || '').replace(/["'”’]\s*[,，]\s*["'“‘]/g, '\n');
        const lines = prepared.split(/\r?\n/).map(l => l.trim()).filter(Boolean);
        const results = [];
        const urlRe = /(https?:\/\/[^\s"'<>)\],，。]+|[a-z0-9][a-z0-9_-]{2,31}\.(?:jpg|jpeg|png|gif|webp))/ig;
        const jsonMetaKeyRe = /^["'“‘]?(?:usage_rule|format|rule|rules|description|note|prompt|title|name|type)["'”’]?\s*:/i;
        const cleanLabel = (str) => String(str || '')
            .replace(/<\/?(?:bqb|meme)>/ig, '')
            .replace(/^["'“”‘’\[\]{},，、:：\-\|｜\s]+/g, '')
            .replace(/["'“”‘’\[\]{},，、:：\-\|｜\s]+$/g, '')
            .trim();
        const cleanLink = (token) => String(token || '').trim().replace(/^["'“”‘’]+|["'“”‘’,，]+$/g, '');
        const takeBefore = (raw) => {
            const s0 = String(raw || '');
            return /["'“”‘’\[\]{}]/.test(s0) ? s0.replace(/^[\s\S]*["'“”‘’\[\]{}]/, '') : s0.replace(/^[\s\S]*[,，:：]/, '');
        };
        const takeAfter = (raw) => {
            const s0 = String(raw || '');
            return /["'“”‘’\[\]{}]/.test(s0) ? s0.replace(/["'“”‘’\[\]{}].*$/, '') : s0.replace(/[,，:：].*$/, '');
        };
        const makeEntry = (beforeRaw, token, afterRaw) => {
            const before = cleanLabel(takeBefore(beforeRaw));
            const after = cleanLabel(takeAfter(afterRaw));
            const lbl = (before || after || '').replace(/_+$/, '');
            const isFullUrl = /^https?:\/\//i.test(token);
            const finalContent = (isImgMode && !isFullUrl)
                ? (before ? before + token : (after ? after + token : token))
                : token;
            return { label: lbl, content: finalContent };
        };

        for (const line of lines) {
            if (isImgMode && jsonMetaKeyRe.test(line)) continue;
            const matches = [...line.matchAll(urlRe)];
            if (matches.length === 1) {
                const token = cleanLink(matches[0][0]), idx = matches[0].index ?? 0;
                results.push(makeEntry(line.slice(0, idx), token, line.slice(idx + matches[0][0].length)));
            } else if (matches.length > 1) {
                let prevEnd = 0;
                matches.forEach((m, i) => {
                    const token = cleanLink(m[0]), idx = m.index ?? 0;
                    const nextStart = i < matches.length - 1 ? (matches[i + 1].index ?? line.length) : line.length;
                    results.push(makeEntry(line.slice(prevEnd, idx), token, line.slice(idx + m[0].length, nextStart)));
                    prevEnd = idx + m[0].length;
                });
            } else if (!isImgMode) {
                const cleaned = cleanLabel(line);
                if (cleaned) results.push({ label: '', content: cleaned });
            }
        }
        return results;
    }


    function openEditModal(itemId = null) {
        const modal = document.getElementById('edit-modal'); if (!modal) return;
        eid = itemId;
        const ed = eid ? s.items.find(i => i.id === eid) : null;
        let batchMode = false;
        const initCatId = ed ? ed.catId : s.activeCatId, initSubId = ed ? (ed.subId || '') : (s.activeSubId || '');
        const co = s.categories.map(c => `<option value="${c.id}" ${initCatId === c.id ? 'selected' : ''}>${esc(c.name)}</option>`).join('');
        const buildSubOptions = (catId, selectedSubId) => {
            const cat = s.categories.find(c => c.id === catId);
            let opts = `<option value="">全部（不指定子分类）</option>`;
            if (cat && cat.subs.length > 0) opts += cat.subs.map(sub => `<option value="${sub.id}" ${selectedSubId === sub.id ? 'selected' : ''}>${esc(sub.name)}</option>`).join('');
            return opts;
        };
        const modeSwitchHtml = ed ? '' : `<div style="display:flex;gap:5px;"><button class="feb-btn on" id="em-mode-single" style="padding:3px 9px;">单条添加</button><button class="feb-btn" id="em-mode-batch" style="padding:3px 9px;">批量添加</button></div>`;
        modal.innerHTML = `<div id="edit-c"><div class="em-hd"><span style="display:inline-flex;align-items:center;gap:6px;">${ICON_EDIT(15)}<span id="em-title-txt">${ed ? '编辑条目' : '添加条目'}</span></span>${modeSwitchHtml}<button class="feb-btn" id="em-x" style="padding:4px 9px;">×</button></div><div class="em-grid"><div><span class="form-lbl">一级主分类</span><select class="sel" id="em-c">${co}</select></div><div><span class="form-lbl">二级子分类</span><select class="sel" id="em-sc">${buildSubOptions(initCatId, initSubId)}</select></div></div><div id="em-single-lbl" style="flex-shrink:0;"><span class="form-lbl">标题 / 角色名 / 批次备注（选填）</span><input class="inp" id="em-l" value="${esc(ed?.label || ed?.author || '')}"></div><div class="em-body"><span class="form-lbl" id="em-t-lbl">正文内容或图床链接</span><textarea class="inp" id="em-t">${esc(ed?.content || '')}</textarea></div><div class="f-foot"><button class="feb-btn" id="em-cx" style="padding:6px 14px;">取消</button><button class="feb-btn on" id="em-sv" style="padding:6px 16px;">保存</button></div></div>`;
        const closeEm = () => { modal.classList.remove('open'); eid = null; };
        modal.querySelector('#em-x').onclick = closeEm; modal.querySelector('#em-cx').onclick = closeEm;
        const catSel = modal.querySelector('#em-c'), subSel = modal.querySelector('#em-sc');
        const singleBtn = modal.querySelector('#em-mode-single'), batchBtn = modal.querySelector('#em-mode-batch');
        const lblWrap = modal.querySelector('#em-single-lbl'), tLbl = modal.querySelector('#em-t-lbl'), tArea = modal.querySelector('#em-t');
        const syncModeUi = () => {
            if (singleBtn) singleBtn.classList.toggle('on', !batchMode);
            if (batchBtn) batchBtn.classList.toggle('on', batchMode);
            if (lblWrap) lblWrap.style.display = batchMode ? 'none' : 'block';
            if (tLbl) tLbl.textContent = batchMode ? '整段粘贴多条链接（自动去引号、中文拆标题，保留原长短链）' : '正文内容或图床链接';
            if (tArea && !ed) tArea.placeholder = batchMode ? '例如：\n"死掉了kbkmpk.jpg",\n骄傲ynpuu2.gif\nhttps://files.catbox.moe/ynpuu2.gif\n直接整段粘贴即可...' : '';
        };
        if (singleBtn && batchBtn) {
            singleBtn.onclick = () => { batchMode = false; syncModeUi(); };
            batchBtn.onclick = () => { batchMode = true; syncModeUi(); };
        }
        catSel.onchange = () => { subSel.innerHTML = buildSubOptions(catSel.value, ''); };
        modal.querySelector('#em-sv').onclick = () => {
            const c = catSel.value, sc = subSel.value, l = modal.querySelector('#em-l').value.trim(), t = tArea.value;
            if (!t.trim() && !ed?.phoneHtml) { showToast('请先填写内容'); return; }
            const now = getNow();
            if (batchMode && !ed) {
                const targetCat = s.categories.find(x => x.id === c);
                const isImgCat = targetCat && (targetCat.name.includes('表情') || targetCat.name.toLowerCase().includes('emoji') || targetCat.name.toLowerCase().includes('pic'));
                const entries = parseBatchEntries(t, isImgCat);
                if (entries.length === 0) { showToast('未识别到有效链接或内容'); return; }
                for (let idx = entries.length - 1; idx >= 0; idx--) {
                    s.items.unshift({ id: uid('item') + '_' + idx, catId: c, subId: sc, label: entries[idx].label, content: entries[idx].content, editTime: now });
                }
                s.activeCatId = c; s.activeSubId = sc; save(); closeEm(); render();
                showToast(`已批量添加 ${entries.length} 条`);
                return;
            }
            if (ed) { ed.catId = c; ed.subId = sc; ed.label = l; ed.content = t; ed.editTime = now; }
            else s.items.unshift({ id: uid('item'), catId: c, subId: sc, label: l, content: t, editTime: now });
            s.activeCatId = c; s.activeSubId = sc; save(); closeEm(); render(); showToast(ed ? '已保存修改' : '已添加条目');
        };
        modal.classList.add('open');
    }
function openSkinModal() {
        const modal = document.getElementById('edit-modal'); if (!modal) return;
        let draft = {
            url: s.floatSkin?.url || '',
            size: Number(s.floatSkin?.size) || 50,
            borderless: s.floatSkin?.borderless !== false,
            saved: Array.isArray(s.floatSkin?.saved) ? s.floatSkin.saved.map(x => Object.assign({}, x)) : []
        };
        const pinUrl = (rawUrl) => {
            const u = String(rawUrl || '').trim();
            if (!u) return false;
            const norm = getImgSrc(u);
            if (!draft.saved.some(x => getImgSrc(x.url) === norm)) {
                draft.saved.unshift({ id: uid('sk'), url: u });
                s.floatSkin.saved = draft.saved.slice();
                save();
                return true;
            }
            return false;
        };
        const renderPreview = () => {
            const box = modal.querySelector('#sk-prev-box'), slider = modal.querySelector('#sk-size-slider'), valEl = modal.querySelector('#sk-size-val');
            const grid = modal.querySelector('#sk-saved-grid'), urlInp = modal.querySelector('#sk-url');
            if (urlInp && urlInp.value !== draft.url) urlInp.value = draft.url;
            const resolved = getImgSrc(draft.url), sz = Math.min(Math.max(32, Number(draft.size) || 50), 100);
            if (valEl) valEl.textContent = `${sz} px`;
            if (slider) { const pct = Math.round(((sz - 32) / (100 - 32)) * 100); slider.style.background = `linear-gradient(90deg, rgba(160,195,255,.9) ${pct}%, rgba(255,255,255,.16) ${pct}%)`; }
            if (box) {
                box.innerHTML = resolved
                    ? `<div style="${draft.borderless ? `width:${sz}px;height:${sz}px;display:flex;align-items:center;justify-content:center;filter:drop-shadow(0 3px 8px rgba(0,0,0,0.6));` : `width:${sz}px;height:${sz}px;border-radius:50%;background:rgba(20,22,30,0.66);border:1px solid rgba(255,255,255,0.26);overflow:hidden;display:flex;align-items:center;justify-content:center;`}"><img src="${esc(resolved)}" referrerpolicy="no-referrer" style="width:100%;height:100%;object-fit:contain;border-radius:${draft.borderless ? '10px' : '50%'};" /></div>`
                    : `<div style="width:${sz}px;height:${sz}px;border-radius:50%;background:rgba(20,22,30,0.62);border:1px solid rgba(255,255,255,0.24);color:rgba(255,255,255,0.9);display:flex;align-items:center;justify-content:center;">${getEyeHideSvg(Math.round(sz * 0.48))}</div>`;
            }
            if (grid) {
                const defaultTile = `<div class="sk-tile ${!resolved ? 'on' : ''}" data-skpick="" title="默认小眼睛"><div style="width:32px;height:32px;border-radius:50%;background:rgba(20,22,30,0.62);border:1px solid rgba(255,255,255,0.24);color:rgba(255,255,255,0.9);display:flex;align-items:center;justify-content:center;">${getEyeHideSvg(16)}</div></div>`;
                const savedTiles = draft.saved.map(item => {
                    const src = getImgSrc(item.url);
                    const isOn = resolved && src === resolved;
                    return `<div class="sk-tile ${isOn ? 'on' : ''}" data-skpick="${esc(item.id)}"><button class="sk-tile-del" data-skdel="${esc(item.id)}" title="删除此皮肤">×</button><img src="${esc(src)}" referrerpolicy="no-referrer" /></div>`;
                }).join('');
                grid.innerHTML = defaultTile + savedTiles;
                grid.querySelectorAll('[data-skpick]').forEach(el => {
                    el.onclick = e => {
                        if (e.target.closest('[data-skdel]')) return;
                        const pid = el.dataset.skpick;
                        if (!pid) { draft.url = ''; }
                        else { const found = draft.saved.find(x => x.id === pid); if (found) draft.url = found.url; }
                        renderPreview();
                    };
                });
                grid.querySelectorAll('[data-skdel]').forEach(btn => {
                    btn.onclick = e => {
                        e.stopPropagation();
                        const did = btn.dataset.skdel;
                        const removed = draft.saved.find(x => x.id === did);
                        draft.saved = draft.saved.filter(x => x.id !== did);
                        s.floatSkin.saved = draft.saved.slice();
                        if (removed) {
                            const trashId = uid('tr_sk');
                            const shortName = removed.url.startsWith('data:') ? '自定义矢量悬浮球' : (removed.url.split('/').pop()?.slice(0, 22) || '悬浮球皮肤');
                            s.trash.push({ id: trashId, isSkin: true, skinId: removed.id, skinUrl: removed.url, label: `悬浮球皮肤 · ${shortName}`, content: removed.url, delTime: getNow() });
                            if (getImgSrc(removed.url) === getImgSrc(draft.url)) {
                                draft.url = '';
                                s.floatSkin.url = '';
                                setEyeStyle(document.getElementById('eye-float'), !document.getElementById('ov')?.classList.contains('open'));
                            }
                            save();
                            renderPreview();
                            if (cv === 'trash') render();
                            showToast('', trashId);
                        } else {
                            save();
                            renderPreview();
                        }
                    };
                });
            }
        };
        const initSz = Math.min(Math.max(32, Number(draft.size) || 50), 100);
        modal.innerHTML = `<div class="skin-box"><div class="em-hd"><span style="display:inline-flex;align-items:center;gap:6px;color:#e8eef8;">${ICON_SKIN(15)}<span>悬浮球皮肤设置</span></span><button class="feb-btn" id="sk-x" style="padding:4px 9px;">×</button></div><div class="skin-prev-area" id="sk-prev-box"></div><div><span class="form-lbl">GIF / 透明贴纸链接</span><div style="display:flex;gap:6px;"><input class="inp" id="sk-url" placeholder="粘贴 https://... 或 Catbox 文件名" value="${esc(draft.url)}"><button class="feb-btn on" id="sk-pin" style="flex-shrink:0;padding:0 11px;">固定</button></div></div><div><span class="form-lbl">已固定皮肤（点选切换，点 × 移入回收站）</span><div class="sk-saved-grid" id="sk-saved-grid"></div></div><div><span class="form-lbl">拖动调节大小</span><div class="skin-slider-wrap"><input type="range" class="feb-range" id="sk-size-slider" min="32" max="100" step="1" value="${initSz}"><span class="skin-size-val" id="sk-size-val">${initSz} px</span></div></div><label style="display:flex;align-items:center;gap:7px;cursor:pointer;color:#e4e8f2;font-size:12px;"><input type="checkbox" id="sk-bdless" ${draft.borderless ? 'checked' : ''}> 去掉圆形底框（适合透明底 GIF 挂件）</label><div class="f-foot" style="justify-content:space-between;margin-top:2px;"><button class="feb-btn" id="sk-reset" style="padding:6px 10px;">恢复默认</button><div style="display:flex;gap:6px;"><button class="feb-btn" id="sk-cx" style="padding:6px 12px;">取消</button><button class="feb-btn on" id="sk-sv" style="padding:6px 14px;">保存应用</button></div></div></div>`;
        const closeSk = () => modal.classList.remove('open');
        modal.querySelector('#sk-x').onclick = closeSk; modal.querySelector('#sk-cx').onclick = closeSk;
        modal.querySelector('#sk-url').oninput = e => { draft.url = e.target.value; renderPreview(); };
        modal.querySelector('#sk-pin').onclick = () => {
            if (!draft.url.trim()) { showToast('请先输入链接'); return; }
            const added = pinUrl(draft.url);
            renderPreview();
            showToast(added ? '已固定到常用皮肤' : '该皮肤已固定过了');
        };
        modal.querySelector('#sk-size-slider').oninput = e => { draft.size = Number(e.target.value); renderPreview(); };
        modal.querySelector('#sk-bdless').onchange = e => { draft.borderless = e.target.checked; renderPreview(); };
        modal.querySelector('#sk-reset').onclick = () => {
            s.floatSkin = Object.assign({}, s.floatSkin, { url: '', size: 50, borderless: true, saved: draft.saved.slice() });
            save(); setEyeStyle(document.getElementById('eye-float'), !document.getElementById('ov')?.classList.contains('open')); closeSk(); showToast('已恢复默认小眼睛');
        };
        modal.querySelector('#sk-sv').onclick = () => {
            if (draft.url.trim()) pinUrl(draft.url);
            s.floatSkin = Object.assign({}, s.floatSkin, { url: draft.url.trim(), size: Number(draft.size) || 50, borderless: draft.borderless, saved: draft.saved.slice() });
            save(); setEyeStyle(document.getElementById('eye-float'), !document.getElementById('ov')?.classList.contains('open')); closeSk(); showToast('已更新悬浮球皮肤');
        };
        renderPreview(); modal.classList.add('open');
    }

    function restoreFromTrash(item) {
        if (!item) return;
        if (item.isSkin) {
            if (!Array.isArray(s.floatSkin.saved)) s.floatSkin.saved = [];
            const norm = getImgSrc(item.skinUrl);
            if (!s.floatSkin.saved.some(x => getImgSrc(x.url) === norm)) {
                s.floatSkin.saved.unshift({ id: item.skinId || uid('sk'), url: item.skinUrl });
            }
            if (document.getElementById('edit-modal')?.classList.contains('open') && document.getElementById('sk-saved-grid')) {
                openSkinModal();
            }
            return;
        }
        const targetCat = s.categories.find(c => c.id === item.catId);
        if (!targetCat) { item.catId = s.activeCatId; item.subId = ''; }
        else if (item.subId && !targetCat.subs.some(sub => sub.id === item.subId)) item.subId = '';
        delete item.delTime;
        s.items.unshift(item);
    }
async function exportPhoneHtmlPacked(rawHtml, itemMeta) {
        const raw = String(rawHtml || '').trim();
        if (!raw) { showToast('没有可导出的内容'); return; }
        showToast('正在打包图片和动图，请稍候…');

        const titleParts = [itemMeta?.author, itemMeta?.floor, itemMeta?.label || itemMeta?.title || '小手机聊天'].filter(Boolean);
        const safeTitle = titleParts.join(' ').replace(/\s+/g, ' ').trim() || '小手机聊天记录';
        const hasDoc = /<!doctype|<html[\s>]/i.test(raw);
        const wrapped = hasDoc
            ? raw
            : '<!DOCTYPE html><html lang="zh-CN"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1,maximum-scale=5"><title>' + esc(safeTitle) + '</title><style>*{box-sizing:border-box;}html,body{margin:0;padding:0;min-height:100%;background:#14161c;font-family:-apple-system,BlinkMacSystemFont,"PingFang SC","Microsoft YaHei",sans-serif;}body{display:flex;justify-content:center;align-items:flex-start;padding:12px 8px 28px;}.pk-phone-stage{width:100%;max-width:440px;}.pk-phone-stage img{max-width:100%;}</style></head><body><div class="pk-phone-stage">' + raw + '</div></body></html>';

        const doc = new DOMParser().parseFromString(wrapped, 'text/html');
        if (!doc.head.querySelector('meta[charset]')) {
            const m = doc.createElement('meta'); m.setAttribute('charset', 'UTF-8'); doc.head.prepend(m);
        }
        if (!doc.head.querySelector('meta[name="viewport"]')) {
            const m = doc.createElement('meta'); m.setAttribute('name', 'viewport'); m.setAttribute('content', 'width=device-width,initial-scale=1,maximum-scale=5'); doc.head.appendChild(m);
        }
        if (!doc.title) doc.title = safeTitle;
        if (hasDoc && !doc.head.querySelector('#ori-export-fix')) {
            const fixSt = doc.createElement('style');
            fixSt.id = 'ori-export-fix';
            fixSt.textContent = 'html{background:#14161c;}body{margin:0 auto!important;min-height:100dvh;max-width:440px;display:flex;flex-direction:column;align-items:center;padding:10px 6px 24px;box-sizing:border-box;overflow-x:hidden;-webkit-overflow-scrolling:touch;}body>*{max-width:100%!important;}';
            doc.head.appendChild(fixSt);
        }

        const normUrl = (u) => {
            let x = String(u || '').trim();
            if (!x || /^data:/i.test(x) || /^blob:/i.test(x) || x.startsWith('#')) return '';
            if (x.startsWith('//')) x = 'https:' + x;
            return /^https?:\/\//i.test(x) ? x : '';
        };
        const cssUrlPattern = 'url\\(\\s*([\'"]?)(https?:\\/\\/[^\'"\\)\\s]+|\\/\\/[^\'"\\)\\s]+)\\1\\s*\\)';
        const collectCssUrls = (text, set) => {
            const re = new RegExp(cssUrlPattern, 'gi');
            let m;
            while ((m = re.exec(String(text || ''))) !== null) {
                const nu = normUrl(m[2]);
                if (nu) set.add(nu);
            }
        };

        const urlSet = new Set();
        doc.querySelectorAll('img[src]').forEach(img => {
            const nu = normUrl(img.getAttribute('src'));
            if (nu) urlSet.add(nu);
        });
        doc.querySelectorAll('[style]').forEach(el => collectCssUrls(el.getAttribute('style'), urlSet));
        doc.querySelectorAll('style').forEach(st => collectCssUrls(st.textContent, urlSet));

        const MAX_SINGLE = 5 * 1024 * 1024;
        const MAX_TOTAL = 20 * 1024 * 1024;
        let totalRawBytes = 0, packedCount = 0, keptOnline = 0, tooBigCount = 0;
        const urlCache = new Map();

        const blobToDataUrl = (blob) => new Promise((resolve, reject) => {
            const fr = new FileReader();
            fr.onload = () => resolve(fr.result);
            fr.onerror = () => reject(fr.error || new Error('read failed'));
            fr.readAsDataURL(blob);
        });

        const fetchOne = async (url) => {
            const ac = new AbortController();
            const timer = setTimeout(() => ac.abort(), 10000);
            try {
                const res = await fetch(url, { mode: 'cors', credentials: 'omit', signal: ac.signal });
                if (!res.ok) throw new Error('HTTP ' + res.status);
                const blob = await res.blob();
                if (!blob || !blob.size) throw new Error('empty');
                if (blob.type && !/^image\//i.test(blob.type) && !/\.(jpg|jpeg|png|gif|webp|apng|avif|svg)(\?|$)/i.test(url)) {
                    throw new Error('not image');
                }
                if (blob.size > MAX_SINGLE || (totalRawBytes + blob.size) > MAX_TOTAL) {
                    tooBigCount++;
                    urlCache.set(url, null);
                    return;
                }
                totalRawBytes += blob.size;
                let dataUrl = '';
                try {
                    dataUrl = await blobToDataUrl(blob);
                } catch (readErr) {
                    totalRawBytes -= blob.size;
                    throw readErr;
                }
                packedCount++;
                urlCache.set(url, dataUrl);
            } catch (err) {
                keptOnline++;
                urlCache.set(url, null);
            } finally {
                clearTimeout(timer);
            }
        };

        const urlList = Array.from(urlSet);
        let cursor = 0;
        const workers = Array.from({ length: Math.min(4, urlList.length) }, async () => {
            while (cursor < urlList.length) {
                const u = urlList[cursor++];
                await fetchOne(u);
            }
        });
        await Promise.all(workers);

        const replaceCssUrls = (cssText) => String(cssText || '').replace(new RegExp(cssUrlPattern, 'gi'), (full, q, rawU) => {
            const nu = normUrl(rawU);
            const dataUrl = nu ? urlCache.get(nu) : null;
            return dataUrl ? `url('${dataUrl}')` : full;
        });

        doc.querySelectorAll('[style]').forEach(el => {
            const oldSt = el.getAttribute('style');
            const newSt = replaceCssUrls(oldSt);
            if (newSt !== oldSt) el.setAttribute('style', newSt);
        });
        doc.querySelectorAll('style').forEach(st => {
            const oldTxt = st.textContent;
            const newTxt = replaceCssUrls(oldTxt);
            if (newTxt !== oldTxt) st.textContent = newTxt;
        });

        // 相同图片只存一份，重复气泡通过小脚本复用，保留原动图帧且省空间
        const firstImgMap = new Map();
        let dupIdx = 0, hasDup = false;
        doc.querySelectorAll('img[src]').forEach(img => {
            const nu = normUrl(img.getAttribute('src'));
            if (!nu) return;
            const dataUrl = urlCache.get(nu);
            if (dataUrl) {
                if (!firstImgMap.has(nu)) {
                    firstImgMap.set(nu, { key: 'k' + (dupIdx++), el: img, marked: false });
                    img.setAttribute('src', dataUrl);
                    img.removeAttribute('srcset');
                } else {
                    const info = firstImgMap.get(nu);
                    if (!info.marked) { info.el.setAttribute('data-pk-src', info.key); info.marked = true; }
                    img.setAttribute('data-pk-ref', info.key);
                    img.setAttribute('referrerpolicy', 'no-referrer');
                    hasDup = true;
                }
            } else {
                img.setAttribute('referrerpolicy', 'no-referrer');
            }
        });
        if (hasDup) {
            const sc = doc.createElement('script');
            sc.textContent = '(function(){var m={};document.querySelectorAll("img[data-pk-src]").forEach(function(e){m[e.getAttribute("data-pk-src")]=e.getAttribute("src");});document.querySelectorAll("img[data-pk-ref]").forEach(function(e){var v=m[e.getAttribute("data-pk-ref")];if(v){e.setAttribute("src",v);e.removeAttribute("srcset");}});})();';
            doc.body.appendChild(sc);
        }

        const d = new Date();
        const ds = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
        const cleanName = safeTitle.replace(/[\\/:*?"<>|\r\n]+/g, '_').slice(0, 36) || '小手机聊天记录';
        const finalHtml = '<!DOCTYPE html>\n' + doc.documentElement.outerHTML;
        const outBlob = new Blob([finalHtml], { type: 'text/html;charset=utf-8' });
        const dlUrl = URL.createObjectURL(outBlob);
        const a = document.createElement('a');
        a.href = dlUrl;
        a.download = `${cleanName}_${ds}.html`;
        a.style.display = 'none';
        document.body.appendChild(a);
        a.click();
        setTimeout(() => { a.remove(); URL.revokeObjectURL(dlUrl); }, 10000);

        const szStr = outBlob.size >= 1024 * 1024
            ? (outBlob.size / (1024 * 1024)).toFixed(1) + ' MB'
            : Math.max(1, Math.round(outBlob.size / 1024)) + ' KB';
        const onlineTotal = keptOnline + tooBigCount;
        showToast(onlineTotal > 0
            ? `已存网页 ${szStr}（打包${packedCount}张，${onlineTotal}张留链）`
            : `已存网页 ${szStr}（打包${packedCount}张）`);
    }
function init() {
        if (document.getElementById('eye-float')) return;
        const o = document.createElement('div'); o.id = 'ov'; o.innerHTML = '<div id="panel"></div>'; document.body.appendChild(o);
        const panel = document.getElementById('panel');
        isolateEvents(panel);

        // === 自动记住面板内各处滑动位置，防止重画弹回 ===
        if (panel) {
            let lastCatId = s.activeCatId, lastSubId = s.activeSubId || '', lastCv = typeof cv !== 'undefined' ? cv : '';
            const scrollMem = new Map();
            let topHKey = null, isRestoring = false, restoreRaf = 0;

            const getNormCls = (el) => typeof el.className === 'string'
                ? el.className.trim().split(/\s+/).filter(c => c && c !== 'on' && c !== 'active' && c !== 'selected').sort().join(' ')
                : '';
            const getElKey = (el) => {
                if (el === panel) return '::PANEL::';
                if (el.id) return 'ID::' + el.id;
                const tag = el.tagName, cls = getNormCls(el);
                let idx = 0;
                const all = panel.getElementsByTagName(tag);
                for (let i = 0; i < all.length; i++) {
                    if (all[i] === el) break;
                    if (getNormCls(all[i]) === cls) idx++;
                }
                return `${tag}::${cls}::${idx}`;
            };
            const findElByKey = (key) => {
                if (key === '::PANEL::') return panel;
                if (key.startsWith('ID::')) {
                    const f = document.getElementById(key.slice(4));
                    return (f && panel.contains(f)) ? f : null;
                }
                const [tag, cls, idxStr] = key.split('::');
                const targetIdx = Number(idxStr) || 0;
                const all = panel.getElementsByTagName(tag);
                let idx = 0;
                for (let i = 0; i < all.length; i++) {
                    if (getNormCls(all[i]) === cls) {
                        if (idx === targetIdx) return all[i];
                        idx++;
                    }
                }
                return null;
            };
            const findTopHKey = () => {
                const all = panel.querySelectorAll('*');
                for (let i = 0; i < all.length; i++) {
                    const x = all[i];
                    if (x.scrollWidth > x.clientWidth + 2) {
                        const ox = getComputedStyle(x).overflowX;
                        if (ox === 'auto' || ox === 'scroll') return getElKey(x);
                    }
                }
                return null;
            };
            const applySavedScrolls = () => {
                scrollMem.forEach((pos, key) => {
                    const el = findElByKey(key);
                    if (!el) return;
                    const prevBeh = el.style.scrollBehavior;
                    el.style.scrollBehavior = 'auto';
                    if (pos.l > 0 && el.scrollLeft !== pos.l) el.scrollLeft = pos.l;
                    if (pos.t > 0 && el.scrollTop !== pos.t) el.scrollTop = pos.t;
                    el.style.scrollBehavior = prevBeh;
                });
            };

            panel.addEventListener('scroll', (e) => {
                if (isRestoring) return;
                const el = e.target;
                if (!el || el.nodeType !== 1 || !panel.contains(el)) return;
                const key = getElKey(el);
                scrollMem.set(key, { l: el.scrollLeft, t: el.scrollTop });
                if (el.scrollWidth > el.clientWidth + 2) {
                    const thk = findTopHKey();
                    if (thk) topHKey = thk;
                }
            }, { capture: true, passive: true });

            const panelObserver = new MutationObserver(() => {
                const curCat = s.activeCatId, curSub = s.activeSubId || '', curCv = typeof cv !== 'undefined' ? cv : '';
                const catChanged = curCat !== lastCatId || curCv !== lastCv;
                const subChanged = !catChanged && curSub !== lastSubId;
                lastCatId = curCat; lastSubId = curSub; lastCv = curCv;

                if (catChanged) {
                    const keep = (topHKey && scrollMem.has(topHKey)) ? scrollMem.get(topHKey) : null;
                    scrollMem.clear();
                    if (keep && keep.l > 0) scrollMem.set(topHKey, { l: keep.l, t: 0 });
                } else if (subChanged) {
                    scrollMem.forEach((pos, key) => {
                        if (pos.t > 0) scrollMem.set(key, { l: pos.l, t: 0 });
                    });
                }

                if (!o.classList.contains('open') || scrollMem.size === 0) return;
                isRestoring = true;
                applySavedScrolls();
                if (restoreRaf) cancelAnimationFrame(restoreRaf);
                restoreRaf = requestAnimationFrame(() => {
                    applySavedScrolls();
                    restoreRaf = 0;
                    isRestoring = false;
                });
            });
            panelObserver.observe(panel, { childList: true, subtree: true });
        }

        const prev = document.createElement('div'); prev.id = 'prev';
        prev.innerHTML = `<div id="prev-c"><div id="prev-body"><div id="prev-t"></div><div id="prev-phone-wrap" style="display:none;"></div></div><div class="f-foot"><button class="feb-btn" id="prev-x">关闭</button><button class="feb-btn" id="prev-ed">${ICON_EDIT(12)} 编辑</button><button class="feb-btn" id="prev-copy">${ICON_COPY(12)} 复制</button><button class="feb-btn on" id="prev-phone-img" style="display:none;">${ICON_PHONE(12)} 长截屏</button><button class="feb-btn" id="prev-phone-html" style="display:none;background:rgba(70,195,155,.26);border-color:rgba(120,235,195,.55);">${ICON_HTML_FILE(12)} 存网页</button><button class="feb-btn" id="prev-diy">${ICON_IMG(12)} 存图</button><button class="feb-btn on" id="prev-i">${ICON_INS(12)} 填入</button></div></div>`;
        document.body.appendChild(prev); isolateEvents(prev);
        const editModal = document.createElement('div'); editModal.id = 'edit-modal'; document.body.appendChild(editModal); isolateEvents(editModal);
        const diy = document.createElement('div'); diy.id = 'st-feb-diy'; document.body.appendChild(diy); isolateEvents(diy);
        const toast = document.createElement('div'); toast.id = 'st-feb-toast';
        toast.innerHTML = `<span id="toast-txt"></span><button id="undo-b"><span class="undo-clk">${ICON_CLOCK_FADING(14)}</span><span>撤销</span></button><div id="toast-bar"></div>`;
        document.body.appendChild(toast); isolateEvents(toast);

        const eyeFloat = document.createElement('div'); eyeFloat.id = 'eye-float'; eyeFloat.title = '轻点打开折纸集，按住拖动贴边';
        document.body.appendChild(eyeFloat); isolateEvents(eyeFloat); setEyeStyle(eyeFloat, true);

        let esx = 0, esy = 0, eox = 0, eoy = 0, emv = false, epressing = false, dragReady = false, holdTimer = null;
        const clearHold = () => { if (holdTimer) { clearTimeout(holdTimer); holdTimer = null; } };
        eyeFloat.onpointerdown = e => {
            e.preventDefault(); e.stopPropagation(); epressing = true; emv = false; dragReady = false;
            wakeEye(eyeFloat);
            eyeFloat.style.setProperty('transition', 'none', 'important');
            const r = eyeFloat.getBoundingClientRect(); esx = e.clientX; esy = e.clientY; eox = r.left; eoy = r.top;
            try { eyeFloat.setPointerCapture(e.pointerId); } catch (err) {}
            clearHold(); holdTimer = setTimeout(() => { if (epressing) { dragReady = true; eyeFloat.style.setProperty('transform', 'translateX(0) scale(1.08)', 'important'); } }, 160);
        };
        eyeFloat.onpointermove = e => {
            if (!epressing) return; e.stopPropagation();
            const dx = e.clientX - esx, dy = e.clientY - esy;
            if (!emv && Math.hypot(dx, dy) > 8) { emv = true; dragReady = true; }
            if (emv && dragReady) {
                const sz = eyeFloat.offsetWidth || 50, maxX = Math.max(0, window.innerWidth - sz), maxY = Math.max(50, window.innerHeight - sz - 12);
                const nx = Math.min(Math.max(0, eox + dx), maxX), ny = Math.min(Math.max(50, eoy + dy), maxY);
                eyeFloat.style.setProperty('left', nx + 'px', 'important'); eyeFloat.style.setProperty('top', ny + 'px', 'important');
                eyeFloat.style.setProperty('right', 'auto', 'important'); eyeFloat.style.setProperty('bottom', 'auto', 'important');
            }
        };
        const endEyePress = e => {
            if (!epressing) return; e.stopPropagation(); epressing = false; clearHold();
            try { if (eyeFloat.hasPointerCapture(e.pointerId)) eyeFloat.releasePointerCapture(e.pointerId); } catch (err) {}
            if (emv) {
                const r = eyeFloat.getBoundingClientRect();
                const side = (r.left + r.width / 2) < window.innerWidth / 2 ? 'left' : 'right';
                s.eyePosV2 = { side, y: Math.round(r.top) };
                save();
                setEyeStyle(eyeFloat, true);
            } else if (e.type !== 'pointercancel') {
                openFromEye();
            } else {
                setEyeStyle(eyeFloat, true);
            }
        };
        eyeFloat.onpointerup = endEyePress; eyeFloat.onpointercancel = endEyePress;
        window.addEventListener('resize', () => { if (eyeFloat.style.display !== 'none') setEyeStyle(eyeFloat, true); const p = document.getElementById('panel'); if (p && o.classList.contains('open')) applyPanelRect(p); });

        document.getElementById('prev-x').onclick = () => prev.classList.remove('open');
        document.getElementById('prev-ed').onclick = () => { prev.classList.remove('open'); if (prevItem) openEditModal(prevItem.id); };
        document.getElementById('prev-copy').onclick = () => { copyToMobileClipboard(pc); showToast('已复制到剪贴板'); };
        document.getElementById('prev-i').onclick = () => { ins(pc); prev.classList.remove('open'); };
        document.getElementById('prev-diy').onclick = () => { prev.classList.remove('open'); if (prevItem) openDiyModal(prevItem); };
        document.getElementById('prev-phone-img').onclick = () => { prev.classList.remove('open'); if (prevItem?.phoneHtml) exportRenderedPhoneImage(prevItem.phoneHtml); };
        const prevPhoneHtmlBtn = document.getElementById('prev-phone-html');
        if (prevPhoneHtmlBtn) {
            let isPackingPrev = false;
            prevPhoneHtmlBtn.onclick = async () => {
                if (isPackingPrev || !prevItem?.phoneHtml) return;
                isPackingPrev = true;
                const origHtml = prevPhoneHtmlBtn.innerHTML;
                prevPhoneHtmlBtn.textContent = '打包中…';
                prevPhoneHtmlBtn.style.opacity = '0.65';
                try {
                    await exportPhoneHtmlPacked(prevItem.phoneHtml, prevItem);
                } catch (err) {
                    console.error('[折纸集] 存网页失败:', err);
                    showToast('存网页失败，请重试');
                } finally {
                    isPackingPrev = false;
                    prevPhoneHtmlBtn.innerHTML = origHtml;
                    prevPhoneHtmlBtn.style.opacity = '';
                }
            };
        }
        document.getElementById('undo-b').onclick = () => {
            const targetId = lastDeletedId; if (!targetId) return; lastDeletedId = null;
            if (toastTimer) clearTimeout(toastTimer); if (countdownTimer) clearInterval(countdownTimer);
            const uBtn = document.getElementById('undo-b'), bar = document.getElementById('toast-bar');
            if (uBtn) uBtn.classList.add('rewinding'); if (bar) bar.classList.remove('active');
            const idx = s.trash.findIndex(x => x.id === targetId);
            if (idx > -1) {
                const item = s.trash.splice(idx, 1)[0];
                restoreFromTrash(item);
                save(); render();
            }
            setTimeout(() => { toast.classList.remove('show'); if (uBtn) uBtn.classList.remove('rewinding'); }, 340);
        };
    }
// === 第8段结束 ===
// === 第9段开始 ===
    let hideFloorDraft = { from: '', to: '' };
    let isApplyingHideFloor = false;

    function injectWandMenu() {
        const menu = document.getElementById('extensionsMenu');
        if (!menu || document.getElementById('st-origami-wand-btn')) return;
        const btn = document.createElement('div'); btn.id = 'st-origami-wand-btn'; btn.className = 'list-group-item flex-container flexGap5 interactable';
        btn.innerHTML = `${EYE_OPEN_SVG}<span>打开折纸集</span>`; btn.onclick = () => openFromEye(); menu.appendChild(btn);
    }

    function formatStickerSendText(rawContent) {
        const clean = String(rawContent || '').trim();
        if (!clean) return '';
        if (s.stickerWrap?.enabled) {
            const tpl = (s.stickerWrap.tpl && s.stickerWrap.tpl.includes('{url}'))
                ? s.stickerWrap.tpl
                : '“<bqb> {url} </bqb>”';
            return tpl.replace('{url}', clean);
        }
        return clean;
    }

    function jumpFloorStayOpen(rawVal) {
        const idx = parseInt(rawVal, 10);
        const ctx = window.SillyTavern?.getContext?.();
        const total = Array.isArray(ctx?.chat) ? ctx.chat.length : 0;
        if (isNaN(idx) || idx < 0 || idx >= total) {
            showToast(total > 0 ? `请输入 0 ~ ${total - 1} 的楼号` : '当前没有打开聊天');
            return;
        }
        const mesEl = document.querySelector(`#chat .mes[mesid="${idx}"]`);
        if (mesEl) {
            mesEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
            mesEl.style.transition = 'box-shadow 0.3s ease';
            const prevShadow = mesEl.style.boxShadow;
            mesEl.style.boxShadow = '0 0 0 2px #ffd166, 0 0 18px rgba(255, 209, 102, 0.45)';
            setTimeout(() => { mesEl.style.boxShadow = prevShadow; }, 1600);
            showToast(`已定位到 #${idx} 楼`);
        } else {
            showToast(`未找到 #${idx} 楼（若楼层较早请先在聊天顶部加载历史消息）`);
        }
    }

    function formatHiddenRanges(nums) {
        if (!nums.length) return '';
        const out = [];
        let start = nums[0], prevNum = nums[0];
        for (let i = 1; i < nums.length; i++) {
            if (nums[i] === prevNum + 1) {
                prevNum = nums[i];
            } else {
                out.push(start === prevNum ? `#${start}` : `#${start}-#${prevNum}`);
                start = prevNum = nums[i];
            }
        }
        out.push(start === prevNum ? `#${start}` : `#${start}-#${prevNum}`);
        return out.length > 6 ? out.slice(0, 6).join(', ') + ` 等 ${out.length} 段` : out.join(', ');
    }

    function parseFloorNum(val) {
        const trimmed = String(val ?? '').trim();
        if (trimmed === '') return null;
        const n = parseInt(trimmed, 10);
        return Number.isFinite(n) ? n : null;
    }

    function getHiddenFloorIndices(chat) {
        const hiddenIdx = [];
        if (!Array.isArray(chat)) return hiddenIdx;
        for (let i = 0; i < chat.length; i++) {
            if (chat[i]?.is_system) hiddenIdx.push(i);
        }
        return hiddenIdx;
    }

    function refreshHideFloorUi(rootEl) {
        const scope = rootEl || document.getElementById('panel');
        if (!scope) return;
        const statEl = scope.querySelector('#hide-floor-stat');
        const listEl = scope.querySelector('#hide-floor-list');
        const toInp = scope.querySelector('#hide-to');
        const ctx = window.SillyTavern?.getContext?.();
        const chat = Array.isArray(ctx?.chat) ? ctx.chat : null;
        if (!chat || chat.length === 0) {
            if (statEl) statEl.textContent = '未打开聊天';
            if (listEl) listEl.style.display = 'none';
            return;
        }
        const maxIdx = chat.length - 1;
        const hiddenIdx = getHiddenFloorIndices(chat);
        if (statEl) statEl.textContent = `共 #0~#${maxIdx}楼 · 已隐藏 ${hiddenIdx.length} 楼`;
        if (toInp) { toInp.max = String(maxIdx); toInp.placeholder = String(maxIdx); }
        if (listEl) {
            if (hiddenIdx.length > 0) {
                listEl.textContent = `已隐藏：${formatHiddenRanges(hiddenIdx)}`;
                listEl.style.display = 'block';
            } else {
                listEl.textContent = '';
                listEl.style.display = 'none';
            }
        }
    }

    async function runHideFloorActions(actions, makeMsg) {
        if (isApplyingHideFloor) return;
        const ctx = window.SillyTavern?.getContext?.();
        const chat = Array.isArray(ctx?.chat) ? ctx.chat : null;
        if (!chat || chat.length === 0) {
            showToast('未打开聊天或没有楼层');
            return;
        }
        const maxIdx = chat.length - 1;
        const cardEl = document.getElementById('hide-floor-card');
        isApplyingHideFloor = true;
        cardEl?.querySelectorAll('button').forEach(b => { b.disabled = true; b.style.opacity = '0.55'; });
        let changed = 0;
        try {
            for (const a of actions) {
                const start = Math.max(0, Math.min(Math.min(a.lo, a.hi), maxIdx));
                const end = Math.max(0, Math.min(Math.max(a.lo, a.hi), maxIdx));
                for (let i = start; i <= end; i++) {
                    if (!chat[i]) continue;
                    if (Boolean(chat[i].is_system) !== a.hide) {
                        chat[i].is_system = a.hide;
                        changed++;
                    }
                    const mesEl = document.querySelector(`#chat .mes[mesid="${i}"]`) || document.querySelector(`.mes[mesid="${i}"]`);
                    if (mesEl) mesEl.setAttribute('is_system', a.hide ? 'true' : 'false');
                }
            }
            if (typeof ctx.saveChat === 'function') await ctx.saveChat();
            else if (typeof ctx.saveChatDebounced === 'function') ctx.saveChatDebounced();
            refreshHideFloorUi();
            showToast(makeMsg(changed, maxIdx));
        } catch (err) {
            console.error('[折纸集] 隐藏楼层失败:', err);
            showToast('操作失败，请刷新后重试');
        } finally {
            isApplyingHideFloor = false;
            cardEl?.querySelectorAll('button').forEach(b => { b.disabled = false; b.style.opacity = ''; });
        }
    }

    function resetAllPreserveSkin() {
        if (!confirm('确定要重置折纸集吗？\n\n这会清空所有自定义分类、条目卡片和回收站并恢复初始状态（已固定的悬浮球皮肤会完整保留）。')) return;
        const keptSkin = JSON.parse(JSON.stringify(s.floatSkin || { url: '', size: 50, borderless: true, saved: [] }));
        s.categories = [
            { id: 'cat_memory', name: '回忆', subs: [] },
            { id: 'cat_pack', name: '楼层', subs: [] },
            { id: 'cat_emoji', name: '表情包', subs: [] },
            { id: 'cat_cmd', name: '番外指令', subs: [] }
        ];
        s.items = [];
        s.trash = [];
        s.packProgress = {};
        hideFloorDraft = { from: '', to: '' };
        s.activeCatId = 'cat_memory';
        s.activeSubId = '';
        s.floatSkin = keptSkin;
        em = false;
        cv = 'list';
        save();
        render();
        showToast('已重置为初始状态（已保留悬浮球皮肤）');
    }

    function addSubCategory(cat) {
        if (!cat) return;
        const n = prompt(`在「${cat.name}」下新建子分类（如：开心、难过）：`);
        if (!n || !n.trim()) return;
        const ns = { id: uid('sub'), name: n.trim() }; cat.subs.push(ns); s.activeSubId = ns.id; save(); render();
    }

    function buildFloorConsoleHtml() {
        const ctx = window.SillyTavern?.getContext?.();
        const chat = Array.isArray(ctx?.chat) ? ctx.chat : null;
        const total = chat ? chat.length : 0;
        const maxIdx = Math.max(0, total - 1);
        const hiddenIdx = getHiddenFloorIndices(chat);
        const hideStatText = total > 0 ? `共 #0~#${maxIdx}楼 · 已隐藏 ${hiddenIdx.length} 楼` : '未打开聊天';
        const hideListHtml = hiddenIdx.length > 0
            ? `<div id="hide-floor-list" style="font-size:11px;color:#9fc2f8;word-break:break-all;">已隐藏：${esc(formatHiddenRanges(hiddenIdx))}</div>`
            : `<div id="hide-floor-list" style="display:none;font-size:11px;color:#9fc2f8;word-break:break-all;"></div>`;
        return `<div class="pack-card jump-card"><div class="pack-hd" style="color:#ffd166;"><span style="display:inline-flex;align-items:center;gap:5px;">${ICON_LOCATE(13)}<span>楼层直达跳转</span></span><span>${total > 0 ? `共 #0~#${maxIdx}楼` : '未打开聊天'}</span></div><div class="pack-range"><span>跳至 #</span><input class="pack-num" type="number" id="jump-floor-inp" min="0" max="${maxIdx}" placeholder="楼号"><button class="feb-btn gold" id="jump-floor-go" style="padding:4px 10px;">跳转</button><button class="feb-btn" id="jump-top">最顶 #0</button><button class="feb-btn" id="jump-mid">中间</button><button class="feb-btn" id="jump-end">最新</button></div></div><div class="pack-card" id="hide-floor-card"><div class="pack-hd"><span style="display:inline-flex;align-items:center;gap:5px;">${ICON_EYE_OFF(13)}<span>隐藏楼层</span></span><span id="hide-floor-stat" style="font-size:11px;font-weight:400;color:#c9dcf8;">${hideStatText}</span></div>${hideListHtml}<div class="pack-range"><span>从 #</span><input class="pack-num" type="number" inputmode="numeric" id="hide-from" min="0" max="${maxIdx}" placeholder="0" value="${esc(hideFloorDraft.from)}"><span>到 #</span><input class="pack-num" type="number" inputmode="numeric" id="hide-to" min="0" max="${maxIdx}" placeholder="${maxIdx}" value="${esc(hideFloorDraft.to)}"><span>楼</span></div><div class="pack-quick"><button type="button" class="feb-btn on" id="hide-do-btn" style="padding:4px 11px;">隐藏</button><button type="button" class="feb-btn" id="hide-undo-btn" style="padding:4px 11px;">取消隐藏</button><button type="button" class="feb-btn" id="hide-all-btn" style="padding:4px 11px;background:rgba(68,176,134,.32);border-color:rgba(110,215,170,.6);">全部显示</button></div><div class="pack-quick" style="align-items:center;"><span style="font-size:11px;color:#b8c7e0;">快捷：</span><button type="button" class="feb-btn" id="hide-keep-10" style="padding:3px 9px;border-radius:10px;">留近 10 楼</button><button type="button" class="feb-btn" id="hide-keep-20" style="padding:3px 9px;border-radius:10px;">留近 20 楼</button></div><div class="pack-tip">只对 AI 隐藏（等同 /hide），不删聊天记录，随时可点「全部显示」恢复。</div></div>`;
    }

    function buildPinBtnHtml() {
        const pinned = Boolean(s.floatSkin?.pinned);
        const title = pinned ? '已钉住悬浮球（点击取消）' : '钉住悬浮球（不自动回弹半隐）';
        const btnStyle = pinned
            ? 'color:#ffd166;border-color:rgba(255,209,102,.82);background:rgba(255,209,102,.2);box-shadow:0 0 8px rgba(255,209,102,.35);'
            : 'opacity:.78;';
        const rot = pinned ? '0' : '32';
        return `<button class="eye-btn" id="eye-pin" title="${title}" style="${btnStyle}"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="display:block;transform:rotate(${rot}deg);transition:transform .2s;"><path d="M12 17v5"/><path d="M9 10.76a2 2 0 0 1-1.11 1.79l-1.78.9A2 2 0 0 0 5 15.24V16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-.76a2 2 0 0 0-1.11-1.79l-1.78-.9A2 2 0 0 1 15 10.76V7a1 1 0 0 1 1-1 2 2 0 0 0 0-4H8a2 2 0 0 0 0 4 1 1 0 0 1 1 1z"/></svg></button>`;
    }

    function bindPinBtn(p) {
        p.querySelector('#eye-pin')?.addEventListener('click', () => {
            if (!s.floatSkin) s.floatSkin = { url: '', size: 50, borderless: true, saved: [] };
            s.floatSkin.pinned = !s.floatSkin.pinned;
            if (s.floatSkin.pinned) {
                const sz = Math.min(Math.max(32, Number(s.floatSkin?.size) || 50), 100);
                const isLeft = s.eyePosV2?.side === 'left';
                const py = Number.isFinite(s.eyePosV2?.y) ? s.eyePosV2.y : Math.round(window.innerHeight * 0.5);
                s.floatSkin.pinPos = {
                    x: isLeft ? 18 : Math.max(18, window.innerWidth - sz - 18),
                    y: py
                };
            }
            save();
            if (window._febEyeEl) setEyeStyle(window._febEyeEl, window._febEyeEl.style.display !== 'none');
            render();
            showToast(s.floatSkin.pinned ? '已钉住：不自动回弹半隐，可自由拖动' : '已取消钉住：拖动后自动回弹贴边');
        });
    }

    function render() {
        const p = document.getElementById('panel'); if (!p) return;
        if (cv === 'trash') { renderTrash(p); return; }
        const curCat = s.categories.find(c => c.id === s.activeCatId);
        const isImgCat = curCat && (curCat.name.includes('表情') || curCat.name.toLowerCase().includes('emoji') || curCat.name.toLowerCase().includes('pic'));
        const isMemoryCat = curCat && (curCat.id === 'cat_memory' || curCat.name === '回忆');
        const isPackCat = curCat && (curCat.id === 'cat_pack' || curCat.name === '楼层' || curCat.name === '楼层/摘要');
        const visibleSubs = (curCat?.subs || []).filter(sub =>
            !isPackCat ||
            (sub.id !== 'sub_pack_story' && sub.id !== 'sub_pack_summary') ||
            s.items.some(it => it.catId === curCat.id && it.subId === sub.id)
        );
        if (isPackCat && s.activeSubId && !visibleSubs.some(sub => sub.id === s.activeSubId)) {
            s.activeSubId = '';
        }
        const ai = s.items.filter(i => i.catId === s.activeCatId && (!s.activeSubId || i.subId === s.activeSubId));
        const th = s.categories.map(c => `<div class="tab ${c.id === s.activeCatId ? 'on' : ''}" data-c="${c.id}">${esc(c.name)}${em && c.id !== 'cat_memory' && c.id !== 'cat_pack' && s.categories.length > 1 ? `<span class="t-del" data-dc="${c.id}">×</span>` : ''}</div>`).join('');
        const wrapOn = Boolean(s.stickerWrap?.enabled);
        const wrapSwitchHtml = isImgCat
            ? `<div style="margin-left:auto;display:inline-flex;align-items:center;gap:3px;flex-shrink:0;"><button class="feb-btn ${wrapOn ? 'gold' : ''}" id="tog-bqb-wrap" style="padding:2px 7px;font-size:10px;border-radius:10px;" title="切换点击表情包时的发送格式">${wrapOn ? '“&lt;bqb&gt;”包裹' : '原样发送'}</button><button class="feb-btn" id="cfg-bqb-wrap" style="padding:2px 5px;font-size:10px;border-radius:10px;" title="自定义包裹标签">${ICON_EDIT(10)}</button></div>`
            : '';
        let subBarHtml = ((curCat && visibleSubs.length > 0) || isImgCat)
            ? `<div class="sub-tabs" style="align-items:center;"><div class="sub-tab ${!s.activeSubId ? 'on' : ''}" data-sc="">全部</div>${visibleSubs.map(sub => `<div class="sub-tab ${s.activeSubId === sub.id ? 'on' : ''}" data-sc="${sub.id}">${esc(sub.name)}${em ? `<span class="st-del" data-ds="${sub.id}">×</span>` : ''}</div>`).join('')}<button class="feb-btn" id="add-sub-inline" style="padding:1px 6px;font-size:11px;border-radius:10px;">+</button>${wrapSwitchHtml}</div>`
            : '';
        const packPanelHtml = isPackCat ? buildFloorConsoleHtml() : '';
        let bh = '';
        if (ai.length === 0) {
            bh = isPackCat ? packPanelHtml
                : (isMemoryCat ? '<div class="empty">还没有收藏回忆，去酒馆消息右上角点小铅笔旁的金色书签试试吧</div>' : '<div class="empty">空的，点上方「+ 添加」存入内容</div>');
        } else if (isImgCat) {
            bh = `<div class="img-section"><div class="img-row">${ai.map(i => `<div class="feb-item img" data-i="${i.id}"><div class="img-corner-acts"><button class="img-mini-btn" title="编辑" data-a="ed">${ICON_EDIT(11)}</button><button class="img-mini-btn" title="删除" data-a="del">${ICON_DEL(11)}</button></div><img src="${esc(getImgSrc(i.content))}" referrerpolicy="no-referrer" loading="lazy"><div class="lbl">${esc(i.label?.trim() || '表情')}</div></div>`).join('')}</div></div>`;
        } else {
            bh = `${packPanelHtml}<div class="txt-section">${ai.map(i => {
                const isPhoneOnly = Boolean(i.phoneHtml) && !i.content, displayTxt = i.label?.trim() ? `【${i.label.trim()}】\n${i.content}` : (i.content || '');
                const subObj = curCat?.subs.find(sub => sub.id === i.subId), subTag = subObj ? `<span class="sub-badge">${esc(subObj.name)}</span>` : '';
                const metaLeft = i.author ? `${esc(i.author)} ${esc(i.floor || '')} · ${i.editTime || ''}` : (i.editTime ? `编辑:${i.editTime}` : '');
                const timeTag = (metaLeft || subTag) ? `<div class="time-tag"><span>${metaLeft}</span>${subTag}</div>` : '';
                const insBtn = i.content ? `<button class="i-btn ins" title="填入酒馆输入框" data-a="ins">${ICON_INS(13)}</button><button class="i-btn cpy cpy-pill" title="复制到手机剪贴板" data-a="copy">${ICON_COPY(12)}<span>复制</span></button>` : '';
                const imgGenBtn = (isMemoryCat && i.content) ? `<button class="i-btn img-gen" data-a="diy">${ICON_IMG(12)}<span>存图</span></button>` : '';
                const phoneGenBtn = i.phoneHtml ? `<button class="i-btn phone-gen" data-a="pimg">${ICON_PHONE(12)}<span>长截屏</span></button><button class="i-btn" style="background:rgba(70,195,155,.26);border-color:rgba(120,235,195,.55);text-shadow:var(--feb-shd);" data-a="phtml">${ICON_HTML_FILE(12)}<span>存网页</span></button>` : '';
                const zoomPhoneBtn = isPhoneOnly ? `<button class="i-btn img-gen" data-a="zoom">${ICON_ZOOM(12)}<span>大屏</span></button>` : '';
                return `<div class="feb-item txt" data-i="${i.id}"><div class="tool"><div style="display:flex;gap:4px;align-items:center;flex-wrap:wrap;">${insBtn}${imgGenBtn}${phoneGenBtn}${zoomPhoneBtn}</div><div style="display:flex;gap:4px"><button class="i-btn del-sub" title="删除" data-a="del">${ICON_DEL(13)}</button><button class="i-btn ed" title="编辑" data-a="ed">${ICON_EDIT(13)}</button></div></div>${timeTag}${(!isPhoneOnly && displayTxt) ? `<div class="lbl">${esc(displayTxt)}</div>` : ''}${i.phoneHtml ? `<div class="mem-phone-tag"><span>渲染小手机（框内可滑）</span></div><div class="mem-phone-box">${buildPhoneIframeHtml(i.phoneHtml, false)}</div>` : ''}</div>`;
            }).join('')}</div>`;
        }
        p.innerHTML = `<div class="hd-title-row">${buildPinBtnHtml()}<div class="hd-title" id="drag-handle">折纸集</div><button class="close-x" id="cls" title="收起为悬浮球">×</button></div><div class="hd-tools"><button class="feb-btn" id="add-i">+ 添加</button><button class="feb-btn" id="add-sc">+ 子分类</button><button class="feb-btn gold" id="skin-cfg">${ICON_SKIN(12)}<span>皮肤</span></button><button class="feb-btn" id="go-trash">${ICON_TRASH_BIN(12)}<span>回收站</span></button><button class="feb-btn ${em ? 'on' : ''}" id="tog-ed">${em ? '完成' : '管理'}</button></div><div class="tabs">${th}<button class="feb-btn" id="add-c" style="padding:2px 8px;">+</button></div>${subBarHtml}<div class="body">${bh}</div>${em ? `<div class="b-bar"><button class="feb-btn danger" id="reset-all">重置</button><div style="display:flex;gap:4px"><button class="feb-btn" id="exp">导出</button><button class="feb-btn" id="imp">导入</button><input type="file" id="f-inp" accept=".json" style="display:none"></div></div>` : ''}`;
        bindDrag(p); bindResize(p); bind(p); bindPinBtn(p);
    }

    function bindDrag(p) {
        const handle = p.querySelector('#drag-handle'); if (!handle) return;
        let sx = 0, sy = 0, ox = 0, oy = 0, dragging = false;
        handle.onpointerdown = e => { dragging = true; try { handle.setPointerCapture(e.pointerId); } catch (err) {} sx = e.clientX; sy = e.clientY; ox = s.panelPos.x; oy = s.panelPos.y; };
        handle.onpointermove = e => { if (!dragging) return; s.panelPos.x = Math.min(Math.max(4, ox + (e.clientX - sx)), Math.max(4, window.innerWidth - p.offsetWidth - 4)); s.panelPos.y = Math.min(Math.max(4, oy + (e.clientY - sy)), Math.max(4, window.innerHeight - p.offsetHeight - 4)); p.style.left = s.panelPos.x + 'px'; p.style.top = s.panelPos.y + 'px'; };
        const endDrag = e => { if (!dragging) return; dragging = false; try { if (handle.hasPointerCapture(e.pointerId)) handle.releasePointerCapture(e.pointerId); } catch (err) {} save(); };
        handle.onpointerup = endDrag; handle.onpointercancel = endDrag;
    }

    function bindResize(p) {
        [{ cls: 'rz-r', dir: 'r' }, { cls: 'rz-b', dir: 'b' }, { cls: 'rz-l', dir: 'l' }, { cls: 'rz-t', dir: 't' }, { cls: 'rz-br', dir: 'br' }, { cls: 'rz-bl', dir: 'bl' }].forEach(h => {
            const el = document.createElement('div'); el.className = `rz-handle ${h.cls}`; p.appendChild(el);
            let sx = 0, sy = 0, sw = 0, sh = 0, sl = 0, st = 0, resizing = false;
            el.onpointerdown = e => { e.stopPropagation(); resizing = true; try { el.setPointerCapture(e.pointerId); } catch (err) {} sx = e.clientX; sy = e.clientY; sw = p.offsetWidth; sh = p.offsetHeight; sl = s.panelPos.x; st = s.panelPos.y; };
            el.onpointermove = e => {
                if (!resizing) return;
                const dx = e.clientX - sx, dy = e.clientY - sy, minW = 210, minH = 220, maxW = window.innerWidth - 12, maxH = window.innerHeight - 12;
                let nw = sw, nh = sh, nx = sl, ny = st;
                if (h.dir.includes('r')) nw = Math.min(Math.max(minW, sw + dx), maxW - sl);
                if (h.dir.includes('l')) { nw = Math.min(Math.max(minW, sw - dx), sl + sw - 6); nx = sl + (sw - nw); }
                if (h.dir.includes('b')) nh = Math.min(Math.max(minH, sh + dy), maxH - st);
                if (h.dir.includes('t')) { nh = Math.min(Math.max(minH, sh - dy), st + sh - 6); ny = st + (sh - nh); }
                s.panelSize = { w: Math.round(nw), h: Math.round(nh) }; s.panelPos = { x: Math.round(nx), y: Math.round(ny) };
                p.style.width = s.panelSize.w + 'px'; p.style.height = s.panelSize.h + 'px'; p.style.left = s.panelPos.x + 'px'; p.style.top = s.panelPos.y + 'px';
            };
            const endResize = e => { if (!resizing) return; resizing = false; try { if (el.hasPointerCapture(e.pointerId)) el.releasePointerCapture(e.pointerId); } catch (err) {} save(); };
            el.onpointerup = endResize; el.onpointercancel = endResize;
        });
    }

    function renderTrash(p) {
        let bh = (!s.trash || s.trash.length === 0) ? '<div class="empty">回收站是空的~</div>' : `<div>${[...s.trash].reverse().map((i, revIdx) => {
            const realIdx = s.trash.length - 1 - revIdx, l = i.label?.trim() || i.content || '[渲染小手机]', shortL = l.length > 22 ? l.substring(0, 22) + '...' : l;
            const catObj = s.categories.find(c => c.id === i.catId), subObj = catObj?.subs.find(sub => sub.id === i.subId);
            const originLabel = i.isSkin ? '悬浮球皮肤' : (catObj ? (subObj ? `${catObj.name} · ${subObj.name}` : catObj.name) : '未知');
            const skinThumb = i.isSkin ? `<img src="${esc(getImgSrc(i.skinUrl))}" referrerpolicy="no-referrer" style="width:28px;height:28px;object-fit:contain;border-radius:6px;background:rgba(255,255,255,.06);flex-shrink:0;" />` : '';
            return `<div class="feb-item trash-item"><div class="time-tag"><span>原:${esc(originLabel)}</span><span style="color:#ff9999">删:${i.delTime ? i.delTime.substring(11) : '无'}</span></div><div style="display:flex;align-items:center;gap:8px;margin-top:3px;">${skinThumb}<div class="lbl">${esc(shortL)}</div></div><div class="trash-act"><button class="feb-btn danger" style="padding:2px 6px;font-size:10px" data-tdel="${realIdx}">彻底删除</button><button class="feb-btn on" style="padding:2px 6px;font-size:10px" data-tres="${realIdx}">恢复</button></div></div>`;
        }).join('')}</div>`;
        p.innerHTML = `<div class="hd-title-row">${buildPinBtnHtml()}<div class="hd-title" id="drag-handle">回收站</div><button class="close-x" id="cls" title="收起为悬浮球">×</button></div><div class="hd-tools" style="border-bottom:none;padding-bottom:0;"><button class="feb-btn" id="back-list">返回列表</button></div><div class="body" style="margin-top:8px">${bh}</div>`;
        bindDrag(p); bindResize(p);
        bindPinBtn(p); p.querySelector('#cls').onclick = hideToEye; p.querySelector('#back-list').onclick = () => { cv = 'list'; render(); };
        p.querySelectorAll('.feb-btn[data-tdel]').forEach(b => { b.onclick = e => { e.stopPropagation(); if (confirm('彻底删除无法恢复，确定吗？')) { s.trash.splice(b.dataset.tdel, 1); save(); renderTrash(p); } }; });
        p.querySelectorAll('.feb-btn[data-tres]').forEach(b => { b.onclick = e => { e.stopPropagation(); const item = s.trash.splice(b.dataset.tres, 1)[0]; restoreFromTrash(item); save(); renderTrash(p); showToast(item?.isSkin ? '已恢复到常用皮肤' : '已恢复条目'); }; });
    }

    function bind(p) {
        const curCat = s.categories.find(c => c.id === s.activeCatId);
        p.querySelector('#cls').onclick = hideToEye; p.querySelector('#tog-ed').onclick = () => { em = !em; render(); };
        p.querySelector('#add-i').onclick = () => openEditModal(null); p.querySelector('#add-sc').onclick = () => addSubCategory(curCat);
        p.querySelector('#add-sub-inline')?.addEventListener('click', () => addSubCategory(curCat)); p.querySelector('#go-trash').onclick = () => { cv = 'trash'; render(); };
        p.querySelector('#skin-cfg').onclick = openSkinModal;
        p.querySelector('#reset-all')?.addEventListener('click', resetAllPreserveSkin);
        p.querySelector('#add-c').onclick = () => { const n = prompt('请输入新主分类名称：'); if (!n || !n.trim()) return; const nc = { id: uid('cat'), name: n.trim(), subs: [] }; s.categories.push(nc); s.activeCatId = nc.id; s.activeSubId = ''; save(); render(); };

        p.querySelector('#tog-bqb-wrap')?.addEventListener('click', () => {
            if (!s.stickerWrap) s.stickerWrap = { enabled: false, tpl: '“<bqb> {url} </bqb>”' };
            s.stickerWrap.enabled = !s.stickerWrap.enabled;
            save();
            render();
            showToast(s.stickerWrap.enabled ? '已开启“<bqb>”包裹发送' : '已切换为原样链接发送');
        });
        p.querySelector('#cfg-bqb-wrap')?.addEventListener('click', () => {
            if (!s.stickerWrap) s.stickerWrap = { enabled: false, tpl: '“<bqb> {url} </bqb>”' };
            const curTpl = s.stickerWrap.tpl || '“<bqb> {url} </bqb>”';
            const next = prompt('设置表情包发送包裹格式（{url} 代表链接位置）：', curTpl);
            if (next === null) return;
            const trimmed = next.trim();
            if (!trimmed || !trimmed.includes('{url}')) {
                showToast('格式中需要包含 {url} 占位符');
                return;
            }
            s.stickerWrap.tpl = trimmed;
            s.stickerWrap.enabled = true;
            save();
            render();
            showToast('已更新并开启包裹发送');
        });

        const jumpInp = p.querySelector('#jump-floor-inp');
        if (jumpInp) {
            const getMaxIdx = () => Math.max(0, (window.SillyTavern?.getContext?.()?.chat?.length || 1) - 1);
            p.querySelector('#jump-floor-go')?.addEventListener('click', () => jumpFloorStayOpen(jumpInp.value));
            jumpInp.addEventListener('keydown', e => { if (e.key === 'Enter') jumpFloorStayOpen(jumpInp.value); });
            p.querySelector('#jump-top')?.addEventListener('click', () => { jumpInp.value = 0; jumpFloorStayOpen(0); });
            p.querySelector('#jump-mid')?.addEventListener('click', () => { const m = Math.floor(getMaxIdx() / 2); jumpInp.value = m; jumpFloorStayOpen(m); });
            p.querySelector('#jump-end')?.addEventListener('click', () => { const m = getMaxIdx(); jumpInp.value = m; jumpFloorStayOpen(m); });
        }

        const hideFromInp = p.querySelector('#hide-from'), hideToInp = p.querySelector('#hide-to');
        if (hideFromInp && hideToInp) {
            hideFromInp.addEventListener('input', () => { hideFloorDraft.from = hideFromInp.value; });
            hideToInp.addEventListener('input', () => { hideFloorDraft.to = hideToInp.value; });
            const applyHideRange = (shouldHide) => {
                let a = parseFloorNum(hideFromInp.value), b = parseFloorNum(hideToInp.value);
                if (a === null && b === null) { showToast('请先填写楼层号'); return; }
                if (a === null) a = b;
                if (b === null) b = a;
                let lo = Math.min(a, b), hi = Math.max(a, b);
                const chat = window.SillyTavern?.getContext?.()?.chat;
                if (!Array.isArray(chat) || chat.length === 0) { showToast('未打开聊天或没有楼层'); return; }
                const maxIdx = chat.length - 1;
                if (lo > maxIdx || hi < 0) { showToast(`当前只有 #0~#${maxIdx} 楼`); return; }
                lo = Math.max(0, lo); hi = Math.min(maxIdx, hi);
                const lbl = lo === hi ? `#${lo}` : `#${lo}~#${hi}`;
                runHideFloorActions([{ lo, hi, hide: shouldHide }], (changed) => {
                    if (changed === 0) return shouldHide ? `${lbl} 楼本来就已隐藏` : `${lbl} 楼本来就是显示的`;
                    return shouldHide ? `已隐藏 ${lbl} 楼` : `已恢复显示 ${lbl} 楼`;
                });
            };
            const applyKeepRecent = (keepCount) => {
                const chat = window.SillyTavern?.getContext?.()?.chat;
                if (!Array.isArray(chat) || chat.length === 0) { showToast('未打开聊天或没有楼层'); return; }
                const maxIdx = chat.length - 1;
                const keepStart = Math.max(0, chat.length - keepCount);
                if (keepStart === 0) {
                    runHideFloorActions([{ lo: 0, hi: maxIdx, hide: false }], () => `当前共 ${chat.length} 楼，已全部保持显示`);
                    return;
                }
                hideFloorDraft = { from: '0', to: String(keepStart - 1) };
                hideFromInp.value = hideFloorDraft.from;
                hideToInp.value = hideFloorDraft.to;
                runHideFloorActions(
                    [{ lo: 0, hi: keepStart - 1, hide: true }, { lo: keepStart, hi: maxIdx, hide: false }],
                    () => `已留近 ${keepCount} 楼（隐藏 #0~#${keepStart - 1}）`
                );
            };
            hideFromInp.addEventListener('keydown', e => { if (e.key === 'Enter') applyHideRange(true); });
            hideToInp.addEventListener('keydown', e => { if (e.key === 'Enter') applyHideRange(true); });
            p.querySelector('#hide-do-btn')?.addEventListener('click', () => applyHideRange(true));
            p.querySelector('#hide-undo-btn')?.addEventListener('click', () => applyHideRange(false));
            p.querySelector('#hide-all-btn')?.addEventListener('click', () => {
                const chat = window.SillyTavern?.getContext?.()?.chat;
                if (!Array.isArray(chat) || chat.length === 0) { showToast('未打开聊天或没有楼层'); return; }
                runHideFloorActions([{ lo: 0, hi: chat.length - 1, hide: false }], (changed) => {
                    return changed > 0 ? `已全部显示（恢复了 ${changed} 楼）` : '当前没有被隐藏的楼层';
                });
            });
            p.querySelector('#hide-keep-10')?.addEventListener('click', () => applyKeepRecent(10));
            p.querySelector('#hide-keep-20')?.addEventListener('click', () => applyKeepRecent(20));
        }

        p.querySelectorAll('.tab').forEach(t => {
            t.onclick = e => {
                const d = e.target.closest('.t-del');
                if (d) { if (confirm('删除该主分类会一并删除里面的条目，确定吗？')) { const c = d.dataset.dc; s.categories = s.categories.filter(x => x.id !== c); s.items = s.items.filter(x => x.catId !== c); if (s.activeCatId === c) { s.activeCatId = s.categories[0]?.id || ''; s.activeSubId = ''; } save(); render(); } return; }
                s.activeCatId = t.dataset.c; s.activeSubId = ''; save(); render();
            };
        });
        p.querySelectorAll('.sub-tab').forEach(st => {
            st.onclick = e => {
                const d = e.target.closest('.st-del');
                if (d && curCat) { const subId = d.dataset.ds, subObj = curCat.subs.find(x => x.id === subId); if (confirm(`删除子分类「${subObj?.name || ''}」会一并删除里面的条目，确定吗？`)) { curCat.subs = curCat.subs.filter(x => x.id !== subId); s.items = s.items.filter(it => !(it.catId === curCat.id && it.subId === subId)); if (s.activeSubId === subId) s.activeSubId = ''; save(); render(); } return; }
                s.activeSubId = st.dataset.sc; save(); render();
            };
        });
        p.querySelectorAll('.feb-item').forEach(c => {
            c.onclick = e => {
                if (e.target.closest('.mem-phone-box')) return;
                const it = s.items.find(x => x.id === c.dataset.i); if (!it) return;
                const ab = e.target.closest('[data-a]');
                if (ab) {
                    const a = ab.dataset.a;
                    if (a === 'ins') { ins(it.content); flashBtn(c, '.i-btn.ins', ICON_CHECK(13), ICON_INS(13)); }
                    else if (a === 'copy') { copyToMobileClipboard(it.content); flashBtn(c, '.i-btn.cpy', `${ICON_CHECK(12)}<span>已复制</span>`, `${ICON_COPY(12)}<span>复制</span>`); showToast('已复制到剪贴板'); }
                    else if (a === 'diy') openDiyModal(it);
                    else if (a === 'pimg') exportRenderedPhoneImage(it.phoneHtml);
                    else if (a === 'phtml') {
                        if (ab.dataset.packing === '1' || !it.phoneHtml) return;
                        ab.dataset.packing = '1';
                        const origHtml = ab.innerHTML;
                        ab.textContent = '打包中…';
                        ab.style.opacity = '0.65';
                        exportPhoneHtmlPacked(it.phoneHtml, it)
                            .catch(err => { console.error('[折纸集] 存网页失败:', err); showToast('存网页失败，请重试'); })
                            .finally(() => { ab.dataset.packing = ''; ab.innerHTML = origHtml; ab.style.opacity = ''; });
                    }
                    else if (a === 'zoom') openItemPreview(it);
                    else if (a === 'ed') openEditModal(it.id);
                    else if (a === 'del') { s.items = s.items.filter(x => x.id !== it.id); it.delTime = getNow(); s.trash.push(it); save(); render(); showToast('', it.id); }
                    return;
                }
                const isImgCat = curCat && (curCat.name.includes('表情') || curCat.name.toLowerCase().includes('emoji') || curCat.name.toLowerCase().includes('pic'));
                if (isImgCat) {
                    ins(formatStickerSendText(it.content));
                    c.classList.add('sent');
                    setTimeout(() => c.classList.remove('sent'), 600);
                }
                else openItemPreview(it);
            };
        });
        p.querySelector('#exp')?.addEventListener('click', () => { const b = new Blob([JSON.stringify(s, null, 2)], { type: 'application/json' }), u = URL.createObjectURL(b), a = document.createElement('a'); a.href = u; a.download = `st-origami-notes-backup-${new Date().toISOString().slice(0, 10)}.json`; a.click(); URL.revokeObjectURL(u); });
        const f = p.querySelector('#f-inp'); p.querySelector('#imp')?.addEventListener('click', () => f?.click());
        f?.addEventListener('change', e => {
            const file = e.target.files?.[0]; if (!file) return;
            const r = new FileReader();
            r.onload = () => { try { const pd = JSON.parse(r.result); if (!Array.isArray(pd.categories) || !Array.isArray(pd.items)) throw new Error(); pd.categories.forEach(c => { if (!Array.isArray(c.subs)) c.subs = []; }); s.categories = pd.categories; s.items = pd.items; s.trash = pd.trash || []; s.activeCatId = s.categories[0]?.id || ''; s.activeSubId = ''; save(); render(); showToast('已导入备份'); } catch (err) { alert('备份文件格式有误！'); } };
            r.readAsText(file);
        });
    }

    const boot = () => { load(); init(); injectMessageButtons(); injectWandMenu(); new MutationObserver(() => { injectMessageButtons(); injectWandMenu(); }).observe(document.body, { childList: true, subtree: true }); };
    if (window.jQuery) window.jQuery(boot); else if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})();
// === 第9段结束 ===
