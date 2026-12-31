/* IB Kimya · Reactivity 3 — mechanisms of chemical change (proton, electron, electron-sharing and electron-pair-sharing reactions) */
(function () {
  var T = function (en, tr) { return en + '<span class="tr">' + tr + '</span>'; };

  HZ.konuTanim({
    id: 'ib-r31', alan: 'r3', ad: 'R3.1 Proton transfer reactions',
    giris: ['Brønsted–Lowry acids and bases, conjugate pairs, pH and Kw, strong and weak acids, neutralization and (HL) Ka, Kb, buffers, salt solutions, pH curves and indicators.', 'Brønsted–Lowry asit ve bazları, eşlenik çiftler, pH ve Kw, kuvvetli ve zayıf asitler, nötrleşme ve (HL) Ka, Kb, tamponlar, tuz çözeltileri, titrasyon eğrileri ve indikatörler.'],
    ozet: [
      { b: 'Brønsted–Lowry acids and bases', m: [
        ['A Brønsted–Lowry acid is a proton donor; a base is a proton acceptor. A conjugate acid–base pair differs by one {H^+}: {NH4^+}/{NH3}, {H2O}/{OH^-}, {HCO3^-}/{CO3^2-}.', 'Brønsted–Lowry asidi proton verir, bazı proton alır. Eşlenik çift bir {H^+} ile farklılaşır.'],
        ['Amphiprotic species can both donate and accept a proton: {H2O}, {HCO3^-}, {HSO4^-}, {H2PO4^-}.', 'Amfiprotik türler hem proton verebilir hem alabilir.'],
        ['Acids react with metals (salt + {H2}), with metal oxides and hydroxides (salt + water) and with carbonates and hydrogencarbonates (salt + water + {CO2}).', 'Asitler metallerle tuz + {H2}; oksit ve hidroksitlerle tuz + su; karbonatlarla tuz + su + {CO2} verir.']
      ] },
      { b: 'pH, Kw, strong and weak acids', m: [
        ['pH = −log[{H3O^+}] and [{H3O^+}] = 10^{−pH}; a change of one pH unit is a tenfold change in [{H3O^+}].', 'pH = −log[{H3O^+}]; bir pH birimi derişimde 10 kat değişimdir.'],
        ['Kw = [{H3O^+}][{OH^-}] = 1.00 × 10^-14 at 298 K, so pH + pOH = 14.00. The ionization of water is endothermic: Kw increases with temperature and neutral water has pH < 7 above 25 °C.', 'Kw = 1,00 × 10^-14 (298 K); pH + pOH = 14,00. Suyun iyonlaşması endotermiktir: sıcaklık artınca Kw büyür, nötr su pH < 7 olur.'],
        ['Strong acids (HCl, {HNO3}, {H2SO4}) and strong bases (group 1 hydroxides, {Ba(OH)2}) ionize completely; weak acids ({CH3COOH}, {H2CO3}) and weak bases ({NH3}, amines) only partially. At equal concentrations a strong acid has a lower pH, a higher conductivity and reacts faster with metals and carbonates, but it needs the same amount of base for neutralization.', 'Kuvvetli asit ve bazlar tamamen, zayıflar kısmen iyonlaşır. Aynı derişimde kuvvetli asidin pH\'ı düşük, iletkenliği yüksek, tepkimesi hızlıdır; ama nötrleşme için aynı miktarda baz ister.']
      ] },
      { b: 'Neutralization and pH curves', m: [
        ['Neutralization is exothermic: {H^+}(aq) + {OH^-}(aq) -> {H2O}(l), ΔH ≈ −57 kJ mol^-1 for strong acids and bases.', 'Nötrleşme ekzotermiktir; kuvvetli asit ve bazlar için ΔH ≈ −57 kJ mol^-1.'],
        ['Strong acid–strong base titration curve: starts near pH 1, rises steeply from about pH 3 to 11 at the equivalence point (pH 7 at 298 K) and levels off near pH 13.', 'Kuvvetli asit–kuvvetli baz eğrisi: pH ~1\'den başlar, dönüm noktasında (pH 7) 3\'ten 11\'e dik yükselir, ~13\'te düzleşir.']
      ] },
      { b: 'Ka, Kb, buffers, salts and indicators', hl: true, m: [
        ['For HA <=> {H^+} + {A^-}: Ka = [{H^+}][{A^-}]/[HA] and pKa = −log Ka; a smaller pKa means a stronger acid. For a conjugate pair Ka × Kb = Kw, so pKa + pKb = 14.00 at 298 K.', 'Ka ve pKa; pKa küçükse asit kuvvetlidir. Eşlenik çiftte Ka × Kb = Kw.'],
        ['pH of a weak acid: [{H^+}] ≈ √(Ka × c), assuming the equilibrium [HA] equals the initial concentration c.', 'Zayıf asidin pH\'ı: [{H^+}] ≈ √(Ka × c).'],
        ['A buffer (weak acid + its conjugate base, or weak base + its conjugate acid) resists changes in pH when small amounts of acid or base are added: pH = pKa + log([{A^-}]/[HA]); at the half-equivalence point pH = pKa.', 'Tampon az asit ya da baz eklenince pH değişimine direnir: pH = pKa + log([A−]/[HA]); yarı dönüm noktasında pH = pKa.'],
        ['Salt solutions: {NH4Cl} is acidic, {CH3COONa} basic and NaCl neutral. In a weak acid–strong base titration the equivalence pH is above 7; the indicator\'s colour-change range must lie in the steep part of the curve (phenolphthalein 8.2–10.0; methyl orange 3.1–4.4 for strong acid–weak base).', 'Tuz çözeltileri: {NH4Cl} asidik, {CH3COONa} bazik, NaCl nötr. Zayıf asit–kuvvetli baz titrasyonunda dönüm noktası pH > 7; indikatörün dönüm aralığı eğrinin dik bölgesinde olmalı.']
      ] }
    ],
    formuller: [
      ['pH', 'pH = −log[{H3O^+}]', '[{H3O^+}] = 10^{−pH}', 'Ters işlem.'],
      ['Ionic product of water', 'Kw = [{H3O^+}][{OH^-}] = 1.00 × 10^-14', 'At 298 K; pH + pOH = 14.00.', '298 K\'de.'],
      ['Acid dissociation constant (HL)', 'Ka = [[[{H3O^+}][{A^-}]|[HA]]]', 'pKa = −log Ka; Ka × Kb = Kw.', 'Eşlenik çift bağıntısı.'],
      ['pH of a weak acid (HL)', '[{H3O^+}] ≈ √(Ka × c)', 'Valid when ionization is small.', 'İyonlaşma azsa geçerli.'],
      ['Buffer pH (HL)', 'pH = pKa + log [[[{A^-}]|[HA]]]', 'At half-equivalence pH = pKa.', 'Yarı dönüm noktasında pH = pKa.']
    ],
    tuzaklar: [
      ['Strength is the extent of ionization; pH also depends on concentration. A dilute strong acid can have a higher pH than a concentrated weak acid.', 'Kuvvet iyonlaşma derecesidir; pH derişime de bağlıdır.'],
      ['Treating {H2SO4} as fully ionized: [{H^+}] = 2c. For {Ba(OH)2}: [{OH^-}] = 2c.', '{H2SO4} için [H+] = 2c; {Ba(OH)2} için [OH−] = 2c.'],
      ['Neutral means [{H3O^+}] = [{OH^-}], not necessarily pH 7: at 50 °C neutral water has pH 6.6.', 'Nötr, [H3O+] = [OH−] demektir; her zaman pH 7 değildir.']
    ],
    ornekler: [
      { m: '25.0 cm^3 of 0.100 mol dm^-3 HCl is diluted to 250.0 cm^3. Calculate the pH before and after dilution.', mt: '25,0 cm^3 0,100 mol dm^-3 HCl 250,0 cm^3\'e seyreltiliyor. Seyreltmeden önceki ve sonraki pH\'ı hesaplayın.',
        a: [['Before: [{H3O^+}] = 0.100 → pH = 1.00', 'Önce pH 1,00.'], ['After: c = 0.100 × [[25.0|250.0]] = 0.0100 mol dm^-3 → pH = 2.00', 'Sonra pH 2,00.'], ['A tenfold dilution raises the pH of a strong acid by one unit.', 'On kat seyreltme pH\'ı bir birim artırır.']],
        c: '1.00 → 2.00' },
      { m: '(HL) Calculate the pH of 0.050 mol dm^-3 methanoic acid (Ka = 1.8 × 10^-4).', mt: '(HL) 0,050 mol dm^-3 metanoik asidin pH\'ını hesaplayın.',
        a: [['[{H^+}] ≈ √(Ka × c) = √(1.8 × 10^-4 × 0.050) = √(9.0 × 10^-6) = 3.0 × 10^-3 mol dm^-3', 'Yaklaşık formül.'], ['pH = −log(3.0 × 10^-3) = 2.52', 'pH = 2,52.']],
        c: 'pH = 2.52' }
    ],
    kartlar: [
      ['Define a Brønsted–Lowry base.', T('A proton (H^+) acceptor.', 'Proton alan tür.')],
      ['Conjugate base of {H2PO4^-}?', T('{HPO4^2-}', '{HPO4^2-}')],
      ['pH of 0.010 mol dm^-3 NaOH at 298 K?', T('pOH = 2.00 → pH = 12.00', 'pOH 2,00 → pH 12,00')],
      ['Why does Kw increase with temperature?', T('The ionization of water is endothermic.', 'Suyun iyonlaşması endotermiktir.')],
      ['(HL) pH at the half-equivalence point of a weak acid titration?', T('pH = pKa', 'pH = pKa')],
      ['(HL) Indicator for weak acid–strong base titration?', T('Phenolphthalein (8.2–10.0).', 'Fenolftalein.')]
    ],
    sorular: [
      { id: 'ib-r31-1', z: 2, m: 'In the reaction {HCO3^-}(aq) + {H2O}(l) <=> {H2CO3}(aq) + {OH^-}(aq), which two species act as Brønsted–Lowry acids?', s: ['{HCO3^-} and {H2CO3}', '{H2O} and {H2CO3}', '{HCO3^-} and {OH^-}', '{H2O} and {OH^-}'], d: 1,
        c: 'Forward: {H2O} donates {H^+} to {HCO3^-}. Reverse: {H2CO3} donates {H^+} to {OH^-}. Pairs: {H2CO3}/{HCO3^-} and {H2O}/{OH^-}.',
        mt: 'Verilen dengede hangi iki tür Brønsted–Lowry asidi olarak davranır?', ct: 'İleri yönde {H2O}, geri yönde {H2CO3} proton verir.' },
      { id: 'ib-r31-2', z: 2, m: 'What is the pH of a 0.0050 mol dm^-3 solution of barium hydroxide, {Ba(OH)2}, at 298 K?', s: ['2.00', '2.30', '11.70', '12.00'], d: 3,
        c: '[{OH^-}] = 2 × 0.0050 = 0.010 mol dm^-3 → pOH = 2.00 → pH = 12.00. 11.70 forgets the factor 2; 2.00 and 2.30 are pOH values.',
        mt: '298 K\'de 0,0050 mol dm^-3 {Ba(OH)2} çözeltisinin pH\'ı nedir?', ct: '[OH−] = 0,010 → pOH = 2,00 → pH = 12,00.' },
      { id: 'ib-r31-3', z: 2, m: 'How does [{H3O^+}] change when the pH of a solution changes from 2.0 to 5.0?', s: ['It decreases by a factor of 1000.', 'It decreases by a factor of 3.', 'It increases by a factor of 1000.', 'It decreases by a factor of 2.5.'], d: 0,
        c: '[{H3O^+}] goes from 10^-2 to 10^-5 mol dm^-3: three pH units = a factor of 10^3, and a higher pH means fewer {H3O^+} ions.',
        mt: 'Bir çözeltinin pH\'ı 2,0\'dan 5,0\'a çıkınca [{H3O^+}] nasıl değişir?', ct: '10^-2\'den 10^-5\'e: 1000 kat azalır.' },
      { id: 'ib-r31-4', z: 3, m: 'At 50 °C, Kw = 5.48 × 10^-14. What is the pH of pure water at 50 °C, and is the water acidic, neutral or basic? (log 5.48 = 0.739)', s: ['6.63, neutral', '6.63, acidic', '7.00, neutral', '7.37, basic'], d: 0,
        c: '[{H3O^+}] = √(5.48 × 10^-14) = 2.34 × 10^-7 → pH = 6.63. [{H3O^+}] = [{OH^-}], so the water is still neutral.',
        mt: '50 °C\'de Kw = 5,48 × 10^-14. Saf suyun pH\'ı nedir; su asidik, nötr ya da bazik mi?', ct: 'pH = 6,63; [H3O+] = [OH−] olduğundan su nötrdür.' },
      { id: 'ib-r31-5', z: 2, m: 'Solutions of hydrochloric acid and ethanoic acid, both 0.10 mol dm^-3, are compared. Which property is the same for both solutions?', s: ['pH', 'electrical conductivity', 'initial rate of reaction with magnesium ribbon', 'volume of 0.10 mol dm^-3 NaOH needed to neutralize 25 cm^3'], d: 3,
        c: 'Both contain the same amount of acid, so they need the same amount of base. The strong acid has more {H3O^+}: lower pH, higher conductivity, faster reaction.',
        mt: 'Her ikisi de 0,10 mol dm^-3 olan HCl ve etanoik asit çözeltilerinde hangi özellik aynıdır?', ct: 'Asit miktarları aynı olduğundan nötrleşme için aynı hacimde baz gerekir.' },
      { id: 'ib-r31-6', z: 2, m: 'Which products form when dilute nitric acid reacts with calcium carbonate?', s: ['{Ca(NO3)2} + {H2O} + {CO2}', '{Ca(NO3)2} + {H2}', 'CaO + {HNO3} + {CO2}', '{Ca(NO3)2} + {H2O} only'], d: 0,
        c: '{CaCO3} + 2{HNO3} -> {Ca(NO3)2} + {H2O} + {CO2}: acid + carbonate → salt + water + carbon dioxide.',
        mt: 'Seyreltik nitrik asit kalsiyum karbonatla tepkimeye girince hangi ürünler oluşur?', ct: 'Asit + karbonat → tuz + su + {CO2}.' },
      { id: 'ib-r31-7', z: 3, hl: true, m: 'What is the pH of 0.10 mol dm^-3 ethanoic acid at 298 K? (Ka = 1.8 × 10^-5)', s: ['1.00', '2.87', '4.74', '5.74'], d: 1,
        c: '[{H^+}] ≈ √(1.8 × 10^-5 × 0.10) = 1.34 × 10^-3 → pH = 2.87. 4.74 is pKa; 1.00 treats the acid as strong.',
        mt: '0,10 mol dm^-3 etanoik asidin pH\'ı nedir?', ct: '[H+] ≈ √(Ka × c) = 1,34 × 10^-3 → pH = 2,87.' },
      { id: 'ib-r31-8', z: 3, hl: true, m: 'A buffer contains 0.10 mol dm^-3 ethanoic acid (pKa = 4.76) and 0.20 mol dm^-3 sodium ethanoate. What is its pH? (log 2 = 0.30)', s: ['4.16', '4.46', '4.76', '5.06'], d: 3,
        c: 'pH = pKa + log [[[{A^-}]|[HA]]] = 4.76 + log 2 = 4.76 + 0.30 = 5.06. More conjugate base than acid → pH above pKa.',
        mt: '0,10 mol dm^-3 etanoik asit ve 0,20 mol dm^-3 sodyum etanoat içeren tamponun pH\'ı nedir?', ct: 'pH = 4,76 + log(0,20/0,10) = 5,06.' },
      { id: 'ib-r31-9', z: 3, hl: true, m: '0.10 mol dm^-3 ammonia is titrated with 0.10 mol dm^-3 hydrochloric acid. Which indicator is most suitable? (colour-change ranges in brackets)', s: ['methyl orange (pH 3.1–4.4)', 'phenolphthalein (pH 8.2–10.0)', 'thymolphthalein (pH 9.3–10.5)', 'alizarin yellow (pH 10.1–12.0)'], d: 0,
        c: 'Strong acid–weak base: the equivalence point is acidic (about pH 5, {NH4^+}) and the steep section lies roughly between pH 3 and 7, so the indicator must change in the acidic range.',
        mt: '0,10 mol dm^-3 amonyak 0,10 mol dm^-3 HCl ile titre ediliyor. En uygun indikatör hangisidir?', ct: 'Kuvvetli asit–zayıf baz: dönüm noktası asidik (~pH 5); indikatör asidik bölgede dönmeli: metil oranj.' }
    ]
  });

  HZ.konuTanim({
    id: 'ib-r32', alan: 'r3', ad: 'R3.2 Electron transfer reactions',
    giris: ['Oxidation and reduction, half-equations, the activity series, voltaic and electrolytic cells, redox in organic chemistry and (HL) standard electrode potentials and electrolysis of aqueous solutions.', 'Yükseltgenme ve indirgenme, yarı tepkimeler, etkinlik sırası, galvanik ve elektroliz hücreleri, organik redoks ve (HL) standart elektrot potansiyelleri ile sulu çözelti elektrolizi.'],
    ozet: [
      { b: 'Oxidation and reduction', m: [
        ['Oxidation is loss of electrons (oxidation state increases); reduction is gain of electrons (oxidation state decreases). The oxidizing agent is reduced and the reducing agent is oxidized.', 'Yükseltgenme elektron kaybı (basamak artar), indirgenme elektron kazanımıdır. Yükseltgen indirgenir, indirgen yükseltgenir.'],
        ['Half-equations in acid: balance the atoms other than O and H, add {H2O} for O and {H^+} for H, then add electrons to balance the charge: {MnO4^-} + 8{H^+} + 5e^- -> {Mn^2+} + 4{H2O}.', 'Asidik ortamda: O için su, H için {H^+}, yük için elektron eklenir.'],
        ['Activity series: a more reactive metal displaces a less reactive metal from a solution of its ions (Zn + {Cu^2+} -> {Zn^2+} + Cu); metals above hydrogen react with dilute acids to release {H2}.', 'Etkinlik sırası: etkin metal az etkin metali çözeltisinden çıkarır; hidrojenden etkin metaller seyreltik asitten {H2} çıkarır.']
      ] },
      { b: 'Electrochemical cells', m: [
        ['In a voltaic (primary) cell a spontaneous redox reaction produces electricity: oxidation at the negative anode, reduction at the positive cathode; electrons flow through the external circuit from anode to cathode; the salt bridge lets ions move and keeps each half-cell neutral.', 'Galvanik hücrede kendiliğinden redoks elektrik üretir: negatif anotta yükseltgenme, pozitif katotta indirgenme; elektronlar dış devrede anottan katoda akar; tuz köprüsü iyon akışıyla yük dengesini korur.'],
        ['Secondary (rechargeable) cells, e.g. lithium-ion and lead–acid, run the reaction in reverse when charged. Fuel cells work as long as fuel is supplied.', 'İkincil piller (lityum-iyon, kurşun-asit) şarj edilince tepkime tersine işler.'],
        ['In an electrolytic cell electrical energy drives a non-spontaneous reaction. Molten NaCl: cathode (negative) {Na^+} + e^- -> Na; anode (positive) 2{Cl^-} -> {Cl2} + 2e^-.', 'Elektroliz hücresinde elektrik kendiliğinden olmayan tepkimeyi yürütür. Erimiş NaCl: katotta Na, anotta {Cl2}.']
      ] },
      { b: 'Redox in organic chemistry', m: [
        ['Acidified potassium dichromate(VI) (orange → green) oxidizes primary alcohols to aldehydes (distil off as formed) and then to carboxylic acids (heat under reflux); secondary alcohols give ketones; tertiary alcohols are not oxidized.', 'Asitli dikromat (turuncu → yeşil) birincil alkolü aldehite (damıtarak) ve karboksilik aside (geri soğutucuyla) yükseltger; ikincil alkol ketona dönüşür; üçüncül yükseltgenmez.'],
        ['Carbonyl compounds and carboxylic acids are reduced by {LiAlH4} (aldehydes and ketones also by {NaBH4}); alkenes and alkynes add hydrogen with a Ni, Pd or Pt catalyst.', 'Karbonil bileşikleri ve asitler {LiAlH4} ile indirgenir; alken ve alkinlere Ni/Pd/Pt katalizörüyle hidrojen katılır.']
      ] },
      { b: 'Standard electrode potentials and aqueous electrolysis', hl: true, m: [
        ['E^° is measured against the standard hydrogen electrode (0.00 V) at 298 K, 100 kPa and 1 mol dm^-3. The more positive E^°, the stronger the oxidizing agent on the left of the half-equation.', 'E° standart hidrojen elektroduna göre ölçülür; E° ne kadar pozitifse soldaki tür o kadar kuvvetli yükseltgendir.'],
        ['E^°_{cell} = E^°(cathode) − E^°(anode); a positive E^°_{cell} means the reaction is spontaneous, and ΔG^° = −nFE^°_{cell}.', 'E°hücre = E°katot − E°anot; pozitifse kendiliğinden; ΔG = −nFE°.'],
        ['Electrolysis of aqueous solutions: at the cathode {H2} forms unless the metal ion is easily reduced (Cu, Ag); at the anode {O2} forms unless a concentrated halide is present ({Cl2}). In electroplating the object to be plated is the cathode.', 'Sulu çözelti elektrolizi: katotta metal iyonu kolay indirgenmiyorsa {H2}; anotta derişik halojenür yoksa {O2}. Kaplamada nesne katottur.']
      ] }
    ],
    formuller: [
      ['Cell potential (HL)', 'E^°_{cell} = E^°_{cathode} − E^°_{anode}', 'Do not multiply E^° when a half-equation is multiplied.', 'Yarı tepkime çarpılınca E° çarpılmaz.'],
      ['Gibbs energy and cell potential (HL)', 'ΔG^° = −nFE^°_{cell}', 'F = 9.65 × 10^4 C mol^-1; ΔG in J mol^-1.', 'n aktarılan elektron molü.'],
      ['Charge passed', 'Q = It; n(e^-) = [[Q|F]]', 'I in A, t in s.', 'I amper, t saniye.']
    ],
    tuzaklar: [
      ['Oxidation always occurs at the anode, but the anode is negative in a voltaic cell and positive in an electrolytic cell.', 'Yükseltgenme hep anotta olur; ama anot galvanik hücrede negatif, elektroliz hücresinde pozitiftir.'],
      ['The salt bridge carries ions, never electrons.', 'Tuz köprüsü elektron değil iyon taşır.'],
      ['When a half-equation is multiplied to balance electrons, its E^° does not change.', 'Yarı tepkime çarpılınca E° değişmez.']
    ],
    ornekler: [
      { m: 'Combine the half-equations to give the overall equation for the reaction of acidified dichromate(VI) with iron(II) ions: {Cr2O7^2-} + 14{H^+} + 6e^- -> 2{Cr^3+} + 7{H2O}; {Fe^2+} -> {Fe^3+} + e^-.', mt: 'Yarı tepkimeleri birleştirerek asitli dikromat ile demir(II) tepkimesinin genel denklemini yazın.',
        a: [['Multiply the iron half-equation by 6 to transfer 6 electrons.', 'Demir yarı tepkimesini 6 ile çarp.'], ['{Cr2O7^2-} + 14{H^+} + 6{Fe^2+} -> 2{Cr^3+} + 6{Fe^3+} + 7{H2O}', 'Elektronlar sadeleşir.'], ['Check the charges: left −2 + 14 + 12 = +24; right 6 + 18 = +24.', 'Yük denetimi: iki tarafta +24.']],
        c: '{Cr2O7^2-} + 14{H^+} + 6{Fe^2+} -> 2{Cr^3+} + 6{Fe^3+} + 7{H2O}' },
      { m: '(HL) Calculate E^°_{cell} and ΔG^° for the Daniell cell. ({Zn^2+}/Zn −0.76 V; {Cu^2+}/Cu +0.34 V; F = 96 500 C mol^-1)', mt: '(HL) Daniell hücresi için E° ve ΔG\'yi hesaplayın.',
        a: [['Cathode: Cu (more positive); anode: Zn.', 'Katot Cu, anot Zn.'], ['E^°_{cell} = 0.34 − (−0.76) = +1.10 V', 'E° = +1,10 V'], ['ΔG^° = −2 × 96 500 × 1.10 = −2.12 × 10^5 J mol^-1 = −212 kJ mol^-1', 'ΔG = −212 kJ mol^-1']],
        c: '+1.10 V; −212 kJ mol^-1' }
    ],
    kartlar: [
      ['Define oxidation in terms of electrons and oxidation state.', T('Loss of electrons; increase in oxidation state.', 'Elektron kaybı; yükseltgenme basamağının artması.')],
      ['Direction of electron flow in a voltaic cell?', T('Through the wire from anode (−) to cathode (+).', 'Dış devrede anottan (−) katoda (+).')],
      ['Purpose of the salt bridge?', T('Lets ions move to keep each half-cell electrically neutral and completes the circuit.', 'İyon hareketiyle yük dengesini sağlar, devreyi tamamlar.')],
      ['Products of electrolysis of molten {PbBr2}?', T('Lead at the cathode, bromine at the anode.', 'Katotta kurşun, anotta brom.')],
      ['Product of oxidizing propan-2-ol?', T('Propanone (a ketone).', 'Propanon (keton).')],
      ['(HL) Sign of E^°_{cell} for a spontaneous reaction?', T('Positive (ΔG^° negative).', 'Pozitif (ΔG negatif).')]
    ],
    sorular: [
      { id: 'ib-r32-1', z: 2, m: 'In the reaction 2{Fe^3+}(aq) + 2{I^-}(aq) -> 2{Fe^2+}(aq) + {I2}(aq), which species is the oxidizing agent?', s: ['{Fe^3+}', '{I^-}', '{Fe^2+}', '{I2}'], d: 0,
        c: '{Fe^3+} gains electrons (+3 → +2): it is reduced and so it is the oxidizing agent. {I^-} is the reducing agent.',
        mt: 'Verilen tepkimede yükseltgen hangisidir?', ct: '{Fe^3+} elektron alır (+3 → +2), indirgenir: yükseltgen odur.' },
      { id: 'ib-r32-2', z: 2, m: 'How many electrons, n, balance the half-equation {Cr2O7^2-} + 14{H^+} + ne^- -> 2{Cr^3+} + 7{H2O}?', s: ['1', '2', '3', '6'], d: 3,
        c: 'Charge on the left: −2 + 14 = +12; on the right: 2 × (+3) = +6. Six electrons are needed (each Cr changes from +6 to +3).',
        mt: 'Yarı tepkimeyi denkleştirmek için kaç elektron (n) gerekir?', ct: 'Sol +12, sağ +6: 6 elektron (her Cr +6\'dan +3\'e).' },
      { id: 'ib-r32-3', z: 2, m: 'Metal X displaces copper from {CuSO4}(aq) but does not react with {ZnSO4}(aq). What is the order of increasing reactivity?', s: ['Cu < X < Zn', 'X < Cu < Zn', 'Zn < X < Cu', 'Cu < Zn < X'], d: 0,
        c: 'X reduces {Cu^2+}, so X is more reactive than Cu; X cannot reduce {Zn^2+}, so Zn is more reactive than X.',
        mt: 'X metali {CuSO4} çözeltisinden bakırı çıkarıyor ama {ZnSO4} ile tepkimeye girmiyor. Artan etkinlik sırası nedir?', ct: 'X, Cu\'dan etkin; Zn, X\'ten etkin: Cu < X < Zn.' },
      { id: 'ib-r32-4', z: 2, m: 'Which statement about the voltaic cell Zn(s) | {Zn^2+}(aq) || {Cu^2+}(aq) | Cu(s) is correct?', s: ['Electrons flow through the wire from the copper electrode to the zinc electrode.', 'Zinc is the cathode.', 'Anions in the salt bridge move towards the copper half-cell.', 'The mass of the copper electrode increases.'], d: 3,
        c: 'Zinc is oxidized (anode); electrons flow to copper, where {Cu^2+} is reduced and copper is deposited. Anions move towards the zinc half-cell, where {Zn^2+} ions accumulate.',
        mt: 'Daniell hücresiyle ilgili hangi ifade doğrudur?', ct: 'Zn yükseltgenir (anot); Cu üzerinde bakır birikir, kütlesi artar. Anyonlar çinko yarı hücresine gider.' },
      { id: 'ib-r32-5', z: 2, m: 'Molten lead(II) bromide is electrolysed with inert electrodes. What forms at each electrode?', s: ['cathode: lead; anode: bromine', 'cathode: bromine; anode: lead', 'cathode: hydrogen; anode: oxygen', 'cathode: lead; anode: oxygen'], d: 0,
        c: 'Cations go to the negative cathode: {Pb^2+} + 2e^- -> Pb. Anions go to the positive anode: 2{Br^-} -> {Br2} + 2e^-. No water is present.',
        mt: 'Erimiş kurşun(II) bromür inert elektrotlarla elektroliz ediliyor. Her elektrotta ne oluşur?', ct: 'Katotta Pb, anotta {Br2}; ortamda su yoktur.' },
      { id: 'ib-r32-6', z: 2, m: 'Propan-2-ol is heated under reflux with excess acidified potassium dichromate(VI). What is the organic product?', s: ['propanal', 'propanoic acid', 'propene', 'propanone'], d: 3,
        c: 'Propan-2-ol is a secondary alcohol: it is oxidized only to the ketone, propanone. It cannot be oxidized further without breaking C–C bonds.',
        mt: 'Propan-2-ol aşırı asitli dikromatla geri soğutucu altında ısıtılıyor. Organik ürün nedir?', ct: 'İkincil alkol yalnız ketona yükseltgenir: propanon.' },
      { id: 'ib-r32-7', z: 3, hl: true, m: 'Standard electrode potentials: {Ag^+}/Ag +0.80 V; {Ni^2+}/Ni −0.26 V. What is E^°_{cell} of a cell made from these half-cells, and which electrode is the anode?', s: ['0.54 V; silver', '1.06 V; nickel', '1.06 V; silver', '1.86 V; nickel'], d: 1,
        c: 'E^°_{cell} = 0.80 − (−0.26) = +1.06 V. Nickel has the more negative E^°, so it is oxidized: anode. Doubling the silver potential (1.86 V) is a common error.',
        mt: 'Bu yarı hücrelerden kurulan hücrenin E°\'si nedir ve anot hangisidir?', ct: 'E° = 0,80 + 0,26 = 1,06 V; daha negatif E° nikeldedir: anot.' },
      { id: 'ib-r32-8', z: 3, hl: true, m: 'For Zn(s) + {Cu^2+}(aq) -> {Zn^2+}(aq) + Cu(s), E^°_{cell} = +1.10 V. What is ΔG^°? (F = 96 500 C mol^-1)', s: ['−212 kJ mol^-1', '−106 kJ mol^-1', '+106 kJ mol^-1', '+212 kJ mol^-1'], d: 0,
        c: 'ΔG^° = −nFE^° = −2 × 96 500 × 1.10 = −2.12 × 10^5 J mol^-1 = −212 kJ mol^-1. Using n = 1 gives −106 kJ mol^-1.',
        mt: 'E° = +1,10 V olan tepkimenin ΔG\'si nedir?', ct: 'ΔG = −2 × 96 500 × 1,10 = −212 kJ mol^-1.' }
    ]
  });

  HZ.konuTanim({
    id: 'ib-r33', alan: 'r3', ad: 'R3.3–R3.4 Radicals, nucleophiles and electrophiles',
    giris: ['Homolytic fission and free-radical substitution, heterolytic fission, nucleophiles, electrophiles, Lewis acids and bases, substitution and addition reactions and (HL) SN1/SN2, Markovnikov\'s rule and electrophilic substitution of benzene.', 'Homolitik bölünme ve serbest radikal yer değiştirme; heterolitik bölünme; nükleofil, elektrofil, Lewis asit ve bazları; yer değiştirme ve katılma; (HL) SN1/SN2, Markovnikov kuralı ve benzende elektrofilik yer değiştirme.'],
    ozet: [
      { b: 'Radicals', m: [
        ['Homolytic fission breaks a covalent bond so that each atom keeps one electron, forming radicals (species with an unpaired electron), e.g. {Cl2} -> 2Cl• in ultraviolet light.', 'Homolitik bölünmede her atom bir elektron alır; eşleşmemiş elektronlu radikaller oluşur.'],
        ['Free-radical substitution of methane: initiation {Cl2} -> 2Cl•; propagation Cl• + {CH4} -> HCl + •{CH3} and •{CH3} + {Cl2} -> {CH3Cl} + Cl•; termination: two radicals combine (Cl• + •{CH3} -> {CH3Cl}, 2•{CH3} -> {C2H6}, 2Cl• -> {Cl2}).', 'Metanın serbest radikal yer değiştirmesi: başlama, ilerleme ve sonlanma basamakları.'],
        ['Alkanes have strong, non-polar C–C and C–H bonds, so apart from combustion they react only by radical substitution, which gives a mixture of products.', 'Alkanlar güçlü ve apolar bağları nedeniyle yanma dışında yalnız radikal yer değiştirmeyle tepkir; ürün karışımı oluşur.']
      ] },
      { b: 'Nucleophiles, electrophiles and Lewis acids', m: [
        ['Heterolytic fission: both bonding electrons go to one atom, forming ions. A curly arrow shows the movement of an electron pair from a lone pair or a bond.', 'Heterolitik bölünmede iki elektron bir atoma gider. Kıvrık ok elektron çiftinin hareketini gösterir.'],
        ['A nucleophile donates an electron pair ({OH^-}, {H2O}, {NH3}, {CN^-}); an electrophile accepts one ({H^+}, {NO2^+}, the δ+ end of HBr or of a polarized {Br2} molecule).', 'Nükleofil elektron çifti verir, elektrofil elektron çifti alır.'],
        ['A Lewis acid is an electron-pair acceptor and a Lewis base an electron-pair donor: {BF3} + {NH3} -> {F3BNH3}. Ligands in complex ions are Lewis bases.', 'Lewis asidi elektron çifti alır, Lewis bazı verir; ligantlar Lewis bazıdır.'],
        ['Nucleophilic substitution: {CH3CH2Br} + {OH^-} -> {CH3CH2OH} + {Br^-} with warm aqueous NaOH. Rate order C–I > C–Br > C–Cl, because the C–I bond is the weakest.', 'Nükleofilik yer değiştirme; hız C–I > C–Br > C–Cl (C–I en zayıf bağ).'],
        ['Electrophilic addition to alkenes: {Br2} (orange-brown → colourless, the test for C=C), hydrogen halides, water (acid catalyst → alcohol) and {H2} (Ni catalyst).', 'Alkenlere elektrofilik katılma: {Br2} (turuncu → renksiz, C=C testi), HX, su (asit katalizör), {H2} (Ni).']
      ] },
      { b: 'SN1/SN2, Markovnikov and benzene', hl: true, m: [
        ['SN2 (primary halogenoalkanes): one step; the nucleophile attacks from the side opposite the halogen; rate = k[RX][{Nu^-}]; inversion of configuration. SN1 (tertiary): two steps through a carbocation; rate = k[RX]; a chiral centre gives a racemic mixture.', 'SN2 (birincil): tek basamak, arkadan saldırı, hız = k[RX][Nu−], konfigürasyon döner. SN1 (üçüncül): karbokatyonlu iki basamak, hız = k[RX], rasemik ürün.'],
        ['Protic solvents favour SN1 (they stabilize the ions); aprotic solvents favour SN2. Anionic nucleophiles such as {OH^-} react faster than neutral ones such as {H2O}.', 'Protik çözücü SN1\'i, aprotik çözücü SN2\'yi destekler.'],
        ['Markovnikov\'s rule: when HX adds to an unsymmetrical alkene, H joins the carbon that already has more H atoms, because the more substituted (more stable) carbocation forms: propene + HBr → mainly 2-bromopropane.', 'Markovnikov: H daha çok H taşıyan karbona bağlanır; daha kararlı karbokatyon oluşur: propen + HBr → çoğunlukla 2-bromopropan.'],
        ['Benzene undergoes electrophilic substitution, keeping its delocalized ring: nitration with concentrated {HNO3} and {H2SO4} forms the electrophile {NO2^+}.', 'Benzen delokalize halkasını koruyarak elektrofilik yer değiştirme yapar; nitrolamada elektrofil {NO2^+}.']
      ] }
    ],
    formuller: [
      ['SN2 rate (HL)', 'rate = k[RX][{Nu^-}]', 'Second order; one step.', 'İkinci derece, tek basamak.'],
      ['SN1 rate (HL)', 'rate = k[RX]', 'First order; carbocation intermediate.', 'Birinci derece, karbokatyon ara ürünü.'],
      ['Nitronium ion (HL)', '{HNO3} + 2{H2SO4} -> {NO2^+} + {H3O^+} + 2{HSO4^-}', 'Concentrated acids, below about 55 °C.', 'Derişik asitler.']
    ],
    tuzaklar: [
      ['A curly arrow starts at a lone pair or a bond, never at an atom or a positive charge.', 'Kıvrık ok ortaklanmamış çiftten ya da bağdan başlar; atomdan ya da pozitif yükten değil.'],
      ['Propagation steps keep the number of radicals constant; termination steps remove radicals.', 'İlerleme basamaklarında radikal sayısı değişmez; sonlanmada radikaller tükenir.'],
      ['(HL) Tertiary halogenoalkanes react by SN1: bulky groups block backside attack and the tertiary carbocation is stabilized by the alkyl groups.', '(HL) Üçüncül halojenoalkanlar SN1 ile tepkir: hacimli gruplar arkadan saldırıyı engeller, karbokatyon kararlıdır.']
    ],
    ornekler: [
      { m: 'Write the equations for the initiation, two propagation steps and one termination step in the reaction of ethane with chlorine in UV light.', mt: 'Etanın UV ışığında klorla tepkimesinin başlama, iki ilerleme ve bir sonlanma basamağını yazın.',
        a: [['Initiation: {Cl2} -> 2Cl•', 'Başlama.'], ['Propagation: Cl• + {C2H6} -> HCl + •{C2H5}; •{C2H5} + {Cl2} -> {C2H5Cl} + Cl•', 'İlerleme.'], ['Termination: •{C2H5} + Cl• -> {C2H5Cl} (or 2•{C2H5} -> {C4H10})', 'Sonlanma.']],
        c: 'Initiation, propagation × 2, termination' },
      { m: '(HL) For the reaction of a halogenoalkane RBr with {OH^-}, doubling [RBr] doubles the rate and doubling [{OH^-}] also doubles the rate. Deduce the mechanism and the likely type of halogenoalkane.', mt: '(HL) RBr ve {OH^-} derişimlerinin her biri iki katına çıkınca hız iki katına çıkıyor. Mekanizmayı ve halojenoalkanın türünü bulun.',
        a: [['rate = k[RBr][{OH^-}]: second order overall.', 'Hız = k[RBr][OH−].'], ['Both species are in the rate-determining step → one-step SN2.', 'İki tür de hız belirleyen basamakta: SN2.'], ['SN2 is typical of primary halogenoalkanes (little steric hindrance).', 'SN2 birincil halojenoalkanlara özgüdür.']],
        c: 'SN2; primary' }
    ],
    kartlar: [
      ['Define a radical.', T('A species with an unpaired electron.', 'Eşleşmemiş elektronu olan tür.')],
      ['Define a nucleophile.', T('An electron-pair donor that attacks an electron-deficient centre.', 'Elektronca fakir merkeze saldıran elektron çifti verici.')],
      ['Test for a C=C double bond?', T('Bromine water: orange-brown → colourless.', 'Bromlu su: turuncu-kahve → renksiz.')],
      ['Why does C–I react faster than C–Cl in substitution?', T('The C–I bond is weaker (lower bond enthalpy).', 'C–I bağı daha zayıftır.')],
      ['(HL) Rate equation for SN1?', T('rate = k[RX]', 'hız = k[RX]')],
      ['(HL) Electrophile in the nitration of benzene?', T('{NO2^+} (nitronium ion).', '{NO2^+} (nitronyum iyonu).')]
    ],
    sorular: [
      { id: 'ib-r33-1', z: 2, m: 'Which equation represents a propagation step in the free-radical chlorination of methane?', s: ['{Cl2} -> 2Cl•', 'Cl• + {CH4} -> HCl + •{CH3}', '•{CH3} + Cl• -> {CH3Cl}', '•{CH3} + •{CH3} -> {C2H6}'], d: 1,
        c: 'A propagation step uses one radical and produces another. The first is initiation; the last two remove radicals (termination).',
        mt: 'Metanın serbest radikal klorlanmasında hangi denklem bir ilerleme basamağıdır?', ct: 'İlerleme basamağı bir radikal harcar, bir radikal üretir. Birincisi başlama, son ikisi sonlanmadır.' },
      { id: 'ib-r33-2', z: 2, m: 'Which species can act as a nucleophile?', s: ['{NO2^+}', '{H^+}', '{NH3}', '{BF3}'], d: 2,
        c: '{NH3} has a lone pair it can donate. {NO2^+} and {H^+} are electrophiles; {BF3} is an electron-pair acceptor (Lewis acid).',
        mt: 'Hangi tür nükleofil olarak davranabilir?', ct: '{NH3}\'ün verebileceği ortaklanmamış çifti vardır; diğerleri elektron çifti alıcıdır.' },
      { id: 'ib-r33-3', z: 2, m: 'Which statement about the reaction {BF3} + {NH3} -> {F3BNH3} is correct?', s: ['{NH3} is a Lewis acid because it donates an electron pair.', '{BF3} is a Brønsted–Lowry acid because it donates a proton.', '{BF3} is a Lewis acid because it accepts an electron pair.', 'An ionic bond forms between B and N.'], d: 2,
        c: 'The lone pair on N forms a coordination bond to the electron-deficient B: {BF3} is the Lewis acid (acceptor), {NH3} the Lewis base (donor). No proton is transferred.',
        mt: '{BF3} + {NH3} tepkimesiyle ilgili hangi ifade doğrudur?', ct: 'N\'nin ortaklanmamış çifti B ile koordine bağ yapar: {BF3} Lewis asidi, {NH3} Lewis bazıdır.' },
      { id: 'ib-r33-4', z: 2, m: 'Which observation distinguishes cyclohexene from cyclohexane?', s: ['Only cyclohexane burns in air.', 'Cyclohexane decolourizes bromine water rapidly at room temperature in the dark.', 'Both turn acidified potassium dichromate(VI) green.', 'Cyclohexene decolourizes bromine water but cyclohexane does not (in the dark).'], d: 3,
        c: 'The C=C bond of cyclohexene undergoes electrophilic addition with bromine; the saturated alkane does not react in the dark.',
        mt: 'Sikloheksen ile sikloheksanı hangi gözlem ayırt eder?', ct: 'Sikloheksen C=C bağı nedeniyle bromlu suyu renksizleştirir; doymuş alkan karanlıkta tepkimez.' },
      { id: 'ib-r33-5', z: 2, m: 'What is the product of the reaction between but-2-ene and bromine?', s: ['2,3-dibromobutane', '1,2-dibromobutane', '2-bromobutane', '1,4-dibromobutane'], d: 0,
        c: 'Br adds to each carbon of the C=C (C2 and C3): {CH3CHBrCHBrCH3}. 2-Bromobutane would come from HBr.',
        mt: 'But-2-en ile bromun tepkimesinin ürünü nedir?', ct: 'Br atomları C=C\'nin iki karbonuna (C2 ve C3) katılır: 2,3-dibromobütan.' },
      { id: 'ib-r33-6', z: 3, hl: true, m: 'The rate of hydrolysis of 2-bromo-2-methylpropane by aqueous hydroxide ions does not change when [{OH^-}] is doubled. Which statement is correct?', s: ['The reaction is SN2 and inverts the configuration.', 'The rate equation is rate = k[{OH^-}].', 'The rate-determining step is the formation of a carbocation.', 'The reaction is second order overall.'], d: 2,
        c: 'Zero order in {OH^-}: rate = k[RBr]. This tertiary halogenoalkane reacts by SN1; the slow step is C–Br heterolysis forming a tertiary carbocation.',
        mt: '[OH−] iki katına çıkınca 2-bromo-2-metilpropanın hidrolizinin hızı değişmiyor. Hangi ifade doğrudur?', ct: 'OH−\'ye göre sıfırıncı derece: SN1; yavaş basamak karbokatyon oluşumudur.' },
      { id: 'ib-r33-7', z: 3, hl: true, m: 'What is the major product when propene reacts with hydrogen bromide?', s: ['1-bromopropane', '1,2-dibromopropane', 'propan-2-ol', '2-bromopropane'], d: 3,
        c: 'H adds to C1 (which has more H), giving the more stable secondary carbocation on C2; {Br^-} then attacks C2 → 2-bromopropane (Markovnikov).',
        mt: 'Propen hidrojen bromürle tepkimeye girince ana ürün nedir?', ct: 'H daha çok H taşıyan C1\'e bağlanır; ikincil karbokatyona {Br^-} saldırır: 2-bromopropan.' },
      { id: 'ib-r33-8', z: 3, hl: true, m: 'Which species is the electrophile in the nitration of benzene?', s: ['{NO3^-}', '{HNO3}', '{NO2^+}', '{NO2^-}'], d: 2,
        c: 'Concentrated {H2SO4} protonates {HNO3}, which loses water to form the nitronium ion {NO2^+}; it attacks the delocalized π system.',
        mt: 'Benzenin nitrolanmasında elektrofil hangisidir?', ct: 'Derişik {H2SO4} ile {HNO3}\'ten nitronyum iyonu {NO2^+} oluşur.' }
    ]
  });
})();
