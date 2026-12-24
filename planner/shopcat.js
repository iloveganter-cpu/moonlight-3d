/* Moonlight: планировщик — светильники и лампы из живого каталога сайта (Тильда). Только чтение.
   MLPShop.load(type) → { kinds: [[код, название]], fix: [...], lamps: [...] }, type — тип группы планировщика.
   fix:  { id, n, p, i, s, u, kind, col, sock, lamps, nl, w, lm, beam }  nl — число ламп указано в карточке
   lamp: { id, n, p, i, s, u, sock, lm, w, k, beam } */
(function () {
  'use strict';
  var API = 'https://store.tildaapi.one/api/getproductslist/', REC = '6184973503';
  var SETS = {
    spot: [['887994409951', 'in', 'Встраиваемые'], ['418832749341', 'on', 'Накладные'], ['233961987274', 'tr', 'Трековые 220V']],
    pendant: [['919931700831', 'pl', 'Люстры'], ['720977851371', 'pd', 'Подвесы']],
    ceiling: [['414924395564', 'cl', 'Потолочные люстры'], ['966295338414', 'te', 'Технические']],
    wall: [['178905467461', 'br', 'Бра']]
  };
  var LAMPS = ['256076750132', '987897762322', '165766834622', '114376033542'];
  var tx = typeof document !== 'undefined' ? document.createElement('textarea') : null;
  function clean(s) { s = String(s || '').replace(/<[^>]+>/g, ' '); if (tx) { tx.innerHTML = s; s = tx.value; } return s.replace(/\s+/g, ' ').trim(); }
  function num(v) { var m = String(v || '').replace(/(\d)\s+(?=\d{3}(\D|$))/g, '$1').replace(/,/g, '.').match(/\d+(\.\d+)?/); return m ? +m[0] : 0; }
  // «10/20/30 W» — переключаемая мощность: считаем по наибольшей
  function watts(v) { var m = String(v || '').replace(/,/g, '.').match(/\d+(\.\d+)?(\s*\/\s*\d+(\.\d+)?)*/); return m ? Math.max.apply(null, m[0].split('/').map(Number)) : 0; }
  // характеристики: поле Тильды и строки «Ключ: значение» из описания
  function specs(p) {
    var o = {};
    var put = function (k, v) { k = clean(k).toLowerCase(); v = clean(v); if (k && v && !(k in o)) o[k] = v; };
    (p.characteristics || []).forEach(function (c) { put(c.title, c.value); });
    String(p.text || '').split(/<br\s*\/?>|<\/p>|<\/div>|<\/li>|\n/i).forEach(function (l) { var m = clean(l).match(/^([^:]{2,60}):\s*(.+)$/); if (m) put(m[1], m[2]); });
    return o;
  }
  function find(o, re) { for (var k in o) if (re.test(k)) return o[k]; return ''; }
  // цоколь пишут и русскими буквами (Е27); «MR16» в каталоге — форма, патрон у таких ламп и корпусов GU10
  function socket(s) {
    s = String(s).toUpperCase().replace(/\s/g, '').replace(/Е/g, 'E').replace(/Х/g, 'X');
    var m = s.match(/GX53|GU10|MR16|E27|E14|GU5\.3|G9|G4/); return m ? (m[0] === 'MR16' ? 'GU10' : m[0]) : '';
  }
  function parse(p, kind) {
    var o = specs(p), n = clean(p.title), gal = []; try { gal = JSON.parse(p.gallery || '[]'); } catch (e) {}
    var x = { id: String(p.uid), n: n, p: Math.round(num(p.price)), s: p.sku || '', i: gal[0] ? gal[0].img : '', u: p.url || '' };
    if (!x.p) return null;
    var so = find(o, /цокол|^патрон/), W = watts(find(o, /мощност/)) || num((n.match(/(\d+(?:[.,]\d+)?)\s*(?:w|вт)(?![a-zа-я])/i) || [])[1]);
    x.sock = socket(so); x.lm = num(find(o, /поток/)); x.w = W;
    if (kind === 'lamp') {
      if (!x.sock || !x.lm || !x.w) return null; // патроны и лампы без данных
      x.k = find(o, /температур/).replace(/К/g, 'K'); x.beam = x.sock === 'GX53' ? 110 : 36; return x;
    }
    var c = n + ' ' + find(o, /цвет (корпус|каркас|издел)|^цвет$/);
    x.kind = kind; x.col = (/бел/i.test(c) ? 'w' : '') + (/ч[её]рн/i.test(c) ? 'b' : '') + (/золот|латун|бронз/i.test(c) ? 'g' : '');
    var spot = /^(in|on|tr)$/.test(kind), a = num(find(o, /угол/));
    x.beam = spot ? (a >= 8 && a <= 150 ? a : x.sock === 'GX53' || /meson|линейн/i.test(n) ? 110 : x.sock ? 36 : 0) : 0;
    if (x.sock) {
      x.w = 0; x.lm = 0;
      // двойной корпус: «GU10*2» в цоколе или «5332-2» в названии (в карточке цоколь тогда бывает один)
      var kl = num(find(o, /^кол.*ламп/)), m = so.match(/(?:GU10|GX53|MR16|[EЕ]27|[EЕ]14|G9|G4)\s*[*xх×]\s*(\d+)/i) || (spot && n.match(/(?:^|\s)\d{3,4}-(\d)(?=\s|$)/));
      var k = kl || (m ? +m[1] : 0);
      x.nl = k > 0 || spot; x.lamps = Math.max(1, Math.min(60, Math.round(k) || (/двойн/i.test(n) ? 2 : 1)));
    } else { x.lamps = 1; x.nl = true; }
    return x;
  }
  var parts = {}, sets = {};
  function part(id) {
    if (parts[id]) return parts[id];
    var out = [];
    var next = function (slice, guard) {
      return fetch(API + '?storepartuid=' + id + '&recid=' + REC + '&getallparts=true&slice=' + slice + '&size=500').then(function (r) { if (!r.ok) throw new Error('store ' + r.status); return r.json(); })
        .then(function (j) { out = out.concat(j.products || []); return j.nextslice && +j.nextslice > slice && guard < 10 ? next(+j.nextslice, guard + 1) : out; });
    };
    return (parts[id] = next(1, 0).catch(function (e) { delete parts[id]; throw e; }));
  }
  function uniq(L) { var seen = {}; return L.filter(function (x) { return x && !seen[x.id] && (seen[x.id] = true); }); }
  function load(type) {
    var S = SETS[type] || SETS.spot;
    return sets[type] || (sets[type] = Promise.all(S.map(function (a) { return part(a[0]); }).concat(LAMPS.map(part))).then(function (R) {
      var fix = [], lamps = [];
      R.forEach(function (L, i) { L.forEach(function (p) { if (i < S.length) fix.push(parse(p, S[i][1])); else lamps.push(parse(p, 'lamp')); }); });
      return { kinds: S.map(function (a) { return [a[1], a[2]]; }), fix: uniq(fix).sort(function (a, b) { return a.p - b.p; }), lamps: uniq(lamps).sort(function (a, b) { return a.lm - b.lm; }) };
    }).catch(function (e) { delete sets[type]; throw e; }));
  }
  window.MLPShop = { load: load, parse: parse };
})();
