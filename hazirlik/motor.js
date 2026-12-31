/* Hazırlık Merkezi — ortak motor (kimyamed + Ronya)
   Konu özetleri, tekrar kartları, soru çözme (çalışma/sınav), denemeler, gelişim, plan.
   İlerleme tarayıcıda saklanır (medenigklp.github.io kökeninde iki site ortak). */
(function () {
  'use strict';
  var H = window.HZ = window.HZ || {};
  var D = H.veri = { paket: {}, konu: {}, soru: {}, uretec: {}, deneme: {}, yazili: {}, yuklenen: {} };
  var HARF = ['A', 'B', 'C', 'D', 'E', 'F'];
  var RONYA = /\/ronya\//i.test(location.pathname);
  H.RONYA = RONYA;

  /* ---------- Veri kayıt ---------- */
  H.paketTanim = function (p) { D.paket[p.id] = p; };
  H.konuTanim = function (k) {
    D.konu[k.id] = k;
    (k.sorular || []).forEach(function (s) { s.konu = k.id; s.alan = k.alan; D.soru[s.id] = s; });
  };
  H.uretecTanim = function (id, g) { g.id = id; D.uretec[id] = g; };
  H.denemeTanim = function (pid, liste) { D.deneme[pid] = liste; };
  H.yaziliTanim = function (pid, liste) { D.yazili[pid] = liste; };

  /* ---------- Rastgele (tohumlu) ---------- */
  function mulberry(seed) {
    var a = seed >>> 0;
    return function () {
      a = (a + 0x6D2B79F5) | 0;
      var t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  function R(seed) {
    var f = mulberry(seed);
    return {
      f: f,
      int: function (a, b) { return a + Math.floor(f() * (b - a + 1)); },
      sec: function (arr) { return arr[Math.floor(f() * arr.length)]; },
      karistir: function (arr) {
        var a = arr.slice();
        for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(f() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; }
        return a;
      },
      adim: function (a, b, st) { var n = Math.round((b - a) / st); return +(a + st * Math.floor(f() * (n + 1))).toFixed(6); }
    };
  }
  H.R = R;

  /* Sayısal seçenek kurucu: doğru değer + çeldiriciler → küçükten büyüğe sıralı 5 farklı şık.
     Doğru cevabın yeri tohuma göre A–E arasında dengeli dağılır; eksik çeldiriciler aralığa göre türetilir. */
  H.secenekKur = function (r, dogru, celdiriciler, bicimle, artir, adet) {
    var ek = (adet || 5) - 1;
    var gorulen = {}, alt = [], ust = [];
    var dt = bicimle(dogru);
    gorulen[dt] = 1;
    (celdiriciler || []).forEach(function (c) {
      if (c == null || typeof c !== 'number' || !isFinite(c)) return;
      var t = bicimle(c); if (gorulen[t]) return;
      gorulen[t] = 1; (c < dogru ? alt : ust).push([c, t]);
    });
    var hedef = r.int(0, ek);
    var farklar = alt.concat(ust).map(function (x) { return Math.abs(x[0] - dogru); }).filter(function (x) { return x > 0; }).sort(function (a, b) { return a - b; });
    var adim = farklar.length ? farklar[0] : Math.abs(dogru) * 0.2 || 1;
    function uret(yon, k) {
      if (artir) { var a = artir(dogru, yon * k); if (typeof a === 'number' && isFinite(a) && (yon > 0 ? a > dogru : a < dogru)) return a; }
      var v = dogru + yon * adim * k;
      if (yon < 0 && dogru > 0 && v <= 0) v = dogru * Math.pow(0.5, k);
      return v;
    }
    function doldur(dizi, yon, gerek) {
      var k = 1, g = 0;
      while (dizi.length < gerek && g++ < 80) {
        var v = uret(yon, k++), t = bicimle(v);
        if (gorulen[t] || !isFinite(v)) continue;
        gorulen[t] = 1; dizi.push([v, t]);
      }
    }
    alt.sort(function (a, b) { return Math.abs(a[0] - dogru) - Math.abs(b[0] - dogru); });
    ust.sort(function (a, b) { return Math.abs(a[0] - dogru) - Math.abs(b[0] - dogru); });
    // hedef kadar alt, 4 − hedef kadar üst gerekir
    doldur(alt, -1, hedef); doldur(ust, 1, ek - hedef);
    if (alt.length < hedef) { hedef = alt.length; doldur(ust, 1, ek - hedef); }
    var secilen = alt.slice(0, hedef).concat(ust.slice(0, ek - hedef)).concat([[dogru, dt]]);
    secilen.sort(function (a, b) { return a[0] - b[0]; });
    var s = secilen.map(function (x) { return x[1]; });
    return { s: s, d: s.indexOf(dt) };
  };
  // Metin şıkları karıştır (doğru indeks 0 verilir)
  H.metinSecenek = function (r, dogru, yanlislar, adet) {
    var liste = [dogru].concat(yanlislar.slice(0, (adet || 5) - 1));
    var s = r.karistir(liste);
    return { s: s, d: s.indexOf(dogru) };
  };

  var uretilen = {};
  function uret(gid, seed) {
    var key = gid + '#' + seed;
    if (uretilen[key]) return uretilen[key];
    var g = D.uretec[gid];
    if (!g) return null;
    var q;
    try { q = g.uret(R(seed * 7919 + 17), H); } catch (e) { console.error('Üreteç hatası', gid, seed, e); return null; }
    q.id = key; q.konu = g.konu; q.alan = (D.konu[g.konu] || {}).alan || g.alan; q.z = q.z || g.z || 2; q.uretilen = true; if (g.hl) q.hl = true;
    uretilen[key] = q;
    return q;
  }
  H.uret = uret;
  function soruAl(ref) {
    if (!ref) return null;
    if (typeof ref === 'string') {
      var i = ref.indexOf('#');
      if (i > 0) return uret(ref.slice(0, i), +ref.slice(i + 1));
      return D.soru[ref] || null;
    }
    if (ref.g) return uret(ref.g, ref.s);
    return null;
  }
  H.soruAl = soruAl;
  function refAnahtar(ref) { return typeof ref === 'string' ? ref : ref.g + '#' + ref.s; }

  /* ---------- Depolama ---------- */
  var ANAHTAR = 'hazirlik.v1';
  function norm(o) {
    o = o && typeof o === 'object' ? o : {};
    ['soru', 'kart', 'deneme', 'okundu', 'plan', 'son', 'ayar', 'yazili', 'program', 'arsiv'].forEach(function (k) { if (!o[k] || typeof o[k] !== 'object') o[k] = {}; });
    if (!o.oturum || typeof o.oturum !== 'object') o.oturum = {};
    return o;
  }
  var depo = (function () {
    try { var t = localStorage.getItem(ANAHTAR); if (t) return norm(JSON.parse(t)); } catch (e) { }
    return norm({});
  })();
  var kayitZaman = null;
  function kaydetHemen() { try { localStorage.setItem(ANAHTAR, JSON.stringify(depo)); } catch (e) { } }
  function kaydet() { clearTimeout(kayitZaman); kayitZaman = setTimeout(kaydetHemen, 120); }
  window.addEventListener('pagehide', kaydetHemen);
  H.depo = function () { return depo; };

  function soruKaydet(id, dogruMu) {
    var s = depo.soru[id] || (depo.soru[id] = { d: 0, y: 0 });
    if (dogruMu) s.d++; else s.y++;
    s.s = dogruMu ? 1 : 0; s.t = Date.now();
    kaydet();
  }

  /* ---------- Yardımcılar ---------- */
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  var B = function (s) { return H.bicim(s); };
  function $(sel, kok) { return (kok || document).querySelector(sel); }
  function $$(sel, kok) { return Array.prototype.slice.call((kok || document).querySelectorAll(sel)); }
  function sureYaz(sn) {
    sn = Math.max(0, Math.round(sn));
    var s = Math.floor(sn / 3600), d = Math.floor((sn % 3600) / 60), n = sn % 60;
    var dd = (d < 10 ? '0' : '') + d, nn = (n < 10 ? '0' : '') + n;
    return s > 0 ? s + ':' + dd + ':' + nn : dd + ':' + nn;
  }
  function sureMetin(sn) {
    sn = Math.max(0, Math.round(sn));
    var s = Math.floor(sn / 3600), d = Math.floor((sn % 3600) / 60), n = sn % 60;
    if (s) return s + ' sa' + (d ? ' ' + d + ' dk' : '');
    if (d) return d + ' dk' + (n ? ' ' + n + ' sn' : '');
    return n + ' sn';
  }
  function gunKaldi(tarih) {
    var t = new Date(tarih + 'T09:00:00');
    var b = new Date(); b.setHours(0, 0, 0, 0);
    return Math.ceil((t - b) / 86400000);
  }
  function tarihYaz(tarih) {
    var ay = ['Ocak', 'Şubat', 'Mart', 'Nisan', 'Mayıs', 'Haziran', 'Temmuz', 'Ağustos', 'Eylül', 'Ekim', 'Kasım', 'Aralık'];
    var d = new Date(tarih + 'T12:00:00');
    return d.getDate() + ' ' + ay[d.getMonth()] + ' ' + d.getFullYear();
  }
  function metinUzunluk(html) {
    return H.bicim(html).replace(/<[^>]+>/g, '').replace(/&[a-z]+;/g, 'x').trim().length;
  }
  /* baski: A4 kitapçığın dar sütunu. Ekranda telefonda s-32 alt alta, s-tek 3+2 dizilir. */
  function secenekDuzen(s, baski) {
    if (s.length === 4) {
      if (s.some(function (o) { return /<mol/.test(o); })) return 's4-22';
      var m4 = Math.max.apply(null, s.map(metinUzunluk));
      if (m4 <= (baski ? 7 : 9)) return 's4-tek';
      if (m4 <= (baski ? 18 : 34)) return 's4-22';
      return 's-dikey';
    }
    if (s.some(function (o) { return /<mol/.test(o); })) return 's-mol';
    if (s.every(function (o) { return /^\s*(Yalnız\s+)?(I{1,3}|IV|V)((,\s*(I{1,3}|IV|V))*\s+ve\s+(I{1,3}|IV|V))?\s*$/.test(o); })) return 's-32';
    var m = Math.max.apply(null, s.map(metinUzunluk));
    if (m <= (baski ? 5 : 6)) return 's-tek';
    if (m <= (baski ? 12 : 24)) return 's-32';
    return 's-dikey';
  }
  H.secenekDuzen = secenekDuzen;
  var ZORLUK = { 1: ['Kolay', 'yesil'], 2: ['Orta', 'sari'], 3: ['Zor', 'kirmizi'] };

  /* ---------- Molekül çizimi ---------- */
  var smilesYuk = null, KOK = '';
  (function () {
    var s = document.currentScript && document.currentScript.src;
    if (s) KOK = s.replace(/motor\.js(\?.*)?$/, '');
  })();
  H.KOK = KOK;
  function smilesHazir() {
    if (window.SmilesDrawer) return Promise.resolve();
    if (!smilesYuk) smilesYuk = new Promise(function (ok, hata) {
      var sc = document.createElement('script'); sc.src = KOK + 'lib/smiles-drawer.min.js'; sc.onload = ok; sc.onerror = hata; document.head.appendChild(sc);
    });
    return smilesYuk;
  }
  var SIYAH = { C: '#111', O: '#111', N: '#111', F: '#111', CL: '#111', BR: '#111', I: '#111', P: '#111', S: '#111', B: '#111', SI: '#111', H: '#111', BACKGROUND: '#ffffff' };
  function molCiz(kok) {
    var liste = $$('mol[s]:not([data-ok])', kok);
    if (!liste.length) return;
    smilesHazir().then(function () {
      liste.forEach(function (m) {
        var w = +(m.getAttribute('w') || 170), h = +(m.getAttribute('h') || 110);
        var svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
        svg.setAttribute('width', w); svg.setAttribute('height', h);
        svg.style.width = w + 'px'; svg.style.height = h + 'px';
        m.innerHTML = ''; m.appendChild(svg); m.setAttribute('data-ok', '1');
        try {
          var cizer = new window.SmilesDrawer.SvgDrawer({ width: w, height: h, bondThickness: 1.15, bondLength: 26, fontSizeLarge: 11, fontSizeSmall: 7, padding: 6, themes: { siyah: SIYAH, light: SIYAH } });
          window.SmilesDrawer.parse(m.getAttribute('s'), function (agac) { cizer.draw(agac, svg, 'siyah'); }, function () { m.textContent = m.getAttribute('s'); });
        } catch (e) { m.textContent = m.getAttribute('s'); }
      });
    }).catch(function () { liste.forEach(function (m) { m.textContent = m.getAttribute('s'); }); });
  }
  H.molCiz = molCiz;

  /* ---------- Soru çizimi ---------- */
  function soruGovde(q) {
    var h = '<div class="soru-metin">' + B(q.m) + '</div>';
    if (q.o) h += '<ul class="oncul">' + q.o.map(function (x, i) { return '<li><b>' + ['I.', 'II.', 'III.', 'IV.', 'V.'][i] + '</b>' + B(x) + '</li>'; }).join('') + '</ul>';
    if (q.k) h += '<div class="soru-metin"><p>' + B(q.k) + '</p></div>';
    if (q.mt) h += '<div class="tr soru-tr">' + B(q.mt) + '</div>';
    return h;
  }
  H.soruGovde = soruGovde;
  function secenekHTML(q, durum) {
    durum = durum || {};
    return '<div class="secenekler ' + secenekDuzen(q.s) + '">' + q.s.map(function (o, i) {
      var c = 'sec';
      if (durum.secim === i) c += ' secili';
      if (durum.goster) { if (i === q.d) c += ' dogru'; else if (durum.secim === i) c += ' yanlis'; }
      return '<button type="button" class="' + c + '" data-sec="' + i + '"' + (durum.kilit ? ' disabled' : '') + '><span class="h">' + HARF[i] + ')</span><span>' + B(o) + '</span></button>';
    }).join('') + '</div>';
  }
  function cozumHTML(q) {
    return '<div class="cozum"><div class="cb">Çözüm · Doğru cevap ' + HARF[q.d] + '</div><div class="cozum-ic">' + B(q.c || '') + (q.ct ? '<div class="tr">' + B(q.ct) + '</div>' : '') + '</div></div>';
  }
  // [İngilizce, Türkçe] çifti → Türkçe yardım açıkken görünen ikinci satır
  function CF(x) { return Array.isArray(x) ? B(x[0]) + '<span class="tr">' + B(x[1]) + '</span>' : B(x); }
  H.CF = CF;
  function soruUstBilgi(q, no, gizle) {
    var k = D.konu[q.konu];
    var p = '<div class="soru-ust"><span class="soru-no">' + (no != null ? no + '. soru' : 'Soru') + '</span>';
    if (!gizle) {
      if (k) p += '<span class="rozet vurgu">' + esc(k.ad) + '</span>';
      var z = ZORLUK[q.z]; if (z) p += '<span class="rozet ' + z[1] + '">' + z[0] + '</span>';
      if (q.uretilen) p += '<span class="rozet">Üretilmiş</span>';
      if (q.hl) p += '<span class="rozet hl">HL</span>';
    }
    return p + '</div>';
  }

  /* ---------- Uygulama durumu ---------- */
  var P = null, KOKEL = null, ZAMANLAYICI = null, TEMIZLE = null;
  // Türkçe yardım düğmesi (İngilizce içerikli paketler): her ekranda aynı ayar
  function trDugme() { return P && P.trYardim ? '<button class="tr-dugme" type="button" aria-pressed="' + !!depo.ayar.tr + '" title="Türkçe yardım">TR</button>' : ''; }
  document.addEventListener('click', function (e) {
    var b = e.target && e.target.closest ? e.target.closest('.tr-dugme') : null;
    if (!b || !P) return;
    depo.ayar.tr = !depo.ayar.tr; kaydet();
    document.documentElement.classList.toggle('tr-acik', !!depo.ayar.tr);
    Array.prototype.forEach.call(document.querySelectorAll('.tr-dugme'), function (x) { x.setAttribute('aria-pressed', String(!!depo.ayar.tr)); });
  });
  function paketId() { var m = location.search.match(/[?&]p=([a-z0-9\-]+)/); return m ? m[1] : 'oabt'; }

  function dosyaYukle(yol) {
    if (D.yuklenen[yol]) return D.yuklenen[yol];
    D.yuklenen[yol] = new Promise(function (ok, hata) {
      var sc = document.createElement('script'); sc.src = KOK + yol + '?v=' + (H.SURUM || '1'); sc.onload = ok; sc.onerror = function () { hata(new Error(yol)); };
      document.head.appendChild(sc);
    });
    return D.yuklenen[yol];
  }
  H.dosyaYukle = dosyaYukle;

  function paketKonulari(p) {
    var l = [];
    p.alanlar.forEach(function (a) { a.konular.forEach(function (id) { if (D.konu[id]) l.push(D.konu[id]); }); });
    return l;
  }
  function alanBul(p, aid) { for (var i = 0; i < p.alanlar.length; i++) if (p.alanlar[i].id === aid) return p.alanlar[i]; return null; }
  function seviyeSL() { return !!(P && P.seviyeler && (depo.ayar.seviye || {})[P.id] === 'SL'); }
  function uygun(x) { return !(x && x.hl && seviyeSL()); }
  function seviyeBagla(sonra) {
    $$('[data-sev]', KOKEL).forEach(function (b) {
      b.addEventListener('click', function () {
        depo.ayar.seviye = depo.ayar.seviye || {}; depo.ayar.seviye[P.id] = b.dataset.sev; kaydet();
        $$('[data-sev]', KOKEL).forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); });
        if (sonra) sonra();
      });
    });
  }
  function seviyeSecici() {
    var sv = (depo.ayar.seviye || {})[P.id] || 'HL';
    return P.seviyeler.map(function (x) { return '<button class="cip" data-sev="' + x + '" aria-pressed="' + (sv === x) + '">' + x + '</button>'; }).join('');
  }
  function konuSorulari(k) { return (k.sorular || []).filter(uygun).map(function (s) { return s.id; }); }
  function konuUretecleri(k) { return Object.keys(D.uretec).filter(function (g) { return D.uretec[g].konu === k.id && uygun(D.uretec[g]); }); }
  function konuIlerleme(k) {
    var ids = konuSorulari(k), cozulen = 0, dogru = 0;
    ids.forEach(function (id) { var s = depo.soru[id]; if (s) { cozulen++; if (s.s) dogru++; } });
    var kartlar = (k.kartlar || []).length, bilinen = 0;
    for (var i = 0; i < kartlar; i++) { var c = depo.kart[k.id + ':' + i]; if (c && c.k >= 2) bilinen++; }
    var parca = 0, top = 0;
    if (ids.length) { parca += cozulen / ids.length; top++; }
    if (kartlar) { parca += bilinen / kartlar; top++; }
    parca += depo.okundu[k.id] ? 1 : 0; top++;
    return { yuzde: Math.round(100 * parca / top), cozulen: cozulen, dogru: dogru, toplam: ids.length };
  }

  /* ---------- Kabuk ---------- */
  var SEKMELER = [['', 'Genel bakış'], ['dersler', 'Dersler'], ['sorular', 'Soru çöz'], ['denemeler', 'Denemeler'], ['gelisim', 'Gelişim'], ['plan', 'Çalışma planı']];
  function kabuk(aktif, icerik, odak) {
    var marka = RONYA ? '<span>Ronya <b>Kimya</b></span>' : '<span>kimya<b>med</b></span>';
    var trAcik = !!(P.trYardim && depo.ayar.tr);
    document.documentElement.classList.toggle('tr-acik', trAcik);
    var gh = geriHedef();
    var ust = '<header class="ust"><div class="ust-ic"><a class="geri" href="' + gh[0] + '" aria-label="Geri: ' + esc(gh[1]) + '">' + GERI_SVG + '<span>' + esc(gh[1]) + '</span></a><a class="marka" href="../index.html">' + marka + '</a>' +
      '<span class="yol"><a href="index.html">Hazırlık</a> · ' + esc(P.kisa || P.ad) + '</span>' + trDugme() + '</div></header>';
    // Sekmeler üst çubuğun dışında: sayfa kaydırılınca kaybolur, geri düğmeli üst çubuk ekranda kalır
    if (!odak) {
      var ekstra = (P.sekmeler || []), gizle = P.gizle || [];
      ust += '<nav class="sekmeler" aria-label="Bölümler">' + SEKMELER.filter(function (s) { return gizle.indexOf(s[0]) < 0; }).concat(ekstra).map(function (s) {
        var ad = s[0] === 'denemeler' ? terim('denemeler', s[1]) : s[1];
        return '<a href="#/' + s[0] + '"' + (aktif === s[0] ? ' aria-current="page"' : '') + '>' + ad + '</a>';
      }).join('') + '</nav>';
    }
    KOKEL.innerHTML = ust + icerik;
    molCiz(KOKEL);
    ustYukseklik();
    window.scrollTo(0, 0);
  }
  var GERI_SVG = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 18l-6-6 6-6"/></svg>';
  // Geri düğmesinin gideceği yer: sayfanın mantıksal üst sayfası (tarayıcı geçmişi olmasa da çalışır)
  function geriHedef() {
    var h = location.hash.replace(/^#\/?/, ''), p = h.split('/');
    if (!p[0]) return ['index.html', 'Hazırlık'];
    if (p[0] === 'konu') return ['#/dersler', 'Dersler'];
    if (p[0] === 'kartlar' && p[1]) return ['#/konu/' + p[1], 'Konu'];
    if (p[0] === 'deneme') return ['#/denemeler', kisaAd(terim('denemeler', 'Denemeler'), 'Denemeler')];
    if (p[0] === 'yazili' && p[1]) return ['#/yazili', kisaAd(terim('yazililar', 'Yazılı provalar'), 'Provalar')];
    if (p[0] === 'arsiv' && p[1]) return ['#/arsiv', 'Arşiv'];
    return ['#/', 'Genel bakış'];
  }
  function kisaAd(ad, yedek) { return ad.length > 16 ? yedek : ad; }
  // Yapışkan alt menünün (konu içi kısayollar) üst çubuğun hemen altında durması için yüksekliği ölç
  function ustYukseklik() {
    var u = KOKEL && KOKEL.querySelector('.ust');
    if (u) document.documentElement.style.setProperty('--ust-h', u.offsetHeight + 'px');
  }
  window.addEventListener('resize', function () { ustYukseklik(); });

  function modal(baslik, metin, dugmeler) {
    var m = document.createElement('div'); m.className = 'modal';
    m.innerHTML = '<div class="ic" role="dialog" aria-modal="true"><h3>' + baslik + '</h3><p>' + metin + '</p><div class="satir">' +
      dugmeler.map(function (d, i) { return '<button class="dugme ' + (d.ana ? 'ana' : '') + '" data-i="' + i + '">' + d.ad + '</button>'; }).join('') + '</div></div>';
    document.body.appendChild(m);
    m.addEventListener('click', function (e) {
      var b = e.target.closest('button[data-i]');
      if (b) { var d = dugmeler[+b.dataset.i]; m.remove(); if (d.f) d.f(); }
      else if (e.target === m) m.remove();
    });
    var ilk = m.querySelector('.dugme.ana') || m.querySelector('.dugme'); if (ilk) ilk.focus();
  }

  /* ---------- Genel bakış ---------- */
  function anaSayfa() {
    var s = P.sinav || {};
    var gun = s.tarih ? gunKaldi(s.tarih) : null;
    var konular = paketKonulari(P);
    var soruSay = 0; konular.forEach(function (k) { soruSay += (k.sorular || []).length; });
    var uretecSay = 0; konular.forEach(function (k) { uretecSay += konuUretecleri(k).length; });
    var denemeler = D.deneme[P.id] || [];
    var biten = denemeler.filter(function (d, i) { var st = depo.deneme[P.id + '-' + (i + 1)]; return st && st.bitti; }).length;
    var bekleyen = bekleyenKartlar().length;
    var h = '<main><section class="kahraman"><div class="ust-etiket" style="color:rgba(255,255,255,.8)">' + esc(P.ust || '') + '</div><h1>' + esc(P.ad) + '</h1><p class="alt">' + esc(P.alt || '') + '</p>';
    h += '<div class="sayac">';
    if (gun != null && gun >= 0) h += '<div><b>' + gun + '</b><span>gün kaldı · ' + tarihYaz(s.tarih) + '</span></div>';
    else if (s.tarihMetin) h += '<div><b>' + esc(s.tarihMetin[0]) + '</b><span>' + esc(s.tarihMetin[1]) + '</span></div>';
    if (s.sayac) s.sayac.forEach(function (x) { h += '<div><b>' + esc(x[0]) + '</b><span>' + esc(x[1]) + '</span></div>'; });
    if (s.soru && !s.sayac) h += '<div><b>' + s.soru + '</b><span>soru</span></div>';
    if (s.sure && !s.sayac) h += '<div><b>' + s.sure + '</b><span>dakika</span></div>';
    if (s.cezaMetin) h += '<div><b>' + esc(s.cezaMetin) + '</b><span>' + esc(s.cezaAlt || '') + '</span></div>';
    h += '</div></section>';
    if (P.seviyeler) h += '<div class="kart seviye-kart"><div><b>Seviyen</b><div class="alt">' + esc(P.seviyeNot || '') + '</div></div><div class="satir">' + seviyeSecici() + '</div></div>';

    var son = depo.son[P.id];
    h += '<h2>Bugün</h2><div class="izgara">';
    if (son && son.url) h += '<a class="kart" style="text-decoration:none;color:inherit" href="' + son.url + '"><div class="ust-etiket">Kaldığın yer</div><h3 style="margin:4px 0 2px">' + esc(son.ad) + '</h3><span class="alt">Devam et</span></a>';
    h += '<a class="kart" style="text-decoration:none;color:inherit" href="#/kartlar"><div class="ust-etiket">Akıllı tekrar</div><h3 style="margin:4px 0 2px">' + bekleyen + ' kart</h3><span class="alt">' + (bekleyen ? 'Unutmaya başladığın bilgiler önce gelir.' : 'Bir konuyu açtığında kartları burada sıraya girer.') + '</span></a>';
    h += '<a class="kart" style="text-decoration:none;color:inherit" href="#/sorular"><div class="ust-etiket">Soru çöz</div><h3 style="margin:4px 0 2px">' + soruSay + ' soru' + (uretecSay ? ' + sınırsız' : '') + '</h3><span class="alt">Konu, zorluk ve kaynağa göre seç.</span></a>';
    var sira = 0; for (var i = 0; i < denemeler.length; i++) { var st = depo.deneme[P.id + '-' + (i + 1)]; if (!st || !st.bitti) { sira = i + 1; break; } }
    if (denemeler.length) h += '<a class="kart" style="text-decoration:none;color:inherit" href="#/deneme/' + (sira || 1) + '"><div class="ust-etiket">' + esc(terim('deneme', 'Deneme')) + '</div><h3 style="margin:4px 0 2px">' + (sira ? esc(denemeler[sira - 1].ad || sira + '. ' + terim('deneme', 'deneme').toLocaleLowerCase('tr')) : 'Hepsi bitti') + '</h3><span class="alt">' + biten + ' / ' + denemeler.length + ' tamamlandı</span></a>';
    var yl = D.yazili[P.id] || [];
    if (yl.length) { var ybit = yl.filter(function (y, i) { var x = depo.yazili[P.id + '-' + (i + 1)]; return x && x.bitti; }).length; h += '<a class="kart" style="text-decoration:none;color:inherit" href="#/yazili"><div class="ust-etiket">' + esc(terim('yazili', 'Yazılı prova')) + '</div><h3 style="margin:4px 0 2px">' + yl.length + ' prova · ' + yl[0].sure + ' dk</h3><span class="alt">' + ybit + ' / ' + yl.length + ' puanlandı</span></a>'; }
    if (P.program) { var pk = depo.program[P.id], ph = -1; if (pk && pk.bas) ph = Math.floor((new Date().setHours(0, 0, 0, 0) - new Date(pk.bas + 'T00:00:00')) / (7 * 86400000)); var pw = P.program.haftalar[Math.max(0, Math.min(P.program.haftalar.length - 1, ph))]; h += '<a class="kart" style="text-decoration:none;color:inherit" href="#/program"><div class="ust-etiket">' + esc(P.program.kisa || 'Program') + '</div><h3 style="margin:4px 0 2px">' + (ph >= 0 ? esc(pw.b) : P.program.haftalar.length + ' haftalık program') + '</h3><span class="alt">' + (ph >= 0 ? 'Bu haftanın görevleri' : 'Başlatınca haftalık görevlerin hazırlanır.') + '</span></a>'; }
    h += '</div>';

    if (P.dagilimBaslik && s.dagilim) {
      h += '<h2>' + esc(P.dagilimBaslik) + '</h2><div class="kart"><div class="tablo-sar" style="border:0"><table class="tablo"><thead><tr><th>Alan</th><th>Oran</th><th>Soru</th><th>Konu</th><th>Hazır soru</th></tr></thead><tbody>';
      s.dagilim.forEach(function (x) {
        var a = alanBul(P, x[0]); if (!a) return;
        var ks = a.konular.filter(function (id) { return D.konu[id]; });
        var qs = 0; ks.forEach(function (id) { qs += (D.konu[id].sorular || []).length; });
        h += '<tr><td><b>' + esc(a.ad) + '</b></td><td>%' + Math.round(100 * x[1] / s.soru) + '</td><td>' + x[1] + '</td><td>' + ks.length + '</td><td>' + qs + '</td></tr>';
      });
      h += '</tbody></table></div>' + (P.kaynakNot ? '<div class="kaynak-not">' + P.kaynakNot + '</div>' : '') + '</div>';
    }
    if (P.olgular) {
      h += '<h2>' + esc(P.olgular.baslik) + '</h2><div class="olgular">' + P.olgular.liste.map(function (o) { return '<div class="olgu"><b>' + o[0] + '</b><span>' + o[1] + '</span></div>'; }).join('') + '</div>';
      if (P.olgular.not) h += '<div class="kaynak-not">' + P.olgular.not + '</div>';
    }
    if (P.analiz) h += '<p style="margin-top:16px"><a class="dugme" href="#/analiz">Çıkmış soru analizini aç</a></p>';
    h += '</main>';
    kabuk('', h);
    seviyeBagla(function () { anaSayfa(); });
  }

  /* ---------- Dersler ---------- */
  function dersler() {
    var h = '<main><div class="bas"><div><h1>Dersler</h1><p class="alt">Her konuda madde madde özet, formüller, dikkat edilecekler, çözümlü örnekler, tekrar kartları ve sorular.</p></div></div><div class="izgara-2">';
    P.alanlar.forEach(function (a) {
      var ks = a.konular.map(function (id) { return D.konu[id]; }).filter(Boolean);
      if (!ks.length) return;
      var qs = 0; ks.forEach(function (k) { qs += (k.sorular || []).length; });
      h += '<section class="kart alan-kart" style="--alan:' + (a.renk || 'var(--vurgu)') + '"><div class="alan-bas"><h3>' + esc(a.ad) + '</h3><span class="rozet">' + ks.length + ' konu · ' + qs + ' soru</span></div><ul class="konu-liste">';
      ks.forEach(function (k) {
        var il = konuIlerleme(k);
        var u = konuUretecleri(k).length;
        h += '<li><a href="#/konu/' + k.id + '"><span class="halka" style="--y:' + il.yuzde + '" data-y="' + il.yuzde + '"></span><span class="ad">' + esc(k.ad) + (k.hl ? ' <span class="rozet hl">HL</span>' : '') + '<br><span class="bilgi">' + (k.sorular || []).length + ' soru' + (u ? ' · sınırsız üretim' : '') + ' · ' + (k.kartlar || []).length + ' kart</span></span></a></li>';
      });
      h += '</ul></section>';
    });
    h += '</div></main>';
    kabuk('dersler', h);
  }

  /* ---------- Konu sayfası ---------- */
  function konuSayfa(id) {
    var k = D.konu[id];
    if (!k) { dersler(); return; }
    depo.okundu[k.id] = depo.okundu[k.id] || Date.now();
    depo.son[P.id] = { url: '#/konu/' + k.id, ad: k.ad }; kaydet();
    var a = alanBul(P, k.alan) || { ad: '' };
    var ks = paketKonulari(P), sira = ks.indexOf(k);
    var h = '<main><div class="bas"><div><div class="ust-etiket">' + esc(a.ad) + '</div><h1>' + esc(k.ad) + (k.hl ? ' <span class="rozet hl">HL</span>' : '') + '</h1>' + (k.giris ? '<p class="alt">' + CF(k.giris) + '</p>' : '') + '</div></div>';
    if (P.trYardim) h += '<p class="alt tr-ipucu">Anlatım İngilizce. Türkçesini her maddenin altında görmek için üstteki <b>TR</b> düğmesine dokun.</p>';
    var ok = ((P.onkosul || {})[k.id] || []).filter(function (x) { return D.konu[x]; });
    if (ok.length) h += '<div class="onkosul"><span class="alt">Önce bunları bil:</span>' + ok.map(function (x) { return '<a class="cip" href="#/konu/' + x + '">' + esc(D.konu[x].ad) + '</a>'; }).join('') + '</div>';
    h += '<nav class="konu-nav">' + [['ozet', 'Özet', k.ozet], ['formul', 'Formüller', k.formuller], ['dikkat', 'Dikkat', k.tuzaklar], ['ornek', 'Çözümlü örnekler', k.ornekler], ['kart', 'Tekrar kartları', k.kartlar], ['soru', 'Sorular', true]]
      .filter(function (x) { return x[2] && (x[2] === true || x[2].length); })
      .map(function (x) { return '<a class="cip" href="#k-' + x[0] + '" data-kaydir="k-' + x[0] + '">' + x[1] + '</a>'; }).join('') + '</nav>';
    if (k.ozet && k.ozet.length) {
      h += '<section id="k-ozet"><h2>Özet</h2><div class="kart">' + k.ozet.map(function (b) {
        return '<div class="ozet-blok">' + (b.b ? '<h3>' + B(b.b) + (b.hl ? ' <span class="rozet hl">HL</span>' : '') + '</h3>' : '') + '<ul class="maddeler">' + b.m.map(function (x) { return '<li>' + CF(x) + '</li>'; }).join('') + '</ul></div>';
      }).join('') + '</div></section>';
    }
    if (k.formuller && k.formuller.length) {
      h += '<section id="k-formul"><h2>Formüller</h2><div class="izgara">' + k.formuller.map(function (f) {
        return '<div class="formul-kart"><div class="fad">' + B(f[0]) + '</div><div class="f">' + B(f[1]) + '</div>' + (f[2] ? '<div class="fnot">' + B(f[2]) + (f[3] ? '<span class="tr">' + B(f[3]) + '</span>' : '') + '</div>' : '') + '</div>';
      }).join('') + '</div></section>';
    }
    if (k.tuzaklar && k.tuzaklar.length) {
      h += '<section id="k-dikkat"><h2>Dikkat</h2><div class="tuzak"><ul class="maddeler">' + k.tuzaklar.map(function (x) { return '<li>' + CF(x) + '</li>'; }).join('') + '</ul></div></section>';
    }
    if (k.ornekler && k.ornekler.length) {
      h += '<section id="k-ornek"><h2>Çözümlü örnekler</h2>' + k.ornekler.map(function (o, i) {
        return '<div class="ornek" data-ornek="' + i + '"><div class="ob">Örnek ' + (i + 1) + '</div><div class="soru-metin">' + B(o.m) + '</div>' + (o.mt ? '<div class="tr">' + B(o.mt) + '</div>' : '') +
          '<ol class="adimlar">' + o.a.map(function (x) { return '<li class="kapali">' + CF(x) + '</li>'; }).join('') + '</ol>' +
          (o.c ? '<div class="sonuc-cevap gizli">' + B(o.c) + '</div>' : '') +
          '<div class="satir" style="margin-top:10px"><button class="dugme kucuk" data-adim>Sonraki adım</button><button class="dugme kucuk" data-hepsi>Çözümün tamamı</button><button class="dugme kucuk" data-kapat hidden>Çözümü kapat</button></div></div>';
      }).join('') + '</section>';
    }
    if (k.kartlar && k.kartlar.length) {
      h += '<section id="k-kart"><h2>Tekrar kartları</h2><div class="kart"><p class="alt" style="margin-top:0">' + k.kartlar.length + ' kart. Kartı çevir, sonra ne kadar iyi bildiğini işaretle; zorlandığın kart daha sık gelir.</p><a class="dugme ana" href="#/kartlar/' + k.id + '">Kartlara başla</a></div></section>';
    }
    var qs = konuSorulari(k), gs = konuUretecleri(k);
    h += '<section id="k-soru"><h2>Sorular</h2><div class="kart">' + (k.hl && seviyeSL() ? '<p class="alt" style="margin-top:0">Bu konu yalnız HL müfredatında. Sorularını görmek için Genel bakış ya da Soru çöz sayfasında seviyeni HL yap.</p>' : '') + '<p class="alt" style="margin-top:0">' + qs.length + ' hazır soru' + (gs.length ? ' ve ' + gs.length + ' soru tipi için sınırsız üretim (her seferinde yeni sayılarla)' : '') + '.</p><div class="satir">' +
      (qs.length ? '<button class="dugme ana" data-coz="calisma">Konu testini çöz</button>' : '') +
      (gs.length ? '<button class="dugme" data-coz="uret">Sınırsız pratik</button>' : '') +
      (qs.length ? '<a class="dugme" href="yazdir.html?p=' + P.id + '&konu=' + k.id + '" target="_blank" rel="noopener">Kâğıtta çöz (PDF)</a>' : '') + '</div></div></section>';
    if (k.baglantilar && k.baglantilar.length) {
      h += '<h2>Bağlantılı kaynaklar</h2><div class="satir">' + k.baglantilar.map(function (b) { return '<a class="dugme kucuk" href="' + b[1] + '" target="_blank" rel="noopener">' + esc(b[0]) + '</a>'; }).join('') + '</div>';
    }
    h += '<div class="satir" style="margin-top:26px">' + (sira > 0 ? '<a class="dugme" href="#/konu/' + ks[sira - 1].id + '">← ' + esc(ks[sira - 1].ad) + '</a>' : '') + '<span class="bosluk"></span>' +
      (sira >= 0 && sira < ks.length - 1 ? '<a class="dugme" href="#/konu/' + ks[sira + 1].id + '">' + esc(ks[sira + 1].ad) + ' →</a>' : '') + '</div></main>';
    kabuk('dersler', h);
    $$('[data-kaydir]', KOKEL).forEach(function (a) {
      a.addEventListener('click', function (e) { e.preventDefault(); var t = document.getElementById(a.dataset.kaydir); if (t) window.scrollTo({ top: t.getBoundingClientRect().top + window.scrollY - 110, behavior: 'smooth' }); });
    });
    $$('.ornek', KOKEL).forEach(function (o) {
      // Adım adım aç; çözümün bir kısmı ya da tamamı açıkken "Çözümü kapat" görünür ve hepsini yeniden gizler.
      var bAdim = $('[data-adim]', o), bHepsi = $('[data-hepsi]', o), bKapat = $('[data-kapat]', o), cv = $('.sonuc-cevap', o);
      function durum() {
        var lis = $$('.adimlar > li', o), acik = lis.filter(function (li) { return !li.classList.contains('kapali'); }).length, tamam = acik === lis.length;
        if (cv) cv.classList.toggle('gizli', !tamam);
        bAdim.hidden = tamam; bHepsi.hidden = tamam; bKapat.hidden = acik === 0;
      }
      function ac(hepsi) {
        var kapali = $$('li.kapali', o);
        (hepsi ? kapali : kapali.slice(0, 1)).forEach(function (li) { li.classList.remove('kapali'); });
        durum();
        if (hepsi || !$$('li.kapali', o).length) bKapat.focus({ preventScroll: true });
      }
      function kapat() {
        $$('.adimlar > li', o).forEach(function (li) { li.classList.add('kapali'); });
        durum();
        bAdim.focus({ preventScroll: true });
        var r = o.getBoundingClientRect(), ust = (parseInt(getComputedStyle(document.documentElement).getPropertyValue('--ust-h'), 10) || 57) + 52;
        if (r.top < ust) window.scrollTo({ top: r.top + window.scrollY - ust - 8, behavior: 'smooth' });
      }
      bAdim.addEventListener('click', function () { ac(false); });
      bHepsi.addEventListener('click', function () { ac(true); });
      bKapat.addEventListener('click', kapat);
    });
    $$('[data-coz]', KOKEL).forEach(function (b) {
      b.addEventListener('click', function () {
        if (b.dataset.coz === 'uret') {
          var refs = []; var tohum = Date.now() % 100000;
          for (var i = 0; i < 10; i++) refs.push(gs[i % gs.length] + '#' + (tohum + i * 13));
          oturumBaslat({ baslik: k.ad + ' · sınırsız pratik', refs: refs, mod: 'calisma' });
        } else {
          oturumBaslat({ baslik: k.ad + ' · konu testi', refs: qs.slice(), mod: 'calisma' });
        }
      });
    });
  }

  /* ---------- Tekrar kartları (aralıklı tekrar) ---------- */
  var ARALIK = [0, 1, 3, 7, 16, 35]; // gün
  function tumKartlar() {
    var l = [];
    paketKonulari(P).forEach(function (k) { (k.kartlar || []).forEach(function (c, i) { l.push({ id: k.id + ':' + i, k: k, on: c[0], arka: c[1] }); }); });
    return l;
  }
  function bekleyenKartlar() {
    var simdi = Date.now(), yeni = 0;
    return tumKartlar().filter(function (c) {
      var d = depo.kart[c.id];
      if (!d) { if (yeni < 15 && depo.okundu[c.k.id]) { yeni++; return true; } return false; }
      return d.n <= simdi;
    });
  }
  function kartOyla(id, not) {
    var d = depo.kart[id] || { k: 0, n: 0 };
    if (not === 0) d.k = 0; else if (not === 1) d.k = Math.max(1, d.k); else d.k = Math.min(5, d.k + 1);
    d.n = Date.now() + (not === 0 ? 10 * 60000 : ARALIK[d.k] * 86400000);
    depo.kart[id] = d; kaydet();
  }
  function kartlarSayfa(kid) {
    var deste;
    if (kid) { var k = D.konu[kid]; if (!k) return dersler(); deste = (k.kartlar || []).map(function (c, i) { return { id: k.id + ':' + i, k: k, on: c[0], arka: c[1] }; }); }
    else deste = bekleyenKartlar();
    var baslik = kid ? D.konu[kid].ad : 'Akıllı tekrar';
    var i = 0;
    function ciz() {
      var h = '<main><div class="bas"><div><div class="ust-etiket">Tekrar kartları</div><h1>' + esc(baslik) + '</h1></div>' + (kid ? '<a class="dugme kucuk" href="#/konu/' + kid + '">Konuya dön</a>' : '') + '</div>';
      if (!deste.length) {
        h += '<div class="kart bos-durum"><h3>Şimdilik tekrar edilecek kart yok</h3><p>Bir konunun özetini okuduğunda kartları buraya gelir. Bildiğin kartlar araları açılarak geri döner.</p><a class="dugme ana" href="#/dersler">Derslere git</a></div></main>';
        return kabuk('dersler', h);
      }
      if (i >= deste.length) {
        h += '<div class="kart bos-durum"><h3>Deste bitti</h3><p>' + deste.length + ' kartı gözden geçirdin.</p><div class="satir" style="justify-content:center"><button class="dugme ana" data-bastan>Baştan</button><a class="dugme" href="#/">Genel bakış</a></div></div></main>';
        kabuk('dersler', h);
        var bb = $('[data-bastan]', KOKEL); if (bb) bb.addEventListener('click', function () { i = 0; ciz(); });
        return;
      }
      var c = deste[i];
      h += '<div class="deste"><div class="satir" style="margin-bottom:8px"><span class="rozet vurgu">' + esc(c.k.ad) + '</span><span class="bosluk"></span><span class="rozet">' + (i + 1) + ' / ' + deste.length + '</span></div>' +
        '<div class="cevir" tabindex="0" role="button" aria-label="Kartı çevir"><div class="cevir-ic"><div class="yuz"><small>Soru</small>' + B(c.on) + '</div><div class="yuz arka"><small>Cevap</small>' + B(c.arka) + '</div></div></div>' +
        '<p class="alt" style="text-align:center">Çevirmek için karta dokun.</p>' +
        '<div class="kart-dugmeler"><button class="dugme" data-not="0">Bilmiyorum</button><button class="dugme" data-not="1">Zorlandım</button><button class="dugme ana" data-not="2">Biliyorum</button></div></div></main>';
      kabuk('dersler', h);
      var cv = $('.cevir', KOKEL);
      function cevir() { cv.classList.toggle('donuk'); }
      cv.addEventListener('click', cevir);
      cv.addEventListener('keydown', function (e) { if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); cevir(); } });
      $$('[data-not]', KOKEL).forEach(function (b) { b.addEventListener('click', function () { kartOyla(c.id, +b.dataset.not); i++; ciz(); }); });
    }
    ciz();
  }

  /* ---------- Soru çöz (filtre) ---------- */
  function sorularSayfa() {
    var ayar = depo.ayar.filtre || { alanlar: [], z: [], kaynak: 'hepsi', sayi: 20, mod: 'calisma', uret: true, konu: '' };
    var h = '<main><div class="bas"><div><h1>Soru çöz</h1><p class="alt">İstediğin karışımı seç. Çalışma modunda çözüm hemen gelir; sınav modunda süre tutulur, sonuçlar sonda.</p></div></div><div class="kart filtre">';
    h += '<div class="grup"><b>Alan</b><div class="satir">' + P.alanlar.map(function (a) { return '<button class="cip" data-alan="' + a.id + '" aria-pressed="' + (ayar.alanlar.indexOf(a.id) >= 0) + '">' + esc(a.ad) + '</button>'; }).join('') + '</div></div>';
    h += '<div class="grup"><b>Konu (isteğe bağlı)</b><select id="f-konu"><option value="">Seçili alanlardaki bütün konular</option>' + paketKonulari(P).map(function (k) { return '<option value="' + k.id + '"' + (ayar.konu === k.id ? ' selected' : '') + '>' + esc(k.ad) + '</option>'; }).join('') + '</select></div>';
    if (P.seviyeler) h += '<div class="grup"><b>Seviye</b><div class="satir">' + seviyeSecici() + '<span class="alt">' + esc(P.seviyeNot || '') + '</span></div></div>';
    h += '<div class="grup"><b>Zorluk</b><div class="satir">' + [1, 2, 3].map(function (z) { return '<button class="cip" data-z="' + z + '" aria-pressed="' + (ayar.z.indexOf(z) >= 0) + '">' + ZORLUK[z][0] + '</button>'; }).join('') + '</div></div>';
    h += '<div class="grup"><b>Hangi sorular</b><div class="satir">' + [['hepsi', 'Hepsi'], ['yeni', 'Çözmediklerim'], ['yanlis', 'Yanlışlarım'], ['isaret', 'İşaretlediklerim']].map(function (x) { return '<button class="cip" data-kaynak="' + x[0] + '" aria-pressed="' + (ayar.kaynak === x[0]) + '">' + x[1] + '</button>'; }).join('') + '</div></div>';
    h += '<div class="grup"><b>Soru sayısı</b><div class="satir">' + [10, 20, 30, 50].map(function (n) { return '<button class="cip" data-sayi="' + n + '" aria-pressed="' + (ayar.sayi === n) + '">' + n + '</button>'; }).join('') + '</div></div>';
    h += '<div class="grup"><b>Mod</b><div class="satir"><button class="cip" data-mod="calisma" aria-pressed="' + (ayar.mod === 'calisma') + '">Çalışma (anında çözüm)</button><button class="cip" data-mod="sinav" aria-pressed="' + (ayar.mod === 'sinav') + '">Sınav (süreli)</button></div></div>';
    h += '<div class="grup"><label class="satir" style="gap:8px"><input type="checkbox" id="f-uret"' + (ayar.uret ? ' checked' : '') + ' style="width:20px;height:20px;accent-color:var(--vurgu)"> Sayıları her seferinde değişen üretilmiş hesap sorularını da kat</label></div>';
    h += '<div class="satir"><button class="dugme ana" id="f-basla">Başla</button><span class="alt" id="f-bilgi"></span></div></div>';
    var ot = depo.oturum[P.id];
    if (ot && ot.refs && !ot.bitti) h += '<div class="kart" style="margin-top:12px"><div class="satir"><div><b>Yarım kalan oturum:</b> ' + esc(ot.baslik) + '</div><span class="bosluk"></span><a class="dugme kucuk" href="#/coz">Devam et</a></div></div>';
    h += '</main>';
    kabuk('sorular', h);
    function havuz() {
      var konular = paketKonulari(P).filter(function (k) {
        if (ayar.konu) return k.id === ayar.konu;
        return !ayar.alanlar.length || ayar.alanlar.indexOf(k.alan) >= 0;
      });
      var refs = [];
      konular.forEach(function (k) {
        (k.sorular || []).forEach(function (q) {
          if (!uygun(q)) return;
          if (ayar.z.length && ayar.z.indexOf(q.z || 2) < 0) return;
          var st = depo.soru[q.id];
          if (ayar.kaynak === 'yeni' && st) return;
          if (ayar.kaynak === 'yanlis' && !(st && st.s === 0)) return;
          if (ayar.kaynak === 'isaret' && !(st && st.i)) return;
          refs.push(q.id);
        });
      });
      var gl = [];
      if (ayar.uret && ayar.kaynak === 'hepsi') konular.forEach(function (k) { konuUretecleri(k).forEach(function (g) { if (!ayar.z.length || ayar.z.indexOf(D.uretec[g].z || 2) >= 0) gl.push(g); }); });
      return { refs: refs, gl: gl };
    }
    function bilgi() {
      var v = havuz();
      $('#f-bilgi', KOKEL).textContent = v.refs.length + ' hazır soru' + (v.gl.length ? ' + ' + v.gl.length + ' üretilen soru tipi' : '') + ' uygun.';
    }
    function sakla() { depo.ayar.filtre = ayar; kaydet(); bilgi(); }
    $$('[data-alan]', KOKEL).forEach(function (b) { b.addEventListener('click', function () { var a = b.dataset.alan, i = ayar.alanlar.indexOf(a); if (i >= 0) ayar.alanlar.splice(i, 1); else ayar.alanlar.push(a); b.setAttribute('aria-pressed', i < 0); ayar.konu = ''; $('#f-konu', KOKEL).value = ''; sakla(); }); });
    $$('[data-z]', KOKEL).forEach(function (b) { b.addEventListener('click', function () { var z = +b.dataset.z, i = ayar.z.indexOf(z); if (i >= 0) ayar.z.splice(i, 1); else ayar.z.push(z); b.setAttribute('aria-pressed', i < 0); sakla(); }); });
    function tekli(sel, alan, sayi) { $$(sel, KOKEL).forEach(function (b) { b.addEventListener('click', function () { $$(sel, KOKEL).forEach(function (x) { x.setAttribute('aria-pressed', 'false'); }); b.setAttribute('aria-pressed', 'true'); ayar[alan] = sayi ? +b.dataset[alan] : b.dataset[alan]; sakla(); }); }); }
    tekli('[data-kaynak]', 'kaynak'); tekli('[data-sayi]', 'sayi', true); tekli('[data-mod]', 'mod');
    seviyeBagla(bilgi);
    $('#f-konu', KOKEL).addEventListener('change', function (e) { ayar.konu = e.target.value; sakla(); });
    $('#f-uret', KOKEL).addEventListener('change', function (e) { ayar.uret = e.target.checked; sakla(); });
    bilgi();
    $('#f-basla', KOKEL).addEventListener('click', function () {
      var v = havuz();
      var r = R(Date.now() % 1000003);
      var refs = r.karistir(v.refs).slice(0, ayar.sayi);
      var t = Date.now() % 100000, j = 0;
      while (refs.length < ayar.sayi && v.gl.length && j < ayar.sayi * 3) { refs.push(v.gl[j % v.gl.length] + '#' + (t + j * 31)); j++; }
      if (!refs.length) { modal('Uygun soru bulunamadı', 'Seçimini genişlet: başka bir alan, zorluk ya da "Hepsi" seçeneğini dene.', [{ ad: 'Tamam', ana: true }]); return; }
      refs = r.karistir(refs);
      oturumBaslat({ baslik: 'Karışık çalışma (' + refs.length + ' soru)', refs: refs, mod: ayar.mod, sure: ayar.mod === 'sinav' ? Math.round(refs.length * (P.sinav && P.sinav.sure && P.sinav.soru ? P.sinav.sure * 60 / P.sinav.soru : 108)) : null });
    });
  }

  function git(hash) { if (location.hash === hash) yonlendir(); else location.hash = hash; }
  function oturumBaslat(o) {
    depo.oturum[P.id] = { baslik: o.baslik, refs: o.refs.map(refAnahtar), mod: o.mod, sure: o.sure || null, cevap: {}, goster: {}, isaret: {}, simdi: 0, gecen: 0, bitti: false };
    kaydet();
    git('#/coz');
  }

  /* ---------- Çözücü (oturum ve deneme ortak) ---------- */
  function cozucu(st, ayar) {
    // st: {refs, cevap, goster, isaret, simdi, gecen, sure, mod, bitti}
    var sorular = st.refs.map(soruAl);
    var basla = Date.now(), gecenBas = st.gecen || 0;
    function gecen() { return gecenBas + (Date.now() - basla) / 1000; }
    function durdur() { st.gecen = gecen(); gecenBas = st.gecen; basla = Date.now(); kaydet(); }
    function ciz() {
      var i = st.simdi, q = sorular[i];
      var h = '<div class="oturum-ust"><div class="ic"><button class="dugme kucuk" id="o-cik">Çık</button><b style="flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">' + esc(ayar.baslik) + '</b>' + trDugme() +
        (st.sure ? '<span class="sure" id="o-sure">' + sureYaz(st.sure - gecen()) + '</span>' : '<span class="sure" id="o-sure">' + sureYaz(gecen()) + '</span>') +
        (st.mod !== 'calisma' ? '<button class="dugme kucuk koyu" id="o-bitir">Bitir</button>' : '') + '</div></div><div class="oturum">';
      if (!q) { h += '<div class="kart">Bu soru yüklenemedi.</div>'; }
      else {
        var goster = st.mod === 'calisma' && st.goster[i];
        h += '<article class="soru">' + soruUstBilgi(q, i + 1, st.mod !== 'calisma') + soruGovde(q) + secenekHTML(q, { secim: st.cevap[i], goster: goster, kilit: goster }) +
          (goster ? '<div class="geri-bildirim ' + (st.cevap[i] === q.d ? 'd">Doğru' : 'y">Yanlış') + '</div>' + cozumHTML(q) : '') + '</article>';
      }
      var cevapSay = Object.keys(st.cevap).length;
      h += '<p class="alt" style="text-align:center;margin-top:12px">' + (i + 1) + ' / ' + sorular.length + ' · cevaplanan ' + cevapSay + '</p></div>';
      h += '<div class="oturum-alt"><div class="ic"><button class="dugme" id="o-onceki"' + (i === 0 ? ' disabled' : '') + '>‹ Önceki</button>' +
        '<button class="dugme" id="o-liste">Soru listesi</button>' +
        (st.mod !== 'calisma' ? '<button class="dugme" id="o-isaret" aria-pressed="' + !!st.isaret[i] + '">' + (st.isaret[i] ? 'İşareti kaldır' : 'İşaretle') + '</button>' : '<button class="dugme" id="o-isaret2">' + (depo.soru[refAnahtar(st.refs[i])] && depo.soru[refAnahtar(st.refs[i])].i ? 'İşaretli' : 'İşaretle') + '</button>') +
        '<span class="bosluk"></span>' +
        (i < sorular.length - 1 ? '<button class="dugme ana" id="o-sonraki">Sonraki ›</button>' : (st.mod === 'calisma' ? '<button class="dugme ana" id="o-bitir2">Bitir</button>' : '<button class="dugme ana" id="o-bitir3">Bitir</button>')) +
        '</div></div>';
      KOKEL.innerHTML = h;
      molCiz(KOKEL);
      baglan();
    }
    function baglan() {
      var i = st.simdi, q = sorular[i];
      $$('.sec', KOKEL).forEach(function (b) {
        b.addEventListener('click', function () {
          var s = +b.dataset.sec;
          if (st.mod === 'calisma') {
            if (st.goster[i]) return;
            st.cevap[i] = s; st.goster[i] = true;
            soruKaydet(refAnahtar(st.refs[i]), s === q.d);
          } else {
            if (st.cevap[i] === s) delete st.cevap[i]; else st.cevap[i] = s;
          }
          kaydet(); ciz();
        });
      });
      function git(n) { st.simdi = Math.max(0, Math.min(sorular.length - 1, n)); kaydet(); ciz(); window.scrollTo(0, 0); }
      var e;
      if ((e = $('#o-onceki', KOKEL))) e.addEventListener('click', function () { git(i - 1); });
      if ((e = $('#o-sonraki', KOKEL))) e.addEventListener('click', function () { git(i + 1); });
      if ((e = $('#o-isaret', KOKEL))) e.addEventListener('click', function () { if (st.isaret[i]) delete st.isaret[i]; else st.isaret[i] = 1; kaydet(); ciz(); });
      if ((e = $('#o-isaret2', KOKEL))) e.addEventListener('click', function () { var id = refAnahtar(st.refs[i]); var s = depo.soru[id] || (depo.soru[id] = { d: 0, y: 0 }); s.i = !s.i; kaydet(); ciz(); });
      if ((e = $('#o-liste', KOKEL))) e.addEventListener('click', listeAc);
      if ((e = $('#o-cik', KOKEL))) e.addEventListener('click', function () { durdur(); temizle(); location.hash = ayar.cikis; });
      ['#o-bitir', '#o-bitir2', '#o-bitir3'].forEach(function (s) {
        var b = $(s, KOKEL); if (!b) return;
        b.addEventListener('click', function () {
          var bos = sorular.length - Object.keys(st.cevap).length;
          if (st.mod === 'calisma') { bitir(); return; }
          modal('Bitirmek istiyor musun?', bos ? bos + ' soru boş. Bitirdiğinde sonuçlar hesaplanır ve cevaplar değiştirilemez.' : 'Bütün soruları cevapladın. Sonuçlar hesaplanacak.', [{ ad: 'Devam et' }, { ad: 'Bitir', ana: true, f: bitir }]);
        });
      });
    }
    function listeAc() {
      var c = document.createElement('div'); c.className = 'cekmece';
      var h = '<div class="ic"><div class="satir"><h3 style="margin:0">Soru listesi</h3><span class="bosluk"></span><button class="dugme kucuk" data-kapat>Kapat</button></div>';
      var gruplar = ayar.gruplar || [{ ad: '', bas: 0, son: sorular.length }];
      gruplar.forEach(function (g) {
        if (g.ad) h += '<div class="gezgin-baslik">' + esc(g.ad) + '</div>';
        h += '<div class="gezgin">';
        for (var j = g.bas; j < g.son; j++) {
          var c2 = '';
          if (st.cevap[j] != null) c2 += ' dolu';
          if (st.isaret[j]) c2 += ' isaretli';
          if (j === st.simdi) c2 += ' simdiki';
          if (st.mod === 'calisma' && st.goster[j] && sorular[j]) c2 = (st.cevap[j] === sorular[j].d ? ' d' : ' y') + (j === st.simdi ? ' simdiki' : '');
          h += '<button class="' + c2.trim() + '" data-git="' + j + '">' + (j + 1) + '<small>' + (st.cevap[j] != null ? HARF[st.cevap[j]] : '&nbsp;') + '</small></button>';
        }
        h += '</div>';
      });
      h += '<p class="alt">Sarı nokta: işaretlediğin sorular.</p></div>';
      c.innerHTML = h; document.body.appendChild(c);
      c.addEventListener('click', function (ev) {
        var b = ev.target.closest('[data-git]');
        if (b) { st.simdi = +b.dataset.git; kaydet(); c.remove(); ciz(); return; }
        if (ev.target === c || ev.target.closest('[data-kapat]')) c.remove();
      });
    }
    function tik() {
      var el = document.getElementById('o-sure'); if (!el) return;
      if (st.sure) {
        var kalan = st.sure - gecen();
        el.textContent = sureYaz(kalan);
        el.classList.toggle('az', kalan < 300);
        if (kalan <= 0) { st.gecen = st.sure; bitir(true); }
      } else el.textContent = sureYaz(gecen());
    }
    function temizle() { clearInterval(ZAMANLAYICI); ZAMANLAYICI = null; document.removeEventListener('visibilitychange', gor); }
    function gor() { if (document.hidden) durdur(); else { basla = Date.now(); } }
    function bitir(sureBitti) {
      durdur(); temizle();
      st.bitti = true; st.bitis = Date.now();
      if (st.mod !== 'calisma') {
        sorular.forEach(function (q, j) { if (q && st.cevap[j] != null) soruKaydet(refAnahtar(st.refs[j]), st.cevap[j] === q.d); });
      }
      st.sonuc = sonucHesapla(st, sorular);
      kaydet();
      if (sureBitti) modal('Süre doldu', 'Sınav süresi bitti; cevapların değerlendirildi.', [{ ad: 'Sonuçları gör', ana: true, f: function () { git(ayar.sonuc); } }]);
      else git(ayar.sonuc);
    }
    clearInterval(ZAMANLAYICI);
    ZAMANLAYICI = setInterval(tik, 1000);
    document.addEventListener('visibilitychange', gor);
    ciz();
  }

  function sonucHesapla(st, sorular) {
    var d = 0, y = 0, b = 0, alan = {};
    sorular.forEach(function (q, j) {
      if (!q) return;
      var a = alan[q.alan] || (alan[q.alan] = { d: 0, y: 0, b: 0 });
      if (st.cevap[j] == null) { b++; a.b++; }
      else if (st.cevap[j] === q.d) { d++; a.d++; }
      else { y++; a.y++; }
    });
    var ceza = (P.sinav && P.sinav.ceza != null) ? P.sinav.ceza : 0.25;
    Object.keys(alan).forEach(function (k) { alan[k].net = +(alan[k].d - alan[k].y * ceza).toFixed(2); });
    return { d: d, y: y, b: b, net: +(d - y * ceza).toFixed(2), alan: alan, sure: Math.round(st.gecen || 0) };
  }

  function sonucSayfa(st, ayar) {
    var sorular = st.refs.map(soruAl);
    var s = st.sonuc || sonucHesapla(st, sorular);
    var h = '<main><div class="bas"><div><div class="ust-etiket">Sonuç</div><h1>' + esc(ayar.baslik) + '</h1><p class="alt">Geçen süre: ' + sureMetin(s.sure) + (st.sure ? ' · sınav süresi ' + sureMetin(st.sure) : '') + '</p></div></div>';
    h += '<div class="sonuc-kahraman"><div class="olgu"><b>' + H.sayi(s.net, 2) + '</b><span>' + esc(terim('net', 'net')) + '</span></div><div class="olgu"><b style="color:var(--yesil)">' + s.d + '</b><span>doğru</span></div><div class="olgu"><b style="color:var(--kirmizi)">' + s.y + '</b><span>yanlış</span></div><div class="olgu"><b>' + s.b + '</b><span>boş</span></div></div>';
    h += '<h2>Alanlara göre</h2><div class="tablo-sar"><table class="tablo"><thead><tr><th>Alan</th><th>Soru</th><th>D</th><th>Y</th><th>B</th><th>Net</th></tr></thead><tbody>';
    P.alanlar.forEach(function (a) {
      var x = s.alan[a.id]; if (!x) return;
      h += '<tr><td>' + esc(a.ad) + '</td><td>' + (x.d + x.y + x.b) + '</td><td>' + x.d + '</td><td>' + x.y + '</td><td>' + x.b + '</td><td><b>' + H.sayi(x.net, 2) + '</b></td></tr>';
    });
    h += '</tbody></table></div>';
    h += '<div class="satir" style="margin-top:14px">' + (s.y + s.b > 0 ? '<button class="dugme ana" id="s-yanlis">Yanlış ve boşları yeniden çöz</button>' : '') + (ayar.yazdir ? '<a class="dugme" href="' + ayar.yazdir + '" target="_blank" rel="noopener">Kitapçık ve çözümler (PDF)</a>' : '') + '<a class="dugme" href="' + ayar.cikis + '">' + esc(ayar.cikisAd || 'Geri') + '</a></div>';
    h += '<h2>Soru soru inceleme</h2><div class="satir" style="margin-bottom:10px">' + [['hepsi', 'Hepsi'], ['y', 'Yanlışlar'], ['b', 'Boşlar']].map(function (x, i) { return '<button class="cip" data-sz="' + x[0] + '" aria-pressed="' + (i === 0) + '">' + x[1] + '</button>'; }).join('') + '</div><div id="s-liste">';
    sorular.forEach(function (q, j) {
      if (!q) return;
      var c = st.cevap[j], dur = c == null ? 'b' : (c === q.d ? 'd' : 'y');
      h += '<details class="soru" data-dur="' + dur + '" style="margin-bottom:10px"><summary style="cursor:pointer;list-style:none" class="satir"><b>' + (j + 1) + '.</b> <span class="rozet ' + (dur === 'd' ? 'yesil">Doğru' : dur === 'y' ? 'kirmizi">Yanlış' : '">Boş') + '</span>' +
        '<span class="rozet vurgu">' + esc((D.konu[q.konu] || {}).ad || '') + '</span><span class="bosluk"></span><span class="alt">Senin cevabın: ' + (c == null ? '—' : HARF[c]) + ' · Doğru: ' + HARF[q.d] + '</span></summary><div style="margin-top:10px">' +
        soruGovde(q) + secenekHTML(q, { secim: c, goster: true, kilit: true }) + cozumHTML(q) + '</div></details>';
    });
    h += '</div></main>';
    kabuk(ayar.sekme, h);
    $$('[data-sz]', KOKEL).forEach(function (b) {
      b.addEventListener('click', function () {
        $$('[data-sz]', KOKEL).forEach(function (x) { x.setAttribute('aria-pressed', 'false'); }); b.setAttribute('aria-pressed', 'true');
        var f = b.dataset.sz;
        $$('#s-liste details', KOKEL).forEach(function (d) { d.style.display = (f === 'hepsi' || d.dataset.dur === f) ? '' : 'none'; });
      });
    });
    $$('#s-liste details', KOKEL).forEach(function (d) { d.addEventListener('toggle', function () { if (d.open) molCiz(d); }, { once: true }); });
    var yb = $('#s-yanlis', KOKEL);
    if (yb) yb.addEventListener('click', function () {
      var refs = st.refs.filter(function (r, j) { var q = sorular[j]; return q && st.cevap[j] !== q.d; });
      oturumBaslat({ baslik: ayar.baslik + ' · yanlış ve boşlar', refs: refs, mod: 'calisma' });
    });
  }

  function oturumSayfa() {
    var st = depo.oturum[P.id];
    if (!st || !st.refs) { location.hash = '#/sorular'; return; }
    if (st.bitti) return sonucSayfa(st, { baslik: st.baslik, cikis: st.gruplu ? '#/denemeler' : '#/sorular', cikisAd: st.gruplu ? 'Denemeler' : 'Soru çöz', sekme: st.gruplu ? 'denemeler' : 'sorular', sonuc: '#/coz' });
    depo.son[P.id] = { url: '#/coz', ad: st.baslik }; kaydet();
    cozucu(st, { baslik: st.baslik, cikis: st.gruplu ? '#/denemeler' : '#/sorular', sonuc: '#/coz', gruplar: st.gruplu ? denemeGruplari(st.refs) : null });
  }

  /* ---------- Denemeler ---------- */
  function denemeGruplari(refs) {
    var g = [], son = null;
    refs.forEach(function (r, j) {
      var q = soruAl(r); var a = q ? q.alan : '';
      if (!son || son.alan !== a) { son = { alan: a, ad: (alanBul(P, a) || {}).ad || '', bas: j, son: j + 1 }; g.push(son); } else son.son = j + 1;
    });
    return g;
  }
  function denemelerSayfa() {
    var l = D.deneme[P.id] || [];
    var s = P.sinav || {};
    var h = '<main><div class="bas"><div><h1>' + esc(terim('denemeler', 'Denemeler')) + '</h1><p class="alt">' + (s.soru && !s.sayac ? s.soru + ' soru · ' + s.sure + ' dakika · ' + esc(s.cezaMetin || '') + '. ' : '') + esc(terim('denemeAciklama', 'Her deneme sınavdaki alan dağılımına uyar; bitirince alan alan netini ve soru soru çözümleri görürsün.')) + '</p></div></div>';
    if (!l.length) h += '<div class="kart bos-durum">Denemeler hazırlanıyor.</div>';
    h += '<div class="izgara">';
    l.forEach(function (d, i) {
      var no = i + 1, st = depo.deneme[P.id + '-' + no];
      var dur = !st ? '<span class="rozet">Başlanmadı</span>' : st.bitti ? '<span class="rozet yesil">Net ' + H.sayi(st.sonuc.net, 2) + '</span>' : '<span class="rozet sari">Devam ediyor</span>';
      h += '<div class="kart deneme-kart"><div class="db"><h3>' + esc(d.ad || (no + '. ' + terim('deneme', 'Deneme'))) + '</h3>' + dur + '</div><p class="alt" style="margin:0">' + d.sorular.length + ' soru · ' + (d.sure || s.sure) + ' dk' + (d.not ? ' · ' + esc(d.not) : '') + '</p>' +
        '<div class="satir"><a class="dugme ana kucuk" href="#/deneme/' + no + '">' + (!st ? 'Başla' : st.bitti ? 'Sonuç' : 'Devam et') + '</a><a class="dugme kucuk" href="yazdir.html?p=' + P.id + '&d=' + no + '" target="_blank" rel="noopener">Kitapçık (PDF)</a></div></div>';
    });
    h += '</div>';
    if (s.dagilim) h += '<div class="kart" style="margin-top:14px"><div class="ust-etiket">Sınırsız</div><h3 style="margin:4px 0 4px">' + esc(terim('karma', 'Karma deneme')) + '</h3><p class="alt" style="margin:0 0 10px">Sınavın alan dağılımında anında yeni bir deneme kurar: hazır sorulardan (önce çözmediklerin) ve her seferinde yeni sayılarla üretilen hesap sorularından.</p><button class="dugme ana" id="karma">' + esc(terim('karma', 'Karma deneme')) + ' oluştur</button></div>';
    h += '</main>';
    kabuk('denemeler', h);
    var kb = $('#karma', KOKEL); if (kb) kb.addEventListener('click', karmaKur);
  }
  function karmaKur() {
    var r = R(Date.now() % 1000003), refs = [], t = Date.now() % 100000;
    var sl = seviyeSL();
    ((sl && P.sinav.dagilimSL) || P.sinav.dagilim || []).forEach(function (x) {
      var a = alanBul(P, x[0]); if (!a) return;
      var konular = a.konular.filter(function (id) { return D.konu[id]; });
      var havuz = []; konular.forEach(function (k) { (D.konu[k].sorular || []).forEach(function (q) { if (uygun(q)) havuz.push(q.id); }); });
      var yeni = havuz.filter(function (id) { return !depo.soru[id]; }), eski = havuz.filter(function (id) { return depo.soru[id]; });
      var gl = Object.keys(D.uretec).filter(function (g) { return konular.indexOf(D.uretec[g].konu) >= 0 && uygun(D.uretec[g]); });
      var uretSay = Math.min(gl.length, Math.round(x[1] * 0.3));
      var hazir = r.karistir(yeni).concat(r.karistir(eski)).slice(0, x[1] - uretSay);
      var gsec = r.karistir(gl).slice(0, x[1] - hazir.length).map(function (g, i) { return g + '#' + (t + refs.length * 7 + i * 37); });
      var hepsi = hazir.concat(gsec);
      hepsi.sort(function (p, q) { return konular.indexOf(soruAl(p).konu) - konular.indexOf(soruAl(q).konu); });
      refs = refs.concat(hepsi);
    });
    depo.oturum[P.id] = { baslik: terim('karma', 'Karma deneme'), refs: refs, mod: 'sinav', sure: ((sl && P.sinav.sureSL) || P.sinav.sure || 90) * 60, cevap: {}, goster: {}, isaret: {}, simdi: 0, gecen: 0, bitti: false, gruplu: true };
    kaydet(); git('#/coz');
  }
  function denemeSayfa(no, sonucMu) {
    var l = D.deneme[P.id] || [], d = l[no - 1];
    if (!d) { location.hash = '#/denemeler'; return; }
    var anahtar = P.id + '-' + no;
    var st = depo.deneme[anahtar];
    var baslik = d.ad || (no + '. ' + terim('deneme', 'Deneme'));
    var ayar = { baslik: P.kisa + ' · ' + baslik, cikis: '#/denemeler', cikisAd: terim('denemeler', 'Denemeler'), sekme: 'denemeler', sonuc: '#/deneme/' + no + '/sonuc', yazdir: 'yazdir.html?p=' + P.id + '&d=' + no, gruplar: denemeGruplari(d.sorular) };
    if (st && st.bitti) return sonucSayfa(st, ayar);
    if (sonucMu) { location.hash = '#/deneme/' + no; return; }
    if (!st) {
      var s = P.sinav || {};
      var h = '<main><div class="bas"><div><div class="ust-etiket">' + esc(terim('deneme', 'Deneme')) + '</div><h1>' + esc(baslik) + '</h1></div></div><div class="kart"><ul class="maddeler">' +
        '<li>' + d.sorular.length + ' soru, ' + (d.sure || s.sure) + ' dakika. Süre ekranın üstünde geri sayar.</li>' +
        '<li>' + esc(s.kural || 'Yanlışlar puanı düşürür; emin olmadığın soruyu boş bırakabilirsin.') + '</li>' +
        '<li>Soruları işaretleyip sonra dönebilirsin; soru listesi alanlara göre gruplanmıştır.</li>' +
        '<li>Sayfadan çıkarsan süre durur, kaldığın yerden devam edersin.</li></ul>' +
        '<div class="satir" style="margin-top:12px"><button class="dugme ana" id="d-basla">' + esc(terim('baslat', 'Denemeyi başlat')) + '</button><a class="dugme" href="yazdir.html?p=' + P.id + '&d=' + no + '" target="_blank" rel="noopener">Kâğıtta çözeceğim (PDF)</a></div></div></main>';
      kabuk('denemeler', h);
      $('#d-basla', KOKEL).addEventListener('click', function () {
        depo.deneme[anahtar] = { refs: d.sorular.map(refAnahtar), cevap: {}, isaret: {}, goster: {}, simdi: 0, gecen: 0, sure: (d.sure || (P.sinav || {}).sure || 90) * 60, mod: 'deneme', bitti: false, basla: Date.now() };
        kaydet(); denemeSayfa(no);
      });
      return;
    }
    depo.son[P.id] = { url: '#/deneme/' + no, ad: baslik }; kaydet();
    cozucu(st, ayar);
  }

  /* ---------- Gelişim ---------- */
  function egriYol(noktalar) {
    if (noktalar.length < 2) return '';
    var d = 'M' + noktalar[0][0] + ',' + noktalar[0][1];
    for (var i = 0; i < noktalar.length - 1; i++) {
      var p0 = noktalar[i - 1] || noktalar[i], p1 = noktalar[i], p2 = noktalar[i + 1], p3 = noktalar[i + 2] || p2;
      var c1x = p1[0] + (p2[0] - p0[0]) / 6, c1y = p1[1] + (p2[1] - p0[1]) / 6;
      var c2x = p2[0] - (p3[0] - p1[0]) / 6, c2y = p2[1] - (p3[1] - p1[1]) / 6;
      d += ' C' + c1x.toFixed(1) + ',' + c1y.toFixed(1) + ' ' + c2x.toFixed(1) + ',' + c2y.toFixed(1) + ' ' + p2[0].toFixed(1) + ',' + p2[1].toFixed(1);
    }
    return d;
  }
  function gelisimSayfa() {
    var konular = paketKonulari(P);
    var cozulen = 0, dogru = 0, alan = {};
    konular.forEach(function (k) {
      (k.sorular || []).forEach(function (q) {
        var s = depo.soru[q.id]; if (!s) return;
        cozulen++; if (s.s) dogru++;
        var a = alan[k.alan] || (alan[k.alan] = { c: 0, d: 0 }); a.c++; if (s.s) a.d++;
      });
    });
    var uretilenSay = Object.keys(depo.soru).filter(function (id) { return id.indexOf('#') > 0 && D.uretec[id.split('#')[0]] && konular.indexOf(D.konu[D.uretec[id.split('#')[0]].konu]) >= 0; }).length;
    var denemeler = (D.deneme[P.id] || []).map(function (d, i) { return depo.deneme[P.id + '-' + (i + 1)]; }).map(function (st, i) { return st && st.bitti ? { no: i + 1, net: st.sonuc.net, t: st.bitis || 0 } : null; }).filter(Boolean).sort(function (a, b) { return a.t - b.t; });
    var h = '<main><div class="bas"><div><h1>Gelişim</h1><p class="alt">Bu cihazdaki çalışmana göre hesaplanır.</p></div></div>';
    h += '<div class="olgular"><div class="olgu"><b>' + cozulen + '</b><span>hazır soru çözüldü</span></div><div class="olgu"><b>' + (cozulen ? Math.round(100 * dogru / cozulen) : 0) + '%</b><span>doğruluk</span></div><div class="olgu"><b>' + uretilenSay + '</b><span>üretilmiş soru</span></div><div class="olgu"><b>' + denemeler.length + '</b><span>deneme bitti</span></div><div class="olgu"><b>' + bekleyenKartlar().length + '</b><span>kart tekrar bekliyor</span></div></div>';
    h += '<h2>Deneme netleri</h2><div class="kart grafik">';
    if (denemeler.length) {
      var W = Math.max(300, Math.min(720, (window.innerWidth || 640) - 72)), Hh = 210, sol = 32, alt = 26, ust = 22, sag = 16, maks = (P.sinav && P.sinav.soru) || 50;
      var nok = denemeler.map(function (d, i) { var x = sol + (denemeler.length === 1 ? (W - sol - sag) / 2 : i * (W - sol - sag) / (denemeler.length - 1)); var y = ust + (1 - Math.max(0, d.net) / maks) * (Hh - ust - alt); return [x, y, d]; });
      var svg = '<svg viewBox="0 0 ' + W + ' ' + Hh + '" role="img" aria-label="Deneme netleri">';
      for (var g = 0; g <= 5; g++) { var yy = ust + g * (Hh - ust - alt) / 5; svg += '<line x1="' + sol + '" x2="' + (W - sag) + '" y1="' + yy + '" y2="' + yy + '" stroke="#E7E0D9"/><text x="' + (sol - 6) + '" y="' + (yy + 4) + '" font-size="11" text-anchor="end" fill="#8C847D">' + Math.round(maks * (1 - g / 5)) + '</text>'; }
      if (nok.length > 1) svg += '<path d="' + egriYol(nok) + '" fill="none" stroke="var(--vurgu)" stroke-width="2.6" stroke-linecap="round"/>';
      nok.forEach(function (p) { svg += '<circle cx="' + p[0].toFixed(1) + '" cy="' + p[1].toFixed(1) + '" r="5" fill="#fff" stroke="var(--vurgu)" stroke-width="2.4"/><text x="' + p[0].toFixed(1) + '" y="' + (Hh - 8) + '" font-size="11" text-anchor="middle" fill="#5C554F">D' + p[2].no + '</text><text x="' + p[0].toFixed(1) + '" y="' + (p[1] - 10).toFixed(1) + '" font-size="11.5" font-weight="700" text-anchor="middle" fill="#14110F">' + H.sayi(p[2].net, 1) + '</text>'; });
      h += svg + '</svg>';
    } else h += '<p class="alt">İlk denemeni bitirdiğinde netlerin burada çizilir.</p>';
    h += '</div><h2>Alanlara göre doğruluk</h2><div class="kart">';
    P.alanlar.forEach(function (a) {
      var x = alan[a.id] || { c: 0, d: 0 }, y = x.c ? Math.round(100 * x.d / x.c) : 0;
      h += '<div style="margin:8px 0"><div class="satir"><b>' + esc(a.ad) + '</b><span class="bosluk"></span><span class="alt">' + x.c + ' soru · %' + y + '</span></div><div class="cubuk"><i style="width:' + y + '%"></i></div></div>';
    });
    h += '</div><h2>Öncelikli konular</h2>';
    var zayif = konular.map(function (k) { var il = konuIlerleme(k); return { k: k, il: il, oran: il.cozulen ? il.dogru / il.cozulen : null }; })
      .filter(function (x) { return x.il.cozulen >= 3; }).sort(function (a, b) { return a.oran - b.oran; }).slice(0, 6);
    if (zayif.length) h += '<div class="kart"><ul class="konu-liste">' + zayif.map(function (x) { return '<li><a href="#/konu/' + x.k.id + '"><span class="ad">' + esc(x.k.ad) + '<br><span class="bilgi">' + x.il.cozulen + ' soruda %' + Math.round(100 * x.oran) + ' doğru</span></span><span class="rozet ' + (x.oran < 0.5 ? 'kirmizi' : x.oran < 0.75 ? 'sari' : 'yesil') + '">' + (x.oran < 0.5 ? 'Tekrar et' : x.oran < 0.75 ? 'Pekiştir' : 'İyi') + '</span></a></li>'; }).join('') + '</ul></div>';
    else h += '<div class="kart"><p class="alt" style="margin:0">Bir konuda en az 3 soru çözdüğünde öncelik listesi oluşur.</p></div>';
    h += '<h2>Yedek</h2><div class="kart"><p class="alt" style="margin-top:0">İlerlemen bu tarayıcıda saklanır. Başka bir cihaza taşımak için indir, orada yükle.</p><div class="satir"><button class="dugme" id="y-indir">İlerlemeyi indir</button><label class="dugme">Yedek yükle<input type="file" accept="application/json" id="y-yukle" class="sr"></label></div></div></main>';
    kabuk('gelisim', h);
    $('#y-indir', KOKEL).addEventListener('click', function () {
      kaydetHemen();
      var blob = new Blob([JSON.stringify(depo)], { type: 'application/json' });
      var a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = 'hazirlik-yedek.json'; document.body.appendChild(a); a.click(); setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 500);
    });
    $('#y-yukle', KOKEL).addEventListener('change', function (e) {
      var f = e.target.files[0]; if (!f) return;
      var r = new FileReader();
      r.onload = function () {
        try { var o = JSON.parse(r.result); depo = norm(o); kaydetHemen(); modal('Yedek yüklendi', 'İlerlemen geri yüklendi.', [{ ad: 'Tamam', ana: true, f: gelisimSayfa }]); }
        catch (x) { modal('Yüklenemedi', 'Dosya bir hazırlık yedeği değil.', [{ ad: 'Tamam', ana: true }]); }
      };
      r.readAsText(f);
    });
  }

  /* ---------- Çalışma planı ---------- */
  function planSayfa() {
    var s = P.sinav || {}, pl = P.plan || {};
    var konular = (pl.sira || paketKonulari(P).map(function (k) { return k.id; })).filter(function (id) { return D.konu[id]; });
    var bugun = new Date(); bugun.setHours(0, 0, 0, 0);
    var pzt = new Date(bugun); pzt.setDate(pzt.getDate() - ((pzt.getDay() + 6) % 7));
    var sinav = s.tarih ? new Date(s.tarih + 'T09:00:00') : null;
    var haftaSay = sinav ? Math.max(2, Math.ceil((sinav - pzt) / (7 * 86400000))) : 12;
    var konuHafta = Math.max(1, haftaSay - 2);
    var kph = Math.ceil(konular.length / konuHafta);
    var dl = D.deneme[P.id] || [];
    var kayit = depo.plan[P.id] || (depo.plan[P.id] = {});
    var h = '<main><div class="bas"><div><h1>Çalışma planı</h1><p class="alt">' + (sinav ? 'Sınava ' + gunKaldi(s.tarih) + ' gün (' + tarihYaz(s.tarih) + '). ' : '') + 'Konular ağırlığa göre sıralandı; her hafta konu, tekrar ve deneme birlikte ilerler. İşaretlediklerin kaydedilir.</p></div></div>';
    var ay = ['Oca', 'Şub', 'Mar', 'Nis', 'May', 'Haz', 'Tem', 'Ağu', 'Eyl', 'Eki', 'Kas', 'Ara'];
    var di = 0;
    for (var w = 0; w < haftaSay; w++) {
      var bas = new Date(pzt); bas.setDate(bas.getDate() + 7 * w);
      var son = new Date(bas); son.setDate(son.getDate() + 6);
      var gorevler = [];
      if (w < konuHafta) {
        konular.slice(w * kph, (w + 1) * kph).forEach(function (id) { gorevler.push(['k-' + id, 'Konu: <a href="#/konu/' + id + '">' + esc(D.konu[id].ad) + '</a> — özet, örnekler, kartlar, konu testi']); });
        if (w > 0) gorevler.push(['t-' + w, 'Önceki haftaların kartlarını tekrar et (<a href="#/kartlar">akıllı tekrar</a>)']);
      } else {
        gorevler.push(['y-' + w, '<a href="#/sorular">Yanlışlarım</a> ve işaretlediklerimi yeniden çöz']);
      }
      if (w >= 2 && di < dl.length) { gorevler.push(['d-' + (di + 1), '<a href="#/deneme/' + (di + 1) + '">' + (di + 1) + '. deneme</a> (süre tutarak)']); di++; }
      if (w >= konuHafta && di < dl.length) { gorevler.push(['d-' + (di + 1), '<a href="#/deneme/' + (di + 1) + '">' + (di + 1) + '. deneme</a>']); di++; }
      var buHafta = w === 0;
      h += '<div class="hafta-plan' + (buHafta ? ' bu' : '') + '"><h3>' + (w + 1) + '. hafta · ' + bas.getDate() + ' ' + ay[bas.getMonth()] + ' – ' + son.getDate() + ' ' + ay[son.getMonth()] + (buHafta ? ' <span class="rozet vurgu">Bu hafta</span>' : '') + '</h3>' +
        gorevler.map(function (g) { return '<label><input type="checkbox" data-g="' + g[0] + '"' + (kayit[g[0]] ? ' checked' : '') + '><span>' + g[1] + '</span></label>'; }).join('') + '</div>';
    }
    h += '</main>';
    kabuk('plan', h);
    $$('[data-g]', KOKEL).forEach(function (c) { c.addEventListener('change', function () { if (c.checked) kayit[c.dataset.g] = 1; else delete kayit[c.dataset.g]; kaydet(); }); });
  }

  /* ---------- Çıkmış soru analizi ---------- */
  function analizSayfa() {
    var a = P.analiz;
    if (!a) return anaSayfa();
    var h = '<main><div class="bas"><div><div class="ust-etiket">Araştırma</div><h1>' + esc(a.baslik) + '</h1><p class="alt">' + B(a.giris) + '</p></div></div>';
    (a.bolumler || []).forEach(function (b) {
      h += '<h2>' + esc(b.b) + '</h2><div class="kart">' + (b.m ? '<ul class="maddeler">' + b.m.map(function (x) { return '<li>' + B(x) + '</li>'; }).join('') + '</ul>' : '') + (b.html || '') + '</div>';
    });
    if (a.kaynaklar) h += '<h2>Kaynaklar</h2><div class="kart"><ul class="maddeler">' + a.kaynaklar.map(function (x) { return '<li><a href="' + x[1] + '" target="_blank" rel="noopener">' + esc(x[0]) + '</a></li>'; }).join('') + '</ul></div>';
    h += '</main>';
    kabuk('analiz', h);
  }

  /* ---------- Terimler ---------- */
  function terim(k, v) { return (P && P.terim && P.terim[k]) || v; }

  /* ---------- Yazılı provalar (çok bölümlü problem, öz puanlama) ---------- */
  function bolumToplam(p) { return p.bolumler.reduce(function (a, b) { return a + b.p; }, 0); }
  function yaziliToplam(y) { return y.problemler.reduce(function (t, p) { return t + bolumToplam(p); }, 0); }
  function yaziliPuan(y, st) { var t = 0; Object.keys(st.puan || {}).forEach(function (k) { t += +st.puan[k] || 0; }); return t; }
  function puanSecenekleri(max) {
    var l = [], adim = max > 6 ? 1 : 0.5;
    for (var x = 0; x <= max + 1e-9; x += adim) l.push(Math.round(x * 2) / 2);
    if (l[l.length - 1] !== max) l.push(max);
    return l;
  }
  function problemHTML(p, i, puanla, st) {
    var h = '<article class="problem"><div class="problem-bas"><span class="pno-b">' + esc(terim('Problem', 'Problem')) + ' ' + (i + 1) + '</span><h3>' + esc(p.b) + '</h3><span class="rozet">' + H.sayi(bolumToplam(p), 1) + ' puan</span></div>';
    if (p.m) h += '<div class="problem-metin">' + B(p.m) + '</div>';
    p.bolumler.forEach(function (b, j) {
      h += '<div class="bolum"><div class="bolum-soru"><b class="bh">' + b.h + ')</b><div>' + B(b.m) + ' <span class="bp">(' + H.sayi(b.p, 1) + ' puan)</span></div></div>';
      if (puanla) {
        var k = i + '-' + j, v = st.puan[k];
        h += '<div class="bolum-cozum"><div class="cb">Model çözüm</div>' + B(b.c) + (b.o ? '<div class="olcut"><b>Puanlama:</b> ' + B(b.o) + '</div>' : '') +
          '<div class="puan-sec" data-k="' + k + '"><span class="alt">Aldığın puan:</span>' + puanSecenekleri(b.p).map(function (x) { return '<button class="cip" aria-pressed="' + (v != null && +v === x) + '" data-v="' + x + '">' + H.sayi(x, 1) + '</button>'; }).join('') + '</div></div>';
      }
      h += '</div>';
    });
    return h + '</article>';
  }
  H.problemHTML = function (p, i) { return problemHTML(p, i, false); };
  function yaziliListe() {
    var l = D.yazili[P.id] || [];
    var h = '<main><div class="bas"><div><h1>' + esc(terim('yazililar', 'Yazılı provalar')) + '</h1><p class="alt">' + B(P.yaziliGiris || '') + '</p></div></div>';
    if (!l.length) h += '<div class="kart bos-durum">Yazılı provalar hazırlanıyor.</div>';
    var gruplu = l.some(function (y) { return y.ders; }), sonDers = null;
    h += '<div class="izgara">';
    l.forEach(function (y, i) {
      if (gruplu && y.ders !== sonDers) { sonDers = y.ders; var ad = (alanBul(P, y.ders) || {}).ad || ''; h += '</div><h2>' + esc(ad) + '</h2><div class="izgara">'; }
      var no = i + 1, st = depo.yazili[P.id + '-' + no], top = yaziliToplam(y);
      var dur = !st ? '<span class="rozet">Başlanmadı</span>' : st.bitti ? '<span class="rozet yesil">' + H.sayi(yaziliPuan(y, st), 1) + ' / ' + top + '</span>' : '<span class="rozet sari">Devam ediyor</span>';
      h += '<div class="kart deneme-kart"><div class="db"><h3>' + esc(y.ad) + '</h3>' + dur + '</div><p class="alt" style="margin:0">' + y.problemler.length + ' ' + esc(terim('problem', 'problem')) + ' · ' + y.sure + ' dk · ' + top + ' puan' + (y.not ? ' · ' + esc(y.not) : '') + '</p>' +
        '<div class="satir"><a class="dugme ana kucuk" href="#/yazili/' + no + '">' + (!st ? 'Başla' : st.bitti ? 'Puanlama' : 'Devam et') + '</a><a class="dugme kucuk" href="yazdir.html?p=' + P.id + '&y=' + no + '" target="_blank" rel="noopener">Kitapçık (PDF)</a></div></div>';
    });
    h += '</div></main>';
    kabuk('yazili', h);
  }
  function yaziliSayfa(no) {
    var l = D.yazili[P.id] || [], y = l[no - 1];
    if (!y) { location.hash = '#/yazili'; return; }
    var anahtar = P.id + '-' + no, st = depo.yazili[anahtar], top = yaziliToplam(y);
    if (!st) {
      var g = '<main><div class="bas"><div><div class="ust-etiket">' + esc(terim('yazili', 'Yazılı prova')) + '</div><h1>' + esc(y.ad) + '</h1>' + (y.giris ? '<p class="alt">' + B(y.giris) + '</p>' : '') + '</div></div><div class="kart"><ul class="maddeler">' +
        '<li>' + y.problemler.length + ' ' + esc(terim('problem', 'problem')) + ', ' + y.sure + ' dakika, toplam ' + top + ' puan.</li>' +
        '<li>' + (y.kuralKisa || 'Çözümlerini kâğıda yaz, her adımı göster. Bilimsel hesap makinesi kullanabilirsin.') + '</li>' +
        '<li>Süre bitince ya da sen bitirince model çözümler ve puanlama ölçütleri açılır; her bölümde aldığın puanı kendin seçersin.</li>' +
        '<li>Sayfadan çıkarsan süre durur, kaldığın yerden devam edersin.</li></ul>' +
        '<div class="satir" style="margin-top:12px"><button class="dugme ana" id="y-basla">Provayı başlat</button><a class="dugme" href="yazdir.html?p=' + P.id + '&y=' + no + '" target="_blank" rel="noopener">Kâğıda yazdır (PDF)</a></div></div></main>';
      kabuk('yazili', g);
      $('#y-basla', KOKEL).addEventListener('click', function () { depo.yazili[anahtar] = { gecen: 0, sure: y.sure * 60, puan: {}, bitti: false, basla: Date.now() }; kaydet(); yaziliSayfa(no); });
      return;
    }
    if (st.bitti) return yaziliPuanla(y, st, no);
    depo.son[P.id] = { url: '#/yazili/' + no, ad: y.ad }; kaydet();
    var basla = Date.now(), gecenBas = st.gecen || 0;
    function gecen() { return gecenBas + (Date.now() - basla) / 1000; }
    function durdur() { st.gecen = gecen(); gecenBas = st.gecen; basla = Date.now(); kaydet(); }
    var h = '<div class="oturum-ust"><div class="ic"><button class="dugme kucuk" id="o-cik">Çık</button><b class="oturum-baslik">' + esc(y.ad) + '</b>' + trDugme() + '<span class="sure" id="o-sure">' + sureYaz(st.sure - gecen()) + '</span><button class="dugme kucuk koyu" id="o-bitir">Bitir</button></div></div><div class="oturum">';
    if (y.sabitler) h += '<div class="kart sabitler">' + B(y.sabitler) + '</div>';
    y.problemler.forEach(function (p, i) { h += problemHTML(p, i, false); });
    h += '<p class="alt" style="text-align:center">Bitirdiğinde model çözümler açılır.</p><div class="satir" style="justify-content:center"><button class="dugme ana" id="o-bitir2">Bitir ve puanla</button></div></div>';
    KOKEL.innerHTML = h; molCiz(KOKEL); window.scrollTo(0, 0);
    function temizle() { clearInterval(ZAMANLAYICI); ZAMANLAYICI = null; document.removeEventListener('visibilitychange', gor); TEMIZLE = null; }
    function gor() { if (document.hidden) durdur(); else basla = Date.now(); }
    function bitir(sureBitti) {
      durdur(); temizle(); st.bitti = true; st.bitis = Date.now(); kaydet();
      if (sureBitti) modal('Süre doldu', 'Kalemini bırak. Şimdi model çözümlerle kendi kâğıdını puanla.', [{ ad: 'Puanlamaya geç', ana: true, f: function () { yaziliSayfa(no); } }]);
      else yaziliSayfa(no);
    }
    function tik() { var el = document.getElementById('o-sure'); if (!el) return; var k = st.sure - gecen(); el.textContent = sureYaz(k); el.classList.toggle('az', k < 600); if (k <= 0) { st.gecen = st.sure; bitir(true); } }
    function sor() { modal('Provayı bitir?', 'Bitirince süre durur ve model çözümler açılır.', [{ ad: 'Devam et' }, { ad: 'Bitir', ana: true, f: function () { bitir(false); } }]); }
    $('#o-cik', KOKEL).addEventListener('click', function () { durdur(); temizle(); location.hash = '#/yazili'; });
    $('#o-bitir', KOKEL).addEventListener('click', sor);
    $('#o-bitir2', KOKEL).addEventListener('click', sor);
    clearInterval(ZAMANLAYICI); ZAMANLAYICI = setInterval(tik, 1000); document.addEventListener('visibilitychange', gor);
    TEMIZLE = function () { durdur(); document.removeEventListener('visibilitychange', gor); };
  }
  function yaziliPuanla(y, st, no) {
    var top = yaziliToplam(y), bolumSay = y.problemler.reduce(function (a, p) { return a + p.bolumler.length; }, 0);
    function ozet() {
      var p = yaziliPuan(y, st), n = Object.keys(st.puan).length;
      return '<div class="po-sayi"><b>' + H.sayi(p, 1) + '</b><span>/ ' + top + ' puan</span></div><div class="cubuk"><i style="width:' + Math.round(100 * p / top) + '%"></i></div><div class="alt">%' + Math.round(100 * p / top) + ' · ' + n + ' / ' + bolumSay + ' bölüm puanlandı</div>';
    }
    function tablo() {
      return y.problemler.map(function (p, i) {
        var t = bolumToplam(p), a = 0; p.bolumler.forEach(function (b, j) { a += +st.puan[i + '-' + j] || 0; });
        return '<tr><td>' + (i + 1) + '. ' + esc(p.b) + '</td><td>' + H.sayi(a, 1) + ' / ' + H.sayi(t, 1) + '</td><td>%' + Math.round(100 * a / t) + '</td></tr>';
      }).join('');
    }
    var h = '<main><div class="bas"><div><div class="ust-etiket">Puanlama</div><h1>' + esc(y.ad) + '</h1><p class="alt">Geçen süre: ' + sureMetin(st.gecen || 0) + '. Her bölümde model çözüme ve ölçüte bak, kâğıdındaki çözüme göre puanını seç. Puanlar hemen kaydedilir.</p></div></div>';
    h += '<div class="kart puan-ozet" id="p-ozet">' + ozet() + '</div>';
    h += '<div class="kart tablo-kart"><div class="tablo-sar" style="border:0"><table class="tablo"><thead><tr><th>' + esc(terim('Problem', 'Problem')) + '</th><th>Puan</th><th>%</th></tr></thead><tbody id="p-tablo">' + tablo() + '</tbody></table></div></div>';
    if (y.sabitler) h += '<div class="kart sabitler">' + B(y.sabitler) + '</div>';
    y.problemler.forEach(function (p, i) { h += problemHTML(p, i, true, st); });
    h += '<div class="satir" style="margin-top:16px"><a class="dugme" href="#/yazili">' + esc(terim('yazililar', 'Yazılı provalar')) + '</a><a class="dugme" href="yazdir.html?p=' + P.id + '&y=' + no + '" target="_blank" rel="noopener">Çözümlü kitapçık (PDF)</a><button class="dugme" id="p-sifirla">Provayı sıfırla</button></div></main>';
    kabuk('yazili', h);
    $$('.puan-sec', KOKEL).forEach(function (g) {
      g.addEventListener('click', function (e) {
        var b = e.target.closest('[data-v]'); if (!b) return;
        st.puan[g.dataset.k] = +b.dataset.v; kaydet();
        $$('[data-v]', g).forEach(function (x) { x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); });
        $('#p-ozet', KOKEL).innerHTML = ozet(); $('#p-tablo', KOKEL).innerHTML = tablo();
      });
    });
    $('#p-sifirla', KOKEL).addEventListener('click', function () {
      modal('Prova sıfırlansın mı?', 'Süre ve puanların silinir; provayı baştan çözebilirsin.', [{ ad: 'Vazgeç' }, { ad: 'Sıfırla', ana: true, f: function () { delete depo.yazili[P.id + '-' + no]; kaydet(); yaziliSayfa(no); } }]);
    });
  }

  /* ---------- Program (haftalık, görev listeli) ---------- */
  function isoGun(t) { var d = new Date(t); return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2); }
  function gorevMetin(g) {
    var t = g[0], r = g[1], k;
    if (t === 'konu') { k = D.konu[r]; return k ? '<a href="#/konu/' + r + '">' + esc(k.ad) + '</a> — özet, formüller, çözümlü örnekler, kartlar' : ''; }
    if (t === 'test') { k = D.konu[r]; return k ? '<a href="#/konu/' + r + '">' + esc(k.ad) + '</a> — konu testi ve sınırsız pratik' : ''; }
    if (t === 'prova') { var d = (D.deneme[P.id] || [])[r - 1]; return d ? '<a href="#/deneme/' + r + '">' + esc(d.ad || r + '. ' + terim('deneme', 'deneme')) + '</a> — ' + (d.sure || P.sinav.sure) + ' dk, süre tutarak' : ''; }
    if (t === 'yazili') { var y = (D.yazili[P.id] || [])[r - 1]; return y ? '<a href="#/yazili/' + r + '">' + esc(y.ad) + '</a> — ' + y.sure + ' dk, sonra model çözümle puanla' : ''; }
    if (t === 'arsiv') return '<a href="#/arsiv">Arşiv</a> — ' + B(r);
    if (t === 'kart') return '<a href="#/kartlar">Akıllı tekrar</a> — bekleyen kartları bitir';
    if (t === 'yanlis') return '<a href="#/sorular">Soru çöz</a> — yanlışlarını ve işaretlediklerini yeniden çöz';
    return B(r);
  }
  function programSayfa() {
    var pr = P.program; if (!pr) return anaSayfa();
    var kayit = depo.program[P.id] || (depo.program[P.id] = { t: {} });
    if (!kayit.t) kayit.t = {};
    var buHafta = -1;
    if (kayit.bas) { var b0 = new Date(kayit.bas + 'T00:00:00'), bg = new Date(); bg.setHours(0, 0, 0, 0); buHafta = Math.floor((bg - b0) / (7 * 86400000)); }
    var h = '<main><div class="bas"><div><h1>' + esc(pr.baslik) + '</h1><p class="alt">' + B(pr.giris || '') + '</p></div></div>';
    if (!kayit.bas) h += '<div class="kart"><p style="margin-top:0">Program ' + pr.haftalar.length + ' hafta sürer. Başlattığın gün 1. haftanın ilk günü olur; işaretlediklerin kaydedilir.</p><button class="dugme ana" id="pr-basla">Programı bugün başlat</button></div>';
    else h += '<div class="kart satir"><b>' + (buHafta >= pr.haftalar.length ? 'Program tamamlandı' : (Math.max(0, buHafta) + 1) + '. haftadasın') + '</b><span class="alt">Başlangıç: ' + tarihYaz(kayit.bas) + '</span><span class="bosluk"></span><button class="dugme kucuk" id="pr-yeniden">Bugünden yeniden başlat</button></div>';
    pr.haftalar.forEach(function (w, i) {
      var gorevler = w.g.map(function (g, j) { return [i + '-' + j, gorevMetin(g)]; }).filter(function (g) { return g[1]; });
      var yapilan = gorevler.filter(function (g) { return kayit.t[g[0]]; }).length;
      h += '<div class="hafta-plan' + (i === buHafta ? ' bu' : '') + '" data-h="' + i + '"><h3>' + esc(w.b) + (i === buHafta ? ' <span class="rozet vurgu">Bu hafta</span>' : '') + ' <span class="rozet' + (yapilan === gorevler.length ? ' yesil' : '') + '" data-sayac>' + yapilan + '/' + gorevler.length + ' yapıldı</span></h3>' + (w.m ? '<p class="alt" style="margin:0 0 8px">' + B(w.m) + '</p>' : '') +
        gorevler.map(function (g) { return '<label><input type="checkbox" data-g="' + g[0] + '"' + (kayit.t[g[0]] ? ' checked' : '') + '><span>' + g[1] + '</span></label>'; }).join('') + '</div>';
    });
    h += '</main>';
    kabuk('program', h);
    $$('[data-g]', KOKEL).forEach(function (c) {
      c.addEventListener('change', function () {
        if (c.checked) kayit.t[c.dataset.g] = 1; else delete kayit.t[c.dataset.g]; kaydet();
        var kutu = c.closest('.hafta-plan'), hepsi = $$('[data-g]', kutu), yap = hepsi.filter(function (x) { return x.checked; }).length, s = $('[data-sayac]', kutu);
        s.textContent = yap + '/' + hepsi.length + ' yapıldı'; s.classList.toggle('yesil', yap === hepsi.length);
      });
    });
    var e;
    if ((e = $('#pr-basla', KOKEL))) e.addEventListener('click', function () { kayit.bas = isoGun(Date.now()); kaydet(); programSayfa(); });
    if ((e = $('#pr-yeniden', KOKEL))) e.addEventListener('click', function () { modal('Program bugünden başlasın mı?', 'İşaretlediğin görevler korunur; yalnızca hafta takvimi bugüne kayar.', [{ ad: 'Vazgeç' }, { ad: 'Bugünden başlat', ana: true, f: function () { kayit.bas = isoGun(Date.now()); kaydet(); programSayfa(); } }]); });
  }

  /* ---------- Arşiv: resmî kâğıtla süreli çalışma ---------- */
  function arsivOge(k) { var ij = String(k).split('-'), g = P.arsiv && P.arsiv.gruplar[+ij[0]]; return g ? g.ogeler[+ij[1]] : null; }
  function arsivSayfa() {
    var a = P.arsiv; if (!a) return anaSayfa();
    var kayit = depo.arsiv[P.id] || (depo.arsiv[P.id] = {});
    var h = '<main><div class="bas"><div><h1>' + esc(a.baslik || 'Arşiv') + '</h1><p class="alt">' + B(a.giris || '') + '</p></div></div>';
    a.gruplar.forEach(function (g, i) {
      h += '<h2>' + esc(g.b) + '</h2>' + (g.m ? '<p class="alt" style="margin-top:-4px">' + B(g.m) + '</p>' : '') + '<div class="izgara">';
      g.ogeler.forEach(function (o, j) {
        var k = i + '-' + j, st = kayit[k];
        var dur = st && st.bitti ? (st.net != null ? '<span class="rozet yesil">Net ' + H.sayi(st.net, 2) + '</span>' : st.tavan ? '<span class="rozet yesil">' + H.sayi(st.toplam, 1) + ' / ' + H.sayi(st.tavan, 1) + '</span>' : '<span class="rozet sari">Puanlanacak</span>') : st ? '<span class="rozet sari">Devam ediyor</span>' : '';
        h += '<div class="kart deneme-kart"><div class="db"><h3>' + esc(o.ad) + '</h3>' + dur + '</div>' + (o.not ? '<p class="alt" style="margin:0">' + B(o.not) + '</p>' : '') + '<div class="satir">' +
          (o.url ? '<a class="dugme kucuk" href="' + o.url + '" target="_blank" rel="noopener">Belgeyi aç</a>' : '') + (o.cozum ? '<a class="dugme kucuk" href="' + o.cozum + '" target="_blank" rel="noopener">Çözümler</a>' : '') +
          (o.optik ? '<a class="dugme ana kucuk" href="#/arsiv/o/' + k + '">Süreli çöz · optik form</a>' : '') + (o.yazili ? '<a class="dugme ana kucuk" href="#/arsiv/y/' + k + '">Süreli çöz · puanla</a>' : '') + '</div></div>';
      });
      h += '</div>';
    });
    if (a.not) h += '<div class="kaynak-not">' + B(a.not) + '</div>';
    h += '</main>';
    kabuk('arsiv', h);
  }
  function sureliBaslat(o, k, tur) {
    var kayit = depo.arsiv[P.id] || (depo.arsiv[P.id] = {});
    var ay = tur === 'o' ? o.optik : o.yazili;
    var h = '<main><div class="bas"><div><div class="ust-etiket">Arşiv</div><h1>' + esc(o.ad) + '</h1></div></div><div class="kart"><ul class="maddeler">' +
      (tur === 'o' ? '<li>Belgeyi yeni sekmede ya da kâğıtta aç; cevaplarını buradaki optik forma işaretle.</li><li>' + ay.soru + ' soru, ' + ay.sure + ' dakika. Bitirince belgedeki cevap anahtarını yazarsın; net' + (ay.ceza ? ' (' + esc(ay.cezaMetin || '4 yanlış 1 doğruyu götürür') + ')' : '') + ' hesaplanır.</li>'
        : '<li>Belgeyi yeni sekmede ya da kâğıtta aç; çözümlerini kâğıda yaz.</li><li>Süre ' + ay.sure + ' dakika. Bitirince resmî çözümler ve puan dağılımıyla her problemi puanlar, toplamını görürsün.</li>') +
      '<li>Sayfadan çıkarsan süre durur.</li></ul>' +
      '<div class="satir" style="margin-top:10px">' + (tur === 'o' ? '<label class="alt">Soru sayısı <input class="girdi kisa" id="s-soru" inputmode="numeric" value="' + ay.soru + '"></label>' : '<label class="alt">Problem sayısı <input class="girdi kisa" id="s-soru" inputmode="numeric" value="' + (ay.problem || 9) + '"></label>') + '<label class="alt">Süre (dk) <input class="girdi kisa" id="s-sure" inputmode="numeric" value="' + ay.sure + '"></label></div>' +
      '<div class="satir" style="margin-top:12px">' + (o.url ? '<a class="dugme" href="' + o.url + '" target="_blank" rel="noopener">Belgeyi aç</a>' : '') + '<button class="dugme ana" id="s-basla">Süreyi başlat</button></div></div></main>';
    kabuk('arsiv', h);
    $('#s-basla', KOKEL).addEventListener('click', function () {
      var n = Math.max(1, Math.min(120, parseInt($('#s-soru', KOKEL).value, 10) || (tur === 'o' ? ay.soru : ay.problem || 9)));
      var dk = Math.max(1, Math.min(600, parseInt($('#s-sure', KOKEL).value, 10) || ay.sure));
      kayit[k] = tur === 'o' ? { cevap: {}, gecen: 0, sure: dk * 60, soru: n, bitti: false } : { gecen: 0, sure: dk * 60, problem: n, bitti: false, p: [] };
      kaydet(); yonlendir();
    });
  }
  function sureliEkran(baslik, st, govde, bitince) {
    var basla = Date.now(), gecenBas = st.gecen || 0;
    function gecen() { return gecenBas + (Date.now() - basla) / 1000; }
    function durdur() { st.gecen = gecen(); gecenBas = st.gecen; basla = Date.now(); kaydet(); }
    KOKEL.innerHTML = '<div class="oturum-ust"><div class="ic"><button class="dugme kucuk" id="o-cik">Çık</button><b class="oturum-baslik">' + esc(baslik) + '</b><span class="sure" id="o-sure">' + sureYaz(st.sure - gecen()) + '</span><button class="dugme kucuk koyu" id="o-bitir">Bitir</button></div></div><div class="oturum">' + govde + '</div>';
    window.scrollTo(0, 0);
    function temizle() { clearInterval(ZAMANLAYICI); ZAMANLAYICI = null; document.removeEventListener('visibilitychange', gor); TEMIZLE = null; }
    function gor() { if (document.hidden) durdur(); else basla = Date.now(); }
    function bitir(sureBitti) {
      durdur(); temizle(); st.bitti = true; kaydet();
      if (sureBitti) modal('Süre doldu', 'Süre bitti. Şimdi değerlendirme.', [{ ad: 'Devam', ana: true, f: bitince }]); else bitince();
    }
    function tik() { var el = document.getElementById('o-sure'); if (!el) return; var k = st.sure - gecen(); el.textContent = sureYaz(k); el.classList.toggle('az', k < 300); if (k <= 0) { st.gecen = st.sure; bitir(true); } }
    $('#o-cik', KOKEL).addEventListener('click', function () { durdur(); temizle(); location.hash = '#/arsiv'; });
    $('#o-bitir', KOKEL).addEventListener('click', function () { modal('Bitirmek istiyor musun?', 'Süre durur ve değerlendirmeye geçersin.', [{ ad: 'Devam et' }, { ad: 'Bitir', ana: true, f: function () { bitir(false); } }]); });
    clearInterval(ZAMANLAYICI); ZAMANLAYICI = setInterval(tik, 1000); document.addEventListener('visibilitychange', gor);
    TEMIZLE = function () { durdur(); document.removeEventListener('visibilitychange', gor); };
  }
  function arsivOptik(k) {
    var o = arsivOge(k); if (!o || !o.optik) { location.hash = '#/arsiv'; return; }
    var kayit = depo.arsiv[P.id] || (depo.arsiv[P.id] = {}), st = kayit[k];
    if (!st) return sureliBaslat(o, k, 'o');
    if (st.bitti) return arsivOptikSonuc(o, st);
    var n = st.soru || o.optik.soru, g = '<div class="kart"><p class="alt" style="margin-top:0">Seçtiğin şıkka yeniden dokunursan işaret kalkar.</p><div class="optik-dijital">';
    for (var i = 0; i < n; i++) g += '<div class="od-satir"><b>' + (i + 1) + '</b>' + HARF.slice(0, P.secenek || 5).map(function (x, c) { return '<button class="od' + (st.cevap[i] === c ? ' secili' : '') + '" data-i="' + i + '" data-c="' + c + '" aria-label="' + (i + 1) + '. soru ' + x + '">' + x + '</button>'; }).join('') + '</div>';
    g += '</div></div>';
    sureliEkran(o.ad, st, g, function () { arsivOptikSonuc(o, st); });
    $$('.od', KOKEL).forEach(function (b) {
      b.addEventListener('click', function () {
        var i = +b.dataset.i, c = +b.dataset.c;
        if (st.cevap[i] === c) delete st.cevap[i]; else st.cevap[i] = c;
        kaydet();
        $$('.od[data-i="' + i + '"]', KOKEL).forEach(function (x) { x.classList.toggle('secili', st.cevap[i] === +x.dataset.c); });
      });
    });
  }
  function arsivOptikSonuc(o, st) {
    var n = st.soru || o.optik.soru, ceza = o.optik.ceza || 0;
    var h = '<main><div class="bas"><div><div class="ust-etiket">Arşiv · değerlendirme</div><h1>' + esc(o.ad) + '</h1><p class="alt">Geçen süre: ' + sureMetin(st.gecen || 0) + ' · işaretlediğin ' + Object.keys(st.cevap).length + ' / ' + n + '</p></div></div>';
    h += '<div class="kart"><h3 style="margin-top:0">Cevap anahtarını yaz</h3><p class="alt">Belgedeki cevap anahtarından (senin kitapçık türünün) harfleri sırayla yaz: ' + n + ' harf. İptal edilen soru için * yaz.</p>' +
      '<input class="girdi" id="a-anahtar" maxlength="' + n + '" autocomplete="off" autocapitalize="characters" spellcheck="false" value="' + esc(st.anahtar || '') + '" placeholder="ör. BEDCA…"><div class="alt" id="a-durum" style="margin-top:6px"></div></div><div id="a-sonuc"></div>' +
      '<div class="satir" style="margin-top:14px">' + (o.cozum ? '<a class="dugme" href="' + o.cozum + '" target="_blank" rel="noopener">Resmî çözümler</a>' : '') + '<a class="dugme" href="#/arsiv">Arşiv</a><button class="dugme" id="a-sifirla">Sıfırla</button></div></main>';
    kabuk('arsiv', h);
    var inp = $('#a-anahtar', KOKEL);
    function hesapla() {
      var a = (inp.value || '').toUpperCase().replace(/[^A-E*]/g, '').slice(0, n);
      if (inp.value !== a) inp.value = a;
      st.anahtar = a;
      $('#a-durum', KOKEL).textContent = a.length + ' / ' + n + ' harf';
      if (a.length < n) { st.net = null; $('#a-sonuc', KOKEL).innerHTML = ''; kaydet(); return; }
      var d = 0, y = 0, b = 0, ip = 0, hucre = '';
      for (var i = 0; i < n; i++) {
        var key = a[i], c = st.cevap[i], dur;
        if (key === '*') { ip++; dur = 'iptal'; } else if (c == null) { b++; dur = 'b'; } else if (HARF[c] === key) { d++; dur = 'd'; } else { y++; dur = 'y'; }
        hucre += '<div class="oc ' + dur + '"><b>' + (i + 1) + '</b>' + (c != null ? HARF[c] : '–') + (dur === 'y' ? '<small>' + key + '</small>' : '') + '</div>';
      }
      st.net = d - y * ceza; st.d = d; st.y = y; st.b = b; kaydet();
      $('#a-sonuc', KOKEL).innerHTML = '<div class="olgular" style="margin-top:14px"><div class="olgu"><b>' + H.sayi(st.net, 2) + '</b><span>' + esc(terim('net', 'net')) + '</span></div><div class="olgu"><b style="color:var(--yesil)">' + d + '</b><span>doğru</span></div><div class="olgu"><b style="color:var(--kirmizi)">' + y + '</b><span>yanlış</span></div><div class="olgu"><b>' + b + '</b><span>boş</span></div>' + (ip ? '<div class="olgu"><b>' + ip + '</b><span>iptal</span></div>' : '') + '</div><div class="kart" style="margin-top:12px"><div class="optik-sonuc">' + hucre + '</div><p class="alt" style="margin-bottom:0">Yeşil doğru, kırmızı yanlış (küçük harf doğru cevap), gri boş.</p></div>';
    }
    inp.addEventListener('input', hesapla); hesapla();
    $('#a-sifirla', KOKEL).addEventListener('click', function () { modal('Sıfırlansın mı?', 'İşaretlerin ve süre silinir.', [{ ad: 'Vazgeç' }, { ad: 'Sıfırla', ana: true, f: function () { var kk = location.hash.split('/').pop(); delete depo.arsiv[P.id][kk]; kaydet(); yonlendir(); } }]); });
  }
  function arsivYazili(k) {
    var o = arsivOge(k); if (!o || !o.yazili) { location.hash = '#/arsiv'; return; }
    var kayit = depo.arsiv[P.id] || (depo.arsiv[P.id] = {}), st = kayit[k];
    if (!st) return sureliBaslat(o, k, 'y');
    if (!st.bitti) {
      sureliEkran(o.ad, st, '<div class="kart"><p style="margin-top:0">Belgedeki problemleri kâğıda çöz. Süre bitince ya da <b>Bitir</b>e dokununca puanlamaya geçersin.</p>' + (o.url ? '<a class="dugme" href="' + o.url + '" target="_blank" rel="noopener">Belgeyi aç</a>' : '') + '</div>', function () { yonlendir(); });
      return;
    }
    var n = st.problem || o.yazili.problem || 9;
    if (!st.p || st.p.length !== n) { st.p = []; for (var i = 0; i < n; i++) st.p.push({ a: '', t: '' }); }
    var h = '<main><div class="bas"><div><div class="ust-etiket">Arşiv · puanlama</div><h1>' + esc(o.ad) + '</h1><p class="alt">Geçen süre: ' + sureMetin(st.gecen || 0) + '. Resmî çözümlerdeki puan dağılımıyla her problemde aldığın ve en yüksek puanı yaz.</p></div></div>';
    h += '<div class="kart puan-ozet" id="ay-ozet"></div><div class="kart"><div class="tablo-sar" style="border:0"><table class="tablo"><thead><tr><th>Problem</th><th>Aldığın</th><th>Tam puan</th></tr></thead><tbody>' +
      st.p.map(function (x, i) { return '<tr><td>' + (i + 1) + '</td><td><input class="girdi kisa" inputmode="decimal" data-i="' + i + '" data-a="a" value="' + esc(x.a) + '"></td><td><input class="girdi kisa" inputmode="decimal" data-i="' + i + '" data-a="t" value="' + esc(x.t) + '"></td></tr>'; }).join('') + '</tbody></table></div></div>' +
      '<div class="satir" style="margin-top:14px">' + (o.cozum ? '<a class="dugme" href="' + o.cozum + '" target="_blank" rel="noopener">Resmî çözümler</a>' : '') + '<a class="dugme" href="#/arsiv">Arşiv</a><button class="dugme" id="a-sifirla">Sıfırla</button></div></main>';
    kabuk('arsiv', h);
    function sayi(v) { v = String(v || '').replace(',', '.'); return isFinite(+v) ? +v : 0; }
    function ozet() {
      var t = 0, m = 0; st.p.forEach(function (x) { t += sayi(x.a); m += sayi(x.t); });
      st.toplam = t; st.tavan = m; kaydet();
      $('#ay-ozet', KOKEL).innerHTML = '<div class="po-sayi"><b>' + H.sayi(t, 1) + '</b><span>/ ' + H.sayi(m, 1) + ' puan</span></div>' + (m ? '<div class="cubuk"><i style="width:' + Math.min(100, Math.round(100 * t / m)) + '%"></i></div><div class="alt">%' + Math.round(100 * t / m) + '</div>' : '<div class="alt">Puanları yazdıkça toplam güncellenir.</div>');
    }
    $$('input[data-i]', KOKEL).forEach(function (inp) { inp.addEventListener('input', function () { st.p[+inp.dataset.i][inp.dataset.a] = inp.value; ozet(); }); });
    ozet();
    $('#a-sifirla', KOKEL).addEventListener('click', function () { modal('Sıfırlansın mı?', 'Süre ve puanlar silinir.', [{ ad: 'Vazgeç' }, { ad: 'Sıfırla', ana: true, f: function () { delete depo.arsiv[P.id][k]; kaydet(); yonlendir(); } }]); });
  }

  /* ---------- Terim sözlüğü (TR–EN) ---------- */
  function sozlukSayfa() {
    var l = (P.sozluk || []).slice().sort(function (a, b) { return a[0].localeCompare(b[0], 'tr'); });
    if (!l.length) return anaSayfa();
    var ayar = depo.ayar.sozluk || (depo.ayar.sozluk = {});
    var h = '<main><div class="bas"><div><h1>' + esc(terim('sozluk', 'Terimler (TR–EN)')) + '</h1><p class="alt">' + l.length + ' terim. Ders kitapları ve makaleler çoğunlukla İngilizce: terimleri iki dilde tanı. Ara ya da kartlarla çalış.</p></div></div>';
    h += '<div class="kart"><input class="girdi sozluk-ara" id="sz-ara" placeholder="Türkçe ya da İngilizce ara…" autocomplete="off" spellcheck="false"><div class="satir" style="margin-top:10px"><button class="dugme ana" id="sz-kart">Kartlarla çalış</button><label class="alt"><input type="checkbox" id="sz-en"' + (ayar.en ? ' checked' : '') + '> Önce İngilizce göster</label></div></div>';
    h += '<div class="kart sozluk-liste" id="sz-liste" style="margin-top:12px"></div></main>';
    kabuk('sozluk', h);
    function ciz(q) {
      q = (q || '').toLocaleLowerCase('tr');
      var s = l.filter(function (t) { return !q || (t[0] + ' ' + t[1] + ' ' + (t[2] || '')).toLocaleLowerCase('tr').indexOf(q) >= 0; });
      $('#sz-liste', KOKEL).innerHTML = s.length ? s.map(function (t) { return '<div class="sz"><b>' + esc(t[0]) + '</b><span class="sz-en">' + esc(t[1]) + '</span>' + (t[2] ? '<span class="alt">' + B(t[2]) + '</span>' : '') + '</div>'; }).join('') : '<p class="alt" style="margin:0">Eşleşen terim yok.</p>';
    }
    ciz('');
    $('#sz-ara', KOKEL).addEventListener('input', function (e) { ciz(e.target.value); });
    $('#sz-en', KOKEL).addEventListener('change', function (e) { ayar.en = e.target.checked; kaydet(); });
    $('#sz-kart', KOKEL).addEventListener('click', function () { sozlukKart(l, ayar); });
  }
  function sozlukKart(l, ayar) {
    var sira = l.map(function (x, i) { return i; }), i = 0, acik = false, r = R(Date.now() % 100003);
    sira = r.karistir(sira);
    function ciz() {
      var t = l[sira[i]], on = ayar.en ? t[1] : t[0], arka = ayar.en ? t[0] : t[1];
      var h = '<main><div class="bas"><div><div class="ust-etiket">Terim kartları</div><h1>' + (i + 1) + ' / ' + l.length + '</h1></div></div>' +
        '<button class="kart-cevir' + (acik ? ' acik' : '') + '" id="sk-cevir"><div class="kc-on">' + esc(on) + '</div>' + (acik ? '<div class="kc-arka"><b>' + esc(arka) + '</b>' + (t[2] ? '<span>' + B(t[2]) + '</span>' : '') + '</div>' : '<div class="alt">Çevirmek için dokun</div>') + '</button>' +
        '<div class="satir" style="margin-top:12px;justify-content:center"><button class="dugme" id="sk-onceki"' + (i === 0 ? ' disabled' : '') + '>‹ Önceki</button><button class="dugme ana" id="sk-sonraki">' + (i < l.length - 1 ? 'Sonraki ›' : 'Bitir') + '</button></div>' +
        '<p style="text-align:center;margin-top:16px"><a class="dugme kucuk" href="#/sozluk">Listeye dön</a></p></main>';
      kabuk('sozluk', h);
      $('#sk-cevir', KOKEL).addEventListener('click', function () { acik = !acik; ciz(); });
      $('#sk-onceki', KOKEL).addEventListener('click', function () { if (i > 0) { i--; acik = false; ciz(); } });
      $('#sk-sonraki', KOKEL).addEventListener('click', function () { if (i < l.length - 1) { i++; acik = false; ciz(); } else location.hash = '#/sozluk'; });
    }
    ciz();
  }
  /* Konuların ve soruların alanını yüklenen pakete göre eşle (aynı konu farklı paketlerde farklı derslerde olabilir). */
  function alanEsle(p) {
    var gorulen = {};
    p.alanlar.forEach(function (a) {
      a.konular.forEach(function (id) {
        var k = D.konu[id]; if (!k || gorulen[id]) return; gorulen[id] = 1;
        k.alan = a.id; (k.sorular || []).forEach(function (s) { s.alan = a.id; });
      });
    });
  }
  H.alanEsle = alanEsle;

  /* ---------- Yönlendirici ---------- */
  function yonlendir() {
    clearInterval(ZAMANLAYICI); ZAMANLAYICI = null;
    if (TEMIZLE) { try { TEMIZLE(); } catch (e) { } TEMIZLE = null; }
    $$('.cekmece,.modal').forEach(function (x) { x.remove(); });
    var h = location.hash.replace(/^#\/?/, '');
    if (h.indexOf('k-') === 0) return;
    var p = h.split('/');
    switch (p[0]) {
      case '': return anaSayfa();
      case 'dersler': return dersler();
      case 'konu': return konuSayfa(p[1]);
      case 'kartlar': return kartlarSayfa(p[1]);
      case 'sorular': return sorularSayfa();
      case 'coz': return oturumSayfa();
      case 'denemeler': return denemelerSayfa();
      case 'deneme': return denemeSayfa(+p[1], p[2] === 'sonuc');
      case 'gelisim': return gelisimSayfa();
      case 'plan': return planSayfa();
      case 'analiz': return analizSayfa();
      case 'yazili': return p[1] ? yaziliSayfa(+p[1]) : yaziliListe();
      case 'program': return programSayfa();
      case 'sozluk': return sozlukSayfa();
      case 'arsiv': return p[1] === 'o' ? arsivOptik(p[2]) : p[1] === 'y' ? arsivYazili(p[2]) : arsivSayfa();
      default: return anaSayfa();
    }
  }

  H.baslat = function (kok) {
    KOKEL = kok;
    var pid = paketId();
    KOKEL.innerHTML = '<main><p class="alt">Yükleniyor…</p></main>';
    dosyaYukle('veri/paket-' + pid + '.js').then(function () {
      P = D.paket[pid];
      if (P) { document.documentElement.lang = P.dil || 'tr'; document.documentElement.classList.toggle('tr-acik', !!(P.trYardim && depo.ayar.tr)); }
      if (!P) throw new Error('paket yok');
      document.documentElement.setAttribute('data-paket', pid);
      document.title = P.ad + ' · Hazırlık';
      return Promise.all((P.dosyalar || []).map(dosyaYukle));
    }).then(function () {
      alanEsle(P);
      window.addEventListener('hashchange', yonlendir);
      yonlendir();
    }).catch(function (e) {
      KOKEL.innerHTML = '<main><div class="kart"><h3>Bölüm yüklenemedi</h3><p class="alt">' + esc(e.message) + '</p><a class="dugme" href="index.html">Hazırlık Merkezi</a></div></main>';
    });
  };

  // Yazdırma sayfası ve merkez için dışa açılanlar
  H.yardim = { esc: esc, sureYaz: sureYaz, gunKaldi: gunKaldi, tarihYaz: tarihYaz, paketKonulari: paketKonulari, alanBul: alanBul, konuIlerleme: konuIlerleme, HARF: HARF, secenekHTML: secenekHTML, cozumHTML: cozumHTML, refAnahtar: refAnahtar };
})();
