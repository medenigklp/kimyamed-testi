/* Hazırlık Merkezi — parametrik soru üreteçleri
   Her üreteç tohuma (seed) göre aynı soruyu üretir; sayılar kâğıt-kalemle çözülebilecek
   biçimde seçilir, gereken log/ln değerleri soruda verilir. Çeldiriciler tipik hatalardan türetilir. */
(function () {
  'use strict';
  var H = window.HZ;
  if (!H || !H.uretecTanim) return;
  var S = function (x, b) { return H.sayi(x, b == null ? 2 : b); };
  var SS = function (x, b) { return H.sayiS(x, b); };
  var BL = function (x, a) { return H.bilimsel(x, a || 2); };
  var LOG = { 1: 0, 2: 0.30, 3: 0.48, 4: 0.60, 5: 0.70, 6: 0.78, 8: 0.90 };
  function logNot(a) {
    if (a === 1) return '';
    if (a === 2 || a === 4 || a === 8) return ' (log 2 = 0,30)';
    if (a === 3) return ' (log 3 = 0,48)';
    if (a === 5) return ' (log 2 = 0,30)';
    if (a === 6) return ' (log 2 = 0,30; log 3 = 0,48)';
    return '';
  }
  function kur(r, dogru, cel, bic, artir) { return H.secenekKur(r, dogru, cel, bic, artir); }

  /* ================= TEMEL ================= */
  H.uretecTanim('g-gaz-yogunluk', { konu: 't-gaz', z: 2, uret: function (r) {
    var gazlar = [['{CH4}', 16], ['{NH3}', 17], ['{N2}', 28], ['{C2H6}', 30], ['{O2}', 32], ['{H2S}', 34], ['Ar', 40], ['{CO2}', 44], ['{SO2}', 64], ['{Cl2}', 71]];
    var g, k, T, P, d, i = 0;
    do { g = r.sec(gazlar); k = r.int(1, 8); i++; } while ((k * g[1]) % 6 !== 0 && i < 80);
    T = r.sec([300, 600]);
    P = T === 300 ? k * 0.41 : k * 0.82;
    d = k * g[1] / 60;
    var digerleri = r.karistir(gazlar.filter(function (x) { return x[1] !== g[1]; })).slice(0, 4);
    var sec = H.metinSecenek(r, g[0], digerleri.map(function (x) { return x[0]; }));
    return { m: (T - 273) + ' °C ve ' + S(P, 2) + ' atm\'de yoğunluğu ' + S(d, 2) + ' g/L olan saf bir gaz aşağıdakilerden hangisi olabilir? (R = 0,082 L * atm/(mol * K); H: 1, C: 12, N: 14, O: 16, S: 32, Cl: 35,5, Ar: 40)',
      s: sec.s, d: sec.d,
      c: 'M = [[dRT|P]] = [[' + S(d, 2) + ' * 0,082 * ' + T + '|' + S(P, 2) + ']] = ' + g[1] + ' g/mol → ' + g[0] + '.' };
  } });

  H.uretecTanim('g-graham', { konu: 't-gaz', z: 1, uret: function (r) {
    var ciftler = [['He', 4, '{CH4}', 16, 2], ['{CH4}', 16, '{SO2}', 64, 2], ['{H2}', 2, '{O2}', 32, 4], ['He', 4, '{SO2}', 64, 4], ['Ne', 20, '{SO3}', 80, 2]];
    var c = r.sec(ciftler), t1 = r.sec([10, 15, 20, 30, 40, 60]);
    var hafifVerili = r.f() < 0.5;
    var dogru = hafifVerili ? t1 * c[4] : t1 / c[4];
    var verilen = hafifVerili ? c[0] : c[2], istenen = hafifVerili ? c[2] : c[0];
    var cel = hafifVerili ? [t1 / c[4], t1 * c[4] * c[4], t1, t1 * c[4] / 2] : [t1 * c[4], t1 / (c[4] * c[4]), t1, t1 * 2 / c[4]];
    var o = kur(r, dogru, cel, function (x) { return S(x, 2); });
    return { m: 'Aynı sıcaklık ve basınçta belirli hacimdeki ' + verilen + ' gazı küçük bir delikten ' + t1 + ' saniyede efüzyonla çıkıyor.<br>Aynı koşullarda aynı hacimdeki ' + istenen + ' gazı kaç saniyede çıkar? (' + c[0] + ': ' + c[1] + ', ' + c[2] + ': ' + c[3] + ' g/mol)',
      s: o.s, d: o.d,
      c: 'Efüzyon süresi √M ile doğru orantılıdır: [[t_2|t_1]] = √([[M_2|M_1]]). √([[' + c[3] + '|' + c[1] + ']]) = ' + c[4] + '; istenen süre ' + S(dogru, 2) + ' s.' };
  } });

  H.uretecTanim('g-dalton', { konu: 't-gaz', z: 1, uret: function (r) {
    var a = r.int(1, 6), b = r.int(1, 6), yerine = r.f() < 0.5;
    var Pt = (a + b) * 0.2;
    var mHe = 0.4 * a, mO2 = 3.2 * b;
    var dogru = yerine ? 0.2 * a : 0.2 * b;
    var kutleKesri = yerine ? mHe / (mHe + mO2) * Pt : mO2 / (mHe + mO2) * Pt;
    var o = kur(r, dogru, [kutleKesri, yerine ? 0.2 * b : 0.2 * a, Pt / 2, Pt - dogru / 2], function (x) { return S(x, 2); });
    return { m: 'Bir kapta ' + S(mHe, 1) + ' g He ve ' + S(mO2, 1) + ' g {O2} gazları karışımının toplam basıncı ' + S(Pt, 2) + ' atm\'dir.<br>' + (yerine ? 'He' : '{O2}') + ' gazının kısmi basıncı kaç atm\'dir? (He: 4, O: 16)',
      s: o.s, d: o.d,
      c: 'n_{He} = ' + S(0.1 * a, 1) + ' mol, n_{O_2} = ' + S(0.1 * b, 1) + ' mol. P_i = X_i * P_t = [[' + S(0.1 * (yerine ? a : b), 1) + '|' + S(0.1 * (a + b), 1) + ']] * ' + S(Pt, 2) + ' = ' + S(dogru, 2) + ' atm. (Kütle kesri kullanılmaz.)' };
  } });

  H.uretecTanim('g-seyreltme', { konu: 't-cozelti', z: 2, uret: function (r) {
    var cozeltiler = [['HCl', 36.5, 36.5, 1.18], ['{HNO3}', 63, 63, 1.40], ['{H2SO4}', 98, 98, 1.84], ['NaOH', 40, 40, 1.43]];
    var c = r.sec(cozeltiler), x = r.sec([5, 10, 20, 25, 50]), V = r.sec([250, 500, 1000]);
    var Md = 10 * c[2] * c[3] / c[1];
    var dogru = Md * x / V;
    var o = kur(r, dogru, [Md * V / x / 1000, c[2] * c[3] * x / V, Md * x / (V + x), dogru * 10], function (v) { return S(v, 3); });
    return { m: 'Kütlece %' + S(c[2], 1) + '\'lik ve yoğunluğu ' + S(c[3], 2) + ' g/mL olan ' + c[0] + ' çözeltisinden ' + x + ' mL alınıp saf suyla ' + V + ' mL\'ye tamamlanıyor.<br>Son çözeltinin derişimi kaç M\'dir? (' + c[0] + ': ' + c[1] + ' g/mol)',
      s: o.s, d: o.d,
      c: 'Derişik çözelti: M = [[10 * % * d|M_A]] = [[10 * ' + S(c[2], 1) + ' * ' + S(c[3], 2) + '|' + c[1] + ']] = ' + S(Md, 2) + ' M. Seyreltme: M_2 = [[' + S(Md, 2) + ' * ' + x + '|' + V + ']] = ' + S(dogru, 3) + ' M.' };
  } });

  H.uretecTanim('g-bohr', { konu: 't-atom', z: 2, uret: function (r) {
    var turler = [['H', 1], ['{He^+}', 2], ['{Li^2+}', 3]];
    var t = r.sec(turler), n1 = r.int(1, 3), n2 = r.int(n1 + 1, Math.min(6, n1 + 3));
    function dE(a, b) { return 13.6 * t[1] * t[1] * (1 / (a * a) - 1 / (b * b)); }
    var dogru = dE(n1, n2);
    var cel = [13.6 * (1 / (n1 * n1) - 1 / (n2 * n2)), 13.6 * t[1] * t[1] / (n1 * n1), 13.6 * t[1] * (1 / (n1 * n1) - 1 / (n2 * n2)), dE(n1, n2 + 1), n1 > 1 ? dE(n1 - 1, n2) : dE(n1 + 1, n2 + 2)];
    var o = kur(r, dogru, cel, function (x) { return S(x, 2); });
    return { m: t[0] + ' türünde elektron n = ' + n2 + ' düzeyinden n = ' + n1 + ' düzeyine geçiyor.<br>Yayılan fotonun enerjisi kaç eV\'tir? (Bohr modeli; hidrojen için E_n = −[[13,6|n^2]] eV)',
      s: o.s, d: o.d,
      c: 'Tek elektronlu türde E_n = −13,6 * [[Z^2|n^2]] eV; Z = ' + t[1] + '. ΔE = 13,6 * ' + (t[1] * t[1]) + ' * ([[1|' + (n1 * n1) + ']] − [[1|' + (n2 * n2) + ']]) = ' + S(dogru, 2) + ' eV.' };
  } });

  H.uretecTanim('g-stok', { konu: 't-mol', z: 2, uret: function (r) {
    var tep = [
      { d: '2Al + 3{Cl2} -> 2{AlCl3}', A: ['Al', 27, 2], B: ['{Cl2}', 71, 3], P: ['{AlCl3}', 133.5, 2], v: 'Al: 27, Cl: 35,5' },
      { d: '{N2} + 3{H2} -> 2{NH3}', A: ['{N2}', 28, 1], B: ['{H2}', 2, 3], P: ['{NH3}', 17, 2], v: 'H: 1, N: 14' },
      { d: '4Fe + 3{O2} -> 2{Fe2O3}', A: ['Fe', 56, 4], B: ['{O2}', 32, 3], P: ['{Fe2O3}', 160, 2], v: 'O: 16, Fe: 56' },
      { d: '{CH4} + 2{O2} -> {CO2} + 2{H2O}', A: ['{CH4}', 16, 1], B: ['{O2}', 32, 2], P: ['{CO2}', 44, 1], v: 'H: 1, C: 12, O: 16' },
      { d: '{CaCO3} + 2HCl -> {CaCl2} + {H2O} + {CO2}', A: ['{CaCO3}', 100, 1], B: ['HCl', 36.5, 2], P: ['{CO2}', 44, 1], v: 'C: 12, O: 16, Cl: 35,5, Ca: 40' }
    ];
    var t = r.sec(tep), nA, nB, g = 0;
    do { nA = r.int(1, 8) * 0.1; nB = r.int(1, 8) * 0.1; g++; } while (Math.abs(nA / t.A[2] - nB / t.B[2]) < 1e-9 && g < 30);
    var oranA = nA / t.A[2], oranB = nB / t.B[2];
    var sinir = oranA < oranB ? 'A' : 'B', kat = Math.min(oranA, oranB);
    var dogru = kat * t.P[2] * t.P[1];
    var yanlisSinir = Math.max(oranA, oranB) * t.P[2] * t.P[1];
    var o = kur(r, dogru, [yanlisSinir, (nA + nB) / 2 * t.P[1], kat * t.P[1], dogru / 2], function (x) { return S(x, 2); });
    var mA = nA * t.A[1], mB = nB * t.B[1];
    return { m: t.d + '<br>tepkimesine göre ' + S(mA, 2) + ' g ' + t.A[0] + ' ile ' + S(mB, 2) + ' g ' + t.B[0] + ' tam verimle tepkimeye giriyor.<br>En çok kaç gram ' + t.P[0] + ' oluşur? (' + t.v + ')',
      s: o.s, d: o.d,
      c: 'n(' + t.A[0] + ') = ' + S(nA, 1) + ' mol, n(' + t.B[0] + ') = ' + S(nB, 1) + ' mol. mol/katsayı oranları ' + S(oranA, 3) + ' ve ' + S(oranB, 3) + '; sınırlayıcı ' + (sinir === 'A' ? t.A[0] : t.B[0]) + '. Ürün: ' + S(kat * t.P[2], 3) + ' mol * ' + t.P[1] + ' = ' + S(dogru, 2) + ' g.' };
  } });

  /* ================= ANALİTİK ================= */
  H.uretecTanim('g-ph-asit', { konu: 'a-asitbaz', z: 2, uret: function (r) {
    var a = r.sec([1, 2, 3, 4, 5]), q = r.sec([1, 2]), p = r.int(q + 4, q + 6);
    if ((p + q) % 2) p++;
    var Ka = a * a * Math.pow(10, -p), C = Math.pow(10, -q), k = (p + q) / 2;
    var H3O = a * Math.pow(10, -k), pH = k - LOG[a];
    var yanlis1 = -Math.log10(Ka * C), yanlis2 = q, yanlis3 = p - 2 * Math.log10(a);
    var o = kur(r, pH, [yanlis1, yanlis2, yanlis3, pH + 1, pH - 0.5], function (x) { return SS(x, 2); }, function (d, i) { return d + 0.3 * i * (i % 2 ? 1 : -1); });
    return { m: 'K_a = ' + BL(Ka) + ' olan bir HA asidinin ' + SS(C, q + 1) + ' M sulu çözeltisinin pH\'si kaçtır?' + logNot(a),
      s: o.s, d: o.d,
      c: '[{H3O^+}] = √(K_a C) = √(' + BL(Ka) + ' * ' + SS(C, q + 1) + ') = ' + BL(H3O) + ' M; iyonlaşma %' + S(100 * H3O / C, 1) + ' olduğundan yaklaşım geçerli. pH = ' + k + (a > 1 ? ' − log ' + a : '') + ' = ' + SS(pH, 2) + '.' };
  } });

  H.uretecTanim('g-ph-tuz', { konu: 'a-asitbaz', z: 2, uret: function (r) {
    var a = r.sec([1, 2, 5]), n = r.int(4, 6), C = r.sec([0.1, 0.01]);
    var OH = a * Math.pow(10, -n), Kb = OH * OH / C, Ka = 1e-14 / Kb;
    var pOH = n - LOG[a], pH = 14 - pOH;
    var o = kur(r, pH, [pOH, 7, 14 - pOH / 2, pH - 1, 14 + Math.log10(Math.sqrt(Ka * C))], function (x) { return SS(x, 2); }, function (d, i) { return d + 0.3 * i * (i % 2 ? 1 : -1); });
    return { m: 'K_a = ' + BL(Ka) + ' olan HA asidinin sodyum tuzu NaA\'nın ' + S(C, 2) + ' M sulu çözeltisinin pH\'si kaçtır?' + logNot(a),
      s: o.s, d: o.d,
      c: '{A^-} hidrolize uğrar: K_b = [[K_w|K_a]] = ' + BL(Kb) + '. [{OH^-}] = √(K_b C) = ' + BL(OH) + ' M; pOH = ' + S(pOH, 2) + ', pH = ' + S(pH, 2) + '.' };
  } });

  H.uretecTanim('g-tampon', { konu: 'a-tampon', z: 2, uret: function (r) {
    var ciftler = [['{CH3COOH}', '{CH3COONa}', 4.74, 'asetik asit/asetat'], ['HCOOH', 'HCOONa', 3.75, 'formik asit/formiat'], ['{NH4Cl}', '{NH3}', 9.26, 'amonyum/amonyak'], ['{NaH2PO4}', '{Na2HPO4}', 7.21, 'dihidrojen fosfat/hidrojen fosfat']];
    var c = r.sec(ciftler);
    var sonlar = [[3, 1], [1, 3], [2, 1], [1, 2], [4, 1], [1, 4], [2, 2], [3, 3]];
    var son, ekAsit, u, A0, HA0, g = 0;
    do { son = r.sec(sonlar); ekAsit = r.f() < 0.5; u = r.int(1, 2); A0 = ekAsit ? son[0] + u : son[0] - u; HA0 = ekAsit ? son[1] - u : son[1] + u; g++; } while ((A0 < 1 || HA0 < 1) && g < 40);
    var oran = son[0] / son[1], pH = c[2] + Math.log10(oran);
    var logT = { 1: 0, 3: 0.48, 2: 0.30, 4: 0.60 };
    var pHyuv = c[2] + (son[0] >= son[1] ? logT[Math.round(son[0] / son[1])] || 0 : -(logT[Math.round(son[1] / son[0])] || 0));
    var once = c[2] + Math.log10(A0 / HA0);
    var o = kur(r, pHyuv, [once, c[2] - (pHyuv - c[2]), c[2], pHyuv + (ekAsit ? 0.3 : -0.3)], function (x) { return SS(x, 2); }, function (d, i) { return d + 0.15 * i * (i % 2 ? 1 : -1); });
    var eklenen = ekAsit ? 'HCl' : 'NaOH';
    return { m: '1,0 L çözeltide ' + S(HA0 * 0.01, 2) + ' mol ' + c[0] + ' ve ' + S(A0 * 0.01, 2) + ' mol ' + c[1] + ' bulunmaktadır. Çözeltiye hacim değişmeden ' + S(u * 0.01, 2) + ' mol ' + eklenen + ' ekleniyor.<br>Son çözeltinin pH\'si kaçtır? (' + c[3] + ' için pK_a = ' + S(c[2], 2) + '; log 2 = 0,30; log 3 = 0,48)',
      s: o.s, d: o.d,
      c: eklenen + (ekAsit ? ' bazik bileşeni asidik bileşene dönüştürür' : ' asidik bileşeni bazik bileşene dönüştürür') + ': asit ' + S(son[1] * 0.01, 2) + ' mol, baz ' + S(son[0] * 0.01, 2) + ' mol. pH = ' + S(c[2], 2) + ' + log [[' + son[0] + '|' + son[1] + ']] = ' + SS(pHyuv, 2) + '.' };
  } });

  H.uretecTanim('g-titrasyon', { konu: 'a-titrasyon', z: 3, uret: function (r) {
    var p = r.sec([4, 5, 6]), q = r.sec([1, 2]);
    if ((p + q) % 2) q = q === 1 ? 2 : 1;
    if ((p + q) % 2) p = p === 6 ? 5 : p + 1;
    var Ka = Math.pow(10, -p), Ceq = Math.pow(10, -q), Ca = 2 * Ceq, V = r.sec([20, 25, 50]);
    var pOH = (14 - p + q) / 2, pH = 14 - pOH;
    var o = kur(r, pH, [7, p, pH + 1, pH - 2, 14 - (14 - p + Math.log10(1 / Ca)) / 2], function (x) { return SS(x, 2); }, function (d, i) { return d + 0.5 * i * (i % 2 ? 1 : -1); });
    return { m: V + ',0 mL ' + S(Ca, 3) + ' M zayıf HA asidi (K_a = ' + BL(Ka) + ') aynı derişimdeki NaOH ile titre ediliyor.<br>Eşdeğerlik noktasındaki pH kaçtır?',
      s: o.s, d: o.d,
      c: 'Eşdeğerlikte ' + V + ',0 mL NaOH harcanır; toplam hacim ' + (2 * V) + ' mL, [{A^-}] = ' + S(Ceq, 3) + ' M. K_b = [[K_w|K_a]] = ' + BL(1e-14 / Ka) + '; [{OH^-}] = √(K_b C) = ' + BL(Math.pow(10, -pOH)) + ' M. pOH = ' + pOH + ', pH = ' + SS(pH, 2) + '. (Seyrelmeyi unutmamak gerekir.)' };
  } });

  H.uretecTanim('g-ksp', { konu: 'a-ksp', z: 2, uret: function (r) {
    var tip = r.sec(['AB', 'AB2']), a = r.sec([1, 2, 3, 5]), n = r.int(3, 6);
    var s = a * Math.pow(10, -n), Ksp = tip === 'AB' ? s * s : 4 * s * s * s;
    var formul = tip === 'AB' ? '{MX}' : '{MX2}';
    var cel = tip === 'AB' ? [Ksp / 2, Math.sqrt(Ksp / 4), 2 * s, Math.cbrt(Ksp)] : [Math.sqrt(Ksp), Math.cbrt(Ksp), 2 * s, Math.sqrt(Ksp / 4)];
    var o = kur(r, s, cel, function (x) { return BL(x, 2); });
    return { m: 'Az çözünen ' + formul + ' tuzunun belirli sıcaklıktaki çözünürlük çarpımı K_{çç} = ' + BL(Ksp, 2) + '\'tir.<br>Tuzun bu sıcaklıkta saf sudaki molar çözünürlüğü kaç M\'dir?',
      s: o.s, d: o.d,
      c: tip === 'AB' ? 'K_{çç} = s^2 → s = √(' + BL(Ksp) + ') = ' + BL(s) + ' M.' : '{MX2} <=> {M^2+} + 2{X^-}: K_{çç} = s(2s)^2 = 4s^3 → s = ∛([[' + BL(Ksp) + '|4]]) = ' + BL(s) + ' M.' };
  } });

  H.uretecTanim('g-ortak-iyon', { konu: 'a-ksp', z: 2, uret: function (r) {
    var k = r.sec([1.2, 1.8, 2.0, 3.2, 5.0, 8.0]), m = r.int(10, 13), C = r.sec([0.1, 0.01, 0.2]);
    var Ksp = k * Math.pow(10, -m), s = Ksp / (C * C);
    var o = kur(r, s, [Ksp / C, Ksp / (2 * C * C), Math.cbrt(Ksp / 4), Ksp / (4 * C * C)], function (x) { return BL(x, 2); });
    return { m: '{MX2} tuzu için K_{çç} = ' + BL(Ksp) + '\'dir.<br>{MX2}\'nin ' + S(C, 2) + ' M NaX çözeltisindeki molar çözünürlüğü kaç M\'dir?',
      s: o.s, d: o.d,
      c: '[{X^-}] ≈ ' + S(C, 2) + ' M (ortak iyon). s = [{M^2+}] = [[K_{çç}|[X^−]^2]] = [[' + BL(Ksp) + '|(' + S(C, 2) + ')^2]] = ' + BL(s) + ' M.' };
  } });

  H.uretecTanim('g-gravimetri', { konu: 'a-cokturme', z: 2, uret: function (r) {
    var d = r.sec([
      { an: 'Cl', Ma: 35.45, cok: 'AgCl', Mc: 143.32, f: 1 },
      { an: 'S', Ma: 32.06, cok: '{BaSO4}', Mc: 233.39, f: 1 },
      { an: 'Fe', Ma: 55.85, cok: '{Fe2O3}', Mc: 159.69, f: 2 },
      { an: 'Ca', Ma: 40.08, cok: 'CaO', Mc: 56.08, f: 1 }
    ]);
    var n, mc, ms, yuz, g = 0;
    do { n = r.int(2, 9) * 0.001; ms = r.sec([0.4000, 0.5000, 0.6000, 0.8000, 1.0000]); yuz = n * d.f * d.Ma / ms * 100; g++; } while ((yuz > 90 || yuz < 5) && g < 60);
    mc = n * d.Mc;
    var o = kur(r, yuz, [n * d.Ma / ms * 100, mc / ms * 100, yuz / 2, n * d.f * d.Mc / ms * 100], function (x) { return S(x, 2); });
    return { m: SS(ms, 4) + ' g numunedeki ' + d.an + ', ' + d.cok + ' olarak çöktürülüp tartılıyor ve ' + SS(mc, 4) + ' g çökelek elde ediliyor.<br>Numunedeki ' + d.an + '\'nin kütlece yüzdesi kaçtır? (' + d.cok + ': ' + d.Mc + ' g/mol; ' + d.an + ': ' + d.Ma + ' g/mol)',
      s: o.s, d: o.d,
      c: 'n(' + d.cok + ') = [[' + SS(mc, 4) + '|' + d.Mc + ']] = ' + SS(n, 4) + ' mol; her birim ' + d.f + ' ' + d.an + ' içerir. m(' + d.an + ') = ' + SS(n * d.f * d.Ma, 4) + ' g; % = ' + S(yuz, 2) + '.' };
  } });

  H.uretecTanim('g-sertlik', { konu: 'a-edta', z: 1, uret: function (r) {
    var C = r.sec([0.0100, 0.0200, 0.0050]), V = r.int(4, 24) + r.sec([0, 0.5]), Vs = r.sec([50.0, 100.0]);
    var ppm = C * V * 100.09 * 1000 / Vs;
    var o = kur(r, ppm, [ppm / 10, ppm * 10, C * V * 40.08 * 1000 / Vs, ppm / 2], function (x) { return S(x, 1); });
    return { m: SS(Vs, 1) + ' mL su numunesi pH 10\'da EBT indikatörlüğünde ' + SS(C, 4) + ' M EDTA ile titre ediliyor ve ' + SS(V, 2) + ' mL harcanıyor.<br>Suyun toplam sertliği kaç mg/L {CaCO3}\'tür? ({CaCO3}: 100,09 g/mol)',
      s: o.s, d: o.d,
      c: 'n(EDTA) = ' + SS(C, 4) + ' * ' + SS(V, 2) + ' = ' + SS(C * V, 4) + ' mmol = n(Ca + Mg). {CaCO3}: ' + SS(C * V * 100.09, 3) + ' mg / ' + SS(Vs, 1) + ' mL → ' + S(ppm, 1) + ' mg/L.' };
  } });

  H.uretecTanim('g-redoks-tit', { konu: 'a-redoks', z: 2, uret: function (r) {
    var t = r.sec([
      { ad: '{KMnO4}', an: '{Fe^2+}', k: 5, not: '{MnO4^-} + 5{Fe^2+} + 8{H^+} -> {Mn^2+} + 5{Fe^3+} + 4{H2O}' },
      { ad: '{K2Cr2O7}', an: '{Fe^2+}', k: 6, not: '{Cr2O7^2-} + 6{Fe^2+} + 14{H^+} -> 2{Cr^3+} + 6{Fe^3+} + 7{H2O}' },
      { ad: '{KMnO4}', an: '{C2O4^2-}', k: 2.5, not: '2{MnO4^-} + 5{C2O4^2-} + 16{H^+} -> 2{Mn^2+} + 10{CO2} + 8{H2O}' }
    ]);
    var Ct = r.sec([0.0100, 0.0200, 0.0250]), Vt = r.int(10, 30), Va = r.sec([20.00, 25.00, 50.00]);
    var dogru = Ct * Vt * t.k / Va;
    var o = kur(r, dogru, [Ct * Vt / Va, Ct * Vt / (t.k * Va), dogru * 2, Ct * Va * t.k / Vt], function (x) { return SS(x, 4); });
    return { m: SS(Va, 2) + ' mL ' + t.an + ' çözeltisi asidik ortamda ' + SS(Ct, 4) + ' M ' + t.ad + ' çözeltisiyle titre ediliyor ve ' + SS(Vt, 2) + ' mL harcanıyor.<br>Çözeltideki ' + t.an + ' derişimi kaç M\'dir?',
      s: o.s, d: o.d,
      c: 'Tepkime: ' + t.not + '. n(' + t.ad + ') = ' + SS(Ct * Vt, 4) + ' mmol; n(' + t.an + ') = ' + S(t.k, 1) + ' * ' + SS(Ct * Vt, 4) + ' = ' + SS(Ct * Vt * t.k, 4) + ' mmol. Derişim = ' + SS(dogru, 4) + ' M.' };
  } });

  H.uretecTanim('g-beer', { konu: 'a-enstrumantal', z: 1, uret: function (r) {
    var T = r.sec([[10, 1.00], [1, 2.00], [50, 0.30], [25, 0.60], [20, 0.70]]), eps = r.sec([1.0e3, 2.0e3, 5.0e3, 1.0e4, 2.0e4]), b = r.sec([1.0, 2.0]);
    var c = T[1] / (eps * b);
    var o = kur(r, c, [T[0] / 100 / (eps * b), T[1] * eps * b, c / b / b, (1 - T[0] / 100) / (eps * b)], function (x) { return BL(x, 2); });
    return { m: 'Molar soğurma katsayısı ' + BL(eps) + ' L/(mol * cm) olan bir maddenin çözeltisi ' + S(b, 1) + ' cm\'lik küvette %' + T[0] + ' geçirgenlik gösteriyor.<br>Çözeltinin derişimi kaç M\'dir? (log 2 = 0,30)',
      s: o.s, d: o.d,
      c: 'A = −log T = −log ' + S(T[0] / 100, 2) + ' = ' + S(T[1], 2) + '. c = [[A|εb]] = [[' + S(T[1], 2) + '|' + BL(eps) + ' * ' + S(b, 1) + ']] = ' + BL(c) + ' M.' };
  } });

  /* ================= ANORGANİK ================= */
  H.uretecTanim('g-birimhucre', { konu: 'n-katihal', z: 2, uret: function (r) {
    var m = r.sec([['Na', 22.99, 'HMK', 2, 429], ['K', 39.10, 'HMK', 2, 533], ['Fe', 55.85, 'HMK', 2, 287], ['Cr', 52.00, 'HMK', 2, 291], ['Cu', 63.55, 'YMK', 4, 361], ['Ag', 107.87, 'YMK', 4, 409], ['Al', 26.98, 'YMK', 4, 405], ['Ni', 58.69, 'YMK', 4, 352], ['Au', 196.97, 'YMK', 4, 408]]);
    var a3 = Math.pow(m[4] * 1e-10, 3);
    var d = m[3] * m[1] / (6.022e23 * a3);
    var yanlisZ = m[3] === 2 ? 4 : 2;
    var o = kur(r, d, [yanlisZ * m[1] / (6.022e23 * a3), m[1] / (6.022e23 * a3), d * 1.5, d / 2], function (x) { return S(x, 2); });
    var a3m = a3 / Math.pow(10, Math.floor(Math.log10(a3)));
    return { m: m[0] + ' metali ' + (m[2] === 'HMK' ? 'hacim merkezli kübik' : 'yüzey merkezli kübik') + ' yapıda kristallenir; birim hücre kenarı ' + m[4] + ' pm\'dir.<br>Metalin yoğunluğu yaklaşık kaç g/cm^3\'tür? (' + m[0] + ': ' + m[1] + ' g/mol; N_A = 6,022 * 10^{23}; a^3 = ' + S(a3m, 2) + ' * 10^{' + Math.floor(Math.log10(a3)) + '} cm^3)',
      s: o.s, d: o.d,
      c: (m[2] === 'HMK' ? 'HMK birim hücrede 2' : 'YMK birim hücrede 4') + ' atom vardır. d = [[Z M|N_A a^3]] = [[' + m[3] + ' * ' + m[1] + '|6,022 * 10^{23} * ' + S(a3m, 2) + ' * 10^{' + Math.floor(Math.log10(a3)) + '}]] ≈ ' + S(d, 2) + ' g/cm^3.' };
  } });

  H.uretecTanim('g-yariomur', { konu: 'n-nukleer', z: 1, uret: function (r) {
    var th = r.sec([2, 5, 8, 12, 15, 30]), birim = r.sec(['saat', 'gün', 'yıl']), n = r.int(2, 5), m0 = r.sec([16, 32, 48, 64, 80, 96, 160]);
    var kalanMi = r.f() < 0.6;
    if (kalanMi) {
      var dogru = m0 / Math.pow(2, n);
      var o = kur(r, dogru, [m0 / (2 * n), m0 / Math.pow(2, n - 1), m0 / Math.pow(2, n + 1), m0 - m0 / Math.pow(2, n)], function (x) { return S(x, 2); });
      return { m: 'Yarı ömrü ' + th + ' ' + birim + ' olan bir radyoizotopun ' + m0 + ' g\'lık örneğinden ' + (n * th) + ' ' + birim + ' sonra kaç gram bozunmadan kalır?', s: o.s, d: o.d,
        c: (n * th) + ' ' + birim + ' = ' + n + ' yarı ömür. Kalan = ' + m0 + ' * ([[1|2]])^' + n + ' = ' + S(dogru, 2) + ' g.' };
    }
    var kalan = m0 / Math.pow(2, n);
    var o2 = kur(r, th, [n * th, th * 2, (n * th) / (n + 1), th / 2], function (x) { return S(x, 2); });
    return { m: 'Bir radyoizotopun ' + m0 + ' g\'lık örneğinin ' + (n * th) + ' ' + birim + ' sonunda ' + S(kalan, 2) + ' g\'ı bozunmadan kalıyor.<br>İzotopun yarı ömrü kaç ' + birim + '\'dir?', s: o2.s, d: o2.d,
      c: 'Kalan kesir [[' + S(kalan, 2) + '|' + m0 + ']] = ([[1|2]])^' + n + ' → ' + n + ' yarı ömür geçmiştir. t_{½} = [[' + (n * th) + '|' + n + ']] = ' + th + ' ' + birim + '.' };
  } });

  /* ================= ORGANİK ================= */
  H.uretecTanim('g-dbe', { konu: 'o-spektro', z: 1, uret: function (r) {
    var c, n, x, o2, dbe, h, g = 0;
    do { c = r.int(4, 10); n = r.sec([0, 0, 1]); x = r.sec([0, 0, 1, 2]); o2 = r.sec([0, 1, 2]); dbe = r.int(0, 6); h = 2 * c + 2 + n - x - 2 * dbe; g++; } while (h < 2 && g < 50);
    var form = 'C_{' + c + '}H_{' + h + '}' + (n ? 'N' : '') + (o2 ? (o2 > 1 ? 'O_{' + o2 + '}' : 'O') : '') + (x ? (x > 1 ? 'Cl_{' + x + '}' : 'Cl') : '');
    var o = kur(r, dbe, [dbe + 1, Math.max(0, dbe - 1), (2 * c + 2 - h) / 2, (2 * c + 2 + n + x - h) / 2], function (v) { return S(v, 1); }, function (d, i) { return d + i; });
    return { m: form + ' molekül formülüne sahip bir bileşiğin doymamışlık derecesi (halka + π bağı sayısı) kaçtır?', s: o.s, d: o.d,
      c: 'DBE = [[2C + 2 + N − H − X|2]] = [[2 * ' + c + ' + 2 + ' + n + ' − ' + h + ' − ' + x + '|2]] = ' + dbe + '. Oksijen hesaba girmez; halojen H gibi sayılır.' };
  } });

  /* ================= FİZİKOKİMYA ================= */
  H.uretecTanim('g-hess', { konu: 'f-termo1', z: 2, uret: function (r) {
    var yak = r.sec([
      { ad: '{CH4}(g)', f: -75, M: 16, C: 1, H: 4, O: 0 },
      { ad: '{C2H6}(g)', f: -85, M: 30, C: 2, H: 6, O: 0 },
      { ad: '{C3H8}(g)', f: -104, M: 44, C: 3, H: 8, O: 0 },
      { ad: '{C2H5OH}(s)', f: -278, M: 46, C: 2, H: 6, O: 1 },
      { ad: '{CH3OH}(s)', f: -239, M: 32, C: 1, H: 4, O: 1 },
      { ad: '{C2H2}(g)', f: 227, M: 26, C: 2, H: 2, O: 0 }
    ]);
    var dHc = yak.C * (-394) + (yak.H / 2) * (-286) - yak.f;
    var n = r.int(1, 5) * 0.1, m = n * yak.M;
    var q = -dHc * n;
    var o = kur(r, q, [(-dHc - 2 * yak.f) * n, -dHc, (yak.C * 394 + yak.H / 2 * 286) * n, q * 2], function (x) { return S(x, 1); });
    var O2 = yak.C + yak.H / 4 - yak.O / 2;
    return { m: 'Standart oluşum entalpileri (kJ/mol): ' + yak.ad + ' ' + (yak.f > 0 ? '+' : '') + yak.f + '; {CO2}(g) −394; {H2O}(s) −286.<br>' + S(m, 1) + ' g ' + yak.ad + ' standart koşullarda tamamen yakıldığında ({CO2}(g) ve {H2O}(s) oluşur) kaç kJ ısı açığa çıkar? (H: 1, C: 12, O: 16)',
      s: o.s, d: o.d,
      c: 'Yanma: ' + yak.ad.replace(/\(.\)/, '') + ' + ' + S(O2, 1) + '{O2} -> ' + yak.C + '{CO2} + ' + (yak.H / 2) + '{H2O}. ΔH°_y = [' + yak.C + '(−394) + ' + (yak.H / 2) + '(−286)] − (' + yak.f + ') = ' + S(dHc, 0) + ' kJ/mol. ' + S(n, 1) + ' mol için açığa çıkan ısı ' + S(q, 1) + ' kJ.' };
  } });

  H.uretecTanim('g-gibbs', { konu: 'f-termo2', z: 2, uret: function (r) {
    var T = r.sec([300, 400, 500, 600, 800, 1000]), dS = r.sec([80, 100, 120, 150, 200, 250]);
    var isaret = r.sec([1, -1]);
    var dH = isaret * T * dS / 1000; dS = isaret * dS;
    var mod = r.f() < 0.5;
    if (mod) {
      var dogru = isaret > 0 ? 'T > ' + T + ' K' : 'T < ' + T + ' K';
      var sec = H.metinSecenek(r, dogru, [isaret > 0 ? 'T < ' + T + ' K' : 'T > ' + T + ' K', 'Her sıcaklıkta', 'Hiçbir sıcaklıkta', 'T > ' + S(T / 1000, 1) + ' K']);
      return { m: 'Bir tepkime için ΔH° = ' + (dH > 0 ? '+' : '') + S(dH, 1) + ' kJ ve ΔS° = ' + (dS > 0 ? '+' : '') + dS + ' J/K\'dir (sıcaklıkla değişmiyor).<br>Tepkime hangi sıcaklık aralığında kendiliğinden gerçekleşir?', s: sec.s, d: sec.d,
        c: 'ΔG = ΔH − TΔS = 0 için T = [[ΔH|ΔS]] = [[' + S(dH * 1000, 0) + ' J|' + dS + ' J/K]] = ' + T + ' K. ' + (isaret > 0 ? 'ΔH > 0 ve ΔS > 0: yüksek sıcaklıkta TΔS baskın, T > ' + T + ' K.' : 'ΔH < 0 ve ΔS < 0: düşük sıcaklıkta ΔH baskın, T < ' + T + ' K.') };
    }
    var T2 = r.sec([298, 350, 450, 700]);
    var dG = dH - T2 * dS / 1000;
    var o = kur(r, dG, [dH - T2 * dS, dH + T2 * dS / 1000, -dG, dH], function (x) { return S(x, 1); });
    return { m: 'Bir tepkime için ΔH° = ' + (dH > 0 ? '+' : '') + S(dH, 1) + ' kJ ve ΔS° = ' + (dS > 0 ? '+' : '') + dS + ' J/K\'dir.<br>Tepkimenin ' + T2 + ' K\'deki ΔG° değeri kaç kJ\'dür? (ΔH° ve ΔS° sıcaklıkla değişmiyor)', s: o.s, d: o.d,
      c: 'ΔG° = ΔH° − TΔS° = ' + S(dH, 1) + ' − ' + T2 + ' * (' + S(dS / 1000, 3) + ') = ' + S(dG, 1) + ' kJ. (ΔS J/K\'den kJ/K\'ye çevrilmelidir.)' };
  } });

  H.uretecTanim('g-denge-g', { konu: 'f-denge', z: 1, uret: function (r) {
    var n = r.sec([-6, -4, -3, -2, 2, 3, 4, 6]);
    var dG = -5.71 * n;
    if (r.f() < 0.5) {
      var o = kur(r, dG, [-dG, 5.71 * n / 2.303, dG / 10, -5.71 * n * 2.303], function (x) { return S(x, 1); });
      return { m: 'Bir tepkimenin 298 K\'deki denge sabiti K = ' + BL(Math.pow(10, n)) + '\'dir.<br>Tepkimenin standart Gibbs serbest enerjisi değişimi kaç kJ\'dür? (298 K\'de 2,303RT = 5,71 kJ/mol)', s: o.s, d: o.d,
        c: 'ΔG° = −2,303RT log K = −5,71 * (' + n + ') = ' + S(dG, 1) + ' kJ. K ' + (n > 0 ? '> 1 olduğundan ΔG° negatiftir.' : '< 1 olduğundan ΔG° pozitiftir.') };
    }
    var dogru = Math.pow(10, n);
    var o2 = kur(r, dogru, [Math.pow(10, -n), Math.pow(10, n / 2), Math.pow(10, n + 1), Math.exp(n)], function (x) { return BL(x, 2); });
    return { m: 'Bir tepkime için 298 K\'de ΔG° = ' + (dG > 0 ? '+' : '') + S(dG, 2) + ' kJ\'dür.<br>Tepkimenin bu sıcaklıktaki denge sabiti kaçtır? (298 K\'de 2,303RT = 5,71 kJ/mol)', s: o2.s, d: o2.d,
      c: 'log K = −[[ΔG°|2,303RT]] = −[[' + S(dG, 2) + '|5,71]] = ' + n + ' → K = ' + BL(dogru) + '.' };
  } });

  H.uretecTanim('g-kinetik1', { konu: 'f-kinetik', z: 1, uret: function (r) {
    var th = r.sec([10, 15, 20, 30, 40, 50]), n = r.int(1, 4), C0 = r.sec([0.80, 0.64, 0.96, 1.60, 0.48]);
    var dogru = C0 / Math.pow(2, n);
    var o = kur(r, dogru, [C0 / (2 * n), C0 - C0 / Math.pow(2, n), C0 / Math.pow(2, n + 1), C0 * (1 - 0.5 * n / 4)], function (x) { return S(x, 3); });
    return { m: 'Birinci dereceden bir tepkimenin hız sabiti k = [[0,693|' + th + ' dk]]\'dir (yarılanma süresi ' + th + ' dk). Tepkenin başlangıç derişimi ' + S(C0, 2) + ' M\'dir.<br>' + (n * th) + ' dakika sonra tepkenin derişimi kaç M olur?', s: o.s, d: o.d,
      c: 't_{½} = [[0,693|k]] = ' + th + ' dk; ' + (n * th) + ' dk = ' + n + ' yarılanma süresi. [A] = ' + S(C0, 2) + ' * ([[1|2]])^' + n + ' = ' + S(dogru, 3) + ' M.' };
  } });

  H.uretecTanim('g-arrhenius', { konu: 'f-kinetik', z: 3, uret: function (r) {
    var oran = r.sec([[2, 0.693], [3, 1.10], [4, 1.39], [10, 2.30]]), Tc = r.sec([[300, 310], [300, 320], [298, 308], [310, 330], [350, 400]]);
    var fark = 1 / Tc[0] - 1 / Tc[1];
    var Ea = 8.314 * oran[1] / fark / 1000;
    var o = kur(r, Ea, [Ea / 2.303, Ea * 2, 8.314 * oran[1] / (Tc[1] - Tc[0]) / 1000, Ea / 2], function (x) { return S(x, 1); });
    var farkM = fark / Math.pow(10, Math.floor(Math.log10(fark)));
    return { m: 'Bir tepkimenin hız sabiti sıcaklık ' + Tc[0] + ' K\'den ' + Tc[1] + ' K\'ye çıkarıldığında ' + oran[0] + ' katına çıkıyor.<br>Tepkimenin aktivasyon enerjisi yaklaşık kaç kJ/mol\'dür? (R = 8,314 J/(mol * K); ln ' + oran[0] + ' = ' + S(oran[1], 3) + '; [[1|' + Tc[0] + ']] − [[1|' + Tc[1] + ']] = ' + S(farkM, 3) + ' * 10^{' + Math.floor(Math.log10(fark)) + '} K^{-1})', s: o.s, d: o.d,
      c: 'ln[[k_2|k_1]] = [[E_a|R]]([[1|T_1]] − [[1|T_2]]) → E_a = [[8,314 * ' + S(oran[1], 3) + '|' + S(farkM, 3) + ' * 10^{' + Math.floor(Math.log10(fark)) + '}]] ≈ ' + S(Ea * 1000, 0) + ' J/mol = ' + S(Ea, 1) + ' kJ/mol.' };
  } });

  H.uretecTanim('g-nernst', { konu: 'f-elektro', z: 2, uret: function (r) {
    var h = r.sec([
      { an: 'Zn', ai: '{Zn^2+}', kat: 'Cu', ki: '{Cu^2+}', E: 1.10, us: 1 },
      { an: 'Fe', ai: '{Fe^2+}', kat: 'Cu', ki: '{Cu^2+}', E: 0.78, us: 1 },
      { an: 'Zn', ai: '{Zn^2+}', kat: 'Ag', ki: '{Ag^+}', E: 1.56, us: 2 },
      { an: 'Cu', ai: '{Cu^2+}', kat: 'Ag', ki: '{Ag^+}', E: 0.46, us: 2 }
    ]);
    var a = r.int(0, 3), k = r.int(0, 2);
    var logQ = -a + h.us * k; // Q = [anot iyonu]/[katot iyonu]^us; [anot] = 10^-a, [katot] = 10^-k
    var E = h.E - 0.0296 * logQ;
    var o = kur(r, E, [h.E, h.E + 0.0296 * logQ, h.E - 0.0592 * logQ, h.E - 0.0296 * (-a + k)], function (x) { return S(x, 2); }, function (d, i) { return d + 0.03 * i * (i % 2 ? 1 : -1); });
    return { m: h.an + ' | ' + h.ai + ' (' + BL(Math.pow(10, -a)) + ' M) || ' + h.ki + ' (' + BL(Math.pow(10, -k)) + ' M) | ' + h.kat + ' hücresinin standart potansiyeli ' + S(h.E, 2) + ' V\'tur.<br>Hücrenin 25 °C\'deki potansiyeli yaklaşık kaç V\'tur?', s: o.s, d: o.d,
      c: 'Hücre tepkimesinde n = 2. Q = [[[' + h.ai + ']|[' + h.ki + ']' + (h.us > 1 ? '^2' : '') + ']] = 10^{' + logQ + '}. E = E° − [[0,0592|2]] log Q = ' + S(h.E, 2) + ' − 0,0296 * (' + logQ + ') = ' + S(E, 2) + ' V.' };
  } });

  H.uretecTanim('g-faraday', { konu: 'f-elektro', z: 1, uret: function (r) {
    var m = r.sec([['{Cu^2+}', 'bakır', 63.5, 2], ['{Ag^+}', 'gümüş', 108, 1], ['{Ni^2+}', 'nikel', 59, 2], ['{Zn^2+}', 'çinko', 65, 2], ['{Al^3+}', 'alüminyum', 27, 3]]);
    var k = r.int(1, 10), I = r.sec([0.5, 2.5, 5.0]);
    var ne = k * 0.01, t = ne * 96500 / I;
    var kut = ne / m[3] * m[2];
    var o = kur(r, kut, [ne * m[2], ne * m[3] * m[2], kut * 2, kut / 2], function (x) { return S(x, 3); });
    return { m: m[0] + ' iyonları içeren bir çözeltiden ' + S(I, 1) + ' A\'lik akım ' + S(t, 0) + ' saniye geçiriliyor.<br>Katotta toplanan ' + m[1] + ' kaç gramdır? (' + m[1].charAt(0).toUpperCase() + m[1].slice(1) + ': ' + m[2] + ' g/mol; F = 96 500 C/mol)', s: o.s, d: o.d,
      c: 'q = I * t = ' + S(I, 1) + ' * ' + S(t, 0) + ' = ' + S(I * t, 0) + ' C = ' + S(ne, 2) + ' mol e^−. Her iyon ' + m[3] + ' elektron alır: ' + S(ne / m[3], 4) + ' mol * ' + m[2] + ' = ' + S(kut, 3) + ' g.' };
  } });

  H.uretecTanim('g-koligatif', { konu: 'f-cozelti', z: 1, uret: function (r) {
    var ct = r.sec([['glikoz', 1], ['NaCl', 2], ['{CaCl2}', 3], ['{Na2SO4}', 3], ['{AlCl3}', 4]]), m = r.sec([0.05, 0.10, 0.20, 0.25, 0.50]);
    var donma = r.f() < 0.5, K = donma ? 1.86 : 0.52;
    var dT = ct[1] * K * m, dogru = donma ? -dT : 100 + dT;
    var cel = donma ? [-K * m, dT, -(ct[1] + 1) * K * m, -ct[1] * 0.52 * m] : [100 + K * m, 100 - dT, 100 + (ct[1] + 1) * K * m, 100 + ct[1] * 1.86 * m];
    var o = kur(r, dogru, cel, function (x) { return S(x, 3); });
    return { m: m.toFixed(2).replace('.', ',') + ' molal ' + ct[0] + ' sulu çözeltisinin 1 atm\'deki ' + (donma ? 'donma' : 'kaynama') + ' noktası kaç °C\'dir? (Tam iyonlaşma; su için K_d = 1,86, K_k = 0,52 °C * kg/mol)', s: o.s, d: o.d,
      c: ct[0] + ' için i = ' + ct[1] + '. ΔT = i * K * m = ' + ct[1] + ' * ' + S(K, 2) + ' * ' + S(m, 2) + ' = ' + S(dT, 3) + ' °C; ' + (donma ? 'donma noktası ' : 'kaynama noktası ') + S(dogru, 3) + ' °C.' };
  } });

  H.uretecTanim('g-raoult', { konu: 'f-cozelti', z: 2, uret: function (r) {
    var p = r.sec([[120, 40], [100, 30], [90, 30], [150, 50], [80, 20]]), X = r.sec([0.20, 0.25, 0.40, 0.50, 0.60, 0.75]);
    var PA = X * p[0], PB = (1 - X) * p[1], Pt = PA + PB, y = PA / Pt;
    var o = kur(r, y, [X, PA / p[0], 1 - y, PA / (p[0] + p[1])], function (v) { return S(v, 2); }, function (d, i) { return Math.min(0.98, Math.max(0.02, d + 0.06 * i * (i % 2 ? 1 : -1))); });
    return { m: 'Belirli sıcaklıkta saf A sıvısının buhar basıncı ' + p[0] + ' torr, saf B sıvısınınki ' + p[1] + ' torr\'dur. A\'nın mol kesri ' + S(X, 2) + ' olan ideal A-B çözeltisi hazırlanıyor.<br>Çözeltiyle dengedeki buharda A\'nın mol kesri yaklaşık kaçtır?', s: o.s, d: o.d,
      c: 'P_A = ' + S(X, 2) + ' * ' + p[0] + ' = ' + S(PA, 1) + ' torr; P_B = ' + S(1 - X, 2) + ' * ' + p[1] + ' = ' + S(PB, 1) + ' torr; P_t = ' + S(Pt, 1) + ' torr. y_A = [[' + S(PA, 1) + '|' + S(Pt, 1) + ']] = ' + S(y, 2) + '.' };
  } });
})();
