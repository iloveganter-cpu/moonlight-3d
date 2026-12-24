/* Moonlight: живые комнаты + курсор-огонёк. Вставка в Тильде (T123): <div id="ml-rooms"></div><script src="https://iloveganter-cpu.github.io/moonlight-3d/rooms/rooms.js"></script>
   Только часть: data-only="cursor" / "extras,cursor"; отключить: data-extras="off", data-cursor="off"; курсор по умолчанию — звезда; data-cursor="spot" — трековый спот, "glow" — старый огонёк. Фонарик: <div id="ml-flash"></div> (иначе сам встаёт перед T603) */
(() => {
if (window.__mlRooms) return; window.__mlRooms = 1;
const SCRIPT = document.currentScript;
const BASE = SCRIPT ? SCRIPT.src.replace(/[^/]*$/, '') : 'https://iloveganter-cpu.github.io/moonlight-3d/rooms/';
const ML_BETA = 1;
const ML_SWAP = {"living":{"light":"chand","label":"Люстра","pick":"Люстра: примерьте другую","room":"Гостиная","items":[{"code":"LH53263","prod":"Есть в каталоге","url":"","dir":"","thumb":"living_LH53263.jpg"},{"code":"LH72453","name":"Люстра Ambrella LH72453","prod":"Ø1000 × 290 мм · 27 500 сом","url":"https://moonlight-kg.store/lustra/tproduct/727665115-702888177594-podvesnaya-lyustra-ambrella-lh72453","dir":"living_LH72453/","thumb":"living_LH72453.jpg","hs":[[0.4319,0.1583],[0.5423,0.1474],[0.5788,0.2167],[0.5788,0.2273],[0.5107,0.2649],[0.4299,0.2391]]},{"code":"LH53292","name":"Люстра Ambrella LH53292","prod":"Ø675 × 345 мм · 43 200 сом","url":"https://moonlight-kg.store/lustra_potolok/tproduct/3295796703-783384306294-potolochnaya-lyustra-s-mramorom-ambrella","dir":"living_LH53292/","thumb":"living_LH53292.jpg","hs":[[0.4456,0.2745],[0.4912,0.2469],[0.5522,0.267],[0.537,0.3006],[0.4784,0.3042]]},{"code":"LH55202","name":"Люстра Ambrella LH55202","prod":"Ø800 × 340 мм · 39 600 сом","url":"https://moonlight-kg.store/lustra_potolok/tproduct/3295796703-646644802864-potolochnaya-lyustra-ambrella-lh55202","dir":"living_LH55202/","thumb":"living_LH55202.jpg","hs":[[0.4564,0.0366],[0.5666,0.0641],[0.5195,0.0202],[0.4425,0.124],[0.4856,0.146],[0.4266,0.0673]]},{"code":"LH56064","name":"Люстра Ambrella LH56064","prod":"Ø700 × 305 мм · 37 200 сом","url":"https://moonlight-kg.store/lustra_potolok/tproduct/3295796703-729225630104-potolochnaya-lyustra-ambrella-lh56064","dir":"living_LH56064/","thumb":"living_LH56064.jpg","hs":[[0.4417,0.2001],[0.4732,0.173],[0.5265,0.1771],[0.5353,0.2372],[0.4941,0.2465],[0.4543,0.2319]]}]},"bedroom":{"light":"pend","label":"Люстра","pick":"Люстра: примерьте другую","room":"Спальня","items":[{"code":"LH55114","prod":"Ø650 × 225 мм · 26 600 сом","url":"https://moonlight-kg.store/lustra/tproduct/727665115-175039073674-podvesnaya-lyustra-ambrella-lh55114","dir":"","thumb":"bedroom_LH55114.jpg"},{"code":"LH55104","name":"Люстра Ambrella LH55104","prod":"Ø650 × 225 мм · 24 400 сом","url":"https://moonlight-kg.store/lustra/tproduct/727665115-719814628364-podvesnaya-lyustra-ambrella-lh55104","dir":"bedroom_LH55104/","thumb":"bedroom_LH55104.jpg","hs":[[0.4696,0.2431],[0.5304,0.2431],[0.5551,0.2721],[0.5251,0.3056],[0.4749,0.3056],[0.445,0.2826]]},{"code":"LH72471","name":"Люстра Ambrella LH72471","prod":"Ø800 × 290 мм · 22 100 сом","url":"https://moonlight-kg.store/lustra/tproduct/727665115-376916782174-podvesnaya-lyustra-ambrella-lh72471","dir":"bedroom_LH72471/","thumb":"bedroom_LH72471.jpg","hs":[[0.4458,0.2909],[0.4459,0.3022],[0.5542,0.2909],[0.5541,0.3022],[0.5,0.3315],[0.5,0.341]]},{"code":"LH56063","name":"Люстра Ambrella LH56063","prod":"Ø600 × 305 мм · 28 300 сом","url":"https://moonlight-kg.store/lustra_potolok/tproduct/3295796703-772311590964-potolochnaya-lyustra-ambrella-lh56063","dir":"bedroom_LH56063/","thumb":"bedroom_LH56063.jpg","hs":[[0.4586,0.301],[0.5086,0.2928],[0.5371,0.3132],[0.5371,0.3236],[0.5073,0.3402],[0.4626,0.3342]]},{"code":"LH58114","name":"Люстра Ambrella LH58114","prod":"Ø660 × 390 мм · 11 700 сом","url":"https://moonlight-kg.store/lustra_potolok/tproduct/3295796703-270938599654-potolochnaya-lyustra-ambrella-lh58114","dir":"bedroom_LH58114/","thumb":"bedroom_LH58114.jpg","hs":[[0.4492,0.2174],[0.5,0.1911],[0.5508,0.2174],[0.5507,0.2282],[0.528,0.2621],[0.472,0.2621]]}]},"kitchen":{"light":"pend","label":"Подвес над островом","pick":"Подвес над островом: примерьте другой","room":"Кухня","items":[{"code":"900813","prod":"900 мм · 32 800 сом","url":"https://moonlight-kg.store/eglo/tproduct/727664678-514492485724-podvesnoi-svetilnik-eglo-caprarola-90081","dir":"","thumb":"kitchen_900813.jpg"},{"code":"TR303244","name":"Подвес Ambrella TR303244","prod":"870 × 120 × 780 мм · 9 300 сом","url":"https://moonlight-kg.store/lustra/tproduct/727665115-614118449944-podvesnaya-lyustra-ambrella-tr303244","dir":"kitchen_TR303244/","thumb":"kitchen_TR303244.jpg","hs":[[0.5061,0.2557],[0.5061,0.269],[0.5671,0.269],[0.3841,0.2557],[0.4451,0.2557],[0.4451,0.269]]},{"code":"901193","name":"Подвес EGLO 901193","prod":"975 × 150 × 1100 мм · 37 900 сом","url":"https://moonlight-kg.store/eglo/tproduct/727664678-491161306664-podvesnoi-svetilnik-eglo-ciampino-901193","dir":"kitchen_901193/","thumb":"kitchen_901193.jpg","hs":[[0.3762,0.3921],[0.3763,0.4051],[0.4427,0.4051],[0.5091,0.3921],[0.5755,0.3921],[0.5754,0.4051]]},{"code":"39764","name":"Подвес EGLO 39764","prod":"1020 × 300 × 1500 мм · 15 300 сом","url":"https://moonlight-kg.store/podvessvetilniki/tproduct/727665163-756345357962-podvesnaya-lyustra-eglo-tamaresco-39764","dir":"kitchen_39764/","thumb":"kitchen_39764.jpg","hs":[[0.5095,0.3493],[0.5095,0.3624],[0.442,0.3493],[0.4421,0.3624]]},{"code":"390466","name":"Подвес EGLO 390466","prod":"1500 × 340 мм · 98 000 сом","url":"https://moonlight-kg.store/lustra/tproduct/727665115-872550717052-podvesnoi-svetilnik-eglo-fruitera-390466","dir":"kitchen_390466/","thumb":"kitchen_390466.jpg","hs":[[0.3842,0.4206],[0.3839,0.3799],[0.5629,0.3671],[0.4469,0.3178],[0.6279,0.2829],[0.5051,0.2543]]}]}};
if (!document.getElementById('ml-font')){ const l = document.createElement('link'); l.id = 'ml-font'; l.rel = 'stylesheet'; l.href = 'https://fonts.googleapis.com/css2?family=Nunito+Sans:wght@300;400;600;700&display=swap'; document.head.appendChild(l); }
const st = document.createElement('style'); st.textContent = "\n#ml-rooms{--night:var(--ml-d,var(--mlc-graphite,#2F3438));--night-2:color-mix(in srgb,var(--night) 86%,#fff);--night-3:color-mix(in srgb,var(--night) 74%,#fff);--night-line:color-mix(in srgb,var(--night) 70%,#fff);--night-ink:#F3F4F5;--night-muted:#AAACAE;\n  --muted:#AAACAE;--f-display:var(--ml-font);--f-body:var(--ml-font);--f-mono:var(--ml-font);\n  background:var(--night);color:var(--night-ink);font-family:var(--ml-font);line-height:1.5;padding:72px 0 64px;-webkit-font-smoothing:antialiased}\n:root{--glow:#FFB46B;--ml-amber:var(--mlc-moon,#BCD0E6);--ml-font:var(--mlc-font,'Avenir Next','Avenir','Nunito Sans',Arial,Helvetica,sans-serif)}\n#ml-rooms *{box-sizing:border-box}\n#ml-rooms button{font-family:inherit;margin:0}\n#ml-rooms .ml-wrap{max-width:1200px;margin:0 auto;padding:0 20px}\n#ml-rooms .ml-hd{text-align:center;margin-bottom:34px}\n#ml-rooms .ml-hd h2{font:300 clamp(22px,2.9vw,36px)/1.25 var(--ml-font);text-transform:uppercase;letter-spacing:.16em;margin:0 0 14px;color:#fff}\n#ml-rooms .ml-hd::before{content:\"\";display:block;width:34px;height:34px;margin:0 auto 18px;background:var(--ml-star) center/contain no-repeat}\n#ml-rooms .ml-hd p{color:var(--night-muted);font-size:16px;max-width:62ch;margin:0 auto}\n#ml-rooms .lr{border-radius:24px;background:color-mix(in srgb,var(--night) 72%,#000)}\n#ml-rooms .lr-note{color:var(--night-muted);margin-top:14px}\n#ml-rooms .lr-lt .nm{font-weight:600}\n#ml-rooms .lr-kval{font-weight:300;letter-spacing:.02em}\n#ml-rooms .lr-chip.on,#ml-rooms .lr-rooms button.on{background:var(--mlc-light,#F4F5F6);color:var(--mlc-graphite,#2F3438);border-color:var(--mlc-light,#F4F5F6)}\n#ml-rooms .ml-cta{display:flex;justify-content:center;margin-top:28px}\n#ml-rooms .ml-btn{display:inline-flex;align-items:center;justify-content:center;height:46px;padding:0 28px;border-radius:30px;background:var(--mlc-light,#F4F5F6);color:var(--mlc-graphite,#2F3438);font:600 14px/1 var(--ml-font);letter-spacing:.04em;text-decoration:none;transition:transform .15s,box-shadow .2s}\n#ml-rooms .ml-btn:hover{transform:translateY(-1px);box-shadow:0 0 24px color-mix(in srgb,var(--glow) 45%,transparent)}\n@media (max-width:640px){#ml-rooms{padding:48px 0 44px}#ml-rooms .ml-wrap{padding:0 12px}#ml-rooms .lr{border-radius:18px;padding:10px}}\n/* live room */\n#ml-rooms .lr{background:var(--night);color:var(--night-ink);border-radius:24px;padding:14px;display:grid;grid-template-columns:minmax(0,1fr) 320px;gap:14px}\n@media (max-width:1000px){#ml-rooms .lr{grid-template-columns:minmax(0,1fr)}}\n#ml-rooms .lr-view{display:grid;gap:12px;min-width:0;align-content:start}\n#ml-rooms .lr-loading[hidden]{display:none}\n#ml-rooms .lr-frame{position:relative;aspect-ratio:16/9;max-width:100%;border-radius:14px;overflow:hidden;background:#000}\n#ml-rooms .lr-frame canvas{position:absolute;inset:0;width:100%;height:100%;display:block}\n#ml-rooms .lr-loading{position:absolute;inset:0;display:grid;place-items:center;text-align:center;padding:16px;font-family:var(--f-mono);font-size:13px;color:var(--night-muted);background:var(--night-2)}\n#ml-rooms .lr-tag{position:absolute;left:12px;top:12px;font-family:var(--f-mono);font-size:11px;letter-spacing:.06em;text-transform:uppercase;background:rgba(8,9,11,.6);backdrop-filter:blur(6px);padding:6px 10px;border-radius:99px;color:var(--night-muted)}\n#ml-rooms .lr-tag b{color:var(--night-ink);font-weight:500}\n#ml-rooms .lr-hs{position:absolute;width:34px;height:34px;margin:-17px 0 0 -17px;border-radius:50%;border:0;background:transparent;cursor:pointer;padding:0}\n#ml-rooms .lr-hs::after{content:\"\";position:absolute;inset:9px;border-radius:50%;border:1.5px solid rgba(255,255,255,.55);background:rgba(17,19,22,.35);transition:all .25s}\n#ml-rooms .lr-hs.on::after{border-color:var(--glow);background:color-mix(in srgb,var(--glow) 55%,transparent);box-shadow:0 0 14px var(--glow)}\n#ml-rooms .lr-hs:hover::after{inset:6px}\n#ml-rooms .lr-hs .tip{position:absolute;left:50%;top:100%;transform:translateX(-50%);white-space:nowrap;font:500 11px/1 var(--f-mono);background:rgba(8,9,11,.8);padding:5px 8px;border-radius:6px;opacity:0;pointer-events:none;transition:opacity .15s;color:var(--night-ink)}\n#ml-rooms .lr-hs:hover .tip,#ml-rooms .lr-hs:focus-visible .tip{opacity:1}\n#ml-rooms .lr-k{background:var(--night-2);border-radius:14px;padding:14px 16px;display:grid;gap:10px}\n#ml-rooms .lr-krow{display:flex;justify-content:space-between;align-items:baseline;gap:12px;flex-wrap:wrap}\n#ml-rooms .lr-kval{font:500 26px/1 var(--f-mono);font-variant-numeric:tabular-nums}\n#ml-rooms .lr-kval small{font-size:13px;color:var(--night-muted);margin-left:8px;font-family:var(--f-body)}\n#ml-rooms .lr-chips{display:flex;gap:6px;flex-wrap:wrap}\n#ml-rooms .lr-chip{font:500 13px/1 var(--f-mono);padding:8px 11px;border-radius:99px;border:1px solid var(--night-line);background:transparent;color:var(--night-muted);cursor:pointer}\n#ml-rooms .lr-chip:hover{color:var(--night-ink)}\n#ml-rooms .lr-chip.on{background:var(--night-ink);color:var(--night);border-color:var(--night-ink)}\n#ml-rooms .lr input[type=range]{-webkit-appearance:none;appearance:none;width:100%;height:10px;border-radius:99px;background:var(--night-3);outline:none;margin:0}\n#ml-rooms .lr input[type=range].kt{background:linear-gradient(90deg,#FF9F43,#FFD9A8 25%,#FFF4E6 50%,#E7EEFF 75%,#C9D8FF)}\n#ml-rooms .lr input[type=range]::-webkit-slider-thumb{-webkit-appearance:none;width:22px;height:22px;border-radius:50%;background:#fff;border:3px solid var(--night);cursor:grab}\n#ml-rooms .lr input[type=range]::-moz-range-thumb{width:16px;height:16px;border-radius:50%;background:#fff;border:3px solid var(--night);cursor:grab}\n#ml-rooms .lr-scale{display:flex;justify-content:space-between;font:400 11px/1 var(--f-mono);color:var(--night-muted)}\n#ml-rooms .lr-panel{display:grid;gap:12px;align-content:start;min-width:0}\n#ml-rooms .lr-seg{display:grid;grid-template-columns:1fr 1fr;background:var(--night-2);border-radius:12px;padding:4px;gap:4px}\n#ml-rooms .lr-seg button{border:0;border-radius:9px;padding:10px;font:500 14px/1 var(--f-body);background:transparent;color:var(--night-muted);cursor:pointer}\n#ml-rooms .lr-seg button.on{background:var(--night-3);color:var(--night-ink)}\n#ml-rooms .lr-rooms{display:grid;grid-template-columns:repeat(3,1fr);gap:4px;background:var(--night-2);border-radius:12px;padding:4px}\n#ml-rooms .lr-rooms button{border:0;border-radius:9px;padding:11px 6px;font:500 14px/1 var(--f-display);background:transparent;color:var(--night-muted);cursor:pointer}\n#ml-rooms .lr-rooms button:hover{color:var(--night-ink)}\n#ml-rooms .lr-rooms button.on{background:var(--night-ink);color:var(--night)}\n#ml-rooms .lr-scenes #ml-rooms .lr-chip{font-family:var(--f-body);font-size:14px}\n#ml-rooms .lr-list{display:grid;gap:6px}\n#ml-rooms .lr-lt{background:var(--night-2);border-radius:12px;padding:12px 14px;display:grid;grid-template-columns:minmax(0,1fr) auto;gap:8px 12px;align-items:center}\n#ml-rooms .lr-lt .nm{font:500 15px/1.25 var(--f-display)}\n#ml-rooms .lr-lt .pr{font:400 12px/1.3 var(--f-mono);color:var(--night-muted);margin-top:3px}\n#ml-rooms .lr-lt .pr.new{color:var(--glow)}\n#ml-rooms .lr-lt input[type=range]{grid-column:1/-1;height:6px}\n#ml-rooms .lr-lt.off input[type=range]{opacity:.35}\n#ml-rooms .lr-sw{position:relative;width:44px;height:26px;border-radius:99px;border:0;background:var(--night-3);cursor:pointer;transition:background .2s;flex:none}\n#ml-rooms .lr-sw::after{content:\"\";position:absolute;left:3px;top:3px;width:20px;height:20px;border-radius:50%;background:var(--night-muted);transition:all .2s}\n#ml-rooms .lr-sw[aria-checked=\"true\"]{background:var(--glow)}\n#ml-rooms .lr-sw[aria-checked=\"true\"]::after{left:21px;background:#fff}\n#ml-rooms .lr-lbl{font:500 11px/1 var(--f-mono);letter-spacing:.08em;text-transform:uppercase;color:var(--night-muted);margin-top:4px}\n#ml-rooms .lr-note{font-size:13px;color:var(--muted);margin:0;max-width:80ch}\n@media (prefers-reduced-motion:reduce){#ml-rooms .lr *{transition:none!important}}\n\n/* курсор-свет v2 */\nhtml.cur-on, html.cur-on *{cursor:none!important}\n.cur,.cur-h{position:fixed;left:0;top:0;pointer-events:none;z-index:70;transform:translate3d(-200px,-200px,0);will-change:transform}\n.cur{width:0;height:0}\n.cur::before{content:\"\";position:absolute;left:-5px;top:-5px;width:10px;height:10px;border-radius:50%;background:#fff;\n  box-shadow:0 0 0 2px var(--glow),0 0 14px 3px var(--glow),0 0 34px 8px color-mix(in srgb,var(--glow) 45%,transparent);\n  transition:transform .25s cubic-bezier(.3,1.6,.5,1),opacity .2s}\n.cur::after{content:\"\";position:absolute;left:-23px;top:-23px;width:46px;height:46px;border-radius:50%;\n  border:1.5px solid var(--glow);background:color-mix(in srgb,var(--glow) 12%,transparent);\n  box-shadow:0 0 22px color-mix(in srgb,var(--glow) 45%,transparent),inset 0 0 12px color-mix(in srgb,var(--glow) 25%,transparent);\n  transform:scale(.2);opacity:0;transition:transform .3s cubic-bezier(.3,1.5,.5,1),opacity .2s}\n.cur.link::before{transform:scale(.45)}\n.cur.link::after{transform:scale(1);opacity:1}\n.cur.down::before{transform:scale(1.8)}\n.cur.down.link::after{transform:scale(.85)}\n.cur.off::before,.cur.off::after,.cur-h.off{opacity:0}\n.cur-h{width:0;height:0}\n.cur-h::before{content:\"\";position:absolute;left:-150px;top:-150px;width:300px;height:300px;border-radius:50%;\n  background:radial-gradient(circle,color-mix(in srgb,var(--glow) 30%,transparent),transparent 65%);opacity:.55;transition:opacity .3s}\n:root[data-theme=\"dark\"] .cur-h::before{mix-blend-mode:screen;opacity:.5}\n:root:not([data-theme=\"dark\"]) .cur-h::before{mix-blend-mode:multiply;opacity:.35}\n.cur-h.off::before{opacity:0}\n@media (pointer:coarse),(prefers-reduced-motion:reduce){.cur,.cur-h{display:none}}\n\n\n/* курсор поверх всего: шапки, меню, корзины, попапов Тильды и шторки каталога */\n.cur,.cur-h{z-index:2147483647!important}\n/* огонёк виден и на белом: тёмный ободок под свечением */\n.cur::before{box-shadow:0 0 0 1.5px rgba(20,20,22,.6),0 0 0 3px var(--glow),0 0 14px 3px var(--glow),0 0 34px 8px color-mix(in srgb,var(--glow) 45%,transparent)}\n.cur::after{box-shadow:0 0 0 1px rgba(20,20,22,.28),inset 0 0 0 1px rgba(20,20,22,.18),0 0 22px color-mix(in srgb,var(--glow) 45%,transparent),inset 0 0 12px color-mix(in srgb,var(--glow) 25%,transparent)}\n:root{--ml-star:url(\"data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 60 60%22%3E%3Cpath d=%22M30 6 C31 22 38 29 54 30 C38 31 31 38 30 54 C29 38 22 31 6 30 C22 29 29 22 30 6Z%22 fill=%22none%22 stroke=%22%23BCD0E6%22 stroke-width=%221%22/%3E%3Ccircle cx=%2230%22 cy=%222%22 r=%221.4%22 fill=%22%23BCD0E6%22/%3E%3Ccircle cx=%2230%22 cy=%2258%22 r=%221.4%22 fill=%22%23BCD0E6%22/%3E%3Ccircle cx=%222%22 cy=%2230%22 r=%221.4%22 fill=%22%23BCD0E6%22/%3E%3Ccircle cx=%2258%22 cy=%2230%22 r=%221.4%22 fill=%22%23BCD0E6%22/%3E%3C/svg%3E%0A\")}\n/* ===== время суток: палитра сайта ===== */\n:root{--ml-l:var(--mlc-light,#F4F5F6);--ml-d:var(--mlc-graphite,#2F3438);--ml-hdr:color-mix(in srgb,var(--mlc-light,#F4F5F6) 86%,transparent);--ml-ink:var(--mlc-graphite,#2F3438);--ml-mut:color-mix(in srgb,var(--mlc-graphite,#2F3438) 60%,var(--mlc-light,#F4F5F6));--ml-line:color-mix(in srgb,var(--mlc-graphite,#2F3438) 16%,transparent)}\nhtml[data-tod=\"morning\"]{--ml-l:var(--mlc-morning-bg,#EEF2F7);--ml-d:var(--mlc-morning-dark,#2A3139);--ml-hdr:color-mix(in srgb,var(--ml-l) 86%,transparent)}\nhtml[data-tod=\"evening\"]{--ml-l:var(--mlc-evening-bg,#F5EDE2);--ml-d:var(--mlc-evening-dark,#36322E);--ml-hdr:color-mix(in srgb,var(--ml-l) 88%,transparent);--ml-line:rgba(60,45,30,.18)}\nhtml[data-tod=\"night\"]{--ml-l:var(--mlc-night,#25292D);--ml-d:var(--mlc-night-deep,#1C1F23);--ml-hdr:color-mix(in srgb,var(--mlc-night,#25292D) 88%,transparent);--ml-ink:#F3F4F5;--ml-mut:#AAACAE;--ml-line:rgba(255,255,255,.14)}\nhtml[data-tod] body{background-color:var(--ml-l)}\nhtml[data-tod] .t-rec[data-bg-color=\"#f4f4fb\"]{background-color:var(--ml-l)!important}\nhtml[data-tod] .t-rec[data-bg-color=\"#201f1f\"]{background-color:var(--ml-d)!important}\nhtml[data-tod] .t3113__firstlevel,html[data-tod] .t3113__secondlevel{background-color:var(--ml-hdr)!important}\n.t3113__firstlevel{-webkit-backdrop-filter:blur(18px) saturate(1.15);backdrop-filter:blur(18px) saturate(1.15)}\nhtml[data-tod] .tmenu-mobile{background-color:var(--ml-l)!important}\nhtml[data-tod] #ml-rooms{--night:var(--ml-d)}\n.t-rec,.t3113__firstlevel,.t3113__secondlevel,#ml-rooms,.ml-marq-box,.ml-bw,body{transition:background-color .9s ease}\n/* обложка: тон по времени суток */\n.t-cover__filter{transition:opacity .9s}\nhtml[data-tod] .t-cover::after{content:\"\";position:absolute;inset:0;pointer-events:none;z-index:0;transition:background .9s}\nhtml[data-tod=\"morning\"] .t-cover::after{background:linear-gradient(rgba(70,110,170,.16),rgba(20,40,70,.10))}\nhtml[data-tod=\"evening\"] .t-cover::after{background:radial-gradient(120% 90% at 50% 10%,rgba(255,150,60,.20),rgba(80,35,5,.18))}\nhtml[data-tod=\"night\"] .t-cover::after{background:rgba(0,0,6,.38)}\n/* ночь: тексты и значки светлых блоков и шапки — инверсия содержимого (фон блока уже тёмный) */\nhtml[data-tod=\"night\"] .t-rec[data-bg-color=\"#f4f4fb\"] > *:not(.ml-keep),\nhtml[data-tod=\"night\"] .t3113__firstlevel > *,\nhtml[data-tod=\"night\"] .t3113__secondlevel > *,\nhtml[data-tod=\"night\"] .tmenu-mobile > *{filter:invert(.9) hue-rotate(180deg)}\nhtml[data-tod=\"night\"] .ml-tod--float{filter:invert(.9) hue-rotate(180deg)}\n\n/* переключатель в шапке */\n.ml-tod{position:relative;align-self:center;font-family:var(--ml-font);z-index:5}\n.ml-tod-btn{display:flex;align-items:center;gap:7px;height:32px;border:1px solid rgba(32,31,31,.22);background:transparent;color:var(--mlc-graphite,#2F3438);border-radius:30px;padding:0 12px;font:600 12px/1 var(--ml-font);cursor:pointer;white-space:nowrap;margin:0}\n.ml-tod-btn i{width:8px;height:8px;border-radius:50%;background:var(--glow,#FFB46B);box-shadow:0 0 9px var(--glow,#FFB46B)}\n.ml-tod-btn small{color:#7C7B84;font:400 12px/1 var(--ml-font)}\n.ml-tod-menu{position:absolute;right:0;top:calc(100% + 8px);background:#fff;border:1px solid rgba(32,31,31,.12);border-radius:16px;padding:6px;display:grid;min-width:230px;box-shadow:0 18px 50px rgba(0,0,0,.18);opacity:0;transform:translateY(-6px);pointer-events:none;transition:opacity .18s,transform .18s}\n.ml-tod.open .ml-tod-menu{opacity:1;transform:none;pointer-events:auto}\n.ml-tod-menu button{display:flex;justify-content:space-between;align-items:center;gap:12px;border:0;background:transparent;color:var(--mlc-graphite,#2F3438);padding:10px 12px;border-radius:10px;font:600 14px/1 var(--ml-font);cursor:pointer;text-align:left;margin:0}\n.ml-tod-menu button span{font:400 12px/1 var(--ml-font);color:#7C7B84}\n.ml-tod-menu button:hover,.ml-tod-menu button[aria-checked=\"true\"]{background:var(--mlc-light,#F4F5F6)}\n.ml-tod-menu p{margin:6px 12px 8px;font:400 12px/1.4 var(--ml-font);color:#7C7B84}\nbody{overflow-x:clip}\n.ml-tod--mini .ml-tod-btn{width:32px;padding:0;gap:0;justify-content:center;font-size:0}.ml-tod--mini .ml-tod-btn small{display:none}\n.ml-tod--bar{position:absolute;top:50%;transform:translateY(-50%)}\n.ml-tod--float{position:fixed;left:14px;bottom:14px;z-index:9990}\n.ml-tod--float .ml-tod-btn{background:rgba(244,244,251,.92);backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px);height:38px;box-shadow:0 6px 20px rgba(0,0,0,.18)}\n.ml-tod--float .ml-tod-menu{top:auto;bottom:calc(100% + 8px);left:0;right:auto;transform:translateY(6px)}\n\n/* ===== фонарик ===== */\n.ml-fl{position:relative;background:#050607;color:#ECEDEA;overflow:hidden;touch-action:pan-y;font-family:var(--ml-font)}\n.ml-fl .fl-box{position:relative;height:min(100vh,56vw);min-height:520px}\n.ml-fl .fl-box img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;display:block;max-width:none}\n.ml-fl .fl-on{-webkit-mask-image:radial-gradient(circle var(--fr,260px) at var(--fx,50%) var(--fy,50%),#000 var(--fc,0%),rgba(0,0,0,.85) max(35%,var(--fc,0%)),transparent 100%);\n  mask-image:radial-gradient(circle var(--fr,260px) at var(--fx,50%) var(--fy,50%),#000 var(--fc,0%),rgba(0,0,0,.85) max(35%,var(--fc,0%)),transparent 100%)}\n.ml-fl .fl-flash{position:absolute;left:50%;top:50%;width:0;height:0;pointer-events:none;z-index:2}\n.ml-fl .fl-flash>*{position:absolute;left:0;top:0;opacity:0}\n.ml-fl .fl-star{width:76px;height:76px;margin:-38px 0 0 -38px;overflow:visible;filter:drop-shadow(0 0 6px #fff) drop-shadow(0 0 22px var(--ml-amber)) drop-shadow(0 0 60px var(--ml-amber))}\n.ml-fl .fl-star path{fill:#fff;stroke:var(--ml-amber);stroke-width:.8;stroke-linejoin:round}\n.ml-fl .fl-rays{width:220px;height:220px;margin:-110px 0 0 -110px;overflow:visible;filter:drop-shadow(0 0 4px var(--ml-amber))}\n.ml-fl .fl-rays line{stroke:#fff;stroke-width:1.4;stroke-linecap:round}\n.ml-fl .fl-wave{width:40px;height:40px;margin:-20px 0 0 -20px;border-radius:50%;box-shadow:0 0 0 1.5px color-mix(in srgb,var(--ml-amber) 80%,transparent),0 0 30px color-mix(in srgb,var(--ml-amber) 50%,transparent),inset 0 0 20px color-mix(in srgb,#fff 25%,transparent)}\n.ml-fl.lit .fl-on{-webkit-mask-image:none;mask-image:none;transition:opacity .6s}\n.ml-fl:not(.lit):not(.anim) .fl-on{visibility:hidden}\n.ml-fl .fl-sp{position:absolute;inset:0;pointer-events:none;-webkit-mask-image:radial-gradient(ellipse var(--frx,1px) var(--fry,1px) at var(--fx,50%) var(--fy,50%),#000 0,#000 50%,rgba(0,0,0,.4) 70%,rgba(0,0,0,.1) 87%,transparent 100%);mask-image:radial-gradient(ellipse var(--frx,1px) var(--fry,1px) at var(--fx,50%) var(--fy,50%),#000 0,#000 50%,rgba(0,0,0,.4) 70%,rgba(0,0,0,.1) 87%,transparent 100%)}\n.ml-fl .fl-sp img{opacity:0}\n.ml-fl.lit .fl-sp{mix-blend-mode:screen;opacity:.5}\n.ml-fl .fl-cv{position:absolute;inset:0;width:100%;height:100%;pointer-events:none;z-index:1}\n.ml-fl-txt{position:absolute;left:0;right:0;bottom:0;padding:0 0 52px;pointer-events:none;background:linear-gradient(transparent,rgba(5,6,7,.8) 60%)}\n.ml-fl-wrap{max-width:1200px;margin:0 auto;padding:0 20px}\n.ml-fl-eye{font:400 12px/1 var(--ml-font);letter-spacing:.3em;text-transform:uppercase;color:#9AA0A8}\n.ml-fl h2{font:300 clamp(26px,3.8vw,52px)/1.2 var(--ml-font);text-transform:uppercase;letter-spacing:.14em;margin:14px 0 0;color:#fff;max-width:28ch}\n.ml-fl h2 b{font-weight:400;color:var(--ml-amber);text-shadow:0 0 40px color-mix(in srgb,var(--ml-amber) 45%,transparent)}\n.ml-fl p{color:#A9A8B0;margin:16px 0 0;max-width:52ch;font:400 16px/1.5 var(--ml-font)}\n.ml-fl-ui{position:absolute;right:max(16px,calc((100vw - 1200px)/2 + 20px));top:24px;display:flex;gap:8px;align-items:center}\n.ml-fl-hint{font:600 11px/1 var(--ml-font);letter-spacing:.08em;text-transform:uppercase;color:#9AA0A8;border:1px solid #2C3036;border-radius:30px;padding:9px 13px;pointer-events:none}\n.ml-fl-sw{font:600 12px/1 var(--ml-font);color:var(--mlc-graphite,#2F3438);background:var(--mlc-light,#F4F5F6);border:0;border-radius:30px;padding:9px 14px;cursor:pointer;margin:0}\n@media (max-width:640px){.ml-fl .fl-box{height:110vw;min-height:400px}.ml-fl .fl-box img{object-position:50% 50%}.ml-fl-txt{padding:40px 0 18px;background:linear-gradient(transparent,rgba(5,6,7,.7) 55%)}.ml-fl-eye,.ml-fl p,.ml-fl-hint{display:none}.ml-fl h2{font-size:19px;letter-spacing:.1em;margin:0;max-width:none}.ml-fl-ui{top:12px;right:12px}}\n/* фонарик первым экраном вместо обложки: высота = экран минус шапка */\n.ml-fl-hero .ml-fl .fl-box{height:calc(100vh - var(--ml-hdr,90px));height:calc(100svh - var(--ml-hdr,90px));min-height:480px}\n@media (max-width:640px){.ml-fl-hero .ml-fl .fl-box{height:min(calc(100svh - var(--ml-hdr,64px)),150vw);min-height:420px}}\n\n/* ===== бегущая строка брендов ===== */\n.ml-marq-box{background:var(--ml-l);padding:26px 0 18px}\n.ml-marq{overflow:hidden;-webkit-mask-image:linear-gradient(90deg,transparent,#000 8%,#000 92%,transparent);mask-image:linear-gradient(90deg,transparent,#000 8%,#000 92%,transparent)}\n.ml-marq-t{display:flex;align-items:center;width:max-content;animation:mlmarq var(--mq,46s) linear infinite}\n.ml-marq:hover .ml-marq-t{animation-play-state:paused}\n.ml-marq a{flex:none;display:flex;align-items:center;justify-content:center;height:84px;padding:0 clamp(26px,3.4vw,52px);position:relative}\n.ml-marq img{height:46px;width:auto;max-width:150px;object-fit:contain;filter:grayscale(1);opacity:.55;transition:filter .3s,opacity .3s,transform .3s;display:block}\n.ml-marq a::before{content:\"\";position:absolute;left:50%;top:50%;width:150px;height:90px;margin:-45px 0 0 -75px;border-radius:50%;\n  background:radial-gradient(closest-side,color-mix(in srgb,var(--glow,#FFB46B) 55%,transparent),transparent);opacity:0;transition:opacity .3s;pointer-events:none}\n.ml-marq a:hover img{filter:none;opacity:1;transform:scale(1.06)}\n.ml-marq a:hover::before{opacity:1}\nhtml[data-tod=\"night\"] .ml-marq img{filter:grayscale(1) invert(1) brightness(1.1);opacity:.6}\nhtml[data-tod=\"night\"] .ml-marq a:hover img{filter:grayscale(1) invert(1) brightness(1.4);opacity:1}\n@keyframes mlmarq{to{transform:translateX(-50%)}}\n@media (prefers-reduced-motion:reduce){.ml-marq-t{animation:none}}\n@media (max-width:640px){.ml-marq a{height:64px}.ml-marq img{height:34px;max-width:110px}}\n\n/* ===== подвал: слово, которое подсвечивает курсор ===== */\n.ml-bw{background:var(--ml-l);text-align:center;overflow:hidden;padding:10px 20px 0;line-height:0}\nhtml[data-tod=\"night\"] .t3113__popover{filter:invert(.9) hue-rotate(180deg)}\n/* телефон: логотип нового фирменного стиля (MOON / LIGHT, буквы O — полумесяцы), свет идёт по буквам */\n.ml-logo{display:block;width:min(84vw,1100px);aspect-ratio:276.06/26.95;margin:40px auto 0;--br:300px;\n  --lf:rgba(32,31,31,.28);\n  --l1:var(--mlc-moon-deep,#5F7896);--l2:color-mix(in srgb,var(--mlc-moon-day,#7895B5) 55%,transparent);\n  background:radial-gradient(circle var(--br,130px) at var(--bx,50%) var(--by,50%),var(--l1),var(--l2) 45%,transparent 75%) no-repeat,var(--lf);\n  -webkit-mask:url(\"data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%22353.78 355.07 276.06 26.95%22%3E%3Cg fill=%22%23fff%22%3E%3Cpath transform=%22matrix%281,0,0,-1,67.7661,666.1417%29%22 d=%22M338.4357 289.8346C342.6491 294.048 342.6491 300.8795 338.4357 305.0926 336.473 307.0553 333.942 308.1033 331.3721 308.2374 333.1962 307.8825 334.9372 306.9986 336.3497 305.5861 340.1235 301.8124 340.1235 295.6944 336.3497 291.9206 332.5762 288.1471 326.4579 288.1471 322.6844 291.9206 321.2719 293.3331 320.3878 295.0744 320.0329 296.8982 320.167 294.3283 321.215 291.7973 323.1777 289.8346 327.3911 285.6214 334.2226 285.6214 338.4357 289.8346%22 fill-rule=%22evenodd%22/%3E%3Cpath transform=%22matrix%281,0,0,-1,76.0661,666.1417%29%22 d=%22M298.1358 308.6011V287.0753H296.4651V304.2961L289.0117 293.6937H288.3691L280.8836 304.2961V287.0753H279.2129V308.6011H279.8555L288.6902 296.0067 297.4932 308.6011Z%22/%3E%3Cpath transform=%22matrix%281,0,0,-1,65.6661,666.1417%29%22 d=%22M413.1955 308.2799V286.7542H412.5209L398.4812 304.7136V287.0753H396.8107V308.6011H397.453L411.5248 290.5132V308.2799Z%22/%3E%3Cpath transform=%22matrix%281,0,0,-1,65.6661,666.1417%29%22 d=%22M553.3699 306.7971H545.741V308.2844H562.6772V306.7971H555.0163V287.3917H553.3699Z%22/%3E%3Cpath transform=%22matrix%281,0,0,-1,65.6661,666.1417%29%22 d=%22M515.094 308.2844H516.7395V299.4205H529.5923V308.2844H531.2387V287.3917H529.5923V297.9326H516.7395V287.3917H515.094Z%22/%3E%3Cpath transform=%22matrix%281,0,0,-1,65.6661,666.1417%29%22 d=%22M488.6388 287.0751C486.6548 287.0751 484.8503 287.5493 483.2252 288.4995 481.6009 289.4491 480.3131 290.7471 479.3635 292.3929 478.4134 294.0398 477.9386 295.854 477.9386 297.8379 477.9386 299.8426 478.4134 301.6627 479.3635 303.2989 480.3131 304.9345 481.6057 306.2271 483.2413 307.1772 484.8766 308.1263 486.6758 308.6011 488.6388 308.6011 490.3486 308.6011 491.9309 308.2371 493.3871 307.5089 494.8432 306.7815 496.0466 305.7625 496.9962 304.4543L495.7611 303.4729C494.9382 304.613 493.92 305.4991 492.7065 306.1321 491.4927 306.7654 490.1474 307.082 488.67 307.082 486.9607 307.082 485.4254 306.6755 484.0642 305.8631 482.703 305.0507 481.6321 303.9423 480.8514 302.5392 480.0702 301.1357 479.6796 299.579 479.6796 297.8697 479.6796 296.1394 480.0702 294.5667 480.8514 293.1531 481.6321 291.7389 482.7081 290.6254 484.0801 289.813 485.4518 289.0006 487.0026 288.5941 488.7334 288.5941 490.3588 288.5941 491.836 288.9635 493.1654 289.7028 494.4951 290.4409 495.5508 291.4438 496.3309 292.71V296.1598H488.6388V297.68H497.9772V292.3617C497.0699 290.7153 495.7824 289.4227 494.115 288.4833 492.4483 287.5445 490.6227 287.0751 488.6388 287.0751%22/%3E%3Cpath transform=%22matrix%281,0,0,-1,65.6661,666.1417%29%22 d=%22M461.4503 308.2844H463.0958V287.3917H461.4503Z%22/%3E%3Cpath transform=%22matrix%281,0,0,-1,65.6661,666.1417%29%22 d=%22M433.8711 308.2844H435.5164V288.879H445.8053V287.3917H433.8711Z%22/%3E%3Cpath transform=%22matrix%281,0,0,-1,67.7661,666.1417%29%22 d=%22M362.6158 305.3614C358.4024 301.1479 358.4024 294.3164 362.6158 290.1033 364.5785 288.1406 367.1096 287.0926 369.6795 286.9586 367.8557 287.3134 366.1143 288.1973 364.7018 289.6101 360.9283 293.3836 360.9283 299.5016 364.7018 303.2753 368.4753 307.0488 374.5936 307.0488 378.3671 303.2753 379.7796 301.8628 380.6637 300.1215 381.0186 298.2977 380.8845 300.8676 379.8366 303.3986 377.8739 305.3614 373.6604 309.5748 366.8292 309.5748 362.6158 305.3614%22 fill-rule=%22evenodd%22/%3E%3C/g%3E%3C/svg%3E\") center/contain no-repeat;mask:url(\"data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%22353.78 355.07 276.06 26.95%22%3E%3Cg fill=%22%23fff%22%3E%3Cpath transform=%22matrix%281,0,0,-1,67.7661,666.1417%29%22 d=%22M338.4357 289.8346C342.6491 294.048 342.6491 300.8795 338.4357 305.0926 336.473 307.0553 333.942 308.1033 331.3721 308.2374 333.1962 307.8825 334.9372 306.9986 336.3497 305.5861 340.1235 301.8124 340.1235 295.6944 336.3497 291.9206 332.5762 288.1471 326.4579 288.1471 322.6844 291.9206 321.2719 293.3331 320.3878 295.0744 320.0329 296.8982 320.167 294.3283 321.215 291.7973 323.1777 289.8346 327.3911 285.6214 334.2226 285.6214 338.4357 289.8346%22 fill-rule=%22evenodd%22/%3E%3Cpath transform=%22matrix%281,0,0,-1,76.0661,666.1417%29%22 d=%22M298.1358 308.6011V287.0753H296.4651V304.2961L289.0117 293.6937H288.3691L280.8836 304.2961V287.0753H279.2129V308.6011H279.8555L288.6902 296.0067 297.4932 308.6011Z%22/%3E%3Cpath transform=%22matrix%281,0,0,-1,65.6661,666.1417%29%22 d=%22M413.1955 308.2799V286.7542H412.5209L398.4812 304.7136V287.0753H396.8107V308.6011H397.453L411.5248 290.5132V308.2799Z%22/%3E%3Cpath transform=%22matrix%281,0,0,-1,65.6661,666.1417%29%22 d=%22M553.3699 306.7971H545.741V308.2844H562.6772V306.7971H555.0163V287.3917H553.3699Z%22/%3E%3Cpath transform=%22matrix%281,0,0,-1,65.6661,666.1417%29%22 d=%22M515.094 308.2844H516.7395V299.4205H529.5923V308.2844H531.2387V287.3917H529.5923V297.9326H516.7395V287.3917H515.094Z%22/%3E%3Cpath transform=%22matrix%281,0,0,-1,65.6661,666.1417%29%22 d=%22M488.6388 287.0751C486.6548 287.0751 484.8503 287.5493 483.2252 288.4995 481.6009 289.4491 480.3131 290.7471 479.3635 292.3929 478.4134 294.0398 477.9386 295.854 477.9386 297.8379 477.9386 299.8426 478.4134 301.6627 479.3635 303.2989 480.3131 304.9345 481.6057 306.2271 483.2413 307.1772 484.8766 308.1263 486.6758 308.6011 488.6388 308.6011 490.3486 308.6011 491.9309 308.2371 493.3871 307.5089 494.8432 306.7815 496.0466 305.7625 496.9962 304.4543L495.7611 303.4729C494.9382 304.613 493.92 305.4991 492.7065 306.1321 491.4927 306.7654 490.1474 307.082 488.67 307.082 486.9607 307.082 485.4254 306.6755 484.0642 305.8631 482.703 305.0507 481.6321 303.9423 480.8514 302.5392 480.0702 301.1357 479.6796 299.579 479.6796 297.8697 479.6796 296.1394 480.0702 294.5667 480.8514 293.1531 481.6321 291.7389 482.7081 290.6254 484.0801 289.813 485.4518 289.0006 487.0026 288.5941 488.7334 288.5941 490.3588 288.5941 491.836 288.9635 493.1654 289.7028 494.4951 290.4409 495.5508 291.4438 496.3309 292.71V296.1598H488.6388V297.68H497.9772V292.3617C497.0699 290.7153 495.7824 289.4227 494.115 288.4833 492.4483 287.5445 490.6227 287.0751 488.6388 287.0751%22/%3E%3Cpath transform=%22matrix%281,0,0,-1,65.6661,666.1417%29%22 d=%22M461.4503 308.2844H463.0958V287.3917H461.4503Z%22/%3E%3Cpath transform=%22matrix%281,0,0,-1,65.6661,666.1417%29%22 d=%22M433.8711 308.2844H435.5164V288.879H445.8053V287.3917H433.8711Z%22/%3E%3Cpath transform=%22matrix%281,0,0,-1,67.7661,666.1417%29%22 d=%22M362.6158 305.3614C358.4024 301.1479 358.4024 294.3164 362.6158 290.1033 364.5785 288.1406 367.1096 287.0926 369.6795 286.9586 367.8557 287.3134 366.1143 288.1973 364.7018 289.6101 360.9283 293.3836 360.9283 299.5016 364.7018 303.2753 368.4753 307.0488 374.5936 307.0488 378.3671 303.2753 379.7796 301.8628 380.6637 300.1215 381.0186 298.2977 380.8845 300.8676 379.8366 303.3986 377.8739 305.3614 373.6604 309.5748 366.8292 309.5748 362.6158 305.3614%22 fill-rule=%22evenodd%22/%3E%3C/g%3E%3C/svg%3E\") center/contain no-repeat}\n.ml-slogan{font:300 clamp(11px,1.15vw,16px)/1 var(--ml-font);letter-spacing:.62em;text-transform:lowercase;color:transparent;margin:28px 0 46px;padding-left:.62em;line-height:1.6;\n  --l1:var(--mlc-moon-deep,#5F7896);--l2:color-mix(in srgb,var(--mlc-moon-day,#7895B5) 60%,transparent);\n  background:radial-gradient(circle 260px at var(--bx,-999px) var(--by,-999px),var(--l1),var(--l2) 40%,transparent 72%) no-repeat,linear-gradient(var(--ml-mut),var(--ml-mut));\n  -webkit-background-clip:text;background-clip:text}\nhtml[data-tod=\"night\"] .ml-logo{--lf:rgba(255,255,255,.22);--l1:#FFFFFF;--l2:color-mix(in srgb,var(--mlc-moon,#BCD0E6) 60%,transparent)}\nhtml[data-tod=\"night\"] .ml-slogan{--l1:#FFFFFF;--l2:color-mix(in srgb,var(--mlc-moon,#BCD0E6) 75%,transparent)}\n\n/* ===== шапка: живой логотип (вместо PNG) ===== */\nhtml.ml-hlogo-on .t3113__header img.t-menu-base__imglogo,html.ml-hlogo-on .tmenu-mobile img.t-menu-base__imglogomobile{visibility:hidden}\n.ml-hlogo-m .ml-hlogo-s{font-size:8px;letter-spacing:.38em;padding-left:.38em}\n.ml-hlogo{position:absolute;z-index:6;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:9%;text-decoration:none;transition:filter .4s;\n  --hb:var(--mlc-graphite,#2F3438);--h1:var(--mlc-moon-day,#7895B5);--h2:color-mix(in srgb,var(--mlc-moon-day,#7895B5) 50%,transparent)}\n.ml-hlogo-w{display:block;width:100%;aspect-ratio:276.06/26.95;\n  background:radial-gradient(circle 110px at var(--bx,-999px) var(--by,-999px),var(--h1),var(--h2) 45%,transparent 75%) no-repeat,var(--hb);\n  -webkit-mask:url(\"data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%22353.78 355.07 276.06 26.95%22%3E%3Cg fill=%22%23fff%22%3E%3Cpath transform=%22matrix%281,0,0,-1,67.7661,666.1417%29%22 d=%22M338.4357 289.8346C342.6491 294.048 342.6491 300.8795 338.4357 305.0926 336.473 307.0553 333.942 308.1033 331.3721 308.2374 333.1962 307.8825 334.9372 306.9986 336.3497 305.5861 340.1235 301.8124 340.1235 295.6944 336.3497 291.9206 332.5762 288.1471 326.4579 288.1471 322.6844 291.9206 321.2719 293.3331 320.3878 295.0744 320.0329 296.8982 320.167 294.3283 321.215 291.7973 323.1777 289.8346 327.3911 285.6214 334.2226 285.6214 338.4357 289.8346%22 fill-rule=%22evenodd%22/%3E%3Cpath transform=%22matrix%281,0,0,-1,76.0661,666.1417%29%22 d=%22M298.1358 308.6011V287.0753H296.4651V304.2961L289.0117 293.6937H288.3691L280.8836 304.2961V287.0753H279.2129V308.6011H279.8555L288.6902 296.0067 297.4932 308.6011Z%22/%3E%3Cpath transform=%22matrix%281,0,0,-1,65.6661,666.1417%29%22 d=%22M413.1955 308.2799V286.7542H412.5209L398.4812 304.7136V287.0753H396.8107V308.6011H397.453L411.5248 290.5132V308.2799Z%22/%3E%3Cpath transform=%22matrix%281,0,0,-1,65.6661,666.1417%29%22 d=%22M553.3699 306.7971H545.741V308.2844H562.6772V306.7971H555.0163V287.3917H553.3699Z%22/%3E%3Cpath transform=%22matrix%281,0,0,-1,65.6661,666.1417%29%22 d=%22M515.094 308.2844H516.7395V299.4205H529.5923V308.2844H531.2387V287.3917H529.5923V297.9326H516.7395V287.3917H515.094Z%22/%3E%3Cpath transform=%22matrix%281,0,0,-1,65.6661,666.1417%29%22 d=%22M488.6388 287.0751C486.6548 287.0751 484.8503 287.5493 483.2252 288.4995 481.6009 289.4491 480.3131 290.7471 479.3635 292.3929 478.4134 294.0398 477.9386 295.854 477.9386 297.8379 477.9386 299.8426 478.4134 301.6627 479.3635 303.2989 480.3131 304.9345 481.6057 306.2271 483.2413 307.1772 484.8766 308.1263 486.6758 308.6011 488.6388 308.6011 490.3486 308.6011 491.9309 308.2371 493.3871 307.5089 494.8432 306.7815 496.0466 305.7625 496.9962 304.4543L495.7611 303.4729C494.9382 304.613 493.92 305.4991 492.7065 306.1321 491.4927 306.7654 490.1474 307.082 488.67 307.082 486.9607 307.082 485.4254 306.6755 484.0642 305.8631 482.703 305.0507 481.6321 303.9423 480.8514 302.5392 480.0702 301.1357 479.6796 299.579 479.6796 297.8697 479.6796 296.1394 480.0702 294.5667 480.8514 293.1531 481.6321 291.7389 482.7081 290.6254 484.0801 289.813 485.4518 289.0006 487.0026 288.5941 488.7334 288.5941 490.3588 288.5941 491.836 288.9635 493.1654 289.7028 494.4951 290.4409 495.5508 291.4438 496.3309 292.71V296.1598H488.6388V297.68H497.9772V292.3617C497.0699 290.7153 495.7824 289.4227 494.115 288.4833 492.4483 287.5445 490.6227 287.0751 488.6388 287.0751%22/%3E%3Cpath transform=%22matrix%281,0,0,-1,65.6661,666.1417%29%22 d=%22M461.4503 308.2844H463.0958V287.3917H461.4503Z%22/%3E%3Cpath transform=%22matrix%281,0,0,-1,65.6661,666.1417%29%22 d=%22M433.8711 308.2844H435.5164V288.879H445.8053V287.3917H433.8711Z%22/%3E%3Cpath transform=%22matrix%281,0,0,-1,67.7661,666.1417%29%22 d=%22M362.6158 305.3614C358.4024 301.1479 358.4024 294.3164 362.6158 290.1033 364.5785 288.1406 367.1096 287.0926 369.6795 286.9586 367.8557 287.3134 366.1143 288.1973 364.7018 289.6101 360.9283 293.3836 360.9283 299.5016 364.7018 303.2753 368.4753 307.0488 374.5936 307.0488 378.3671 303.2753 379.7796 301.8628 380.6637 300.1215 381.0186 298.2977 380.8845 300.8676 379.8366 303.3986 377.8739 305.3614 373.6604 309.5748 366.8292 309.5748 362.6158 305.3614%22 fill-rule=%22evenodd%22/%3E%3C/g%3E%3C/svg%3E\") center/contain no-repeat;mask:url(\"data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%22353.78 355.07 276.06 26.95%22%3E%3Cg fill=%22%23fff%22%3E%3Cpath transform=%22matrix%281,0,0,-1,67.7661,666.1417%29%22 d=%22M338.4357 289.8346C342.6491 294.048 342.6491 300.8795 338.4357 305.0926 336.473 307.0553 333.942 308.1033 331.3721 308.2374 333.1962 307.8825 334.9372 306.9986 336.3497 305.5861 340.1235 301.8124 340.1235 295.6944 336.3497 291.9206 332.5762 288.1471 326.4579 288.1471 322.6844 291.9206 321.2719 293.3331 320.3878 295.0744 320.0329 296.8982 320.167 294.3283 321.215 291.7973 323.1777 289.8346 327.3911 285.6214 334.2226 285.6214 338.4357 289.8346%22 fill-rule=%22evenodd%22/%3E%3Cpath transform=%22matrix%281,0,0,-1,76.0661,666.1417%29%22 d=%22M298.1358 308.6011V287.0753H296.4651V304.2961L289.0117 293.6937H288.3691L280.8836 304.2961V287.0753H279.2129V308.6011H279.8555L288.6902 296.0067 297.4932 308.6011Z%22/%3E%3Cpath transform=%22matrix%281,0,0,-1,65.6661,666.1417%29%22 d=%22M413.1955 308.2799V286.7542H412.5209L398.4812 304.7136V287.0753H396.8107V308.6011H397.453L411.5248 290.5132V308.2799Z%22/%3E%3Cpath transform=%22matrix%281,0,0,-1,65.6661,666.1417%29%22 d=%22M553.3699 306.7971H545.741V308.2844H562.6772V306.7971H555.0163V287.3917H553.3699Z%22/%3E%3Cpath transform=%22matrix%281,0,0,-1,65.6661,666.1417%29%22 d=%22M515.094 308.2844H516.7395V299.4205H529.5923V308.2844H531.2387V287.3917H529.5923V297.9326H516.7395V287.3917H515.094Z%22/%3E%3Cpath transform=%22matrix%281,0,0,-1,65.6661,666.1417%29%22 d=%22M488.6388 287.0751C486.6548 287.0751 484.8503 287.5493 483.2252 288.4995 481.6009 289.4491 480.3131 290.7471 479.3635 292.3929 478.4134 294.0398 477.9386 295.854 477.9386 297.8379 477.9386 299.8426 478.4134 301.6627 479.3635 303.2989 480.3131 304.9345 481.6057 306.2271 483.2413 307.1772 484.8766 308.1263 486.6758 308.6011 488.6388 308.6011 490.3486 308.6011 491.9309 308.2371 493.3871 307.5089 494.8432 306.7815 496.0466 305.7625 496.9962 304.4543L495.7611 303.4729C494.9382 304.613 493.92 305.4991 492.7065 306.1321 491.4927 306.7654 490.1474 307.082 488.67 307.082 486.9607 307.082 485.4254 306.6755 484.0642 305.8631 482.703 305.0507 481.6321 303.9423 480.8514 302.5392 480.0702 301.1357 479.6796 299.579 479.6796 297.8697 479.6796 296.1394 480.0702 294.5667 480.8514 293.1531 481.6321 291.7389 482.7081 290.6254 484.0801 289.813 485.4518 289.0006 487.0026 288.5941 488.7334 288.5941 490.3588 288.5941 491.836 288.9635 493.1654 289.7028 494.4951 290.4409 495.5508 291.4438 496.3309 292.71V296.1598H488.6388V297.68H497.9772V292.3617C497.0699 290.7153 495.7824 289.4227 494.115 288.4833 492.4483 287.5445 490.6227 287.0751 488.6388 287.0751%22/%3E%3Cpath transform=%22matrix%281,0,0,-1,65.6661,666.1417%29%22 d=%22M461.4503 308.2844H463.0958V287.3917H461.4503Z%22/%3E%3Cpath transform=%22matrix%281,0,0,-1,65.6661,666.1417%29%22 d=%22M433.8711 308.2844H435.5164V288.879H445.8053V287.3917H433.8711Z%22/%3E%3Cpath transform=%22matrix%281,0,0,-1,67.7661,666.1417%29%22 d=%22M362.6158 305.3614C358.4024 301.1479 358.4024 294.3164 362.6158 290.1033 364.5785 288.1406 367.1096 287.0926 369.6795 286.9586 367.8557 287.3134 366.1143 288.1973 364.7018 289.6101 360.9283 293.3836 360.9283 299.5016 364.7018 303.2753 368.4753 307.0488 374.5936 307.0488 378.3671 303.2753 379.7796 301.8628 380.6637 300.1215 381.0186 298.2977 380.8845 300.8676 379.8366 303.3986 377.8739 305.3614 373.6604 309.5748 366.8292 309.5748 362.6158 305.3614%22 fill-rule=%22evenodd%22/%3E%3C/g%3E%3C/svg%3E\") center/contain no-repeat}\n.ml-hlogo-s{font:400 clamp(8px,.62vw,11px)/1 var(--ml-font);letter-spacing:.42em;padding-left:.42em;text-transform:lowercase;white-space:nowrap;color:transparent;\n  background:radial-gradient(circle 110px at var(--bx,-999px) var(--by,-999px),var(--h1),var(--h2) 45%,transparent 75%) no-repeat,linear-gradient(var(--hs,color-mix(in srgb,var(--mlc-graphite,#2F3438) 62%,transparent)),var(--hs,color-mix(in srgb,var(--mlc-graphite,#2F3438) 62%,transparent)));\n  -webkit-background-clip:text;background-clip:text}\nhtml[data-tod=\"night\"] .ml-hlogo{--hb:color-mix(in srgb,var(--mlc-moon,#BCD0E6) 10%,var(--mlc-light,#F4F5F6));--hs:color-mix(in srgb,color-mix(in srgb,var(--mlc-moon-day,#7895B5) 20%,var(--mlc-light,#F4F5F6)) 62%,transparent);--h1:#FFFFFF;--h2:color-mix(in srgb,var(--mlc-moon,#BCD0E6) 90%,transparent)}\nhtml[data-tod=\"night\"] .ml-hlogo{filter:drop-shadow(0 0 7px color-mix(in srgb,var(--mlc-moon,#BCD0E6) 45%,transparent))}\nhtml[data-tod=\"night\"] .ml-hlogo:hover{filter:drop-shadow(0 0 12px color-mix(in srgb,var(--mlc-moon,#BCD0E6) 75%,transparent))}\nhtml[data-tod]:not([data-tod=\"night\"]) .ml-hlogo:hover{filter:drop-shadow(0 0 6px color-mix(in srgb,var(--mlc-moon-deep,#5F7896) 35%,transparent))}\n@media (max-width:640px){.ml-logo{width:min(80vw,400px);aspect-ratio:215.6/72.95;margin-top:26px;--br:130px;-webkit-mask-image:url(\"data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%22384.01 331.26 215.60 72.95%22%3E%3Cg transform=%22matrix%281,0,0,-1,70.8661,666.1417%29%22 fill=%22%23fff%22%3E%3Cg transform=%22translate%28-4.5500,0%29%22%3E%3Cpath d=%22M408.6181 302.0621C415.3037 308.7476 415.3037 319.5876 408.6181 326.2731 405.5037 329.3875 401.4876 331.0503 397.41 331.2629 400.3041 330.7 403.0668 329.2974 405.3081 327.0557 411.296 321.0681 411.296 311.36 405.3081 305.3721 399.3205 299.3845 389.6124 299.3845 383.6248 305.3721 381.3831 307.6138 379.9806 310.3764 379.4176 313.2706 379.6302 309.1929 381.293 305.1765 384.4074 302.0621 391.0929 295.3766 401.9326 295.3766 408.6181 302.0621%22 fill-rule=%22evenodd%22/%3E%3C/g%3E%3Cpath d=%22M344.6722 331.8401V297.684H342.021V325.0089L330.1943 308.1855H329.1746L317.2966 325.0089V297.684H314.6457V331.8401H315.6653L329.6843 311.8561 343.6523 331.8401Z%22/%3E%3Cpath d=%22M527.2441 331.3304V297.1743H526.1734L503.8957 325.6716V297.684H501.245V331.8401H502.2643L524.5931 303.1387V331.3304Z%22/%3E%3Cpath d=%22M314.6457 281.4814H316.046V264.9708H324.7997V263.7051H314.6457ZM363.3375 281.4814H364.7378V263.7051H363.3375ZM413.1337 263.4358C411.446 263.4358 409.9105 263.8395 408.528 264.6476 407.1458 265.4555 406.05 266.5602 405.2424 267.9605 404.4339 269.3614 404.03 270.9054 404.03 272.5934 404.03 274.299 404.4339 275.8476 405.2424 277.2397 406.05 278.6309 407.1501 279.7308 408.5416 280.5389 409.9331 281.3468 411.4638 281.7507 413.1337 281.7507 414.5885 281.7507 415.9349 281.4409 417.174 280.8215 418.4127 280.2025 419.4366 279.3356 420.2444 278.2225L419.1936 277.3877C418.4935 278.3574 417.6272 279.1114 416.5948 279.65 415.5622 280.1889 414.4175 280.4581 413.1604 280.4581 411.7059 280.4581 410.4 280.1126 409.2418 279.4212 408.0838 278.7301 407.1725 277.7871 406.508 276.5931 405.8436 275.3989 405.5114 274.0745 405.5114 272.6201 405.5114 271.1477 405.8436 269.8101 406.508 268.6071 407.1725 267.404 408.0881 266.4567 409.2554 265.7656 410.4224 265.074 411.7419 264.7284 413.2142 264.7284 414.5975 264.7284 415.8539 265.0425 416.9852 265.6712 418.1165 266.2997 419.0148 267.1529 419.6786 268.23V271.1656H413.1337V272.4585H421.0792V267.9335C420.3071 266.5329 419.2118 265.4331 417.7933 264.634 416.3749 263.8352 414.8218 263.4358 413.1337 263.4358ZM460.5602 281.4814H461.9605V273.9399H472.896V281.4814H474.2966V263.7051H472.896V272.6739H461.9605V263.7051H460.5602ZM519.3252 280.2161H512.8345V281.4814H527.2441V280.2161H520.7261V263.7051H519.3252Z%22/%3E%3Cg transform=%22translate%28-4.5500,0%29%22%3E%3Cpath d=%22M446.9862 326.6994C440.3007 320.0139 440.3007 309.174 446.9862 302.4884 450.1006 299.374 454.1168 297.7112 458.1944 297.4986 455.3005 298.0616 452.5376 299.4642 450.2962 301.7058 444.3083 307.6934 444.3083 317.4015 450.2962 323.3894 456.2838 329.377 465.9919 329.377 471.9798 323.3894 474.2212 321.1478 475.6238 318.3851 476.187 315.491 475.9741 319.5686 474.3113 323.585 471.1969 326.6994 464.5114 333.3849 453.6717 333.3849 446.9862 326.6994%22 fill-rule=%22evenodd%22/%3E%3C/g%3E%3C/g%3E%3C/svg%3E\");mask-image:url(\"data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%22384.01 331.26 215.60 72.95%22%3E%3Cg transform=%22matrix%281,0,0,-1,70.8661,666.1417%29%22 fill=%22%23fff%22%3E%3Cg transform=%22translate%28-4.5500,0%29%22%3E%3Cpath d=%22M408.6181 302.0621C415.3037 308.7476 415.3037 319.5876 408.6181 326.2731 405.5037 329.3875 401.4876 331.0503 397.41 331.2629 400.3041 330.7 403.0668 329.2974 405.3081 327.0557 411.296 321.0681 411.296 311.36 405.3081 305.3721 399.3205 299.3845 389.6124 299.3845 383.6248 305.3721 381.3831 307.6138 379.9806 310.3764 379.4176 313.2706 379.6302 309.1929 381.293 305.1765 384.4074 302.0621 391.0929 295.3766 401.9326 295.3766 408.6181 302.0621%22 fill-rule=%22evenodd%22/%3E%3C/g%3E%3Cpath d=%22M344.6722 331.8401V297.684H342.021V325.0089L330.1943 308.1855H329.1746L317.2966 325.0089V297.684H314.6457V331.8401H315.6653L329.6843 311.8561 343.6523 331.8401Z%22/%3E%3Cpath d=%22M527.2441 331.3304V297.1743H526.1734L503.8957 325.6716V297.684H501.245V331.8401H502.2643L524.5931 303.1387V331.3304Z%22/%3E%3Cpath d=%22M314.6457 281.4814H316.046V264.9708H324.7997V263.7051H314.6457ZM363.3375 281.4814H364.7378V263.7051H363.3375ZM413.1337 263.4358C411.446 263.4358 409.9105 263.8395 408.528 264.6476 407.1458 265.4555 406.05 266.5602 405.2424 267.9605 404.4339 269.3614 404.03 270.9054 404.03 272.5934 404.03 274.299 404.4339 275.8476 405.2424 277.2397 406.05 278.6309 407.1501 279.7308 408.5416 280.5389 409.9331 281.3468 411.4638 281.7507 413.1337 281.7507 414.5885 281.7507 415.9349 281.4409 417.174 280.8215 418.4127 280.2025 419.4366 279.3356 420.2444 278.2225L419.1936 277.3877C418.4935 278.3574 417.6272 279.1114 416.5948 279.65 415.5622 280.1889 414.4175 280.4581 413.1604 280.4581 411.7059 280.4581 410.4 280.1126 409.2418 279.4212 408.0838 278.7301 407.1725 277.7871 406.508 276.5931 405.8436 275.3989 405.5114 274.0745 405.5114 272.6201 405.5114 271.1477 405.8436 269.8101 406.508 268.6071 407.1725 267.404 408.0881 266.4567 409.2554 265.7656 410.4224 265.074 411.7419 264.7284 413.2142 264.7284 414.5975 264.7284 415.8539 265.0425 416.9852 265.6712 418.1165 266.2997 419.0148 267.1529 419.6786 268.23V271.1656H413.1337V272.4585H421.0792V267.9335C420.3071 266.5329 419.2118 265.4331 417.7933 264.634 416.3749 263.8352 414.8218 263.4358 413.1337 263.4358ZM460.5602 281.4814H461.9605V273.9399H472.896V281.4814H474.2966V263.7051H472.896V272.6739H461.9605V263.7051H460.5602ZM519.3252 280.2161H512.8345V281.4814H527.2441V280.2161H520.7261V263.7051H519.3252Z%22/%3E%3Cg transform=%22translate%28-4.5500,0%29%22%3E%3Cpath d=%22M446.9862 326.6994C440.3007 320.0139 440.3007 309.174 446.9862 302.4884 450.1006 299.374 454.1168 297.7112 458.1944 297.4986 455.3005 298.0616 452.5376 299.4642 450.2962 301.7058 444.3083 307.6934 444.3083 317.4015 450.2962 323.3894 456.2838 329.377 465.9919 329.377 471.9798 323.3894 474.2212 321.1478 475.6238 318.3851 476.187 315.491 475.9741 319.5686 474.3113 323.585 471.1969 326.6994 464.5114 333.3849 453.6717 333.3849 446.9862 326.6994%22 fill-rule=%22evenodd%22/%3E%3C/g%3E%3C/g%3E%3C/svg%3E\")}.ml-slogan{font-size:10px;letter-spacing:.42em;margin:18px 0 36px}.ml-bw{padding-top:4px}}\n\n/* ===== 3D-модели: ровная сетка вместо кнопок T1331 ===== */\n.ml-3d{max-width:1200px;margin:0 auto;padding:6px 20px 26px;font-family:var(--ml-font)}\n.ml-3d-hd{text-align:center;font:400 12px/1 var(--ml-font);letter-spacing:.3em;text-transform:uppercase;color:var(--ml-mut);margin:0 0 18px}\n.ml-3d-grid{display:grid;grid-template-columns:repeat(var(--n,6),minmax(0,1fr));gap:12px}\n.ml-3d-c{display:flex;flex-direction:column;justify-content:space-between;gap:14px;min-height:96px;padding:16px 18px;border-radius:16px;border:1px solid var(--ml-line);background:color-mix(in srgb,var(--ml-l) 60%,#fff);color:var(--ml-ink)!important;text-decoration:none!important;position:relative;overflow:hidden;transition:border-color .25s,transform .25s,box-shadow .25s}\nhtml[data-tod=\"night\"] .ml-3d-c{background:color-mix(in srgb,var(--ml-l) 85%,#fff)}\n.ml-3d-c b{font:600 17px/1.15 var(--ml-font);letter-spacing:.02em}\n.ml-3d-c span{display:flex;justify-content:space-between;align-items:center;font:400 12px/1 var(--ml-font);letter-spacing:.08em;text-transform:uppercase;color:var(--ml-mut)}\n.ml-3d-c i{font-style:normal;font-size:16px;color:var(--ml-amber);transition:transform .25s}\n.ml-3d-c::before{content:\"\";position:absolute;right:-30px;top:-30px;width:110px;height:110px;border-radius:50%;background:radial-gradient(closest-side,color-mix(in srgb,var(--ml-amber) 35%,transparent),transparent);opacity:0;transition:opacity .3s;pointer-events:none}\n.ml-3d-c:hover{border-color:var(--ml-amber);transform:translateY(-2px);box-shadow:0 10px 30px -14px color-mix(in srgb,var(--mlc-graphite,#2F3438) 35%,transparent)}\n.ml-3d-c:hover::before{opacity:1}\n.ml-3d-c:hover i{transform:translate(2px,-2px)}\nhtml[data-tod=\"night\"] .t-rec[data-bg-color=\"#f4f4fb\"] > .ml-3d{filter:none}\n@media (max-width:980px){.ml-3d-grid{grid-template-columns:repeat(3,minmax(0,1fr))}}\n@media (max-width:640px){.ml-3d{padding:4px 12px 20px}.ml-3d-grid{grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}.ml-3d-c{min-height:78px;padding:13px 14px;border-radius:14px}.ml-3d-c b{font-size:15px}.ml-3d-c span{font-size:10px}}\n\n/* ===== фирменный стиль для блоков самой Тильды (брендбук: графит, янтарь, Avenir Next) ===== */\nhtml:not(.ml-nobrand) :is(.t-title,.t-descr,.t-text,.t-name,.t-uptitle,.t-heading,.t-menu__link-item,.t-menusub__link-item,.t-btn,.t-submit,.t-input,.t-input-title,.t-store,.t706,.t985,.t-popup,.t-catalog,.t-store__card,.js-store-prod-name,.js-product-price,.t-store__filter,.t-form){font-family:var(--ml-font)!important}\nhtml:not(.ml-nobrand) body{color:var(--ml-ink)}\n/* заголовки секций: тонкие, капслок, разрядка */\nhtml:not(.ml-nobrand) .t-section__title{font-weight:300!important;text-transform:uppercase;letter-spacing:.16em;font-size:clamp(22px,2.9vw,36px)!important;line-height:1.25!important}\nhtml:not(.ml-nobrand) .t-section__title::before{content:\"\";display:block;width:30px;height:30px;margin:0 auto 18px;background:var(--ml-star) center/contain no-repeat}\nhtml:not(.ml-nobrand) .t-section__descr{font-weight:300!important;letter-spacing:.14em;text-transform:uppercase;font-size:clamp(16px,1.8vw,22px)!important;line-height:1.5!important}\nhtml:not(.ml-nobrand) .t-rec[data-bg-color=\"#f4f4fb\"] .t-section__title,html:not(.ml-nobrand) .t-rec[data-bg-color=\"#f4f4fb\"] .t-section__descr{color:var(--ml-d)!important}\nhtml:not(.ml-nobrand) .t-rec[data-bg-color=\"#201f1f\"] .t-section__title,html:not(.ml-nobrand) .t-rec[data-bg-color=\"#201f1f\"] .t-section__descr{color:#F3F4F5!important}\n/* обложка */\nhtml:not(.ml-nobrand) .t183__title{font-weight:300!important;text-transform:uppercase;letter-spacing:.14em;font-size:clamp(26px,4.6vw,64px)!important;line-height:1.18!important;color:#fff!important;font-family:var(--ml-font)!important}\nhtml:not(.ml-nobrand) .t183__title span{color:inherit!important;font-family:inherit!important}\nhtml:not(.ml-nobrand) .t183__title br+br{display:none}\nhtml:not(.ml-nobrand) .t183__title span+br+br+span,html:not(.ml-nobrand) .t183__title br+span:last-child{color:var(--ml-amber)!important;text-shadow:0 0 50px color-mix(in srgb,var(--ml-amber) 45%,transparent)}\n.ml-hero-eye{display:block;font:300 13px/1 var(--ml-font);letter-spacing:.62em;padding-left:.62em;text-transform:lowercase;color:rgba(255,255,255,.72);margin:0 0 26px;text-align:center}\n.ml-hero-eye::before{content:\"\";display:block;width:30px;height:30px;margin:0 auto 20px;background:var(--ml-star) center/contain no-repeat}\n@media (max-width:640px){.ml-hero-eye{font-size:10px;letter-spacing:.42em;margin-bottom:16px}.ml-hero-eye::before{width:22px;height:22px;margin-bottom:14px}}\n/* шапка: меню */\nhtml:not(.ml-nobrand) .t3113 .t-menu__link-item{font-size:13px!important;font-weight:400!important;letter-spacing:.12em;text-transform:uppercase;color:var(--ml-d)!important;transition:color .2s}\nhtml:not(.ml-nobrand) .t3113 .t-menu__link-item:hover{color:var(--ml-amber)!important}\nhtml:not(.ml-nobrand) .t3113 .t-menusub__link-item{font-size:15px!important;color:var(--ml-d)!important}\nhtml:not(.ml-nobrand) .t3113 .t-menusub__link-item:hover{color:var(--ml-amber)!important}\nhtml:not(.ml-nobrand) .t3113 svg [stroke=\"#333333\"]{stroke:var(--ml-d)}\nhtml:not(.ml-nobrand) .t3113 svg [fill=\"#333333\"]{fill:var(--ml-d)}\n/* кнопки: пилюля; графит на светлом, светлая на тёмном; свечение янтарём */\nhtml:not(.ml-nobrand) :is(.t-btn,.t-submit,.t-store__card__btn,.t706__sidebar-continue,.t-store .t-btn){border-radius:30px!important;font-weight:600!important;letter-spacing:.06em;transition:transform .15s,box-shadow .25s,background-color .25s,color .25s!important}\nhtml:not(.ml-nobrand) :is(.t-submit,.t3113 .t-btn,.t-store__card__btn,.t706 .t-submit){background-color:var(--ml-d)!important;color:#F3F4F5!important;border:0!important}\nhtml:not(.ml-nobrand) .t-rec[data-bg-color=\"#201f1f\"] :is(.t-btn,.t-store__card__btn){background-color:#F3F4F5!important;color:var(--ml-d)!important;border:0!important}\nhtml:not(.ml-nobrand) :is(.t-btn,.t-submit,.t-store__card__btn):hover{transform:translateY(-1px);box-shadow:0 0 0 1px var(--ml-amber),0 0 26px color-mix(in srgb,var(--ml-amber) 45%,transparent)}\n/* ховер кнопки — «свет включился»: янтарная заливка вместо розового #ffd5d3 из настроек шапки Тильды (там правило с #rec…, поэтому :not(#ml_x) для веса id) */\nhtml:not(.ml-nobrand) body :is(.t-btn,.t-submit,.t-store__card__btn,.t-btnflex.t-btnflex_type_button):not(#ml_x):hover{background-color:var(--ml-amber)!important;border-color:var(--ml-amber)!important;color:var(--mlc-graphite,#2F3438)!important}\nhtml:not(.ml-nobrand) body :is(.t-btn,.t-submit,.t-store__card__btn,.t-btnflex.t-btnflex_type_button):not(#ml_x):hover :is(.t-btnflex__text,span){color:var(--mlc-graphite,#2F3438)!important}\nhtml:not(.ml-nobrand) .t-submit{height:48px!important;padding:0 32px!important}\nhtml:not(.ml-nobrand) .t-btnflex__icon{display:none!important}\n/* формы */\nhtml:not(.ml-nobrand) .t-input{font-size:16px!important;color:var(--ml-ink)!important;border-color:var(--ml-line)!important;background:transparent!important;transition:border-color .2s}\nhtml:not(.ml-nobrand) .t-input:focus{border-color:var(--ml-amber)!important;outline:0}\nhtml:not(.ml-nobrand) .t-input::placeholder{color:var(--ml-mut)!important;opacity:1}\nhtml:not(.ml-nobrand) .t-input-title{font-size:12px!important;letter-spacing:.14em;text-transform:uppercase;color:var(--ml-mut)!important}\nhtml:not(.ml-nobrand) .t718__contacts{font-size:15px!important;line-height:1.7!important;color:var(--ml-ink)!important}\n/* каталог */\nhtml:not(.ml-nobrand) .js-store-prod-name{font-weight:600!important;letter-spacing:.01em}\nhtml:not(.ml-nobrand) .t-store__card__price,html:not(.ml-nobrand) .js-product-price{font-weight:300!important;letter-spacing:.02em}\nhtml:not(.ml-nobrand) .t-store__card__imgwrapper,html:not(.ml-nobrand) .t-store__card__bgimg{border-radius:16px;overflow:hidden}\nhtml:not(.ml-nobrand) .t-store__card:hover .js-store-prod-name{color:var(--ml-amber)!important}\n/* галерея работ */\nhtml:not(.ml-nobrand) .t603__blockimg{transition:transform .5s,filter .5s;filter:saturate(.92)}\nhtml:not(.ml-nobrand) .t603__tile:hover .t603__blockimg{transform:scale(1.03);filter:none}\nhtml:not(.ml-nobrand) .t603__tile{overflow:hidden}\n/* кнопка «наверх» */\nhtml:not(.ml-nobrand) .t890__arrow{background-color:var(--ml-d)!important;border:1px solid color-mix(in srgb,var(--ml-amber) 60%,transparent)!important;box-shadow:0 0 18px -4px color-mix(in srgb,var(--ml-amber) 55%,transparent)}\n/* корзина, поиск, попапы */\nhtml:not(.ml-nobrand) .t706__carticon-counter{background-color:var(--ml-amber)!important;color:var(--ml-d)!important}\nhtml:not(.ml-nobrand) .t706__product-title,html:not(.ml-nobrand) .t706__cartwin-heading{font-weight:600!important}\n/* контакты: убрать ручной Arial/20px, единый ритм */\nhtml:not(.ml-nobrand) :is(.t718__contacts,.t718__address) :is(div,span){font-family:inherit!important;font-size:inherit!important;color:inherit!important}\nhtml:not(.ml-nobrand) .t718__contacts{font-size:15px!important;font-weight:400!important;line-height:1.7!important}\nhtml:not(.ml-nobrand) :is(.t718__contacts,.t718__address)::first-line{font-weight:600}\nhtml:not(.ml-nobrand) .t718__address{font-size:15px!important;font-weight:400!important;opacity:1!important;margin-top:22px!important;line-height:1.7!important;color:var(--ml-ink)!important;font-family:var(--ml-font)!important}\n/* ссылка «Смотреть работы» (галерея): янтарная пилюля */\nhtml:not(.ml-nobrand) .t-section__descr a[href*=\"ourworks\"]{display:inline-flex;align-items:center;gap:10px;height:44px;padding:0 26px;margin-top:6px;border:1px solid var(--ml-amber)!important;border-radius:30px;color:var(--ml-amber)!important;font-size:13px!important;letter-spacing:.16em;transition:background-color .25s,color .25s,box-shadow .25s}\nhtml:not(.ml-nobrand) .t-section__descr a[href*=\"ourworks\"]::after{content:\"→\"}\nhtml:not(.ml-nobrand) .t-section__descr a[href*=\"ourworks\"]:hover{background:var(--ml-amber);color:var(--ml-d)!important;box-shadow:0 0 30px color-mix(in srgb,var(--ml-amber) 50%,transparent)}\nhtml:not(.ml-nobrand) .t-section__descr span{color:inherit!important}\n/* ночь: содержимое светлых блоков и шапки инвертируется фильтром — внутри держим дневные цвета */\nhtml[data-tod=\"night\"] :is(.t-rec[data-bg-color=\"#f4f4fb\"] > :not(.ml-keep):not(.ml-3d),.t3113__firstlevel,.t3113__secondlevel,.tmenu-mobile,.t3113__popover){--ml-ink:var(--mlc-graphite,#2F3438);--ml-mut:color-mix(in srgb,var(--mlc-graphite,#2F3438) 60%,var(--mlc-light,#F4F5F6));--ml-line:color-mix(in srgb,var(--mlc-graphite,#2F3438) 16%,transparent);--ml-d:var(--mlc-graphite,#2F3438)}\n@media (max-width:640px){html:not(.ml-nobrand) .t-section__title{font-size:22px!important;letter-spacing:.12em}html:not(.ml-nobrand) .t-section__descr,html:not(.ml-nobrand) .t-section__descr :is(p,span){font-size:17px!important;letter-spacing:.1em}html:not(.ml-nobrand) .t-section__descr a[href*=\"ourworks\"]{font-size:12px!important;height:40px}}\n/* каталог (новый блок t-catalog) */\nhtml:not(.ml-nobrand) .t-catalog__card{border-radius:18px!important;border:1px solid color-mix(in srgb,var(--mlc-graphite,#2F3438) 10%,transparent)!important;background:#fff!important;overflow:hidden;transition:transform .25s,box-shadow .25s,border-color .25s}\nhtml:not(.ml-nobrand) .t-catalog__card:hover{transform:translateY(-3px);border-color:var(--ml-amber)!important;box-shadow:0 18px 40px -18px rgba(0,0,0,.45),0 0 30px -10px color-mix(in srgb,var(--ml-amber) 50%,transparent)}\nhtml:not(.ml-nobrand) .t-catalog__card__title{font-size:15px!important;font-weight:600!important;line-height:1.35!important;color:var(--ml-d)!important;font-family:var(--ml-font)!important}\nhtml:not(.ml-nobrand) .t-catalog__card:hover .t-catalog__card__title{color:var(--mlc-moon-deep,#5F7896)!important}\nhtml:not(.ml-nobrand) :is(.t-catalog__card__price,.t-catalog__card__price-value,.t-catalog__card__price-currency){font-family:var(--ml-font)!important;font-weight:400!important;color:var(--ml-d)!important;letter-spacing:.02em}\nhtml:not(.ml-nobrand) .t-catalog__card__price_old *{color:var(--ml-mut)!important}\nhtml:not(.ml-nobrand) .t-rec[data-bg-color=\"#201f1f\"] .t-catalog__card .t-btn{background-color:var(--ml-d)!important;color:#F3F4F5!important}\nhtml:not(.ml-nobrand) .t-catalog__parts-button-base,html:not(.ml-nobrand) .t-catalog__parts-above-item{font-family:var(--ml-font)!important}\nhtml:not(.ml-nobrand) .t-catalog__parts-button-base{border-radius:18px!important;border-color:rgba(255,255,255,.14)!important;transition:border-color .25s,box-shadow .25s}\nhtml:not(.ml-nobrand) .t-catalog__parts-button-base:hover,html:not(.ml-nobrand) .t-catalog__parts-button-base[class*=\"active\"]{border-color:var(--ml-amber)!important;box-shadow:0 0 24px -8px color-mix(in srgb,var(--ml-amber) 60%,transparent)}\nhtml:not(.ml-nobrand) .t-catalog__parts-button-base *{font-family:var(--ml-font)!important;letter-spacing:.04em}\n/* «Каталог» в шапке */\n.ml-hcat{display:inline-flex;align-items:center;gap:9px;height:32px;margin-left:26px;padding:0 14px 0 11px;border:1px solid rgba(32,31,31,.22);border-radius:30px;color:var(--mlc-graphite,#2F3438)!important;text-decoration:none!important;font:600 12px/1 var(--ml-font);letter-spacing:.16em;text-transform:uppercase;white-space:nowrap;transition:color .2s,border-color .2s,box-shadow .2s;align-self:center}\n.ml-hcat svg{width:16px;height:16px;flex:none}\n.ml-hcat:hover{border-color:var(--ml-amber);box-shadow:0 0 18px -6px var(--ml-amber)}\n.t3113__firstlevel__leftwrapper:has(.ml-hcat){display:flex;align-items:center;flex-wrap:nowrap}\n.ml-hcat{margin-left:14px}\n@media (max-width:980px){.ml-hcat{display:none!important}}\n\n/* ссылки на библиотеку /3d: карточка в блоке «3D-модели», пилюля в шапке, строка в подвале */\n.ml-3d-own{display:flex;align-items:center;justify-content:space-between;gap:24px;margin:0 0 22px;padding:22px 26px;border-radius:18px;border:1px solid var(--ml-amber);background:color-mix(in srgb,var(--ml-l) 60%,#fff);color:var(--ml-ink)!important;text-decoration:none!important;position:relative;overflow:hidden;transition:transform .25s,box-shadow .25s}\nhtml[data-tod=\"night\"] .ml-3d-own{background:color-mix(in srgb,var(--ml-l) 85%,#fff)}\n.ml-3d-own::before{content:\"\";position:absolute;left:-60px;top:-80px;width:260px;height:260px;border-radius:50%;background:radial-gradient(closest-side,color-mix(in srgb,var(--ml-amber) 30%,transparent),transparent);pointer-events:none}\n.ml-3d-own-t{display:flex;flex-direction:column;gap:8px;position:relative}\n.ml-3d-own b{font:600 20px/1.15 var(--ml-font);letter-spacing:.06em;text-transform:uppercase}\n.ml-3d-own em{font:400 14px/1.45 var(--ml-font);font-style:normal;color:var(--ml-mut)}\n.ml-3d-own-go{flex:none;display:inline-flex;align-items:center;gap:10px;height:44px;padding:0 24px;border-radius:30px;background:var(--ml-ink);color:var(--ml-l,#fff);font:600 12px/1 var(--ml-font);letter-spacing:.16em;text-transform:uppercase;position:relative;transition:box-shadow .25s}\n.ml-3d-own-go i{font-style:normal;font-size:16px;transition:transform .25s}\n.ml-3d-own:hover{transform:translateY(-2px);box-shadow:0 12px 34px -14px color-mix(in srgb,var(--ml-amber) 70%,transparent)}\n.ml-3d-own:hover .ml-3d-own-go i{transform:translateX(3px)}\n.ml-3d-sub{text-align:center;font:400 11px/1 var(--ml-font);letter-spacing:.24em;text-transform:uppercase;color:var(--ml-mut);margin:0 0 12px}\n@media (max-width:640px){.ml-3d-own{flex-direction:column;align-items:stretch;gap:16px;padding:18px;border-radius:14px;margin-bottom:16px}.ml-3d-own b{font-size:17px}.ml-3d-own em{font-size:13px}.ml-3d-own-go{justify-content:center}}\n@media (max-width:1240px){.ml-h3d,.ml-hpro{padding:0 9px}.ml-h3d span,.ml-hpro span{display:none}}\nhtml.ml-hc1 .ml-h3d,html.ml-hc2 .ml-hpro{padding:0 9px}html.ml-hc1 .ml-h3d span,html.ml-hc2 .ml-hpro span{display:none}\nhtml.ml-hcomp .ml-hcat{padding:0 9px}html.ml-hcomp .ml-hcat span{display:none} /* узкая шапка: только значки (extras.js hFit) */\n.ml-hcat[aria-current]{border-color:var(--ml-amber)}\n.ml-foot3d{display:inline-flex;align-items:center;gap:8px;margin-top:14px;font:500 12px/1 var(--ml-font);letter-spacing:.16em;text-transform:uppercase;color:var(--ml-mut,#AAACAE)!important;text-decoration:none!important;border-bottom:1px solid transparent;padding-bottom:3px;transition:color .2s,border-color .2s}\n.ml-foot3d i{font-style:normal}\n.ml-foot3d:hover{color:var(--ml-amber)!important;border-color:var(--ml-amber)}\n/* телефон: «3D-модели» и «Дизайнерам» в меню-бургере; цвет как у пунктов меню (ночью меню целиком инвертируется фильтром) */\n.ml-mlinks{display:none}\n@media (max-width:980px){\n  .t3113__popover .ml-mlinks{display:flex;flex-direction:column;align-items:flex-start;gap:10px;padding:22px 0 6px;list-style:none;border:0}\n  .ml-mlink{display:inline-flex;align-items:center;gap:9px;height:38px;padding:0 16px 0 13px;border:1px solid color-mix(in srgb,var(--mlc-graphite,#2F3438) 28%,transparent);border-radius:30px;color:var(--mlc-graphite,#2F3438)!important;text-decoration:none!important;font:600 12px/1 var(--ml-font);letter-spacing:.16em;text-transform:uppercase;white-space:nowrap}\n  .ml-mlink svg{width:16px;height:16px;flex:none}\n  .ml-mlink:active{border-color:var(--ml-amber)}\n}\n\n/* ===== каталог: панель разделов + шторка ===== */\n.ml-cat{display:grid;grid-template-columns:300px minmax(0,1fr);gap:28px;max-width:1440px;margin:0 auto;padding:0 20px;position:relative;font-family:var(--ml-font);color:#F3F4F5}\n.ml-cat *{box-sizing:border-box}\n.ml-cat button{font-family:inherit;margin:0}\n.ml-cat svg{width:22px;height:22px;flex:none}\n.ml-cat-open,.ml-cat-x,.ml-cat-dim,.ml-cat-acc{display:none}\n.ml-cat-side{position:sticky;top:92px;align-self:start;z-index:30}\n.ml-cat-panel{background:color-mix(in srgb,var(--ml-d) 88%,#fff);border:1px solid rgba(255,255,255,.09);border-radius:22px;padding:10px;position:relative;z-index:2}\n.ml-cat-hd{display:flex;justify-content:space-between;align-items:center;padding:14px 14px 12px;font:400 12px/1 var(--ml-font);letter-spacing:.3em;text-transform:uppercase;color:#AAACAE}\n.ml-cat-list{list-style:none;margin:0;padding:0}\n.ml-cat-row{display:flex;align-items:center;gap:14px;width:100%;padding:14px;border:0;border-radius:14px;background:transparent;color:#F3F4F5;text-align:left;cursor:pointer;transition:background-color .2s,color .2s}\n.ml-cat-row svg{color:#AAACAE;transition:color .2s,filter .2s}\n.ml-cat-row span{flex:1;display:flex;flex-direction:column;gap:4px;font:600 15px/1.2 var(--ml-font)}\n.ml-cat-row small{font:400 12px/1 var(--ml-font);color:#8E9196;letter-spacing:.02em}\n.ml-cat-row i{font-style:normal;font-size:20px;color:#8E9196;transition:transform .25s,color .2s}\n.ml-cat-row:hover,.ml-cat-row.on{background:rgba(255,255,255,.07)}\n.ml-cat-row:hover svg,.ml-cat-row.on svg{color:var(--ml-amber);filter:drop-shadow(0 0 6px color-mix(in srgb,var(--ml-amber) 70%,transparent))}\n.ml-cat-row.on i{color:var(--ml-amber);transform:translateX(3px)}\n.ml-cat-help{display:block;margin:10px 4px 4px;padding:16px;border-radius:16px;border:1px dashed color-mix(in srgb,var(--ml-amber) 45%,transparent);color:#AAACAE!important;text-decoration:none!important;font:400 13px/1.45 var(--ml-font);transition:border-color .2s,background-color .2s}\n.ml-cat-help b{display:block;color:var(--ml-amber);font:600 14px/1.3 var(--ml-font);margin-bottom:4px}\n.ml-cat-help:hover{border-style:solid;background:color-mix(in srgb,var(--ml-amber) 8%,transparent)}\n/* шторка */\n.ml-sh{position:absolute;left:calc(100% - 18px);top:0;width:min(780px,calc(100vw - 380px));min-height:100%;padding-left:18px;pointer-events:none;visibility:hidden;z-index:1;display:flex}\n.ml-sh-in{flex:1}\n.ml-sh.open{pointer-events:auto;visibility:visible}\n.ml-sh-in{min-height:100%;height:100%;background:var(--ml-l);color:var(--ml-ink);border-radius:0 22px 22px 0;padding:30px 34px 34px;box-shadow:30px 30px 70px -30px rgba(0,0,0,.6);position:relative;\n  clip-path:inset(0 100% 0 0 round 0 22px 22px 0);transition:clip-path .45s cubic-bezier(.2,.8,.2,1)}\n.ml-sh.open .ml-sh-in{clip-path:inset(0 0 0 0 round 0 22px 22px 0)}\n.ml-sh-in::before{content:\"\";position:absolute;left:0;top:18px;bottom:18px;width:2px;border-radius:2px;background:var(--ml-amber);box-shadow:0 0 18px 2px color-mix(in srgb,var(--ml-amber) 60%,transparent)}\n.ml-sh-hd{display:flex;align-items:center;gap:16px;margin-bottom:22px}\n.ml-sh-hd > span{width:52px;height:52px;border-radius:50%;display:grid;place-items:center;background:color-mix(in srgb,var(--ml-amber) 14%,transparent);color:var(--mlc-moon-deep,#5F7896)}\n.ml-sh-hd svg{width:26px;height:26px}\n.ml-sh-hd b{display:block;font:300 24px/1.15 var(--ml-font);text-transform:uppercase;letter-spacing:.12em}\n.ml-sh-hd small{display:block;margin-top:6px;font:400 12px/1 var(--ml-font);letter-spacing:.14em;text-transform:uppercase;color:var(--ml-mut)}\n.ml-sh-links{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));column-gap:28px}\n.ml-sh-links a{display:flex;justify-content:space-between;align-items:center;gap:12px;padding:14px 2px;border-bottom:1px solid var(--ml-line);color:var(--ml-ink)!important;text-decoration:none!important;font:400 15px/1.3 var(--ml-font);transition:color .2s,padding .25s}\n.ml-sh-links a i{font-style:normal;color:var(--ml-amber);opacity:0;transform:translateX(-6px);transition:opacity .2s,transform .25s}\n.ml-sh-links a:hover{color:var(--mlc-moon-deep,#5F7896)!important;padding-left:8px}\n.ml-sh-links a:hover i{opacity:1;transform:none}\n.ml-sh.in .ml-sh-links a,.ml-sh.in .ml-sh-brands a{animation:mlshin .5s both}\n.ml-sh.in :is(.ml-sh-links,.ml-sh-brands) a:nth-child(2){animation-delay:.03s}.ml-sh.in :is(.ml-sh-links,.ml-sh-brands) a:nth-child(3){animation-delay:.06s}\n.ml-sh.in :is(.ml-sh-links,.ml-sh-brands) a:nth-child(4){animation-delay:.09s}.ml-sh.in :is(.ml-sh-links,.ml-sh-brands) a:nth-child(5){animation-delay:.12s}\n.ml-sh.in :is(.ml-sh-links,.ml-sh-brands) a:nth-child(6){animation-delay:.15s}.ml-sh.in :is(.ml-sh-links,.ml-sh-brands) a:nth-child(n+7){animation-delay:.18s}\n@keyframes mlshin{from{opacity:0;transform:translateY(6px)}}\n.ml-sh-brands{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:10px}\n.ml-sh-brands a{display:grid;place-items:center;height:76px;border-radius:14px;border:1px solid var(--ml-line);background:color-mix(in srgb,var(--ml-l) 50%,#fff);transition:border-color .2s,box-shadow .2s}\n.ml-sh-brands img{max-width:76%;max-height:38px;object-fit:contain;filter:grayscale(1);opacity:.7;transition:filter .2s,opacity .2s}\n.ml-sh-brands a:hover{border-color:var(--ml-amber);box-shadow:0 0 22px -8px color-mix(in srgb,var(--ml-amber) 70%,transparent)}\n.ml-sh-brands a:hover img{filter:none;opacity:1}\nhtml[data-tod=\"night\"] .ml-sh-brands img{filter:grayscale(1) invert(1);opacity:.75}\n/* товары справа */\n.ml-cat-main{min-width:0}\n.ml-cat-top{display:flex;align-items:center;gap:20px;margin:0 0 18px}\n.ml-cat-ttl{flex:none;font:400 12px/1 var(--ml-font);letter-spacing:.3em;text-transform:uppercase;color:#AAACAE}\n.ml-chips-w{display:flex;align-items:center;gap:8px;min-width:0;flex:1}\n.ml-chips{display:flex;gap:8px;overflow-x:auto;scrollbar-width:none;padding:4px 2px;user-select:none;--fl:#000;--fr:#000;-webkit-mask-image:linear-gradient(90deg,var(--fl),#000 64px,#000 calc(100% - 64px),var(--fr));mask-image:linear-gradient(90deg,var(--fl),#000 64px,#000 calc(100% - 64px),var(--fr))}\n.ml-chips-w.can-l .ml-chips{--fl:transparent}\n.ml-chips-w.can-r .ml-chips{--fr:transparent}\n.ml-chips.drag{cursor:grabbing}\n.ml-chips.drag button{pointer-events:none}\n.ml-chips{flex:1;min-width:0}\n.ml-cat .ml-chips-ar{flex:none;display:none;align-items:center;justify-content:center;width:38px!important;height:38px!important;margin:0!important;padding:0!important;border-radius:50%!important;border:1px solid rgba(255,255,255,.22)!important;background:transparent!important;color:#F3F4F5!important;cursor:pointer;transition:border-color .2s,box-shadow .2s}\n.ml-cat .ml-chips-ar svg{width:16px;height:16px;display:block}\n.ml-chips-w.can-l .ml-chips-ar.l,.ml-chips-w.can-r .ml-chips-ar.r{display:flex}\n.ml-cat .ml-chips-ar:hover{border-color:var(--ml-amber)!important;box-shadow:0 0 16px -4px var(--ml-amber)}\n@media (hover:none){.ml-cat .ml-chips-ar{display:none!important}}\n/* «Загрузить ещё»: отступ от карточек, по центру, в стиле кнопок сайта */\n.ml-cat .t-catalog__load-more-btn-wrap{display:flex!important;justify-content:center;margin:40px 0 8px!important;padding:0!important;width:100%!important}\n.ml-cat .t-catalog__load-more-btn{margin:0!important;height:48px!important;padding:0 34px!important}\n.ml-cur{margin-left:.3em}\n.ml-chips::-webkit-scrollbar{display:none}\n.ml-chips button{flex:none;height:38px;padding:0 16px;border-radius:30px;border:1px solid rgba(255,255,255,.18);background:transparent;color:#E4E5E7;font:400 13px/1 var(--ml-font);letter-spacing:.03em;cursor:pointer;white-space:nowrap;transition:background-color .2s,color .2s,border-color .2s,box-shadow .2s}\n.ml-chips button:hover{border-color:var(--ml-amber)}\n.ml-chips button.on{background:#F3F4F5;color:var(--ml-d);border-color:#F3F4F5;box-shadow:0 0 20px -6px color-mix(in srgb,var(--ml-amber) 70%,transparent)}\n.ml-cat .t-catalog__cont-w-filter,.ml-cat .t-catalog__grid-cont{padding-left:0!important;padding-right:0!important;max-width:none!important;width:100%!important}\n.ml-cat .t-catalog__cont-wrapper,.ml-cat .js-catalog-grid-cont{width:100%!important;max-width:none!important;margin:0!important}\n.ml-cat .t-catalog__card-list{display:grid!important;grid-template-columns:repeat(3,minmax(0,1fr));gap:16px;margin:0!important;width:100%!important}\n.ml-cat .t-catalog__card{width:auto!important;max-width:none!important;margin:0!important}\n@media (min-width:1500px){.ml-cat .t-catalog__card-list{grid-template-columns:repeat(4,minmax(0,1fr))}}\n/* телефон / планшет: кнопка «Каталог товаров», панель выезжает слева */\n@media (max-width:980px){\n  .ml-cat{grid-template-columns:minmax(0,1fr);gap:14px;padding:0 12px}\n  .ml-cat-open{display:flex;align-items:center;gap:12px;width:100%;height:54px;padding:0 20px;border-radius:30px;border:1px solid rgba(255,255,255,.16);background:color-mix(in srgb,var(--ml-d) 85%,#fff);color:#F3F4F5;font:600 15px/1 var(--ml-font);cursor:pointer}\n  .ml-cat-open svg{color:var(--ml-amber)}\n  .ml-cat-open span{flex:1;text-align:left}\n  .ml-cat-side{position:fixed;left:0;top:0;bottom:0;width:min(88vw,380px);z-index:100000;transform:translateX(-104%);transition:transform .4s cubic-bezier(.2,.8,.2,1);visibility:hidden}\n  .ml-cat.drawer .ml-cat-side{transform:none;visibility:visible}\n  .ml-cat-panel{height:100%;overflow-y:auto;border-radius:0 22px 22px 0;border-left:0;padding:8px 8px 24px;overscroll-behavior:contain}\n  .ml-cat-x{display:block;border:0;background:rgba(255,255,255,.08);color:#F3F4F5;width:34px;height:34px;border-radius:50%;cursor:pointer;font-size:14px}\n  .ml-cat-dim{display:block;position:fixed;inset:0;background:rgba(10,12,14,.55);backdrop-filter:blur(3px);-webkit-backdrop-filter:blur(3px);z-index:99999;opacity:0;pointer-events:none;transition:opacity .3s}\n  .ml-cat.drawer .ml-cat-dim{opacity:1;pointer-events:auto}\n  .ml-sh{display:none}\n  .ml-cat-row i{transition:transform .25s}\n  .ml-cat-list li.open .ml-cat-row{background:rgba(255,255,255,.07)}\n  .ml-cat-list li.open .ml-cat-row i{transform:rotate(90deg);color:var(--ml-amber)}\n  .ml-cat-list li.open .ml-cat-row svg{color:var(--ml-amber)}\n  .ml-cat-acc{display:block;max-height:0;overflow:hidden;transition:max-height .35s ease}\n  .ml-cat-list li.open .ml-cat-acc{max-height:1200px}\n  .ml-cat-acc .ml-sh-links{grid-template-columns:1fr;padding:2px 14px 10px 50px}\n  .ml-cat-acc .ml-sh-links a{color:#E4E5E7!important;border-color:rgba(255,255,255,.08);font-size:14px;padding:12px 0}\n  .ml-cat-acc .ml-sh-links a i{opacity:1;transform:none}\n  .ml-cat-acc .ml-sh-brands{grid-template-columns:repeat(3,1fr);gap:8px;padding:4px 10px 12px}\n  .ml-cat-acc .ml-sh-brands a{height:60px;background:#F3F4F5;border-color:transparent}\n  .ml-cat-acc .ml-sh-brands img{filter:grayscale(1)!important;opacity:.8}\n  .ml-cat .t-catalog__card-list{grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}\n  .ml-cat-top{flex-direction:column;align-items:stretch;gap:10px}\n  .ml-cat-ttl{display:none}\n}\nhtml.ml-noscroll,html.ml-noscroll body{overflow:hidden}\n@media (prefers-reduced-motion:reduce){.ml-sh-in,.ml-cat-side{transition:none}.ml-sh.in a{animation:none!important}}\n/* хлебные крошки каталога («Главная / Техническое освещение / Споты»): светлые на графите */\n.t-rec[data-bg-color=\"#201f1f\"] .t-catalog__breadcrumbs:not(.ml-pp-on *),.t-rec[data-bg-color=\"#201f1f\"] .t-catalog__breadcrumbs:not(.ml-pp-on *) *{color:#AAACAE!important;font-family:var(--ml-font)!important}\n.t-rec[data-bg-color=\"#201f1f\"] .t-catalog__breadcrumbs:not(.ml-pp-on *) a{transition:color .2s;text-decoration:none!important}\n.t-rec[data-bg-color=\"#201f1f\"] .t-catalog__breadcrumbs:not(.ml-pp-on *) a:hover{color:var(--ml-amber)!important}\n.t-rec[data-bg-color=\"#201f1f\"] .t-catalog__breadcrumbs:not(.ml-pp-on *) :is(span,div,li):last-child:not(:has(a)){color:#F3F4F5!important}\n.t-rec[data-bg-color=\"#201f1f\"] .t-catalog__breadcrumbs:not(.ml-pp-on *) svg *{stroke:#AAACAE!important;fill:none}\n/* верхняя строка меню с разделами скрыта — разделы в панели каталога */\n@media (min-width:981px){html:not(.ml-nobrand) .t3113__secondlevel{display:none!important}}\n/* ---------- каталог на главной: наши разделы и карточки (.ml-hc) */\n.ml-hc{--mk-ink:#F3F4F5;--mk-mut:#AAACAE;--mk-line:rgba(255,255,255,.1);--mk-card:var(--mlc-light,#F4F5F6);font-family:var(--ml-font);color:var(--mk-ink);margin-top:18px}\n.ml-hc *,.mk-pop,.mk-pop *{box-sizing:border-box}\n.mk-pop{font-family:var(--ml-font)}\n.ml-hc button,.mk-pop button{font-family:inherit;cursor:pointer}\n.ml-hc-hd{display:flex;align-items:baseline;gap:14px;flex-wrap:wrap;margin:0 0 18px}\n.ml-hc-hd b{font:300 24px/1.2 var(--ml-font);letter-spacing:.02em;color:var(--mk-ink)}\n.ml-hc-hd span{font-size:13px;color:var(--mk-mut);letter-spacing:.04em}\n.ml-hc-hd a{margin-left:auto;display:inline-flex;align-items:center;gap:8px;height:38px;padding:0 18px;border-radius:30px;border:1px solid color-mix(in srgb,var(--mlc-moon,#BCD0E6) 55%,transparent);color:var(--mk-ink);font-size:13px;letter-spacing:.04em;text-decoration:none;transition:border-color .2s,box-shadow .2s}\n.ml-hc-hd a:hover{border-color:var(--ml-amber);box-shadow:0 0 22px -8px var(--ml-amber)}\n.ml-hc-hd a i{font-style:normal;color:var(--ml-amber)}\n.ml-hc .mk-grid{grid-template-columns:repeat(3,minmax(0,1fr));gap:16px}\n.ml-hc-tile{text-decoration:none}\n.ml-hc-tile h3{margin-bottom:6px}\n.ml-hc-tile .mk-sku{margin-bottom:2px}\n.ml-hc-load{grid-column:1/-1;padding:80px 20px}\n@media (min-width:1500px){.ml-hc .mk-grid{grid-template-columns:repeat(4,minmax(0,1fr))}}\n@media (max-width:980px){\n  .ml-hc .mk-grid{grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}\n  .ml-hc-hd b{font-size:20px}\n  .ml-hc-hd a{margin-left:0;height:34px;padding:0 14px}\n}\n.ml-sh-brands a.ml-br-txt{font:600 13px/1.2 var(--ml-font);letter-spacing:.08em;text-transform:uppercase;color:var(--ml-d);text-decoration:none;text-align:center;padding:0 8px;opacity:.75;transition:opacity .2s,border-color .2s,box-shadow .2s}\n.ml-sh-brands a.ml-br-txt:hover{opacity:1}\nhtml[data-tod=\"night\"] .ml-sh-brands a.ml-br-txt{color:#F3F4F5}\n/* ---------- карточка товара (всплывающее окно каталога Тильды) */\n.t-popup:has(.ml-pp-on){background:rgba(18,20,23,.72)!important;backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px)}\n.t-popup:has(.ml-pp-on) .t-popup__container{background:var(--mlc-light,#F4F5F6)!important;border-radius:26px!important;max-width:1180px!important;width:calc(100% - 64px)!important;box-shadow:0 40px 120px -30px rgba(0,0,0,.6)!important;overflow:hidden}\n.t-popup:has(.ml-pp-on) .t-catalog__prod-popup__container{padding:34px 40px 40px!important;max-width:none!important}\n.t-popup:has(.ml-pp-on) .t-popup__close{width:46px!important;height:46px!important;border-radius:50%;background:color-mix(in srgb,var(--mlc-light,#F4F5F6) 12%,transparent);border:1px solid rgba(255,255,255,.22);display:flex;align-items:center;justify-content:center;transition:border-color .2s,box-shadow .2s;top:22px!important;right:22px!important}\n.t-popup:has(.ml-pp-on) .t-popup__close:hover{border-color:var(--ml-amber);box-shadow:0 0 18px -4px var(--ml-amber)}\n.t-popup:has(.ml-pp-on) .t-popup__close svg{width:18px;height:18px}\n.t-popup:has(.ml-pp-on) .t-popup__close svg g,.t-popup:has(.ml-pp-on) .t-popup__close svg path,.t-popup:has(.ml-pp-on) .t-popup__close svg rect{stroke:#F3F4F5!important;fill:#F3F4F5}\n.ml-pp-on,.ml-pp-on *{font-family:var(--ml-font)!important}\n.t-rec .ml-pp-on .t-catalog__breadcrumbs,.t-rec .ml-pp-on .t-catalog__breadcrumbs :is(span,div,li,a){color:color-mix(in srgb,var(--mlc-graphite,#2F3438) 60%,var(--mlc-light,#F4F5F6))!important;font-size:12px!important;letter-spacing:.04em}\n.t-rec .ml-pp-on .t-catalog__breadcrumbs .t-catalog__breadcrumbs-item_active *{color:var(--mlc-graphite,#2F3438)!important}\n.t-popup:has(.ml-pp-on) .t-catalog__prod-popup__close-txt-wr{display:none!important}\n.ml-pp-on .t-catalog__breadcrumbs-item_clickable:hover *{color:var(--ml-amber)!important}\n.ml-pp-on .t-catalog__prod-popup__breadcrumbs{margin-bottom:22px!important}\n/* две колонки: фото | описание */\n.ml-pp-on > div:has(.t-catalog__prod-popup__info){display:grid!important;grid-template-columns:minmax(0,1.12fr) minmax(0,1fr);gap:48px;align-items:start}\n.ml-pp-on > div:has(.t-catalog__prod-popup__info) > .t-col:first-child{grid-column:1/-1;margin:0!important;width:auto!important}\n.ml-pp-on .t-catalog__prod-popup__col-left,.ml-pp-on .t-catalog__prod-popup__info{width:auto!important;max-width:none!important;margin:0!important;padding:0!important;float:none!important}\n.ml-pp-on .t-catalog__prod-popup__col-left{position:sticky;top:0;border-radius:20px;overflow:hidden;background:radial-gradient(60% 55% at 50% 42%,#fff 0%,color-mix(in srgb,var(--mlc-moon,#BCD0E6) 10%,var(--mlc-light,#F4F5F6)) 45%,color-mix(in srgb,var(--mlc-moon-deep,#5F7896) 15%,var(--mlc-light,#F4F5F6)) 100%);aspect-ratio:1/1;display:flex;align-items:center;justify-content:center}\n.ml-pp-on .t-catalog__prod-popup__col-left::after{content:\"\";position:absolute;left:18%;right:18%;bottom:9%;height:7%;border-radius:50%;background:radial-gradient(closest-side,color-mix(in srgb,var(--mlc-night-deep,#1C1F23) 22%,transparent),transparent);pointer-events:none}\n.ml-pp-on .t-catalog__prod-popup__gallery-column,.ml-pp-on .t-catalog__prod-popup__wrapper{width:100%!important;height:100%!important;display:flex;align-items:center;justify-content:center;background:transparent!important}\n.ml-pp-on .t-catalog__prod-popup__col-left img{max-width:82%!important;max-height:82%!important;width:auto!important;height:auto!important;object-fit:contain;mix-blend-mode:multiply;position:relative;z-index:1;transition:transform .35s cubic-bezier(.2,.8,.2,1);cursor:zoom-in}\n.ml-pp-on .t-catalog__prod-popup__col-left img.ml-zoomed{transform:scale(1.9)}\n.ml-pp-zoomhint{position:absolute;left:16px;bottom:14px;z-index:2;display:flex;align-items:center;gap:7px;font-size:12px;color:color-mix(in srgb,var(--mlc-graphite,#2F3438) 60%,var(--mlc-light,#F4F5F6));transition:opacity .3s}\n.ml-pp-zoomhint svg{width:16px;height:16px}\n.ml-pp-on .t-catalog__prod-popup__col-left:hover .ml-pp-zoomhint{opacity:0}\n/* описание */\n.ml-pp-eye{display:flex;flex-wrap:wrap;align-items:center;gap:10px 14px;margin:0 0 14px}\n.ml-pp-eye b{font-weight:600;font-size:12px;letter-spacing:.28em;text-transform:uppercase;color:var(--mlc-moon-deep,#5F7896)}\n.ml-pp-eye span{font-size:12px;letter-spacing:.06em;color:color-mix(in srgb,var(--mlc-graphite,#2F3438) 60%,var(--mlc-light,#F4F5F6));padding-left:14px;border-left:1px solid color-mix(in srgb,var(--mlc-graphite,#2F3438) 18%,transparent)}\n.ml-pp-on .t-catalog__prod-popup__brand,.ml-pp-on .t-catalog__prod-popup__sku{display:none!important}\n.ml-pp-on .t-catalog__prod-popup__name{font-weight:300!important;font-size:30px!important;line-height:1.18!important;letter-spacing:.01em!important;color:var(--mlc-graphite,#2F3438)!important;margin:0!important}\n.ml-pp-on .t-catalog__prod-popup__price-wrapper{width:100%!important;margin:26px 0 22px!important;padding:22px 0 0!important;border-top:1px solid color-mix(in srgb,var(--mlc-graphite,#2F3438) 12%,transparent)}\n.ml-pp-on .t-catalog__prod-popup__price{display:flex;align-items:baseline}\n.ml-pp-on .t-catalog__prod-popup__price .t-catalog__prod-popup__price-value{font-weight:300!important;font-size:38px!important;letter-spacing:.01em;color:var(--mlc-graphite,#2F3438)!important}\n.ml-pp-on .t-catalog__prod-popup__price .ml-cur{font-size:18px!important;color:color-mix(in srgb,var(--mlc-graphite,#2F3438) 60%,var(--mlc-light,#F4F5F6))!important;margin-left:.35em}\n.ml-pp-on .t-catalog__prod-popup__price_old .t-catalog__prod-popup__price-value{font-size:18px!important;color:#AAACAE!important}\n.ml-pp-on .t-catalog__prod-popup__btn-wrapper{margin:0!important}\n.ml-pp-on .t-catalog__prod-popup__btn-wrapper .t-btn:not(#ml_x){width:100%!important;height:56px!important;border-radius:30px!important;background:var(--mlc-graphite,#2F3438)!important;color:#F3F4F5!important;border:0!important;margin:0!important}\n.ml-pp-on .t-catalog__prod-popup__btn-wrapper .t-btn:not(#ml_x) .t-btnflex__text{font-size:14px!important;letter-spacing:.16em;text-transform:uppercase;font-weight:500!important;color:inherit!important}\n.ml-pp-on .t-catalog__prod-popup__btn-wrapper .t-btn:not(#ml_x):hover{box-shadow:0 0 0 1px var(--ml-amber),0 10px 30px -10px var(--ml-amber)!important}\n.ml-pp-acts{display:grid;gap:10px;margin:10px 0 0}\n.ml-pp-acts>*{display:flex;align-items:center;justify-content:center;gap:12px;min-height:52px;padding:8px 22px;border-radius:30px;border:1px solid color-mix(in srgb,var(--mlc-graphite,#2F3438) 22%,transparent);background:transparent;color:var(--mlc-graphite,#2F3438)!important;font:400 14px/1.2 var(--ml-font);letter-spacing:.04em;text-decoration:none!important;cursor:pointer;transition:border-color .2s,box-shadow .2s,background-color .2s}\n.ml-pp-acts>*:hover{border-color:var(--ml-amber);box-shadow:0 0 22px -8px var(--ml-amber)}\n.ml-pp-acts svg{width:20px;height:20px;flex:none}\n.ml-pp-room{border-color:var(--ml-amber)!important;background:color-mix(in srgb,var(--ml-amber) 10%,transparent)!important}\n.ml-pp-room svg{color:var(--mlc-moon-deep,#5F7896)}\n.ml-pp-room span{display:flex;flex-direction:column;text-align:left}\n.ml-pp-room small{font-size:12px;color:color-mix(in srgb,var(--mlc-graphite,#2F3438) 60%,var(--mlc-light,#F4F5F6));letter-spacing:.02em;margin-top:2px}\n.ml-pp-on .t-catalog__prod-popup__text{display:none!important}\n.ml-pp-specs{margin:30px 0 0}\n.ml-pp-txt{font-size:15px;line-height:1.6;color:#45494E;margin:0 0 22px}\n.ml-pp-h{font-size:12px;letter-spacing:.28em;text-transform:uppercase;color:color-mix(in srgb,var(--mlc-graphite,#2F3438) 60%,var(--mlc-light,#F4F5F6));margin:0 0 10px}\n.ml-pp-specs dl{margin:0}\n.ml-pp-specs dl div{display:flex;align-items:baseline;gap:10px;padding:11px 0;border-bottom:1px solid color-mix(in srgb,var(--mlc-graphite,#2F3438) 10%,transparent);font-size:14px}\n.ml-pp-specs dt{color:color-mix(in srgb,var(--mlc-graphite,#2F3438) 60%,var(--mlc-light,#F4F5F6));flex:none}\n.ml-pp-specs dl div::after{content:none}\n.ml-pp-specs dd{margin:0 0 0 auto;color:var(--mlc-graphite,#2F3438);text-align:right}\n.ml-pp-help{margin:26px 0 0;padding:18px 20px;border-radius:18px;background:var(--mlc-graphite,#2F3438);color:#C9CBCE;font-size:13px;line-height:1.5;display:flex;flex-direction:column;gap:8px;position:relative;overflow:hidden}\n.ml-pp-help::before{content:\"\";position:absolute;right:-30px;top:-30px;width:120px;height:120px;background:radial-gradient(closest-side,color-mix(in srgb,var(--ml-amber) 45%,transparent),transparent)}\n.ml-pp-help a{color:var(--ml-amber)!important;text-decoration:none!important;font-weight:500;position:relative}\n/* телефон */\n@media (max-width:980px){\n  .t-popup:has(.ml-pp-on) .t-popup__container{width:100%!important;border-radius:0!important;min-height:100%}\n  .t-popup:has(.ml-pp-on) .t-catalog__prod-popup__container{padding:16px 16px 30px!important}\n  .t-popup:has(.ml-pp-on) .t-popup__close{background:color-mix(in srgb,var(--mlc-graphite,#2F3438) 75%,transparent);top:12px!important;right:12px!important;left:auto!important;z-index:5}\n  .ml-pp-on > div:has(.t-catalog__prod-popup__info){grid-template-columns:minmax(0,1fr);gap:22px}\n  .ml-pp-on .t-catalog__prod-popup__col-left{position:relative;aspect-ratio:1/1}\n  .ml-pp-zoomhint{display:none}\n  .ml-pp-on .t-catalog__prod-popup__name{font-size:23px!important}\n  .ml-pp-on .t-catalog__prod-popup__price .t-catalog__prod-popup__price-value{font-size:30px!important}\n}\n/* отдельная страница товара /tproduct/… — карточка на графитовом фоне страницы */\nhtml.ml-tproduct body{background:var(--mlc-graphite,#2F3438)!important}\n.t-catalog__product-snippet:has(.ml-pp-on){padding:40px 0 60px!important}\n.t-catalog__product-snippet > .t-container.ml-pp-on{background:var(--mlc-light,#F4F5F6);border-radius:26px;max-width:1180px!important;width:calc(100% - 64px)!important;margin:0 auto;padding:34px 40px 40px!important;box-shadow:0 40px 120px -30px rgba(0,0,0,.6);box-sizing:border-box}\n.t-catalog__product-snippet .t-catalog__prod-popup__close-txt-wr{display:none!important}\n@media (max-width:640px){\n  .t-catalog__product-snippet:has(.ml-pp-on){padding:12px 0 32px!important}\n  .t-catalog__product-snippet > .t-container.ml-pp-on{width:calc(100% - 20px)!important;border-radius:20px;padding:20px 16px 24px!important}\n}\n.ml-pp-on > div:has(.t-catalog__prod-popup__info) > .t-catalog__prod-popup__breadcrumbs{grid-column:1/-1;margin:0!important;width:auto!important}\n.ml-pp-on > div:has(.t-catalog__prod-popup__info) > meta{display:none}\nhtml.ml-tproduct .t-rec:has(.t-catalog__product-snippet){background:transparent!important}\nhtml.ml-tproduct .t-catalog__prod-snippet__container > .t-catalog__prod-popup__close-txt-wr{padding:22px 32px 0!important}\nhtml.ml-tproduct .t-catalog__prod-snippet__container .t-catalog__prod-popup__close-txt{color:#AAACAE!important;font:400 13px/1 var(--ml-font)!important;letter-spacing:.08em;text-transform:uppercase;transition:color .2s}\nhtml.ml-tproduct .t-catalog__prod-snippet__container .t-catalog__prod-popup__close-txt:hover{color:var(--ml-amber)!important}\nhtml.ml-tproduct .t-catalog__prod-snippet__container > .t-popup__close{width:46px!important;height:46px!important;border-radius:50%;background:color-mix(in srgb,var(--mlc-light,#F4F5F6) 8%,transparent);border:1px solid rgba(255,255,255,.22);display:flex!important;align-items:center;justify-content:center;top:14px!important;right:22px!important;transition:border-color .2s,box-shadow .2s}\nhtml.ml-tproduct .t-catalog__prod-snippet__container > .t-popup__close:hover{border-color:var(--ml-amber);box-shadow:0 0 18px -4px var(--ml-amber)}\nhtml.ml-tproduct .t-catalog__prod-snippet__container > .t-popup__close svg{width:18px;height:18px}\nhtml.ml-tproduct .t-catalog__prod-snippet__container > .t-popup__close svg :is(g,path,rect){stroke:#F3F4F5!important;fill:#F3F4F5}\n/* своя шапка на странице товара (у Тильды там шапки сайта нет) */\nhtml.ml-tproduct .t-catalog__prod-snippet__container > .t-catalog__prod-popup__close-txt-wr,html.ml-tproduct .t-catalog__prod-snippet__container > .t-popup__close{display:none!important}\n.ml-tp-bar{position:sticky;top:0;z-index:50;display:grid;grid-template-columns:1fr auto 1fr;align-items:center;gap:16px;height:72px;padding:0 32px;background:color-mix(in srgb,var(--mlc-graphite,#2F3438) 86%,transparent);backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px);border-bottom:1px solid rgba(255,255,255,.08);font-family:var(--ml-font)}\n.ml-tp-bar a,.ml-tp-bar button{color:#D9DADC;text-decoration:none;font:400 12px/1 var(--ml-font);letter-spacing:.12em;text-transform:uppercase;background:none;border:0;padding:0;cursor:pointer;transition:color .2s;display:inline-flex;align-items:center;gap:8px}\n.ml-tp-bar a:hover,.ml-tp-bar button:hover{color:var(--ml-amber)}\n.ml-tp-bar svg{width:18px;height:18px;flex:none}\n.ml-tp-l{justify-self:start}\n/* живой логотип, как в шапке главной (.ml-hlogo-w/-s из extras.css): ночью светлый с лунным сиянием */\n.ml-tp-logo{display:flex!important;flex-direction:column;align-items:center;gap:7px!important;width:200px;text-decoration:none;\n  --hb:color-mix(in srgb,var(--mlc-moon,#BCD0E6) 10%,var(--mlc-light,#F4F5F6));--hs:color-mix(in srgb,color-mix(in srgb,var(--mlc-moon-day,#7895B5) 20%,var(--mlc-light,#F4F5F6)) 62%,transparent);--h1:#FFFFFF;--h2:color-mix(in srgb,var(--mlc-moon,#BCD0E6) 90%,transparent);filter:drop-shadow(0 0 7px color-mix(in srgb,var(--mlc-moon,#BCD0E6) 45%,transparent));transition:filter .4s!important}\n.ml-tp-logo:hover{filter:drop-shadow(0 0 12px color-mix(in srgb,var(--mlc-moon,#BCD0E6) 75%,transparent))}\n.ml-tp-logo .ml-hlogo-s{font-size:9px}\n.ml-tp-r{justify-self:end;display:flex;align-items:center;gap:26px}\n.ml-tp-cart{position:relative}\n.ml-tp-cart b{position:absolute;top:-8px;right:-10px;min-width:17px;height:17px;padding:0 4px;border-radius:9px;background:var(--ml-amber);color:var(--mlc-graphite,#2F3438);font:700 10px/17px var(--ml-font);letter-spacing:0;text-align:center}\n.ml-tp-cart b:empty{display:none}\n@media (max-width:640px){\n  .ml-tp-bar{height:58px;padding:0 14px;gap:10px}\n  .ml-tp-logo{width:132px;gap:0!important}\n  .ml-tp-logo .ml-hlogo-s{display:none}\n  .ml-tp-bar .ml-tp-txt{display:none}\n  .ml-tp-r{gap:18px}\n}\nhtml.ml-tproduct .t706__carticon{display:none!important}\n.ml-pp-on .t-catalog__prod-popup__col-left > .t-slds{width:100%;flex:1 1 100%;align-self:stretch}\n.t-catalog__product-snippet:has(.ml-pp-on){padding-top:24px!important}\n/* ---------- страница серии KRANZ ROUND */\n.mk-root{--mk-bg:var(--mlc-graphite,#2F3438);--mk-ink:#F3F4F5;--mk-mut:#AAACAE;--mk-line:rgba(255,255,255,.1);--mk-card:var(--mlc-light,#F4F5F6);--mk-sw:#141214;background:var(--mk-bg);color:var(--mk-ink);font-family:var(--ml-font);padding:28px 0 90px;min-height:70vh}\n.mk-root *{box-sizing:border-box}\n.mk-root button{font-family:inherit;margin:0;cursor:pointer}\n.mk-load{text-align:center;color:var(--mk-mut);padding:120px 20px;font-size:15px;letter-spacing:.04em}\n.mk-wrap{max-width:1240px;margin:0 auto;padding:0 32px}\n.mk-crumbs{display:flex;flex-wrap:wrap;gap:8px;font-size:12px;letter-spacing:.06em;color:color-mix(in srgb,var(--mlc-graphite,#2F3438) 60%,var(--mlc-light,#F4F5F6));margin-bottom:26px}\n.mk-crumbs a{color:#9C9FA3;text-decoration:none;transition:color .2s}\n.mk-crumbs a:hover{color:var(--ml-amber)}\n.mk-crumbs b{font-weight:400;color:var(--mk-ink)}\n/* герой */\n.mk-hero{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.05fr);gap:56px;align-items:center;margin-bottom:56px}\n.mk-eye{font-size:11px;letter-spacing:.32em;text-transform:uppercase;color:var(--ml-amber);margin-bottom:18px}\n.mk-hero h1{font:200 clamp(38px,5.4vw,72px)/1.02 var(--ml-font);letter-spacing:.14em;text-transform:uppercase;margin:0 0 22px;color:#fff}\n.mk-hero p{color:var(--mk-mut);font-size:16px;line-height:1.6;max-width:46ch;margin:0 0 30px}\n.mk-cols{display:flex;flex-wrap:wrap;gap:10px;margin-bottom:34px}\n.mk-col{display:inline-flex;align-items:center;gap:10px;height:46px;padding:0 18px 0 8px;border-radius:30px;border:1px solid var(--mk-line);background:rgba(255,255,255,.03);color:var(--mk-ink);font-size:14px;transition:border-color .2s,background .2s,box-shadow .2s}\n.mk-col i{width:30px;height:30px;border-radius:50%;background:var(--sw);box-shadow:inset 0 0 0 1px rgba(255,255,255,.18),inset 0 -6px 10px rgba(0,0,0,.18),inset 0 5px 8px rgba(255,255,255,.22)}\n.mk-col:hover{border-color:rgba(255,255,255,.3)}\n.mk-col[aria-checked=\"true\"]{border-color:var(--ml-amber);background:color-mix(in srgb,var(--mlc-moon,#BCD0E6) 8%,transparent);box-shadow:0 0 22px -8px var(--ml-amber)}\n.mk-stats{display:flex;gap:38px;padding-top:26px;border-top:1px solid var(--mk-line)}\n.mk-stats div{display:flex;flex-direction:column;gap:6px}\n.mk-stats b{font:300 30px/1 var(--ml-font);color:#fff}\n.mk-stats span{font-size:12px;color:var(--mk-mut);letter-spacing:.04em}\n.mk-hero-v{position:relative;aspect-ratio:1/1;border-radius:28px;overflow:hidden;background:radial-gradient(70% 62% at 50% 44%,#fff 0%,color-mix(in srgb,var(--mlc-moon,#BCD0E6) 10%,var(--mlc-light,#F4F5F6)) 40%,color-mix(in srgb,var(--mlc-moon-deep,#5F7896) 15%,var(--mlc-light,#F4F5F6)) 100%)}\n.mk-glow{position:absolute;inset:0;background:radial-gradient(40% 34% at 50% 46%,color-mix(in srgb,var(--mk-sw) 22%,transparent),transparent 70%);transition:background .6s}\n.mk-hero-img{position:absolute;inset:5%;width:90%;height:90%;object-fit:contain;opacity:0;transform:scale(.97);transition:opacity .55s,transform .8s cubic-bezier(.2,.7,.2,1);filter:drop-shadow(0 34px 34px color-mix(in srgb,var(--mlc-night-deep,#1C1F23) 28%,transparent))}\n.mk-hero-img.on{opacity:1;transform:none}\n.mk-hero-cap{position:absolute;left:22px;bottom:18px;font-size:12px;letter-spacing:.06em;color:#6E6A64}\n/* фильтры */\n.mk-bar{display:flex;align-items:center;justify-content:space-between;gap:20px;margin-bottom:24px;flex-wrap:wrap}\n.mk-cats{display:flex;gap:8px;flex-wrap:wrap}\n.mk-cats button{display:inline-flex;align-items:center;gap:8px;height:40px;padding:0 18px;border-radius:30px;border:1px solid var(--mk-line);background:none;color:var(--mk-ink);font-size:13px;letter-spacing:.04em;transition:border-color .2s,background .2s,color .2s}\n.mk-cats small{font-size:11px;color:var(--mk-mut)}\n.mk-cats button:hover{border-color:rgba(255,255,255,.3)}\n.mk-cats button[aria-selected=\"true\"]{background:var(--mlc-light,#F4F5F6);color:var(--mlc-graphite,#2F3438);border-color:var(--mlc-light,#F4F5F6)}\n.mk-cats button[aria-selected=\"true\"] small{color:color-mix(in srgb,var(--mlc-graphite,#2F3438) 60%,var(--mlc-light,#F4F5F6))}\n.mk-sort{display:flex;align-items:center;gap:10px;font-size:12px;color:var(--mk-mut);letter-spacing:.04em}\n.mk-sort select{height:40px;padding:0 34px 0 16px;border-radius:30px;border:1px solid var(--mk-line);background:transparent url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23AAACAE' stroke-width='1.5'%3E%3Cpath d='M7 10l5 5 5-5'/%3E%3C/svg%3E\") right 12px center/16px no-repeat;color:var(--mk-ink);font:400 13px var(--ml-font);appearance:none;-webkit-appearance:none;cursor:pointer}\n.mk-sort select option{color:var(--mlc-graphite,#2F3438)}\n/* сетка */\n.mk-grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:18px}\n.mk-card{position:relative;display:flex;flex-direction:column;background:var(--mk-card);color:var(--mlc-graphite,#2F3438);border-radius:18px;padding:14px 14px 16px;cursor:pointer;outline:none;transition:box-shadow .25s,transform .25s}\n.mk-card[hidden]{display:none}\n.mk-card:hover,.mk-card:focus-visible{box-shadow:0 0 0 1.5px var(--ml-amber),0 18px 40px -18px rgba(0,0,0,.55);transform:translateY(-2px)}\n.mk-in .mk-card:not([hidden]){animation:mkIn .45s var(--d,0ms) both cubic-bezier(.2,.7,.2,1)}\n@keyframes mkIn{from{opacity:0;transform:translateY(14px)}}\n.mk-img{aspect-ratio:1/1;border-radius:13px;background:radial-gradient(64% 58% at 50% 44%,#fff 0%,color-mix(in srgb,var(--mlc-moon,#BCD0E6) 10%,var(--mlc-light,#F4F5F6)) 50%,color-mix(in srgb,var(--mlc-moon-deep,#5F7896) 15%,var(--mlc-light,#F4F5F6)) 100%);display:flex;align-items:center;justify-content:center;overflow:hidden;margin-bottom:12px}\n.mk-img img{width:96%;height:96%;object-fit:contain;transition:opacity .3s,transform .5s;filter:drop-shadow(0 14px 14px color-mix(in srgb,var(--mlc-night-deep,#1C1F23) 20%,transparent))}\n.mk-img img.mk-fade{opacity:0}\n.mk-card:hover .mk-img img{transform:scale(1.05)}\n.mk-dots{display:flex;gap:6px;margin-bottom:10px}\n.mk-dots i{width:14px;height:14px;border-radius:50%;background:var(--sw);box-shadow:inset 0 0 0 1px rgba(0,0,0,.14);transition:box-shadow .2s}\n.mk-dots i.on{box-shadow:0 0 0 2px var(--mk-card),0 0 0 3px var(--ml-amber)}\n.mk-card h3{font:400 14px/1.4 var(--ml-font);margin:0 0 6px;color:var(--mlc-graphite,#2F3438);flex:1}\n.mk-sku{font-size:11px;color:#8A8E93;letter-spacing:.04em;margin-bottom:14px}\n.mk-buy{display:flex;align-items:center;justify-content:space-between;gap:10px}\n.mk-price{font:400 19px/1 var(--ml-font);white-space:nowrap}\n.mk-price small,.mk-pop-price small{font-size:.62em;color:color-mix(in srgb,var(--mlc-graphite,#2F3438) 60%,var(--mlc-light,#F4F5F6));margin-left:2px}\n.mk-add{display:inline-flex;align-items:center;justify-content:center;gap:6px;height:38px;padding:0 16px;border-radius:30px;border:0;background:var(--mlc-graphite,#2F3438);color:#F3F4F5;font:600 12px/1 var(--ml-font);letter-spacing:.06em;white-space:nowrap;transition:box-shadow .2s,background .2s}\n.mk-add:hover{box-shadow:0 0 20px -4px var(--ml-amber)}\n.mk-add svg{width:16px;height:16px}\n.mk-add.mk-done{background:var(--ml-amber);color:var(--mlc-graphite,#2F3438)}\n/* помощь */\n.mk-help{display:flex;align-items:center;justify-content:space-between;gap:24px;margin-top:44px;padding:26px 30px;border-radius:22px;border:1px solid color-mix(in srgb,var(--mlc-moon,#BCD0E6) 35%,transparent);background:linear-gradient(100deg,color-mix(in srgb,var(--mlc-moon,#BCD0E6) 8%,transparent),transparent 60%)}\n.mk-help div{display:flex;flex-direction:column;gap:6px}\n.mk-help b{font:400 18px/1.3 var(--ml-font);color:#fff}\n.mk-help div span{color:var(--mk-mut);font-size:14px}\n.mk-help a{display:inline-flex;align-items:center;gap:10px;height:48px;padding:0 24px;border-radius:30px;background:var(--ml-amber);color:var(--mlc-graphite,#2F3438);text-decoration:none;font:600 13px/1 var(--ml-font);letter-spacing:.04em;white-space:nowrap;transition:box-shadow .2s}\n.mk-help a:hover{box-shadow:0 0 26px -4px var(--ml-amber)}\n.mk-help svg,.mk-wa svg{width:18px;height:18px}\n/* окно товара */\nhtml.mk-lock{overflow:hidden}\n.mk-pop{position:fixed;inset:0;z-index:2000;display:flex;align-items:center;justify-content:center;padding:24px}\n.mk-pop[hidden]{display:none}\n.mk-pop-bg{position:absolute;inset:0;background:rgba(18,20,23,.72);backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px);opacity:0;transition:opacity .25s}\n.mk-pop-card{position:relative;display:grid;grid-template-columns:minmax(0,1.05fr) minmax(0,1fr);gap:40px;width:min(1040px,100%);max-height:calc(100vh - 48px);overflow:auto;background:var(--mlc-light,#F4F5F6);color:var(--mlc-graphite,#2F3438);border-radius:26px;padding:30px;box-shadow:0 40px 120px -30px rgba(0,0,0,.6);opacity:0;transform:translateY(16px) scale(.98);transition:opacity .25s,transform .3s cubic-bezier(.2,.7,.2,1)}\n.mk-pop.on .mk-pop-bg,.mk-pop.on .mk-pop-card{opacity:1}\n.mk-pop.on .mk-pop-card{transform:none}\n.mk-x{position:absolute;top:16px;right:16px;width:42px;height:42px;border-radius:50%;border:1px solid color-mix(in srgb,var(--mlc-graphite,#2F3438) 16%,transparent);background:#fff;color:var(--mlc-graphite,#2F3438);display:flex;align-items:center;justify-content:center;z-index:2;transition:border-color .2s,box-shadow .2s}\n.mk-x:hover{border-color:var(--ml-amber);box-shadow:0 0 16px -4px var(--ml-amber)}\n.mk-x svg{width:18px;height:18px}\n.mk-pop-img{aspect-ratio:1/1;border-radius:20px;background:radial-gradient(60% 55% at 50% 42%,#fff 0%,color-mix(in srgb,var(--mlc-moon,#BCD0E6) 10%,var(--mlc-light,#F4F5F6)) 45%,color-mix(in srgb,var(--mlc-moon-deep,#5F7896) 15%,var(--mlc-light,#F4F5F6)) 100%);display:flex;align-items:center;justify-content:center}\n.mk-pop-img img{width:94%;height:94%;object-fit:contain;filter:drop-shadow(0 26px 26px color-mix(in srgb,var(--mlc-night-deep,#1C1F23) 25%,transparent))}\n.mk-pop-info{display:flex;flex-direction:column;padding-top:8px}\n.mk-pop-info .mk-eye{display:flex;gap:12px;align-items:center;letter-spacing:.2em;margin-bottom:12px}\n.mk-pop-info .mk-eye b{font-weight:600}\n.mk-pop-info .mk-eye span{color:#8A8E93;letter-spacing:.06em;text-transform:none;padding-left:12px;border-left:1px solid color-mix(in srgb,var(--mlc-graphite,#2F3438) 18%,transparent)}\n.mk-pop-info h2{font:300 26px/1.25 var(--ml-font);margin:0 0 22px;padding-right:44px;color:var(--mlc-graphite,#2F3438)}\n.mk-pop-col{margin-bottom:22px}\n.mk-pop-col > span{display:block;font-size:13px;color:color-mix(in srgb,var(--mlc-graphite,#2F3438) 60%,var(--mlc-light,#F4F5F6));margin-bottom:10px}\n.mk-pop-col b{color:var(--mlc-graphite,#2F3438);font-weight:600}\n.mk-pop-col div{display:flex;gap:8px;flex-wrap:wrap}\n.mk-col-s{height:40px;padding:0 14px 0 6px;font-size:13px;color:var(--mlc-graphite,#2F3438);border-color:color-mix(in srgb,var(--mlc-graphite,#2F3438) 16%,transparent);background:#fff}\n.mk-col-s i{width:26px;height:26px;box-shadow:inset 0 0 0 1px rgba(0,0,0,.14),inset 0 -5px 8px rgba(0,0,0,.12),inset 0 4px 6px rgba(255,255,255,.3)}\n.mk-col-s[aria-checked=\"true\"]{background:#fff}\n.mk-pop-price{font:300 36px/1 var(--ml-font);margin-bottom:20px}\n.mk-add-l{height:50px;font-size:13px;margin-bottom:10px}\n.mk-wa{display:flex;align-items:center;justify-content:center;gap:10px;height:50px;border-radius:30px;border:1px solid color-mix(in srgb,var(--mlc-graphite,#2F3438) 20%,transparent);color:var(--mlc-graphite,#2F3438);text-decoration:none;font-size:14px;transition:border-color .2s,color .2s}\n.mk-wa:hover{border-color:var(--ml-amber);color:var(--mlc-graphite,#2F3438)}\n.mk-specs{margin:24px 0 0;padding:0}\n.mk-specs div{display:flex;justify-content:space-between;gap:16px;padding:10px 0;border-bottom:1px solid color-mix(in srgb,var(--mlc-graphite,#2F3438) 10%,transparent);font-size:13px}\n.mk-specs dt{color:color-mix(in srgb,var(--mlc-graphite,#2F3438) 60%,var(--mlc-light,#F4F5F6))}\n.mk-specs dd{margin:0;color:var(--mlc-graphite,#2F3438);text-align:right}\n@media (max-width:1100px){.mk-grid{grid-template-columns:repeat(3,minmax(0,1fr))}}\n@media (max-width:980px){\n  .mk-hero{grid-template-columns:minmax(0,1fr);gap:28px}\n  .mk-hero-v{order:-1;aspect-ratio:4/3}\n  .mk-pop{padding:0;align-items:flex-end}\n  .mk-pop-card{grid-template-columns:minmax(0,1fr);gap:18px;border-radius:24px 24px 0 0;max-height:92vh;padding:18px 16px 26px}\n  .mk-pop-img{aspect-ratio:4/3}\n}\n@media (max-width:640px){\n  .mk-root{padding:16px 0 60px}\n  .mk-wrap{padding:0 12px}\n  .mk-hero h1{letter-spacing:.1em}\n  .mk-hero p{font-size:15px}\n  .mk-col{height:40px;padding:0 14px 0 6px;font-size:13px}\n  .mk-col i{width:26px;height:26px}\n  .mk-stats{gap:24px}\n  .mk-stats b{font-size:24px}\n  .mk-bar{display:block}\n  .mk-sort{margin-top:12px}\n  .mk-cats{flex-wrap:wrap;gap:8px 6px}\n  .mk-cats button{height:38px;padding:0 14px;font-size:13px}\n  .mk-sort{justify-content:flex-end}\n  .mk-grid{grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}\n  .mk-card{padding:10px 10px 12px;border-radius:16px}\n  .mk-card h3{font-size:13px}\n  .mk-buy{flex-direction:column;align-items:stretch;gap:10px}\n  .mk-add{height:36px}\n  .mk-help{flex-direction:column;align-items:stretch;padding:20px}\n  .mk-help a{justify-content:center}\n  .mk-pop-info h2{font-size:21px}\n}\n.mk-pop-img img{transition:opacity .25s}\n\n.mk-card.mk-na .mk-img img{opacity:.35;filter:grayscale(1)}\n.mk-card.mk-na .mk-add{visibility:hidden}\n.mk-na-t{font-size:12px;color:#8A8E93;white-space:normal;line-height:1.3}\n/* ---------- страница категории (на базе стилей Kranz: .mk-*) */\n.mc-brands .mk-col{padding:0 16px;gap:8px}\n.mc-brands .mk-col small{font-size:11px;color:var(--mk-mut)}\n.mc-brands{margin-bottom:30px}\n.mc-hero-v{cursor:pointer}\n.mc-hero-v .mk-hero-img{inset:9%;width:82%;height:82%}\n.mc-hero-dots{position:absolute;right:20px;bottom:20px;display:flex;gap:8px}\n.mc-hero-dots i{width:8px;height:8px;border-radius:50%;background:color-mix(in srgb,var(--mlc-graphite,#2F3438) 22%,transparent);cursor:pointer;transition:background .3s,transform .3s}\n.mc-hero-dots i.on{background:var(--ml-amber);transform:scale(1.25)}\n.mc-tools{display:flex;align-items:center;gap:12px;flex-wrap:wrap}\n.mc-search{position:relative;display:flex;align-items:center}\n.mc-search svg{position:absolute;left:14px;width:16px;height:16px;color:var(--mk-mut);pointer-events:none}\n.mc-search input{height:40px;width:250px;padding:0 16px 0 38px;border-radius:30px;border:1px solid var(--mk-line);background:transparent;color:var(--mk-ink);font:400 13px var(--ml-font);outline:none;transition:border-color .2s}\n.mc-search input::placeholder{color:color-mix(in srgb,var(--mlc-graphite,#2F3438) 60%,var(--mlc-light,#F4F5F6))}\n.mc-search input:focus{border-color:var(--ml-amber)}\n.mk-cats button[hidden]{display:none}\n.mc-brand{font-size:10.5px;letter-spacing:.18em;text-transform:uppercase;color:var(--mlc-moon-deep,#5F7896);margin-bottom:5px}\n.mk-img{position:relative}\n.mc-sale{position:absolute;top:10px;left:10px;padding:4px 10px;border-radius:20px;background:var(--ml-amber);color:var(--mlc-graphite,#2F3438);font:600 10px/1.2 var(--ml-font);letter-spacing:.08em;text-transform:uppercase}\n.mc-noimg{font-size:12px;color:#9A9DA0}\n.mk-price s,.mk-pop-price s{font-size:.6em;color:#9A9DA0;margin-right:8px}\n.mc-ask{font-size:13px;color:color-mix(in srgb,var(--mlc-graphite,#2F3438) 60%,var(--mlc-light,#F4F5F6))}\n.mk-pop-price .mc-ask{font-size:20px}\n.mc-empty{text-align:center;color:var(--mk-mut);padding:60px 20px;font-size:15px}\n.mc-empty button{background:none;border:0;color:var(--ml-amber);font:inherit;text-decoration:underline;text-underline-offset:3px}\n.mc-more-w{display:flex;justify-content:center;margin-top:36px}\n.mc-more-w[hidden]{display:none}\n.mc-more{height:48px;padding:0 30px;border-radius:30px;border:1px solid rgba(255,255,255,.25);background:none;color:var(--mk-ink);font:400 14px var(--ml-font);letter-spacing:.04em;transition:border-color .2s,box-shadow .2s}\n.mc-more:hover{border-color:var(--ml-amber);box-shadow:0 0 22px -8px var(--ml-amber)}\n.mc-pop-l{display:flex;flex-direction:column;gap:12px;min-width:0}\n.mc-thumbs{display:flex;gap:8px;overflow-x:auto;scrollbar-width:none}\n.mc-thumbs button{flex:0 0 64px;height:64px;padding:0;border-radius:12px;border:1px solid color-mix(in srgb,var(--mlc-graphite,#2F3438) 14%,transparent);background:#fff;overflow:hidden;transition:border-color .2s}\n.mc-thumbs button.on{border-color:var(--ml-amber);box-shadow:0 0 0 1px var(--ml-amber)}\n.mc-thumbs img{width:100%;height:100%;object-fit:contain}\n.mc-room{margin-bottom:10px;border-color:color-mix(in srgb,var(--mlc-moon,#BCD0E6) 60%,transparent)}\n.mk-pop-info .mk-wa + .mk-wa{margin-top:0}\n.mc-descr{font-size:13px;line-height:1.6;color:#5F6368;margin:18px 0 0}\n.mk-pop-info .mk-specs{max-height:none}\n@media (max-width:980px){ .mc-search input{width:200px} }\n@media (max-width:640px){\n  .mc-tools{margin-top:12px;justify-content:space-between}\n  .mc-search{flex:1 1 100%}\n  .mc-search input{width:100%}\n  .mc-tools .mk-sort{margin-top:0;flex:1 1 100%}\n  .mc-brands .mk-col{height:36px;padding:0 12px;font-size:12.5px}\n  .mc-brand{font-size:9.5px;letter-spacing:.12em}\n  .mk-price s{display:block;margin:0 0 3px}\n}\n/* фото с белым фоном растворяются в тёплом «пятне света» */\n.mk-root:not(.mk-kr) .mk-img img,.mk-root:not(.mk-kr) .mk-hero-img,.mk-root:not(.mk-kr) .mk-pop-img img,.mc-thumbs img{mix-blend-mode:multiply;filter:none}\n.mc-root .mk-img img{width:88%;height:88%}\n/* длинные слова в заголовке не должны заходить на фото */\n.mk-hero h1.mc-h-m{font-size:clamp(34px,4.6vw,62px)}\n.mk-hero h1.mc-h-l{font-size:clamp(28px,3.9vw,54px);letter-spacing:.1em}\n.mk-hero-t{min-width:0}\n.mk-hero h1{overflow-wrap:normal;word-break:normal;hyphens:manual}\n.mc-site{display:inline-flex;align-items:center;gap:6px;margin:-14px 0 26px;font-size:12px;letter-spacing:.06em;color:var(--mk-mut);text-decoration:none;border-bottom:1px solid transparent;transition:color .2s,border-color .2s}\n.mc-site:hover{color:var(--ml-amber);border-color:var(--ml-amber)}\n.mc-site i{font-style:normal}\n\n/* стрелки витрины в герое категории */\n.mc-hero-v{touch-action:pan-y}\n.mc-hero-nav{position:absolute;top:50%;width:42px;height:42px;margin:-21px 0 0;padding:0;border:0;border-radius:50%;display:flex;align-items:center;justify-content:center;cursor:pointer;z-index:3;\n  background:rgba(255,255,255,.82);box-shadow:0 4px 16px color-mix(in srgb,var(--mlc-night-deep,#1C1F23) 18%,transparent);backdrop-filter:blur(6px);-webkit-backdrop-filter:blur(6px);opacity:0;transition:opacity .25s,transform .25s,background .25s}\n.mc-hero-nav svg{width:20px;height:20px;fill:none;stroke:var(--mlc-graphite,#2F3438);stroke-width:2;stroke-linecap:round;stroke-linejoin:round}\n.mc-prev{left:14px}.mc-next{right:14px}\n.mc-hero-v:hover .mc-hero-nav,.mc-hero-nav:focus-visible{opacity:1}\n.mc-hero-nav:hover{background:#fff;transform:scale(1.08)}\n@media (hover:none){.mc-hero-nav{opacity:.9;width:36px;height:36px;margin-top:-18px}}\n/* кнопка «Поделиться ссылкой» в окне товара — как .mk-wa, но это <button> */\nbutton.mk-wa.mk-share{width:100%;background:none;font:inherit;font-size:14px;cursor:pointer;margin-top:0}\nbutton.mk-wa.mk-share svg{width:18px;height:18px}\nbutton.mk-wa.mk-share.mk-done{border-color:currentColor}\n/* «Скопировать характеристики» — строка-заголовок над таблицей */\n.mk-pop-info .mk-specs-hd{display:flex;align-items:center;justify-content:space-between;gap:12px;margin:24px 0 -14px;font-size:12px;letter-spacing:.08em;text-transform:uppercase;opacity:.75}\n.mk-pop-info .mk-copy{display:inline-flex;align-items:center;gap:6px;padding:6px 12px;border:1px solid currentColor;border-radius:20px;background:none;color:inherit;font:inherit;font-size:12px;letter-spacing:0;text-transform:none;cursor:pointer;opacity:.85;transition:opacity .2s}\n.mk-pop-info .mk-copy:hover,.mk-pop-info .mk-copy.mk-done{opacity:1}\n.mk-pop-info .mk-copy svg{width:15px;height:15px}\n@media (max-width:480px){.mk-pop-info .mk-specs-hd>span{display:none}.mk-pop-info .mk-specs-hd{justify-content:flex-start}}\n/* ---------- страница «Наши работы» (works.js) */\n.mw-rec{padding-bottom:0!important}\n.mw{padding-bottom:110px;overflow:hidden}\n.mw .mk-wrap{max-width:1320px}\n/* появление */\n.mw-a{opacity:0;transform:translateY(28px);transition:opacity .9s cubic-bezier(.2,.7,.2,1),transform 1.1s cubic-bezier(.2,.7,.2,1)}\n.mw-a.in{opacity:1;transform:none}\n/* герой */\n.mw-hero{padding:0 0 72px;border-bottom:1px solid var(--mk-line);margin-bottom:96px}\n.mw-hero h1{font:200 clamp(26px,3.7vw,58px)/1.12 var(--ml-font);letter-spacing:.12em;text-transform:uppercase;margin:0 0 40px;color:var(--mk-ink)}\n.mw-hero h1 span{display:block;text-wrap:balance}\n.mw-hero h1 .mw-l1{color:var(--ml-amber)}\n.mw-stats{display:flex;flex-wrap:wrap;gap:12px 44px;margin-bottom:56px}\n.mw-stats span{display:flex;align-items:baseline;gap:10px;font-size:13px;letter-spacing:.14em;text-transform:uppercase;color:var(--mk-mut)}\n.mw-stats b{font:200 44px/1 var(--ml-font);letter-spacing:0;color:var(--mk-ink)}\n.mw-index{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:0 28px;counter-reset:mw}\n.mw-index a{display:flex;align-items:baseline;gap:14px;padding:15px 0;border-top:1px solid var(--mk-line);color:var(--mk-ink);text-decoration:none;font-size:15px;letter-spacing:.03em;transition:color .25s,padding .35s cubic-bezier(.2,.7,.2,1)}\n.mw-index a i{font-style:normal;font-size:11px;letter-spacing:.16em;color:var(--mk-mut);transition:color .25s}\n.mw-index a:hover{color:var(--ml-amber);padding-left:8px}\n.mw-index a:hover i{color:var(--ml-amber)}\n/* проекты */\n.mw-list{display:flex;flex-direction:column;gap:128px}\n.mw-item{display:grid;grid-template-columns:minmax(0,1.32fr) minmax(0,1fr);gap:72px;align-items:center}\n.mw-rev .mw-media{order:2}\n.mw-media{min-width:0}\n.mw-cover{position:relative;display:block;width:100%;aspect-ratio:4/3;padding:0;border:0;border-radius:26px;overflow:hidden;background:var(--mk-line)}\n.mw-cover img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;transform:scale(1.02);transition:transform 1.4s cubic-bezier(.2,.7,.2,1),filter .6s}\n.mw-cover:hover img{transform:scale(1.07)}\n.mw-cover::after{content:\"\";position:absolute;inset:0;border-radius:inherit;box-shadow:inset 0 0 0 1px rgba(255,255,255,.08);background:linear-gradient(180deg,transparent 60%,rgba(10,12,15,.45));pointer-events:none}\n.mw-cover-tag{position:absolute;left:18px;bottom:18px;z-index:1;display:flex;align-items:center;gap:8px;padding:9px 15px;border-radius:30px;background:rgba(20,23,27,.5);backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px);color:#F3F4F5;font-size:12px;letter-spacing:.1em;text-transform:uppercase}\n.mw-cover-tag svg{width:16px;height:16px}\n.mw-thumbs{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:12px;margin-top:12px}\n.mw-thumbs button{position:relative;aspect-ratio:1/1;padding:0;border:0;border-radius:16px;overflow:hidden;background:var(--mk-line)}\n.mw-thumbs img{width:100%;height:100%;object-fit:cover;display:block;transition:transform .8s cubic-bezier(.2,.7,.2,1),opacity .3s;opacity:.88}\n.mw-thumbs button:hover img{transform:scale(1.08);opacity:1}\n.mw-thumbs .mw-more{display:flex;align-items:center;justify-content:center;font:200 30px/1 var(--ml-font);color:var(--mk-ink);border:1px solid var(--mk-line);background:transparent;transition:border-color .25s,color .25s}\n.mw-thumbs .mw-more:hover{border-color:var(--ml-amber);color:var(--ml-amber)}\n.mw-text{min-width:0}\n.mw-num{font:200 64px/1 var(--ml-font);color:var(--ml-amber);margin-bottom:26px;letter-spacing:.02em}\n.mw-num span{font-size:14px;letter-spacing:.16em;color:var(--mk-mut);margin-left:12px;vertical-align:.9em}\n.mw-text h2{font:300 clamp(24px,2.6vw,38px)/1.15 var(--ml-font);letter-spacing:.12em;text-transform:uppercase;margin:0 0 22px;color:var(--mk-ink);overflow-wrap:normal}\n.mw-text p{font-size:16px;line-height:1.7;color:var(--mk-mut);margin:0 0 34px;max-width:48ch}\n.mw-btns{display:flex;flex-wrap:wrap;gap:12px}\n.mw-btn{display:inline-flex;align-items:center;gap:10px;height:50px;padding:0 26px;border-radius:30px;border:1px solid var(--mk-ink);background:var(--mk-ink);color:var(--mk-bg)!important;font:500 13px/1 var(--ml-font);letter-spacing:.12em;text-transform:uppercase;text-decoration:none;transition:background .25s,color .25s,border-color .25s,box-shadow .3s}\n.mw-btn svg{width:18px;height:18px;flex:none}\n.mw-btn:hover{background:var(--ml-amber);border-color:var(--ml-amber);color:var(--mlc-night-deep,#1C1F23)!important;box-shadow:0 10px 34px -12px var(--ml-amber)}\n.mw-btn-o{background:transparent;color:var(--mk-ink)!important;border-color:var(--mk-line)}\n.mw-btn-o:hover{background:transparent;color:var(--ml-amber)!important;border-color:var(--ml-amber);box-shadow:none}\n/* призыв */\n.mw-cta{margin-top:140px;padding:72px 64px;border-radius:30px;border:1px solid var(--mk-line);text-align:center;background:radial-gradient(60% 90% at 50% 0%,color-mix(in srgb,var(--mlc-moon,#BCD0E6) 10%,transparent),transparent 70%)}\n.mw-cta h2{font:200 clamp(26px,3.2vw,46px)/1.15 var(--ml-font);letter-spacing:.12em;text-transform:uppercase;margin:0 auto 20px;max-width:22ch;color:var(--mk-ink)}\n.mw-cta p{font-size:16px;line-height:1.7;color:var(--mk-mut);margin:0 auto 34px;max-width:56ch}\n/* окно просмотра */\nhtml.mw-lock,html.mw-lock body{overflow:hidden}\n.mw-lb{position:fixed;inset:0;z-index:2147483000;display:flex;flex-direction:column;background:rgba(14,16,19,.95);backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px);color:#F3F4F5;font-family:var(--ml-font);opacity:0;transition:opacity .28s}\n.mw-lb.on{opacity:1}\n.mw-lb[hidden]{display:none}\n.mw-lb button{font-family:inherit;margin:0;cursor:pointer}\n.mw-lb-top{display:flex;align-items:center;gap:20px;padding:18px 24px}\n.mw-lb-t{flex:1;min-width:0;display:flex;align-items:baseline;gap:16px}\n.mw-lb-t b{font-weight:300;font-size:18px;letter-spacing:.12em;text-transform:uppercase;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}\n.mw-lb-t span{font-size:12px;letter-spacing:.14em;color:#9AA0A6;white-space:nowrap}\n.mw-lb-tabs{display:none;gap:4px;padding:4px;border-radius:30px;background:rgba(255,255,255,.07)}\n.mw-lb-hasv .mw-lb-tabs{display:flex}\n.mw-lb-tabs button{height:36px;padding:0 18px;border:0;border-radius:30px;background:transparent;color:#C9CDD2;font-size:12px;letter-spacing:.12em;text-transform:uppercase;transition:background .2s,color .2s}\n.mw-lb-tabs button[aria-selected=\"true\"]{background:#F3F4F5;color:var(--mlc-night-deep,#1C1F23)}\n.mw-lb-x{width:46px;height:46px;border-radius:50%;border:1px solid rgba(255,255,255,.16);background:transparent;color:#F3F4F5;display:flex;align-items:center;justify-content:center;transition:border-color .2s,color .2s}\n.mw-lb-x:hover{border-color:var(--ml-amber);color:var(--ml-amber)}\n.mw-lb-x svg{width:20px;height:20px}\n.mw-lb-stage{flex:1;min-height:0;display:flex;align-items:center;gap:16px;padding:0 24px}\n.mw-lb-view{flex:1;min-width:0;height:100%;position:relative;display:flex;align-items:center;justify-content:center}\n.mw-lb-view img{max-width:100%;max-height:100%;object-fit:contain;border-radius:14px;opacity:0;transform:scale(.985);transition:opacity .35s,transform .5s cubic-bezier(.2,.7,.2,1);user-select:none;-webkit-user-drag:none}\n.mw-lb-view img.on{opacity:1;transform:none}\n.mw-lb-video{display:none;width:min(100%,calc((100vh - 220px) * 16 / 9));aspect-ratio:16/9}\n.mw-lb-video iframe{width:100%;height:100%;border:0;border-radius:14px;background:#000}\n.mw-lb-isv .mw-lb-view img{display:none}\n.mw-lb-isv .mw-lb-video{display:block}\n.mw-lb-ar{flex:none;width:54px;height:54px;border-radius:50%;border:1px solid rgba(255,255,255,.16);background:rgba(255,255,255,.04);color:#F3F4F5;display:flex;align-items:center;justify-content:center;transition:border-color .2s,color .2s,background .2s}\n.mw-lb-ar:hover{border-color:var(--ml-amber);color:var(--ml-amber);background:color-mix(in srgb,var(--mlc-moon,#BCD0E6) 6%,transparent)}\n.mw-lb-ar svg{width:22px;height:22px}\n.mw-lb-isv .mw-lb-ar,.mw-lb-one .mw-lb-ar{visibility:hidden}\n.mw-lb-strip{display:flex;gap:8px;justify-content:safe center;overflow-x:auto;padding:18px 24px 22px;scrollbar-width:none}\n.mw-lb-strip::-webkit-scrollbar{display:none}\n.mw-lb-one .mw-lb-strip{visibility:hidden}\n.mw-lb-strip button{flex:none;width:76px;height:56px;padding:0;border:0;border-radius:10px;overflow:hidden;background:#24282C;opacity:.45;outline:1px solid transparent;outline-offset:2px;transition:opacity .2s,outline-color .2s}\n.mw-lb-strip button:hover{opacity:.8}\n.mw-lb-strip button.on{opacity:1;outline-color:var(--ml-amber)}\n.mw-lb-isv .mw-lb-strip button.on{opacity:.45;outline-color:transparent}\n.mw-lb-strip img{width:100%;height:100%;object-fit:cover;display:block}\n/* адаптив */\n@media (max-width:1180px){\n  .mw-index{grid-template-columns:repeat(2,minmax(0,1fr))}\n  .mw-item{gap:44px}\n}\n@media (max-width:900px){\n  .mw-hero{margin-bottom:64px;padding-bottom:52px}\n  .mw-list{gap:84px}\n  .mw-item{grid-template-columns:minmax(0,1fr);gap:28px}\n  .mw-rev .mw-media{order:0}\n  .mw-num{font-size:48px;margin-bottom:16px}\n  .mw-cta{margin-top:96px;padding:52px 28px}\n}\n@media (max-width:640px){\n  .mw{padding-bottom:72px}\n  .mw-hero{margin-bottom:52px}\n  .mw-hero h1{letter-spacing:.08em;margin-bottom:28px}\n  .mw-stats{display:grid;grid-template-columns:repeat(auto-fit,minmax(0,1fr));gap:12px;margin-bottom:36px}\n  .mw-stats span{flex-direction:column;align-items:flex-start;gap:6px;font-size:10px;letter-spacing:.12em}\n  .mw-stats b{font-size:32px}\n  .mw-index{grid-template-columns:minmax(0,1fr)}\n  .mw-index a{padding:13px 0;font-size:14px}\n  .mw-list{gap:68px}\n  .mw-cover{border-radius:20px}\n  .mw-thumbs{gap:8px;margin-top:8px}\n  .mw-thumbs button{border-radius:12px}\n  .mw-thumbs .mw-more{font-size:22px}\n  .mw-text h2{letter-spacing:.08em}\n  .mw-text p{font-size:15px}\n  .mw-btns .mw-btn{flex:1;justify-content:center;padding:0 16px}\n  .mw-cta{margin-top:76px;padding:40px 20px;border-radius:24px}\n  .mw-cta .mw-btn{width:100%;justify-content:center}\n  .mw-lb-top{padding:12px 12px 10px;gap:10px;flex-wrap:wrap}\n  .mw-lb-t{order:1;flex-basis:calc(100% - 56px)}\n  .mw-lb-t b{font-size:14px}\n  .mw-lb-x{order:2;width:42px;height:42px}\n  .mw-lb-tabs{order:3}\n  .mw-lb-stage{padding:0 8px;gap:0}\n  .mw-lb-ar{display:none}\n  .mw-lb-video{width:100%}\n  .mw-lb-strip{padding:12px 12px 16px}\n  .mw-lb-strip button{width:60px;height:44px}\n}\n@media (prefers-reduced-motion:reduce){\n  .mw-a{opacity:1;transform:none;transition:none}\n  .mw-cover img,.mw-thumbs img{transition:none}\n}\n/* ---------- страница «Дизайнерам» (pro.js) v2: картинки */\n.mp-rec{padding:0!important}\n.mp-src-rec .t718 .t-col_8,.mp-src-rec .t718__form{display:none!important}\n.mp{padding-bottom:110px;overflow:hidden;overflow:clip}\n.mp .mk-wrap{max-width:1240px}\n.mp-a{opacity:0;transform:translateY(26px);transition:opacity .9s cubic-bezier(.2,.7,.2,1),transform 1.1s cubic-bezier(.2,.7,.2,1)}\n.mp-a.in{opacity:1;transform:none}\n.mp svg{width:22px;height:22px;flex:none}\n.mp h2{font:200 clamp(24px,2.8vw,40px)/1.15 var(--ml-font);letter-spacing:.12em;text-transform:uppercase;margin:0 0 16px;color:var(--mk-ink)}\n.mp-link{display:inline-flex;align-items:center;gap:8px;color:var(--mk-ink)!important;text-decoration:none;font-size:13px;letter-spacing:.12em;text-transform:uppercase;transition:color .25s,gap .3s;white-space:nowrap}\n.mp-link svg{width:16px;height:16px}\n.mp-link:hover{color:var(--ml-amber)!important;gap:12px}\n\n/* герой: вечерние кадры комнат во всю ширину */\n.mp-hero{position:relative;overflow:hidden;border-bottom:1px solid var(--mk-line);--bp-line:color-mix(in srgb,var(--mk-ink) 7%,transparent);--bp-acc:var(--ml-amber);background:\n  linear-gradient(var(--bp-line) 1px,transparent 1px) 0 0/24px 24px,\n  linear-gradient(90deg,var(--bp-line) 1px,transparent 1px) 0 0/24px 24px,\n  linear-gradient(color-mix(in srgb,var(--mk-ink) 11%,transparent) 1px,transparent 1px) 0 0/120px 120px,\n  linear-gradient(90deg,color-mix(in srgb,var(--mk-ink) 11%,transparent) 1px,transparent 1px) 0 0/120px 120px}\n.mp-hero::before{content:\"\";position:absolute;inset:0;background:radial-gradient(60% 70% at 72% 50%,color-mix(in srgb,var(--ml-amber) 14%,transparent),transparent 70%),linear-gradient(90deg,var(--mk-bg) 0%,color-mix(in srgb,var(--mk-bg) 70%,transparent) 40%,transparent 60%);pointer-events:none}\n.mp-hero-in{position:relative;z-index:1;display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.05fr);gap:56px;align-items:center;padding-top:72px;padding-bottom:84px}\n.mp-eye{display:flex;align-items:center;gap:12px;font-size:12px;letter-spacing:.2em;text-transform:uppercase;color:var(--mk-mut);margin-bottom:24px}\n.mp-eye::before{content:\"\";width:26px;height:26px;background:var(--ml-star) center/contain no-repeat;flex:none}\n.mp-hero h1,.mp-hero .mp-hero-h{font:200 clamp(30px,4vw,58px)/1.06 var(--ml-font);letter-spacing:.1em;text-transform:uppercase;margin:0 0 26px;color:var(--mk-ink)}\n.mp-hero h1 span,.mp-hero-h span{display:block}\n.mp-hero h1 .mp-l2,.mp-hero-h .mp-l2{color:var(--ml-amber)}\n.mp-hero p{font-size:17px;line-height:1.7;color:var(--mk-mut);max-width:44ch;margin:0 0 36px}\n.mp-btns{display:flex;flex-wrap:wrap;gap:12px}\n/* лист проекта с 3D-моделью */\n.mp-bp{position:relative;padding:18px 20px 16px;border:1px solid color-mix(in srgb,var(--mk-ink) 22%,transparent);border-radius:4px;background:color-mix(in srgb,var(--mk-bg) 55%,transparent);backdrop-filter:blur(2px)}\n.mp-bp-hd,.mp-bp-ft{display:flex;justify-content:space-between;align-items:center;gap:16px;font:400 11px/1.3 ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;letter-spacing:.12em;text-transform:uppercase;color:var(--mk-mut)}\n.mp-bp-hd{padding-bottom:12px;border-bottom:1px dashed color-mix(in srgb,var(--mk-ink) 22%,transparent)}\n.mp-bp-id b{color:var(--mk-ink);font-weight:500}\n.mp-bp-kind{font-style:normal;color:var(--ml-amber)}\n.mp-bp-stage{position:relative;aspect-ratio:1.15;margin:8px 0}\n.mp-bp-stage model-viewer,.mp-bp-poster{position:absolute;inset:2% 9% 9% 6%;width:85%;height:89%;background:transparent;--poster-color:transparent}\n.mp-bp-poster{object-fit:contain;transition:opacity .5s;pointer-events:none}\n.mp-bp-stage model-viewer{cursor:grab;z-index:1}.mp-bp-stage model-viewer:active{cursor:grabbing}\n.mp-bp-stage model-viewer{opacity:0;transition:opacity .6s}\n.mp-bp-stage.live model-viewer{opacity:1}\n.mp-bp-stage.live .mp-bp-poster{opacity:0}\n.mp-bp-stage.swap model-viewer,.mp-bp-stage.swap .mp-bp-poster{opacity:.15!important}\n.mp-dim{position:absolute;color:var(--bp-acc);font:400 11px/1 ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;letter-spacing:.08em;pointer-events:none}\n.mp-dim i{position:absolute;background:currentColor;opacity:.7}\n.mp-dim i::before,.mp-dim i::after{content:\"\";position:absolute;background:currentColor}\n.mp-dim-w{left:10%;right:13%;bottom:3%;height:14px}\n.mp-dim-w i{left:0;right:0;top:50%;height:1px}\n.mp-dim-w i::before,.mp-dim-w i::after{top:-6px;width:1px;height:13px}\n.mp-dim-w i::before{left:0}.mp-dim-w i::after{right:0}\n.mp-dim-w b{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);padding:0 8px;background:var(--mk-bg);font-weight:400}\n.mp-dim-h{top:5%;bottom:12%;right:2%;width:14px}\n.mp-dim-h i{top:0;bottom:0;left:50%;width:1px}\n.mp-dim-h i::before,.mp-dim-h i::after{left:-6px;height:1px;width:13px}\n.mp-dim-h i::before{top:0}.mp-dim-h i::after{bottom:0}\n.mp-dim-h b{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%) rotate(-90deg);padding:0 8px;background:var(--mk-bg);white-space:nowrap;font-weight:400}\n.mp-bp-hint{position:absolute;pointer-events:none;left:0;top:6px;font:400 10px/1 ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;letter-spacing:.14em;text-transform:uppercase;color:var(--mk-mut);opacity:.8;transition:opacity .4s}\n.mp-bp-stage.used .mp-bp-hint{opacity:0}\n.mp-bp-ft{padding-top:12px;border-top:1px dashed color-mix(in srgb,var(--mk-ink) 22%,transparent)}\n.mp-bp-tabs{display:flex;gap:8px}\n.mp-bp-tabs button{width:46px;height:46px;padding:4px;border:1px solid var(--mk-line);border-radius:10px;background:transparent;cursor:pointer;transition:border-color .25s,background .25s}\n.mp-bp-tabs button img{width:100%;height:100%;object-fit:contain}\n.mp-bp-tabs button:hover{border-color:color-mix(in srgb,var(--ml-amber) 50%,transparent)}\n.mp-bp-tabs button.on{border-color:var(--ml-amber);background:color-mix(in srgb,var(--ml-amber) 10%,transparent)}\n.mp-cross{position:absolute;width:13px;height:13px;pointer-events:none}\n.mp-cross::before,.mp-cross::after{content:\"\";position:absolute;background:var(--mk-ink);opacity:.55}\n.mp-cross::before{left:6px;top:0;width:1px;height:13px}.mp-cross::after{top:6px;left:0;height:1px;width:13px}\n.mp-c1{left:-7px;top:-7px}.mp-c2{right:-7px;top:-7px}.mp-c3{left:-7px;bottom:-7px}.mp-c4{right:-7px;bottom:-7px}\n\n/* цифры */\n.mp-stats{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:0 36px;padding:56px 0 64px;border-bottom:1px solid var(--mk-line);margin-bottom:88px}\n.mp-stats div{display:flex;flex-wrap:wrap;align-items:baseline;column-gap:4px}\n.mp-stats b{font:200 clamp(48px,6vw,84px)/1 var(--ml-font);color:var(--mk-ink)}\n.mp-stats i{font:200 40px/1 var(--ml-font);font-style:normal;color:var(--ml-amber)}\n.mp-stats span{flex-basis:100%;margin-top:12px;font-size:14px;line-height:1.5;color:var(--mk-mut);max-width:26ch}\n\n/* разделы */\n.mp-sec{margin-bottom:110px}\n.mp-sec-hd{display:grid;grid-template-columns:auto minmax(0,1fr) auto;gap:28px;align-items:end;margin-bottom:36px}\n.mp-sec-hd p,.mp-split-t p{font-size:16px;line-height:1.7;color:var(--mk-mut);margin:0;max-width:60ch}\n.mp-num{font:200 15px/1 var(--ml-font);letter-spacing:.2em;color:var(--ml-amber);padding-bottom:10px;align-self:start;padding-top:12px}\n.mp-split .mp-num{margin-bottom:18px;padding:0}\n\n/* лента 3D-моделей */\n.mp-rail{display:flex;flex-direction:column;gap:14px;margin:-60px 0 110px;-webkit-mask:linear-gradient(90deg,transparent,#000 8%,#000 92%,transparent);mask:linear-gradient(90deg,transparent,#000 8%,#000 92%,transparent)}\n.mp-track{display:flex;gap:14px;width:max-content;animation:mpRail 70s linear infinite}\n.mp-track.mp-back{animation-direction:reverse;animation-duration:80s}\n.mp-rail:hover .mp-track{animation-play-state:paused}\n@keyframes mpRail{to{transform:translateX(-50%)}}\n.mp-mod{position:relative;flex:none;width:190px;aspect-ratio:1;border-radius:20px;overflow:hidden;background:radial-gradient(90% 90% at 50% 40%,rgba(255,255,255,.09),rgba(255,255,255,.02));border:1px solid var(--mk-line);text-decoration:none;transition:border-color .3s,transform .4s}\n.mp-mod img{width:100%;height:100%;object-fit:contain;padding:16px 16px 34px;box-sizing:border-box;transition:transform .5s cubic-bezier(.2,.7,.2,1)}\n.mp-mod span{position:absolute;left:14px;right:14px;bottom:12px;font-size:11px;letter-spacing:.08em;color:var(--mk-mut);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}\n.mp-mod b{font-weight:500;color:var(--mk-ink);margin-right:6px}\n.mp-mod:hover{border-color:color-mix(in srgb,var(--ml-amber) 60%,transparent)}\n.mp-mod:hover img{transform:scale(1.07)}\n\n/* текст + картинка */\n.mp-split{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.15fr);gap:72px;align-items:center}\n.mp-split.mp-flip{grid-template-columns:minmax(0,1.25fr) minmax(0,1fr)}\n.mp-split-t p{margin-bottom:28px}\n.mp-shot{position:relative;display:block;border-radius:26px;overflow:hidden;aspect-ratio:16/10;border:1px solid var(--mk-line)}\n.mp-shot img{width:100%;height:100%;object-fit:cover;transition:transform 1.2s cubic-bezier(.2,.7,.2,1)}\n.mp-shot:hover img{transform:scale(1.04)}\n.mp-shot span{position:absolute;left:20px;bottom:20px;display:inline-flex;align-items:center;gap:10px;padding:12px 20px;border-radius:30px;background:rgba(20,23,26,.6);backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px);color:#fff;font-size:12px;letter-spacing:.12em;text-transform:uppercase;border:1px solid rgba(255,255,255,.25)}\n.mp-shot span svg{width:18px;height:18px}\n\n/* пример КП */\n.mp-kp{position:relative;padding:30px 30px 26px;border-radius:22px;background:#F6F4F0;color:var(--mlc-graphite,#2F3438);box-shadow:0 40px 80px -40px rgba(0,0,0,.6),0 0 0 1px rgba(0,0,0,.04);transform:rotate(-1.6deg);transition:transform .6s cubic-bezier(.2,.7,.2,1)}\n.mp-kp:hover{transform:rotate(0)}\n.mp-kp-hd{display:flex;justify-content:space-between;align-items:baseline;padding-bottom:18px;border-bottom:1px solid color-mix(in srgb,var(--mlc-graphite,#2F3438) 15%,transparent);margin-bottom:6px}\n.mp-kp-hd b{font:300 18px/1 var(--ml-font);letter-spacing:.32em}\n.mp-kp-hd span{font-size:11px;letter-spacing:.12em;text-transform:uppercase;color:#7b8288}\n.mp-kp-r{display:grid;grid-template-columns:64px minmax(0,1fr) auto 70px;gap:16px;align-items:center;padding:12px 0;border-bottom:1px solid color-mix(in srgb,var(--mlc-graphite,#2F3438) 10%,transparent)}\n.mp-kp-r img{width:64px;height:64px;object-fit:contain;border-radius:12px;background:#fff}\n.mp-kp-r b{display:block;font-weight:500;font-size:14px}\n.mp-kp-r small{font-size:12px;color:#7b8288}\n.mp-kp-r em{font-style:normal;font-size:13px;color:#555c62}\n.mp-kp-r i,.mp-kp-tot i{display:block;height:9px;border-radius:5px;background:color-mix(in srgb,var(--mlc-graphite,#2F3438) 14%,transparent)}\n.mp-kp-tot{display:grid;grid-template-columns:1fr 110px;align-items:center;padding-top:18px;font-size:12px;letter-spacing:.14em;text-transform:uppercase}\n.mp-kp-tot i{height:12px;background:color-mix(in srgb,var(--mlc-graphite,#2F3438) 25%,transparent)}\n.mp-kp-tag{position:absolute;top:-12px;right:22px;padding:5px 12px;border-radius:12px;background:var(--ml-amber);color:var(--mlc-night-deep,#1C1F23);font-size:11px;letter-spacing:.12em;text-transform:uppercase}\n\n/* проекты */\n.mp-works-grid{display:grid;grid-template-columns:1.4fr 1fr 1fr;grid-template-rows:240px 240px;gap:14px}\n.mp-work{position:relative;display:block;border-radius:22px;overflow:hidden;background:#222}\n.mp-work:first-child{grid-row:span 2}\n.mp-work img{width:100%;height:100%;object-fit:cover;transition:transform 1.2s cubic-bezier(.2,.7,.2,1)}\n.mp-work::after{content:\"\";position:absolute;inset:0;background:linear-gradient(0deg,rgba(0,0,0,.55),transparent 50%)}\n.mp-work span{position:absolute;z-index:1;left:20px;right:20px;bottom:16px;color:#fff;font-size:13px;letter-spacing:.1em;text-transform:uppercase}\n.mp-work:hover img{transform:scale(1.05)}\n.mp-works-grid:has(.mp-work:nth-child(3):last-child){grid-template-columns:1.4fr 1fr}\n\n/* шоурумы */\n.mp-shops{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:18px}\n.mp-shop{padding:30px;border:1px solid var(--mk-line);border-radius:22px}\n.mp-shop svg{width:28px;height:28px;color:var(--ml-amber);margin-bottom:20px}\n.mp-shop h3{font:400 18px/1.3 var(--ml-font);letter-spacing:.06em;text-transform:uppercase;margin:0 0 8px;color:var(--mk-ink)}\n.mp-shop p{font-size:15px;color:var(--mk-ink);margin:0 0 8px}\n.mp-shop small{font-size:13px;color:var(--mk-mut)}\n\n/* заявка */\n.mp-join{display:grid;grid-template-columns:minmax(0,.9fr) minmax(0,1.1fr);gap:64px;padding:64px;border:1px solid var(--mk-line);border-radius:30px;background:radial-gradient(70% 100% at 0% 0%,color-mix(in srgb,var(--ml-amber) 11%,transparent),transparent 70%);scroll-margin-top:110px}\n.mp-steps{list-style:none;margin:20px 0 34px;padding:0;display:flex;flex-direction:column;gap:18px}\n.mp-steps li{display:flex;gap:16px;align-items:baseline}\n.mp-steps b{font:200 28px/1 var(--ml-font);color:var(--ml-amber);min-width:22px}\n.mp-steps span{font-size:15px;line-height:1.6;color:var(--mk-mut)}\n.mp-wa{display:inline-flex;align-items:center;gap:10px;color:var(--mk-ink)!important;text-decoration:none;font-size:14px;letter-spacing:.06em;border-bottom:1px solid var(--mk-line);padding-bottom:4px;transition:color .25s,border-color .25s}\n.mp-wa:hover{color:var(--ml-amber)!important;border-color:var(--ml-amber)}\n.mp-noform{color:var(--mk-mut);font-size:14px;padding:20px 0}\n/* родная форма Тильды внутри */\n.mp-form .t-form__inputsbox{display:flex!important;flex-direction:column;gap:6px}\n.mp-form .t-input-group{width:100%!important;max-width:none!important;margin:0 0 4px!important;padding:0!important}\n.mp-form .t-input-title{color:var(--mk-mut)!important;font-family:var(--ml-font)!important}\n.mp-form .t-input,.mp-form textarea.t-input{width:100%!important;height:54px;box-sizing:border-box;padding:0 2px!important;border:0!important;border-bottom:1px solid var(--mk-line)!important;border-radius:0!important;background:transparent!important;color:var(--mk-ink)!important;font:400 16px/1.4 var(--ml-font)!important;transition:border-color .25s}\n.mp-form textarea.t-input{height:96px;padding-top:14px!important;resize:vertical}\n.mp-form .t-input::placeholder{color:var(--mk-mut);opacity:1}\n.mp-form .t-input:focus{outline:0;border-bottom-color:var(--ml-amber)!important}\n.mp-form .t-form__submit{width:auto!important;margin-top:22px!important;padding:0!important}\n.mp-form .t-submit{height:54px!important;padding:0 34px!important;border-radius:30px!important;border:1px solid var(--mk-ink)!important;background:var(--mk-ink)!important;color:var(--mk-bg)!important;font:500 13px/1 var(--ml-font)!important;letter-spacing:.12em!important;text-transform:uppercase!important;transition:background .25s,border-color .25s,box-shadow .3s!important}\n.mp-form .t-submit:hover{background:var(--ml-amber)!important;border-color:var(--ml-amber)!important;color:var(--mlc-night-deep,#1C1F23)!important;box-shadow:0 10px 34px -12px var(--ml-amber)!important}\n.mp-form .t-submit *{color:inherit!important}\n.mp-form .t-input-error,.mp-form .t-form__errorbox-text{color:#E89A8E!important;font-family:var(--ml-font)!important}\n.mp-form .t-form__successbox{background:transparent!important;border:1px solid var(--ml-amber);border-radius:18px;padding:22px!important;color:var(--mk-ink)!important;font:400 16px/1.6 var(--ml-font)!important}\n.mp-form .t-form__bottom-text,.mp-form .t-form__bottom-text *{color:var(--mk-mut)!important;font-family:var(--ml-font)!important;font-size:12px!important}\n\n@media (max-width:980px){\n  .mp-hero-in{grid-template-columns:1fr}\n  .mp-hero::before{background:radial-gradient(80% 50% at 50% 75%,color-mix(in srgb,var(--ml-amber) 12%,transparent),transparent 70%)}\n  .mp-split,.mp-split.mp-flip{grid-template-columns:1fr;gap:40px}\n  .mp-flip .mp-shot{order:2}\n  .mp-sec-hd{grid-template-columns:1fr;gap:14px}\n  .mp-sec-hd .mp-num{padding:0}\n  .mp-join{grid-template-columns:1fr;gap:34px;padding:40px 30px}\n  .mp-works-grid{grid-template-columns:1fr 1fr;grid-template-rows:none;grid-auto-rows:200px}\n  .mp-work:first-child{grid-column:span 2;grid-row:auto}\n  .mp-works-grid:has(.mp-work:nth-child(3):last-child){grid-template-columns:1fr 1fr}\n}\n@media (max-width:640px){\n  .mp-hero-in{padding-top:36px;padding-bottom:48px;gap:34px}\n  .mp-hero p{font-size:15px}\n  .mp-bp{padding:14px 12px 12px}\n  .mp-bp-fmt{display:none}\n  .mp-bp-tabs button{width:40px;height:40px}\n  .mp-stats{grid-template-columns:1fr;gap:30px;padding:44px 0 48px;margin-bottom:64px}\n  .mp-sec{margin-bottom:76px}\n  .mp-rail{margin:-36px 0 76px}\n  .mp-mod{width:140px;border-radius:16px}\n  .mp-kp{padding:24px 18px 20px;transform:none}\n  .mp-kp-r{grid-template-columns:48px minmax(0,1fr) auto;gap:12px}\n  .mp-kp-r img{width:48px;height:48px}\n  .mp-kp-r i{display:none}\n  .mp-works-grid{grid-template-rows:220px;grid-auto-rows:150px;gap:10px}\n  .mp-work:first-child{grid-row:auto;grid-column:span 2}\n  .mp-work{border-radius:16px}\n  .mp-work span{left:12px;right:12px;bottom:10px;font-size:11px}\n  .mp-link{white-space:normal}\n  .mp-split-t,.mp-sec-hd>div{min-width:0}\n  .mp-shops{grid-template-columns:1fr;gap:12px}\n  .mp-join{padding:30px 20px;border-radius:22px}\n  .mp .mw-btn{width:100%;justify-content:center}\n}\n@media (prefers-reduced-motion:reduce){.mp-track{animation:none}.mp-bp-poster{transition:none}}\n\n/* ---------- v4: низ страницы в языке «комплекта чертежей», как лист с моделью наверху */\n.mp{--mp-mono:ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;--mp-dash:color-mix(in srgb,var(--mk-ink) 22%,transparent);--mp-grid:color-mix(in srgb,var(--mk-ink) 5%,transparent)}\n/* номер раздела = выноска-кружок, от неё пунктир через заголовок */\n.mp .mp-num{display:grid;place-items:center;width:38px;height:38px;padding:0!important;border:1px solid var(--ml-amber);border-radius:50%;font:400 12px/1 var(--mp-mono);letter-spacing:.06em;color:var(--ml-amber);box-sizing:border-box}\n.mp-sec-hd{position:relative;align-items:start;padding-top:28px;border-top:1px dashed var(--mp-dash)}\n.mp-sec-hd .mp-link{align-self:end}\n.mp-split-t .mp-num{margin-bottom:22px!important}\n/* цифры: полоса-лист с перекрестиями, разделители пунктиром */\n.mp-stats{position:relative;border:1px solid var(--mp-dash);border-width:1px 0;padding-left:0;padding-right:0}\n.mp-stats>div{padding:0 0 0 28px;border-left:1px dashed var(--mp-dash)}\n.mp-stats>div:first-of-type{border-left:0;padding-left:0}\n.mp-stats span{font:400 11px/1.6 var(--mp-mono);letter-spacing:.1em;text-transform:uppercase}\n/* лента моделей: рамки чертежа, сетка внутри, подпись моно + габарит */\n.mp-mod{border-radius:4px;border:1px solid var(--mp-dash);background:linear-gradient(var(--mp-grid) 1px,transparent 1px) 0 0/16px 16px,linear-gradient(90deg,var(--mp-grid) 1px,transparent 1px) 0 0/16px 16px,radial-gradient(80% 80% at 50% 40%,rgba(255,255,255,.06),transparent)}\n.mp-mod img{padding:14px 14px 44px}\n.mp-mod span{bottom:24px;font:400 10px/1.2 var(--mp-mono);letter-spacing:.08em;text-transform:uppercase}\n.mp-mod small{position:absolute;left:14px;right:14px;bottom:9px;font:400 10px/1.2 var(--mp-mono);letter-spacing:.06em;color:var(--ml-amber);opacity:.85;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}\n.mp-mod::before{content:\"\";position:absolute;left:14px;right:14px;bottom:40px;border-top:1px dashed var(--mp-dash)}\n/* КП: лист спецификации со штампом */\n.mp-kp{border-radius:6px;padding-bottom:22px;background:linear-gradient(color-mix(in srgb,var(--mlc-graphite,#2F3438) 4.5%,transparent) 1px,transparent 1px) 0 0/18px 18px,linear-gradient(90deg,color-mix(in srgb,var(--mlc-graphite,#2F3438) 4.5%,transparent) 1px,transparent 1px) 0 0/18px 18px,#F6F4F0}\n.mp-kp::before{content:\"\";position:absolute;inset:10px;border:1px solid color-mix(in srgb,var(--mlc-graphite,#2F3438) 22%,transparent);border-radius:3px;pointer-events:none}\n.mp-kp-r{grid-template-columns:22px 64px minmax(0,1fr) auto 70px}\n.mp-kp-r u{text-decoration:none;font:400 11px/1 var(--mp-mono);color:#8a9096}\n.mp-kp-r img{border-radius:3px;border:1px solid color-mix(in srgb,var(--mlc-graphite,#2F3438) 12%,transparent)}\n.mp-kp-stamp{display:grid;grid-template-columns:1.4fr 1fr;margin:18px 0 0 auto;width:min(260px,70%);border:1px solid color-mix(in srgb,var(--mlc-graphite,#2F3438) 40%,transparent);font:400 10px/1 var(--mp-mono);letter-spacing:.1em;text-transform:uppercase;color:#555c62}\n.mp-kp-stamp span{padding:8px 10px;border-right:1px solid color-mix(in srgb,var(--mlc-graphite,#2F3438) 40%,transparent);border-bottom:1px solid color-mix(in srgb,var(--mlc-graphite,#2F3438) 40%,transparent)}\n.mp-kp-stamp span:nth-child(2n){border-right:0}.mp-kp-stamp span:nth-child(n+3){border-bottom:0}\n.mp-kp-stamp span:first-child{font-weight:600;letter-spacing:.24em;color:var(--mlc-graphite,#2F3438)}\n.mp-kp-tag{border-radius:3px;background:transparent;border:1.5px solid #C0563F;color:#C0563F;transform:rotate(4deg);font-weight:600;top:-10px;background:#F6F4F0}\n/* живая комната: рамка-вид с выноской на люстре */\n.mp-fig{position:relative;margin:0}\n.mp-fig .mp-shot{border-radius:4px}\n.mp-fig figcaption{display:flex;justify-content:space-between;gap:16px;margin-top:12px;padding-top:10px;border-top:1px dashed var(--mp-dash);font:400 11px/1.3 var(--mp-mono);letter-spacing:.12em;text-transform:uppercase;color:var(--mk-mut)}\n.mp-fig figcaption span:last-child{color:var(--ml-amber)}\n.mp-fig .mp-shot span{border-radius:4px}\n.mp-call{position:absolute;left:50%;top:27%;z-index:1;font-style:normal;pointer-events:none}\n.mp-call b{position:absolute;left:-15px;top:-15px;display:grid;place-items:center;width:30px;height:30px;border:1px solid var(--ml-amber);border-radius:50%;background:rgba(20,23,26,.55);backdrop-filter:blur(4px);-webkit-backdrop-filter:blur(4px);color:var(--ml-amber);font:400 11px/1 var(--mp-mono)}\n.mp-call::before{content:\"\";position:absolute;left:15px;top:0;width:min(120px,22vw);border-top:1px solid #fff;filter:drop-shadow(0 0 2px rgba(0,0,0,.6));transform-origin:0 0;transform:rotate(-24deg)}\n.mp-call em{position:absolute;left:calc(15px + min(120px,22vw)*.91);top:calc(min(120px,22vw)*-.41 - 9px);padding:4px 8px;white-space:nowrap;border-bottom:1px solid var(--ml-amber);background:rgba(20,23,26,.55);backdrop-filter:blur(4px);-webkit-backdrop-filter:blur(4px);color:#fff;font:400 11px/1.4 var(--mp-mono);font-style:normal;letter-spacing:.08em}\n/* проекты: рамки, моно-подпись с номером */\n.mp-work{border-radius:4px;outline:1px solid var(--mp-dash);outline-offset:5px}\n.mp-work span{font:400 12px/1.3 var(--mp-mono);letter-spacing:.12em}\n.mp-work span u{text-decoration:none;color:var(--ml-amber);margin-right:10px}\n.mp-works-grid{gap:20px}\n/* шоурумы: буквы-марки, пунктирные рамки */\n.mp-shop{position:relative;border-radius:4px;border:1px dashed var(--mp-dash)}\n.mp-tagl{position:absolute;top:26px;right:26px;display:grid;place-items:center;width:34px;height:34px;border:1px solid var(--ml-amber);border-radius:50%;font:400 13px/1 var(--mp-mono);font-style:normal;color:var(--ml-amber)}\n.mp-shop small{font-family:var(--mp-mono);font-size:11px;letter-spacing:.06em}\n/* заявка: лист с сеткой и перекрестиями */\n.mp-join{position:relative;border-radius:4px;border-color:var(--mp-dash);background:linear-gradient(var(--mp-grid) 1px,transparent 1px) 0 0/24px 24px,linear-gradient(90deg,var(--mp-grid) 1px,transparent 1px) 0 0/24px 24px,radial-gradient(70% 100% at 0% 0%,color-mix(in srgb,var(--ml-amber) 10%,transparent),transparent 70%)}\n.mp-steps b{display:grid;place-items:center;width:30px;height:30px;min-width:30px;border:1px solid var(--ml-amber);border-radius:50%;font:400 12px/1 var(--mp-mono)}\n.mp-steps li{align-items:center}\n.mp-form .t-input-title{font:400 10px/1 var(--mp-mono)!important;letter-spacing:.14em!important;text-transform:uppercase}\n@media (max-width:980px){\n  .mp-stats>div{padding-left:18px}\n}\n@media (max-width:640px){\n  .mp-stats>div{border-left:0;padding-left:0}\n  .mp-mod{border-radius:4px}\n  .mp-work{border-radius:4px;outline-offset:3px}\n  .mp-kp-r{grid-template-columns:20px 48px minmax(0,1fr) auto}\n  .mp-call em{font-size:10px;left:auto;right:calc(15px + 46px);top:-28px}\n  .mp-call::before{left:-15px;width:50px;transform:rotate(-156deg)}\n  .mp-join{border-radius:4px}\n  .mp-tagl{top:20px;right:20px}\n}\n\n/* ---------- v5: «стол дизайнера» — листы-чертежи на столе в перспективе, над листом встаёт голограмма модели */\n.mp-desk{position:relative;margin:90px 0 110px;z-index:3}\n.mp-desk-scene{position:relative;perspective:1700px;perspective-origin:50% -30%;padding-top:10px}\n.mp-desk-top{position:relative;aspect-ratio:1240/720;transform:rotateX(34deg);transform-origin:50% 100%;transform-style:preserve-3d;border-radius:14px;\n  background:radial-gradient(55% 65% at 16% 8%,rgba(255,200,130,.24),transparent 70%),radial-gradient(120% 95% at 50% 45%,transparent 55%,rgba(0,0,0,.55)),\n  repeating-linear-gradient(91deg,rgba(255,255,255,.022) 0 2px,transparent 2px 9px,rgba(0,0,0,.06) 9px 11px,transparent 11px 23px),linear-gradient(180deg,#2c231d,#18120f);\n  box-shadow:0 60px 80px -30px rgba(0,0,0,.65),inset 0 1px 0 rgba(255,255,255,.08)}\n.mp-desk-top::after{content:\"\";position:absolute;left:0;right:0;top:100%;height:22px;background:linear-gradient(#211a15,#0d0a08);transform-origin:50% 0;transform:rotateX(-90deg);border-radius:0 0 8px 8px}\n/* лист */\n.mp-sheet{position:absolute;display:block;width:15%;aspect-ratio:.72;border-radius:2px;overflow:hidden;transform:rotate(var(--r)) translateZ(1px);transition:transform .45s cubic-bezier(.2,.7,.2,1),box-shadow .45s,filter .4s;box-shadow:0 1px 2px rgba(0,0,0,.45),0 14px 22px -6px rgba(0,0,0,.55);text-decoration:none;cursor:pointer;-webkit-tap-highlight-color:transparent;-webkit-touch-callout:none}\n.mp-p-b{background:linear-gradient(rgba(255,255,255,.07) 1px,transparent 1px) 0 0/9px 9px,linear-gradient(90deg,rgba(255,255,255,.07) 1px,transparent 1px) 0 0/9px 9px,radial-gradient(120% 90% at 30% 20%,#2a63a3,#173f70)}\n.mp-p-k{background:linear-gradient(rgba(30,50,80,.07) 1px,transparent 1px) 0 0/9px 9px,linear-gradient(90deg,rgba(30,50,80,.07) 1px,transparent 1px) 0 0/9px 9px,linear-gradient(160deg,#f1ece0,#ddd5c2)}\n.mp-sheet img{position:absolute;left:10%;top:8%;width:80%;height:66%;object-fit:contain;pointer-events:none;user-select:none}\n.mp-p-k img{filter:invert(1);opacity:.78}\n.mp-sheet-g{position:absolute;inset:4.5%;border:1px solid rgba(255,255,255,.5)}\n.mp-p-k .mp-sheet-g{border-color:rgba(25,35,55,.45)}\n.mp-sheet-st{position:absolute;right:4.5%;bottom:4.5%;width:66%;display:grid;grid-template-columns:1fr auto;border:1px solid rgba(255,255,255,.5);font:400 clamp(5px,.55vw,7.5px)/1.25 var(--mp-mono);letter-spacing:.04em;text-transform:uppercase;color:rgba(255,255,255,.85)}\n.mp-sheet-st>*{padding:2px 4px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;font-style:normal;text-decoration:none}\n.mp-sheet-st b{grid-column:1/-1;font-weight:500;border-bottom:1px solid rgba(255,255,255,.4)}\n.mp-sheet-st u{border-left:1px solid rgba(255,255,255,.4)}\n.mp-p-k .mp-sheet-st,.mp-p-k .mp-sheet-st *{color:rgba(25,35,55,.85);border-color:rgba(25,35,55,.4)}\n.mp-sheet.on{transform:rotate(var(--r)) translateZ(30px);box-shadow:0 0 0 1px rgba(120,225,255,.85),0 0 26px rgba(80,200,255,.55),0 40px 40px -10px rgba(0,0,0,.6)}\n.mp-desk-top.has-on .mp-sheet:not(.on){filter:brightness(.55) saturate(.8)}\n/* мелочи на столе */\n.mp-prop{position:absolute;pointer-events:none;transform:translateZ(2px)}\n.mp-ruler{left:28%;top:86%;width:36%;height:3.4%;border-radius:2px;transform:translateZ(2px) rotate(-2.5deg);background:repeating-linear-gradient(90deg,rgba(20,24,28,.7) 0 1px,transparent 1px 1%) 0 0/100% 35% no-repeat,repeating-linear-gradient(90deg,rgba(20,24,28,.7) 0 1px,transparent 1px 5%) 0 0/100% 60% no-repeat,linear-gradient(#e3e6ea,#a3aab2);box-shadow:0 6px 10px rgba(0,0,0,.45)}\n.mp-pencil{left:70%;top:87%;width:19%;height:1.3%;transform:translateZ(2px) rotate(7deg);background:linear-gradient(90deg,#2a2a2a 0 2%,#e2c39a 2% 8%,#d99a2b 8% 91%,#c9ccd0 91% 96%,#d98c8c 96%);clip-path:polygon(0 50%,8% 0,100% 0,100% 100%,8% 100%);box-shadow:0 4px 6px rgba(0,0,0,.45)}\n.mp-mug{left:3%;top:82%;width:8.5%;aspect-ratio:1;border-radius:50%;transform:translateZ(2px);background:radial-gradient(circle,#3b2416 0 52%,#5a3a26 56%,#f2efe9 60%,#d6d1c8 74%,#bdb6ab 76%);box-shadow:0 10px 16px rgba(0,0,0,.55)}\n.mp-mug::after{content:\"\";position:absolute;left:92%;top:38%;width:30%;height:24%;border:5px solid #d6d1c8;border-left:0;border-radius:0 40% 40% 0}\n/* голограмма — вне перспективы стола, стоит над листом */\n.mp-holo{position:absolute;width:var(--w,300px);height:calc(var(--w,300px)*1.15);transform:translate(-50%,-100%);transform-origin:50% 100%;pointer-events:none;z-index:6;visibility:hidden;opacity:0}\n.mp-holo.on{visibility:visible;opacity:1;animation:mpHoloIn .6s cubic-bezier(.2,.7,.2,1)}\n@keyframes mpHoloIn{0%{opacity:0;transform:translate(-50%,-100%) scaleY(.04)}35%{opacity:.85}48%{opacity:.25}62%{opacity:1;transform:translate(-50%,-100%) scaleY(1)}74%{opacity:.6}100%{opacity:1;transform:translate(-50%,-100%)}}\n.mp-holo-beam{position:absolute;left:50%;bottom:0;width:78%;height:96%;transform:translateX(-50%);background:linear-gradient(0deg,rgba(90,210,255,.42),rgba(90,210,255,.1) 55%,transparent);clip-path:polygon(40% 100%,60% 100%,100% 0,0 0);filter:blur(3px);animation:mpBeam 2.4s ease-in-out infinite}\n@keyframes mpBeam{0%,100%{opacity:.65}50%{opacity:.9}}\n.mp-holo-base{position:absolute;left:50%;bottom:0;width:44%;aspect-ratio:3.4;transform:translate(-50%,50%);border-radius:50%;border:1px solid rgba(130,228,255,.95);box-shadow:0 0 16px rgba(80,200,255,.85),inset 0 0 14px rgba(80,200,255,.6);background:radial-gradient(closest-side,rgba(120,220,255,.35),transparent)}\n.mp-holo-base i{position:absolute;inset:16%;border:1px dashed rgba(150,232,255,.9);border-radius:50%;animation:mpRing 5s linear infinite}\n@keyframes mpRing{to{transform:rotate(360deg)}}\n.mp-holo-box{position:absolute;inset:4% 0 6%}\n.mp-holo-box model-viewer{position:absolute;inset:0;width:100%;height:100%;background:transparent;--poster-color:transparent;opacity:0;transition:opacity .5s;filter:drop-shadow(0 0 5px rgba(100,215,255,.95)) drop-shadow(0 0 18px rgba(60,170,255,.55))}\n.mp-holo.live model-viewer{opacity:1}\n.mp-holo-ph{position:absolute;inset:6% 8%;background:linear-gradient(#c9f6ff,#45c6ff);-webkit-mask:var(--img) center/contain no-repeat;mask:var(--img) center/contain no-repeat;opacity:.9;filter:drop-shadow(0 0 6px rgba(80,210,255,.9));transition:opacity .5s}\n.mp-holo.live .mp-holo-ph{opacity:0}\n.mp-holo-scan{position:absolute;inset:0;background:repeating-linear-gradient(0deg,rgba(150,232,255,.12) 0 1px,transparent 1px 4px);-webkit-mask:radial-gradient(58% 52% at 50% 52%,#000 45%,transparent 78%);mask:radial-gradient(58% 52% at 50% 52%,#000 45%,transparent 78%);animation:mpScan 1.2s linear infinite;overflow:hidden}\n.mp-holo-scan::after{content:\"\";position:absolute;left:0;right:0;height:16%;background:linear-gradient(transparent,rgba(150,232,255,.22),transparent);animation:mpSweep 2.8s linear infinite}\n@keyframes mpScan{to{background-position:0 4px}}\n@keyframes mpSweep{0%{top:100%}100%{top:-16%}}\n.mp-holo-tag{position:absolute;left:calc(50% + var(--tx,0px));top:-4px;transform:translateX(-50%);display:flex;flex-direction:column;align-items:center;gap:2px;padding:4px 10px;border:1px solid rgba(130,228,255,.6);border-width:1px 0;font:400 10px/1.3 var(--mp-mono);letter-spacing:.12em;text-transform:uppercase;color:#bff2ff;text-shadow:0 0 8px rgba(80,200,255,.9);white-space:nowrap;background:rgba(6,24,40,.78);backdrop-filter:blur(3px)}\n.mp-holo-tag b{font-weight:500}\n.mp-holo-tag span{color:#7fdcff}\n.mp-desk-hint{margin:34px 0 0;text-align:center;font:400 11px/1.4 var(--mp-mono);letter-spacing:.12em;text-transform:uppercase;color:var(--mk-mut)}\n@media (max-width:640px){\n  .mp-desk{margin:70px -6px 76px}\n  .mp-desk-scene{perspective:1000px}\n  .mp-desk-top{aspect-ratio:1/1.12;transform:rotateX(26deg)}\n  .mp-sheet{width:29%}\n  .mp-sheet-st{font-size:5.5px}\n  .mp-ruler{top:90%;left:22%;width:50%}.mp-pencil{display:none}.mp-mug{display:none}\n}\n@media (prefers-reduced-motion:reduce){.mp-holo.on,.mp-holo-beam,.mp-holo-base i,.mp-holo-scan,.mp-holo-scan::after{animation:none}}\n/* голограмма читается и над белой калькой: тёмный ореол за моделью, калька под проектором темнеет */\n.mp-holo-box::before{content:\"\";position:absolute;inset:4% 6% 0;background:radial-gradient(50% 50% at 50% 55%,rgba(4,14,28,.62),rgba(4,14,28,.3) 55%,transparent 75%);filter:blur(6px)}\n.mp-holo-box model-viewer{filter:drop-shadow(0 0 4px rgba(100,215,255,1)) drop-shadow(0 0 14px rgba(60,170,255,.75))}\n.mp-sheet.mp-p-k.on{filter:brightness(.5) sepia(.3) hue-rotate(170deg) saturate(1.6)}\n\n/* ---------- верх: «от чертежа до света» (прокрутка листает кадры) */\n.mp-sq{position:relative;height:480vh;background:#143762;--sq-top:var(--mp-head,0px)}\n.mp-sq-stick{position:sticky;top:var(--sq-top);height:calc(100vh - var(--sq-top));height:calc(100svh - var(--sq-top));overflow:hidden;color:color-mix(in srgb,var(--mlc-moon,#BCD0E6) 10%,var(--mlc-light,#F4F5F6))}\n.mp-sq-paper{position:absolute;inset:0;will-change:opacity;background:linear-gradient(rgba(255,255,255,.06) 1px,transparent 1px) 0 0/24px 24px,linear-gradient(90deg,rgba(255,255,255,.06) 1px,transparent 1px) 0 0/24px 24px,linear-gradient(rgba(255,255,255,.1) 1px,transparent 1px) 0 0/120px 120px,linear-gradient(90deg,rgba(255,255,255,.1) 1px,transparent 1px) 0 0/120px 120px,radial-gradient(120% 90% at 50% 30%,#245a97,#143762)}\n.mp-sq-cv{position:absolute;inset:0;width:100%;height:100%;display:block}\n.mp-sq-vig{position:absolute;inset:0;pointer-events:none;background:radial-gradient(130% 100% at 50% 45%,transparent 60%,rgba(0,0,0,.45))}\n.mp-sq-intro{position:absolute;left:0;right:0;top:50%;margin:0 auto;translate:0 -50%;z-index:3;will-change:opacity,transform}\n.mp-sq-intro>*{max-width:560px}\n.mp-sq-intro .mp-eye{color:rgba(238,241,244,.75)}\n.mp-sq-intro h1{font:200 clamp(34px,5vw,74px)/1.06 var(--ml-font);letter-spacing:.1em;text-transform:uppercase;margin:0 0 26px;color:color-mix(in srgb,var(--mlc-moon,#BCD0E6) 10%,var(--mlc-light,#F4F5F6));max-width:none}\n.mp-sq-intro h1 span{display:block}\n.mp-sq-intro h1 .mp-l2{color:var(--ml-amber)}\n.mp-sq-intro p{font-size:17px;line-height:1.7;color:rgba(238,241,244,.78);max-width:44ch;margin:0 0 36px}\n.mp-sq .mp-sq-btn-o{color:color-mix(in srgb,var(--mlc-moon,#BCD0E6) 10%,var(--mlc-light,#F4F5F6))!important;border-color:rgba(238,241,244,.5)!important}\n.mp-sq-hint{margin-top:34px;font:400 11px/1 var(--mp-mono);letter-spacing:.18em;text-transform:uppercase;color:rgba(238,241,244,.6);animation:mpSqBob 2s ease-in-out infinite}\n@keyframes mpSqBob{50%{transform:translateY(6px)}}\n.mp-sq-stepsbg{position:absolute;left:0;bottom:0;width:min(560px,100%);height:340px;background:linear-gradient(20deg,rgba(10,14,18,.72),transparent 65%);pointer-events:none;z-index:1;opacity:0;transition:opacity .6s}\n.mp-sq-steps{position:absolute;left:clamp(18px,4vw,64px);bottom:clamp(24px,7vh,80px);display:flex;flex-direction:column;gap:14px;max-width:360px;z-index:2;opacity:0;transform:translateY(16px);transition:opacity .6s,transform .6s}\n.mp-sq-go .mp-sq-steps,.mp-sq-go .mp-sq-stepsbg{opacity:1;transform:none}\n.mp-sq-st{display:grid;grid-template-columns:38px 1fr;gap:14px;align-items:start;opacity:.38;transition:opacity .5s}\n.mp-sq-st.on{opacity:1}\n.mp-sq-st b{display:grid;place-items:center;width:38px;height:38px;border:1px solid currentColor;border-radius:50%;font:400 12px/1 var(--mp-mono);color:var(--mlc-moon,#BCD0E6)}\n.mp-sq-st.on b{background:color-mix(in srgb,var(--mlc-moon,#BCD0E6) 14%,transparent);box-shadow:0 0 18px color-mix(in srgb,var(--mlc-moon,#BCD0E6) 35%,transparent)}\n.mp-sq-st h3{margin:2px 0;font:300 15px/1.3 var(--ml-font);letter-spacing:.16em;text-transform:uppercase;color:color-mix(in srgb,var(--mlc-moon,#BCD0E6) 10%,var(--mlc-light,#F4F5F6))}\n.mp-sq-st p{margin:0;font-size:13px;line-height:1.5;color:#c8d0d8;max-height:0;overflow:hidden;transition:max-height .5s}\n.mp-sq-st.on p{max-height:80px}\n.mp-sq-bar{position:absolute;right:clamp(18px,4vw,64px);top:50%;transform:translateY(-50%);width:2px;height:160px;background:rgba(255,255,255,.15);z-index:2}\n.mp-sq-bar i{position:absolute;left:0;top:0;width:100%;background:var(--mlc-moon,#BCD0E6);box-shadow:0 0 10px var(--mlc-moon,#BCD0E6)}\n.mp-sq-stamp{position:absolute;will-change:opacity;right:clamp(18px,4vw,64px);bottom:clamp(24px,7vh,80px);z-index:2;display:grid;grid-template-columns:auto auto;border:1px solid rgba(255,255,255,.55);font:400 10px/1.3 var(--mp-mono);letter-spacing:.08em;text-transform:uppercase;color:rgba(255,255,255,.85);background:rgba(10,20,35,.25);opacity:0}\n.mp-sq-stamp span{padding:5px 9px;border-top:1px solid rgba(255,255,255,.35)}\n.mp-sq-stamp span:nth-child(-n+2){border-top:0}\n.mp-sq-stamp span:nth-child(even){border-left:1px solid rgba(255,255,255,.35)}\n.mp-sq-load{position:absolute;left:0;right:0;top:0;height:2px;z-index:4;transition:opacity .6s}\n.mp-sq-load i{display:block;height:100%;width:0;background:var(--mlc-moon,#BCD0E6);box-shadow:0 0 8px var(--mlc-moon,#BCD0E6);transition:width .3s}\n.mp-sq-load.done{opacity:0}\n@media (max-width:640px){\n  .mp-sq{height:420vh}\n  .mp-sq-intro{top:auto;bottom:calc(env(safe-area-inset-bottom) + 84px);translate:none}\n  body:has(.mlg-btn) .mp-sq-intro{bottom:calc(env(safe-area-inset-bottom) + 118px)} /* тест-сайт: над кнопкой мини-игры */\n  .mp-sq-intro h1{font-size:clamp(28px,8.6vw,40px);margin-bottom:16px}\n  .mp-sq-intro p{font-size:15px;margin-bottom:22px}\n  .mp-sq-hint{margin-top:22px}\n  .mp-sq-intro::before{content:\"\";position:absolute;left:0;right:0;top:-60px;bottom:-40px;z-index:-1;background:linear-gradient(transparent,rgba(12,30,56,.85) 35%)}\n  .mp-sq-steps{right:18px;max-width:none;bottom:calc(env(safe-area-inset-bottom) + 78px)}.mp-sq-stepsbg{height:420px}.mp-sq-stamp,.mp-sq-bar{display:none}\n}\n@media (prefers-reduced-motion:reduce){.mp-sq-hint{animation:none}}\n/* голограмма «на холодную»: пока модель грузится — силуэт чертежа собирается снизу вверх, по нему бежит луч, мерцает; в подписи — «сборка…» */\n.mp-holo-ph::after{content:\"\";position:absolute;left:0;right:0;height:22%;top:100%;background:linear-gradient(transparent,#fff 50%,transparent);opacity:0}\n.mp-holo.on:not(.live) .mp-holo-ph{animation:mpPhBuild .9s cubic-bezier(.2,.7,.2,1) both,mpPhFlick 2.4s .9s ease-in-out infinite}\n.mp-holo.on:not(.live) .mp-holo-ph::after{animation:mpPhRay 1.6s .2s linear infinite}\n.mp-holo.on:not(.live) .mp-holo-tag span::after{content:\" · сборка 3D\";animation:mpPhDots 1.2s steps(2) infinite}\n@keyframes mpPhBuild{from{clip-path:inset(100% 0 0 0);opacity:.3}to{clip-path:inset(0 0 0 0);opacity:.9}}\n@keyframes mpPhFlick{0%,100%{opacity:.9}50%{opacity:.62}53%{opacity:.85}56%{opacity:.6}}\n@keyframes mpPhRay{0%{top:100%;opacity:0}12%{opacity:.85}88%{opacity:.85}100%{top:-22%;opacity:0}}\n@keyframes mpPhDots{50%{opacity:.35}}\n@media (prefers-reduced-motion:reduce){.mp-holo.on:not(.live) .mp-holo-ph,.mp-holo.on:not(.live) .mp-holo-ph::after,.mp-holo.on:not(.live) .mp-holo-tag span::after{animation:none}}\n/* смена без наложения: прежняя модель исчезает сразу (не гаснет полсекунды поверх нового силуэта),\n   силуэт уходит за .15 с, и только потом проявляется крутящаяся модель */\n.mp-holo-box model-viewer{transition:none}\n.mp-holo.live model-viewer{transition:opacity .4s .15s}\n.mp-holo.live .mp-holo-ph{transition:opacity .15s}\n\n/* ===== свой поиск по каталогу (search.js) — все цвета из палитры темы ===== */\n.ml-sr{position:fixed;inset:0;z-index:100500;font-family:var(--ml-font);color:var(--ml-ink,var(--mlc-graphite,#2F3438))}\n.ml-sr[hidden]{display:none}\nhtml.ml-sr-on{overflow:hidden}\n.ml-sr-bg{position:absolute;inset:0;background:color-mix(in srgb,var(--ml-d,var(--mlc-graphite,#2F3438)) 55%,transparent);-webkit-backdrop-filter:blur(8px);backdrop-filter:blur(8px);opacity:0;transition:opacity .22s}\n.ml-sr-pan{position:absolute;left:50%;top:0;width:min(1180px,100%);max-height:100%;transform:translate(-50%,-14px);opacity:0;transition:transform .26s cubic-bezier(.22,.61,.36,1),opacity .22s;\n  display:flex;flex-direction:column;background:var(--ml-l,var(--mlc-light,#F4F5F6));border-radius:0 0 26px 26px;box-shadow:0 40px 90px -30px rgba(0,0,0,.55);overflow:hidden}\n.ml-sr.on .ml-sr-bg{opacity:1}.ml-sr.on .ml-sr-pan{transform:translate(-50%,0);opacity:1}\n.ml-sr-top{display:flex;align-items:center;gap:10px;padding:18px 22px 14px;border-bottom:1px solid var(--ml-line,color-mix(in srgb,var(--mlc-graphite,#2F3438) 16%,transparent))}\n.ml-sr-in{flex:1;display:flex;align-items:center;gap:10px;height:54px;padding:0 10px 0 18px;border-radius:16px;background:color-mix(in srgb,var(--ml-l) 60%,#fff);border:1px solid var(--ml-line);transition:border-color .2s,box-shadow .2s;cursor:text}\nhtml[data-tod=\"night\"] .ml-sr-in{background:color-mix(in srgb,var(--ml-l) 80%,#000)}\n.ml-sr-in:focus-within{border-color:var(--ml-amber);box-shadow:0 0 0 4px color-mix(in srgb,var(--ml-amber) 18%,transparent)}\n.ml-sr-in svg{width:22px;height:22px;flex:none;color:var(--ml-amber)}\n.ml-sr-in input{flex:1;min-width:0;height:100%;border:0;background:none;outline:0;font:400 18px/1 var(--ml-font);color:var(--ml-ink);caret-color:var(--ml-amber);padding:0;margin:0;-webkit-appearance:none;appearance:none}\n.ml-sr-in input::-webkit-search-cancel-button{display:none}\n.ml-sr-in input::placeholder{color:var(--ml-mut,color-mix(in srgb,var(--mlc-graphite,#2F3438) 60%,var(--mlc-light,#F4F5F6)));opacity:1}\n.ml-sr-clr,.ml-sr-x{flex:none;display:flex;align-items:center;justify-content:center;border:0;background:none;color:var(--ml-mut);cursor:pointer;border-radius:50%;padding:0;margin:0;transition:background .2s,color .2s}\n.ml-sr-clr{width:34px;height:34px}.ml-sr-x{width:46px;height:46px}\n.ml-sr-clr[hidden]{display:none}\n.ml-sr-clr svg{width:16px;height:16px}.ml-sr-x svg{width:22px;height:22px}\n.ml-sr-clr:hover,.ml-sr-x:hover{color:var(--ml-ink);background:color-mix(in srgb,var(--ml-amber) 14%,transparent)}\n.ml-sr-body{overflow:auto;padding:16px 22px 26px;overscroll-behavior:contain;min-height:180px}\n.ml-sr-h{font:600 11px/1 var(--ml-font);letter-spacing:.14em;text-transform:uppercase;color:var(--ml-mut);margin:10px 0 10px}\n.ml-sr-h:not(:first-child){margin-top:22px}\n.ml-sr-chips{display:flex;flex-wrap:wrap;gap:8px}\n.ml-sr-chip{height:36px;padding:0 16px;border-radius:30px;border:1px solid var(--ml-line);background:transparent;color:var(--ml-ink);font:500 14px/1 var(--ml-font);cursor:pointer;margin:0;transition:border-color .2s,background .2s,color .2s}\n.ml-sr-chip:hover{border-color:var(--ml-amber);background:color-mix(in srgb,var(--ml-amber) 10%,transparent)}\n.ml-sr-rec::before{content:\"↺ \";color:var(--ml-mut)}\n.ml-sr-parts{display:flex;flex-wrap:wrap;gap:8px;margin-bottom:14px}\n.ml-sr-parts a,.ml-sr-parts button{display:inline-flex;align-items:center;gap:8px;height:40px;padding:0 14px;border-radius:12px;border:1px solid var(--ml-line);background:color-mix(in srgb,var(--ml-amber) 6%,transparent);color:var(--ml-ink);font:600 14px/1 var(--ml-font);text-decoration:none;cursor:pointer;margin:0;transition:border-color .2s,background .2s}\n.ml-sr-parts a:hover,.ml-sr-parts button:hover,.ml-sr-parts button.on{border-color:var(--ml-amber);background:color-mix(in srgb,var(--ml-amber) 16%,transparent)}\n.ml-sr-parts i{font:500 10px/1 var(--ml-font);font-style:normal;letter-spacing:.1em;text-transform:uppercase;color:var(--ml-amber)}\n.ml-sr-parts small{font-weight:400;color:var(--ml-mut);font-size:12px}\n.ml-sr-fix{font-size:14px;color:var(--ml-mut);margin:0 0 12px}.ml-sr-fix b{color:var(--ml-ink)}\n.ml-sr-bar{display:flex;align-items:center;gap:14px;flex-wrap:wrap;margin:4px 0 14px}\n.ml-sr-bar>b{font:600 15px/1 var(--ml-font)}\n.ml-sr-fb{display:flex;gap:6px;flex-wrap:wrap}\n.ml-sr-fb button{height:30px;padding:0 12px;border-radius:30px;border:1px solid var(--ml-line);background:transparent;color:var(--ml-ink);font:500 13px/1 var(--ml-font);cursor:pointer;margin:0}\n.ml-sr-fb button small{color:var(--ml-mut)}\n.ml-sr-fb button.on{background:var(--ml-d);border-color:var(--ml-d);color:var(--ml-l)}\n.ml-sr-fb button.on small{color:inherit;opacity:.7}\nhtml[data-tod=\"night\"] .ml-sr-fb button.on{background:var(--ml-amber);border-color:var(--ml-amber);color:#16181B}\n.ml-sr-grid{grid-template-columns:repeat(4,minmax(0,1fr))}\n.ml-sr-more{display:block;margin:20px auto 0;height:46px;padding:0 28px;border-radius:30px;border:1px solid var(--ml-amber);background:transparent;color:var(--ml-ink);font:600 14px/1 var(--ml-font);cursor:pointer}\n.ml-sr-more:hover{background:color-mix(in srgb,var(--ml-amber) 14%,transparent)}\n.ml-sr-msg{display:flex;align-items:center;justify-content:center;gap:12px;padding:50px 0;color:var(--ml-mut);font-size:15px}\n.ml-sr-msg a{color:var(--ml-amber)}\n.ml-sr-spin{width:18px;height:18px;border-radius:50%;border:2px solid color-mix(in srgb,var(--ml-amber) 30%,transparent);border-top-color:var(--ml-amber);animation:mlSrSpin .8s linear infinite}\n@keyframes mlSrSpin{to{transform:rotate(360deg)}}\n.ml-sr-empty{display:flex;flex-direction:column;align-items:center;gap:10px;text-align:center;padding:36px 0 20px}\n.ml-sr-empty b{font:600 18px/1.2 var(--ml-font)}.ml-sr-empty span{color:var(--ml-mut);max-width:44ch}\n.ml-sr-wa{display:inline-flex;align-items:center;gap:8px;height:44px;padding:0 22px;border-radius:30px;background:var(--ml-d);color:var(--ml-l)!important;text-decoration:none;font:600 14px/1 var(--ml-font);margin-top:6px}\nhtml[data-tod=\"night\"] .ml-sr-wa{background:var(--ml-amber);color:#16181B!important}\n.ml-sr-wa svg{width:18px;height:18px}\n.ml-sr .mk-pop{z-index:5}\n@media (max-width:900px){.ml-sr-grid{grid-template-columns:repeat(3,minmax(0,1fr))}}\n@media (max-width:640px){\n  .ml-sr-pan{border-radius:0;height:100%}\n  .ml-sr-top{padding:12px 12px 10px;gap:6px}.ml-sr-in{height:48px;padding-left:14px}.ml-sr-in input{font-size:16px}\n  .ml-sr-body{padding:12px 12px 24px}\n  .ml-sr-grid{grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}\n}\n/* ---------- корзина Тильды (T706) в фирменном стиле: светлая панель, графит, янтарь, Avenir */\n.t706 :is(.t-name,.t-descr,.t-text,.t-title,.t-input-title,.t-input,.t-submit,.t-btn,input,textarea,select,label,button){font-family:var(--ml-font)!important}\n.t706__sidebar{background:rgba(18,20,23,.55)!important;-webkit-backdrop-filter:blur(6px);backdrop-filter:blur(6px)}\n.t706__sidebar-content{background:var(--mlc-light,#F4F5F6)!important;color:var(--mlc-graphite,#2F3438);width:min(460px,100%)!important;max-width:100%!important;border-radius:26px 0 0 26px;box-shadow:-40px 0 100px -30px rgba(0,0,0,.55);padding:26px 28px 24px!important;box-sizing:border-box}\n.t706__sidebar-top{display:flex!important;align-items:center;justify-content:space-between;border-bottom:1px solid color-mix(in srgb,var(--mlc-graphite,#2F3438) 12%,transparent)!important;padding:0 0 20px!important;margin:0 0 4px!important}\n.t706__sidebar-heading{font:300 20px/1.2 var(--ml-font)!important;letter-spacing:.16em;text-transform:uppercase;color:var(--mlc-graphite,#2F3438)!important;display:flex;align-items:center;gap:12px}\n.t706__sidebar-heading::before{content:\"\";width:22px;height:22px;flex:none;background:var(--ml-star) center/contain no-repeat}\n.t706__sidebar-close{position:static!important}\n.t706__sidebar-close-btn{width:42px!important;height:42px!important;border-radius:50%!important;border:1px solid color-mix(in srgb,var(--mlc-graphite,#2F3438) 16%,transparent)!important;background:#fff!important;display:flex!important;align-items:center;justify-content:center;padding:0!important;cursor:pointer;transition:border-color .2s,box-shadow .2s}\n.t706__sidebar-close-btn:hover{border-color:var(--ml-amber)!important;box-shadow:0 0 18px -4px var(--ml-amber)}\n.t706__sidebar-close-icon{width:14px!important;height:14px!important}\n.t706__sidebar-close-icon :is(rect,path){fill:var(--mlc-graphite,#2F3438)!important;stroke:var(--mlc-graphite,#2F3438)!important}\n.t706__product{border-bottom:1px solid color-mix(in srgb,var(--mlc-graphite,#2F3438) 10%,transparent)!important;padding:16px 0!important;align-items:center!important}\n.t706__product-imgdiv{border-radius:12px!important;background-color:#fff!important;box-shadow:inset 0 0 0 1px color-mix(in srgb,var(--mlc-graphite,#2F3438) 8%,transparent)}\n.t706__product-title,.t706__product-title a{color:var(--mlc-graphite,#2F3438)!important;font-size:14px!important;line-height:1.4!important;font-weight:400!important}\n.t706__product-title__option{color:color-mix(in srgb,var(--mlc-graphite,#2F3438) 60%,var(--mlc-light,#F4F5F6))!important;font-size:11px!important;letter-spacing:.06em;margin-top:4px}\n.t706__product-plusminus{white-space:nowrap}\n.t706__product-plusminus :is(.t706__product-minus,.t706__product-plus){display:inline-flex!important;align-items:center;justify-content:center;width:26px;height:26px;border-radius:50%;border:1px solid color-mix(in srgb,var(--mlc-graphite,#2F3438) 18%,transparent);background:#fff;opacity:1!important;transition:border-color .2s}\n.t706__product-plusminus :is(.t706__product-minus,.t706__product-plus):hover{border-color:var(--ml-amber)}\n.t706__product-plusminus img{width:10px!important;height:10px!important;opacity:.7}\n.t706__product-quantity{color:var(--mlc-graphite,#2F3438)!important;font-size:14px!important;margin:0 8px!important;min-width:14px;text-align:center}\n.t706__product-amount{color:var(--mlc-graphite,#2F3438)!important;font-weight:600!important;font-size:14px!important;white-space:nowrap}\n.t706__product-del{opacity:.45!important;transition:opacity .2s}\n.t706__product-del:hover{opacity:1!important}\n.t706__cartwin-totalamount-wrap{border-top:0!important;padding:20px 0 6px!important;color:var(--mlc-graphite,#2F3438)!important}\n.t706__sidebar-totalamount-label{color:color-mix(in srgb,var(--mlc-graphite,#2F3438) 60%,var(--mlc-light,#F4F5F6))!important;font-size:12px!important;letter-spacing:.2em;text-transform:uppercase}\n.t706__sidebar-totalamount{font:300 26px/1 var(--ml-font)!important;color:var(--mlc-graphite,#2F3438)!important;letter-spacing:.01em}\n.t706__sidebar-bottom{padding-top:10px!important}\n.t706 :is(.t706__sidebar-continue,.t-submit){width:100%!important;height:56px!important;border-radius:30px!important;background:var(--mlc-graphite,#2F3438)!important;color:#F3F4F5!important;border:0!important;font:600 13px/1 var(--ml-font)!important;letter-spacing:.1em!important;text-transform:uppercase;box-shadow:none!important;transition:box-shadow .25s,transform .15s!important}\n.t706 :is(.t706__sidebar-continue,.t-submit):hover{box-shadow:0 0 30px -6px var(--ml-amber)!important;transform:translateY(-1px)}\n.t706 :is(.t706__sidebar-continue,.t-submit) *{color:inherit!important;font:inherit!important;letter-spacing:inherit!important}\n/* окно оформления заявки */\n.t706__cartwin{background:rgba(18,20,23,.72)!important;-webkit-backdrop-filter:blur(8px);backdrop-filter:blur(8px)}\n.t706__cartwin-content{background:var(--mlc-light,#F4F5F6)!important;border-radius:26px!important;box-shadow:0 40px 120px -30px rgba(0,0,0,.6);padding:34px 36px!important;color:var(--mlc-graphite,#2F3438)}\n.t706__cartwin-heading{font:300 22px/1.25 var(--ml-font)!important;letter-spacing:.14em;text-transform:uppercase;color:var(--mlc-graphite,#2F3438)!important}\n.t706__cartwin-top,.t706__cartwin-products,.t706__cartwin-bottom{border-color:color-mix(in srgb,var(--mlc-graphite,#2F3438) 12%,transparent)!important}\n.t706__cartwin .t-input-title{color:color-mix(in srgb,var(--mlc-graphite,#2F3438) 60%,var(--mlc-light,#F4F5F6))!important;font-size:12px!important;letter-spacing:.12em;text-transform:uppercase}\n.t706__cartwin :is(.t-input,input[type=text],input[type=tel],input[type=email],textarea){border:1px solid color-mix(in srgb,var(--mlc-graphite,#2F3438) 16%,transparent)!important;background:#fff!important;border-radius:14px!important;color:var(--mlc-graphite,#2F3438)!important;font-size:15px!important}\n.t706__cartwin :is(.t-input,input,textarea):focus{border-color:var(--ml-amber)!important;outline:none!important}\n.t706__cartwin .t-checkbox__indicator{border-color:color-mix(in srgb,var(--mlc-graphite,#2F3438) 35%,transparent)!important;border-radius:6px}\n.t706__close,.t706__cartwin-close{opacity:.75}\n@media (max-width:640px){\n  .t706__sidebar-content{border-radius:0!important;padding:18px 16px!important}\n  .t706__cartwin-content{border-radius:20px!important;padding:24px 18px!important}\n}\n/* строка товара: название шире, «− 1 +» своими знаками, без двойной линии */\n.t706__sidebar-content{width:min(500px,100%)!important}\n.t706__product{display:flex!important;gap:12px}\n.t706__product-thumb{flex:none!important;padding:0!important}\n.t706__product-title{flex:1 1 auto!important;min-width:0!important;width:auto!important;padding:0!important}\n.t706__product-plusminus,.t706__product-amount,.t706__product-del{flex:none!important;width:auto!important;padding:0!important}\n.t706__product-plusminus img{display:none!important}\n.t706__product-plusminus :is(.t706__product-minus,.t706__product-plus)::before{font:400 16px/1 var(--ml-font);color:var(--mlc-graphite,#2F3438)}\n.t706__product-minus::before{content:\"−\"}\n.t706__product-plus::before{content:\"+\"}\n.t706__product:last-child{border-bottom:0!important}\n.t706__sidebar-products{border-bottom:1px solid color-mix(in srgb,var(--mlc-graphite,#2F3438) 12%,transparent)!important}\n.t706__sidebar-products{padding:4px 0 0!important;margin:0!important}\n.t706__sidebar-products .t706__product{padding:18px 0!important;margin:0!important;height:auto!important}\n/* поля формы везде в корзине (форма Тильды бывает прямо в боковой панели, не только в окне) */\n.t706 .t-input-title{color:color-mix(in srgb,var(--mlc-graphite,#2F3438) 60%,var(--mlc-light,#F4F5F6))!important;font-size:12px!important;letter-spacing:.12em;text-transform:uppercase}\n.t706 :is(.t-input,input[type=text],input[type=tel],input[type=email],input[type=number],textarea,select){border:1px solid color-mix(in srgb,var(--mlc-graphite,#2F3438) 16%,transparent)!important;background:#fff!important;border-radius:14px!important;color:var(--mlc-graphite,#2F3438)!important;-webkit-text-fill-color:var(--mlc-graphite,#2F3438)!important;caret-color:var(--mlc-graphite,#2F3438);font-size:15px!important}\n.t706 :is(.t-input,input,textarea)::placeholder{color:#9A9DA1!important;-webkit-text-fill-color:#9A9DA1!important;opacity:1}\n.t706 :is(.t-input,input,textarea,select):focus{border-color:var(--mlc-moon-day,#7895B5)!important;outline:none!important;box-shadow:0 0 0 3px color-mix(in srgb,var(--mlc-moon-day,#7895B5) 18%,transparent)!important}\n.t706 :is(.t-checkbox__control,.t-radio__control,.t-text,.t-descr,label){color:var(--mlc-graphite,#2F3438)!important}\n/* ---------- НОЧЬ: корзина тёмная, как карточки */\nhtml[data-tod=\"night\"] .t706__sidebar-content,html[data-tod=\"night\"] .t706__cartwin-content{background:linear-gradient(180deg,color-mix(in srgb,var(--mlc-moon,#BCD0E6) 5%,var(--mlc-night,#25292D)),var(--mlc-night,#25292D))!important;color:#F3F4F5;box-shadow:inset 0 0 0 1px color-mix(in srgb,var(--mlc-moon,#BCD0E6) 28%,transparent),-40px 0 100px -30px rgba(0,0,0,.7)!important}\nhtml[data-tod=\"night\"] .t706 :is(.t706__sidebar-heading,.t706__cartwin-heading,.t706__product-title,.t706__product-title a,.t706__product-quantity,.t706__product-amount,.t706__sidebar-totalamount,.t706__cartwin-totalamount-wrap,.t706__cartwin-totalamount,.t-text,.t-descr,label,.t-checkbox__control,.t-radio__control){color:#F3F4F5!important}\nhtml[data-tod=\"night\"] .t706 :is(.t706__product-title__option,.t706__sidebar-totalamount-label,.t-input-title){color:#9A9DA1!important}\nhtml[data-tod=\"night\"] .t706 :is(.t706__sidebar-top,.t706__product,.t706__sidebar-products,.t706__cartwin-top,.t706__cartwin-products,.t706__cartwin-bottom){border-color:rgba(255,255,255,.1)!important}\nhtml[data-tod=\"night\"] .t706__product-imgdiv{background-color:color-mix(in srgb,var(--mlc-moon-deep,#5F7896) 25%,#fff)!important;box-shadow:none}\nhtml[data-tod=\"night\"] .t706 :is(.t706__sidebar-close-btn,.t706__product-minus,.t706__product-plus){background:#353B41!important;border-color:rgba(255,255,255,.16)!important}\nhtml[data-tod=\"night\"] .t706 :is(.t706__product-minus,.t706__product-plus)::before{color:#F3F4F5}\nhtml[data-tod=\"night\"] .t706__sidebar-close-icon :is(rect,path){fill:#F3F4F5!important;stroke:#F3F4F5!important}\nhtml[data-tod=\"night\"] .t706__product-del{filter:invert(1)}\nhtml[data-tod=\"night\"] .t706 :is(.t-input,input[type=text],input[type=tel],input[type=email],input[type=number],textarea,select){background:color-mix(in srgb,var(--mlc-night,#25292D) 40%,var(--mlc-night-deep,#1C1F23))!important;border-color:rgba(255,255,255,.14)!important;color:#F3F4F5!important;-webkit-text-fill-color:#F3F4F5!important;caret-color:var(--mlc-moon,#BCD0E6)}\nhtml[data-tod=\"night\"] .t706 :is(.t-input,input,textarea)::placeholder{color:color-mix(in srgb,var(--mlc-graphite,#2F3438) 60%,var(--mlc-light,#F4F5F6))!important;-webkit-text-fill-color:color-mix(in srgb,var(--mlc-graphite,#2F3438) 60%,var(--mlc-light,#F4F5F6))!important}\nhtml[data-tod=\"night\"] .t706 :is(.t-input,input,textarea,select):focus{border-color:var(--mlc-moon,#BCD0E6)!important;box-shadow:0 0 0 3px color-mix(in srgb,var(--mlc-moon,#BCD0E6) 18%,transparent)!important}\nhtml[data-tod=\"night\"] .t706 .t-checkbox__indicator{border-color:rgba(255,255,255,.4)!important}\nhtml[data-tod=\"night\"] .t706 :is(.t706__sidebar-continue,.t-submit){background:var(--mlc-moon,#BCD0E6)!important;color:color-mix(in srgb,var(--mlc-night,#25292D) 40%,var(--mlc-night-deep,#1C1F23))!important}\nhtml[data-tod=\"night\"] .t706 :is(.t706__sidebar-continue,.t-submit):hover{box-shadow:0 0 30px -6px var(--mlc-moon,#BCD0E6)!important}\n/* ---------- страница оформления (t706__cartpage): фирменная, две карточки — форма и состав заказа */\n.t706__cartpage{background:#ECEEF0!important;color:var(--mlc-graphite,#2F3438)!important;font-family:var(--ml-font)!important}\n.t706__cartpage-top{background:color-mix(in srgb,var(--mlc-light,#F4F5F6) 85%,transparent)!important;-webkit-backdrop-filter:blur(10px);backdrop-filter:blur(10px);border-bottom:1px solid color-mix(in srgb,var(--mlc-graphite,#2F3438) 10%,transparent)!important;color:var(--mlc-graphite,#2F3438)!important}\n.t706__cartpage-heading{font:300 20px/1.2 var(--ml-font)!important;letter-spacing:.16em;text-transform:uppercase;color:var(--mlc-graphite,#2F3438)!important;display:flex;align-items:center;justify-content:center;gap:12px}\n.t706__cartpage-heading::before{content:\"\";width:20px;height:20px;flex:none;background:var(--ml-star) center/contain no-repeat}\n.t706__cartpage :is(.t706__cartpage-back,.t706__cartpage-close){width:42px;height:42px;border-radius:50%!important;border:1px solid color-mix(in srgb,var(--mlc-graphite,#2F3438) 16%,transparent)!important;background:#fff!important;display:inline-flex!important;align-items:center;justify-content:center;color:var(--mlc-graphite,#2F3438)!important}\n.t706__cartpage :is(.t706__cartpage-back,.t706__cartpage-close) :is(path,rect,line,polyline){stroke:currentColor!important}\n.t706__cartpage-content{color:var(--mlc-graphite,#2F3438)!important;padding-top:40px!important;padding-bottom:60px!important;gap:28px;align-items:flex-start!important}\n.t706__cartpage :is(.t706__cartpage-form,.t706__cartpage-info){background:#F7F8F9;border-radius:26px;box-shadow:inset 0 0 0 1px color-mix(in srgb,var(--mlc-graphite,#2F3438) 8%,transparent),0 30px 60px -40px color-mix(in srgb,var(--mlc-night-deep,#1C1F23) 35%,transparent);padding:30px 30px 26px!important;box-sizing:border-box;color:var(--mlc-graphite,#2F3438)!important}\n.t706__cartpage-form::before,.t706__cartpage-info::before{display:block;font:600 12px/1 var(--ml-font);letter-spacing:.2em;text-transform:uppercase;color:color-mix(in srgb,var(--mlc-graphite,#2F3438) 60%,var(--mlc-light,#F4F5F6));margin:0 0 22px}\n.t706__cartpage-form::before{content:\"Ваши контакты\"}\n.t706__cartpage-info::before{content:\"Состав заказа\"}\n.t706__cartpage :is(.t706__cartpage-form-wrapper,.t-form,.t-input-title,.t-text,.t-descr,label,.t706__product-title,.t706__product-title a,.t706__product-quantity,.t706__product-amount,.t706__product-amount *,[class*=totalamount]){color:var(--mlc-graphite,#2F3438)!important}\n.t706__cartpage .t-input-title{color:color-mix(in srgb,var(--mlc-graphite,#2F3438) 60%,var(--mlc-light,#F4F5F6))!important}\n.t706__cartpage .t706__product-title__option{color:color-mix(in srgb,var(--mlc-graphite,#2F3438) 60%,var(--mlc-light,#F4F5F6))!important}\n.t706__cartpage [class*=totalamount]{font-family:var(--ml-font)!important}\n.t706__cartpage :is(.t706__cartpage-totals,.t706__cartpage-info [class*=totalamount-wrap]){border-color:color-mix(in srgb,var(--mlc-graphite,#2F3438) 12%,transparent)!important}\n.t706__cartpage .t706__product{border-bottom:1px solid color-mix(in srgb,var(--mlc-graphite,#2F3438) 10%,transparent)!important}\n.t706__cartpage div.t-input{background:#fff!important;border:1px solid color-mix(in srgb,var(--mlc-graphite,#2F3438) 16%,transparent)!important;border-radius:14px!important}\n.t706__cartpage div.t-input input{border:0!important;background:transparent!important}\n.t706__cartpage .t-input-phonemask__select{color:var(--mlc-graphite,#2F3438)!important}\n.t706__cartpage .t-submit{margin-top:6px}\n@media (max-width:640px){.t706__cartpage-content{padding-top:20px!important}.t706__cartpage :is(.t706__cartpage-form,.t706__cartpage-info){padding:22px 18px!important;border-radius:20px}}\n/* ночь */\nhtml[data-tod=\"night\"] .t706__cartpage{background:var(--mlc-night-deep,#1C1F23)!important;color:#F3F4F5!important}\nhtml[data-tod=\"night\"] .t706__cartpage-top{background:rgba(28,31,35,.85)!important;border-color:rgba(255,255,255,.08)!important}\nhtml[data-tod=\"night\"] .t706__cartpage :is(.t706__cartpage-heading,.t706__cartpage-form-wrapper,.t-form,.t-text,.t-descr,label,.t706__product-title,.t706__product-title a,.t706__product-quantity,.t706__product-amount,.t706__product-amount *,[class*=totalamount],.t-input-phonemask__select){color:#F3F4F5!important}\nhtml[data-tod=\"night\"] .t706__cartpage :is(.t-input-title,.t706__product-title__option){color:#9A9DA1!important}\nhtml[data-tod=\"night\"] .t706__cartpage :is(.t706__cartpage-form,.t706__cartpage-info){background:linear-gradient(180deg,color-mix(in srgb,var(--mlc-moon,#BCD0E6) 5%,var(--mlc-night,#25292D)),var(--mlc-night,#25292D));box-shadow:inset 0 0 0 1px color-mix(in srgb,var(--mlc-moon,#BCD0E6) 28%,transparent),0 0 30px -14px color-mix(in srgb,var(--mlc-moon,#BCD0E6) 40%,transparent),0 30px 60px -40px rgba(0,0,0,.7)}\nhtml[data-tod=\"night\"] .t706__cartpage :is(.t706__cartpage-form,.t706__cartpage-info)::before{color:var(--mlc-moon,#BCD0E6)}\nhtml[data-tod=\"night\"] .t706__cartpage :is(.t706__cartpage-back,.t706__cartpage-close){background:color-mix(in srgb,var(--mlc-moon,#BCD0E6) 5%,var(--mlc-night,#25292D))!important;border-color:rgba(255,255,255,.16)!important;color:#F3F4F5!important}\nhtml[data-tod=\"night\"] .t706__cartpage .t706__product{border-color:rgba(255,255,255,.1)!important}\nhtml[data-tod=\"night\"] .t706__cartpage div.t-input{background:color-mix(in srgb,var(--mlc-night,#25292D) 40%,var(--mlc-night-deep,#1C1F23))!important;border-color:rgba(255,255,255,.14)!important}\n.t706__cartpage .t706__cartpage-totals{background:transparent!important;border-top:1px solid color-mix(in srgb,var(--mlc-graphite,#2F3438) 12%,transparent)!important;padding:18px 0 0!important;margin-top:6px!important}\n.t706__cartpage .t706__product-del{opacity:.55!important}\nhtml[data-tod=\"night\"] .t706__cartpage .t706__cartpage-totals{border-color:rgba(255,255,255,.1)!important}\n/* строки товара не зажимать по высоте (Тильда ставит 50px — длинное название и артикул вылезали) */\n.t706 .t706__product{height:auto!important;min-height:0!important;padding:16px 0!important;margin:0!important;gap:12px}\n.t706 .t706__product-title{display:flex;flex-direction:column;justify-content:center}\n/* итог: одна линия (у Тильды своя граница у строки «Итого») */\n.t706__cartpage .t706__cartpage-totals{border-top:0!important;padding:0!important;margin:0!important}\n.t706__cartpage .t706__cartwin-totalamount-wrap{padding:0!important}\n.t706__cartpage .t706__cartwin-totalamount-row{padding-top:18px!important;border-color:color-mix(in srgb,var(--mlc-graphite,#2F3438) 12%,transparent)!important}\nhtml[data-tod=\"night\"] .t706__cartpage .t706__cartwin-totalamount-row{border-color:rgba(255,255,255,.1)!important}\n.t706__cartpage .t706__product:last-child{border-bottom:0!important}\n/* ---------- геометрия главной: одна ширина у каталога, комнат и 3D (1440), ровные ряды кнопок */\n#ml-rooms .ml-wrap{max-width:1480px}\n.ml-3d{max-width:1440px}\n@media (min-width:1001px){#ml-rooms .lr{grid-template-columns:minmax(0,1fr) 340px}}\n/* подпись под комнатой — по краю кадра, а не на 14px левее */\n#ml-rooms .lr-note{padding:0 14px}\n@media (max-width:640px){#ml-rooms .lr-note{padding:0 10px}}\n/* комнаты и сценарии: ряды по 3, неполный последний ряд растягивается на всю ширину (3+2, 3+1) */\n#ml-rooms .lr-rooms,#ml-rooms .lr-scenes{display:grid;grid-template-columns:repeat(6,minmax(0,1fr));gap:4px}\n#ml-rooms .lr-scenes{gap:6px}\n#ml-rooms :is(.lr-rooms,.lr-scenes) > *{grid-column:span 2;text-align:center;min-width:0}\n#ml-rooms :is(.lr-rooms,.lr-scenes) > :nth-child(3n+1):nth-last-child(2),\n#ml-rooms :is(.lr-rooms,.lr-scenes) > :nth-child(3n+1):nth-last-child(2) + *{grid-column:span 3}\n#ml-rooms :is(.lr-rooms,.lr-scenes) > :nth-child(3n+1):last-child{grid-column:span 6}\n/* температура на телефоне: 5 кнопок в один ряд */\n@media (max-width:640px){\n  #ml-rooms .lr-k .lr-chips{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));width:100%;gap:5px}\n  #ml-rooms .lr-k .lr-chip{padding:8px 0;font-size:12px;text-align:center}\n}\n\n/* «Все разделы»: две доп. плитки, чтобы последний ряд был полным */\n.ml-hc-x{display:flex;flex-direction:column;text-decoration:none;border:0;text-align:left;font:inherit;color:var(--mlc-graphite,#2F3438);cursor:pointer;width:100%}\n.ml-hc-x .mk-img{position:relative;background:radial-gradient(75% 65% at 50% 38%,color-mix(in srgb,var(--mlc-moon,#BCD0E6) 20%,var(--mlc-night,#25292D)) 0%,var(--mlc-graphite,#2F3438) 62%,color-mix(in srgb,var(--mlc-night,#25292D) 90%,var(--mlc-graphite,#2F3438)) 100%)}\n.ml-hc-x .mk-img::after{content:\"\";position:absolute;inset:0;background:radial-gradient(40% 35% at 50% 30%,color-mix(in srgb,var(--ml-amber) 30%,transparent),transparent 70%);pointer-events:none}\n.ml-hc-br .ml-hc-logos{position:relative;z-index:1;display:grid;grid-template-columns:1fr 1fr;gap:8px;width:78%}\n.ml-hc-br .ml-hc-logos i{display:grid;place-items:center;aspect-ratio:2/1;border-radius:10px;background:var(--mlc-light,#F4F5F6)}\n.ml-hc-br .ml-hc-logos img{max-width:78%;max-height:56%;object-fit:contain;filter:grayscale(1)}\n.ml-hc-wa .mk-img svg{position:relative;z-index:1;width:30%;height:auto;color:var(--ml-amber);filter:drop-shadow(0 0 22px color-mix(in srgb,var(--ml-amber) 60%,transparent))}\n.ml-hc-x h3 i{font-style:normal;color:var(--mlc-moon-deep,#5F7896);margin-left:6px}\n@media (min-width:981px) and (max-width:1499px){.ml-hc-wa{display:none!important}}\n/* ПК: правая панель не выше кадра со шкалой — без пустоты под шкалой K; лишние светильники прокручиваются */\n@media (min-width:1001px){\n  #ml-rooms .lr-panel{height:0;min-height:100%;display:flex;flex-direction:column;gap:12px}\n  #ml-rooms .lr-list{flex:1 1 auto;min-height:0;overflow-y:auto;align-content:start;padding-right:4px;margin-right:-4px;scrollbar-width:thin;scrollbar-color:var(--night-line) transparent}\n}\n/* ---------- дневная тема: всё, что было графитовым всегда, светлеет в «Утро / День / Вечер» (ночь — как раньше) */\nhtml[data-tod]:not([data-tod=\"night\"]){--dd-bg:var(--ml-l);--dd-card:#fff;--dd-ink:var(--mlc-graphite,#2F3438);--dd-mut:color-mix(in srgb,var(--mlc-graphite,#2F3438) 60%,var(--mlc-light,#F4F5F6));--dd-line:color-mix(in srgb,var(--mlc-graphite,#2F3438) 14%,transparent);--dd-soft:color-mix(in srgb,var(--mlc-graphite,#2F3438) 5%,transparent)}\nhtml[data-tod=\"evening\"]{--dd-card:#FFFBF5}\n\n/* тёмные секции Тильды (var(--mlc-graphite,#2F3438)): каталог на главной, «Как рождается атмосфера», страницы категорий */\nhtml[data-tod]:not([data-tod=\"night\"]) .t-rec[data-bg-color=\"#201f1f\"]{background-color:var(--dd-bg)!important}\nhtml[data-tod]:not([data-tod=\"night\"]) .t-rec[data-bg-color=\"#201f1f\"] :is(.t-section__title,.t-section__descr,.t-title,.t-name,.t-descr,.t-text){color:var(--dd-ink)!important}\nhtml[data-tod]:not([data-tod=\"night\"]) .t-rec[data-bg-color=\"#201f1f\"] .t-section__descr :is(p,span,div){color:inherit!important}\nhtml[data-tod]:not([data-tod=\"night\"]) .t-rec[data-bg-color=\"#201f1f\"] .t-catalog__breadcrumbs:not(.ml-pp-on *) :is(span,div,li):last-child:not(:has(a)){color:var(--dd-ink)!important}\nhtml[data-tod]:not([data-tod=\"night\"]) .t-rec[data-bg-color=\"#201f1f\"] .t-catalog__breadcrumbs:not(.ml-pp-on *),\nhtml[data-tod]:not([data-tod=\"night\"]) .t-rec[data-bg-color=\"#201f1f\"] .t-catalog__breadcrumbs:not(.ml-pp-on *) *{color:var(--dd-mut)!important}\n\n/* каталог на главной: панель разделов, чипсы, плитки */\nhtml[data-tod]:not([data-tod=\"night\"]) .ml-cat{color:var(--dd-ink)}\nhtml[data-tod]:not([data-tod=\"night\"]) .ml-cat-panel{background:var(--dd-card);border-color:var(--dd-line);box-shadow:0 20px 50px -30px color-mix(in srgb,var(--mlc-graphite,#2F3438) 35%,transparent)}\nhtml[data-tod]:not([data-tod=\"night\"]) :is(.ml-cat-hd,.ml-cat-ttl){color:var(--dd-mut)}\nhtml[data-tod]:not([data-tod=\"night\"]) .ml-cat-row{color:var(--dd-ink)}\nhtml[data-tod]:not([data-tod=\"night\"]) .ml-cat-row small{color:var(--dd-mut)}\nhtml[data-tod]:not([data-tod=\"night\"]) .ml-cat-row svg{color:var(--dd-mut)}\nhtml[data-tod]:not([data-tod=\"night\"]) :is(.ml-cat-row:hover,.ml-cat-row.on,.ml-cat-list li.open .ml-cat-row){background:var(--dd-soft)}\nhtml[data-tod]:not([data-tod=\"night\"]) .ml-cat-help{color:var(--dd-mut)!important}\nhtml[data-tod]:not([data-tod=\"night\"]) .ml-chips button{border-color:color-mix(in srgb,var(--mlc-graphite,#2F3438) 20%,transparent);color:var(--dd-ink)}\nhtml[data-tod]:not([data-tod=\"night\"]) .ml-chips button:hover{border-color:var(--ml-amber)}\nhtml[data-tod]:not([data-tod=\"night\"]) .ml-chips button.on{background:var(--dd-ink);color:#F3F4F5;border-color:var(--dd-ink)}\nhtml[data-tod]:not([data-tod=\"night\"]) .ml-cat .ml-chips-ar{border-color:color-mix(in srgb,var(--mlc-graphite,#2F3438) 20%,transparent)!important;color:var(--dd-ink)!important;background:var(--dd-card)!important}\nhtml[data-tod]:not([data-tod=\"night\"]) .ml-cat-open{background:var(--dd-card);border-color:var(--dd-line);color:var(--dd-ink)}\nhtml[data-tod]:not([data-tod=\"night\"]) .ml-cat-x{background:var(--dd-soft);color:var(--dd-ink)}\nhtml[data-tod]:not([data-tod=\"night\"]) .ml-cat-acc .ml-sh-links a{color:var(--dd-ink)!important;border-color:var(--dd-line)}\nhtml[data-tod]:not([data-tod=\"night\"]) .ml-cat-acc .ml-sh-brands a{background:var(--dd-bg)}\nhtml[data-tod]:not([data-tod=\"night\"]) :is(.ml-hc,.mk-root){--mk-bg:var(--dd-bg);--mk-ink:var(--dd-ink);--mk-mut:var(--dd-mut);--mk-line:var(--dd-line);--mk-card:var(--dd-card)}\nhtml[data-tod]:not([data-tod=\"night\"]) .mk-card{box-shadow:0 1px 0 color-mix(in srgb,var(--mlc-graphite,#2F3438) 6%,transparent),0 18px 40px -28px color-mix(in srgb,var(--mlc-graphite,#2F3438) 40%,transparent)}\n\n/* страницы категорий и серий (.mk-*) */\nhtml[data-tod]:not([data-tod=\"night\"]) :is(.mk-hero h1,.mk-stats b,.mk-help b){color:var(--dd-ink)}\nhtml[data-tod]:not([data-tod=\"night\"]) .mk-col{background:var(--dd-card)}\nhtml[data-tod]:not([data-tod=\"night\"]) :is(.mk-col:hover,.mk-cats button:hover){border-color:color-mix(in srgb,var(--mlc-graphite,#2F3438) 35%,transparent)}\nhtml[data-tod]:not([data-tod=\"night\"]) .mk-cats button[aria-selected=\"true\"]{background:var(--dd-ink);color:#F3F4F5;border-color:var(--dd-ink)}\nhtml[data-tod]:not([data-tod=\"night\"]) .mc-more{border-color:color-mix(in srgb,var(--mlc-graphite,#2F3438) 25%,transparent)}\nhtml[data-tod]:not([data-tod=\"night\"]) .mc-hero-dots i:not(.on){background:color-mix(in srgb,var(--mlc-graphite,#2F3438) 22%,transparent)}\n\n/* живые комнаты: светлые панели, тёмный текст; сам кадр комнаты не трогаем */\nhtml[data-tod]:not([data-tod=\"night\"]) #ml-rooms{--night:var(--dd-bg);--night-2:var(--dd-card);--night-3:#E2E4E7;--night-line:color-mix(in srgb,var(--mlc-graphite,#2F3438) 18%,transparent);--night-ink:var(--dd-ink);--night-muted:var(--dd-mut);--muted:var(--dd-mut)}\nhtml[data-tod]:not([data-tod=\"night\"]) #ml-rooms .ml-hd h2{color:var(--dd-ink)}\nhtml[data-tod]:not([data-tod=\"night\"]) #ml-rooms .lr{background:color-mix(in srgb,var(--dd-bg) 80%,#C9CDD2);box-shadow:inset 0 0 0 1px var(--dd-line)}\nhtml[data-tod]:not([data-tod=\"night\"]) #ml-rooms :is(.lr-chip.on,.lr-rooms button.on){background:var(--dd-ink);color:#F3F4F5;border-color:var(--dd-ink)}\nhtml[data-tod]:not([data-tod=\"night\"]) #ml-rooms .lr-seg button.on{background:var(--dd-ink);color:#F3F4F5}\nhtml[data-tod]:not([data-tod=\"night\"]) #ml-rooms .lr-sw::after{background:#fff;box-shadow:0 1px 3px rgba(0,0,0,.25)}\nhtml[data-tod]:not([data-tod=\"night\"]) #ml-rooms .lr-sw:not([aria-checked=\"true\"]){background:#C9CDD2}\nhtml[data-tod]:not([data-tod=\"night\"]) #ml-rooms .lr-lt{box-shadow:0 1px 0 color-mix(in srgb,var(--mlc-graphite,#2F3438) 5%,transparent)}\nhtml[data-tod]:not([data-tod=\"night\"]) #ml-rooms .lr-tag{color:#C9CBCE}\nhtml[data-tod]:not([data-tod=\"night\"]) #ml-rooms .lr-tag b,html[data-tod]:not([data-tod=\"night\"]) #ml-rooms .lr-hs .tip{color:#F3F4F5}\nhtml[data-tod]:not([data-tod=\"night\"]) #ml-rooms .lr-loading{background:var(--mlc-graphite,#2F3438);color:#AAACAE}\nhtml[data-tod]:not([data-tod=\"night\"]) #ml-rooms .lr input[type=range]::-webkit-slider-thumb{border-color:var(--dd-ink)}\nhtml[data-tod]:not([data-tod=\"night\"]) #ml-rooms .ml-btn{background:var(--dd-ink);color:#F3F4F5}\n\n/* отдельная страница товара */\nhtml.ml-tproduct[data-tod]:not([data-tod=\"night\"]) body{background:var(--dd-bg)!important}\nhtml.ml-tproduct[data-tod]:not([data-tod=\"night\"]) .t-catalog__product-snippet > .t-container.ml-pp-on{background:var(--dd-card);box-shadow:0 40px 100px -40px color-mix(in srgb,var(--mlc-graphite,#2F3438) 35%,transparent)}\nhtml[data-tod]:not([data-tod=\"night\"]) .ml-tp-bar{background:color-mix(in srgb,var(--dd-bg) 88%,transparent);border-bottom-color:var(--dd-line)}\nhtml[data-tod]:not([data-tod=\"night\"]) .ml-tp-bar :is(a,button){color:var(--dd-ink)}\nhtml[data-tod]:not([data-tod=\"night\"]) .ml-tp-bar :is(a,button):hover{color:var(--mlc-moon-deep,#5F7896)}\nhtml[data-tod]:not([data-tod=\"night\"]) .ml-tp-logo{--hb:var(--mlc-graphite,#2F3438);--hs:color-mix(in srgb,var(--mlc-graphite,#2F3438) 62%,transparent);--h1:var(--mlc-moon-day,#7895B5);--h2:color-mix(in srgb,var(--mlc-moon-day,#7895B5) 50%,transparent);filter:none}\nhtml[data-tod]:not([data-tod=\"night\"]) .ml-tp-logo:hover{filter:drop-shadow(0 0 6px color-mix(in srgb,var(--mlc-moon-deep,#5F7896) 35%,transparent))}\n/* НОЧЬ: тёмные карточки товаров (принято 23.11 по пробе preview.css) — все .mk-card и окна .mk-pop-card: главная, категории, бренды, серии/Kranz */\nhtml[data-tod=\"night\"] .mk-card{background:linear-gradient(180deg,#373D44,#31363C);color:#F3F4F5;box-shadow:inset 0 0 0 1px color-mix(in srgb,var(--ml-amber) 55%,transparent),0 0 30px -14px color-mix(in srgb,var(--ml-amber) 60%,transparent),0 20px 40px -24px rgba(0,0,0,.6)}\nhtml[data-tod=\"night\"] .mk-card:is(:hover,:focus-visible){box-shadow:inset 0 0 0 1.5px var(--ml-amber),0 0 36px -10px var(--ml-amber),0 18px 40px -18px rgba(0,0,0,.6)}\nhtml[data-tod=\"night\"] .mk-card:not(.ml-hc-x) .mk-img{background:radial-gradient(64% 58% at 50% 44%,color-mix(in srgb,var(--mlc-moon,#BCD0E6) 10%,var(--mlc-light,#F4F5F6)) 0%,color-mix(in srgb,var(--mlc-moon-deep,#5F7896) 25%,#fff) 55%,color-mix(in srgb,var(--mlc-moon-deep,#5F7896) 40%,var(--mlc-light,#F4F5F6)) 100%)}\nhtml[data-tod=\"night\"] .mk-card:not(.ml-hc-x) .mk-img img{mix-blend-mode:multiply;filter:drop-shadow(0 12px 12px color-mix(in srgb,var(--mlc-night-deep,#1C1F23) 25%,transparent))}\nhtml[data-tod=\"night\"] .mk-card.mk-na .mk-img img{opacity:.35;filter:grayscale(1)}\nhtml[data-tod=\"night\"] .mk-card :is(h3,.mk-price){color:#F3F4F5}\nhtml[data-tod=\"night\"] .mk-card .mk-sku{color:#9A9DA1}\nhtml[data-tod=\"night\"] .mk-card .mc-brand{color:var(--ml-amber)}\nhtml[data-tod=\"night\"] .mk-card .mk-price small{color:#AAACAE}\nhtml[data-tod=\"night\"] .mk-card .mc-noimg{color:#7D756B}\nhtml[data-tod=\"night\"] .mk-card .mk-add{background:var(--ml-amber);color:var(--mlc-graphite,#2F3438)}\nhtml[data-tod=\"night\"] .mk-card .mk-add:hover{box-shadow:0 0 22px -4px var(--ml-amber)}\nhtml[data-tod=\"night\"] .ml-hc-x h3 i{color:var(--ml-amber)}\nhtml[data-tod=\"night\"] .mk-card .mk-dots i{box-shadow:0 0 0 1px rgba(255,255,255,.22)}\n\n/* окно товара */\nhtml[data-tod=\"night\"] .mk-pop-card{background:linear-gradient(180deg,color-mix(in srgb,var(--mlc-moon,#BCD0E6) 5%,var(--mlc-graphite,#2F3438)),var(--mlc-graphite,#2F3438));color:#F3F4F5;box-shadow:inset 0 0 0 1px color-mix(in srgb,var(--ml-amber) 45%,transparent),0 40px 120px -30px rgba(0,0,0,.7)}\nhtml[data-tod=\"night\"] .mk-pop-card .mk-pop-img{background:radial-gradient(60% 55% at 50% 42%,color-mix(in srgb,var(--mlc-moon,#BCD0E6) 10%,var(--mlc-light,#F4F5F6)) 0%,color-mix(in srgb,var(--mlc-moon-deep,#5F7896) 25%,#fff) 50%,color-mix(in srgb,var(--mlc-moon-deep,#5F7896) 40%,var(--mlc-light,#F4F5F6)) 100%)}\nhtml[data-tod=\"night\"] .mk-pop-card .mk-pop-img img{mix-blend-mode:multiply}\nhtml[data-tod=\"night\"] .mk-pop-card :is(h2,.mk-pop-price,.mk-specs dd,.mk-pop-col b){color:#F3F4F5}\nhtml[data-tod=\"night\"] .mk-pop-card :is(.mk-specs dt,.mk-pop-price small,.mk-pop-info .mk-eye span){color:#9A9DA1}\nhtml[data-tod=\"night\"] .mk-pop-card .mk-pop-info .mk-eye span{border-left-color:rgba(255,255,255,.16)}\nhtml[data-tod=\"night\"] .mk-pop-card .mk-specs div{border-bottom-color:rgba(255,255,255,.09)}\nhtml[data-tod=\"night\"] .mk-pop-card .mc-descr{color:#B9BBBE}\nhtml[data-tod=\"night\"] .mk-pop-card .mk-add{background:var(--ml-amber);color:var(--mlc-graphite,#2F3438)}\nhtml[data-tod=\"night\"] .mk-pop-card .mk-wa{color:#F3F4F5;border-color:rgba(255,255,255,.2)}\nhtml[data-tod=\"night\"] .mk-pop-card .mk-wa:hover{border-color:var(--ml-amber);color:#F3F4F5}\nhtml[data-tod=\"night\"] .mk-pop-card .mk-x{background:rgba(255,255,255,.06);border-color:rgba(255,255,255,.18);color:#F3F4F5}\nhtml[data-tod=\"night\"] .mk-pop-card .mc-thumbs button{background:color-mix(in srgb,var(--mlc-moon-deep,#5F7896) 25%,#fff);border-color:rgba(255,255,255,.12)}\n\n/* страница товара /tproduct/ и окно каталога Тильды (.ml-pp-on) */\nhtml[data-tod=\"night\"].ml-tproduct body{background:var(--mlc-night,#25292D)!important}\nhtml[data-tod=\"night\"] .t-catalog__product-snippet > .t-container.ml-pp-on,\nhtml[data-tod=\"night\"] .t-popup:has(.ml-pp-on) .t-popup__container{background:linear-gradient(180deg,color-mix(in srgb,var(--mlc-moon,#BCD0E6) 5%,var(--mlc-graphite,#2F3438)),var(--mlc-graphite,#2F3438))!important;box-shadow:inset 0 0 0 1px color-mix(in srgb,var(--ml-amber) 45%,transparent),0 40px 120px -30px rgba(0,0,0,.7)!important}\nhtml[data-tod=\"night\"] .ml-pp-on .t-catalog__prod-popup__col-left{background:radial-gradient(60% 55% at 50% 42%,color-mix(in srgb,var(--mlc-moon,#BCD0E6) 10%,var(--mlc-light,#F4F5F6)) 0%,color-mix(in srgb,var(--mlc-moon-deep,#5F7896) 25%,#fff) 50%,color-mix(in srgb,var(--mlc-moon-deep,#5F7896) 40%,var(--mlc-light,#F4F5F6)) 100%)}\nhtml[data-tod=\"night\"] .t-rec .ml-pp-on .t-catalog__breadcrumbs,html[data-tod=\"night\"] .t-rec .ml-pp-on .t-catalog__breadcrumbs :is(span,div,li,a){color:#9A9DA1!important}\nhtml[data-tod=\"night\"] .t-rec .ml-pp-on .t-catalog__breadcrumbs .t-catalog__breadcrumbs-item_active *{color:#F3F4F5!important}\nhtml[data-tod=\"night\"] .ml-pp-eye b{color:var(--ml-amber)}\nhtml[data-tod=\"night\"] .ml-pp-eye span{color:#9A9DA1;border-left-color:rgba(255,255,255,.16)}\nhtml[data-tod=\"night\"] .ml-pp-on .t-catalog__prod-popup__name{color:#F3F4F5!important}\nhtml[data-tod=\"night\"] .ml-pp-on .t-catalog__prod-popup__price-wrapper{border-top-color:rgba(255,255,255,.1)}\nhtml[data-tod=\"night\"] .ml-pp-on .t-catalog__prod-popup__price .t-catalog__prod-popup__price-value{color:#F3F4F5!important}\nhtml[data-tod=\"night\"] .ml-pp-on .t-catalog__prod-popup__price .ml-cur{color:#9A9DA1!important}\nhtml[data-tod=\"night\"] .ml-pp-on .t-catalog__prod-popup__price_old .t-catalog__prod-popup__price-value{color:color-mix(in srgb,var(--mlc-graphite,#2F3438) 60%,var(--mlc-light,#F4F5F6))!important}\nhtml[data-tod=\"night\"] .ml-pp-on .t-catalog__prod-popup__btn-wrapper .t-btn:not(#ml_x){background:var(--ml-amber)!important;color:var(--mlc-graphite,#2F3438)!important}\nhtml[data-tod=\"night\"] .ml-pp-on :is(.t-product__option-title,.t-product__option-variants,.t-descr,.t-name,.t-text){color:#D9DADC!important}\nhtml[data-tod=\"night\"] .ml-pp-acts>*{color:#F3F4F5!important;border-color:rgba(255,255,255,.2)}\nhtml[data-tod=\"night\"] .ml-pp-room svg{color:var(--ml-amber)}\nhtml[data-tod=\"night\"] .ml-pp-room small{color:#9A9DA1}\nhtml[data-tod=\"night\"] .ml-pp-txt{color:#B9BBBE}\nhtml[data-tod=\"night\"] .ml-pp-h,html[data-tod=\"night\"] .ml-pp-specs dt,html[data-tod=\"night\"] .ml-pp-zoomhint{color:#9A9DA1}\nhtml[data-tod=\"night\"] .ml-pp-specs dl div{border-bottom-color:rgba(255,255,255,.09)}\nhtml[data-tod=\"night\"] .ml-pp-specs dd{color:#F3F4F5}\nhtml[data-tod=\"night\"] .ml-pp-help{background:color-mix(in srgb,var(--mlc-night,#25292D) 90%,var(--mlc-graphite,#2F3438));box-shadow:inset 0 0 0 1px rgba(255,255,255,.06)}\n/* Kranz/серии с прозрачным фоном: без multiply, иначе белые изделия становятся бежевыми */\nhtml[data-tod=\"night\"] .mk-kr .mk-card .mk-img img,html[data-tod=\"night\"] .mk-kr .mk-pop-card .mk-pop-img img{mix-blend-mode:normal}\n/* НОЧЬ: родные блоки каталога Тильды, которые видны покупателю (старые страницы основного сайта: серии цветов artgallery_bk, asfora_*, tot_*, лампочки, драйверы, свечи…).\n   На тест-сайте их не видно (наши блоки прячут родные), поэтому раньше не было нужно. Вид — как у наших карточек .mk-card ночью. */\nhtml[data-tod=\"night\"] .t-store .t-store__card{background:linear-gradient(180deg,#373D44,#31363C);border-radius:20px;padding:12px 12px 16px!important;box-sizing:border-box;\n  box-shadow:inset 0 0 0 1px color-mix(in srgb,var(--ml-amber) 55%,transparent),0 0 30px -14px color-mix(in srgb,var(--ml-amber) 60%,transparent),0 20px 40px -24px rgba(0,0,0,.6);transition:box-shadow .25s}\nhtml[data-tod=\"night\"] .t-store .t-store__card:hover{box-shadow:inset 0 0 0 1.5px var(--ml-amber),0 0 36px -10px var(--ml-amber),0 18px 40px -18px rgba(0,0,0,.6)}\nhtml[data-tod=\"night\"] .t-store .t-store__card__imgwrapper{background:radial-gradient(64% 58% at 50% 44%,color-mix(in srgb,var(--mlc-moon,#BCD0E6) 10%,var(--mlc-light,#F4F5F6)) 0%,color-mix(in srgb,var(--mlc-moon-deep,#5F7896) 25%,#fff) 55%,color-mix(in srgb,var(--mlc-moon-deep,#5F7896) 40%,var(--mlc-light,#F4F5F6)) 100%)}\nhtml[data-tod=\"night\"] .t-store .t-store__card__imgwrapper :is(img,.t-store__card__bgimg){mix-blend-mode:multiply}\nhtml[data-tod=\"night\"] .t-store :is(.t-store__card__title,.js-store-prod-name,.t-store__card__price,.t-store__card__price-value,.t-store__card__price-currency,.t-store__card__descr,.t-store__card__text){color:#F3F4F5!important}\nhtml[data-tod=\"night\"] .t-store .t-store__card:hover .js-store-prod-name{color:var(--ml-amber)!important}\nhtml[data-tod=\"night\"] .t-store :is(.t-store__card__price_old,.t-store__card__price_old *,.t-store__card__sku,.t-store__card__mark-wrapper){color:#9A9DA1!important}\nhtml[data-tod=\"night\"] .t-store :is(.t-store__card__btn,.t-btnflex,.t-btn):not(#ml_x){background-color:var(--ml-amber)!important;color:var(--mlc-graphite,#2F3438)!important;border-color:var(--ml-amber)!important}\nhtml[data-tod=\"night\"] .t-store :is(.t-store__card__btn,.t-btnflex,.t-btn):not(#ml_x) :is(span,.t-btnflex__text){color:var(--mlc-graphite,#2F3438)!important}\n/* поиск, сортировка, фильтры, «загрузить ещё» */\nhtml[data-tod=\"night\"] .t-store :is(.t-store__filter__input,.t-store__search-input,.t-store__sort-select,.t-store__filter__custom-sel,.js-store-filter-search,select,input[type=\"text\"],input[type=\"search\"]){background-color:#2B3035!important;color:#F3F4F5!important;border-color:rgba(255,255,255,.18)!important}\nhtml[data-tod=\"night\"] .t-store :is(.t-store__filter__title,.t-store__filter__item-title,.t-store__filter__chosen-val,.t-store__filter__checkbox,.t-store__filter__name,label,.t-descr,.t-text,.t-name){color:#E6E8EA!important}\nhtml[data-tod=\"night\"] .t-store :is(input,select)::placeholder{color:#8E9296!important}\nhtml[data-tod=\"night\"] .t-store .t-store__search-icon svg :is(path,circle,line){stroke:#C9CDD1!important}\nhtml[data-tod=\"night\"] .t-store :is(.t-store__load-more-btn,.js-store-load-more-btn){background-color:transparent!important;color:#F3F4F5!important;border:1px solid color-mix(in srgb,var(--ml-amber) 70%,transparent)!important}\nhtml[data-tod=\"night\"] .t-store .t-store__pagination__item{color:#E6E8EA!important}\n/* окно товара родного каталога (и страница /tproduct/ старых страниц) */\nhtml[data-tod=\"night\"] .t-store .t-popup,html[data-tod=\"night\"] .t-store .t-popup__container{background-color:var(--mlc-graphite,#2F3438)!important}\nhtml[data-tod=\"night\"] .t-store .t-store__prod-popup__slider,html[data-tod=\"night\"] .t-store .t-store__prod-popup__col-left{background:radial-gradient(60% 55% at 50% 42%,color-mix(in srgb,var(--mlc-moon,#BCD0E6) 10%,var(--mlc-light,#F4F5F6)) 0%,color-mix(in srgb,var(--mlc-moon-deep,#5F7896) 25%,#fff) 50%,color-mix(in srgb,var(--mlc-moon-deep,#5F7896) 40%,var(--mlc-light,#F4F5F6)) 100%);border-radius:20px}\nhtml[data-tod=\"night\"] .t-store .t-store__prod-popup__slider :is(img,.t-slds__bgimg){mix-blend-mode:multiply}\nhtml[data-tod=\"night\"] .t-store .t-store__prod-popup__container :is(.t-name,.t-descr,.t-text,.t-store__prod-popup__name,.t-store__prod-popup__price,.t-store__prod-popup__price-value,.t-store__prod-popup__price-currency,.t-store__prod-popup__text,.t-store__prod-popup__brand,.t-store__tabs__title,.t-store__tabs__content,.t-store__tabs__item-title,.t-product__option-title,.t-name_xs,.t-descr_xxs){color:#F3F4F5!important}\nhtml[data-tod=\"night\"] .t-store .t-store__prod-popup__container :is(.t-store__prod-popup__sku,.t-store__prod-popup__price_old,.t-store__prod-popup__price_old *){color:#9A9DA1!important}\nhtml[data-tod=\"night\"] .t-store .t-store__prod-popup__container :is(.t-btn,.t-btnflex,.t-store__prod-popup__btn):not(#ml_x){background-color:var(--ml-amber)!important;color:var(--mlc-graphite,#2F3438)!important;border-color:var(--ml-amber)!important}\nhtml[data-tod=\"night\"] .t-store .t-store__prod-popup__container :is(.t-btn,.t-btnflex):not(#ml_x) :is(span,.t-btnflex__text){color:var(--mlc-graphite,#2F3438)!important}\nhtml[data-tod=\"night\"] .t-store :is(.t-popup__close,.t-popup__close-wrapper) svg :is(path,g,line,rect){stroke:#E6E8EA!important;fill:#E6E8EA!important}\nhtml[data-tod=\"night\"] .t-store :is(.t-store__prod-popup__close-txt,.t-store__prod-popup__close-txt-wr,.js-store-close-text,.t-store__relevants__title,.t-store__relevants__title *){color:#C9CDD1!important}\nhtml[data-tod=\"night\"] .t-store .t-store__prod-popup__close-txt-wr svg :is(path,polyline,line){stroke:#C9CDD1!important}\nhtml[data-tod=\"night\"] .t-store .t-store__prod-popup__container :is(select,input,.t-product__option-select){background-color:#2B3035!important;color:#F3F4F5!important;border-color:rgba(255,255,255,.18)!important}\nhtml[data-tod=\"night\"] .t-store .t-store__prod-popup__container .t-store__prod-popup__btn-wrapper{background-color:transparent!important}\nhtml[data-tod=\"night\"] .t-store .t-store__prod-popup__container .t-slds__container{background:radial-gradient(60% 55% at 50% 42%,color-mix(in srgb,var(--mlc-moon,#BCD0E6) 10%,var(--mlc-light,#F4F5F6)) 0%,color-mix(in srgb,var(--mlc-moon-deep,#5F7896) 25%,#fff) 50%,color-mix(in srgb,var(--mlc-moon-deep,#5F7896) 40%,var(--mlc-light,#F4F5F6)) 100%)!important;border-radius:20px;overflow:hidden}\nhtml[data-tod=\"night\"] .t-store .t-store__prod-popup__container .t-slds__container :is(img,.t-slds__bgimg,.t-bgimg){mix-blend-mode:multiply}\n/* ЛУННЫЙ АКЦЕНТ (23.11, вместо янтаря): var(--mlc-moon,#BCD0E6) на тёмном; на светлых фонах днём — темнее, иначе не читается */\nhtml[data-tod]:not([data-tod=\"night\"]){--ml-amber:var(--mlc-moon-day,#7895B5)}\nhtml[data-tod]:not([data-tod=\"night\"]) :is(.ml-fl,.ml-fl-hero,.ml-pp-help,.ml-hc-x .mk-img,.t706__cartwin-top){--ml-amber:var(--mlc-moon,#BCD0E6)}\n/* акцент утра и вечера — свои цвета из HEAD (по умолчанию как днём) */\nhtml[data-tod=\"morning\"]:not([data-tod=\"night\"]){--ml-amber:var(--mlc-morning-accent,var(--mlc-moon-day,var(--mlc-moon-day,#7895B5)))}\nhtml[data-tod=\"evening\"]:not([data-tod=\"night\"]){--ml-amber:var(--mlc-evening-accent,var(--mlc-moon-day,var(--mlc-moon-day,#7895B5)))}\n/* ===== ночь для любых блоков Тильды (классы ставит night_any.js) ===== */\n.ml-na,.ml-na-bg0,.ml-na-bg{transition:background-color .9s ease}\nhtml[data-tod=\"night\"] .t-rec.ml-na,html[data-tod=\"night\"] .ml-na-bg0{background-color:var(--ml-l)!important}\nhtml[data-tod=\"night\"] .ml-na-bg{background-color:var(--na-bg,color-mix(in srgb,var(--ml-l) 88%,#fff))!important}\nhtml[data-tod=\"night\"] .ml-na-tx{color:var(--na-c,var(--ml-ink))!important;-webkit-text-fill-color:currentColor}\nhtml[data-tod=\"night\"] .ml-na-mu{color:var(--ml-mut)!important}\nhtml[data-tod=\"night\"] .ml-na-bd{border-color:var(--ml-line)!important}\nhtml[data-tod=\"night\"] .ml-na-ic{filter:invert(.88) hue-rotate(180deg)}\nhtml[data-tod=\"night\"] .ml-na :is(input,textarea)::placeholder{color:var(--ml-mut)!important;opacity:1}\nhtml[data-tod=\"night\"] .ml-na hr{border-color:var(--ml-line)!important}\n/* ===== theme_fix.css — дыры в цветах тем по итогам полной проверки 23.11 (последним в бандле) ===== */\n\n/* --- ночь: поиск по сайту (T985). У Тильды шторка белая, а текст ночью светлый → белое на белом --- */\nhtml[data-tod=\"night\"] .t985 :is(.t-search-widget__header,.t-search-widget__popup){background:var(--mlc-night-deep,#1C1F23)!important;color:#E6E9EC!important}\nhtml[data-tod=\"night\"] .t985 .t-search-widget__header{box-shadow:0 1px 0 color-mix(in srgb,var(--mlc-moon,#BCD0E6) 16%,transparent),0 24px 60px -30px rgba(0,0,0,.85)!important}\nhtml[data-tod=\"night\"] .t985 .t-search-widget__blockinput{background:var(--mlc-night,#25292D)!important;border-color:color-mix(in srgb,var(--mlc-moon,#BCD0E6) 32%,transparent)!important;border-radius:12px}\nhtml[data-tod=\"night\"] .t985 .t-search-widget__blockinput:focus-within{border-color:var(--mlc-moon,#BCD0E6)!important;box-shadow:0 0 0 3px color-mix(in srgb,var(--mlc-moon,#BCD0E6) 16%,transparent)}\nhtml[data-tod=\"night\"] .t985 .t-search-widget__input{background:transparent!important;color:#F3F4F5!important;-webkit-text-fill-color:#F3F4F5!important;caret-color:var(--mlc-moon,#BCD0E6)}\nhtml[data-tod=\"night\"] .t985 .t-search-widget__input::placeholder{color:color-mix(in srgb,var(--mlc-graphite,#2F3438) 60%,var(--mlc-light,#F4F5F6))!important;-webkit-text-fill-color:color-mix(in srgb,var(--mlc-graphite,#2F3438) 60%,var(--mlc-light,#F4F5F6))!important}\nhtml[data-tod=\"night\"] .t985 :is(.t-search-widget__search-icon,.t-search-widget__clear-icon,.t-search-widget__close-icon,.t-search-widget__popup svg){filter:invert(.88)}\nhtml[data-tod=\"night\"] .t985 .t985__searchvariant{color:color-mix(in srgb,var(--mlc-moon-deep,#5F7896) 25%,#fff)!important;background:transparent!important;border-color:rgba(255,255,255,.22)!important}\nhtml[data-tod=\"night\"] .t985 .t985__searchvariant:hover{color:color-mix(in srgb,var(--mlc-night,#25292D) 40%,var(--mlc-night-deep,#1C1F23))!important;background:var(--mlc-moon,#BCD0E6)!important;border-color:var(--mlc-moon,#BCD0E6)!important}\nhtml[data-tod=\"night\"] .t985 .t-search-widget__popup :is(a,div,span,p,li,h1,h2,h3,h4,strong,b){color:inherit}\nhtml[data-tod=\"night\"] .t985 .t-search-widget__popup :is([class*=\"__title\"],.t-name,.t-title){color:#F3F4F5!important}\nhtml[data-tod=\"night\"] .t985 .t-search-widget__popup :is([class*=\"__descr\"],[class*=\"__url\"],[class*=\"_error\"],.t-descr,.t-text){color:#A3A8AE!important}\nhtml[data-tod=\"night\"] .t985 .t-search-widget__popup mark{background:color-mix(in srgb,var(--mlc-moon,#BCD0E6) 22%,transparent);color:#F3F4F5}\nhtml[data-tod=\"night\"] .t985 .t-search-widget__result{border-color:rgba(255,255,255,.08)!important}\nhtml[data-tod=\"night\"] .t985 .t-search-widget__result:hover{background:color-mix(in srgb,var(--mlc-moon,#BCD0E6) 6%,transparent)}\nhtml[data-tod=\"night\"] .t985 :is(.t-search-widget__loadmore-btn,.t-search-widget__pagination-item){background:color-mix(in srgb,var(--mlc-moon,#BCD0E6) 5%,var(--mlc-night,#25292D))!important;color:#F3F4F5!important;border-color:rgba(255,255,255,.16)!important}\nhtml[data-tod=\"night\"] .t985 .t-search-widget__pagination-active{background:var(--mlc-moon,#BCD0E6)!important;color:color-mix(in srgb,var(--mlc-night,#25292D) 40%,var(--mlc-night-deep,#1C1F23))!important}\n\n/* --- ночь: корзина --- */\n/* «Корзина пуста…» — у Тильды .t-name чёрный */\nhtml[data-tod=\"night\"] .t706 :is(.t-name,.t-title,.t706__sidebar-products > div,.t706__cartwin-products > div){color:#C9CDD2!important}\n/* крестик удаления: фильтр стоял и на span, и на img — инверсии гасили друг друга */\nhtml[data-tod=\"night\"] .t706__product-del img{filter:none!important}\nhtml[data-tod=\"night\"] .t706__product-del{opacity:.7!important}\nhtml[data-tod=\"night\"] .t706__product-del:hover{opacity:1!important}\n/* «Оставить заявку» в пустой корзине (неактивна): не серое на лунном, а приглушённая лунная */\nhtml[data-tod=\"night\"] .t706 :is(.t706__sidebar-continue,.t-submit):is(:disabled,.t706__sidebar-continue_disabled,[class*=\"disabled\"]){opacity:1!important;background:color-mix(in srgb,var(--mlc-moon-deep,#5F7896) 45%,var(--mlc-night,#25292D))!important;color:color-mix(in srgb,var(--mlc-moon,#BCD0E6) 75%,#fff)!important}\n\n/* --- день: слабый контраст --- */\nhtml[data-tod]:not([data-tod=\"night\"]) .mk-crumbs{color:#5F6469}\nhtml[data-tod]:not([data-tod=\"night\"]) .mk-crumbs a{color:#6E7378}\nhtml[data-tod]:not([data-tod=\"night\"]) .mk-eye{color:var(--mlc-moon-deep,#5F7896)}\nhtml[data-tod]:not([data-tod=\"night\"]) :is(.mk-price s,.mk-pop-price s){color:color-mix(in srgb,var(--mlc-graphite,#2F3438) 60%,var(--mlc-light,#F4F5F6))}\nhtml[data-tod]:not([data-tod=\"night\"]) #ml-rooms .lr-lt .pr.new{color:color-mix(in srgb,var(--glow) 50%,#3A2A1A)}\nhtml[data-tod]:not([data-tod=\"night\"]):not(.ml-nobrand) .t-section__descr a[href*=\"ourworks\"]{color:var(--mlc-moon-deep,#5F7896)!important;border-color:var(--mlc-moon-deep,#5F7896)!important}\nhtml[data-tod]:not([data-tod=\"night\"]):not(.ml-nobrand) .t-section__descr a[href*=\"ourworks\"]:hover{color:#fff!important;background:var(--mlc-moon-deep,#5F7896)}\nhtml[data-tod]:not([data-tod=\"night\"]) .ml-pp-on .t-catalog__breadcrumbs :is(span,div,li,a){color:#6E7378!important}\n\n/* подпись под фото в шапке категорий: серое на серебристой подложке */\n.mk-hero-cap{color:#4A5056}\n\n/* подсказки в полях форм: у Тильды placeholder с opacity .5 — ночью (под invert) и днём почти не видно */\n.t-rec :is(.t-input,textarea.t-input)::placeholder{opacity:1!important;color:color-mix(in srgb,var(--mlc-graphite,#2F3438) 60%,var(--mlc-light,#F4F5F6))!important;-webkit-text-fill-color:color-mix(in srgb,var(--mlc-graphite,#2F3438) 60%,var(--mlc-light,#F4F5F6))!important}\n\n/* крошки страницы товара: у Тильды текущий пункт с opacity .5 — делаем полным и тёмным днём */\n.ml-pp-on .t-catalog__breadcrumbs-item_active{opacity:1!important}\nhtml[data-tod]:not([data-tod=\"night\"]) .ml-pp-on .t-catalog__breadcrumbs .t-catalog__breadcrumbs-item_active :is(span,div,li,a){color:var(--mlc-graphite,#2F3438)!important}\n\n/* мобильная панель каталога → «Бренды»: плашки светлые всегда, а текстовые бренды ночью были белыми; сетка вылезала за панель */\n@media (max-width:980px){\n  .ml-cat-acc .ml-sh-brands{grid-template-columns:repeat(3,minmax(0,1fr))!important}\n  .ml-cat-acc .ml-sh-brands a{min-width:0;overflow:hidden}\n  .ml-cat-acc .ml-sh-brands img{max-width:82%}\n  .ml-cat-acc .ml-sh-brands a.ml-br-txt{color:var(--mlc-graphite,#2F3438)!important;font-size:10px;letter-spacing:.03em;padding:0 4px;overflow-wrap:anywhere}\n}\n\n/* --- день/утро/вечер: поиск по сайту в цветах палитры (24.11) --- */\nhtml[data-tod]:not([data-tod=\"night\"]) .t985 :is(.t-search-widget__header,.t-search-widget__popup){background:var(--ml-l)!important;color:var(--ml-ink)!important}\nhtml[data-tod]:not([data-tod=\"night\"]) .t985 .t-search-widget__blockinput{background:#fff!important;border-color:var(--ml-line)!important;border-radius:12px}\nhtml[data-tod]:not([data-tod=\"night\"]) .t985 .t-search-widget__blockinput:focus-within{border-color:var(--ml-amber)!important;box-shadow:0 0 0 3px color-mix(in srgb,var(--ml-amber) 18%,transparent)}\nhtml[data-tod]:not([data-tod=\"night\"]) .t985 .t-search-widget__input{caret-color:var(--ml-amber);color:var(--ml-ink)!important}\nhtml[data-tod]:not([data-tod=\"night\"]) .t985 .t985__searchvariant:hover{color:#fff!important;background:var(--ml-amber)!important;border-color:var(--ml-amber)!important}\nhtml[data-tod]:not([data-tod=\"night\"]) .t985 .t-search-widget__popup mark{background:color-mix(in srgb,var(--ml-amber) 22%,transparent);color:inherit}\nhtml[data-tod]:not([data-tod=\"night\"]) .t985 .t-search-widget__result:hover{background:color-mix(in srgb,var(--ml-amber) 7%,transparent)}\nhtml[data-tod]:not([data-tod=\"night\"]) .t985 .t-search-widget__pagination-active{background:var(--ml-d)!important;color:var(--ml-l)!important}\n/* артикул на карточках: на тонированном фоне утра/вечера #8A8E93 давал контраст 2,9 — берём от цвета текста темы (24.11, найдено проверкой Студии) */\nhtml[data-tod]:not([data-tod=\"night\"]) .mk-sku{color:color-mix(in srgb,var(--ml-ink,var(--mlc-graphite,#2F3438)) 64%,#fff)}\n/* кружки-включатели: подписи не вылезают за край кадра */\n#ml-rooms .lr-hs.tl .tip{left:0;transform:none}\n#ml-rooms .lr-hs.tr .tip{left:auto;right:0;transform:none}\n#ml-rooms .lr-hs{transition:opacity .45s}\n/* телефон: маленькие точки, один кружок на светильник, подпись только после тапа, гаснут без касаний */\n@media (max-width:640px){\n  #ml-rooms .lr-hs{width:30px;height:30px;margin:-15px 0 0 -15px}\n  #ml-rooms .lr-hs::after,#ml-rooms .lr-hs:hover::after{inset:10px;border-width:1.5px;border-color:rgba(255,255,255,.7);background:rgba(17,19,22,.45)}\n  #ml-rooms .lr-hs.on::after{border-color:#fff;background:var(--glow);box-shadow:0 0 6px var(--glow)}\n  #ml-rooms .lr-hs.dup{display:none}\n  #ml-rooms .lr-hs .tip{opacity:0!important;font-size:10px;padding:4px 7px;top:calc(100% - 4px)}\n  #ml-rooms .lr-hs.tip-on .tip{opacity:1!important}\n  #ml-rooms .lr-frame.hs-idle .lr-hs{opacity:0;pointer-events:none}\n}\n@media (prefers-reduced-motion:reduce){#ml-rooms .lr-hs{transition:none}}\n/* смена люстры в живой комнате */\n#ml-rooms .lr-swap{margin:2px 0 4px}\n#ml-rooms .lr-swap[hidden]{display:none}\n#ml-rooms .lr-sw-row{display:flex;gap:8px;overflow-x:auto;padding:8px 2px 6px;scrollbar-width:none}\n#ml-rooms .lr-sw-row::-webkit-scrollbar{display:none}\n#ml-rooms .lr-sw-it{flex:0 0 auto;width:62px;height:62px;border-radius:12px;border:1px solid var(--night-line);background:#15171a;padding:0;overflow:hidden;cursor:pointer;opacity:.72;transition:opacity .2s,box-shadow .2s,border-color .2s}\n#ml-rooms .lr-sw-it img{width:100%;height:100%;object-fit:cover;display:block;pointer-events:none}\n#ml-rooms .lr-sw-it:hover{opacity:1}\n#ml-rooms .lr-sw-it.on{opacity:1;border-color:var(--glow);box-shadow:0 0 0 1px var(--glow),0 0 16px color-mix(in srgb,var(--glow) 40%,transparent)}\n#ml-rooms .lr-lt .pr a{color:inherit;text-decoration:none;border-bottom:1px dotted currentColor}\n#ml-rooms .lr-lt .pr a:hover{color:var(--night-ink)}\n/* пока грузится другая люстра — старая картинка видна, сверху маленькая плашка */\nhtml #ml-rooms .lr-frame.lr-swapping .lr-loading{inset:auto auto 12px 12px;display:block;padding:7px 14px;border-radius:20px;background:rgba(10,12,14,.6)!important;color:#fff!important;font-size:12px;backdrop-filter:blur(4px)}\n@media (max-width:640px){#ml-rooms .lr-sw-it{width:54px;height:54px;border-radius:10px}}\n"; document.head.appendChild(st);
// ---------- СТУДИЯ: настройки оформления. Источник — window.mlStudio из HEAD Тильды (вставляет мастер, собирает студия).
// В режиме студии (адрес с ?studio, затем запоминается) поверх HEAD действует черновик из localStorage — его видит только сам мастер.
const mlStudio = (() => {
  const D = document, root = D.documentElement;
  const ls = {get(k){ try { return localStorage.getItem(k); } catch (e){ return null; } }, set(k, v){ try { v == null ? localStorage.removeItem(k) : localStorage.setItem(k, v); } catch (e){} }};
  const q = location.search;
  if (/[?&]studio=off\b/.test(q)) ls.set('ml-studio-on', null);
  else if (/[?&]studio\b/.test(q)) ls.set('ml-studio-on', '1');
  const frame = /[?&]studio-frame\b/.test(q);
  let on = frame || ls.get('ml-studio-on') === '1';
  let draft = null; try { draft = JSON.parse(ls.get('ml-studio-draft') || 'null'); } catch (e){}
  const head = window.mlStudio && typeof window.mlStudio === 'object' ? window.mlStudio : {};
  const cfg = Object.assign({}, head, on && draft ? draft : {});
  window.mlStudioCfg = cfg;

  const COLORS = {graphite: '--mlc-graphite', light: '--mlc-light', night: '--mlc-night', nightDeep: '--mlc-night-deep', moon: '--mlc-moon', moonDay: '--mlc-moon-day', moonDeep: '--mlc-moon-deep',
    morningBg: '--mlc-morning-bg', morningDark: '--mlc-morning-dark', morningAccent: '--mlc-morning-accent', eveningBg: '--mlc-evening-bg', eveningDark: '--mlc-evening-dark', eveningAccent: '--mlc-evening-accent'};
  const FONTS = ['Nunito Sans', 'Manrope', 'Montserrat', 'Raleway', 'Inter', 'Onest', 'Golos Text', 'Jost', 'Comfortaa', 'Unbounded', 'Oswald', 'Tenor Sans',
    'Playfair Display', 'Cormorant Garamond', 'Lora', 'PT Serif', 'Prata', 'Forum', 'Philosopher', 'Marck Script'];
  const loaded = new Set(['Nunito Sans']);
  const font = f => { if (!f || f === 'brand' || loaded.has(f) || !FONTS.includes(f)) return; loaded.add(f);
    const l = D.createElement('link'); l.rel = 'stylesheet'; l.href = 'https://fonts.googleapis.com/css2?family=' + f.replace(/ /g, '+') + ':wght@300;400;500;600;700&display=swap'; D.head.appendChild(l); };
  const fam = f => f && f !== 'brand' ? `'${f}',var(--mlc-font,'Avenir Next',Arial,sans-serif)` : '';
  const HS = {s: 'clamp(20px,2.2vw,28px)', m: 'clamp(22px,2.9vw,36px)', l: 'clamp(26px,3.8vw,48px)', xl: 'clamp(30px,5vw,64px)'};
  const EASE = {soft: 'cubic-bezier(.22,.61,.36,1)', spring: 'cubic-bezier(.34,1.56,.64,1)', sharp: 'cubic-bezier(.7,0,.3,1)', slow: 'cubic-bezier(.16,1,.3,1)'};
  const CARDS = '.mk-card,.t-card,.t-store__card,.t-catalog__card,.t-item';
  const BTNS = '.t-btn,.t-submit,.t-store__card__btn,.ml-btn,.mk-card button,.ml-sh-links a';
  const HEADS = '.t-section__title,.t-title,.ml-hd h2,.mk-hd b,.t183__title,.ml-cat h1,.ml-cat h2';

  function css(c){
    let s = '';
    const hf = fam(c.headFont), bf = fam(c.font);
    if (bf) s += `:root{--ml-font:${bf}!important}`;
    if (hf || c.headWeight || c.headCase || c.headSpacing != null || c.headSize || c.headAlign){
      s += `html :is(${HEADS}){` + (hf ? `font-family:${hf}!important;` : '') + (c.headWeight ? `font-weight:${c.headWeight}!important;` : '')
        + (c.headCase ? `text-transform:${c.headCase === 'upper' ? 'uppercase' : 'none'}!important;` : '') + (c.headSpacing != null ? `letter-spacing:${c.headSpacing}em!important;` : '')
        + (c.headSize ? `font-size:${HS[c.headSize]}!important;line-height:1.2!important;` : '') + (c.headAlign ? `text-align:${c.headAlign}!important;` : '') + '}';
    }
    if (c.textAlign) s += `html :is(.t-descr,.t-text,.t-section__descr,.ml-hd p){text-align:${c.textAlign}!important}`;
    if (c.radiusCard != null) s += `html :is(${CARDS}){border-radius:${c.radiusCard}px!important}html .mk-img{border-radius:${Math.max(0, c.radiusCard - 5)}px!important}`;
    if (c.radiusBtn != null) s += `html :is(${BTNS}){border-radius:${c.radiusBtn}px!important}`;
    if (c.shadow != null) s += `html :is(${CARDS}){box-shadow:0 ${2 * c.shadow}px ${6 * c.shadow}px rgba(0,0,0,${.06 * c.shadow}),0 ${18 * c.shadow}px ${44 * c.shadow}px -${20 * c.shadow}px rgba(0,0,0,${.32 * c.shadow})!important}`;
    if (c.gap != null) s += `html .mk-grid{gap:${c.gap}px!important}`;
    if (c.btnStyle === 'outline') s += `html :is(.t-btn,.t-submit,.ml-btn,.t-store__card__btn){background:transparent!important;color:inherit!important;box-shadow:inset 0 0 0 1.5px currentColor!important}`;
    if (c.btnStyle === 'glass') s += `html :is(.t-btn,.t-submit,.ml-btn,.t-store__card__btn){background:color-mix(in srgb,var(--ml-amber) 22%,transparent)!important;color:inherit!important;-webkit-backdrop-filter:blur(10px);backdrop-filter:blur(10px);box-shadow:inset 0 0 0 1px color-mix(in srgb,var(--ml-amber) 60%,transparent)!important}`;
    if (c.btnStyle === 'moon') s += `html :is(.t-btn,.t-submit,.ml-btn,.t-store__card__btn){background:var(--ml-amber)!important;color:var(--mlc-graphite,#2F3438)!important}`;
    // наведение на карточки
    const hv = {lift: 'transform:translateY(-6px)', glow: 'box-shadow:0 0 0 1px var(--ml-amber),0 0 34px color-mix(in srgb,var(--ml-amber) 50%,transparent)!important', zoom: '', tilt: 'transform:perspective(700px) rotateX(4deg) rotateY(-4deg) translateY(-3px)', none: 'transform:none!important;box-shadow:inherit'};
    if (c.hover && c.hover in hv){
      s += `html :is(${CARDS}){transition:transform .35s ${EASE.soft},box-shadow .35s!important}`;
      if (hv[c.hover]) s += `html :is(${CARDS}):hover{${hv[c.hover]}}`;
      if (c.hover === 'zoom') s += `html :is(${CARDS}) img{transition:transform .6s ${EASE.soft}!important}html :is(${CARDS}):hover img{transform:scale(1.08)}`;
    }
    if (c.marquee) s += `.ml-marq-t{--mq:${c.marquee}s}`;
    if (c.grain) s += `html::after{content:"";position:fixed;inset:0;pointer-events:none;z-index:2147483000;opacity:${c.grain * .5};mix-blend-mode:overlay;background:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")}`;
    if (c.glow != null) s += `:root{--ml-glow-k:${c.glow}}html .ml-hlogo{filter:drop-shadow(0 0 ${10 * c.glow}px color-mix(in srgb,var(--ml-amber) ${Math.round(60 * c.glow)}%,transparent))!important}`;
    // рамка карточек и регистр кнопок
    if (c.cardBorder) s += `html :is(${CARDS}){outline:${c.cardBorder}px solid color-mix(in srgb,var(--ml-amber) 70%,transparent)!important;outline-offset:-${c.cardBorder}px}`;
    if (c.btnCase) s += `html :is(${BTNS}){text-transform:${c.btnCase === 'upper' ? 'uppercase' : 'none'}!important;letter-spacing:${c.btnCase === 'upper' ? '.08em' : 'normal'}!important}`;
    // наведение на кнопку
    const BH = `html :is(.t-btn,.t-submit,.ml-btn,.t-store__card__btn,.mk-card button)`;
    if (c.btnHover === 'shine') s += `${BH}{position:relative;overflow:hidden}${BH}::after{content:"";position:absolute;top:0;bottom:0;left:-60%;width:40%;background:linear-gradient(100deg,transparent,rgba(255,255,255,.55),transparent);transform:skewX(-20deg);pointer-events:none;transition:none}${BH}:hover::after{left:130%;transition:left .7s ${EASE.soft}}`;
    if (c.btnHover === 'fill') s += `${BH}{background-image:linear-gradient(var(--ml-amber),var(--ml-amber))!important;background-repeat:no-repeat!important;background-size:0 100%!important;transition:background-size .45s ${EASE.soft},color .3s!important}${BH}:hover{background-size:100% 100%!important;color:var(--mlc-graphite,#2F3438)!important}`;
    if (c.btnHover === 'lift') s += `${BH}{transition:transform .3s ${EASE.spring},box-shadow .3s!important}${BH}:hover{transform:translateY(-3px);box-shadow:0 12px 26px -10px rgba(0,0,0,.45)!important}`;
    if (c.btnHover === 'pulse') s += `@keyframes mlsPulse{0%{box-shadow:0 0 0 0 color-mix(in srgb,var(--ml-amber) 70%,transparent)}100%{box-shadow:0 0 0 16px transparent}}${BH}:hover{animation:mlsPulse 1.1s ease-out infinite}`;
    // ссылки в тексте и меню
    const LK = `html :is(.t-text a,.t-descr a,.t-menu__link-item,.t-menu-base__link-item,.t-menusub__link-item,.ml-bw a)`;
    if (c.linkHover === 'underline') s += `${LK}{background-image:linear-gradient(currentColor,currentColor)!important;background-repeat:no-repeat!important;background-position:0 100%!important;background-size:0 1px!important;transition:background-size .4s ${EASE.soft}!important;text-decoration:none!important}${LK}:hover{background-size:100% 1px!important}`;
    if (c.linkHover === 'glow') s += `${LK}{transition:text-shadow .3s,color .3s!important}${LK}:hover{color:var(--ml-amber)!important;text-shadow:0 0 12px color-mix(in srgb,var(--ml-amber) 70%,transparent)}`;
    // выделение текста и полоса прокрутки в цвет акцента
    if (c.selection) s += `::selection{background:color-mix(in srgb,var(--ml-amber) 45%,transparent)}html{scrollbar-color:var(--ml-amber) transparent}::-webkit-scrollbar{width:10px}::-webkit-scrollbar-thumb{background:var(--ml-amber);border-radius:6px;border:2px solid transparent;background-clip:padding-box}`;
    // полоса прочитанного и кнопка «наверх»
    if (c.progress) s += `.mls-prog{position:fixed;left:0;top:0;height:${c.progress === 'thick' ? 4 : 2}px;width:100%;z-index:2147483500;background:var(--ml-amber);box-shadow:0 0 10px var(--ml-amber);transform-origin:0 50%;transform:scaleX(var(--p,0));pointer-events:none}`;
    if (c.topBtn) s += `.mls-top{position:fixed;right:20px;bottom:20px;z-index:9980;width:46px;height:46px;border-radius:50%;border:1px solid color-mix(in srgb,var(--ml-amber) 60%,transparent);background:color-mix(in srgb,var(--mlc-night-deep,#1C1F23) 82%,transparent);-webkit-backdrop-filter:blur(8px);backdrop-filter:blur(8px);color:var(--ml-amber);display:flex;align-items:center;justify-content:center;opacity:0;transform:translateY(16px);transition:opacity .35s,transform .35s ${EASE.spring};pointer-events:none;box-shadow:0 8px 24px rgba(0,0,0,.3)}.mls-top.on{opacity:1;transform:none;pointer-events:auto}.mls-top:hover{box-shadow:0 0 0 1px var(--ml-amber),0 0 24px color-mix(in srgb,var(--ml-amber) 50%,transparent)}.mls-top svg{width:20px;height:20px}@media (max-width:980px){.mls-top{bottom:74px;right:14px}}`;
    if (c.hdrHide) s += `.mls-hdr{transition:translate .4s ${EASE.soft}!important}.mls-hdr-up .mls-hdr{translate:0 -110%}`;
    // звёздное небо на тёмных блоках
    if (c.sky) s += `@keyframes mlsTw{0%,100%{opacity:var(--o1)}50%{opacity:var(--o2)}}.mls-sky{position:relative}.mls-sky::before,.mls-sky::after{content:"";position:absolute;inset:0;pointer-events:none;z-index:0;background-image:var(--mls-sky1);--o1:${(.35 + .5 * c.sky).toFixed(2)};--o2:.08;animation:mlsTw 4.5s ease-in-out infinite}.mls-sky::after{background-image:var(--mls-sky2);--o1:.08;--o2:${(.35 + .5 * c.sky).toFixed(2)};animation-duration:6.5s}.mls-sky>.mls-up{position:relative;z-index:1}`;
    // переходы между страницами
    if (c.pageFade && !RMQ) s += `@keyframes mlsPageIn{from{opacity:0}to{opacity:1}}html.mls-pf body{animation:mlsPageIn .55s ${EASE.soft} both}html.mls-out body{opacity:0!important;transition:opacity .28s ease!important}`;
    // заголовки
    const ha = c.headAnim;
    if (ha && !RMQ){
      if (ha === 'words' || ha === 'letters') s += `.mls-h .mls-wi{display:inline-block;opacity:0;transform:translateY(.55em);filter:blur(${ha === 'letters' ? 4 : 0}px);transition:opacity .6s ${EASE.soft},transform .7s ${EASE[c.ease] || EASE.soft},filter .6s;transition-delay:calc(var(--i)*${ha === 'letters' ? 22 : 70}ms)}.mls-h.mls-hin .mls-wi{opacity:1;transform:none;filter:none}`;
      if (ha === 'mask') s += `.mls-h .mls-w{display:inline-block;overflow:hidden;vertical-align:top;padding-bottom:.08em;margin-bottom:-.08em}.mls-h .mls-wi{display:inline-block;transform:translateY(110%);transition:transform .9s ${EASE.slow};transition-delay:calc(var(--i)*60ms)}.mls-h.mls-hin .mls-wi{transform:none}`;
      if (ha === 'line') s += `.mls-h::after{content:"";display:block;height:2px;width:0;margin-top:.45em;background:var(--ml-amber);box-shadow:0 0 10px var(--ml-amber);transition:width 1.1s ${EASE.slow} .15s}.mls-h[data-al=center]::after{margin-left:auto;margin-right:auto}.mls-h[data-al=right]::after{margin-left:auto}.mls-h.mls-hin::after{width:min(120px,40%)}`;
      if (ha === 'light') s += `.mls-h{background:linear-gradient(90deg,currentColor 0 40%,var(--ml-amber) 50%,currentColor 60% 100%) 100% 0/250% 100% no-repeat;-webkit-background-clip:text;background-clip:text;-webkit-text-fill-color:transparent}.mls-h.mls-hin{background-position:0 0;transition:background-position 1.6s ${EASE.slow} .1s}`;
    }
    // фото
    const ir = c.imgReveal;
    if (ir && !RMQ){
      const from = {curtain: 'clip-path:inset(0 0 100% 0)', zoom: 'opacity:0;transform:scale(.9)', fade: 'opacity:0;filter:blur(12px)', side: 'clip-path:inset(0 100% 0 0)'}[ir];
      if (from) s += `.mls-img{${from}}.mls-img.mls-iin{clip-path:inset(0);opacity:1;transform:none;filter:none;transition:clip-path 1.1s ${EASE.slow},opacity .9s,transform 1.1s ${EASE.slow},filter .9s}`;
    }
    // появление блоков
    const a = c.anim;
    if (a && a !== 'none' && !RMQ){
      const d = c.dist == null ? 40 : c.dist;
      const from = {fade: 'opacity:0', up: `opacity:0;transform:translateY(${d}px)`, down: `opacity:0;transform:translateY(-${d}px)`, left: `opacity:0;transform:translateX(-${d}px)`, right: `opacity:0;transform:translateX(${d}px)`,
        zoom: 'opacity:0;transform:scale(.92)', blur: 'opacity:0;filter:blur(14px)', flip: 'opacity:0;transform:perspective(900px) rotateX(18deg) translateY(20px);transform-origin:50% 0'}[a] || 'opacity:0';
      // пока блок «за кадром» (сдвиг/разворот), он не должен давать горизонтальную прокрутку
      s += `html,body{overflow-x:clip}.mls-a{${from}}.mls-a.mls-in{opacity:1;transform:none;filter:none;transition:opacity ${c.dur || .8}s ${EASE[c.ease] || EASE.soft},transform ${c.dur || .8}s ${EASE[c.ease] || EASE.soft},filter ${c.dur || .8}s ${EASE[c.ease] || EASE.soft};transition-delay:var(--mls-d,0s)}.mls-a.mls-done{transition:none;transform:none!important}`;
    }
    return s;
  }
  const RMQ = matchMedia('(prefers-reduced-motion: reduce)').matches;

  // анимация появления: блоки целиком и карточки по очереди
  const SKIP = '[data-record-type="3113"],[data-record-type="706"],[data-record-type="985"],[data-record-type="228"],[data-record-type="257"],[data-record-type="360"]';
  let io = null, mo = null, ac = null;
  function anim(c){
    D.querySelectorAll('.mls-a').forEach(e => e.classList.remove('mls-a', 'mls-in', 'mls-done'));
    if (io){ io.disconnect(); io = null; } if (mo){ mo.disconnect(); mo = null; }
    ac = c; if (!c.anim || c.anim === 'none' || RMQ) return;
    io = new IntersectionObserver(es => es.forEach(e => { if (!e.isIntersecting) return; const el = e.target; io.unobserve(el);
      // карточки в ряду — каскадом
      if (el.matches(CARDS)){ const sib = [...el.parentElement.children].filter(x => x.classList.contains('mls-a') && !x.classList.contains('mls-in')); const i = Math.max(0, sib.indexOf(el));
        el.style.setProperty('--mls-d', ((c.stagger == null ? 80 : c.stagger) * Math.min(i, 8) / 1000) + 's'); }
      requestAnimationFrame(() => el.classList.add('mls-in'));
      setTimeout(() => { el.classList.add('mls-done'); el.style.removeProperty('--mls-d'); }, ((c.dur || .8) + 1.2) * 1000);
    }), {rootMargin: '0px 0px -8% 0px', threshold: .08});
    const add = el => { if (el.classList.contains('mls-a') || el.closest('.mls-host')) return; el.classList.add('mls-a'); io.observe(el); };
    const scan = () => {
      D.querySelectorAll('.t-rec').forEach(r => { if (r.matches(SKIP) || r.offsetHeight < 20) return;
        // с карточками — анимируем карточки и заголовки (окна товаров внутри блока не трогаем)
        if (r.querySelector(CARDS)) { [...r.querySelectorAll(CARDS)].filter(x => !x.closest('.t-popup')).forEach(add); r.querySelectorAll('.t-section__topwrapper,.mk-hd,.ml-hd,.ml-cat-hd').forEach(add); }
        else if (!r.querySelector('.t-popup,.t-cover,#ml-flash,.ml-fl')) add(r); });
    };
    scan();
    mo = new MutationObserver(() => { clearTimeout(mo.t); mo.t = setTimeout(scan, 120); });
    mo.observe(D.body, {childList: true, subtree: true});
  }
  // отступы блоков: множитель к родным отступам Тильды
  function spacing(k){
    D.querySelectorAll('.t-rec').forEach(r => {
      if (r.dataset.mlsPt == null){ r.dataset.mlsPt = r.style.paddingTop || ''; r.dataset.mlsPb = r.style.paddingBottom || ''; }
      const pt = parseFloat(r.dataset.mlsPt), pb = parseFloat(r.dataset.mlsPb);
      r.style.paddingTop = k != null && pt ? Math.round(pt * k) + 'px' : r.dataset.mlsPt; r.style.paddingBottom = k != null && pb ? Math.round(pb * k) + 'px' : r.dataset.mlsPb;
    });
  }
  // ---------- заголовки: делим на слова/буквы (исходный HTML запоминаем, чтобы вернуть)
  const NOSPLIT = '.mls-host,.t-popup,.t706,.ml-pp-on,.t-catalog__product-popup,[data-record-type="3113"]';
  const orig = new Map(); let hio = null, hmo = null;
  function split(h, letters){
    let i = 0; const tw = D.createTreeWalker(h, NodeFilter.SHOW_TEXT), list = []; let n; while ((n = tw.nextNode())) list.push(n);
    list.forEach(tn => { if (!tn.nodeValue.trim()) return; const frag = D.createDocumentFragment();
      tn.nodeValue.split(/(\s+)/).forEach(w => { if (!w) return; if (/^\s+$/.test(w)){ frag.appendChild(D.createTextNode(w)); return; }
        const o = D.createElement('span'); o.className = 'mls-w'; if (letters) o.style.whiteSpace = 'nowrap';
        (letters ? [...w] : [w]).forEach(ch => { const s = D.createElement('span'); s.className = 'mls-wi'; s.textContent = ch; s.style.setProperty('--i', Math.min(i++, 60)); o.appendChild(s); });
        frag.appendChild(o); });
      tn.parentNode.replaceChild(frag, tn); });
  }
  function heads(c){
    orig.forEach((html, h) => { if (h.isConnected) h.innerHTML = html; h.classList.remove('mls-h', 'mls-hin'); }); orig.clear();
    D.querySelectorAll('.mls-h').forEach(h => h.classList.remove('mls-h', 'mls-hin'));
    if (hio){ hio.disconnect(); hio = null; } if (hmo){ hmo.disconnect(); hmo = null; }
    const ha = c.headAnim; if (!ha || RMQ) return;
    hio = new IntersectionObserver(es => es.forEach(e => { if (!e.isIntersecting) return; hio.unobserve(e.target); const h = e.target; requestAnimationFrame(() => requestAnimationFrame(() => h.classList.add('mls-hin'))); }), {rootMargin: '0px 0px -10% 0px'});
    const scan = () => D.querySelectorAll(HEADS).forEach(h => {
      if (h.classList.contains('mls-h') || h.closest(NOSPLIT) || !h.textContent.trim() || h.offsetHeight < 8) return;
      if (ha !== 'line' && ha !== 'light'){ orig.set(h, h.innerHTML); split(h, ha === 'letters'); }
      h.dataset.al = getComputedStyle(h).textAlign.replace('start', 'left');
      h.classList.add('mls-h'); hio.observe(h); });
    scan(); hmo = new MutationObserver(() => { clearTimeout(hmo.t); hmo.t = setTimeout(scan, 200); }); hmo.observe(D.body, {childList: true, subtree: true});
  }
  // ---------- фото: проявляются при прокрутке
  const IMGSKIP = '.mls-host,.t-popup,.t706,[data-record-type="3113"],[data-record-type="738"],.ml-marq-box,.ml-hlogo,.ml-fl,#ml-flash,.lr-stage,#ml-rooms,.ml-pp-on,.t-catalog__product-popup';
  let iio = null, imo = null;
  function imgs(c){
    D.querySelectorAll('.mls-img').forEach(e => e.classList.remove('mls-img', 'mls-iin'));
    if (iio){ iio.disconnect(); iio = null; } if (imo){ imo.disconnect(); imo = null; }
    if (!c.imgReveal || RMQ) return;
    iio = new IntersectionObserver(es => es.forEach(e => { if (!e.isIntersecting) return; iio.unobserve(e.target); const el = e.target; requestAnimationFrame(() => el.classList.add('mls-iin')); }), {rootMargin: '0px 0px -6% 0px', threshold: .05});
    const scan = () => D.querySelectorAll('.t-rec img,.t-rec .t-bgimg,.mk-img img').forEach(el => {
      if (el.classList.contains('mls-img') || el.closest(IMGSKIP)) return; const r = el.getBoundingClientRect(); if (r.width < 90 || r.height < 70) return;
      if (r.top < innerHeight * .9 && r.bottom > 0 && !anyReplay) return;   // уже на экране при загрузке — не прячем
      el.classList.add('mls-img'); iio.observe(el); });
    scan(); imo = new MutationObserver(() => { clearTimeout(imo.t); imo.t = setTimeout(scan, 250); }); imo.observe(D.body, {childList: true, subtree: true});
  }
  let anyReplay = false;
  // ---------- прокрутка: полоса прочитанного, кнопка «наверх», шапка прячется при прокрутке вниз
  let prog = null, topB = null, hdrEls = [], lastY = scrollY, scrollOn = false;
  function onScroll(){
    const c = window.mlStudioCfg || {}, y = scrollY, max = D.documentElement.scrollHeight - innerHeight;
    if (prog) prog.style.setProperty('--p', max > 0 ? (y / max).toFixed(4) : 0);
    if (topB) topB.classList.toggle('on', y > innerHeight * 1.2);
    if (c.hdrHide){ const dy = y - lastY; if (y < 120 || dy < -6) root.classList.remove('mls-hdr-up'); else if (dy > 6 && !D.querySelector('.tmenu-mobile_opened,.t3113__popover_opened,.t706__cartwin_showed')) root.classList.add('mls-hdr-up'); }
    lastY = y;
  }
  function scrollFx(c){
    if (c.progress && !prog){ prog = D.createElement('div'); prog.className = 'mls-prog'; D.body.appendChild(prog); }
    if (!c.progress && prog){ prog.remove(); prog = null; }
    if (c.topBtn && !topB){ topB = D.createElement('button'); topB.className = 'mls-top'; topB.type = 'button'; topB.setAttribute('aria-label', 'Наверх');
      topB.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 19V5M5.5 11.5 12 5l6.5 6.5"/></svg>';
      topB.onclick = () => scrollTo({top: 0, behavior: RMQ ? 'auto' : 'smooth'}); D.body.appendChild(topB); }
    if (!c.topBtn && topB){ topB.remove(); topB = null; }
    hdrEls.forEach(e => e.classList.remove('mls-hdr')); hdrEls = []; root.classList.remove('mls-hdr-up');
    if (c.hdrHide){ const rec = D.querySelector('[data-record-type="3113"]');
      if (rec) hdrEls = [...rec.querySelectorAll('*')].filter(e => getComputedStyle(e).position === 'fixed' && e.offsetHeight > 30 && !e.closest('.t3113__popover,.tmenu-mobile__menu'));
      // чтобы не прятать вложенные дважды — берём только внешние
      hdrEls = hdrEls.filter(e => !hdrEls.some(o => o !== e && o.contains(e))); hdrEls.forEach(e => e.classList.add('mls-hdr')); }
    if (!scrollOn && (c.progress || c.topBtn || c.hdrHide)){ scrollOn = true; addEventListener('scroll', onScroll, {passive: true}); }
    onScroll();
  }
  // ---------- звёзды на тёмных блоках
  let skyT = 0;
  const skyLayer = n => { const a = []; for (let i = 0; i < n; i++){ const x = (Math.random() * 100).toFixed(1), y = (Math.random() * 100).toFixed(1), r = (Math.random() < .85 ? 1 : 1.8);
    a.push(`radial-gradient(${r}px ${r}px at ${x}% ${y}%,color-mix(in srgb,var(--ml-amber) 70%,#fff) 98%,transparent)`); } return a.join(','); };
  let skyFirst = true;
  function sky(c){
    if (skyFirst && c.sky){ skyFirst = false; setTimeout(() => sky(window.mlStudioCfg || c), 1600); }   // тёмные блоки докрашиваются скриптами позже
    D.querySelectorAll('.mls-sky').forEach(e => e.classList.remove('mls-sky')); D.querySelectorAll('.mls-up').forEach(e => e.classList.remove('mls-up'));
    if (!c.sky) return;
    if (!root.style.getPropertyValue('--mls-sky1')){ root.style.setProperty('--mls-sky1', skyLayer(70)); root.style.setProperty('--mls-sky2', skyLayer(70)); }
    D.querySelectorAll('.t-rec').forEach(r => { if (r.matches('[data-record-type="3113"],[data-record-type="706"],[data-record-type="985"]') || r.querySelector('.ml-fl,.t-cover,.t-popup_show') || r.offsetHeight < 60) return;
      const m = getComputedStyle(r).backgroundColor.match(/[\d.]+/g); if (!m || (m.length > 3 && +m[3] < .5)) return;
      if ((.2126 * m[0] + .7152 * m[1] + .0722 * m[2]) / 255 > .3) return;
      r.classList.add('mls-sky'); [...r.children].forEach(ch => { if (getComputedStyle(ch).position === 'static') ch.classList.add('mls-up'); }); });
  }
  new MutationObserver(() => { const c = window.mlStudioCfg || {}; if (!c.sky) return; clearTimeout(skyT); skyT = setTimeout(() => sky(c), 1000); }).observe(root, {attributes: true, attributeFilter: ['data-tod']});
  // ---------- плавные переходы между страницами
  let pfOn = false;
  function pageFade(c){
    root.classList.toggle('mls-pf', !!c.pageFade && !RMQ);
    if (pfOn || !c.pageFade || RMQ) return; pfOn = true;
    addEventListener('pageshow', () => root.classList.remove('mls-out'));
    D.addEventListener('click', e => { const cc = window.mlStudioCfg || {}; if (!cc.pageFade || e.defaultPrevented || e.button || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
      const a = e.target.closest && e.target.closest('a[href]'); if (!a || a.target === '_blank' || a.hasAttribute('download') || a.closest('.mls-host')) return;
      const raw = a.getAttribute('href'); if (!raw || raw[0] === '#' || /^(javascript|mailto|tel|whatsapp):/i.test(raw)) return;
      let u; try { u = new URL(a.href, location.href); } catch (x){ return; }
      if (u.origin !== location.origin || (u.pathname === location.pathname && u.search === location.search) || /tproduct|#!/.test(u.href)) return;
      e.preventDefault(); root.classList.add('mls-out'); setTimeout(() => { location.href = u.href; }, 260); });
  }
  // ---------- тексты наших блоков (метки data-mlt): мастер меняет в Студии, попадают в HEAD как mlStudio.texts
  let tmo = null;
  function texts(){
    const T = (window.mlStudioCfg || {}).texts || {};
    if (!on && !Object.keys(T).length) return;   // у обычного посетителя без своих текстов — ничего не делаем
    D.querySelectorAll('[data-mlt]').forEach(el => {
      if (el.closest('.mls-host')) return;
      if (el.dataset.mltO == null) el.dataset.mltO = el.textContent;
      if (el === D.activeElement) return;   // её сейчас печатают — не трогаем
      const want = T[el.dataset.mlt] != null && T[el.dataset.mlt] !== '' ? T[el.dataset.mlt] : el.dataset.mltO;
      if (el.textContent !== want) el.textContent = want;
    });
    if (!tmo){ tmo = new MutationObserver(() => { clearTimeout(tmo.t); tmo.t = setTimeout(texts, 40); }); tmo.observe(D.body || root, {childList: true, subtree: true}); }
  }
  // порядок и скрытие блоков — только примерка в студии (закреплять в редакторе Тильды)
  // группы: блок Тильды + наши вставки перед ним (например, фонарик перед скрытой обложкой)
  function groups(){
    const box = D.getElementById('allrecords') || D.querySelector('.t-records'); if (!box) return [];
    const out = []; let pend = [];
    [...box.children].forEach(el => { if (el.classList.contains('t-rec')){ out.push({id: el.id, rec: el, els: pend.concat(el)}); pend = []; } else if (!/^(SCRIPT|STYLE|LINK)$/.test(el.tagName)) pend.push(el); });
    if (pend.length && out.length) out[out.length - 1].els.push(...pend);
    return out;
  }
  function blocks(c){
    const b = on && c.blocks && c.blocks[location.pathname]; const box = D.getElementById('allrecords') || D.querySelector('.t-records'); if (!box) return;
    const gs = groups();
    gs.forEach(g => g.els.forEach(e => { e.style.order = ''; e.classList.remove('mls-hide'); }));
    if (!b) { box.classList.remove('mls-order'); return; }
    box.classList.add('mls-order');
    const ord = (b.order || []).slice(); gs.forEach(g => { if (!ord.includes(g.id)) ord.push(g.id); });
    gs.forEach(g => { const i = ord.indexOf(g.id); g.els.forEach(e => e.style.order = i + 1); if ((b.hidden || []).includes(g.id)) g.els.forEach(e => e.classList.add('mls-hide')); });
  }
  const st = D.createElement('style'); st.id = 'mls-css';
  // применяем только то, что поменялось: цвета и CSS — мгновенно, анимации/отступы/блоки — лишь когда менялись их настройки
  let prev = null, lastCss = '';
  const AK = ['anim', 'dur', 'stagger', 'dist', 'ease'];
  const ch = (keys, a, b) => !a || keys.some(k => JSON.stringify(a[k]) !== JSON.stringify(b[k]));
  function apply(c, force){
    c = c || cfg; window.mlStudioCfg = c;
    Object.entries(COLORS).forEach(([k, v]) => { c.colors && c.colors[k] ? root.style.setProperty(v, c.colors[k]) : root.style.removeProperty(v); });
    font(c.font); font(c.headFont);
    const t = '.mls-order{display:flex!important;flex-direction:column}.mls-hide{display:none!important}' + css(c);
    if (t !== lastCss){ st.textContent = lastCss = t; }
    if (!st.isConnected) D.head.appendChild(st);
    const p = force ? null : prev; prev = JSON.parse(JSON.stringify(c));
    const ready = () => { texts(); if (ch(AK, p, c)) anim(c); if (ch(['spacing'], p, c)) spacing(c.spacing); if (ch(['blocks'], p, c)) blocks(c);
      if (ch(['headAnim'], p, c)) heads(c); if (ch(['imgReveal'], p, c)) imgs(c); if (ch(['progress', 'topBtn', 'hdrHide'], p, c)) scrollFx(c);
      if (ch(['sky'], p, c)) sky(c); if (ch(['pageFade'], p, c)) pageFade(c);
      D.dispatchEvent(new Event('mls-apply')); };
    D.readyState === 'loading' ? D.addEventListener('DOMContentLoaded', ready, {once: true}) : ready();
  }
  apply(cfg);
  const go = () => { if (window.__mlStudioUI || D.getElementById('mls-js')) return; const s = D.createElement('script'); s.id = 'mls-js'; s.src = BASE + 'studio.js?v=' + Date.now(); D.head.appendChild(s); };
  if (on && !frame) D.readyState === 'loading' ? D.addEventListener('DOMContentLoaded', go) : go();
  // тайный вход: Ctrl+Shift+S (на любой раскладке) или 5 быстрых кликов по большому логотипу в подвале
  if (!frame){
    const open = () => { on = true; ls.set('ml-studio-on', '1'); ls.set('ml-studio-min', null);
      if (window.__mlStudioUI) return;
      // черновик мог остаться с прошлого раза — применяем его и открываем панель
      try { const d = JSON.parse(ls.get('ml-studio-draft') || 'null'); if (d) apply(Object.assign({}, head, d)); } catch (e){}
      go(); };
    D.addEventListener('keydown', e => { if ((e.ctrlKey || e.metaKey) && e.shiftKey && e.code === 'KeyS'){ e.preventDefault(); open(); } });
    let n = 0, t = 0;
    D.addEventListener('click', e => { if (!e.target.closest || !e.target.closest('.ml-bw .ml-logo')) return;
      const now = Date.now(); n = now - t < 800 ? n + 1 : 1; t = now; if (n >= 5){ n = 0; open(); } });
  }
  if (frame) addEventListener('storage', e => { if (e.key !== 'ml-studio-draft') return; let d = {}; try { d = JSON.parse(e.newValue || '{}'); } catch (x){}
    const prev = window.mlStudioCfg, next = Object.assign({}, head, d);
    if (prev.cursor !== next.cursor || prev.flash !== next.flash) location.reload(); else apply(next); });
  // проиграть появление заново (кнопка в Студии)
  function replay(){ const c = window.mlStudioCfg || cfg; anyReplay = true; anim({}); heads({}); imgs({});
    setTimeout(() => { anim(c); heads(c); imgs(c); anyReplay = false; }, 80); }
  return {get on(){ return on; }, frame, head, cfg, apply, groups, replay, texts, FONTS, COLORS, ls};
})();
window.mlStudioApi = mlStudio;

const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
const lerp = (a,b,t) => a + (b-a)*t;
function k2rgb(K){const t=K/100;let r,g,b;
  r=t<=66?255:329.698727446*Math.pow(t-60,-0.1332047592);
  g=t<=66?99.4708025861*Math.log(t)-161.1195681661:288.1221695283*Math.pow(t-60,-0.0755148492);
  b=t>=66?255:(t<=19?0:138.5177312231*Math.log(t-10)-305.0447927307);
  const c=v=>Math.max(0,Math.min(255,Math.round(v)));return `rgb(${c(r)},${c(g)},${c(b)})`}


function rooms(){
  const host = document.getElementById('ml-rooms'); if (!host) return;
  host.innerHTML = "<div class=\"ml-wrap\">\n  <div class=\"ml-hd\"><h2 data-mlt=\"rooms.title\">Включите свет в комнате</h2>\n  <p data-mlt=\"rooms.text\">Ваши комнаты со светильниками из нашего каталога. Включайте каждый светильник, меняйте яркость и цвет света от тёплого 2700&nbsp;K до&nbsp;холодного 6500&nbsp;K.</p></div>\n  <div class=\"lr\" id=\"lr\" aria-label=\"Живая комната: интерактивный свет\">\n    <div class=\"lr-view\">\n      <div class=\"lr-frame\" id=\"lrFrame\">\n        <canvas id=\"lrCv\" aria-label=\"Комната с выбранным светом\"></canvas>\n        <div class=\"lr-loading\" id=\"lrLoading\">Загружаю комнату…</div>\n        <div class=\"lr-tag\" id=\"lrTag\"><b>Вечер</b> · 2700 K</div>\n      </div>\n      <div class=\"lr-k\">\n        <div class=\"lr-krow\"><div class=\"lr-kval\" id=\"kval\">2700 K<small>тёплый</small></div><div class=\"lr-chips\" id=\"lrK\"></div></div>\n        <input id=\"mlK\" class=\"kt\" type=\"range\" min=\"2700\" max=\"6500\" step=\"50\" value=\"2700\" aria-label=\"Цветовая температура, К\">\n        <div class=\"lr-scale\"><span>2700 K</span><span>4000 K</span><span>6500 K</span></div>\n      </div>\n    </div>\n    <div class=\"lr-panel\">\n      <div class=\"lr-rooms\" id=\"lrRooms\" role=\"tablist\" aria-label=\"Комната\"></div>\n      <div class=\"lr-seg\" role=\"radiogroup\" aria-label=\"Время суток\">\n        <button type=\"button\" id=\"lrNight\" role=\"radio\" class=\"on\" aria-checked=\"true\">Вечер</button>\n        <button type=\"button\" id=\"lrDay\" role=\"radio\" aria-checked=\"false\">День</button>\n      </div>\n      <div class=\"lr-lbl\">Сценарии</div>\n      <div class=\"lr-chips lr-scenes\" id=\"lrScenes\"></div>\n      <div class=\"lr-lbl\">Светильники</div>\n      <div class=\"lr-list\" id=\"lrList\"></div>\n    </div>\n  </div>\n  <p class=\"lr-note\" id=\"lrNote\"></p>\n  <div class=\"ml-cta\"><a class=\"ml-btn\" href=\"https://wa.me/996500037733?text=%D0%97%D0%B4%D1%80%D0%B0%D0%B2%D1%81%D1%82%D0%B2%D1%83%D0%B9%D1%82%D0%B5!%20%D0%A5%D0%BE%D1%87%D1%83%20%D0%BE%D0%B1%D1%81%D1%83%D0%B4%D0%B8%D1%82%D1%8C%20%D1%81%D0%B2%D0%B5%D1%82%20%D0%B4%D0%BB%D1%8F%20%D0%BC%D0%BE%D0%B5%D0%B9%20%D0%BA%D0%BE%D0%BC%D0%BD%D0%B0%D1%82%D1%8B\" target=\"_blank\" rel=\"noopener\" data-mlt=\"rooms.cta\">Обсудить свет для моей комнаты</a></div>\n</div>";
// ---------- Живая комната (relighting: отрендеренные проходы складываются в WebGL). Три комнаты.
(() => {
const ROOMS = {
  living: {
    title:'Гостиная', dir:BASE+'v2/living/',
    note:'Люстра Ambrella LH53263 и бра LH53266 той же серии — новинки, скоро в шоуруме; другие люстры для примерки есть в каталоге. Торшер EGLO Conivarino 901979 и магнитная система LUMINAIR есть в каталоге. Кружки на картинке тоже включают свет.',
    lights:[
      {id:'chand',      name:'Люстра Ambrella LH53263', prod:'Новинка · скоро в шоуруме', isNew:true, hs:[[.49,.165]]},
      {id:'sconce',     name:'Бра Ambrella LH53266, пара', prod:'Новинка · та же серия', isNew:true, hs:[[.3545,.448],[.724,.438]]},
      {id:'floor_up',   name:'Торшер, верхний свет', prod:'EGLO Conivarino 901979 · LED 2700 K', hs:[[.299,.45]]},
      {id:'floor_read', name:'Торшер, для чтения',   prod:'EGLO 901979 · гибкая лампа', hs:[[.326,.612]]},
      {id:'spots',      name:'Трековые споты ×4',    prod:'LUMINAIR 15 Вт · 1 800 сом', hs:[[.442,.219],[.604,.205],[.52,.212],[.77,.196]]},
      {id:'linear',     name:'Линейный модуль',      prod:'LUMINAIR 24 Вт · 2 200 сом', hs:[[.342,.178]]},
    ],
    scenes:[
      {name:'Вечер',  k:2700, v:{sconce:.7, floor_up:.8, spots:.5}},
      {name:'Чтение', k:3000, v:{sconce:.3, floor_up:.3, floor_read:1}},
      {name:'Гости',  k:3000, v:{chand:1, sconce:.8, floor_up:.6, spots:.8}},
      {name:'Кино',   k:2700, v:{sconce:.15, spots:.25}},
      {name:'Уборка', k:5000, v:{chand:1, sconce:1, floor_up:1, floor_read:1, spots:1, linear:1}},
    ],
    gain:{day:1.4, floor_read:8, spots:2},
  },
  kitchen: {
    title:'Кухня', dir:BASE+'v2/kitchen/',
    note:'Подвес над островом (EGLO Caprarola или другой на выбор), магнитная система LUMINAIR над рабочей зоной и LED-подсветка под шкафами. Всё есть в каталоге.',
    lights:[
      {id:'pend',   name:'Подвес EGLO Caprarola',      prod:'Рифлёное стекло, 3×E27 · 32 800 сом', hs:[[.3796,.39],[.4759,.39],[.5722,.39]]},
      {id:'under',  name:'Подсветка рабочей зоны',     prod:'LED-лента в профиле под шкафами', hs:[[.2865,.528],[.591,.528]]},
      {id:'spots',  name:'Трековые споты ×3',          prod:'LUMINAIR 15 Вт · 1 800 сом', hs:[[.3158,.2006],[.423,.1978],[.5605,.2011]]},
      {id:'linear', name:'Линейные модули ×2',         prod:'LUMINAIR 24 Вт · 2 200 сом', hs:[[.2457,.1319],[.6929,.1319]]},
    ],
    scenes:[
      {name:'Готовка', k:4000, v:{under:1, spots:1, linear:.7}},
      {name:'Ужин',    k:2700, v:{pend:.8, under:.3}},
      {name:'Завтрак', k:3500, v:{pend:.6, under:.7, linear:.4}},
      {name:'Ночник',  k:2700, v:{under:.25}},
      {name:'Уборка',  k:5000, v:{pend:1, under:1, spots:1, linear:1}},
    ],
    gain:{day:1.5, spots:3},
  },
  bedroom: {
    title:'Спальня', dir:BASE+'v2/bedroom/',
    note:'Люстра на выбор (Ambrella LH55114 или другая из каталога), настольные лампы EGLO Viserbella, LED-подсветка изголовья и «парящий» потолок с лентой Geniled. Всё есть в каталоге.',
    lights:[
      {id:'pend',  name:'Люстра Ambrella LH55114',   prod:'Латунь, янтарное стекло, 6×E14 · 26 600 сом', hs:[[.5,.30]]},
      {id:'table', name:'Лампы EGLO Viserbella, пара', prod:'Золотой абажур · 6 200 сом', hs:[[.3357,.66],[.6643,.66]]},
      {id:'cove',  name:'Подсветка изголовья',       prod:'LED-лента, мягкий отражённый свет', hs:[[.5,.555]]},
      {id:'float', name:'Парящий потолок',           prod:'Профиль для ГКЛ 0,9 с лентой (парящий) 3000 мм + лента Geniled 03464', hs:[[.2724,.2364],[.8521,.1863]]},
    ],
    scenes:[
      {name:'Вечер',      k:2700, v:{table:.7, cove:.8, pend:.3, float:.5}},
      {name:'Перед сном', k:2700, v:{table:.35, cove:.4}},
      {name:'Чтение',     k:3000, v:{table:1, cove:.3}},
      {name:'Утро',       k:4000, v:{pend:1, cove:.5, float:.6}},
      {name:'Уборка',     k:5000, v:{pend:1, table:1, cove:1, float:1}},
    ],
    gain:{day:1.5, float:.45},
  },
  bath: {
    title:'Ванная', dir:BASE+'v2/bath/',
    note:'Встраиваемые софиты Ambrella IP44, светильник EGLO Peguera над зеркалом и «парящий» потолок: профиль для ГКЛ с влагозащищённой лентой Geniled. Всё есть в каталоге.',
    lights:[
      {id:'down',   name:'Софиты Ambrella TN6630 ×4', prod:'IP44, GX53 · 630 сом', hs:[[.2822,.0279],[.6949,.0279],[.3457,.1753],[.638,.1753]]},
      {id:'mirror', name:'Над зеркалом EGLO Peguera', prod:'Латунь и чёрный, 80 см · 9 300 сом', hs:[[.5414,.3576]]},
      {id:'cove',   name:'Парящий потолок',           prod:'Профиль для ГКЛ 0,9 с лентой (парящий) 3000 мм + лента Geniled 03592 IP65 · 2 950 сом / 5 м', hs:[[.3227,.2132],[.8039,.1423]]},
    ],
    scenes:[
      {name:'Утро',    k:4000, v:{down:1, mirror:1, cove:.5}},
      {name:'У зеркала', k:4000, v:{mirror:1, down:.3}},
      {name:'Ванна',   k:2700, v:{cove:.6, mirror:.15}},
      {name:'Ночник',  k:2700, v:{cove:.2}},
      {name:'Уборка',  k:5000, v:{down:1, mirror:1, cove:1}},
    ],
    gain:{day:1.2, cove:.45, down:1.6, mirror:1.4},
  },
  office: {
    title:'Кабинет', dir:BASE+'v2/office/',
    note:'Настольная лампа EGLO Narices, магнитная система LUMINAIR и LED-подсветка полок стеллажа. Всё есть в каталоге.',
    lights:[
      {id:'table',  name:'Лампа EGLO Narices',      prod:'Латунный конус, E27 · 8 500 сом', hs:[[.5988,.64]]},
      {id:'linear', name:'Линейные модули ×2', prod:'LUMINAIR 24 Вт · 2 200 сом', hs:[[.3869,.0689],[.6131,.0689]]},
      {id:'spots',  name:'Трековые споты ×3',       prod:'LUMINAIR 15 Вт · 1 800 сом', hs:[[.2644,.1404],[.5226,.1269],[.7182,.1406]]},
      {id:'shelf',  name:'Подсветка стеллажа',      prod:'LED-лента в профиле под полками', hs:[[.4567,.2962],[.6833,.5256]]},
    ],
    scenes:[
      {name:'Работа',  k:4000, v:{linear:1, table:.8, shelf:.4}},
      {name:'Созвон',  k:4000, v:{linear:.8, spots:.6, shelf:.6}},
      {name:'Чтение',  k:3000, v:{table:1, shelf:.5}},
      {name:'Вечер',   k:2700, v:{shelf:.8, spots:.5, table:.4}},
      {name:'Уборка',  k:5000, v:{table:1, linear:1, spots:1, shelf:1}},
    ],
    gain:{day:1.5, table:7, spots:3, shelf:.7},
  },
};
const KPRE = [2700,3000,4000,5000,6500];
const MAXP = 8;
// смена люстры в сцене: SWAP[room] = {light, label, items:[{code,name,prod,url,dir,hs,thumb}]} (dir пустой — исходная сцена)
const SWAP = typeof ML_SWAP !== 'undefined' ? ML_SWAP : {};
const VDIR = typeof BASE !== 'undefined' ? BASE + 'v2/' : 'room/var/';

const st = {room:'living', k:2700, day:false, on:{}, dim:{}, lockEx:0, v:{}};
const swapItem = id => { const s = SWAP[id]; return s ? (s.items.find(i => i.code === st.v[id]) || s.items[0]) : null; };
let plan = null;   // время суток: {day, k} или {scene}
let R, sceneName = '';

function kelvinRGB(T){
  const t=T, t2=t*t, t3=t2*t;
  const x = T<=4000 ? -0.2661239e9/t3 - 0.2343589e6/t2 + 0.8776956e3/t + 0.179910
                    : -3.0258469e9/t3 + 2.1070379e6/t2 + 0.2226347e3/t + 0.240390;
  const y = T<=2222 ? -1.1063814*x**3 - 1.34811020*x*x + 2.18555832*x - 0.20219683
          : T<=4000 ? -0.9549476*x**3 - 1.37418593*x*x + 2.09137015*x - 0.16748867
                    :  3.0817580*x**3 - 5.87338670*x*x + 3.75112997*x - 0.37001483;
  const X=x/y, Y=1, Z=(1-x-y)/y;
  let r= 3.2406*X-1.5372*Y-0.4986*Z, g=-0.9689*X+1.8758*Y+0.0415*Z, b=0.0557*X-0.2040*Y+1.0570*Z;
  r=Math.max(r,0); g=Math.max(g,0); b=Math.max(b,0);
  const A=0.55; r=r*(1-A)+A; g=g*(1-A)+A; b=b*(1-A)+A;   // частичная адаптация глаза (было 0.40)
  const L=0.2126*r+0.7152*g+0.0722*b;
  // светоотдача реальных LED: тёплые дают меньше лм/Вт (2700K ≈ −10% к 4000K)
  const eff = T>=4000 ? 1 : 1 - 0.10*Math.min(1,(4000-T)/1300);
  return [r/L*eff,g/L*eff,b/L*eff];
}
const kName = K => K<=2900?'тёплый, как лампа накаливания':K<=3500?'тёплый белый':K<=4500?'нейтральный':K<=5500?'дневной':'холодный';

const $ = id => document.getElementById(id);
const frame = $('lrFrame');
let rows = {};

// вкладки комнат (если на странице есть контейнер)
const tabs = $('lrRooms');
if (tabs) Object.entries(ROOMS).forEach(([id, r]) => {
  const b = document.createElement('button'); b.textContent = r.title; b.setAttribute('role','tab'); b.dataset.room = id;
  b.onclick = () => { if (st.room !== id) loadRoom(id); };
  tabs.appendChild(b);
});
KPRE.forEach(k => {
  const b = document.createElement('button'); b.className='lr-chip'; b.textContent = k+' K'; b.dataset.k=k;
  b.onclick = () => { st.k=k; $('mlK').value=k; sync(); }; $('lrK').appendChild(b);
});
$('mlK').oninput = e => { st.k = +e.target.value; sync(); };
$('lrNight').onclick = () => { st.day=false; sync(); };
$('lrDay').onclick = () => { st.day=true; sync(); };

// кружки на телефоне: подпись на 1.5 с, сами гаснут без касаний, касание кадра возвращает
const HS_MOB = matchMedia('(max-width:640px)');
let hsT = 0, tipT = 0, hsWk = 0;
function hsWake(e){
  if (e && frame.classList.contains('hs-idle')) hsWk = Date.now();  // первое касание только показывает кружки
  frame.classList.remove('hs-idle'); clearTimeout(hsT);
  if (HS_MOB.matches) hsT = setTimeout(() => frame.classList.add('hs-idle'), 3500);
}
function hsTip(b){
  if (!HS_MOB.matches) return;
  frame.querySelectorAll('.lr-hs.tip-on').forEach(x => x.classList.remove('tip-on'));
  b.classList.add('tip-on'); clearTimeout(tipT);
  tipT = setTimeout(() => { b.classList.remove('tip-on'); b.blur(); }, 1500);
}
frame.addEventListener('pointerdown', hsWake, true);
if ('IntersectionObserver' in window) new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) hsWake(); }), {threshold:.6}).observe(frame);

// подменить данные светильника выбранной люстрой (имя, подпись, ссылка, кружки)
function lightsOf(id){
  const it = swapItem(id), sw = SWAP[id];
  return ROOMS[id].lights.map(l => (it && it.dir && l.id === sw.light) ? {...l, name:it.name, prod:it.prod, url:it.url, hs:it.hs, isNew:false} : (it && l.id === sw.light ? {...l, url:it.url || l.url} : l));
}
function buildSwap(){
  let box = $('lrSwap');
  const sw = SWAP[st.room];
  if (!sw || sw.items.length < 2){ if (box) box.hidden = true; return; }
  if (!box){
    box = document.createElement('div'); box.id = 'lrSwap'; box.className = 'lr-swap';
    const lists = $('lrList'), lbl = lists.previousElementSibling;
    (lbl && lbl.classList.contains('lr-lbl') ? lbl : lists).before(box);
  }
  box.hidden = false;
  const cur = swapItem(st.room);
  // та же комната — только переключаем отметку (кнопки под курсором не пересоздаём)
  if (box.dataset.room === st.room){
    [...box.querySelectorAll('.lr-sw-it')].forEach((b, i) => { const on = sw.items[i] === cur; b.classList.toggle('on', on); b.setAttribute('aria-checked', on); });
    return;
  }
  box.dataset.room = st.room;
  box.innerHTML = `<div class="lr-lbl">${sw.pick || sw.label}</div><div class="lr-sw-row" role="radiogroup" aria-label="${sw.label}"></div>`;
  const row = box.querySelector('.lr-sw-row');
  sw.items.forEach(it => {
    const b = document.createElement('button'); b.type = 'button'; b.className = 'lr-sw-it' + (it === cur ? ' on' : '');
    b.setAttribute('role', 'radio'); b.setAttribute('aria-checked', it === cur); b.title = it.name; b.setAttribute('aria-label', it.name);
    b.innerHTML = `<img src="${VDIR}thumbs/${it.thumb}" alt="" loading="lazy" crossorigin="anonymous">`;
    b.onclick = () => { if (it !== swapItem(st.room)) swapTo(it.code); };
    row.appendChild(b);
  });
}
async function swapTo(code){
  st.v[st.room] = code;
  // новую люстру сразу показываем включённой
  const L = SWAP[st.room].light; if (!st.on[L]){ st.on[L] = true; st.dim[L] = Math.max(st.dim[L] || 0, .8); sceneName = ''; }
  frame.classList.add('lr-swapping');
  await loadRoom(st.room, true);
  frame.classList.remove('lr-swapping');
  if (window.gtag) try { gtag('event', 'room_swap', {room: st.room, code}); } catch(e){}
}
function buildUI(keep){
  hsWake();
  $('lrList').innerHTML = ''; $('lrScenes').innerHTML = '';
  frame.querySelectorAll('.lr-hs').forEach(b => b.remove());
  rows = {};
  if (!keep){ st.on = {}; st.dim = {}; }
  buildSwap();
  R.lights.forEach(l => {
    if (!keep || !(l.id in st.on)){ st.on[l.id] = false; st.dim[l.id] = 1; }
    const d = document.createElement('div'); d.className='lr-lt off';
    const pr = l.url ? `<a href="${l.url}" target="_blank" rel="noopener">${l.prod} <span aria-hidden="true">↗</span></a>` : l.prod;
    d.innerHTML = `<div><div class="nm">${l.name}</div><div class="pr${l.isNew?' new':''}">${pr}</div></div>
      <button class="lr-sw" role="switch" aria-checked="false" aria-label="${l.name}: включить"></button>
      <input type="range" min="5" max="100" value="100" aria-label="${l.name}: яркость">`;
    $('lrList').appendChild(d);
    const sw = d.querySelector('.lr-sw'), rg = d.querySelector('input');
    sw.onclick = () => { st.on[l.id] = !st.on[l.id]; userChange(); };
    rg.oninput = () => { st.dim[l.id] = rg.value/100; st.on[l.id] = true; userChange(); };
    rows[l.id] = {d, sw, rg, hs:[]};
    // на телефоне один кружок на светильник: ближайший к центру группы
    const cx = l.hs.reduce((a,p)=>a+p[0],0)/l.hs.length, cy = l.hs.reduce((a,p)=>a+p[1],0)/l.hs.length;
    let rep = 0; l.hs.forEach((p,i) => { if (Math.hypot(p[0]-cx,p[1]-cy) < Math.hypot(l.hs[rep][0]-cx,l.hs[rep][1]-cy)) rep = i; });
    l.hs.forEach(([x,y], i) => {
      const b = document.createElement('button'); b.className='lr-hs' + (i!==rep?' dup':'') + (x<.2?' tl':x>.8?' tr':'');
      b.style.left = (x*100)+'%'; b.style.top = (y*100)+'%';
      b.setAttribute('aria-label', l.name); b.innerHTML = `<span class="tip">${l.name}</span>`;
      b.onclick = () => { if (Date.now()-hsWk < 450) return; st.on[l.id] = !st.on[l.id]; userChange(); hsTip(b); };
      frame.appendChild(b); rows[l.id].hs.push(b);
    });
  });
  R.scenes.forEach(s => {
    const b = document.createElement('button'); b.className='lr-chip'; b.textContent=s.name;
    b.onclick = () => applyScene(s); s.btn = b; $('lrScenes').appendChild(b);
  });
  if ($('lrNote')) $('lrNote').textContent = R.note;
  if (tabs) [...tabs.children].forEach(b => { const on = b.dataset.room===st.room; b.classList.toggle('on', on); b.setAttribute('aria-selected', on); });
}
function applyScene(s){
  sceneName = s.name; st.k = s.k; $('mlK').value = s.k;
  R.lights.forEach(l => { const v=s.v[l.id]||0; st.on[l.id]=v>0; if(v>0) st.dim[l.id]=v; });
  sync();
}
function userChange(){ sceneName=''; sync(); hsWake(); }
function sync(){
  R.lights.forEach(l => {
    const r = rows[l.id], on = st.on[l.id];
    r.d.classList.toggle('off', !on);
    r.sw.setAttribute('aria-checked', on); r.sw.setAttribute('aria-label', `${l.name}: ${on?'выключить':'включить'}`);
    r.rg.value = Math.round(st.dim[l.id]*100);
    r.hs.forEach(b => b.classList.toggle('on', on));
  });
  R.scenes.forEach(s => s.btn.classList.toggle('on', s.name===sceneName));
  [...$('lrK').children].forEach(b => b.classList.toggle('on', +b.dataset.k===st.k));
  $('kval').innerHTML = `${st.k} K<small>${kName(st.k)}</small>`;
  $('lrNight').classList.toggle('on', !st.day); $('lrNight').setAttribute('aria-checked', !st.day);
  $('lrDay').classList.toggle('on', st.day); $('lrDay').setAttribute('aria-checked', st.day);
  $('lrTag').innerHTML = `<b>${sceneName || (st.day?'День':'Свой свет')}</b> · ${st.k} K`;
  document.documentElement.style.setProperty('--glow', k2rgb(st.k));
  kick();
}

// ---------- WebGL
const cv = $('lrCv');
const gl = cv.getContext('webgl', {antialias:false, premultipliedAlpha:false});
let meta = null, U = {}, ready = false, prog = null, texB = null, texH = null, loadSeq = 0;
const cur = {w:new Float32Array(MAXP), col:null, exp:0};
const VS = `attribute vec2 p; varying vec2 uv; void main(){ uv = vec2(p.x*.5+.5, .5-p.y*.5); gl_Position = vec4(p,0.,1.); }`;
const FS = `precision highp float;
varying vec2 uv; uniform sampler2D tB, tH; uniform vec2 cell; uniform vec2 off[8];
uniform vec3 wb[8]; uniform vec3 wh[8]; uniform float ex;
vec3 dec(vec3 c){ return pow(c, vec3(2.2)); }
vec3 neutral(vec3 c){
  float st = .76, de = .15;
  float x = min(c.r, min(c.g, c.b));
  float o = x < .08 ? x - 6.25*x*x : .04; c -= o;
  float pk = max(c.r, max(c.g, c.b));
  if (pk < st) return c;
  float d = 1. - st; float np = 1. - d*d/(pk + d - st);
  c *= np/pk; float g = 1. - 1./(de*(pk - np) + 1.);
  return mix(c, vec3(np), g);
}
void main(){
  vec3 L = vec3(0.);
  for (int i = 0; i < 8; i++){
    vec2 q = (uv + off[i]) * cell;
    L += dec(texture2D(tB, q).rgb) * wb[i] + dec(texture2D(tH, q).rgb) * wh[i];
  }
  vec3 c = clamp(neutral(L*ex), 0., 1.);
  c = mix(12.92*c, 1.055*pow(c, vec3(1./2.4)) - .055, step(.0031308, c));
  float n = fract(sin(dot(gl_FragCoord.xy, vec2(12.9898,78.233)))*43758.5453);
  gl_FragColor = vec4(c + (n-.5)/255., 1.);
}`;
function sh(t,s){ const o=gl.createShader(t); gl.shaderSource(o,s); gl.compileShader(o); if(!gl.getShaderParameter(o,gl.COMPILE_STATUS)) throw gl.getShaderInfoLog(o); return o; }
function tex(img, unit, old){
  const max = gl.getParameter(gl.MAX_TEXTURE_SIZE);
  let src = img;
  if (img.width > max || img.height > max){
    const s = max/Math.max(img.width, img.height), c = document.createElement('canvas');
    c.width = Math.floor(img.width*s); c.height = Math.floor(img.height*s);
    c.getContext('2d').drawImage(img,0,0,c.width,c.height); src = c;
  }
  if (old) gl.deleteTexture(old);
  const t = gl.createTexture(); gl.activeTexture(gl.TEXTURE0+unit); gl.bindTexture(gl.TEXTURE_2D,t);
  gl.pixelStorei(gl.UNPACK_COLORSPACE_CONVERSION_WEBGL, gl.NONE);
  gl.texImage2D(gl.TEXTURE_2D,0,gl.RGB,gl.RGB,gl.UNSIGNED_BYTE,src);
  [gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T].forEach(p=>gl.texParameteri(gl.TEXTURE_2D,p,gl.CLAMP_TO_EDGE));
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);
  return t;
}
const loadImg = src => new Promise((ok,no)=>{ const i=new Image(); i.crossOrigin='anonymous'; i.onload=()=>ok(i); i.onerror=()=>no(src); i.src=src; });

function initGL(){
  prog = gl.createProgram(); gl.attachShader(prog, sh(gl.VERTEX_SHADER,VS)); gl.attachShader(prog, sh(gl.FRAGMENT_SHADER,FS));
  gl.linkProgram(prog); gl.useProgram(prog);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1,-1,1,-1,-1,1,1,1]), gl.STATIC_DRAW);
  const a = gl.getAttribLocation(prog,'p'); gl.enableVertexAttribArray(a); gl.vertexAttribPointer(a,2,gl.FLOAT,false,0,0);
  ['tB','tH','cell','off','wb','wh','ex'].forEach(n => U[n] = gl.getUniformLocation(prog, n));
  gl.uniform1i(U.tB,0); gl.uniform1i(U.tH,1);
  new ResizeObserver(resize).observe(frame);
}

async function loadRoom(id, keep){
  const seq = ++loadSeq;
  st.room = id; R = {...ROOMS[id], lights: lightsOf(id)};
  // при смене люстры старая картинка остаётся на экране, пока не загрузится новая
  if (!keep) ready = false;
  buildUI(keep);
  if (keep) sync();
  else if (plan) applyPlan(plan); else applyScene(R.scenes.find(s => s.name === frame.dataset.scene) || R.scenes[0]);
  if (!gl){ $('lrLoading').textContent = 'Браузер не поддерживает WebGL, поэтому комнату показать не получится.'; return; }
  $('lrLoading').hidden = false; $('lrLoading').textContent = keep ? 'Вешаем другую люстру…' : `Загружаю: ${R.title.toLowerCase()}…`;
  try {
    const small = Math.min(screen.width, innerWidth) * (devicePixelRatio||1) < 1300;
    const it = swapItem(id);
    const dir = (it && it.dir ? VDIR + it.dir : R.dir) + (small ? 'sm/' : 'lg/');
    const m = await (await fetch(dir+'passes.json')).json();
    const [b,h] = await Promise.all([loadImg(dir+'base.jpg'), loadImg(dir+'hot.jpg')]);
    if (seq !== loadSeq) return;                // пока грузили, выбрали другую комнату
    if (!prog) initGL();
    texB = tex(b,0,texB); texH = tex(h,1,texH);
    gl.uniform2f(U.cell, 1/m.cols, 1/m.rows);
    const offs = new Float32Array(MAXP*2); m.passes.forEach((p,i) => { offs[i*2] = i%m.cols; offs[i*2+1] = Math.floor(i/m.cols); });
    gl.uniform2fv(U.off, offs);
    m.lumAll = m.passes.reduce((s,p) => s + (p.name==='day'?0:p.mean), 0);
    m.byName = {}; m.passes.forEach((p,i) => m.byName[p.name] = i);
    meta = m; cur.col = null; ready = true; $('lrLoading').hidden = true;
    resize();
  } catch(e){ if (seq === loadSeq){ $('lrLoading').textContent = 'Не удалось загрузить комнату. Обновите страницу.'; console.error(e); } }
}
function resize(){
  if (!ready) return;
  const r = frame.getBoundingClientRect(), d = Math.min(devicePixelRatio||1, 2);
  cv.width = Math.round(r.width*d); cv.height = Math.round(r.height*d);
  gl.viewport(0,0,cv.width,cv.height); kick(true);
}
function targets(){
  const w = new Float32Array(MAXP);
  meta.passes.forEach((p,i) => {
    const n = p.name;
    let v = n==='night' ? 1 : n==='day' ? (st.day?1:0) : (st.on[n] ? st.dim[n]**1.6 : 0);
    if (R.gain[n]) v *= R.gain[n];
    w[i] = v;
  });
  return w;
}
function exposureFor(w){
  let L = 0; meta.passes.forEach((p,i) => L += p.mean * w[i]);
  return 0.26 / meta.lumAll * Math.pow(meta.lumAll / Math.max(L, meta.lumAll*0.004), 0.6);
}
let raf = 0, last = 0;
function kick(){ if (ready && !raf) { last = performance.now(); raf = requestAnimationFrame(draw); } }
function draw(t){
  raf = 0;
  const dt = Math.min((t-last)/1000, .1); last = t;
  const tw = targets(), tc = kelvinRGB(st.k), te = st.lockEx || exposureFor(tw);
  const a = matchMedia('(prefers-reduced-motion: reduce)').matches ? 1 : 1 - Math.exp(-dt*7);
  if (!cur.col){ cur.col = tc.slice(); cur.exp = te; cur.w.set(tw); }
  let moving = false;
  for (let i=0;i<MAXP;i++){ const d=tw[i]-cur.w[i]; cur.w[i]+=d*a; if (Math.abs(d)>1e-4) moving=true; }
  for (let i=0;i<3;i++){ const d=tc[i]-cur.col[i]; cur.col[i]+=d*a; if (Math.abs(d)>1e-4) moving=true; }
  const de = Math.log(te/cur.exp); cur.exp *= Math.exp(de*a*0.7); if (Math.abs(de)>1e-3) moving = true;
  const wb = new Float32Array(MAXP*3), wh = new Float32Array(MAXP*3);
  meta.passes.forEach((p,i) => {
    const c = (p.name==='night'||p.name==='day') ? [1,1,1] : cur.col;
    for (let j=0;j<3;j++){ wb[i*3+j] = c[j]*cur.w[i]*p.s; wh[i*3+j] = c[j]*cur.w[i]*p.s2; }
  });
  gl.uniform3fv(U.wb, wb); gl.uniform3fv(U.wh, wh);
  gl.uniform1f(U.ex, cur.exp);
  gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
  if (moving) raf = requestAnimationFrame(draw);
}

const NIGHT = ['Кино', 'Ночник', 'Перед сном'];
function applyPlan(p){
  if (p.scene === 'night') { const s = R.scenes.find(x => NIGHT.includes(x.name)) || R.scenes[0]; applyScene(s); st.day = false; sync(); return; }
  if (p.scene === 'evening') { applyScene(R.scenes[0]); st.day = false; sync(); return; }
  sceneName = p.label || ''; st.day = true; st.k = p.k || 4000; $('mlK').value = st.k;
  R.lights.forEach(l => st.on[l.id] = false);
  sync();
}
window.lrPlan = p => { plan = p; if (R) applyPlan(p); };
// «включение»: комната гаснет и светильники загораются по очереди; экспозиция зафиксирована на итоговой
window.lrIntro = async (step = 520) => {
  await window.lrReady;
  if (!ready) return;
  const want = {day: st.day, on: {...st.on}};
  st.lockEx = exposureFor(targets());
  st.day = false; R.lights.forEach(l => st.on[l.id] = false); sync();
  cur.w.fill(0); cur.exp = st.lockEx; cur.col = kelvinRGB(st.k); kick();
  const wait = ms => new Promise(r => setTimeout(r, ms));
  await wait(450);
  if (want.day) { st.day = true; sync(); await wait(step * 1.6); }
  for (const l of R.lights) if (want.on[l.id]) { st.on[l.id] = true; sync(); await wait(step); }
  await wait(900); st.lockEx = 0; kick();
};
window.lrRooms = ROOMS;   // для правки кружков из консоли
window.lrLoad = id => { if (ROOMS[id] && st.room !== id) loadRoom(id); };
// «Посмотреть в интерьере»: открыть комнату вечером, включён только этот светильник
window.lrShow = async (id, light, code) => {
  if (!ROOMS[id]) return;
  const sw = SWAP[id], vch = sw && code && sw.items.some(i => i.code === code) && st.v[id] !== code;
  if (vch) st.v[id] = code;
  if (st.room !== id) await loadRoom(id); else if (vch) await loadRoom(id, true); else await window.lrReady;
  if (!ready) return;
  sceneName = ""; st.day = false; st.k = 2700; $('mlK').value = st.k;
  R.lights.forEach(l => { st.on[l.id] = l.id === light; });
  if (light) st.dim[light] = 1;
  sync(); kick();
};
const start = (frame.dataset.room && ROOMS[frame.dataset.room]) ? frame.dataset.room : 'living';
window.lrReady = loadRoom(start);
})();

  // свет «включается» по очереди, когда блок докрутили до экрана
  // ссылка со страницы товара: /#ml-room=kitchen.pend — комната с включённым только этим светильником
  const mh = location.hash.match(/^#ml-room=(\w+)\.(\w+)(?:\.([\w-]+))?/);
  if (mh){
    history.replaceState(null, '', location.pathname + location.search);
    const toRooms = () => scrollTo({top: document.getElementById('lrFrame').getBoundingClientRect().top + scrollY - ((document.querySelector('.t3113__header') || {}).offsetHeight || 80) - 16});
    setTimeout(() => { toRooms(); if (window.lrShow) window.lrShow(mh[1], mh[2], mh[3]); }, 500);
    setTimeout(toRooms, 1600); setTimeout(toRooms, 3200);   // каталог над комнатами догружается и сдвигает блок
  }
  else if (!RM) new IntersectionObserver(([e], o) => { if (e.isIntersecting && window.lrIntro){ o.disconnect(); window.lrIntro(); } }, {threshold:.4}).observe(document.getElementById('lrFrame'));
}
function extras(){
  const D = document, root = D.documentElement;
  const store = {get(k){ try { return localStorage.getItem(k); } catch(e){ return null; } }, set(k,v){ try { localStorage.setItem(k,v); } catch(e){} }};
  const rec = t => D.querySelector('.t-rec[data-record-type="' + t + '"]');
  const coarse = matchMedia('(pointer:coarse)').matches;

  // ---------- фирменный стиль блоков Тильды (CSS в extras.css); отключить: data-brand="off"
  if (SCRIPT && SCRIPT.dataset.brand === 'off') root.classList.add('ml-nobrand');
  else { const ht = D.querySelector('.t183__title');
    if (ht && !D.querySelector('.ml-hero-eye')){ const e = D.createElement('div'); e.className = 'ml-hero-eye'; e.dataset.mlt = 'hero.eye'; e.textContent = 'здесь есть свет.'; ht.before(e); } }

  // ---------- время суток: сайт подстраивается под час посетителя
  const TOD = {
    morning:{name:'Утро',  hint:'свежий, прохладный'},
    day:    {name:'День',  hint:'обычные цвета'},
    evening:{name:'Вечер', hint:'тёплый, 2700 K', plan:{scene:'evening'}},
    night:  {name:'Ночь',  hint:'тёмная тема',    plan:{scene:'night'}},
  };
  const autoMode = h => h>=6&&h<11 ? 'morning' : h>=11&&h<17 ? 'day' : h>=17&&h<22 ? 'evening' : 'night';
  let pick = store.get('ml-tod') || 'auto';
  if (pick !== 'auto' && !TOD[pick]) pick = 'auto';
  const tod = D.createElement('div'); tod.className = 'ml-tod';
  tod.innerHTML = '<button type="button" class="ml-tod-btn" aria-haspopup="menu" aria-expanded="false"></button><div class="ml-tod-menu" role="menu" aria-label="Время суток"></div>';
  const btn = tod.firstChild, menu = tod.lastChild;
  menu.innerHTML = '<p data-mlt="tod.text">Сайт освещён по вашему времени. Можно выбрать вручную.</p>' +
    [['auto','Авто','по часам'], ...Object.entries(TOD).map(([k,v]) => [k, v.name, v.hint])]
    .map(([m,n,h]) => `<button type="button" role="menuitemradio" data-m="${m}">${n}<span>${h}</span></button>`).join('');
  let last = null;
  function apply(){
    const now = new Date(), mode = pick === 'auto' ? autoMode(now.getHours()) : pick;
    root.dataset.tod = mode;
    const hm = now.toLocaleTimeString('ru-RU', {hour:'2-digit', minute:'2-digit'});
    btn.innerHTML = `<i></i>${TOD[mode].name}<small>${pick === 'auto' ? '· ' + hm : '· изменить'}</small>`;
    btn.setAttribute('aria-label', `Время суток на сайте: ${TOD[mode].name}. Изменить`);
    menu.querySelectorAll('button').forEach(b => b.setAttribute('aria-checked', b.dataset.m === pick));
    if (mode !== last && window.lrPlan){ window.lrPlan(TOD[mode].plan || {scene:'evening'}); }
    last = mode;
  }
  btn.onclick = e => { e.stopPropagation(); tod.classList.toggle('open'); btn.setAttribute('aria-expanded', tod.classList.contains('open')); };
  menu.onclick = e => { const b = e.target.closest('button'); if (!b) return; pick = b.dataset.m; store.set('ml-tod', pick); last = null; apply(); tod.classList.remove('open'); };
  D.addEventListener('click', e => { if (!tod.contains(e.target)) tod.classList.remove('open'); });
  D.addEventListener('keydown', e => { if (e.key === 'Escape') tod.classList.remove('open'); });
  const hPlace = [];   // перестановка живого логотипа (заполняет hMount ниже)
  const todFloat = () => { if (tod.parentNode !== D.body) D.body.appendChild(tod); tod.classList.remove('ml-tod--bar'); tod.style.right = ''; tod.classList.add('ml-tod--float'); };
  // 560–980 px (сильное увеличение, планшет): в строке телефонной шапки слева от поиска, чтобы не закрывать текст внизу экрана
  const todBar = () => { const m = D.querySelector('.tmenu-mobile'), b = m && m.getBoundingClientRect();
    if (!b || innerWidth < 560 || !b.width || !b.height) return false;
    const xs = [...m.querySelectorAll('.tmenu-mobile__container a,.tmenu-mobile__container button,.tmenu-mobile__container svg')].map(e => e.getBoundingClientRect()).filter(r => r.width > 0 && r.left > b.left + b.width / 2).map(r => r.left);
    if (!xs.length) return false;
    if (tod.parentNode !== m) m.appendChild(tod);
    tod.classList.remove('ml-tod--float'); tod.classList.add('ml-tod--bar'); tod.style.right = Math.round(b.right - Math.min(...xs) + 18) + 'px'; return true; };
  function place(){
    const w = D.querySelector('.t3113__firstlevel__rightwrapper');
    const inHdr = w && innerWidth > 980 && w.getBoundingClientRect().width > 0;
    if (inHdr){ if (tod.parentNode !== w) w.prepend(tod); tod.classList.remove('ml-tod--float', 'ml-tod--bar'); tod.style.right = ''; }
    else if (!todBar()) todFloat();
    hFit();
  }
  // шапка 981–1240 px (ноутбук с масштабом 125%): логотип по центру наезжал на «3D-модели»/«Дизайнерам» слева
  // и на «Ночь · изменить» справа. Подгоняем по месту: кнопки без подписей → «Ночь» кружком → логотип меньше
  function hFit(){
    const img = D.querySelector('.t3113__header img.t-menu-base__imglogo'); if (!img) return;
    ['max-width', 'width', 'height'].forEach(k => img.style.removeProperty(k)); root.classList.remove('ml-hc1', 'ml-hc2', 'ml-hcomp'); tod.classList.remove('ml-tod--mini');
    const L0 = img.getBoundingClientRect();
    if (innerWidth > 980 && L0.width){
      const lw = D.querySelector('.t3113__firstlevel__leftwrapper'), rw = D.querySelector('.t3113__firstlevel__rightwrapper');
      const kids = el => el ? [...el.children].map(e => e.getBoundingClientRect()).filter(r => r.width > 0) : [];
      const room = () => { const L = img.getBoundingClientRect(), c = (L.left + L.right) / 2;
        const lr = Math.max(0, ...kids(lw).map(r => r.right)), rl = Math.min(innerWidth, ...kids(rw).map(r => r.left));
        return Math.min(c - lr, rl - c) * 2 - 32; };
      const need = L0.width;
      ['ml-hc1', 'ml-hc2', 'ml-hcomp'].forEach(c => { if (room() < need) root.classList.add(c); });   // подписи убираем по одной: 3D → Дизайнерам → Каталог
      if (room() < need && room() < 300) tod.classList.add('ml-tod--mini');   // «Ночь» сжимается до кружка
      const r = room();
      if (r < need){ const w = Math.max(200, Math.floor(r)) + 'px'; img.style.setProperty('max-width', w, 'important'); img.style.setProperty('width', w, 'important'); img.style.setProperty('height', 'auto', 'important'); }
    }
    hPlace.forEach(f => f());
  }
  apply(); place();
  addEventListener('resize', place); setTimeout(place, 1500); setTimeout(place, 3500);
  setInterval(() => { if (pick === 'auto') apply(); }, 60000);

  // ---------- «Каталог» в шапке (вместо второй строки меню): слева после соцсетей; только ПК
  const addHcat = () => { const lw = D.querySelector('.t3113__firstlevel__leftwrapper');
    if (lw && !D.querySelector('.ml-hcat')){
      const a = D.createElement('a'); a.className = 'ml-hcat'; a.href = '/#ml-catalog'; a.title = 'Каталог';
      a.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><rect x="4" y="4" width="6.5" height="6.5" rx="1.5"/><rect x="13.5" y="4" width="6.5" height="6.5" rx="1.5"/><rect x="4" y="13.5" width="6.5" height="6.5" rx="1.5"/><rect x="13.5" y="13.5" width="6.5" height="6.5" rx="1.5"/></svg><span>Каталог</span>';
      a.onclick = e => { const rc = rec('2861'); if (!rc) return; e.preventDefault();
        scrollTo({top: rc.getBoundingClientRect().top + scrollY - ((D.querySelector('.t3113__header') || {}).offsetHeight || 80), behavior: RM ? 'auto' : 'smooth'}); };
      lw.appendChild(a);
    }
    if (lw && !D.querySelector('.ml-h3d')){
      const b = D.createElement('a'); b.className = 'ml-hcat ml-h3d'; b.href = '/3d'; b.title = '3D-модели';
      b.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round" aria-hidden="true"><path d="M12 3 20 7.5v9L12 21l-8-4.5v-9z"/><path d="M4 7.5 12 12l8-4.5M12 12v9"/></svg><span>3D-модели</span>';
      lw.appendChild(b);
    }
    if (lw && !D.querySelector('.ml-hpro')){   // страница для дизайнеров и архитекторов
      const c = D.createElement('a'); c.className = 'ml-hcat ml-hpro'; c.href = '/designers'; c.title = 'Дизайнерам';
      c.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round" aria-hidden="true"><path d="M4 20V5l15 15z"/><path d="M8 16v-3.5l3.5 3.5z"/><path d="M4 9h2M4 13h2"/></svg><span>Дизайнерам</span>';
      if (location.pathname.replace(/\/$/, '') === '/designers') c.setAttribute('aria-current', 'page');
      lw.appendChild(c);
    }
    // телефон: те же «3D-модели» и «Дизайнерам» в выпадающем меню (бургер), под разделами каталога
    const ul = D.querySelector('.t3113__popover .t-menu-base__list');
    if (ul && !D.querySelector('.ml-mlinks')){
      const box = D.createElement('li'); box.className = 'ml-mlinks';   // последним пунктом списка (родитель списка — флекс-строка)
      const sv = p => '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round" aria-hidden="true">' + p + '</svg>';
      box.innerHTML = `<a class="ml-mlink" href="/3d">${sv('<path d="M12 3 20 7.5v9L12 21l-8-4.5v-9z"/><path d="M4 7.5 12 12l8-4.5M12 12v9"/>')}<span>3D-модели</span></a>`
        + `<a class="ml-mlink" href="/designers">${sv('<path d="M4 20V5l15 15z"/><path d="M8 16v-3.5l3.5 3.5z"/><path d="M4 9h2M4 13h2"/>')}<span>Дизайнерам</span></a>`;
      ul.appendChild(box);
    } };
  const hcatFit = () => { addHcat(); place(); };
  hcatFit(); [600, 1500, 3000].forEach(t => setTimeout(hcatFit, t)); if (D.fonts && D.fonts.ready) D.fonts.ready.then(place);

  // ---------- фонарик v2: тёмная гостиная, по шинопроводу под потолком едет трековый спот и светит туда, куда указывает курсор
  // картинки: off (луна), on (весь свет), sp0..4 (свет спота с 5 точек шины — между ними плавный переход), спрайты спота spot.webp
  // первый экран: обложка Тильды (T183 «Создаём атмосферу…», rec 206) скрыта, на её месте фонарик
  let flHost = D.getElementById('ml-flash'), flHero = false;
  const cover = (D.querySelector('.t183') || {}).closest ? D.querySelector('.t183').closest('.t-rec') : null;
  if (!flHost){
    const before = cover;   // только первым экраном на главной; на других страницах фонарик не ставим
    if (before && (window.mlStudioCfg || {}).flash !== false){ flHost = D.createElement('div'); flHost.id = 'ml-flash'; before.parentNode.insertBefore(flHost, before); }
  }
  if (flHost && cover && flHost.nextElementSibling === cover){ cover.style.display = 'none'; flHero = true; flHost.classList.add('ml-fl-hero');
    const hdr = () => { const t = flHost.getBoundingClientRect().top + scrollY; if (t > 0 && t < 200) flHost.style.setProperty('--ml-hdr', Math.round(t) + 'px'); };
    hdr(); addEventListener('resize', hdr); setTimeout(hdr, 1200); }
  if (flHost){
    const SP = {"frame":[1600,900],"pivot":[800.0,164.81],"rail":{"y":138.57407569885254,"x":[157.2530746459961,1442.746925354004],"top":126.55933499336243},"spx":[249.1,524.5,800.0,1075.5,1350.9],"cell":[126,133],"cols":8,"scale":2,"off":[-31.5,-30.81],"a0":-75,"da":5,"lens":[[-19.3,5.17],[-17.73,6.45],[-17.17,8.01],[-16.78,9.69],[-16.23,11.36],[-15.51,13.02],[-14.63,14.63],[-13.57,16.17],[-12.34,17.62],[-10.95,18.96],[-9.4,20.15],[-7.71,21.17],[-5.89,21.99],[-3.98,22.6],[-2.01,22.97],[0.0,23.09],[2.01,22.97],[3.98,22.6],[5.89,21.99],[7.71,21.17],[9.4,20.15],[10.95,18.96],[12.34,17.62],[13.57,16.17],[14.63,14.63],[15.51,13.02],[16.23,11.36],[16.78,9.69],[17.17,8.01],[17.73,6.45],[19.3,5.17]]}, FW = SP.frame[0], FH = SP.frame[1], NP = SP.spx.length, V = '?v=3';
    const ld = flHero ? 'eager" fetchpriority="high' : 'lazy', ld2 = flHero ? 'eager' : 'lazy';
    flHost.innerHTML = `<section class="ml-fl" aria-label="Гостиная: без света и со светом"><div class="fl-box">
      <img src="${BASE}fl/off.jpg${V}" alt="" aria-hidden="true" loading="${ld}" decoding="async">
      <img class="fl-on" src="${BASE}fl/on.jpg${V}" alt="Гостиная с включённым светом: трековый спот LUMINAIR на шинопроводе, подсветка стены и торшер" loading="${ld}" decoding="async">
      <div class="fl-sp" aria-hidden="true">${SP.spx.map((_, i) => `<img src="${BASE}fl/sp${i}.jpg${V}" alt="" loading="${ld2}" decoding="async">`).join('')}</div>
      <canvas class="fl-cv" aria-hidden="true"></canvas>
      <div class="fl-flash" aria-hidden="true"><i class="fl-wave"></i><svg class="fl-rays" viewBox="-50 -50 100 100"><g>${[0,45,90,135,180,225,270,315].map(a => `<line x1="0" y1="${a % 90 ? -9 : -11}" x2="0" y2="${a % 90 ? -30 : -48}" transform="rotate(${a})"/>`).join('')}</g></svg><svg class="fl-star" viewBox="-13 -13 26 26"><path d="M0,-12 C1,-3 3,-1 12,0 C3,1 1,3 0,12 C-1,3 -3,1 -12,0 C-3,-1 -1,-3 0,-12Z"/></svg></div>
      <div class="ml-fl-ui"><button type="button" class="ml-fl-sw" aria-pressed="false">Включить свет</button></div>
      <div class="ml-fl-txt"><div class="ml-fl-wrap"><h2><span data-mlt="fl.title1">Без света комната</span> <b data-mlt="fl.title2">просто темнота</b></h2>
        </div></div>
    </div></section>`;
    const sec = flHost.firstChild, fl = sec.querySelector('.fl-box'), on = fl.querySelector('.fl-on'), sw = fl.querySelector('.ml-fl-sw');
    const spBox = fl.querySelector('.fl-sp'), spImgs = [...spBox.children], cv = fl.querySelector('.fl-cv'), ctx = cv.getContext('2d');
    // лист спрайтов: светлый (свет включён) и затемнённый (в темноте корпус еле виден)
    let sheetLit = null, sheetDark = null;
    const sheet = new Image(); sheet.decoding = 'async';
    sheet.onload = () => {
      sheetLit = sheet;
      const c = D.createElement('canvas'); c.width = sheet.width; c.height = sheet.height;
      const g = c.getContext('2d'); g.filter = 'brightness(.42) saturate(.6)'; g.drawImage(sheet, 0, 0); sheetDark = c;
      last = ''; kick();
    };
    sheet.src = BASE + 'fl/spot.webp' + V;
    let tx = .5, ty = .55, cx = .5, cy = .55, idle = 0, user = false, vis = false;
    const set = e => { if (e.target.closest('.ml-fl-ui')) return; const b = fl.getBoundingClientRect(); tx = (e.clientX - b.left)/b.width; ty = (e.clientY - b.top)/b.height; user = true; idle = performance.now(); };
    fl.addEventListener('pointermove', set, {passive:true});
    fl.addEventListener('pointerdown', set, {passive:true});
    // включение: луч сжимается в точку → вспыхивает звезда → свет разливается из неё на всю комнату;
    // выключение: свет стягивается обратно в звезду, она гаснет, луч раскрывается снова
    const fx = fl.querySelector('.fl-flash'), fxStar = fx.querySelector('.fl-star'), fxRays = fx.querySelector('.fl-rays'), fxWave = fx.querySelector('.fl-wave');
    let want = false, anim = null, flashed = false;
    const floodR = b => 1.5*Math.hypot(Math.max(cx, 1 - cx)*b.width, Math.max(cy, 1 - cy)*b.height);
    function flash(on){
      fx.style.left = (cx*100) + '%'; fx.style.top = (cy*100) + '%';
      const o = {fill:'forwards'}, OUT = 'cubic-bezier(.2,.8,.2,1)', IN = 'cubic-bezier(.6,0,.9,.4)';
      if (on){
        fxStar.animate([{transform:'scale(0) rotate(-90deg)', opacity:0, easing:OUT}, {transform:'scale(2.1) rotate(0deg)', opacity:1, offset:.28, easing:'ease-in-out'},
          {transform:'scale(1.1) rotate(25deg)', opacity:1, offset:.6, easing:IN}, {transform:'scale(0) rotate(45deg)', opacity:0}], {...o, duration:1300});
        fxRays.animate([{transform:'scale(.2) rotate(0deg)', opacity:0, easing:OUT}, {transform:'scale(1) rotate(10deg)', opacity:1, offset:.25, easing:OUT},
          {transform:'scale(1.9) rotate(22deg)', opacity:0}], {...o, duration:1000});
        fxWave.animate([{transform:'scale(0)', opacity:.9}, {transform:'scale(14)', opacity:0}], {...o, duration:1100, easing:'cubic-bezier(.1,.7,.3,1)'});
      } else {
        fxStar.animate([{transform:'scale(0) rotate(45deg)', opacity:0, easing:IN}, {transform:'scale(1.5) rotate(0deg)', opacity:1, offset:.58, easing:OUT},
          {transform:'scale(1.9) rotate(-10deg)', opacity:1, offset:.68, easing:IN}, {transform:'scale(0) rotate(-90deg)', opacity:0}], {...o, duration:1100});
        fxRays.animate([{transform:'scale(1.7)', opacity:0, easing:IN}, {transform:'scale(.9)', opacity:.8, offset:.6, easing:IN}, {transform:'scale(.1)', opacity:0}], {...o, duration:1050});
      }
    }
    sw.onclick = e => {
      want = !want; sw.setAttribute('aria-pressed', want); sw.textContent = want ? 'Выключить' : 'Включить свет';
      if (RM){ sec.classList.toggle('lit', want); last = ''; kick(); return; }
      const b = fl.getBoundingClientRect(), mouse = e && e.detail > 0;
      const px = mouse ? (e.clientX - b.left)/b.width : cx, py = mouse ? (e.clientY - b.top)/b.height : cy;
      anim = {on:want, t0:performance.now(), x0:cx, y0:cy, x1:px, y1:py}; flashed = false;
      tx = px; ty = py; user = true; idle = performance.now() + (want ? 1500 : 1150);
      sec.classList.add('anim');
      if (!want){ cx = px; cy = py; sec.classList.remove('lit'); flash(false); }
      kick();
    };
    // спот: положение на шине (px кадра), угол поворота (градусы, 0 — вниз), всё с запаздыванием — едет и доворачивается
    const RAIL0 = SP.rail.x[0] + 34, RAIL1 = SP.rail.x[1] - 34, PY = SP.pivot[1];
    let sx = FW/2, aim = 0, raf = 0, last = '', lastOp = '', dpr = 1;
    const kick = () => { if (!raf && vis) raf = requestAnimationFrame(loop); };
    new IntersectionObserver(([e]) => { vis = e.isIntersecting; kick(); }).observe(fl);
    fl.addEventListener('pointermove', kick, {passive:true});
    const fit = () => { const b = fl.getBoundingClientRect(); dpr = Math.min(2, devicePixelRatio || 1);
      cv.width = Math.round(b.width*dpr); cv.height = Math.round(b.height*dpr); last = ''; kick(); };
    new ResizeObserver(fit).observe(fl); fit();
    function loop(t){
      raf = 0;
      if (!vis) return;
      const b = fl.getBoundingClientRect(), bw = b.width, bh = b.height;
      const s = Math.max(bw/FW, bh/FH), ox = (bw - FW*s)/2, oy = (bh - FH*s)/2;   // кадр → блок (как object-fit:cover)
      let r = 0, core = 0, beamK = 1;
      if (anim){
        const p = Math.min(1, (t - anim.t0) / (anim.on ? 1500 : 1150)), eo = x => 1 - Math.pow(1 - x, 3), R = floodR(b);
        if (anim.on){
          if (p < .2){ const q = eo(p/.2); beamK = 1 - q;                        // пятно спота подъезжает к курсору и сжимается
            cx = anim.x0 + (anim.x1 - anim.x0)*q; cy = anim.y0 + (anim.y1 - anim.y0)*q; }
          else { if (!flashed){ flashed = true; flash(true); }
            const q = eo((p - .2)/.8); r = 2 + (R - 2)*q; core = 70*q; beamK = 0; }   // точка → свет на всю комнату
          if (p >= 1){ anim = null; sec.classList.add('lit'); sec.classList.remove('anim'); beamK = 1; }
        } else {
          if (p < .55){ const q = eo(p/.55); r = R - (R - 2)*q; core = 70*(1 - q); beamK = 0; }   // свет стягивается в звезду
          else beamK = eo((p - .55)/.45);                                                       // звезда гаснет, пятно спота раскрывается
          if (p >= 1){ anim = null; sec.classList.remove('anim'); }
        }
      } else {
        if (!sec.classList.contains('lit') && (!user || t - idle > 2600)){ user = false; const q = t/1000; tx = .5 + .3*Math.sin(q*.45); ty = .6 + .14*Math.sin(q*.8 + 1); }
        cx = lerp(cx, tx, RM ? 1 : .1); cy = lerp(cy, ty, RM ? 1 : .1);
      }
      const lit = sec.classList.contains('lit');
      // точка, куда светит спот, в px кадра; не выше шины
      const gx = (cx*bw - ox)/s, gy = Math.max(PY + 60, (cy*bh - oy)/s);
      sx = lerp(sx, Math.min(RAIL1, Math.max(RAIL0, gx)), RM ? 1 : .05);
      const want_a = Math.max(-75, Math.min(75, Math.atan2(gx - sx, gy - PY)*180/Math.PI));
      aim = lerp(aim, want_a, RM ? 1 : .18);
      const k = Math.round((aim - SP.a0)/SP.da), ln = SP.lens[k];
      const lx = sx + ln[0], ly = PY + ln[1];                       // линза
      const dist = Math.hypot(gx - lx, gy - ly);
      const Rimg = 80 + dist*.33, ar = aim*Math.PI/180;
      const rx = Rimg*s*beamK, ry = Rimg*s*(1 + .22*Math.abs(Math.cos(ar)))*beamK;
      // какие проходы смешивать: два соседних по положению спота на шине
      const u = Math.min(NP - 1, Math.max(0, (sx - SP.spx[0])/(SP.spx[NP - 1] - SP.spx[0])*(NP - 1)));
      const i0 = Math.min(NP - 2, Math.floor(u)), fr = Math.round((u - i0)*50)/50;
      const op = i0 + '|' + fr;
      if (op !== lastOp){ lastOp = op; spImgs.forEach((im, j) => { im.style.opacity = j < i0 ? 0 : j === i0 ? 1 : j === i0 + 1 ? fr : 0; }); }
      const bx = ox + gx*s, by = oy + gy*s;
      const key = sx.toFixed(1) + '|' + aim.toFixed(2) + '|' + bx.toFixed(1) + '|' + by.toFixed(1) + '|' + Math.round(rx) + '|' + Math.round(r) + '|' + core.toFixed(1) + '|' + lit + '|' + bw + '|' + bh;
      const moving = key !== last;
      if (moving){
        last = key;
        spBox.style.setProperty('--fx', bx.toFixed(1) + 'px'); spBox.style.setProperty('--fy', by.toFixed(1) + 'px');
        spBox.style.setProperty('--frx', Math.max(1, rx).toFixed(0) + 'px'); spBox.style.setProperty('--fry', Math.max(1, ry).toFixed(0) + 'px');
        if (anim){ on.style.setProperty('--fx', (cx*100).toFixed(2) + '%'); on.style.setProperty('--fy', (cy*100).toFixed(2) + '%');
          on.style.setProperty('--fr', Math.round(r) + 'px'); on.style.setProperty('--fc', core.toFixed(1) + '%'); }
        draw(s, ox, oy, k, lx, ly, bx, by, rx, lit);
      }
      // в покое (свет горит, курсор стоит) — кадры не крутим; движение/клик запустит снова
      if (moving || anim || !lit) raf = requestAnimationFrame(loop);
    }
    function draw(s, ox, oy, k, lx, ly, bx, by, rx, lit){
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, cv.width/dpr, cv.height/dpr);
      const Lx = ox + lx*s, Ly = oy + ly*s;
      // конус света в воздухе: от линзы к пятну, мягкие края — три слоя
      if (rx > 4){
        const len = Math.max(1, Math.hypot(bx - Lx, by - Ly)), nx = -(by - Ly)/len, ny = (bx - Lx)/len;
        ctx.globalCompositeOperation = 'lighter';
        for (const [wk, al] of [[1, .016], [.6, .022], [.3, .03]]){
          const w = rx*.7*wk, w0 = 4*s;
          const g = ctx.createLinearGradient(Lx, Ly, bx, by);
          const A = lit ? al*.35 : al;
          g.addColorStop(0, `rgba(255,226,180,${A*2.2})`); g.addColorStop(.45, `rgba(255,220,170,${A})`); g.addColorStop(.8, 'rgba(255,220,170,0)');
          ctx.fillStyle = g; ctx.beginPath();
          ctx.moveTo(Lx + nx*w0, Ly + ny*w0); ctx.lineTo(bx + nx*w, by + ny*w); ctx.lineTo(bx - nx*w, by - ny*w); ctx.lineTo(Lx - nx*w0, Ly - ny*w0); ctx.closePath(); ctx.fill();
        }
        ctx.globalCompositeOperation = 'source-over';
      }
      // блик линзы
      if (rx > 4){
        ctx.globalCompositeOperation = 'lighter';
        const R = 16*s, g = ctx.createRadialGradient(Lx, Ly, 0, Lx, Ly, R);
        g.addColorStop(0, 'rgba(255,240,215,.9)'); g.addColorStop(.25, 'rgba(255,215,160,.35)'); g.addColorStop(1, 'rgba(255,200,140,0)');
        ctx.fillStyle = g; ctx.fillRect(Lx - R, Ly - R, R*2, R*2);
        ctx.globalCompositeOperation = 'source-over';
      }
      // сам спот
      const sh = lit ? sheetLit : sheetDark;
      if (sh){
        const cw = SP.cell[0], ch = SP.cell[1], col = k % SP.cols, row = (k / SP.cols) | 0;
        ctx.drawImage(sh, col*cw, row*ch, cw, ch, ox + (sx + SP.off[0])*s, oy + (PY + SP.off[1])*s, cw/SP.scale*s, ch/SP.scale*s);
      }
    }
  }

  // ---------- бегущая строка брендов: из логотипов слайдера Тильды (T738)
  const lg = rec('738');
  if (lg && !D.querySelector('.ml-marq-box')){
    const items = [...lg.querySelectorAll('.t738__item')].map(it => {
      const a = it.querySelector('a'), i = it.querySelector('img');
      const src = i && (i.getAttribute('data-original') || i.src);
      return src && !/empty\//.test(src) ? {href: a ? a.href : '', src, alt: (i.alt || '').trim()} : null;
    }).filter(Boolean);
    if (items.length >= 3){
      const one = (x, dup) => {
        const tag = x.href ? `a href="${x.href}" target="_blank" rel="noopener"` : 'a';
        return `<${tag}${dup ? ' tabindex="-1"' : ''}><img src="${x.src}" alt="${dup ? '' : (x.alt || 'Бренд')}" loading="lazy" decoding="async"></a>`;
      };
      const box = D.createElement('div'); box.className = 'ml-marq-box';
      box.innerHTML = `<div class="ml-marq" aria-label="Бренды в каталоге"><div class="ml-marq-t">${items.map(x => one(x)).join('')}<span aria-hidden="true" style="display:contents">${items.map(x => one(x, 1)).join('')}</span></div></div>`;
      box.querySelector('.ml-marq-t').style.setProperty('--mq', Math.max(30, items.length * 3.2) + 's');
      lg.parentNode.insertBefore(box, lg); lg.style.display = 'none';
    }
  }

  // ---------- кнопки «3D models …» (T1331) → ровная сетка карточек
  const m3 = rec('1331');
  if (m3 && !m3.querySelector('.ml-3d')){
    const links = [...m3.querySelectorAll('a.t-btn')].map(a => ({href: a.href, name: (a.querySelector('.t-btnflex__text') || a).textContent.replace(/3d\s*models?/i, '').trim()})).filter(x => x.href && x.name);
    if (links.length){
      const nice = n => ({eglo:'EGLO', isonex:'Isonex', geniled:'Geniled'})[n.toLowerCase()] || (/^[a-zа-я]+$/.test(n) ? n.charAt(0).toUpperCase() + n.slice(1) : n);
      const box = D.createElement('div'); box.className = 'ml-3d';
      box.innerHTML = `<div class="ml-3d-hd" data-mlt="models.title">3D-модели для дизайнеров</div>` +
        `<a class="ml-3d-own" href="/3d"><span class="ml-3d-own-t"><b>Библиотека MOONLIGHT</b><em>Наши светильники в реальном размере, с материалами и текстурами · 3ds Max, Blender, SketchUp, GLB, OBJ · бесплатно, без регистрации</em></span><span class="ml-3d-own-go">Открыть<i aria-hidden="true">→</i></span></a>` +
        `<div class="ml-3d-sub">Модели других брендов</div><div class="ml-3d-grid" style="--n:${links.length}">` +
        links.map(x => `<a class="ml-3d-c" href="${x.href}" target="_blank" rel="noopener"><b>${nice(x.name)}</b><span>3D-модели<i aria-hidden="true">↗</i></span></a>`).join('') + '</div>';
      const row = m3.querySelector('.t1331') || m3.firstElementChild;
      row.style.display = 'none'; m3.appendChild(box);
    }
  }

  // ---------- подвал: слово moonlight подсвечивается курсором
  const ft = rec('718') || D.getElementById('t-footer');
  if (ft && !D.querySelector('.ml-bw')){
    const bwBox = D.createElement('div'); bwBox.className = 'ml-bw';
    bwBox.innerHTML = '<div class="ml-logo" role="img" aria-label="Moonlight"></div><div class="ml-slogan" data-mlt="logo.slogan">профессиональное освещение</div><a class="ml-foot3d" href="/3d">3D-модели для дизайнеров<i aria-hidden="true">→</i></a><a class="ml-foot3d" href="/designers">Дизайнерам и архитекторам<i aria-hidden="true">→</i></a>';
    ft.matches('.t-rec') ? ft.after(bwBox) : ft.prepend(bwBox);
    const words = [bwBox.querySelector('.ml-logo')];
    const vis = () => words.find(el => el.offsetWidth > 0) || words[0];
    const bw = { getBoundingClientRect: () => vis().getBoundingClientRect() };
    const lit = [vis(), bwBox.querySelector('.ml-slogan')];
    const setB = (x, y) => lit.forEach(el => { const b = el.getBoundingClientRect(); el.style.setProperty('--bx', (x - b.left) + 'px'); el.style.setProperty('--by', (y - b.top) + 'px'); });
    D.addEventListener('pointermove', e => { if (e.pointerType === 'mouse') setB(e.clientX, e.clientY); }, {passive:true});
    if (coarse || !matchMedia('(pointer:fine)').matches){
      // на телефоне свет сам «гуляет» по слову, палец тоже двигает
      let v = false, touchT = 0;
      bwBox.addEventListener('pointermove', e => { touchT = performance.now(); setB(e.clientX, e.clientY); }, {passive:true});
      new IntersectionObserver(([e]) => { v = e.isIntersecting; if (v) requestAnimationFrame(walk); }).observe(bwBox);
      function walk(t){ if (!v) return; if (t - touchT > 2000){ const b = bw.getBoundingClientRect(), s = t/1000;
        setB(b.left + b.width*(.5 + .42*Math.sin(s*.7)), b.top + b.height*(.45 + .2*Math.sin(s*1.3))); } requestAnimationFrame(walk); }
    }
  }

  // ---------- шапка: живой логотип вместо PNG (ярче, лунное сияние, подсвечивается курсором)
  // PNG лежит внутри контейнера, который ночью инвертируется, поэтому наш логотип — сосед этого контейнера
  // в .t3113__firstlevel и встаёт ровно на место картинки.
  // На телефоне то же самое: PNG в .tmenu-mobile__container (его ночью инвертируют), наш логотип — в .tmenu-mobile.
  const hLit = [];
  const hMount = (host, imgSel, mob) => {
    if (host.querySelector(':scope > .ml-hlogo')) return;
    const imgs = () => [...host.querySelectorAll(imgSel)];
    const vis = () => imgs().find(i => i.getBoundingClientRect().width > 0);
    const a = imgs()[0] && imgs()[0].closest('a');
    const hl = D.createElement('a'); hl.className = 'ml-hlogo' + (mob ? ' ml-hlogo-m' : ''); hl.href = (a && a.getAttribute('href')) || '/'; hl.setAttribute('aria-label', 'Moonlight — на главную');
    hl.innerHTML = '<i class="ml-hlogo-w"></i><span class="ml-hlogo-s" data-mlt="logo.slogan">профессиональное освещение</span>';
    host.appendChild(hl); D.documentElement.classList.add('ml-hlogo-on');
    const place = () => { const im = vis(), p = host.getBoundingClientRect();
      if (!im) { hl.style.display = 'none'; return; }
      const r = im.getBoundingClientRect();
      hl.style.display = ''; hl.style.left = (r.left - p.left) + 'px'; hl.style.top = (r.top - p.top) + 'px'; hl.style.width = r.width + 'px'; hl.style.height = r.height + 'px'; };
    place(); hPlace.push(place); imgs().forEach(i => i.addEventListener('load', place));   // Тильда грузит логотип телефонной шапки лениво, когда та впервые показана
    if (window.ResizeObserver){ const ro = new ResizeObserver(place); ro.observe(host); imgs().forEach(i => ro.observe(i)); }
    addEventListener('resize', place, {passive:true}); setTimeout(place, 600); setTimeout(place, 2000);
    hLit.push(hl.querySelector('.ml-hlogo-w'), hl.querySelector('.ml-hlogo-s'));
  };
  D.addEventListener('pointermove', e => { if (e.pointerType !== 'mouse') return;
    hLit.forEach(el => { const b = el.getBoundingClientRect(); if (!b.width) return; el.style.setProperty('--bx', (e.clientX - b.left) + 'px'); el.style.setProperty('--by', (e.clientY - b.top) + 'px'); }); }, {passive:true});
  (function hLogo(n){
    const hImg = D.querySelector('.t3113__header img.t-menu-base__imglogo');
    const hLvl = hImg && hImg.closest('.t3113__firstlevel');
    if (hLvl) hMount(hLvl, '.t3113__header img.t-menu-base__imglogo', false);
    const mImg = D.querySelector('.tmenu-mobile img.t-menu-base__imglogomobile');
    const mHost = mImg && mImg.closest('.tmenu-mobile');
    if (mHost) hMount(mHost, 'img.t-menu-base__imglogomobile', true);
    if ((!hLvl || !mHost) && n < 60) setTimeout(() => hLogo(n + 1), 250);
    // Тильда создаёт телефонную шапку только когда окно стало узким (увеличили масштаб) — ищем её снова после resize
    if (!n) addEventListener('resize', () => { clearTimeout(hLogo.t); hLogo.t = setTimeout(() => { hLogo(52); place(); }, 200); }, {passive:true});
  })(0);
  // ---------- общие карточка товара, корзина и окно товара (страницы категорий и каталог на главной)
  const ML_WA = '996500037733';
  const mlEsc = s => String(s).replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'})[c]);
  const mlFmt = n => n.toLocaleString('ru-RU').replace(/ /g, ' ');
  const mlPlural = (n, a, b, c) => { n = Math.abs(n) % 100; const d = n % 10; return n > 10 && n < 20 ? c : d === 1 ? a : d > 1 && d < 5 ? b : c; };
  // большой заголовок: слова не рвём, а уменьшаем шрифт, пока самое длинное слово не влезет в ширину
  const mlFitH1 = (() => {
    const set = new Set();
    const fit = h => {
      if (!h.isConnected){ set.delete(h); return; }
      h.style.fontSize = '';
      if (!h.clientWidth) return;
      let fs = parseFloat(getComputedStyle(h).fontSize), n = 0;
      while (h.scrollWidth > h.clientWidth + 1 && fs > 16 && n++ < 60){ fs -= 1; h.style.fontSize = fs + 'px'; }
    };
    const all = () => set.forEach(fit);
    let t = 0; const later = () => { clearTimeout(t); t = setTimeout(all, 60); };
    addEventListener('resize', later);
    document.addEventListener('mls-apply', later);
    if (document.fonts){ document.fonts.ready.then(all); document.fonts.addEventListener && document.fonts.addEventListener('loadingdone', later); }
    return h => { if (!h) return; set.add(h); fit(h); requestAnimationFrame(() => fit(h)); };
  })();
  const ML_ICO = {
    wa: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 20l1.3-4A8 8 0 1 1 8 18.7z"/><path d="M9 9.5c0 3 2.5 5.5 5.5 5.5l1.2-1.4-2-1-1 .8a4 4 0 0 1-2.1-2.1l.8-1-1-2z"/></svg>',
    x: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>',
    ok: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>',
    search: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="6.5"/><path d="M16 16l4 4"/></svg>',
    share: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1"/><path d="M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/></svg>',
    copy: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"/></svg>',
    room: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 10l9-6 9 6v10H3z"/><path d="M12 9v3m-2.5 0h5l-1 3h-3z"/></svg>'
  };
  // ссылка на товар: текущая страница + ?tovar=<товар>-<раздел> (раздел нужен API Тильды, чтобы отдать один товар).
  // По такой ссылке любая страница с rooms.js сама откроет окно товара (см. конец store.js).
  function mlLink(x, drop){
    const u = new URL(location.href); u.hash = '';
    if (drop) u.searchParams.delete('tovar'); else u.searchParams.set('tovar', x.id + (x.pu && x.pu[0] ? '-' + x.pu[0] : ''));
    return u.toString();
  }
  // host — контейнер (в него добавляется окно товара); grid-ы подключаются через shop.bind(grid)
  function mlShop(host){
    const esc = mlEsc, fmt = mlFmt, ICO = ML_ICO, byId = {};
    const priceHtml = x => x.p ? `${x.po ? `<s>${fmt(x.po)}</s>` : ''}${fmt(x.p)} <small>сом</small>` : '<span class="mc-ask">Цена по запросу</span>';
    const card = x => { byId[x.id] = x; return `<article class="mk-card" data-id="${x.id}" tabindex="0">
  <div class="mk-img">${x.i ? `<img src="${esc(x.i)}" alt="${esc(x.n)}" loading="lazy">` : '<span class="mc-noimg">нет фото</span>'}${x.po ? '<b class="mc-sale">скидка</b>' : ''}</div>
  ${x.b ? `<div class="mc-brand">${esc(x.b)}</div>` : ''}<h3>${esc(x.n)}</h3><div class="mk-sku">${x.s ? 'Арт. ' + esc(x.s) : ' '}</div>
  <div class="mk-buy"><div class="mk-price">${priceHtml(x)}</div><button type="button" class="mk-add">${x.p ? 'В корзину' : 'Спросить'}</button></div>
</article>`; };
    // калькулятор света с этим светильником — пока только бета (тест-сайт). Разделы: софиты, споты, треки, люстры, подвесы, потолочные, технические, бра
    // (первая строка — основной каталог, вторая — тестовый)
    const CALC = ['887994409951','418832749341','233961987274','919931700831','720977851371','414924395564','966295338414','178905467461',
      '358807290324','932832328304','623190802294','854660388604','172763925644','148755078384','944808288974','795872567454'];
    const calcUrl = x => typeof ML_BETA !== 'undefined' && x.p && (x.pu || []).some(p => CALC.includes(p)) && !/шинопровод|коннектор|заглушк|блок питания|драйвер|фиксатор|подвесной комплект|соединител/i.test(x.n)
      ? 'https://moonlight-kg.store/planner-beta-x7?svet=' + x.id + (x.s ? '&art=' + encodeURIComponent(x.s) : '') : '';
    // корзина Тильды; без цены или без корзины — WhatsApp
    const waLink = x => `https://wa.me/${ML_WA}?text=` + encodeURIComponent(`Здравствуйте! Интересует ${x.n}${x.s ? ` (арт. ${x.s})` : ''}
${mlLink(x)}`);
    function add(x, btn){
      if (x.p && window.tcart__addProduct){
        window.tcart__addProduct({name: x.n, price: x.p, img: x.i, sku: x.s, quantity: 1, uid: x.id});
        if (btn){ const t = btn.textContent; btn.classList.add('mk-done'); btn.innerHTML = ICO.ok + '<span>В корзине</span>'; setTimeout(() => { btn.classList.remove('mk-done'); btn.textContent = t; }, 1800); }
      } else window.open(waLink(x), '_blank', 'noopener');
    }
    function bind(grid){
      grid.addEventListener('click', e => {
        const el = e.target.closest('.mk-card'); if (!el || !byId[el.dataset.id]) return; const x = byId[el.dataset.id];
        if (e.target.closest('.mk-add')){ add(x, e.target.closest('.mk-add')); return; }
        open(x);
      });
      grid.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.classList.contains('mk-card')) e.target.click(); });
    }
    // окно товара
    const pop = D.createElement('div'); pop.className = 'mk-pop'; pop.hidden = true;
    pop.innerHTML = '<div class="mk-pop-bg"></div><div class="mk-pop-card" role="dialog" aria-modal="true"></div>';
    host.appendChild(pop);
    const pc = pop.querySelector('.mk-pop-card');
    function open(x){
      const gal = [x.i].concat(x.g || []).filter(Boolean);
      const room = (typeof ML_IN_ROOM !== 'undefined') && ML_IN_ROOM.find(r => r[0].test(x.n + ' ' + x.s));
      pc.dataset.id = x.id;
      pc.innerHTML = `<button type="button" class="mk-x" aria-label="Закрыть">${ICO.x}</button>
<div class="mc-pop-l"><div class="mk-pop-img">${gal[0] ? `<img src="${esc(gal[0])}" alt="${esc(x.n)}">` : '<span class="mc-noimg">нет фото</span>'}</div>
  ${gal.length > 1 ? `<div class="mc-thumbs">${gal.map((g, i) => `<button type="button" data-g="${i}" aria-label="Фото ${i + 1}"${i ? '' : ' class="on"'}><img src="${esc(g)}" alt="" loading="lazy"></button>`).join('')}</div>` : ''}</div>
<div class="mk-pop-info">
  <div class="mk-eye">${x.b ? `<b>${esc(x.b)}</b>` : ''}${x.s ? `<span>Арт. ${esc(x.s)}</span>` : ''}</div>
  <h2>${esc(x.n)}</h2>
  <div class="mk-pop-price">${priceHtml(x)}</div>
  <button type="button" class="mk-add mk-add-l">${x.p ? 'В корзину' : 'Узнать цену в WhatsApp'}</button>
  ${room ? `<a class="mk-wa mc-room" href="/#ml-room=${room[1]}.${room[2]}${room[4] ? '.' + room[4] : ''}">${ICO.room}<span>Посмотреть в интерьере · ${room[3]}</span></a>` : ''}
  ${calcUrl(x) ? `<a class="mk-wa mc-room" href="${esc(calcUrl(x))}" target="_blank" rel="noopener">${ICO.room}<span>Рассчитать для моей комнаты</span></a>` : ''}
  <a class="mk-wa" href="${waLink(x)}" target="_blank" rel="noopener">${ICO.wa}<span>Спросить в WhatsApp</span></a>
  <button type="button" class="mk-wa mk-share">${ICO.share}<span>Поделиться ссылкой</span></button>
  ${x.sp && x.sp.length ? `<div class="mk-specs-hd"><span>Характеристики</span><button type="button" class="mk-copy">${ICO.copy}<span>Скопировать характеристики</span></button></div><dl class="mk-specs">${x.sp.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join('')}</dl>` : ''}
  ${x.d ? `<p class="mc-descr">${esc(x.d)}</p>` : ''}
</div>`;
      pc.querySelector('.mk-x').onclick = close;
      pc.querySelector('.mk-add').onclick = e => add(x, e.currentTarget);
      pc.querySelector('.mk-share').onclick = e => share(x, e.currentTarget);
      const cp = pc.querySelector('.mk-copy'); if (cp) cp.onclick = e => copySpecs(x, e.currentTarget);
      try { history.replaceState(history.state, '', mlLink(x)); } catch (er){}
      const big = pc.querySelector('.mk-pop-img img');
      pc.querySelectorAll('.mc-thumbs button').forEach(b => b.onclick = () => {
        pc.querySelectorAll('.mc-thumbs button').forEach(t => t.classList.toggle('on', t === b));
        big.style.opacity = 0; const n = new Image(); n.onload = n.onerror = () => { big.src = gal[+b.dataset.g]; big.style.opacity = ''; }; n.src = gal[+b.dataset.g];
      });
      pop.hidden = false; D.documentElement.classList.add('mk-lock'); pc.scrollTop = 0;
      requestAnimationFrame(() => pop.classList.add('on'));
    }
    // телефон — системное меню «Поделиться» (WhatsApp, Telegram…), компьютер — копируем ссылку
    // копирование в буфер с подтверждением на самой кнопке
    async function copyText(text, btn, msg, ask){
      const sp = btn.querySelector('span'), t = sp.textContent;
      const done = () => { sp.textContent = msg; btn.classList.add('mk-done'); setTimeout(() => { sp.textContent = t; btn.classList.remove('mk-done'); }, 2000); };
      try { await navigator.clipboard.writeText(text); done(); }
      catch (er){ const ta = D.createElement('textarea'); ta.value = text; ta.style.cssText = 'position:fixed;opacity:0'; D.body.appendChild(ta); ta.select();
        try { if (!D.execCommand('copy')) throw 0; done(); } catch (e2){ prompt(ask, text); } ta.remove(); }
    }
    async function share(x, btn){
      const url = mlLink(x);
      if (navigator.share && matchMedia('(pointer:coarse)').matches){ try { await navigator.share({title: x.n, url}); } catch (er){} return; }
      copyText(url, btn, 'Ссылка скопирована', 'Ссылка на товар:');
    }
    // характеристики текстом: название, бренд/артикул, цена, строки «ключ: значение», ссылка — удобно вставить в мессенджер или смету
    function copySpecs(x, btn){
      const head = [x.b, x.s ? 'арт. ' + x.s : ''].filter(Boolean).join(', ');
      const top = [x.n, head, x.p ? 'Цена: ' + fmt(x.p).replace(/\s/g, ' ') + ' сом' : 'Цена: по запросу'].filter(Boolean);
      const sp = (x.sp || []).map(([k, v]) => k + ': ' + v);
      const NL = String.fromCharCode(10);
      copyText([top.join(NL), sp.join(NL), mlLink(x)].filter(Boolean).join(NL + NL), btn, 'Скопировано', 'Характеристики товара:');
    }
    function close(){ if (/[?&]tovar=/.test(location.search)) try { history.replaceState(history.state, '', mlLink(null, true)); } catch (er){}
      pop.classList.remove('on'); D.documentElement.classList.remove('mk-lock'); setTimeout(() => { pop.hidden = true; }, RM ? 0 : 260); }
    pop.querySelector('.mk-pop-bg').onclick = close;
    D.addEventListener('keydown', e => { if (e.key === 'Escape' && !pop.hidden) close(); });
    return {card, add, bind, open, isOpen: () => !pop.hidden, priceHtml};
  }
  // ---------- живой каталог Тильды: товары, разделы и описания берутся прямо из «Каталога товаров» проекта.
  // Страница сама сообщает свой раздел: родной блок каталога Тильды (ST340… и т.п.) кладёт в код var options={recid,storepart}.
  // На адресах /catalog/<uid>-<slug> Тильда подставляет раздел сама, на обычной странице — раздел, выбранный в настройках блока.
  const mlStore = (() => {
    const API = 'https://store.tildaapi.one/api/getproductslist/';
    const tx = D.createElement('textarea');
    const clean = s => { tx.innerHTML = String(s || '').replace(/<[^>]+>/g, ' '); return tx.value.replace(/\s+/g, ' ').trim(); };
    // характеристики: сначала родное поле Тильды «Характеристики», потом строки «Ключ: значение» из текста товара
    function specs(p){
      const out = [], seen = new Set();
      const push = (k, v) => { k = String(k || '').trim().replace(/,$/, '').replace(/,?\s+мм$/, ', мм'); v = String(v || '').trim();
        if (!k || !v || seen.has(k.toLowerCase()) || /^технические/i.test(k) || v.length > 80) return; seen.add(k.toLowerCase()); out.push([k, v]); };
      (p.characteristics || []).forEach(c => push(c.title, c.value));
      String(p.text || '').split(/<br\s*\/?>|<\/p>|<\/div>|<\/li>|\n/i).forEach(line => { const m = clean(line).match(/^([^:]{2,40}):\s*(.+)$/); if (m) push(m[1], m[2]); });
      return out.slice(0, 16);
    }
    // бренд: поле «Бренд» в карточке товара. Если пусто — пробуем узнать по названию (подсказка, лучше заполнять поле)
    const NORM = [['reluce', 'Reluce'], ['ambrella', 'Ambrella Light'], ['philips', 'PHILIPS'], ['st luce', 'ST Luce'], ['odeon', 'Odeon Light']];
    const GUESS = ['Reluce', 'Ambrella', 'EGLO', 'MLT', 'LUMINAIR', 'Maytoni', 'Odeon', 'Lumion', 'Novotech', 'PHILIPS', 'Geniled', 'ST Luce', 'Schneider',
      'Kranz', 'Arte Lamp', 'Citilux', 'Feron', 'Gauss', 'Elektrostandard', 'TOT', 'WESA', 'Crystal Lux', 'Vele Luce', 'Lightstar', 'Freya', 'Sonex', 'Loft It', 'Kink Light', 'Arlight'];
    function brand(p){
      const b = String(p.brand || '').trim();
      if (b){ const n = NORM.find(([k]) => b.toLowerCase().startsWith(k)); return n ? n[1] : b; }
      const t = p.title + ' ' + clean(p.text);
      const g = GUESS.find(x => new RegExp('(^|[^\\wА-я])' + x.replace(/ /g, '\\s') + '([^\\wА-я]|$)', 'i').test(t));
      if (!g) return '';
      const n = NORM.find(([k]) => g.toLowerCase().startsWith(k)); return n ? n[1] : g === 'Schneider' ? 'Schneider Electric' : g;
    }
    const num = v => Math.round(parseFloat(String(v || '0').replace(/[^\d.,]/g, '').replace(',', '.')) || 0);
    function item(p){
      let gal = []; try { gal = JSON.parse(p.gallery || '[]').map(g => g.img).filter(Boolean); } catch (e) {}
      const pr = num(p.price), po = num(p.priceold);
      const x = {id: String(p.uid), n: clean(p.title), b: brand(p), s: p.sku || '', p: pr, i: gal[0] || '', u: p.url || '', sp: specs(p),
        pu: (Array.isArray(p.partuids) ? p.partuids : String(p.partuids || '').match(/\d+/g) || []).map(String)};
      if (gal.length > 1) x.g = gal.slice(1, 6);
      if (po > pr) x.po = po;
      const d = clean(p.descr); if (d) x.d = d.slice(0, 300);
      return x;
    }
    // настройки родного блока каталога на этой странице
    // все родные блоки каталога страницы (их бывает несколько: /bloki_pitaniya — 24V и 48V)
    function optsAll(){
      const r = [], seen = {};
      for (const s of D.scripts){ const re = /var options=\{recid:'(\d+)',storepart:'(\d+)'/g; let m;
        while ((m = re.exec(s.textContent))) if (!seen[m[1]]){ seen[m[1]] = 1; r.push({rec: m[1], part: m[2]}); } }
      return r;
    }
    function opts(){ return optsAll()[0] || null; }
    const url = (part, rec, slice, size) => `${API}?storepartuid=${part}&recid=${rec}&getallparts=true&getpartinfo=true&getbreadcrumbs%5B%5D=parts&slice=${slice}&size=${size}`;
    // все товары раздела (с подразделами) + дерево разделов + крошки; size=1 — только сведения о разделе и первый товар
    async function load(part, rec, size){
      size = size || 500;
      let slice = 1, first = null; const items = [];
      for (let guard = 0; guard < 20; guard++){
        const r = await fetch(url(part, rec, slice, size)); if (!r.ok) throw new Error('store ' + r.status);
        const j = await r.json(); if (!first) first = j;
        (j.products || []).forEach(p => items.push(item(p)));
        if (size < 500 || !j.nextslice || j.nextslice == slice) break; slice = j.nextslice;
      }
      const flat = [], walk = (ps, par) => (ps || []).forEach(p => { flat.push(Object.assign({}, p, {parentuid: p.parentuid || par || ''})); walk(p.subparts, p.uid); });
      walk(first.parts);
      const parts = flat.filter(p => !p.hideonpublic).map(p => ({uid: String(p.uid), t: p.title, h: p.alias || '', img: p.img || '',
        d: p.description || '', par: String(p.parentuid || ''), root: !!p.root, sort: +p.sort || 0}));
      // Тильда отдаёт в разделе только товары, привязанные к нему самому или к подразделу «через родителя»:
      // подраздел, чьи товары привязаны лишь к нему (так «TOT Electric кашемир» в «Розетки TOT/WESA»), в ответ не попадает.
      // Такие подразделы догружаем отдельно (кроме корня «Все» — он и так отдаёт всё).
      const me = parts.find(p => p.uid === String(part));
      if (size >= 500 && me && !me.root){
        const under = uid => { for (let c = parts.find(p => p.uid === uid), g = 0; c && g++ < 8; c = parts.find(p => p.uid === c.par)) if (c.par === me.uid) return true; return false; };
        // догружаем ВСЕ подразделы: товар бывает привязан только к подразделу, даже если соседи по подразделу привязаны и к родителю
        // (так лампы Ambrella MR16 212102/181304 — только в «GU10», без «Лампочки»). Подразделов немного (до ~10), грузятся параллельно.
        const miss = parts.filter(p => under(p.uid));
        const seen = new Set(items.map(x => x.id));
        const extra = await Promise.all(miss.map(p => load.one(p.uid, rec).catch(() => [])));
        extra.forEach(arr => arr.forEach(x => { if (!seen.has(x.id)){ seen.add(x.id); items.push(x); } }));
      }
      return {info: first.partinfo || {}, crumbs: first.breadcrumbs || [], parts, total: Math.max(first.total || 0, items.length), items};
    }
    // только товары одного раздела, без дерева (для догрузки пропавших подразделов)
    load.one = async (part, rec) => { const out = [];
      for (let slice = 1, guard = 0; guard < 20; guard++){
        const r = await fetch(url(part, rec, slice, 500)); if (!r.ok) throw new Error('store ' + r.status);
        const j = await r.json(); (j.products || []).forEach(p => out.push(item(p)));
        if (!j.nextslice || j.nextslice == slice) break; slice = j.nextslice;
      }
      return out; };
    // прямые подразделы раздела по порядку из Тильды
    // (у разделов верхнего уровня parentuid пустой — они дети корня «Все»)
    const kids = (parts, uid) => { uid = String(uid); const r = parts.find(p => p.root), isRoot = !parts.some(p => p.uid === uid) || (r && r.uid === uid);
      return parts.filter(p => !p.root && (p.par === uid || (isRoot && !p.par))).sort((a, b) => a.sort - b.sort); };
    const rootOf = parts => parts.find(p => p.root);
    // к какому из прямых подразделов относится товар (с учётом вложенности глубже)
    function kidOf(parts, uid){
      const byId = {}; parts.forEach(p => byId[p.uid] = p);
      const ks = new Set(kids(parts, uid).map(k => k.uid));
      return x => { for (const pu of x.pu){ let c = byId[pu], g = 0; while (c && g++ < 8){ if (ks.has(c.uid)) return c.uid; c = byId[c.par]; } } return ''; };
    }
    // один товар по uid и разделу (для ссылок ?tovar=)
    async function one(uid, part){
      const r = await fetch(`https://store.tildaapi.one/api/getproduct/?productuid=${uid}&storepartuid=${part}`); if (!r.ok) throw new Error('store ' + r.status);
      const j = await r.json(); if (!j.product || typeof j.product !== 'object') return null;
      const x = item(j.product); if (!x.pu.length) x.pu = [String(part)]; return x;
    }
    return {opts, optsAll, load, kids, kidOf, rootOf, clean, one};
  })();
  // ссылка на товар ?tovar=<uid>-<раздел>: открываем окно товара поверх любой страницы
  (() => {
    let q = ''; try { q = new URL(location.href).searchParams.get('tovar') || ''; } catch (e){}
    const m = q.match(/^(\d+)-(\d+)$/); if (!m) return;
    const go = () => mlStore.one(m[1], m[2]).then(x => {
      if (x) mlShop(D.body).open(x);
      else { const u = new URL(location.href); u.searchParams.delete('tovar'); history.replaceState(history.state, '', u.toString()); }
    }).catch(e => console.warn("ml tovar", e));
    setTimeout(go, 300);
  })();
  // ---------- каталог: панель разделов слева + выезжающая шторка, товары Тильды справа
  // страницы, которые уже собраны на тест-сайте: ссылки живого сайта ведут на них (только на *.tilda.ws)
  const ML_LOCAL = {'/kranz_round': '/kranz', '/ourworks': '/ourworks'};
  // страницы категорий тест-сайта — те же адреса, что на живом
  'lustra lustra_potolok podvessvetilniki nastensvet nastolsvet tochechnye_svetilniki nakladnye_svetilniki svetilniki_gipsovye ulichnye_osveshchenie kommercheskie standart_lamp lamposhki lenta profil bloki_pitaniya umnye_datchiki termostaty shinoprovod_220 svet_220 magnit_shinoprovod magneticstandard magnet20 super5 stluceband eglo lyuchki atlas_design_karbon asfora_rozetki rita-mutlusan_bk totelectric wesa artgallery'.split(' ').forEach(s => { ML_LOCAL['/' + s] = '/' + s; });
  const mlLocal = h => { if (!/\.tilda\.ws$/.test(location.host)) return h;
    const m = String(h).match(/^https?:\/\/(?:www\.)?moonlight-kg\.store(\/[^?#]*)/); return m && ML_LOCAL[m[1]] ? ML_LOCAL[m[1]] : h; };
  D.addEventListener('click', e => { const a = e.target.closest && e.target.closest('a[href*="moonlight-kg.store/"]'); if (!a) return;
    const n = mlLocal(a.getAttribute('href')); if (n !== a.getAttribute('href')){ e.preventDefault(); e.stopPropagation(); location.href = n; } }, true);
  // «Контакты» (/podval): если блок контактов есть на странице — плавно к нему; на тест-сайте страницы /podval нет
  D.addEventListener('click', e => { const a = e.target.closest && e.target.closest('a[href$="/podval"]'); if (!a) return;
    const rec = [...D.querySelectorAll('.t-rec')].find(r => /контактная информация/i.test(r.textContent));
    if (rec){ e.preventDefault(); e.stopPropagation(); const hd = D.querySelector('.t3113__header, .tmenu-mobile'); window.scrollTo({top: rec.getBoundingClientRect().top + scrollY - (hd ? hd.offsetHeight : 80), behavior: 'smooth'}); }
    else if (/\.tilda\.ws$/.test(location.host)){ e.preventDefault(); location.href = 'https://moonlight-kg.store/podval'; } }, true);
  // ---------- правки меню шапки без переопубликации Тильды: пункт → один или несколько разделов магазина
  // «Блоки питания» вели в «Техническое освещение» (открывалось на софитах); в магазине это 3 раздела
  const ML_MENU_FIX = [{t: /^Блоки питания$/i, h: /216257319492/, to: [
    ['Блоки питания 24V', '/catalog/405424775834-bloki-pitaniya-24'],
    ['Блоки питания 48V', '/catalog/489156069464-bloki-pitaniya-48'],
    ['Драйвера', '/catalog/410768648694-draivera']]}];
  function mlFixMenu(){
    D.querySelectorAll('.t3113 a.t-menusub__link-item:not([data-mlfix])').forEach(a => {
      const f = ML_MENU_FIX.find(f => f.t.test(a.textContent.trim()) && f.h.test(a.getAttribute('href') || '')); if (!f) return;
      const li = a.closest('li'); let prev = li;
      f.to.forEach(([t, h], i) => { const n = i ? li.cloneNode(true) : li, b = n.querySelector('a');
        b.textContent = t; b.setAttribute('href', h); b.dataset.mlfix = '1'; if (i){ prev.after(n); prev = n; } });
    });
  }
  if (D.readyState === 'loading') D.addEventListener('DOMContentLoaded', mlFixMenu); else mlFixMenu();
  [800, 2500].forEach(t => setTimeout(mlFixMenu, t));
  function mlCatalog(){
    mlFixMenu();
    const rec2 = D.querySelector('.t-rec[data-record-type="2861"]');
    if (!rec2 || rec2.querySelector('.ml-cat')) return;
    const cat = rec2.querySelector('.t-catalog');
    const parts = cat && [...cat.querySelectorAll('.t-catalog__parts-above-item')];
    if (!cat || !parts.length) return false;   // каталог ещё не загрузился
    // разделы и подразделы — из меню шапки (первое вхождение каждого раздела)
    const groups = [], seen = new Set();
    const nice = t => t === t.toUpperCase() ? t.charAt(0) + t.slice(1).toLowerCase() : t;
    D.querySelectorAll('.t3113 li.t-menu-base__list-item').forEach(li => {
      const a = li.querySelector('.t-menu__link-item');
      const subs = [...li.querySelectorAll('a.t-menusub__link-item')];
      if (!a || !subs.length) return;
      const name = nice(a.textContent.trim()); if (!name || seen.has(name)) return; seen.add(name);
      groups.push({name, subs: subs.map(s => ({t: s.textContent.trim(), h: mlLocal(s.getAttribute('href') || '#')}))});
    });
    // бренды — из логотипов слайдера T738
    const brands = [...D.querySelectorAll('.t738__item')].map(it => {
      const a = it.querySelector('a'), i = it.querySelector('img'); const src = i && (i.getAttribute('data-original') || i.src);
      return src && !/empty\//.test(src) ? {h: a ? a.getAttribute('href') : '', src, alt: (i.alt || '').trim()} : null; }).filter((b, k, arr) => b && arr.findIndex(x => x && x.src === b.src) === k);
    const ICONS = [
      '<path d="M12 2v5M6 10h12M6 10l-2 5h5l-3-5m12 0l2 5h-5l3-5M12 7l-2 3h4l-2-3M9 15h6l-1 4h-4z"/>',            // люстра
      '<path d="M2 6h20M5 6v3m14-3v3M7 6l2 7m8-7l-2 7M8 13h3l-1 4h-1zm5 0h3l-1 4h-1z"/>',                             // шинопровод
      '<path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-4 10.5c.7.7 1 1.5 1 2.5h6c0-1 .3-1.8 1-2.5A6 6 0 0 0 12 3z"/>',         // лампа
      '<rect x="4" y="4" width="16" height="16" rx="4"/><circle cx="9.5" cy="12" r="1"/><circle cx="14.5" cy="12" r="1"/>', // розетка
      '<path d="M12 2v20M2 12h20M12 7l1.5 3.5L17 12l-3.5 1.5L12 17l-1.5-3.5L7 12l3.5-1.5z"/>'                          // звезда
    ];
    const ico = i => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[i] || ICONS[4]}</svg>`;
    const esc = s => String(s).replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'})[c]);
    const items = groups.map((g, i) => ({name: g.name, icon: Math.min(i, 3), n: g.subs.length + ' разделов', body:
      `<div class="ml-sh-links">${g.subs.map(s => `<a href="${esc(s.h)}">${esc(s.t)}<i aria-hidden="true">→</i></a>`).join('')}</div>`}));
    // бренды: у кого есть товары у нас — своя страница /brand?b=…, серии розеток — их страницы, остальные — сайт бренда
    const BR_PAGE = [[/stluce/i, 'st-luce'], [/LUMION/i, 'lumion'], [/reluce/i, 'reluce'], [/eglo\./i, 'eglo'], [/geniled/i, 'geniled'], [/maytoni/i, 'maytoni'],
      [/ODEON/i, 'odeon-light'], [/ambrella/i, 'ambrella-light'], [/tild3636-3835/, 'luminair']];
    const BR_SER = [[/kranz/i, '/kranz'], [/tild3661-3738/, '/totelectric']];
    brands.forEach(b => { const key = b.h + ' ' + b.src;
      const ser = BR_SER.find(r => r[0].test(key)); if (ser){ b.go = ser[1]; return; }
      const pg = BR_PAGE.find(r => r[0].test(key)); if (pg) b.slug = pg[1]; });
    const brandsBody = bidx => {
      const logos = brands.filter(b => !b.slug || !bidx || bidx[b.slug]);
      const has = new Set(logos.map(b => b.slug).filter(Boolean));
      const text = bidx ? Object.keys(bidx).filter(k => !has.has(k)) : [];
      const link = b => b.go ? `href="${esc(b.go)}"` : b.slug ? `href="/brand?b=${esc(b.slug)}"` : b.h ? `href="${esc(b.h)}" target="_blank" rel="noopener" class="ml-br-ext" title="Сайт бренда"` : '';
      return `<div class="ml-sh-brands">${logos.map(b => `<a ${link(b)}><img src="${esc(b.src)}" alt="${esc(b.alt || 'Бренд')}" loading="lazy"></a>`).join('')}${text.map(k => `<a href="/brand?b=${esc(k)}" class="ml-br-txt">${esc(bidx[k].t)}</a>`).join('')}</div>`;
    };
    const brandsItem = brands.length ? {name: 'Бренды', icon: 4, n: brands.length + ' брендов', body: brandsBody(null)} : null;
    if (brandsItem) items.push(brandsItem);
    const WA = 'https://wa.me/996500037733?text=' + encodeURIComponent('Здравствуйте! Помогите подобрать светильник');

    const box = D.createElement('div'); box.className = 'ml-cat';
    box.innerHTML = `<button type="button" class="ml-cat-open" aria-expanded="false">${ico(4)}<span>Каталог товаров</span><b aria-hidden="true">☰</b></button>
      <aside class="ml-cat-side" aria-label="Разделы каталога"><div class="ml-cat-panel">
        <div class="ml-cat-hd"><span data-mlt="cat.title">Каталог</span><button type="button" class="ml-cat-x" aria-label="Закрыть">✕</button></div>
        <ul class="ml-cat-list">${items.map((it, i) => `<li><button type="button" class="ml-cat-row" data-i="${i}" aria-expanded="false">${ico(it.icon)}<span>${esc(it.name)}<small>${it.n}</small></span><i aria-hidden="true">›</i></button>
          <div class="ml-cat-acc">${it.body}</div></li>`).join('')}</ul>
        <a class="ml-cat-help" href="${WA}" target="_blank" rel="noopener"><b data-mlt="cat.help1">Не нашли нужное?</b><span data-mlt="cat.help2">Подберём свет под ваш проект — напишите в WhatsApp</span></a>
      </div>
      <div class="ml-sh" role="region" aria-live="polite"><div class="ml-sh-in"></div></div></aside>
      <div class="ml-cat-main"><div class="ml-cat-top"><div class="ml-cat-ttl">Товары</div><div class="ml-chips-w"><button type="button" class="ml-chips-ar l" aria-label="Прокрутить фильтры влево"><svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10 3L5 8l5 5"/></svg></button><div class="ml-chips" role="tablist" aria-label="Фильтр товаров"></div><button type="button" class="ml-chips-ar r" aria-label="Прокрутить фильтры вправо"><svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 3l5 5-5 5"/></svg></button></div></div></div>
      <div class="ml-cat-dim"></div>`;
    const main = box.querySelector('.ml-cat-main'), sh = box.querySelector('.ml-sh'), shIn = sh.firstChild, side = box.querySelector('.ml-cat-side');
    if (brandsItem) fetch(BASE + 'brands/index.json').then(r => r.json()).then(bidx => {
      brandsItem.body = brandsBody(bidx); brandsItem.n = (brandsItem.body.match(/<a /g) || []).length + ' брендов';
      const k = items.indexOf(brandsItem), li = box.querySelectorAll('.ml-cat-list > li')[k];
      if (li){ li.querySelector('.ml-cat-acc').innerHTML = brandsItem.body; li.querySelector('small').textContent = brandsItem.n; }
    }).catch(() => {});
    cat.before(box); main.appendChild(cat);
    // чипсы = наши разделы (те же данные, что у страниц категорий), товары рисуем сами:
    // фильтрация Тильды на главной ломается (после клика она перерисовывает строку подразделов, назад не возвращается)
    const chips = box.querySelector('.ml-chips');
    cat.style.display = 'none';
    if (/tfc_storepartnav|tfc_div/.test(location.search) || /tstore/.test(location.hash)) history.replaceState(null, '', location.pathname);
    const hc = D.createElement('div'); hc.className = 'ml-hc'; main.appendChild(hc);
    const shop = mlShop(D.body), HPAGE = 12, cache = {};
    hc.innerHTML = '<div class="ml-hc-hd"></div><div class="mk-grid ml-hc-grid"></div><div class="mc-more-w ml-hc-more" hidden><button type="button" class="mc-more"></button></div>';
    const hd = hc.firstChild, grid = hc.querySelector('.ml-hc-grid'), moreW = hc.querySelector('.ml-hc-more');
    shop.bind(grid);
    let idx = null, curSlug = 'all', shown = HPAGE, req = 0;
    const pick = slug => { chips.querySelectorAll('button').forEach(x => { const on = x.dataset.s === slug; x.classList.toggle('on', on); x.setAttribute('aria-selected', on);
      if (on && chips.scrollWidth > chips.clientWidth) chips.scrollTo({left: chips.scrollLeft + x.getBoundingClientRect().left - chips.getBoundingClientRect().left - (chips.clientWidth - x.offsetWidth) / 2, behavior: RM ? 'auto' : 'smooth'}); }); };
    const anim = () => { if (!RM){ grid.classList.remove('mk-in'); void grid.offsetWidth; grid.classList.add('mk-in'); } };
    function overview(){
      curSlug = 'all'; pick('all'); moreW.hidden = true; grid.classList.add('ml-hc-tiles');
      const ks = Object.keys(idx), total = ks.reduce((s, k) => s + idx[k].n, 0);
      hd.innerHTML = `<b>Все разделы</b><span>${ks.length} ${mlPlural(ks.length, 'раздел', 'раздела', 'разделов')} · ${mlFmt(total)} ${mlPlural(total, 'товар', 'товара', 'товаров')}</span>`;
      grid.innerHTML = ks.map(k => { const c = idx[k]; return `<a class="mk-card ml-hc-tile" href="${esc(c.h || '/' + k)}" data-s="${k}">
  <div class="mk-img">${c.i ? `<img src="${esc(c.i)}" alt="" loading="lazy">` : ''}</div><h3>${esc(c.t)}</h3>
  <div class="mk-sku">${c.n} ${mlPlural(c.n, 'товар', 'товара', 'товаров')}</div></a>`; }).join('') + extraTiles();
      anim();
    }
    // доп. плитки «Бренды» и «Подберём свет» — добивают последний ряд (26 разделов + 2 = ровно 4 и 2 колонки)
    function extraTiles(){
      const br = items[items.length - 1] || {}, logos = [...String(br.body || '').matchAll(/<img[^>]+src="([^"]+)"/g)].slice(0, 4).map(m => `<i><img src="${m[1]}" alt="" loading="lazy"></i>`).join('');
      return (br.name !== 'Бренды' ? '' : `<button type="button" class="mk-card ml-hc-x ml-hc-br"><div class="mk-img"><div class="ml-hc-logos">${logos}</div></div><h3>Бренды<i aria-hidden="true">→</i></h3><div class="mk-sku">${esc(String(br.n || ''))}</div></button>`)
        + `<a class="mk-card ml-hc-x ml-hc-wa" href="https://wa.me/996500037733?text=${encodeURIComponent('Здравствуйте! Помогите подобрать свет')}" target="_blank" rel="noopener"><div class="mk-img"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2c-1.5 0-3-.4-4.3-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5c-.2 0-.4.1-.7.3-.2.3-.9.9-.9 2.2s.9 2.5 1 2.7c.1.2 1.8 2.8 4.4 3.9 1.6.7 2.3.8 3.1.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.1-.2-.2-.5-.3Z"/></svg></div><h3><span data-mlt="cat.help1">Не нашли нужное?</span><i aria-hidden="true">↗</i></h3><div class="mk-sku" data-mlt="cat.wa">Подберём свет в WhatsApp</div></a>`;
    }
    function draw(again){
      const d = cache[curSlug], list = d.items, part = list.slice(0, shown);
      grid.innerHTML = part.map(shop.card).join('');
      grid.querySelectorAll('.mk-card').forEach((el, i) => el.style.setProperty('--d', (again ? i % 8 : Math.max(0, i - shown + HPAGE) % 8) * 40 + 'ms'));
      moreW.hidden = list.length <= shown;
      moreW.firstChild.textContent = `Показать ещё ${Math.min(HPAGE, list.length - shown)} из ${list.length - shown}`;
      if (again) anim(); else grid.classList.remove('mk-in');
    }
    function hcShow(slug){
      if (slug === 'all' || !idx[slug]){ overview(); return; }
      curSlug = slug; shown = HPAGE; pick(slug); grid.classList.remove('ml-hc-tiles');
      const c = idx[slug];
      hd.innerHTML = `<b>${esc(c.t)}</b><span>${c.n} ${mlPlural(c.n, 'товар', 'товара', 'товаров')}</span><a href="${esc(c.h || '/' + slug)}">Весь раздел<i aria-hidden="true">→</i></a>`;
      if (cache[slug]){ draw(true); return; }
      const my = ++req; grid.innerHTML = '<div class="mk-load ml-hc-load">Загружаем…</div>'; moreW.hidden = true;
      (so ? mlStore.load(slug, so.rec).then(st => ({items: st.items})) : fetch(BASE + 'cats/' + slug + '.json').then(r => r.json())).then(d => { cache[slug] = d; if (my === req && curSlug === slug) draw(true); })
        .catch(() => { if (my === req) grid.innerHTML = '<div class="mk-load ml-hc-load">Не удалось загрузить товары. Попробуйте ещё раз.</div>'; });
    }
    moreW.firstChild.onclick = () => { const y = scrollY; shown += HPAGE; draw(false); scrollTo(0, y); };
    grid.addEventListener('click', e => { if (e.target.closest('.ml-hc-br')){ const bi = rows.length - 1;
        if (wide()){ show(bi); side.scrollIntoView({behavior: RM ? 'auto' : 'smooth', block: 'center'}); }
        else { drawer(true); if (!rows[bi].parentNode.classList.contains('open')) rows[bi].click(); } return; } });
    grid.addEventListener('click', e => { const t = e.target.closest('.ml-hc-tile'); if (t && !e.ctrlKey && !e.metaKey && !e.shiftKey){ e.preventDefault(); hcShow(t.dataset.s);
      const top = hc.getBoundingClientRect().top; if (top < 0) scrollBy({top: top - ((D.querySelector('.t3113__header') || {}).offsetHeight || 80) - 70, behavior: RM ? 'auto' : 'smooth'}); } });
    chips.addEventListener('click', e => { const b = e.target.closest('button'); if (b && !chips.classList.contains('drag')) hcShow(b.dataset.s); });
    grid.innerHTML = '<div class="mk-load ml-hc-load">Загружаем каталог…</div>';
    // живой режим: разделы верхнего уровня из «Каталога товаров» Тильды (порядок, названия, картинки — оттуда же)
    const so = mlStore.opts();
    const liveIdx = () => mlStore.load(so.part, so.rec, 1).then(st => {
      const tops = mlStore.kids(st.parts, so.part), j = {};
      return Promise.all(tops.map(t => mlStore.load(t.uid, so.rec, 1).then(r => { if (r.total) j[t.uid] = {t: t.t, n: r.total, i: t.img || (r.items[0] || {}).i || '', h: t.h}; }, () => {})))
        .then(() => { const o = {}; tops.forEach(t => { if (j[t.uid]) o[t.uid] = j[t.uid]; }); return o; });
    });
    (so ? liveIdx() : fetch(BASE + 'cats/index.json').then(r => r.json())).then(j => {
      idx = j;
      chips.innerHTML = [['all', 'Все разделы']].concat(Object.keys(j).map(k => [k, j[k].t])).map(([k, t]) => `<button type="button" role="tab" data-s="${k}">${esc(t)}</button>`).join('');
      overview(); arrows();
    }).catch(() => { cat.style.display = ''; hc.remove(); });
    // ПК: строку фильтров листают стрелками и перетаскиванием мышью
    const cw = box.querySelector('.ml-chips-w'), arL = cw.querySelector('.l'), arR = cw.querySelector('.r');
    const arrows = () => { const max = chips.scrollWidth - chips.clientWidth - 2;
      cw.classList.toggle('can-l', chips.scrollLeft > 2); cw.classList.toggle('can-r', chips.scrollLeft < max); };
    const step = d => chips.scrollBy({left: d * chips.clientWidth * .7, behavior: RM ? 'auto' : 'smooth'});
    arL.onclick = () => step(-1); arR.onclick = () => step(1);
    chips.addEventListener('scroll', arrows, {passive: true}); addEventListener('resize', arrows); arrows();
    let drag = null;
    chips.addEventListener('pointerdown', e => { if (e.pointerType === 'mouse' && e.button === 0) drag = {x: e.clientX, s: chips.scrollLeft, moved: false}; });
    addEventListener('pointermove', e => { if (!drag) return; const dx = e.clientX - drag.x;
      if (Math.abs(dx) > 5){ drag.moved = true; chips.classList.add('drag'); } if (drag.moved) chips.scrollLeft = drag.s - dx; });
    addEventListener('pointerup', () => { if (drag && drag.moved) setTimeout(() => chips.classList.remove('drag'), 0); drag = null; });
    chips.addEventListener('click', e => { if (chips.classList.contains('drag')){ e.stopPropagation(); e.preventDefault(); } }, true);
    // шторка (ПК: по наведению/клику) и аккордеон (телефон, внутри выезжающей панели)
    const rows = [...box.querySelectorAll('.ml-cat-row')];
    const wide = () => innerWidth > 980;
    let cur = -1, tOpen = 0, tClose = 0;
    function show(i){
      clearTimeout(tClose); if (i === cur) return; cur = i;
      rows.forEach((r, k) => { r.classList.toggle('on', k === i); r.setAttribute('aria-expanded', k === i); });
      const it = items[i];
      shIn.innerHTML = `<div class="ml-sh-hd"><span>${ico(it.icon)}</span><div><b>${esc(it.name)}</b><small>${it.n}</small></div></div>${it.body}`;
      sh.classList.remove('in'); void sh.offsetWidth; sh.classList.add('open', 'in');
    }
    function hide(){ cur = -1; sh.classList.remove('open', 'in'); rows.forEach(r => { r.classList.remove('on'); r.setAttribute('aria-expanded', 'false'); }); }
    rows.forEach((r, i) => {
      r.addEventListener('pointerenter', e => { if (!wide() || e.pointerType !== 'mouse') return; clearTimeout(tOpen); tOpen = setTimeout(() => show(i), cur < 0 ? 60 : 140); });
      r.addEventListener('click', () => {
        if (wide()){ cur === i ? hide() : show(i); return; }
        const li = r.parentNode, open = !li.classList.contains('open');
        box.querySelectorAll('.ml-cat-list li.open').forEach(x => { x.classList.remove('open'); x.firstElementChild.setAttribute('aria-expanded', 'false'); });
        if (open){ li.classList.add('open'); r.setAttribute('aria-expanded', 'true'); }
      });
    });
    side.addEventListener('pointerleave', e => { if (e.pointerType === 'mouse'){ clearTimeout(tOpen); tClose = setTimeout(hide, 260); } });
    side.addEventListener('pointerenter', () => clearTimeout(tClose));
    D.addEventListener('keydown', e => { if (e.key === 'Escape'){ hide(); drawer(false); } });
    // телефон: панель выезжает слева
    const openBtn = box.querySelector('.ml-cat-open');
    function drawer(on){ box.classList.toggle('drawer', on); openBtn.setAttribute('aria-expanded', on); D.documentElement.classList.toggle('ml-noscroll', on); }
    openBtn.onclick = () => drawer(true);
    box.querySelector('.ml-cat-x').onclick = () => drawer(false);
    box.querySelector('.ml-cat-dim').onclick = () => drawer(false);
    addEventListener('resize', () => { if (wide()) drawer(false); else hide(); });
    return true;
  }
  // валюта: в тестовом проекте Тильды стоит «$» — показываем «сом» справа, как на живом сайте
  // (если в настройках проекта поставить «Сом», это просто перестанет срабатывать)
  function mlCurrency(rootEl){
    (rootEl || D).querySelectorAll('[class*="price-currency"]').forEach(el => {
      if (el.textContent.trim() !== '$') return;
      el.textContent = 'сом'; el.classList.add('ml-cur');
      const val = el.parentNode && el.parentNode.querySelector('[class*="price-value"]');
      if (val && (el.compareDocumentPosition(val) & Node.DOCUMENT_POSITION_FOLLOWING)) val.after(el);
    });
  }
  mlCurrency();
  { let qd = 0; new MutationObserver(() => { if (!qd) qd = requestAnimationFrame(() => { qd = 0; mlCurrency(); }); })
      .observe(D.body, {childList: true, subtree: true}); }
  // каталог выше блока «Включите свет в комнате»
  { const rc = D.querySelector('.t-rec[data-record-type="2861"]'), rr = D.getElementById('ml-rooms'), rrRec = rr && rr.closest('.t-rec');
    if (rc && rrRec && (rrRec.compareDocumentPosition(rc) & Node.DOCUMENT_POSITION_FOLLOWING)) rrRec.before(rc); }
  // разделы теперь в панели каталога — верхнюю строку меню шапки прячем (только если каталог на странице)
  if (D.querySelector('.t-rec[data-record-type="2861"]')) root.classList.add('ml-cat-page');
  if (mlCatalog() === false){ let tries = 0; const iv = setInterval(() => { if (mlCatalog() !== false || ++tries > 40) clearInterval(iv); }, 400); }
  // ссылка «Каталог» со страницы товара: /#ml-catalog
  if (location.hash === '#ml-catalog'){ const rc = D.querySelector('.t-rec[data-record-type="2861"]');
    if (rc){ history.replaceState(null, '', location.pathname + location.search);
      const go = () => scrollTo({top: rc.getBoundingClientRect().top + scrollY - ((D.querySelector('.t3113__header') || {}).offsetHeight || 80)});
      setTimeout(go, 500); setTimeout(go, 1600); } }
  // ---------- карточка товара: всплывающее окно каталога Тильды в фирменном стиле
  // светильники, которые есть в живых комнатах: [проверка по названию, комната, проход]
  const ML_IN_ROOM = [
    [/CAPRAROLA/i, 'kitchen', 'pend', 'Кухня'],
    [/LH55114/i, 'bedroom', 'pend', 'Спальня'],
    [/VISERBELLA/i, 'bedroom', 'table', 'Спальня'],
    [/CONIVARINO/i, 'living', 'floor_up', 'Гостиная'],
    [/LH53263/i, 'living', 'chand', 'Гостиная'],
    [/LH53266/i, 'living', 'sconce', 'Гостиная'],
    [/PEGUERA/i, 'bath', 'mirror', 'Ванная'],
    [/TN6630/i, 'bath', 'down', 'Ванная'],
    [/NARICES/i, 'office', 'table', 'Кабинет'],
  ];
  // люстры, которые можно повесить в комнату вместо исходной (5-й элемент — код варианта)
  if (typeof ML_SWAP !== 'undefined') Object.entries(ML_SWAP).forEach(([rid, sw]) => sw.items.forEach(it => {
    if (it.dir) ML_IN_ROOM.push([new RegExp('(^|[^\\w])' + it.code.replace(/[\/]/g, '.') + '($|[^\\w])', 'i'), rid, sw.light, sw.room, it.code]);
  }));
  const ML_BRANDS = /\b(EGLO|Ambrella|Maytoni|ST Luce|LUMINAIR|MODERNI|Geniled|Feron|Arte Lamp|Odeon|Favourite|Lightstar|Novotech|Citilux|Freya|Sonex|MLT)\b/i;
  const ppEsc = s => String(s).replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'})[c]);
  const PP_ICO = {
    wa: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 20l1.3-4A8 8 0 1 1 8 18.7z"/><path d="M9 9.5c0 3 2.5 5.5 5.5 5.5l1.2-1.4-2-1-1 .8a4 4 0 0 1-2.1-2.1l.8-1-1-2z"/></svg>',
    room: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 10l9-6 9 6v10H3z"/><path d="M12 9v3m-2.5 0h5l-1 3h-3z"/></svg>',
    zoom: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6"/><path d="M15 15l5 5M10.5 8v5M8 10.5h5"/></svg>'
  };
  function mlProduct(pp){
    const info = pp.querySelector('.t-catalog__prod-popup__info'); if (!info) return;
    const nameEl = pp.querySelector('.t-catalog__prod-popup__name'); const name = nameEl ? nameEl.textContent.trim() : '';
    if (!name || pp.dataset.mlFor === name) return;
    pp.dataset.mlFor = name;
    pp.querySelectorAll('.ml-pp').forEach(e => e.remove());
    pp.classList.add('ml-pp-on');
    const sku = ((pp.querySelector('.t-catalog__prod-popup__sku') || {}).textContent || '').replace(/Артикул:?/i, '').trim();
    const bm = name.match(ML_BRANDS);
    const brandTxt = ((pp.querySelector('.t-catalog__prod-popup__brand') || {}).textContent || '').trim() || (bm ? bm[1] : '');
    // надзаголовок: бренд · артикул
    const tw = pp.querySelector('.t-catalog__prod-popup__title-wrapper');
    if (tw && (brandTxt || sku)){
      const eb = D.createElement('div'); eb.className = 'ml-pp ml-pp-eye';
      eb.innerHTML = (brandTxt ? `<b>${ppEsc(brandTxt)}</b>` : '') + (sku ? `<span>Артикул ${ppEsc(sku)}</span>` : '');
      tw.prepend(eb);
    }
    // кнопки: WhatsApp и «в интерьере»
    const room = ML_IN_ROOM.find(r => r[0].test(name));
    const wa = 'https://wa.me/996500037733?text=' + encodeURIComponent(`Здравствуйте! Интересует ${name}${sku ? ' (арт. ' + sku + ')' : ''}\n${location.href}`);
    const acts = D.createElement('div'); acts.className = 'ml-pp ml-pp-acts';
    const roomInner = room ? `${PP_ICO.room}<span>Посмотреть в интерьере<small>${room[3]} · включим только его</small></span>` : '';
    acts.innerHTML = (room ? (D.getElementById('ml-rooms') ? `<button type="button" class="ml-pp-room">${roomInner}</button>`
        : `<a class="ml-pp-room" href="/#ml-room=${room[1]}.${room[2]}${room[4] ? '.' + room[4] : ''}">${roomInner}</a>`) : '') +
      `<a class="ml-pp-wa" href="${wa}" target="_blank" rel="noopener">${PP_ICO.wa}<span>Спросить в WhatsApp</span></a>`;
    const bw = pp.querySelector('.t-catalog__prod-popup__btn-wrapper'); (bw || info).after(acts);
    const rb = acts.querySelector('.ml-pp-room');
    if (rb && rb.tagName === 'BUTTON') rb.onclick = () => {
      const pop = pp.closest('.t-popup'), x = pop && pop.querySelector('.t-popup__close');
      if (x) x.click();
      setTimeout(() => {
        const r = D.getElementById('ml-rooms'); if (!r) return;
        const y = r.getBoundingClientRect().top + scrollY - ((D.querySelector('.t3113__header') || {}).offsetHeight || 80);
        scrollTo({top: y, behavior: RM ? 'auto' : 'smooth'});
        if (window.lrShow) window.lrShow(room[1], room[2], room[4]);
      }, 350);
    };
    // характеристики: строки «Ключ: значение» из описания → аккуратная таблица
    const all = pp.querySelector('.js-catalog-prod-all-text');
    const rows = [], text = [];
    if (all){
      all.innerHTML.split(/<br\s*\/?>|<\/p>|<\/div>/i).map(h => { const t = D.createElement('div'); t.innerHTML = h; return t.textContent.replace(/\s+/g, ' ').trim(); })
        .filter(Boolean).forEach(l => {
          if (/^технические характеристики:?$|^характеристики:?$/i.test(l)) return;
          const m = l.match(/^([^:]{2,40}):\s*(.+)$/);
          if (m) rows.push([m[1].trim(), m[2].trim().replace(/^е(\d)/i, 'E$1').replace(/^E(\d+)\s*[*xх×]\s*(\d+)$/i, '$2×E$1')]); else text.push(l);
        });
    }
    pp.querySelectorAll('.js-catalog-prod-all-charcs p').forEach(p => { const m = p.textContent.trim().match(/^([^:]{2,40}):\s*(.+)$/); if (m) rows.push([m[1].trim(), m[2].trim()]); });
    if (rows.length || text.length){
      const sp = D.createElement('div'); sp.className = 'ml-pp ml-pp-specs';
      sp.innerHTML = (text.length ? `<p class="ml-pp-txt">${text.map(ppEsc).join('<br>')}</p>` : '') +
        (rows.length ? `<div class="ml-pp-h">Характеристики</div><dl>${rows.map(([k, v]) => `<div><dt>${ppEsc(k)}</dt><dd>${ppEsc(v)}</dd></div>`).join('')}</dl>` : '');
      acts.after(sp);
      pp.classList.add('ml-pp-hastxt');
    }
    const help = D.createElement('div'); help.className = 'ml-pp ml-pp-help';
    help.innerHTML = `<span>Подберём лампы, рассчитаем свет для вашей комнаты и подскажем по монтажу.</span><a href="${wa}" target="_blank" rel="noopener">Написать консультанту →</a>`;
    (pp.querySelector('.ml-pp-specs') || acts).after(help);
    // фото: мягкое «пятно света» за товаром + лупа по наведению
    const col = pp.querySelector('.t-catalog__prod-popup__col-left');
    if (col && !col.querySelector('.ml-pp-zoomhint')){
      const h = D.createElement('div'); h.className = 'ml-pp ml-pp-zoomhint'; h.innerHTML = PP_ICO.zoom + '<span>наведите, чтобы рассмотреть</span>'; col.appendChild(h);
    }
    pp.querySelectorAll('.t-catalog__prod-popup__col-left img').forEach(img => {
      if (img.dataset.mlZoom) return; img.dataset.mlZoom = 1;
      const box = img.parentElement;
      box.addEventListener('pointermove', e => { if (e.pointerType !== 'mouse') return; const r = box.getBoundingClientRect();
        img.style.transformOrigin = `${((e.clientX - r.left) / r.width * 100).toFixed(1)}% ${((e.clientY - r.top) / r.height * 100).toFixed(1)}%`; img.classList.add('ml-zoomed'); });
      box.addEventListener('pointerleave', () => img.classList.remove('ml-zoomed'));
    });
  }
  // своя шапка на странице товара: назад · логотип · каталог, WhatsApp, корзина
  function mlTpBar(){
    let bar = D.querySelector('.ml-tp-bar');
    if (!bar){
      bar = D.createElement('div'); bar.className = 'ml-tp-bar';
      const back = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg>';
      const cat = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><rect x="4" y="4" width="6.5" height="6.5" rx="1.5"/><rect x="13.5" y="4" width="6.5" height="6.5" rx="1.5"/><rect x="4" y="13.5" width="6.5" height="6.5" rx="1.5"/><rect x="13.5" y="13.5" width="6.5" height="6.5" rx="1.5"/></svg>';
      const cart = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 8h14l-1.2 11.2a1 1 0 0 1-1 .8H7.2a1 1 0 0 1-1-.8z"/><path d="M9 10V7a3 3 0 0 1 6 0v3"/></svg>';
      bar.innerHTML = `<a class="ml-tp-l" href="/">${back}<span class="ml-tp-txt">Назад</span></a>` +
        `<a class="ml-tp-logo" href="/" aria-label="Moonlight — на главную"><i class="ml-hlogo-w"></i><span class="ml-hlogo-s">профессиональное освещение</span></a>` +
        `<div class="ml-tp-r"><a href="/#ml-catalog">${cat}<span class="ml-tp-txt">Каталог</span></a>` +
        `<a href="https://wa.me/996500037733" target="_blank" rel="noopener" aria-label="WhatsApp">${PP_ICO.wa}</a>` +
        `<button type="button" class="ml-tp-cart" aria-label="Корзина">${cart}<b></b></button></div>`;
      // «Назад»: вернуться, если пришли с нашего сайта, иначе на главную
      bar.querySelector('.ml-tp-l').onclick = e => { if (D.referrer && new URL(D.referrer).host === location.host && history.length > 1){ e.preventDefault(); history.back(); } };
      bar.querySelector('.ml-tp-cart').onclick = () => { if (window.tcart__openCart) window.tcart__openCart(); };
      D.body.prepend(bar);
      // логотип подсвечивается курсором, как в шапке главной
      const lit = [...bar.querySelectorAll('.ml-tp-logo > *')];
      D.addEventListener('pointermove', e => { if (e.pointerType !== 'mouse') return;
        lit.forEach(el => { const b = el.getBoundingClientRect(); if (!b.width) return; el.style.setProperty('--bx', (e.clientX - b.left) + 'px'); el.style.setProperty('--by', (e.clientY - b.top) + 'px'); }); }, {passive:true});
    }
    const n = window.tcart && window.tcart.total ? String(window.tcart.total) : '';
    const b = bar.querySelector('.ml-tp-cart b'); if (b.textContent !== n) b.textContent = n;
  }
  // отдельная страница товара /tproduct/…: та же карточка, корень — .t-container внутри сниппета
  { let q = 0; const scan = () => { q = 0; D.querySelectorAll('.t-catalog__product-popup').forEach(mlProduct);
      D.querySelectorAll('.t-catalog__product-snippet > .t-container').forEach(c => { D.documentElement.classList.add('ml-tproduct'); mlProduct(c); mlTpBar(); }); };
    new MutationObserver(() => { if (!q) q = requestAnimationFrame(scan); }).observe(D.body, {childList: true, subtree: true, characterData: true}); scan(); }
  // ---------- страница серии KRANZ ROUND на тест-сайте: <div id="ml-kranz"></div>; данные — rooms/kranz/data.json
  (function mlKranz(){
    // серии по адресу страницы: на всех страницах тест-сайта один и тот же блок <div id="ml-cat"></div>
    const SER_BY_PATH = {kranz_round: 'kranz', kranz: 'kranz', atlas_design_karbon: 'atlas', asfora_rozetki: 'asfora', artgallery: 'artgallery', totelectric: 'tot', wesa: 'wesa', 'rita-mutlusan_bk': 'rita'};
    const cat = D.getElementById('ml-cat'), pth = location.pathname.replace(/^\/|\/$/g, '').replace(/^new-/, ''); // new-* — репетиция переноса
    const host = D.getElementById('ml-kranz') || D.getElementById('ml-series') || (cat && !cat.dataset.cat && SER_BY_PATH[pth] ? cat : null);
    if (!host || host.dataset.on) return; host.dataset.on = 1; host.classList.add('mk-root');
    const SID = host.id === 'ml-kranz' ? 'kranz' : host.id === 'ml-cat' ? SER_BY_PATH[pth] : (host.dataset.s || '');
    if (SID === 'kranz') host.classList.add('mk-kr');
    const esc = s => String(s).replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'})[c]);
    const plural = (n, a, b, c) => { n = Math.abs(n) % 100; const d = n % 10; return n > 10 && n < 20 ? c : d === 1 ? a : d > 1 && d < 5 ? b : c; };
    const fmt = n => n.toLocaleString('ru-RU').replace(/ /g, ' ');
    const WA = '996500037733';
    const ICO = {
      wa: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 20l1.3-4A8 8 0 1 1 8 18.7z"/><path d="M9 9.5c0 3 2.5 5.5 5.5 5.5l1.2-1.4-2-1-1 .8a4 4 0 0 1-2.1-2.1l.8-1-1-2z"/></svg>',
      x: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>',
      ok: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>'
    };
    host.innerHTML = '<div class="mk-load">Загружаем серию…</div>';
    // шапка Тильды фиксированная: отступ сверху, чтобы крошки не уходили под неё
    const pad = () => { const h = D.querySelector('.t3113__header'); if (!h) return;
      const over = h.getBoundingClientRect().bottom - host.getBoundingClientRect().top;
      host.style.paddingTop = Math.max(28, Math.round(over + 24)) + 'px'; };
    if (scrollY < 5){ pad(); setTimeout(pad, 800); }
    addEventListener('resize', () => { if (scrollY < 5) pad(); });
    // живой режим (основной сайт): на странице есть родные блоки каталога (по одному на цвет) → прячем их,
    // а цены/фото/ссылки берём из каталога по номеру товара; удалённых из каталога товаров в серии нет. Нет ответа — снимок как есть.
    const NAT = [...D.scripts].map(s => (s.textContent.match(/var options=\{recid:'(\d+)',storepart:'(\d+)'/) || []).slice(1)).filter(a => a.length);
    NAT.forEach(([rec]) => { const r = D.getElementById('rec' + rec); if (r) r.style.display = 'none'; });
    // родных блоков нет → берём всю серию по разделу каталога основного сайта (API не проверяет recid; раздел отдаёт и все подразделы-цвета)
    // (подраздел «TOT Electric кашемир» в ответ общего раздела не попадает — берём его отдельно)
    const SER_PART = {atlas: ['303531458144'], asfora: ['675596691984'], artgallery: ['284480547584'], tot: ['769729352204', '867039691354'], wesa: ['769729352204'], rita: ['766249330052'], kranz: ['926680127194']};
    if (!NAT.length && SER_PART[SID]) SER_PART[SID].forEach(part => NAT.push(['1', part]));
    const live = (data, lives) => {
      if (lives.some(l => !l)) return data;
      const by = {}; lives.forEach(l => l.items.forEach(x => { by[x.id] = x; }));
      if (!Object.keys(by).length) return data;
      data.items.forEach(x => Object.keys(x.c).forEach(col => {
        const v = x.c[col], y = by[String(v.id)];
        if (!y){ delete x.c[col]; return; }
        v.p = y.p; if (y.po) v.po = y.po; else delete v.po; if (y.i) v.i = y.i; if (y.u) v.u = y.u; if (y.s) v.s = y.s;
      }));
      data.items = data.items.filter(x => Object.keys(x.c).length);
      return data;
    };
    const snap = fetch(BASE + (SID === 'kranz' ? 'kranz/data.json' : 'series/' + SID + '.json')).then(r => r.json());
    (NAT.length ? Promise.all([snap, Promise.all(NAT.map(([rec, part]) => mlStore.load(part, rec).catch(() => null)))]).then(([d, l]) => live(d, l)) : snap)
      .then(build).catch(() => { NAT.forEach(([rec]) => { const r = D.getElementById('rec' + rec); if (r) r.style.display = ''; }); host.innerHTML = '<div class="mk-load">Не удалось загрузить товары. Обновите страницу.</div>'; });

    function build(data){
      const KR = SID === 'kranz';
      const NM = data.name || (KR ? 'Kranz Round' : data.title), BR = data.brand || 'KRANZ', PAR = data.parent || 'Розетки';
      const SKEY = KR ? 'ml-kranz-col' : 'ml-ser-' + SID;
      const st = {col: store.get(SKEY) || (KR ? 'bk' : data.colors[0].id), cat: 'all', sort: 'def'};
      if (!data.colors.some(c => c.id === st.col)) st.col = data.colors[0].id;
      const colOf = id => data.colors.find(c => c.id === id);
      const hrx = new RegExp(data.hero || '^Выключатель 2 кл 10А', 'i');
      const HERO = data.items.find(x => hrx.test(x.n) && Object.keys(x.c).length === data.colors.length) || data.items.find(x => Object.keys(x.c).length === data.colors.length) || data.items[0];
      const count = k => data.items.filter(x => k === 'all' || x.k === k).length;
      const sw = (c, cls) => `<button type="button" class="${cls}" data-col="${c.id}" role="radio" aria-label="${esc(c.n)}" style="--sw:${c.hex}"><i></i><span>${esc(c.n)}</span></button>`;
      host.innerHTML = `
<div class="mk-wrap">
  <nav class="mk-crumbs"><a href="/">Главная</a><span>/</span><a href="/#ml-catalog">${esc(PAR)}</a><span>/</span><b>${esc(NM)}</b></nav>
  <section class="mk-hero">
    <div class="mk-hero-t">
      <div class="mk-eye">${esc(KR ? 'серия · розетки и выключатели' : data.eye || 'серия · розетки и выключатели')}</div>
      <h1>${esc(data.title)}</h1>
      <p>${KR ? `${data.items.length} модели одной серии: выключатели, розетки, рамки до 5 постов, диммер и терморегулятор с Wi‑Fi.` : `${data.items.length} ${plural(data.items.length, 'модель', 'модели', 'моделей')} одной серии: выключатели, розетки, рамки и аксессуары в ${data.colors.length} ${plural(data.colors.length, 'цвете', 'цветах', 'цветах')}.`} Выберите цвет — каталог ниже перекрасится целиком.</p>
      <div class="mk-cols" role="radiogroup" aria-label="Цвет серии">${data.colors.map(c => sw(c, 'mk-col')).join('')}</div>
      <div class="mk-stats"><div><b>${data.items.length}</b><span>${plural(data.items.length, 'модель', 'модели', 'моделей')}</span></div><div><b>${data.colors.length}</b><span>${plural(data.colors.length, 'цвет', 'цвета', 'цветов')}</span></div></div>
    </div>
    <div class="mk-hero-v"><div class="mk-glow"></div><img class="mk-hero-img" alt=""><img class="mk-hero-img mk-b" alt=""><div class="mk-hero-cap"></div></div>
  </section>
  <div class="mk-bar">
    <div class="mk-cats" role="tablist">${[{id:'all', n:'Все'}].concat(data.cats).filter(c => count(c.id)).map(c => `<button type="button" role="tab" data-cat="${c.id}">${esc(c.n)}<small>${count(c.id)}</small></button>`).join('')}</div>
    <label class="mk-sort"><span>Сортировка</span><select><option value="def">по типу</option><option value="asc">сначала дешевле</option><option value="desc">сначала дороже</option></select></label>
  </div>
  <div class="mk-grid"></div>
  <div class="mk-help"><div><b>Не знаете, сколько нужно рамок и механизмов?</b><span>Пришлите план квартиры или фото стен — посчитаем комплект ${esc(NM)} и пришлём смету.</span></div>
    <a href="https://wa.me/${WA}?text=${encodeURIComponent('Здравствуйте! Хочу посчитать комплект ' + NM)}" target="_blank" rel="noopener">${ICO.wa}<span>Посчитать в WhatsApp</span></a></div>
</div>
<div class="mk-pop" hidden><div class="mk-pop-bg"></div><div class="mk-pop-card" role="dialog" aria-modal="true"></div></div>`;
      mlFitH1(host.querySelector('.mk-hero h1'));
      const $ = s => host.querySelector(s), $$ = s => host.querySelectorAll(s);
      const grid = $('.mk-grid');

      // карточки
      grid.innerHTML = data.items.map(x => `<article class="mk-card" data-b="${x.b}" data-k="${x.k}" tabindex="0">
  <div class="mk-img"><img alt="${esc(x.n)}" loading="lazy"></div>
  <div class="mk-dots">${data.colors.filter(c => x.c[c.id]).map(c => `<i data-col="${c.id}" style="--sw:${c.hex}" title="${esc(c.n)}"></i>`).join('')}</div>
  <h3>${esc(x.n)}</h3><div class="mk-sku"></div>
  <div class="mk-buy"><div class="mk-price"></div><button type="button" class="mk-add">В корзину</button></div>
</article>`).join('');

      function paint(){
        const c = colOf(st.col);
        host.style.setProperty('--mk-sw', c.hex);
        $$('.mk-col').forEach(b => b.setAttribute('aria-checked', b.dataset.col === st.col));
        grid.querySelectorAll('.mk-card').forEach(el => {
          const x = data.items.find(i => i.b === el.dataset.b), na = !x.c[st.col], v = x.c[st.col] || Object.values(x.c)[0];
          el.classList.toggle('mk-na', na);
          const img = el.querySelector('img');
          if (img.dataset.src !== v.i){ img.dataset.src = v.i; img.classList.add('mk-fade'); const n = new Image(); n.onload = n.onerror = () => { img.src = v.i; img.classList.remove('mk-fade'); }; n.src = v.i; }
          el.querySelector('.mk-sku').textContent = v.s ? 'Арт. ' + v.s : ' ';
          el.querySelector('.mk-price').innerHTML = na ? `<span class="mk-na-t">нет в цвете «${esc(c.n.toLowerCase())}»</span>` : `${fmt(v.p)} <small>сом</small>`;
          el.querySelectorAll('.mk-dots i').forEach(d => d.classList.toggle('on', d.dataset.col === st.col));
        });
        // герой: плавная смена кадра
        const hv = HERO.c[st.col], a = $('.mk-hero-img:not(.mk-b)'), b = $('.mk-hero-img.mk-b');
        const front = a.classList.contains('on') ? a : b, back = front === a ? b : a;
        if (front.dataset.src !== hv.i){ back.dataset.src = hv.i; back.onload = () => { back.classList.add('on'); front.classList.remove('on'); }; back.src = hv.i; }
        $('.mk-hero-cap').textContent = `${HERO.n} · ${c.n}`;
      }
      function filter(){
        $$('.mk-cats button').forEach(b => b.setAttribute('aria-selected', b.dataset.cat === st.cat));
        const cards = [...grid.children];
        const price = el => { const x = data.items.find(i => i.b === el.dataset.b); return (x.c[st.col] || Object.values(x.c)[0]).p; };
        const order = st.sort === 'def' ? cards.sort((p, q) => data.items.findIndex(i => i.b === p.dataset.b) - data.items.findIndex(i => i.b === q.dataset.b))
          : cards.sort((p, q) => (price(p) - price(q)) * (st.sort === 'asc' ? 1 : -1));
        order.forEach((el, i) => { el.hidden = !(st.cat === 'all' || el.dataset.k === st.cat); grid.appendChild(el); el.style.setProperty('--d', (i % 8) * 40 + 'ms'); });
        if (!RM){ grid.classList.remove('mk-in'); void grid.offsetWidth; grid.classList.add('mk-in'); }
      }
      $$('.mk-col').forEach(b => b.onclick = () => { st.col = b.dataset.col; store.set(SKEY, st.col); paint(); if (st.sort !== 'def') filter(); });
      $$('.mk-cats button').forEach(b => b.onclick = () => { st.cat = b.dataset.cat; filter(); });
      $('.mk-sort select').onchange = e => { st.sort = e.target.value; filter(); };

      // в корзину Тильды (если корзины на странице нет — WhatsApp)
      function add(x, col, btn){
        const v = x.c[col], name = `${NM} ${x.n}, ${colOf(col).n.toLowerCase()}`;
        if (window.tcart__addProduct){
          window.tcart__addProduct({name, price: v.p, img: v.i, sku: v.s, quantity: 1, uid: v.id});
          if (btn){ btn.classList.add('mk-done'); btn.innerHTML = ICO.ok + '<span>В корзине</span>'; setTimeout(() => { btn.classList.remove('mk-done'); btn.textContent = 'В корзину'; }, 1800); }
        } else window.open(`https://wa.me/${WA}?text=${encodeURIComponent('Здравствуйте! Хочу заказать ' + name + ' (арт. ' + v.s + ')')}`, '_blank', 'noopener');
      }
      grid.addEventListener('click', e => {
        const card = e.target.closest('.mk-card'); if (!card) return;
        const x = data.items.find(i => i.b === card.dataset.b);
        const dot = e.target.closest('.mk-dots i');
        if (e.target.closest('.mk-add')){ add(x, x.c[st.col] ? st.col : Object.keys(x.c)[0], e.target.closest('.mk-add')); return; }
        open(x, dot ? dot.dataset.col : (x.c[st.col] ? st.col : Object.keys(x.c)[0]));
      });
      grid.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.classList.contains('mk-card')) e.target.click(); });

      // окно товара
      const pop = $('.mk-pop'), card = $('.mk-pop-card');
      function open(x, col){
        const draw = () => {
          const v = x.c[col], c = colOf(col);
          card.innerHTML = `<button type="button" class="mk-x" aria-label="Закрыть">${ICO.x}</button>
<div class="mk-pop-img"><img src="${v.i}" alt="${esc(x.n)}"></div>
<div class="mk-pop-info">
  <div class="mk-eye"><b>${esc(BR)}</b><span class="mk-p-sku">${v.s ? 'Арт. ' + esc(v.s) : ''}</span></div>
  <h2>${esc(NM)} · ${esc(x.n)}</h2>
  <div class="mk-pop-col"><span>Цвет: <b class="mk-p-cn">${esc(c.n)}</b></span><div>${data.colors.filter(k => x.c[k.id]).map(k => sw(k, 'mk-col mk-col-s')).join('')}</div></div>
  <div class="mk-pop-price">${fmt(v.p)} <small>сом</small></div>
  <button type="button" class="mk-add mk-add-l">В корзину</button>
  <a class="mk-wa" href="https://wa.me/${WA}?text=${encodeURIComponent(`Здравствуйте! Интересует ${NM} ${x.n}, ${c.n.toLowerCase()}${v.s ? ` (арт. ${v.s})` : ''}`)}" target="_blank" rel="noopener">${ICO.wa}<span>Спросить в WhatsApp</span></a>
  <dl class="mk-specs">${KR ? `<div><dt>Серия</dt><dd>ROUND</dd></div><div><dt>Цвет</dt><dd class="mk-p-cn">${esc(c.n)}</dd></div><div><dt>Материал</dt><dd>Поликарбонат</dd></div><div><dt>Монтаж</dt><dd>${/с\/у/.test(x.n) ? 'Скрытый (с/у)' : '—'}</dd></div>` : `<div><dt>Бренд</dt><dd>${esc(BR)}</dd></div><div><dt>Серия</dt><dd>${esc(data.title)}</dd></div><div><dt>Цвет</dt><dd class="mk-p-cn">${esc(c.n)}</dd></div><div><dt>Есть в цветах</dt><dd>${Object.keys(x.c).length} из ${data.colors.length}</dd></div>`}</dl>
</div>`;
          card.querySelectorAll('.mk-col').forEach(b => { b.setAttribute('aria-checked', b.dataset.col === col); b.onclick = () => { col = b.dataset.col; update(); }; });
          card.querySelector('.mk-x').onclick = close;
          card.querySelector('.mk-add').onclick = e => add(x, col, e.currentTarget);
        };
        // смена цвета — правим на месте, не пересоздаём кнопки (иначе курсор теряет кнопку под собой)
        const update = () => {
          const v = x.c[col], c = colOf(col), img = card.querySelector('.mk-pop-img img');
          img.style.opacity = 0; const n = new Image(); n.onload = n.onerror = () => { img.src = v.i; img.style.opacity = ''; }; n.src = v.i;
          card.querySelector('.mk-p-sku').textContent = v.s ? 'Арт. ' + v.s : '';
          card.querySelectorAll('.mk-p-cn').forEach(e => e.textContent = c.n);
          card.querySelector('.mk-pop-price').innerHTML = `${fmt(v.p)} <small>сом</small>`;
          card.querySelector('.mk-wa').href = `https://wa.me/${WA}?text=` + encodeURIComponent(`Здравствуйте! Интересует ${NM} ${x.n}, ${c.n.toLowerCase()}${v.s ? ` (арт. ${v.s})` : ''}`);
          card.querySelectorAll('.mk-col').forEach(b => b.setAttribute('aria-checked', b.dataset.col === col));
        };
        draw(); pop.hidden = false; D.documentElement.classList.add('mk-lock');
        requestAnimationFrame(() => pop.classList.add('on'));
      }
      function close(){ pop.classList.remove('on'); D.documentElement.classList.remove('mk-lock'); setTimeout(() => { pop.hidden = true; }, RM ? 0 : 260); }
      $('.mk-pop-bg').onclick = close;
      D.addEventListener('keydown', e => { if (e.key === 'Escape' && !pop.hidden) close(); });

      paint(); filter();
    }
  })();
  // ---------- страница категории на тест-сайте: <div id="ml-cat" data-cat="lustra"></div>; данные — rooms/cats/<slug>.json
  (function mlCat(){
    const host = D.getElementById('ml-cat'); if (!host || host.dataset.on) return; host.dataset.on = 1;
    host.classList.add('mk-root', 'mc-root');
    const slug = host.dataset.cat || location.pathname.replace(/^\/|\/$/g, '').replace(/^new-/, ''); // new-* — репетиция переноса
    // страница бренда: /brand?b=eglo → rooms/brands/eglo.json (чипсы = наши разделы)
    const brand = slug === 'brand' ? (new URLSearchParams(location.search).get('b') || '').replace(/[^a-z0-9-]/g, '') : null;
    const esc = mlEsc, fmt = mlFmt, plural = mlPlural, ICO = ML_ICO, WA = ML_WA, PAGE = 24;
    const BRAND_PRIO = [{re: /лампоч|lamposhki|lampochki/i, lead: ['geniled', 'ambrella'], tail: ['general']},
      {re: /софит|tochechnye|sofiti/i, lead: ['ambrella', 'luminair'], tail: []}];
    host.innerHTML = '<div class="mk-load">Загружаем каталог…</div>';
    const pad = () => { const h = D.querySelector('.t3113__header'); if (!h) return;
      const over = h.getBoundingClientRect().bottom - host.getBoundingClientRect().top;
      host.style.paddingTop = Math.max(28, Math.round(over + 24)) + 'px'; };
    if (scrollY < 5){ pad(); setTimeout(pad, 800); }
    addEventListener('resize', () => { if (scrollY < 5) pad(); });
    if (brand === '') { location.replace('/#ml-catalog'); return; }
    // живой режим: на странице есть родной блок каталога Тильды → раздел и товары берём из каталога, блок прячем
    const all = brand ? [] : mlStore.optsAll(), so = all[0];
    if (all.length > 1){
      // несколько родных блоков: один наш блок, чипсы = разделы блоков, все родные прячем
      const recs = all.map(o => D.getElementById('rec' + o.rec)).filter(Boolean);
      recs.forEach(r => r.style.display = 'none');
      Promise.all(all.map(o => mlStore.load(o.part, o.rec))).then(sts => {
        const seen = {}, items = [], types = [];
        sts.forEach((st, i) => { const id = all[i].part;
          types.push({id, n: st.info.title || ('Раздел ' + (i + 1)), h: st.info.alias || ''});
          st.items.forEach(x => { if (!seen[x.id]){ seen[x.id] = 1; x.k = id; items.push(x); } }); });
        // заголовок — общее начало названий («Блоки питания 24» + «…48» → «Блоки питания»), иначе родитель
        const ts = types.map(t => t.n.split(/\s+/)); let c = 0;
        while (ts.every(w => w[c] && w[c] === ts[0][c])) c++;
        const cr = sts[0].crumbs, par = cr.length > 1 ? cr[cr.length - 2] : null;
        const title = c ? ts[0].slice(0, c).join(' ') : (par && par.title) || 'Каталог';
        build({live: true, title, parent: par ? (par.title || 'Каталог') : '', parentHref: par ? par.alias : '', about: sts[0].info.description || '',
          types: types.filter(t => items.some(x => x.k === t.id)), items});
      }).catch(() => { recs.forEach(r => r.style.display = ''); host.innerHTML = ''; });
    } else if (so){
      const rec = D.getElementById('rec' + so.rec); if (rec) rec.style.display = 'none';
      mlStore.load(so.part, so.rec).then(st => {
        const info = st.info, cr = st.crumbs, par = cr.length > 1 ? cr[cr.length - 2] : null;
        const kid = mlStore.kidOf(st.parts, so.part);
        st.items.forEach(x => { x.k = kid(x); });
        const types = mlStore.kids(st.parts, so.part).map(k => ({id: k.uid, n: k.t, h: k.h})).filter(t => st.items.some(x => x.k === t.id));
        const title = info.title || (info.root || !par ? 'Каталог' : '');
        if (!info.title) D.title = 'Каталог — Moonlight';
        build({live: true, title, parent: par ? (par.title || 'Каталог') : '', parentHref: par ? par.alias : '', about: info.description || '', types, items: st.items});
      }).catch(() => { if (rec) rec.style.display = ''; host.innerHTML = ''; });
    } else
    fetch(BASE + (brand ? 'brands/' + brand : 'cats/' + slug) + '.json').then(r => r.json()).then(build).catch(() => { if (brand){ location.replace('/#ml-catalog'); return; } host.innerHTML = '<div class="mk-load">Не удалось загрузить товары. Обновите страницу.</div>'; });

    function build(data){
      if (brand) D.title = data.title + ' — Moonlight';
      const items = data.items, byId = {}; items.forEach((x, i) => { byId[x.id] = x; x._i = i; });
      const st = {type: 'all', brand: 'all', q: '', sort: 'def', shown: PAGE};
      const brands = {}; items.forEach(x => { if (x.b) brands[x.b] = (brands[x.b] || 0) + 1; });
      // приоритет брендов владельца: в лампочках лицо — Geniled и Ambrella, General в конец (и в чипсах, и в товарах «по умолчанию»)
      const pr = BRAND_PRIO.find(p => p.re.test(data.title || '') || p.re.test(slug));
      const rank = b => { if (!pr || !b) return 1; const l = b.toLowerCase(), at = arr => arr.findIndex(w => l.startsWith(w));
        const i = at(pr.lead); if (i >= 0) return i - 100; return at(pr.tail) >= 0 ? 100 : 1; };
      if (pr){ items.sort((a, b) => rank(a.b) - rank(b.b) || a._i - b._i); items.forEach((x, i) => { x._i = i; }); }
      const blist = Object.keys(brands).sort((a, b) => rank(a) - rank(b) || brands[b] - brands[a]);
      const prices = items.map(x => x.p).filter(Boolean);
      // витрина героя: товары с фото и ценой, по одному от каждого бренда, потом остальные
      const show = []; blist.concat(['']).forEach(b => { const x = items.find(i => i.i && i.p && (i.b || '') === b); if (x) show.push(x); });
      items.forEach(x => { if (show.length < 5 && x.i && x.p && !show.includes(x)) show.push(x); });
      const matches = (x, skip) => (skip === 'type' || st.type === 'all' || x.k === st.type) && (skip === 'brand' || st.brand === 'all' || x.b === st.brand) &&
        (!st.q || (x.n + ' ' + x.s + ' ' + x.b).toLowerCase().includes(st.q));

      host.innerHTML = `
<div class="mk-wrap">
  <nav class="mk-crumbs"><a href="/">Главная</a><span>/</span>${data.live && !data.parent ? '' : `<a href="${esc(data.parentHref || '/#ml-catalog')}">${esc(data.parent || 'Каталог')}</a><span>/</span>`}<b>${esc(data.title)}</b></nav>
  <section class="mk-hero">
    <div class="mk-hero-t">
      <div class="mk-eye">${esc(data.parent || 'каталог')}</div>${data.live && !data.items.length ? '<p>В этом разделе пока нет товаров.</p>' : ''}
      <h1 class="${(w => w >= 11 ? 'mc-h-l' : w >= 9 ? 'mc-h-m' : '')(Math.max(...data.title.split(/\s+/).map(w => w.length)))}">${esc(data.title)}</h1>
      ${data.about ? `<p>${esc(data.about)}</p>` : ''}${data.site ? `<a class="mc-site" href="${esc(data.site)}" target="_blank" rel="noopener">Сайт бренда<i aria-hidden="true">↗</i></a>` : ''}
      ${blist.length > 1 ? `<div class="mk-cols mc-brands" role="radiogroup" aria-label="Бренд">${['all'].concat(blist).map(b => `<button type="button" class="mk-col mc-br" role="radio" data-br="${esc(b)}">${b === 'all' ? 'Все бренды' : esc(b)}<small>${b === 'all' ? items.length : brands[b]}</small></button>`).join('')}</div>` : ''}
      <div class="mk-stats"><div><b>${items.length}</b><span>${plural(items.length, 'товар', 'товара', 'товаров')}</span></div>${brand ? `<div><b>${data.types.length}</b><span>${plural(data.types.length, 'раздел', 'раздела', 'разделов')}</span></div>` : ''}${blist.length > 1 ? `<div><b>${blist.length}</b><span>${plural(blist.length, 'бренд', 'бренда', 'брендов')}</span></div>` : ''}</div>
    </div>
    <div class="mk-hero-v mc-hero-v" role="button" tabindex="0" aria-label="Открыть товар"><div class="mk-glow"></div><img class="mk-hero-img" alt=""><img class="mk-hero-img mk-b" alt=""><div class="mk-hero-cap"></div>${show.length > 1 ? '<button type="button" class="mc-hero-nav mc-prev" aria-label="Предыдущий товар"><svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7"/></svg></button><button type="button" class="mc-hero-nav mc-next" aria-label="Следующий товар"><svg viewBox="0 0 24 24"><path d="M9 5l7 7-7 7"/></svg></button>' : ''}<div class="mc-hero-dots">${show.map((_, i) => `<i data-i="${i}"></i>`).join('')}</div></div>
  </section>
  <div class="mk-bar">
    <div class="mk-cats" role="tablist"></div>
    <div class="mc-tools">
      <label class="mc-search">${ICO.search}<input type="search" placeholder="Поиск: название, артикул" aria-label="Поиск по категории"></label>
      <label class="mk-sort"><span>Сортировка</span><select><option value="def">по умолчанию</option><option value="asc">сначала дешевле</option><option value="desc">сначала дороже</option></select></label>
    </div>
  </div>
  <div class="mk-grid"></div>
  <div class="mc-empty" hidden>Ничего не нашлось. <button type="button">Сбросить фильтры</button></div>
  <div class="mc-more-w"><button type="button" class="mc-more">Показать ещё</button></div>
  <div class="mk-help"><div><b>Не нашли нужное или сомневаетесь?</b><span>Пришлите фото комнаты или план — подберём свет и пришлём варианты с ценами.</span></div>
    <a href="https://wa.me/${WA}?text=${encodeURIComponent('Здравствуйте! Нужна помощь с выбором: ' + data.title)}" target="_blank" rel="noopener">${ICO.wa}<span>Подобрать в WhatsApp</span></a></div>
</div>`;
      mlFitH1(host.querySelector('.mk-hero h1'));
      const shop = mlShop(host), priceHtml = shop.priceHtml, open = shop.open;
      const $ = s => host.querySelector(s), $$ = s => host.querySelectorAll(s);
      const grid = $('.mk-grid'), cats = $('.mk-cats');
      const card = shop.card;

      // чипсы типов: счётчики с учётом бренда и поиска; при пустом — скрываем
      function chips(){
        if (!data.types.length){ cats.hidden = true; return; }
        const n = id => items.filter(x => (id === 'all' || x.k === id) && matches(x, 'type')).length;
        // перерисовываем только счётчики, кнопки не пересоздаём (курсор держит кнопку)
        if (!cats.children.length) cats.innerHTML = [{id: 'all', n: 'Все'}].concat(data.types).map(c => `<button type="button" role="tab" data-t="${c.id}">${esc(c.n)}<small></small></button>`).join('');
        cats.querySelectorAll('button').forEach(b => { const k = n(b.dataset.t); b.querySelector('small').textContent = k; b.hidden = !k && b.dataset.t !== 'all';
          b.setAttribute('aria-selected', b.dataset.t === st.type); });
      }
      function render(again){
        const list = items.filter(x => matches(x));
        if (st.sort !== 'def') list.sort((a, b) => ((a.p || 1e9) - (b.p || 1e9)) * (st.sort === 'asc' ? 1 : -1) || a._i - b._i);
        const part = list.slice(0, st.shown);
        grid.innerHTML = part.map(card).join('');
        grid.querySelectorAll('.mk-card').forEach((el, i) => el.style.setProperty('--d', (again ? i % 8 : Math.max(0, i - st.shown + PAGE) % 8) * 40 + 'ms'));
        $('.mc-empty').hidden = !!list.length;
        const more = $('.mc-more'); more.parentNode.hidden = list.length <= st.shown;
        more.textContent = `Показать ещё ${Math.min(PAGE, list.length - st.shown)} из ${list.length - st.shown}`;
        $$('.mc-br').forEach(b => b.setAttribute('aria-checked', b.dataset.br === st.brand));
        chips();
        if (!RM && again){ grid.classList.remove('mk-in'); void grid.offsetWidth; grid.classList.add('mk-in'); }
      }
      const reset = () => { st.shown = PAGE; render(true); };
      cats.addEventListener('click', e => { const b = e.target.closest('button'); if (b){ st.type = b.dataset.t; reset(); } });
      $$('.mc-br').forEach(b => b.onclick = () => { st.brand = b.dataset.br; reset(); });
      let qt; $('.mc-search input').oninput = e => { clearTimeout(qt); qt = setTimeout(() => { st.q = e.target.value.trim().toLowerCase(); reset(); }, 180); };
      $('.mk-sort select').onchange = e => { st.sort = e.target.value; reset(); };
      $('.mc-more').onclick = () => { const y = scrollY; st.shown += PAGE; grid.classList.remove('mk-in'); render(false); scrollTo(0, y); };
      $('.mc-empty button').onclick = () => { st.type = 'all'; st.brand = 'all'; st.q = ''; $('.mc-search input').value = ''; reset(); };

      // герой: витрина товаров по кругу; листать можно стрелками, свайпом/перетаскиванием, точками и ← →
      // под мышью и 12 с после ручного листания сама не крутится
      let hi = 0, ht, hover = false, hold = 0;
      function hero(i, manual){
        if (!show.length) return; hi = (i + show.length) % show.length; const x = show[hi];
        if (manual) hold = performance.now() + 12000;
        const a = $('.mk-hero-img:not(.mk-b)'), b = $('.mk-hero-img.mk-b');
        const front = a.classList.contains('on') ? a : b, back = front === a ? b : a;
        back.onload = () => { back.classList.add('on'); front.classList.remove('on'); }; back.src = x.i;
        $('.mk-hero-cap').textContent = `${x.b ? x.b + ' · ' : ''}${x.p ? fmt(x.p) + ' сом' : ''}`;
        $$('.mc-hero-dots i').forEach((d, k) => d.classList.toggle('on', k === hi));
        tick();
      }
      function tick(){
        clearTimeout(ht); if (RM || show.length < 2) return;
        ht = setTimeout(() => { if (D.hidden || shop.isOpen() || hover || performance.now() < hold) tick(); else hero(hi + 1); }, 4200);
      }
      const hv = $('.mc-hero-v');
      let sw = null, swiped = false;
      hv.addEventListener('pointerdown', e => { if (e.target.closest('.mc-hero-nav,.mc-hero-dots')) return; sw = {x: e.clientX, y: e.clientY}; swiped = false; });
      hv.addEventListener('pointermove', e => { if (sw && Math.abs(e.clientX - sw.x) > 12 && Math.abs(e.clientX - sw.x) > Math.abs(e.clientY - sw.y)) swiped = true; }, {passive:true});
      hv.addEventListener('pointerup', e => { if (sw && swiped){ const dx = e.clientX - sw.x; if (Math.abs(dx) > 35) hero(hi + (dx < 0 ? 1 : -1), true); } sw = null; });
      hv.addEventListener('pointercancel', () => { sw = null; });
      hv.addEventListener('dragstart', e => e.preventDefault());
      hv.addEventListener('mouseenter', () => { hover = true; });
      hv.addEventListener('mouseleave', () => { hover = false; });
      hv.addEventListener('click', e => {
        if (swiped){ swiped = false; return; }
        const n = e.target.closest('.mc-hero-nav'); if (n){ hero(hi + (n.classList.contains('mc-next') ? 1 : -1), true); return; }
        const d = e.target.closest('.mc-hero-dots i'); if (d){ hero(+d.dataset.i, true); return; }
        open(show[hi]);
      });
      hv.addEventListener('keydown', e => {
        if (e.key === 'Enter' && !e.target.closest('.mc-hero-nav')) open(show[hi]);
        else if (e.key === 'ArrowLeft' || e.key === 'ArrowRight'){ e.preventDefault(); hero(hi + (e.key === 'ArrowRight' ? 1 : -1), true); }
      });

      shop.bind(grid);

      render(true); hero(0);
    }
  })();
  // ---------- страница «Наши работы»: данные — родные блоки Тильды на странице
  // T829 (карточки проектов: фото, название, описание, кнопки #popup:…) + T746 (галереи-попапы) + T331 (видео-попапы).
  // Мастер правит работы как обычно в Тильде, скрипт только читает и рисует в фирменном стиле.
  (function mlWorks(){
    const src = D.querySelector('.t829');
    if (!src) return;
    const rec = src.closest('.t-rec');
    if (!rec || rec.dataset.mlWorks) return; rec.dataset.mlWorks = 1;
    const esc = s => String(s).replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'})[c]);
    const plural = (n, a, b, c) => { n = Math.abs(n) % 100; const d = n % 10; return n > 10 && n < 20 ? c : d === 1 ? a : d > 1 && d < 5 ? b : c; };
    const WA = '996500037733';
    const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const txt = el => el ? el.innerText.replace(/ /g, ' ').replace(/[ \t]+\n/g, '\n').replace(/\n{2,}/g, '\n').trim() : '';
    // картинка CDN Тильды нужной ширины
    const sized = (u, w) => { const m = /^https:\/\/static\.tildacdn\.[a-z]+\/(til[a-z0-9-]+)\/([^/?#]+)$/.exec(u || '');
      return m ? 'https://thb.tildacdn.net/' + m[1] + '/-/resize/' + w + 'x/' + m[2] : u; };
    const ICO = {
      ph: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2.5"/><circle cx="9" cy="10" r="1.6"/><path d="M21 16l-5-5-8 8"/></svg>',
      play: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5.5v13a.6.6 0 0 0 .9.5l10.2-6.5a.6.6 0 0 0 0-1L8.9 5a.6.6 0 0 0-.9.5z"/></svg>',
      l: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg>',
      r: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg>',
      x: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>',
      wa: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 20l1.3-4A8 8 0 1 1 8 18.7z"/><path d="M9 9.5c0 3 2.5 5.5 5.5 5.5l1.2-1.4-2-1-1 .8a4 4 0 0 1-2.1-2.1l.8-1-1-2z"/></svg>'
    };

    // --- чтение данных из блоков Тильды
    function popup(hook){
      const p = D.querySelector('.t-popup[data-tooltip-hook="' + hook + '"]');
      if (!p) return null;
      const v = p.querySelector('[data-videolazy-id]');
      if (v) return {video: {type: v.dataset.videolazyType || 'youtube', id: v.dataset.videolazyId}};
      const seen = new Set(), imgs = [];
      p.querySelectorAll('.t-slds__item').forEach(it => {
        const m = it.querySelector('meta[itemprop="image"]'), b = it.querySelector('[data-original]');
        const u = (m && m.content) || (b && b.dataset.original);
        if (u && !seen.has(u)){ seen.add(u); imgs.push(u); }
      });
      if (!imgs.length) p.querySelectorAll('img').forEach(i => { const u = i.dataset.original || i.src; if (u && !seen.has(u)){ seen.add(u); imgs.push(u); } });
      return imgs.length ? {imgs} : null;
    }
    function read(){
      const list = [];
      src.querySelectorAll('.t829__grid-item').forEach(it => {
        const im = it.querySelector('.t829__img'), cover = im && (im.dataset.original || im.getAttribute('src'));
        const title = txt(it.querySelector('.t-card__title')), descr = txt(it.querySelector('.t-card__descr'));
        if (!title && !cover) return;
        const w = {title, descr, cover, imgs: [], video: null};
        const hooks = new Set();
        it.querySelectorAll('a[href^="#popup:"]').forEach(a => hooks.add(a.getAttribute('href')));
        hooks.forEach(h => { const r = popup(h); if (!r) return; if (r.video && !w.video) w.video = r.video; if (r.imgs) r.imgs.forEach(u => { if (!w.imgs.includes(u)) w.imgs.push(u); }); });
        if (cover && !w.imgs.length) w.imgs.push(cover);
        list.push(w);
      });
      return list;
    }
    const head = txt(src.querySelector('.t-section__title')).split('\n').filter(Boolean);
    const works = read();
    if (!works.length) return;

    // --- разметка
    const host = D.createElement('div');
    host.id = 'ml-works'; host.className = 'mk-root mw';
    rec.classList.add('mw-rec');
    src.style.display = 'none';
    rec.appendChild(host);
    const nPh = works.reduce((s, w) => s + w.imgs.length, 0), nV = works.filter(w => w.video).length;
    const pad2 = n => String(n).padStart(2, '0');
    const h1 = head.length ? head : ['За каждым светом — идея', 'За каждой идеей — пространство'];
    host.innerHTML =
      '<div class="mk-wrap">' +
        '<header class="mw-hero mw-a">' +
          '<div class="mk-eye" data-mlt="works.eye">Наши работы</div>' +
          '<h1>' + h1.map((l, i) => '<span class="mw-l' + i + '">' + esc(l) + '</span>').join('') + '</h1>' +
          '<div class="mw-stats">' +
            '<span><b>' + works.length + '</b>' + plural(works.length, 'проект', 'проекта', 'проектов') + '</span>' +
            '<span><b>' + nPh + '</b>' + plural(nPh, 'фотография', 'фотографии', 'фотографий') + '</span>' +
            (nV ? '<span><b>' + nV + '</b>' + plural(nV, 'видео', 'видео', 'видео') + '</span>' : '') +
          '</div>' +
          '<nav class="mw-index" aria-label="Проекты">' + works.map((w, i) => '<a href="#mw-' + (i + 1) + '" data-i="' + i + '"><i>' + pad2(i + 1) + '</i>' + esc(w.title) + '</a>').join('') + '</nav>' +
        '</header>' +
        '<div class="mw-list">' + works.map((w, i) => {
          const th = w.imgs.filter(u => u !== w.cover).slice(0, 3);
          return '<article class="mw-item mw-a' + (i % 2 ? ' mw-rev' : '') + '" id="mw-' + (i + 1) + '" data-i="' + i + '">' +
            '<div class="mw-media">' +
              '<button type="button" class="mw-cover" data-open="' + i + '" aria-label="Открыть галерею: ' + esc(w.title) + '">' +
                '<img src="' + esc(sized(w.cover, 1400)) + '" alt="' + esc(w.title) + '" loading="' + (i < 2 ? 'eager' : 'lazy') + '" decoding="async">' +
                '<span class="mw-cover-tag">' + ICO.ph + w.imgs.length + ' фото</span>' +
              '</button>' +
              (th.length ? '<div class="mw-thumbs">' + th.map((u, k) => '<button type="button" data-open="' + i + '" data-k="' + w.imgs.indexOf(u) + '" aria-label="Фото ' + (k + 2) + '"><img src="' + esc(sized(u, 400)) + '" alt="" loading="lazy" decoding="async"></button>').join('') +
                (w.imgs.length > th.length + 1 ? '<button type="button" class="mw-more" data-open="' + i + '" data-k="' + (th.length + 1) + '">+' + (w.imgs.length - th.length - 1) + '</button>' : '') + '</div>' : '') +
            '</div>' +
            '<div class="mw-text">' +
              '<div class="mw-num">' + pad2(i + 1) + '<span>/ ' + pad2(works.length) + '</span></div>' +
              '<h2>' + esc(w.title) + '</h2>' +
              '<p>' + esc(w.descr).replace(/\n/g, '<br>') + '</p>' +
              '<div class="mw-btns">' +
                '<button type="button" class="mw-btn" data-open="' + i + '">' + ICO.ph + 'Галерея</button>' +
                (w.video ? '<button type="button" class="mw-btn mw-btn-o" data-video="' + i + '">' + ICO.play + 'Видео</button>' : '') +
              '</div>' +
            '</div>' +
          '</article>';
        }).join('') + '</div>' +
        '<section class="mw-cta mw-a">' +
          '<div class="mk-eye" data-mlt="works.cta.eye">Ваш проект</div>' +
          '<h2 data-mlt="works.cta.title">Сделаем свет и для вашего пространства</h2>' +
          '<p data-mlt="works.cta.text">Расскажите о помещении — подберём светильники, посчитаем освещённость и покажем, как это будет выглядеть.</p>' +
          '<a class="mw-btn" target="_blank" rel="noopener" href="https://wa.me/' + WA + '?text=' + encodeURIComponent('Здравствуйте! Посмотрел ваши работы на сайте, хочу обсудить свой проект.') + '">' + ICO.wa + '<span data-mlt="works.cta.btn">Обсудить проект</span></a>' +
        '</section>' +
      '</div>';

    // --- отступ под фиксированную шапку (у блока Тильды свой padding-top)
    rec.style.setProperty('padding-top', '0px', 'important');
    // нижний край видимой фиксированной шапки (ПК или мобильной)
    const hdrBottom = () => { let b = 0; D.querySelectorAll('.t3113__header, .t3113__firstlevel, .tmenu-mobile').forEach(h => {
      const r = h.getBoundingClientRect(); if (r.height && getComputedStyle(h).display !== 'none' && r.top <= 1) b = Math.max(b, r.bottom); }); return b; };
    // шапка фиксированная → сравниваем с верхом блока в координатах документа (не зависит от прокрутки)
    const pad = () => { const over = hdrBottom() - (rec.getBoundingClientRect().top + scrollY);
      host.style.paddingTop = Math.round(Math.max(0, over) + (innerWidth <= 640 ? 28 : 40)) + 'px'; };
    pad(); setTimeout(pad, 800); setTimeout(pad, 2500);
    addEventListener('resize', pad);

    // --- появление при прокрутке
    const items = host.querySelectorAll('.mw-a');
    if (RM || !('IntersectionObserver' in window)) items.forEach(e => e.classList.add('in'));
    else { const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting){ e.target.classList.add('in'); io.unobserve(e.target); } }), {rootMargin: '0px 0px -12% 0px'}); items.forEach(e => io.observe(e)); }

    // оглавление: плавно к проекту с учётом шапки
    host.querySelector('.mw-index').addEventListener('click', e => {
      const a = e.target.closest('a[data-i]'); if (!a) return; e.preventDefault();
      const el = host.querySelector('#mw-' + (+a.dataset.i + 1));
      const off = hdrBottom() + 24;
      scrollTo({top: el.getBoundingClientRect().top + scrollY - off, behavior: RM ? 'auto' : 'smooth'});
    });

    // --- окно просмотра (фото + видео)
    const lb = D.createElement('div');
    lb.className = 'mw-lb'; lb.hidden = true; lb.setAttribute('role', 'dialog'); lb.setAttribute('aria-modal', 'true');
    lb.innerHTML =
      '<div class="mw-lb-top"><div class="mw-lb-t"><b></b><span></span></div>' +
        '<div class="mw-lb-tabs" role="tablist"><button type="button" role="tab" data-tab="ph">Фото</button><button type="button" role="tab" data-tab="v">Видео</button></div>' +
        '<button type="button" class="mw-lb-x" aria-label="Закрыть">' + ICO.x + '</button></div>' +
      '<div class="mw-lb-stage"><button type="button" class="mw-lb-ar mw-lb-l" aria-label="Предыдущее фото">' + ICO.l + '</button>' +
        '<div class="mw-lb-view"><img alt=""><div class="mw-lb-video"></div></div>' +
        '<button type="button" class="mw-lb-ar mw-lb-r" aria-label="Следующее фото">' + ICO.r + '</button></div>' +
      '<div class="mw-lb-strip"></div>';
    D.body.appendChild(lb);
    const $ = s => lb.querySelector(s);
    const img = $('.mw-lb-view img'), vbox = $('.mw-lb-video'), strip = $('.mw-lb-strip');
    let cur = 0, k = 0, tab = 'ph', lastFocus = null;
    function show(n){
      const w = works[cur]; k = (n + w.imgs.length) % w.imgs.length;
      img.classList.remove('on');
      // CDN Тильды отдаёт ошибку, если просить шире оригинала → не больше 1600, при ошибке — оригинал
      const orig = w.imgs[k], u = sized(orig, innerWidth * (devicePixelRatio || 1) > 1000 ? 1600 : 1000);
      const put = x => { if (works[cur] === w && w.imgs[k] === orig){ img.src = x; requestAnimationFrame(() => img.classList.add('on')); } };
      const pre = new Image(); pre.onload = () => put(u); pre.onerror = () => put(orig); pre.src = u;
      img.alt = w.title + ' — фото ' + (k + 1);
      $('.mw-lb-t span').textContent = (k + 1) + ' / ' + w.imgs.length;
      strip.querySelectorAll('button').forEach((b, j) => { b.classList.toggle('on', j === k); if (j === k) b.scrollIntoView({block: 'nearest', inline: 'center', behavior: RM ? 'auto' : 'smooth'}); });
      [w.imgs[k + 1], w.imgs[k - 1]].forEach(x => { if (x) new Image().src = sized(x, innerWidth * (devicePixelRatio || 1) > 1000 ? 1600 : 1000); });
    }
    function setTab(t){
      const w = works[cur]; tab = t;
      lb.classList.toggle('mw-lb-isv', t === 'v');
      lb.querySelectorAll('.mw-lb-tabs button').forEach(b => b.setAttribute('aria-selected', b.dataset.tab === t));
      if (t === 'v' && w.video){
        const id = encodeURIComponent(w.video.id);
        vbox.innerHTML = w.video.type === 'vimeo'
          ? '<iframe src="https://player.vimeo.com/video/' + id + '?autoplay=1" allow="autoplay; fullscreen; picture-in-picture" allowfullscreen title="' + esc(w.title) + '"></iframe>'
          : '<iframe src="https://www.youtube-nocookie.com/embed/' + id + '?autoplay=1&rel=0" allow="autoplay; encrypted-media; fullscreen; picture-in-picture" allowfullscreen title="' + esc(w.title) + '"></iframe>';
        $('.mw-lb-t span').textContent = 'видео';
      } else { vbox.innerHTML = ''; show(k); }
    }
    function open(i, n, t){
      cur = i; const w = works[i]; lastFocus = D.activeElement;
      $('.mw-lb-t b').textContent = w.title;
      lb.classList.toggle('mw-lb-hasv', !!w.video);
      lb.classList.toggle('mw-lb-one', w.imgs.length < 2);
      strip.innerHTML = w.imgs.map((u, j) => '<button type="button" data-k="' + j + '" aria-label="Фото ' + (j + 1) + '"><img src="' + esc(sized(u, 240)) + '" alt="" loading="lazy"></button>').join('');
      lb.hidden = false; D.documentElement.classList.add('mw-lock');
      requestAnimationFrame(() => lb.classList.add('on'));
      k = n || 0; setTab(t || 'ph');
      $('.mw-lb-x').focus({preventScroll: true});
    }
    function close(){
      lb.classList.remove('on'); vbox.innerHTML = ''; D.documentElement.classList.remove('mw-lock');
      setTimeout(() => { if (!lb.classList.contains('on')) lb.hidden = true; }, RM ? 0 : 280);
      if (lastFocus && lastFocus.focus) lastFocus.focus({preventScroll: true});
    }
    host.addEventListener('click', e => {
      const o = e.target.closest('[data-open]'), v = e.target.closest('[data-video]');
      if (o){ e.preventDefault(); open(+o.dataset.open, +(o.dataset.k || 0), 'ph'); }
      else if (v){ e.preventDefault(); open(+v.dataset.video, 0, 'v'); }
    });
    lb.addEventListener('click', e => {
      if (e.target.closest('.mw-lb-x') || e.target === lb || e.target.classList.contains('mw-lb-stage')) return close();
      if (e.target.closest('.mw-lb-l')) return show(k - 1);
      if (e.target.closest('.mw-lb-r')) return show(k + 1);
      const s = e.target.closest('.mw-lb-strip button'); if (s){ if (tab !== 'ph') setTab('ph'); return show(+s.dataset.k); }
      const t = e.target.closest('.mw-lb-tabs button'); if (t) setTab(t.dataset.tab);
    });
    D.addEventListener('keydown', e => {
      if (lb.hidden) return;
      if (e.key === 'Escape') close();
      else if (tab === 'ph' && e.key === 'ArrowLeft') show(k - 1);
      else if (tab === 'ph' && e.key === 'ArrowRight') show(k + 1);
    });
    // свайп на телефоне
    let sx = null, sy = 0;
    $('.mw-lb-view').addEventListener('touchstart', e => { if (tab !== 'ph') return; sx = e.touches[0].clientX; sy = e.touches[0].clientY; }, {passive: true});
    $('.mw-lb-view').addEventListener('touchend', e => { if (sx === null) return; const dx = e.changedTouches[0].clientX - sx, dy = e.changedTouches[0].clientY - sy; sx = null;
      if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy)) show(k + (dx < 0 ? 1 : -1)); }, {passive: true});
    // ссылка вида /ourworks#mw-3 или #popup:mygallery… с других страниц
    const hs = location.hash;
    if (/^#mw-\d+$/.test(hs)) setTimeout(() => { const a = host.querySelector('.mw-index a[href="' + hs + '"]'); if (a) a.click(); }, 400);
  })();
  // ---------- страница «Дизайнерам» (/designers): <div id="ml-pro"></div> в T123 + родная форма Тильды (T718 в подвале сайта).
  // v2: без упоминания бонусов (страницу видят и клиенты); картинки: рендеры комнат, лента 3D-моделей, фото проектов с /ourworks.
  (function mlPro(){
    const host0 = D.getElementById('ml-pro');
    if (!host0 || host0.dataset.on) return; host0.dataset.on = 1;
    const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const WA = '996500037733';
    const wa = t => 'https://wa.me/' + WA + '?text=' + encodeURIComponent(t);
    const ROOT = BASE.replace(/rooms\/$/, '');            // корень moonlight-3d на GitHub Pages
    const IMG = BASE + 'v2/pro/';
    const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'})[c]);
    const I = {
      room: '<path d="M3 10l9-6 9 6v10H3z"/><path d="M12 9v3m-2.5 0h5l-1 3h-3z"/>',
      pin: '<path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 0 1 13 0c0 5.4-6.5 11-6.5 11z"/><circle cx="12" cy="10" r="2.3"/>',
      wa: '<path d="M4 20l1.3-4A8 8 0 1 1 8 18.7z"/><path d="M9 9.5c0 3 2.5 5.5 5.5 5.5l1.2-1.4-2-1-1 .8a4 4 0 0 1-2.1-2.1l.8-1-1-2z"/>',
      arr: '<path d="M5 12h14M13 6l6 6-6 6"/>'
    };
    const ico = k => '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + I[k] + '</svg>';
    const small = innerWidth < 900, sfx = small ? '_sm' : '';
    const X = '<i class="mp-cross mp-c1"></i><i class="mp-cross mp-c2"></i><i class="mp-cross mp-c3"></i><i class="mp-cross mp-c4"></i>'; // перекрестия по углам рамки, как на листе

    const rec = host0.closest('.t-rec'); if (rec) rec.classList.add('mp-rec');
    const host = D.createElement('div'); host.className = 'mk-root mp'; host0.appendChild(host);
    host.innerHTML = `
<section class="mp-sq" aria-label="От чертежа до света: модель LH53292">
  <div class="mp-sq-stick">
    <div class="mp-sq-paper"></div>
    <canvas class="mp-sq-cv" aria-hidden="true"></canvas>
    <div class="mp-sq-vig"></div>
    <div class="mp-sq-intro mk-wrap">
      <div class="mp-eye">Для дизайнеров и архитекторов</div>
      <h1><span>Свет для</span><span class="mp-l2">ваших проектов</span></h1>
      <p>3D-модели для визуализаций, КП для клиента, шоурум и живые комнаты: всё, чтобы показать свет ещё до покупки.</p>
      <div class="mp-btns"><a class="mw-btn" href="#mp-join">Стать партнёром ${ico('arr')}</a><a class="mw-btn mw-btn-o mp-sq-btn-o" href="/3d">3D-библиотека</a></div>
      <div class="mp-sq-hint">Листайте: от чертежа до света ↓</div>
    </div>
    <div class="mp-sq-stepsbg"></div>
    <div class="mp-sq-steps">
      <div class="mp-sq-st"><b>01</b><div><h3>Чертёж</h3><p>Реальные размеры: каждая деталь снята с живого светильника.</p></div></div>
      <div class="mp-sq-st"><b>02</b><div><h3>Модель</h3><p>Латунь, мрамор, стекло: материалы и текстуры для 3ds Max, Blender и SketchUp.</p></div></div>
      <div class="mp-sq-st"><b>03</b><div><h3>Свет</h3><p>Точки света на своих местах: вечером в визуализации он ляжет как в жизни.</p></div></div>
    </div>
    <div class="mp-sq-bar"><i></i></div>
    <div class="mp-sq-stamp"><span>Ambrella</span><span>LH53292</span><span>650×625×896 мм</span><span>Лист 01</span></div>
    <div class="mp-sq-load"><i></i></div>
  </div>
</section>
<section class="mp-hero">
  <div class="mk-wrap mp-hero-in">
    <div class="mp-hero-t">
      <div class="mp-eye">Лист проекта</div>
      <h2 class="mp-hero-h"><span>Каждая модель</span><span class="mp-l2">в 3D</span></h2>
      <p>Вращайте: люстры, подвесы, бра и розетки в реальном размере. Пять форматов для любой программы.</p>
      <div class="mp-btns"><a class="mw-btn" href="/3d">3D-библиотека ${ico('arr')}</a><a class="mw-btn mw-btn-o" href="#mp-join">Стать партнёром</a></div>
    </div>
    <div class="mp-bp" aria-label="3D-модель из библиотеки">
      <div class="mp-bp-hd"><span class="mp-bp-id"></span><span class="mp-bp-fmt">MAX · BLEND · SKP · GLB · OBJ</span></div>
      <div class="mp-bp-stage">
        <img class="mp-bp-poster" alt="">
        <div class="mp-dim mp-dim-w" aria-hidden="true"><i></i><b></b></div>
        <div class="mp-dim mp-dim-h" aria-hidden="true"><i></i><b></b></div>
        <span class="mp-bp-hint">вращайте</span>
      </div>
      <div class="mp-bp-ft"><div class="mp-bp-tabs" role="tablist" aria-label="Модели"></div><a class="mp-link" href="/3d">Скачать ${ico('arr')}</a></div>
      <i class="mp-cross mp-c1"></i><i class="mp-cross mp-c2"></i><i class="mp-cross mp-c3"></i><i class="mp-cross mp-c4"></i>
    </div>
  </div>
</section>
<div class="mk-wrap">
  <section class="mp-stats mp-a">${X}
    <div><b data-n>280</b><i>+</i><span>3D-моделей светильников</span></div>
    <div><b>5</b><span>форматов: 3ds Max, Blender, SketchUp, GLB, OBJ</span></div>
    <div><b>2</b><span>шоурума в Бишкеке</span></div>
  </section>

  <section class="mp-sec mp-a">
    <div class="mp-sec-hd"><div class="mp-num">01</div><div><h2>3D-библиотека</h2><p>Наши светильники в реальном размере, с материалами, текстурами и точками света. Бесплатно и без регистрации.</p></div>
      <a class="mp-link" href="/3d">Вся библиотека ${ico('arr')}</a></div>
  </section>
</div>
<div class="mk-wrap">
  <section class="mp-desk mp-a" aria-label="Стол дизайнера: чертежи моделей из библиотеки">
    <div class="mp-desk-scene">
      <div class="mp-desk-top">
        <i class="mp-prop mp-ruler" aria-hidden="true"></i><i class="mp-prop mp-pencil" aria-hidden="true"></i><i class="mp-prop mp-mug" aria-hidden="true"></i>
      </div>
      <div class="mp-holo" aria-hidden="true">
        <div class="mp-holo-beam"></div>
        <div class="mp-holo-base"><i></i></div>
        <div class="mp-holo-box"><div class="mp-holo-ph"></div><div class="mp-holo-scan"></div></div>
        <div class="mp-holo-tag"><b></b><span></span></div>
      </div>
    </div>
    <p class="mp-desk-hint">${matchMedia('(hover: hover)').matches ? 'Наведите на чертёж: модель поднимется в 3D' : 'Нажмите на чертёж: модель поднимется в 3D'}</p>
  </section>
  <section class="mp-sec mp-split mp-a">
    <div class="mp-split-t"><div class="mp-num">02</div><h2>КП для клиента</h2>
      <p>Пришлите менеджеру список, спецификацию или проект: подготовим коммерческое предложение с фото, характеристиками и ценами. Его можно сразу отправить клиенту.</p>
      <a class="mp-link" href="${wa('Здравствуйте! Я дизайнер, нужно КП для клиента')}" target="_blank" rel="noopener">Запросить КП в WhatsApp ${ico('arr')}</a></div>
    <div class="mp-kp" aria-hidden="true"><div class="mp-kp-hd"><b>MOONLIGHT</b><span>Коммерческое предложение</span></div><div class="mp-kp-rows"></div><div class="mp-kp-tot"><span>Итого</span><i></i></div><div class="mp-kp-stamp"><span>MOONLIGHT</span><span>Лист 1</span><span>Спецификация</span><span>Листов 1</span></div><div class="mp-kp-tag">пример</div></div>
  </section>

  <section class="mp-sec mp-split mp-flip mp-a">
    <figure class="mp-fig"><a class="mp-shot" href="/#ml-room=bedroom.pend.LH72471"><img src="${IMG}bedroom${sfx}.jpg" alt="Живая комната: спальня" loading="lazy"><i class="mp-call" aria-hidden="true"><b>1</b><em>Ambrella LH72471</em></i><span>${ico('room')}Открыть живую комнату</span></a>${X}<figcaption><span>Вид 1 · спальня · вечер</span><span>свет — живой</span></figcaption></figure>
    <div class="mp-split-t"><div class="mp-num">03</div><h2>Покажите свет клиенту</h2>
      <p>Живые комнаты на сайте: включайте светильники, меняйте яркость и цвет света${typeof ML_SWAP !== 'undefined' ? ', примеряйте другие люстры' : ''}. Удобно обсуждать с клиентом, какой свет нужен.</p>
      <a class="mp-link" href="/#ml-room=living.chand">Гостиная, кухня, спальня, ванная, кабинет ${ico('arr')}</a></div>
  </section>

  <section class="mp-sec mp-works mp-a" hidden>
    <div class="mp-sec-hd"><div class="mp-num">04</div><div><h2>Проекты с нашим светом</h2><p>Интерьеры, где стоят светильники из нашего каталога.</p></div>
      <a class="mp-link" href="/ourworks">Все работы ${ico('arr')}</a></div>
    <div class="mp-works-grid"></div>
  </section>

  <section class="mp-sec mp-a">
    <div class="mp-sec-hd"><div class="mp-num mp-num-s">05</div><div><h2>Шоурумы</h2><p>Приводите клиентов: покажем светильники вживую.</p></div></div>
    <div class="mp-shops">
      <div class="mp-shop"><i class="mp-tagl">A</i>${ico('pin')}<h3>ТЦ «Мегакомфорт»</h3><p>ул. Шопокова, 89, 2 этаж, B23, 34, 35</p><small>пн–сб 9:00–18:00 · вс 10:00–17:00</small></div>
      <div class="mp-shop"><i class="mp-tagl">B</i>${ico('pin')}<h3>БЦ Avangard</h3><p>ул. Токтогула, 125/1, Tower B, 1 этаж</p><small>пн–сб 10:00–18:00 · вс 10:00–17:00</small></div>
    </div>
  </section>

  <section class="mp-join mp-a" id="mp-join">${X}
    <div class="mp-join-t"><h2>Стать партнёром</h2>
      <ol class="mp-steps"><li><b>1</b><span>Оставьте контакты</span></li><li><b>2</b><span>Менеджер свяжется и расскажет об условиях работы</span></li><li><b>3</b><span>Присылайте проекты: КП, модели и шоурум к вашим услугам</span></li></ol>
      <a class="mp-wa" href="${wa('Здравствуйте! Я дизайнер, хочу стать партнёром MOONLIGHT')}" target="_blank" rel="noopener">${ico('wa')}<span>или напишите в WhatsApp</span></a></div>
    <div class="mp-form" id="mpForm"><div class="mp-noform">Форма загружается…</div></div>
  </section>
</div>`;
    // номера разделов по порядку видимых (если проектов нет, «Шоурумы» станут 04)
    const renum = () => host.querySelectorAll('.mp-num').forEach((e, i, all) => { const vis = [...all].filter(x => !x.closest('[hidden]')); const k = vis.indexOf(e); if (k >= 0) e.textContent = String(k + 1).padStart(2, '0'); });
    renum();

    // порядок загрузки: сначала кадры верхней прокрутки; 3D-просмотрщик, модели и «Наши работы» — когда кадры пришли
    // или когда посетитель уже подлистал к блоку (что раньше)
    // пока посетитель внутри верхней сцены, 3D не запускаем: загрузка моделей и шейдеров дёргала прокрутку на телефоне
    let seqDone = false, sqIn = true;
    const later = (el, margin) => new Promise(res => {
      let io = null, done = false;
      const go = () => { if (done) return; done = true; io && io.disconnect(); D.removeEventListener('mp:seqdone', idle); res(); };
      const idle = () => { if (!sqIn) go(); else setTimeout(idle, 1500); };
      if (!el) return go();
      if (seqDone) idle(); else D.addEventListener('mp:seqdone', idle);
      if ('IntersectionObserver' in window){ io = new IntersectionObserver(es => es.some(e => e.isIntersecting) && go(), {rootMargin: margin}); io.observe(el); }
      setTimeout(idle, 15000); // страховка
    });

    // --- верх страницы: «от чертежа до света» — прокрутка листает кадры (room/seq: L — линии Line Art, B — Cycles),
    // поверх рисуются оси, размеры и выноски по проекциям 3D-точек (proj.json). На телефоне облегчённые кадры 960 px.
    (function seqInit(){
      const sec = host.querySelector('.mp-sq'), stick = sec.querySelector('.mp-sq-stick');
      const cv = sec.querySelector('.mp-sq-cv'), cx = cv.getContext('2d');
      const paper = sec.querySelector('.mp-sq-paper'), stamp = sec.querySelector('.mp-sq-stamp'), intro = sec.querySelector('.mp-sq-intro');
      const steps = [...sec.querySelectorAll('.mp-sq-st')], bar = sec.querySelector('.mp-sq-bar i'), load = sec.querySelector('.mp-sq-load');
      const N = 96, V = '?v=4', SM = innerWidth < 900 || (navigator.connection && navigator.connection.saveData);
      const DIR = BASE + 'v2/pro/seq/', KL = SM ? 'Lm' : 'L', KB = SM ? 'Bm' : 'B';
      const L = [], B = []; let got = 0, P = null, W = 0, H = 0, dpr = 1, raf = 0;
      const pad = i => String(i).padStart(3, '0');
      const ss = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
      // порядок загрузки: 1-й кадр, потом каждый 8-й, 4-й, 2-й… — с первых секунд есть что листать
      const order = [1]; for (let s = 8; s >= 1; s >>= 1) for (let i = 1; i <= N; i += s) if (!order.includes(i)) order.push(i);
      // грузим только то, что видно: линии нужны до p≈.66 (кадры 1–64), рендер — с p≈.34 (кадры 33–96).
      // очередь по 16 (до GitHub Pages ответ ~0,7 с, узкая очередь упирается в задержку), а не 128 разом: грубые кадры приходят первыми
      const LMAX = 64, BMIN = 33, Q = [];
      order.forEach(i => { if (i <= LMAX) Q.push([L, KL, i]); if (i >= BMIN) Q.push([B, KB, i]); });
      const TOT = Q.length;
      const start = () => {
        fetch(DIR + 'proj.json' + V).then(r => r.json()).then(j => { P = j; req(); }).catch(() => {});
        const next = () => { const t = Q.shift(); if (!t) return; const [arr, k, i] = t, im = new Image(); im.decoding = 'async';
          im.onload = im.onerror = () => { got++; load.firstChild.style.width = (got / TOT * 100) + '%';
            if (got === TOT){ load.classList.add('done'); seqDone = true; D.dispatchEvent(new Event('mp:seqdone')); }
            if (i === 1 || got % 6 === 0) req(); next(); };
          // декодируем заранее (вне прокрутки), иначе первый показ кадра распаковывает webp прямо во время свайпа
          im.onload = () => { (im.decode ? im.decode() : Promise.resolve()).catch(() => {}).then(() => { im._ok = 1; im.onerror(); }); };
          im.src = DIR + k + '/' + pad(i) + '.webp' + V; arr[i] = im; };
        for (let c = 0; c < 16; c++) next();
      };
      const near = (arr, i) => { for (let d = 0; d < N; d++) for (const j of [i - d, i + d]) { const m = arr[j]; if (m && m._ok && m.naturalWidth) return m; } return null; };
      // «cover»: кадр 16:9 заполняет экран, люстра (центр кадра) — по центру экрана, по высоте чуть выше середины
      const rect = im => { const s = Math.max(W / im.naturalWidth, H / im.naturalHeight), w = im.naturalWidth * s, h = im.naturalHeight * s; return [(W - w) / 2, (H - h) * .35, w, h]; };
      const off = D.createElement('canvas'), ox = off.getContext('2d');
      let hdEl = null, hdTries = 0;
      const headH = () => { // закреплённая шапка сайта: сцена встаёт под ней, а не прячется (элемент ищем один раз)
        if ((!hdEl || !hdEl.isConnected) && hdTries++ < 30) hdEl = [...D.querySelectorAll('.t-menu-base_positionfixed,[class*="menu"]')].find(e => { const s = getComputedStyle(e); return s.position === 'fixed' && e.offsetHeight > 30 && e.offsetHeight < 200 && e.offsetWidth > innerWidth * .8 && e.getBoundingClientRect().top <= 1; }) || null;
        return hdEl && getComputedStyle(hdEl).display !== 'none' ? hdEl.offsetHeight : 0;
      };
      // на телефоне кадр 960 px и так растянут: плотность выше 1,5 только грузит видеочип
      const size = () => { sec.style.setProperty('--mp-head', headH() + 'px'); const d = Math.min(SM ? 1.5 : 2, devicePixelRatio || 1), w = cv.clientWidth, h = cv.clientHeight;
        if (w !== W || h !== H || d !== dpr){ dpr = d; W = w; H = h; cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr); off.width = cv.width; off.height = cv.height; } req(); };
      const req = () => { if (!raf) raf = requestAnimationFrame(() => { raf = 0; draw(); }); };

      // чертёжные слои
      let INK = '188,208,230', TXT = '238,244,250', HALO = '10,22,40';
      const mix = (a, b, t) => a.map((v, i) => Math.round(v + (b[i] - v) * t)).join(',');
      const inkMode = dk => { INK = mix([188, 208, 230], [47, 52, 56], dk); TXT = mix([238, 244, 250], [38, 42, 46], dk); HALO = mix([10, 22, 40], [246, 242, 236], dk); };
      const lerp = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
      const unit = (a, b) => { const dx = b[0] - a[0], dy = b[1] - a[1], d = Math.hypot(dx, dy) || 1; return [dx / d, dy / d]; };
      const line = (a, b, t = 1) => { if (t <= 0) return; const e = lerp(a, b, t); cx.beginPath(); cx.moveTo(a[0], a[1]); cx.lineTo(e[0], e[1]); cx.stroke(); };
      const pen = (q, al) => { const g = cx.createRadialGradient(q[0], q[1], 0, q[0], q[1], 9); g.addColorStop(0, `rgba(235,244,255,${al})`); g.addColorStop(1, `rgba(${INK},0)`); cx.fillStyle = g; cx.fillRect(q[0] - 9, q[1] - 9, 18, 18); };
      const label = (txt, x, y, al, size, rot = 0, align = 'center') => {
        cx.save(); cx.translate(x, y); cx.rotate(rot);
        cx.font = `400 ${size}px ui-monospace,SFMono-Regular,Menlo,Consolas,monospace`; cx.textAlign = align; cx.textBaseline = 'middle';
        cx.lineWidth = 4; cx.lineJoin = 'round'; cx.strokeStyle = `rgba(${HALO},${.7 * al})`; cx.strokeText(txt, 0, 0);
        cx.fillStyle = `rgba(${TXT},${al})`; cx.fillText(txt, 0, 0); cx.restore();
      };
      const typed = (txt, t) => txt.slice(0, Math.ceil(txt.length * Math.min(1, Math.max(0, t))));
      function dim(o1, o2, d1, d2, text, t, al, sc){ // выносные → размерная из середины → засечки → число
        if (t <= 0) return;
        const te = ss(0, .35, t), tl = ss(.25, .75, t), tx = ss(.7, 1, t), u = unit(d1, d2), gap = 5 * sc, over = 7 * sc;
        for (const [o, d] of [[o1, d1], [o2, d2]]){ const v = unit(o, d); line([o[0] + v[0] * gap, o[1] + v[1] * gap], [d[0] + v[0] * over, d[1] + v[1] * over], te); }
        const m = lerp(d1, d2, .5);
        line(m, d1, tl); line(m, d2, tl);
        if (tl > 0 && tl < 1){ pen(lerp(m, d1, tl), al); pen(lerp(m, d2, tl), al); }
        if (tl >= 1){ const k = 6 * sc, n = [(u[0] - u[1]) * k / 1.41, (u[1] + u[0]) * k / 1.41]; for (const d of [d1, d2]) line([d[0] - n[0], d[1] - n[1]], [d[0] + n[0], d[1] + n[1]]); }
        if (tx > 0){
          let rot = Math.atan2(u[1], u[0]); if (rot >= Math.PI / 2 - 1e-3) rot -= Math.PI; if (rot < -Math.PI / 2) rot += Math.PI;
          const off_ = 11 * sc; label(typed(text, tx * 1.6), m[0] + Math.sin(rot) * off_, m[1] - Math.cos(rot) * off_, al, Math.round(13 * sc), rot);
        }
      }
      function callout(p0, dir, num, text, t, al, sc, dk = 0, up = 1){ // точка → наклонная → полка → номер → подпись
        if (t <= 0) return;
        inkMode(dk);
        // не влезает в экран (телефон) — выноска уходит в другую сторону
        cx.font = `400 ${Math.round(13 * sc)}px ui-monospace,SFMono-Regular,Menlo,Consolas,monospace`;
        const need = (80 + 30 + 8) * sc + cx.measureText(text).width + 10;
        if (dir > 0 ? p0[0] + need > W : p0[0] - need < 0) dir = -dir;
        const t1 = ss(0, .3, t), t2 = ss(.25, .55, t), t3 = ss(.5, 1, t);
        const el = [p0[0] + dir * 46 * sc, p0[1] - up * 40 * sc], sh = [el[0] + dir * 34 * sc, el[1]];
        cx.fillStyle = `rgba(${TXT},${al})`; cx.beginPath(); cx.arc(p0[0], p0[1], 3 * sc * t1, 0, 7); cx.fill();
        cx.beginPath(); cx.arc(p0[0], p0[1], 9 * sc * t1, 0, 7); cx.strokeStyle = `rgba(${INK},${al * .45 * (1 - t2)})`; cx.stroke();
        cx.strokeStyle = `rgba(${INK},${al})`;
        line(p0, el, t1); line(el, sh, t2);
        if (t1 > 0 && t1 < 1) pen(lerp(p0, el, t1), al);
        if (t2 <= 0) return;
        const r = 11 * sc, c = [sh[0] + dir * r, sh[1]];
        cx.beginPath(); cx.arc(c[0], c[1], r, -Math.PI / 2, -Math.PI / 2 + 6.2832 * t2); cx.stroke();
        if (t2 >= 1) label(num, c[0], c[1] + .5, al, Math.round(11 * sc));
        if (t3 > 0) label(typed(text, t3), c[0] + dir * (r + 8 * sc), c[1], al, Math.round(13 * sc), 0, dir > 0 ? 'left' : 'right');
      }
      function overlay(p, R, lineA){
        const fp = 1 + Math.min(.9999, p) * (N - 1), sc = Math.max(.75, Math.min(1.25, W / 1400)), mob = W < 640;
        const g = k => { const a = Math.floor(fp), t = fp - a, A = P.f[a][k], Bq = P.f[Math.min(N, a + 1)][k]; return [R[0] + (A[0] + (Bq[0] - A[0]) * t) * R[2], R[1] + (A[1] + (Bq[1] - A[1]) * t) * R[3]]; };
        cx.save(); cx.lineWidth = 1; cx.lineCap = 'round'; inkMode(0);
        const aA = lineA * .75;   // оси симметрии штрихпунктиром — с них чертёж начинается
        if (aA > 0){
          cx.strokeStyle = `rgba(${INK},${aA})`; cx.setLineDash([22 * sc, 5 * sc, 3 * sc, 5 * sc]);
          const ta = ss(.02, .1, p), T = g('axT'), Bt = g('axB'), up = unit(Bt, T);
          line([T[0] + up[0] * 18, T[1] + up[1] * 18], [Bt[0] - up[0] * 30, Bt[1] - up[1] * 30], ta);
          const L0 = g('wA'), R0 = g('wB'), u = unit(L0, R0), c = lerp(L0, R0, .5), tb = ss(.05, .12, p), ext = 60 * sc;
          line(c, [L0[0] - u[0] * ext, L0[1] - u[1] * ext], tb); line(c, [R0[0] + u[0] * ext, R0[1] + u[1] * ext], tb);
          cx.setLineDash([]);
          if (ta > 0 && ta < 1) pen(lerp(T, Bt, ta), aA);
        }
        const aD = Math.min(lineA, 1 - ss(.42, .5, p));   // габариты — когда контур дорисован
        if (aD > 0){
          cx.strokeStyle = `rgba(${INK},${aD})`;
          if (g('hB2')[0] < W - 30) dim(g('hT'), g('hB'), g('hT2'), g('hB2'), '896', ss(.19, .29, p), aD, sc); // на узком экране уходит за край — тогда без него
          dim(g('wA'), g('wB'), g('wA2'), g('wB2'), '650', ss(.25, .35, p), aD, sc);
        }
        const aM = 1 - ss(.6, .66, p);   // материалы — пока модель проявляется; на дневном кадре чернила графитовые
        if (aM > 0 && p > .34){
          const scanY = ss(.34, .58, p) * (H + 160) - 80, dk = q => ss(-40, 40, scanY - q[1]) * (1 - ss(.56, .66, p));
          const rod = lerp(g('axT'), g('axB'), .3), ball = g('cBall'), glass = g('cGlass');
          callout(rod, 1, '1', mob ? 'Металл' : 'Металл, цвет латунь', ss(.37, .43, p), aM, sc, dk(rod));
          callout(ball, 1, '2', 'Мрамор', ss(.42, .48, p), aM, sc, dk(ball));
          callout(glass, -1, '3', mob ? 'Стекло' : 'Рифлёное стекло', ss(.47, .53, p), aM, sc, dk(glass), -1);
        }
        const aL = ss(.8, .86, p);   // свет — когда лампы разгорелись
        if (aL > 0) callout(g('cBulb'), -1, '4', '5 × E14', ss(.82, .9, p), aL, sc, 0);
        inkMode(0); cx.restore();
      }
      function draw(){
        if (!W) return;
        const r = sec.getBoundingClientRect(), total = sec.offsetHeight - stick.offsetHeight;
        if (r.bottom < 0 || r.top > innerHeight) return;
        const p = Math.min(1, Math.max(0, -r.top / total)), f = Math.round(p * (N - 1)) + 1;
        const reveal = ss(.34, .58, p), lineA = 1 - ss(.5, .66, p);
        paper.style.opacity = 1 - ss(.5, .6, p);
        stamp.style.opacity = ss(.06, .12, p) * (1 - ss(.45, .55, p));
        const io = 1 - ss(.02, .1, p); intro.style.opacity = io; intro.style.transform = `translateY(${(1 - io) * -30}px)`; intro.style.visibility = io < .01 ? 'hidden' : '';
        sec.classList.toggle('mp-sq-go', p > .06);
        cx.setTransform(dpr, 0, 0, dpr, 0, 0); cx.clearRect(0, 0, W, H);
        const b = near(B, f), l = near(L, f);
        if (b && reveal > 0){
          ox.setTransform(dpr, 0, 0, dpr, 0, 0); ox.clearRect(0, 0, W, H); ox.drawImage(b, ...rect(b));
          const y = reveal * (H + 160) - 80;
          if (reveal < 1){ // проявление сверху вниз мягкой границей
            const gr = ox.createLinearGradient(0, y - 80, 0, y + 80); gr.addColorStop(0, 'rgba(0,0,0,1)'); gr.addColorStop(1, 'rgba(0,0,0,0)');
            ox.globalCompositeOperation = 'destination-in'; ox.fillStyle = gr; ox.fillRect(0, 0, W, H); ox.globalCompositeOperation = 'source-over';
          }
          cx.drawImage(off, 0, 0, W, H);
          if (reveal < 1){ // полоса «сканера»
            const g2 = cx.createLinearGradient(0, y - 30, 0, y + 30);
            g2.addColorStop(0, 'rgba(188,208,230,0)'); g2.addColorStop(.5, 'rgba(210,228,248,.55)'); g2.addColorStop(1, 'rgba(188,208,230,0)');
            cx.fillStyle = g2; cx.fillRect(0, y - 30, W, 60);
          }
        }
        if (l && lineA > 0){ cx.globalAlpha = lineA; cx.drawImage(l, ...rect(l)); cx.globalAlpha = 1; }
        const im0 = l || b; if (P && im0) overlay(p, rect(im0), lineA);
        const s = p < .34 ? 0 : p < .62 ? 1 : 2;
        steps.forEach((e, i) => e.classList.toggle('on', i === s));
        bar.style.height = (p * 100) + '%';
      }
      addEventListener('scroll', req, {passive: true});
      addEventListener('resize', size, {passive: true});
      size(); start();
      // шапка Тильды появляется позже нашего кода и меняет высоту при прокрутке — перемеряем
      // блок шапки Тильды (T3113) держит в потоке 90 px, а сама шапка ниже (телефон 65) — между ними была тёмная полоса,
      // и низ сцены уезжал под край экрана. Подтягиваем страницу вплотную к шапке (только при загрузке, не при прокрутке)
      const align = () => { const h = headH(); if (!h) return; const m0 = parseFloat(host.style.marginTop) || 0;
        const d = Math.round(sec.getBoundingClientRect().top + scrollY - h - m0); if (d > 0 && d < 160 && -d !== m0){ host.style.marginTop = -d + 'px'; if (scrollY > 0) scrollBy(0, -d - m0); } };
      const init = () => { align(); size(); };
      init(); setTimeout(init, 800); setTimeout(init, 2500); addEventListener('load', init);
      let lastHd = -1, hdRaf = 0; addEventListener('scroll', () => { if (!hdRaf) hdRaf = requestAnimationFrame(() => { hdRaf = 0; const h = headH(); if (h !== lastHd){ lastHd = h; size(); } }); }, {passive: true});
      if ('IntersectionObserver' in window) new IntersectionObserver(es => { sqIn = es[es.length - 1].isIntersecting; }).observe(sec); else sqIn = false;
    })();

    // --- герой: «лист проекта» — живая 3D-модель на чертёжной сетке, размерные линии из models.json
    // по одной модели каждого типа; wall — настенные: не крутим кругом (сзади монтажная сторона), а покачиваем
    const HERO = [
      {code: '390441', kind: 'люстра'},
      {code: 'LH72453', kind: 'подвесная'},
      {code: 'LH53292', kind: 'на штанге'},
      {code: 'LH53294', kind: 'бра', wall: 1},
      {code: 'KR-78-0704-2', kind: 'розетка', wall: 1},
    ];
    const bp = host.querySelector('.mp-bp'), stage = bp.querySelector('.mp-bp-stage'), poster = bp.querySelector('.mp-bp-poster');
    let mv = null, bpList = [], bpCur = -1, bpTimer = 0, touched = false;
    const MV = 'https://cdn.jsdelivr.net/npm/@google/model-viewer@4.3.1/dist/model-viewer.min.js';
    const needMV = () => new Promise(res => {
      if (customElements.get('model-viewer')) return res();
      const s = D.createElement('script'); s.type = 'module'; s.src = MV; D.head.appendChild(s);
      customElements.whenDefined('model-viewer').then(res);
    });
    const bpShow = i => {
      bpCur = (i + bpList.length) % bpList.length; const m = bpList[bpCur];
      const d = String(m.dims || '').split('×').map(x => parseInt(x, 10));
      bp.querySelector('.mp-bp-id').innerHTML = `<b>${esc(m.brand)}</b> ${esc(m.code)} <i class="mp-bp-kind">· ${esc(m.kind)}</i>`;
      bp.querySelector('.mp-dim-w b').textContent = d[0] ? d[0] + ' мм' : '';
      bp.querySelector('.mp-dim-h b').textContent = d[2] ? d[2] + ' мм' : '';
      bp.querySelectorAll('.mp-bp-tabs button').forEach((b, k) => { b.classList.toggle('on', k === bpCur); b.setAttribute('aria-selected', k === bpCur); });
      stage.classList.add('swap');
      poster.src = ROOT + m.poster;
      if (mv){ mv.src = ROOT + m.glb; bpMode(m); }
      setTimeout(() => stage.classList.remove('swap'), 350);
    };
    // вращение — своё, камерой (auto-rotate model-viewer крутит саму модель и копит поворот, настенные тогда оказываются задом).
    // Круглые — оборот 18°/с; настенные — покачивание ±25° перед лицевой стороной (face: где лицо по оси glb, если не спереди)
    let spinRaf = 0, grabbed = false, bpVis = true;
    if ('IntersectionObserver' in window) new IntersectionObserver(es => { bpVis = es[es.length - 1].isIntersecting; }).observe(bp); // grabbed — взяли модель мышкой: дальше крутит сам посетитель
    const bpMode = m => {
      cancelAnimationFrame(spinRaf);
      const f = m.face || 0, wall = !!m.wall;
      mv.cameraOrbit = `${f + (wall ? 25 : 30)}deg ${wall ? 80 : 78}deg auto`;
      mv.jumpCameraToGoal && mv.jumpCameraToGoal();
      if (RM || grabbed) return;
      const t0 = performance.now();
      const step = t => {
        if (grabbed) return;
        if (!bpVis){ spinRaf = requestAnimationFrame(step); return; }
        const k = (t - t0) / 1000;
        mv.cameraOrbit = wall ? `${(f + 25 * Math.cos(k / 2.6)).toFixed(2)}deg 80deg auto` : `${(30 + 18 * k).toFixed(2)}deg 78deg auto`;
        mv.jumpCameraToGoal && mv.jumpCameraToGoal();
        spinRaf = requestAnimationFrame(step);
      };
      spinRaf = requestAnimationFrame(step);
    };
    const bpRun = () => { clearInterval(bpTimer); if (!RM && !touched) bpTimer = setInterval(() => { if (bpVis) bpShow(bpCur + 1); }, 9000); }; // вне экрана модели не листаем (не грузим лишнее)
    const bpInit = M => {
      const V = Object.values(M);
      bpList = HERO.map(h => { const m = V.find(x => x.code === h.code); return m && Object.assign({}, m, h); }).filter(m => m && m.glb && m.poster);
      if (!bpList.length){ bp.hidden = true; return; }
      bp.querySelector('.mp-bp-tabs').innerHTML = bpList.map((m, i) => `<button type="button" role="tab" title="${esc(m.title)}"><img src="${ROOT + m.poster}" alt="${esc(m.title)}"></button>`).join('');
      bp.querySelectorAll('.mp-bp-tabs button').forEach((b, i) => b.onclick = () => { bpShow(i); touched = true; bpRun(); });
      bpShow(0);
      later(bp, '700px').then(needMV).then(() => {
        mv = D.createElement('model-viewer');
        mv.setAttribute('camera-controls', '');
        Object.entries({'interaction-prompt': 'none', 'shadow-intensity': '0', 'environment-image': 'neutral', 'exposure': '1.05', 'camera-orbit': '30deg 78deg auto', 'min-camera-orbit': 'auto 40deg auto', 'max-camera-orbit': 'auto 110deg auto', 'disable-zoom': '', 'touch-action': 'pan-y', 'loading': 'eager', 'alt': '3D-модель светильника'}).forEach(([k, v]) => mv.setAttribute(k, v));
        mv.addEventListener('load', () => stage.classList.add('live'));
        mv.addEventListener('pointerdown', () => { touched = grabbed = true; bpRun(); stage.classList.add('used'); });
        mv.src = ROOT + bpList[bpCur].glb;
        stage.insertBefore(mv, stage.firstChild);
        bpMode(bpList[bpCur]);
      });
      bpRun();
    };

    // --- «стол дизайнера»: листы-чертежи (линии из постеров, room/desk_lines.py → rooms/v2/pro/desk/);
    // наводишь на лист — над ним поднимается голограмма: та же 3D-модель, материалы заменены на светящийся голубой
    const DESK = [ // [код, left %, top %, поворот°, бумага: b — синька, k — калька]; ширина листа задаётся в css
      ['390441', 2, 6, -6, 'b'], ['LH72453', 17.5, 2, 4, 'k'], ['LH53292', 33, 7, -2, 'b'], ['39764', 50, 1, 6, 'b'], ['LH55202', 66, 6, -4, 'k'], ['LH53294', 82, 3, 5, 'b'],
      ['LH72471', 4, 43, 3, 'b'], ['901193', 20, 46, -5, 'b'], ['LH56064', 36, 41, 2, 'k'], ['LH58114', 52, 45, -7, 'b'], ['LH55104', 68, 42, 4, 'b'], ['TR303244', 83.5, 46, -3, 'k'],
    ];
    const DESK_SM = { '390441': [3, 3, -5], 'LH53292': [36, 1, 4], 'LH53294': [68, 4, -3], 'LH72471': [4, 51, 4], 'LH56064': [37, 49, -4], '39764': [68, 52, 3] };
    const DESK_WALL = { 'LH53294': 1 };
    function deskInit(M){
      const sec = host.querySelector('.mp-desk'), scene = sec.querySelector('.mp-desk-scene'), top = sec.querySelector('.mp-desk-top');
      const holo = sec.querySelector('.mp-holo'), hbox = holo.querySelector('.mp-holo-box'), ph = holo.querySelector('.mp-holo-ph');
      const V = Object.values(M), DIR = BASE + 'v2/pro/desk/';
      const list = DESK.map(d => { const m = V.find(x => x.code === d[0]); if (!m || !m.glb) return null;
        const s = small ? DESK_SM[d[0]] : d.slice(1, 4); return s && {m, l: s[0], t: s[1], r: s[2], p: d[4]}; }).filter(Boolean);
      if (!list.length){ sec.hidden = true; return; }
      const dimsOf = m => String(m.dims || '').replace(/ /g, '');
      list.forEach((x, i) => {
        const a = D.createElement('a');
        a.className = 'mp-sheet mp-p-' + x.p; a.href = '/3d';
        a.style.cssText = `left:${x.l}%;top:${x.t}%;--r:${x.r}deg`;
        a.setAttribute('aria-label', `${x.m.title}: 3D-модель`);
        a.innerHTML = `<i class="mp-sheet-g"></i><img src="${DIR + x.m.code}.png" alt="" loading="lazy" draggable="false">`
          + `<span class="mp-sheet-st"><b>${esc(x.m.brand)} ${esc(x.m.code)}</b><em>${dimsOf(x.m) ? dimsOf(x.m) + ' мм' : esc(x.m.cat || '')}</em><u>Лист ${String(i + 1).padStart(2, '0')}</u></span>`;
        a._m = x.m; top.appendChild(a);
      });

      // одна model-viewer на всю сцену, переезжает к листу
      let mv = null, cur = null, hideT = 0, raf = 0, loadedSrc = '';
      const holoMat = () => { // голограмма: без текстур, полупрозрачный голубой со свечением
        try { mv.model.materials.forEach(mt => {
          const p = mt.pbrMetallicRoughness;
          p.baseColorTexture && p.baseColorTexture.setTexture(null);
          p.metallicRoughnessTexture && p.metallicRoughnessTexture.setTexture(null);
          mt.emissiveTexture && mt.emissiveTexture.setTexture(null);
          p.setBaseColorFactor([0.3, 0.75, 1, 0.2]); p.setMetallicFactor(0); p.setRoughnessFactor(1);
          mt.setEmissiveFactor([0.06, 0.32, 0.65]); mt.setAlphaMode('BLEND'); mt.setDoubleSided && mt.setDoubleSided(true);
        }); } catch (e) {}
      };
      const spin = wall => {
        cancelAnimationFrame(raf);
        const t0 = performance.now();
        const step = t => { const k = (t - t0) / 1000;
          mv.cameraOrbit = wall ? `${(25 * Math.cos(k / 2.2)).toFixed(2)}deg 80deg auto` : `${(20 + 40 * k).toFixed(2)}deg 76deg auto`;
          mv.jumpCameraToGoal && mv.jumpCameraToGoal();
          if (!RM) raf = requestAnimationFrame(step); };
        raf = requestAnimationFrame(step);
      };
      const ensureMV = () => mv ? Promise.resolve() : needMV().then(() => {
        if (mv) return;
        mv = D.createElement('model-viewer');
        Object.entries({'interaction-prompt': 'none', 'shadow-intensity': '0', 'environment-image': 'neutral', 'exposure': '1.2', 'disable-zoom': '', 'disable-pan': '', 'loading': 'eager', 'alt': ''}).forEach(([k, v]) => mv.setAttribute(k, v));
        mv.addEventListener('load', () => { holoMat(); loadedSrc = mv.src; if (cur) holo.classList.add('live'); });
        hbox.insertBefore(mv, hbox.firstChild);
      });
      const place = a => { // голограмма встаёт над листом в экранных координатах (стол в перспективе, она — нет)
        const s = scene.getBoundingClientRect(), r = a.getBoundingClientRect();
        const cx = r.left - s.left + r.width / 2, by = r.top - s.top + r.height * .55;
        // проектор, луч и модель — на одной вертикали. У края окна голограмма уменьшается (по бокам у неё пустые поля,
        // им можно заходить за край), а не отъезжает от листа: наклонный луч смотрелся криво
        const K = .42, room = Math.min(cx + s.left, innerWidth - s.left - cx) - 4;
        const w0 = Math.max(small ? 240 : 300, Math.min(small ? 300 : 420, r.width * 2.3)), w = Math.min(w0, Math.max(small ? 190 : 240, room / K));
        const h = w * K + 4, L = Math.max(h - s.left, Math.min(innerWidth - s.left - h, cx));
        holo.style.cssText = `left:${L}px;top:${by}px;--w:${w}px`;
        // подпись шире голограммы — сдвигаем только её, чтобы не обрезалась краем
        const t = holo.querySelector('.mp-holo-tag').offsetWidth / 2 + 6, X = L + s.left;
        holo.style.setProperty('--tx', Math.max(t - X, Math.min(innerWidth - t - X, 0)) + 'px');
      };
      const show = a => {
        clearTimeout(hideT);
        if (cur === a) return;
        if (cur) cur.classList.remove('on');
        cur = a; a.classList.add('on'); top.classList.add('has-on');
        const m = a._m, src = ROOT + m.glb;
        holo.querySelector('.mp-holo-tag b').textContent = `${m.brand} ${m.code}`;
        holo.querySelector('.mp-holo-tag span').textContent = dimsOf(m) ? dimsOf(m) + ' мм' : (m.cat || '');
        place(a);
        ph.style.setProperty('--img', `url("${DIR + m.code}.png")`);
        holo.classList.remove('on', 'live'); void holo.offsetWidth; holo.classList.add('on');
        ensureMV().then(() => {
          if (cur !== a) return;
          if (loadedSrc === src) holo.classList.add('live'); else mv.src = src;
          // вращаем вокруг оси подвеса (x=z=0 в glb), а не центра габаритов — иначе несимметричные люстры «водит»
          mv.cameraTarget = DESK_WALL[m.code] ? 'auto auto auto' : '0m auto 0m';
          spin(!!DESK_WALL[m.code]);
        });
      };
      const hide = (now) => {
        clearTimeout(hideT);
        hideT = setTimeout(() => { if (cur) cur.classList.remove('on'); cur = null; top.classList.remove('has-on'); holo.classList.remove('on', 'live'); cancelAnimationFrame(raf); }, now ? 0 : 260);
      };
      // мышь — наведение; палец/перо — первое касание показывает голограмму, второе ведёт в библиотеку.
      // Тип указателя берём из pointerdown (на Android тап ещё и ставит фокус на ссылку — раньше это «съедало» первое касание)
      let pt = 'mouse', wasOn = false;
      top.querySelectorAll('.mp-sheet').forEach(a => {
        a.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') show(a); });
        a.addEventListener('pointerleave', e => { if (e.pointerType === 'mouse') hide(); });
        a.addEventListener('pointerdown', e => { pt = e.pointerType || 'mouse'; wasOn = cur === a; });
        a.addEventListener('focus', () => { if (a.matches(':focus-visible')) show(a); }); a.addEventListener('blur', () => { if (pt === 'mouse') hide(); });
        a.addEventListener('click', e => { const touch = pt !== 'mouse'; pt = 'mouse'; if (touch && !wasOn){ e.preventDefault(); show(a); } wasOn = false; });
        a.addEventListener('contextmenu', e => { if (pt !== 'mouse') e.preventDefault(); }); // долгое касание — не меню ссылки
      });
      D.addEventListener('pointerdown', e => { if (cur && e.pointerType !== 'mouse' && !e.target.closest('.mp-sheet')) hide(true); });
      addEventListener('resize', () => cur && place(cur), {passive: true});
      // подгружаем модели заранее, когда стол показался (они лёгкие: 0,2–1,7 МБ), чтобы голограмма вставала сразу
      later(sec, '900px').then(() => {
        // прогрев: невидимая голограмма грузит первую модель — декодер Draco и шейдеры голубого материала
        // готовы заранее, первое наведение не ждёт их
        ensureMV().then(() => { if (!cur && !loadedSrc && !mv.src) mv.src = ROOT + list[0].m.glb; });
        list.reduce((p, x) => p.then(() => fetch(ROOT + x.m.glb, {priority: 'low'}).then(r => r.blob()).catch(() => {})), new Promise(r => setTimeout(r, 600)));
      });
    }

    // --- models.json: герой, стол дизайнера, цифры, КП-пример
    fetch(ROOT + 'models.json').then(r => r.json()).then(M => {
      bpInit(M);
      const V = Object.values(M);
      const n = V.filter(m => m.zip || m.zips).length;
      const nb = host.querySelector('.mp-stats b[data-n]'); if (nb && n > 20) nb.textContent = Math.floor(n / 10) * 10;
      deskInit(M);
      // КП-пример: 3 позиции с картинками, без цен
      const rows = ['LH72453', 'LH72471', '901193'].map(c => V.find(m => m.code === c)).filter(Boolean);
      host.querySelector('.mp-kp-rows').innerHTML = rows.map((m, i) => `<div class="mp-kp-r"><u>${String(i + 1).padStart(2, '0')}</u><img src="${ROOT + m.poster}" alt=""><div><b>${esc(m.title)}</b><small>${esc((m.size || '').split(',')[0])}</small></div><em>${[2, 1, 1][i]} шт</em><i></i></div>`).join('');
    }).catch(() => { host.querySelector('.mp-desk').hidden = true; bp.hidden = true; });

    // --- проекты со страницы «Наши работы» (родной блок T829 там)
    later(host.querySelector('.mp-works'), '900px').then(() => fetch('/ourworks')).then(r => r.ok ? r.text() : '').then(html => {
      if (!html) return;
      const doc = new DOMParser().parseFromString(html, 'text/html');
      const items = [...doc.querySelectorAll('.t829__grid-item')].map((it, i) => {
        const im = it.querySelector('.t829__img'), t = it.querySelector('.t-card__title');
        return {i, img: im && (im.dataset.original || im.getAttribute('src')), title: t ? t.textContent.trim() : ''};
      }).filter(x => x.img);
      if (!items.length) return;
      const sized = u => { const m = /^https:\/\/static\.tildacdn\.[a-z]+\/(til[a-z0-9-]+)\/([^/?#]+)$/.exec(u || ''); return m ? 'https://thb.tildacdn.net/' + m[1] + '/-/resize/' + (small ? 600 : 900) + 'x/' + m[2] : u; };
      const sec = host.querySelector('.mp-works');
      sec.querySelector('.mp-works-grid').innerHTML = items.slice(0, 5).map(x => `<a class="mp-work" href="/ourworks#mw-${x.i + 1}"><img src="${sized(x.img)}" alt="${esc(x.title)}" loading="lazy" onerror="this.onerror=null;this.src='${esc(x.img)}'"><span><u>${String(x.i + 1).padStart(2, '0')}</u>${esc(x.title)}</span></a>`).join('');
      sec.hidden = false; renum();
    }).catch(() => {});

    // --- родная форма Тильды: переносим к себе, добавляем поля
    function takeForm(){
      // только контактная форма подвала (T718)! первой на странице может стоять форма корзины (T706, formname=Cart) —
      // её брать нельзя: заявка ушла бы как заказ из корзины
      const form = D.querySelector('.t718 form.t-form:not(.mp-done)');
      if (!form) return false;
      // маска телефона Тильды ищет поле внутри #rec подвала: забрать форму раньше = пустой код страны и «Обязательное поле» при отправке
      const code = form.querySelector('.t-input-phonemask__select-code');
      if (form.querySelector('.js-phonemask-input') || (code && !code.textContent.trim())) return false;
      form.classList.add('mp-done');
      // форма живёт в подвале сайта (T718): переносим только её, адреса и телефоны в подвале остаются
      const r = form.closest('.t-rec'); if (r) r.classList.add('mp-src-rec');
      const box = host.querySelector('#mpForm'); box.innerHTML = ''; box.appendChild(form);
      const inputs = form.querySelector('.t-form__inputsbox');
      const ta = form.querySelector('textarea:not([name^="form-spec"])');
      const sub = form.querySelector('.t-form__submit');
      const add = (name, ph, area) => {
        const g = D.createElement('div'); g.className = 't-input-group t-input-group_' + (area ? 'ta' : 'in') + ' mp-extra';
        g.innerHTML = `<div class="t-input-block">${area ? `<textarea name="${name}" class="t-input" rows="3" placeholder="${ph}" aria-label="${ph}"></textarea>` : `<input type="text" name="${name}" class="t-input" placeholder="${ph}" aria-label="${ph}">`}</div>`;
        const tg = ta && ta.closest('.t-input-group');
        if (tg) tg.before(g); else if (sub && sub.parentNode) sub.parentNode.insertBefore(g, sub); else (inputs || form).appendChild(g);
      };
      add('Studio', 'Студия или компания');
      add('Portfolio', 'Instagram или сайт с работами');
      add('Comment', 'Комментарий: какие проекты ведёте', true);
      // Тильда передаёт менеджерам только поля, заданные в самом блоке (Name, Phone, Textarea): свои поля собираем в Textarea, она скрыта
      if (ta){
        (ta.closest('.t-input-group') || ta).style.display = 'none';
        const val = n => { const e = form.querySelector('[name="' + n + '"]'); return e ? e.value.trim() : ''; };
        const pack = () => { ta.value = ['ПАРТНЁРСТВО ДЛЯ ДИЗАЙНЕРОВ', ...[['Студия', 'Studio'], ['Портфолио', 'Portfolio'], ['Комментарий', 'Comment']].filter(p => val(p[1])).map(p => p[0] + ': ' + val(p[1]))].join('\n'); };
        ['input', 'change', 'keydown', 'click', 'submit'].forEach(ev => form.addEventListener(ev, pack, true));
        pack();
      }
      const nm = form.querySelector('input[name="Name"]'); if (nm) nm.placeholder = 'Ваше имя';
      const tag = D.createElement('input'); tag.type = 'hidden'; tag.name = 'Заявка'; tag.value = 'Партнёрство для дизайнеров'; form.appendChild(tag);
      const btn = form.querySelector('.t-submit'); if (btn){ const t = btn.querySelector('.t-btnflex__text') || btn; t.textContent = 'Отправить заявку'; }
      form.querySelectorAll('[style]').forEach(e => { if (e.matches('input,textarea,.t-submit,.t-input')) e.removeAttribute('style'); });
      return true;
    }
    if (!takeForm()){ let n = 0; const t = setInterval(() => { if (takeForm() || ++n > 480) return clearInterval(t); if (n === 40) host.querySelector('#mpForm').innerHTML = '<div class="mp-noform">Форма не загрузилась. Напишите нам в WhatsApp, кнопка слева.</div>'; }, 250); }

    // появление при прокрутке
    const items = host.querySelectorAll('.mp-a');
    if (RM || !('IntersectionObserver' in window)) items.forEach(e => e.classList.add('in'));
    else { const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting){ e.target.classList.add('in'); io.unobserve(e.target); } }), {rootMargin: '0px 0px -10% 0px'}); items.forEach(e => io.observe(e)); }
  })();
  // ---------- ночь для ЛЮБЫХ блоков Тильды, которые добавит мастер (текст, обложки без фото, карточки, формы, Zero Block…)
  // Один раз запоминаем «дневные» цвета каждого элемента и выдаём ночной вариант классами (стили в night_any.css):
  // светлый фон → фон сайта / чуть светлее (цветной — тёмный того же оттенка), тёмный текст → светлый, тёмные рамки и значки → светлые.
  // Свои блоки (фирменные, каталог, шапка, корзина, поиск) не трогаем — у них ручная ночная тема.
  // Оставить блок как днём: якорь блока (Настройки блока → «Якорь для ссылки») начинается с keep, например keep-promo.
  (function mlNightAny(){
    const SKIP_REC = '[data-bg-color="#f4f4fb"],[data-bg-color="#201f1f"]';
    const SKIP_IN = '[id^="ml-"],.ml-keep,.ml-cat,.t-store,.t-catalog,.t3113,.t706,.t985,.t-cover,.t-menu-base,.t-menusub';
    const done = new WeakSet();
    const rgb = c => { const m = c && c.match(/rgba?\(([^)]+)\)/); if (!m) return null;
      const p = m[1].split(/[ ,\/]+/).filter(Boolean).map(parseFloat); return {r: p[0], g: p[1], b: p[2], a: p[3] == null ? 1 : p[3]}; };
    const lum = c => { const f = v => { v /= 255; return v <= .03928 ? v / 12.92 : Math.pow((v + .055) / 1.055, 2.4); }; return .2126 * f(c.r) + .7152 * f(c.g) + .0722 * f(c.b); };
    const hsl = c => { const r = c.r / 255, g = c.g / 255, b = c.b / 255, mx = Math.max(r, g, b), mn = Math.min(r, g, b), l = (mx + mn) / 2;
      if (mx === mn) return [0, 0, l]; const d = mx - mn, s = l > .5 ? d / (2 - mx - mn) : d / (mx + mn);
      const h = mx === r ? (g - b) / d + (g < b ? 6 : 0) : mx === g ? (b - r) / d + 2 : (r - g) / d + 4; return [h * 60, s, l]; };
    const css = (h, s, l) => `hsl(${h.toFixed(0)} ${(s * 100).toFixed(0)}% ${(l * 100).toFixed(0)}%)`;
    const same = (a, b) => a && b && Math.abs(a.r - b.r) + Math.abs(a.g - b.g) + Math.abs(a.b - b.b) < 12;
    const hasImg = (el, cs) => (cs.backgroundImage && cs.backgroundImage !== 'none' && !/gradient/.test(cs.backgroundImage)) || el.classList.contains('t-bgimg') || el.hasAttribute('data-original') || el.hasAttribute('data-content-cover-bg');
    const keep = rec => [...rec.querySelectorAll('a[name],[data-anchor]')].some(a => /^keep/i.test(a.getAttribute('name') || a.getAttribute('data-anchor') || ''))
      || /^keep/i.test(rec.getAttribute('data-anchor') || '');
    function recBg(rec){
      for (const el of [rec, rec.firstElementChild, rec.querySelector('.t396__artboard,.t-section,.t-container')]){
        if (!el) continue; const cs = getComputedStyle(el); if (hasImg(el, cs)) return {img: true}; const c = rgb(cs.backgroundColor); if (c && c.a > .5) return c; }
      const b = rgb(getComputedStyle(D.body).backgroundColor); return b && b.a > .5 && !root.dataset.tod ? b : {r: 255, g: 255, b: 255, a: 1};
    }
    function pass(rec, base){
      rec.querySelectorAll('*').forEach(el => {
        if (done.has(el)) return; done.add(el);
        if (el.closest(SKIP_IN)) return;
        const cs = getComputedStyle(el);
        // фон
        const bg = rgb(cs.backgroundColor);
        if (bg && bg.a > .3 && !hasImg(el, cs) && lum(bg) > .45){
          const [h, s] = hsl(bg);
          if (same(bg, base)) el.classList.add('ml-na-bg0');
          else if (s < .12) el.classList.add('ml-na-bg');
          else { el.style.setProperty('--na-bg', css(h, Math.min(s, .35), .2)); el.classList.add('ml-na-bg'); }
        }
        // текст: элементы с собственным текстом и поля форм
        const own = /^(INPUT|TEXTAREA|SELECT)$/.test(el.tagName) || [...el.childNodes].some(n => n.nodeType === 3 && n.nodeValue.trim());
        const fg = rgb(cs.color);
        if (own && fg && fg.a > .2){ const L = lum(fg);
          if (L < .45){ const [h, s] = hsl(fg);
            if (s < .15) el.classList.add(L < .1 ? 'ml-na-tx' : 'ml-na-mu');
            else { el.style.setProperty('--na-c', css(h, s, Math.max(.68, 1 - hsl(fg)[2]))); el.classList.add('ml-na-tx'); } } }
        // рамки и линии
        const bw = parseFloat(cs.borderTopWidth) + parseFloat(cs.borderBottomWidth) + parseFloat(cs.borderLeftWidth) + parseFloat(cs.borderRightWidth);
        if (bw > 0){ const bc = rgb(cs.borderTopColor) || rgb(cs.borderLeftColor); if (bc && bc.a > .1 && lum(bc) < .5) el.classList.add('ml-na-bd'); }
        // значки svg тёмного цвета
        if (el.tagName === 'svg'){ const p = el.querySelector('[fill]:not([fill="none"]),[stroke]:not([stroke="none"])') || el;
          const pc = getComputedStyle(p); const c = rgb(pc.fill !== 'none' ? pc.fill : pc.stroke); if (c && lum(c) < .3) el.classList.add('ml-na-ic'); }
      });
    }
    function scan(){
      D.querySelectorAll('.t-rec').forEach(rec => {
        if (!rec.classList.contains('ml-na')){
          if (rec.dataset.naSeen) return; rec.dataset.naSeen = 1;
          if (rec.matches(SKIP_REC) || rec.querySelector(SKIP_IN) || keep(rec)) return;
          const base = recBg(rec); if (base.img || lum(base) < .45) return;
          rec.classList.add('ml-na'); rec._naBase = base;
        }
        pass(rec, rec._naBase);
      });
    }
    const run = () => { try { scan(); } catch (e) {} };
    run(); setTimeout(run, 1500); setTimeout(run, 4000);
    addEventListener('load', () => setTimeout(run, 300));
    window.mlNightScan = run;
  })();
  // ---------- свой поиск по каталогу (24.11) вместо поиска Тильды (тот ничего не находил).
  // Товары — живьём из «Каталога товаров» Тильды (раздел «Все»), мастеру ничего поддерживать не надо.
  // При переносе на другой проект: в HEAD до бандла <script>window.mlSearch={part:'…',rec:'…'}</script> (раздел «Все» и блок каталога)
  (() => {
    if (window.__mlSearch) return; window.__mlSearch = 1;
    if (typeof mlStore === 'undefined' || typeof mlShop === 'undefined') return;
    // каталог по домену: основной сайт → раздел «Все товары» основного проекта, иначе тест-проект
    const MAIN = /(^|\.)moonlight-kg\.store$/.test(location.hostname);
    const CFG = Object.assign(MAIN ? {part: '111565813801', rec: '2312254093'} : {part: '907933120514', rec: '6109761903'}, window.mlSearch || {});
    const KEY = 'ml-srch-v1', TTL = 30 * 60e3, PAGE = 24;
    const esc = mlEsc, ls = {get: k => { try { return localStorage.getItem(k); } catch (e){ return null; } }, set: (k, v) => { try { v == null ? localStorage.removeItem(k) : localStorage.setItem(k, v); } catch (e){} }};
    // ---- нормализация: регистр, ё, раскладка, транслит
    const norm = s => String(s || '').toLowerCase().replace(/ё/g, 'е').replace(/[^a-zа-я0-9]+/g, ' ').trim();
    const EN = "qwertyuiop[]asdfghjkl;'zxcvbnm,.`", RU = 'йцукенгшщзхъфывапролджэячсмитьбюё';
    const layout = s => [...String(s).toLowerCase()].map(c => { const i = EN.indexOf(c); return i < 0 ? c : RU[i]; }).join('');
    const TR = {а: 'a', б: 'b', в: 'v', г: 'g', д: 'd', е: 'e', ж: 'zh', з: 'z', и: 'i', й: 'y', к: 'k', л: 'l', м: 'm', н: 'n', о: 'o', п: 'p', р: 'r', с: 's', т: 't', у: 'u', ф: 'f', х: 'h', ц: 'ts', ч: 'ch', ш: 'sh', щ: 'sch', ы: 'y', э: 'e', ю: 'yu', я: 'ya', ь: '', ъ: ''};
    const translit = s => [...s].map(c => TR[c] !== undefined ? TR[c] : c).join('');
    // ---- данные
    let data = null, loading = null;
    function load(){
      if (data) return Promise.resolve(data);
      if (loading) return loading;
      try { const c = JSON.parse(ls.get(KEY) || 'null'); if (c && Date.now() - c.t < TTL && c.items && c.items.length){ data = index(c); return Promise.resolve(data); } } catch (e){}
      loading = mlStore.load(CFG.part, CFG.rec).then(r => {
        const parts = r.parts.filter(p => !p.root).map(p => ({uid: p.uid, t: p.t, h: p.h, par: p.par}));
        const c = {t: Date.now(), parts, items: r.items};
        ls.set(KEY, JSON.stringify(c)); if (!ls.get(KEY)) ls.set(KEY, JSON.stringify(Object.assign({}, c, {items: r.items.map(x => Object.assign({}, x, {d: undefined, g: undefined}))})));
        data = index(c); loading = null; return data;
      }, e => { loading = null; throw e; });
      return loading;
    }
    function index(c){
      const pt = {}; c.parts.forEach(p => pt[p.uid] = p);
      const brands = {};
      c.items.forEach(x => {
        const ps = (x.pu || []).map(u => pt[u]).filter(Boolean);
        x._n = norm(x.n); x._b = norm(x.b); x._s = norm(x.s).replace(/ /g, ''); x._p = norm(ps.map(p => p.t).join(' '));
        x._w = (x._n + ' ' + x._b + ' ' + x._p).split(' ');
        if (x.b) (brands[x.b] = brands[x.b] || {n: x.b, _n: x._b, c: 0}).c++;
      });
      const counts = {}; c.items.forEach(x => (x.pu || []).forEach(u => counts[u] = (counts[u] || 0) + 1));
      const parts = c.parts.filter(p => counts[p.uid] && !/^бренд/i.test(p.t)).map(p => Object.assign({}, p, {_n: norm(p.t), c: counts[p.uid]}));
      return {items: c.items, parts, brands: Object.values(brands)};
    }
    // ---- поиск: каждое слово запроса должно найтись (начало слова названия/бренда/раздела или часть артикула)
    // одна опечатка (замена, лишняя или пропущенная буква) — для слов от 4 букв
    const near = (w, t) => { if (Math.abs(w.length - t.length) > 1) return false; let i = 0, j = 0, e = 0;
      while (i < w.length && j < t.length){ if (w[i] === t[j]){ i++; j++; continue; } if (++e > 1) return false;
        if (w.length > t.length) i++; else if (w.length < t.length) j++; else { i++; j++; } } return e + (w.length - i) + (t.length - j) <= 1; };
    let fuzzy = false;
    function score(x, toks){
      let s = 0;
      for (const t of toks){
        let best = 0;
        if (t.length >= 3 && x._s.includes(t)) best = x._s === t ? 40 : 14;
        x._w.forEach((w, i) => { if (w.startsWith(t)) { const v = (w === t ? 6 : 4) + (i < 3 ? 2 : 0); if (v > best) best = v; } });
        if (!best && t.length >= 4 && x._n.includes(t)) best = 2;
        if (!best && fuzzy && t.length >= 4) x._w.forEach(w => { if (!best && (near(w.slice(0, t.length), t) || near(w.slice(0, t.length + 1), t) || near(w, t))) best = 1; });
        if (!best) return 0;
        s += best;
      }
      if (x.p) s += .5; if (x.i) s += .5;
      return s;
    }
    function find(q, brand){
      const d = data; if (!d) return {items: [], parts: [], brands: []};
      const run = qq => { const toks = norm(qq).split(' ').filter(Boolean);
        if (!toks.length) return [];
        return d.items.map(x => [x, score(x, toks)]).filter(a => a[1] > 0).sort((a, b) => b[1] - a[1]).map(a => a[0]); };
      let items = run(q), fixed = '', how = '';
      if (!items.length && /[a-z]/i.test(q)){ const l = layout(q); const r = run(l); if (r.length){ items = r; fixed = l; how = 'layout'; } }
      if (!items.length && /[а-я]/i.test(q)){ const t = translit(norm(q)); const r = run(t); if (r.length){ items = r; fixed = t; how = 'tr'; } }
      if (!items.length){ fuzzy = true; items = run(fixed || q); fuzzy = false; if (items.length) how = 'typo'; }
      const qn = norm(fixed || q);
      const parts = qn ? d.parts.filter(p => qn.split(' ').every(t => p._n.split(' ').some(w => w.startsWith(t)))).sort((a, b) => b.c - a.c).slice(0, 6) : [];
      const bq = qn.split(' ').filter(Boolean);
      const brands = bq.length ? d.brands.filter(b => bq.some(t => t.length >= 2 && b._n.split(' ').some(w => w.startsWith(t)))).sort((a, b) => b.c - a.c).slice(0, 5) : [];
      // бренды из найденных товаров — для фильтра
      const facet = {}; items.forEach(x => { if (x.b) facet[x.b] = (facet[x.b] || 0) + 1; });
      if (brand) items = items.filter(x => x.b === brand);
      return {items, parts, brands, fixed, facet, how};
    }
    // ---- окно поиска
    const box = D.createElement('div'); box.className = 'ml-sr'; box.hidden = true;
    box.innerHTML = `<div class="ml-sr-bg"></div><div class="ml-sr-pan" role="dialog" aria-modal="true" aria-label="Поиск по каталогу">
  <div class="ml-sr-top"><label class="ml-sr-in">${ML_ICO.search}<input type="search" placeholder="Люстра, бра, трековый, артикул или бренд…" autocomplete="off" spellcheck="false" enterkeyhint="search"><button type="button" class="ml-sr-clr" aria-label="Очистить" hidden>${ML_ICO.x}</button></label>
  <button type="button" class="ml-sr-x" aria-label="Закрыть поиск">${ML_ICO.x}</button></div>
  <div class="ml-sr-body"></div></div>`;
    D.body.appendChild(box);
    const inp = box.querySelector('input'), body = box.querySelector('.ml-sr-body'), clr = box.querySelector('.ml-sr-clr');
    const shop = mlShop(box);
    let brand = '', shown = PAGE, last = null, lastFocus = null;
    const HINTS = ['люстра', 'трековый', 'магнитная система', 'бра', 'точечный', 'подвесной', 'лента', 'настольная лампа', 'уличный', 'торшер'];
    const recent = () => { try { return JSON.parse(ls.get('ml-srch-recent') || '[]'); } catch (e){ return []; } };
    const remember = q => { q = q.trim(); if (q.length < 2) return; ls.set('ml-srch-recent', JSON.stringify([q, ...recent().filter(x => x !== q)].slice(0, 6))); };
    const chip = (q, cls) => `<button type="button" class="ml-sr-chip${cls ? ' ' + cls : ''}" data-q="${esc(q)}">${esc(q)}</button>`;
    const wa = q => `https://wa.me/${ML_WA}?text=` + encodeURIComponent(`Здравствуйте! Ищу на сайте: ${q}`);
    function render(){
      const q = inp.value; clr.hidden = !q;
      if (!data){ body.innerHTML = `<div class="ml-sr-msg"><span class="ml-sr-spin"></span>Загружаю каталог…</div>`; return; }
      if (!norm(q)){
        const r = recent();
        body.innerHTML = (r.length ? `<div class="ml-sr-h">Вы искали</div><div class="ml-sr-chips">${r.map(x => chip(x, 'ml-sr-rec')).join('')}</div>` : '') +
          `<div class="ml-sr-h">Часто ищут</div><div class="ml-sr-chips">${HINTS.map(x => chip(x)).join('')}</div>` +
          `<div class="ml-sr-h">Разделы</div><div class="ml-sr-parts">${data.parts.filter(p => !p.par).sort((a, b) => b.c - a.c).slice(0, 10).map(p => `<a href="${esc(p.h || '/catalog')}">${esc(p.t)}<small>${p.c}</small></a>`).join('')}</div>`;
        return;
      }
      const r = last = find(q, brand);
      const n = r.items.length;
      let h = '';
      if (r.how === 'layout') h += `<div class="ml-sr-fix">Показываю «<b>${esc(r.fixed)}</b>» — похоже, была английская раскладка</div>`;
      else if (r.how === 'tr') h += `<div class="ml-sr-fix">Показываю «<b>${esc(r.fixed)}</b>»</div>`;
      else if (r.how === 'typo') h += `<div class="ml-sr-fix">Точных совпадений нет — показываю похожие</div>`;
      if (r.parts.length || r.brands.length) h += `<div class="ml-sr-parts">${r.parts.map(p => `<a href="${esc(p.h || '/catalog')}"><i>раздел</i>${esc(p.t)}<small>${p.c}</small></a>`).join('')}${r.brands.map(b => `<button type="button" data-b="${esc(b.n)}" class="${brand === b.n ? 'on' : ''}"><i>бренд</i>${esc(b.n)}<small>${b.c}</small></button>`).join('')}</div>`;
      if (!n){
        h += `<div class="ml-sr-empty"><b>Ничего не нашлось${brand ? ' у ' + esc(brand) : ''}</b><span>Проверьте написание или опишите, что ищете, — подберём сами.</span>
          ${brand ? `<button type="button" class="ml-sr-chip" data-b="">Искать у всех брендов</button>` : ''}<a class="ml-sr-wa" href="${wa(q)}" target="_blank" rel="noopener">${ML_ICO.wa}<span>Спросить в WhatsApp</span></a></div>`;
        body.innerHTML = h; return;
      }
      const fb = Object.entries(r.facet).sort((a, b) => b[1] - a[1]);
      h += `<div class="ml-sr-bar"><b>${n} ${mlPlural(n, 'товар', 'товара', 'товаров')}</b>${fb.length > 1 || brand ? `<div class="ml-sr-fb"><button type="button" data-b="" class="${brand ? '' : 'on'}">Все</button>${fb.slice(0, 8).map(([b, c]) => `<button type="button" data-b="${esc(b)}" class="${brand === b ? 'on' : ''}">${esc(b)} <small>${c}</small></button>`).join('')}</div>` : ''}</div>`;
      h += `<div class="mk-grid ml-sr-grid">${r.items.slice(0, shown).map(shop.card).join('')}</div>`;
      if (n > shown) h += `<button type="button" class="ml-sr-more">Показать ещё ${Math.min(PAGE, n - shown)} из ${n - shown}</button>`;
      body.innerHTML = h;
      body.querySelectorAll('.ml-sr-grid').forEach(g => { if (!g.__b){ g.__b = 1; shop.bind(g); } });
    }
    let tmr = 0;
    inp.addEventListener('input', () => { clearTimeout(tmr); shown = PAGE; brand = ''; tmr = setTimeout(() => { render(); body.scrollTop = 0; }, 120); });
    inp.addEventListener('keydown', e => { if (e.key === 'Enter'){ e.preventDefault(); remember(inp.value); inp.blur(); } });
    clr.onclick = () => { inp.value = ''; brand = ''; render(); inp.focus(); };
    box.querySelector('.ml-sr-x').onclick = close; box.querySelector('.ml-sr-bg').onclick = close;
    body.addEventListener('click', e => {
      const c = e.target.closest('[data-q]'); if (c){ inp.value = c.dataset.q; brand = ''; shown = PAGE; remember(c.dataset.q); render(); return; }
      const b = e.target.closest('[data-b]'); if (b){ brand = b.dataset.b === brand ? '' : b.dataset.b; shown = PAGE; render(); return; }
      if (e.target.closest('.ml-sr-more')){ shown += PAGE; render(); return; }
      if (e.target.closest('.mk-card,.ml-sr-parts a')) remember(inp.value);
    });
    function open(q){
      if (!box.hidden) return; lastFocus = D.activeElement;
      box.hidden = false; D.documentElement.classList.add('ml-sr-on');
      requestAnimationFrame(() => box.classList.add('on'));
      if (typeof q === 'string') inp.value = q;
      render(); setTimeout(() => inp.focus(), 30);
      load().then(render, () => { body.innerHTML = `<div class="ml-sr-msg">Каталог не загрузился. <a href="${wa(inp.value || 'светильник')}" target="_blank" rel="noopener">Напишите нам в WhatsApp</a> — подберём.</div>`; });
    }
    function close(){
      if (box.hidden || shop.isOpen()) return;
      box.classList.remove('on'); D.documentElement.classList.remove('ml-sr-on');
      setTimeout(() => { box.hidden = true; }, 220);
      if (lastFocus && lastFocus.focus) try { lastFocus.focus(); } catch (e){}
    }
    window.mlSearchOpen = open;
    // перехватываем значок поиска Тильды (#opensearch) — до её обработчиков
    D.addEventListener('click', e => { const a = e.target.closest && e.target.closest('a[href="#opensearch"],a[href$="#opensearch"],.t985__search-widget-button,.t-menuwidgeticons__link_search');
      if (!a) return; e.preventDefault(); e.stopImmediatePropagation(); open(); }, true);
    D.addEventListener('pointerover', e => { if (e.target.closest && e.target.closest('a[href$="#opensearch"],.t-menuwidgeticons__link_search')) load().catch(() => {}); }, true);
    D.addEventListener('keydown', e => {
      if (e.key === 'Escape' && !box.hidden && !shop.isOpen()){ close(); return; }
      const t = e.target, typing = t && (t.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName));
      if (((e.ctrlKey || e.metaKey) && e.code === 'KeyK') || (e.key === '/' && !typing && !e.ctrlKey && !e.metaKey)){ e.preventDefault(); open(); }
    });
    // ?search=… в адресе (так ссылается Тильда) — открыть сразу
    try { const q = new URL(location.href).searchParams.get('search'); if (q) setTimeout(() => open(q), 400); } catch (e){}
  })();
}

function cursor(){
// ---------- курсор-свет v2: огонёк + пятно света, на ссылках — светящееся кольцо
const fine = matchMedia('(pointer:fine)').matches && !RM;
if (fine){
  document.documentElement.classList.add('cur-on');
  const d = document.createElement('div'), h = document.createElement('div');
  d.className = 'cur off'; h.className = 'cur-h off'; document.body.append(h, d);
  let x = -200, y = -200, hx = -200, hy = -200, seen = false;
  addEventListener('pointermove', e => {
    if (e.pointerType !== 'mouse') return;
    x = e.clientX; y = e.clientY;
    if (!seen){ hx = x; hy = y; seen = true; }
    const t = e.target, beam = !!t.closest('.fl-box');
    d.classList.toggle('off', beam); h.classList.toggle('off', beam);   // в фонарике курсор — сам луч
    d.classList.toggle('link', !!t.closest('a,button,input,label,select,.lr-hs,[role=tab],[role=switch]'));
  }, {passive:true});
  addEventListener('pointerdown', () => d.classList.add('down'));
  addEventListener('pointerup', () => d.classList.remove('down'));
  document.addEventListener('pointerleave', () => { d.classList.add('off'); h.classList.add('off'); });
  document.addEventListener('pointerenter', () => { d.classList.remove('off'); h.classList.remove('off'); });
  const loop = () => { hx = lerp(hx, x, .12); hy = lerp(hy, y, .12);
    d.style.transform = `translate3d(${x}px,${y}px,0)`; h.style.transform = `translate3d(${hx}px,${hy}px,0)`; requestAnimationFrame(loop); };
  loop();
}


}
function cursorStar(){
// ---------- курсор-конструктор (по умолчанию — «звезда бренда»). Всё настраивается в Студии и меняется вживую:
// форма, размер, цвет, сияние, плавность, вращение, след, поведение над кнопкой, эффект клика.
// над кнопкой (режим «кольцо») звезда исчезает, кольцо обнимает кнопку по её форме, кнопка чуть тянется к курсору
const fine = matchMedia('(pointer:fine)').matches;
if (fine){
  const D = document, root = D.documentElement;
  let O = window.mlStudioCfg || {};
  const SHAPES = {
    star: 'M0,-12 C1,-3 3,-1 12,0 C3,1 1,3 0,12 C-1,3 -3,1 -12,0 C-3,-1 -1,-3 0,-12Z',
    star8: 'M0,-12 L1.6,-3.9 L7.8,-7.8 L3.9,-1.6 L12,0 L3.9,1.6 L7.8,7.8 L1.6,3.9 L0,12 L-1.6,3.9 L-7.8,7.8 L-3.9,1.6 L-12,0 L-3.9,-1.6 L-7.8,-7.8 L-1.6,-3.9Z',
    dot: 'M-5,0a5,5 0 1,0 10,0a5,5 0 1,0 -10,0Z',
    ring: 'M-8,0a8,8 0 1,0 16,0a8,8 0 1,0 -16,0Z',
    crescent: 'M3,-9.5 A10,10 0 1,0 3,9.5 A11,11 0 0,1 3,-9.5Z',
    diamond: 'M0,-11 L7,0 L0,11 L-7,0Z',
    bulb: 'M0,-11 C5.5,-11 8,-7 8,-3.5 C8,0 5.5,2 4,4.5 L4,6.5 L-4,6.5 L-4,4.5 C-5.5,2 -8,0 -8,-3.5 C-8,-7 -5.5,-11 0,-11Z M-3.5,8 L3.5,8 L3.5,9.4 L-3.5,9.4Z M-2.2,10.6 L2.2,10.6 L2.2,11.8 L-2.2,11.8Z',
    snow: 'M0.95,0.00 L0.95,-11.50 L-0.95,-11.50 L-0.95,-0.00Z M0.46,-5.86 L-2.65,-8.03 L-3.57,-6.72 L-0.46,-4.54Z M0.46,-4.54 L3.57,-6.72 L2.65,-8.03 L-0.46,-5.86Z M0.43,-9.01 L-1.70,-10.51 L-2.56,-9.28 L-0.43,-7.79Z M0.43,-7.79 L2.56,-9.28 L1.70,-10.51 L-0.43,-9.01Z M0.47,0.82 L10.43,-4.93 L9.48,-6.57 L-0.47,-0.82Z M5.30,-2.53 L5.63,-6.32 L4.04,-6.46 L3.71,-2.67Z M4.17,-1.87 L7.61,-0.27 L8.29,-1.72 L4.84,-3.33Z M8.02,-4.13 L8.25,-6.72 L6.75,-6.86 L6.53,-4.27Z M6.96,-3.52 L9.31,-2.42 L9.95,-3.78 L7.59,-4.88Z M-0.47,0.82 L9.48,6.57 L10.43,4.93 L0.47,-0.82Z M4.84,3.33 L8.29,1.72 L7.61,0.27 L4.17,1.87Z M3.71,2.67 L4.04,6.46 L5.63,6.32 L5.30,2.53Z M7.59,4.88 L9.95,3.78 L9.31,2.42 L6.96,3.52Z M6.53,4.27 L6.75,6.86 L8.25,6.72 L8.02,4.13Z M-0.95,0.00 L-0.95,11.50 L0.95,11.50 L0.95,-0.00Z M-0.46,5.86 L2.65,8.03 L3.57,6.72 L0.46,4.54Z M-0.46,4.54 L-3.57,6.72 L-2.65,8.03 L0.46,5.86Z M-0.43,9.01 L1.70,10.51 L2.56,9.28 L0.43,7.79Z M-0.43,7.79 L-2.56,9.28 L-1.70,10.51 L0.43,9.01Z M-0.47,-0.82 L-10.43,4.93 L-9.48,6.57 L0.47,0.82Z M-5.30,2.53 L-5.63,6.32 L-4.04,6.46 L-3.71,2.67Z M-4.17,1.87 L-7.61,0.27 L-8.29,1.72 L-4.84,3.33Z M-8.02,4.13 L-8.25,6.72 L-6.75,6.86 L-6.53,4.27Z M-6.96,3.52 L-9.31,2.42 L-9.95,3.78 L-7.59,4.88Z M0.48,-0.82 L-9.48,-6.57 L-10.43,-4.93 L-0.48,0.82Z M-4.84,-3.33 L-8.29,-1.72 L-7.61,-0.27 L-4.17,-1.87Z M-3.71,-2.67 L-4.04,-6.46 L-5.63,-6.32 L-5.30,-2.53Z M-7.59,-4.88 L-9.95,-3.78 L-9.31,-2.42 L-6.96,-3.52Z M-6.53,-4.27 L-6.75,-6.86 L-8.25,-6.72 L-8.02,-4.13Z',
    plus: 'M-1.4,-10 H1.4 V-1.4 H10 V1.4 H1.4 V10 H-1.4 V1.4 H-10 V-1.4 H-1.4Z',
  };
  window.mlCursorShapes = SHAPES;
  const pal = {};
  const hexRgb = h => { h = (h || '').trim().replace('#', ''); if (h.length === 3) h = h.split('').map(x => x + x).join(''); return [0, 2, 4].map(i => parseInt(h.substr(i, 2), 16) || 0).join(','); };
  const cvar = (v, def) => pal[v] || (pal[v] = hexRgb(getComputedStyle(root).getPropertyValue(v).trim() || def));
  setInterval(() => { for (const k in pal) delete pal[k]; }, 1500);   // --glow меняется ползунком комнат, цвета — Студией
  const css = D.createElement('style');
  // 27.11: сама звезда — системный курсор (картинка SVG): двигается видеокартой без задержки, даже когда страница занята.
  // JS рисует только эффекты вокруг (кольцо у кнопок, след, вспышки), их запаздывание незаметно.
  css.textContent = `.ml-star,.ml-star-ring,.ml-star-cv{position:fixed;left:0;top:0;pointer-events:none;z-index:2147483647}
.ml-star-ring{will-change:transform,width,height}
.ml-star{display:none!important}
.ml-star svg{display:block;overflow:visible}
.ml-star-in .ml-star{opacity:1}
.ml-star-in .ml-star.off{opacity:0}
.ml-star-ring{opacity:0;transition:opacity .22s}
.ml-star-ring.on{opacity:1}
.ml-star-cv{z-index:2147483646}
html:not(.ml-star-on) :is(.ml-star,.ml-star-ring,.ml-star-cv){display:none}`;
  D.head.appendChild(css);
  const star = D.createElement('div'); star.className = 'ml-star';
  star.innerHTML = '<svg viewBox="-13 -13 26 26" width="26" height="26"><path stroke-linejoin="round"/></svg>';
  const pth = star.querySelector('path'), svg = star.querySelector('svg');
  const ring = D.createElement('div'); ring.className = 'ml-star-ring';
  const cv = D.createElement('canvas'); cv.className = 'ml-star-cv';
  D.body.append(cv, ring, star);
  const ctx = cv.getContext('2d');
  let W = 0, H = 0;
  const rs = () => { const r = devicePixelRatio || 1; W = innerWidth; H = innerHeight; cv.width = W*r; cv.height = H*r; cv.style.width = W + 'px'; cv.style.height = H + 'px'; ctx.setTransform(r,0,0,r,0,0); };
  rs(); addEventListener('resize', rs);

  // настройки: читаем при каждом изменении в Студии
  let opt = {};
  function readOpts(){
    O = window.mlStudioCfg || {};
    opt = {off: O.cursor === 'off', shape: SHAPES[O.curShape] ? O.curShape : 'snow', size: O.curSize || 1, color: O.curColor || 'auto', hex: O.curHex || '#BCD0E6',
      halo: O.curHalo == null ? 1 : O.curHalo, lag: O.curLag || 0, spin: O.curSpin || 'speed', trail: O.curTrail || 'dots', len: O.curTrailLen || 1,
      btn: O.curBtn || 'ring', pull: O.curPull == null ? 1 : O.curPull, click: O.curClick || 'burst', link: O.curLink !== 'none'};
    root.classList.toggle('ml-star-on', !opt.off);
    const big = 26 * opt.size; star.style.width = star.style.height = big + 'px'; star.style.margin = (-big / 2) + 'px 0 0 ' + (-big / 2) + 'px';
    svg.setAttribute('width', big); svg.setAttribute('height', big);
    pth.setAttribute('d', SHAPES[opt.shape]); pth.setAttribute('paint-order', 'stroke');
    lastDark = null; trail.length = 0;
  }
  // цвет курсора: на тёмном фоне и на светлом
  function rgb(){ const m = opt.color;
    if (m === 'warm') return dark ? cvar('--glow', '#FFC37A') : '214,140,60';
    if (m === 'mono') return dark ? '255,255,255' : cvar('--mlc-graphite', '#2F3438');
    if (m === 'custom') return hexRgb(opt.hex);
    return dark ? cvar('--mlc-moon', '#BCD0E6') : cvar('--mlc-moon-deep', '#5F7896'); }
  const rgba = (a) => 'rgba(' + rgb() + ',' + Math.max(0, Math.min(1, a)).toFixed(3) + ')';
  function paint(){
    const C = rgba(1), outline = opt.shape === 'ring';
    let fill, stroke;
    if (opt.color === 'mono'){ fill = dark ? '#fff' : 'var(--mlc-graphite,#2F3438)'; stroke = dark ? 'rgba(255,255,255,.35)' : '#fff'; }
    else if (opt.color === 'custom' || opt.color === 'warm'){ fill = dark ? '#fff' : C; stroke = dark ? C : '#fff'; }
    else { fill = dark ? '#fff' : 'var(--mlc-graphite,#2F3438)'; stroke = dark ? C : '#fff'; }
    if (outline){ pth.style.fill = 'none'; pth.style.stroke = dark ? (opt.color === 'mono' ? '#fff' : C) : (opt.color === 'mono' ? 'var(--mlc-graphite,#2F3438)' : C); pth.setAttribute('stroke-width', 2.2); }
    else { pth.style.fill = fill; pth.style.stroke = stroke; pth.setAttribute('stroke-width', dark ? '1.2' : '1.4'); }
    const h = opt.halo;
    svg.style.filter = !h ? 'none' : dark ? `drop-shadow(0 0 ${5 * h}px ${rgba(.95)})` : `drop-shadow(0 0 1.5px ${rgba(.9)}) drop-shadow(0 0 ${7 * h}px ${rgba(.6)})`;
    ring.style.boxShadow = opt.btn === 'fill' ? `0 0 0 1px ${rgba(.5)},0 0 30px ${rgba(.35)}` : `0 0 0 ${dark ? 1.5 : 2}px ${C},0 0 ${24 * Math.max(.4, h)}px ${rgba(.6)},inset 0 0 14px ${rgba(.28)}`;
    ring.style.background = opt.btn === 'fill' ? rgba(dark ? .22 : .18) : 'none';
    curRule();
  }
  // системный курсор: та же звезда/форма, те же цвета и сияние, 32×32 (больше Chrome у краёв окна не показывает)
  const curCss = D.createElement('style'); D.head.appendChild(curCss);
  // кадр ставится inline только элементу под мышью: смена чего-либо на <html> пересчитывает всю страницу (~40 мс в каталоге),
  // а один элемент — 0,1–0,6 мс. Ссылки, поля ввода, скрытый режим, панель Студии — по общим правилам.
  const NFR = 12; let FR = [], curIdx = 0, curAt = 0, curEl = null, curShown = '';
  function setFrame(i){ if (!FR[i]) return; curIdx = i; paintEl(); }
  function paintEl(){
    const el = lastEl, want = el && el.nodeType === 1 && el.isConnected && !opt.off && !root.classList.contains('ml-star-hide') && !(el.closest && el.closest(LINK + ',.mls-host')) ? el : null;
    if (curEl && curEl !== want){ curEl.style.removeProperty('cursor'); curShown = ''; }
    curEl = want; if (!want || curShown === FR[curIdx]) return;
    curShown = FR[curIdx]; want.style.setProperty('cursor', curShown, 'important');
  }
  function curSvg(isLink, rot0){
    const C = 'rgb(' + rgb() + ')', g = 'rgb(' + cvar('--mlc-graphite', '#2F3438') + ')', outline = opt.shape === 'ring';
    let fill, stroke;
    if (opt.color === 'mono'){ fill = dark ? '#fff' : g; stroke = dark ? 'rgba(255,255,255,.35)' : '#fff'; }
    else if (opt.color === 'custom' || opt.color === 'warm'){ fill = dark ? '#fff' : C; stroke = dark ? C : '#fff'; }
    else { fill = dark ? '#fff' : g; stroke = dark ? C : '#fff'; }
    if (outline){ stroke = dark ? (opt.color === 'mono' ? '#fff' : C) : (opt.color === 'mono' ? g : C); fill = 'none'; }
    const L = isLink && opt.link, k = Math.min(1.22, Math.min(1.08, opt.size) * (L ? 1.2 : 1));
    const sw = (outline ? 2.2 : dark ? 1.2 : 1.4) / k, h = opt.halo;
    const flt = h ? `<filter id="g" x="-60%" y="-60%" width="220%" height="220%"><feDropShadow dx="0" dy="0" stdDeviation="${((dark ? 1.7 : 1.3) * h).toFixed(2)}" flood-color="${C}" flood-opacity="${dark ? .95 : .7}"/></filter>` : '';
    return `<svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="-16 -16 32 32">${flt}<path d="${SHAPES[opt.shape]}" transform="rotate(${L ? 45 : rot0 || 0}) scale(${k.toFixed(3)})" fill="${fill}" stroke="${stroke}" stroke-width="${sw.toFixed(2)}" stroke-linejoin="round" paint-order="stroke"${h ? ' filter="url(#g)"' : ''}/></svg>`;
  }
  function curRule(){
    if (opt.off){ curCss.textContent = ''; return; }
    const u = (l, a) => `url("data:image/svg+xml,${encodeURIComponent(curSvg(l, a))}") 16 16,auto`, K = u(true), Ls = ':is(' + LINK + ')';
    // вращение: кадры звезды через каждые 7,5° (у 4-лучевой звезды период 90°), скрипт только переключает --ml-cur
    FR = []; for (let i = 0; i < NFR; i++) FR.push(u(false, i * 90 / NFR));
    curShown = ''; paintEl();
    // ползунки — отдельными правилами (иначе Chrome выкидывает весь список)
    curCss.textContent = `html.ml-star-on,html.ml-star-on *{cursor:${FR[0]}!important}
html.ml-star-on *::-webkit-slider-thumb{cursor:${K}!important}
html.ml-star-on *::-moz-range-thumb{cursor:${K}!important}
html.ml-star-on ${Ls},html.ml-star-on ${Ls} *{cursor:${K}!important}
html.ml-star-on input[type=text],html.ml-star-on input[type=tel],html.ml-star-on input[type=email],html.ml-star-on input[type=search],html.ml-star-on textarea{cursor:text!important}
html.ml-star-on.ml-star-hide,html.ml-star-on.ml-star-hide *{cursor:none!important}
html.ml-star-on .mls-host,html.ml-star-on .mls-host *{cursor:auto!important}`;
  }

  const LINK = 'a,button,input,label,select,textarea,[role=button],[role=tab],[role=switch],.lr-hs,.js-product';
  // «кнопка» = ссылка/кнопка с собственным фоном или рамкой и кнопочным размером
  function asButton(el){
    if (!el || el.closest('.ml-star-skip,.mls-host')) return null;
    const b = el.closest('.t-btn,.t-btnflex,.t-submit,.ml-btn,.ml-fl-sw,.t-store__card__btn,.t-catalog__card__btn,button,a,[role=button]');
    if (!b) return null;
    const r = b.getBoundingClientRect(); if (r.height < 26 || r.height > 90 || r.width > 520 || r.width < 40) return null;
    // настоящие кнопки, вкладки, переключатели — всегда (у невыбранной вкладки фона нет, но это тоже кнопка)
    if (b.matches('button,[role=button],[role=tab],[role=radio],[role=menuitemradio],.t-btn,.t-btnflex,.t-submit')) return b;
    const cs = getComputedStyle(b), bg = cs.backgroundColor.match(/[\d.]+/g);
    const filled = bg && (bg.length < 4 || +bg[3] > .3), bordered = parseFloat(cs.borderTopWidth) > 0 && cs.borderTopStyle !== 'none';
    return filled || bordered ? b : null;
  }
  let lastEl = null, inPanel = false, lastDark = null, mx = -500, my = -500, sx = -500, sy = -500, px = 0, py = 0, seen = false, link = false, btn = null, dark = true, beam = false, clickAt = -1e9, lastProbe = 0, burst = false;
  function probe(){
    const el = D.elementFromPoint(mx, my); if (!el) return;
    let n = el, c = null;
    while (n && n.nodeType === 1){ const m = getComputedStyle(n).backgroundColor.match(/[\d.]+/g);
      if (m && (m.length < 4 || +m[3] > .5)){ c = m; break; } n = n.parentElement; }
    if (c) dark = (.2126*c[0] + .7152*c[1] + .0722*c[2]) / 255 < .45;
    if (dark === lastDark) return; lastDark = dark;
    paint(); root.classList.toggle('ml-star-light', !dark);
  }
  function target(el){
    beam = !!(el && el.closest('.fl-box') && !el.closest('.ml-fl-ui') && !el.closest('.ml-fl.lit'));  // в фонарике курсор = луч; свет включён — снова звезда
    inPanel = !!(el && el.closest && el.closest('.mls-host'));   // над панелью Студии — обычная стрелка
    const b = beam || opt.off || inPanel ? null : asButton(el);
    if (btn && btn !== b){ btn.style.translate = ''; btn._mlT = ''; }
    btn = b; link = !b && !!(el && el.closest(LINK));
    const hug = btn && (opt.btn === 'ring' || opt.btn === 'fill');
    star.classList.toggle('off', inPanel || beam || (btn && opt.btn === 'ring'));
    root.classList.toggle('ml-star-hide', !inPanel && (beam || !!(btn && opt.btn === 'ring')));
    ring.classList.toggle('on', !!hug);
    if (btn){ const r = btn.getBoundingClientRect(), br = parseFloat(getComputedStyle(btn).borderTopLeftRadius) || 0;
      if (!ring.classList.contains('was')){ rx = sx; ry = sy; rw = 10; rh = 10; }
      rr = Math.min(br + 6, (r.height + 12)/2); }
    ring.classList.toggle('was', !!hug);
  }
  addEventListener('pointermove', e => {
    if (e.pointerType !== 'mouse') return;
    mx = e.clientX; my = e.clientY;
    if (!seen){ seen = true; px = sx = mx; py = sy = my; root.classList.add('ml-star-in'); probe(); }
    // замеры элемента (getComputedStyle/getBoundingClientRect) — только когда сменился элемент под мышью, а не на каждое движение
    if (e.target !== lastEl){ lastEl = e.target; target(e.target); paintEl(); }
  }, {passive:true});
  addEventListener('pointerdown', e => { if (e.pointerType === 'mouse') clickAt = performance.now(); });
  addEventListener('scroll', () => { lastProbe = 0; if (seen){ lastEl = D.elementFromPoint(mx, my); target(lastEl); paintEl(); } }, {passive:true});
  D.addEventListener('mouseleave', () => { root.classList.remove('ml-star-in'); target(null); });
  D.addEventListener('mouseenter', () => { if (seen) root.classList.add('ml-star-in'); });
  D.addEventListener('mls-apply', () => { readOpts(); paint(); lastEl = null; if (seen){ probe(); target(D.elementFromPoint(mx, my)); } });

  const dots = [], trail = []; let lastT = '', dotsDirty = false, ang = 0, sc = 1, lastDot = 0, rx = 0, ry = 0, rw = 10, rh = 10, rr = 20;
  const K = RM ? 1 : 0;
  // маленькая 4-лучевая звезда на холсте (искры)
  function spark(x, y, r, a){ ctx.save(); ctx.translate(x, y); ctx.rotate(a); ctx.beginPath();
    for (let i = 0; i < 4; i++){ ctx.rotate(Math.PI / 2); ctx.moveTo(0, -r); ctx.quadraticCurveTo(r * .12, -r * .12, r, 0); ctx.lineTo(0, 0); }
    ctx.closePath(); ctx.restore(); }
  readOpts(); paint();   // курсор-картинка ставится сразу, до первого движения мыши
  function frame(t){
    requestAnimationFrame(frame);
    if (!seen || opt.off){ if (dotsDirty){ ctx.clearRect(0, 0, W, H); dotsDirty = false; dots.length = 0; } return; }
    if (t - lastProbe > 120){ lastProbe = t; probe();
      // кнопку закрыли/перекрыли без движения мыши (корзина, окно) — кольцо не должно висеть в пустоте
      if (btn && seen){ const h = D.elementFromPoint(mx, my); if (!h || !btn.isConnected || !(btn === h || btn.contains(h))) target(h); } }
    // плавность: курсор догоняет мышь с инерцией
    sx = mx; sy = my;   // эффекты привязаны к настоящей мыши (системный курсор не запаздывает)
    const vx = sx - px; px = sx;
    const vy = sy - py; py = sy; const sp = Math.hypot(vx, vy);
    // вращение: от скорости / спокойно / всё время; над ссылкой — на 45° и крупнее
    const tgt = link && opt.link ? 45 : 0;
    if (!RM){ if (opt.spin === 'spin') ang += 1.4; else if (opt.spin === 'still') ang = lerp(ang, Math.round(ang / 90) * 90 + tgt, .15);
      else ang += vx * .6 + (tgt ? (45 - ((ang % 90) + 90) % 90) * .12 : 0); }
    // кадр системного курсора по углу (не чаще ~40 раз/с — смена кадра пересчитывает стили страницы)
    if (t - curAt > 24){ curAt = t; const i = Math.round((((ang % 90) + 90) % 90) / (90 / NFR)) % NFR; if (i !== curIdx) setFrame(i); }
    const grow = (link && opt.link ? 1.6 : 1) * (btn && opt.btn === 'magnet' ? 1.5 : 1) * (btn && opt.btn === 'none' ? 1.3 : 1);
    sc = lerp(sc, grow, K || .15);
    // кнопку под курсором убрали из страницы (перерисовка) — берём то, что теперь под курсором
    if (btn && !btn.isConnected){ btn = null; target(D.elementFromPoint(mx, my)); }
    // над кнопкой: кнопка тянется к курсору; кольцо обнимает её или под курсором — полупрозрачный круг
    if (btn){
      const r = btn.getBoundingClientRect();
      const cx = r.left + r.width/2, cy = r.top + r.height/2;
      const still = RM || btn.closest('.ml-chips');   // в листаемой строке фильтров кнопки не тянем — иначе наезжают друг на друга
      const k = opt.pull * (opt.btn === 'magnet' ? 1.6 : 1);
      const ox = still ? 0 : (mx - cx) * .18 * k, oy = still ? 0 : (my - cy) * .25 * k;
      const bT = `${ox.toFixed(1)}px ${oy.toFixed(1)}px`; if (btn._mlT !== bT){ btn.style.translate = bT; btn._mlT = bT; }
      const blink = t - clickAt < 160, rs_ = ring.style;
      if (opt.btn === 'ring'){
        rx = lerp(rx, cx + ox*.5, K || .25); ry = lerp(ry, cy + oy*.5, K || .25);
        rw = lerp(rw, r.width + 12, K || .22); rh = lerp(rh, r.height + 12, K || .22);
        rs_.width = rw + 'px'; rs_.height = rh + 'px'; rs_.borderRadius = rr + 'px';
        rs_.transform = `translate3d(${rx - rw/2}px,${ry - rh/2}px,0) scale(${blink ? .96 : 1})`;
      } else if (opt.btn === 'fill'){
        const d = Math.min(64, r.height + 14) * Math.max(.8, opt.size);
        rx = lerp(rx, sx, K || .35); ry = lerp(ry, sy, K || .35); rw = lerp(rw, d, K || .2); rh = rw;
        rs_.width = rw + 'px'; rs_.height = rh + 'px'; rs_.borderRadius = '50%';
        rs_.transform = `translate3d(${rx - rw/2}px,${ry - rh/2}px,0) scale(${blink ? .85 : 1})`;
      }
    }
    // след
    const tr = !RM && !beam && !inPanel && !(btn && opt.btn === 'ring') ? opt.trail : 'none', L = opt.len;
    if (tr === 'dots' && sp > 2 && t - lastDot > 30){ lastDot = t;
      dots.push({x:sx + (Math.random()-.5)*10, y:sy + (Math.random()-.5)*10, r:1 + Math.random()*1.6, b:t, life:(700 + Math.random()*500) * L, vx:0, vy:.15}); }
    if (tr === 'sparks' && sp > 1.5 && t - lastDot > 45){ lastDot = t;
      dots.push({x:sx + (Math.random()-.5)*18, y:sy + (Math.random()-.5)*18, r:3 + Math.random()*4, b:t, life:(600 + Math.random()*600) * L, vx:(Math.random()-.5)*.6, vy:.3 + Math.random()*.4, s:1, a:Math.random()*3}); }
    if (tr === 'comet' || tr === 'light'){ trail.push({x:sx, y:sy, t}); }
    while (trail.length && (t - trail[0].t > (tr === 'comet' ? 260 * L : 600 * L) || trail.length > 120)) trail.shift();
    if (tr !== 'comet' && tr !== 'light') trail.length = 0;
    // клик: вспышка точек / волна / звёзды
    if (!RM && !beam && t - clickAt < 40 && !burst){ burst = true;
      if (opt.click === 'burst') for (let i = 0; i < 14; i++){ const a = i/14*Math.PI*2; dots.push({x:sx, y:sy, r:1.6 + Math.random(), b:t, life:800, vx:Math.cos(a)*2.4, vy:Math.sin(a)*2.4}); }
      if (opt.click === 'ripple') dots.push({x:sx, y:sy, b:t, life:650, w:1}), dots.push({x:sx, y:sy, b:t + 120, life:650, w:1});
      if (opt.click === 'stars') for (let i = 0; i < 9; i++){ const a = Math.random()*Math.PI*2, v = 1.5 + Math.random()*3; dots.push({x:sx, y:sy, r:3 + Math.random()*4, b:t, life:900, vx:Math.cos(a)*v, vy:Math.sin(a)*v - 1, s:1, a:Math.random()*3, g:.08}); }
    }
    if (t - clickAt >= 40) burst = false;
    if (dots.length || trail.length || dotsDirty){
      ctx.clearRect(0, 0, W, H); dotsDirty = dots.length > 0 || trail.length > 0;
      if (trail.length > 1 && tr === 'comet'){ ctx.lineCap = 'round';
        for (let i = 1; i < trail.length; i++){ const k = i / trail.length; ctx.beginPath(); ctx.moveTo(trail[i-1].x, trail[i-1].y); ctx.lineTo(trail[i].x, trail[i].y);
          ctx.lineWidth = 1 + k * 5 * opt.size; ctx.strokeStyle = rgba(k * .75); ctx.stroke(); } }
      if (trail.length && tr === 'light'){ const p = trail[0], R = 120 * L * opt.size;
        const g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, R); g.addColorStop(0, rgba(dark ? .22 : .16)); g.addColorStop(1, rgba(0));
        ctx.fillStyle = g; ctx.fillRect(p.x - R, p.y - R, R * 2, R * 2); }
      for (let i = dots.length - 1; i >= 0; i--){ const d = dots[i], k = (t - d.b)/d.life;
        if (k >= 1){ dots.splice(i, 1); continue; } if (k < 0) continue;
        if (d.w){ ctx.beginPath(); ctx.arc(d.x, d.y, 6 + k * 46 * opt.size, 0, 7); ctx.lineWidth = 2 * (1 - k); ctx.strokeStyle = rgba((1 - k) * .9); ctx.stroke(); continue; }
        d.x += d.vx; d.y += d.vy; d.vx *= .94; d.vy *= .94; if (d.g) d.vy += d.g;
        if (d.s){ const tw = .55 + .45 * Math.sin(t / 90 + d.a * 5); spark(d.x, d.y, d.r * (1 - k * .4), d.a + k * 2); ctx.fillStyle = rgba((1 - k) * tw); ctx.fill(); continue; }
        ctx.beginPath(); ctx.arc(d.x, d.y, d.r*(1 - k*.5), 0, 7);
        ctx.fillStyle = rgba((1-k)*.9); ctx.fill(); }
    }
  }
  requestAnimationFrame(frame);
}

}
function cursorSparks(){
// ---------- искры за курсором по всему сайту: один fixed-холст поверх страницы, кадры крутятся только пока есть искры
// на тёмном фоне — светящиеся (lighter), на светлом — золотистые обычные; фон под курсором проверяем не чаще 150 мс
if (!RM && matchMedia('(pointer:fine)').matches && !window.mlSparksOn){
  window.mlSparksOn = true;
  const D = document, cv = D.createElement('canvas'), ctx = cv.getContext('2d');
  cv.className = 'ml-sparks'; cv.setAttribute('aria-hidden', 'true');
  cv.style.cssText = 'position:fixed;left:0;top:0;width:100vw;height:100vh;pointer-events:none;z-index:2147483645';
  D.body.appendChild(cv);
  let W = 0, H = 0, dpr = 1;
  const rs = () => { dpr = Math.min(2, devicePixelRatio || 1); W = innerWidth; H = innerHeight; cv.width = W*dpr; cv.height = H*dpr; };
  rs(); addEventListener('resize', rs);
  // тёмная тема (Ночь) — тёплые искры-огоньки; любая другая — снежинки в цветах палитры сайта (зимняя тема)
  const hex = (v, d) => { const m = (v || '').trim().match(/^#?([\da-f]{6})$/i); const h = m ? m[1] : d; return [0, 2, 4].map(i => parseInt(h.substr(i, 2), 16)); };
  let MOON = [188, 208, 230], DEEP = [95, 120, 150];
  const pal = () => { const cs = getComputedStyle(D.documentElement); MOON = hex(cs.getPropertyValue('--mlc-moon'), 'BCD0E6'); DEEP = hex(cs.getPropertyValue('--mlc-moon-deep'), '5F7896'); };
  pal();
  const P = []; let lx = null, ly = 0, raf = 0, tPrev = 0, dark = false, probeT = 0;
  function probe(x, y){
    const el = D.elementFromPoint(x, y); if (!el) return;
    if (el.closest('.ml-fl')){ dark = true; return; }                 // фонарик — всегда тёмный
    let n = el, c = null;
    while (n && n.nodeType === 1){ const m = getComputedStyle(n).backgroundColor.match(/[\d.]+/g);
      if (m && (m.length < 4 || +m[3] > .5)){ c = m; break; } n = n.parentElement; }
    dark = c ? (.2126*c[0] + .7152*c[1] + .0722*c[2])/255 < .45 : D.documentElement.dataset.tod === 'night';
  }
  addEventListener('pointermove', e => {
    if (e.pointerType !== 'mouse') return;
    const x = e.clientX, y = e.clientY;
    // в фонарике, пока горит только спот, искр нет (мешают лучу); свет включён — снова есть
    const fl = e.target && e.target.closest && e.target.closest('.ml-fl');
    if (fl && !fl.classList.contains('lit')){ lx = null; return; }
    if (lx === null){ lx = x; ly = y; return; }
    const now = performance.now();
    if (now - probeT > 150){ probeT = now; probe(x, y); if (Math.random() < .05) pal(); }
    const fire = false;   // зима: снежинки во всех темах, включая Ночь (тёплые искры — вернуть: dataset.tod === 'night')
    const dx = x - lx, dy = y - ly, d = Math.hypot(dx, dy), n = Math.min(5, Math.floor(d/10));
    for (let i = 0; i < n && P.length < 160; i++){
      const q = (i + Math.random())/n, a = Math.random()*Math.PI*2, v = .4 + Math.random()*1.5;
      const px = lx + dx*q, py = ly + dy*q;
      if (fire) P.push({x: px, y: py, px, py, vx: Math.cos(a)*v - dx*.035, vy: Math.sin(a)*v - dy*.035 - .5,
        life: 1, dec: .018 + Math.random()*.03, r: .7 + Math.random()*1.4, dark, fire: true});
      else if (Math.random() < .6) P.push({x: px, y: py, vx: Math.cos(a)*v*.3 - dx*.012, vy: Math.sin(a)*v*.25 - dy*.012,
        life: 1, dec: .008 + Math.random()*.012, r: 2.2 + Math.random()*3.2, dark, rot: Math.random()*1.05, spin: (Math.random() - .5)*.05, tw: Math.random()*6});
    }
    if (n){ lx = x; ly = y; if (!raf) raf = requestAnimationFrame(frame); }
  }, {passive:true});
  D.addEventListener('mouseleave', () => { lx = null; });
  addEventListener('blur', () => { lx = null; });
  function frame(t){
    raf = 0;
    const dt = Math.min(3, tPrev ? (t - tPrev)/16.7 : 1); tPrev = t;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.clearRect(0, 0, W, H);
    ctx.lineCap = 'round';
    for (let i = P.length - 1; i >= 0; i--){
      const p = P[i];
      if (!p.fire){                                   // снежинка: медленно падает, покачивается, вращается
        p.tw += .06*dt; p.vy += .012*dt; p.vx *= Math.pow(.96, dt); p.vy *= Math.pow(.975, dt);
        p.x += (p.vx + Math.sin(p.tw)*.35)*dt; p.y += p.vy*dt; p.life -= p.dec*dt; p.rot += p.spin*dt;
        if (p.life <= 0){ P.splice(i, 1); continue; }
        const a = Math.min(1, p.life*1.8), R = p.r;
        const C = p.dark ? MOON : DEEP;
        ctx.globalCompositeOperation = p.dark ? 'lighter' : 'source-over';
        ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.rot); ctx.lineCap = 'round';
        for (const [col, w] of p.dark ? [[`rgba(${MOON[0]},${MOON[1]},${MOON[2]},${a*.35})`, 2.6], [`rgba(255,255,255,${a})`, .9]]
                                      : [[`rgba(255,255,255,${a*.9})`, 2.4], [`rgba(${C[0]},${C[1]},${C[2]},${a})`, 1.1]]){
          ctx.strokeStyle = col; ctx.lineWidth = w*Math.max(.7, R/4); ctx.beginPath();
          for (let k = 0; k < 6; k++){
            const an = k*Math.PI/3, ux = Math.cos(an), uy = Math.sin(an);
            ctx.moveTo(0, 0); ctx.lineTo(ux*R, uy*R);
            const bx = ux*R*.55, by = uy*R*.55, br = R*.32;
            for (const sg of [-1, 1]){ const b2 = an + sg*.95; ctx.moveTo(bx, by); ctx.lineTo(bx + Math.cos(b2)*br, by + Math.sin(b2)*br); }
          }
          ctx.stroke();
        }
        ctx.restore();
        continue;
      }
      p.px = p.x; p.py = p.y; p.vy += .06*dt; p.vx *= Math.pow(.97, dt); p.vy *= Math.pow(.98, dt);
      p.x += p.vx*dt; p.y += p.vy*dt; p.life -= p.dec*dt;
      if (p.life <= 0){ P.splice(i, 1); continue; }
      const a = p.life;
      ctx.globalCompositeOperation = p.dark ? 'lighter' : 'source-over';
      ctx.strokeStyle = p.dark ? (a > .6 ? `rgba(255,244,220,${a})` : `rgba(255,${150 + 90*a | 0},${70 + 80*a | 0},${a})`)
                               : `rgba(${214 - 50*(1 - a) | 0},${142 - 40*(1 - a) | 0},${28},${Math.min(1, a*1.2)})`;
      ctx.lineWidth = p.r*(.6 + a*.6)*(p.dark ? 1 : 1.3);
      ctx.beginPath(); ctx.moveTo(p.px - (p.x - p.px)*1.5, p.py - (p.y - p.py)*1.5); ctx.lineTo(p.x, p.y); ctx.stroke();
      if (p.dark){ ctx.fillStyle = `rgba(255,200,130,${a*.22})`; ctx.beginPath(); ctx.arc(p.x, p.y, p.r*3.2, 0, 7); ctx.fill(); }
    }
    ctx.globalCompositeOperation = 'source-over';
    if (P.length) raf = requestAnimationFrame(frame); else { tPrev = 0; ctx.clearRect(0, 0, W, H); }
  }
}

}
function cursorSpot(){
// ---------- курсор «трековый спот»: шина вверху экрана, по ней едет спот и светит лучом в курсор
// страница чуть приглушена, светло там, куда смотрит спот; над товаром/кнопкой луч сужается и ярче; клик — вспышка
const fine = matchMedia('(pointer:fine)').matches;
if (fine){
  const D = document, root = D.documentElement;
  const css = D.createElement('style');
  css.textContent = `html.ml-spot-on,html.ml-spot-on *{cursor:none!important}
html.ml-spot-on *::-webkit-slider-thumb{cursor:none!important}
html.ml-spot-on *::-webkit-slider-runnable-track{cursor:none!important}
html.ml-spot-on *::-moz-range-thumb{cursor:none!important}
html.ml-spot-on input[type=text],html.ml-spot-on input[type=tel],html.ml-spot-on input[type=email],html.ml-spot-on textarea{cursor:text!important}
.ml-spot-dim,.ml-spot-cv,.ml-spot-dot{position:fixed;pointer-events:none;z-index:2147483646}
.ml-spot-dim{inset:0;opacity:0;transition:opacity .45s}
.ml-spot-cv{left:0;top:0;opacity:0;transition:opacity .45s}
.ml-spot-on.ml-spot-in .ml-spot-dim,.ml-spot-on.ml-spot-in .ml-spot-cv{opacity:1}
.ml-spot-dot{left:0;top:0;z-index:2147483647;width:6px;height:6px;margin:-3px 0 0 -3px;border-radius:50%;background:#fff;box-shadow:0 0 0 1.5px rgba(20,20,22,.5),0 0 10px 2px var(--mlc-moon,#BCD0E6);opacity:0;transition:opacity .2s}
.ml-spot-in .ml-spot-dot{opacity:1}
.ml-spot-in .ml-spot-dot.off{opacity:0}`;
  D.head.appendChild(css);
  root.classList.add('ml-spot-on');
  const dim = D.createElement('div'); dim.className = 'ml-spot-dim';
  const cv = D.createElement('canvas'); cv.className = 'ml-spot-cv';
  const dot = D.createElement('div'); dot.className = 'ml-spot-dot';
  D.body.append(dim, cv, dot);
  const ctx = cv.getContext('2d');
  let W = 0, H = 0;
  const rs = () => { const r = devicePixelRatio || 1; W = innerWidth; H = innerHeight; cv.width = W*r; cv.height = H*r; cv.style.width = W + 'px'; cv.style.height = H + 'px'; ctx.setTransform(r,0,0,r,0,0); dirty = 1; };
  let dirty = 1; rs(); addEventListener('resize', rs);

  const HOV = 'a,button,input,label,select,textarea,[role=button],[role=tab],[role=switch],.lr-hs,.js-product,.t-store__card,.t-catalog__card';
  let mx = -500, my = -500, seen = false, hov = false, dark = true, beamOnly = false, clickAt = -1e9, lastProbe = 0;
  // тон фона под курсором: ищем первый непрозрачный фон вверх по дереву
  function probe(){
    const el = D.elementFromPoint(mx, my); if (!el) return;
    hov = !!el.closest(HOV);
    beamOnly = !!el.closest('.fl-box');            // в фонарике свой луч — гасим приглушение и точку
    let n = el, c = null;
    while (n && n.nodeType === 1){ const b = getComputedStyle(n).backgroundColor; const m = b.match(/[\d.]+/g);
      if (m && (m.length < 4 || +m[3] > .5)){ c = m; break; } n = n.parentElement; }
    if (c) dark = (.2126*c[0] + .7152*c[1] + .0722*c[2]) / 255 < .45;
    dot.classList.toggle('off', beamOnly);
  }
  addEventListener('pointermove', e => {
    if (e.pointerType !== 'mouse') return;
    mx = e.clientX; my = e.clientY;
    if (!seen){ seen = true; sx = fx = mx; fy = my; root.classList.add('ml-spot-in'); }
    dot.style.transform = `translate3d(${mx}px,${my}px,0)`;
  }, {passive:true});
  addEventListener('pointerdown', e => { if (e.pointerType === 'mouse') clickAt = performance.now(); });
  D.addEventListener('mouseleave', () => root.classList.remove('ml-spot-in'));
  D.addEventListener('mouseenter', () => { if (seen) root.classList.add('ml-spot-in'); });

  let sx = 0, fx = 0, fy = 0, foc = 0, dimA = .3, last = '';
  const k = RM ? 1 : 0;
  function frame(t){
    requestAnimationFrame(frame);
    if (!seen) return;
    if (t - lastProbe > 110){ lastProbe = t; probe(); }
    const flash = RM ? 0 : Math.max(0, 1 - (t - clickAt)/350);
    const nsx = lerp(sx, mx, k || .06), nfx = lerp(fx, mx, k || .16), nfy = lerp(fy, my, k || .16), nfoc = lerp(foc, hov ? 1 : 0, k || .12);
    const nd = lerp(dimA, beamOnly ? 0 : dark ? .4 : .26, .08);
    const moving = Math.abs(nsx - sx) + Math.abs(nfx - fx) + Math.abs(nfy - fy) + Math.abs(nfoc - foc) + Math.abs(nd - dimA) > .05;
    sx = nsx; fx = nfx; fy = nfy; foc = nfoc; dimA = nd;
    if (!moving && !flash && !dirty) return;
    dirty = 0;
    const R = lerp(210, 125, foc) * (1 + flash*.4);
    const bg = `radial-gradient(ellipse ${R*1.25|0}px ${R|0}px at ${fx|0}px ${fy|0}px, rgba(255,214,150,${(.1 + foc*.08 + flash*.25)*(beamOnly ? 0 : 1)}) 0, transparent 60%, rgba(12,13,15,${dimA.toFixed(3)}) 100%)`;
    if (bg !== last){ dim.style.background = bg; last = bg; }
    ctx.clearRect(0, 0, W, H);
    const RY = 0;                                    // шина у верхнего края
    ctx.fillStyle = '#16181b'; ctx.fillRect(0, RY, W, 6);
    ctx.fillStyle = 'rgba(255,255,255,.1)'; ctx.fillRect(0, RY + 5, W, 1);
    const ang = Math.atan2(fy - (RY + 18), fx - sx);
    ctx.save(); ctx.translate(sx, RY + 6);
    ctx.fillStyle = '#16181b'; ctx.fillRect(-7, 0, 14, 7);
    ctx.rotate(ang - Math.PI/2);
    ctx.fillStyle = '#1e2125'; ctx.beginPath(); ctx.roundRect ? ctx.roundRect(-9, 4, 18, 30, 4) : ctx.rect(-9, 4, 18, 30); ctx.fill();
    ctx.fillStyle = 'rgba(255,255,255,.08)'; ctx.fillRect(-9, 4, 1.5, 30);
    ctx.fillStyle = `rgba(255,226,170,${.85 + flash*.15})`; ctx.beginPath(); ctx.ellipse(0, 34, 7, 2.6, 0, 0, 7); ctx.fill();
    ctx.restore();
    const ox = sx + Math.cos(ang)*34, oy = RY + 6 + Math.sin(ang)*34;
    const len = Math.max(1, Math.hypot(fx - ox, fy - oy)), nx = -(fy - oy)/len, ny = (fx - ox)/len, w = R*.55;
    const gr = ctx.createLinearGradient(ox, oy, fx, fy);
    gr.addColorStop(0, `rgba(255,220,160,${.32 + flash*.3})`); gr.addColorStop(1, `rgba(255,220,160,${.05 + foc*.05})`);
    ctx.fillStyle = gr; ctx.beginPath();
    ctx.moveTo(ox + nx*6, oy + ny*6); ctx.lineTo(fx + nx*w, fy + ny*w); ctx.lineTo(fx - nx*w, fy - ny*w); ctx.lineTo(ox - nx*6, oy - ny*6); ctx.closePath();
    ctx.filter = 'blur(6px)'; ctx.globalCompositeOperation = 'screen'; ctx.fill(); ctx.filter = 'none'; ctx.globalCompositeOperation = 'source-over';
  }
  addEventListener('scroll', () => { lastProbe = 0; }, {passive:true});
  requestAnimationFrame(frame);
}

}
// ===== Аналитика GA4: G-0P7ZSL3FY9 + цели (вклеивается в rooms.js через build_rooms.py) =====
// gtag.js уже грузится из HEAD (тег Google Ads AW-…); тут только добавляем ресурс GA4 и события.
// Проверка: ?ml_ga_debug в адресе → события пишутся в консоль и видны в GA «DebugView».
function mlAnalytics(){
  if (window.__mlGa) return; window.__mlGa = 1;
  const GA = 'G-0P7ZSL3FY9';
  const DBG = /ml_ga_debug/.test(location.search);
  window.dataLayer = window.dataLayer || [];
  if (typeof window.gtag !== 'function'){
    window.gtag = function(){ dataLayer.push(arguments); };
    gtag('js', new Date());
    const s = document.createElement('script'); s.async = true; s.src = 'https://www.googletagmanager.com/gtag/js?id=' + GA; document.head.appendChild(s);
  }
  gtag('config', GA, DBG ? {debug_mode: true} : {});
  const ev = (name, p) => { p = p || {}; if (DBG){ p.debug_mode = true; console.log('[ml-ga]', name, p); } try { gtag('event', name, Object.assign({send_to: GA}, p)); } catch(e){} };
  window.mlTrack = ev;
  const once = {}; const evOnce = (name, p) => { if (!once[name]){ once[name] = 1; ev(name, p); } };

  // где на странице нажали
  const PLACES = [['.ml-pp-on', 'product'], ['.t-store__prod-popup,.t-catalog__product-popup', 'product'], ['.ml-tp-bar', 'product_bar'], ['#ml-rooms', 'rooms'],
    ['.ml-cat', 'catalog'], ['.t706,.t706__cartwin', 'cart'], ['.t3113,.t228,.t450,header', 'header'], ['footer,.t-footer,.t718', 'footer']];
  const place = el => { for (const [s, n] of PLACES) if (el.closest(s)) return n; return 'page'; };
  const prodName = el => { const c = el.closest('.ml-pp-on,.t-store__prod-popup,.t-catalog__product-popup,.t-store__card,.t-catalog__card,.t-store__prod-snippet__container');
    const t = c && c.querySelector('.js-store-prod-name,.t-store__prod-popup__name,.t-name'); return t ? t.textContent.trim().slice(0, 100) : ''; };

  document.addEventListener('click', e => {
    const a = e.target.closest && e.target.closest('a,button,[role=button],.ml3d-btn,.ml-pp-room');
    if (!a) return;
    const href = (a.getAttribute('href') || '').toLowerCase();
    if (/wa\.me|whatsapp/.test(href)) return ev('whatsapp_click', {place: place(a), item_name: prodName(a), page_path: location.pathname});
    if (href.startsWith('tel:')) return ev('phone_click', {place: place(a), page_path: location.pathname});
    if (/t\.me\/|telegram/.test(href)) return ev('telegram_click', {place: place(a)});
    if (/instagram\.com/.test(href)) return ev('instagram_click', {place: place(a)});
    if (/2gis\.|go\.2gis|maps\.google|yandex\.[a-z]+\/maps/.test(href)) return ev('map_click', {place: place(a)});
    if (a.classList.contains('ml3d-btn') || a.closest('.ml3d-btn')) return ev('view_3d', {item_name: prodName(a) || document.title, page_path: location.pathname});
    if (a.classList.contains('ml-pp-room')) return ev('view_in_room', {item_name: prodName(a)});
  }, true);

  // живые комнаты: первое касание виджета за визит страницы
  document.addEventListener('pointerdown', e => { if (e.target.closest && e.target.closest('#ml-rooms')) evOnce('rooms_use', {page_path: location.pathname}); }, true);

  // корзина Тильды: оборачиваем её функции, когда они появятся (скрипт корзины грузится сам по себе)
  const wrap = (fn, cb) => { const f = window[fn]; if (typeof f !== 'function' || f.__mlGa) return !!(f && f.__mlGa);
    const w = function(){ try { cb.apply(this, arguments); } catch(e){} return f.apply(this, arguments); }; w.__mlGa = 1; window[fn] = w; return true; };
  const num = v => { const n = parseFloat(String(v == null ? '' : v).replace(/[^\d.,]/g, '').replace(',', '.')); return isNaN(n) ? 0 : n; };
  let tries = 0;
  const hook = () => {
    const a = wrap('tcart__addProduct', p => { p = p || {}; const price = num(p.price), q = +p.quantity || 1;
      ev('add_to_cart', {currency: 'KGS', value: price * q, items: [{item_name: String(p.name || '').slice(0, 100), item_id: p.sku || p.uid || '', price, quantity: q}]}); });
    const o = wrap('tcart__openCart', () => ev('view_cart', {}));
    if (!(a && o) && ++tries < 40) setTimeout(hook, 1500);
  };
  hook();

  // отправка форм: заказ из корзины / «КП…» (заказ с именем на КП) / прочие формы
  let lastName = '', lastTotal = 0;
  const formKind = f => f.closest('.t706') ? (/^\s*кп/i.test(lastName) ? 'kp' : 'order') : 'form';
  document.addEventListener('submit', e => { const f = e.target; const n = f.querySelector && f.querySelector('input[name="name" i],input[name="Name"]'); lastName = n ? n.value : '';
    const t = document.querySelector('.t706__cartwin-prodamount, .t706__cartpage-prodamount'); lastTotal = t ? num(t.textContent) : 0; }, true);
  const sent = new WeakSet();
  const done = e => { const f = e.target; if (!f || !f.closest || sent.has(f)) return; sent.add(f); setTimeout(() => sent.delete(f), 3000);
    const n = f.querySelector('input[name="name" i],input[name="Name"]'); if (n && n.value) lastName = n.value;
    const k = formKind(f);
    if (k === 'kp') ev('kp_request', {page_path: location.pathname});
    else if (k === 'order') ev('order_sent', {currency: 'KGS', value: lastTotal});
    else ev('form_sent', {form_id: f.id || (f.closest('.r') || {}).id || '', page_path: location.pathname});
  };
  document.addEventListener('tildaform:aftersuccess', done, true);
  if (window.jQuery) try { jQuery(document).on('tildaform:aftersuccess', 'form', done); } catch(e){}
}

/* Moonlight: SEO-разметка (07.12.2026).
   1) JSON-LD: организация + 2 шоурума (адрес, часы, телефон) — на всех страницах.
   2) Разделы /catalog/…: заголовок «… в Бишкеке — MOONLIGHT» и описание, если Тильда их не задала. */
function mlSeo(){
  try {
    const SITE = 'https://moonlight-kg.store';
    if (!document.getElementById('ml-ld-org')) {
      const WEEK = ['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'];
      const hours = (o, c, so, sc) => [
        {'@type': 'OpeningHoursSpecification', dayOfWeek: WEEK, opens: o, closes: c},
        {'@type': 'OpeningHoursSpecification', dayOfWeek: ['Sunday'], opens: so, closes: sc}
      ];
      const store = (id, name, street, h) => ({
        '@type': ['Store', 'HomeGoodsStore'], '@id': SITE + '/#' + id, name: name,
        url: SITE + '/', telephone: '+996 500 487 487',
        image: 'https://static.tildacdn.net/tild3662-3839-4163-b662-623431356631/moonlight_logo2_slog.png',
        address: {'@type': 'PostalAddress', streetAddress: street, addressLocality: 'Бишкек', addressCountry: 'KG'},
        openingHoursSpecification: h,
        parentOrganization: {'@id': SITE + '/#org'},
        priceRange: '$$'
      });
      const ld = {
        '@context': 'https://schema.org',
        '@graph': [
          {
            '@type': 'Organization', '@id': SITE + '/#org', name: 'MOONLIGHT', alternateName: 'Moonlight — освещение в Бишкеке',
            url: SITE + '/', logo: 'https://static.tildacdn.net/tild3662-3839-4163-b662-623431356631/moonlight_logo2_slog.png',
            description: 'Магазин освещения в Бишкеке: люстры, бра, торшеры, трековые и магнитные системы 48V, светодиодные ленты и профили, розетки и выключатели. Шоурумы в ТЦ «МегаКомфорт» и БЦ Avangard.',
            telephone: '+996 500 487 487',
            contactPoint: [{'@type': 'ContactPoint', telephone: '+996 500 03 77 33', contactType: 'customer service', areaServed: 'KG', availableLanguage: ['ru', 'ky']}],
            sameAs: ['https://www.instagram.com/moon_light_kg/', 'https://wa.me/996500037733'],
            department: [{'@id': SITE + '/#megakomfort'}, {'@id': SITE + '/#avangard'}]
          },
          store('megakomfort', 'MOONLIGHT — ТЦ «МегаКомфорт»', 'ул. Шопокова, 89, ТЦ «МегаКомфорт», 2 этаж, бутики B23, B34, B35', hours('09:00', '18:00', '10:00', '17:00')),
          store('avangard', 'MOONLIGHT — БЦ Avangard', 'ул. Токтогула, 125/1, БЦ Avangard, Tower B, 1 этаж', hours('10:00', '18:00', '10:00', '17:00')),
          {'@type': 'WebSite', '@id': SITE + '/#site', url: SITE + '/', name: 'MOONLIGHT', inLanguage: 'ru', publisher: {'@id': SITE + '/#org'}}
        ]
      };
      const s = document.createElement('script');
      s.type = 'application/ld+json'; s.id = 'ml-ld-org';
      s.textContent = JSON.stringify(ld);
      document.head.appendChild(s);
    }

    // Разделы магазина: /catalog/<id>-<slug>
    if (/^\/catalog\/\d+/.test(location.pathname)) {
      const name = (document.title || '').replace(/\s*[—|-]\s*MOONLIGHT.*$/i, '').trim();
      if (name && !/бишкек/i.test(document.title)) document.title = name + ' в Бишкеке — купить в MOONLIGHT';
      let m = document.querySelector('meta[name="description"]');
      if (!m) { m = document.createElement('meta'); m.name = 'description'; document.head.appendChild(m); }
      if (name && !(m.content || '').trim())
        m.content = name + ' в Бишкеке: каталог с ценами и фото в магазине освещения MOONLIGHT. Шоурумы в ТЦ «МегаКомфорт» и БЦ Avangard, консультация в WhatsApp.';
    }
  } catch (e) {}
}

// Мини-игра «Космические малыши» — плавающая кнопка + окно с игрой (только бета/тестовый сайт)
(function mlGame(){
  if (window.__mlGame) return; window.__mlGame = 1;
  const URL_ = 'https://iloveganter-cpu.github.io/moonlight-3d/game/?v=6&embed=1';
  const init = () => {
    const css = document.createElement('style');
    css.textContent = `
.mlg-btn{position:fixed;left:18px;bottom:18px;z-index:99990;display:flex;align-items:center;gap:8px;height:48px;padding:0 16px 0 6px;border:0;border-radius:999px;cursor:pointer;
  background:linear-gradient(135deg,#2c3350,#3a3460);color:#eef2fb;font:600 14px "Nunito Sans","Avenir Next",sans-serif;
  box-shadow:0 0 0 1px rgba(188,208,230,.3),0 10px 28px rgba(20,22,40,.35);transition:transform .2s}
.mlg-btn:hover{transform:translateY(-2px) scale(1.03)}
.mlg-btn i{width:36px;height:36px;border-radius:50%;flex:none;position:relative;
  background:radial-gradient(circle at 35% 30%,#fff 0,#ECEFF7 30%,#C3CADB 100%);animation:mlgBob 2.4s ease-in-out infinite}
.mlg-btn i:before,.mlg-btn i:after{content:"";position:absolute;top:15px;width:4px;height:5px;border-radius:50%;background:#3a3350}
.mlg-btn i:before{left:11px}.mlg-btn i:after{right:11px}
.mlg-btn b{font-weight:600}
@keyframes mlgBob{50%{transform:translateY(-3px) rotate(-6deg)}}
.mlg-ov{position:fixed;inset:0;z-index:2147483000;background:rgba(14,16,26,.72);backdrop-filter:blur(6px);display:none;align-items:center;justify-content:center}
.mlg-ov.on{display:flex}
.mlg-box{position:relative;width:min(520px,100vw);height:min(860px,100vh);border-radius:24px;overflow:hidden;box-shadow:0 30px 80px rgba(0,0,0,.5)}
.mlg-box iframe{width:100%;height:100%;border:0;display:block;background:#1c2030}
.mlg-x{position:absolute;right:10px;top:10px;z-index:2;width:36px;height:36px;border-radius:50%;border:0;cursor:pointer;
  background:rgba(255,255,255,.14);color:#fff;font-size:20px;line-height:36px}
@media (max-width:600px){.mlg-btn{left:12px;bottom:12px;height:44px}.mlg-btn b{display:none}.mlg-btn{padding:0 4px}
  .mlg-box{width:100vw;height:100%;border-radius:0}}
@media (min-width:601px){.mlg-box iframe{padding-top:0}}
body:has(.ml-tod--float) .mlg-btn{bottom:64px} /* над плавающей кнопкой «Ночь · изменить», а не поверх неё */
`;
    document.head.appendChild(css);
    const btn = document.createElement('button');
    btn.className = 'mlg-btn'; btn.type = 'button'; btn.title = 'Мини-игра';
    btn.innerHTML = '<i></i><b>Поиграть</b>';
    const ov = document.createElement('div');
    ov.className = 'mlg-ov';
    ov.innerHTML = '<div class="mlg-box"><button class="mlg-x" type="button" aria-label="Закрыть">×</button></div>';
    document.body.appendChild(btn); document.body.appendChild(ov);
    const box = ov.firstChild;
    let fr = null;
    const open = () => {
      if (!fr){ fr = document.createElement('iframe'); fr.src = URL_; fr.title = 'Космические малыши'; fr.allow = 'autoplay'; box.appendChild(fr); }
      ov.classList.add('on'); document.documentElement.style.overflow = 'hidden';
      setTimeout(() => fr.focus(), 100);
      try { window.gtag && gtag('event', 'game_open'); } catch(e){}
    };
    const close = () => { ov.classList.remove('on'); document.documentElement.style.overflow = ''; };
    btn.onclick = open;
    box.querySelector('.mlg-x').onclick = close;
    ov.addEventListener('click', e => { if (e.target === ov) close(); });
    addEventListener('keydown', e => { if (e.key === 'Escape' && ov.classList.contains('on')) close(); });
  };
  document.body ? init() : document.addEventListener('DOMContentLoaded', init);
})();

const only = SCRIPT && SCRIPT.dataset.only, has = k => !only || only.split(',').includes(k);
const go = () => {
  try { mlAnalytics(); } catch(e){}
  try { mlSeo(); } catch(e){}
  if (has('rooms')) rooms();
  if (has('extras') && !(SCRIPT && SCRIPT.dataset.extras === 'off')) extras();
  const CUR = (window.mlStudioCfg || {}).cursor || (SCRIPT && SCRIPT.dataset.cursor);
  // конструктор курсора работает и при «Обычный» (спит) — чтобы Студия переключала курсор без перезагрузки
  if (has('cursor') && (CUR !== 'off' || window.mlStudioApi && window.mlStudioApi.on)) ({glow:cursor, spot:cursorSpot}[CUR] || cursorStar)();
  if (has('cursor') && CUR !== 'off' && !(SCRIPT && SCRIPT.dataset.sparks === 'off')) try { cursorSparks(); } catch(e){}
};
document.readyState === 'loading' ? document.addEventListener('DOMContentLoaded', go) : go();
})();
