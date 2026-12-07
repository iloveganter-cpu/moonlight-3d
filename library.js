/*
 * Designers' 3D library page (/3d) for moonlight-kg.store.
 * Loaded by tilda-3d.js when the page has <div id="ml-3d-lib"></div>
 * (a T123 block). Data: models.json via window.ML3D. Colours come from the
 * site palette variables (--mk-ink, --mk-mut, --mk-line, --ml-amber,
 * --ml-font), so day/night themes apply without extra code.
 */
(function () {
  "use strict";
  var box = document.getElementById("ml-3d-lib");
  var ML = window.ML3D;
  if (!box || !ML) return;

  var CATS = ["Люстры", "Подвесы", "Бра", "Торшеры", "Настольные лампы", "Встраиваемые", "Трековые", "Споты", "Уличные", "Розетки"];
  var PAGE = 24;
  var WA = "996500037733";
  var esc = function (s) {
    return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c];
    });
  };
  var asset = function (p) { return /^https?:/.test(p) ? p : ML.base + p; };
  var plural = function (n, a, b, c) {
    n = Math.abs(n) % 100; var d = n % 10;
    return n > 10 && n < 20 ? c : d === 1 ? a : d > 1 && d < 5 ? b : c;
  };

  var all = Object.keys(ML.models).map(function (uid) {
    var m = ML.models[uid]; m.uid = uid; return m;
  }).filter(function (m) { return m.zip && m.code && m.lib !== 0; });   // lib:0 = other colours of one article
  // colour variants of one article (models.json "group" + "color": [name, hex]) -> swatches on one card
  var groups = {};
  Object.keys(ML.models).forEach(function (uid) {
    var m = ML.models[uid];
    if (m.group && m.color && m.zip) (groups[m.group] = groups[m.group] || []).push(m);
  });
  Object.keys(groups).forEach(function (g) { groups[g].sort(function (a, b) { return a.code.localeCompare(b.code); }); });
  all.forEach(function (m) { if (m.group && groups[m.group] && groups[m.group].length > 1) m.variants = groups[m.group]; });
  all.sort(function (a, b) {
    return CATS.indexOf(a.cat) - CATS.indexOf(b.cat) || (a.brand + a.code).localeCompare(b.brand + b.code);
  });
  var brands = [];
  all.forEach(function (m) { if (brands.indexOf(m.brand) < 0) brands.push(m.brand); });
  brands.sort();
  var cats = CATS.filter(function (c) { return all.some(function (m) { return m.cat === c; }); });

  var ICO = {
    cube: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round" aria-hidden="true"><path d="M12 2 3 7v10l9 5 9-5V7z"/><path d="M3 7l9 5 9-5M12 12v10"/></svg>',
    dl: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3v12M7 10l5 5 5-5M4 21h16"/></svg>',
    go: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17 17 7M9 7h8v8"/></svg>',
    find: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="6.5"/><path d="m16 16 4.5 4.5"/></svg>'
  };

  var HOWTO = [
    ["3ds Max · Corona · V-Ray",
     "<ol><li>File → Import → <b>.fbx</b> (включите Automatic Units Conversion: модель встанет в реальном размере).</li>" +
     "<li>Scripting → Run Script → <b>…_materials.ms</b> из архива. Скрипт создаст PBR-материалы с текстурами и поставит свет 2700&nbsp;K в лампы.</li>" +
     "<li>Для родных материалов Corona: Corona Converter → Convert scene.</li></ol>"],
    ["Blender",
     "<p>Откройте <b>.blend</b> или добавьте модель через File → Append → Object. Материалы и свет уже настроены. " +
     "Подходит и <b>.glb</b> (File → Import → glTF).</p>"],
    ["SketchUp",
     "<p>File → Import → <b>.dae</b>. Папка <b>textures</b> должна лежать рядом с файлом. В SketchUp Pro Studio можно взять <b>.glb</b>.</p>"],
    ["Другие программы",
     "<p>Cinema 4D, Maya, D5 Render, Twinmotion, Unreal: <b>.fbx</b> или <b>.glb</b>. ArchiCAD и Revit: <b>.obj</b>. " +
     "Во всех файлах реальный размер в метрах, ось Z вверх, точка опоры в месте крепления: потолок, стена или пол.</p>"]
  ];

  box.innerHTML =
    '<div class="mk-root m3l-root"><div class="m3l">' +
    '<header class="m3l-hero">' +
    '<p class="m3l-kicker">Для дизайнеров и архитекторов</p>' +
    '<h1>3D-модели светильников и розеток</h1>' +
    '<p class="m3l-lead">Бесплатно и без регистрации. Модели в реальном размере с материалами и текстурами, ' +
    'готовы к вставке в 3ds Max, Blender и SketchUp. Всё это есть в наличии в MOONLIGHT.</p>' +
    '<div class="m3l-stats"><span><b>' + all.length + '</b>' + plural(all.length, "модель", "модели", "моделей") + '</span>' +
    '<span><b>' + brands.length + '</b>' + plural(brands.length, "бренд", "бренда", "брендов") + '</span>' +
    '<span><b>5</b>форматов на выбор</span></div>' +
    '<div class="m3l-formats">' + ["FBX", "BLEND", "GLB", "OBJ", "DAE", "Скрипт для Max"].map(function (f) {
      return "<i>" + f + "</i>"; }).join("") + '</div>' +
    '</header>' +
    '<details class="m3l-how"><summary>Как вставить модель в проект</summary><div class="m3l-how-grid">' +
    HOWTO.map(function (h) { return '<section><h3>' + h[0] + '</h3>' + h[1] + '</section>'; }).join("") +
    '</div></details>' +
    '<div class="m3l-series" hidden></div>' +
    '<div class="m3l-bar">' +
    '<label class="m3l-search">' + ICO.find + '<input type="search" placeholder="Артикул или название" aria-label="Поиск модели"></label>' +
    '<div class="m3l-chips" data-k="cat"><button type="button" class="on" data-v="">Все</button>' +
    cats.map(function (c) { return '<button type="button" data-v="' + esc(c) + '">' + esc(c) + '</button>'; }).join("") + '</div>' +
    '<div class="m3l-chips m3l-chips_b" data-k="brand"><button type="button" class="on" data-v="">Все бренды</button>' +
    brands.map(function (b) { return '<button type="button" data-v="' + esc(b) + '">' + esc(b) + '</button>'; }).join("") + '</div>' +
    '</div>' +
    '<p class="m3l-count" aria-live="polite"></p>' +
    '<div class="m3l-grid"></div>' +
    '<div class="m3l-more-wrap"><button type="button" class="m3l-more">Показать ещё</button></div>' +
    '</div></div>';

  var grid = box.querySelector(".m3l-grid");
  var countEl = box.querySelector(".m3l-count");
  var moreBtn = box.querySelector(".m3l-more");
  var input = box.querySelector(".m3l-search input");
  var state = { cat: "", brand: "", q: "", shown: PAGE };

  function card(m0) {
    var m = m0;
    if (m0.variants && state.q) {                 // search hit on a particular colour: start the card on it
      var hit = m0.variants.filter(function (v) { return norm(v.code).indexOf(norm(state.q)) >= 0; })[0];
      if (hit) m = hit;
    }
    var el = document.createElement("article");
    el.className = "m3l-card";
    el.innerHTML =
      '<button type="button" class="m3l-pic" aria-label="Смотреть 3D ' + esc(m.code) + '">' +
      '<img loading="lazy" alt="' + esc(m.title) + '" src="' + esc(asset(m.poster)) + '">' +
      '<span class="m3l-3d">' + ICO.cube + '3D</span></button>' +
      '<div class="m3l-info"><p class="m3l-brand">' + esc(m.brand) + ' · ' + esc(m.cat) + '</p>' +
      '<h3>' + esc(m.code) + '</h3>' +
      (m0.variants ? '<div class="m3l-sw" role="radiogroup" aria-label="Цвет">' + m0.variants.map(function (v, i) {
        return '<button type="button" role="radio" data-i="' + i + '" aria-checked="' + (v === m) + '" title="' + esc(v.color[0]) +
          '" aria-label="' + esc(v.color[0]) + '" style="background:' + esc(v.color[1]) + '"></button>';
      }).join("") + '<span>' + esc(m.color[0]) + '</span></div>' : "") +
      '<p class="m3l-size">' + esc(m.size || "") + '</p></div>' +
      '<div class="m3l-acts">' +
      '<a class="m3l-dl" href="' + esc(m.zip) + '" rel="nofollow" download>' + ICO.dl + '<span>Скачать</span><em>' + esc(m.zips ? "5 форматов" : m.zipSize || "") + '</em></a>' +
      (m.url ? '<a class="m3l-go" href="' + esc(m.url) + '" title="Страница товара">' + ICO.go + '</a>' : "") +
      '</div>';
    el.querySelector(".m3l-pic").addEventListener("click", function () {
      ML.track("view_3d", m);
      ML.open(m);
    });
    el.querySelector(".m3l-dl").addEventListener("click", function (e) {
      if (m.zips && ML.formats) {
        e.preventDefault();
        ML.formats(m, e.currentTarget);
        return;
      }
      ML.track("download_3d", m);
    });
    [].forEach.call(el.querySelectorAll(".m3l-sw button"), function (b) {
      b.addEventListener("click", function () {
        m = m0.variants[+b.getAttribute("data-i")];
        var img = el.querySelector(".m3l-pic img");
        img.src = asset(m.poster); img.alt = m.title;
        el.querySelector(".m3l-pic").setAttribute("aria-label", "Смотреть 3D " + m.code);
        el.querySelector(".m3l-info h3").textContent = m.code;
        el.querySelector(".m3l-sw span").textContent = m.color[0];
        el.querySelector(".m3l-size").textContent = m.size || "";
        var go = el.querySelector(".m3l-go");
        if (go && m.url) go.href = m.url;
        el.querySelector(".m3l-dl").href = m.zip;
        [].forEach.call(el.querySelectorAll(".m3l-sw button"), function (x) { x.setAttribute("aria-checked", x === b); });
      });
    });
    return el;
  }

  function norm(s) { return String(s || "").toLowerCase().replace(/[\s\-_/]+/g, ""); }

  function list() {
    var q = norm(state.q);
    return all.filter(function (m) {
      return (!state.cat || m.cat === state.cat) && (!state.brand || m.brand === state.brand) &&
        (!q || norm(m.code + m.title + m.brand + m.cat + (m.variants ? m.variants.map(function (v) {
          return v.code + v.color[0]; }).join("") : "")).indexOf(q) >= 0);
    });
  }

  function render() {
    var items = list();
    grid.innerHTML = "";
    items.slice(0, state.shown).forEach(function (m) { grid.appendChild(card(m)); });
    countEl.textContent = items.length ? items.length + " " + plural(items.length, "модель", "модели", "моделей")
      : "Ничего не нашлось. Попробуйте другой артикул или напишите нам.";
    moreBtn.parentNode.style.display = items.length > state.shown ? "" : "none";
  }

  [].forEach.call(box.querySelectorAll(".m3l-chips"), function (group) {
    group.addEventListener("click", function (e) {
      var b = e.target.closest("button");
      if (!b) return;
      [].forEach.call(group.children, function (x) { x.classList.toggle("on", x === b); });
      state[group.getAttribute("data-k")] = b.getAttribute("data-v");
      state.shown = PAGE;
      render();
    });
  });
  var t = null;
  input.addEventListener("input", function () {
    clearTimeout(t);
    t = setTimeout(function () { state.q = input.value; state.shown = PAGE; render(); }, 150);
  });
  moreBtn.addEventListener("click", function () { state.shown += PAGE; render(); });

  // Whole series in one archive (series.json): e.g. Kranz Round, all articles x all colours.
  var serBox = box.querySelector(".m3l-series");
  fetch(ML.base + "series.json").then(function (r) { return r.json(); }).then(function (list) {
    if (!list || !list.length) return;
    serBox.innerHTML = '<h2>Серии целиком</h2>' + list.map(function (s) {
      return '<article class="m3l-ser" id="series-' + esc(s.id) + '">' +
        '<img loading="lazy" alt="' + esc(s.title) + '" src="' + esc(asset(s.poster)) + '">' +
        '<div class="m3l-ser-info"><p class="m3l-brand">' + esc(s.brand) + ' · ' + esc(s.cat) + '</p>' +
        '<h3>' + esc(s.title) + ' — вся серия</h3><p class="m3l-size">' + esc(s.text) + '</p>' +
        '<div class="m3l-acts"><a class="m3l-dl" href="' + esc(s.zip) + '" rel="nofollow" download>' + ICO.dl +
        '<span>Скачать серию</span><em>' + esc(s.zipSize || "") + '</em></a>' +
        (s.page ? '<a class="m3l-go" href="' + esc(s.page) + '" title="Страница серии">' + ICO.go + '</a>' : '') +
        '</div></div></article>';
    }).join("");
    serBox.hidden = false;
    [].forEach.call(serBox.querySelectorAll(".m3l-dl"), function (a, i) {
      a.addEventListener("click", function () {
        var s = list[i];
        ML.track("download_3d", { code: s.id + "-series", title: s.title, brand: s.brand }, "series");
      });
    });
  }).catch(function () {});

  var hash = decodeURIComponent((location.hash || "").slice(1));
  if (hash) { input.value = hash; state.q = hash; }

  // Order: most expensive first, across all categories. Prices come live from the
  // Tilda store (same catalogue as the site), so the order follows price changes.
  // Products hidden from the store have no price and go last.
  var STORE = "https://store.tildaapi.one/api/getproductslist/?storepartuid=111565813801&recid=1&size=500&slice=";
  function getSlice(n) {
    return fetch(STORE + n).then(function (r) { return r.json(); });
  }
  function byPrice(prices) {
    all.forEach(function (m) { m.price = prices[m.uid] || 0; });
    all.sort(function (a, b) {
      return b.price - a.price || (a.brand + a.code).localeCompare(b.brand + b.code);
    });
  }
  var done = false;
  function first() { if (!done) { done = true; render(); } }
  countEl.textContent = "Загружаю модели…";
  getSlice(1).then(function (j) {
    var pages = Math.ceil((j.total || 0) / 500), rest = [];
    for (var n = 2; n <= pages && n <= 10; n++) rest.push(getSlice(n));
    return Promise.all(rest).then(function (more) { return [j].concat(more); });
  }).then(function (parts) {
    var prices = {};
    parts.forEach(function (j) {
      (j.products || []).forEach(function (p) { prices[p.uid] = parseFloat(p.price) || 0; });
    });
    byPrice(prices);
    if (done) render(); else first();
  }).catch(first);
  setTimeout(first, 3000);
})();
