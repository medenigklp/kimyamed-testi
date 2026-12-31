/* Tıp ve TUS · Tıbbi Biyokimya — parametrik hesap ve yorum soruları
   Her üreteç aynı tohumla aynı soruyu verir. Sayılar kâğıt-kalemle çözülecek biçimde seçilir;
   gereken log değerleri soruda verilir. Çeldiriciler tipik hatalardan türetilir. */
(function () {
  'use strict';
  var H = window.HZ;
  if (!H || !H.uretecTanim) return;
  var S = function (x, b) { return H.sayi(x, b == null ? 2 : b); };
  var SS = function (x, b) { return H.sayiS(Math.round(x * Math.pow(10, b)) / Math.pow(10, b), b); };
  function kur(r, dogru, cel, bic, artir) { return H.secenekKur(r, dogru, cel, bic, artir); }
  function birim(b, u) { return function (x) { return S(x, b) + ' ' + u; }; }
  // Aralığı sınırlı değerler (pH, pI 0–14) için: anlamlı çeldiriciler, eksik kalırsa doğru cevabın iki yanından adım adım; küçükten büyüğe
  function secim(r, dogru, adaylar, bic, alt, ust, adim) {
    var g = {}, dt = bic(dogru), l = [];
    g[dt] = 1;
    r.karistir(adaylar.slice()).forEach(function (v) { if (l.length >= 4 || typeof v !== 'number' || !isFinite(v) || v < alt || v > ust) return; var t = bic(v); if (g[t]) return; g[t] = 1; l.push([v, t]); });
    var k = 1, yon = r.f() < 0.5 ? -1 : 1, n = 0;
    while (l.length < 4 && n++ < 80) {
      var v = dogru + yon * adim * k; yon = -yon; if (yon === 1) k++;
      if (v < alt || v > ust) continue;
      var t = bic(v); if (g[t]) continue; g[t] = 1; l.push([v, t]);
    }
    l.push([dogru, dt]); l.sort(function (x, y) { return x[0] - y[0]; });
    var ss = l.map(function (x) { return x[1]; });
    return { s: ss, d: ss.indexOf(dt) };
  }

  /* ---------- Enzim kinetiği ---------- */
  H.uretecTanim('tus-g-mm', { konu: 'tus-enzim', z: 2, uret: function (r) {
    var tip = r.int(0, 2), Vm, Km, k, S0, v, o;
    if (tip === 0) {
      Km = r.sec([2, 4, 8, 12]); k = r.sec([0.25, 1, 3, 4, 9]); Vm = r.sec([60, 80, 100, 120, 200]);
      S0 = k * Km; v = Vm * k / (1 + k);
      var cel = [Vm * Km / (Km + S0), Vm / 2, Vm - v, Vm];
      if (Vm * S0 / Km < Vm) cel.push(Vm * S0 / Km);
      o = secim(r, v, cel, birim(1, 'μmol/dk'), Vm * 0.05, Vm, Vm / 20);
      return { m: 'Michaelis–Menten kinetiğine uyan bir enzimin K_m değeri ' + S(Km) + ' mmol/L, V_{max} değeri ' + Vm + ' μmol/dk\'dır. Substrat derişimi ' + S(S0) + ' mmol/L iken başlangıç tepkime hızı kaç μmol/dk olur?',
        s: o.s, d: o.d,
        c: 'v = [[V_{max}[S]|K_m + [S]]] = [[' + Vm + ' * ' + S(S0) + '|' + S(Km) + ' + ' + S(S0) + ']] = ' + S(v, 1) + ' μmol/dk.' + (k === 1 ? ' [S] = K_m olduğunda hız V_{max}\'ın yarısıdır.' : '') };
    }
    if (tip === 1) {
      Km = r.sec([1, 2, 4, 5]); var Ki = r.sec([2, 5, 10]), a = r.sec([2, 3, 4, 5]), I = (a - 1) * Ki, Kmp = a * Km;
      k = r.sec([1, 3, 4]); S0 = k * Kmp; Vm = r.sec([60, 80, 100, 120, 200]); v = Vm * k / (1 + k);
      var v0 = Vm * S0 / (Km + S0), vNon = (Vm / a) * S0 / (Km + S0);
      o = secim(r, v, [v0, vNon, Vm / a, Vm, Vm / 2], birim(1, 'μmol/dk'), Vm * 0.05, Vm, Vm / 20);
      return { m: 'K_m = ' + S(Km) + ' mmol/L ve V_{max} = ' + Vm + ' μmol/dk olan bir enzimin ortamına, K_i = ' + Ki + ' μmol/L olan yarışmalı (kompetitif) bir inhibitörden ' + I + ' μmol/L ekleniyor. Substrat derişimi ' + S(S0) + ' mmol/L iken başlangıç hızı kaç μmol/dk olur?',
        s: o.s, d: o.d,
        c: 'Yarışmalı inhibitör V_{max}\'ı değiştirmez, görünür K_m\'yi artırır: K_m\' = K_m (1 + [[[I]|K_i]]) = ' + S(Km) + ' * (1 + [[' + I + '|' + Ki + ']]) = ' + S(Kmp) + ' mmol/L. v = [[' + Vm + ' * ' + S(S0) + '|' + S(Kmp) + ' + ' + S(S0) + ']] = ' + S(v, 1) + ' μmol/dk. (İnhibitörsüz hız ' + S(v0, 1) + ' μmol/dk olurdu.)' };
    }
    Km = r.sec([2, 4, 5, 8, 10]); Vm = r.sec([20, 25, 40, 50, 100]);
    var yi = 1 / Vm, xi = 1 / Km;
    var dogru = 'K_m = ' + S(Km) + ' mmol/L; V_{max} = ' + S(Vm) + ' μmol/dk';
    var yanlis = [
      'K_m = ' + S(xi, 3) + ' mmol/L; V_{max} = ' + S(yi, 3) + ' μmol/dk',
      'K_m = ' + S(Km) + ' mmol/L; V_{max} = ' + S(yi, 3) + ' μmol/dk',
      'K_m = ' + S(xi, 3) + ' mmol/L; V_{max} = ' + S(Vm) + ' μmol/dk',
      'K_m = ' + S(Km / Vm, 3) + ' mmol/L; V_{max} = ' + S(Vm) + ' μmol/dk'
    ];
    yanlis = yanlis.filter(function (y, j) { return y !== dogru && yanlis.indexOf(y) === j; });
    [['K_m = ' + S(2 * Km) + ' mmol/L; V_{max} = ' + S(Vm / 2) + ' μmol/dk'], ['K_m = ' + S(Km) + ' mmol/L; V_{max} = ' + S(Vm / 2) + ' μmol/dk']].forEach(function (y) { if (yanlis.length < 4 && yanlis.indexOf(y[0]) < 0) yanlis.push(y[0]); });
    o = H.metinSecenek(r, dogru, yanlis);
    return { m: 'Bir enzimin Lineweaver–Burk grafiğinde (1/v – 1/[S]) doğru, y eksenini ' + S(yi, 3) + ' dk/μmol\'de, x eksenini −' + S(xi, 3) + ' L/mmol\'de kesiyor. Enzimin K_m ve V_{max} değerleri aşağıdakilerin hangisinde doğru verilmiştir?',
      s: o.s, d: o.d,
      c: 'y kesişimi = [[1|V_{max}]] → V_{max} = [[1|' + S(yi, 3) + ']] = ' + S(Vm) + ' μmol/dk. x kesişimi = −[[1|K_m]] → K_m = [[1|' + S(xi, 3) + ']] = ' + S(Km) + ' mmol/L. Eğim K_m/V_{max} = ' + S(Km / Vm, 3) + '\'tür; K_m ile karıştırılmamalıdır.' };
  } });

  /* ---------- Asit–baz ---------- */
  // [pCO2 mmHg, HCO3 mmol/L, pH, birincil bozukluk]; oranlar 10, 12,5, 16, 20, 25, 32 (log 2 = 0,30 ile çözülür)
  var HH = [[40, 12, 7.10, 'ma'], [80, 24, 7.10, 'sa'], [40, 15, 7.20, 'ma'], [64, 24, 7.20, 'sa'], [25, 12, 7.30, 'ma'], [50, 24, 7.30, 'sa'],
    [40, 24, 7.40, 'n'], [32, 24, 7.50, 'sl'], [40, 30, 7.50, 'ml'], [48, 36, 7.50, 'ml'], [25, 24, 7.60, 'sl'], [50, 48, 7.60, 'ml']];
  var LOGO = { 10: '1', 12.5: '1,10 (log 12,5 = 2 − 3 * 0,30)', 16: '1,20 (log 16 = 4 * 0,30)', 20: '1,30 (log 20 = 1 + 0,30)', 25: '1,40 (log 25 = 2 − 2 * 0,30)', 32: '1,50 (log 32 = 5 * 0,30)' };
  var BOZ = { ma: 'Metabolik asidoz', sa: 'Solunumsal asidoz', ml: 'Metabolik alkaloz', sl: 'Solunumsal alkaloz', n: 'Normal asit–baz dengesi' };
  var KARSI = { ma: 'sa', sa: 'ma', ml: 'sl', sl: 'ml' };
  var NEDEN = { ma: 'pH düşük, {HCO3^-} düşük: birincil olay bikarbonat kaybı ya da asit birikimidir.', sa: 'pH düşük, p{CO2} yüksek: birincil olay hipoventilasyondur.',
    ml: 'pH yüksek, {HCO3^-} yüksek: birincil olay bikarbonat artışıdır (p{CO2} artışı kompanzasyondur).', sl: 'pH yüksek, p{CO2} düşük: birincil olay hiperventilasyondur.', n: 'pH, p{CO2} ve {HCO3^-} normal sınırlardadır.' };
  H.uretecTanim('tus-g-hh', { konu: 'tus-klinik', z: 2, uret: function (r) {
    var tip = r.int(0, 1), x = tip === 0 ? r.sec(HH) : r.sec(HH.filter(function (y) { return y[3] !== 'n'; }));
    var p = x[0], b = x[1], pH = x[2], t = x[3], oran = Math.round(b / (0.03 * p) * 10) / 10;
    var c = 'pH = 6,1 + log [[{HCO3^-}|0,03 * p{CO2}]] = 6,1 + log [[' + b + '|0,03 * ' + p + ']] = 6,1 + log ' + S(oran, 1) + ' = 6,1 + ' + LOGO[oran] + ' = ' + SS(pH, 2) + '. ' + NEDEN[t];
    var bilgi = '(pK = 6,1; {CO2}\'nin çözünürlük katsayısı 0,03 mmol/L/mmHg; log 2 = 0,30)';
    if (tip === 0) {
      // ardışık beş değer (0,1 aralıklı); doğru cevabın yeri tohuma göre değişir, değerler 6,80–7,80 içinde kalır
      var bas = r.int(0, 4), pen = [];
      while (pH - bas * 0.1 < 6.8 - 1e-9) bas--;
      while (pH + (4 - bas) * 0.1 > 7.8 + 1e-9) bas++;
      for (var j = 0; j < 5; j++) pen.push(SS(pH + (j - bas) * 0.1, 2));
      var o = { s: pen, d: bas };
      return { m: 'Bir hastanın arter kan gazında p{CO2} = ' + p + ' mmHg ve {HCO3^-} = ' + b + ' mmol/L ölçülüyor. Henderson–Hasselbalch eşitliğine göre kan pH\'ı kaçtır? ' + bilgi, s: o.s, d: o.d, c: c };
    }
    var d = t, k = KARSI[t], yukari = r.f() < 0.5 ? 0.1 : -0.1;
    var dogru = SS(pH, 2) + '; ' + BOZ[d].toLowerCase();
    var yanlis = [SS(pH, 2) + '; ' + BOZ[k].toLowerCase(), SS(pH + yukari, 2) + '; ' + BOZ[d].toLowerCase(), SS(pH - yukari, 2) + '; ' + BOZ[d].toLowerCase(), SS(pH + yukari, 2) + '; ' + BOZ[k].toLowerCase()];
    var o2 = H.metinSecenek(r, dogru, yanlis);
    return { m: 'Arter kan gazında p{CO2} = ' + p + ' mmHg ve {HCO3^-} = ' + b + ' mmol/L bulunan hastada kan pH\'ı ve birincil asit–baz bozukluğu aşağıdakilerin hangisinde doğru verilmiştir? ' + bilgi, s: o2.s, d: o2.d, c: c };
  } });

  var YUKSEK = ['Diyabetik ketoasidoz', 'Septik şokta laktik asidoz', 'Metanol zehirlenmesi', 'Etilen glikol zehirlenmesi', 'İleri evre böbrek yetmezliği'];
  var NORMAL = ['Ağır diyare', 'Distal renal tübüler asidoz', 'Asetazolamid kullanımı', 'Proksimal renal tübüler asidoz', 'Pankreas fistülü'];
  H.uretecTanim('tus-g-anyon', { konu: 'tus-klinik', z: 2, uret: function (r) {
    var yuksek = r.f() < 0.55, Na, b, ag, cl, i = 0;
    do { Na = r.int(132, 144); b = r.int(8, 18); ag = yuksek ? r.int(18, 30) : r.int(8, 12); cl = Na - b - ag; i++; } while ((cl < 92 || cl > 118) && i < 60);
    var K = r.sec([3.4, 3.8, 4.1, 4.6, 5.2]), pc = Math.round(1.5 * b + 8), pH = 6.1 + Math.log10(b / (0.03 * pc));
    var veri = 'pH ' + SS(pH, 2) + ', p{CO2} ' + pc + ' mmHg; {Na^+} ' + Na + ', {K^+} ' + S(K, 1) + ', {Cl^-} ' + cl + ', {HCO3^-} ' + b + ' mmol/L';
    var c = 'Anyon açığı = {Na^+} − ({Cl^-} + {HCO3^-}) = ' + Na + ' − (' + cl + ' + ' + b + ') = ' + ag + ' mmol/L: ' + (yuksek ? 'artmış (12\'den büyük). Artmış anyon açıklı metabolik asidoz: laktat, keton cisimleri, metanol ve etilen glikol metabolitleri, salisilat ya da üremik anyonlar birikir.' : 'normal (8–12). Normal anyon açıklı (hiperkloremik) metabolik asidoz: bikarbonat kaybedilir, yerini klorür alır (diyare, renal tübüler asidoz, asetazolamid).');
    if (r.f() < 0.5) {
      var o = secim(r, ag, [ag + K, Na - cl, ag + 4, ag - 4, ag + b / 2], function (v) { return S(v, 1); }, 2, 60, 2);
      return { m: 'Metabolik asidozlu hastanın laboratuvar sonuçları: ' + veri + '. Bu hastada anyon açığı kaç mmol/L\'dir?', s: o.s, d: o.d,
        c: c + ' Standart formülde {K^+} kullanılmaz; {K^+} eklenirse sonuç ' + S(ag + K, 1) + ' olur ve normal sınır 12–16 alınır.' };
    }
    var dogru = r.sec(yuksek ? YUKSEK : NORMAL), yanlis = r.karistir((yuksek ? NORMAL : YUKSEK).slice()).slice(0, 4);
    var o2 = H.metinSecenek(r, dogru, yanlis);
    return { m: 'Metabolik asidozlu hastanın laboratuvar sonuçları: ' + veri + '. Bu tablonun en olası nedeni aşağıdakilerden hangisidir?', s: o2.s, d: o2.d,
      c: c + ' Seçeneklerden yalnız "' + dogru + '" bu gruptadır.' };
  } });

  var WIN = ['Uygun solunumsal kompanzasyonlu metabolik asidoz', 'Metabolik asidoz ve eşlik eden solunumsal asidoz', 'Metabolik asidoz ve eşlik eden solunumsal alkaloz', 'Birincil solunumsal asidoz', 'Birincil metabolik alkaloz'];
  H.uretecTanim('tus-g-winter', { konu: 'tus-klinik', z: 3, uret: function (r) {
    var tip = r.int(0, 2), b, bek, pc, pH, i = 0;
    do {
      b = r.sec([8, 10, 12, 14, 16, 18]); bek = 1.5 * b + 8;
      pc = tip === 0 ? bek + r.int(-2, 2) : tip === 1 ? bek + r.int(6, 14) : bek - r.int(5, 9);
      pH = 6.1 + Math.log10(b / (0.03 * pc)); i++;
    } while ((pc < 12 || (tip === 2 && pH > 7.42)) && i < 80);
    var o = H.metinSecenek(r, WIN[tip], WIN.filter(function (x, j) { return j !== tip; }));
    var yorum = tip === 0 ? 'Ölçülen ' + pc + ' mmHg bu aralıkta: solunumsal kompanzasyon uygundur, ek bozukluk yoktur.' : tip === 1 ? 'Ölçülen ' + pc + ' mmHg beklenenden yüksek: akciğer yeterince {CO2} atamıyor, eşlik eden solunumsal asidoz vardır (ör. KOAH, solunum kası yorgunluğu, sedasyon).' : 'Ölçülen ' + pc + ' mmHg beklenenden düşük: kompanzasyonun ötesinde hiperventilasyon vardır, eşlik eden solunumsal alkaloz söz konusudur (ör. salisilat zehirlenmesi, erken sepsis).';
    return { m: 'Bir hastanın arter kan gazı sonuçları: pH ' + SS(pH, 2) + ', p{CO2} ' + pc + ' mmHg, {HCO3^-} ' + b + ' mmol/L. Bu sonuçların yorumu aşağıdakilerden hangisidir?', s: o.s, d: o.d,
      c: 'pH ve {HCO3^-} düşük: birincil bozukluk metabolik asidozdur. Winter formülü: beklenen p{CO2} = 1,5 * ' + b + ' + 8 ± 2 = ' + S(bek, 1) + ' ± 2 mmHg (' + S(bek - 2, 1) + '–' + S(bek + 2, 1) + '). ' + yorum };
  } });

  /* ---------- Lipit metabolizması ---------- */
  var YA = [[12, 'laurik asit'], [14, 'miristik asit'], [16, 'palmitik asit'], [18, 'stearik asit'], [20, 'araşidik asit']];
  H.uretecTanim('tus-g-yagasidi', { konu: 'tus-lipit', z: 2, uret: function (r) {
    var x = r.sec(YA), n = x[0], ac = n / 2, dg = n / 2 - 1, atp = 10 * ac + 4 * dg - 2;
    var o = kur(r, atp, [atp + 2, 10 * ac + 4 * ac - 2, 12 * ac + 5 * dg - 2, 10 * ac, atp - 4], function (v) { return S(v, 0); });
    return { m: 'Doymuş, düz zincirli ' + n + ' karbonlu bir yağ asidi olan ' + x[1] + ' mitokondride β-oksidasyon ve TCA döngüsüyle tamamen yükseltgeniyor. Net kaç ATP elde edilir? (NADH 2,5 ATP; {FADH2} 1,5 ATP; asetil-CoA başına TCA 10 ATP; aktivasyon 2 ATP eşdeğeri)',
      s: o.s, d: o.d,
      c: 'β-oksidasyon döngüsü = [[n|2]] − 1 = ' + dg + '; oluşan asetil-CoA = [[n|2]] = ' + ac + '. Döngülerden ' + dg + ' NADH + ' + dg + ' {FADH2} = ' + dg + ' * 4 = ' + 4 * dg + ' ATP; asetil-CoA\'lardan ' + ac + ' * 10 = ' + 10 * ac + ' ATP. Toplam ' + (10 * ac + 4 * dg) + ' − 2 (aktivasyon) = ' + atp + ' ATP.' };
  } });

  /* ---------- Amino asitler ---------- */
  // [ad (tamlayan hâli), pK1 (α-COOH) × 10, pK2 (α-NH3+) × 10, pKR × 10, asidik mi] — onda bir hassasiyetle ders kitabı değerleri
  var AA = [['aspartatın', 19, 96, 37, true], ['glutamatın', 22, 97, 43, true], ['lizinin', 22, 90, 105, false], ['argininin', 22, 90, 125, false], ['histidinin', 18, 92, 60, false]];
  H.uretecTanim('tus-g-pi', { konu: 'tus-protein', z: 2, uret: function (r) {
    var x = r.sec(AA), a = x[1] / 10, b = x[2] / 10, c = x[3] / 10, asit = x[4];
    var pI = asit ? (x[1] + x[3]) / 20 : (x[3] + x[2]) / 20;
    var yanlisCift = asit ? (x[3] + x[2]) / 20 : (x[1] + x[3]) / 20;
    var o = secim(r, pI, [(x[1] + x[2]) / 20, (x[1] + x[2] + x[3]) / 30, yanlisCift, c, b], function (v) { return SS(v, 2); }, 0, 14, 0.5);
    var tanim = 'pK₁ (α-COOH) = ' + SS(a, 1) + ', pK_R (yan zincir) = ' + SS(c, 1) + ', pK₂ (α-{NH3^+}) = ' + SS(b, 1);
    return { m: 'Asit–baz grupları için ' + tanim + ' olan ' + x[0] + ' izoelektrik noktası (pI) kaçtır?',
      s: o.s, d: o.d,
      c: (asit ? 'Asidik amino asitte nötr (net yükü sıfır) form, iki karboksil grubunun iyonlaşması arasında bulunur: pI = [[pK₁ + pK_R|2]] = [[' + SS(a, 1) + ' + ' + SS(c, 1) + '|2]] = ' + SS(pI, 2) + '.' : 'Bazik amino asitte nötr form, iki amino (bazik) grubun iyonlaşması arasında bulunur: pI = [[pK_R + pK₂|2]] = [[' + SS(c, 1) + ' + ' + SS(b, 1) + '|2]] = ' + SS(pI, 2) + '.') + ' Üç pK\'nın ortalaması alınmaz; pH pI\'dan küçükken net yük pozitiftir, molekül katoda göç eder.' };
  } });

  /* ---------- Moleküler biyoloji ---------- */
  var BAZ = { A: 'adenin', T: 'timin', G: 'guanin', C: 'sitozin' }, ES = { A: 'T', T: 'A', G: 'C', C: 'G' };
  H.uretecTanim('tus-g-chargaff', { konu: 'tus-molekuler', z: 1, uret: function (r) {
    var tip = r.int(0, 2), o;
    if (tip === 0) {
      var v = r.sec(['A', 'T', 'G', 'C']), y = r.int(12, 38), es = r.f() < 0.3, s = es ? ES[v] : r.sec(v === 'A' || v === 'T' ? ['G', 'C'] : ['A', 'T']);
      var dogru = es ? y : 50 - y;
      o = secim(r, dogru, es ? [50 - y, 100 - y, 2 * y, 100 - 2 * y, 25] : [y, 100 - y, 100 - 2 * y, 2 * y, 25], function (z) { return S(z, 0); }, 1, 99, 2);
      return { m: 'Çift zincirli bir DNA örneğinde ' + BAZ[v] + ' oranı %' + y + ' bulunuyor. Bu örnekte ' + BAZ[s] + ' oranı yüzde kaçtır?', s: o.s, d: o.d,
        c: 'Chargaff kuralı: A = T, G = C. %' + BAZ[v] + ' = %' + BAZ[ES[v]] + ' = ' + y + '; bu çiftin toplamı %' + 2 * y + ', kalan %' + (100 - 2 * y) + ' diğer çifte eşit bölünür (%' + (50 - y) + ' ve %' + (50 - y) + '). ' + BAZ[s].charAt(0).toUpperCase() + BAZ[s].slice(1) + ' = %' + dogru + '.' };
    }
    var bp = r.sec([500, 800, 1000, 1200, 1500, 2000]), A = Math.round(bp * r.sec([0.2, 0.25, 0.3, 0.35, 0.4])), G = bp - A;
    if (tip === 1) {
      o = kur(r, G, [bp / 2 - A, 2 * G, A, bp - 2 * A], function (z) { return S(z, 0); });
      return { m: bp + ' baz çiftinden oluşan çift zincirli bir DNA molekülünde ' + A + ' adenin bulunuyor. Bu molekülde kaç guanin vardır?', s: o.s, d: o.d,
        c: bp + ' baz çifti = ' + 2 * bp + ' nükleotit. A = T = ' + A + ' → A + T = ' + 2 * A + '; G + C = ' + 2 * bp + ' − ' + 2 * A + ' = ' + 2 * G + '; G = C = ' + G + '.' };
    }
    var hb = 2 * A + 3 * G;
    o = kur(r, hb, [3 * A + 2 * G, 2 * bp, 3 * bp, 2 * hb], function (z) { return S(z, 0); });
    return { m: bp + ' baz çiftinden oluşan çift zincirli bir DNA molekülünde ' + A + ' adenin bulunuyor. Bu molekülde iki zincir arasında toplam kaç hidrojen bağı vardır?', s: o.s, d: o.d,
      c: 'A = T çifti sayısı = ' + A + ', G ≡ C çifti sayısı = ' + bp + ' − ' + A + ' = ' + G + '. A = T çiftinde 2, G ≡ C çiftinde 3 hidrojen bağı: 2 * ' + A + ' + 3 * ' + G + ' = ' + hb + '.' };
  } });
})();
