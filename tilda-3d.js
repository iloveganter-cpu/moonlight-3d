/*
 * 3D view for Tilda store product cards (moonlight-kg.store).
 *
 * Adds a «3D-модель» button over the gallery of products listed in
 * models.json (keyed by Tilda product uid = data-product-lid). The viewer
 * (<model-viewer>) and the model are loaded only when the button is pressed.
 * Products not in models.json are left untouched.
 *
 * Install: one line in Tilda → Site settings → Insert code → inside HEAD:
 *   <script src="https://iloveganter-cpu.github.io/moonlight-3d/tilda-3d.js" defer></script>
 * Served by GitHub Pages (10-minute cache), so a push is live within minutes:
 * new models need no Tilda edits or republishing.
 */
(function () {
  "use strict";

  var MODEL_VIEWER =
    "https://cdn.jsdelivr.net/npm/@google/model-viewer@4.3.1/dist/model-viewer.min.js";
  var CARD_SELECTOR =
    ".t-store__product-popup[data-product-lid], .t-store__product-snippet[data-product-lid]";
  var script = document.currentScript;
  var BASE = script && script.src ? script.src.replace(/[^\/]*$/, "") : "./";

  var models = null;
  var overlay = null;

  function asset(path) {
    return /^https?:/.test(path) ? path : BASE + path;
  }

  // ---------------------------------------------------------------- styles
  var CSS = [
    ".ml3d-tools{position:absolute;left:12px;top:12px;z-index:5;display:flex;flex-wrap:wrap;gap:8px}",
    ".ml3d-btn{display:inline-flex;align-items:center;gap:6px;text-decoration:none;",
    "padding:9px 14px;border:0;border-radius:5px;background:#000;color:#fff;cursor:pointer;",
    "font:600 13px/1 Arial,sans-serif;box-shadow:0 2px 8px rgba(0,0,0,.18)}",
    ".ml3d-btn:hover{background:#333;color:#fff}",
    ".ml3d-btn_light{background:#fff;color:#000;box-shadow:0 0 0 1px #000 inset,0 2px 8px rgba(0,0,0,.12)}",
    ".ml3d-btn_light:hover{background:#f2f2f2;color:#000}",
    ".ml3d-btn svg{width:16px;height:16px}",
    ".ml3d-bar a{color:#000;font-weight:600;white-space:nowrap}",
    ".ml3d-overlay{position:fixed;inset:0;z-index:2147483000;background:rgba(0,0,0,.55);",
    "display:flex;align-items:center;justify-content:center;padding:16px;box-sizing:border-box}",
    ".ml3d-card{position:relative;width:min(960px,100%);height:min(760px,100%);background:#fff;",
    "border-radius:8px;overflow:hidden;display:flex;flex-direction:column}",
    ".ml3d-card model-viewer{position:absolute;inset:0;width:100%;height:100%;background:transparent;--poster-color:transparent}",
    ".ml3d-stage{flex:1;min-height:0;position:relative;transition:background .3s}",
    ".ml3d-bg-grey{background:radial-gradient(ellipse at 50% 38%,#eef1f4 0%,#c7ced6 65%,#aab3bd 100%)}",
    ".ml3d-bg-light{background:radial-gradient(ellipse at 50% 38%,#fff 0%,#f1f2f4 60%,#e2e5e9 100%)}",
    ".ml3d-bg-dark{background:radial-gradient(ellipse at 50% 38%,#50585f 0%,#2f3438 60%,#222629 100%)}",
    ".ml3d-bgs{position:absolute;left:12px;top:12px;z-index:2;display:flex;gap:8px;padding:6px;",
    "border-radius:20px;background:rgba(255,255,255,.75)}",
    ".ml3d-bgs button{width:24px;height:24px;border-radius:50%;border:2px solid rgba(0,0,0,.15);padding:0;cursor:pointer}",
    ".ml3d-bgs button.on{border-color:#000}",
    ".ml3d-bar{display:flex;justify-content:space-between;gap:12px;padding:12px 16px;",
    "border-top:1px solid #eee;font:13px/1.4 Arial,sans-serif;color:#555}",
    ".ml3d-bar b{color:#000}",
    ".ml3d-close{position:absolute;right:8px;top:8px;z-index:2;width:44px;height:44px;border:0;",
    "border-radius:50%;background:rgba(255,255,255,.9);cursor:pointer;font:28px/44px Arial,sans-serif;color:#000}",
    ".ml3d-progress{position:absolute;left:0;top:0;height:3px;background:#000;width:0;transition:width .2s}",
    "@media (max-width:640px){.ml3d-overlay{padding:0}.ml3d-card{width:100%;height:100%;border-radius:0}",
    ".ml3d-bar{flex-direction:column;gap:2px}}"
  ].join("");

  function addStyles() {
    var style = document.createElement("style");
    style.textContent = CSS;
    document.head.appendChild(style);
  }

  // ---------------------------------------------------------------- viewer
  var viewerLoading = null;
  function loadViewer() {
    if (window.customElements && customElements.get("model-viewer")) {
      return Promise.resolve();
    }
    if (!viewerLoading) {
      viewerLoading = new Promise(function (resolve, reject) {
        var s = document.createElement("script");
        s.type = "module";
        s.src = MODEL_VIEWER;
        s.onload = resolve;
        s.onerror = reject;
        document.head.appendChild(s);
      });
    }
    return viewerLoading;
  }

  function onKey(event) {
    // Capture phase, so Esc closes only the 3D window, not Tilda's popup under it.
    if (event.key === "Escape" && overlay) {
      event.stopImmediatePropagation();
      event.preventDefault();
      close();
    }
  }

  function close() {
    if (!overlay) return;
    overlay.remove();
    overlay = null;
    window.removeEventListener("keydown", onKey, true);
  }

  // Backgrounds: white shades vanish on white, so the default is a soft
  // grey-blue studio gradient; the viewer can switch and the choice is kept.
  var BGS = [["light", "#f6f7f8", "Светлый фон", 1.1], ["grey", "#c7ced6", "Серый фон", 1.1],
             ["dark", "#2f3438", "Тёмный фон", 1.25]];

  function setupBackgrounds(overlay, viewer) {
    var stage = overlay.querySelector(".ml3d-stage"), box = overlay.querySelector(".ml3d-bgs");
    var cur = "grey";
    try { cur = localStorage.getItem("ml3d-bg") || cur; } catch (e) {}
    function apply(name) {
      BGS.forEach(function (b) {
        if (b[0] !== name) return;
        stage.className = "ml3d-stage ml3d-bg-" + name;
        viewer.setAttribute("exposure", b[3]);
      });
      [].forEach.call(box.children, function (btn) {
        btn.classList.toggle("on", btn.getAttribute("data-bg") === name);
      });
      try { localStorage.setItem("ml3d-bg", name); } catch (e) {}
    }
    BGS.forEach(function (b) {
      var btn = document.createElement("button");
      btn.type = "button";
      btn.setAttribute("data-bg", b[0]);
      btn.setAttribute("aria-label", b[2]);
      btn.title = b[2];
      btn.style.background = b[1];
      btn.addEventListener("click", function () { apply(b[0]); });
      box.appendChild(btn);
    });
    if (!BGS.some(function (b) { return b[0] === cur; })) cur = "grey";
    apply(cur);
  }

  function open(model) {
    close();
    overlay = document.createElement("div");
    overlay.className = "ml3d-overlay";
    overlay.innerHTML =
      '<div class="ml3d-card" role="dialog" aria-label="3D-модель">' +
      '<div class="ml3d-progress"></div>' +
      '<button class="ml3d-close" type="button" aria-label="Закрыть">×</button>' +
      '<div class="ml3d-bgs" aria-label="Фон"></div>' +
      '<div class="ml3d-stage"><model-viewer loading="eager" camera-controls auto-rotate auto-rotate-delay="1500" ' +
      'rotation-per-second="20deg" interaction-prompt="none" shadow-intensity="0.6" ' +
      'environment-image="neutral" exposure="1.1" touch-action="pan-y" ' +
      'camera-orbit="0deg 92deg auto" min-camera-orbit="auto 20deg auto" ' +
      'max-camera-orbit="auto 160deg auto"></model-viewer></div>' +
      '<div class="ml3d-bar"><span><b></b></span>' +
      '<span class="ml3d-hint">Вращайте мышкой или пальцем, колёсико / два пальца — приблизить</span>' +
      "</div></div>";
    var viewer = overlay.querySelector("model-viewer");
    setupBackgrounds(overlay, viewer);
    viewer.setAttribute("alt", model.title || "3D-модель товара");
    viewer.setAttribute("poster", asset(model.poster));
    // Optional per-model start view, e.g. sconces a little from the side.
    if (model.orbit) viewer.setAttribute("camera-orbit", model.orbit);
    overlay.querySelector(".ml3d-bar b").textContent =
      (model.title ? model.title + " · " : "") + (model.size || "");
    if (model.zip) {
      var bar = overlay.querySelector(".ml3d-bar");
      bar.insertBefore(downloadLink(model, "a"), bar.lastChild);
    }
    var progress = overlay.querySelector(".ml3d-progress");
    viewer.addEventListener("progress", function (e) {
      var p = e.detail.totalProgress;
      progress.style.width = p * 100 + "%";
      if (p >= 1) setTimeout(function () { progress.style.opacity = 0; }, 300);
    });
    overlay.addEventListener("click", function (e) {
      if (e.target === overlay || e.target.classList.contains("ml3d-close")) close();
    });
    window.addEventListener("keydown", onKey, true);
    document.body.appendChild(overlay);

    loadViewer().then(function () {
      viewer.setAttribute("src", asset(model.glb));
    }, function () {
      overlay.querySelector(".ml3d-hint").textContent =
        "Не удалось загрузить 3D-просмотрщик. Попробуйте обновить страницу.";
    });
  }

  // ---------------------------------------------------------------- buttons
  var ICON =
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" ' +
    'stroke-linejoin="round"><path d="M12 2 3 7v10l9 5 9-5V7z"/><path d="M3 7l9 5 9-5M12 12v10"/></svg>';

  var DOWNLOAD_ICON =
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" ' +
    'stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v12M7 10l5 5 5-5M4 21h16"/></svg>';

  // style "button": gallery button; "a": plain link in the viewer's bar.
  function downloadLink(model, style) {
    var link = document.createElement("a");
    link.href = asset(model.zip);
    link.setAttribute("download", "");
    link.rel = "nofollow";
    link.title = "Бесплатно для дизайнеров: 3ds Max (Corona, V-Ray), Blender, SketchUp — " +
      "FBX, BLEND, GLB, OBJ, DAE, текстуры" + (model.zipSize ? " · " + model.zipSize : "");
    if (style === "button") {
      link.className = "ml3d-btn ml3d-btn_light";
      link.innerHTML = DOWNLOAD_ICON + "<span>Скачать 3D</span>";
    } else {
      link.textContent = "Скачать модель: 3ds Max, Blender, SketchUp" +
        (model.zipSize ? " · " + model.zipSize : "");
    }
    link.addEventListener("click", function (e) {
      e.stopPropagation();
      track("download_3d", model);
    });
    return link;
  }

  function track(name, model) {
    try {
      if (window.gtag) window.gtag("event", name, {
        item_id: model.code || "", item_name: model.title || "", item_brand: model.brand || "",
        page_path: location.pathname });
    } catch (e) {}
  }

  // The designers' library page (/3d): a Tilda T123 block with
  // <div id="ml-3d-lib"></div>; library.js draws the catalogue into it.
  function startLibrary() {
    var box = document.getElementById("ml-3d-lib");
    if (!box || box.getAttribute("data-on")) return;
    box.setAttribute("data-on", "1");
    var css = document.createElement("link");
    css.rel = "stylesheet";
    css.href = BASE + "library.css?v=1";
    document.head.appendChild(css);
    var s = document.createElement("script");
    s.src = BASE + "library.js?v=1";
    document.head.appendChild(s);
  }

  function decorate(card) {
    var model = models[card.getAttribute("data-product-lid")];
    if (!model || card.querySelector(".ml3d-tools")) return;
    var slider = card.querySelector(".js-store-prod-slider");
    if (!slider) return;
    if (getComputedStyle(slider).position === "static") slider.style.position = "relative";
    var tools = document.createElement("div");
    tools.className = "ml3d-tools";
    var button = document.createElement("button");
    button.type = "button";
    button.className = "ml3d-btn";
    button.innerHTML = ICON + "<span>3D-модель</span>";
    button.addEventListener("click", function (e) {
      e.preventDefault();
      e.stopPropagation();
      open(model);
    });
    tools.appendChild(button);
    if (model.zip) tools.appendChild(downloadLink(model, "button"));
    slider.appendChild(tools);
  }

  // Our own catalogue (cat.js / shop.js) reuses one popup, .mk-pop-card,
  // and swaps its data-id and content for each product.
  function decorateMk(card) {
    var id = card.getAttribute("data-id");
    var old = card.querySelector(".ml3d-tools");
    if (old && old.getAttribute("data-for") === id) return;
    if (old) old.parentNode.removeChild(old);
    var model = models[id];
    var holder = card.querySelector(".mk-pop-img");
    if (!model || !holder) return;
    if (getComputedStyle(holder).position === "static") holder.style.position = "relative";
    var tools = document.createElement("div");
    tools.className = "ml3d-tools";
    tools.setAttribute("data-for", id);
    var button = document.createElement("button");
    button.type = "button";
    button.className = "ml3d-btn";
    button.innerHTML = ICON + "<span>3D-модель</span>";
    button.addEventListener("click", function (e) {
      e.preventDefault();
      e.stopPropagation();
      open(model);
    });
    tools.appendChild(button);
    if (model.zip) tools.appendChild(downloadLink(model, "button"));
    holder.appendChild(tools);
  }

  var queued = false;
  function scan() {
    queued = false;
    var cards = document.querySelectorAll(CARD_SELECTOR);
    for (var i = 0; i < cards.length; i++) decorate(cards[i]);
    var pops = document.querySelectorAll(".mk-pop-card[data-id]");
    for (var j = 0; j < pops.length; j++) decorateMk(pops[j]);
  }

  function start(map) {
    models = map || {};
    if (!Object.keys(models).length) return;
    addStyles();
    window.ML3D = { models: models, open: open, downloadLink: downloadLink, track: track, base: BASE };
    startLibrary();
    scan();
    new MutationObserver(function () {
      if (!queued) {
        queued = true;
        setTimeout(scan, 50);   // not rAF: it never fires in a hidden tab
      }
    }).observe(document.body, { childList: true, subtree: true,
                               attributes: true, attributeFilter: ["data-id"] });
  }

  function init() {
    fetch(BASE + "models.json")
      .then(function (r) { return r.ok ? r.json() : {}; })
      .then(start, function () {});
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
