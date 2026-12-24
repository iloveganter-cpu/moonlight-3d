/* Moonlight: планировщик — софиты, споты и лампы из живого каталога сайта (Тильда). Только чтение.
   MLPShop.load() → { fix: [корпуса и LED-светильники], lamps: [лампы] }.
   fix:  { id, n, p, i, s, kind: 'in' | 'on', col, sock: 'GU10' | 'GX53' | '', lamps, w, lm, beam }
   lamp: { id, n, p, i, s, sock, lm, w, k, beam } */
(function () {
  'use strict';
  var API = 'https://store.tildaapi.one/api/getproductslist/', REC = '6184973503';
  var PARTS = [['887994409951', 'in'], ['418832749341', 'on'], ['256076750132', 'lamp'], ['987897762322', 'lamp']];
  var tx = typeof document !== 'undefined' ? document.createElement('textarea') : null;
  function clean(s) { s = String(s || '').replace(/<[^>]+>/g, ' '); if (tx) { tx.innerHTML = s; s = tx.value; } return s.replace(/\s+/g, ' ').trim(); }
  function num(v) { var m = String(v || '').replace(/\s/g, '').replace(',', '.').match(/\d+(\.\d+)?/); return m ? +m[0] : 0; }
  // характеристики: поле Тильды и строки «Ключ: значение» из описания
  function specs(p) {
    var o = {};
    var put = function (k, v) { k = clean(k).toLowerCase(); v = clean(v); if (k && v && !(k in o)) o[k] = v; };
    (p.characteristics || []).forEach(function (c) { put(c.title, c.value); });
    String(p.text || '').split(/<br\s*\/?>|<\/p>|<\/div>|<\/li>|\n/i).forEach(function (l) { var m = clean(l).match(/^([^:]{2,40}):\s*(.+)$/); if (m) put(m[1], m[2]); });
    return o;
  }
  function find(o, re) { for (var k in o) if (re.test(k)) return o[k]; return ''; }
  // «MR16» на лампах и корпусах каталога — это форма, патрон у них GU10
  function socket(s) { s = String(s).toUpperCase().replace(/\s/g, ''); return /GX53/.test(s) ? 'GX53' : /GU10|MR16/.test(s) ? 'GU10' : ''; }
  function parse(p, kind) {
    var o = specs(p), n = clean(p.title), gal = []; try { gal = JSON.parse(p.gallery || '[]'); } catch (e) {}
    var x = { id: String(p.uid), n: n, p: Math.round(num(p.price)), s: p.sku || '', i: gal[0] ? gal[0].img : '' };
    if (!x.p) return null;
    var so = find(o, /^цоколь|^патрон/), W = num(find(o, /^мощност/)) || num((n.match(/(\d+(?:[.,]\d+)?)\s*(?:w|вт)(?![a-zа-я])/i) || [])[1]);
    x.sock = socket(so); x.lm = num(find(o, /поток/)); x.w = W;
    if (kind === 'lamp') {
      if (!x.sock || !x.lm || !x.w) return null; // патроны и лампы без данных
      x.k = find(o, /температур/).replace(/К/g, 'K'); x.beam = x.sock === 'GX53' ? 110 : 36; return x;
    }
    x.kind = kind; x.col = /бел/i.test(n) && !/ч[её]рн/i.test(n) ? 'w' : /ч[её]рн/i.test(n) && !/бел/i.test(n) ? 'b' : '';
    if (x.sock) {
      x.w = 0; x.lm = 0;
      // двойной корпус: «GU10*2» в цоколе или «5332-2» в названии (в карточке цоколь тогда бывает один)
      var m = so.match(/(?:GU10|GX53|MR16)\s*[*xх×]\s*(\d)/i) || n.match(/(?:^|\s)\d{3,4}-(\d)(?=\s|$)/);
      x.lamps = Math.max(1, Math.min(4, m ? +m[1] : /двойн/i.test(n) ? 2 : 1)); x.beam = x.sock === 'GX53' ? 110 : 36;
    } else { if (!x.w && !x.lm) return null; x.lamps = 1; x.beam = kind === 'in' && /meson/i.test(n) ? 110 : 0; }
    return x;
  }
  function part(id) {
    var out = [];
    var next = function (slice, guard) {
      return fetch(API + '?storepartuid=' + id + '&recid=' + REC + '&getallparts=true&slice=' + slice + '&size=500').then(function (r) { if (!r.ok) throw new Error('store ' + r.status); return r.json(); })
        .then(function (j) { out = out.concat(j.products || []); return j.nextslice && +j.nextslice > slice && guard < 10 ? next(+j.nextslice, guard + 1) : out; });
    };
    return next(1, 0);
  }
  var P = null;
  function load() {
    return P || (P = Promise.all(PARTS.map(function (a) { return part(a[0]).then(function (L) { return L.map(function (p) { return parse(p, a[1]); }).filter(Boolean); }); })).then(function (R) {
      var seen = {}, uniq = function (x) { return seen[x.id] ? false : (seen[x.id] = true); };
      return { fix: R[0].concat(R[1]).filter(uniq).sort(function (a, b) { return a.p - b.p; }), lamps: R[2].concat(R[3]).filter(uniq).sort(function (a, b) { return a.lm - b.lm; }) };
    }).catch(function (e) { P = null; throw e; }));
  }
  window.MLPShop = { load: load, parse: parse };
})();
