/* Moonlight: планировщик освещения — интерфейс. Нужен engine.js (window.MLPEngine).
   Встраивается в Тильду (T123): <div id="ml-planner"></div> + загрузчик. */
(function () {
  'use strict';
  var M = window.MLPEngine, root = document.getElementById('ml-planner');
  // папка, откуда загружен planner.js (там же planner3d.js); ?v= сохраняем для обхода кэша
  var SRC = (document.currentScript && document.currentScript.src) || '', BASE = SRC.replace(/[^\/]*$/, ''), VER = (SRC.match(/\?.*$/) || [''])[0];
  if (!M || !root || root.dataset.ready) return;
  root.dataset.ready = '1';
  root.className = 'mlp';

  var WA = '996500037733', LMW = 90;
  var ROOMS = [['Гостиная', 150], ['Спальня', 150], ['Кухня', 150], ['Детская', 200], ['Кабинет', 300], ['Ванная, санузел', 50], ['Прихожая, коридор', 50], ['Гардеробная', 75], ['Офис', 400], ['Торговый зал', 300], ['Своё значение', 0]];
  var REFL = [['Очень светлая', [0.8, 0.8, 0.3]], ['Светлая', [0.7, 0.5, 0.3]], ['Средняя', [0.5, 0.3, 0.1]], ['Тёмная', [0.3, 0.1, 0.1]]];
  var SIZES = [[3, 3], [4, 3], [4, 3.5], [5, 4], [6, 4]];
  var KZ = [['Чистое помещение', 1.25], ['Обычное помещение', 1.4], ['Кухня, пыль, пар', 1.7]];
  var COLORS = ['#111', '#1565c0', '#2e7d32', '#c62828', '#6a1b9a', '#ef6c00'];
  var SHAPES = [['rect', 'Прямоугольник'], ['L', 'Г-образная'], ['U', 'П-образная'], ['custom', 'Свой контур']];

  var st = {
    shape: 'rect', a: 5, b: 4, ca: 2, cb: 1.5, poly: null,
    H: 2.7, wp: 0.8, room: 0, E: 150, refl: 1, kz: 1, hours: 5, tariff: 1.64, iso: true,
    groups: [], gid: 0
  };
  var res = null;
  // Квартира — список комнат, st — выбранная (весь код ниже работает с st); all — вид «Вся квартира»
  var rooms = [st], all = false;

  // ---------- Стили ----------
  var css = '' +
    '.mlp{--ink:#25292D;--mute:#565D64;--line:#D5D9DE;--soft:#E8EBEE;--card:#fff;--field:#fff;--fline:#A9B0B7;--acc:#25292D;--onacc:#fff;--okb:#DDF0E1;--okt:#17602F;--wab:#FFEBCC;--wat:#774700;--bab:#FBDFE1;--bat:#9A1B1B;--inb:#DCE9F6;--g:#2e7d32;--w:#d95f00;--b:#c62828;color-scheme:light;accent-color:var(--acc);font-family:var(--t-text-font,Arial),Arial,sans-serif;color:var(--ink);max-width:1240px;margin:0 auto;padding:24px 16px 40px;box-sizing:border-box;line-height:1.4}' +
    // Цвета — только через переменные: сайт ночью темнеет (html[data-tod=night]), калькулятор темнеет вместе с ним.
    // Сам план и PDF всегда на белом листе: на нём свои цвета
    'html[data-tod="night"] .mlp{--ink:#F3F4F5;--mute:#B7BDC3;--line:#474E55;--soft:#30353A;--card:#2A2F33;--field:#1C1F23;--fline:#69727A;--acc:#BCD0E6;--onacc:#1C1F23;--okb:#1F3D2A;--okt:#97E0AE;--wab:#443519;--wat:#FFD08A;--bab:#4B272B;--bat:#FFB9B9;--inb:#26394C;--g:#4CC26A;--w:#FF9D3D;--b:#FF7070;color-scheme:dark}' +
    '.mlp *{box-sizing:border-box}.mlp ::placeholder{color:var(--mute);opacity:1}.mlp :is(button,summary,a):focus-visible{outline:2px solid var(--acc);outline-offset:2px}' +
    '.mlp h2{font-size:28px;font-weight:600;margin:0 0 6px}' +
    '.mlp .sub{color:var(--mute);font-size:15px;margin:0 0 20px}' +
    '.mlp .beta{display:inline-block;font-size:12px;font-weight:600;background:var(--inb);color:var(--ink);border-radius:4px;padding:2px 8px;vertical-align:middle;margin-left:8px}' +
    '.mlp .wrap{display:grid;grid-template-columns:minmax(0,370px) minmax(0,1fr);gap:24px;align-items:start}' +
    '.mlp .side{display:flex;flex-direction:column;gap:16px}' +
    '.mlp .card{background:var(--card);border:1px solid var(--line);border-radius:8px;padding:16px}' +
    '.mlp .card h3{font-size:16px;font-weight:600;margin:0 0 12px;display:flex;justify-content:space-between;align-items:center}' +
    '.mlp .row{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px;margin-bottom:10px}' +
    '.mlp .row.three{grid-template-columns:repeat(3,minmax(0,1fr))}.mlp .row.one{grid-template-columns:minmax(0,1fr)}' +
    '.mlp label{display:block;font-size:12px;color:var(--mute);margin-bottom:4px}' +
    '.mlp input,.mlp select{width:100%;height:38px;border:1px solid var(--fline);border-radius:6px;padding:0 8px;font:inherit;font-size:14px;color:var(--ink);background:var(--field)}' +
    '.mlp input:focus,.mlp select:focus{outline:2px solid var(--acc);outline-offset:-1px}' +
    '.mlp .seg{display:grid;grid-template-columns:repeat(4,1fr);border:1px solid var(--fline);border-radius:6px;overflow:hidden;margin-bottom:10px}' +
    '.mlp .seg button{height:34px;border:0;border-left:1px solid var(--fline);background:var(--field);font:inherit;font-size:12px;cursor:pointer;color:var(--ink);padding:0 4px}' +
    '.mlp .seg button:first-child{border-left:0}.mlp .seg button.on{background:var(--acc);color:var(--onacc)}' +
    '.mlp .grp{border:1px solid var(--line);border-left:4px solid var(--c,var(--ink));border-radius:6px;padding:10px;margin-bottom:10px}' +
    '.mlp .grp-h{display:flex;align-items:center;gap:8px;margin-bottom:8px}' +
    '.mlp .tag{width:22px;height:22px;border-radius:50%;color:#fff;font-size:12px;font-weight:700;display:flex;align-items:center;justify-content:center;flex:none}' +
    '.mlp .sw{position:relative;display:inline-block;width:34px;height:20px;margin:0;flex:none;cursor:pointer}.mlp .sw input{opacity:0;width:0;height:0;position:absolute}' +
    '.mlp .sw span{position:absolute;inset:0;background:var(--fline);border-radius:10px;transition:.15s}.mlp .sw span:before{content:"";position:absolute;left:2px;top:2px;width:16px;height:16px;border-radius:50%;background:#fff;transition:.15s}' +
    '.mlp .sw input:checked+span{background:var(--acc)}html[data-tod="night"] .mlp .sw input:checked+span:before{background:var(--onacc)}.mlp .sw input:checked+span:before{transform:translateX(14px)}' +
    '.mlp .x{border:0;background:none;font-size:20px;line-height:1;cursor:pointer;color:var(--mute);padding:0 4px}' +
    '.mlp .btn{display:inline-flex;align-items:center;justify-content:center;height:42px;padding:0 18px;border:0;border-radius:6px;background:var(--acc);color:var(--onacc);font:inherit;font-size:14px;cursor:pointer;text-decoration:none}' +
    '.mlp .btn.ghost{background:var(--field);color:var(--ink);border:1px solid var(--ink)}.mlp .btn.wa{background:#11733F;color:#fff}' +
    '.mlp .btn[disabled]{opacity:.5;cursor:wait}.mlp .btn.small{height:32px;font-size:13px;padding:0 12px}' +
    '.mlp .plan{position:relative;background:var(--soft);border-radius:8px;padding:12px}' +
    '.mlp canvas{display:block;width:100%;touch-action:none;cursor:default;border-radius:6px;background:#fff}' +
    '.mlp .legend{display:flex;align-items:center;gap:8px;font-size:12px;color:var(--mute);margin-top:10px;flex-wrap:wrap}' +
    '.mlp .bar{flex:1;min-width:160px;height:10px;border-radius:5px}' +
    '.mlp .ticks{display:flex;justify-content:space-between;font-size:11px;color:var(--mute);margin:2px 0 0}' +
    '.mlp .views{display:inline-flex;border:1px solid var(--fline);border-radius:6px;overflow:hidden;margin-bottom:10px;background:var(--field)}' +
    '.mlp .views button{height:32px;padding:0 18px;border:0;background:var(--field);font:inherit;font-size:13px;cursor:pointer;color:var(--ink)}.mlp .views button.on{background:var(--acc);color:var(--onacc)}' +
    '.mlp .v3d{position:relative;width:100%;border-radius:6px;background:#eee;overflow:hidden}.mlp .v3d[hidden]{display:none}' +
    '.mlp .v3d-msg{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;color:#666;font-size:14px;text-align:center;padding:16px}' +
    '.mlp .seg.two{grid-template-columns:1fr 1fr;margin:0;min-width:260px}.mlp [hidden]{display:none!important}' +
    '.mlp .tools{display:flex;gap:8px;flex-wrap:wrap;align-items:center;margin-top:10px;font-size:13px}' +
    '.mlp .tools label{display:inline-flex;align-items:center;gap:6px;margin:0;color:var(--ink);font-size:13px}.mlp .tools input{width:auto;height:auto}' +
    '.mlp .hint{font-size:12px;color:var(--mute);margin-top:6px}' +
    '.mlp .sum{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:12px;margin-top:16px}' +
    '.mlp .sum div{background:var(--soft);border-radius:8px;padding:12px}' +
    '.mlp .sum b{display:block;font-size:24px;font-weight:600;line-height:1.1}.mlp .sum span{font-size:12px;color:var(--mute)}' +
    '.mlp .hint.note{color:var(--wat);background:var(--wab);border-radius:6px;padding:6px 8px}.mlp .rec{margin-top:10px;padding:12px 14px;border-radius:8px;background:var(--inb);font-size:14px;display:flex;gap:12px;align-items:center;flex-wrap:wrap}.mlp .rec[hidden]{display:none}.mlp .rec span{flex:1;min-width:200px}' +
    '.mlp .verdict{margin-top:12px;padding:12px 14px;border-radius:8px;font-size:14px}' +
    '.mlp .verdict.good{background:var(--okb)}.mlp .verdict.warn{background:var(--wab)}.mlp .verdict.bad{background:var(--bab)}' +
    '.mlp .acts{display:flex;gap:10px;flex-wrap:wrap;margin-top:16px}' +
    '.mlp .note{font-size:12px;color:var(--mute);margin-top:12px}' +
    '.mlp .symrec{margin:0 0 18px;padding:12px 16px;border-radius:8px;background:var(--wab);border:1px solid var(--w);font-size:15px;display:flex;flex-direction:column;gap:10px}' +
    '.mlp .symrec div{display:flex;gap:10px;align-items:center;flex-wrap:wrap}.mlp .symrec span{flex:1;min-width:220px}' +
    '.mlp .tbar{background:var(--card);border:1px solid var(--line);border-radius:6px;padding:10px 12px;margin-bottom:10px;font-size:14px}.mlp .tbar .tools{margin-top:8px}' +
    '.mlp .pages{background:var(--card);border:1px solid var(--line);border-radius:6px;padding:10px 12px;margin-bottom:10px;font-size:14px}.mlp .pages-h{display:flex;gap:10px;align-items:center;justify-content:space-between;flex-wrap:wrap;margin-bottom:10px}' +
    '.mlp .pgrid{display:grid;grid-template-columns:repeat(auto-fill,minmax(130px,1fr));gap:10px;max-height:520px;overflow:auto;padding:2px}' +
    '.mlp .pg{display:flex;flex-direction:column;gap:4px;align-items:center;border:1px solid var(--fline);border-radius:6px;background:var(--field);padding:6px;cursor:pointer;font:inherit;font-size:12px;color:var(--ink)}' +
    '.mlp .pg:hover{border-color:var(--ink)}.mlp .pg.best{border:2px solid var(--g);background:var(--okb)}.mlp .pg canvas{width:100%;height:auto;border-radius:3px;cursor:pointer}' +
    '.mlp .pg .ph{display:block;width:100%;aspect-ratio:1.41;background:#eee;border-radius:3px}' +
    '.mlp .rtabs{display:flex;gap:6px;flex-wrap:wrap;margin-bottom:10px}' +
    '.mlp .rtabs button{height:34px;padding:0 12px;border:1px solid var(--fline);border-radius:17px;background:var(--field);font:inherit;font-size:13px;cursor:pointer;display:inline-flex;align-items:center;gap:6px;color:var(--ink)}' +
    '.mlp .rtabs button.on{background:var(--acc);color:var(--onacc);border-color:var(--acc)}.mlp .rtabs button.add{border-style:dashed}.mlp .rtabs .rx{margin-left:2px;opacity:.7;font-size:16px;line-height:1}' +
    '.mlp .rtabs button.hot{border:2px solid var(--w);color:var(--wat);background:var(--wab);font-weight:600}.mlp .rthint{flex-basis:100%;font-size:13px;color:var(--wat);background:var(--wab);border-radius:6px;padding:6px 8px}' +
    '.mlp .mk{display:inline-block;width:8px;height:8px;border-radius:50%;flex:none}.mlp .mk.good{background:var(--g)}.mlp .mk.warn{background:var(--w)}.mlp .mk.bad{background:var(--b)}' +
    '.mlp .apt{width:100%;border-collapse:collapse;font-size:13px}.mlp .apt td,.mlp .apt th{padding:6px 4px;border-bottom:1px solid var(--line);text-align:right}.mlp .apt td:first-child,.mlp .apt th:first-child{text-align:left}' +
    '.mlp .apt th{font-weight:400;color:var(--mute);font-size:12px}.mlp .apt tr[data-ri]{cursor:pointer}.mlp .apt tr[data-ri]:hover{background:var(--soft)}.mlp .apt tfoot td{font-weight:600;border-bottom:0}' +
    '.mlp .fxrow{display:flex;gap:8px;align-items:center;margin:6px 0;font-size:13px}.mlp .fxrow .sw2{width:16px;height:16px;border-radius:3px;flex:none}.mlp .fxrow select{width:auto;height:30px}.mlp .tarea{display:block;margin-top:4px;color:var(--okt)}.mlp .tarea.bad{color:var(--bat)}.mlp .fxrow .fxname{color:var(--mute);font-size:12px;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}' +
    '.mlp .fxspecs{margin:8px 0;padding:8px 10px;border-radius:8px;background:var(--wab);font-size:13px}.mlp .fxspec{display:flex;justify-content:space-between;gap:10px;flex-wrap:wrap;margin-top:4px;color:var(--wat)}.mlp .fxspec.ok{color:var(--okt)}' +
    '.mlp .pr-pick{width:100%;margin-bottom:10px}.mlp .pr-card{background:var(--soft);border-radius:6px;padding:8px;margin-bottom:10px}.mlp .pr-line{display:flex;gap:8px;align-items:center;margin-bottom:6px;font-size:13px}' +
    '.mlp .pr-line img,.mlp .pr-line i{width:44px;height:44px;object-fit:contain;background:#fff;border-radius:4px;flex:none}.mlp .pr-line b{display:block;font-weight:600;line-height:1.25}.mlp .pr-line span{color:var(--mute);font-size:12px}.mlp .pr-act{display:flex;gap:6px;flex-wrap:wrap}' +
    '.mlp .buy{margin-top:16px}.mlp .buy .acts{align-items:center;margin-top:12px}.mlp .buy td:nth-child(n+2){white-space:nowrap}' +
    '.mlp .pk{position:fixed;inset:0;z-index:100000;background:rgba(0,0,0,.5);display:flex;align-items:center;justify-content:center;padding:16px}.mlp .pk-box{background:var(--card);color:var(--ink);border-radius:10px;width:100%;max-width:920px;max-height:100%;display:flex;flex-direction:column;overflow:hidden}' +
    '.mlp .pk-h{display:flex;justify-content:space-between;align-items:center;padding:12px 16px;font-size:18px}.mlp .pk-h .x{font-size:28px;width:40px;height:40px}' +
    '.mlp .pk-f{display:flex;gap:6px;flex-wrap:wrap;align-items:center;padding:0 16px 12px;border-bottom:1px solid var(--line)}.mlp .pk-f button{height:34px;padding:0 12px;border:1px solid var(--fline);border-radius:17px;background:var(--field);color:var(--ink);font:inherit;font-size:13px;cursor:pointer}.mlp .pk-f button.on{background:var(--acc);color:var(--onacc);border-color:var(--acc)}' +
    '.mlp .pk-f i{width:8px}.mlp .pk-f input[type=search]{flex:1;min-width:170px;height:34px}.mlp .pk-f label{flex-basis:100%;display:flex;gap:6px;align-items:center;margin:4px 0 0;font-size:13px;color:var(--ink)}.mlp .pk-f label input{width:auto;height:auto}.mlp .pk-sel{font-size:13px;color:var(--mute)}' +
    '.mlp .pk-l{overflow:auto;padding:12px 16px 16px;display:grid;grid-template-columns:repeat(auto-fill,minmax(180px,1fr));gap:10px;-webkit-overflow-scrolling:touch}.mlp .pk-l .hint{grid-column:1/-1}' +
    '.mlp .pk-i{display:flex;flex-direction:column;gap:4px;text-align:left;border:1px solid var(--line);border-radius:8px;background:var(--field);color:var(--ink);padding:10px;font:inherit;font-size:13px;cursor:pointer}.mlp .pk-i:hover,.mlp .pk-i:focus-visible{border-color:var(--ink)}' +
    '.mlp .pk-i img,.mlp .pk-i>i{background:#fff;border-radius:6px;width:100%;aspect-ratio:1.25;object-fit:contain}.mlp .pk-n{line-height:1.3;flex:1}.mlp .pk-s{color:var(--mute);font-size:12px}.mlp .pk-e{font-size:12px;color:var(--wat)}.mlp .pk-e.ok{color:var(--okt)}.mlp .pk-i b{font-size:15px}' +
    '@media (max-width:560px){.mlp .pk{padding:0}.mlp .pk-box{height:100%;border-radius:0}.mlp .pk-l{grid-template-columns:1fr 1fr;padding:10px}}' +
    '.mlp .start{background:var(--card);border:1px solid var(--line);border-radius:8px;padding:14px 16px;margin:0 0 18px;font-size:15px}.mlp .start-b{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px;margin-top:10px}' +
    '.mlp .start-b button{border:1px solid var(--fline);border-radius:8px;background:var(--field);color:var(--ink);padding:12px;text-align:left;font:inherit;cursor:pointer}.mlp .start-b button:hover{border-color:var(--ink)}.mlp .start-b b{display:block;font-size:15px}.mlp .start-b span{font-size:12px;color:var(--mute)}' +
    '.mlp .msg{display:flex;gap:10px;align-items:center;flex-wrap:wrap;background:var(--inb);border-radius:8px;padding:10px 14px;margin:0 0 16px;font-size:14px}.mlp .msg{position:relative;padding-right:44px}.mlp .msg .x{position:absolute;right:8px;top:12px}.mlp .msg span{flex:1;min-width:180px}.mlp .msg input{flex-basis:100%}' +
    '.mlp .more summary{cursor:pointer;font-size:13px;color:var(--mute);padding:6px 0;user-select:none}.mlp .more[open] summary{margin-bottom:6px;color:var(--ink)}.mlp details.card.more{padding:8px 16px}' +
    '.mlp .addrow{display:flex;gap:6px;flex-wrap:wrap;align-items:center;font-size:13px;color:var(--mute)}.mlp .addrow button{height:34px;padding:0 12px;border:1px solid var(--ink);border-radius:17px;background:var(--field);color:var(--ink);font:inherit;font-size:13px;cursor:pointer}' +
    '.mlp .step{display:grid;grid-template-columns:36px minmax(0,1fr) 36px}.mlp .step button{border:1px solid var(--fline);background:var(--field);color:var(--ink);font-size:20px;line-height:1;cursor:pointer;padding:0}.mlp .step button:first-child{border-radius:6px 0 0 6px;border-right:0}.mlp .step button:last-child{border-radius:0 6px 6px 0;border-left:0}' +
    '.mlp .step input{border-radius:0;text-align:center;-moz-appearance:textfield}.mlp .step input::-webkit-inner-spin-button,.mlp .step input::-webkit-outer-spin-button{-webkit-appearance:none;margin:0}' +
    '.mlp .grp .row.g2{grid-template-columns:minmax(118px,1.3fr) minmax(0,1fr) minmax(0,1fr);align-items:end}.mlp .grp.flash{box-shadow:0 0 0 3px #90caf9}.mlp .pr-line a{color:inherit;font-size:12px}.mlp #mlp-fixall{margin-top:12px}.mlp .chk{display:flex;gap:10px;align-items:center;flex-wrap:wrap;font-size:13px}.mlp .chk[hidden]{display:none}.mlp .chk span{flex:1;min-width:180px}' +
    '.mlp .dock{display:none}.mlp .rtabs .on .mk.good,.mlp .dock .mk.good{background:#4CC26A}.mlp .rtabs .on .mk.warn,.mlp .dock .mk.warn{background:#FF9D3D}.mlp .rtabs .on .mk.bad,.mlp .dock .mk.bad{background:#FF7070}' +
    'html[data-tod="night"] .mlp .rtabs .on .mk{box-shadow:0 0 0 1.5px #1C1F23}html[data-tod="night"] .mlp .grp{border-left-color:color-mix(in srgb,var(--c) 55%,#fff)}html[data-tod="night"] .mlp .tag{box-shadow:0 0 0 1.5px #fff}html[data-tod="night"] .mlp .dock{background:#0F1113;border:1px solid #69727A}' +
    '@media (max-width:900px){.mlp{padding-bottom:84px}.mlp input,.mlp select{font-size:16px}.mlp .dock:not([hidden]){position:fixed;left:8px;right:8px;bottom:calc(8px + env(safe-area-inset-bottom));z-index:5000;display:flex;align-items:center;gap:8px;min-height:46px;padding:6px 14px;border:0;border-radius:10px;background:#111;color:#fff;font:inherit;font-size:14px;text-align:left;box-shadow:0 4px 18px rgba(0,0,0,.3);cursor:pointer}.mlp .dock b{font-size:16px}.mlp .dock i{margin-left:auto;font-style:normal;opacity:.75;white-space:nowrap}}' +
    '@media (max-width:560px){.mlp .start-b{grid-template-columns:1fr;gap:8px}.mlp .start-b button{padding:10px 12px}}' +
    '.mlp .posbar{display:flex;gap:8px;align-items:center;flex-wrap:wrap;background:var(--soft);border-radius:8px;padding:8px 10px;margin:10px 0 0;font-size:13px}.mlp .posbar[hidden]{display:none}.mlp .posbar label{display:inline-flex;gap:6px;align-items:center;margin:0;color:var(--ink);font-size:13px}.mlp .posbar input{width:78px;height:36px}' +
    '.mlp .posbar .nud{display:inline-flex;gap:4px}.mlp .posbar .nud button{width:36px;height:36px;border:1px solid var(--fline);border-radius:6px;background:var(--field);color:var(--ink);font:inherit;font-size:15px;cursor:pointer;padding:0;touch-action:manipulation}.mlp .posbar .x{margin-left:auto}' +
    '.mlp .sizes{display:flex;gap:6px;flex-wrap:wrap;margin:0 0 12px}.mlp .sizes button{height:32px;padding:0 10px;border:1px solid var(--fline);border-radius:16px;background:var(--field);color:var(--ink);font:inherit;font-size:12px;cursor:pointer}' +
    '.mlp .ask{background:var(--card);border:1px solid var(--line);border-radius:8px;padding:16px;margin:0 0 18px}.mlp .ask[hidden]{display:none}.mlp .ask-h{display:flex;gap:12px;align-items:center;margin-bottom:12px}.mlp .ask-h img,.mlp .ask-h>i{width:72px;height:72px;object-fit:contain;background:#fff;border-radius:6px;flex:none}.mlp .ask-h b{display:block;font-size:16px;line-height:1.3}.mlp .ask-h span{color:var(--mute);font-size:13px}.mlp .ask-h>div{flex:1;min-width:0}' +
    '.mlp .ask-f{display:grid;grid-template-columns:2fr 1fr 1fr 1fr;gap:10px}.mlp .ask-r{margin-top:12px;border-radius:8px;padding:12px 14px;font-size:15px}.mlp .ask-r.good{background:var(--okb);color:var(--okt)}.mlp .ask-r.warn{background:var(--wab);color:var(--wat)}@media (max-width:560px){.mlp .ask-f{grid-template-columns:1fr 1fr 1fr}.mlp .ask-f>div:first-child{grid-column:1/-1}}' +
    '.mlp .adv{margin-top:12px}.mlp .adv[hidden]{display:none}.mlp .adv>b{font-size:14px}.mlp .adv-i{display:flex;gap:10px;align-items:center;flex-wrap:wrap;margin-top:8px;padding:9px 12px;border-radius:8px;background:var(--inb);font-size:14px}.mlp .adv-i.warn{background:var(--wab);color:var(--wat)}.mlp .adv-i span{flex:1;min-width:200px}' +
    '.mlp #mlp-cv:focus-visible{outline:2px solid var(--acc);outline-offset:2px}' +
    '.mlp .tlen{display:inline-flex;align-items:center;gap:6px}.mlp .tools .tlen input{width:110px;height:32px}' +
    '@media (max-width:900px){.mlp .wrap{grid-template-columns:minmax(0,1fr)}.mlp .main{order:-1}.mlp .sum{grid-template-columns:repeat(2,minmax(0,1fr))}}' +
    '@media (max-width:480px){.mlp h2{font-size:23px}.mlp .row.m1{grid-template-columns:minmax(0,1fr)}.mlp .seg button{font-size:11px}.mlp .sum b{font-size:20px}}';

  // ---------- Разметка ----------
  function opts(list, sel, fmtFn) { return list.map(function (r, k) { return '<option value="' + k + '"' + (k === sel ? ' selected' : '') + '>' + (fmtFn ? fmtFn(r) : r[0]) + '</option>'; }).join(''); }
  root.innerHTML = '<style>' + css + '</style>' +
    '<h2>Планировщик освещения<span class="beta">бета</span></h2>' +
    '<p class="sub">Нарисуйте комнату, расставьте светильники — карта покажет, где светло, а где темно. Бесплатно и без регистрации.</p>' +
    '<div class="start" id="mlp-start"><b>С чего начнём?</b><div class="start-b">' +
      '<button type="button" data-go="size"><b>Ввести размеры</b><span>длина, ширина, тип комнаты</span></button>' +
      '<button type="button" data-go="plan"><b>Загрузить план</b><span>PDF проекта, фото или скан</span></button>' +
      '<button type="button" data-go="demo"><b>Посмотреть пример</b><span>квартира из трёх комнат</span></button></div></div>' +
    '<div class="msg" id="mlp-msg" hidden></div><div class="ask" id="mlp-ask" hidden></div>' +
    '<div class="symrec" id="mlp-symrec" hidden></div>' +
    '<div class="wrap"><div class="side">' +
      '<div class="card" id="mlp-c-apt" hidden><h3>Квартира</h3><div id="mlp-apt"></div>' +
        '<div class="hint">Нажмите на комнату на плане или в списке — откроются её светильники.</div>' +
        '<button type="button" class="btn small" id="mlp-fixall" hidden>Довести все комнаты до нормы</button><div class="hint" id="mlp-fixmsg" hidden></div></div>' +
      '<div class="card" id="mlp-c-room"><h3>1. Помещение</h3>' +
        '<div class="row one"><div><label>Тип помещения</label><select data-k="room">' + opts(ROOMS, 0, function (r) { return r[0] + (r[1] ? ' — ' + r[1] + ' лк' : ''); }) + '</select></div></div>' +
        '<div class="seg" id="mlp-shape">' + SHAPES.map(function (s) { return '<button type="button" data-shape="' + s[0] + '">' + s[1] + '</button>'; }).join('') + '</div>' +
        '<div class="row" id="mlp-dims"></div><div class="sizes" id="mlp-sizes">' + SIZES.map(function (z) { return '<button type="button" data-size="' + z.join(':') + '">' + String(z[0]).replace('.', ',') + ' × ' + String(z[1]).replace('.', ',') + '</button>'; }).join('') + '</div>' +
        '<div class="tools" style="margin:0 0 4px"><button type="button" class="btn small ghost" id="mlp-trace">Загрузить план (PDF, фото)</button>' +
          '<input type="file" id="mlp-file" accept="image/*,.pdf,application/pdf" hidden><input type="file" id="mlp-ffile" accept="image/*,.pdf,application/pdf" hidden></div>' +
        '<div class="hint" style="margin:0 0 12px">Из БТИ, от застройщика или дизайнера. Стены найдём сами, файл никуда не отправляется.</div>' +
        '<div class="row"><div><label>Высота потолка, м</label><input data-k="H" type="number" step="0.05" min="1.8"></div>' +
          '<div><label>Стены и потолок</label><select data-k="refl">' + opts(REFL, 1) + '</select></div></div>' +
        '<details class="more"><summary>Точные настройки</summary><div class="row"><div><label>Норма, лк</label><input data-k="E" type="number" step="10" min="10"></div>' +
          '<div><label>Рабочая поверхность, м</label><input data-k="wp" type="number" step="0.05" min="0" max="1.2"></div></div>' +
          '<div class="hint">Рабочая поверхность — высота, на которой считаем свет: стол 0,8 м, пол 0.</div>' +
          '<div class="row one" style="margin-top:10px"><div><label>Условия</label><select data-k="kz">' + opts(KZ, 1) + '</select></div></div></details>' +
      '</div>' +
      '<div class="card" id="mlp-c-lum"><h3>2. Светильники</h3><div id="mlp-groups"></div>' +
        '<div class="addrow"><span>Добавить:</span>' + [['pendant', 'Люстру'], ['ceiling', 'Плафон'], ['spot', 'Споты'], ['wall', 'Бра']].map(function (a) { return '<button type="button" data-addg="' + a[0] + '">+ ' + a[1] + '</button>'; }).join('') + '</div></div>' +
      '<div class="card" id="mlp-c-furn"><h3>3. Мебель <span class="hint" style="margin:0;font-weight:400">по желанию</span></h3><div class="addrow">' + Object.keys(M.FURN).map(function (k) { return '<button type="button" data-addf="' + k + '">+ ' + M.FURN[k][0] + '</button>'; }).join('') + '</div>' +
        '<div class="hint">Проверим, не слепит ли свет в кровати, на той ли высоте люстра и хватает ли света на столе. Тени от мебели не считаем.</div></div>' +
      '<details class="card more" id="mlp-c-el"><summary>Электричество: часы и тариф</summary><div class="row"><div><label>Часов в день</label><input data-k="hours" type="number" step="0.5" min="0" max="24"></div>' +
        '<div><label>Тариф, сом/кВт·ч</label><input data-k="tariff" type="number" step="0.01" min="0"></div></div></details>' +
    '</div><div class="main">' +
      '<div class="rtabs" id="mlp-rtabs"></div>' +
      '<div class="plan"><div class="views"><button type="button" data-view="plan" class="on">План</button><button type="button" data-view="3d">3D</button></div>' +
        '<div class="tbar" id="mlp-tbar" hidden><div id="mlp-tstep"></div><div id="mlp-fxlist" hidden></div><div class="tools">' +
          '<span class="tlen" id="mlp-tlenrow"><input id="mlp-tlen" type="number" min="0.3" step="0.01" inputmode="decimal" placeholder="Длина"> м</span>' +
          '<button type="button" class="btn small" id="mlp-tdone">Готово</button>' +
          '<button type="button" class="btn small ghost" id="mlp-tundo" title="Ctrl+Z">Отменить</button>' +
          '<button type="button" class="btn small ghost" id="mlp-tredo" title="Ctrl+Y">Вернуть</button>' +
          '<button type="button" class="btn small ghost" id="mlp-treset">Заново</button>' +
          '<button type="button" class="btn small ghost" id="mlp-tmode">Обвести вручную</button>' +
          '<button type="button" class="btn small ghost" id="mlp-tquit">Выйти</button>' +
          '<label><input type="checkbox" id="mlp-tortho" checked> Прямые углы</label></div>' +
          '<div class="hint">Колесо мыши или два пальца — масштаб, перетаскивание — сдвиг. Углы можно двигать, двойной щелчок — удалить. Файл никуда не отправляется — всё в вашем браузере.</div>' +
          '<div class="hint note" id="mlp-tmsg" hidden></div></div>' +
        '<div class="pages" id="mlp-pages" hidden><div class="pages-h"><span id="mlp-pmsg"></span><button type="button" class="btn small ghost" id="mlp-pcancel">Отмена</button></div><div class="pgrid" id="mlp-pgrid"></div></div>' +
        '<canvas id="mlp-cv" tabindex="0" aria-label="План комнаты с картой освещённости. Выбранный светильник двигается стрелками"></canvas><div class="posbar" id="mlp-pos" hidden></div>' +
        '<div id="mlp-3d" class="v3d" hidden><div class="v3d-msg" id="mlp-3dmsg">Загружаем 3D…</div></div>' +
        '<div class="legend" id="mlp-legend"><span>лк</span><div style="flex:1;min-width:160px"><div class="bar" id="mlp-bar"></div><div class="ticks" id="mlp-ticks"></div></div></div>' +
        '<div class="tools" id="mlp-tools2d"><button type="button" class="btn small ghost" id="mlp-undo" title="Ctrl+Z" disabled>Отменить</button>' +
          '<button type="button" class="btn small ghost" id="mlp-redo" title="Ctrl+Y" disabled>Вернуть</button>' +
          '<button type="button" class="btn small ghost" id="mlp-auto">Расставить автоматически</button>' +
          '<label><input type="checkbox" id="mlp-iso" checked> Линии равной освещённости</label>' +
          '<label id="mlp-bgrow" hidden><input type="checkbox" id="mlp-bgshow" checked> План-подложка</label><button type="button" class="btn small ghost" id="mlp-new">Начать заново</button></div>' +
        '<div class="tools" id="mlp-tools3d" hidden><div class="seg two"><button type="button" data-m3="real" class="on">Как будет выглядеть</button><button type="button" data-m3="map">Карта люксов</button></div>' +
          '<button type="button" class="btn small ghost" id="mlp-cam">Сбросить вид</button></div>' +
        '<div class="hint" id="mlp-hint2d">Светильники и углы комнаты можно перетаскивать: видны расстояния до стен, светильник сам встаёт в линию с соседними. Нажмите на него, чтобы задать место точно. Двойной щелчок убирает. Мебель тоже двигается, пальцем — сначала нажмите на неё. Чтобы добавить угол — потяните за «+» на стене; убрать — двойной щелчок или двойное касание угла.</div>' +
        '<div class="hint" id="mlp-hint3d" hidden>Вращайте мышью или пальцем, колесо или два пальца — приближение. Ближние стены и потолок скрываются, чтобы было видно комнату. Яркость поверхностей — из расчёта; двигать светильники — на вкладке «План».</div>' +
      '</div>' +
      '<div class="verdict" id="mlp-verdict"></div><div class="adv" id="mlp-adv" hidden></div><div class="hint note chk" id="mlp-chk" hidden></div><div class="sum" id="mlp-sum"></div><div class="rec" id="mlp-rec" hidden></div><div class="card buy" id="mlp-buy" hidden></div>' +
      '<div class="acts"><button type="button" class="btn" id="mlp-pdf">Скачать расчёт в PDF</button><button type="button" class="btn ghost" id="mlp-epdf">Лист для электрика</button><button type="button" class="btn ghost" id="mlp-share">Ссылка на расчёт</button><a class="btn wa" id="mlp-wa" target="_blank" rel="noopener">Обсудить с консультантом в WhatsApp</a></div>' +
      '<p class="note">Ориентировочный расчёт по типовым кривым света с учётом отражения от стен и потолка, статистика без полосы 0,5 м у стен. Не заменяет проект в DIALux — для него обратитесь к нам.</p>' +
    '</div></div><button type="button" class="dock" id="mlp-dock" hidden></button>';

  function $(id) { return document.getElementById(id); }
  function num(v) { v = parseFloat(String(v).replace(',', '.')); return isFinite(v) ? v : 0; }
  function plural(n, a, b, c) { var m = n % 10, h = n % 100; return m === 1 && h !== 11 ? a : (m >= 2 && m <= 4 && (h < 12 || h > 14) ? b : c); }
  function fmt(v, d) { return (+v).toLocaleString('ru-RU', { maximumFractionDigits: d || 0 }); }
  // История для «Отменить / Вернуть»: снимок после каждого изменения, key — для сравнения
  function Hist(get, set) {
    var a = [], i = -1;
    return {
      rec: function () { var s = get(); if (i >= 0 && a[i].key === s.key) return; a = a.slice(0, i + 1); a.push(s); if (a.length > 150) a.shift(); i = a.length - 1; },
      undo: function () { if (i <= 0) return false; set(a[--i]); return true; },
      redo: function () { if (i >= a.length - 1) return false; set(a[++i]); return true; },
      can: function () { return [i > 0, i < a.length - 1]; }
    };
  }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }

  // ---------- Комната ----------
  function makePoly() {
    if (st.shape === 'L') return M.lshape(st.a, st.b, st.ca, st.cb);
    if (st.shape === 'U') return M.ushape(st.a, st.b, st.ca, st.cb);
    if (st.shape === 'custom' && st.poly) return st.poly;
    return M.rect(st.a, st.b);
  }
  function renderDims() {
    var f = function (k, l) { return '<div><label>' + l + '</label><input data-k="' + k + '" type="number" step="0.1" min="0.5" value="' + st[k] + '"></div>'; };
    var h = '';
    if (st.shape === 'custom') h = '<div style="grid-column:1/-1" class="hint" style="margin:0">Тяните углы и «+» на стенах прямо на плане. Площадь: <b id="mlp-area"></b></div>';
    else {
      h = f('a', 'Длина, м') + f('b', 'Ширина, м');
      if (st.shape === 'L') h += f('ca', 'Вырез по длине, м') + f('cb', 'Вырез по ширине, м');
      if (st.shape === 'U') h += f('ca', 'Ширина ниши, м') + f('cb', 'Глубина ниши, м');
    }
    $('mlp-dims').innerHTML = h; $('mlp-sizes').hidden = st.shape !== 'rect';
    root.querySelectorAll('#mlp-shape button').forEach(function (b) { b.classList.toggle('on', b.dataset.shape === st.shape); });
  }
  function setShape(s) {
    if (s === 'custom') st.poly = makePoly().map(function (p) { return p.slice(); });
    st.shape = s; if (s !== 'custom') st.poly = makePoly();
    renderDims(); relayoutAll();
  }

  // ---------- Светильники ----------
  var DEF = {
    pendant: { count: 1, mode: 'w', watts: 7, lm: 600, lamps: 5, drop: 0.6, beam: 36 },
    ceiling: { count: 1, mode: 'w', watts: 40, lm: 3600, lamps: 1, drop: 0, beam: 36 },
    spot: { count: 6, mode: 'w', watts: 7, lm: 600, lamps: 1, drop: 0, beam: 36 },
    wall: { count: 2, mode: 'w', watts: 6, lm: 500, lamps: 1, drop: 0, beam: 36, mountH: 1.8 }
  };
  // Световая отдача, лм/Вт. Встроенный LED в декоративных светильниках теряет часть света на рассеивателях.
  var LAMPS = [['LED-лампа', 90], ['Встроенный LED', 70], ['Лампа накаливания', 12], ['Галогенная', 16]];
  var DEF_LAMP = { pendant: 0, ceiling: 1, spot: 0, wall: 0 };
  function addGroup(type) {
    var d = DEF[type], g = { id: ++st.gid, type: type, pos: [], eff: DEF_LAMP[type], on: true };
    for (var k in d) g[k] = d[k];
    if (g.mountH == null) g.mountH = 1.8;
    st.groups.push(g); relayout(g);
  }
  function effOf(g) { return LAMPS[g.eff || 0][1]; }
  function lumFlux(g) { return g.lamps * (g.mode === 'w' ? g.watts * effOf(g) : g.lm); }
  function lumWatts(g) { return g.lamps * (g.prod && g.pw ? g.pw : g.mode === 'w' ? g.watts : g.lm / effOf(g)); } // pw — мощность товара из каталога
  // бра не может висеть выше потолка
  function lumZ(g) { return M.TYPES[g.type].mount === 'wall' ? Math.min(g.mountH, st.H - 0.05) : st.H - g.drop; }
  function colorOf(g) { return COLORS[(st.groups.indexOf(g)) % COLORS.length]; }
  function letterOf(g) { return String.fromCharCode(65 + st.groups.indexOf(g)); }
  // Люстры и плафоны — основной свет, встают по центру сами по себе; споты обходят люстры и плафоны
  function isMain(g) { return g.type === 'pendant' || g.type === 'ceiling'; }
  function isSpot(g) { return !isMain(g) && M.TYPES[g.type].mount !== 'wall'; }
  function spotGroups() { return st.groups.filter(isSpot); }
  function spotTotal() { return spotGroups().reduce(function (s, g) { return s + g.count; }, 0); }
  function mainFixed() { var f = []; st.groups.forEach(function (o) { if (isMain(o)) f = f.concat(o.pos); }); return f; }
  function fixedFor(g) { return isMain(g) ? [] : mainFixed(); }

  // Все группы спотов — одна общая сетка (иначе каждая группа обходит соседей и выходит каша).
  // Места делим на пары, симметричные относительно центра своей зоны комнаты, и раздаём группам парами
  // от центра к краям — каждая группа стоит симметрично, разные мощности распределены по комнате равномерно.
  // Симметрия: 0 — центральная (лучше баланс мощностей), 1 — зеркало слева-направо, 2 — сверху-вниз
  // (нужны для нечётных групп: 3 + 3 = верхний ряд и нижний ряд).
  function zoneCenter(poly) {
    var zs = M.zones(poly) || [], bb = M.bbox(poly);
    return function (p) {
      for (var i = 0; i < zs.length; i++) { var z = zs[i]; if (p[0] > z.x0 - 1e-6 && p[0] < z.x1 + 1e-6 && p[1] > z.y0 - 1e-6 && p[1] < z.y1 + 1e-6) return [(z.x0 + z.x1) / 2, (z.y0 + z.y1) / 2]; }
      return [(bb.x0 + bb.x1) / 2, (bb.y0 + bb.y1) / 2];
    };
  }
  function mirror(p, c, mode) { return [mode === 2 ? p[0] : 2 * c[0] - p[0], mode === 1 ? p[1] : 2 * c[1] - p[1]]; }
  function pairUp(pts, poly, mode) {
    var centerOf = zoneCenter(poly), left = pts.map(function (p) { return p.slice(); }), units = [];
    while (left.length) {
      var p = left.shift(), c = centerOf(p), m = mirror(p, c, mode), d = Math.hypot(p[0] - c[0], p[1] - c[1]), bi = -1, bd = 0.25;
      if (Math.hypot(m[0] - p[0], m[1] - p[1]) > 0.05) left.forEach(function (q, i) { var e = Math.hypot(q[0] - m[0], q[1] - m[1]); if (e < bd) { bd = e; bi = i; } });
      units.push({ pts: bi >= 0 ? [p, left.splice(bi, 1)[0]] : [p], d: d });
    }
    return units.sort(function (a, b) { return a.d - b.d; });
  }
  // группа симметрична, если при какой-то из трёх симметрий переходит сама в себя
  function symmetric(set, centerOf) {
    return [0, 1, 2].some(function (mode) {
      return set.every(function (p) { var m = mirror(p, centerOf(p), mode); return set.some(function (q) { return Math.hypot(q[0] - m[0], q[1] - m[1]) < 0.25; }); });
    });
  }
  function assign(units, counts) {
    return counts.map(function (need) {
      var out = [];
      while (need > 0 && units.length) {
        var k = -1;
        for (var i = 0; i < units.length && k < 0; i++) if (units[i].pts.length === (need >= 2 ? 2 : 1)) k = i;
        if (k < 0) k = 0;
        var u = units[k];
        if (u.pts.length > need) { out.push(u.pts.shift()); need--; } // нечётный остаток — берём одну точку из пары
        else { units.splice(k, 1); out = out.concat(u.pts); need -= u.pts.length; }
      }
      return out;
    });
  }
  // counts — количество по группам; pts — готовые места (для рекомендации), иначе считаем сами.
  // Возвращает места по группам и, если общее число симметрично не встаёт, варианты для плашки.
  function spotPlan(counts, pts) {
    var poly = makePoly(), fixed = mainFixed(), N = counts.reduce(function (a, b) { return a + b; }, 0), alt = null, note = '';
    if (!N) return { pos: counts.map(function () { return []; }), alt: null, note: '' };
    if (!pts) {
      var sym = M.symLayout(poly, N, { fixed: fixed });
      if (sym && sym.n === N) pts = sym.pts;
      else {
        pts = M.layout(poly, N, 'ceiling', { fixed: fixed, exact: true });
        if (sym) {
          var opts = sym.options || [], other = sym.n > N ? opts.filter(function (k) { return k < N; }).pop() : opts.filter(function (k) { return k > N; })[0];
          alt = { n: N, best: sym.n, other: other || 0 }; note = 'Расставлено равномерно, без строгой симметрии — рекомендация вверху.';
        } else note = 'Стены не под прямым углом — расставлено равномерно по площади.';
      }
    }
    // из трёх способов деления — тот, где симметричных групп больше (при равенстве — центральная симметрия)
    var centerOf = zoneCenter(poly), best = null, bestScore = -1;
    [0, 1, 2].forEach(function (mode) {
      var pos = assign(pairUp(pts, poly, mode), counts), score = pos.filter(function (set) { return set.length && symmetric(set, centerOf); }).length;
      if (score > bestScore) { best = pos; bestScore = score; }
    });
    return { pos: best, alt: alt, note: note };
  }
  function relayoutSpots() {
    var gs = spotGroups().filter(function (g) { return !g.fixed; });
    gs.forEach(function (g) { g.count = Math.max(0, Math.round(g.count)); });
    var r = spotPlan(gs.map(function (g) { return g.count; }));
    gs.forEach(function (g, i) { g.pos = r.pos[i]; g.note = g.count ? r.note : ''; g.alt = null; });
    st.spotAlt = r.alt;
  }
  // Симметричная схема по зонам комнаты. Если ровно столько светильников симметрично не встаёт — количество
  // клиента не меняем: расставляем его равномерно по площади, а над планировщиком показываем рекомендацию
  // (ближайшее симметричное число и соседнее с другой стороны) с кнопками «Поставить N».
  // люстра или плафон сдвинулись — споты перестраиваются вокруг них
  function relayout(g) { if (!isSpot(g)) relayoutOne(g); if (!isWallG(g)) relayoutSpots(); }
  function isWallG(g) { return M.TYPES[g.type].mount === 'wall'; }
  function relayoutOne(g) {
    if (g.fixed) return;
    var n = Math.max(0, Math.round(g.count)), poly = makePoly(); g.note = ''; g.alt = null;
    if (M.TYPES[g.type].mount === 'wall' || n === 0) { g.pos = M.layout(poly, n, M.TYPES[g.type].mount); return; }
    var sym = M.symLayout(poly, n, { fixed: fixedFor(g) });
    if (!sym) { g.pos = M.layout(poly, n, 'ceiling', { fixed: fixedFor(g) }); g.note = 'Стены не под прямым углом — расставлено равномерно по площади.'; return; }
    g.pos = sym.pts;
    if (sym.n !== n) {
      var opts = sym.options || [], other = sym.n > n ? opts.filter(function (k) { return k < n; }).pop() : opts.filter(function (k) { return k > n; })[0];
      g.alt = { n: n, best: sym.n, other: other || 0 };
      g.pos = M.layout(poly, n, 'ceiling', { fixed: fixedFor(g), exact: true });
      g.note = 'Расставлено равномерно, без строгой симметрии — рекомендация вверху.';
    }
  }
  // Плашка над планировщиком: какие группы не встают симметрично и сколько поставить
  function symBanner() {
    var box = $('mlp-symrec'), row = function (title, a, btn) {
      return '<div><span><b>' + title + ':</b> ' + a.n + ' шт. не встают симметрично — сейчас расставлены равномерно. ' +
        'Для ровной симметричной схемы рекомендуем <b>' + a.best + '</b>' + (a.other ? ' или ' + a.other : '') + '.</span>' + btn(a.best, 'btn small') + (a.other ? btn(a.other, 'btn small ghost') : '') + '</div>';
    };
    var rows = st.groups.filter(function (g) { return g.alt && g.alt.n === g.count && g.pos.length; }).map(function (g) {
      return row('Группа ' + letterOf(g) + ' (' + esc(M.TYPES[g.type].name.toLowerCase()) + ')', g.alt,
        function (k, cls) { return '<button type="button" class="' + cls + '" data-symset="' + g.id + ':' + k + '">Поставить ' + k + '</button>'; });
    });
    var gs = spotGroups(), a = st.spotAlt, N = spotTotal();
    if (a && a.n === N && N) {
      var last = gs[gs.length - 1];
      rows.push(row(gs.length > 1 ? 'Споты и треки (группы ' + gs.map(letterOf).join(', ') + '), всего' : 'Группа ' + letterOf(last) + ' (' + esc(M.TYPES[last.type].name.toLowerCase()) + ')', a,
        function (k, cls) { return '<button type="button" class="' + cls + '" data-spotset="' + k + '">Поставить ' + k + (gs.length > 1 ? ' (' + spotDeltaText(k - N) + ')' : '') + '</button>'; }));
    }
    box.innerHTML = rows.join(''); box.hidden = !rows.length;
  }
  // Изменение общего числа спотов: добавляем в последнюю группу, убираем — с последних групп
  function spotDelta(d) {
    var gs = spotGroups();
    if (d > 0) gs[gs.length - 1].count += d;
    for (var i = gs.length - 1; i >= 0 && d < 0; i--) { var k = Math.min(gs[i].count, -d); gs[i].count -= k; d += k; }
  }
  function spotDeltaText(d) {
    var gs = spotGroups(), last = gs[gs.length - 1];
    return d > 0 ? '+' + d + ' в группу ' + letterOf(last) : '−' + (-d) + (last.count >= -d ? ' из группы ' + letterOf(last) : ' с последних групп');
  }
  function relayoutAll() {
    st.groups.forEach(function (g) { if (!g.fixed) g.pos = []; });
    st.groups.filter(function (g) { return !isSpot(g); }).forEach(relayoutOne);
    relayoutSpots();
    renderGroups(); // количество могло подстроиться под симметрию — обновляем поля и заметки
    update();
  }

  function renderGroups() {
    $('mlp-groups').innerHTML = st.groups.map(function (g, i) {
      var t = M.TYPES[g.type], c = colorOf(g), wall = t.mount === 'wall';
      return '<div class="grp" data-g="' + g.id + '" style="--c:' + c + '">' +
        '<div class="grp-h"><span class="tag" style="background:' + c + '">' + letterOf(g) + '</span>' +
        '<select data-f="type">' + Object.keys(M.TYPES).map(function (k) { return '<option value="' + k + '"' + (k === g.type ? ' selected' : '') + '>' + M.TYPES[k].name + '</option>'; }).join('') + '</select>' +
        '<label class="sw" title="Включить / выключить группу — чтобы увидеть вклад каждой"><input type="checkbox" data-f="on"' + (g.on !== false ? ' checked' : '') + '><span></span></label>' +
        '<button type="button" class="x" data-del title="Убрать">×</button></div>' +
        prodHTML(g) + groupFields(g, wall) +
        '<div class="hint note" data-note' + (g.note ? '' : ' hidden') + '>' + esc(g.note || '') + '</div>' +
        '<div class="hint" data-info></div></div>';
    }).join('') || '<div class="hint">Добавьте светильник.</div>';
    updateGroupInfo();
  }
  // На виду — количество и лампы; единицы, источник света, свес и угол луча — под «Ещё». Раскрытое остаётся раскрытым
  var det = {};
  function groupFields(g, wall) {
    var auto = g.prod && !g.prod.man, f = function (l, k, a) { return '<div><label>' + l + '</label><input data-f="' + k + '" type="number" value="' + g[k] + '" ' + a + '></div>'; };
    var sel = function (l, k, o) { return '<div><label>' + l + '</label><select data-f="' + k + '">' + o + '</select></div>'; };
    var more = (auto ? '' : '<div class="row">' + sel('Мощность в', 'mode', '<option value="w"' + (g.mode === 'w' ? ' selected' : '') + '>ваттах</option><option value="lm"' + (g.mode === 'lm' ? ' selected' : '') + '>люменах (точнее)</option>') +
        sel('Источник света', 'eff', LAMPS.map(function (l, k) { return '<option value="' + k + '"' + (k === (g.eff || 0) ? ' selected' : '') + '>' + l[0] + '</option>'; }).join('')) + '</div>') +
      '<div class="row">' + (wall ? f('Высота от пола, м', 'mountH', 'min="0.5" step="0.05"') : f('Свес от потолка, м', 'drop', 'min="0" step="0.05"')) +
      (g.type === 'spot' ? f('Угол луча, °', 'beam', 'min="8" max="150" step="1"') : '<div></div>') + '</div>' +
      (!auto && (g.type === 'pendant' || wall) ? '<div class="hint">В карточке часто указана <b>максимальная</b> мощность патрона («5×40 Вт E14») — это не мощность лампы.</div>' : '');
    return '<div class="row g2"><div><label>Сколько шт.</label><div class="step"><button type="button" data-step="-1" aria-label="Меньше">−</button><input data-f="count" type="number" min="0" max="60" step="1" inputmode="numeric" value="' + g.count + '"><button type="button" data-step="1" aria-label="Больше">+</button></div></div>' +
      (!auto || g.lamp ? f('Ламп в одном', 'lamps', 'min="1" max="60" step="1"') : '<div></div>') +
      (auto ? '<div></div>' : g.mode === 'w' ? f('Вт на лампу', 'watts', 'min="0" step="0.5"') : f('лм на лампу', 'lm', 'min="0" step="10"')) + '</div>' +
      '<details class="more" data-more="' + g.id + '"' + (det[g.id] ? ' open' : '') + '><summary>Ещё: ' + (auto ? '' : 'люмены, ') + (wall ? 'высота' : 'свес') + (g.type === 'spot' ? ', угол луча' : '') + '</summary>' + more + '</details>';
  }
  function updateGroupInfo() {
    st.groups.forEach(function (g) {
      var el = root.querySelector('.grp[data-g="' + g.id + '"] [data-info]');
      if (el) el.textContent = 'Один светильник: ' + fmt(lumFlux(g)) + ' лм, ' + fmt(lumWatts(g), 1) + ' Вт';
    });
  }

  // ---------- Товары из каталога сайта ----------
  // Группа спотов может быть конкретным товаром: g.prod — корпус или LED-светильник, g.lamp — лампа к нему (если
  // нужна). Поток, мощность и угол берутся из них; что именно взять, решает посетитель
  function dropProd(g) { delete g.prod; delete g.lamp; delete g.pw; }
  function som(v) { return fmt(v) + ' сом'; }
  function thumb(x) { return x.i ? '<img src="' + esc(x.i) + '" alt="" loading="lazy">' : '<i></i>'; }
  var KINDN = { spot: 'Споты и софиты', pendant: 'Люстры и подвесы', ceiling: 'Потолочные светильники', wall: 'Бра' };
  function prodHTML(g) {
    if (!g.prod) return '<button type="button" class="btn small ghost pr-pick" data-pick>Выбрать из каталога Moonlight</button>';
    var P = g.prod, line = function (x, k) { return '<div class="pr-line">' + thumb(x) + '<div><b>' + esc(x.n) + '</b><span>' + k + '</span>' + (x.u ? ' <a href="' + esc(x.u) + '" target="_blank" rel="noopener">на сайте ↗</a>' : '') + '</div></div>'; };
    var warn = P.gone || (g.lamp && g.lamp.gone) ? 'Этого товара сейчас нет в каталоге — выберите замену.' : P.man ? (P.k ? 'Ламп ' + P.k + ' с указанным потоком в каталоге нет — впишите' : 'Мощность в карточке товара не указана — впишите') + ' мощность ниже, по ней посчитаем свет.'
      : P.nl === false ? 'Сколько ламп в светильнике, в карточке не указано — проверьте поле «Ламп в одном».' : '';
    return '<div class="pr-card">' + line(P, som(P.p) + (g.lamp || P.man ? '' : P.lm ? ' · ' + fmt(P.lm) + ' лм' : ' · свет примерный, по мощности')) +
      (g.lamp ? line(g.lamp, som(g.lamp.p) + ' · ' + fmt(g.lamp.lm) + ' лм · ' + fmt(g.lamp.w, 1) + ' Вт') : '') +
      (P.tr ? '<div class="hint">Трековый: шинопровод и подвод питания добавьте отдельно.</div>' : '') + (warn ? '<div class="hint note">' + warn + '</div>' : '') +
      '<div class="pr-act">' + (g.lamp ? '<button type="button" class="btn small ghost" data-pick="lamp">Другая лампа</button>' : '') + '<button type="button" class="btn small ghost" data-pick>Заменить</button><button type="button" class="btn small ghost" data-unpick>Убрать</button></div></div>';
  }
  function setProd(g, x, lamp) {
    var one = function (q) { return { id: q.id, n: q.n, p: q.p, i: q.i, s: q.s, u: q.u, lm: q.lm }; };
    dropProd(g); g.prod = one(x); g.lamps = x.lamps; g.prod.nl = x.nl; if (x.kind === 'tr') g.prod.tr = 1;
    if (lamp) { g.prod.k = x.sock; g.lamp = one(lamp); g.lamp.w = lamp.w; g.mode = 'lm'; g.lm = lamp.lm; g.pw = lamp.w; g.eff = 0; if (g.type === 'spot') g.beam = x.beam || lamp.beam; return; }
    if (g.type === 'spot' && x.beam) g.beam = x.beam;
    if (x.sock || !(x.w || x.lm)) { g.prod.man = 1; g.prod.k = x.sock; if (g.mode === 'lm') { g.mode = 'w'; g.watts = DEF[g.type].watts; } g.eff = x.sock ? 0 : 1; return; } // мощность впишет посетитель
    g.eff = 1; g.pw = x.w || 0;
    if (x.lm) { g.mode = 'lm'; g.lm = x.lm; if (!x.w) g.pw = 0; } else { g.mode = 'w'; g.watts = x.w; }
  }
  function shopLoad(type) { return (window.MLPShop ? Promise.resolve() : loadScript(BASE + 'shopcat.js' + VER)).then(function () { return window.MLPShop.load(type); }); }
  // Расчёт открыт из сохранения или по ссылке: цены и данные товаров берём свежие, снятые с продажи помечаем
  function refreshProds() {
    var types = {}; rooms.forEach(function (r) { r.groups.forEach(function (g) { if (g.prod) types[g.type] = 1; }); });
    Object.keys(types).forEach(function (t) {
      shopLoad(t).then(function (D) {
        var by = {}; D.fix.concat(D.lamps).forEach(function (x) { by[x.id] = x; });
        rooms.forEach(function (r) { r.groups.forEach(function (g) {
          if (!g.prod || g.type !== t) return;
          [g.prod, g.lamp].forEach(function (q) { if (!q) return; var x = by[q.id]; if (!x) { q.gone = 1; return; } delete q.gone; ['n', 'p', 'i', 's', 'u'].forEach(function (k) { q[k] = x[k]; }); });
          if (g.lamp && by[g.lamp.id]) { var l = by[g.lamp.id]; g.lamp.lm = g.lm = l.lm; g.lamp.w = g.pw = l.w; }
        }); });
        if (!all) renderGroups(); update();
      }, function () {});
    });
  }
  var pk = null; // открытое окно выбора: { g, D, x — выбранный светильник, kind, col, q, every }
  function openPick(g, lampOnly) {
    closePick();
    pk = { g: g, kind: '', col: '', q: '', every: false, back: document.activeElement };
    var o = document.createElement('div'); o.className = 'pk'; o.innerHTML = '<div class="pk-box" role="dialog" aria-modal="true" aria-label="Выбор из каталога"><div class="pk-h"><b></b><button type="button" class="x" data-pkx aria-label="Закрыть">×</button></div><div class="pk-f"></div><div class="pk-l"><div class="hint">Загружаем каталог…</div></div></div>';
    root.appendChild(o); pk.el = o; document.body.style.overflow = 'hidden'; pickHead(); o.querySelector('[data-pkx]').focus();
    var me = pk;
    shopLoad(g.type).then(function (D) {
      if (pk !== me) return; pk.D = D;
      if (lampOnly && g.prod) { pk.x = D.fix.filter(function (x) { return x.id === g.prod.id; })[0] || null; if (pk.x) pk.lamps = g.lamps; }
      pickHead(); pickFilters(); pickList();
    }, function () { if (pk === me) o.querySelector('.pk-l').innerHTML = '<div class="hint">Каталог не загрузился. Проверьте интернет и откройте окно ещё раз.</div>'; });
  }
  function closePick() { if (!pk) return; pk.el.remove(); document.body.style.overflow = ''; var b = pk.back; pk = null; if (b && b.isConnected) b.focus({ preventScroll: true }); }
  function pickHead() { pk.el.querySelector('.pk-h b').textContent = pk.x ? 'Лампа ' + pk.x.sock + (pk.x.lamps > 1 ? ', ' + pk.x.lamps + ' шт. в светильник' : '') : KINDN[pk.g.type]; }
  function pickFilters() {
    var chip = function (k, v, t) { return '<button type="button" data-pf="' + k + ':' + v + '"' + (pk[k] === v ? ' class="on"' : '') + '>' + t + '</button>'; }, h;
    if (pk.x) h = '<button type="button" data-pkback>← Назад</button><span class="pk-sel">' + esc(pk.x.n) + '</span>';
    else h = (pk.D.kinds.length > 1 ? chip('kind', '', 'Все') + pk.D.kinds.map(function (k) { return chip('kind', k[0], k[1]); }).join('') + '<i></i>' : '') +
      [['w', 'Белые'], ['b', 'Чёрные'], ['g', 'Золото, латунь']].map(function (c) { return chip('col', c[0], c[1]); }).join('') +
      '<input type="search" data-pq placeholder="Название или артикул" value="' + esc(pk.q) + '">';
    if (rooms.length > 1) h += '<label><input type="checkbox" data-pevery' + (pk.every ? ' checked' : '') + '> Поставить во всех комнатах, где есть ' + { spot: 'споты', pendant: 'люстры', ceiling: 'плафоны', wall: 'бра' }[pk.g.type] + '</label>';
    pk.el.querySelector('.pk-f').innerHTML = h;
  }
  function pickList() {
    var box = pk.el.querySelector('.pk-l'), h;
    if (!pk.x) {
      var q = pk.q.trim().toLowerCase(), L = pk.D.fix.filter(function (x) { return (!pk.kind || x.kind === pk.kind) && (!pk.col || x.col.indexOf(pk.col) >= 0) && (!q || (x.n + ' ' + x.s).toLowerCase().indexOf(q) >= 0); });
      h = L.map(function (x) {
        return '<button type="button" class="pk-i" data-pid="' + x.id + '">' + thumb(x) + '<span class="pk-n">' + esc(x.n) + '</span><span class="pk-s">' +
          (x.sock ? (x.lamps > 1 ? 'лампы ' : 'лампа ') + x.sock + (x.lamps > 1 ? ' × ' + x.lamps : '') + ' отдельно' : x.lm ? 'LED ' + fmt(x.lm) + ' лм' : x.w ? 'LED ' + fmt(x.w, 1) + ' Вт' : 'LED, мощность не указана') + '</span><b>' + som(x.p) + '</b></button>';
      }).join('') || '<div class="hint">Ничего не нашлось — измените фильтр.</div>';
    } else {
      // для каждой лампы — что получится в этой комнате при нынешнем количестве
      h = pk.D.lamps.filter(function (l) { return l.sock === pk.x.sock; }).map(function (l) {
        var lx = pickLux(pk.x, l), ok = lx >= st.E * 0.9;
        return '<button type="button" class="pk-i" data-plid="' + l.id + '">' + thumb(l) + '<span class="pk-n">' + esc(l.n) + '</span><span class="pk-s">' + fmt(l.lm) + ' лм · ' + fmt(l.w, 1) + ' Вт' + (l.k ? ' · ' + esc(l.k) : '') + '</span>' +
          '<span class="pk-e' + (ok ? ' ok' : '') + '">в комнате ' + fmt(lx) + ' лк, норма ' + fmt(st.E) + '</span><b>' + som(l.p) + '</b></button>';
      }).join('') || '<div class="hint">Ламп с этим цоколем сейчас нет в каталоге.</div>';
    }
    box.innerHTML = h; box.scrollTop = 0;
  }
  function pickLux(x, lamp) {
    var g = pk.g, t = {}; for (var k in g) t[k] = g[k]; setProd(t, x, lamp); if (pk.lamps) t.lamps = pk.lamps;
    var L = lumsAll().filter(function (l) { return l.g !== g; }).concat(g.pos.map(function (p) { return { x: p[0], y: p[1], z: lumZ(t), flux: lumFlux(t), type: t.type, beam: t.beam, g: t }; }));
    return M.compute({ poly: makePoly(), H: st.H, wp: st.wp, refl: REFL[st.refl][1], kz: KZ[st.kz][1] }, L, { fast: true }).avg;
  }
  function pickDone(lamp) {
    var x = pk.x, g = pk.g, every = pk.every, n = pk.lamps; closePick();
    (every ? [].concat.apply([], rooms.map(function (r) { return r.groups.filter(function (q) { return q.type === g.type; }); })) : [g]).forEach(function (q) { setProd(q, x, lamp); if (n) q.lamps = n; });
    renderGroups(); update(); renderTabs();
  }
  function pickClick(t) {
    if (t === pk.el || t.closest('[data-pkx]')) { closePick(); return; }
    var f = t.closest('[data-pf]'); if (f) { var v = f.dataset.pf.split(':'); pk[v[0]] = v[0] === 'col' && pk.col === v[1] ? '' : v[1]; pickFilters(); pickList(); return; }
    if (t.closest('[data-pkback]')) { pk.x = null; pk.lamps = 0; pickHead(); pickFilters(); pickList(); return; }
    var a = t.closest('[data-pid]'), b = t.closest('[data-plid]');
    if (a) { pk.x = pk.D.fix.filter(function (x) { return x.id === a.dataset.pid; })[0]; if (!pk.x.sock || !pk.D.lamps.some(function (l) { return l.sock === pk.x.sock; })) { pickDone(null); return; } pickHead(); pickFilters(); pickList(); }
    else if (b) pickDone(pk.D.lamps.filter(function (x) { return x.id === b.dataset.plid; })[0]);
  }
  // Список покупок по всей квартире: корпуса и лампы, одинаковые складываются
  function buyList() {
    var by = {}, out = [];
    var add = function (x, n) { if (!n || x.gone) return; if (!by[x.id]) out.push(by[x.id] = { x: x, n: 0 }); by[x.id].n += n; };
    rooms.forEach(function (r) { r.groups.forEach(function (g) { if (!g.prod) return; add(g.prod, g.pos.length); if (g.lamp) add(g.lamp, g.pos.length * g.lamps); }); });
    return out;
  }
  function buySum(L) { return L.reduce(function (s, q) { return s + q.n * q.x.p; }, 0); }
  // сколько этого товара уже в корзине сайта: добавляем только недостающее, повторное нажатие не удваивает заказ
  function inCart(x) { return ((window.tcart && window.tcart.products) || []).reduce(function (s, p) { return s + (p && !p.deleted && String(p.uid) === x.id ? +p.quantity || 0 : 0); }, 0); }
  function buyLack(L) { return L.filter(function (q) { return inCart(q.x) < q.n; }); }
  function renderBuy() {
    var box = $('mlp-buy'), L = buyList(); box.hidden = !L.length; if (!L.length) return;
    var cart = typeof window.tcart__addProduct === 'function', done = cart && !buyLack(L).length, over = cart && L.some(function (q) { return inCart(q.x) > q.n; });
    box.innerHTML = '<h3>Из каталога' + (rooms.length > 1 ? ' — вся квартира' : '') + '</h3><table class="apt"><tbody>' + L.map(function (q) {
      return '<tr><td>' + esc(q.x.n) + '</td><td>' + q.n + ' шт.</td><td>' + som(q.n * q.x.p) + '</td></tr>';
    }).join('') + '</tbody><tfoot><tr><td>Итого</td><td></td><td>' + som(buySum(L)) + '</td></tr></tfoot></table>' +
      '<div class="acts">' + (cart ? (done ? '<button type="button" class="btn" data-cartopen>Открыть корзину</button><span class="hint">' + (over ? 'В корзине больше, чем в расчёте, — проверьте количество' : 'Всё из списка в корзине') + '</span>' : '<button type="button" class="btn" data-cartadd>Добавить всё в корзину</button>')
        : '<a class="btn wa" target="_blank" rel="noopener" href="https://wa.me/' + WA + '?text=' + encodeURIComponent('Здравствуйте! Список из планировщика освещения:\n' + buyText(L)) + '">Отправить список в WhatsApp</a>') + '</div>' +
      '<div class="hint">Наличие подтвердит консультант.</div>';
  }
  function buyText(L) { return L.map(function (q) { return '• ' + q.x.n + ' — ' + q.n + ' шт.'; }).join('\n') + '\nИтого ' + som(buySum(L)); }
  function addCart() {
    buyLack(buyList()).forEach(function (q) { window.tcart__addProduct({ name: q.x.n, price: q.x.p, img: q.x.i, sku: q.x.s, quantity: q.n - inCart(q.x), uid: q.x.id }); });
    renderBuy();
  }

  // ---------- Расчёт и сводка ----------
  function lumsAll(withOff) {
    var out = [];
    st.groups.forEach(function (g) {
      if (g.on === false && !withOff) return;
      g.pos.forEach(function (p) { out.push({ x: p[0], y: p[1], z: lumZ(g), flux: lumFlux(g), type: g.type, beam: g.beam, g: g, off: g.on === false }); });
    });
    return out;
  }
  // Расчёт текущей комнаты st: освещённость, мощность, деньги и то, что не попало в расчёт
  function calc(fast) {
    var poly = makePoly(), r = M.compute({ poly: poly, H: st.H, wp: st.wp, refl: REFL[st.refl][1], kz: KZ[st.kz][1] }, lumsAll(), { fast: !!fast });
    var warn = [], W = 0;
    if (st.H <= st.wp + 0.1) warn.push('Высота потолка меньше рабочей поверхности — проверьте размеры.');
    st.groups.forEach(function (g) {
      var inRoom = g.pos.filter(function (p) { return M.inside(p[0], p[1], poly); }).length, out = g.pos.length - inRoom;
      if (out) warn.push(out + ' ' + plural(out, 'светильник', 'светильника', 'светильников') + ' группы ' + letterOf(g) + ' за пределами комнаты (красные) — не учтены.');
      if (lumZ(g) <= st.wp + 0.05) { warn.push('Группа ' + letterOf(g) + ' висит ниже рабочей поверхности (уменьшите свес) — не учтена.'); return; }
      if (M.TYPES[g.type].mount === 'wall' && g.mountH > st.H - 0.05) warn.push('Бра группы ' + letterOf(g) + ' выше потолка — посчитаны под потолком.');
      if (g.on !== false) W += inRoom * lumWatts(g);
    });
    r.W = W; r.kwh = W / 1000 * st.hours * 365; r.cost = r.kwh * st.tariff; r.warn = warn;
    r.offG = st.groups.filter(function (g) { return g.on === false && g.pos.length; }).map(letterOf);
    return r;
  }
  function verdictOf(r) {
    var cls, txt;
    if (!r.active) { cls = 'bad'; txt = 'Добавьте светильники — сейчас в комнате нет света.'; }
    else if (r.avg < st.E * 0.9) { cls = 'bad'; txt = 'Темновато: не хватает примерно ' + fmt((1 - r.avg / st.E) * 100) + ' % света. Добавьте светильник или выберите мощнее.'; }
    else if (r.u0 < 0.4) { cls = 'warn'; txt = 'Света в среднем хватает, но есть тёмные зоны (равномерность ' + fmt(r.u0, 2) + '). Добавьте светильник туда, где карта синяя, или раздвиньте их.'; }
    else if (r.avg > st.E * 1.8) { cls = 'warn'; txt = 'Света с большим запасом — можно взять модели слабее или поставить меньше светильников.'; }
    else { cls = 'good'; txt = 'Норма выполнена: света достаточно и он распределён ровно.'; }
    var base = cls;
    if (r.warn.length) { txt = r.warn.join(' ') + ' ' + txt; if (cls === 'good') cls = 'warn'; }
    if (r.offG.length) txt = 'Выключено: ' + r.offG.join(', ') + ' — показан свет только включённых групп. ' + txt;
    return { cls: cls, txt: txt, base: base };
  }
  // Расчёт любой комнаты квартиры — с кэшем, пока комната не менялась
  function roomKey(r) { return JSON.stringify(r, function (k, v) { return k === 'bg' || k.charAt(0) === '_' ? undefined : v; }); }
  function withRoom(r, fn) { var s = st, rs = res; st = r; try { return fn(); } finally { st = s; res = rs; } }
  function roomRes(r) {
    var k = roomKey(r); if (r._key === k && r._res) return r._res;
    return withRoom(r, function () { var x = calc(false); r._key = k; r._res = x; return x; });
  }
  function update(fast) {
    if (all && !tr) { aptView(); return; }
    res = calc(fast); if (!fast) posBar();
    if (!fast) { st._key = roomKey(st); st._res = res; }
    if ($('mlp-area')) $('mlp-area').textContent = fmt(res.area, 1) + ' м²';
    $('mlp-bgrow').hidden = !(st.bg && st.shape === 'custom');
    symBanner();
    $('mlp-sum').innerHTML =
      '<div><b>' + fmt(res.avg) + ' лк</b><span>средняя (норма ' + fmt(st.E) + ')</span></div>' +
      '<div><b>' + fmt(res.min) + ' лк</b><span>минимум · равномерность ' + fmt(res.u0, 2) + '</span></div>' +
      '<div><b>' + fmt(res.W) + ' Вт</b><span>' + fmt(res.area ? res.W / res.area : 0, 1) + ' Вт/м² · ' + fmt(res.area, 1) + ' м²</span></div>' +
      '<div><b>' + fmt(res.cost) + ' сом</b><span>в год · ' + fmt(res.kwh) + ' кВт·ч</span></div>';
    var vd = verdictOf(res), v = $('mlp-verdict');
    v.className = 'verdict ' + vd.cls; v.textContent = vd.txt;
    var ck = $('mlp-chk'); ck.hidden = !st.chk; if (st.chk) ck.innerHTML = '<span>' + esc(st.chk) + '</span><button type="button" class="btn small ghost" data-chkok>Всё верно</button>';
    dock(vd.cls, '<b>' + fmt(res.avg) + ' лк</b> ' + { good: 'норма ' + fmt(st.E), bad: 'мало, нужно ' + fmt(st.E), warn: res.avg > st.E * 1.8 ? 'с запасом' : 'есть замечания' }[vd.base === 'bad' ? 'bad' : vd.cls]);
    $('mlp-wa').href = 'https://wa.me/' + WA + '?text=' + encodeURIComponent(waText());
    legend(); draw(); if (!fast) { renderBuy(); askUpd(); }
    if (!fast) renderTips();
    if (view3d && !fast) refresh3d();
    if (!fast) { renderTabs(); clearTimeout(recT); recT = setTimeout(recommend, 350); clearTimeout(hT); hT = setTimeout(histRec, 300); }
  }

  // ---------- Квартира: вкладки комнат, общий план, сводка ----------
  function roomName(r) {
    var base = ROOMS[r.room][1] || r.room !== ROOMS.length - 1 ? ROOMS[r.room][0] : 'Помещение';
    var same = rooms.filter(function (o) { return o.room === r.room; });
    return same.length > 1 ? base + ' ' + (same.indexOf(r) + 1) : base;
  }
  function markOf(r) { var x = roomRes(r); return withRoom(r, function () { return verdictOf(x).cls; }); }
  function renderTabs() {
    var box = $('mlp-rtabs'), h = '';
    if (rooms.length > 1) h += '<button type="button" data-rt="all"' + (all ? ' class="on"' : '') + '>Вся квартира</button>';
    rooms.forEach(function (r, i) {
      var on = !all && r === st;
      h += '<button type="button" data-rt="' + i + '"' + (on ? ' class="on"' : '') + '><span class="mk ' + markOf(r) + '"></span>' + esc(roomName(r)) +
        (on && rooms.length > 1 ? '<span class="rx" data-rdel title="Удалить комнату">×</span>' : '') + '</button>';
    });
    h += '<button type="button" class="add" data-rt="add">+ Добавить комнату</button>';
    var pi = planImg(), fromProj = rooms.some(function (r) { return r.groups.some(function (g) { return g.fixed; }); });
    // план — лист освещения, а в комнатах ещё типовая расстановка: подсказываем взять светильники с листа
    var hot = pi && pi._pdf && pi._pdf.lit && !fromProj;
    if (pi) h += '<button type="button" class="add' + (hot ? ' hot' : '') + '" data-rt="fix">Светильники из проекта</button>';
    if (hot) h += '<div class="rthint">На плане нарисованы светильники проекта, а в комнатах сейчас типовая расстановка. Нажмите «Светильники из проекта» — поставим их как в проекте.</div>';
    box.innerHTML = h;
  }
  // Новая комната: общие параметры квартиры — как у текущей, тип — первый ещё не занятый
  function newRoom() {
    var used = rooms.map(function (r) { return r.room; }), t = 0;
    while (t < 7 && used.indexOf(t) >= 0) t++;
    return { shape: 'rect', a: 4, b: 3, ca: 2, cb: 1.5, poly: null, H: st.H, wp: st.wp, room: t, E: ROOMS[t][1] || st.E,
      refl: st.refl, kz: st.kz, hours: st.hours, tariff: st.tariff, iso: st.iso, groups: [], gid: 0 };
  }
  // Стартовый свет новой комнаты: люстра по центру (в санузле, коридоре, гардеробной — без неё) и наименьшая
  // симметричная схема спотов, при которой выполнена норма; хватает одной люстры — спотов нет
  function starterLights() {
    st.groups = []; st.gid = 0;
    if ((ROOMS[st.room][1] || st.E) > 75) addGroup('pendant');
    addGroup('spot');
    var g = st.groups[st.groups.length - 1], poly = makePoly(), room = { poly: poly, H: st.H, wp: st.wp, refl: REFL[st.refl][1], kz: KZ[st.kz][1] };
    // светло везде (даже минимум ≥ 60 % нормы) — равномерность не важна, иначе в маленькой комнате споты множатся
    function ok(r) { return r.avg >= st.E && (r.u0 >= 0.4 || r.min >= 0.6 * st.E); }
    var sym = ((M.symOptions(poly, mainFixed()) || []).filter(function (o) { return o.neat; })).slice(0, 14);
    if (!sym.length) for (var n = 1; n <= 20; n++) sym.push({ n: n, pts: M.layout(poly, n, 'ceiling', { fixed: mainFixed(), exact: true }) }); // стены не под прямым углом
    var cands = [{ n: 0, pts: [] }].concat(sym);
    if (st.groups.length === 1) cands.shift(); // без люстры хотя бы один спот
    var pick = null;
    for (var i = 0; i < cands.length && !pick; i++) {
      g.count = cands[i].n; g.pos = cands[i].pts;
      if (ok(M.compute(room, lumsAll(), { fast: true })) && ok(M.compute(room, lumsAll()))) pick = cands[i];
    }
    if (!pick && cands.length) pick = cands[cands.length - 1];
    if (pick && !pick.n && st.groups.length > 1) st.groups.pop();
    else { g.count = pick ? pick.n : 4; relayoutSpots(); }
  }
  function syncSide() {
    root.querySelectorAll('.side [data-k]').forEach(function (el) { el.value = st[el.dataset.k]; });
    $('mlp-iso').checked = st.iso; $('mlp-bgshow').checked = !st.bg || st.bg.show !== false;
  }
  function sideMode() {
    $('mlp-c-apt').hidden = !all; $('mlp-c-room').hidden = $('mlp-c-lum').hidden = $('mlp-c-furn').hidden = $('mlp-c-el').hidden = all; if (all || tr) { fsel = null; $('mlp-adv').hidden = true; }
    root.querySelector('.views').hidden = all || !!tr; $('mlp-tools2d').hidden = !!tr || view3d; $('mlp-auto').hidden = $('mlp-iso').parentNode.hidden = all; if (all) $('mlp-bgrow').hidden = true; $('mlp-hint2d').hidden = all || !!tr || view3d;
    $('mlp-ask').hidden = !ask || all || !!tr; if (all || tr) { sel = null; posBar(); }
    if (all) { $('mlp-rec').hidden = true; $('mlp-symrec').hidden = true; }
  }
  function openRoom(r) {
    if (tr) return;
    clearTimeout(recT); st = r; all = false; sel = null; fsel = null;
    syncSide(); sideMode(); renderDims(); renderGroups(); update();
  }
  function openAll() {
    if (tr || rooms.length < 2) return;
    if (view3d) setView('plan');
    clearTimeout(recT); all = true; sideMode(); update();
  }
  function addRoom() {
    if (tr) return;
    var img = planImg();
    if (img) { startTrace(img, { add: true }); return; }
    var r = newRoom(); rooms.push(r); st = r; all = false;
    r.poly = makePoly(); starterLights();
    syncSide(); sideMode(); renderDims(); renderGroups(); update();
  }
  function delRoom() {
    if (rooms.length < 2) return;
    var i = rooms.indexOf(st); rooms.splice(i, 1);
    openRoom(rooms[Math.max(0, i - 1)]);
  }
  // Основной план квартиры — картинка, по которой обведено больше всего комнат
  function planImg() {
    var best = null, bn = 0;
    rooms.forEach(function (r) { if (!r.bg) return; var n = rooms.filter(function (o) { return o.bg && o.bg.img === r.bg.img; }).length; if (n > bn) { bn = n; best = r.bg.img; } });
    return best;
  }
  // Метры комнаты → пиксели картинки плана (обратное к finishTrace): p0 + поворот(ax) · (м + sh) / mpp
  function bgMatrix(r) { var B = r.bg; return new DOMMatrix().translate(B.p0[0], B.p0[1]).rotate(B.ax * 180 / Math.PI).scale(1 / B.mpp).translate(B.sh[0], B.sh[1]); }
  function polyOf(r) { return withRoom(r, makePoly); }
  // Где каждая комната на общем плане: обведённые по основной картинке — на своих местах, остальные — рядом в ряд
  function placeRooms() {
    var img = planImg(), out = [], x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9, mpp0 = 0.01;
    function ext(m, poly) { poly.forEach(function (p) { var q = m.transformPoint(new DOMPoint(p[0], p[1])); x0 = Math.min(x0, q.x); y0 = Math.min(y0, q.y); x1 = Math.max(x1, q.x); y1 = Math.max(y1, q.y); }); }
    rooms.forEach(function (r) { if (img && r.bg && r.bg.img === img) { var m = bgMatrix(r), poly = polyOf(r); mpp0 = r.bg.mpp; ext(m, poly); out.push({ r: r, m: m, poly: poly }); } });
    var placed = out.length, cx = placed ? x0 : 0, cy = placed ? y1 + 0.6 / mpp0 : 0, rowH = 0;
    rooms.forEach(function (r) {
      if (img && r.bg && r.bg.img === img) return;
      var poly = polyOf(r), bb = M.bbox(poly), m = new DOMMatrix().translate(cx, cy).scale(1 / mpp0).translate(-bb.x0, -bb.y0);
      ext(m, poly); out.push({ r: r, m: m, poly: poly }); cx += (bb.w + 0.6) / mpp0; rowH = Math.max(rowH, bb.h);
    });
    out.sort(function (a, b) { return rooms.indexOf(a.r) - rooms.indexOf(b.r); });
    return { list: out, img: img, bb: { x0: x0, y0: y0, x1: x1, y1: y1 } };
  }
  var allHit = [], allHov = null;
  function drawAll(clean) {
    var P = placeRooms(), bb = P.bb, dpr = window.devicePixelRatio || 1, cw = cv.clientWidth || 600, pad = 24;
    var w = Math.max(1, bb.x1 - bb.x0), h = Math.max(1, bb.y1 - bb.y0), maxH = Math.min(680, (window.innerHeight || 800) * 0.75);
    var sc = Math.min((cw - 2 * pad) / w, (maxH - 2 * pad) / h), ch = Math.round(h * sc + 2 * pad);
    cv.style.height = ch + 'px'; cv.width = Math.round(cw * dpr); cv.height = Math.round(ch * dpr);
    var W = new DOMMatrix().scale(dpr).translate((cw - w * sc) / 2, pad).scale(sc).translate(-bb.x0, -bb.y0);
    ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, cv.width, cv.height);
    if (P.img) { ctx.setTransform(W); ctx.globalAlpha = 0.45; ctx.drawImage(P.img, 0, 0); ctx.globalAlpha = 1; }
    allHit = [];
    P.list.forEach(function (it) {
      var r = it.r, x = roomRes(r), g = x.grid, F = W.multiply(it.m), poly = it.poly;
      allHit.push({ r: r, inv: F.inverse(), poly: poly });
      // карта — в долях нормы комнаты: середина шкалы = норма
      var off = document.createElement('canvas'); off.width = g.nx; off.height = g.ny;
      var oc = off.getContext('2d'), im = oc.createImageData(g.nx, g.ny), m = Math.max(r.E * 2, 50);
      for (var k = 0; k < g.E.length; k++) { var c = colorAt(g.E[k] / m), o = k * 4; im.data[o] = c[0]; im.data[o + 1] = c[1]; im.data[o + 2] = c[2]; im.data[o + 3] = g.mask[k] ? 255 : 0; }
      oc.putImageData(im, 0, 0);
      ctx.save(); ctx.setTransform(F);
      ctx.beginPath(); poly.forEach(function (p, i) { i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]); }); ctx.closePath(); ctx.clip();
      ctx.fillStyle = '#222'; ctx.fill(); ctx.imageSmoothingEnabled = true;
      ctx.drawImage(off, g.x0, g.y0, g.nx * g.sx, g.ny * g.sy); ctx.restore();
      // стены, светильники, подпись — в экранных координатах
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      var S = function (p) { var q = F.transformPoint(new DOMPoint(p[0], p[1])); return [q.x, q.y]; };
      ctx.beginPath(); poly.forEach(function (p, i) { var q = S(p); i ? ctx.lineTo(q[0], q[1]) : ctx.moveTo(q[0], q[1]); }); ctx.closePath();
      ctx.strokeStyle = allHov === r ? '#1565c0' : '#000'; ctx.lineWidth = (allHov === r ? 4 : 2.5) * dpr; ctx.stroke();
      withRoom(r, function () {
        ctx.lineWidth = 1.2 * dpr; ctx.strokeStyle = 'rgba(255,255,255,.75)';
        (st.furn || []).forEach(function (f) { ctx.beginPath(); M.furnCorners(f).forEach(function (p, i) { var q = S(p); i ? ctx.lineTo(q[0], q[1]) : ctx.moveTo(q[0], q[1]); }); ctx.closePath(); ctx.stroke(); });
        st.groups.forEach(function (gr) {
          if (gr.on === false) return; var col = colorOf(gr);
          gr.pos.forEach(function (p) { if (!M.inside(p[0], p[1], poly)) return; var q = S(p); ctx.beginPath(); ctx.arc(q[0], q[1], 4 * dpr, 0, 7); ctx.fillStyle = col; ctx.fill(); ctx.strokeStyle = '#fff'; ctx.lineWidth = 1.2 * dpr; ctx.stroke(); });
        });
      });
      var zs = M.zones(poly) || [], z = zs.slice().sort(function (a, b) { return (b.x1 - b.x0) * (b.y1 - b.y0) - (a.x1 - a.x0) * (a.y1 - a.y0); })[0], pb = M.bbox(poly);
      var c0 = S(z ? [(z.x0 + z.x1) / 2, (z.y0 + z.y1) / 2] : [(pb.x0 + pb.x1) / 2, (pb.y0 + pb.y1) / 2]), mk = markOf(r);
      var t1 = roomName(r), t2 = fmt(x.avg) + ' / ' + fmt(r.E) + ' лк';
      ctx.font = '600 ' + 12 * dpr + 'px Arial'; var tw = Math.max(ctx.measureText(t1).width, ctx.measureText(t2).width) + 26 * dpr, th = 36 * dpr;
      ctx.fillStyle = 'rgba(255,255,255,.92)'; ctx.fillRect(c0[0] - tw / 2, c0[1] - th / 2, tw, th);
      ctx.fillStyle = { good: '#2e7d32', warn: '#ef6c00', bad: '#c62828' }[mk]; ctx.beginPath(); ctx.arc(c0[0] - tw / 2 + 10 * dpr, c0[1] - 7 * dpr, 4 * dpr, 0, 7); ctx.fill();
      ctx.fillStyle = '#000'; ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
      ctx.fillText(t1, c0[0] - tw / 2 + 18 * dpr, c0[1] - 7 * dpr);
      ctx.font = 12 * dpr + 'px Arial'; ctx.fillStyle = '#444'; ctx.fillText(t2, c0[0] - tw / 2 + 18 * dpr, c0[1] + 8 * dpr);
    });
    view = null;
  }
  function allRoomAt(e) {
    var rc = cv.getBoundingClientRect(), dpr = window.devicePixelRatio || 1, pt = new DOMPoint((e.clientX - rc.left) * dpr, (e.clientY - rc.top) * dpr);
    for (var i = 0; i < allHit.length; i++) { var q = allHit[i].inv.transformPoint(pt); if (M.inside(q.x, q.y, allHit[i].poly)) return allHit[i].r; }
    return null;
  }
  // Сводка по квартире: плитки, вывод по комнатам, таблица слева
  function aptView() {
    var A = 0, W = 0, cost = 0, kwh = 0, ok = 0, bad = [], dark = false;
    var rows = rooms.map(function (r, i) {
      var x = roomRes(r), vd = withRoom(r, function () { return verdictOf(x); });
      A += x.area; W += x.W; cost += x.cost; kwh += x.kwh; if (vd.base === 'good') ok++; if (vd.base === 'bad') dark = true;
      if (vd.cls !== 'good') bad.push(roomName(r) + ': ' + (vd.base === 'bad' ? (x.active ? 'темновато, не хватает ~' + fmt((1 - x.avg / r.E) * 100) + ' % света' : 'нет светильников') : vd.base === 'warn' ? (x.avg > r.E * 1.8 ? 'света с большим запасом' : 'есть тёмные зоны') : 'проверьте предупреждения'));
      return '<tr data-ri="' + i + '"><td><span class="mk ' + vd.cls + '"></span> ' + esc(roomName(r)) + (r.chk ? ' <span title="' + esc(r.chk) + '" style="color:var(--wat)">проверьте план</span>' : '') + '</td><td>' + fmt(x.area, 1) + '</td><td>' + fmt(x.avg) + ' / ' + fmt(r.E) + '</td><td>' + fmt(x.W) + '</td></tr>';
    });
    $('mlp-apt').innerHTML = '<table class="apt"><thead><tr><th>Комната</th><th>м²</th><th>лк / норма</th><th>Вт</th></tr></thead><tbody>' + rows.join('') +
      '</tbody><tfoot><tr><td>Всего</td><td>' + fmt(A, 1) + '</td><td></td><td>' + fmt(W) + '</td></tr></tfoot></table>';
    $('mlp-sum').innerHTML =
      '<div><b>' + ok + ' из ' + rooms.length + '</b><span>комнат в норме</span></div>' +
      '<div><b>' + fmt(A, 1) + ' м²</b><span>' + rooms.length + ' ' + plural(rooms.length, 'комната', 'комнаты', 'комнат') + '</span></div>' +
      '<div><b>' + fmt(W) + ' Вт</b><span>все светильники</span></div>' +
      '<div><b>' + fmt(cost) + ' сом</b><span>в год · ' + fmt(kwh) + ' кВт·ч</span></div>';
    var v = $('mlp-verdict');
    v.className = 'verdict ' + (dark ? 'bad' : bad.length ? 'warn' : 'good');
    v.textContent = bad.length ? 'Обратите внимание — ' + bad.join('; ') + '. Нажмите на комнату, чтобы поправить.' : 'Во всех комнатах норма выполнена.';
    $('mlp-wa').href = 'https://wa.me/' + WA + '?text=' + encodeURIComponent(waText());
    $('mlp-rec').hidden = true; $('mlp-symrec').hidden = true; $('mlp-chk').hidden = true;
    if (!$('mlp-fixall').disabled) { $('mlp-fixall').hidden = !rooms.some(function (r) { return needFix(r) && !r.groups.some(function (g) { return g.fixed; }); }); $('mlp-fixmsg').hidden = true; }
    dock(v.className.split(' ')[1], '<b>' + ok + ' из ' + rooms.length + '</b> комнат в норме');
    renderTabs(); legend(); drawAll(); renderBuy();
    clearTimeout(hT); hT = setTimeout(histRec, 300);
  }

  // ---------- Отменить / Вернуть (Ctrl+Z, Ctrl+Y, Ctrl+Shift+Z) ----------
  // Снимок всего состояния после каждого пересчёта (с задержкой, чтобы набор числа был одним шагом).
  // Картинка плана в снимок не сериализуется — хранится ссылкой.
  // Квартира целиком: какая комната открыта — не изменение, но запоминается, чтобы после отмены показать её
  var hT = 0, hist = Hist(function () {
    return { key: JSON.stringify(rooms, function (k, v) { return k === 'img' || k.charAt(0) === '_' ? undefined : v; }),
      imgs: rooms.map(function (r) { return r.bg ? r.bg.img : null; }), a: all ? -1 : rooms.indexOf(st) };
  }, function (s) {
    // те же объекты комнат обновляем на месте — ссылки на них (MLPlanner.state) остаются живыми
    var old = rooms; rooms = JSON.parse(s.key).map(function (o, i) {
      if (o.bg) o.bg.img = s.imgs[i];
      var r = old[i]; if (!r) return o;
      Object.keys(r).forEach(function (k) { delete r[k]; }); for (var k in o) r[k] = o[k]; return r;
    });
    sel = null; all = s.a < 0 && rooms.length > 1; st = rooms[Math.max(0, Math.min(rooms.length - 1, s.a))];
    syncSide(); sideMode(); renderDims(); renderGroups(); update();
  });
  function histRec() { if (tr) return; hist.rec(); histUI(); if (hist.can()[0]) { if (fresh && !$('mlp-start').hidden && dump() !== first) started(); if (dump() !== first) canSave = canSave || ready; } save(); }
  var first = '', ready = false;
  function histUI() { var c = hist.can(); $('mlp-undo').disabled = !c[0]; $('mlp-redo').disabled = !c[1]; }
  function histGo(back) {
    if (tr) { back ? tr.h.undo() : tr.h.redo(); return; }
    clearTimeout(hT); histRec(); // незаписанное изменение — сначала в историю
    if (back ? hist.undo() : hist.redo()) { clearTimeout(hT); histUI(); save(); }
  }
  document.addEventListener('keydown', function (e) {
    if (!(e.ctrlKey || e.metaKey) || e.altKey) return;
    var z = e.code === 'KeyZ', y = e.code === 'KeyY'; if (!z && !y) return;
    var t = e.target; if (t && t !== document.body && !root.contains(t)) return; // чужие поля Тильды не трогаем
    if (!root.getClientRects().length) return;
    e.preventDefault(); histGo(z && !e.shiftKey);
  });

  // ---------- Сохранение в браузере и ссылка на расчёт ----------
  // Состояние — в localStorage после каждого изменения, картинки планов — в IndexedDB. Наружу ничего не отправляется.
  // Ссылка: комнаты и светильники сжаты прямо в адрес после «#», картинка плана в неё не входит
  var SK = 'mlplanner', canSave = false, fresh = true, sids = 0;
  function LS(k, v) { try { if (v === undefined) return localStorage.getItem(k); if (v === null) localStorage.removeItem(k); else localStorage.setItem(k, v); return true; } catch (e) { return null; } }
  function idb(fn) {
    return new Promise(function (ok, no) {
      var q = indexedDB.open('mlplanner', 1); q.onupgradeneeded = function () { q.result.createObjectStore('img'); }; q.onerror = function () { no(q.error); };
      q.onsuccess = function () { var d = q.result, t = d.transaction('img', 'readwrite'), out = fn(t.objectStore('img')); t.oncomplete = function () { d.close(); ok(out && out.result); }; t.onerror = t.onabort = function () { d.close(); no(t.error); }; };
    });
  }
  function dump() { return JSON.stringify(rooms, function (k, v) { return k === 'img' ? (v && v._sid) || undefined : k.charAt(0) === '_' ? undefined : v; }); }
  function save() {
    if (!canSave || tr) return;
    var keep = [], put = [];
    rooms.forEach(function (r) { var c = r.bg && r.bg.img; if (!c) return; if (!c._sid) { c._sid = 'p' + Date.now() + '_' + (++sids); put.push(c); } if (keep.indexOf(c._sid) < 0) keep.push(c._sid); });
    if (dump() === first) { LS(SK, null); return; }
    LS(SK, JSON.stringify({ v: 1, a: all ? -1 : rooms.indexOf(st), rooms: dump() }));
    put.forEach(function (c) { if (c.toBlob) c.toBlob(function (b) { if (b) idb(function (s) { s.put(b, c._sid); }).catch(function () {}); }, 'image/jpeg', 0.85); });
  }
  // Чужие данные (ссылка, старое сохранение) — только известные поля и разумные числа
  function tidy(list) {
    function n(v, a, b, d) { v = +v; return isFinite(v) ? Math.min(b, Math.max(a, v)) : d; }
    function s(v, m) { return typeof v === 'string' ? v.slice(0, m) : ''; }
    function pts(a, m) { return Array.isArray(a) ? a.slice(0, m).filter(function (p) { return Array.isArray(p) && isFinite(+p[0]) && isFinite(+p[1]); }).map(function (p) { return [n(p[0], -70, 70, 0), n(p[1], -70, 70, 0)]; }) : []; }
    function prod(q, lamp) {
      if (!q || !/^\d{1,20}$/.test(String(q.id))) return null;
      var o = { id: String(q.id), n: s(q.n, 200), p: n(q.p, 0, 1e7, 0), s: s(q.s, 60), i: /^https:\/\/[\w.-]+\.tildacdn\.\w+\//.test(q.i) ? s(q.i, 400) : '', u: /^https:\/\/moonlight-kg\.store\//.test(q.u) ? s(q.u, 400) : '', lm: n(q.lm, 0, 1e6, 0) };
      if (lamp) o.w = n(q.w, 0, 1e4, 0); else { o.nl = q.nl !== false; if (q.man) o.man = 1; if (q.tr) o.tr = 1; if (/^[A-Z0-9.]{2,6}$/.test(q.k)) o.k = q.k; }
      return o;
    }
    if (!Array.isArray(list)) return [];
    return list.slice(0, 40).map(function (r) {
      if (!r || typeof r !== 'object') return null;
      var o = { shape: ['rect', 'L', 'U', 'custom'].indexOf(r.shape) >= 0 ? r.shape : 'rect', a: n(r.a, 0.5, 60, 4), b: n(r.b, 0.5, 60, 3), ca: n(r.ca, 0.1, 60, 2), cb: n(r.cb, 0.1, 60, 1.5), poly: pts(r.poly, 200),
        H: n(r.H, 1.5, 30, 2.7), wp: n(r.wp, 0, 3, 0.8), room: Math.round(n(r.room, 0, ROOMS.length - 1, 0)), E: n(r.E, 1, 5000, 150), refl: Math.round(n(r.refl, 0, REFL.length - 1, 1)), kz: Math.round(n(r.kz, 0, KZ.length - 1, 1)),
        hours: n(r.hours, 0, 24, 5), tariff: n(r.tariff, 0, 1000, 1.64), iso: r.iso !== false, groups: [], gid: 0 };
      if (o.poly.length < 3 || !M.isSimple(o.poly)) { o.poly = null; if (o.shape === 'custom') o.shape = 'rect'; }
      if (r.chk) o.chk = s(r.chk, 300);
      if (r.bg && r.bg.img) { var B = r.bg, p0 = pts([B.p0], 1); o.bg = { img: s(B.img, 60), mpp: n(B.mpp, 1e-5, 10, 0.01), ax: n(B.ax, -7, 7, 0), p0: B.p0 && isFinite(+B.p0[0]) && isFinite(+B.p0[1]) ? [+B.p0[0], +B.p0[1]] : p0[0] || [0, 0], sh: pts([B.sh], 1)[0] || [0, 0], show: B.show !== false }; }
      (Array.isArray(r.groups) ? r.groups : []).slice(0, 26).forEach(function (g) {
        if (!g || !Object.prototype.hasOwnProperty.call(DEF, g.type)) return;
        var d = DEF[g.type], q = { id: ++o.gid, type: g.type, pos: pts(g.pos, 200), eff: Math.round(n(g.eff, 0, LAMPS.length - 1, 0)), on: g.on !== false, mode: g.mode === 'lm' ? 'lm' : 'w', watts: n(g.watts, 0, 1e4, d.watts), lm: n(g.lm, 0, 1e6, d.lm),
          lamps: Math.round(n(g.lamps, 1, 60, 1)), drop: n(g.drop, 0, 20, 0), beam: n(g.beam, 8, 150, 36), mountH: n(g.mountH, 0.3, 20, 1.8) };
        q.count = q.pos.length; if (g.fixed) q.fixed = true; if (g.note) q.note = s(g.note, 300);
        var P = prod(g.prod), L = prod(g.lamp, true); if (P) { q.prod = P; if (L) q.lamp = L; if (g.pw) q.pw = n(g.pw, 0, 1e4, 0); }
        o.groups.push(q);
      });
      var fu = (Array.isArray(r.furn) ? r.furn : []).slice(0, 40).filter(function (f) { return f && Object.prototype.hasOwnProperty.call(M.FURN, f.t); }).map(function (f, i) {
        var F = M.FURN[f.t]; return { id: i + 1, t: f.t, x: n(f.x, -70, 70, 0), y: n(f.y, -70, 70, 0), w: n(f.w, 0.3, 8, F[1]), d: n(f.d, 0.3, 8, F[2]), r: ((n(f.r, -3600, 3600, 0) % 360) + 360) % 360 }; });
      if (fu.length) o.furn = fu;
      return o;
    }).filter(Boolean);
  }
  function applyRooms(list, a, imgs) {
    list.forEach(function (r) { if (!r.bg) return; r.bg.img = imgs && imgs[r.bg.img]; if (!r.bg.img) delete r.bg; });
    rooms = list; all = a < 0 && rooms.length > 1; st = rooms[Math.max(0, Math.min(rooms.length - 1, a || 0))]; det = {};
    rooms.forEach(function (r) { if (!r.poly) withRoom(r, function () { st.poly = makePoly(); }); });
    ask = null; sel = null; started(); if (view3d) setView('plan'); syncSide(); traceUI(); sideMode(); renderDims(); renderGroups(); update(); refreshProds();
  }
  function loadImgs(list) {
    var ids = {}, out = {}; list.forEach(function (r) { if (r.bg) ids[r.bg.img] = 1; });
    return Promise.all(Object.keys(ids).map(function (id) {
      return idb(function (s) { return s.get(id); }).then(function (b) { return b && createImageBitmap(b); }).then(function (im) {
        if (!im) return; var c = document.createElement('canvas'); c.width = im.width; c.height = im.height; c.getContext('2d').drawImage(im, 0, 0); c._sid = id; out[id] = c;
      }).catch(function () {});
    })).then(function () {
      if (Object.keys(ids).length) idb(function (s) { var q = s.getAllKeys(); q.onsuccess = function () { q.result.forEach(function (k) { if (!ids[k]) s.delete(k); }); }; }).catch(function () {}); // картинки прошлых расчётов
      return out;
    });
  }
  function readSaved(k) { try { var o = JSON.parse(LS(k) || 'null'), L = o && tidy(JSON.parse(o.rooms)); return L && L.length ? { rooms: L, a: +o.a || 0 } : null; } catch (e) { return null; } }
  function b64(u8) { var s = ''; for (var i = 0; i < u8.length; i++) s += String.fromCharCode(u8[i]); return btoa(s).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, ''); }
  function pipe(u8, T, max) {
    var rd = new Blob([u8]).stream().pipeThrough(T).getReader(), a = [], n = 0;
    return (function go() { return rd.read().then(function (x) { if (x.done) { var o = new Uint8Array(n), k = 0; a.forEach(function (c) { o.set(c, k); k += c.length; }); return o; } n += x.value.length; if (n > max) { rd.cancel(); throw new Error('big'); } a.push(x.value); return go(); }); })();
  }
  function shareUrl() {
    var j = JSON.stringify(rooms, function (k, v) { return k === 'bg' || k === 'note' || k === 'alt' || k === 'spotAlt' || k.charAt(0) === '_' ? undefined : v; });
    return pipe(new TextEncoder().encode(j), new CompressionStream('deflate-raw'), 1e7).then(function (u) { return location.href.replace(/#.*$/, '') + '#mlp-' + b64(u); });
  }
  function readUrl() {
    var m = location.hash.match(/^#mlp-([\w-]+)$/); if (!m) return Promise.resolve(null);
    try {
      var s = atob(m[1].replace(/-/g, '+').replace(/_/g, '/')), u = new Uint8Array(s.length); for (var i = 0; i < s.length; i++) u[i] = s.charCodeAt(i);
      return pipe(u, new DecompressionStream('deflate-raw'), 3e6).then(function (o) { var L = tidy(JSON.parse(new TextDecoder().decode(o))); return L.length ? L : false; }).catch(function () { return false; });
    } catch (e) { return Promise.resolve(false); }
  }
  function say(html, cls) { var m = $('mlp-msg'); m.innerHTML = html + '<button type="button" class="x" data-msgx aria-label="Закрыть">×</button>'; m.hidden = false; }
  // панель над планом исчезает — страница не должна прыгнуть под пальцем (Safari сам не удерживает)
  function started() {
    fresh = false; var s = $('mlp-start'); if (s.hidden) return;
    var a = root.querySelector('.wrap'), y = a.getBoundingClientRect().top; s.hidden = true;
    var d = a.getBoundingClientRect().top - y; if (y < 0 && d) window.scrollBy(0, d);
  }
  function share() {
    var b = $('mlp-share'); b.disabled = true;
    (window.CompressionStream ? shareUrl() : Promise.reject()).then(function (u) {
      var note = rooms.some(function (r) { return r.bg; }) ? ' Картинка плана в ссылку не входит — только комнаты и светильники.' : '';
      return navigator.clipboard.writeText(u).then(function () { say('<span>Ссылка скопирована: по ней откроется этот же расчёт.' + note + '</span>'); },
        function () { say('<span>Скопируйте ссылку — по ней откроется этот же расчёт.' + note + '</span><input type="text" readonly value="' + esc(u) + '">'); });
    }).catch(function () { say('<span>Этот браузер не умеет делать ссылку. Скачайте расчёт в PDF.</span>'); })
      .then(function () { b.disabled = false; $('mlp-msg').scrollIntoView({ behavior: 'smooth', block: 'center' }); });
  }
  function blank() { st = newRoom(); st.a = 5; st.b = 4; st.room = 0; st.E = ROOMS[0][1]; st.H = 2.7; st.wp = 0.8; st.refl = 1; st.kz = 1; rooms = [st]; all = false; st.poly = makePoly(); addGroup('pendant'); addGroup('spot'); }
  function redo() { det = {}; sel = null; if (view3d) setView('plan'); syncSide(); traceUI(); sideMode(); renderDims(); renderGroups(); update(); }
  function restart() {
    if (tr) return; clearTimeout(hT); histRec(); ask = null; blank(); redo(); fresh = true; $('mlp-start').hidden = false;
    say('<span>Начат новый расчёт. Прошлый вернёт «Отменить».</span><button type="button" class="btn small ghost" data-undo>Отменить</button>');
    $('mlp-start').scrollIntoView({ behavior: 'smooth', block: 'center' });
  }
  function demo() {
    clearTimeout(hT); histRec(); rooms = [];
    [[0, 5.2, 4], [1, 4, 3.4], [2, 3.6, 3], [5, 2.2, 1.8]].slice(0, 3).forEach(function (d) { st = newRoom0(d[0], d[1], d[2]); rooms.push(st); st.poly = makePoly(); starterLights(); });
    st = rooms[0]; all = true; started(); redo();
    say('<span>Это пример. Нажмите на комнату, поменяйте светильники и посмотрите, как меняется свет.</span><button type="button" class="btn small ghost" data-new>Начать свой расчёт</button>');
  }
  function newRoom0(t, a, b) { var r = newRoom(); r.room = t; r.a = a; r.b = b; r.E = ROOMS[t][1]; return r; }
  // Телефон: пока плана не видно, итог комнаты — в полоске внизу; нажатие возвращает к плану
  var planSeen = true;
  function dock(cls, html) { var d = $('mlp-dock'); d.innerHTML = '<span class="mk ' + cls + '"></span><span>' + html + '</span><i>К плану ↑</i>'; dockShow(); }
  // плавающая кнопка сайта («День») бывает в том же углу — полоска встаёт над ней
  function dockShow() {
    var d = $('mlp-dock'), f = document.querySelector('.ml-tod--float'), r = f && f.getBoundingClientRect(); d.hidden = planSeen || !!tr || !!pk;
    d.style.bottom = r && r.width && r.bottom > innerHeight - 90 ? Math.round(innerHeight - r.top + 8) + 'px' : '';
  }
  if (window.IntersectionObserver) new IntersectionObserver(function (e) { planSeen = e[e.length - 1].isIntersecting; dockShow(); }, { threshold: 0.15 }).observe(cv0());
  function cv0() { return root.querySelector('.plan'); }

  // ---------- Рекомендация: сколько светильников нужно в симметричной схеме ----------
  // Если света мало или он неровный — перебираем симметричные варианты для спотов (или предлагаем добавить споты)
  // и ищем наименьшее количество, при котором средняя ≥ нормы и равномерность ≥ 0,4.
  var recT = 0, recApply = null;
  function cfgText(sym) {
    if (!sym || !sym.cfg) return '';
    var one = function (c) { return c[1] > 1 ? c[1] + ' ' + plural(c[1], 'ряд', 'ряда', 'рядов') + ' по ' + c[0] : 'в ряд'; };
    return sym.cfg.length === 1 ? one(sym.cfg[0]) : 'по зонам: ' + sym.cfg.map(function (c) { return c[0] * c[1]; }).join(' + ');
  }
  function recommend() {
    var box = $('mlp-rec'); recApply = null; box.hidden = true;
    if (!res || drag || all || tr) return;
    var R = findRec(); if (!R) return;
    recApply = R.go ? function () { R.go(); renderGroups(); update(); } : null;
    box.innerHTML = '<span><b>Рекомендация:</b> ' + esc(R.txt) + '</span>' + (R.go ? '<button type="button" class="btn small" id="mlp-rec-go">Применить</button>' : ''); box.hidden = false;
  }
  // для комнаты st и её расчёта res: { txt, go } или null, если всё в порядке
  function findRec() {
    if (res.active && res.avg >= st.E * 0.9 && res.u0 >= 0.4) return null;
    if (st.groups.some(function (g) { return g.fixed; })) return null; // расстановка по проекту — места не предлагаем менять
    var poly = makePoly(), room = { poly: poly, H: st.H, wp: st.wp, refl: REFL[st.refl][1], kz: KZ[st.kz][1] };
    // Все споты считаются одной сеткой: перебираем общее количество, добавку отдаём последней включённой группе
    var gs = spotGroups(), tg = gs.filter(function (g) { return g.on !== false; }).pop() || gs[gs.length - 1], isNew = !tg;
    if (isNew) { tg = { id: -1, type: 'spot', pos: [], eff: 0, on: true }; for (var k in DEF.spot) tg[k] = DEF.spot[k]; gs = [tg]; tg.count = 0; }
    var counts = gs.map(function (g) { return g.count; }), cur = counts.reduce(function (a, b) { return a + b; }, 0), ti = gs.indexOf(tg);
    var opts = M.symOptions(poly, mainFixed()), cands;
    if (opts) {
      var neat = opts.filter(function (o) { return o.neat && o.n > cur; }), rest = opts.filter(function (o) { return !o.neat && o.n > cur; });
      cands = neat.slice(0, 12).concat(rest.slice(0, 8));
    } else {
      cands = []; for (var n = cur + 1; n <= cur + 12; n++) cands.push({ n: n, pts: M.layout(poly, n, 'ceiling', { fixed: mainFixed(), exact: true }) });
    }
    var others = lumsAll().filter(function (l) { return !isSpot(l.g); }), found = null, last = null, go = null;
    for (var i = 0; i < cands.length && !found; i++) {
      var c = cands[i], cc = counts.slice(); cc[ti] += c.n - cur;
      var plan = spotPlan(cc, c.pts), test = others.slice();
      gs.forEach(function (g, j) { if (g.on !== false) plan.pos[j].forEach(function (p) { test.push({ x: p[0], y: p[1], z: lumZ(g), flux: lumFlux(g), type: g.type, beam: g.beam }); }); });
      var r = M.compute(room, test, { fast: true }); last = { c: c, r: r };
      if (r.avg >= st.E && r.u0 >= 0.4) { r = M.compute(room, test); last = { c: c, r: r }; if (r.avg >= st.E && r.u0 >= 0.4) found = last; } // перепроверка точным расчётом
    }
    var name = M.TYPES[tg.type].name.toLowerCase(), txt;
    if (found) {
      var N = found.c.n, sym = found.c, d = N - cur;
      txt = (isNew ? 'Добавьте ' + N + ' ' + plural(N, 'спот', 'спота', 'спотов') + ' (' + fmt(lumWatts(tg), 1) + ' Вт)'
        : gs.length > 1 ? 'Поставьте всего ' + N + ' спотов вместо ' + cur + ' (+' + d + ' в группу ' + letterOf(tg) + ')'
        : 'Поставьте ' + N + ' вместо ' + cur + ' в группе ' + letterOf(tg) + ' (' + name + ')') +
        (sym.cfg ? ', ' + cfgText(sym) : '') + ' — будет в среднем ' + fmt(found.r.avg) + ' лк, минимум ' + fmt(found.r.min) + ' лк, равномерность ' + fmt(found.r.u0, 2) + '.';
      go = function () {
        if (isNew) { addGroup('spot'); st.groups[st.groups.length - 1].count = N; }
        else tg.count += d;
        relayoutSpots();
      };
    } else if (last && last.r.avg < st.E) {
      txt = 'Даже ' + last.c.n + ' ' + plural(last.c.n, 'спот', 'спота', 'спотов') + ' не дотягивают до нормы — выберите модели мощнее (нужно примерно в ' + fmt(st.E / Math.max(1, last.r.avg) * 1.05, 1) + ' раза больше света).';
    } else return null;
    return { txt: txt, go: go };
  }
  // Все комнаты разом: добавляем споты там, где темно или пятнами. Расстановку из проекта не трогаем.
  // Комнаты считаем по одной с паузой, чтобы страница не замирала; отмена возвращает всё одним шагом
  function needFix(r) { var x = roomRes(r); return !(x.active && x.avg >= r.E * 0.9 && x.u0 >= 0.4); }
  function fixAll() {
    var list = rooms.filter(needFix), done = [], left = [], b = $('mlp-fixall'), m = $('mlp-fixmsg'), i = 0;
    if (!list.length || b.disabled) return;
    clearTimeout(hT); histRec(); b.disabled = true; m.hidden = false;
    (function next() {
      if (i >= list.length) {
        b.disabled = false; update(); m.hidden = false;
        m.innerHTML = (done.length ? 'Добавлен свет: ' + esc(done.join(', ')) + '. ' : '') + (left.length ? 'Без изменений: ' + esc(left.join(', ')) + ' — откройте и поправьте вручную (расстановка из проекта или нужны светильники мощнее). ' : '') + (done.length ? '<button type="button" class="btn small ghost" data-undo>Вернуть как было</button>' : '');
        return;
      }
      var r = list[i++]; m.textContent = 'Считаем: ' + roomName(r) + ' (' + i + ' из ' + list.length + ')…';
      setTimeout(function () {
        if (rooms.indexOf(r) >= 0) {
          var x = roomRes(r), nm = roomName(r), ok = withRoom(r, function () { res = x; var R = findRec(); if (!R || !R.go) return false; R.go(); return true; });
          (ok ? done : left).push(nm);
        }
        next();
      }, 30);
    })();
  }

  // ---------- 3D ----------
  var view3d = false, mode3d = 'real', loading3d = null;
  function loadScript(src) { return new Promise(function (ok, no) { var s = document.createElement('script'); s.src = src; s.onload = ok; s.onerror = no; document.head.appendChild(s); }); }
  function ensure3d() {
    if (loading3d) return loading3d;
    var p = Promise.resolve();
    if (!window.THREE) p = p.then(function () { return loadScript('https://cdn.jsdelivr.net/npm/three@0.147.0/build/three.min.js'); });
    p = p.then(function () { return window.THREE.OrbitControls ? 0 : loadScript('https://cdn.jsdelivr.net/npm/three@0.147.0/examples/js/controls/OrbitControls.js'); })
      .then(function () { return window.MLP3D ? 0 : loadScript(BASE + 'planner3d.js' + VER); })
      .then(function () { $('mlp-3dmsg').remove(); window.MLP3D.init($('mlp-3d')); });
    return (loading3d = p.catch(function () { loading3d = null; $('mlp-3dmsg').textContent = 'Не удалось загрузить 3D. Проверьте интернет и откройте вкладку ещё раз.'; throw 0; }));
  }
  function refresh3d(refit) {
    if (!window.MLP3D || !window.MLP3D.ready()) return;
    var room = { poly: makePoly(), H: st.H, wp: st.wp, refl: REFL[st.refl][1], kz: KZ[st.kz][1] }, lums = lumsAll();
    var vis = lumsAll(true).filter(function (l) { return M.inside(l.x, l.y, room.poly); });
    window.MLP3D.render({ poly: room.poly, H: st.H, wp: st.wp, refl: room.refl, res: res, surf: M.surfaces(room, lums, res), lums: vis,
      furn: (st.furn || []).map(function (f) { return { t: f.t, x: f.x, y: f.y, w: f.w, d: f.d, r: f.r, h: Math.min(M.FURN[f.t][3], st.H - 0.02), E: M.furnLux(f, res.grid) }; }),
      norm: st.E, mode: mode3d, colorAt: colorAt, scaleMax: scaleMax(), refit: refit });
  }
  function setView(v) {
    view3d = v === '3d';
    root.querySelectorAll('.views button').forEach(function (b) { b.classList.toggle('on', b.dataset.view === v); });
    $('mlp-3d').style.height = Math.max(320, cv.clientHeight || 420) + 'px';
    cv.hidden = view3d; $('mlp-3d').hidden = !view3d;
    $('mlp-tools2d').hidden = $('mlp-hint2d').hidden = view3d; $('mlp-tools3d').hidden = $('mlp-hint3d').hidden = !view3d;
    $('mlp-legend').hidden = view3d && mode3d === 'real';
    posBar();
    if (view3d) ensure3d().then(function () { refresh3d(); }, function () {}); else draw();
  }

  // ---------- Рисование ----------
  var cv = $('mlp-cv'), ctx = cv.getContext('2d'), view = null, hover = null;
  var STOPS = [[0, [13, 8, 135]], [0.25, [106, 0, 168]], [0.5, [177, 42, 144]], [0.7, [225, 100, 98]], [0.85, [252, 166, 54]], [1, [240, 249, 33]]];
  function colorAt(t) {
    t = Math.max(0, Math.min(1, t));
    for (var i = 1; i < STOPS.length; i++) if (t <= STOPS[i][0]) {
      var a = STOPS[i - 1], b = STOPS[i], u = (t - a[0]) / (b[0] - a[0]);
      return [0, 1, 2].map(function (c) { return Math.round(a[1][c] + u * (b[1][c] - a[1][c])); });
    }
    return STOPS[STOPS.length - 1][1];
  }
  function scaleMax() { return Math.max(st.E * 2, 50); }
  function legend() {
    $('mlp-bar').style.background = 'linear-gradient(90deg,' + STOPS.map(function (s) { return 'rgb(' + s[1].join(',') + ') ' + s[0] * 100 + '%'; }).join(',') + ')';
    var m = scaleMax();
    $('mlp-ticks').innerHTML = all && !tr ? ['0', '½ нормы', 'норма', '1½ нормы', '2 нормы+'].map(function (t) { return '<span>' + t + '</span>'; }).join('')
      : [0, 0.25, 0.5, 0.75, 1].map(function (t) { return '<span>' + fmt(m * t) + (t === 1 ? '+' : '') + (t === 0.5 ? ' (норма)' : '') + '</span>'; }).join('');
  }
  function draw(clean) {
    if (tr) { drawTrace(); return; }
    if (all) { drawAll(clean); return; }
    var poly = makePoly(), bb = M.bbox(poly), dpr = window.devicePixelRatio || 1;
    var cw = cv.clientWidth || 600, pad = 34;
    var maxH = Math.min(640, (window.innerHeight || 800) * 0.72);
    var sc = Math.min((cw - 2 * pad) / bb.w, (maxH - 2 * pad) / bb.h);
    var ch = Math.round(bb.h * sc + 2 * pad);
    cv.style.height = ch + 'px'; cv.width = Math.round(cw * dpr); cv.height = Math.round(ch * dpr);
    var ox = (cw - bb.w * sc) / 2 - bb.x0 * sc, oy = pad - bb.y0 * sc;
    view = { sc: sc, ox: ox, oy: oy };
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.clearRect(0, 0, cw, ch);
    function X(x) { return ox + x * sc; } function Y(y) { return oy + y * sc; }
    function path() { ctx.beginPath(); poly.forEach(function (p, i) { i ? ctx.lineTo(X(p[0]), Y(p[1])) : ctx.moveTo(X(p[0]), Y(p[1])); }); ctx.closePath(); }
    // подложка — план клиента: метры = поворот(пиксели − p0) · mpp − sh
    if (st.bg && st.bg.show && st.shape === 'custom') {
      var B = st.bg; ctx.save(); ctx.globalAlpha = 0.5;
      ctx.translate(X(-B.sh[0]), Y(-B.sh[1])); ctx.scale(sc * B.mpp, sc * B.mpp); ctx.rotate(-B.ax); ctx.translate(-B.p0[0], -B.p0[1]);
      ctx.drawImage(B.img, 0, 0); ctx.restore();
    }

    // карта освещённости
    var g = res.grid, off = document.createElement('canvas'); off.width = g.nx; off.height = g.ny;
    var oc = off.getContext('2d'), img = oc.createImageData(g.nx, g.ny), m = scaleMax();
    for (var k = 0; k < g.E.length; k++) {
      var c = colorAt(g.E[k] / m), o = k * 4;
      img.data[o] = c[0]; img.data[o + 1] = c[1]; img.data[o + 2] = c[2]; img.data[o + 3] = g.mask[k] ? 255 : 0;
    }
    oc.putImageData(img, 0, 0);
    ctx.save(); path(); ctx.clip(); ctx.imageSmoothingEnabled = true;
    ctx.fillStyle = '#222'; ctx.fill();
    ctx.drawImage(off, X(g.x0), Y(g.y0), g.nx * g.sx * sc, g.ny * g.sy * sc);
    // изолинии
    if (st.iso) {
      var busy = []; st.groups.forEach(function (gr) { gr.pos.forEach(function (p) { busy.push([X(p[0]), Y(p[1])]); }); });
      [0.5, 1, 1.5].forEach(function (f) {
        var lv = st.E * f, segs = M.isolines(g, lv); if (!segs.length) return;
        ctx.strokeStyle = f === 1 ? 'rgba(255,255,255,.95)' : 'rgba(255,255,255,.55)'; ctx.lineWidth = f === 1 ? 1.6 : 1;
        ctx.beginPath(); segs.forEach(function (s) { ctx.moveTo(X(s[0][0]), Y(s[0][1])); ctx.lineTo(X(s[1][0]), Y(s[1][1])); }); ctx.stroke();
        // подпись — там, где она не попадает под светильник, другую подпись и край плана
        var bs = -1, tx = 0, ty = 0;
        segs.forEach(function (s) {
          var x = X((s[0][0] + s[1][0]) / 2), y = Y((s[0][1] + s[1][1]) / 2), d = Math.min(60, (x - X(bb.x0)) * 2, (X(bb.x1) - x - 26) * 2, (y - Y(bb.y0) - 10) * 2, (Y(bb.y1) - y) * 2);
          busy.forEach(function (b) { d = Math.min(d, Math.hypot(b[0] - x - 12, b[1] - y + 6)); });
          if (d > bs) { bs = d; tx = x; ty = y; }
        });
        if (bs < 12) return; busy.push([tx + 12, ty - 6]);
        ctx.font = '600 11px Arial'; ctx.fillStyle = '#fff'; ctx.strokeStyle = 'rgba(0,0,0,.6)'; ctx.lineWidth = 3;
        ctx.strokeText(fmt(lv), tx + 3, ty - 3); ctx.fillText(fmt(lv), tx + 3, ty - 3);
      });
    }
    ctx.restore();
    // стены и размеры
    path(); ctx.strokeStyle = '#000'; ctx.lineWidth = 3; ctx.stroke();
    ctx.font = '11px Arial'; ctx.fillStyle = '#555'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    var cx0 = 0, cy0 = 0; poly.forEach(function (p) { cx0 += p[0] / poly.length; cy0 += p[1] / poly.length; });
    poly.forEach(function (p, i) {
      var q = poly[(i + 1) % poly.length], L = Math.hypot(q[0] - p[0], q[1] - p[1]); if (L < 0.2) return;
      var mx = (p[0] + q[0]) / 2, my = (p[1] + q[1]) / 2, nx = -(q[1] - p[1]) / L, ny = (q[0] - p[0]) / L;
      if (M.inside(mx + nx * 0.05, my + ny * 0.05, poly)) { nx = -nx; ny = -ny; }
      // подпись вдоль стены, снаружи, чтобы не налезала на «+»
      var ang = Math.atan2(q[1] - p[1], q[0] - p[0]); if (ang > Math.PI / 2 || ang <= -Math.PI / 2) ang += Math.PI;
      ctx.save(); ctx.translate(X(mx) + nx * 16, Y(my) + ny * 16); ctx.rotate(ang); ctx.fillText(fmt(L, 2) + ' м', 0, 0); ctx.restore();
      // «+» для нового угла
      if (!clean) { ctx.beginPath(); ctx.arc(X(mx), Y(my), 7, 0, 7); ctx.fillStyle = '#fff'; ctx.fill(); ctx.strokeStyle = '#000'; ctx.lineWidth = 1; ctx.stroke();
      ctx.fillStyle = '#000'; ctx.fillText('+', X(mx), Y(my) + 0.5); ctx.fillStyle = '#555'; }
    });
    // углы
    if (!clean) poly.forEach(function (p) { ctx.fillStyle = '#fff'; ctx.strokeStyle = '#000'; ctx.lineWidth = 1.5; ctx.fillRect(X(p[0]) - 5, Y(p[1]) - 5, 10, 10); ctx.strokeRect(X(p[0]) - 5, Y(p[1]) - 5, 10, 10); });
    drawFurn(ctx, X, Y, sc, poly, !clean);
    // светильники
    st.groups.forEach(function (gr) {
      var col = colorOf(gr), lt = letterOf(gr);
      gr.pos.forEach(function (p) {
        var ok = M.inside(p[0], p[1], poly), x = X(p[0]), y = Y(p[1]);
        ctx.beginPath(); ctx.arc(x, y, 10, 0, 7); ctx.fillStyle = !ok ? '#c62828' : gr.on === false ? '#bdbdbd' : col; ctx.fill();
        ctx.lineWidth = 2; ctx.strokeStyle = '#fff'; ctx.stroke();
        ctx.fillStyle = '#fff'; ctx.font = '700 11px Arial'; ctx.fillText(ok ? lt : '!', x, y + 0.5);
      });
    });
    if (!clean) drawSel(X, Y, poly);
  }

  // ---------- Мебель ----------
  // st.furn — мебель комнаты (появляется, когда её добавили), fsel — id выбранной. Проверки — M.furnCheck
  var fsel = null, tapF = null;
  function furnSel() { return fsel && (st.furn || []).filter(function (f) { return f.id === fsel; })[0] || null; }
  function touchGrab(h) { return h && (h.kind !== 'furn' || h.f === furnSel()); }
  function addFurn(t) {
    if (tr || all) return; if (view3d) setView('plan');
    var L = st.furn || (st.furn = []); if (L.length >= 40) return;
    var f = M.furnPlace(t, makePoly(), L, mainFixed()); f.id = L.reduce(function (m, o) { return Math.max(m, o.id); }, 0) + 1;
    L.push(f); fsel = f.id; sel = null; update();
    var r = cv.getBoundingClientRect(); if (r.bottom < 80 || r.top > innerHeight - 80) cv.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }
  // встаёт вплотную к стене, если ближе T; за стену не уходит
  function furnMove(f, x, y, T) {
    var poly = makePoly(); if (!M.inside(x, y, poly)) { if (M.inside(x, f.y, poly)) y = f.y; else if (M.inside(f.x, y, poly)) x = f.x; else return; } // курсор за стеной — скользит вдоль неё
    var bb = M.bbox(M.furnCorners({ x: 0, y: 0, w: f.w, d: f.d, r: f.r })), w = toWalls(poly, [x, y]), hx = bb.w / 2, hy = bb.h / 2;
    if (w.l < hx + T && w.l <= w.r) x += hx - w.l; else if (w.r < hx + T) x -= hx - w.r;
    if (w.t < hy + T && w.t <= w.b) y += hy - w.t; else if (w.b < hy + T) y -= hy - w.b;
    f.x = Math.round(x * 1000) / 1000; f.y = Math.round(y * 1000) / 1000;
  }
  function furnNudge(k, d) { var f = furnSel(); furnMove(f, f.x + (k === 'l' ? -d : k === 'r' ? d : 0), f.y + (k === 't' ? -d : k === 'b' ? d : 0), 0); draw(); clearTimeout(nudT); nudT = setTimeout(update, 350); }
  function furnTurn() { var f = furnSel(); if (!f) return; f.r = (f.r + 90) % 360; furnMove(f, f.x, f.y, 0); update(); }
  function furnDel() { var f = furnSel(); if (!f) return; st.furn.splice(st.furn.indexOf(f), 1); if (!st.furn.length) delete st.furn; fsel = null; drag = null; update(); }
  function furnSize(t) { var f = furnSel(), v = num(t.value); if (!f) return; if (v >= 0.3 && v <= 8) { f[t.dataset.fd] = v; furnMove(f, f.x, f.y, 0); } if (document.activeElement === t) t.blur(); update(); }
  function furnBar() {
    var f = !all && !tr && !view3d && furnSel(), b = $('mlp-pos'); if (!f) return false; b.hidden = false;
    if (b.contains(document.activeElement) && document.activeElement.tagName === 'INPUT') return true;
    var a = document.activeElement, foc = a && b.contains(a) ? (a.dataset.nud ? '[data-nud="' + a.dataset.nud + '"]' : a.hasAttribute('data-frot') ? '[data-frot]' : '') : '';
    var i = function (k, l) { return '<label>' + l + ' <input type="number" min="0.3" max="8" step="0.05" inputmode="decimal" data-fd="' + k + '" value="' + f[k].toFixed(2) + '"> м</label>'; };
    b.innerHTML = '<b>' + M.FURN[f.t][0] + '</b>' + i('w', 'ширина') + i('d', 'глубина') + (/^(desk|kitchen|island|table)$/.test(f.t) && res ? '<span>здесь ' + fmt(M.furnLux(f, res.grid)) + ' лк</span>' : '') +
      '<span class="nud">' + [['l', '←', 'Влево'], ['t', '↑', 'Вверх'], ['b', '↓', 'Вниз'], ['r', '→', 'Вправо']].map(function (q) { return '<button type="button" data-nud="' + q[0] + '" aria-label="' + q[2] + ' на 1 см">' + q[1] + '</button>'; }).join('') + '</span>' +
      '<button type="button" class="btn small ghost" data-frot>Повернуть</button><button type="button" class="btn small ghost" data-fdel>Убрать</button><button type="button" class="x" data-selx aria-label="Закрыть">×</button>';
    if (foc) { var el = b.querySelector(foc); if (el) el.focus({ preventScroll: true }); }
    return true;
  }
  function drawFurn(c, X, Y, sc, poly, ui) {
    (st.furn || []).forEach(function (f) {
      var w = f.w * sc, d = f.d * sc, on = ui && f.id === fsel, bad = !M.furnFits(f, poly), k = Math.min(w, d);
      c.save(); c.translate(X(f.x), Y(f.y)); c.rotate(f.r * Math.PI / 180);
      var p = new Path2D(), box = function (x, y, a, b) { p.rect(x, y, a, b); };
      box(-w / 2, -d / 2, w, d);
      if (f.t === 'bed') { var n = f.w > 1.2 ? 2 : 1, pw = w * 0.84 / n; for (var i = 0; i < n; i++) box(-w * 0.42 + i * pw + pw * 0.05, -d / 2 + d * 0.05, pw * 0.9, d * 0.17); p.moveTo(-w / 2, -d * 0.2); p.lineTo(w / 2, -d * 0.2); }
      else if (f.t === 'sofa') { var s = Math.min(w, d) * 0.22; box(-w / 2 + s, -d / 2 + s, w - 2 * s, d - s); }
      else if (f.t === 'kitchen') { box(-w * 0.4, -d * 0.28, w * 0.2, d * 0.56); [[0.16, -0.16], [0.3, -0.16], [0.16, 0.16], [0.3, 0.16]].forEach(function (q) { p.moveTo(w * q[0] + k * 0.11, d * q[1]); p.arc(w * q[0], d * q[1], k * 0.11, 0, 7); }); }
      else if (f.t === 'ward') { p.moveTo(-w / 2, -d / 2); p.lineTo(w / 2, d / 2); p.moveTo(w / 2, -d / 2); p.lineTo(-w / 2, d / 2); }
      else if (f.t === 'desk') { p.moveTo(k * 0.2, d * 0.5); p.arc(0, d * 0.5, k * 0.2, 0, Math.PI, true); }
      c.fillStyle = bad ? 'rgba(198,40,40,.4)' : 'rgba(255,255,255,.2)'; c.fillRect(-w / 2, -d / 2, w, d);
      c.lineJoin = 'round'; c.strokeStyle = 'rgba(0,0,0,.6)'; c.lineWidth = on ? 5 : 3; c.stroke(p); c.strokeStyle = on ? '#00e5ff' : bad ? '#ff8a80' : '#fff'; c.lineWidth = on ? 2 : 1.2; c.stroke(p);
      c.restore();
    });
  }
  // Замечания к расстановке: высота люстры, свет в глаза, свет на столе
  function tips() { return M.furnCheck(st.furn || [], lumsAll(), { poly: makePoly(), H: st.H, wp: st.wp }, res.grid, !!res.active && !res.offG.length); }
  function tipText(t) {
    var g = t.g ? 'Люстра ' + letterOf(t.g) : '', cm = function (v) { return Math.round(v * 100) + ' см'; }, nm = t.f ? M.FURN[t.f.t][0].toLowerCase() : '', over = { table: 'над столом', desk: 'над рабочим столом', island: 'над островом' }[t.f && t.f.t];
    switch (t.c) {
      case 'pend-high': return g + ' висит высоко ' + over + ' — ' + cm(t.v) + ' от столешницы. Обычно делают 60–80 см: стол освещён лучше, свет уютнее.';
      case 'pend-close': return g + (t.v > 0.02 ? ' висит слишком низко ' + over + ' — ' + cm(t.v) + ' от столешницы. Она закроет сидящих напротив, лучше 60–80 см.' : ' упирается в столешницу. Поднимите её: обычно оставляют 60–80 см.');
      case 'pend-low': return g + ' висит на высоте ' + m2(t.v) + ' м от пола — её можно задеть головой. ' + (t.drop ? 'В проходе нужно не меньше 2 м.' : 'При таком потолке в проходе лучше плафон.');
      case 'pend-bed': return g + ' висит низко над кроватью — ' + m2(t.v) + ' м от пола. Можно задеть, когда встаёте.';
      case 'pend-ward': return g + ' попадает на шкаф. Передвиньте её или шкаф.';
      case 'glare': return (t.v > 1 ? 'Споты светят' : 'Спот светит') + ' прямо в глаза, когда лежите в кровати. Передвиньте ' + (t.v > 1 ? 'их' : 'его') + ' к ногам или ближе к проходу.';
      case 'ward-top': return (t.v > 1 ? t.v + ' ' + plural(t.v, 'светильник стоит', 'светильника стоят', 'светильников стоят') : 'Светильник стоит') + ' прямо над шкафом — свет уйдёт на его крышу. Передвиньте перед дверцами. В расчёте шкаф тени не даёт.';
      case 'ward-wall': return 'Бра оказалось за шкафом. Передвиньте его или шкаф.';
      case 'out': return 'Не помещается в комнату: ' + nm + '. Передвиньте, поверните или уменьшите.';
      case 'dim': return t.f.t === 'desk' ? 'На рабочем столе ' + fmt(t.v) + ' лк, для работы нужно около 300. Поставьте настольную лампу или добавьте светильник над столом.' : 'На столешнице (' + nm + ') ' + fmt(t.v) + ' лк, готовить удобнее при 300. Помогут подсветка рабочей зоны или споты ближе к столешнице.';
    }
    return '';
  }
  function renderTips() {
    var b = $('mlp-adv'), L = all || tr ? [] : tips(); b.hidden = !L.length && !(st.furn && !all && !tr); if (b.hidden) { b.innerHTML = ''; return; }
    b.innerHTML = '<b>Проверка расстановки</b>' + (L.length ? L.map(function (t) {
      return '<div class="adv-i ' + t.k + '"><span>' + esc(tipText(t)) + '</span>' + (t.drop && Math.abs(t.drop - t.g.drop) > 0.02 ? '<button type="button" class="btn small ghost" data-advdrop="' + t.g.id + ':' + t.drop + '">Сделать свес ' + m2(t.drop) + ' м</button>' : '') + '</div>';
    }).join('') : '<div class="adv-i"><span>Замечаний нет: свет и мебель друг другу не мешают.</span></div>');
  }
  function tipsPdf() { var L = tips(); return L.length ? '<div style="margin-bottom:14px"><b>Проверка расстановки</b>' + L.map(function (t) { return '<div style="margin-top:3px">• ' + esc(tipText(t)) + '</div>'; }).join('') + '</div>' : ''; }

  // ---------- Точное место светильника ----------
  // sel — выбранный светильник { g: id группы, i }: на плане видны расстояния до стен, стрелки двигают на 1 см (с Shift — на 10)
  var sel = null, guide = null;
  function selG() { var g = sel && st.groups.filter(function (x) { return x.id === sel.g; })[0]; if (!g || !g.pos[sel.i]) { sel = null; return null; } return g; }
  // расстояние от точки до стены по направлению; косая стена — до точки, где луч её встречает
  function ray(poly, p, dx, dy) {
    var best = Infinity;
    poly.forEach(function (a, i) {
      var b = poly[(i + 1) % poly.length], ex = b[0] - a[0], ey = b[1] - a[1], D = dx * ey - dy * ex; if (Math.abs(D) < 1e-9) return;
      var t = ((a[0] - p[0]) * ey - (a[1] - p[1]) * ex) / D, u = ((a[0] - p[0]) * dy - (a[1] - p[1]) * dx) / D;
      if (t >= -1e-6 && u >= -1e-6 && u <= 1 + 1e-6 && t < best) best = Math.max(0, t);
    });
    return best;
  }
  function toWalls(poly, p) { return { l: ray(poly, p, -1, 0), r: ray(poly, p, 1, 0), t: ray(poly, p, 0, -1), b: ray(poly, p, 0, 1) }; }
  function m2(v) { return (Math.round(v * 100) / 100).toFixed(2).replace('.', ','); }
  // линия с соседями и серединой комнаты: ближе 9 пикселей — встаёт ровно
  function align(poly, p, skip) {
    var T = 9 / view.sc, bb = M.bbox(poly), xs = [bb.x0 + bb.w / 2], ys = [bb.y0 + bb.h / 2], o = p.slice(), g = { x: null, y: null };
    st.groups.forEach(function (gr) { gr.pos.forEach(function (c, i) { if (gr.id === skip.g && i === skip.i) return; xs.push(c[0]); ys.push(c[1]); }); });
    [xs, ys].forEach(function (L, k) { var bd = T; L.forEach(function (v) { var d = Math.abs(v - p[k]); if (d < bd) { bd = d; o[k] = v; g[k ? 'y' : 'x'] = v; } }); });
    guide = g; return o;
  }
  function moveSel(x, y) {
    var g = selG(), poly = makePoly(); if (!g) return false;
    if (isWallG(g)) g.pos[sel.i] = M.snapToWall(poly, x, y, 0.08);
    else if (M.inside(x, y, poly)) g.pos[sel.i] = [Math.round(x * 1000) / 1000, Math.round(y * 1000) / 1000];
    else return false;
    return true;
  }
  function drawSel(X, Y, poly) {
    var g = selG(); if (!g) return;
    var p = g.pos[sel.i], w = toWalls(poly, p), x = X(p[0]), y = Y(p[1]);
    ctx.save(); ctx.font = '600 12px Arial'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    if (guide && drag) {
      var bb = M.bbox(poly); ctx.setLineDash([5, 4]); ctx.strokeStyle = '#00e5ff'; ctx.lineWidth = 1.5; ctx.beginPath();
      if (guide.x != null) { ctx.moveTo(X(guide.x), Y(bb.y0)); ctx.lineTo(X(guide.x), Y(bb.y1)); }
      if (guide.y != null) { ctx.moveTo(X(bb.x0), Y(guide.y)); ctx.lineTo(X(bb.x1), Y(guide.y)); }
      ctx.stroke(); ctx.setLineDash([]);
    }
    [[-1, 0, w.l], [1, 0, w.r], [0, -1, w.t], [0, 1, w.b]].forEach(function (d) {
      var L = d[2] * view.sc; if (!isFinite(d[2]) || d[2] < 0.12) return;
      var ex = x + d[0] * L, ey = y + d[1] * L;
      [['rgba(0,0,0,.65)', 3.5], ['#fff', 1.5]].forEach(function (c) { ctx.strokeStyle = c[0]; ctx.lineWidth = c[1]; ctx.beginPath(); ctx.moveTo(x + d[0] * 13, y + d[1] * 13); ctx.lineTo(ex, ey); ctx.moveTo(ex - d[1] * 5, ey - d[0] * 5); ctx.lineTo(ex + d[1] * 5, ey + d[0] * 5); ctx.stroke(); });
      var t = m2(d[2]), tw = ctx.measureText(t).width + 10, mx = x + d[0] * (L / 2 + 6), my = y + d[1] * (L / 2 + 6);
      if (d[0] && L < tw + 16) my -= 18; if (d[1] && L < 34) mx += tw / 2 + 12; // короткое расстояние — подпись сбоку
      ctx.fillStyle = '#111'; ctx.fillRect(mx - tw / 2, my - 9, tw, 18); ctx.fillStyle = '#fff'; ctx.fillText(t, mx, my + 0.5);
    });
    ctx.beginPath(); ctx.arc(x, y, 14, 0, 7); ctx.strokeStyle = '#000'; ctx.lineWidth = 4; ctx.stroke(); ctx.strokeStyle = '#fff'; ctx.lineWidth = 2; ctx.stroke();
    ctx.restore();
  }
  function posBar() {
    if (furnBar()) return;
    var b = $('mlp-pos'), g = selG(), show = !!g && !all && !tr && !view3d; b.hidden = !show; if (!show) return;
    if (b.contains(document.activeElement) && document.activeElement.tagName === 'INPUT') return; // пока вводят — не перерисовываем
    var foc = document.activeElement && b.contains(document.activeElement) ? document.activeElement.dataset.nud : null;
    var w = toWalls(makePoly(), g.pos[sel.i]), f = function (k, l, v) { return '<label>' + l + ' <input type="number" min="0" step="0.01" inputmode="decimal" data-pos="' + k + '" value="' + v.toFixed(2) + '"> м</label>'; };
    b.innerHTML = '<b>' + letterOf(g) + (sel.i + 1) + '</b>' + (isWallG(g) && w.l < 0.12 ? '' : f('l', 'от стены слева', w.l)) + (isWallG(g) && w.t < 0.12 ? '' : f('t', 'сверху', w.t)) +
      '<span class="nud">' + [['l', '←', 'Влево'], ['t', '↑', 'Вверх'], ['b', '↓', 'Вниз'], ['r', '→', 'Вправо']].map(function (a) { return '<button type="button" data-nud="' + a[0] + '" aria-label="' + a[2] + ' на 1 см">' + a[1] + '</button>'; }).join('') + '</span>' +
      '<button type="button" class="btn small ghost" data-seldel>Убрать</button><button type="button" class="x" data-selx aria-label="Закрыть">×</button>';
    if (foc) { var el = b.querySelector('[data-nud="' + foc + '"]'); if (el) el.focus({ preventScroll: true }); }
  }
  var nudT = 0;
  function nudge(k, d) {
    if (furnSel()) { furnNudge(k, d); return; }
    var g = selG(); if (!g) return; var p = g.pos[sel.i];
    if (moveSel(p[0] + (k === 'l' ? -d : k === 'r' ? d : 0), p[1] + (k === 't' ? -d : k === 'b' ? d : 0))) { guide = null; later(); clearTimeout(nudT); nudT = setTimeout(update, 350); posBar(); }
  }
  function selOff() { sel = null; fsel = null; guide = null; posBar(); draw(); }

  // ---------- Перетаскивание ----------
  var drag = null;
  function toM(e) { var r = cv.getBoundingClientRect(); return [(e.clientX - r.left - view.ox) / view.sc, (e.clientY - r.top - view.oy) / view.sc]; }
  function snap(v) { return Math.round(v * 20) / 20; }
  function hit(pt, px) {
    var R = (px || 14) / view.sc, poly = makePoly(), best = null, bd = R;
    st.groups.forEach(function (g) { g.pos.forEach(function (p, i) { var d = Math.hypot(p[0] - pt[0], p[1] - pt[1]); if (d < bd) { bd = d; best = { kind: 'lum', g: g, i: i }; } }); });
    if (best) return best;
    poly.forEach(function (p, i) { var d = Math.hypot(p[0] - pt[0], p[1] - pt[1]); if (d < bd) { bd = d; best = { kind: 'vtx', i: i }; } });
    if (best && bd < 10 / view.sc) return best;
    poly.forEach(function (p, i) { var q = poly[(i + 1) % poly.length], d = Math.hypot((p[0] + q[0]) / 2 - pt[0], (p[1] + q[1]) / 2 - pt[1]); if (d < bd) { bd = d; best = { kind: 'mid', i: i }; } });
    if (best && bd < 10 / view.sc) return best; // мебель у стены важнее угла и «+», если нажали не точно в них
    var F = (st.furn || []).filter(function (f) { return M.furnIn(f, pt[0], pt[1]); }), cur = furnSel(), f0 = F.indexOf(cur) >= 0 ? cur : F[F.length - 1];
    return f0 ? { kind: 'furn', f: f0 } : best;
  }
  function toCustom() { if (st.shape !== 'custom') { st.poly = makePoly().map(function (p) { return p.slice(); }); st.shape = 'custom'; renderDims(); } }
  var raf = 0; function later() { if (!raf) raf = requestAnimationFrame(function () { raf = 0; update(true); }); }
  var lastTap = { t: 0, i: -1 };
  cv.addEventListener('pointerdown', function (e) {
    if (tr) { trDown(e); return; }
    if (all) return; // комнату открывает click — иначе открывалась бы при прокрутке страницы пальцем
    if (!view) return; var pt = toM(e), h = hit(pt, e.pointerType === 'mouse' ? 14 : 22); if (!h) { if (sel || fsel) selOff(); return; }
    // пальцем мебель сначала выбирают нажатием: она большая, иначе страница не прокручивалась бы
    if (h.kind === 'furn' && e.pointerType !== 'mouse' && h.f !== furnSel()) { tapF = { id: h.f.id, at: [e.clientX, e.clientY] }; return; }
    e.preventDefault(); cv.setPointerCapture(e.pointerId);
    // двойное касание угла на телефоне = удалить угол (dblclick на тачскрине ненадёжен)
    if (h.kind !== 'mid' && h.kind !== 'furn' && e.pointerType !== 'mouse') {
      var now = Date.now(), key = h.kind + (h.g ? h.g.id : '') + '-' + h.i;
      if (lastTap.i === key && now - lastTap.t < 400) { lastTap.t = 0; if (h.kind === 'vtx') removeVertex(h.i); else removeLum(h); return; }
      lastTap = { t: now, i: key };
    }
    fsel = h.kind === 'furn' ? h.f.id : null;
    if (h.kind === 'furn') { sel = null; h.off = [pt[0] - h.f.x, pt[1] - h.f.y]; h.at = [e.clientX, e.clientY]; cv.focus({ preventScroll: true }); }
    if (h.kind === 'lum') { flash(h.g); sel = { g: h.g.id, i: h.i }; guide = null; cv.focus({ preventScroll: true }); h.from = h.g.pos[h.i].slice(); h.at = [e.clientX, e.clientY]; } else if (sel) sel = null;
    if (h.kind === 'mid') { toCustom(); st.poly.splice(h.i + 1, 0, [snap(pt[0]), snap(pt[1])]); h = { kind: 'vtx', i: h.i + 1 }; }
    else if (h.kind === 'vtx') toCustom();
    drag = h; cv.style.cursor = 'grabbing'; draw(); posBar();
  });
  cv.addEventListener('pointermove', function (e) {
    if (tr) { trMove(e); return; }
    if (all) { var hr = allRoomAt(e); cv.style.cursor = hr ? 'pointer' : 'default'; if (hr !== allHov) { allHov = hr; drawAll(); } return; }
    if (!view) return; var pt = toM(e);
    if (!drag) { cv.style.cursor = hit(pt) ? 'grab' : 'default'; return; }
    if (drag.kind === 'furn') {
      if (!drag.go && Math.hypot(e.clientX - drag.at[0], e.clientY - drag.at[1]) < 4) return;
      drag.go = true; furnMove(drag.f, pt[0] - drag.off[0], pt[1] - drag.off[1], 0.12); draw(); return; // свет от мебели не меняется — пересчёт в конце
    }
    var x = snap(pt[0]), y = snap(pt[1]), poly = makePoly();
    if (drag.kind === 'lum') {
      if (!drag.go && Math.hypot(e.clientX - drag.at[0], e.clientY - drag.at[1]) < 4) return; // просто нажали — не сдвигаем
      drag.go = true;
      if (M.TYPES[drag.g.type].mount === 'wall') drag.g.pos[drag.i] = M.snapToWall(poly, pt[0], pt[1], 0.08); // бра — только на стене
      else { var al = align(poly, [x, y], sel || {}); if (M.inside(al[0], al[1], poly)) drag.g.pos[drag.i] = al; }
    } else {
      var prev = st.poly[drag.i]; st.poly[drag.i] = [x, y];
      if (!M.isSimple(st.poly)) st.poly[drag.i] = prev; // не даём «перекрутить» комнату
      else snapWallLums();
    }
    posBar(); later();
  });
  // Пальцем по пустому месту плана страница прокручивается, а светильник или угол — перетаскивается
  cv.style.touchAction = 'pan-y';
  cv.addEventListener('touchstart', function (e) { if (tr || (!all && view && e.touches.length === 1 && touchGrab(hit(toM(e.touches[0]), 22)))) e.preventDefault(); }, { passive: false });
  function flash(g) { var el = root.querySelector('.grp[data-g="' + g.id + '"]'); if (!el) return; el.classList.add('flash'); clearTimeout(el._t); el._t = setTimeout(function () { el.classList.remove('flash'); }, 900); }
  // Убрать один светильник: остальные стоят, где стояли
  function removeLum(h) { sel = null; drag = null; h.g.pos.splice(h.i, 1); h.g.count = h.g.pos.length; h.g.fixed = true; h.g.alt = null; st.spotAlt = null; h.g.note = ''; renderGroups(); update(); }
  // после изменения стен бра остаются на стенах
  function snapWallLums() {
    var poly = makePoly();
    st.groups.forEach(function (g) { if (M.TYPES[g.type].mount === 'wall') g.pos = g.pos.map(function (p) { return M.snapToWall(poly, p[0], p[1], 0.08); }); });
  }
  function removeVertex(i) { toCustom(); if (st.poly.length > 3) { var prev = st.poly.slice(); st.poly.splice(i, 1); if (!M.isSimple(st.poly)) st.poly = prev; snapWallLums(); update(); } }
  function endDrag() { if (drag) { drag = null; guide = null; cv.style.cursor = 'default'; update(); } }
  cv.addEventListener('keydown', function (e) {
    if ((!sel && !fsel) || tr || all) return;
    var k = { ArrowLeft: 'l', ArrowRight: 'r', ArrowUp: 't', ArrowDown: 'b' }[e.key];
    if (k) { e.preventDefault(); nudge(k, e.shiftKey ? 0.1 : 0.01); }
    else if (e.key === 'Escape') selOff();
    else if (e.key === 'Delete') { var g = selG(); e.preventDefault(); if (g) removeLum({ g: g, i: sel.i }); else furnDel(); }
  });
  cv.addEventListener('pointerup', function (e) {
    if (tr) { trUp(e); return; }
    if (tapF && Math.hypot(e.clientX - tapF.at[0], e.clientY - tapF.at[1]) < 10) { fsel = tapF.id; sel = null; draw(); posBar(); }
    tapF = null; endDrag();
  });
  cv.addEventListener('pointercancel', function (e) { tapF = null; if (tr) trUp(e); else endDrag(); });
  cv.addEventListener('dblclick', function (e) {
    if (tr) { trDbl(e); return; }
    if (all) return;
    var h = hit(toM(e)); if (!h) return;
    if (h.kind === 'vtx') removeVertex(h.i); else if (h.kind === 'lum') removeLum(h);
  });

  // ---------- Обводка плана по фото или скану ----------
  // Клиент загружает план, ставит точки по углам комнаты (в пикселях картинки), затем вводит длину одной стены —
  // отсюда масштаб. Контур поворачивается так, чтобы стены легли по осям (нужно для симметричной расстановки),
  // картинка остаётся подложкой на плане.
  var tr = null, tp = { ptrs: {}, mode: null };
  var PDFJS = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/';
  function fitImage(src, w, h) {
    var k = Math.min(1, 2400 / Math.max(w, h)), c = document.createElement('canvas'), x = c.getContext('2d');
    c.width = Math.round(w * k); c.height = Math.round(h * k);
    x.fillStyle = '#fff'; x.fillRect(0, 0, c.width, c.height); x.drawImage(src, 0, 0, c.width, c.height);
    return c;
  }
  // lit — ищем лист со светильниками (иначе — обмерный план)
  // noLines — без обводок: размерные линии и выноски в PDF обычно векторные линии, а значки часто часть картинки
  // плана — так перечёркнутые размерами значки находятся чисто
  function pdfPage(doc, n, noLines) {
    return doc.getPage(n).then(function (pg) {
      var v1 = pg.getViewport({ scale: 1 }), vp = pg.getViewport({ scale: 2400 / Math.max(v1.width, v1.height) });
      var c = document.createElement('canvas'), x = c.getContext('2d');
      c.width = Math.round(vp.width); c.height = Math.round(vp.height); x.fillStyle = '#fff'; x.fillRect(0, 0, c.width, c.height);
      if (noLines) x.stroke = function () {};
      // intent 'print' — без requestAnimationFrame, иначе в фоновой вкладке рендер стоит
      // k — пикселей картинки на единицу страницы (для значков ведомости по координатам текста)
      return pg.render({ canvasContext: x, viewport: vp, intent: 'print' }).promise.then(function () { c._pdf = { doc: doc, n: n, k: vp.scale }; return c; });
    });
  }
  function loadPlan(file, lit) {
    if (/pdf$/i.test(file.type) || /\.pdf$/i.test(file.name)) {
      return (window.pdfjsLib ? Promise.resolve() : load(PDFJS + 'pdf.min.js')).then(function () {
        window.pdfjsLib.GlobalWorkerOptions.workerSrc = PDFJS + 'pdf.worker.min.js';
        return file.arrayBuffer();
      }).then(function (buf) { return window.pdfjsLib.getDocument({ data: buf }).promise; })
        .then(function (doc) {
          return (doc.numPages > 1 ? pickPage(doc, lit) : Promise.resolve(1)).then(function (n) {
            return Promise.all([pdfPage(doc, n), doc.numPages > 1 && !lit ? docScores(doc) : null]).then(function (a) {
              var c = a[0], S = a[1];
              if (S) {
                c._pdf.lit = S[n - 1].L >= 3;
                // выбран не обмерный лист (освещения, потолков) — стены ищем на обмерном того же проекта:
                // значки и линии светильников мешают распознаванию
                var w = 0; S.forEach(function (o, k) { if (k !== n - 1 && o.W >= 2 && (!w || o.W > S[w - 1].W)) w = k + 1; });
                // (экспликация помещений бывает и на листе освещения — сравниваем с лучшим обмерным)
                if (w && (S[n - 1].L >= 2 || S[n - 1].W < S[w - 1].W)) c._pdf.wall = w;
              }
              return c;
            });
          });
        });
    }
    return new Promise(function (ok, no) {
      var url = URL.createObjectURL(file), im = new Image();
      im.onload = function () { URL.revokeObjectURL(url); ok(fitImage(im, im.naturalWidth, im.naturalHeight)); };
      im.onerror = function () { URL.revokeObjectURL(url); no(); };
      im.src = url;
    });
  }
  // Дизайн-проект — десятки листов (обложка, ведомость, планы, развёртки): показываем миниатюры, лист с обмерным
  // планом подсвечиваем по тексту. Кириллица в PDF из старых программ бывает записана как latin-1 (cp1251) — чиним.
  function pageScore(t, lit) {
    t = t.replace(/[À-ÿ]/g, function (c) { return String.fromCharCode(c.charCodeAt(0) - 0xc0 + 0x410); }).toLowerCase();
    // «план» отдельным словом: «на плане» в примечаниях не считается
    var n = (t.match(/план(?![а-я])/g) || []).length;
    // ведомость чертежей перечисляет все листы (14+ «план»); «ведомость осветительных приборов» — легенда, её лист нужен
    if (n > 6) return 0;
    // название листа «План (привязки) осветительных приборов / освещения» важнее слова «светильник» в примечаниях
    if (lit) return /план(?![а-я])[а-я\s]{0,25}(осветит|светильник|освещени)/.test(t) ? 4 : /осветит|светильник/.test(t) ? 3 : /освещени|софит|спот/.test(t) ? 2 : /потолк/.test(t) ? 1 : 0;
    return /обмер/.test(t) ? 3 : /экспликац/.test(t) ? 2 : n ? 1 : 0;
  }
  function pageText(doc, k) {
    var S = doc._sc || (doc._sc = []);
    if (S[k]) return Promise.resolve(S[k]);
    return doc.getPage(k + 1).then(function (pg) { return pg.getTextContent(); }).then(function (tc) {
      var t = tc.items.map(function (x) { return x.str; }).join(' ');
      return (S[k] = { L: pageScore(t, true), W: pageScore(t, false) });
    }, function () { return (S[k] = { L: 0, W: 0 }); });
  }
  // тексты листа с местом на нём. Координаты — через viewport: у страницы бывает смещённое начало (mediabox),
  // а значки ведомости ищем по ним на картинке
  function pageItems(doc, n) {
    var S = doc._it || (doc._it = {});
    return S[n] || (S[n] = doc.getPage(n).then(function (pg) {
      var V = pg.getViewport({ scale: 1 });
      return pg.getTextContent().then(function (tc) {
        return tc.items.map(function (o) { var m = o.transform, p = V.convertToViewportPoint(m[4], m[5]); return { s: o.str, x: p[0], y: p[1], h: Math.hypot(m[2], m[3]) }; });
      });
    }).catch(function () { return []; }));
  }
  // ведомость светильников: на этом листе, иначе — с другого листа проекта (план освещения с таблицей, «Ведомость
  // освещения», «Ведомость электрики»); плюс «Условные обозначения» этого листа — знаки без количеств
  function specAny(doc, n) {
    return pageItems(doc, n).then(function (own) {
      var P = []; P[n - 1] = own;
      var r = window.MLPFix.sheetSpec(P, n - 1);
      if (!r.rows.length && doc.numPages > 1) {
        var a = []; for (var k = 1; k <= doc.numPages; k++) a.push(pageItems(doc, k));
        return Promise.all(a).then(function (Q) { r = window.MLPFix.sheetSpec(Q, n - 1); r.n++; return r; });
      }
      r.n++; return r;
    });
  }
  function docScores(doc) { var a = []; for (var k = 0; k < doc.numPages; k++) a.push(pageText(doc, k)); return Promise.all(a); }
  function pickPage(doc, lit) {
    var box = $('mlp-pages'), grid = $('mlp-pgrid'), N = doc.numPages, done = false, best = 1, bs = 0;
    if (view3d) setView('plan');
    grid.innerHTML = ''; box.hidden = false;
    $('mlp-pmsg').textContent = 'В файле ' + N + ' стр. ' + (lit ? 'Выберите лист, где нарисованы светильники (план освещения, привязка светильников).' : 'Выберите лист с планом освещения — по нему сразу перенесём светильники. Если его нет — обмерный план без мебели.');
    root.querySelector('.plan').scrollIntoView({ behavior: 'smooth', block: 'start' });
    var btns = [];
    for (var i = 1; i <= N; i++) {
      var b = document.createElement('button'); b.type = 'button'; b.className = 'pg'; b.dataset.n = i;
      b.innerHTML = '<span class="ph"></span><span class="pn">' + i + '</span>'; grid.appendChild(b); btns.push(b);
    }
    return new Promise(function (ok, no) {
      function finish(n) { if (done) return; done = true; box.hidden = true; grid.innerHTML = ''; n ? ok(n) : no('cancel'); }
      grid.onclick = function (e) { var b = e.target.closest('.pg'); if (b) finish(+b.dataset.n); };
      $('mlp-pcancel').onclick = function () { finish(0); };
      // по порядку: текст листа (подсветка подходящего обновляется по ходу) и миниатюра
      function mark(n, L) {
        btns.forEach(function (b, k) { b.classList.remove('best'); b.querySelector('.pn').textContent = k + 1; });
        btns[n - 1].classList.add('best'); btns[n - 1].querySelector('.pn').textContent = n + (lit || L ? ' · план освещения' : ' · похоже на план');
      }
      // сначала текст всех листов (быстро) — подсветка сразу верная, потом миниатюры
      var p = Promise.resolve();
      btns.forEach(function (b, k) {
        p = p.then(function () {
          if (done) return;
          // для обводки лист освещения лучше обмерного: стены найдём на обмерном, а светильники уже на месте
          return pageText(doc, k).then(function (o) {
            var s = lit ? o.L : o.L >= 3 ? 5 + o.L : o.W; if (s > bs) { bs = s; best = k + 1; mark(best, o.L >= 3); }
          });
        });
      });
      btns.forEach(function (b, k) {
        p = p.then(function () {
          if (done) return;
          return doc.getPage(k + 1).then(function (pg) {
            return Promise.resolve().then(function () {
              if (done) return;
              var v1 = pg.getViewport({ scale: 1 }), vp = pg.getViewport({ scale: 220 / Math.max(v1.width, v1.height) });
              var c = document.createElement('canvas'), x = c.getContext('2d'); c.width = Math.round(vp.width); c.height = Math.round(vp.height);
              x.fillStyle = '#fff'; x.fillRect(0, 0, c.width, c.height);
              return pg.render({ canvasContext: x, viewport: vp, intent: 'print' }).promise.then(function () { if (!done) b.replaceChild(c, b.firstChild); });
            });
          }).catch(function () {});
        });
      });
    });
  }
  // opt.add — новая комната квартиры по тому же плану: уже обведённые комнаты видны бледно, масштаб известен
  function startTrace(img, opt) {
    opt = opt || {};
    if (view3d) setView('plan');
    var mine = rooms.filter(function (r) { return r.bg && r.bg.img === img && (opt.add || r !== st); });
    tr = { img: img, pts: [], closed: false, sel: -1, axis: null, ortho: $('mlp-tortho').checked, hov: null, cw: 0, auto: true, found: false,
      add: !!opt.add, mpp: mine.length ? mine[0].bg.mpp : 0, mpp0: mine.length ? mine[0].bg.mpp : 0, // mpp0 — масштаб других комнат (mpp бывает подставлен по подписям плана)
      others: mine.map(function (r) { var m = bgMatrix(r); return polyOf(r).map(function (p) { var q = m.transformPoint(new DOMPoint(p[0], p[1])); return [q.x, q.y]; }); }) };
    tr.h = Hist(function () { return { key: JSON.stringify([tr.pts, tr.closed, tr.sel, tr.axis]) }; },
      function (s) { var o = JSON.parse(s.key); tr.pts = o[0]; tr.closed = o[1]; tr.sel = o[2]; tr.axis = o[3]; tr.hov = null; trMsg(''); drawTrace(); traceUI(); });
    tr.h.rec();
    $('mlp-tlen').value = ''; $('mlp-tmsg').hidden = true;
    traceUI(); drawTrace();
    root.querySelector('.plan').scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
  function endTrace() { tr = null; tp = { ptrs: {}, mode: null }; cv.style.cursor = 'default'; traceUI(); sideMode(); update(); }
  // масштаб плана уже известен по другим комнатам — длину выбранной стены подставляем сами (пока клиент не ввёл свою)
  function trKnown() { if (tr.mpp && tr.closed && tr.sel >= 0 && !tr.typed) $('mlp-tlen').value = (Math.round(wallPx(tr.sel) * tr.mpp * 100) / 100).toFixed(2); }
  function fitTrace() {
    var cw = cv.clientWidth || 600, maxH = Math.min(640, (window.innerHeight || 800) * 0.72), pad = 10, iw = tr.img.width, ih = tr.img.height;
    var sc = Math.min((cw - 2 * pad) / iw, (maxH - 2 * pad) / ih);
    tr.cw = cw; tr.ch = Math.max(320, Math.round(ih * sc + 2 * pad)); tr.fit = tr.sc = sc;
    tr.ox = (cw - iw * sc) / 2; tr.oy = (tr.ch - ih * sc) / 2;
  }
  function trS(p) { return [tr.ox + p[0] * tr.sc, tr.oy + p[1] * tr.sc]; }  // картинка → экран
  function trI(s) { return [(s[0] - tr.ox) / tr.sc, (s[1] - tr.oy) / tr.sc]; } // экран → картинка
  function scr(e) { var r = cv.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; }
  function rot(p, a) { var c = Math.cos(a), s = Math.sin(a); return [p[0] * c + p[1] * s, -p[0] * s + p[1] * c]; } // в оси плана
  function unrot(p, a) { var c = Math.cos(a), s = Math.sin(a); return [p[0] * c - p[1] * s, p[0] * s + p[1] * c]; }
  var TOL = 8 * Math.PI / 180;
  // Оси плана задаёт первая стена (фото может быть чуть повёрнуто) — угол в пределах ±45°
  function axisOf(d) {
    var q = Math.PI / 2, m = ((Math.atan2(d[1], d[0]) % q) + q) % q;
    return m > q / 2 ? m - q : m;
  }
  // Прилипание: стена вдоль осей плана + угол на одной линии с уже поставленными
  function trSnap(q) {
    var n = tr.pts.length; if (!tr.ortho || !n) return q;
    var prev = tr.pts[n - 1], d = [q[0] - prev[0], q[1] - prev[1]], L = Math.hypot(d[0], d[1]); if (L < 1e-6) return q;
    var ax = tr.axis != null ? tr.axis : axisOf(d), u = rot(d, ax), lim = Math.sin(TOL), hz = false, vt = false;
    if (Math.abs(u[1]) / L < lim) { u[1] = 0; hz = true; } else if (Math.abs(u[0]) / L < lim) { u[0] = 0; vt = true; }
    if (!hz && !vt) return q;
    var P = rot(prev, ax), R = [P[0] + u[0], P[1] + u[1]], tol = 10 / tr.sc;
    for (var i = 0; i < n - 1; i++) {
      var A = rot(tr.pts[i], ax);
      if (hz && Math.abs(R[0] - A[0]) < tol) { R[0] = A[0]; break; }
      if (vt && Math.abs(R[1] - A[1]) < tol) { R[1] = A[1]; break; }
    }
    return unrot(R, ax);
  }
  function trHitPt(s) {
    var best = -1, bd = 14;
    tr.pts.forEach(function (p, i) { var q = trS(p), d = Math.hypot(q[0] - s[0], q[1] - s[1]); if (d < bd) { bd = d; best = i; } });
    return best;
  }
  function trHitWall(s) {
    var n = tr.pts.length, best = -1, bd = 14;
    for (var i = 0; i < n; i++) {
      var a = trS(tr.pts[i]), b = trS(tr.pts[(i + 1) % n]), dx = b[0] - a[0], dy = b[1] - a[1], L2 = dx * dx + dy * dy || 1;
      var t = Math.max(0, Math.min(1, ((s[0] - a[0]) * dx + (s[1] - a[1]) * dy) / L2)), d = Math.hypot(a[0] + t * dx - s[0], a[1] + t * dy - s[1]);
      if (d < bd) { bd = d; best = i; }
    }
    return best;
  }
  function wallPx(i) { var n = tr.pts.length, a = tr.pts[i], b = tr.pts[(i + 1) % n]; return Math.hypot(b[0] - a[0], b[1] - a[1]); }
  function trMpp() { var L = num($('mlp-tlen').value); return tr.closed && tr.sel >= 0 && L > 0 ? L / wallPx(tr.sel) : 0; }
  function trMsg(t) { $('mlp-tmsg').textContent = t || ''; $('mlp-tmsg').hidden = !t; }
  function trZoom(s, k) {
    var nsc = Math.max(tr.fit * 0.5, Math.min(tr.fit * 12, tr.sc * k)), p = trI(s);
    tr.sc = nsc; tr.ox = s[0] - p[0] * nsc; tr.oy = s[1] - p[1] * nsc;
  }
  function drawTrace() {
    if ((cv.clientWidth || 600) !== tr.cw) fitTrace();
    var dpr = window.devicePixelRatio || 1, cw = tr.cw, ch = tr.ch, P = tr.pts.map(trS), n = P.length;
    cv.style.height = ch + 'px'; cv.width = Math.round(cw * dpr); cv.height = Math.round(ch * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.fillStyle = '#f4f4f4'; ctx.fillRect(0, 0, cw, ch);
    ctx.imageSmoothingEnabled = true; ctx.drawImage(tr.img, tr.ox, tr.oy, tr.img.width * tr.sc, tr.img.height * tr.sc);
    if (tr.fx) { drawFx(); return; }
    (tr.others || []).forEach(function (o) {
      ctx.beginPath(); o.map(trS).forEach(function (p, i) { i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]); }); ctx.closePath();
      ctx.fillStyle = 'rgba(46,125,50,.14)'; ctx.fill(); ctx.strokeStyle = 'rgba(46,125,50,.7)'; ctx.lineWidth = 1.5; ctx.stroke();
    });
    if (!n) return;
    ctx.beginPath(); P.forEach(function (p, i) { i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]); });
    if (tr.closed) { ctx.closePath(); ctx.fillStyle = 'rgba(229,57,53,.12)'; ctx.fill(); }
    ctx.strokeStyle = '#e53935'; ctx.lineWidth = 2; ctx.stroke();
    if (!tr.closed && tr.hov) {
      var h = trS(tr.hov); ctx.setLineDash([6, 4]); ctx.beginPath(); ctx.moveTo(P[n - 1][0], P[n - 1][1]); ctx.lineTo(h[0], h[1]); ctx.stroke(); ctx.setLineDash([]);
      ctx.beginPath(); ctx.arc(h[0], h[1], 4, 0, 7); ctx.fillStyle = '#e53935'; ctx.fill();
    }
    if (tr.closed && tr.sel >= 0) {
      var a = P[tr.sel], b = P[(tr.sel + 1) % n]; ctx.strokeStyle = '#1565c0'; ctx.lineWidth = 5;
      ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke();
    }
    var mpp = trMpp();
    if (mpp) {
      ctx.font = '600 12px Arial'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.lineJoin = 'round';
      P.forEach(function (p, i) {
        var q = P[(i + 1) % n], t = fmt(wallPx(i) * mpp, 2) + ' м';
        ctx.lineWidth = 4; ctx.strokeStyle = '#fff'; ctx.strokeText(t, (p[0] + q[0]) / 2, (p[1] + q[1]) / 2);
        ctx.fillStyle = i === tr.sel ? '#1565c0' : '#000'; ctx.fillText(t, (p[0] + q[0]) / 2, (p[1] + q[1]) / 2);
      });
    }
    P.forEach(function (p, i) {
      var r = i === 0 && !tr.closed && n >= 3 ? 7 : 5;
      ctx.fillStyle = '#fff'; ctx.strokeStyle = '#e53935'; ctx.lineWidth = 2; ctx.fillRect(p[0] - r, p[1] - r, 2 * r, 2 * r); ctx.strokeRect(p[0] - r, p[1] - r, 2 * r, 2 * r);
    });
  }
  function traceUI() {
    var on = !!tr;
    $('mlp-rtabs').hidden = on; cv.style.touchAction = on ? 'none' : 'pan-y'; if (on) { $('mlp-start').hidden = true; $('mlp-msg').hidden = true; $('mlp-chk').hidden = true; dockShow(); } else if (fresh) $('mlp-start').hidden = false;
    $('mlp-tbar').hidden = !on;
    root.querySelector('.views').hidden = on; $('mlp-tools2d').hidden = on; $('mlp-hint2d').hidden = on;
    $('mlp-legend').hidden = on || (view3d && mode3d === 'real');
    $('mlp-trace').textContent = st.bg ? 'Загрузить другой план' : 'Загрузить план (PDF, фото)';
    $('mlp-fxlist').hidden = !(on && tr.fx);
    if (!on) return;
    if (tr.fx) { fxUI(); return; }
    ['mlp-tundo', 'mlp-tredo', 'mlp-treset'].forEach(function (id) { $(id).hidden = false; }); $('mlp-tdone').textContent = 'Готово';
    var src = tr.autoMpp === 'sheet-dims' ? 'масштаб — по размерам стен на чертеже (сошлись ' + tr.autoN + ' ' + plural(tr.autoN, 'комната', 'комнаты', 'комнат') + ')'
      : tr.autoMpp === 'dims' ? 'масштаб — по размерам стен на чертеже'
      : tr.autoMpp === 'sheet-area' || tr.autoMpp === 'area' ? 'масштаб — по площадям, подписанным на чертеже (сверьте длину одной стены)' : 'масштаб — как у других комнат';
    $('mlp-tstep').innerHTML = (tr.closed && tr.mpp && !tr.typed
      ? '<b>Шаг 2 из 2.</b> ' + (tr.found ? 'Стены найдены автоматически, ' + src + '. ' : src[0].toUpperCase() + src.slice(1) + '. ') +
        'Проверьте контур (углы можно перетащить) и длины стен, нажмите «Готово». Если длина неверна — нажмите на стену и введите свою.'
      : tr.closed
      ? (tr.found ? '<b>Шаг 2 из 2.</b> Стены найдены автоматически — проверьте контур: углы можно перетащить, лишний убрать двойным щелчком, не та комната — «Заново». ' : '<b>Шаг 2 из 2.</b> ') +
        'Нажмите на стену, длину которой знаете (она выделится синим), и введите её длину — по ней определится масштаб. Сверьте подписи остальных стен.'
      : tr.auto ? '<b>Шаг 1 из 2.</b> Нажмите внутри нужной комнаты — стены найдутся сами. Если план сложный, обведите углы вручную.'
      : '<b>Шаг 1 из 2.</b> Нажимайте по углам комнаты по порядку, по внутренней стороне стен. Чтобы замкнуть контур, нажмите на первую точку.') +
      (tr.closed ? areaNote(tr) + infoNote(tr) : '');
    $('mlp-tmode').hidden = tr.closed || (!tr.auto && tr.pts.length > 0);
    $('mlp-tmode').textContent = tr.auto ? 'Обвести вручную' : 'Найти стены автоматически';
    $('mlp-tortho').parentNode.hidden = tr.auto && !tr.closed;
    $('mlp-tlenrow').hidden = $('mlp-tdone').hidden = !tr.closed;
    $('mlp-tdone').disabled = !trMpp();
    var c = tr.h.can(); $('mlp-tundo').disabled = !c[0]; $('mlp-tredo').disabled = !c[1];
  }
  function trDown(e) {
    e.preventDefault(); try { cv.setPointerCapture(e.pointerId); } catch (x) {}
    var s = scr(e); tp.ptrs[e.pointerId] = s;
    var ids = Object.keys(tp.ptrs);
    if (ids.length === 2) {
      var a = tp.ptrs[ids[0]], b = tp.ptrs[ids[1]];
      tp.mode = 'pinch'; tp.d = Math.hypot(a[0] - b[0], a[1] - b[1]) || 1; tp.sc = tr.sc;
      tp.m = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]; tp.anchor = trI(tp.m);
      return;
    }
    if (ids.length > 2) return;
    tp.mode = 'tap'; tp.start = s; tp.idx = trHitPt(s); tp.o = [tr.ox, tr.oy];
  }
  function trMove(e) {
    var s = scr(e);
    if (tp.ptrs[e.pointerId]) tp.ptrs[e.pointerId] = s;
    if (tp.mode === 'pinch') {
      var ids = Object.keys(tp.ptrs); if (ids.length < 2) return;
      var a = tp.ptrs[ids[0]], b = tp.ptrs[ids[1]], m = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
      tr.sc = Math.max(tr.fit * 0.5, Math.min(tr.fit * 12, tp.sc * Math.hypot(a[0] - b[0], a[1] - b[1]) / tp.d));
      tr.ox = m[0] - tp.anchor[0] * tr.sc; tr.oy = m[1] - tp.anchor[1] * tr.sc;
      drawTrace(); return;
    }
    if (tp.mode) {
      if (tp.mode === 'tap' && Math.hypot(s[0] - tp.start[0], s[1] - tp.start[1]) > 6) tp.mode = tp.idx >= 0 ? 'drag' : 'pan';
      if (tp.mode === 'drag') { tr.pts[tp.idx] = trI(s); drawTrace(); }
      else if (tp.mode === 'pan') { tr.ox = tp.o[0] + s[0] - tp.start[0]; tr.oy = tp.o[1] + s[1] - tp.start[1]; drawTrace(); }
      return;
    }
    var over = trHitPt(s) >= 0 || (tr.closed && trHitWall(s) >= 0);
    cv.style.cursor = over ? 'pointer' : 'crosshair';
    if (!tr.closed && tr.pts.length && e.pointerType === 'mouse') { tr.hov = trSnap(trI(s)); drawTrace(); }
  }
  function trUp(e) {
    delete tp.ptrs[e.pointerId];
    var mode = tp.mode;
    if (mode === 'pinch') { if (!Object.keys(tp.ptrs).length) tp.mode = null; return; } // оставшийся палец точку не ставит
    tp.mode = null;
    if (mode === 'tap' && e.type === 'pointerup') trTap(tp.start, tp.idx);
    if (mode === 'drag' && tr.closed && !M.isSimple(tr.pts)) trMsg('Стены пересекаются — передвиньте точку.');
    tr.h.rec(); drawTrace(); traceUI();
  }
  // План — лист освещения: стены ищем на обмерном листе того же PDF, совмещённом с ним (x_осв = s · x_обм + t).
  // Готовим заранее, сразу после открытия; null — обмерного нет или он не совместился
  function wallPrep(img) {
    if (!img._pdf || !img._pdf.wall) return Promise.resolve(null);
    if (!img._wallP) img._wallP = pdfPage(img._pdf.doc, img._pdf.wall)
      .then(function (c) { return work('fix.sheets', [c, img]).then(function (R) { return R && R.rev < 3.8 ? { c: c, R: R } : null; }); })
      .catch(function () { return null; });
    return img._wallP;
  }
  // Стены ищутся на картинке ≤ 1000 px (autowall: MAXW): уменьшаем здесь, как это делает autowall, — в фоновом
  // потоке уменьшение другое, и тонкие стены теряются. Точки — туда и обратно
  function awSmall(c) {
    if (!c._aw) {
      var k = Math.min(1, 1000 / Math.max(c.width, c.height)), s = document.createElement('canvas');
      s.width = Math.max(1, Math.round(c.width * k)); s.height = Math.max(1, Math.round(c.height * k));
      var x = s.getContext('2d'); x.fillStyle = '#fff'; x.fillRect(0, 0, s.width, s.height); x.drawImage(c, 0, 0, s.width, s.height);
      c._aw = { c: s, k: k };
    }
    return c._aw;
  }
  // подписи площадей стираются перед поиском стен (autowall: eraseText) — надписи листа в пикселях уменьшенной картинки
  function awDetect(c, p) {
    var S = awSmall(c);
    if (!S.labP) S.labP = c._pdf ? pageLabels(c).then(function (L) {
      return L.map(function (o) { return { s: o.s, x: o.x * S.k, y: o.y * S.k, ux: o.ux, uy: o.uy, h: o.h * S.k, w: o.w * S.k }; });
    }).catch(function () { return null; }) : Promise.resolve(null);
    return S.labP.then(function (L) { return work('aw.detect', [S.c, [p[0] * S.k, p[1] * S.k], L ? { text: L } : {}]); }).then(function (r) {
      if (r && r.pts) r.pts = r.pts.map(function (q) { return [q[0] / S.k, q[1] / S.k]; });
      return r;
    });
  }
  function wallDetect(img, p) {
    return wallPrep(img).then(function (W) {
      var R = W && W.R;
      return (W ? awDetect(W.c, [(p[0] - R.tx) / R.s, (p[1] - R.ty) / R.s]) : Promise.resolve(null)).then(function (r) {
        if (r && r.pts) { r.pts = r.pts.map(function (q) { return [q[0] * R.s + R.tx, q[1] * R.s + R.ty]; }); return r; }
        return awDetect(img, p);
      });
    });
  }
  // Надписи листа PDF в пикселях картинки плана: { s, x, y (середина), ux, uy (направление строки), h }. План —
  // лист освещения: добавляем надписи обмерного листа (площади, размеры стен там), переведённые на этот лист
  function pageLabels(c) {
    return c._pdf.doc.getPage(c._pdf.n).then(function (pg) {
      var V = pg.getViewport({ scale: 1 }), k = c._pdf.k || c.width / V.width;
      return pg.getTextContent().then(function (tc) {
        return tc.items.filter(function (o) { return o.str && o.str.trim(); }).map(function (o) {
          var m = o.transform, p = V.convertToViewportPoint(m[4], m[5]), a = Math.atan2(m[1], m[0]), ux = Math.cos(a), uy = -Math.sin(a), h = Math.hypot(m[2], m[3]);
          // от начала строки — к середине: вдоль на полширины, вверх (поперёк) на треть высоты
          return { s: o.str.replace(/[À-ÿ]/g, function (ch) { return String.fromCharCode(ch.charCodeAt(0) - 0xc0 + 0x410); }).trim(),
            x: (p[0] + ux * o.width / 2 + uy * h * 0.35) * k, y: (p[1] + uy * o.width / 2 - ux * h * 0.35) * k, ux: ux, uy: uy, h: h * k, w: o.width * k };
        });
      });
    });
  }
  // Обмерный лист в паре с листом освещения: для стен совмещение строгое (wallPrep); для подписей хватает и
  // неточного (± толщина стены), если листы одного масштаба — так почти всегда (тонкие штрихованные стены
  // строгую проверку не проходят). null — обмерного нет
  function wallLoose(img) {
    if (!img._pdf || !img._pdf.wall) return Promise.resolve(null);
    if (!img._wallL) img._wallL = wallPrep(img).then(function (W) {
      return W || pdfPage(img._pdf.doc, img._pdf.wall).then(function (c) {
        return work('fix.sheets', [c, img, [0.96, 1.04]]).then(function (R) { return R && R.rev < 4 ? { c: c, R: R } : null; });
      });
    }).catch(function () { return null; });
    return img._wallL;
  }
  function planLabels(img) {
    if (!img._pdf) return Promise.resolve([]);
    if (!img._labP) img._labP = Promise.all([pageLabels(img), wallLoose(img)]).then(function (a) {
      var L = a[0], W = a[1]; if (!W) return L;
      return pageLabels(W.c).then(function (L2) {
        var R = W.R; return L.concat(L2.map(function (o) { return { s: o.s, x: o.x * R.s + R.tx, y: o.y * R.s + R.ty, ux: o.ux, uy: o.uy, h: o.h * R.s }; }));
      });
    }).catch(function () { return []; });
    return img._labP;
  }
  // Масштаб всего чертежа (м на пиксель картинки плана): комнаты с подписанной площадью обводятся сами и голосуют
  // (autowall: sheetMpp); подписи площадей обычно на обмерном листе — считаем там и переводим. null — не вышло
  function drawMpp(img) {
    if (!img._pdf) return Promise.resolve(null);
    if (!img._mppP) img._mppP = wallLoose(img).then(function (W) {
      var c = W ? W.c : img, k = W ? W.R.s : 1;
      return pageLabels(c).then(function (L) {
        var S = awSmall(c), Ls = L.map(function (o) { return { s: o.s, x: o.x * S.k, y: o.y * S.k, ux: o.ux, uy: o.uy, h: o.h * S.k, w: o.w * S.k }; });
        return work('aw.sheetMpp', [S.c, Ls, 8]).then(function (r) { return r && { mpp: r.mpp * S.k / k, n: r.n, src: r.src }; });
      });
    }).catch(function () { return null; });
    return img._mppP;
  }
  // Масштаб и площадь комнаты по подписям плана. Масштаб ещё не задан — подставляем: по всему чертежу (надёжнее),
  // иначе по этой комнате; клиент видит длины стен и может поправить. Задан — только сверяем площадь
  function scaleCheck(t) {
    var wait = !t.mpp; if (wait && t.img._pdf) trMsg('Определяем масштаб по размерам на чертеже…');
    (window.MLPAutoWall ? Promise.resolve() : loadScript(BASE + 'autowall.js' + VER))
      .then(function () { return Promise.all([planLabels(t.img), t.mpp ? null : drawMpp(t.img)]); })
      .then(function (a) {
        if (tr !== t || !t.closed) return;
        var L = a[0], D = a[1], S = L.length ? window.MLPAutoWall.scale(t.pts, L) : null; t.scl = S;
        // тип комнаты (норма освещённости) и высота потолка с чертежа — подставим при «Готово»
        t.info = L.length ? window.MLPAutoWall.roomInfo(t.pts, L) : null;
        if (!t.mpp && !t.typed) {
          var m = D ? D.mpp : S && S.mpp;
          if (m) {
            t.mpp = m; t.autoMpp = D ? 'sheet-' + D.src : S.src; t.autoN = D ? D.n : 0;
            // выделяем стену с подписанным размером — в поле будет длина, как на чертеже
            if (S && S.walls && S.walls.length) t.sel = S.walls.reduce(function (p, q) { return wallPx(q.i) > wallPx(p.i) ? q : p; }).i;
            trKnown();
          }
        }
        if (wait) trMsg('');
        drawTrace(); traceUI();
      }).catch(function () { if (tr === t && wait) trMsg(''); });
  }
  // площадь по контуру и по подписи на плане: сильно расходятся — контур, скорее всего, неточный
  // что возьмём с чертежа для комнаты: тип (норма) и высоту потолка
  function infoNote(t) {
    var I = t.info; if (!I || (I.kind < 0 && !I.H)) return '';
    var a = [];
    if (I.kind >= 0) a.push('помещение — ' + esc(I.name || ROOMS[I.kind][0]) + ' (норма ' + ROOMS[I.kind][1] + ' лк)');
    if (I.H) a.push('потолок ' + fmt(I.H, 2) + ' м');
    return ' <span class="tarea">По чертежу: ' + a.join(', ') + '.</span>';
  }
  function areaNote(t) {
    var S = t.scl, mpp = trMpp(); if (!S || !S.area || !mpp) return '';
    var a = M.area(t.pts) * mpp * mpp, d = a / S.area - 1;
    return ' <span class="tarea' + (Math.abs(d) > 0.07 ? ' bad' : '') + '">Площадь по контуру ' + fmt(a, 1) + ' м², по проекту ' + fmt(S.area, 1) + ' м²' +
      (Math.abs(d) > 0.07 ? ' — контур, похоже, неточный: проверьте углы.' : ' ✓') + '</span>';
  }
  // Автопоиск стен комнаты вокруг точки (autowall.js грузится при первом нажатии)
  function autoFind(p) {
    var t = tr; if (t.busy) return;
    t.busy = true; trMsg('Ищем стены…'); cv.style.cursor = 'progress';
    (window.MLPAutoWall ? Promise.resolve() : loadScript(BASE + 'autowall.js' + VER))
      .then(function () { return new Promise(function (ok) { setTimeout(ok, 30); }); }) // дать показать «Ищем стены…»
      .then(function () {
        return tr === t && wallDetect(t.img, p);
      }).then(function (r) {
        if (tr !== t || !r) return;
        if (!r.pts) {
          trMsg(r.error === 'edge'
            ? 'Не нашли замкнутую комнату: похоже, нажали снаружи, в стене разрыв или комната обрезана краем картинки. Нажмите в другом месте комнаты или обведите углы вручную.'
            : 'Не получилось распознать стены на этом плане. Обведите углы вручную — кнопка «Обвести вручную».');
          return;
        }
        t.pts = r.pts.map(function (q) { return [Math.round(q[0] * 10) / 10, Math.round(q[1] * 10) / 10]; });
        t.closed = true; t.found = true; t.axis = r.axis; t.hov = null;
        t.sel = 0; for (var i = 1; i < t.pts.length; i++) if (wallPx(i) > wallPx(t.sel)) t.sel = i;
        trKnown(); trMsg(''); t.h.rec(); drawTrace(); traceUI(); if (!t.mpp) $('mlp-tlen').focus();
        scaleCheck(t);
      }, function () { if (tr === t) trMsg('Не удалось загрузить распознавание — проверьте интернет или обведите углы вручную.'); })
      .then(function () { t.busy = false; if (tr === t) cv.style.cursor = 'crosshair'; });
  }
  function trTap(s, idx) {
    if (tr.fx) { fxTap(s); return; }
    if (!tr.closed && tr.auto && !tr.pts.length) { autoFind(trI(s)); return; }
    trMsg('');
    if (tr.closed) {
      var w = trHitWall(s); if (w < 0) return;
      tr.sel = w; trKnown(); $('mlp-tlen').focus(); return;
    }
    if (idx === 0 && tr.pts.length >= 3) {
      if (!M.isSimple(tr.pts)) { trMsg('Стены пересекаются — передвиньте точки или отмените последнюю.'); return; }
      tr.closed = true; tr.hov = null;
      tr.sel = 0; for (var i = 1; i < tr.pts.length; i++) if (wallPx(i) > wallPx(tr.sel)) tr.sel = i; // по умолчанию — самая длинная стена
      trKnown(); if (!tr.mpp) setTimeout(function () { $('mlp-tlen').focus(); }, 0);
      scaleCheck(tr);
      return;
    }
    if (idx >= 0) return;
    tr.pts.push(trSnap(trI(s)));
    if (tr.pts.length === 2) { var a = tr.pts[0], b = tr.pts[1]; tr.axis = axisOf([b[0] - a[0], b[1] - a[1]]); }
  }
  function trDbl(e) {
    var i = trHitPt(scr(e)); if (i < 0 || (tr.closed && tr.pts.length <= 3)) return;
    tr.pts.splice(i, 1); if (tr.pts.length < 2) tr.axis = null;
    if (tr.sel >= tr.pts.length) tr.sel = 0;
    tr.h.rec(); drawTrace(); traceUI();
  }
  function finishTrace() {
    var mpp = trMpp(); if (!mpp) return;
    var ax = tr.axis || 0, p0 = tr.pts[0];
    var poly = tr.pts.map(function (p) { var r = rot([p[0] - p0[0], p[1] - p0[1]], ax); return [r[0] * mpp, r[1] * mpp]; });
    var bb = M.bbox(poly);
    poly = poly.map(function (p) { return [Math.round((p[0] - bb.x0) * 100) / 100, Math.round((p[1] - bb.y0) * 100) / 100]; });
    if (!M.isSimple(poly)) { trMsg('Контур пересекает сам себя или слишком маленький — поправьте точки.'); return; }
    if (bb.w > 60 || bb.h > 60) { trMsg('Комната получается больше 60 м — проверьте длину стены.'); return; }
    var add = tr.add, sa = tr.scl && tr.scl.area, pa = M.area(tr.pts) * mpp * mpp, chk = sa && Math.abs(pa / sa - 1) > 0.07 ? 'Площадь по стенам ' + fmt(pa, 1) + ' м², а в проекте ' + fmt(sa, 1) + ' м². Проверьте стены на плане: углы можно перетащить.'
      : !tr.typed && (tr.autoMpp === 'sheet-area' || tr.autoMpp === 'area') ? 'Масштаб взят по подписанным площадям. Сверьте длину хотя бы одной стены с проектом.' : '';
    if (add) { var nr = newRoom(); rooms.push(nr); st = nr; all = false; }
    st.bg = { img: tr.img, mpp: mpp, ax: ax, p0: p0, sh: [bb.x0, bb.y0], show: true };
    $('mlp-bgshow').checked = true;
    st.shape = 'custom'; st.poly = poly; if (chk) st.chk = chk; else delete st.chk;
    // тип комнаты и высота потолка — с чертежа (клиент поправит в карточке, если не так)
    var I = tr.info;
    if (I && I.kind >= 0) { st.room = I.kind; st.E = ROOMS[I.kind][1] || st.E; }
    if (I && I.H) st.H = I.H;
    if (I && (I.kind >= 0 || I.H)) syncSide();
    if (add) { starterLights(); syncSide(); }
    tr = null; tp = { ptrs: {}, mode: null }; cv.style.cursor = 'default';
    traceUI(); sideMode(); renderDims(); renderGroups(); relayoutAll();
  }
  // ---------- Светильники из дизайн-проекта ----------
  // Лист со светильниками совмещаем с листом, по которому обведены комнаты, находим значки (автоматически
  // и по нажатию на образец), клиент проверяет метки и типы, переносим — светильники встают по местам в комнатах.
  var FIXK = [['spot', 'Спот, софит'], ['pendant', 'Люстра, подвес'], ['ceiling', 'Плафон'], ['wall', 'Бра'], ['off', 'Не светильник']];
  var FXC = ['#00c853', '#2962ff', '#ff6d00', '#d500f9', '#00b8d4', '#c51162'];
  function startFix() {
    var img = planImg(); if (!img || tr) return;
    var btn = root.querySelector('[data-rt="fix"]'); if (btn) { btn.disabled = true; btn.textContent = 'Открываем лист…'; }
    var p = img._pdf && img._pdf.lit ? Promise.resolve(img) : img._pdf
      ? (img._pdf.doc.numPages > 1 ? pickPage(img._pdf.doc, true) : Promise.resolve(img._pdf.n)).then(function (n) { return n === img._pdf.n ? img : pdfPage(img._pdf.doc, n); })
      : new Promise(function (ok, no) { // план был картинкой — лист со светильниками загружают отдельно
        var inp = $('mlp-ffile'); inp.value = '';
        inp.onchange = function () { var fl = inp.files && inp.files[0]; if (!fl) { no('cancel'); return; } loadPlan(fl, true).then(ok, no); };
        inp.click(); setTimeout(function () { if (btn) { btn.disabled = false; btn.textContent = 'Светильники из проекта'; } }, 1500);
      });
    p.then(function (lim) { fixTrace(img, lim); }, function (e) { if (e !== 'cancel') alert('Не удалось открыть лист. Подойдёт PDF дизайн-проекта или картинка с планом светильников.'); renderTabs(); });
  }
  function fixTrace(img, lim) {
    startTrace(lim, { fx: true });
    var t = tr; t.fx = { src: img, groups: [], busy: true }; t.auto = false;
    trMsg('Совмещаем лист с комнатами и ищем светильники…'); traceUI(); drawTrace();
    (window.MLPFix ? Promise.resolve() : loadScript(BASE + 'fixtures.js' + VER))
      .then(function () { return new Promise(function (ok) { setTimeout(ok, 40); }); })
      .then(function () {
        if (tr !== t) return;
        var mine = rooms.filter(function (r) { return r.bg && r.bg.img === img; });
        var polys = mine.map(function (r) { var m = bgMatrix(r); return polyOf(r).map(function (p) { var q = m.transformPoint(new DOMPoint(p[0], p[1])); return [q.x, q.y]; }); });
        // стены в радиусе 4 м вокруг обведённых комнат
        return (lim === img ? Promise.resolve({ s: 1, tx: 0, ty: 0, score: 0 }) : work('fix.register', [polys, img, lim, 4 / mine[0].bg.mpp])).then(function (R) {
        if (tr !== t) return;
        if (!R) { trMsg('Не удалось совместить этот лист с планом комнат. Попробуйте другой лист.'); return; }
        t.fx.reg = R; t.fx.rooms = mine; t.fx.polys = polys; t.fx.ppm = R.s / mine[0].bg.mpp; // пикселей листа на метр
        // PDF: тот же лист без линий и спецификация с него
        if (lim._pdf) return Promise.all([pdfPage(lim._pdf.doc, lim._pdf.n, true), specAny(lim._pdf.doc, lim._pdf.n)])
          .then(function (a) {
            t.fx.ns = a[0]; t.fx.spec = a[1].rows;
            // ведомость на другом листе — значки берём с его картинки, а образцы на листе освещения не ищем
            if (a[1].key.length) { t.fx.leg = window.MLPFix.legend(lim, a[1].key, lim._pdf.k, a[1].rows); return; }
            if (!a[1].rows.length) return;
            return (a[1].n === lim._pdf.n ? Promise.resolve(lim) : pdfPage(lim._pdf.doc, a[1].n)).then(function (sp) {
              t.fx.leg = window.MLPFix.legend(sp, a[1].rows, sp._pdf.k); if (sp !== lim) t.fx.leg.table = null;
            });
          }, function () {});
        });
      })
      .then(function () {
        if (tr !== t || !t.fx.reg) return;
        // сколько спотов и софитов по ведомости — по этому выбирается порог цвета
        var need = (t.fx.spec || []).reduce(function (s, r) { return r.kind === 'spot' ? s + r.n : s; }, 0);
        var kinds = (t.fx.spec || []).reduce(function (o, r) { o[r.kind] = (o[r.kind] || 0) + r.n; return o; }, {});
        trMsg('Ищем светильники на листе… (до полуминуты на больших проектах)');
        return fxFind({ lim: lim, ns: t.fx.ns, ppm: t.fx.ppm, need: need, L: t.fx.leg && t.fx.leg.syms.length ? t.fx.leg : null, kinds: kinds }).then(function (r) {
          if (tr !== t) return;
          // значки ищем на листе без линий, если там их не меньше половины (у некоторых проектов сами значки — линии)
          // и самая большая серия одинаковых значков не меньше: мусор (обрывки линий) — много мелких групп
          var inRooms = function (A) { return A.reduce(function (s, g) { return s + g.pts.filter(function (p) { return fxWhere(t, p); }).length; }, 0); };
          var big = function (G) { return G.reduce(function (m, g) { return Math.max(m, g.pts.length); }, 0); };
          t.fx.useNs = !!r.B && inRooms(r.B) >= 0.5 * inRooms(r.A) && big(r.B) >= big(r.A);
          // по ведомости (если есть условные знаки) — тип, название и количество каждой метки
          var G = t.fx.useNs ? (r.CB || r.B) : (r.CA || r.A);
          // люстры ведомость узнала — остальные «крупные знаки» (уголки проёмов, повторы мебели) сразу выключены
          var known = G.some(function (g) { return g.legend && g.kind === 'pendant'; });
          G.forEach(function (g) { fxAdd(t, g, g.legend || (g.kind === 'spot' ? g.pts.length >= 8 : !(known && g.kind === 'pendant'))); });
          trMsg(t.fx.groups.length ? '' : 'Значки светильников автоматически не нашлись — нажмите на любой значок светильника на листе, найдём все такие же.');
        });
      }, function () { if (tr === t) trMsg('Не удалось загрузить распознавание — проверьте интернет.'); })
      .then(function () { if (tr === t) { t.fx.busy = false; traceUI(); drawTrace(); } });
  }
  // Тяжёлое распознавание (совмещение листов, стены, масштаб, светильники — секунды и десятки секунд) — в фоновом
  // потоке, чтобы страница не замирала. Поток — из Blob (скрипты лежат на другом домене, importScripts так можно);
  // картинки уходят туда как ImageBitmap, там рисуются на OffscreenCanvas. Нет поддержки или ошибка — считаем здесь же.
  // fn: 'fix.<функция MLPFix>' | 'aw.<функция MLPAutoWall>'; args — как у функции (canvas можно и внутри объекта)
  // ?mlpsync=1 — без потока (тесты в headless Chrome: там виртуальное время, а поток считает в настоящем)
  var wk = { w: null, off: /[?&]mlpsync=1/.test(location.search), n: 0, cb: {} };
  function workSync(fn, args) {
    var f = fn.split('.'), need = f[0] === 'fix' ? ['MLPFix', 'fixtures.js'] : ['MLPAutoWall', 'autowall.js'];
    return (window[need[0]] ? Promise.resolve() : loadScript(BASE + need[1] + VER))
      .then(function () { return new Promise(function (ok) { setTimeout(ok, 20); }); })
      .then(function () { return window[need[0]][f[1]].apply(null, args); });
  }
  function work(fn, args) {
    if (wk.off || typeof Worker === 'undefined' || typeof OffscreenCanvas === 'undefined' || !window.createImageBitmap) return workSync(fn, args);
    var isC = function (v) { return v && typeof v.getContext === 'function'; };
    var bm = function (v) {
      if (isC(v)) return createImageBitmap(v);
      if (v && typeof v === 'object' && !Array.isArray(v) && Object.keys(v).some(function (k) { return isC(v[k]); })) {
        var o = {}, ks = Object.keys(v);
        return Promise.all(ks.map(function (k) { return bm(v[k]); })).then(function (a) { ks.forEach(function (k, i) { o[k] = a[i]; }); return o; });
      }
      return Promise.resolve(v);
    };
    return Promise.all(args.map(bm)).then(function (a) {
      if (!wk.w) {
        var abs = function (f) { return JSON.stringify(new URL(BASE + f + VER, location.href).href); };
        wk.w = new Worker(URL.createObjectURL(new Blob(['self.window = self; importScripts(' + abs('fixtures.js') + ', ' + abs('autowall.js') + ');' +
          'var M = { fix: self.MLPFix, aw: self.MLPAutoWall };' +
          'onmessage = function (e) { var q = e.data, r; try { var f = q.fn.split("."); r = { ok: M[f[0]][f[1]].apply(null, q.args) }; } catch (err) { r = { err: String(err) }; } postMessage({ id: q.id, r: r }); };'],
          { type: 'text/javascript' })));
        wk.w.onmessage = function (e) { var c = wk.cb[e.data.id]; delete wk.cb[e.data.id]; if (c) c(e.data.r); };
        // поток не поднялся (политика сайта, старый браузер) — дальше всё здесь
        wk.w.onerror = function (e) { if (e.preventDefault) e.preventDefault(); wk.off = true; var cs = wk.cb; wk.cb = {}; Object.keys(cs).forEach(function (k) { cs[k]({ err: 'worker' }); }); };
      }
      var id = ++wk.n;
      return new Promise(function (ok) { wk.cb[id] = ok; wk.w.postMessage({ id: id, fn: fn, args: a }); })
        .then(function (r) { if (r.err) { if (r.err === 'worker') wk.off = true; return workSync(fn, args); } return r.ok; });
    }).catch(function () { wk.off = true; return workSync(fn, args); });
  }
  function fxFind(q) { return work('fix.find', [q]); }
  // пиксель листа → комната и метры в ней (или null — вне комнат: легенда, таблицы, надписи)
  function fxWhere(t, p) {
    var R = t.fx.reg, o = new DOMPoint((p[0] - R.tx) / R.s, (p[1] - R.ty) / R.s);
    for (var i = 0; i < t.fx.rooms.length; i++) {
      var r = t.fx.rooms[i], q = bgMatrix(r).inverse().transformPoint(o);
      if (M.inside(q.x, q.y, polyOf(r))) return { r: r, m: [q.x, q.y] };
    }
    return null;
  }
  function fxAdd(t, g, on) {
    g.sheet = g.pts.length; // на всём листе — для сверки со спецификацией (она на всю квартиру)
    g.pts = g.pts.filter(function (p) { return fxWhere(t, p); });
    if (!g.pts.length) { // вся группа — в комнатах, которые не обводили: в список не идёт, но для сверки найдена
      if (on !== false) { var aw = t.fx.away || (t.fx.away = {}); aw[g.kind] = (aw[g.kind] || 0) + g.sheet; }
      return 0;
    }
    // эти же значки уже найдены другой группой — та группа заменяется новой
    t.fx.groups = t.fx.groups.filter(function (o) {
      var same = o.pts.filter(function (p) { return g.pts.some(function (q) { return Math.hypot(q[0] - p[0], q[1] - p[1]) < 6; }); }).length;
      return same < o.pts.length / 2;
    });
    g.on = on !== false; g.type = g.kind;
    var used = t.fx.groups.map(function (o) { return o.col; }); g.col = FXC.filter(function (c) { return used.indexOf(c) < 0; })[0] || FXC[t.fx.groups.length % FXC.length];
    t.fx.groups.push(g); return g.pts.length;
  }
  function drawFx() {
    var F = tr.fx; if (!F.reg) return;
    var R = F.reg, L = function (p) { return trS([p[0] * R.s + R.tx, p[1] * R.s + R.ty]); };
    ctx.lineWidth = 2; ctx.strokeStyle = 'rgba(0,160,0,.85)';
    F.polys.forEach(function (P) { ctx.beginPath(); P.forEach(function (p, i) { var q = L(p); i ? ctx.lineTo(q[0], q[1]) : ctx.moveTo(q[0], q[1]); }); ctx.closePath(); ctx.stroke(); });
    F.groups.forEach(function (g) {
      var on = g.on && g.type !== 'off', rr = Math.max(6, Math.max(g.w, g.h) * tr.sc / 2 + 3);
      ctx.lineWidth = on ? 2.5 : 1.5; ctx.strokeStyle = on ? g.col : 'rgba(110,110,110,.7)';
      g.pts.forEach(function (p) { var q = trS(p); ctx.strokeRect(q[0] - rr, q[1] - rr, 2 * rr, 2 * rr); });
    });
  }
  function fxTap(s) {
    var t = tr, F = t.fx; if (F.busy || !F.reg) return;
    // нажали на метку включённой группы — убрать её (лишняя); на серую (выключенную) или пустое место — искать такие же
    for (var j = 0; j < F.groups.length; j++) {
      var g = F.groups[j], rr = Math.max(10, Math.max(g.w, g.h) * t.sc / 2 + 4);
      if (!g.on || g.type === 'off') continue;
      for (var i = 0; i < g.pts.length; i++) {
        var q = trS(g.pts[i]);
        if (Math.abs(q[0] - s[0]) <= rr && Math.abs(q[1] - s[1]) <= rr) { g.pts.splice(i, 1); if (g.sheet) g.sheet--; if (!g.pts.length) F.groups.splice(j, 1); trMsg(''); traceUI(); drawTrace(); return; }
      }
    }
    F.busy = true; trMsg('Ищем такие же значки…'); cv.style.cursor = 'progress';
    setTimeout(function () {
      if (tr !== t) return;
      var g2 = F.useNs ? window.MLPFix.byClick(F.ns, trI(s), F.ppm) : null;
      if (!g2 || !g2.pts.length) g2 = window.MLPFix.byClick(t.img, trI(s), F.ppm);
      var n = g2 ? fxAdd(t, g2, true) : 0;
      trMsg(n ? 'Нашли ' + n + ' ' + plural(n, 'такой значок', 'таких значка', 'таких значков') + ' в комнатах. Лишние метки убираются нажатием, тип группы — в списке.'
        : 'Здесь не нашли значок светильника — нажмите точно на значок (можно приблизить колесом или двумя пальцами).');
      F.busy = false; cv.style.cursor = 'crosshair'; traceUI(); drawTrace();
    }, 30);
  }
  function fxUI() {
    var F = tr.fx, N = F.groups.reduce(function (a, g) { return a + (g.on && g.type !== 'off' ? g.pts.length : 0); }, 0);
    ['mlp-tundo', 'mlp-tredo', 'mlp-treset', 'mlp-tmode', 'mlp-tlenrow'].forEach(function (id) { $(id).hidden = true; }); $('mlp-tortho').parentNode.hidden = true;
    $('mlp-tstep').innerHTML = '<b>Светильники из проекта.</b> ' + (!F.reg ? 'Совмещаем лист с комнатами…'
      : 'Зелёные контуры — ваши комнаты. Проверьте метки: лишнюю уберите нажатием на неё; не отмечен какой-то светильник — нажмите на его значок, найдём все такие же. Укажите тип каждой группы и нажмите «Перенести в комнаты».');
    $('mlp-fxlist').innerHTML = F.groups.map(function (g, i) {
      return '<div class="fxrow"><span class="sw2" style="border:2.5px solid ' + g.col + '"></span><span>' + g.pts.length + ' шт.</span><select data-fx="' + i + '">' +
        FIXK.map(function (k) { return '<option value="' + k[0] + '"' + ((g.on ? g.type : 'off') === k[0] ? ' selected' : '') + '>' + k[1] + '</option>'; }).join('') + '</select>' +
        (g.name ? '<span class="fxname" title="' + esc(g.name) + '">' + esc(g.name) + '</span>' : '') + '</div>';
    }).join('') + fxSpecHTML(F);
    $('mlp-tdone').hidden = false; $('mlp-tdone').textContent = 'Перенести в комнаты (' + N + ')'; $('mlp-tdone').disabled = !N || F.busy;
  }
  // Сверка со спецификацией листа: таблица — на всю квартиру, поэтому сравниваем с найденным на всём листе,
  // а сколько из этого в обведённых комнатах — отдельно. Пропуски и лишние метки видно сразу
  function fxSpecHTML(F) {
    if (!F.spec || !F.spec.length) return '';
    var NM = { spot: 'Споты, софиты', pendant: 'Люстры, подвесы', ceiling: 'Плафоны', wall: 'Бра' }, need = {}, names = {}, lin = 0;
    F.spec.forEach(function (r) {
      if (r.kind === 'linear') { lin += r.n; return; }
      need[r.kind] = (need[r.kind] || 0) + r.n; (names[r.kind] = names[r.kind] || []).push(r.name + ' — ' + r.n);
    });
    var got = {}, inR = {}; for (var ak in F.away || {}) got[ak] = F.away[ak];
    F.groups.forEach(function (g) {
      if (!g.on || g.type === 'off') return;
      got[g.type] = (got[g.type] || 0) + Math.max(g.sheet || 0, g.pts.length); inR[g.type] = (inR[g.type] || 0) + g.pts.length;
    });
    var rows = Object.keys(NM).filter(function (k) { return need[k] || got[k]; }).map(function (k) {
      var a = need[k] || 0, b = got[k] || 0, ok = a === b;
      return '<div class="fxspec' + (ok ? ' ok' : '') + '" title="' + esc((names[k] || ['нет в спецификации']).join('\n')) + '"><span>' + NM[k] + '</span><span>по таблице ' + a + ' · на листе ' + b +
        (ok ? ' ✓' : b < a ? ' — не нашли ' + (a - b) : ' — лишних ' + (b - a)) + ' · в ваших комнатах ' + (inR[k] || 0) + '</span></div>';
    }).join('');
    return '<div class="fxspecs"><b>Спецификация на листе (на всю квартиру)</b>' + rows + (lin ? '<div class="fxspec"><span>Ленты, линейные</span><span>' + lin + ' шт. — не переносятся, добавьте вручную</span></div>' : '') + '</div>';
  }
  // Перенос: в каждой комнате, где нашлись светильники, группы по типам с местами из проекта (мощность —
  // как у прежней группы того же типа, если была); в остальных комнатах ничего не меняем
  function fxApply() {
    var t = tr, F = t.fx, by = new Map(), n = 0;
    F.groups.forEach(function (g) {
      if (!g.on || g.type === 'off') return;
      g.pts.forEach(function (p) { var w = fxWhere(t, p); if (!w) return; var m = by.get(w.r) || {}; (m[g.type] = m[g.type] || []).push(w.m); by.set(w.r, m); });
    });
    by.forEach(function (types, r) {
      withRoom(r, function () {
        var old = st.groups.slice(); st.groups = [];
        ['pendant', 'ceiling', 'spot', 'wall'].forEach(function (k) {
          if (!types[k]) return;
          var prev = old.filter(function (o) { return o.type === k; })[0];
          addGroup(k); var g = st.groups[st.groups.length - 1], poly = makePoly();
          if (prev) ['mode', 'watts', 'lm', 'lamps', 'eff', 'drop', 'beam', 'mountH', 'prod', 'lamp', 'pw'].forEach(function (fl) { if (prev[fl] !== undefined) g[fl] = prev[fl]; });
          g.pos = types[k].map(function (p) { var q = [Math.round(p[0] * 100) / 100, Math.round(p[1] * 100) / 100]; return k === 'wall' ? M.snapToWall(poly, q[0], q[1], 0.08) : q; });
          g.count = g.pos.length; g.fixed = true; g.alt = null; n += g.count;
          g.note = 'Расставлено по дизайн-проекту. Измените количество или нажмите «Расставить автоматически» — расставим заново.';
        });
        relayoutSpots();
      });
    });
    tr = null; tp = { ptrs: {}, mode: null }; cv.style.cursor = 'default';
    traceUI(); sideMode();
    if (rooms.length > 1) openAll(); else { renderGroups(); update(); }
    var v = $('mlp-verdict'); v.textContent = 'Перенесено ' + n + ' ' + plural(n, 'светильник', 'светильника', 'светильников') + ' из проекта в ' + by.size + ' ' + plural(by.size, 'комнату', 'комнаты', 'комнат') + '. Проверьте мощность в каждой комнате — на плане её нет. ' + v.textContent;
  }
  cv.addEventListener('wheel', function (e) {
    if (!tr) return; e.preventDefault();
    trZoom(scr(e), Math.exp(-e.deltaY * 0.0015)); drawTrace();
  }, { passive: false });
  $('mlp-file').addEventListener('change', function () {
    var f = this.files && this.files[0], inp = this, btn = $('mlp-trace'); if (!f) return;
    btn.disabled = true; btn.textContent = 'Открываем план…';
    loadPlan(f).then(function (c) { startTrace(c); setTimeout(function () { wallPrep(c); }, 300); }, function (e) { if (e === 'cancel') return; alert('Не удалось открыть файл. Подойдёт фото или скан плана (JPG, PNG) или PDF.'); })
      .then(function () { btn.disabled = false; inp.value = ''; traceUI(); });
  });
  $('mlp-tlen').addEventListener('keydown', function (e) { if (e.key === 'Enter') finishTrace(); });

  // ---------- Пришли с карточки товара: ?svet=<номер товара>&art=<артикул> ----------
  // (на тестовом сайте номера товаров свои — там помогает артикул)
  // Комната с этим светильником: человек вводит размеры, количество считается под норму
  var ask = null;
  function askOpen() {
    var U = new URLSearchParams(location.search), id = U.get('svet'), art = (U.get('art') || '').trim(), T = ['spot', 'pendant', 'ceiling', 'wall']; if (!/^\d{5,20}$/.test(id || '')) return;
    var mine = dump() !== first;
    say('<span>Открываем светильник…</span>');
    Promise.all(T.map(shopLoad)).then(function (R) {
      var x, type, D; $('mlp-msg').hidden = true;
      [function (q) { return q.id === id; }, function (q) { return art && q.s === art; }].forEach(function (f) { R.forEach(function (d, i) { if (!x && (x = d.fix.filter(f)[0])) { type = T[i]; D = d; } }); });
      try { var u = new URL(location.href); u.searchParams.delete('svet'); u.searchParams.delete('art'); history.replaceState(null, '', u); } catch (e) {}
      if (!x) { say('<span>Этого светильника сейчас нет в каталоге. Выберите другой кнопкой «Выбрать из каталога Moonlight».</span>'); return; }
      clearTimeout(hT); histRec(); if (mine) LS(SK + '-prev', LS(SK));
      blank(); st.groups = []; st.gid = 0; addGroup(type);
      // лампа для начала — обычная, около 600 лм; рядом есть «Другая лампа»
      var L = D.lamps.filter(function (l) { return l.sock === x.sock; }).sort(function (a, b) { return Math.abs(a.lm - 600) - Math.abs(b.lm - 600); });
      setProd(st.groups[0], x, x.sock ? L[0] : null);
      ask = { x: x, g: st.groups[0].id }; started(); askRender(); askCount(); redo();
      if (mine) say('<span>Ваш прошлый расчёт сохранён.</span><button type="button" class="btn small ghost" data-mine>Вернуться к нему</button>');
    }, function () { say('<span>Каталог не загрузился. Проверьте интернет и обновите страницу.</span>'); });
  }
  function askRender() {
    var x = ask.x, f = function (k, l, a) { return '<div><label>' + l + '</label><input data-ak="' + k + '" type="number" inputmode="decimal" ' + a + ' value="' + st[k] + '"></div>'; };
    $('mlp-ask').innerHTML = '<div class="ask-h">' + thumb(x) + '<div><b>' + esc(x.n) + '</b><span>' + som(x.p) + ' · сколько таких нужно в вашу комнату</span></div><button type="button" class="x" data-askx aria-label="Закрыть">×</button></div>' +
      '<div class="ask-f"><div><label>Комната</label><select data-ak="room">' + opts(ROOMS, st.room) + '</select></div>' + f('a', 'Длина, м', 'step="0.1" min="0.5"') + f('b', 'Ширина, м', 'step="0.1" min="0.5"') + f('H', 'Потолок, м', 'step="0.05" min="1.8"') + '</div><div class="ask-r" id="mlp-askr" aria-live="polite"></div>';
    $('mlp-ask').hidden = false;
  }
  function askG() { return ask && rooms.length && st.groups.filter(function (g) { return g.id === ask.g && g.prod && g.prod.id === ask.x.id; })[0]; }
  // люстра — одна по центру, бра — пара; споты и плафоны — сколько нужно до нормы
  function askCount() {
    var g = askG(); if (!g || st.groups.length > 1) return; g.fixed = false;
    if (g.type === 'pendant' || g.type === 'wall') { g.count = g.type === 'wall' ? 2 : 1; relayout(g); return; }
    var top = g.type === 'spot' ? 40 : 9, room = { poly: makePoly(), H: st.H, wp: st.wp, refl: REFL[st.refl][1], kz: KZ[st.kz][1] }, sym = (M.symOptions(room.poly, []) || []).filter(function (o) { return o.neat && o.n <= top; }).map(function (o) { return o.n; });
    if (!sym.length) for (var n = 1; n <= top; n++) sym.push(n);
    if (sym.indexOf(1) < 0) sym.unshift(1);
    for (var i = 0; i < sym.length; i++) {
      g.count = sym[i]; relayout(g); var r = M.compute(room, lumsAll(), { fast: true });
      if (r.avg >= st.E && (r.u0 >= 0.4 || r.min >= 0.6 * st.E)) return;
    }
  }
  function askInput(t, e) {
    var k = t.dataset.ak, v = num(t.value);
    if (k === 'room') { st.room = +t.value; st.E = ROOMS[st.room][1] || st.E; }
    else { if (!(v >= (k === 'H' ? 1.8 : 0.5) && v <= (k === 'H' ? 30 : 60))) return; st[k] = v; }
    if (st.shape !== 'custom') st.poly = makePoly();
    syncSide(); renderDims(); askCount(); relayoutAll();
  }
  function askUpd() {
    var b = $('mlp-askr'), g = askG(); if (!ask || !b || all) return;
    if (!g) { ask = null; $('mlp-ask').hidden = true; return; }
    root.querySelectorAll('[data-ak]').forEach(function (el) { if (el !== document.activeElement) el.value = st[el.dataset.ak]; });
    var r = res, n = g.pos.length, ok = r.avg >= st.E * 0.9, w = function (k) { return { spot: plural(k, 'светильник', 'светильника', 'светильников'), pendant: plural(k, 'светильник', 'светильника', 'светильников'), ceiling: plural(k, 'светильник', 'светильника', 'светильников'), wall: 'бра' }[g.type]; };
    var t = '<b>' + n + ' ' + w(n) + '</b> — ' + fmt(r.avg) + ' лк при норме ' + fmt(st.E) + '. ';
    if (st.groups.length > 1) t += ok ? 'Вместе с остальными светильниками света хватает.' : 'Света пока мало — добавьте ещё.';
    else if (ok) t += r.u0 < 0.4 ? 'В среднем хватает, но по углам темнее — выручат споты или бра.' : r.avg > st.E * 1.8 ? 'Света с запасом, зато ровно по всей комнате.' : 'Этого достаточно.';
    else t += g.type === 'wall' ? 'Бра — дополнительный свет, основной добавьте отдельно.' : g.type === 'pendant' ? 'Одного не хватит: добавьте споты или бра' + (g.lamp ? ' либо поставьте лампы ярче.' : '.') : 'Для такой комнаты этого мало — добавьте другой свет' + (g.lamp ? ' или лампы ярче.' : '.');
    if (g.prod.man) t += ' Мощности в карточке нет, расчёт примерный — уточните её в списке светильников.';
    else if (g.prod.nl === false) t += ' Число ламп в карточке не указано — проверьте его в списке светильников.';
    else if (g.lamp) t += ' Посчитано с лампами «' + esc(g.lamp.n) + '» — их можно заменить.';
    b.className = 'ask-r ' + (ok && r.u0 >= 0.4 ? 'good' : 'warn'); b.innerHTML = t;
  }

  // ---------- Ввод ----------
  document.addEventListener('keydown', function (e) {
    if (!pk) return;
    if (e.key === 'Escape') { closePick(); return; }
    if (e.key !== 'Tab') return; // фокус не уходит за окно
    var L = [].filter.call(pk.el.querySelectorAll('button,input'), function (x) { return x.getClientRects().length; }), a = document.activeElement, i = L.indexOf(a);
    if (!L.length) return;
    if (i < 0 || (e.shiftKey ? i === 0 : i === L.length - 1)) { e.preventDefault(); L[e.shiftKey && i >= 0 ? L.length - 1 : 0].focus(); }
  });
  root.addEventListener('toggle', function (e) { var d = e.target; if (d.dataset && d.dataset.more) det[d.dataset.more] = d.open; }, true);
  root.addEventListener('click', function (e) {
    if (pk && pk.el.contains(e.target)) { pickClick(e.target); return; }
    var pb = e.target.closest('[data-pick],[data-unpick]');
    if (pb) {
      var pg = st.groups.filter(function (x) { return x.id === +pb.closest('.grp').dataset.g; })[0]; if (!pg) return;
      if (pb.hasAttribute('data-pick')) openPick(pg, pb.dataset.pick === 'lamp'); else { dropProd(pg); renderGroups(); update(); }
      return;
    }
    var nb = e.target.closest('[data-nud]'); if (nb) { nudge(nb.dataset.nud, 0.01); return; }
    if (e.target.closest('[data-seldel]')) { var sg0 = selG(); if (sg0) removeLum({ g: sg0, i: sel.i }); return; }
    var af = e.target.closest('[data-addf]'); if (af) { addFurn(af.dataset.addf); return; }
    if (e.target.closest('[data-frot]')) { furnTurn(); return; }
    if (e.target.closest('[data-fdel]')) { furnDel(); return; }
    var fx1 = e.target.closest('[data-advdrop]');
    if (fx1) { var av = fx1.dataset.advdrop.split(':'), ga = st.groups.filter(function (x) { return x.id === +av[0]; })[0]; if (ga) { ga.drop = +av[1]; renderGroups(); update(); } return; }
    if (e.target.closest('[data-selx]')) { selOff(); return; }
    var sz = e.target.closest('[data-size]'); if (sz) { var zz = sz.dataset.size.split(':'); st.a = +zz[0]; st.b = +zz[1]; st.poly = makePoly(); renderDims(); relayoutAll(); return; }
    if (e.target.closest('[data-askx]')) { ask = null; $('mlp-ask').hidden = true; return; }
    if (e.target.closest('[data-cartadd]')) { addCart(); return; }
    if (e.target.closest('[data-cartopen]')) { if (buyLack(buyList()).length) renderBuy(); else if (window.tcart__openCart) window.tcart__openCart(); return; } // корзину успели почистить — снова «Добавить»
    var b = e.target.closest('[data-shape]'); if (b) { setShape(b.dataset.shape); return; }
    var vb = e.target.closest('[data-view]'); if (vb) { setView(vb.dataset.view); return; }
    var mb = e.target.closest('[data-m3]');
    if (mb) { mode3d = mb.dataset.m3; root.querySelectorAll('[data-m3]').forEach(function (x) { x.classList.toggle('on', x === mb); }); $('mlp-legend').hidden = mode3d === 'real'; refresh3d(); return; }
    if (e.target.closest('#mlp-cam')) { refresh3d(true); return; }
    if (e.target.closest('#mlp-rec-go')) { if (recApply) recApply(); return; }
    var ag = e.target.closest('[data-addg]'); if (ag) { addGroup(ag.dataset.addg); renderGroups(); update(); return; }
    var sbn = e.target.closest('[data-step]');
    if (sbn) { var ci = sbn.parentNode.querySelector('input'); ci.value = Math.max(0, Math.min(60, Math.round(num(ci.value)) + +sbn.dataset.step)); ci.dispatchEvent(new Event('input', { bubbles: true })); return; }
    var go = e.target.closest('[data-go]');
    if (go) {
      if (go.dataset.go === 'demo') demo(); else if (go.dataset.go === 'plan') $('mlp-file').click();
      else { started(); var di = root.querySelector('[data-k="a"]'); di.closest('.card').scrollIntoView({ behavior: 'smooth', block: 'start' }); di.focus({ preventScroll: true }); di.select(); }
      return;
    }
    if (e.target.closest('#mlp-new,[data-new]')) { restart(); return; }
    if (e.target.closest('[data-undo]')) { $('mlp-msg').hidden = true; histGo(true); started(); return; }
    if (e.target.closest('[data-msgx]')) { $('mlp-msg').hidden = true; return; }
    if (e.target.closest('[data-mine]')) { var pv = readSaved(SK + '-prev'); if (pv) loadImgs(pv.rooms).then(function (im) { applyRooms(pv.rooms, pv.a, im); LS(SK + '-prev', null); $('mlp-msg').hidden = true; }); return; }
    if (e.target.closest('#mlp-share')) { share(); return; }
    if (e.target.closest('#mlp-fixall')) { fixAll(); return; }
    if (e.target.closest('[data-chkok]')) { delete st.chk; update(); return; }
    if (e.target.closest('#mlp-dock')) { root.querySelector('.plan').scrollIntoView({ behavior: 'smooth', block: 'start' }); return; }
    if (all && e.target === cv) { var ar = allRoomAt(e); if (ar) openRoom(ar); return; }
    if (e.target.closest('#mlp-auto')) { st.groups.forEach(function (g) { g.fixed = false; g.note = ''; }); relayoutAll(); return; }
    if (e.target.closest('#mlp-undo')) { histGo(true); return; }
    var sp = e.target.closest('[data-spotset]');
    if (sp) { spotDelta(+sp.dataset.spotset - spotTotal()); relayoutSpots(); renderGroups(); update(); return; }
    var sb = e.target.closest('[data-symset]');
    if (sb) {
      var v = sb.dataset.symset.split(':'), sg = st.groups.filter(function (x) { return x.id === +v[0]; })[0];
      if (sg) { sg.count = +v[1]; relayout(sg); renderGroups(); update(); }
      return;
    }
    if (e.target.closest('#mlp-redo')) { histGo(false); return; }
    if (e.target.closest('#mlp-trace')) { $('mlp-file').click(); return; }
    if (e.target.closest('[data-rdel]')) { delRoom(); return; }
    var rt = e.target.closest('[data-rt]');
    if (rt) { var v2 = rt.dataset.rt; if (v2 === 'all') openAll(); else if (v2 === 'add') addRoom(); else if (v2 === 'fix') startFix(); else if (rooms[+v2] !== st || all) openRoom(rooms[+v2]); return; }
    var ri = e.target.closest('[data-ri]'); if (ri) { openRoom(rooms[+ri.dataset.ri]); return; }
    if (tr) {
      if (e.target.closest('#mlp-tdone')) { if (tr.fx) fxApply(); else finishTrace(); return; }
      if (e.target.closest('#mlp-tundo')) { tr.h.undo(); return; }
      if (e.target.closest('#mlp-tredo')) { tr.h.redo(); return; }
      if (e.target.closest('#mlp-treset')) { tr.pts = []; tr.closed = false; tr.sel = -1; tr.axis = null; tr.auto = true; tr.found = false; tr.typed = false; tr.mpp = tr.mpp0; tr.autoMpp = null; tr.scl = null; $('mlp-tlen').value = ''; tr.h.rec(); trMsg(''); drawTrace(); traceUI(); return; }
      if (e.target.closest('#mlp-tmode')) { tr.auto = !tr.auto; trMsg(''); traceUI(); return; }
      if (e.target.closest('#mlp-tquit')) { endTrace(); return; }
    }
    var del = e.target.closest('[data-del]');
    if (del) {
      var id = +del.closest('.grp').dataset.g, dg = st.groups.filter(function (g) { return g.id === id; })[0];
      st.groups = st.groups.filter(function (g) { return g.id !== id; });
      if (dg && !isWallG(dg)) relayoutSpots(); // остальные споты занимают освободившиеся места
      renderGroups(); update();
    }
  });
  function onInput(e) {
    var t = e.target, k = t.dataset.k, f = t.dataset.f;
    if (pk && pk.el.contains(t)) { if (t.hasAttribute('data-pq')) { pk.q = t.value; if (pk.D) pickList(); } else if (t.hasAttribute('data-pevery')) pk.every = t.checked; return; }
    if (t.dataset.fx != null) { if (tr && tr.fx) { var fg = tr.fx.groups[+t.dataset.fx]; if (t.value === 'off') fg.on = false; else { fg.on = true; fg.type = t.value; } traceUI(); drawTrace(); } return; }
    if (t.dataset.pos) {
      if (e.type !== 'change') return;
      var pg = selG(), v0 = t.value.trim(); if (!pg || !v0) { posBar(); return; }
      var pp = pg.pos[sel.i], pw = toWalls(makePoly(), pp), dv = num(v0) - pw[t.dataset.pos], had = document.activeElement === t;
      var okm = moveSel(pp[0] + (t.dataset.pos === 'l' ? dv : 0), pp[1] + (t.dataset.pos === 't' ? dv : 0));
      if (had) t.blur(); if (okm) update(); else posBar(); return;
    }
    if (t.dataset.fd) { if (e.type === 'change') furnSize(t); return; }
    if (t.dataset.ak) { askInput(t, e); return; }
    if (t.id === 'mlp-iso') { st.iso = t.checked; draw(); return; }
    if (t.id === 'mlp-bgshow') { if (st.bg) st.bg.show = t.checked; draw(); return; }
    if (t.id === 'mlp-tortho') { if (tr) tr.ortho = t.checked; return; }
    if (t.id === 'mlp-tlen') { if (tr) { tr.typed = true; drawTrace(); traceUI(); } return; }
    if (t.id === 'mlp-file') return;
    if (k) {
      if (k === 'room') { st.room = +t.value; var n = ROOMS[st.room][1]; if (n) { st.E = n; root.querySelector('[data-k="E"]').value = n; } }
      else if (k === 'refl' || k === 'kz') st[k] = +t.value;
      else { st[k] = num(t.value); if (k === 'tariff') rooms.forEach(function (r) { r.tariff = st.tariff; }); if (/^(a|b|ca|cb)$/.test(k)) { if (e.type !== 'change' && !(st[k] > 0.4)) return; st.poly = makePoly(); relayoutAll(); return; } }
      update(); return;
    }
    if (f) {
      var g = st.groups.filter(function (x) { return x.id === +t.closest('.grp').dataset.g; })[0]; if (!g) return;
      if (f === 'type') { g.type = t.value; g.fixed = false; dropProd(g); var d = DEF[g.type]; ['watts', 'lm', 'lamps', 'drop', 'beam'].forEach(function (p) { g[p] = d[p]; }); g.eff = DEF_LAMP[g.type]; relayout(g); renderGroups(); update(); return; }
      if (f === 'on') { g.on = t.checked; update(); return; }
      if (f === 'mode') { g.mode = t.value; renderGroups(); update(); return; }
      if (f === 'count') {
        var v = Math.max(0, Math.min(60, Math.round(num(t.value))));
        g.count = v; g.fixed = false; relayout(g);
        if (e.type === 'change') t.value = g.count;
        var nt = t.closest('.grp').querySelector('[data-note]'); if (nt) { nt.textContent = g.note || ''; nt.hidden = !g.note; }
        update(); return;
      }
      g[f] = num(t.value);
      if (f === 'lamps' && g.prod) g.lamps = Math.max(1, Math.round(g.lamps) || 1);
      updateGroupInfo(); update();
    }
  }
  root.addEventListener('keydown', function (e) { if (e.key === 'Enter' && e.target.dataset && (e.target.dataset.pos || e.target.dataset.fd)) e.target.blur(); });
  root.addEventListener('input', onInput); root.addEventListener('change', function (e) { if (e.target.tagName === 'SELECT' || e.target.type === 'checkbox') return; onInput(e); });
  root.querySelectorAll('[data-k]').forEach(function (el) { if (el.tagName === 'INPUT') el.value = st[el.dataset.k]; });

  // ---------- WhatsApp и PDF ----------
  function groupsText() {
    return st.groups.filter(function (g) { return g.pos.length; }).map(function (g) {
      if (g.prod) return g.pos.length + ' × ' + g.prod.n + (g.lamp ? ' + ' + (g.lamps > 1 ? g.lamps + ' × ' : '') + g.lamp.n : '');
      return g.pos.length + ' × ' + M.TYPES[g.type].name.toLowerCase() + ' (' + (g.lamps > 1 ? g.lamps + ' ламп по ' : '') + (g.mode === 'w' ? fmt(g.watts, 1) + ' Вт' : fmt(g.lm) + ' лм') + ')';
    });
  }
  function roomText() {
    return ROOMS[st.room][0] + ', ' + fmt(res.area, 1) + ' м²' + (st.shape === 'rect' ? ' (' + fmt(st.a, 1) + ' × ' + fmt(st.b, 1) + ' м)' : '') + ', потолок ' + fmt(st.H, 2) + ' м';
  }
  function waText() {
    if (rooms.length > 1) {
      return 'Здравствуйте! Расчёт квартиры из планировщика освещения на сайте:\n' + rooms.map(function (r) {
        var x = roomRes(r);
        return withRoom(r, function () { res = x; return '• ' + roomName(r) + ', ' + fmt(x.area, 1) + ' м²: ' + (groupsText().join('; ') || 'без светильников') + ' — ' + fmt(x.avg) + ' лк при норме ' + fmt(st.E); });
      }).join('\n') + '\nПодскажите, пожалуйста, по наличию и ценам.';
    }
    return 'Здравствуйте! Расчёт из планировщика освещения на сайте:\n' +
      '• Комната: ' + roomText() + '\n' +
      '• Светильники: ' + (groupsText().join('; ') || 'нет') + '\n' +
      '• Средняя освещённость ' + fmt(res.avg) + ' лк при норме ' + fmt(st.E) + ' лк, минимум ' + fmt(res.min) + ' лк\n' +
      'Подскажите, пожалуйста, по наличию и ценам.';
  }
  function load(src) { return new Promise(function (ok, no) { var s = document.createElement('script'); s.src = src; s.onload = ok; s.onerror = no; document.head.appendChild(s); }); }
  // Чертёж для разметки потолка: белый лист, номера светильников и цепочки размеров от стен
  function elecPlan(poly, L) {
    var L0, bb = M.bbox(poly), W = 1376, pad = 120, sc = Math.min((W - 2 * pad) / bb.w, 900 / bb.h), H = Math.round(bb.h * sc + 2 * pad), c = document.createElement('canvas'), x = c.getContext('2d');
    c.width = W; c.height = H; x.fillStyle = '#fff'; x.fillRect(0, 0, W, H);
    var ox = (W - bb.w * sc) / 2 - bb.x0 * sc, oy = pad - bb.y0 * sc, X = function (v) { return ox + v * sc; }, Y = function (v) { return oy + v * sc; };
    var uniq = function (k) { var o = []; L.map(function (l) { return l.p[k]; }).sort(function (a, b) { return a - b; }).forEach(function (v) { if (!o.length || v - o[o.length - 1] > 0.015) o.push(v); }); return o; };
    L0 = L; L = L.filter(function (l) { return !isWallG(l.g); }); var xs = uniq(0), ys = uniq(1); L = L0; // бра — только в таблице, на потолке их нет
    x.strokeStyle = '#b8c0c8'; x.lineWidth = 1.5; x.setLineDash([8, 7]); x.beginPath();
    xs.forEach(function (v) { x.moveTo(X(v), Y(bb.y0)); x.lineTo(X(v), Y(bb.y1) + 50); }); ys.forEach(function (v) { x.moveTo(X(bb.x0) - 50, Y(v)); x.lineTo(X(bb.x1), Y(v)); }); x.stroke(); x.setLineDash([]);
    x.strokeStyle = '#cfd5da'; x.lineWidth = 2; (st.furn || []).forEach(function (f) { x.beginPath(); M.furnCorners(f).forEach(function (p, i) { i ? x.lineTo(X(p[0]), Y(p[1])) : x.moveTo(X(p[0]), Y(p[1])); }); x.closePath(); x.stroke(); }); // мебель — бледно, для ориентира
    x.strokeStyle = '#000'; x.lineWidth = 6; x.beginPath(); poly.forEach(function (p, i) { i ? x.lineTo(X(p[0]), Y(p[1])) : x.moveTo(X(p[0]), Y(p[1])); }); x.closePath(); x.stroke();
    x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillStyle = '#000';
    // цепочка: стена — светильник — … — стена; тесные подписи через одну уходят на второй уровень
    var chain = function (vals, vert) {
      var a = vert ? [bb.y0].concat(vals, bb.y1) : [bb.x0].concat(vals, bb.x1), base = vert ? X(bb.x0) - 50 : Y(bb.y1) + 50, up = false;
      x.save(); if (vert) { x.translate(base, 0); x.rotate(-Math.PI / 2); x.translate(0, 0); }
      var P = function (v) { return vert ? -Y(v) : X(v); }, y0 = vert ? 0 : base;
      x.strokeStyle = '#000'; x.lineWidth = 1.5; x.beginPath(); x.moveTo(P(a[0]), y0); x.lineTo(P(a[a.length - 1]), y0); a.forEach(function (v) { x.moveTo(P(v) - 7, y0 + 7); x.lineTo(P(v) + 7, y0 - 7); }); x.stroke();
      x.font = '600 20px Arial';
      for (var i = 0; i + 1 < a.length; i++) { var d = a[i + 1] - a[i]; if (d < 0.015) continue; var t = m2(d), tight = Math.abs(P(a[i + 1]) - P(a[i])) < x.measureText(t).width + 8; up = tight ? !up : false; x.fillText(t, (P(a[i]) + P(a[i + 1])) / 2, y0 + (vert ? -1 : 1) * (up ? 40 : 18)); }
      x.restore();
    };
    if (xs.length) chain(xs, false); if (ys.length) chain(ys, true);
    // длины стен — сверху и справа, снаружи
    x.font = '20px Arial'; x.fillStyle = '#444';
    x.fillText(m2(bb.w) + ' м', X(bb.x0 + bb.w / 2), Y(bb.y0) - 28); x.save(); x.translate(X(bb.x1) + 30, Y(bb.y0 + bb.h / 2)); x.rotate(-Math.PI / 2); x.fillText(m2(bb.h) + ' м', 0, 0); x.restore();
    L.forEach(function (l) {
      x.beginPath(); x.arc(X(l.p[0]), Y(l.p[1]), 21, 0, 7); x.fillStyle = '#fff'; x.fill(); x.lineWidth = 3.5; x.strokeStyle = colorOf(l.g); x.stroke();
      x.fillStyle = '#000'; x.font = '700 ' + (l.id.length > 2 ? 17 : 20) + 'px Arial'; x.fillText(l.id, X(l.p[0]), Y(l.p[1]) + 1);
    });
    return { url: c.toDataURL('image/png'), k: H / W };
  }
  function elecPages(head) {
    var out = [];
    rooms.forEach(function (r) { withRoom(r, function () {
      var poly = makePoly(), L = [], skip = 0;
      st.groups.forEach(function (g) { g.pos.forEach(function (p, i) { if (M.inside(p[0], p[1], poly)) L.push({ g: g, p: p, id: letterOf(g) + (i + 1) }); else skip++; }); });
      if (!L.length) return;
      var P = elecPlan(poly, L), iw = Math.min(688, 470 / P.k), td = 'padding:3px 5px;border-bottom:1px solid #ddd;', two = L.length > 14, half = two ? Math.ceil(L.length / 2) : L.length;
      var part = function (a) { return '<table style="flex:1;border-collapse:collapse;font-size:12px"><tr>' + ['№', 'От стены слева, м', 'От стены сверху, м', 'Высота от пола, м'].map(function (h, j) { return '<td style="' + td + 'color:#555;' + (j ? 'text-align:right' : '') + '">' + h + '</td>'; }).join('') + '</tr>' + a.map(function (l) {
        var w = toWalls(poly, l.p), br = isWallG(l.g); return '<tr>' + [l.id, br && Math.min(w.l, w.r) < 0.12 ? 'на стене' : m2(w.l), br && Math.min(w.t, w.b) < 0.12 ? 'на стене' : m2(w.t), m2(lumZ(l.g))].map(function (v, j) { return '<td style="' + td + (j ? 'text-align:right' : 'font-weight:700') + '">' + v + '</td>'; }).join('') + '</tr>'; }).join('') + '</table>'; };
      var gr = st.groups.filter(function (g) { return g.pos.length; }).map(function (g) {
        return '<tr><td style="' + td + 'font-weight:700">' + letterOf(g) + '</td><td style="' + td + '">' + esc(g.prod ? g.prod.n : M.TYPES[g.type].name) + '</td><td style="' + td + 'text-align:right;white-space:nowrap">' + g.pos.length + ' шт.</td><td style="' + td + 'text-align:right;white-space:nowrap">' + fmt(lumWatts(g) * g.pos.length, 1) + ' Вт</td></tr>'; }).join('');
      out.push(head + '<div style="font-size:19px;font-weight:600;margin:14px 0 6px">Разметка светильников — ' + esc(rooms.length > 1 ? roomName(r) : ROOMS[r.room][0]) + '</div>' +
        '<div style="color:#555;margin-bottom:6px">Вид сверху, размеры в метрах. Потолок ' + m2(st.H) + ' м.</div><img src="' + P.url + '" style="display:block;margin:0 auto 8px;width:' + iw + 'px;height:' + iw * P.k + 'px">' +
        '<div style="display:flex;gap:28px;align-items:flex-start;margin-bottom:12px">' + part(L.slice(0, half)) + (two ? part(L.slice(half)) : '') + '</div>' +
        '<div style="font-weight:600;margin-bottom:2px">Группы включения</div><table style="width:100%;border-collapse:collapse;font-size:12px;margin-bottom:10px">' + gr + '</table>' +
        '<div style="color:#555;font-size:11px">' + (skip ? 'Светильников за пределами комнаты: ' + skip + ', на листе их нет. ' : '') + 'Размеры — от стены до центра светильника. Перед сверлением сверьте их с чистовыми стенами, балками, карнизом и скрытыми коммуникациями. Лист не заменяет проект электрики.</div>');
    }); });
    return out;
  }
  $('mlp-epdf').addEventListener('click', function () { makePdf(this, true); });
  $('mlp-pdf').addEventListener('click', function () { makePdf(this, false); });
  function makePdf(btn, only) {
    var label = btn.textContent;
    if (only && !rooms.some(function (r) { return r.groups.some(function (g) { return g.pos.length; }); })) { say('<span>Добавьте светильники — на листе пока нечего размечать.</span>'); $('mlp-msg').scrollIntoView({ behavior: 'smooth', block: 'center' }); return; }
    btn.disabled = true; btn.textContent = 'Готовим PDF…';
    var p = Promise.resolve();
    if (!window.html2canvas) p = p.then(function () { return load('https://cdnjs.cloudflare.com/ajax/libs/html2canvas/1.4.1/html2canvas.min.js'); });
    if (!(window.jspdf && window.jspdf.jsPDF)) p = p.then(function () { return load('https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js'); });
    p.then(function () {
      var d = new Date().toLocaleDateString('ru-RU'), pages = [];
      function tbl(rs) { return '<table style="width:100%;border-collapse:collapse;margin:6px 0 18px">' + rs.map(function (r) { return '<tr>' + r.map(function (c, j) { return '<td style="padding:5px 4px;border-bottom:1px solid #ddd;' + (j ? 'text-align:right;font-weight:600' : 'color:#555') + '">' + esc(c) + '</td>'; }).join('') + '</tr>'; }).join('') + '</table>'; }
      var head = '<div style="display:flex;justify-content:space-between;align-items:baseline"><div style="font-size:22px;font-weight:700">Moonlight</div><div style="color:#555">moonlight-kg.store · ' + d + '</div></div>';
      var foot = '<div style="color:#777;font-size:11px">Ориентировочный расчёт по типовым кривым света (точечный метод с учётом отражений). Не заменяет светотехнический проект.</div>';
      function tiles(ts) { return '<div style="display:flex;gap:28px;margin-bottom:10px">' + ts.map(function (r) { return '<div><div style="font-size:24px;font-weight:700">' + r[0] + '</div><div style="color:#555">' + r[1] + '</div></div>'; }).join('') + '</div>'; }
      function scale() { return '<div style="height:8px;border-radius:4px;background:' + $('mlp-bar').style.background + '"></div><div style="display:flex;justify-content:space-between;color:#555;font-size:11px;margin:2px 0 14px">' + $('mlp-ticks').innerHTML + '</div>'; }
      var wasAll = all, cur = st, was3d = view3d; if (was3d) cv.hidden = false; // план рисуется только на видимом холсте
      var shot = window.MLP3D && window.MLP3D.ready() ? window.MLP3D.snapshot() : null; // 3D — если его открывали (для открытой комнаты)
      if (only) pages = elecPages(head); else {
      if (rooms.length > 1) {
        all = true; legend(); drawAll(true); var ap = cv.toDataURL('image/png'), ar = cv.height / cv.width;
        var aw = Math.min(688, 520 / ar), A = 0, W = 0, cost = 0, ok = 0;
        var rws = [['Комната', 'м²', 'лк / норма', 'Вт']].concat(rooms.map(function (r) {
          var x = roomRes(r), vd = withRoom(r, function () { return verdictOf(x); }); A += x.area; W += x.W; cost += x.cost; if (vd.base === 'good') ok++;
          return [roomName(r) + (vd.cls === 'good' ? '' : vd.base === 'bad' ? ' — мало света' : vd.base === 'warn' ? (x.avg > r.E * 1.8 ? ' — света с запасом' : ' — тёмные зоны') : ' — см. предупреждения'), fmt(x.area, 1), fmt(x.avg) + ' / ' + fmt(r.E), fmt(x.W)];
        }));
        pages.push(head + '<div style="font-size:19px;font-weight:600;margin:18px 0 10px">План освещения квартиры</div>' +
          '<img src="' + ap + '" style="display:block;margin:0 auto 6px;width:' + aw + 'px;height:' + aw * ar + 'px">' + scale() +
          tiles([[ok + ' из ' + rooms.length, 'комнат в норме'], [fmt(A, 1) + ' м²', 'площадь'], [fmt(W) + ' Вт', 'мощность'], [fmt(cost) + ' сом', 'в год']]) + tbl(rws) + foot);
      }
      all = false;
      rooms.forEach(function (r) {
        st = r; res = roomRes(r); legend();
        draw(true); var plan = cv.toDataURL('image/png'), ratio = cv.height / cv.width;
        var sh = r === cur ? shot : null, iw = sh ? 340 : 688, ih = Math.min(sh ? 300 : 560, iw * ratio), pw = ih < iw * ratio ? ih / ratio : iw, vd = verdictOf(res);
        pages.push(head + '<div style="font-size:19px;font-weight:600;margin:18px 0 10px">' + (rooms.length > 1 ? esc(roomName(r)) + ' — план освещения' : 'План освещения') + '</div>' +
          '<div style="display:flex;gap:8px;justify-content:center;align-items:center;margin-bottom:6px"><img src="' + plan + '" style="display:block;width:' + pw + 'px;height:' + ih + 'px">' +
          (sh ? '<img src="' + sh + '" style="display:block;width:340px;height:' + ih + 'px;object-fit:cover;border-radius:6px">' : '') + '</div>' + scale() +
          tiles([[fmt(res.avg) + ' лк', 'средняя (норма ' + fmt(st.E) + ')'], [fmt(res.min) + ' лк', 'минимум'], [fmt(res.u0, 2), 'равномерность'], [fmt(res.W) + ' Вт', 'мощность']]) +
          '<div style="padding:8px 12px;background:#f4f4f4;border-radius:6px;margin-bottom:14px">' + esc(vd.txt) + '</div>' + tipsPdf() +
          tbl([['Помещение', roomText()], ['Рабочая поверхность', fmt(st.wp, 2) + ' м'], ['Отделка', REFL[st.refl][0]], ['Условия', KZ[st.kz][0]], ['Электричество', fmt(res.kwh) + ' кВт·ч/год ≈ ' + fmt(res.cost) + ' сом (' + fmt(st.hours, 1) + ' ч/день)']].concat(
            st.groups.map(function (g) { return ['Группа ' + letterOf(g) + (g.on === false ? ' (выключена)' : ''), g.pos.length + ' шт. · ' + M.TYPES[g.type].name + ' · ' + fmt(lumFlux(g)) + ' лм / ' + fmt(lumWatts(g), 1) + ' Вт']; }))) + foot);
      });
      pages = pages.concat(elecPages(head));
      var BL = buyList();
      if (BL.length) pages.push(head + '<div style="font-size:19px;font-weight:600;margin:18px 0 10px">Светильники и лампы из каталога</div>' +
        tbl(BL.map(function (q) { return [q.x.n, q.n + ' шт. × ' + som(q.x.p), som(q.n * q.x.p)]; }).concat([['Итого', '', som(buySum(BL))]])) +
        '<div style="color:#777;font-size:11px">Цены каталога на ' + d + '. Наличие подтвердит консультант.</div>');
      st = cur; all = wasAll; res = roomRes(st); legend(); draw();
      }
      if (was3d) cv.hidden = true;
      var pdf = new window.jspdf.jsPDF({ unit: 'mm', format: 'a4' }), chain = Promise.resolve();
      pages.forEach(function (html, i) {
        chain = chain.then(function () {
          var box = document.createElement('div');
          box.style.cssText = 'position:fixed;left:-10000px;top:0;width:760px;padding:36px;background:#fff;color:#000;font:13px Arial,sans-serif;line-height:1.45';
          box.innerHTML = html; document.body.appendChild(box);
          return window.html2canvas(box, { scale: 2, backgroundColor: '#fff' }).then(function (c) {
            document.body.removeChild(box);
            var pw = 210, ph = c.height * pw / c.width; if (ph > 297) { pw = 297 * c.width / c.height; ph = 297; }
            if (i) pdf.addPage();
            pdf.addImage(c.toDataURL('image/jpeg', 0.92), 'JPEG', (210 - pw) / 2, 0, pw, ph);
          });
        });
      });
      return chain.then(function () { pdf.save(only ? 'razmetka-svetilnikov.pdf' : rooms.length > 1 ? 'plan-osveshheniya-kvartiry.pdf' : 'plan-osveshheniya.pdf'); });
    }).catch(function () { alert('Не удалось создать PDF. Проверьте интернет и попробуйте ещё раз.'); })
      .then(function () { btn.disabled = false; btn.textContent = label; });
  }

  // ---------- Шапка Тильды и старт ----------
  // Закреплённая шапка сайта на этой странице не нужна: перекрывает план и прыгает при прокрутке.
  // Делаем её обычной — стоит наверху страницы и уезжает вместе с ней; планировщик сдвигаем под неё.
  var unfixed = [];
  function fitHeader() {
    document.querySelectorAll('body *').forEach(function (e) {
      if (root.contains(e) || unfixed.indexOf(e) >= 0) return;
      var s = getComputedStyle(e); if (s.position !== 'fixed' || s.display === 'none' || s.visibility === 'hidden') return;
      var r = e.getBoundingClientRect();
      if (r.top <= 1 && r.bottom > 0 && r.height < 300 && r.width > innerWidth * 0.6) unfixed.push(e);
    });
    var bottom = 0, y = window.pageYOffset || 0;
    unfixed.forEach(function (e) {
      e.style.setProperty('position', 'absolute', 'important'); e.style.setProperty('top', '0', 'important');
      e.style.setProperty('transform', 'none', 'important'); e.style.setProperty('transition', 'none', 'important');
      if (getComputedStyle(e).display !== 'none') bottom = Math.max(bottom, e.getBoundingClientRect().bottom + y);
    });
    root.style.marginTop = '0px';
    var top = root.getBoundingClientRect().top + y;
    root.style.marginTop = Math.max(0, Math.ceil(bottom - top)) + 'px';
  }
  if (document.readyState === 'complete') fitHeader(); else window.addEventListener('load', fitHeader);
  [300, 1000, 2500].forEach(function (t) { setTimeout(fitHeader, t); });
  var rw = 0; window.addEventListener('resize', function () { fitHeader(); clearTimeout(rw); rw = setTimeout(draw, 100); });

  st.poly = makePoly(); addGroup('pendant'); addGroup('spot');
  renderDims(); renderGroups(); legend(); update(); renderTabs();
  clearTimeout(hT); histRec(); first = dump(); // исходное состояние — первая точка истории
  readUrl().then(function (L) {
    var mine = readSaved(SK);
    if (L) {
      if (mine) LS(SK + '-prev', LS(SK));
      try { history.replaceState(null, '', location.pathname + location.search); } catch (e) {}
      applyRooms(L, L.length > 1 ? -1 : 0);
      say('<span>Открыт расчёт по ссылке. Меняйте свободно — у отправителя ничего не изменится.</span>' + (mine ? '<button type="button" class="btn small ghost" data-mine>Вернуться к моему</button>' : ''));
      return;
    }
    if (L === false) say('<span>Ссылка на расчёт повреждена или скопирована не целиком. Попросите прислать её ещё раз.</span>');
    if (!mine) return;
    return loadImgs(mine.rooms).then(function (im) {
      if (dump() !== first || tr) return; // уже начали новый
      applyRooms(mine.rooms, mine.a, im);
      if (L !== false) say('<span>Продолжаем ваш прошлый расчёт.</span><button type="button" class="btn small ghost" data-new>Начать заново</button>');
    });
  }).catch(function () {}).then(function () { ready = true; clearTimeout(hT); histRec(); askOpen(); });
  window.MLPlanner = { get state() { return st; }, fixTrace: function (lim) { fixTrace(planImg(), lim); }, rooms: function () { return rooms; }, openRoom: function (i) { openRoom(rooms[i]); }, openAll: openAll, update: update, result: function () { return res; }, trace: function () { return tr; }, startTrace: startTrace, autoFind: function (p) { autoFind(p); } }; // для отладки
})();
