/* IB Kimya · parametrik hesap soruları (İngilizce, 4 şık, ondalık nokta; IB Paper 1\'de hesap makinesi serbesttir)
   Her üreteç aynı tohumla aynı soruyu verir; mt/ct Türkçe yardım. hl: true olanlar SL seçilince gizlenir. */
(function () {
  'use strict';
  var H = window.HZ;
  if (!H || !H.uretecTanim) return;
  var NA = 6.02e23, R_ = 8.31;
  // anlamlı basamakla yaz: 0.0400, 1.67 × 10^23, −57.2
  function sf(x, n) {
    n = n || 3;
    if (!isFinite(x)) return String(x);
    if (x === 0) return '0';
    var e = Math.floor(Math.log10(Math.abs(x)));
    var t;
    if (e >= 5 || e <= -4) {
      var m = (x / Math.pow(10, e)).toFixed(n - 1);
      if (Math.abs(+m) >= 10) { e++; m = (x / Math.pow(10, e)).toFixed(n - 1); }
      t = m + ' × 10^' + e;
    } else {
      t = x.toFixed(Math.max(0, n - 1 - e));
    }
    return t.replace(/^-/, '−');
  }
  function dp(x, b) { return x.toFixed(b).replace(/^-/, '−'); }
  function kur(r, dogru, cel, bic, artir) { return H.secenekKur(r, dogru, cel, bic, artir, 4); }
  // Aralığı sınırlı sayılar için (pH 0–14, yüzde 0–100): en çok iki anlamlı çeldirici, kalanı adım adım
  function secim(r, dogru, adaylar, bic, alt, ust, adim, enCok) {
    var g = {}, dt = bic(dogru), l = [];
    g[dt] = 1;
    adaylar.forEach(function (v) { if (typeof v !== 'number' || !isFinite(v) || v < alt || v > ust) return; var t = bic(v); if (g[t]) return; g[t] = 1; l.push([v, t]); });
    l = r.karistir(l).slice(0, enCok == null ? 2 : enCok);
    var k = 1, yon = r.f() < 0.5 ? -1 : 1, n = 0;
    while (l.length < 3 && n++ < 80) {
      var v = dogru + yon * adim * k; yon = -yon; if (yon === 1) k++;
      if (v < alt || v > ust) continue;
      var t = bic(v); if (g[t]) continue; g[t] = 1; l.push([v, t]);
    }
    l.push([dogru, dt]); l.sort(function (a, b) { return a[0] - b[0]; });
    var ss = l.map(function (x) { return x[1]; });
    return { s: ss, d: ss.indexOf(dt) };
  }
  function isaret(v) { return (v < 0 ? '−' : '+') + Math.abs(v).toFixed(2); }
  function birim(f, u) { return function (x) { return f(x) + ' ' + u; }; }
  function tr(x) { return String(x).replace(/(\d)\.(\d)/g, '$1,$2'); }

  /* ---------- S1.4 mol ---------- */
  var MADDE = [['water', '{H2O}', 18.02, 3, 'su'], ['carbon dioxide', '{CO2}', 44.01, 3, 'karbon dioksit'], ['ammonia', '{NH3}', 17.04, 4, 'amonyak'], ['glucose', '{C6H12O6}', 180.18, 24, 'glikoz'], ['methane', '{CH4}', 16.05, 5, 'metan'], ['sulfuric acid', '{H2SO4}', 98.09, 7, 'sülfürik asit'], ['ethanol', '{C2H5OH}', 46.08, 9, 'etanol']];
  H.uretecTanim('ib-g-mol', { konu: 'ib-s14', z: 1, uret: function (r) {
    var x = r.sec(MADDE), m = r.sec([1.50, 2.50, 4.00, 5.00, 7.50, 9.00, 12.0, 25.0]);
    var n = m / x[2], N = n * NA, atom = r.f() < 0.5;
    var dogru = atom ? N * x[3] : N;
    var cel = atom ? [N, m * NA * x[3], dogru / 1000] : [N * x[3], m * NA, N / 1000];
    var o = kur(r, dogru, cel, function (v) { return sf(v, 3); });
    return { m: 'How many ' + (atom ? 'atoms in total' : 'molecules') + ' are present in ' + m.toFixed(2) + ' g of ' + x[0] + ', ' + x[1] + '? (M = ' + x[2] + ' g mol^-1, N_A = 6.02 × 10^23 mol^-1)',
      s: o.s, d: o.d,
      c: 'n = [[' + m.toFixed(2) + '|' + x[2] + ']] = ' + sf(n, 3) + ' mol; N = n × N_A = ' + sf(N, 3) + (atom ? ' molecules × ' + x[3] + ' atoms = ' + sf(dogru, 3) + ' atoms.' : ' molecules.'),
      mt: tr(m.toFixed(2)) + ' g ' + x[4] + ' (' + x[1] + ') içinde ' + (atom ? 'toplam kaç atom' : 'kaç molekül') + ' vardır?',
      ct: 'n = m/M = ' + tr(sf(n, 3)) + ' mol; N = n × N_A' + (atom ? '; molekül başına ' + x[3] + ' atomla çarpılır.' : '.') };
  } });

  H.uretecTanim('ib-g-seyreltme', { konu: 'ib-s14', z: 2, uret: function (r) {
    var c1 = r.sec([0.100, 0.200, 0.250, 0.400, 0.500, 1.00, 2.00]), V1 = r.sec([10.0, 20.0, 25.0, 50.0]), k = r.sec([2, 4, 5, 8, 10]);
    var V2 = V1 * k, c2 = c1 / k, su = r.f() < 0.5;
    if (su) {
      var Vw = V2 - V1;
      var o = kur(r, Vw, [V2, V1 * (k - 2) > 0 ? V1 * (k - 2) : V2 + V1, V1 / k], birim(function (v) { return sf(v, 3); }, 'cm^3'));
      return { m: 'What volume of water must be added to ' + V1.toFixed(1) + ' cm^3 of ' + sf(c1, 3) + ' mol dm^-3 HCl to obtain ' + sf(c2, 3) + ' mol dm^-3 HCl?', s: o.s, d: o.d,
        c: 'V_2 = [[c_1V_1|c_2]] = ' + sf(V2, 3) + ' cm^3 in total, so water added = ' + sf(V2, 3) + ' − ' + V1.toFixed(1) + ' = ' + sf(Vw, 3) + ' cm^3.',
        mt: tr(V1.toFixed(1)) + ' cm^3 ' + tr(sf(c1, 3)) + ' mol dm^-3 HCl\'ye kaç cm^3 su eklenirse ' + tr(sf(c2, 3)) + ' mol dm^-3 olur?', ct: 'Son hacim ' + tr(sf(V2, 3)) + ' cm^3; eklenecek su = son hacim − ilk hacim.' };
    }
    var o2 = kur(r, c2, [c1 * k, c1 * V1 / (V2 + V1), c1], birim(function (v) { return sf(v, 3); }, 'mol dm^-3'));
    return { m: V1.toFixed(1) + ' cm^3 of ' + sf(c1, 3) + ' mol dm^-3 NaOH is diluted with water to a total volume of ' + sf(V2, 3) + ' cm^3. What is the new concentration?', s: o2.s, d: o2.d,
      c: 'c_2 = [[c_1V_1|V_2]] = [[' + sf(c1, 3) + ' × ' + V1.toFixed(1) + '|' + sf(V2, 3) + ']] = ' + sf(c2, 3) + ' mol dm^-3.',
      mt: tr(V1.toFixed(1)) + ' cm^3 ' + tr(sf(c1, 3)) + ' mol dm^-3 NaOH su ile toplam ' + tr(sf(V2, 3)) + ' cm^3\'e seyreltiliyor. Yeni derişim nedir?', ct: 'c_2 = c_1V_1/V_2 = ' + tr(sf(c2, 3)) + ' mol dm^-3.' };
  } });

  /* ---------- S1.5 ideal gaz ---------- */
  var GAZ = [['oxygen', '{O2}', 32.00, 'oksijen'], ['nitrogen', '{N2}', 28.02, 'azot'], ['carbon dioxide', '{CO2}', 44.01, 'karbon dioksit'], ['methane', '{CH4}', 16.05, 'metan'], ['argon', 'Ar', 39.95, 'argon'], ['sulfur dioxide', '{SO2}', 64.07, 'kükürt dioksit']];
  H.uretecTanim('ib-g-gaz', { konu: 'ib-s15', z: 2, uret: function (r) {
    var g = r.sec(GAZ), m = r.sec([2.00, 4.00, 5.00, 8.00, 10.0, 16.0]), t = r.sec([25, 27, 50, 100, 127, 200]), p = r.sec([100, 101, 150, 200, 250]);
    var n = m / g[2], T = t + 273, V = n * R_ * T / p;
    var o = kur(r, V, [n * R_ * t / p, V * 1000, V / 1000], birim(function (v) { return sf(v, 3); }, 'dm^3'));
    return { m: 'What volume does ' + m.toFixed(2) + ' g of ' + g[0] + ', ' + g[1] + ', occupy at ' + t + ' °C and ' + p + ' kPa? (M = ' + g[2] + ' g mol^-1, R = 8.31 J K^-1 mol^-1)', s: o.s, d: o.d,
      c: 'n = [[' + m.toFixed(2) + '|' + g[2] + ']] = ' + sf(n, 3) + ' mol; T = ' + T + ' K. V = [[nRT|p]] = [[' + sf(n, 3) + ' × 8.31 × ' + T + '|' + p + ' kPa]] = ' + sf(V, 3) + ' dm^3 (kPa with dm^3).',
      mt: tr(m.toFixed(2)) + ' g ' + g[3] + ' ' + t + ' °C ve ' + p + ' kPa\'da kaç dm^3 hacim kaplar?', ct: 'n = m/M; T = ' + T + ' K; V = nRT/p (kPa ile dm^3 çıkar) = ' + tr(sf(V, 3)) + ' dm^3. °C ile hesaplamak klasik hatadır.' };
  } });

  /* ---------- R1.1 kalorimetri ---------- */
  var YAKIT = [['methanol', '{CH3OH}', 32.05, 726, 'metanol'], ['ethanol', '{C2H5OH}', 46.08, 1367, 'etanol'], ['propan-1-ol', '{C3H7OH}', 60.11, 2021, 'propan-1-ol'], ['butan-1-ol', '{C4H9OH}', 74.14, 2676, 'bütan-1-ol']];
  H.uretecTanim('ib-g-kalorimetri', { konu: 'ib-r11', z: 2, uret: function (r) {
    var y = r.sec(YAKIT), W = r.sec([150, 200, 250]), m = r.sec([0.300, 0.400, 0.500, 0.600]), e = r.sec([0.40, 0.45, 0.50, 0.55, 0.60, 0.65]);
    var n = m / y[2], dT = e * n * y[3] * 1000 / (W * 4.18);
    while (dT < 5 && W > 100) { W -= 50; dT = e * n * y[3] * 1000 / (W * 4.18); }
    dT = Math.round(dT * 10) / 10;
    var q = W * 4.18 * dT, dH = -q / n / 1000;
    var o = kur(r, dH, [-dH, -m * 4.18 * dT / n / 1000, -q / m / 1000], birim(function (v) { return sf(v, 3); }, 'kJ mol^-1'));
    return { m: 'Burning ' + m.toFixed(3) + ' g of ' + y[0] + ' (M = ' + y[2] + ' g mol^-1) under a copper can raises the temperature of ' + W + ' g of water by ' + dT.toFixed(1) + ' K. What is the experimental enthalpy of combustion of ' + y[0] + '? (c = 4.18 J g^-1 K^-1)', s: o.s, d: o.d,
      c: 'q = mcΔT = ' + W + ' × 4.18 × ' + dT.toFixed(1) + ' = ' + sf(q, 3) + ' J; n = [[' + m.toFixed(3) + '|' + y[2] + ']] = ' + sf(n, 3) + ' mol; ΔH = −[[q|n]] = ' + sf(dH, 3) + ' kJ mol^-1. The data booklet value (−' + y[3] + ' kJ mol^-1) is more exothermic because of heat loss and incomplete combustion.',
      mt: tr(m.toFixed(3)) + ' g ' + y[4] + ' bakır kabın altında yakılınca ' + W + ' g suyun sıcaklığı ' + tr(dT.toFixed(1)) + ' K artıyor. Deneysel yanma entalpisi nedir?', ct: 'q = mcΔT (m suyun kütlesi); n yakıtın molü; ΔH = −q/n = ' + tr(sf(dH, 3)) + ' kJ mol^-1. Kitap değeri ısı kaybı yüzünden daha büyüktür.' };
  } });

  var OLUSUM = [
    { d: '{CH4}(g) + 2{O2}(g) -> {CO2}(g) + 2{H2O}(l)', g: [['{CH4}(g)', -74.8, 1]], u: [['{CO2}(g)', -393.5, 1], ['{H2O}(l)', -285.8, 2]], tr: 'metanın yanması' },
    { d: '{C2H5OH}(l) + 3{O2}(g) -> 2{CO2}(g) + 3{H2O}(l)', g: [['{C2H5OH}(l)', -277.7, 1]], u: [['{CO2}(g)', -393.5, 2], ['{H2O}(l)', -285.8, 3]], tr: 'etanolün yanması' },
    { d: '{Fe2O3}(s) + 3CO(g) -> 2Fe(s) + 3{CO2}(g)', g: [['{Fe2O3}(s)', -824.2, 1], ['CO(g)', -110.5, 3]], u: [['{CO2}(g)', -393.5, 3]], tr: 'demir(III) oksidin indirgenmesi' },
    { d: '{CaCO3}(s) -> CaO(s) + {CO2}(g)', g: [['{CaCO3}(s)', -1206.9, 1]], u: [['CaO(s)', -635.1, 1], ['{CO2}(g)', -393.5, 1]], tr: 'kalsiyum karbonatın ayrışması' },
    { d: '4{NH3}(g) + 5{O2}(g) -> 4NO(g) + 6{H2O}(g)', g: [['{NH3}(g)', -45.9, 4]], u: [['NO(g)', 90.3, 4], ['{H2O}(g)', -241.8, 6]], tr: 'amonyağın yükseltgenmesi' },
    { d: '2{NO2}(g) -> {N2O4}(g)', g: [['{NO2}(g)', 33.2, 2]], u: [['{N2O4}(g)', 9.2, 1]], tr: 'azot dioksitin dimerleşmesi' }
  ];
  H.uretecTanim('ib-g-olusum', { konu: 'ib-r11', z: 3, hl: true, uret: function (r) {
    var t = r.sec(OLUSUM);
    function top(l, kats) { return l.reduce(function (a, x) { return a + x[1] * (kats ? x[2] : 1); }, 0); }
    var dH = top(t.u, true) - top(t.g, true);
    var cel = [-dH, top(t.u, false) - top(t.g, false), top(t.u, true) + top(t.g, true)];
    var o = kur(r, dH, cel, birim(function (v) { return dp(v, 1); }, 'kJ mol^-1'));
    var veri = t.g.concat(t.u).map(function (x) { return x[0] + ' ' + (x[1] > 0 ? '+' : '') + dp(x[1], 1); }).join('; ');
    return { m: 'Calculate ΔH^° for ' + t.d + '.<br>ΔH_f^° / kJ mol^-1: ' + veri, s: o.s, d: o.d,
      c: 'ΔH^° = ΣΔH_f^°(products) − ΣΔH_f^°(reactants) = (' + dp(top(t.u, true), 1) + ') − (' + dp(top(t.g, true), 1) + ') = ' + dp(dH, 1) + ' kJ mol^-1 (elements in their standard states are zero).',
      mt: 'Verilen oluşum entalpileriyle ' + t.tr + ' tepkimesinin ΔH değerini hesaplayın.', ct: 'Ürünler − girenler (katsayılarla çarparak); elementlerin oluşum entalpisi sıfırdır: ' + tr(dp(dH, 1)) + ' kJ mol^-1.' };
  } });

  /* ---------- R1.4 Gibbs ---------- */
  H.uretecTanim('ib-g-gibbs', { konu: 'ib-r14', z: 3, hl: true, uret: function (r) {
    var dH = r.sec([-180, -120, -92, -58, 44, 58, 92, 131, 178]), dS = r.sec([-200, -160, -120, -80, 80, 120, 140, 160, 180]), t = r.sec([25, 125, 227, 327, 527]);
    var T = t + 273, dG = dH - T * dS / 1000;
    var o = secim(r, dG, [dH + T * dS / 1000, dH - t * dS / 1000, dH], birim(function (v) { return sf(v, 3); }, 'kJ mol^-1'), -1e6, 1e6, Math.max(15, Math.round(Math.abs(dG) * 0.3)));
    return { m: 'For a reaction ΔH^° = ' + (dH > 0 ? '+' : '−') + Math.abs(dH) + ' kJ mol^-1 and ΔS^° = ' + (dS > 0 ? '+' : '−') + Math.abs(dS) + ' J K^-1 mol^-1. Calculate ΔG^° at ' + t + ' °C, assuming ΔH and ΔS do not change with temperature.', s: o.s, d: o.d,
      c: 'T = ' + T + ' K; ΔG^° = ΔH^° − TΔS^° = ' + (dH < 0 ? '−' + Math.abs(dH) : dH) + ' − ' + T + ' × (' + dp(dS / 1000, 3) + ') = ' + sf(dG, 3) + ' kJ mol^-1. The reaction is ' + (dG < 0 ? 'spontaneous' : 'not spontaneous') + ' at this temperature.',
      mt: 'ΔH ve ΔS verilen tepkimenin ' + t + ' °C\'deki ΔG değeri nedir?', ct: 'T kelvine, ΔS kJ\'ye çevrilir: ΔG = ΔH − TΔS = ' + tr(sf(dG, 3)) + ' kJ mol^-1; ' + (dG < 0 ? 'kendiliğinden.' : 'kendiliğinden değil.') };
  } });

  /* ---------- R2.1 sınırlayıcı bileşen, titrasyon ---------- */
  var TEPK = [
    { d: '2{H2} + {O2} -> 2{H2O}', a: ['{H2}', 2.02, 2], b: ['{O2}', 32.00, 1], u: ['{H2O}', 18.02, 2] },
    { d: '{N2} + 3{H2} -> 2{NH3}', a: ['{N2}', 28.02, 1], b: ['{H2}', 2.02, 3], u: ['{NH3}', 17.04, 2] },
    { d: '2Mg + {O2} -> 2MgO', a: ['Mg', 24.31, 2], b: ['{O2}', 32.00, 1], u: ['MgO', 40.31, 2] },
    { d: '2Al + 3{Cl2} -> 2{AlCl3}', a: ['Al', 26.98, 2], b: ['{Cl2}', 70.90, 3], u: ['{AlCl3}', 133.33, 2] },
    { d: '{CH4} + 2{O2} -> {CO2} + 2{H2O}', a: ['{CH4}', 16.05, 1], b: ['{O2}', 32.00, 2], u: ['{CO2}', 44.01, 1] }
  ];
  H.uretecTanim('ib-g-sinirlayici', { konu: 'ib-r21', z: 2, uret: function (r) {
    var t = r.sec(TEPK), ma = r.sec([2.00, 4.00, 5.00, 6.00, 8.00, 10.0]), mb = r.sec([4.00, 8.00, 10.0, 12.0, 16.0, 20.0]);
    var na = ma / t.a[1], nb = mb / t.b[1], ka = na / t.a[2], kb = nb / t.b[2];
    if (Math.abs(ka - kb) / Math.max(ka, kb) < 0.08) { mb = mb * 1.5; nb = mb / t.b[1]; kb = nb / t.b[2]; }
    var lim = ka < kb ? 'a' : 'b', kmin = Math.min(ka, kb), kmax = Math.max(ka, kb);
    var mu = kmin * t.u[2] * t.u[1], yanlis = kmax * t.u[2] * t.u[1];
    var o = kur(r, mu, [yanlis, (lim === 'a' ? na : nb) * t.u[1], mu / 2], birim(function (v) { return sf(v, 3); }, 'g'));
    var L = lim === 'a' ? t.a[0] : t.b[0];
    return { m: ma.toFixed(2) + ' g of ' + t.a[0] + ' reacts with ' + mb.toFixed(2) + ' g of ' + t.b[0] + ': ' + t.d + '. What is the maximum mass of ' + t.u[0] + ' that can form? (M / g mol^-1: ' + t.a[0] + ' ' + t.a[1] + '; ' + t.b[0] + ' ' + t.b[1] + '; ' + t.u[0] + ' ' + t.u[1] + ')', s: o.s, d: o.d,
      c: 'n ÷ coefficient: ' + t.a[0] + ' ' + sf(ka, 3) + ', ' + t.b[0] + ' ' + sf(kb, 3) + ' → ' + L + ' is limiting. n(' + t.u[0] + ') = ' + sf(kmin, 3) + ' × ' + t.u[2] + ' = ' + sf(kmin * t.u[2], 3) + ' mol → ' + sf(mu, 3) + ' g.',
      mt: tr(ma.toFixed(2)) + ' g ' + t.a[0] + ' ile ' + tr(mb.toFixed(2)) + ' g ' + t.b[0] + ' tepkimeye giriyor. En fazla kaç g ' + t.u[0] + ' oluşabilir?', ct: 'Mol ÷ katsayı oranı küçük olan sınırlayıcıdır (' + L + '); ürün ondan hesaplanır: ' + tr(sf(mu, 3)) + ' g.' };
  } });

  var TITR = [
    { a: 'HCl', b: 'NaOH', ra: 1, rb: 1, tra: 'HCl', trb: 'NaOH' },
    { a: '{H2SO4}', b: 'NaOH', ra: 1, rb: 2, tra: '{H2SO4}', trb: 'NaOH' },
    { a: 'HCl', b: '{Na2CO3}', ra: 2, rb: 1, tra: 'HCl', trb: '{Na2CO3}' },
    { a: '{HNO3}', b: 'KOH', ra: 1, rb: 1, tra: '{HNO3}', trb: 'KOH' }
  ];
  H.uretecTanim('ib-g-titrasyon', { konu: 'ib-r21', z: 2, uret: function (r) {
    var t = r.sec(TITR), cb = r.sec([0.0500, 0.100, 0.120, 0.150, 0.200]), Vb = r.sec([25.00, 20.00, 10.00]), Va = r.sec([12.50, 15.00, 18.40, 21.60, 24.00, 26.80]);
    var nb = cb * Vb / 1000, na = nb * t.ra / t.rb, ca = na / (Va / 1000);
    var o = kur(r, ca, [nb / (Va / 1000), ca * t.rb * t.rb / (t.ra * t.ra) !== ca ? ca * t.rb * t.rb / (t.ra * t.ra) : ca * 2, cb * Va / Vb], birim(function (v) { return sf(v, 3); }, 'mol dm^-3'));
    return { m: Vb.toFixed(2) + ' cm^3 of ' + sf(cb, 3) + ' mol dm^-3 ' + t.b + ' is exactly neutralized by ' + Va.toFixed(2) + ' cm^3 of ' + t.a + '(aq). What is the concentration of the ' + t.a + '? (mole ratio ' + t.a + ' : ' + t.b + ' = ' + t.ra + ' : ' + t.rb + ')', s: o.s, d: o.d,
      c: 'n(' + t.b + ') = ' + sf(cb, 3) + ' × ' + (Vb / 1000).toFixed(5).replace(/0+$/, '') + ' = ' + sf(nb, 3) + ' mol; n(' + t.a + ') = ' + sf(nb, 3) + (t.ra === t.rb ? ' (1 : 1)' : ' × [[' + t.ra + '|' + t.rb + ']]') + ' = ' + sf(na, 3) + ' mol; c = [[' + sf(na, 3) + '|' + (Va / 1000).toFixed(5).replace(/0+$/, '') + ']] = ' + sf(ca, 3) + ' mol dm^-3.',
      mt: tr(Vb.toFixed(2)) + ' cm^3 ' + tr(sf(cb, 3)) + ' mol dm^-3 ' + t.trb + ', ' + tr(Va.toFixed(2)) + ' cm^3 ' + t.tra + ' ile tam nötrleşiyor. ' + t.tra + ' derişimi nedir?', ct: 'n(baz) = c × V; mol oranıyla asidin molü; c = n/V (dm^3): ' + tr(sf(ca, 3)) + ' mol dm^-3.' };
  } });

  /* ---------- R2.2 / R2.3 (HL) ---------- */
  H.uretecTanim('ib-g-yarilanma', { konu: 'ib-r22', z: 2, hl: true, uret: function (r) {
    var th = r.sec([20, 30, 40, 50, 75, 120]), n = r.int(2, 5), t = th * n, kalan = r.f() < 0.5;
    var f = Math.pow(0.5, n) * 100, dogru = kalan ? f : 100 - f;
    var cel = kalan ? [100 / n, Math.pow(0.5, n - 1) * 100, 100 - f] : [f, 100 - Math.pow(0.5, n - 1) * 100, 100 - 100 / (2 * n)];
    var o = secim(r, dogru, cel, birim(function (v) { return sf(v, 3); }, '%'), 0.01, 99.99, dogru > 50 ? 4 : Math.max(0.5, dogru * 0.4));
    return { m: 'A first-order reaction has a half-life of ' + th + ' s. What percentage of the reactant ' + (kalan ? 'remains' : 'has reacted') + ' after ' + t + ' s?', s: o.s, d: o.d,
      c: t + ' s = ' + n + ' half-lives; remaining = (½)^' + n + ' × 100 = ' + sf(f, 3) + ' %' + (kalan ? '.' : '; reacted = ' + sf(100 - f, 3) + ' %.'),
      mt: 'Yarılanma süresi ' + th + ' s olan birinci dereceden tepkimede ' + t + ' s sonra girenin yüzde kaçı ' + (kalan ? 'kalır' : 'tepkimeye girmiştir') + '?', ct: n + ' yarılanma süresi: kalan (½)^' + n + ' × 100 = %' + tr(sf(f, 3)) + '.' };
  } });

  H.uretecTanim('ib-g-denge', { konu: 'ib-r23', z: 3, hl: true, uret: function (r) {
    var a = r.sec([0.400, 0.500, 0.600, 0.800, 1.00]), oran = r.sec([0.60, 0.70, 0.75, 0.78, 0.80]);
    var x = a * oran / 1, hi = 2 * x, kalan = a - x, K = hi * hi / (kalan * kalan);
    var o = secim(r, K, [hi / (kalan * kalan), hi * hi / (a * a), x * x / (kalan * kalan), hi * hi / kalan], function (v) { return sf(v, 3); }, 0.001, 1e6, K * 0.25);
    return { m: a.toFixed(3) + ' mol of {H2} and ' + a.toFixed(3) + ' mol of {I2} are heated in a sealed 1.00 dm^3 flask: {H2}(g) + {I2}(g) <=> 2HI(g). At equilibrium [HI] = ' + sf(hi, 3) + ' mol dm^-3. What is the value of K?', s: o.s, d: o.d,
      c: 'Change: HI +' + sf(hi, 3) + ' → {H2} and {I2} each −' + sf(x, 3) + '. Equilibrium: [{H2}] = [{I2}] = ' + sf(kalan, 3) + ' mol dm^-3. K = [[(' + sf(hi, 3) + ')^2|(' + sf(kalan, 3) + ')^2]] = ' + sf(K, 3) + '.',
      mt: '1,00 dm^3 kapta ' + tr(a.toFixed(3)) + ' mol {H2} ve ' + tr(a.toFixed(3)) + ' mol {I2} ısıtılıyor; dengede [HI] = ' + tr(sf(hi, 3)) + ' mol dm^-3. K nedir?', ct: 'HI\'nin yarısı kadar {H2} ve {I2} harcanır; K = [HI]^2/([H2][I2]) = ' + tr(sf(K, 3)) + '.' };
  } });

  /* ---------- R3.1 pH ---------- */
  H.uretecTanim('ib-g-ph', { konu: 'ib-r31', z: 2, uret: function (r) {
    var tur = r.sec([['HCl', 1, 'a'], ['{HNO3}', 1, 'a'], ['{H2SO4}', 2, 'a'], ['NaOH', 1, 'b'], ['KOH', 1, 'b'], ['{Ba(OH)2}', 2, 'b']]);
    var c = r.sec([0.100, 0.0500, 0.0200, 0.0100, 0.00500, 0.00200, 0.00100]);
    var h = c * tur[1], pX = -Math.log10(h), pH = tur[2] === 'a' ? pX : 14 - pX;
    var hata = tur[2] === 'a' ? -Math.log10(c) : 14 + Math.log10(c);
    var cel = [14 - pH, hata !== pH ? hata : pH + 1, pH + (tur[2] === 'a' ? 1 : -1)];
    var o = secim(r, pH, cel.concat([tur[2] === 'b' ? pX : pH + 0.30]), function (v) { return dp(v, 2); }, 0, 14, 1);
    return { m: 'What is the pH of ' + sf(c, 3) + ' mol dm^-3 ' + tur[0] + '(aq) at 298 K? Assume complete ionization. (K_w = 1.00 × 10^-14)', s: o.s, d: o.d,
      c: (tur[2] === 'a' ? '[{H3O^+}] = ' : '[{OH^-}] = ') + (tur[1] === 2 ? '2 × ' + sf(c, 3) + ' = ' : '') + sf(h, 3) + ' mol dm^-3 → ' + (tur[2] === 'a' ? 'pH = ' + dp(pH, 2) : 'pOH = ' + dp(pX, 2) + ' → pH = 14.00 − ' + dp(pX, 2) + ' = ' + dp(pH, 2)) + '.',
      mt: '298 K\'de ' + tr(sf(c, 3)) + ' mol dm^-3 ' + tur[0] + ' çözeltisinin pH\'ı nedir? (Tam iyonlaşma)', ct: (tur[1] === 2 ? 'İki proton/iki OH: derişim 2 ile çarpılır. ' : '') + (tur[2] === 'b' ? 'Önce pOH, sonra pH = 14 − pOH: ' : 'pH = −log[H3O+]: ') + tr(dp(pH, 2)) + '.' };
  } });

  var ZAYIF = [['ethanoic acid', '{CH3COOH}', 1.8e-5, 'etanoik asit'], ['methanoic acid', 'HCOOH', 1.8e-4, 'metanoik asit'], ['propanoic acid', '{C2H5COOH}', 1.3e-5, 'propanoik asit'], ['hydrofluoric acid', 'HF', 6.8e-4, 'hidroflorik asit'], ['benzoic acid', '{C6H5COOH}', 6.3e-5, 'benzoik asit']];
  H.uretecTanim('ib-g-zayifasit', { konu: 'ib-r31', z: 3, hl: true, uret: function (r) {
    var a = r.sec(ZAYIF), c = r.sec([0.200, 0.100, 0.0500, 0.0200, 0.0100]);
    var h = Math.sqrt(a[2] * c), pH = -Math.log10(h);
    var o = secim(r, pH, [-Math.log10(c), -Math.log10(a[2]), -Math.log10(a[2] * c)], function (v) { return dp(v, 2); }, 0, 14, 0.5);
    return { m: 'What is the pH of ' + sf(c, 3) + ' mol dm^-3 ' + a[0] + ', ' + a[1] + ', at 298 K? (K_a = ' + sf(a[2], 2) + ')', s: o.s, d: o.d,
      c: '[{H3O^+}] ≈ √(K_a × c) = √(' + sf(a[2], 2) + ' × ' + sf(c, 3) + ') = ' + sf(h, 3) + ' mol dm^-3 → pH = ' + dp(pH, 2) + '. (pH = pK_a is only true for a buffer at half-neutralization.)',
      mt: tr(sf(c, 3)) + ' mol dm^-3 ' + a[3] + ' çözeltisinin pH\'ı nedir?', ct: 'Zayıf asit: [H3O+] ≈ √(Ka × c) = ' + tr(sf(h, 3)) + '; pH = ' + tr(dp(pH, 2)) + '.' };
  } });

  /* ---------- R3.2 (HL) hücre potansiyeli ---------- */
  var YARI = [['{Mg^2+}/Mg', -2.37, 'Mg', 2], ['{Al^3+}/Al', -1.66, 'Al', 3], ['{Zn^2+}/Zn', -0.76, 'Zn', 2], ['{Fe^2+}/Fe', -0.45, 'Fe', 2], ['{Ni^2+}/Ni', -0.26, 'Ni', 2], ['{Pb^2+}/Pb', -0.13, 'Pb', 2], ['{Cu^2+}/Cu', 0.34, 'Cu', 2], ['{Ag^+}/Ag', 0.80, 'Ag', 1]];
  H.uretecTanim('ib-g-hucre', { konu: 'ib-r32', z: 2, hl: true, uret: function (r) {
    var l = r.karistir(YARI.slice()).slice(0, 2).sort(function (x, y) { return x[1] - y[1]; });
    var an = l[0], kat = l[1], E = kat[1] - an[1];
    var cel = [kat[1] + an[1], Math.abs(Math.abs(kat[1]) - Math.abs(an[1])), -E, kat[3] === 1 ? 2 * kat[1] - an[1] : NaN];
    var o = secim(r, E, cel, birim(isaret, 'V'), -4, 4, 0.25);
    return { m: 'A voltaic cell is made from the ' + an[0] + ' and ' + kat[0] + ' half-cells under standard conditions. What is E^°_{cell}? (E^°: ' + an[0] + ' ' + (an[1] < 0 ? '−' : '+') + Math.abs(an[1]).toFixed(2) + ' V; ' + kat[0] + ' ' + (kat[1] < 0 ? '−' : '+') + Math.abs(kat[1]).toFixed(2) + ' V)', s: o.s, d: o.d,
      c: 'The more positive half-cell (' + kat[0] + ') is the cathode; ' + an[2] + ' is oxidized at the anode. E^°_{cell} = E^°_{cathode} − E^°_{anode} = ' + isaret(kat[1]) + ' − (' + isaret(an[1]) + ') = +' + E.toFixed(2) + ' V. E^° values are not multiplied by the electron numbers.',
      mt: 'Standart koşullarda ' + an[0] + ' ve ' + kat[0] + ' yarı hücrelerinden kurulan pilin E° değeri nedir?', ct: 'Daha pozitif olan katot: E°pil = E°katot − E°anot = +' + tr(E.toFixed(2)) + ' V; E° katsayıyla çarpılmaz.' };
  } });
})();
