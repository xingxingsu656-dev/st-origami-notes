// === 第1段开始 ===
(() => {
    const M = 'st_feb_box_v34';
    const EYE_OPEN_SVG = `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>`;
    const getEyeHideSvg = (sz = 22) => `<svg width="${sz}" height="${sz}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>`;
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
#eye-float{-webkit-tap-highlight-color:transparent!important;touch-action:none!important;user-select:none!important;transition:transform .16s ease!important}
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
.skin-box{background:#1b1d26!important;color:#f0f0f0!important;width:100%!important;max-width:400px!important;border-radius:14px!important;border:1px solid rgba(255,209,102,.35)!important;display:flex!important;flex-direction:column!important;overflow:hidden!important;box-shadow:0 12px 36px rgba(0,0,0,.92)!important;font-size:12px!important;padding:14px!important;box-sizing:border-box!important;gap:11px!important}
.skin-prev-area{height:124px;border-radius:10px;background:radial-gradient(circle at center,#252936 0%,#12141c 100%);border:1px dashed rgba(255,255,255,.2);display:flex;align-items:center;justify-content:center;overflow:hidden}
.skin-slider-wrap{display:flex;align-items:center;gap:10px;padding:4px 0}
.feb-range{-webkit-appearance:none;appearance:none;flex:1;height:6px;border-radius:99px;background:rgba(255,255,255,.16);outline:none;touch-action:pan-x;cursor:pointer}
.feb-range::-webkit-slider-thumb{-webkit-appearance:none;appearance:none;width:18px;height:18px;border-radius:50%;background:#ffd166;border:2px solid #1b1d26;box-shadow:0 0 0 2px rgba(255,209,102,.4),0 2px 5px rgba(0,0,0,.6);cursor:pointer}
.feb-range::-moz-range-thumb{width:18px;height:18px;border-radius:50%;background:#ffd166;border:2px solid #1b1d26;box-shadow:0 0 0 2px rgba(255,209,102,.4),0 2px 5px rgba(0,0,0,.6);cursor:pointer}
.skin-size-val{min-width:44px;text-align:right;font-variant-numeric:tabular-nums;color:#ffd166;font-weight:600;font-size:11.5px}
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
.diy-preview-wrap{flex:0 0 47%!important;height:47%!important;min-height:160px!important;background:#101116!important;padding:28px 14px 36px!important;overflow-y:auto!important;-webkit-overflow-scrolling:touch!important;touch-action:pan-y!important;display:block!important;text-align:center!important;border-bottom:1px solid rgba(255,255,255,.15)!important;box-sizing:border-box!important}
.diy-stage{position:relative;display:inline-block;width:90%;max-width:360px;line-height:0;overflow:visible;border-radius:6px;box-shadow:0 8px 26px rgba(0,0,0,.72)}
.diy-stage img.base-layer{width:100%!important;height:auto!important;display:block!important;border-radius:6px;user-select:none;-webkit-user-select:none}
.diy-stage img.text-layer{position:absolute!important;inset:0!important;width:100%!important;height:100%!important;pointer-events:none!important;z-index:10!important}
.diy-stage.locked .diy-stk-node{pointer-events:none!important}
.diy-stk-node{position:absolute;touch-action:none;user-select:none;-webkit-user-select:none;cursor:grab;box-sizing:border-box;background:transparent!important;border:none!important;box-shadow:none!important}
.diy-stk-node.sel{outline:1.5px dashed #ffd166;outline-offset:2px}
.diy-stk-node img{width:100%;height:100%;object-fit:fill;display:block;pointer-events:none;background:transparent!important;border:none!important;box-shadow:none!important}
.diy-stk-handle{position:absolute;right:-8px;bottom:-8px;width:18px;height:18px;border-radius:50%;background:#ffd166;border:2px solid #1b1d26;box-shadow:0 2px 6px rgba(0,0,0,.7);touch-action:none;cursor:nwse-resize;z-index:20}
.diy-tip{font-size:11px;color:#ffd166;margin-top:12px;text-align:center}
.diy-controls{flex:1 1 auto!important;min-height:0!important;padding:12px 14px!important;overflow-y:auto!important;-webkit-overflow-scrolling:touch!important;touch-action:pan-y!important;display:flex!important;flex-direction:column!important;gap:10px!important}
.diy-row{display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;flex-shrink:0}
.diy-row-lbl{color:#bbb;font-size:11px;min-width:56px}.diy-pills{display:flex;gap:6px;flex-wrap:wrap;flex:1}
.diy-pill{padding:5px 9px;border-radius:6px;background:rgba(255,255,255,.08);border:1px solid rgba(255,255,255,.16);color:#eee;font-size:11px;cursor:pointer}
.diy-pill.on{background:rgba(100,155,255,.35);border-color:rgba(130,180,255,.85);font-weight:600}
.diy-pill.gold-on{background:rgba(255,209,102,.22);border-color:#ffd166;color:#ffd166;font-weight:600}
.stk-panel{background:rgba(255,255,255,.04);border:1px solid rgba(255,209,102,.28);border-radius:9px;padding:8px 10px;display:flex;flex-direction:column;gap:7px;flex-shrink:0}
.stk-slider-row{display:flex;align-items:center;gap:8px;font-size:11px;color:#d6dce8}
.stk-slider-row span.sl-lbl{min-width:34px;color:#bbb}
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
        theme: 'cream', texture: 'newspaper', border: 'ornate',
        font: 'serif', fontSize: 16, paraSpacing: 'tight',
        showAuthor: true, showDate: true,
        customBg: '#f4ebd4', customInk: '#362c20', wallpaperUrl: ''
    };

    const NO_LINE_START = new Set([...'，。！？；：、”’》）」』】）.,!?;:)]}>…—~·']);

    let s = null, em = false, cv = 'list', eid = null, pc = '', prevItem = null;
    let lastDeletedId = null, toastTimer = null, countdownTimer = null;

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
                floatSkin: { url: '', size: 54, borderless: true },
                activeCatId: 'cat_memory', activeSubId: '',
                categories: [
                    { id: 'cat_memory', name: '回忆', subs: [] },
                    { id: 'cat_pack', name: '楼层/摘要', subs: [{ id: 'sub_pack_story', name: '正文内容打包' }, { id: 'sub_pack_summary', name: '摘要内容打包' }] },
                    { id: 'cat_emoji', name: '表情包', subs: [{ id: 'sub_happy', name: '开心' }, { id: 'sub_sad', name: '难过' }, { id: 'sub_super', name: '超级' }] },
                    { id: 'cat_kaomoji', name: '颜文字', subs: [] },
                    { id: 'cat_cmd', name: '常用指令', subs: [] }
                ],
                items: [{ id: 'd1', catId: 'cat_kaomoji', subId: '', label: '委屈', content: '(´；ω；`)', editTime: getNow() }]
            };
        }
        if (!s.trash) s.trash = [];
        if (!s.packProgress) s.packProgress = {};
        if (!s.panelSize || typeof s.panelSize.w !== 'number') s.panelSize = { w: 280, h: 350 };
        s.floatSkin = Object.assign({ url: '', size: 54, borderless: true }, s.floatSkin || {});
        s.paperStyle = Object.assign({}, DEFAULT_PAPER_STYLE, s.paperStyle || {});
        if (!s.categories.some(c => c.id === 'cat_memory' || c.name === '回忆')) {
            s.categories.unshift({ id: 'cat_memory', name: '回忆', subs: [] });
        }
        if (!s.categories.some(c => c.id === 'cat_pack' || c.name === '楼层/摘要')) {
            s.categories.splice(1, 0, { id: 'cat_pack', name: '楼层/摘要', subs: [{ id: 'sub_pack_story', name: '正文内容打包' }, { id: 'sub_pack_summary', name: '摘要内容打包' }] });
        }
        s.categories.forEach(c => { if (!Array.isArray(c.subs)) c.subs = []; });
        if (!s.categories.some(c => c.id === s.activeCatId)) { s.activeCatId = s.categories[0].id; s.activeSubId = ''; }
        const curCat = s.categories.find(c => c.id === s.activeCatId);
        if (s.activeSubId && !curCat?.subs.some(sub => sub.id === s.activeSubId)) s.activeSubId = '';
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
            ta.focus();
            ta.select();
            ta.setSelectionRange(0, ta.value.length);
            ok = document.execCommand('copy');
            document.body.removeChild(ta);
        } catch (e) {}
        if (navigator.clipboard?.writeText) {
            navigator.clipboard.writeText(text).catch(() => {});
            ok = true;
        }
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
        const topLevel = candidates.filter(el => !candidates.some(other => other !== el && other.contains(el)));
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
                if (/^(时间|地点|摘要|事件|剧情|经过|状态|物品|线索)[：:\s]/.test(t) || t.length > 42) {
                    skipPersonBlock = false;
                } else {
                    continue;
                }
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
        if (!targetEl) {
            showToast(`未找到 #${target} 楼`);
            return;
        }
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
        if (chunks.length === 0) {
            showToast(mode === 'summary' ? '未检测到摘要' : '未检测到正文');
            return;
        }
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
        s.items.unshift({
            id: uid('pack'),
            catId: packCat.id,
            subId: targetSubId,
            label: `#${sf}~#${ef}楼 ${modeLabel}（共${chunks.length}楼·约${finalStr.length}字）`,
            content: finalStr,
            editTime: getNow()
        });
        s.packProgress[getCurrentChatKey()] = ef;
        if (s.activeCatId === packCat.id && s.activeSubId && s.activeSubId !== targetSubId) {
            s.activeSubId = targetSubId;
        }
        save();
        render();
        showToast('已打包生成卡片');
    }

    function showToast(msg, undoId = null) {
        lastDeletedId = undoId;
        const t = document.getElementById('st-feb-toast');
        const txt = document.getElementById('toast-txt');
        const undoBtn = document.getElementById('undo-b');
        const bar = document.getElementById('toast-bar');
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
            toastTimer = setTimeout(() => {
                t.classList.remove('show');
                if (bar) bar.classList.remove('active');
                lastDeletedId = null;
                if (countdownTimer) clearInterval(countdownTimer);
            }, 4000);
        } else {
            undoBtn.style.display = 'none';
            txt.textContent = msg;
            t.classList.add('show');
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
        if (phoneHtml) {
            s.items.unshift({ id: uid('mem_p'), catId: memCat.id, subId: '', label: '小手机聊天', author, floor, content: '', phoneHtml, editTime: now });
        }
        if (cleaned) {
            s.items.unshift({ id: uid('mem'), catId: memCat.id, subId: '', label: '', author, floor, content: cleaned, phoneHtml: '', editTime: now });
        }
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
    document.addEventListener('focusin', e => {
        if (isEditableEl(e.target)) { lastEditTarget = e.target; lastEditFrame = null; }
    }, true);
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
            } catch (e) {
                copyToMobileClipboard(c);
                showToast('已复制到剪贴板');
                return;
            }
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
        if (setter) setter.call(t, nextVal);
        else t.value = nextVal;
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

    function setEyeStyle(eyeFloat, visible) {
        if (!eyeFloat) return;
        const skinUrl = getImgSrc(s.floatSkin?.url || '');
        const hasCustom = Boolean(skinUrl);
        const sz = Math.min(Math.max(32, Number(s.floatSkin?.size) || 54), 100);
        const borderless = hasCustom && (s.floatSkin?.borderless !== false);
        const maxX = Math.max(8, window.innerWidth - sz - 8);
        const maxY = Math.max(50, window.innerHeight - sz - 10);
        let posCss = `left:16px !important; bottom:145px !important; right:auto !important; top:auto !important;`;
        if (s.eyePosV2 && Number.isFinite(s.eyePosV2.x) && Number.isFinite(s.eyePosV2.y)) {
            s.eyePosV2 = { x: Math.min(Math.max(8, s.eyePosV2.x), maxX), y: Math.min(Math.max(50, s.eyePosV2.y), maxY) };
            posCss = `left:${s.eyePosV2.x}px !important; top:${s.eyePosV2.y}px !important; right:auto !important; bottom:auto !important;`;
        }
        if (hasCustom) {
            eyeFloat.innerHTML = `<img src="${esc(skinUrl)}" referrerpolicy="no-referrer" style="width:100%;height:100%;object-fit:contain;pointer-events:none;display:block;border-radius:${borderless ? '10px' : '50%'};" />`;
        } else {
            eyeFloat.innerHTML = getEyeHideSvg(Math.round(sz * 0.48));
        }
        const lookCss = borderless
            ? `border-radius:10px !important; background:transparent !important; border:none !important; box-shadow:none !important; filter:drop-shadow(0 3px 8px rgba(0,0,0,0.65)) !important;`
            : `border-radius:50% !important; background:rgba(22,24,34,0.88) !important; border:2px solid #ffd166 !important; color:#ffd166 !important; box-shadow:0 4px 16px rgba(0,0,0,0.65) !important; filter:none !important; overflow:hidden !important;`;
        eyeFloat.style.cssText = `position:fixed !important; ${posCss} width:${sz}px !important; height:${sz}px !important; ${lookCss} display:${visible ? 'flex' : 'none'} !important; align-items:center !important; justify-content:center !important; cursor:grab !important; user-select:none !important; -webkit-tap-highlight-color:transparent !important; touch-action:none !important; z-index:2147483646 !important;`;
    }

    function applyPanelRect(p) {
        const maxW = Math.max(210, window.innerWidth - 12);
        const maxH = Math.max(220, window.innerHeight - 16);
        const w = Math.min(Math.max(210, s.panelSize.w || 280), maxW);
        const h = Math.min(Math.max(220, s.panelSize.h || 350), maxH);
        s.panelSize = { w, h };
        if (!s.panelPos || !Number.isFinite(s.panelPos.x)) {
            s.panelPos = { x: Math.max(6, Math.round((window.innerWidth - w) / 2)), y: Math.max(8, Math.round((window.innerHeight - h) / 2)) };
        }
        const x = Math.min(Math.max(4, s.panelPos.x), Math.max(4, window.innerWidth - w - 4));
        const y = Math.min(Math.max(4, s.panelPos.y), Math.max(4, window.innerHeight - h - 4));
        s.panelPos = { x, y };
        p.style.width = w + 'px'; p.style.height = h + 'px'; p.style.left = x + 'px'; p.style.top = y + 'px';
    }

    function hideToEye() {
        const ov = document.getElementById('ov'), eyeFloat = document.getElementById('eye-float');
        if (!eyeFloat) return;
        ov?.classList.remove('open');
        setEyeStyle(eyeFloat, true);
        save();
    }

    function openFromEye() {
        const p = document.getElementById('panel'), ov = document.getElementById('ov'), eyeFloat = document.getElementById('eye-float');
        if (!p || !ov || !eyeFloat) return;
        setEyeStyle(eyeFloat, false);
        cv = 'list'; eid = null; render(); applyPanelRect(p); ov.classList.add('open'); save();
    }

    async function exportRenderedPhoneImage(phoneHtml) {
        if (!phoneHtml) return;
        showToast('正在生成长截屏');
        let docHtml = String(phoneHtml);
        const expandCss = `<style>
            *,*::before,*::after{animation:none!important;transition:none!important;mask-image:none!important;-webkit-mask-image:none!important;backdrop-filter:none!important;-webkit-backdrop-filter:none!important}
            html,body{margin:0!important;padding:12px!important;width:390px!important;height:auto!important;min-height:0!important;max-height:none!important;overflow:visible!important;background:#14161e!important}
            body{display:flex!important;flex-direction:column!important;align-items:center!important}
        </style>`;
        if (/<\/head>/i.test(docHtml)) docHtml = docHtml.replace(/<\/head>/i, expandCss + '</head>');
        else docHtml = `<!DOCTYPE html><html><head><meta charset="utf-8">${expandCss}</head><body>${docHtml}</body></html>`;

        const ifr = document.createElement('iframe');
        ifr.setAttribute('sandbox', 'allow-same-origin');
        ifr.style.cssText = 'position:fixed;left:-9999px;top:0;width:390px;height:200px;border:none;z-index:-1;';
        document.body.appendChild(ifr);
        try {
            await new Promise(resolve => {
                ifr.onload = () => setTimeout(resolve, 400);
                ifr.srcdoc = docHtml;
                setTimeout(resolve, 1400);
            });
            if (!window.html2canvas) {
                await new Promise((resolve, reject) => {
                    const sc = document.createElement('script');
                    sc.src = 'https://cdnjs.cloudflare.com/ajax/libs/html2canvas/1.4.1/html2canvas.min.js';
                    sc.onload = resolve; sc.onerror = reject;
                    document.head.appendChild(sc);
                });
            }
            const idoc = ifr.contentDocument;
            const iwin = ifr.contentWindow;
            const targetBody = idoc?.body;
            if (!targetBody) throw new Error('no body');
            const keepBoxTags = new Set(['IMG', 'SVG', 'PATH', 'CIRCLE', 'RECT', 'LINE', 'POLYLINE', 'POLYGON', 'HR', 'BR']);
            targetBody.querySelectorAll('*').forEach(el => {
                try {
                    const cs = iwin.getComputedStyle(el);
                    if (parseFloat(cs.opacity) < 0.96 && (el.innerText?.trim().length > 0 || el.querySelector('img') || el.tagName === 'IMG')) {
                        el.style.setProperty('opacity', '1', 'important');
                    }
                    if (cs.backgroundColor === 'rgba(255, 255, 255, 0.7)' || cs.backgroundColor === 'rgba(255, 255, 255, 0.75)' || cs.backgroundColor === 'rgba(255, 255, 255, 0.8)') {
                        el.style.setProperty('background-color', 'rgba(255, 255, 255, 0.94)', 'important');
                    }
                    if (!keepBoxTags.has(el.tagName) && (el.children.length > 0 || (el.textContent || '').trim().length > 0 || el.scrollHeight > el.clientHeight + 2)) {
                        el.style.setProperty('height', 'auto', 'important');
                        el.style.setProperty('min-height', '0', 'important');
                        el.style.setProperty('max-height', 'none', 'important');
                        el.style.setProperty('aspect-ratio', 'auto', 'important');
                        el.style.setProperty('overflow', 'visible', 'important');
                        el.style.setProperty('overflow-y', 'visible', 'important');
                        el.style.setProperty('clip-path', 'none', 'important');
                        el.style.setProperty('contain', 'none', 'important');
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
            const canvas = await window.html2canvas(targetBody, { useCORS: true, allowTaint: true, backgroundColor: '#14161e', scale: 2, width: 390, height: fullH, windowWidth: 390, windowHeight: fullH, scrollX: 0, scrollY: 0 });
            const dataUrl = canvas.toDataURL('image/png');
            const modal = document.getElementById('st-feb-diy');
            if (modal) {
                modal.innerHTML = `
                    <div class="diy-box">
                        <div class="diy-hd">
                            <button class="feb-btn" id="diy-back" style="font-size:12px;padding:5px 10px;">← 返回</button>
                            <span>小手机高清长截屏</span>
                            <button class="feb-btn danger" id="diy-close" style="font-size:12px;padding:5px 10px;">× 关闭</button>
                        </div>
                        <div class="diy-preview-wrap" style="flex:1 1 auto!important;height:auto!important;"><img src="${dataUrl}" alt="小手机聊天长截屏" /><div class="diy-tip">上下滑动查看完整长截屏，长按图片直接存相册</div></div>
                        <div class="diy-ft">
                            <button class="feb-btn" id="diy-close-b" style="padding:6px 12px;">← 返回</button>
                            <button class="feb-btn on" id="diy-download" style="padding:6px 14px;">下载高清 PNG</button>
                        </div>
                    </div>`;
                const closeDiy = () => modal.classList.remove('open');
                modal.querySelector('#diy-back').onclick = closeDiy;
                modal.querySelector('#diy-close').onclick = closeDiy;
                modal.querySelector('#diy-close-b').onclick = closeDiy;
                modal.querySelector('#diy-download').onclick = () => {
                    const a = document.createElement('a'); a.href = dataUrl; a.download = `phone-longshot-${Date.now()}.png`; a.click();
                };
                modal.classList.add('open');
            }
        } catch (err) {
            showToast('长截屏导出受限');
        } finally {
            ifr.remove();
        }
    }
// === 第6段结束 ===
// === 第7段开始 ===
    const STICKER_DEFS = {
        tree: {
            name: '手绘一棵树', w: 104, h: 128,
            svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 110 136"><g stroke="__INK__" stroke-linecap="round" stroke-linejoin="round"><path d="M55 14 C38 14, 28 24, 28 34 C16 37, 11 49, 17 59 C12 69, 20 82, 34 82 C42 86, 68 86, 76 82 C90 82, 98 69, 93 59 C99 49, 94 37, 82 34 C82 24, 72 14, 55 14 Z" fill="__FILL__" stroke-width="1.35"/><path d="M32 42 C38 35, 50 36, 54 44 M62 32 C70 28, 80 34, 78 43 M24 58 C30 52, 40 54, 42 62 M68 58 C74 52, 84 54, 86 62 M44 68 C52 63, 62 64, 66 71" fill="none" stroke-width="0.95" opacity="0.78"/><path d="M26 70 L32 76 M31 71 L36 76 M74 70 L80 75 M79 69 L84 74 M48 24 L53 28 M53 23 L58 27" fill="none" stroke-width="0.7" opacity="0.55"/><path d="M50 74 L50 112 C48 118, 41 123, 34 125 L76 125 C69 123, 62 118, 60 112 L60 74 Z" fill="__FILL__" stroke-width="1.3"/><path d="M53 74 L38 56 M57 74 L72 55 M55 66 L55 46 M53 84 L53 114 M57 88 L57 116" fill="none" stroke-width="0.95"/><path d="M28 125 C44 124, 66 124, 82 125" fill="none" stroke-width="1.1"/></g></svg>`
        },
        window: {
            name: '复古格子窗', w: 94, h: 118,
            svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 126"><g stroke="__INK__" stroke-linecap="round" stroke-linejoin="round"><path d="M16 112 L16 48 C16 24, 32 10, 50 10 C68 10, 84 24, 84 48 L84 112 Z" fill="__FILL__" stroke-width="1.45"/><path d="M22 108 L22 48 C22 28, 35 16, 50 16 C65 16, 78 28, 78 48 L78 108 Z" fill="__FILL__" stroke-width="1.1"/><line x1="50" y1="16" x2="50" y2="108" stroke-width="1.2"/><line x1="22" y1="52" x2="78" y2="52" stroke-width="1.2"/><line x1="22" y1="80" x2="78" y2="80" stroke-width="1.2"/><path d="M28 60 L38 72 M32 58 L41 69 M58 30 L68 41 M60 88 L70 99" fill="none" stroke-width="0.7" opacity="0.48"/><rect x="10" y="112" width="80" height="6" rx="1.5" fill="__FILL__" stroke-width="1.35"/><path d="M14 118 L86 118" fill="none" stroke-width="0.9" opacity="0.65"/></g></svg>`
        },
        cat: {
            name: '线描小猫', w: 76, h: 90,
            svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 90 106"><g stroke="__INK__" stroke-linecap="round" stroke-linejoin="round"><path d="M62 84 C74 82, 82 72, 80 61 C78 52, 71 51, 70 57 C69 63, 74 68, 66 74 C61 78, 56 79, 54 79" fill="__FILL__" stroke-width="1.35"/><path d="M34 38 L28 18 L42 29 C46 28, 51 28, 55 29 L68 18 L63 38 C68 44, 67 54, 60 59 C64 68, 64 82, 59 92 L32 92 C28 82, 29 68, 35 59 C29 54, 29 44, 34 38 Z" fill="__FILL__" stroke-width="1.35"/><path d="M33 33 L31 23 L39 30 M64 33 L65 23 L58 30" fill="none" stroke-width="0.85"/><path d="M38 45 Q41 42 44 45 M53 45 Q56 42 59 45" fill="none" stroke-width="1.15"/><polygon points="47,49 50,49 48.5,51.5" fill="__INK__" stroke="none"/><path d="M45 53 Q48.5 55.5 52 53" fill="none" stroke-width="0.95"/><path d="M35 49 L22 47 M35 52 L22 53 M62 49 L75 47 M62 52 L75 53" fill="none" stroke-width="0.75" opacity="0.78"/><path d="M42 74 L42 92 M50 74 L50 92 M36 92 C36 89, 41 89, 42 92 M49 92 C50 89, 55 89, 55 92" fill="none" stroke-width="1"/></g></svg>`
        },
        grass: {
            name: '一簇草丛', w: 112, h: 64,
            svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 132 76"><g stroke="__INK__" stroke-linecap="round" stroke-linejoin="round"><path d="M46 68 C36 52, 22 40, 10 35 C22 44, 32 56, 39 68 Z" fill="__FILL__" stroke-width="1.15"/><path d="M54 68 C45 46, 36 26, 26 14 C35 28, 42 48, 48 68 Z" fill="__FILL__" stroke-width="1.2"/><path d="M64 68 C61 44, 60 22, 62 8 C65 22, 67 44, 69 68 Z" fill="__FILL__" stroke-width="1.2"/><path d="M74 68 C80 46, 89 28, 100 16 C92 31, 84 48, 80 68 Z" fill="__FILL__" stroke-width="1.2"/><path d="M84 68 C94 52, 108 42, 122 38 C110 46, 98 56, 90 68 Z" fill="__FILL__" stroke-width="1.15"/><path d="M42 68 L18 40 M51 68 L32 22 M66 68 L63 16 M77 68 L94 24 M87 68 L113 42" fill="none" stroke-width="0.7" opacity="0.65"/><g transform="translate(26,14)"><circle cx="0" cy="-4" r="2.4" fill="__FILL__" stroke-width="0.95"/><circle cx="4" cy="0" r="2.4" fill="__FILL__" stroke-width="0.95"/><circle cx="0" cy="4" r="2.4" fill="__FILL__" stroke-width="0.95"/><circle cx="-4" cy="0" r="2.4" fill="__FILL__" stroke-width="0.95"/><circle cx="0" cy="0" r="1.2" fill="__INK__" stroke="none"/></g><g transform="translate(100,16)"><circle cx="0" cy="-3.8" r="2.2" fill="__FILL__" stroke-width="0.95"/><circle cx="3.8" cy="0" r="2.2" fill="__FILL__" stroke-width="0.95"/><circle cx="0" cy="3.8" r="2.2" fill="__FILL__" stroke-width="0.95"/><circle cx="-3.8" cy="0" r="2.2" fill="__FILL__" stroke-width="0.95"/><circle cx="0" cy="0" r="1.1" fill="__INK__" stroke="none"/></g><path d="M22 68 C48 67, 84 67, 110 68" fill="none" stroke-width="1.05"/></g></svg>`
        },
        rose: {
            name: '手绘野玫瑰', w: 84, h: 112,
            svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 90 120"><g stroke="__INK__" stroke-linecap="round" stroke-linejoin="round"><path d="M46 58 C44 78, 39 98, 32 114" fill="none" stroke-width="1.45"/><path d="M44 74 C33 69, 22 72, 16 78 C26 81, 36 80, 44 74 Z" fill="__FILL__" stroke-width="1.2"/><path d="M20 77 L41 74" fill="none" stroke-width="0.8"/><path d="M42 88 C54 83, 66 86, 72 93 C61 96, 50 94, 42 88 Z" fill="__FILL__" stroke-width="1.2"/><path d="M68 91 L44 88" fill="none" stroke-width="0.8"/><path d="M46 14 C30 14, 21 27, 25 41 C28 53, 39 58, 46 58 C53 58, 64 53, 67 41 C71 27, 62 14, 46 14 Z" fill="__FILL__" stroke-width="1.35"/><path d="M27 30 C21 38, 26 52, 42 56 M65 30 C71 38, 66 52, 50 56" fill="none" stroke-width="1.1"/><path d="M46 18 C35 18, 29 27, 32 38 C35 47, 42 51, 46 51 C50 51, 57 47, 60 38 C63 27, 57 18, 46 18 Z" fill="__FILL__" stroke-width="1.2"/><path d="M37 28 C42 22, 53 23, 55 31 C57 38, 49 43, 42 40 C37 38, 37 31, 43 29 C48 28, 51 32, 48 35" fill="none" stroke-width="1.25"/><path d="M31 35 C34 42, 40 46, 46 46 M34 40 C37 44, 41 47, 45 48" fill="none" stroke-width="0.8" opacity="0.65"/></g></svg>`
        },
        butterfly: {
            name: '细翼蝴蝶', w: 80, h: 70,
            svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 88"><g stroke="__INK__" stroke-linecap="round" stroke-linejoin="round"><path d="M48 38 C34 14, 10 12, 12 32 C14 46, 30 48, 48 44 Z" fill="__FILL__" stroke-width="1.3"/><path d="M52 38 C66 14, 90 12, 88 32 C86 46, 70 48, 52 44 Z" fill="__FILL__" stroke-width="1.3"/><path d="M48 46 C32 48, 18 60, 24 72 C30 80, 44 70, 49 54 Z" fill="__FILL__" stroke-width="1.25"/><path d="M52 46 C68 48, 82 60, 76 72 C70 80, 56 70, 51 54 Z" fill="__FILL__" stroke-width="1.25"/><path d="M44 37 L20 26 M43 41 L18 36 M56 37 L80 26 M57 41 L82 36 M45 50 L28 65 M55 50 L72 65" fill="none" stroke-width="0.75" opacity="0.7"/><ellipse cx="50" cy="46" rx="2.2" ry="13" fill="__FILL__" stroke-width="1.2"/><path d="M49 33 Q44 21 38 19 M51 33 Q56 21 62 19" fill="none" stroke-width="1"/></g></svg>`
        }
    };

    const stickerImgCache = {};
    function loadCorsImage(src) {
        if (!src) return Promise.resolve(null);
        if (stickerImgCache[src]) return Promise.resolve(stickerImgCache[src]);
        return new Promise((resolve) => {
            const img = new Image();
            if (!src.startsWith('data:')) img.crossOrigin = 'anonymous';
            img.onload = () => { stickerImgCache[src] = img; resolve(img); };
            img.onerror = () => resolve(null);
            img.src = src;
        });
    }
    function buildStickerSvgUrl(stk, paperBg, paperInk) {
        if (stk.customUrl) return getImgSrc(stk.customUrl);
        const def = STICKER_DEFS[stk.type] || STICKER_DEFS.tree;
        const coloredSvg = def.svg
            .replace(/__FILL__/g, paperBg || '#f4ebd4')
            .replace(/__INK__/g, paperInk || '#362c20');
        return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(coloredSvg);
    }
    function getStickerBaseSize(stk) {
        if (stk.customUrl) return { bw: 90, bh: 90 };
        const def = STICKER_DEFS[stk.type] || STICKER_DEFS.tree;
        return { bw: def.w || 90, bh: def.h || 90 };
    }
// === 第7段结束 ===
// === 第8段开始 ===
    function computePaperMetrics(item, styleCfg) {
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
                const ch = pText[i];
                const testLine = curLine + ch;
                if (mCtx.measureText(testLine).width > contentW && curLine.length > 0) {
                    if (NO_LINE_START.has(ch)) {
                        curLine += ch;
                    } else {
                        wrappedLines.push({ text: curLine, isParaEnd: false });
                        curLine = ch;
                    }
                } else {
                    curLine = testLine;
                }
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
        return { logicalW, logicalH, padX, padTop, fontSize, lineHeight, paraGap, fontFamily, wrappedLines, titleText, hasHeader, headerH, dateStr, hasFooter };
    }

    function drawOrnateCorner(ctx, cx, cy, sx, sy, color) {
        ctx.save();
        ctx.translate(cx, cy);
        ctx.scale(sx, sy);
        ctx.strokeStyle = color;
        ctx.globalAlpha = 0.58;
        ctx.lineWidth = 1.1;
        ctx.beginPath();
        ctx.moveTo(0, 24); ctx.quadraticCurveTo(0, 0, 24, 0);
        ctx.moveTo(4, 16); ctx.quadraticCurveTo(4, 4, 16, 4);
        ctx.moveTo(0, 11); ctx.lineTo(11, 0);
        ctx.stroke();
        ctx.fillStyle = color;
        ctx.beginPath(); ctx.arc(6.5, 6.5, 1.6, 0, Math.PI * 2); ctx.fill();
        ctx.restore();
    }

    function drawTeaStain(ctx, cx, cy, rx, ry, color) {
        ctx.save();
        ctx.translate(cx, cy);
        ctx.scale(rx / 50, ry / 50);
        const g = ctx.createRadialGradient(0, 0, 24, 0, 0, 50);
        g.addColorStop(0, 'rgba(0,0,0,0)');
        g.addColorStop(0.75, color);
        g.addColorStop(0.92, 'rgba(0,0,0,0)');
        ctx.globalAlpha = 0.14;
        ctx.fillStyle = g;
        ctx.beginPath(); ctx.arc(0, 0, 50, 0, Math.PI * 2); ctx.fill();
        ctx.restore();
    }

    function drawWallpaperPattern(ctx, logicalW, logicalH, tex, accentColor, lineColor) {
        if (tex === 'rose_wall') {
            const tile = document.createElement('canvas');
            tile.width = 108; tile.height = 108;
            const t = tile.getContext('2d');
            t.strokeStyle = accentColor; t.fillStyle = accentColor; t.globalAlpha = 0.13; t.lineWidth = 1;
            t.beginPath(); t.moveTo(54, 4); t.lineTo(104, 54); t.lineTo(54, 104); t.lineTo(4, 54); t.closePath(); t.stroke();
            const drawMedallion = (mx, my) => {
                t.save(); t.translate(mx, my);
                t.beginPath(); t.arc(0, 0, 14, 0, Math.PI * 2); t.stroke();
                t.beginPath(); t.moveTo(-6, -4); t.bezierCurveTo(-2, -10, 8, -8, 7, 1); t.bezierCurveTo(6, 8, -4, 9, -6, 3); t.stroke();
                for (let a = 0; a < 4; a++) {
                    t.rotate(Math.PI / 2);
                    t.beginPath(); t.moveTo(15, 0); t.quadraticCurveTo(21, -5, 25, 0); t.quadraticCurveTo(21, 5, 15, 0); t.stroke();
                }
                t.restore();
            };
            drawMedallion(54, 54);
            drawMedallion(0, 0); drawMedallion(108, 0); drawMedallion(0, 108); drawMedallion(108, 108);
            const pat = ctx.createPattern(tile, 'repeat');
            if (pat) { ctx.fillStyle = pat; ctx.fillRect(0, 0, logicalW, logicalH); }
        } else if (tex === 'lace_wall') {
            const tile = document.createElement('canvas');
            tile.width = 72; tile.height = 72;
            const t = tile.getContext('2d');
            t.strokeStyle = accentColor; t.fillStyle = accentColor; t.globalAlpha = 0.14; t.lineWidth = 0.95;
            t.beginPath(); t.moveTo(36, 0); t.lineTo(72, 36); t.lineTo(36, 72); t.lineTo(0, 36); t.closePath(); t.stroke();
            t.beginPath(); t.arc(36, 36, 12, 0, Math.PI * 2); t.stroke();
            t.beginPath(); t.arc(36, 36, 3, 0, Math.PI * 2); t.fill();
            [0, 36, 72].forEach(x => [0, 36, 72].forEach(y => { t.beginPath(); t.arc(x, y, 1.5, 0, Math.PI * 2); t.fill(); }));
            const pat = ctx.createPattern(tile, 'repeat');
            if (pat) { ctx.fillStyle = pat; ctx.fillRect(0, 0, logicalW, logicalH); }
        } else if (tex === 'newspaper') {
            ctx.save();
            ctx.strokeStyle = accentColor; ctx.fillStyle = accentColor;
            ctx.globalAlpha = 0.16; ctx.lineWidth = 1.2;
            ctx.beginPath(); ctx.moveTo(22, 20); ctx.lineTo(logicalW - 22, 20); ctx.moveTo(22, 24); ctx.lineTo(logicalW - 22, 24); ctx.stroke();
            ctx.font = 'bold 9px Georgia,serif'; ctx.textAlign = 'center';
            ctx.fillText('THE CHRONICLE GAZETTE  ·  ARCHIVE EDITION  ·  EST. 1894', logicalW / 2, 16);
            ctx.textAlign = 'left';
            const cols = 3, gap = 8, startX = 22, colW = (logicalW - 44 - gap * (cols - 1)) / cols;
            for (let c = 1; c < cols; c++) {
                const vx = startX + c * colW + (c - 0.5) * gap;
                ctx.beginPath(); ctx.moveTo(vx, 30); ctx.lineTo(vx, logicalH - 22); ctx.stroke();
            }
            const snippets = ['MORNING DISPATCH', 'AUTUMN RAIN', 'OLD LETTERS', 'HARBOR NOTES', 'EVENING POST', 'CHRONICLE'];
            ctx.globalAlpha = 0.11;
            for (let c = 0; c < cols; c++) {
                const cx = startX + c * (colW + gap);
                let y = 34 + (c % 2) * 18;
                let step = 0;
                while (y < logicalH - 28) {
                    if (step % 7 === 0) {
                        ctx.font = 'bold 7.5px Georgia,serif';
                        ctx.fillText(snippets[(c + step) % snippets.length], cx, y);
                        y += 9;
                        ctx.fillRect(cx, y - 3, colW * 0.85, 0.8);
                        y += 5;
                    } else {
                        const wRatio = (step % 6 === 5) ? 0.62 : (0.86 + ((step + c) % 3) * 0.04);
                        ctx.fillRect(cx, y, colW * wRatio, 1.5);
                        y += 6.5;
                    }
                    step++;
                }
            }
            ctx.restore();
            drawTeaStain(ctx, logicalW - 64, 78, 44, 38, accentColor);
            drawTeaStain(ctx, 74, logicalH - 92, 52, 42, accentColor);
        } else if (tex === 'sheet_music') {
            ctx.save();
            ctx.strokeStyle = accentColor; ctx.fillStyle = accentColor; ctx.globalAlpha = 0.14; ctx.lineWidth = 0.8;
            for (let sy = 44; sy < logicalH - 40; sy += 64) {
                for (let l = 0; l < 5; l++) {
                    ctx.beginPath(); ctx.moveTo(22, sy + l * 4.5); ctx.lineTo(logicalW - 22, sy + l * 4.5); ctx.stroke();
                }
                for (let bx = 22; bx <= logicalW - 22; bx += 78) {
                    ctx.beginPath(); ctx.moveTo(bx, sy); ctx.lineTo(bx, sy + 18); ctx.stroke();
                }
                for (let nx = 38; nx < logicalW - 34; nx += 24) {
                    const ny = sy + ((nx * 7 + sy) % 5) * 4.5;
                    ctx.beginPath(); ctx.ellipse(nx, ny, 2.8, 2, -0.3, 0, Math.PI * 2); ctx.fill();
                    ctx.beginPath(); ctx.moveTo(nx + 2.4, ny); ctx.lineTo(nx + 2.4, ny - 11); ctx.stroke();
                }
            }
            ctx.restore();
        } else if (tex === 'grid') {
            ctx.strokeStyle = lineColor; ctx.lineWidth = 0.7;
            for (let gx = 18; gx < logicalW; gx += 18) { ctx.beginPath(); ctx.moveTo(gx, 0); ctx.lineTo(gx, logicalH); ctx.stroke(); }
            for (let gy = 18; gy < logicalH; gy += 18) { ctx.beginPath(); ctx.moveTo(0, gy); ctx.lineTo(logicalW, gy); ctx.stroke(); }
        } else if (tex === 'dots') {
            ctx.fillStyle = lineColor;
            for (let dx = 18; dx < logicalW; dx += 18) for (let dy = 18; dy < logicalH; dy += 18) { ctx.beginPath(); ctx.arc(dx, dy, 1, 0, Math.PI * 2); ctx.fill(); }
        }
    }

    async function drawPaperBaseCanvas(metrics, styleCfg) {
        const { logicalW, logicalH, padX, padTop, lineHeight, paraGap, wrappedLines, hasHeader, headerH } = metrics;
        const theme = PAPER_THEMES[styleCfg.theme] || PAPER_THEMES.cream;
        const bgColor = styleCfg.theme === 'custom' ? styleCfg.customBg : theme.bg;
        const edgeColor = styleCfg.theme === 'custom' ? 'rgba(0,0,0,0.16)' : theme.edge;
        const accentColor = styleCfg.theme === 'custom' ? styleCfg.customInk : theme.accent;
        const lineColor = styleCfg.theme === 'custom' ? 'rgba(128,128,128,0.18)' : theme.line;

        const dpr = 2.5, canvas = document.createElement('canvas');
        canvas.width = Math.round(logicalW * dpr); canvas.height = Math.round(logicalH * dpr);
        const ctx = canvas.getContext('2d'); ctx.scale(dpr, dpr);

        ctx.fillStyle = bgColor;
        ctx.fillRect(0, 0, logicalW, logicalH);

        if (styleCfg.wallpaperUrl) {
            const wpImg = await loadCorsImage(getImgSrc(styleCfg.wallpaperUrl));
            if (wpImg) {
                const scale = logicalW / wpImg.width;
                const drawH = wpImg.height * scale;
                for (let wy = 0; wy < logicalH; wy += Math.max(40, drawH)) {
                    ctx.drawImage(wpImg, 0, wy, logicalW, drawH);
                }
                ctx.save();
                ctx.globalAlpha = 0.68;
                ctx.fillStyle = bgColor;
                ctx.fillRect(0, 0, logicalW, logicalH);
                ctx.restore();
            }
        }

        drawWallpaperPattern(ctx, logicalW, logicalH, styleCfg.texture, accentColor, lineColor);

        if (styleCfg.texture === 'lines') {
            let curY = padTop + (hasHeader ? headerH : 0);
            ctx.strokeStyle = lineColor; ctx.lineWidth = 0.8;
            wrappedLines.forEach((lineObj, idx) => {
                ctx.beginPath(); ctx.moveTo(padX, curY + lineHeight - 4); ctx.lineTo(logicalW - padX, curY + lineHeight - 4); ctx.stroke();
                curY += lineHeight + (lineObj.isParaEnd && idx < wrappedLines.length - 1 ? paraGap : 0);
            });
        }

        const topGrad = ctx.createLinearGradient(0, 0, 0, 26);
        topGrad.addColorStop(0, edgeColor); topGrad.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.globalAlpha = 0.36; ctx.fillStyle = topGrad; ctx.fillRect(0, 0, logicalW, 26);

        const botGrad = ctx.createLinearGradient(0, logicalH - 28, 0, logicalH);
        botGrad.addColorStop(0, 'rgba(0,0,0,0)'); botGrad.addColorStop(1, edgeColor);
        ctx.fillStyle = botGrad; ctx.fillRect(0, logicalH - 28, logicalW, 28);

        const leftGrad = ctx.createLinearGradient(0, 0, 22, 0);
        leftGrad.addColorStop(0, edgeColor); leftGrad.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.fillStyle = leftGrad; ctx.fillRect(0, 0, 22, logicalH);

        const rightGrad = ctx.createLinearGradient(logicalW - 22, 0, logicalW, 0);
        rightGrad.addColorStop(0, 'rgba(0,0,0,0)'); rightGrad.addColorStop(1, edgeColor);
        ctx.fillStyle = rightGrad; ctx.fillRect(logicalW - 22, 0, 22, logicalH);
        ctx.globalAlpha = 1;

        const count = Math.min(1600, Math.round(logicalH * 1.2));
        for (let i = 0; i < count; i++) {
            const nx = ((Math.sin(i * 12.9898) * 43758.5453) % 1 + 1) % 1 * logicalW;
            const ny = ((Math.sin(i * 78.233) * 29413.123) % 1 + 1) % 1 * logicalH;
            ctx.fillStyle = i % 2 === 0 ? 'rgba(255,255,255,0.08)' : 'rgba(60,40,20,0.04)';
            ctx.fillRect(nx, ny, 1.1, 1.1);
            if (i % 8 === 0) {
                const ang = ((i * 1.7) % 6.28);
                ctx.strokeStyle = i % 16 === 0 ? 'rgba(255,255,255,0.09)' : 'rgba(70,50,30,0.045)';
                ctx.lineWidth = 0.6;
                ctx.beginPath(); ctx.moveTo(nx, ny); ctx.lineTo(nx + Math.cos(ang) * 5.5, ny + Math.sin(ang) * 5.5); ctx.stroke();
            }
        }

        ctx.strokeStyle = accentColor;
        if (styleCfg.border === 'double') {
            ctx.globalAlpha = 0.45; ctx.lineWidth = 1.2; ctx.strokeRect(12, 12, logicalW - 24, logicalH - 24);
            ctx.lineWidth = 0.7; ctx.strokeRect(16, 16, logicalW - 32, logicalH - 32); ctx.globalAlpha = 1;
        } else if (styleCfg.border === 'ornate') {
            ctx.globalAlpha = 0.42; ctx.lineWidth = 1.1; ctx.strokeRect(13, 13, logicalW - 26, logicalH - 26);
            ctx.lineWidth = 0.6; ctx.strokeRect(17, 17, logicalW - 34, logicalH - 34); ctx.globalAlpha = 1;
            drawOrnateCorner(ctx, 13, 13, 1, 1, accentColor);
            drawOrnateCorner(ctx, logicalW - 13, 13, -1, 1, accentColor);
            drawOrnateCorner(ctx, 13, logicalH - 13, 1, -1, accentColor);
            drawOrnateCorner(ctx, logicalW - 13, logicalH - 13, -1, -1, accentColor);
        } else if (styleCfg.border === 'dashed') {
            ctx.save(); ctx.globalAlpha = 0.5; ctx.setLineDash([4, 4]); ctx.lineWidth = 1.1; ctx.strokeRect(14, 14, logicalW - 28, logicalH - 28); ctx.restore();
        } else if (styleCfg.border === 'minimal') {
            ctx.globalAlpha = 0.35; ctx.lineWidth = 1; ctx.strokeRect(14, 14, logicalW - 28, logicalH - 28); ctx.globalAlpha = 1;
        }
        return canvas;
    }
// === 第8段结束 ===
// === 第9段开始 ===
    function drawPaperTextCanvas(metrics, styleCfg) {
        const { logicalW, logicalH, padX, padTop, fontSize, lineHeight, paraGap, fontFamily, wrappedLines, titleText, hasHeader, headerH, dateStr, hasFooter } = metrics;
        const theme = PAPER_THEMES[styleCfg.theme] || PAPER_THEMES.cream;
        const inkColor = styleCfg.theme === 'custom' ? styleCfg.customInk : theme.ink;
        const accentColor = styleCfg.theme === 'custom' ? styleCfg.customInk : theme.accent;

        const dpr = 2.5, canvas = document.createElement('canvas');
        canvas.width = Math.round(logicalW * dpr); canvas.height = Math.round(logicalH * dpr);
        const ctx = canvas.getContext('2d'); ctx.scale(dpr, dpr);

        let curY = padTop;
        if (hasHeader) {
            ctx.fillStyle = accentColor; ctx.font = `bold ${Math.max(13, fontSize - 1)}px ${fontFamily}`; ctx.textBaseline = 'top';
            ctx.fillText(`「 ${titleText} 」`, padX, curY);
            ctx.strokeStyle = accentColor; ctx.globalAlpha = 0.3; ctx.lineWidth = 0.8;
            ctx.beginPath(); ctx.moveTo(padX, curY + 26); ctx.lineTo(logicalW - padX, curY + 26); ctx.stroke();
            ctx.globalAlpha = 1; curY += headerH;
        }

        ctx.font = `${fontSize}px ${fontFamily}`; ctx.textBaseline = 'top'; ctx.fillStyle = inkColor;
        wrappedLines.forEach((lineObj, idx) => {
            if (lineObj.text) ctx.fillText(lineObj.text, padX, curY + 2);
            curY += lineHeight + (lineObj.isParaEnd && idx < wrappedLines.length - 1 ? paraGap : 0);
        });

        if (hasFooter) {
            curY += 12; ctx.fillStyle = accentColor; ctx.globalAlpha = 0.8; ctx.font = `11px ${fontFamily}`; ctx.textAlign = 'right';
            ctx.fillText(`—— ${dateStr}`, logicalW - padX, curY); ctx.textAlign = 'left'; ctx.globalAlpha = 1;
        }
        return canvas;
    }

    async function composeFinalPaperDataUrl(baseCanvas, textCanvas, metrics, stickers, paperBg, paperInk, skipExternal = false) {
        const { logicalW } = metrics;
        const out = document.createElement('canvas');
        out.width = baseCanvas.width;
        out.height = baseCanvas.height;
        const ctx = out.getContext('2d');
        const dpr = out.width / logicalW;

        ctx.drawImage(baseCanvas, 0, 0);

        const drawOneSticker = async (stk) => {
            if (skipExternal && stk.customUrl) return;
            const img = await loadCorsImage(buildStickerSvgUrl(stk, paperBg, paperInk));
            if (!img) return;
            const { bw, bh } = getStickerBaseSize(stk);
            const cx = (stk.x / 100) * out.width;
            const cy = (stk.y / 100) * out.height;
            const w = bw * dpr * (stk.scale || 1) * (stk.scaleX || 1);
            const h = bh * dpr * (stk.scale || 1) * (stk.scaleY || 1);
            const trimX = Math.min(0.45, Math.max(0, (stk.trimX || 0) / 100));
            const trimY = Math.min(0.45, Math.max(0, (stk.trimY || 0) / 100));

            ctx.save();
            ctx.translate(cx, cy);
            ctx.rotate(((stk.rotate || 0) * Math.PI) / 180);
            ctx.scale(stk.flipX ? -1 : 1, stk.flipY ? -1 : 1);
            ctx.globalAlpha = Math.min(1, Math.max(0.15, (stk.opacity ?? 100) / 100));
            ctx.beginPath();
            ctx.rect(-w / 2 + w * trimX, -h / 2 + h * trimY, w * (1 - trimX * 2), h * (1 - trimY * 2));
            ctx.clip();
            ctx.drawImage(img, -w / 2, -h / 2, w, h);
            ctx.restore();
        };

        const belowList = stickers.filter(st => !st.aboveText);
        const aboveList = stickers.filter(st => st.aboveText);
        for (const stk of belowList) await drawOneSticker(stk);
        ctx.drawImage(textCanvas, 0, 0);
        for (const stk of aboveList) await drawOneSticker(stk);
        try {
            return out.toDataURL('image/png');
        } catch (err) {
            if (!skipExternal) {
                showToast('部分外链图跨域受限，已自动跳过');
                return composeFinalPaperDataUrl(baseCanvas, textCanvas, metrics, stickers, paperBg, paperInk, true);
            }
            return textCanvas.toDataURL('image/png');
        }
    }
// === 第9段结束 ===
// === 第10段开始 ===
    function openDiyModal(item) {
        const modal = document.getElementById('st-feb-diy');
        if (!modal || !item) return;
        let draft = Object.assign({ wallpaperUrl: '' }, s.paperStyle);
        let stickers = [];
        let selStkId = null;
        let stkLocked = false;
        let cachedMetrics = null, cachedBaseCanvas = null, cachedTextCanvas = null;

        const getPaperColors = () => {
            const theme = PAPER_THEMES[draft.theme] || PAPER_THEMES.cream;
            const paperBg = draft.theme === 'custom' ? draft.customBg : theme.bg;
            const paperInk = draft.theme === 'custom' ? draft.customInk : theme.ink;
            return { paperBg, paperInk };
        };

        const syncStickerSelectionDom = () => {
            const stage = modal.querySelector('#diy-stage');
            if (stage) {
                stage.classList.toggle('locked', stkLocked);
                stage.querySelectorAll('.diy-stk-node').forEach(node => {
                    const isSel = !stkLocked && node.dataset.stkid === selStkId;
                    node.classList.toggle('sel', isSel);
                    const oldH = node.querySelector('.diy-stk-handle');
                    if (isSel && !oldH) {
                        const h = document.createElement('div');
                        h.className = 'diy-stk-handle';
                        node.appendChild(h);
                    } else if (!isSel && oldH) {
                        oldH.remove();
                    }
                });
            }
            const lockBtn = modal.querySelector('#diy-stk-lock');
            if (lockBtn) {
                lockBtn.classList.toggle('gold-on', stkLocked);
                lockBtn.textContent = stkLocked ? '已锁定贴纸(可滑图)' : '锁定贴纸';
            }
        };

        const syncStickerPanel = () => {
            const panel = modal.querySelector('#diy-stk-panel');
            const cur = stickers.find(x => x.id === selStkId);
            if (!panel) return;
            if (!cur || stkLocked) { panel.style.display = 'none'; return; }
            panel.style.display = 'flex';
            const setSl = (id, val, txt) => {
                const el = modal.querySelector(id);
                const lbl = modal.querySelector(id + '-val');
                if (el) {
                    el.value = val;
                    const min = Number(el.min), max = Number(el.max);
                    const pct = Math.round(((val - min) / (max - min)) * 100);
                    el.style.background = `linear-gradient(90deg, #ffd166 ${pct}%, rgba(255,255,255,.16) ${pct}%)`;
                }
                if (lbl) lbl.textContent = txt;
            };
            setSl('#sl-stk-sc', Math.round((cur.scale || 1) * 100), `${Math.round((cur.scale || 1) * 100)}%`);
            setSl('#sl-stk-sx', Math.round((cur.scaleX || 1) * 100), `${Math.round((cur.scaleX || 1) * 100)}%`);
            setSl('#sl-stk-sy', Math.round((cur.scaleY || 1) * 100), `${Math.round((cur.scaleY || 1) * 100)}%`);
            setSl('#sl-stk-rot', cur.rotate || 0, `${cur.rotate || 0}°`);
            setSl('#sl-stk-op', cur.opacity ?? 100, `${cur.opacity ?? 100}%`);
            setSl('#sl-stk-tr', cur.trimX || 0, `${cur.trimX || 0}%`);
            const layerBtn = modal.querySelector('#stk-layer-tog');
            if (layerBtn) {
                layerBtn.textContent = cur.aboveText ? '字上贴纸' : '字下印花(不挡字)';
                layerBtn.classList.toggle('gold-on', !cur.aboveText);
            }
        };

        const applyNodeStyle = (node, stk, idx) => {
            if (!node || !cachedMetrics) return;
            const { bw, bh } = getStickerBaseSize(stk);
            const sx = stk.scaleX || 1, sy = stk.scaleY || 1;
            const widthPct = ((bw * (stk.scale || 1) * sx) / cachedMetrics.logicalW) * 100;
            const trimX = stk.trimX || 0, trimY = stk.trimY || 0;
            const zBase = stk.aboveText ? 12 : 2;
            const zIdx = zBase + Math.min(7, idx);
            node.style.cssText = `left:${stk.x}%;top:${stk.y}%;width:${widthPct}%;aspect-ratio:${bw * sx}/${bh * sy};transform:translate(-50%,-50%) rotate(${stk.rotate || 0}deg) scaleX(${stk.flipX ? -1 : 1}) scaleY(${stk.flipY ? -1 : 1});opacity:${(stk.opacity ?? 100) / 100};z-index:${zIdx};clip-path:inset(${trimY}% ${trimX}% ${trimY}% ${trimX}%);`;
        };

        const renderStickerStage = () => {
            const stage = modal.querySelector('#diy-stage');
            if (!stage || !cachedMetrics) return;
            stage.querySelectorAll('.diy-stk-node').forEach(n => n.remove());
            const { paperBg, paperInk } = getPaperColors();
            stickers.forEach((stk, idx) => {
                const node = document.createElement('div');
                node.className = 'diy-stk-node';
                node.dataset.stkid = stk.id;
                applyNodeStyle(node, stk, idx);
                node.innerHTML = `<img src="${esc(buildStickerSvgUrl(stk, paperBg, paperInk))}" alt="" />`;

                node.onpointerdown = e => {
                    if (stkLocked) return;
                    e.stopPropagation();
                    const isHandle = e.target.classList.contains('diy-stk-handle');
                    if (selStkId !== stk.id) {
                        selStkId = stk.id;
                        syncStickerSelectionDom();
                        syncStickerPanel();
                    }
                    const stRect = stage.getBoundingClientRect();
                    if (stRect.width <= 0 || stRect.height <= 0) return;
                    const sx = e.clientX, sy = e.clientY;
                    const origX = stk.x, origY = stk.y, origSc = stk.scale || 1;
                    let moved = false;
                    try { node.setPointerCapture(e.pointerId); } catch (err) {}
                    node.onpointermove = mv => {
                        mv.stopPropagation();
                        const dx = mv.clientX - sx, dy = mv.clientY - sy;
                        if (!moved && Math.hypot(dx, dy) < 4) return;
                        moved = true;
                        if (isHandle) {
                            const delta = (dx + dy) / 110;
                            stk.scale = Math.min(2.4, Math.max(0.3, Number((origSc + delta).toFixed(2))));
                            applyNodeStyle(node, stk, idx);
                            syncStickerPanel();
                        } else {
                            stk.x = Math.min(115, Math.max(-15, Number((origX + (dx / stRect.width) * 100).toFixed(2))));
                            stk.y = Math.min(115, Math.max(-15, Number((origY + (dy / stRect.height) * 100).toFixed(2))));
                            node.style.left = `${stk.x}%`;
                            node.style.top = `${stk.y}%`;
                        }
                    };
                    const endMove = up => {
                        up.stopPropagation();
                        node.onpointermove = null;
                        node.onpointerup = null;
                        node.onpointercancel = null;
                        try { if (node.hasPointerCapture(up.pointerId)) node.releasePointerCapture(up.pointerId); } catch (err) {}
                    };
                    node.onpointerup = endMove;
                    node.onpointercancel = endMove;
                };
                stage.appendChild(node);
            });
            syncStickerSelectionDom();
        };

        const addSticker = (type, customUrl = '') => {
            stkLocked = false;
            const offset = (stickers.length % 4) * 5;
            const ns = {
                id: uid('stk'), type, customUrl,
                x: Math.min(82, 72 - offset),
                y: Math.min(82, 22 + offset * 2),
                scale: 1, scaleX: 1, scaleY: 1,
                rotate: 0, flipX: false, flipY: false,
                opacity: 100, trimX: 0, trimY: 0,
                aboveText: false
            };
            stickers.push(ns);
            selStkId = ns.id;
            renderStickerStage();
            syncStickerPanel();
        };

        const rebuildPaperBase = async () => {
            cachedMetrics = computePaperMetrics(item, draft);
            cachedBaseCanvas = await drawPaperBaseCanvas(cachedMetrics, draft);
            cachedTextCanvas = drawPaperTextCanvas(cachedMetrics, draft);
            const baseImg = modal.querySelector('#diy-base-img');
            const textImg = modal.querySelector('#diy-text-img');
            if (baseImg) baseImg.src = cachedBaseCanvas.toDataURL('image/png');
            if (textImg) textImg.src = cachedTextCanvas.toDataURL('image/png');
            renderStickerStage();
            modal.querySelectorAll('[data-theme]').forEach(el => el.classList.toggle('on', el.dataset.theme === draft.theme));
            modal.querySelectorAll('[data-tex]').forEach(el => el.classList.toggle('on', el.dataset.tex === draft.texture));
            modal.querySelectorAll('[data-bdr]').forEach(el => el.classList.toggle('on', el.dataset.bdr === draft.border));
            modal.querySelectorAll('[data-fnt]').forEach(el => el.classList.toggle('on', el.dataset.fnt === draft.font));
            modal.querySelectorAll('[data-fsz]').forEach(el => el.classList.toggle('on', Number(el.dataset.fsz) === Number(draft.fontSize)));
            modal.querySelectorAll('[data-psp]').forEach(el => el.classList.toggle('on', el.dataset.psp === (draft.paraSpacing || 'tight')));
            const customRow = modal.querySelector('#diy-custom-colors');
            if (customRow) customRow.style.display = draft.theme === 'custom' ? 'flex' : 'none';
        };
// === 第10段结束 ===
// === 第11段开始 ===
        const themePills = Object.entries(PAPER_THEMES).map(([k, v]) => `<button class="diy-pill" data-theme="${k}">${v.name}</button>`).join('');
        const stkPills = Object.entries(STICKER_DEFS).map(([k, v]) => `<button class="diy-pill" data-addstk="${k}">+ ${v.name}</button>`).join('');
        modal.innerHTML = `
            <div class="diy-box">
                <div class="diy-hd">
                    <button class="feb-btn" id="diy-back" style="font-size:12px;padding:5px 10px;">← 返回</button>
                    <span>纸张美图 DIY</span>
                    <button class="feb-btn danger" id="diy-close" style="font-size:12px;padding:5px 10px;">× 关闭</button>
                </div>
                <div class="diy-preview-wrap" id="diy-prev-wrap">
                    <div class="diy-stage" id="diy-stage">
                        <img class="base-layer" id="diy-base-img" alt="信纸底图" />
                        <img class="text-layer" id="diy-text-img" alt="" />
                    </div>
                    <div class="diy-tip">手绘拼贴默认在字下不挡字，可用「上移/下移」叠出前后遮挡</div>
                </div>
                <div class="diy-controls">
                    <div class="diy-row"><span class="diy-row-lbl">手绘拼贴</span><div class="diy-pills">${stkPills}<button class="diy-pill" id="diy-custom-stk">+ 贴图链接</button><button class="diy-pill" id="diy-stk-lock">锁定贴纸</button></div></div>
                    <div class="stk-panel" id="diy-stk-panel" style="display:none;">
                        <div style="display:flex;justify-content:space-between;align-items:center;gap:4px;flex-wrap:wrap;">
                            <button class="diy-pill" id="stk-layer-tog">字下印花(不挡字)</button>
                            <div style="display:flex;gap:4px;flex-wrap:wrap;">
                                <button class="diy-pill" id="stk-up">上移</button>
                                <button class="diy-pill" id="stk-down">下移</button>
                                <button class="diy-pill" id="stk-fliph">左右翻</button>
                                <button class="diy-pill" id="stk-flipv">上下翻</button>
                                <button class="diy-pill" id="stk-dup">复制</button>
                                <button class="feb-btn danger" id="stk-del" style="padding:4px 7px;">删除</button>
                            </div>
                        </div>
                        <div class="stk-slider-row"><span class="sl-lbl">大小</span><input type="range" class="feb-range" id="sl-stk-sc" min="30" max="240" value="100"><span class="skin-size-val" id="sl-stk-sc-val">100%</span></div>
                        <div class="stk-slider-row"><span class="sl-lbl">拉宽</span><input type="range" class="feb-range" id="sl-stk-sx" min="40" max="200" value="100"><span class="skin-size-val" id="sl-stk-sx-val">100%</span></div>
                        <div class="stk-slider-row"><span class="sl-lbl">拉高</span><input type="range" class="feb-range" id="sl-stk-sy" min="40" max="200" value="100"><span class="skin-size-val" id="sl-stk-sy-val">100%</span></div>
                        <div class="stk-slider-row"><span class="sl-lbl">倾斜</span><input type="range" class="feb-range" id="sl-stk-rot" min="-180" max="180" value="0"><span class="skin-size-val" id="sl-stk-rot-val">0°</span></div>
                        <div class="stk-slider-row"><span class="sl-lbl">浓淡</span><input type="range" class="feb-range" id="sl-stk-op" min="20" max="100" value="100"><span class="skin-size-val" id="sl-stk-op-val">100%</span></div>
                        <div class="stk-slider-row"><span class="sl-lbl">裁边</span><input type="range" class="feb-range" id="sl-stk-tr" min="0" max="42" value="0"><span class="skin-size-val" id="sl-stk-tr-val">0%</span></div>
                    </div>
                    <div class="diy-row"><span class="diy-row-lbl">古早底纸</span><div class="diy-pills"><button class="diy-pill" data-tex="newspaper">英文旧报纸</button><button class="diy-pill" data-tex="rose_wall">玫瑰暗纹</button><button class="diy-pill" data-tex="lace_wall">复古蕾丝</button><button class="diy-pill" data-tex="sheet_music">泛黄乐谱</button><button class="diy-pill" data-tex="lines">信纸横线</button><button class="diy-pill" data-tex="grid">方格稿纸</button><button class="diy-pill" data-tex="dots">点阵手账</button><button class="diy-pill" data-tex="plain">纯净留白</button></div></div>
                    <div class="diy-row"><span class="diy-row-lbl">自选壁纸</span><div style="flex:1;display:flex;gap:5px;"><input class="inp" id="diy-wp-url" style="padding:5px 8px;font-size:12px;" placeholder="粘贴古早壁纸/旧报纸图链（留空不用）" value="${esc(draft.wallpaperUrl || '')}"><button class="diy-pill" id="diy-wp-clr" style="flex-shrink:0;">清空</button></div></div>
                    <div class="diy-row"><span class="diy-row-lbl">段落排版</span><div class="diy-pills"><button class="diy-pill" data-psp="tight">紧凑连贯</button><button class="diy-pill" data-psp="cozy">微距分段</button></div></div>
                    <div class="diy-row"><span class="diy-row-lbl">纸张底色</span><div class="diy-pills">${themePills}</div></div>
                    <div class="diy-row" id="diy-custom-colors" style="display:none;"><span class="diy-row-lbl">自选颜色</span><div style="display:flex;gap:12px;align-items:center;"><label>纸色 <input type="color" id="diy-c-bg" value="${esc(draft.customBg)}"></label><label>字色 <input type="color" id="diy-c-ink" value="${esc(draft.customInk)}"></label></div></div>
                    <div class="diy-row"><span class="diy-row-lbl">边框样式</span><div class="diy-pills"><button class="diy-pill" data-bdr="ornate">古早雕花</button><button class="diy-pill" data-bdr="double">双线书摘</button><button class="diy-pill" data-bdr="dashed">手账虚线</button><button class="diy-pill" data-bdr="minimal">极简单线</button><button class="diy-pill" data-bdr="none">无边框</button></div></div>
                    <div class="diy-row"><span class="diy-row-lbl">字体字号</span><div class="diy-pills"><button class="diy-pill" data-fnt="serif">文艺衬线</button><button class="diy-pill" data-fnt="sans">现代无衬线</button><button class="diy-pill" data-fsz="14">小</button><button class="diy-pill" data-fsz="16">中</button><button class="diy-pill" data-fsz="18">大</button></div></div>
                    <div class="diy-row"><span class="diy-row-lbl">署名落款</span><div style="display:flex;gap:14px;align-items:center;"><label style="cursor:pointer;"><input type="checkbox" id="diy-chk-author" ${draft.showAuthor ? 'checked' : ''}> 显示角色名</label><label style="cursor:pointer;"><input type="checkbox" id="diy-chk-date" ${draft.showDate ? 'checked' : ''}> 显示日期</label></div></div>
                </div>
                <div class="diy-ft">
                    <button class="feb-btn" id="diy-close-b" style="padding:6px 12px;">← 返回</button>
                    <button class="feb-btn" id="diy-save-preset" style="padding:6px 12px;">存样式</button>
                    <button class="feb-btn on" id="diy-download" style="padding:6px 14px;">生成/下载</button>
                </div>
            </div>`;

        const closeDiy = () => modal.classList.remove('open');
        modal.querySelector('#diy-back').onclick = closeDiy;
        modal.querySelector('#diy-close').onclick = closeDiy;
        modal.querySelector('#diy-close-b').onclick = closeDiy;
        modal.querySelector('#diy-stage').onclick = () => { if (selStkId) { selStkId = null; syncStickerSelectionDom(); syncStickerPanel(); } };
        modal.querySelectorAll('[data-addstk]').forEach(b => b.onclick = () => addSticker(b.dataset.addstk));
        modal.querySelector('#diy-custom-stk').onclick = () => {
            const u = prompt('粘贴透明底装饰贴纸链接（如 Catbox 链接或文件名）：');
            if (u && u.trim()) addSticker('custom', u.trim());
        };
        modal.querySelector('#diy-stk-lock').onclick = () => {
            stkLocked = !stkLocked;
            syncStickerSelectionDom();
            syncStickerPanel();
        };

        const bindStkMutator = (fn) => {
            const idx = stickers.findIndex(x => x.id === selStkId);
            if (idx === -1) return;
            const cur = stickers[idx];
            fn(cur);
            const node = modal.querySelector(`.diy-stk-node[data-stkid="${cur.id}"]`);
            applyNodeStyle(node, cur, idx);
            syncStickerPanel();
        };
        modal.querySelector('#stk-layer-tog').onclick = () => bindStkMutator(c => { c.aboveText = !c.aboveText; });
        modal.querySelector('#stk-up').onclick = () => {
            const idx = stickers.findIndex(x => x.id === selStkId);
            if (idx > -1 && idx < stickers.length - 1) {
                [stickers[idx], stickers[idx + 1]] = [stickers[idx + 1], stickers[idx]];
                renderStickerStage(); syncStickerPanel();
            }
        };
        modal.querySelector('#stk-down').onclick = () => {
            const idx = stickers.findIndex(x => x.id === selStkId);
            if (idx > 0) {
                [stickers[idx], stickers[idx - 1]] = [stickers[idx - 1], stickers[idx]];
                renderStickerStage(); syncStickerPanel();
            }
        };
        modal.querySelector('#stk-fliph').onclick = () => bindStkMutator(c => { c.flipX = !c.flipX; });
        modal.querySelector('#stk-flipv').onclick = () => bindStkMutator(c => { c.flipY = !c.flipY; });
        modal.querySelector('#stk-dup').onclick = () => {
            const cur = stickers.find(x => x.id === selStkId);
            if (!cur) return;
            const copy = Object.assign({}, cur, { id: uid('stk'), x: Math.min(96, cur.x + 8), y: Math.min(96, cur.y + 8) });
            stickers.push(copy); selStkId = copy.id; renderStickerStage(); syncStickerPanel();
        };
        modal.querySelector('#stk-del').onclick = () => {
            stickers = stickers.filter(x => x.id !== selStkId);
            selStkId = stickers[stickers.length - 1]?.id || null;
            renderStickerStage(); syncStickerPanel();
        };
        modal.querySelector('#sl-stk-sc').oninput = e => bindStkMutator(c => { c.scale = Number(e.target.value) / 100; });
        modal.querySelector('#sl-stk-sx').oninput = e => bindStkMutator(c => { c.scaleX = Number(e.target.value) / 100; });
        modal.querySelector('#sl-stk-sy').oninput = e => bindStkMutator(c => { c.scaleY = Number(e.target.value) / 100; });
        modal.querySelector('#sl-stk-rot').oninput = e => bindStkMutator(c => { c.rotate = Number(e.target.value); });
        modal.querySelector('#sl-stk-op').oninput = e => bindStkMutator(c => { c.opacity = Number(e.target.value); });
        modal.querySelector('#sl-stk-tr').oninput = e => bindStkMutator(c => { c.trimX = Number(e.target.value); c.trimY = Number(e.target.value); });

        const wpInp = modal.querySelector('#diy-wp-url');
        wpInp.onchange = e => { draft.wallpaperUrl = e.target.value.trim(); rebuildPaperBase(); };
        modal.querySelector('#diy-wp-clr').onclick = () => { wpInp.value = ''; draft.wallpaperUrl = ''; rebuildPaperBase(); };
        modal.querySelectorAll('[data-psp]').forEach(b => b.onclick = () => { draft.paraSpacing = b.dataset.psp; rebuildPaperBase(); });
        modal.querySelectorAll('[data-theme]').forEach(b => b.onclick = () => { draft.theme = b.dataset.theme; rebuildPaperBase(); });
        modal.querySelectorAll('[data-tex]').forEach(b => b.onclick = () => { draft.texture = b.dataset.tex; rebuildPaperBase(); });
        modal.querySelectorAll('[data-bdr]').forEach(b => b.onclick = () => { draft.border = b.dataset.bdr; rebuildPaperBase(); });
        modal.querySelectorAll('[data-fnt]').forEach(b => b.onclick = () => { draft.font = b.dataset.fnt; rebuildPaperBase(); });
        modal.querySelectorAll('[data-fsz]').forEach(b => b.onclick = () => { draft.fontSize = Number(b.dataset.fsz); rebuildPaperBase(); });
        modal.querySelector('#diy-c-bg').oninput = (e) => { draft.customBg = e.target.value; rebuildPaperBase(); };
        modal.querySelector('#diy-c-ink').oninput = (e) => { draft.customInk = e.target.value; rebuildPaperBase(); };
        modal.querySelector('#diy-chk-author').onchange = (e) => { draft.showAuthor = e.target.checked; rebuildPaperBase(); };
        modal.querySelector('#diy-chk-date').onchange = (e) => { draft.showDate = e.target.checked; rebuildPaperBase(); };
        modal.querySelector('#diy-save-preset').onclick = () => { s.paperStyle = Object.assign({}, draft); save(); showToast('已保存纸张样式'); };
        modal.querySelector('#diy-download').onclick = async () => {
            if (!cachedBaseCanvas || !cachedTextCanvas || !cachedMetrics) return;
            const { paperBg, paperInk } = getPaperColors();
            const finalUrl = await composeFinalPaperDataUrl(cachedBaseCanvas, cachedTextCanvas, cachedMetrics, stickers, paperBg, paperInk);
            const a = document.createElement('a'); a.href = finalUrl; a.download = `memory-${Date.now()}.png`; a.click();
            modal.innerHTML = `
                <div class="diy-box">
                    <div class="diy-hd">
                        <button class="feb-btn" id="diy-reedit" style="font-size:12px;padding:5px 10px;">← 继续排版</button>
                        <span>成品高清美图</span>
                        <button class="feb-btn danger" id="diy-close2" style="font-size:12px;padding:5px 10px;">× 关闭</button>
                    </div>
                    <div class="diy-preview-wrap" style="flex:1 1 auto!important;height:auto!important;"><img src="${finalUrl}" style="max-width:94%;height:auto;border-radius:6px;box-shadow:0 8px 26px rgba(0,0,0,.72);" /><div class="diy-tip">已自动触发下载，也可直接长按上方成品图存相册</div></div>
                    <div class="diy-ft">
                        <button class="feb-btn" id="diy-reedit-b" style="padding:6px 12px;">← 返回微调</button>
                        <button class="feb-btn on" id="diy-dl-again" style="padding:6px 14px;">再次下载 PNG</button>
                    </div>
                </div>`;
            modal.querySelector('#diy-reedit').onclick = () => openDiyModal(item);
            modal.querySelector('#diy-reedit-b').onclick = () => openDiyModal(item);
            modal.querySelector('#diy-close2').onclick = closeDiy;
            modal.querySelector('#diy-dl-again').onclick = () => { const a2 = document.createElement('a'); a2.href = finalUrl; a2.download = `memory-${Date.now()}.png`; a2.click(); };
        };
        rebuildPaperBase();
        modal.classList.add('open');
    }
// === 第11段结束 ===
// === 第12段开始 ===
    function openItemPreview(it) {
        if (!it) return;
        pc = it.content || '';
        prevItem = it;
        const prevT = document.getElementById('prev-t');
        const prevPhone = document.getElementById('prev-phone-wrap');
        const prevDiyBtn = document.getElementById('prev-diy');
        const prevPhoneBtn = document.getElementById('prev-phone-img');
        const prevInsBtn = document.getElementById('prev-i');
        const prevCopyBtn = document.getElementById('prev-copy');
        const prevEdBtn = document.getElementById('prev-ed');
        if (prevT) { prevT.textContent = pc; prevT.style.display = pc ? 'block' : 'none'; }
        if (prevPhone) {
            if (it.phoneHtml) { prevPhone.innerHTML = buildPhoneIframeHtml(it.phoneHtml, true); prevPhone.style.display = 'block'; }
            else { prevPhone.innerHTML = ''; prevPhone.style.display = 'none'; }
        }
        if (prevDiyBtn) prevDiyBtn.style.display = pc ? 'inline-flex' : 'none';
        if (prevInsBtn) prevInsBtn.style.display = pc ? 'inline-flex' : 'none';
        if (prevCopyBtn) prevCopyBtn.style.display = pc ? 'inline-flex' : 'none';
        if (prevEdBtn) prevEdBtn.style.display = 'inline-flex';
        if (prevPhoneBtn) prevPhoneBtn.style.display = it.phoneHtml ? 'inline-flex' : 'none';
        document.getElementById('prev')?.classList.add('open');
    }

    function openEditModal(itemId = null) {
        const modal = document.getElementById('edit-modal');
        if (!modal) return;
        eid = itemId;
        const ed = eid ? s.items.find(i => i.id === eid) : null;
        const initCatId = ed ? ed.catId : s.activeCatId;
        const initSubId = ed ? (ed.subId || '') : (s.activeSubId || '');
        const co = s.categories.map(c => `<option value="${c.id}" ${initCatId === c.id ? 'selected' : ''}>${esc(c.name)}</option>`).join('');
        const buildSubOptions = (catId, selectedSubId) => {
            const cat = s.categories.find(c => c.id === catId);
            let opts = `<option value="">全部（不指定子分类）</option>`;
            if (cat && cat.subs.length > 0) opts += cat.subs.map(sub => `<option value="${sub.id}" ${selectedSubId === sub.id ? 'selected' : ''}>${esc(sub.name)}</option>`).join('');
            return opts;
        };
        modal.innerHTML = `
            <div id="edit-c">
                <div class="em-hd">
                    <span style="display:inline-flex;align-items:center;gap:6px;">${ICON_EDIT(15)}<span>${ed ? '编辑条目' : '添加条目'}</span></span>
                    <button class="feb-btn" id="em-x" style="padding:4px 9px;">×</button>
                </div>
                <div class="em-grid">
                    <div><span class="form-lbl">一级主分类</span><select class="sel" id="em-c">${co}</select></div>
                    <div><span class="form-lbl">二级子分类</span><select class="sel" id="em-sc">${buildSubOptions(initCatId, initSubId)}</select></div>
                </div>
                <div style="flex-shrink:0;"><span class="form-lbl">标题 / 角色名 / 批次备注（选填）</span><input class="inp" id="em-l" value="${esc(ed?.label || ed?.author || '')}"></div>
                <div class="em-body"><span class="form-lbl">正文内容或图床链接</span><textarea class="inp" id="em-t">${esc(ed?.content || '')}</textarea></div>
                <div class="f-foot">
                    <button class="feb-btn" id="em-cx" style="padding:6px 14px;">取消</button>
                    <button class="feb-btn on" id="em-sv" style="padding:6px 16px;">保存</button>
                </div>
            </div>`;
        const closeEm = () => { modal.classList.remove('open'); eid = null; };
        modal.querySelector('#em-x').onclick = closeEm;
        modal.querySelector('#em-cx').onclick = closeEm;
        const catSel = modal.querySelector('#em-c'), subSel = modal.querySelector('#em-sc');
        catSel.onchange = () => { subSel.innerHTML = buildSubOptions(catSel.value, ''); };
        modal.querySelector('#em-sv').onclick = () => {
            const c = catSel.value, sc = subSel.value, l = modal.querySelector('#em-l').value.trim(), t = modal.querySelector('#em-t').value;
            if (!t.trim() && !ed?.phoneHtml) { showToast('请先填写内容'); return; }
            const now = getNow();
            if (ed) { ed.catId = c; ed.subId = sc; ed.label = l; ed.content = t; ed.editTime = now; }
            else s.items.unshift({ id: uid('item'), catId: c, subId: sc, label: l, content: t, editTime: now });
            s.activeCatId = c; s.activeSubId = sc;
            save(); closeEm(); render();
            showToast(ed ? '已保存修改' : '已添加条目');
        };
        modal.classList.add('open');
    }

    function openSkinModal() {
        const modal = document.getElementById('edit-modal');
        if (!modal) return;
        let draft = Object.assign({ url: '', size: 54, borderless: true }, s.floatSkin || {});
        const renderPreview = () => {
            const box = modal.querySelector('#sk-prev-box');
            const slider = modal.querySelector('#sk-size-slider');
            const valEl = modal.querySelector('#sk-size-val');
            const resolved = getImgSrc(draft.url);
            const sz = Math.min(Math.max(32, Number(draft.size) || 54), 100);
            if (valEl) valEl.textContent = `${sz} px`;
            if (slider) {
                const pct = Math.round(((sz - 32) / (100 - 32)) * 100);
                slider.style.background = `linear-gradient(90deg, #ffd166 ${pct}%, rgba(255,255,255,.16) ${pct}%)`;
            }
            if (!box) return;
            if (resolved) {
                const wrapStyle = draft.borderless
                    ? `width:${sz}px;height:${sz}px;display:flex;align-items:center;justify-content:center;filter:drop-shadow(0 3px 8px rgba(0,0,0,0.65));`
                    : `width:${sz}px;height:${sz}px;border-radius:50%;background:rgba(22,24,34,0.88);border:2px solid #ffd166;overflow:hidden;display:flex;align-items:center;justify-content:center;`;
                box.innerHTML = `<div style="${wrapStyle}"><img src="${esc(resolved)}" referrerpolicy="no-referrer" style="width:100%;height:100%;object-fit:contain;border-radius:${draft.borderless ? '10px' : '50%'};" /></div>`;
            } else {
                box.innerHTML = `<div style="width:${sz}px;height:${sz}px;border-radius:50%;background:rgba(22,24,34,0.88);border:2px solid #ffd166;color:#ffd166;display:flex;align-items:center;justify-content:center;">${getEyeHideSvg(Math.round(sz * 0.48))}</div>`;
            }
        };
        const initSz = Math.min(Math.max(32, Number(draft.size) || 54), 100);
        modal.innerHTML = `
            <div class="skin-box">
                <div class="em-hd">
                    <span style="display:inline-flex;align-items:center;gap:6px;color:#ffd166;">${ICON_SKIN(15)}<span>悬浮球皮肤设置</span></span>
                    <button class="feb-btn" id="sk-x" style="padding:4px 9px;">×</button>
                </div>
                <div class="skin-prev-area" id="sk-prev-box"></div>
                <div>
                    <span class="form-lbl">GIF / 透明贴纸链接（留空恢复小眼睛）</span>
                    <input class="inp" id="sk-url" placeholder="粘贴 https://... 或 Catbox 文件名" value="${esc(draft.url)}">
                </div>
                <div>
                    <span class="form-lbl">拖动调节大小</span>
                    <div class="skin-slider-wrap">
                        <input type="range" class="feb-range" id="sk-size-slider" min="32" max="100" step="1" value="${initSz}">
                        <span class="skin-size-val" id="sk-size-val">${initSz} px</span>
                    </div>
                </div>
                <label style="display:flex;align-items:center;gap:7px;cursor:pointer;color:#e4e8f2;font-size:12px;">
                    <input type="checkbox" id="sk-bdless" ${draft.borderless ? 'checked' : ''}> 去掉圆形底框（适合透明底 GIF 挂件）
                </label>
                <div class="f-foot" style="justify-content:space-between;margin-top:4px;">
                    <button class="feb-btn" id="sk-reset" style="padding:6px 10px;">恢复默认</button>
                    <div style="display:flex;gap:6px;">
                        <button class="feb-btn" id="sk-cx" style="padding:6px 12px;">取消</button>
                        <button class="feb-btn on" id="sk-sv" style="padding:6px 14px;">保存应用</button>
                    </div>
                </div>
            </div>`;
        const closeSk = () => modal.classList.remove('open');
        modal.querySelector('#sk-x').onclick = closeSk;
        modal.querySelector('#sk-cx').onclick = closeSk;
        modal.querySelector('#sk-url').oninput = e => { draft.url = e.target.value; renderPreview(); };
        modal.querySelector('#sk-size-slider').oninput = e => { draft.size = Number(e.target.value); renderPreview(); };
        modal.querySelector('#sk-bdless').onchange = e => { draft.borderless = e.target.checked; renderPreview(); };
        modal.querySelector('#sk-reset').onclick = () => {
            s.floatSkin = { url: '', size: 54, borderless: true };
            save();
            const eyeFloat = document.getElementById('eye-float');
            const isOpen = document.getElementById('ov')?.classList.contains('open');
            setEyeStyle(eyeFloat, !isOpen);
            closeSk();
            showToast('已恢复默认小眼睛');
        };
        modal.querySelector('#sk-sv').onclick = () => {
            s.floatSkin = { url: draft.url.trim(), size: Number(draft.size) || 54, borderless: draft.borderless };
            save();
            const eyeFloat = document.getElementById('eye-float');
            const isOpen = document.getElementById('ov')?.classList.contains('open');
            setEyeStyle(eyeFloat, !isOpen);
            closeSk();
            showToast('已更新悬浮球皮肤');
        };
        renderPreview();
        modal.classList.add('open');
    }
// === 第12段结束 ===
// === 第13段开始 ===
    function init() {
        if (document.getElementById('eye-float')) return;

        const o = document.createElement('div'); o.id = 'ov'; o.innerHTML = '<div id="panel"></div>'; document.body.appendChild(o);
        const panelEl = document.getElementById('panel');
        isolateEvents(panelEl);

        const prev = document.createElement('div'); prev.id = 'prev';
        prev.innerHTML = `<div id="prev-c"><div id="prev-body"><div id="prev-t"></div><div id="prev-phone-wrap" style="display:none;"></div></div><div class="f-foot"><button class="feb-btn" id="prev-x">关闭</button><button class="feb-btn" id="prev-ed">${ICON_EDIT(12)} 编辑</button><button class="feb-btn" id="prev-copy">${ICON_COPY(12)} 复制</button><button class="feb-btn on" id="prev-phone-img" style="display:none;">${ICON_PHONE(12)} 长截屏</button><button class="feb-btn" id="prev-diy">${ICON_IMG(12)} 存图</button><button class="feb-btn on" id="prev-i">${ICON_INS(12)} 填入</button></div></div>`;
        document.body.appendChild(prev);
        isolateEvents(prev);

        const editModal = document.createElement('div'); editModal.id = 'edit-modal'; document.body.appendChild(editModal);
        isolateEvents(editModal);

        const diy = document.createElement('div'); diy.id = 'st-feb-diy'; document.body.appendChild(diy);
        isolateEvents(diy);

        const toast = document.createElement('div'); toast.id = 'st-feb-toast';
        toast.innerHTML = `<span id="toast-txt"></span><button id="undo-b"><span class="undo-clk">${ICON_CLOCK_FADING(14)}</span><span>撤销</span></button><div id="toast-bar"></div>`;
        document.body.appendChild(toast);
        isolateEvents(toast);

        const eyeFloat = document.createElement('div');
        eyeFloat.id = 'eye-float';
        eyeFloat.title = '轻点打开折纸集，按住拖动位置';
        document.body.appendChild(eyeFloat);
        isolateEvents(eyeFloat);
        setEyeStyle(eyeFloat, true);

        let esx = 0, esy = 0, eox = 0, eoy = 0, emv = false, epressing = false, dragReady = false, holdTimer = null;
        const clearHold = () => { if (holdTimer) { clearTimeout(holdTimer); holdTimer = null; } };
        eyeFloat.onpointerdown = e => {
            e.preventDefault(); e.stopPropagation();
            epressing = true; emv = false; dragReady = false;
            const r = eyeFloat.getBoundingClientRect();
            esx = e.clientX; esy = e.clientY; eox = r.left; eoy = r.top;
            try { eyeFloat.setPointerCapture(e.pointerId); } catch (err) {}
            clearHold();
            holdTimer = setTimeout(() => {
                if (epressing) { dragReady = true; eyeFloat.style.setProperty('transform', 'scale(1.12)', 'important'); }
            }, 180);
        };
        eyeFloat.onpointermove = e => {
            if (!epressing || !dragReady) return;
            e.stopPropagation();
            const dx = e.clientX - esx, dy = e.clientY - esy;
            if (!emv && Math.hypot(dx, dy) > 10) emv = true;
            if (emv) {
                const sz = eyeFloat.offsetWidth || 46;
                const maxX = Math.max(8, window.innerWidth - sz - 8), maxY = Math.max(50, window.innerHeight - sz - 10);
                s.eyePosV2 = { x: Math.min(Math.max(8, eox + dx), maxX), y: Math.min(Math.max(50, eoy + dy), maxY) };
                eyeFloat.style.setProperty('left', s.eyePosV2.x + 'px', 'important');
                eyeFloat.style.setProperty('top', s.eyePosV2.y + 'px', 'important');
                eyeFloat.style.setProperty('right', 'auto', 'important');
                eyeFloat.style.setProperty('bottom', 'auto', 'important');
            }
        };
        const endEyePress = e => {
            if (!epressing) return;
            e.stopPropagation();
            epressing = false; clearHold();
            eyeFloat.style.setProperty('transform', 'scale(1)', 'important');
            try { if (eyeFloat.hasPointerCapture(e.pointerId)) eyeFloat.releasePointerCapture(e.pointerId); } catch (err) {}
            if (emv) save();
            else if (e.type !== 'pointercancel') openFromEye();
        };
        eyeFloat.onpointerup = endEyePress;
        eyeFloat.onpointercancel = endEyePress;

        window.addEventListener('resize', () => {
            if (eyeFloat.style.display !== 'none') setEyeStyle(eyeFloat, true);
            const p = document.getElementById('panel');
            if (p && o.classList.contains('open')) applyPanelRect(p);
        });

        document.getElementById('prev-x').onclick = () => prev.classList.remove('open');
        document.getElementById('prev-ed').onclick = () => { prev.classList.remove('open'); if (prevItem) openEditModal(prevItem.id); };
        document.getElementById('prev-copy').onclick = () => { copyToMobileClipboard(pc); showToast('已复制到剪贴板'); };
        document.getElementById('prev-i').onclick = () => { ins(pc); prev.classList.remove('open'); };
        document.getElementById('prev-diy').onclick = () => { prev.classList.remove('open'); if (prevItem) openDiyModal(prevItem); };
        document.getElementById('prev-phone-img').onclick = () => { prev.classList.remove('open'); if (prevItem?.phoneHtml) exportRenderedPhoneImage(prevItem.phoneHtml); };
        document.getElementById('undo-b').onclick = () => {
            const targetId = lastDeletedId;
            if (!targetId) return;
            lastDeletedId = null;
            if (toastTimer) clearTimeout(toastTimer);
            if (countdownTimer) clearInterval(countdownTimer);
            const uBtn = document.getElementById('undo-b');
            const bar = document.getElementById('toast-bar');
            if (uBtn) uBtn.classList.add('rewinding');
            if (bar) bar.classList.remove('active');
            const idx = s.trash.findIndex(x => x.id === targetId);
            if (idx > -1) {
                const item = s.trash.splice(idx, 1)[0], targetCat = s.categories.find(c => c.id === item.catId);
                if (!targetCat) { item.catId = s.activeCatId; item.subId = ''; }
                else if (item.subId && !targetCat.subs.some(sub => sub.id === item.subId)) { item.subId = ''; }
                delete item.delTime; s.items.unshift(item); save(); render();
            }
            setTimeout(() => { toast.classList.remove('show'); if (uBtn) uBtn.classList.remove('rewinding'); }, 340);
        };
    }

    function injectWandMenu() {
        const menu = document.getElementById('extensionsMenu');
        if (!menu || document.getElementById('st-origami-wand-btn')) return;
        const btn = document.createElement('div');
        btn.id = 'st-origami-wand-btn';
        btn.className = 'list-group-item flex-container flexGap5 interactable';
        btn.innerHTML = `${EYE_OPEN_SVG}<span>打开折纸集</span>`;
        btn.onclick = () => openFromEye();
        menu.appendChild(btn);
    }

    function addSubCategory(cat) {
        if (!cat) return;
        const n = prompt(`在「${cat.name}」下新建子分类（如：开心、难过）：`);
        if (!n || !n.trim()) return;
        const ns = { id: uid('sub'), name: n.trim() };
        cat.subs.push(ns); s.activeSubId = ns.id; save(); render();
    }

    function buildPackConsoleHtml() {
        const ctx = window.SillyTavern?.getContext?.();
        const total = Array.isArray(ctx?.chat) ? ctx.chat.length : 0;
        const maxIdx = Math.max(0, total - 1);
        const lastDone = s.packProgress[getCurrentChatKey()];
        const defStart = (typeof lastDone === 'number' && lastDone < maxIdx) ? (lastDone + 1) : Math.max(1, maxIdx - 19);
        const defEnd = maxIdx;
        const lastTip = typeof lastDone === 'number' ? `上次已包至 #${lastDone}楼` : '首次打包';
        let btnsHtml = '';
        if (s.activeSubId === 'sub_pack_story') {
            btnsHtml = `<button class="pack-go" id="pack-btn-story">${ICON_FILE(13)}<span>打包正文+小手机生成卡片</span></button>`;
        } else if (s.activeSubId === 'sub_pack_summary') {
            btnsHtml = `<button class="pack-go alt" id="pack-btn-summary">${ICON_SUMMARY(13)}<span>打包预设摘要生成卡片</span></button>`;
        } else {
            btnsHtml = `<button class="pack-go" id="pack-btn-story">${ICON_FILE(13)}<span>打包正文+小手机生成卡片</span></button><button class="pack-go alt" id="pack-btn-summary">${ICON_SUMMARY(13)}<span>打包预设摘要生成卡片</span></button>`;
        }
        return `
            <div class="pack-card jump-card">
                <div class="pack-hd" style="color:#ffd166;"><span style="display:inline-flex;align-items:center;gap:5px;">${ICON_LOCATE(13)}<span>楼层直达跳转</span></span><span>${total > 0 ? `共 #0~#${maxIdx}楼` : '未打开聊天'}</span></div>
                <div class="pack-range"><span>跳至 #</span><input class="pack-num" type="number" id="jump-floor-inp" min="0" max="${maxIdx}" placeholder="楼号"><button class="feb-btn gold" id="jump-floor-go" style="padding:4px 10px;">跳转</button><button class="feb-btn" id="jump-top">最顶 #0</button><button class="feb-btn" id="jump-mid">中间</button><button class="feb-btn" id="jump-end">最新</button></div>
            </div>
            <div class="pack-card">
                <div class="pack-hd"><span style="display:inline-flex;align-items:center;gap:5px;">${ICON_PACK(13)}<span>剧情打包生成卡片</span></span><span>${total > 0 ? `#0~#${maxIdx}楼 · ${lastTip}` : '未打开聊天'}</span></div>
                <div class="pack-range"><span>从 #</span><input class="pack-num" type="number" id="pack-start" min="0" max="${maxIdx}" value="${defStart}"><span>到 #</span><input class="pack-num" type="number" id="pack-end" min="0" max="${maxIdx}" value="${defEnd}"><span>楼</span></div>
                <div class="pack-quick"><button class="feb-btn" id="pq-next">接上次进度</button><button class="feb-btn" id="pq-20">最近 20 楼</button><button class="feb-btn" id="pq-50">最近 50 楼</button></div>
                <div class="pack-actions">${btnsHtml}</div>
                <div class="pack-tip">点按钮先生成普通卡片；点卡片可全屏预览，点卡片上的复制图标即可送进手机剪贴板。</div>
            </div>`;
    }
// === 第13段结束 ===
// === 第14段开始 ===
    function render() {
        const p = document.getElementById('panel');
        if (!p) return;
        if (cv === 'trash') { renderTrash(p); return; }

        const curCat = s.categories.find(c => c.id === s.activeCatId);
        const isImgCat = curCat && (curCat.name.includes('表情') || curCat.name.toLowerCase().includes('emoji') || curCat.name.toLowerCase().includes('pic'));
        const isMemoryCat = curCat && (curCat.id === 'cat_memory' || curCat.name === '回忆');
        const isPackCat = curCat && (curCat.id === 'cat_pack' || curCat.name === '楼层/摘要');
        const ai = s.items.filter(i => i.catId === s.activeCatId && (!s.activeSubId || i.subId === s.activeSubId));

        const th = s.categories.map(c => {
            const ac = c.id === s.activeCatId ? 'on' : '';
            const de = em && c.id !== 'cat_memory' && c.id !== 'cat_pack' && s.categories.length > 1 ? `<span class="t-del" data-dc="${c.id}">×</span>` : '';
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
            subBarHtml = `<div class="sub-tabs"><div class="sub-tab ${allOn}" data-sc="">全部</div>${subItemsHtml}<button class="feb-btn" id="add-sub-inline" style="padding:1px 6px;font-size:11px;border-radius:10px;">+</button></div>`;
        }

        const packPanelHtml = isPackCat ? buildPackConsoleHtml() : '';
        let bh = '';
        if (ai.length === 0) {
            if (isPackCat) bh = `${packPanelHtml}<div class="empty" style="padding:10px 5px;">这里还没有打包卡片，选好楼层点上方按钮就会生成普通卡片哦</div>`;
            else bh = isMemoryCat ? '<div class="empty">还没有收藏回忆，去酒馆消息右上角点小铅笔旁的金色书签试试吧</div>' : '<div class="empty">空的，点上方「+ 添加」存入内容</div>';
        } else if (isImgCat) {
            bh = `<div class="img-section"><div class="img-row">${ai.map(i => `<div class="feb-item img" data-i="${i.id}"><div class="img-corner-acts"><button class="img-mini-btn" title="编辑" data-a="ed">${ICON_EDIT(11)}</button><button class="img-mini-btn" title="删除" data-a="del">${ICON_DEL(11)}</button></div><img src="${esc(getImgSrc(i.content))}" referrerpolicy="no-referrer" loading="lazy"><div class="lbl">${esc(i.label?.trim() || '表情')}</div></div>`).join('')}</div></div>`;
        } else {
            bh = `${packPanelHtml}<div class="txt-section">${ai.map(i => {
                const isPhoneOnly = Boolean(i.phoneHtml) && !i.content;
                const displayTxt = i.label?.trim() ? `【${i.label.trim()}】\n${i.content}` : (i.content || '');
                const subObj = curCat?.subs.find(sub => sub.id === i.subId);
                const subTag = subObj ? `<span class="sub-badge">${esc(subObj.name)}</span>` : '';
                const metaLeft = i.author ? `${esc(i.author)} ${esc(i.floor || '')} · ${i.editTime || ''}` : (i.editTime ? `编辑:${i.editTime}` : '');
                const timeTag = (metaLeft || subTag) ? `<div class="time-tag"><span>${metaLeft}</span>${subTag}</div>` : '';
                const insBtn = i.content ? `<button class="i-btn ins" title="填入酒馆输入框" data-a="ins">${ICON_INS(13)}</button><button class="i-btn cpy cpy-pill" title="复制到手机剪贴板" data-a="copy">${ICON_COPY(12)}<span>复制</span></button>` : '';
                const imgGenBtn = (isMemoryCat && i.content) ? `<button class="i-btn img-gen" data-a="diy">${ICON_IMG(12)}<span>存图</span></button>` : '';
                const phoneGenBtn = i.phoneHtml ? `<button class="i-btn phone-gen" data-a="pimg">${ICON_PHONE(12)}<span>长截屏</span></button>` : '';
                const zoomPhoneBtn = isPhoneOnly ? `<button class="i-btn img-gen" data-a="zoom">${ICON_ZOOM(12)}<span>大屏</span></button>` : '';
                const txtHtml = (!isPhoneOnly && displayTxt) ? `<div class="lbl">${esc(displayTxt)}</div>` : '';
                const phonePreviewHtml = i.phoneHtml ? `<div class="mem-phone-tag"><span>渲染小手机（框内可滑）</span></div><div class="mem-phone-box">${buildPhoneIframeHtml(i.phoneHtml, false)}</div>` : '';
                return `<div class="feb-item txt" data-i="${i.id}"><div class="tool"><div style="display:flex;gap:4px;align-items:center;flex-wrap:wrap;">${insBtn}${imgGenBtn}${phoneGenBtn}${zoomPhoneBtn}</div><div style="display:flex;gap:4px"><button class="i-btn del-sub" title="删除" data-a="del">${ICON_DEL(13)}</button><button class="i-btn ed" title="编辑" data-a="ed">${ICON_EDIT(13)}</button></div></div>${timeTag}${txtHtml}${phonePreviewHtml}</div>`;
            }).join('')}</div>`;
        }

        p.innerHTML = `<div class="hd-title-row"><button class="eye-btn" id="eye-hide" title="收起为悬浮球">${EYE_OPEN_SVG}</button><div class="hd-title" id="drag-handle">折纸集</div><button class="close-x" id="cls" title="收起为悬浮球">×</button></div><div class="hd-tools"><button class="feb-btn" id="add-i">+ 添加</button><button class="feb-btn" id="add-sc">+ 子分类</button><button class="feb-btn gold" id="skin-cfg">${ICON_SKIN(12)}<span>皮肤</span></button><button class="feb-btn" id="go-trash">${ICON_TRASH_BIN(12)}<span>回收站</span></button><button class="feb-btn ${em ? 'on' : ''}" id="tog-ed">${em ? '完成' : '管理'}</button></div><div class="tabs">${th}<button class="feb-btn" id="add-c" style="padding:2px 8px;">+</button></div>${subBarHtml}<div class="body">${bh}</div>${em ? `<div class="b-bar"><span style="opacity:.75">管理模式</span><div style="display:flex;gap:4px"><button class="feb-btn" id="exp">导出</button><button class="feb-btn" id="imp">导入</button><input type="file" id="f-inp" accept=".json" style="display:none"></div></div>` : ''}`;
        bindDrag(p); bindResize(p); bind(p);
    }

    function bindDrag(p) {
        const handle = p.querySelector('#drag-handle'); if (!handle) return;
        let sx = 0, sy = 0, ox = 0, oy = 0, dragging = false;
        handle.onpointerdown = e => { dragging = true; try { handle.setPointerCapture(e.pointerId); } catch (err) {} sx = e.clientX; sy = e.clientY; ox = s.panelPos.x; oy = s.panelPos.y; };
        handle.onpointermove = e => {
            if (!dragging) return;
            s.panelPos.x = Math.min(Math.max(4, ox + (e.clientX - sx)), Math.max(4, window.innerWidth - p.offsetWidth - 4));
            s.panelPos.y = Math.min(Math.max(4, oy + (e.clientY - sy)), Math.max(4, window.innerHeight - p.offsetHeight - 4));
            p.style.left = s.panelPos.x + 'px'; p.style.top = s.panelPos.y + 'px';
        };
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
            const realIdx = s.trash.length - 1 - revIdx, l = i.label?.trim() || i.content || '[渲染小手机]', shortL = l.length > 20 ? l.substring(0, 20) + '...' : l;
            const catObj = s.categories.find(c => c.id === i.catId), subObj = catObj?.subs.find(sub => sub.id === i.subId);
            const pathName = catObj ? (subObj ? `${catObj.name} · ${subObj.name}` : catObj.name) : '未知';
            return `<div class="feb-item trash-item"><div class="time-tag"><span>原:${esc(pathName)}</span><span style="color:#ff9999">删:${i.delTime ? i.delTime.substring(11) : '无'}</span></div><div class="lbl" style="margin-top:2px">${esc(shortL)}</div><div class="trash-act"><button class="feb-btn danger" style="padding:2px 6px;font-size:10px" data-tdel="${realIdx}">彻底删除</button><button class="feb-btn on" style="padding:2px 6px;font-size:10px" data-tres="${realIdx}">恢复</button></div></div>`;
        }).join('')}</div>`;
        p.innerHTML = `<div class="hd-title-row"><button class="eye-btn" id="eye-hide">${EYE_OPEN_SVG}</button><div class="hd-title" id="drag-handle">回收站</div><button class="close-x" id="cls">×</button></div><div class="hd-tools" style="border-bottom:none;padding-bottom:0;"><button class="feb-btn" id="back-list">返回列表</button></div><div class="body" style="margin-top:8px">${bh}</div>`;
        bindDrag(p); bindResize(p);
        p.querySelector('#eye-hide').onclick = hideToEye; p.querySelector('#cls').onclick = hideToEye;
        p.querySelector('#back-list').onclick = () => { cv = 'list'; render(); };
        p.querySelectorAll('.feb-btn[data-tdel]').forEach(b => { b.onclick = e => { e.stopPropagation(); if (confirm('彻底删除无法恢复，确定吗？')) { s.trash.splice(b.dataset.tdel, 1); save(); renderTrash(p); } }; });
        p.querySelectorAll('.feb-btn[data-tres]').forEach(b => { b.onclick = e => { e.stopPropagation(); const item = s.trash.splice(b.dataset.tres, 1)[0], tc = s.categories.find(c => c.id === item.catId); if (!tc) { item.catId = s.activeCatId; item.subId = ''; } else if (item.subId && !tc.subs.some(sub => sub.id === item.subId)) item.subId = ''; delete item.delTime; s.items.unshift(item); save(); renderTrash(p); }; });
    }

    function bind(p) {
        const curCat = s.categories.find(c => c.id === s.activeCatId);
        p.querySelector('#eye-hide').onclick = hideToEye; p.querySelector('#cls').onclick = hideToEye;
        p.querySelector('#tog-ed').onclick = () => { em = !em; render(); };
        p.querySelector('#add-i').onclick = () => openEditModal(null);
        p.querySelector('#add-sc').onclick = () => addSubCategory(curCat);
        p.querySelector('#add-sub-inline')?.addEventListener('click', () => addSubCategory(curCat));
        p.querySelector('#go-trash').onclick = () => { cv = 'trash'; render(); };
        p.querySelector('#skin-cfg').onclick = openSkinModal;
        p.querySelector('#add-c').onclick = () => {
            const n = prompt('请输入新主分类名称：');
            if (!n || !n.trim()) return;
            const nc = { id: uid('cat'), name: n.trim(), subs: [] };
            s.categories.push(nc); s.activeCatId = nc.id; s.activeSubId = ''; save(); render();
        };

        const jumpInp = p.querySelector('#jump-floor-inp');
        if (jumpInp) {
            const getMaxIdx = () => Math.max(0, (window.SillyTavern?.getContext?.()?.chat?.length || 1) - 1);
            p.querySelector('#jump-floor-go')?.addEventListener('click', () => jumpToFloor(jumpInp.value));
            jumpInp.addEventListener('keydown', e => { if (e.key === 'Enter') jumpToFloor(jumpInp.value); });
            p.querySelector('#jump-top')?.addEventListener('click', () => { jumpInp.value = 0; jumpToFloor(0); });
            p.querySelector('#jump-mid')?.addEventListener('click', () => { const m = Math.floor(getMaxIdx() / 2); jumpInp.value = m; jumpToFloor(m); });
            p.querySelector('#jump-end')?.addEventListener('click', () => { const m = getMaxIdx(); jumpInp.value = m; jumpToFloor(m); });
        }

        const stInp = p.querySelector('#pack-start'), edInp = p.querySelector('#pack-end');
        if (stInp && edInp) {
            const getMaxIdx = () => Math.max(0, (window.SillyTavern?.getContext?.()?.chat?.length || 1) - 1);
            p.querySelector('#pq-next')?.addEventListener('click', () => {
                const m = getMaxIdx(), last = s.packProgress[getCurrentChatKey()];
                stInp.value = (typeof last === 'number' && last < m) ? (last + 1) : Math.max(1, m - 19);
                edInp.value = m;
            });
            p.querySelector('#pq-20')?.addEventListener('click', () => { const m = getMaxIdx(); stInp.value = Math.max(1, m - 19); edInp.value = m; });
            p.querySelector('#pq-50')?.addEventListener('click', () => { const m = getMaxIdx(); stInp.value = Math.max(1, m - 49); edInp.value = m; });
            p.querySelector('#pack-btn-story')?.addEventListener('click', () => runPackToCard('story', stInp.value, edInp.value));
            p.querySelector('#pack-btn-summary')?.addEventListener('click', () => runPackToCard('summary', stInp.value, edInp.value));
        }

        p.querySelectorAll('.tab').forEach(t => {
            t.onclick = e => {
                const d = e.target.closest('.t-del');
                if (d) {
                    if (confirm('删除该主分类会一并删除里面的条目，确定吗？')) {
                        const c = d.dataset.dc;
                        s.categories = s.categories.filter(x => x.id !== c); s.items = s.items.filter(x => x.catId !== c);
                        if (s.activeCatId === c) { s.activeCatId = s.categories[0]?.id || ''; s.activeSubId = ''; }
                        save(); render();
                    }
                    return;
                }
                s.activeCatId = t.dataset.c; s.activeSubId = ''; save(); render();
            };
        });
        p.querySelectorAll('.sub-tab').forEach(st => {
            st.onclick = e => {
                const d = e.target.closest('.st-del');
                if (d && curCat) {
                    const subId = d.dataset.ds, subObj = curCat.subs.find(x => x.id === subId);
                    if (confirm(`删除子分类「${subObj?.name || ''}」会一并删除里面的条目，确定吗？`)) {
                        curCat.subs = curCat.subs.filter(x => x.id !== subId);
                        s.items = s.items.filter(it => !(it.catId === curCat.id && it.subId === subId));
                        if (s.activeSubId === subId) s.activeSubId = '';
                        save(); render();
                    }
                    return;
                }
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
                    else if (a === 'zoom') openItemPreview(it);
                    else if (a === 'ed') openEditModal(it.id);
                    else if (a === 'del') { s.items = s.items.filter(x => x.id !== it.id); it.delTime = getNow(); s.trash.push(it); save(); render(); showToast('', it.id); }
                    return;
                }
                const isImgCat = curCat && (curCat.name.includes('表情') || curCat.name.toLowerCase().includes('emoji') || curCat.name.toLowerCase().includes('pic'));
                if (isImgCat) {
                    ins(it.content);
                    c.classList.add('sent');
                    setTimeout(() => c.classList.remove('sent'), 600);
                } else {
                    openItemPreview(it);
                }
            };
        });
        p.querySelector('#exp')?.addEventListener('click', () => {
            const b = new Blob([JSON.stringify(s, null, 2)], { type: 'application/json' }), u = URL.createObjectURL(b), a = document.createElement('a');
            a.href = u; a.download = `st-origami-notes-backup-${new Date().toISOString().slice(0, 10)}.json`; a.click(); URL.revokeObjectURL(u);
        });
        const f = p.querySelector('#f-inp');
        p.querySelector('#imp')?.addEventListener('click', () => f?.click());
        f?.addEventListener('change', e => {
            const file = e.target.files?.[0]; if (!file) return;
            const r = new FileReader();
            r.onload = () => {
                try {
                    const pd = JSON.parse(r.result);
                    if (!Array.isArray(pd.categories) || !Array.isArray(pd.items)) throw new Error();
                    pd.categories.forEach(c => { if (!Array.isArray(c.subs)) c.subs = []; });
                    s.categories = pd.categories; s.items = pd.items; s.trash = pd.trash || [];
                    s.activeCatId = s.categories[0]?.id || ''; s.activeSubId = ''; save(); render(); showToast('已导入备份');
                } catch (err) { alert('备份文件格式有误！'); }
            };
            r.readAsText(file);
        });
    }

    const boot = () => {
        load();
        init();
        injectMessageButtons();
        injectWandMenu();
        new MutationObserver(() => {
            injectMessageButtons();
            injectWandMenu();
        }).observe(document.body, { childList: true, subtree: true });
    };
    if (window.jQuery) window.jQuery(boot);
    else if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
    else boot();
})();
// === 第14段结束 ===
