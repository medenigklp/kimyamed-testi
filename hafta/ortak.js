/* kimyamed · Haftalık Dersler — ortak işlevler (takvim, plan, modüllerden içerik çıkarma) */
(function () {
  'use strict';
  var H = window.HAFTA = window.HAFTA || {};
  var VERI = window.HAFTA_VERI || { plan: {}, cikti: {}, sim: {}, etkinlik: {} };
  H.veri = VERI;

  // ---------------------------------------------------------------- takvim
  var AYLAR = ['Ocak', 'Şubat', 'Mart', 'Nisan', 'Mayıs', 'Haziran', 'Temmuz', 'Ağustos', 'Eylül', 'Ekim', 'Kasım', 'Aralık'];
  var GUNLER = ['Pazar', 'Pazartesi', 'Salı', 'Çarşamba', 'Perşembe', 'Cuma', 'Cumartesi'];
  // MEB 2026-2027 çalışma takvimi: ders yılı 14 Eylül 2026 – 25 Haziran 2027
  var TATIL = {
    '2026-11-16': '1. dönem ara tatili',
    '2027-01-25': 'Yarıyıl tatili',
    '2027-02-01': 'Yarıyıl tatili',
    '2027-03-08': '2. dönem ara tatili · Ramazan Bayramı'
  };
  // MEB çerçeve planında numaralı özel haftalar (ara tatiller numarasız)
  var OZEL_HAFTA = { '2027-01-18': ['otp', 'Okul temelli planlama'], '2027-06-14': ['otp', 'Okul temelli planlama'], '2027-06-21': ['sosyal', 'Sosyal etkinlik'] };
  var OZEL = {
    '2026-10-28': '28 Ekim öğleden sonra tatil',
    '2026-10-29': '29 Ekim Cumhuriyet Bayramı',
    '2027-01-01': '1 Ocak Yılbaşı',
    '2027-04-23': '23 Nisan Ulusal Egemenlik ve Çocuk Bayramı',
    '2027-05-17': 'Kurban Bayramı',
    '2027-05-18': 'Kurban Bayramı',
    '2027-05-19': 'Kurban Bayramı · 19 Mayıs'
  };
  H.YIL = '2026-2027';

  function ymd(d) {
    return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  }
  function aralik(a, b) {
    if (a.getMonth() === b.getMonth()) return a.getDate() + '–' + b.getDate() + ' ' + AYLAR[a.getMonth()];
    return a.getDate() + ' ' + AYLAR[a.getMonth()] + ' – ' + b.getDate() + ' ' + AYLAR[b.getMonth()];
  }
  H.tarihUzun = function (d) { return d.getDate() + ' ' + AYLAR[d.getMonth()] + ' ' + d.getFullYear() + ' ' + GUNLER[d.getDay()]; };

  H.haftalar = (function () {
    var liste = [], d = new Date(2026, 8, 14), bitis = new Date(2027, 5, 25), no = 0, yariyil = new Date(2027, 0, 25);
    while (d <= bitis) {
      var bas = new Date(d), son = new Date(d);
      son.setDate(son.getDate() + 4);
      var anahtar = ymd(bas);
      var hf = { bas: anahtar, son: ymd(son), metin: aralik(bas, son), donem: bas < yariyil ? 1 : 2, _bas: bas, _son: son };
      if (TATIL[anahtar]) { hf.tur = 'tatil'; hf.ad = TATIL[anahtar]; }
      else if (OZEL_HAFTA[anahtar]) { hf.tur = OZEL_HAFTA[anahtar][0]; hf.ad = OZEL_HAFTA[anahtar][1]; hf.no = ++no; }
      else { hf.tur = 'ders'; hf.no = ++no; }
      var oz = [];
      for (var i = 0; i < 5; i++) {
        var g = new Date(bas); g.setDate(g.getDate() + i);
        if (OZEL[ymd(g)] && oz.indexOf(OZEL[ymd(g)]) < 0) oz.push(OZEL[ymd(g)]);
      }
      if (oz.length) hf.ozel = oz;
      liste.push(hf);
      d.setDate(d.getDate() + 7);
    }
    return liste;
  })();

  H.haftaNo = function (no) {
    for (var i = 0; i < H.haftalar.length; i++) if (H.haftalar[i].no === no) return H.haftalar[i];
    return null;
  };

  // Bugünün haftası; cumartesi ve pazar günleri gelecek haftayı gösterir
  H.buHafta = function (bugun) {
    bugun = bugun || new Date();
    var t = new Date(bugun.getFullYear(), bugun.getMonth(), bugun.getDate());
    var gun = t.getDay();
    if (gun === 6) t.setDate(t.getDate() + 2);
    if (gun === 0) t.setDate(t.getDate() + 1);
    var L = H.haftalar;
    if (t < L[0]._bas) return { hafta: L[0], durum: 'once' };
    for (var i = 0; i < L.length; i++) {
      var son = new Date(L[i]._son); son.setDate(son.getDate() + 2);
      if (t >= L[i]._bas && t <= son) return { hafta: L[i], durum: 'icinde' };
    }
    return { hafta: L[L.length - 1], durum: 'sonra' };
  };
  // Tatil ya da planlama haftasındaysak sıradaki ders haftası
  H.siradakiDersHaftasi = function (hf, sinif) {
    var i = H.haftalar.indexOf(hf);
    for (; i < H.haftalar.length; i++) {
      var h = H.haftalar[i];
      if (sinif ? (h.no && H.haftaPlan(sinif, h.no)) : h.tur === 'ders') return h;
    }
    return null;
  };

  // ---------------------------------------------------------------- plan
  H.sinifPlan = function (s) { return (VERI.plan || {})[s] || null; };
  H.haftaPlan = function (s, no) {
    var p = H.sinifPlan(s);
    return p && p.haftalar ? p.haftalar[String(no)] || null : null;
  };
  H.ciktiMetni = function (kod) { return (VERI.cikti || {})[kod] || ''; };

  // ---------------------------------------------------------------- tercihler
  function al(k, v) { try { var x = localStorage.getItem('kimyamed_hafta_' + k); return x == null ? v : x; } catch (e) { return v; } }
  function yaz(k, v) { try { localStorage.setItem('kimyamed_hafta_' + k, v); } catch (e) {} }
  H.tercih = { al: al, yaz: yaz };
  H.parametre = function (ad) { return new URLSearchParams(location.search).get(ad); };

  // ---------------------------------------------------------------- yardımcılar
  H.el = function (etiket, ozellik, icerik) {
    var e = document.createElement(etiket);
    if (ozellik) for (var k in ozellik) {
      if (k === 'class') e.className = ozellik[k];
      else if (k === 'html') e.innerHTML = ozellik[k];
      else if (k.slice(0, 2) === 'on') e.addEventListener(k.slice(2), ozellik[k]);
      else if (ozellik[k] !== null && ozellik[k] !== undefined) e.setAttribute(k, ozellik[k]);
    }
    if (icerik != null) (Array.isArray(icerik) ? icerik : [icerik]).forEach(function (c) {
      if (c == null) return;
      e.appendChild(typeof c === 'string' ? document.createTextNode(c) : c);
    });
    return e;
  };
  H.kacis = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  H.karistir = function (a) {
    a = a.slice();
    for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; }
    return a;
  };

  // Ders planı: süre dağılımı (haftalık ders saatine göre)
  H.dersPlani = function (saat) {
    if (saat <= 1) return { toplam: '1 × 40 dk', bloklar: [{ ad: '1 ders saati', satir: [
      ['Giriş', 5, 'Önceki dersle bağ kurulur.'], ['Konu ve etkinlik', 20, 'Kurallar ve kısa etkinlik.'],
      ['Örnek soru', 10, 'Bir soru tahtada birlikte çözülür.'], ['Kapanış', 5, 'Çıkış sorusu.']] }] };
    var blok = [
      ['Giriş ve merak sorusu', 5, 'Önceki dersle bağ kurulur, haftanın sorusu sorulur.'],
      ['Etkinlik', 15, 'Öğrenciler ikili çalışır; tahminlerini yazar.'],
      ['Konu anlatımı', 20, 'Kurallar tahtada madde madde kurulur.'],
      ['Simülasyon', 10, 'Değişkenler tek tek değiştirilir, sonuç birlikte yorumlanır.'],
      ['Örnek sorular', 20, 'Sorular tahtada birlikte çözülür.'],
      ['Kapanış ve çıkış bileti', 10, 'Tek soruyla haftanın öğrenme çıktısı yoklanır.']
    ];
    if (saat === 3) return { toplam: '3 × 40 dk', bloklar: [{ ad: '1. ve 2. ders', satir: blok }, { ad: '3. ders', satir: [
      ['Kısa tekrar', 5, 'Kurallar sorularla hatırlatılır.'], ['Konunun devamı', 15, 'Hesap yolları ve grafik okuma.'],
      ['Örnek sorular', 15, 'Kolaydan zora sıralı çözüm.'], ['Kapanış', 5, 'Haftanın özeti.']] }] };
    if (saat >= 4) return { toplam: saat + ' × 40 dk', bloklar: [{ ad: '1. ve 2. ders', satir: blok }, { ad: '3. ve 4. ders', satir: [
      ['Kısa tekrar', 5, 'Bir önceki dersin kuralları sorularla hatırlatılır.'],
      ['Konu anlatımının devamı', 25, 'Hesap yolları ve grafik okuma.'],
      ['Örnek sorular', 30, 'Kolaydan zora sıralı çözüm.'],
      ['Kendini dene', 15, 'Öğrenciler bireysel çözer, cevaplar birlikte kontrol edilir.'],
      ['Kapanış', 5, 'Haftanın özeti ve gelecek haftanın konusu.']
    ] }] };
    return { toplam: saat + ' × 40 dk', bloklar: [{ ad: saat + ' ders saati', satir: blok }] };
  };

  // ---------------------------------------------------------------- modüllerden içerik
  var KOK = (function () {
    var s = document.currentScript && document.currentScript.src;
    return s ? s.replace(/hafta\/ortak\.js.*$/, '') : '../';
  })();
  H.KOK = KOK;
  var onbellek = {};
  H.modulGetir = function (ad) {
    if (!onbellek[ad]) {
      onbellek[ad] = fetch(KOK + 'konu/' + ad + '.html').then(function (r) {
        if (!r.ok) throw new Error('Modül açılamadı: ' + ad);
        return r.text();
      }).then(function (t) { return new DOMParser().parseFromString(t, 'text/html'); });
    }
    return onbellek[ad];
  };

  var EK_KONU = /Ek konu|müfredat dışı|Kapsam notu|Çekirdek rota/i;
  function ekKonuMu(el) {
    if (!el || el.nodeType !== 1) return false;
    if (el.classList.contains('ek-not')) return true;
    var r = el.querySelectorAll('.rozet, .baslik, .ust-serit, h3, h4');
    for (var i = 0; i < r.length; i++) if (EK_KONU.test(r[i].textContent)) return true;
    if ((el.tagName === 'H3' || el.tagName === 'H4') && EK_KONU.test(el.textContent)) return true;
    return false;
  }
  H.ekKonuMu = ekKonuMu;

  // Metinde "kazanım" yerine Maarif terimi
  var KAZ = /([Kk])azanım(ları|lar|ın|ı|a|da|dan)?(?![a-zçğıöşü])/g;
  var KAZ_EK = { '': 'öğrenme çıktısı', 'lar': 'öğrenme çıktıları', 'ları': 'öğrenme çıktıları', 'ı': 'öğrenme çıktısı', 'ın': 'öğrenme çıktısının', 'a': 'öğrenme çıktısına', 'da': 'öğrenme çıktısında', 'dan': 'öğrenme çıktısından' };
  function terimDuzelt(kok) {
    var yur = document.createTreeWalker(kok, NodeFilter.SHOW_TEXT, null), n, liste = [];
    while ((n = yur.nextNode())) if (/azanım/.test(n.nodeValue)) liste.push(n);
    liste.forEach(function (t) {
      t.nodeValue = t.nodeValue.replace(KAZ, function (_, k, ek) {
        var s = KAZ_EK[ek || ''] || 'öğrenme çıktısı';
        return k === 'K' ? s.charAt(0).toUpperCase() + s.slice(1) : s;
      });
    });
  }
  function yollariDuzelt(kok) {
    kok.querySelectorAll('[src],[href]').forEach(function (e) {
      ['src', 'href'].forEach(function (a) {
        var v = e.getAttribute(a);
        if (!v || /^(https?:|data:|#|\/|mailto:|javascript:)/.test(v)) return;
        e.setAttribute(a, KOK + 'konu/' + v);
      });
    });
  }
  function hazirla(el) {
    var c = document.importNode(el, true);
    c.querySelectorAll('script, .sd-anlat, .sesli-btn, [data-sesli]').forEach(function (x) { x.remove(); });
    terimDuzelt(c);
    yollariDuzelt(c);
    return c;
  }

  function bolumBasligi(h2, no) {
    var c = h2.cloneNode(true);
    var s = c.querySelector('.no'); if (s) s.remove();
    c.querySelectorAll('.rozet').forEach(function (x) { x.remove(); });
    return c.textContent.replace(/\s+/g, ' ').trim() || ('Bölüm ' + no);
  }

  // Bir modülün bir bölümü: konu blokları, çözümlü sorular, kendin çöz maddeleri
  H.bolumAl = function (modul, no) {
    return H.modulGetir(modul).then(function (doc) {
      var h2ler = Array.prototype.slice.call(doc.querySelectorAll('h2'));
      var re = new RegExp('^\\s*Bölüm\\s+' + no + '(?!\\d)');
      var h2 = h2ler.filter(function (x) { return x.id === 'b' + no; })[0] ||
        h2ler.filter(function (x) { var s = x.querySelector('.no'); return re.test(s ? s.textContent : x.textContent); })[0];
      if (!h2) return null;
      var bolum = { modul: modul, no: no, baslik: bolumBasligi(h2, no), bloklar: [], sorular: [], kendin: [], kurallar: [], gorseller: [], formuller: [] };
      var atla = false;
      for (var n = h2.nextElementSibling; n && n.tagName !== 'H2'; n = n.nextElementSibling) {
        if (n.tagName === 'H3' || n.tagName === 'H4') atla = EK_KONU.test(n.textContent);
        if (atla || ekKonuMu(n)) continue;
        if (n.classList.contains('test')) {
          n.querySelectorAll('ol > li').forEach(function (li) {
            if (ekKonuMu(li) || EK_KONU.test((li.querySelector('.rozet') || {}).textContent || '')) return;
            bolum.kendin.push(hazirla(li));
          });
          continue;
        }
        var sorular = n.classList.contains('soru') ? [n] : Array.prototype.slice.call(n.querySelectorAll('.soru'));
        if (sorular.length) {
          sorular.forEach(function (s) { if (!ekKonuMu(s)) bolum.sorular.push(hazirla(s)); });
          continue;
        }
        if (/Çekirdek rota/i.test(n.textContent.slice(0, 80))) continue;
        var blok = hazirla(n);
        bolum.bloklar.push(blok);
        if (n.classList.contains('kural') || n.classList.contains('tuzak')) bolum.kurallar.push(blok);
        if (n.tagName === 'FIGURE' || n.querySelector('svg')) bolum.gorseller.push(blok);
        if (n.classList.contains('blokform')) bolum.formuller.push(blok);
      }
      return bolum;
    });
  };

  // Haftanın bütün kaynak bölümleri
  H.haftaIcerik = function (s, no) {
    var p = H.haftaPlan(s, no);
    if (!p || !p.kaynak) return Promise.resolve({ plan: p, bolumler: [] });
    var isler = [];
    p.kaynak.forEach(function (k) { k[1].forEach(function (b) { isler.push(H.bolumAl(k[0], b).catch(function () { return null; })); }); });
    return Promise.all(isler).then(function (b) { return { plan: p, bolumler: b.filter(Boolean) }; });
  };

  // Soru özellikleri
  H.soruSeviye = function (s) {
    var e = s.querySelector('.seviye');
    if (!e) return 'orta';
    var c = e.className;
    return /s-kolay/.test(c) ? 'kolay' : /s-zor|s-ileri/.test(c) ? 'zor' : 'orta';
  };
  H.coktanSecmeliMi = function (s) { return !!s.querySelector('.siklar, .secenek'); };
  H.etkinlikSorusuMu = function (s) {
    return /deney|veri|tablo|grafik|senaryo|gözlem|tasarla|hipotez|değişken/i.test(((s.querySelector('.govde') || s).textContent || '').slice(0, 400));
  };
  H.konuMetniVarMi = function (b) { return b.bloklar.some(function (x) { return x.tagName === 'P' || x.tagName === 'UL' || x.tagName === 'OL'; }); };

  // Simülasyon / etkinlik bağlantısı (hafta sayfalarına göre)
  H.simBilgi = function (kod) { return (VERI.sim || {})[kod] || null; };
  H.etkinlikBilgi = function (kod) { return (VERI.etkinlik || {})[kod] || null; };

  // Sayfa başlığı ve marka çubuğu
  H.markaHtml = function () {
    return '<a class="marka" href="' + KOK + 'konu/index.html"><img src="' + KOK + 'logo.png" alt="" width="28" height="28"><span>kimya<b>med</b></span></a>';
  };
})();
