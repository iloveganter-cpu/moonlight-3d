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
    '.mlp{--ink:#000;--mute:#666;--line:#e4e4e4;--soft:#f4f4f4;font-family:var(--t-text-font,Arial),Arial,sans-serif;color:var(--ink);max-width:1240px;margin:0 auto;padding:24px 16px 40px;box-sizing:border-box;line-height:1.4}' +
    '.mlp *{box-sizing:border-box}' +
    '.mlp h2{font-size:28px;font-weight:600;margin:0 0 6px}' +
    '.mlp .sub{color:var(--mute);font-size:15px;margin:0 0 20px}' +
    '.mlp .beta{display:inline-block;font-size:12px;font-weight:600;background:#ffd5d3;border-radius:4px;padding:2px 8px;vertical-align:middle;margin-left:8px}' +
    '.mlp .wrap{display:grid;grid-template-columns:minmax(0,370px) minmax(0,1fr);gap:24px;align-items:start}' +
    '.mlp .side{display:flex;flex-direction:column;gap:16px}' +
    '.mlp .card{border:1px solid var(--line);border-radius:8px;padding:16px}' +
    '.mlp .card h3{font-size:16px;font-weight:600;margin:0 0 12px;display:flex;justify-content:space-between;align-items:center}' +
    '.mlp .row{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px;margin-bottom:10px}' +
    '.mlp .row.three{grid-template-columns:repeat(3,minmax(0,1fr))}.mlp .row.one{grid-template-columns:minmax(0,1fr)}' +
    '.mlp label{display:block;font-size:12px;color:var(--mute);margin-bottom:4px}' +
    '.mlp input,.mlp select{width:100%;height:38px;border:1px solid #ccc;border-radius:6px;padding:0 8px;font:inherit;font-size:14px;color:var(--ink);background:#fff}' +
    '.mlp input:focus,.mlp select:focus{outline:2px solid #000;outline-offset:-1px}' +
    '.mlp .seg{display:grid;grid-template-columns:repeat(4,1fr);border:1px solid #ccc;border-radius:6px;overflow:hidden;margin-bottom:10px}' +
    '.mlp .seg button{height:34px;border:0;border-left:1px solid #ccc;background:#fff;font:inherit;font-size:12px;cursor:pointer;color:var(--ink);padding:0 4px}' +
    '.mlp .seg button:first-child{border-left:0}.mlp .seg button.on{background:#000;color:#fff}' +
    '.mlp .grp{border:1px solid var(--line);border-left:4px solid #000;border-radius:6px;padding:10px;margin-bottom:10px}' +
    '.mlp .grp-h{display:flex;align-items:center;gap:8px;margin-bottom:8px}' +
    '.mlp .tag{width:22px;height:22px;border-radius:50%;color:#fff;font-size:12px;font-weight:700;display:flex;align-items:center;justify-content:center;flex:none}' +
    '.mlp .sw{position:relative;display:inline-block;width:34px;height:20px;margin:0;flex:none;cursor:pointer}.mlp .sw input{opacity:0;width:0;height:0;position:absolute}' +
    '.mlp .sw span{position:absolute;inset:0;background:#ccc;border-radius:10px;transition:.15s}.mlp .sw span:before{content:"";position:absolute;left:2px;top:2px;width:16px;height:16px;border-radius:50%;background:#fff;transition:.15s}' +
    '.mlp .sw input:checked+span{background:#000}.mlp .sw input:checked+span:before{transform:translateX(14px)}' +
    '.mlp .x{border:0;background:none;font-size:20px;line-height:1;cursor:pointer;color:#999;padding:0 4px}' +
    '.mlp .btn{display:inline-flex;align-items:center;justify-content:center;height:42px;padding:0 18px;border:0;border-radius:6px;background:#000;color:#fff;font:inherit;font-size:14px;cursor:pointer;text-decoration:none}' +
    '.mlp .btn.ghost{background:#fff;color:#000;border:1px solid #000}.mlp .btn.wa{background:#25d366;color:#fff}' +
    '.mlp .btn[disabled]{opacity:.5;cursor:wait}.mlp .btn.small{height:32px;font-size:13px;padding:0 12px}' +
    '.mlp .plan{position:relative;background:var(--soft);border-radius:8px;padding:12px}' +
    '.mlp canvas{display:block;width:100%;touch-action:none;cursor:default;border-radius:6px;background:#fff}' +
    '.mlp .legend{display:flex;align-items:center;gap:8px;font-size:12px;color:var(--mute);margin-top:10px;flex-wrap:wrap}' +
    '.mlp .bar{flex:1;min-width:160px;height:10px;border-radius:5px}' +
    '.mlp .ticks{display:flex;justify-content:space-between;font-size:11px;color:var(--mute);margin:2px 0 0}' +
    '.mlp .views{display:inline-flex;border:1px solid #ccc;border-radius:6px;overflow:hidden;margin-bottom:10px;background:#fff}' +
    '.mlp .views button{height:32px;padding:0 18px;border:0;background:#fff;font:inherit;font-size:13px;cursor:pointer;color:#000}.mlp .views button.on{background:#000;color:#fff}' +
    '.mlp .v3d{position:relative;width:100%;border-radius:6px;background:#eee;overflow:hidden}.mlp .v3d[hidden]{display:none}' +
    '.mlp .v3d-msg{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;color:#666;font-size:14px;text-align:center;padding:16px}' +
    '.mlp .seg.two{grid-template-columns:1fr 1fr;margin:0;min-width:260px}.mlp [hidden]{display:none!important}' +
    '.mlp .tools{display:flex;gap:8px;flex-wrap:wrap;align-items:center;margin-top:10px;font-size:13px}' +
    '.mlp .tools label{display:inline-flex;align-items:center;gap:6px;margin:0;color:var(--ink);font-size:13px}.mlp .tools input{width:auto;height:auto}' +
    '.mlp .hint{font-size:12px;color:var(--mute);margin-top:6px}' +
    '.mlp .sum{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:12px;margin-top:16px}' +
    '.mlp .sum div{background:var(--soft);border-radius:8px;padding:12px}' +
    '.mlp .sum b{display:block;font-size:24px;font-weight:600;line-height:1.1}.mlp .sum span{font-size:12px;color:var(--mute)}' +
    '.mlp .hint.note{color:#8a5a00;background:#fff3e0;border-radius:6px;padding:6px 8px}.mlp .rec{margin-top:10px;padding:12px 14px;border-radius:8px;background:#e3f2fd;font-size:14px;display:flex;gap:12px;align-items:center;flex-wrap:wrap}.mlp .rec[hidden]{display:none}.mlp .rec span{flex:1;min-width:200px}' +
    '.mlp .verdict{margin-top:12px;padding:12px 14px;border-radius:8px;font-size:14px}' +
    '.mlp .verdict.good{background:#e8f5e9}.mlp .verdict.warn{background:#fff3e0}.mlp .verdict.bad{background:#ffebee}' +
    '.mlp .acts{display:flex;gap:10px;flex-wrap:wrap;margin-top:16px}' +
    '.mlp .note{font-size:12px;color:var(--mute);margin-top:12px}' +
    '.mlp .symrec{margin:0 0 18px;padding:12px 16px;border-radius:8px;background:#fff3e0;border:1px solid #ffb74d;font-size:15px;display:flex;flex-direction:column;gap:10px}' +
    '.mlp .symrec div{display:flex;gap:10px;align-items:center;flex-wrap:wrap}.mlp .symrec span{flex:1;min-width:220px}' +
    '.mlp .tbar{background:#fff;border:1px solid var(--line);border-radius:6px;padding:10px 12px;margin-bottom:10px;font-size:14px}.mlp .tbar .tools{margin-top:8px}' +
    '.mlp .pages{background:#fff;border:1px solid var(--line);border-radius:6px;padding:10px 12px;margin-bottom:10px;font-size:14px}.mlp .pages-h{display:flex;gap:10px;align-items:center;justify-content:space-between;flex-wrap:wrap;margin-bottom:10px}' +
    '.mlp .pgrid{display:grid;grid-template-columns:repeat(auto-fill,minmax(130px,1fr));gap:10px;max-height:520px;overflow:auto;padding:2px}' +
    '.mlp .pg{display:flex;flex-direction:column;gap:4px;align-items:center;border:1px solid #ccc;border-radius:6px;background:#fafafa;padding:6px;cursor:pointer;font:inherit;font-size:12px;color:var(--ink)}' +
    '.mlp .pg:hover{border-color:#000}.mlp .pg.best{border:2px solid #2e7d32;background:#e8f5e9}.mlp .pg canvas{width:100%;height:auto;border-radius:3px;cursor:pointer}' +
    '.mlp .pg .ph{display:block;width:100%;aspect-ratio:1.41;background:#eee;border-radius:3px}' +
    '.mlp .rtabs{display:flex;gap:6px;flex-wrap:wrap;margin-bottom:10px}' +
    '.mlp .rtabs button{height:34px;padding:0 12px;border:1px solid #ccc;border-radius:17px;background:#fff;font:inherit;font-size:13px;cursor:pointer;display:inline-flex;align-items:center;gap:6px;color:#000}' +
    '.mlp .rtabs button.on{background:#000;color:#fff;border-color:#000}.mlp .rtabs button.add{border-style:dashed}.mlp .rtabs .rx{margin-left:2px;opacity:.7;font-size:16px;line-height:1}' +
    '.mlp .rtabs button.hot{border:2px solid #ff6d00;color:#a14a00;font-weight:600}.mlp .rthint{flex-basis:100%;font-size:13px;color:#8a5a00;background:#fff3e0;border-radius:6px;padding:6px 8px}' +
    '.mlp .mk{display:inline-block;width:8px;height:8px;border-radius:50%;flex:none}.mlp .mk.good{background:#2e7d32}.mlp .mk.warn{background:#ef6c00}.mlp .mk.bad{background:#c62828}' +
    '.mlp .apt{width:100%;border-collapse:collapse;font-size:13px}.mlp .apt td,.mlp .apt th{padding:6px 4px;border-bottom:1px solid var(--line);text-align:right}.mlp .apt td:first-child,.mlp .apt th:first-child{text-align:left}' +
    '.mlp .apt th{font-weight:400;color:var(--mute);font-size:12px}.mlp .apt tr[data-ri]{cursor:pointer}.mlp .apt tr[data-ri]:hover{background:var(--soft)}.mlp .apt tfoot td{font-weight:600;border-bottom:0}' +
    '.mlp .fxrow{display:flex;gap:8px;align-items:center;margin:6px 0;font-size:13px}.mlp .fxrow .sw2{width:16px;height:16px;border-radius:3px;flex:none}.mlp .fxrow select{width:auto;height:30px}.mlp .tarea{display:block;margin-top:4px;color:#2e7d32}.mlp .tarea.bad{color:#c62828}.mlp .fxrow .fxname{color:#666;font-size:12px;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}' +
    '.mlp .fxspecs{margin:8px 0;padding:8px 10px;border-radius:8px;background:#fff4e0;font-size:13px}.mlp .fxspec{display:flex;justify-content:space-between;gap:10px;flex-wrap:wrap;margin-top:4px;color:#a14a00}.mlp .fxspec.ok{color:#1b7f3a}' +
    '.mlp .pr-pick{width:100%;margin-bottom:10px}.mlp .pr-card{background:var(--soft);border-radius:6px;padding:8px;margin-bottom:10px}.mlp .pr-line{display:flex;gap:8px;align-items:center;margin-bottom:6px;font-size:13px}' +
    '.mlp .pr-line img,.mlp .pr-line i{width:44px;height:44px;object-fit:contain;background:#fff;border-radius:4px;flex:none}.mlp .pr-line b{display:block;font-weight:600;line-height:1.25}.mlp .pr-line span{color:var(--mute);font-size:12px}.mlp .pr-act{display:flex;gap:6px;flex-wrap:wrap}' +
    '.mlp .buy{margin-top:16px}.mlp .buy .acts{align-items:center;margin-top:12px}.mlp .buy td:nth-child(n+2){white-space:nowrap}' +
    '.mlp .pk{position:fixed;inset:0;z-index:100000;background:rgba(0,0,0,.5);display:flex;align-items:center;justify-content:center;padding:16px}.mlp .pk-box{background:#fff;color:#000;border-radius:10px;width:100%;max-width:920px;max-height:100%;display:flex;flex-direction:column;overflow:hidden}' +
    '.mlp .pk-h{display:flex;justify-content:space-between;align-items:center;padding:12px 16px;font-size:18px}.mlp .pk-h .x{font-size:28px;width:40px;height:40px}' +
    '.mlp .pk-f{display:flex;gap:6px;flex-wrap:wrap;align-items:center;padding:0 16px 12px;border-bottom:1px solid var(--line)}.mlp .pk-f button{height:34px;padding:0 12px;border:1px solid #ccc;border-radius:17px;background:#fff;color:#000;font:inherit;font-size:13px;cursor:pointer}.mlp .pk-f button.on{background:#000;color:#fff;border-color:#000}' +
    '.mlp .pk-f i{width:8px}.mlp .pk-f input[type=search]{flex:1;min-width:170px;height:34px}.mlp .pk-f label{flex-basis:100%;display:flex;gap:6px;align-items:center;margin:4px 0 0;font-size:13px;color:#000}.mlp .pk-f label input{width:auto;height:auto}.mlp .pk-sel{font-size:13px;color:var(--mute)}' +
    '.mlp .pk-l{overflow:auto;padding:12px 16px 16px;display:grid;grid-template-columns:repeat(auto-fill,minmax(180px,1fr));gap:10px;-webkit-overflow-scrolling:touch}.mlp .pk-l .hint{grid-column:1/-1}' +
    '.mlp .pk-i{display:flex;flex-direction:column;gap:4px;text-align:left;border:1px solid var(--line);border-radius:8px;background:#fff;color:#000;padding:10px;font:inherit;font-size:13px;cursor:pointer}.mlp .pk-i:hover,.mlp .pk-i:focus-visible{border-color:#000}' +
    '.mlp .pk-i img,.mlp .pk-i>i{width:100%;aspect-ratio:1.25;object-fit:contain}.mlp .pk-n{line-height:1.3;flex:1}.mlp .pk-s{color:var(--mute);font-size:12px}.mlp .pk-e{font-size:12px;color:#a14a00}.mlp .pk-e.ok{color:#1b7f3a}.mlp .pk-i b{font-size:15px}' +
    '@media (max-width:560px){.mlp .pk{padding:0}.mlp .pk-box{height:100%;border-radius:0}.mlp .pk-l{grid-template-columns:1fr 1fr;padding:10px}}' +
    '.mlp .tlen{display:inline-flex;align-items:center;gap:6px}.mlp .tools .tlen input{width:110px;height:32px}' +
    '@media (max-width:900px){.mlp .wrap{grid-template-columns:minmax(0,1fr)}.mlp .main{order:-1}.mlp .sum{grid-template-columns:repeat(2,minmax(0,1fr))}}' +
    '@media (max-width:480px){.mlp h2{font-size:23px}.mlp .row.m1{grid-template-columns:minmax(0,1fr)}.mlp .seg button{font-size:11px}.mlp .sum b{font-size:20px}}';

  // ---------- Разметка ----------
  function opts(list, sel, fmtFn) { return list.map(function (r, k) { return '<option value="' + k + '"' + (k === sel ? ' selected' : '') + '>' + (fmtFn ? fmtFn(r) : r[0]) + '</option>'; }).join(''); }
  root.innerHTML = '<style>' + css + '</style>' +
    '<h2>Планировщик освещения<span class="beta">бета</span></h2>' +
    '<p class="sub">Нарисуйте комнату, расставьте светильники — карта покажет, где светло, а где темно.</p>' +
    '<div class="symrec" id="mlp-symrec" hidden></div>' +
    '<div class="wrap"><div class="side">' +
      '<div class="card" id="mlp-c-apt" hidden><h3>Квартира</h3><div id="mlp-apt"></div>' +
        '<div class="hint">Нажмите на комнату на плане или в списке — откроются её светильники.</div></div>' +
      '<div class="card" id="mlp-c-room"><h3>Помещение</h3>' +
        '<div class="seg" id="mlp-shape">' + SHAPES.map(function (s) { return '<button type="button" data-shape="' + s[0] + '">' + s[1] + '</button>'; }).join('') + '</div>' +
        '<div class="row" id="mlp-dims"></div>' +
        '<div class="tools" style="margin:0 0 4px"><button type="button" class="btn small ghost" id="mlp-trace">Обвести по своему плану</button>' +
          '<input type="file" id="mlp-file" accept="image/*,.pdf,application/pdf" hidden><input type="file" id="mlp-ffile" accept="image/*,.pdf,application/pdf" hidden></div>' +
        '<div class="hint" style="margin:0 0 12px">Фото или скан плана (БТИ, от застройщика, от дизайнера) — картинка или PDF.</div>' +
        '<div class="row three"><div><label>Потолок, м</label><input data-k="H" type="number" step="0.05" min="1.8"></div>' +
          '<div><label>Рабочая пов., м</label><input data-k="wp" type="number" step="0.05" min="0" max="1.2"></div>' +
          '<div><label>Норма, лк</label><input data-k="E" type="number" step="10" min="10"></div></div>' +
        '<div class="row m1"><div><label>Тип помещения</label><select data-k="room">' + opts(ROOMS, 0, function (r) { return r[0] + (r[1] ? ' — ' + r[1] + ' лк' : ''); }) + '</select></div>' +
          '<div><label>Отделка</label><select data-k="refl">' + opts(REFL, 1) + '</select></div></div>' +
        '<div class="row one"><div><label>Условия</label><select data-k="kz">' + opts(KZ, 1) + '</select></div></div>' +
      '</div>' +
      '<div class="card" id="mlp-c-lum"><h3>Светильники <button type="button" class="btn small ghost" id="mlp-add">+ Добавить</button></h3><div id="mlp-groups"></div>' +
        '<div class="hint">Мощность, число ламп и световой поток — в характеристиках товара. Если указан поток в люменах, выбирайте «лм» — так точнее.</div></div>' +
      '<div class="card" id="mlp-c-el"><h3>Электричество</h3><div class="row"><div><label>Часов в день</label><input data-k="hours" type="number" step="0.5" min="0" max="24"></div>' +
        '<div><label>Тариф, сом/кВт·ч</label><input data-k="tariff" type="number" step="0.01" min="0"></div></div></div>' +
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
        '<canvas id="mlp-cv" aria-label="План комнаты с картой освещённости"></canvas>' +
        '<div id="mlp-3d" class="v3d" hidden><div class="v3d-msg" id="mlp-3dmsg">Загружаем 3D…</div></div>' +
        '<div class="legend" id="mlp-legend"><span>лк</span><div style="flex:1;min-width:160px"><div class="bar" id="mlp-bar"></div><div class="ticks" id="mlp-ticks"></div></div></div>' +
        '<div class="tools" id="mlp-tools2d"><button type="button" class="btn small ghost" id="mlp-undo" title="Ctrl+Z" disabled>Отменить</button>' +
          '<button type="button" class="btn small ghost" id="mlp-redo" title="Ctrl+Y" disabled>Вернуть</button>' +
          '<button type="button" class="btn small ghost" id="mlp-auto">Расставить автоматически</button>' +
          '<label><input type="checkbox" id="mlp-iso" checked> Линии равной освещённости</label>' +
          '<label id="mlp-bgrow" hidden><input type="checkbox" id="mlp-bgshow" checked> План-подложка</label></div>' +
        '<div class="tools" id="mlp-tools3d" hidden><div class="seg two"><button type="button" data-m3="real" class="on">Как будет выглядеть</button><button type="button" data-m3="map">Карта люксов</button></div>' +
          '<button type="button" class="btn small ghost" id="mlp-cam">Сбросить вид</button></div>' +
        '<div class="hint" id="mlp-hint2d">Светильники и углы комнаты можно перетаскивать. Чтобы добавить угол — потяните за «+» на стене; убрать — двойной щелчок или двойное касание угла.</div>' +
        '<div class="hint" id="mlp-hint3d" hidden>Вращайте мышью или пальцем, колесо или два пальца — приближение. Ближние стены и потолок скрываются, чтобы было видно комнату. Яркость поверхностей — из расчёта; двигать светильники — на вкладке «План».</div>' +
      '</div>' +
      '<div class="sum" id="mlp-sum"></div><div class="verdict" id="mlp-verdict"></div><div class="rec" id="mlp-rec" hidden></div><div class="card buy" id="mlp-buy" hidden></div>' +
      '<div class="acts"><button type="button" class="btn" id="mlp-pdf">Скачать расчёт в PDF</button><a class="btn wa" id="mlp-wa" target="_blank" rel="noopener">Обсудить с консультантом в WhatsApp</a></div>' +
      '<p class="note">Ориентировочный расчёт по типовым кривым света с учётом отражения от стен и потолка, статистика без полосы 0,5 м у стен. Не заменяет проект в DIALux — для него обратитесь к нам.</p>' +
    '</div></div>';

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
    $('mlp-dims').innerHTML = h;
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
      return '<div class="grp" data-g="' + g.id + '" style="border-left-color:' + c + '">' +
        '<div class="grp-h"><span class="tag" style="background:' + c + '">' + letterOf(g) + '</span>' +
        '<select data-f="type">' + Object.keys(M.TYPES).map(function (k) { return '<option value="' + k + '"' + (k === g.type ? ' selected' : '') + '>' + M.TYPES[k].name + '</option>'; }).join('') + '</select>' +
        '<label class="sw" title="Включить / выключить группу — чтобы увидеть вклад каждой"><input type="checkbox" data-f="on"' + (g.on !== false ? ' checked' : '') + '><span></span></label>' +
        '<button type="button" class="x" data-del title="Убрать">×</button></div>' +
        (g.type === 'spot' ? prodHTML(g) : '') +
        (g.prod ? '<div class="row"><div><label>Сколько шт.</label><input data-f="count" type="number" min="0" max="60" step="1" value="' + g.count + '"></div>' +
          (g.lamp ? '<div><label>Ламп в одном</label><input data-f="lamps" type="number" min="1" max="4" step="1" value="' + g.lamps + '"></div>' : '<div></div>') + '</div>' :
        '<div class="row three"><div><label>Сколько шт.</label><input data-f="count" type="number" min="0" max="60" step="1" value="' + g.count + '"></div>' +
        '<div><label>Ламп в одном</label><input data-f="lamps" type="number" min="1" step="1" value="' + g.lamps + '"></div>' +
        '<div><label>Единицы</label><select data-f="mode"><option value="w"' + (g.mode === 'w' ? ' selected' : '') + '>Вт</option><option value="lm"' + (g.mode === 'lm' ? ' selected' : '') + '>лм</option></select></div></div>' +
        '<div class="row"><div><label>' + (g.mode === 'w' ? 'Вт на лампу' : 'лм на лампу') + '</label><input data-f="' + (g.mode === 'w' ? 'watts' : 'lm') + '" type="number" min="0" step="' + (g.mode === 'w' ? 0.5 : 10) + '" value="' + (g.mode === 'w' ? g.watts : g.lm) + '"></div>' +
        '<div><label>Источник света</label><select data-f="eff">' + LAMPS.map(function (l, k) { return '<option value="' + k + '"' + (k === (g.eff || 0) ? ' selected' : '') + '>' + l[0] + '</option>'; }).join('') + '</select></div></div>') +
        '<div class="row">' + (wall ? '<div><label>Высота, м</label><input data-f="mountH" type="number" min="0.5" step="0.05" value="' + g.mountH + '"></div>'
              : '<div><label>Свес, м</label><input data-f="drop" type="number" min="0" step="0.05" value="' + g.drop + '"></div>') +
        (g.type === 'spot' ? '<div><label>Угол луча, °</label><input data-f="beam" type="number" min="8" max="150" step="1" value="' + g.beam + '"></div>' : '<div></div>') + '</div>' +
        (g.type === 'pendant' || g.type === 'wall' ? '<div class="hint">В карточке часто указана <b>максимальная</b> мощность патрона («5×40 Вт E14») — это не мощность лампы. LED-лампа E14 обычно 5–7 Вт, E27 — 8–12 Вт.</div>' : '') +
        '<div class="hint note" data-note' + (g.note ? '' : ' hidden') + '>' + esc(g.note || '') + '</div>' +
        '<div class="hint" data-info></div></div>';
    }).join('') || '<div class="hint">Добавьте светильник.</div>';
    updateGroupInfo();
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
  function prodHTML(g) {
    if (!g.prod) return '<button type="button" class="btn small ghost pr-pick" data-pick>Выбрать из каталога Moonlight</button>';
    var line = function (x, k) { return '<div class="pr-line">' + thumb(x) + '<div><b>' + esc(x.n) + '</b><span>' + k + '</span></div></div>'; };
    return '<div class="pr-card">' + line(g.prod, som(g.prod.p) + (g.lamp ? '' : g.prod.lm ? ' · ' + fmt(g.prod.lm) + ' лм' : ' · поток примерный, посчитан по мощности')) +
      (g.lamp ? line(g.lamp, som(g.lamp.p) + ' · ' + fmt(g.lamp.lm) + ' лм · ' + fmt(g.lamp.w, 1) + ' Вт') : '') +
      '<div class="pr-act"><button type="button" class="btn small ghost" data-pick>Заменить</button><button type="button" class="btn small ghost" data-unpick>Убрать товар</button></div></div>';
  }
  function setProd(g, x, lamp) {
    var one = function (q) { return { id: q.id, n: q.n, p: q.p, i: q.i, s: q.s, lm: q.lm }; };
    dropProd(g); g.prod = one(x); g.lamps = x.lamps;
    if (lamp) { g.lamp = one(lamp); g.lamp.w = lamp.w; g.mode = 'lm'; g.lm = lamp.lm; g.pw = lamp.w; g.eff = 0; g.beam = lamp.beam; }
    else {
      g.eff = 1; g.pw = x.w || 0; if (x.beam) g.beam = x.beam;
      if (x.lm) { g.mode = 'lm'; g.lm = x.lm; } else { g.mode = 'w'; g.watts = x.w; }
    }
  }
  var pk = null; // открытое окно выбора: { g, D, x — выбранный корпус, kind, col, q, every }
  function openPick(g) {
    closePick();
    pk = { g: g, kind: '', col: '', q: '', every: false };
    var o = document.createElement('div'); o.className = 'pk'; o.innerHTML = '<div class="pk-box" role="dialog" aria-modal="true" aria-label="Выбор из каталога"><div class="pk-h"><b></b><button type="button" class="x" data-pkx aria-label="Закрыть">×</button></div><div class="pk-f"></div><div class="pk-l"><div class="hint">Загружаем каталог…</div></div></div>';
    root.appendChild(o); pk.el = o; document.body.style.overflow = 'hidden'; pickHead();
    var me = pk;
    (window.MLPShop ? Promise.resolve() : loadScript(BASE + 'shopcat.js' + VER)).then(function () { return window.MLPShop.load(); })
      .then(function (D) { if (pk !== me) return; pk.D = D; pickFilters(); pickList(); },
        function () { if (pk === me) o.querySelector('.pk-l').innerHTML = '<div class="hint">Каталог не загрузился. Проверьте интернет и откройте окно ещё раз.</div>'; });
  }
  function closePick() { if (!pk) return; pk.el.remove(); document.body.style.overflow = ''; pk = null; }
  function pickHead() { pk.el.querySelector('.pk-h b').textContent = pk.x ? 'Лампа ' + pk.x.sock + (pk.x.lamps > 1 ? ', ' + pk.x.lamps + ' шт. в корпус' : '') : 'Софиты и споты'; }
  function pickFilters() {
    var chip = function (k, v, t) { return '<button type="button" data-pf="' + k + ':' + v + '"' + (pk[k] === v ? ' class="on"' : '') + '>' + t + '</button>'; }, h;
    if (pk.x) h = '<button type="button" data-pkback>← К корпусам</button><span class="pk-sel">' + esc(pk.x.n) + '</span>';
    else h = chip('kind', '', 'Все') + chip('kind', 'in', 'Встраиваемые') + chip('kind', 'on', 'Накладные') + '<i></i>' + chip('col', 'w', 'Белые') + chip('col', 'b', 'Чёрные') +
      '<input type="search" data-pq placeholder="Название или артикул" value="' + esc(pk.q) + '">';
    if (rooms.length > 1) h += '<label><input type="checkbox" data-pevery' + (pk.every ? ' checked' : '') + '> Поставить во все комнаты вместо всех спотов</label>';
    pk.el.querySelector('.pk-f').innerHTML = h;
  }
  function pickList() {
    var box = pk.el.querySelector('.pk-l'), h;
    if (!pk.x) {
      var q = pk.q.trim().toLowerCase(), L = pk.D.fix.filter(function (x) { return (!pk.kind || x.kind === pk.kind) && (!pk.col || x.col === pk.col) && (!q || (x.n + ' ' + x.s).toLowerCase().indexOf(q) >= 0); });
      h = L.map(function (x) {
        return '<button type="button" class="pk-i" data-pid="' + x.id + '">' + thumb(x) + '<span class="pk-n">' + esc(x.n) + '</span><span class="pk-s">' +
          (x.sock ? 'лампа ' + x.sock + (x.lamps > 1 ? ' × ' + x.lamps : '') + ' отдельно' : 'LED ' + fmt(x.w, 1) + ' Вт') + '</span><b>' + som(x.p) + '</b></button>';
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
    var g = pk.g, t = {}; for (var k in g) t[k] = g[k]; setProd(t, x, lamp);
    var L = lumsAll().filter(function (l) { return l.g !== g; }).concat(g.pos.map(function (p) { return { x: p[0], y: p[1], z: lumZ(t), flux: lumFlux(t), type: t.type, beam: t.beam, g: t }; }));
    return M.compute({ poly: makePoly(), H: st.H, wp: st.wp, refl: REFL[st.refl][1], kz: KZ[st.kz][1] }, L, { fast: true }).avg;
  }
  function pickDone(lamp) {
    var x = pk.x, g = pk.g, every = pk.every; closePick();
    (every ? [].concat.apply([], rooms.map(function (r) { return r.groups.filter(function (q) { return q.type === 'spot'; }); })) : [g]).forEach(function (q) { setProd(q, x, lamp); });
    renderGroups(); update(); renderTabs();
  }
  function pickClick(t) {
    if (t === pk.el || t.closest('[data-pkx]')) { closePick(); return; }
    var f = t.closest('[data-pf]'); if (f) { var v = f.dataset.pf.split(':'); pk[v[0]] = v[0] === 'col' && pk.col === v[1] ? '' : v[1]; pickFilters(); pickList(); return; }
    if (t.closest('[data-pkback]')) { pk.x = null; pickHead(); pickFilters(); pickList(); return; }
    var a = t.closest('[data-pid]'), b = t.closest('[data-plid]');
    if (a) { pk.x = pk.D.fix.filter(function (x) { return x.id === a.dataset.pid; })[0]; if (!pk.x.sock) { pickDone(null); return; } pickHead(); pickFilters(); pickList(); }
    else if (b) pickDone(pk.D.lamps.filter(function (x) { return x.id === b.dataset.plid; })[0]);
  }
  // Список покупок по всей квартире: корпуса и лампы, одинаковые складываются
  function buyList() {
    var by = {}, out = [];
    var add = function (x, n) { if (!n) return; if (!by[x.id]) out.push(by[x.id] = { x: x, n: 0 }); by[x.id].n += n; };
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
    else if (r.avg > st.E * 1.8) { cls = 'warn'; txt = 'Света с большим запасом — можно взять модели слабее или поставить диммер.'; }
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
    res = calc(fast);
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
    $('mlp-wa').href = 'https://wa.me/' + WA + '?text=' + encodeURIComponent(waText());
    legend(); draw(); if (!fast) renderBuy();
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
    $('mlp-c-apt').hidden = !all; $('mlp-c-room').hidden = $('mlp-c-lum').hidden = $('mlp-c-el').hidden = all;
    root.querySelector('.views').hidden = all || !!tr; $('mlp-tools2d').hidden = all || !!tr || view3d; $('mlp-hint2d').hidden = all || !!tr || view3d;
    if (all) { $('mlp-rec').hidden = true; $('mlp-symrec').hidden = true; }
  }
  function openRoom(r) {
    if (tr) return;
    clearTimeout(recT); st = r; all = false;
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
      return '<tr data-ri="' + i + '"><td><span class="mk ' + vd.cls + '"></span> ' + esc(roomName(r)) + '</td><td>' + fmt(x.area, 1) + '</td><td>' + fmt(x.avg) + ' / ' + fmt(r.E) + '</td><td>' + fmt(x.W) + '</td></tr>';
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
    $('mlp-rec').hidden = true; $('mlp-symrec').hidden = true;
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
    all = s.a < 0 && rooms.length > 1; st = rooms[Math.max(0, Math.min(rooms.length - 1, s.a))];
    syncSide(); sideMode(); renderDims(); renderGroups(); update();
  });
  function histRec() { if (tr) return; hist.rec(); histUI(); }
  function histUI() { var c = hist.can(); $('mlp-undo').disabled = !c[0]; $('mlp-redo').disabled = !c[1]; }
  function histGo(back) {
    if (tr) { back ? tr.h.undo() : tr.h.redo(); return; }
    clearTimeout(hT); histRec(); // незаписанное изменение — сначала в историю
    if (back ? hist.undo() : hist.redo()) { clearTimeout(hT); histUI(); }
  }
  document.addEventListener('keydown', function (e) {
    if (!(e.ctrlKey || e.metaKey) || e.altKey) return;
    var z = e.code === 'KeyZ', y = e.code === 'KeyY'; if (!z && !y) return;
    var t = e.target; if (t && t !== document.body && !root.contains(t)) return; // чужие поля Тильды не трогаем
    if (!root.getClientRects().length) return;
    e.preventDefault(); histGo(z && !e.shiftKey);
  });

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
    if (!res || drag) return;
    if (res.active && res.avg >= st.E * 0.9 && res.u0 >= 0.4) return;
    if (st.groups.some(function (g) { return g.fixed; })) return; // расстановка по проекту — места не предлагаем менять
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
    var others = lumsAll().filter(function (l) { return !isSpot(l.g); }), found = null, last = null;
    for (var i = 0; i < cands.length && !found; i++) {
      var c = cands[i], cc = counts.slice(); cc[ti] += c.n - cur;
      var plan = spotPlan(cc, c.pts), test = others.slice();
      gs.forEach(function (g, j) { if (g.on !== false) plan.pos[j].forEach(function (p) { test.push({ x: p[0], y: p[1], z: lumZ(g), flux: lumFlux(g), type: g.type, beam: g.beam }); }); });
      var r = M.compute(room, test, { fast: true }); last = { c: c, r: r };
      if (r.avg >= st.E && r.u0 >= 0.4) { r = M.compute(room, test); last = { c: c, r: r }; if (r.avg >= st.E && r.u0 >= 0.4) found = last; } // перепроверка точным расчётом
    }
    var name = M.TYPES[tg.type].name.toLowerCase(), txt, btn = '';
    if (found) {
      var N = found.c.n, sym = found.c, d = N - cur;
      txt = (isNew ? 'Добавьте ' + N + ' ' + plural(N, 'спот', 'спота', 'спотов') + ' (' + fmt(lumWatts(tg), 1) + ' Вт)'
        : gs.length > 1 ? 'Поставьте всего ' + N + ' спотов вместо ' + cur + ' (+' + d + ' в группу ' + letterOf(tg) + ')'
        : 'Поставьте ' + N + ' вместо ' + cur + ' в группе ' + letterOf(tg) + ' (' + name + ')') +
        (sym.cfg ? ', ' + cfgText(sym) : '') + ' — будет в среднем ' + fmt(found.r.avg) + ' лк, минимум ' + fmt(found.r.min) + ' лк, равномерность ' + fmt(found.r.u0, 2) + '.';
      btn = '<button type="button" class="btn small" id="mlp-rec-go">Применить</button>';
      recApply = function () {
        if (isNew) { addGroup('spot'); st.groups[st.groups.length - 1].count = N; }
        else tg.count += d;
        relayoutSpots(); renderGroups(); update();
      };
    } else if (last && last.r.avg < st.E) {
      txt = 'Даже ' + last.c.n + ' ' + plural(last.c.n, 'спот', 'спота', 'спотов') + ' не дотягивают до нормы — выберите модели мощнее (нужно примерно в ' + fmt(st.E / Math.max(1, last.r.avg) * 1.05, 1) + ' раза больше света).';
    } else return;
    box.innerHTML = '<span><b>Рекомендация:</b> ' + esc(txt) + '</span>' + btn; box.hidden = false;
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
      norm: st.E, mode: mode3d, colorAt: colorAt, scaleMax: scaleMax(), refit: refit });
  }
  function setView(v) {
    view3d = v === '3d';
    root.querySelectorAll('.views button').forEach(function (b) { b.classList.toggle('on', b.dataset.view === v); });
    $('mlp-3d').style.height = Math.max(320, cv.clientHeight || 420) + 'px';
    cv.hidden = view3d; $('mlp-3d').hidden = !view3d;
    $('mlp-tools2d').hidden = $('mlp-hint2d').hidden = view3d; $('mlp-tools3d').hidden = $('mlp-hint3d').hidden = !view3d;
    $('mlp-legend').hidden = view3d && mode3d === 'real';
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
      [0.5, 1, 1.5].forEach(function (f) {
        var lv = st.E * f, segs = M.isolines(g, lv); if (!segs.length) return;
        ctx.strokeStyle = f === 1 ? 'rgba(255,255,255,.95)' : 'rgba(255,255,255,.55)'; ctx.lineWidth = f === 1 ? 1.6 : 1;
        ctx.beginPath(); segs.forEach(function (s) { ctx.moveTo(X(s[0][0]), Y(s[0][1])); ctx.lineTo(X(s[1][0]), Y(s[1][1])); }); ctx.stroke();
        var s0 = segs[Math.floor(segs.length / 3)], tx = X((s0[0][0] + s0[1][0]) / 2), ty = Y((s0[0][1] + s0[1][1]) / 2);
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
  }

  // ---------- Перетаскивание ----------
  var drag = null;
  function toM(e) { var r = cv.getBoundingClientRect(); return [(e.clientX - r.left - view.ox) / view.sc, (e.clientY - r.top - view.oy) / view.sc]; }
  function snap(v) { return Math.round(v * 20) / 20; }
  function hit(pt) {
    var R = 14 / view.sc, poly = makePoly(), best = null, bd = R;
    st.groups.forEach(function (g) { g.pos.forEach(function (p, i) { var d = Math.hypot(p[0] - pt[0], p[1] - pt[1]); if (d < bd) { bd = d; best = { kind: 'lum', g: g, i: i }; } }); });
    if (best) return best;
    poly.forEach(function (p, i) { var d = Math.hypot(p[0] - pt[0], p[1] - pt[1]); if (d < bd) { bd = d; best = { kind: 'vtx', i: i }; } });
    if (best) return best;
    poly.forEach(function (p, i) { var q = poly[(i + 1) % poly.length], d = Math.hypot((p[0] + q[0]) / 2 - pt[0], (p[1] + q[1]) / 2 - pt[1]); if (d < bd) { bd = d; best = { kind: 'mid', i: i }; } });
    return best;
  }
  function toCustom() { if (st.shape !== 'custom') { st.poly = makePoly().map(function (p) { return p.slice(); }); st.shape = 'custom'; renderDims(); } }
  var raf = 0; function later() { if (!raf) raf = requestAnimationFrame(function () { raf = 0; update(true); }); }
  var lastTap = { t: 0, i: -1 };
  cv.addEventListener('pointerdown', function (e) {
    if (tr) { trDown(e); return; }
    if (all) { var ar = allRoomAt(e); if (ar) openRoom(ar); return; }
    if (!view) return; var pt = toM(e), h = hit(pt); if (!h) return;
    e.preventDefault(); cv.setPointerCapture(e.pointerId);
    // двойное касание угла на телефоне = удалить угол (dblclick на тачскрине ненадёжен)
    if (h.kind === 'vtx' && e.pointerType !== 'mouse') {
      var now = Date.now();
      if (lastTap.i === h.i && now - lastTap.t < 400) { lastTap.t = 0; removeVertex(h.i); return; }
      lastTap = { t: now, i: h.i };
    }
    if (h.kind === 'mid') { toCustom(); st.poly.splice(h.i + 1, 0, [snap(pt[0]), snap(pt[1])]); h = { kind: 'vtx', i: h.i + 1 }; }
    else if (h.kind === 'vtx') toCustom();
    drag = h; cv.style.cursor = 'grabbing';
  });
  cv.addEventListener('pointermove', function (e) {
    if (tr) { trMove(e); return; }
    if (all) { var hr = allRoomAt(e); cv.style.cursor = hr ? 'pointer' : 'default'; if (hr !== allHov) { allHov = hr; drawAll(); } return; }
    if (!view) return; var pt = toM(e);
    if (!drag) { cv.style.cursor = hit(pt) ? 'grab' : 'default'; return; }
    var x = snap(pt[0]), y = snap(pt[1]), poly = makePoly();
    if (drag.kind === 'lum') {
      if (M.TYPES[drag.g.type].mount === 'wall') drag.g.pos[drag.i] = M.snapToWall(poly, pt[0], pt[1], 0.08); // бра — только на стене
      else if (M.inside(x, y, poly)) drag.g.pos[drag.i] = [x, y];
    } else {
      var prev = st.poly[drag.i]; st.poly[drag.i] = [x, y];
      if (!M.isSimple(st.poly)) st.poly[drag.i] = prev; // не даём «перекрутить» комнату
      else snapWallLums();
    }
    later();
  });
  // после изменения стен бра остаются на стенах
  function snapWallLums() {
    var poly = makePoly();
    st.groups.forEach(function (g) { if (M.TYPES[g.type].mount === 'wall') g.pos = g.pos.map(function (p) { return M.snapToWall(poly, p[0], p[1], 0.08); }); });
  }
  function removeVertex(i) { toCustom(); if (st.poly.length > 3) { var prev = st.poly.slice(); st.poly.splice(i, 1); if (!M.isSimple(st.poly)) st.poly = prev; snapWallLums(); update(); } }
  function endDrag() { if (drag) { drag = null; cv.style.cursor = 'default'; update(); } }
  cv.addEventListener('pointerup', function (e) { if (tr) trUp(e); else endDrag(); });
  cv.addEventListener('pointercancel', function (e) { if (tr) trUp(e); else endDrag(); });
  cv.addEventListener('dblclick', function (e) {
    if (tr) { trDbl(e); return; }
    if (all) return;
    var h = hit(toM(e)); if (!h || h.kind !== 'vtx') return;
    removeVertex(h.i);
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
    $('mlp-rtabs').hidden = on;
    $('mlp-tbar').hidden = !on;
    root.querySelector('.views').hidden = on; $('mlp-tools2d').hidden = on; $('mlp-hint2d').hidden = on;
    $('mlp-legend').hidden = on || (view3d && mode3d === 'real');
    $('mlp-trace').textContent = st.bg ? 'Загрузить другой план' : 'Обвести по своему плану';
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
    var add = tr.add;
    if (add) { var nr = newRoom(); rooms.push(nr); st = nr; all = false; }
    st.bg = { img: tr.img, mpp: mpp, ax: ax, p0: p0, sh: [bb.x0, bb.y0], show: true };
    $('mlp-bgshow').checked = true;
    st.shape = 'custom'; st.poly = poly;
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

  // ---------- Ввод ----------
  document.addEventListener('keydown', function (e) { if (pk && e.key === 'Escape') closePick(); });
  root.addEventListener('click', function (e) {
    if (pk && pk.el.contains(e.target)) { pickClick(e.target); return; }
    var pb = e.target.closest('[data-pick],[data-unpick]');
    if (pb) {
      var pg = st.groups.filter(function (x) { return x.id === +pb.closest('.grp').dataset.g; })[0]; if (!pg) return;
      if (pb.hasAttribute('data-pick')) openPick(pg); else { dropProd(pg); renderGroups(); update(); }
      return;
    }
    if (e.target.closest('[data-cartadd]')) { addCart(); return; }
    if (e.target.closest('[data-cartopen]')) { if (buyLack(buyList()).length) renderBuy(); else if (window.tcart__openCart) window.tcart__openCart(); return; } // корзину успели почистить — снова «Добавить»
    var b = e.target.closest('[data-shape]'); if (b) { setShape(b.dataset.shape); return; }
    var vb = e.target.closest('[data-view]'); if (vb) { setView(vb.dataset.view); return; }
    var mb = e.target.closest('[data-m3]');
    if (mb) { mode3d = mb.dataset.m3; root.querySelectorAll('[data-m3]').forEach(function (x) { x.classList.toggle('on', x === mb); }); $('mlp-legend').hidden = mode3d === 'real'; refresh3d(); return; }
    if (e.target.closest('#mlp-cam')) { refresh3d(true); return; }
    if (e.target.closest('#mlp-rec-go')) { if (recApply) recApply(); return; }
    if (e.target.closest('#mlp-add')) { addGroup(st.groups.length ? 'spot' : 'pendant'); renderGroups(); update(); return; }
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
  $('mlp-pdf').addEventListener('click', function () {
    var btn = this; btn.disabled = true; btn.textContent = 'Готовим PDF…';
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
          '<div style="padding:8px 12px;background:#f4f4f4;border-radius:6px;margin-bottom:14px">' + esc(vd.txt) + '</div>' +
          tbl([['Помещение', roomText()], ['Рабочая поверхность', fmt(st.wp, 2) + ' м'], ['Отделка', REFL[st.refl][0]], ['Условия', KZ[st.kz][0]], ['Электричество', fmt(res.kwh) + ' кВт·ч/год ≈ ' + fmt(res.cost) + ' сом (' + fmt(st.hours, 1) + ' ч/день)']].concat(
            st.groups.map(function (g) { return ['Группа ' + letterOf(g) + (g.on === false ? ' (выключена)' : ''), g.pos.length + ' шт. · ' + M.TYPES[g.type].name + ' · ' + fmt(lumFlux(g)) + ' лм / ' + fmt(lumWatts(g), 1) + ' Вт']; }))) + foot);
      });
      var BL = buyList();
      if (BL.length) pages.push(head + '<div style="font-size:19px;font-weight:600;margin:18px 0 10px">Светильники и лампы из каталога</div>' +
        tbl(BL.map(function (q) { return [q.x.n, q.n + ' шт. × ' + som(q.x.p), som(q.n * q.x.p)]; }).concat([['Итого', '', som(buySum(BL))]])) +
        '<div style="color:#777;font-size:11px">Цены каталога на ' + d + '. Наличие подтвердит консультант.</div>');
      st = cur; all = wasAll; res = roomRes(st); legend(); draw();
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
      return chain.then(function () { pdf.save(rooms.length > 1 ? 'plan-osveshheniya-kvartiry.pdf' : 'plan-osveshheniya.pdf'); });
    }).catch(function () { alert('Не удалось создать PDF. Проверьте интернет и попробуйте ещё раз.'); })
      .then(function () { btn.disabled = false; btn.textContent = 'Скачать расчёт в PDF'; });
  });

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
  clearTimeout(hT); histRec(); // исходное состояние — первая точка истории
  window.MLPlanner = { get state() { return st; }, fixTrace: function (lim) { fixTrace(planImg(), lim); }, rooms: function () { return rooms; }, openRoom: function (i) { openRoom(rooms[i]); }, openAll: openAll, update: update, result: function () { return res; }, trace: function () { return tr; }, startTrace: startTrace, autoFind: function (p) { autoFind(p); } }; // для отладки
})();
