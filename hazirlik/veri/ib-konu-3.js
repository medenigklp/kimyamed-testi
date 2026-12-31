/* IB Kimya · Reactivity 1 (what drives reactions) ve Reactivity 2 (how much, how fast, how far) */
(function () {
  var T = function (en, tr) { return en + '<span class="tr">' + tr + '</span>'; };

  HZ.konuTanim({
    id: 'ib-r11', alan: 'r1', ad: 'R1.1–R1.2 Enthalpy changes and energy cycles',
    giris: ['Exothermic and endothermic reactions, calorimetry, bond enthalpies, Hess\'s law and (HL) formation and combustion data and Born–Haber cycles.', 'Ekzotermik ve endotermik tepkimeler, kalorimetri, bağ entalpileri, Hess yasası ve (HL) oluşum ve yanma verileri ile Born–Haber çevrimleri.'],
    ozet: [
      { b: 'Enthalpy changes and calorimetry', m: [
        ['Exothermic reactions release heat to the surroundings (ΔH < 0; the temperature of the surroundings rises); endothermic reactions absorb heat (ΔH > 0).', 'Ekzotermik tepkime çevreye ısı verir (ΔH < 0, çevrenin sıcaklığı artar); endotermik tepkime ısı alır (ΔH > 0).'],
        ['In an exothermic reaction the products have lower enthalpy and are more stable than the reactants. On an energy profile ΔH is the vertical distance from reactants to products; E_a is from reactants to the transition state.', 'Ekzotermik tepkimede ürünlerin entalpisi düşüktür, daha kararlıdır. Enerji diyagramında ΔH girenlerden ürünlere, E_a girenlerden geçiş hâline olan farktır.'],
        ['Calorimetry: q = mcΔT, with m the mass of the solution (or water) in g and c = 4.18 J g^-1 K^-1; ΔH = −q/n, where n is the amount of the limiting reactant.', 'Kalorimetri: q = mcΔT (m çözeltinin ya da suyun kütlesi, c = 4,18 J g^-1 K^-1); ΔH = −q/n (n sınırlayıcı bileşenin molü).'],
        ['The main error is heat loss to the surroundings, which makes ΔH less exothermic than the true value; it is reduced by insulation and by extrapolating a temperature–time graph back to the time of mixing.', 'Başlıca hata çevreye ısı kaybıdır; ΔH gerçek değerden az ekzotermik çıkar. Yalıtım ve sıcaklık–zaman grafiğini karıştırma anına uzatmak hatayı azaltır.']
      ] },
      { b: 'Bond enthalpies', m: [
        ['Breaking bonds absorbs energy; forming bonds releases energy. ΔH ≈ Σ(bond enthalpies of bonds broken) − Σ(bond enthalpies of bonds formed).', 'Bağ kırmak enerji alır, bağ oluşturmak enerji verir. ΔH ≈ Σ(kırılan bağlar) − Σ(oluşan bağlar).'],
        ['Results differ from experimental values because average bond enthalpies are averages over many compounds and apply only to gaseous species.', 'Sonuçlar deneysel değerlerden farklıdır: ortalama bağ entalpileri birçok bileşiğin ortalamasıdır ve yalnız gaz hâlindeki türler için geçerlidir.']
      ] },
      { b: 'Hess\'s law', m: [
        ['The enthalpy change of a reaction is independent of the route. Reversing an equation changes the sign of ΔH; multiplying an equation multiplies ΔH by the same factor.', 'Tepkimenin entalpi değişimi yoldan bağımsızdır. Denklem ters çevrilince ΔH\'nin işareti değişir; denklem bir sayıyla çarpılınca ΔH de çarpılır.'],
        ['Combine the given equations so that unwanted species cancel and the target equation remains; add the ΔH values in the same way.', 'Verilen denklemleri istenmeyen türler sadeleşecek ve hedef denklem kalacak biçimde birleştirin; ΔH değerlerini de aynı biçimde toplayın.']
      ] },
      { b: 'Formation and combustion data, Born–Haber cycles', hl: true, m: [
        ['ΔH_f^°: formation of 1 mol of a compound from its elements in their standard states (zero for elements). ΔH^° = ΣΔH_f^°(products) − ΣΔH_f^°(reactants).', 'ΔH_f^°: elementlerin standart hâllerinden 1 mol bileşik oluşumu (elementler için sıfır). ΔH = Σ ürünler − Σ girenler.'],
        ['ΔH_c^°: complete combustion of 1 mol of a substance in oxygen. ΔH^° = ΣΔH_c^°(reactants) − ΣΔH_c^°(products).', 'ΔH_c^°: 1 mol maddenin oksijende tam yanması. ΔH = Σ girenler − Σ ürünler (yanma verileriyle).'],
        ['Born–Haber cycle for MX: ΔH_f^° = ΔH_{atom}(M) + IE(M) + ΔH_{atom}(X) + EA(X) − ΔH_{lat}, where the lattice enthalpy is endothermic (MX(s) -> {M^+}(g) + {X^-}(g)).', 'Born–Haber çevrimi: oluşum entalpisi atomlaşma, iyonlaşma, elektron ilgisi ve örgü entalpisinden kurulur; örgü entalpisi endotermik tanımlanır.']
      ] }
    ],
    formuller: [
      ['Heat transferred', 'q = mcΔT', 'c(water) = 4.18 J g^-1 K^-1; m = mass of the solution.', 'm çözeltinin kütlesidir.'],
      ['Molar enthalpy change', 'ΔH = −[[q|n]]', 'n of the limiting reactant; convert J to kJ.', 'n sınırlayıcı bileşenin molü; J\'yi kJ\'ye çevirin.'],
      ['From bond enthalpies', 'ΔH ≈ ΣBE(broken) − ΣBE(formed)', 'Gaseous species only.', 'Yalnız gaz hâlindeki türler.'],
      ['From formation data (HL)', 'ΔH^° = ΣΔH_f^°(products) − ΣΔH_f^°(reactants)', 'Multiply each value by its coefficient.', 'Her değeri katsayısıyla çarpın.'],
      ['From combustion data (HL)', 'ΔH^° = ΣΔH_c^°(reactants) − ΣΔH_c^°(products)', 'Note the reversed order.', 'Sıra terstir.'],
      ['Born–Haber (HL)', 'ΔH_{lat} = ΔH_{atom}(M) + IE(M) + ΔH_{atom}(X) + EA(X) − ΔH_f^°', 'For MX; EA is negative, ΔH_{lat} positive.', 'EA negatif, örgü entalpisi pozitif.']
    ],
    tuzaklar: [
      ['In q = mcΔT, m is the mass of the solution, not the mass of the solid that reacts.', 'q = mcΔT\'de m çözeltinin kütlesidir, tepkimeye giren katının değil.'],
      ['A temperature rise means ΔH is negative: ΔH = −q/n.', 'Sıcaklık artıyorsa ΔH negatiftir: ΔH = −q/n.'],
      ['Bond enthalpies: broken − formed (reactants − products); formation data: products − reactants.', 'Bağ entalpisi: kırılan − oluşan; oluşum entalpisi: ürünler − girenler.']
    ],
    ornekler: [
      { m: '50.0 cm^3 of 1.00 mol dm^-3 HCl is mixed with 50.0 cm^3 of 1.00 mol dm^-3 NaOH and the temperature rises by 6.8 K. Calculate the enthalpy change of neutralization. (density 1.00 g cm^-3, c = 4.18 J g^-1 K^-1)', mt: '50,0 cm^3 1,00 mol dm^-3 HCl ile 50,0 cm^3 1,00 mol dm^-3 NaOH karıştırılınca sıcaklık 6,8 K artıyor. Nötrleşme entalpisini hesaplayın.',
        a: [['q = mcΔT = 100.0 × 4.18 × 6.8 = 2.84 × 10^3 J', 'Toplam çözelti kütlesi 100,0 g.'], ['n({H2O}) = 0.0500 mol (both reactants 0.0500 mol)', 'Oluşan su 0,0500 mol.'], ['ΔH = −[[2.84 kJ|0.0500 mol]] = −57 kJ mol^-1', 'ΔH = −57 kJ mol^-1']],
        c: '−57 kJ mol^-1' },
      { m: 'Use average bond enthalpies to estimate ΔH for {CH4}(g) + 2{O2}(g) -> {CO2}(g) + 2{H2O}(g). (C–H 414, O=O 498, C=O 804, O–H 463 kJ mol^-1)', mt: 'Ortalama bağ entalpileriyle metanın yanma tepkimesinin ΔH\'sini tahmin edin.',
        a: [['Broken: 4(C–H) + 2(O=O) = 4(414) + 2(498) = 2652 kJ', 'Kırılan bağlar 2652 kJ.'], ['Formed: 2(C=O) + 4(O–H) = 2(804) + 4(463) = 3460 kJ', 'Oluşan bağlar 3460 kJ.'], ['ΔH ≈ 2652 − 3460 = −808 kJ mol^-1', 'ΔH ≈ −808 kJ mol^-1']],
        c: '−808 kJ mol^-1' }
    ],
    kartlar: [
      ['Sign of ΔH when the temperature of the surroundings rises?', T('Negative (exothermic).', 'Negatif (ekzotermik).')],
      ['Specific heat capacity of water?', T('4.18 J g^-1 K^-1', '4,18 J g^-1 K^-1')],
      ['Why do bond-enthalpy calculations differ from experiment?', T('Average values over many compounds; gaseous species assumed.', 'Değerler ortalamadır; her şey gaz kabul edilir.')],
      ['State Hess\'s law.', T('The total enthalpy change of a reaction is independent of the route.', 'Toplam entalpi değişimi izlenen yoldan bağımsızdır.')],
      ['(HL) ΔH_f^° of an element in its standard state?', T('Zero.', 'Sıfır.')],
      ['(HL) Definition of lattice enthalpy used by IB?', T('Enthalpy change when 1 mol of ionic solid separates into gaseous ions (endothermic).', '1 mol iyonik katının gaz iyonlarına ayrılması (endotermik).')]
    ],
    sorular: [
      { id: 'ib-r11-1', z: 2, m: 'When 2.00 g of ammonium nitrate (M = 80.06 g mol^-1) dissolves in 50.0 g of water, the temperature falls by 2.70 K. What is the enthalpy change of solution? (c = 4.18 J g^-1 K^-1; take the mass of the solution as 50.0 g)', s: ['−22.6 kJ mol^-1', '+0.564 kJ mol^-1', '+22.6 kJ mol^-1', '+23.5 kJ mol^-1'], d: 2,
        c: 'q = 50.0 × 4.18 × 2.70 = 564 J; n = [[2.00|80.06]] = 0.0250 mol; ΔH = +[[0.564|0.0250]] = +22.6 kJ mol^-1 (temperature falls → endothermic).',
        mt: '2,00 g amonyum nitrat 50,0 g suda çözününce sıcaklık 2,70 K düşüyor. Çözünme entalpisi nedir?', ct: 'q = 564 J; n = 0,0250 mol; sıcaklık düştüğü için endotermik: +22,6 kJ mol^-1.' },
      { id: 'ib-r11-2', z: 2, m: 'A student measures the enthalpy of combustion of ethanol with a simple copper-can calorimeter and obtains −950 kJ mol^-1. The data booklet value is −1367 kJ mol^-1. What is the most likely main reason for the difference?', s: ['heat loss to the surroundings', 'the ethanol was in excess', 'the thermometer reading was too high', 'complete combustion of the ethanol'], d: 0,
        c: 'Much of the heat escapes to the air and the can instead of the water, so q (and |ΔH|) is too small. Incomplete combustion would also lower the value, but complete combustion would not.',
        mt: 'Öğrenci basit bir bakır kap kalorimetresiyle etanolün yanma entalpisini −950 kJ mol^-1 buluyor; veri kitapçığındaki değer −1367 kJ mol^-1. Farkın en olası nedeni nedir?', ct: 'Isının çoğu suya değil havaya ve kaba gider; q küçük ölçülür.' },
      { id: 'ib-r11-3', z: 2, m: 'Using the bond enthalpies H–H 436, Cl–Cl 242 and H–Cl 431 kJ mol^-1, what is ΔH for {H2}(g) + {Cl2}(g) -> 2HCl(g)?', s: ['−184 kJ', '−92 kJ', '+184 kJ', '+247 kJ'], d: 0,
        c: 'Broken: 436 + 242 = 678 kJ; formed: 2 × 431 = 862 kJ; ΔH = 678 − 862 = −184 kJ. −92 kJ is per mole of HCl; +247 kJ forgets the coefficient 2.',
        mt: 'Verilen bağ entalpileriyle {H2} + {Cl2} -> 2HCl tepkimesinin ΔH\'si nedir?', ct: 'Kırılan 678 kJ, oluşan 862 kJ: ΔH = −184 kJ.' },
      { id: 'ib-r11-4', z: 2, m: 'C(s) + {O2}(g) -> {CO2}(g), ΔH = −394 kJ mol^-1<br>CO(g) + ½{O2}(g) -> {CO2}(g), ΔH = −283 kJ mol^-1<br>What is ΔH for C(s) + ½{O2}(g) -> CO(g)?', s: ['−677 kJ mol^-1', '−394 kJ mol^-1', '−111 kJ mol^-1', '+111 kJ mol^-1'], d: 2,
        c: 'Keep the first equation and reverse the second: ΔH = −394 + 283 = −111 kJ mol^-1.',
        mt: 'Verilen iki denklemle C(s) + ½{O2} -> CO tepkimesinin ΔH\'sini bulun.', ct: 'Birinciyi aynen, ikinciyi ters alın: −394 + 283 = −111 kJ mol^-1.' },
      { id: 'ib-r11-5', z: 2, m: 'For an exothermic reaction the activation energy of the forward reaction is 80 kJ mol^-1 and ΔH = −50 kJ mol^-1. What is the activation energy of the reverse reaction?', s: ['30 kJ mol^-1', '50 kJ mol^-1', '80 kJ mol^-1', '130 kJ mol^-1'], d: 3,
        c: 'The products lie 50 kJ below the reactants, so from the products to the transition state is 80 + 50 = 130 kJ mol^-1.',
        mt: 'Ekzotermik bir tepkimede ileri aktivasyon enerjisi 80 kJ mol^-1, ΔH = −50 kJ mol^-1. Geri tepkimenin aktivasyon enerjisi nedir?', ct: 'Ürünler girenlerden 50 kJ aşağıda: geri E_a = 80 + 50 = 130 kJ mol^-1.' },
      { id: 'ib-r11-6', z: 2, m: 'Which statement about an endothermic reaction is correct?', s: ['The products are more stable than the reactants.', 'The temperature of the surroundings decreases.', 'ΔH is negative.', 'Bond forming releases more energy than bond breaking absorbs.'], d: 1,
        c: 'Heat is taken from the surroundings, which cool down. The products have higher enthalpy (less stable) and ΔH > 0.',
        mt: 'Endotermik tepkimeyle ilgili hangi ifade doğrudur?', ct: 'Isı çevreden alınır, çevre soğur. Ürünlerin entalpisi yüksektir, ΔH > 0.' },
      { id: 'ib-r11-7', z: 3, hl: true, m: 'Calculate ΔH^° for {C2H4}(g) + {H2O}(g) -> {C2H5OH}(g).<br>ΔH_f^° / kJ mol^-1: {C2H4}(g) +52; {H2O}(g) −242; {C2H5OH}(g) −235', s: ['−529 kJ mol^-1', '−45 kJ mol^-1', '+45 kJ mol^-1', '+425 kJ mol^-1'], d: 1,
        c: 'ΔH^° = −235 − (+52 − 242) = −235 + 190 = −45 kJ mol^-1.',
        mt: 'Verilen oluşum entalpileriyle etenin hidratasyonunun ΔH\'sini hesaplayın.', ct: 'Ürünler − girenler: −235 − (52 − 242) = −45 kJ mol^-1.' },
      { id: 'ib-r11-8', z: 3, hl: true, m: 'Use the enthalpies of combustion to calculate the enthalpy of formation of propane, 3C(s) + 4{H2}(g) -> {C3H8}(g).<br>ΔH_c^° / kJ mol^-1: C(s) −394; {H2}(g) −286; {C3H8}(g) −2220', s: ['−4546 kJ mol^-1', '−2326 kJ mol^-1', '−106 kJ mol^-1', '+106 kJ mol^-1'], d: 2,
        c: 'ΔH = ΣΔH_c(reactants) − ΣΔH_c(products) = [3(−394) + 4(−286)] − (−2220) = −2326 + 2220 = −106 kJ mol^-1.',
        mt: 'Yanma entalpileriyle propanın oluşum entalpisini hesaplayın.', ct: 'Girenler − ürünler: (−1182 − 1144) + 2220 = −106 kJ mol^-1.' },
      { id: 'ib-r11-9', z: 3, hl: true, m: 'Calculate the lattice enthalpy of NaCl from the data (kJ mol^-1): ΔH_{atom}(Na) +107; first IE(Na) +496; ΔH_{atom}(Cl) +121; first EA(Cl) −349; ΔH_f^°(NaCl) −411.', s: ['−786 kJ mol^-1', '+375 kJ mol^-1', '+786 kJ mol^-1', '+1484 kJ mol^-1'], d: 2,
        c: 'ΔH_{lat} = 107 + 496 + 121 − 349 − (−411) = +786 kJ mol^-1. +375 omits ΔH_f; +1484 uses +349 for the electron affinity.',
        mt: 'Verilere göre NaCl\'nin örgü entalpisini hesaplayın.', ct: 'ΔH_örgü = 107 + 496 + 121 − 349 + 411 = +786 kJ mol^-1.' }
    ]
  });

  HZ.konuTanim({
    id: 'ib-r13', alan: 'r1', ad: 'R1.3 Energy from fuels',
    giris: ['Complete and incomplete combustion, fossil fuels, biofuels, greenhouse gases and fuel cells.', 'Tam ve eksik yanma, fosil yakıtlar, biyoyakıtlar, sera gazları ve yakıt hücreleri.'],
    ozet: [
      { b: 'Combustion', m: [
        ['Complete combustion of hydrocarbons and alcohols in excess oxygen gives {CO2} and {H2O}; with limited oxygen, incomplete combustion also gives CO and/or C (soot).', 'Bol oksijende hidrokarbon ve alkollerin tam yanması {CO2} ve {H2O} verir; oksijen azsa eksik yanmada CO ve/veya C (is) de oluşur.'],
        ['Reactive metals and non-metals also burn in oxygen: 2Mg + {O2} -> 2MgO; S + {O2} -> {SO2}.', 'Etkin metaller ve ametaller de oksijende yanar.'],
        ['CO is toxic because it binds to haemoglobin; soot particulates cause respiratory problems and global dimming.', 'CO hemoglobine bağlandığı için zehirlidir; is tanecikleri solunum sorunlarına yol açar.']
      ] },
      { b: 'Fossil fuels and biofuels', m: [
        ['Coal, crude oil and natural gas formed from ancient biomass and are non-renewable. For the same energy, coal releases the most {CO2} and natural gas the least.', 'Kömür, ham petrol ve doğal gaz yenilenemez. Aynı enerji için en çok {CO2} kömürden, en az doğal gazdan çıkar.'],
        ['Specific energy (kJ g^-1) and energy density (kJ cm^-3) are used to compare fuels.', 'Yakıtlar özgül enerji (kJ g^-1) ve enerji yoğunluğuyla (kJ cm^-3) karşılaştırılır.'],
        ['{CO2}, {CH4} and {H2O} are greenhouse gases: they absorb infrared radiation emitted by the Earth\'s surface and re-emit it, warming the atmosphere.', '{CO2}, {CH4} ve {H2O} sera gazıdır: yerden yayılan kızılötesi ışınımı soğurup yeniden yayar.'],
        ['Biofuels are made from biomass, e.g. bioethanol by fermentation: {C6H12O6} -> 2{C2H5OH} + 2{CO2}. They are renewable and roughly carbon neutral, but farming needs land, water, fertilizer and energy.', 'Biyoyakıtlar biyokütleden üretilir (fermantasyonla biyoetanol). Yenilenebilir ve yaklaşık karbon nötrdür; ama tarım arazi, su, gübre ve enerji ister.']
      ] },
      { b: 'Fuel cells', m: [
        ['A fuel cell converts the chemical energy of a fuel directly into electrical energy. Hydrogen cell, acidic electrolyte: anode {H2} -> 2{H^+} + 2e^-; cathode {O2} + 4{H^+} + 4e^- -> 2{H2O}.', 'Yakıt hücresi yakıtın kimyasal enerjisini doğrudan elektriğe çevirir. Asidik ortamda anot ve katot tepkimeleri yukarıdaki gibidir.'],
        ['Alkaline electrolyte: anode {H2} + 2{OH^-} -> 2{H2O} + 2e^-; cathode {O2} + 2{H2O} + 4e^- -> 4{OH^-}.', 'Bazik ortamda anot ve katot tepkimeleri.'],
        ['Fuel cells are more efficient than combustion engines and a hydrogen cell emits only water, but hydrogen is difficult to store and is mostly produced from fossil fuels.', 'Yakıt hücreleri motorlardan verimlidir, hidrojen hücresi yalnız su verir; ama hidrojen zor depolanır ve çoğu fosil yakıttan üretilir.']
      ] }
    ],
    formuller: [
      ['Energy released by a fuel', 'q = n × ∣ΔH_c∣', 'n = m/M of the fuel burned.', 'n yakılan yakıtın molü.'],
      ['Specific energy', '[[energy released|mass of fuel]] (kJ g^-1)', 'Hydrogen has the highest specific energy.', 'En yüksek özgül enerji hidrojenindir.'],
      ['Energy density', '[[energy released|volume of fuel]] (kJ cm^-3)', 'Liquid fuels beat gases.', 'Sıvı yakıtlar gazlardan üstündür.']
    ],
    tuzaklar: [
      ['Balance combustion equations C first, then H, then O; for alcohols remember the O atom already in the molecule.', 'Yanma denkleminde önce C, sonra H, en son O denkleştirilir; alkollerdeki O atomunu unutmayın.'],
      ['Biofuels are not perfectly carbon neutral: farming, fertilizer and transport release {CO2}.', 'Biyoyakıtlar tam karbon nötr değildir: tarım, gübre ve taşıma {CO2} salar.']
    ],
    ornekler: [
      { m: 'Write the equation for the incomplete combustion of octane, {C8H18}, forming carbon monoxide and water only.', mt: 'Oktanın yalnız CO ve su veren eksik yanma denklemini yazın.',
        a: [['{C8H18} + x{O2} -> 8CO + 9{H2O}', 'C ve H\'yi denkleştir.'], ['O atoms on the right: 8 + 9 = 17 → x = 8.5', 'Sağda 17 O atomu.'], ['2{C8H18} + 17{O2} -> 16CO + 18{H2O}', 'Tam sayılara çevir.']],
        c: '2{C8H18} + 17{O2} -> 16CO + 18{H2O}' },
      { m: 'How much heat is released when 1.00 kg of methane burns completely? (ΔH_c = −891 kJ mol^-1, M = 16.05 g mol^-1)', mt: '1,00 kg metan tam yanınca ne kadar ısı açığa çıkar?',
        a: [['n = [[1000|16.05]] = 62.3 mol', 'Mol sayısı.'], ['q = 62.3 × 891 = 5.55 × 10^4 kJ', 'Isı.']],
        c: '5.55 × 10^4 kJ' }
    ],
    kartlar: [
      ['Products of incomplete combustion of a hydrocarbon?', T('Carbon monoxide and/or carbon (soot), and water.', 'CO ve/veya C (is) ile su.')],
      ['Why is CO toxic?', T('It binds strongly to haemoglobin and reduces oxygen transport.', 'Hemoglobine güçlü bağlanır, oksijen taşınmasını azaltır.')],
      ['Equation for the fermentation of glucose?', T('{C6H12O6} -> 2{C2H5OH} + 2{CO2}', 'Glikozun fermantasyonu.')],
      ['Cathode reaction of an acidic hydrogen fuel cell?', T('{O2} + 4{H^+} + 4e^- -> 2{H2O}', 'Katot tepkimesi.')],
      ['How do greenhouse gases warm the Earth?', T('They absorb and re-emit infrared radiation from the Earth\'s surface.', 'Yerden yayılan kızılötesi ışınımı soğurup yeniden yayarlar.')]
    ],
    sorular: [
      { id: 'ib-r13-1', z: 2, m: 'Which balanced equation represents the incomplete combustion of propane forming carbon monoxide and water only?', s: ['2{C3H8} + 7{O2} -> 6CO + 8{H2O}', '{C3H8} + 5{O2} -> 3{CO2} + 4{H2O}', '{C3H8} + 2{O2} -> 3C + 4{H2O}', '{C3H8} + 3{O2} -> 3CO + 4{H2O}'], d: 0,
        c: '6 C, 16 H, 14 O on both sides. The second is complete combustion, the third gives soot, the fourth is not balanced (6 O vs 7 O).',
        mt: 'Propanın yalnız CO ve su veren eksik yanmasını hangi denkleştirilmiş denklem gösterir?', ct: 'İki tarafta da 6 C, 16 H, 14 O. Diğerleri tam yanma, is oluşumu ya da denkleşmemiş denklem.' },
      { id: 'ib-r13-2', z: 3, m: 'Methane (ΔH_c = −891 kJ mol^-1) and octane (ΔH_c = −5470 kJ mol^-1) are each burned to release 10 000 kJ. What mass of {CO2} does the octane produce? (M({CO2}) = 44.01 g mol^-1)', s: ['80.4 g', '494 g', '644 g', '5150 g'], d: 2,
        c: 'n(octane) = [[10 000|5470]] = 1.83 mol → {CO2} = 8 × 1.83 = 14.6 mol → 644 g. Methane would give 494 g; 80.4 g forgets the factor 8.',
        mt: 'Metan ve oktan ayrı ayrı 10 000 kJ enerji verecek kadar yakılıyor. Oktan kaç gram {CO2} oluşturur?', ct: 'Oktan 1,83 mol; {CO2} 8 × 1,83 = 14,6 mol = 644 g. Metan 494 g verirdi.' },
      { id: 'ib-r13-3', z: 2, m: 'Why is bioethanol described as approximately carbon neutral?', s: ['Ethanol contains no carbon atoms.', 'Burning ethanol produces no carbon dioxide.', 'Fermentation absorbs carbon dioxide from the air.', 'The carbon dioxide released on burning was absorbed from the air by the plants during photosynthesis.'], d: 3,
        c: 'The plants took in the same {CO2} during growth; farming and processing add some emissions, so it is only approximately neutral.',
        mt: 'Biyoetanol neden yaklaşık karbon nötr sayılır?', ct: 'Yanınca çıkan {CO2}\'yi bitkiler büyürken fotosentezle havadan almıştı.' },
      { id: 'ib-r13-4', z: 2, m: 'Which half-equation occurs at the cathode of a hydrogen fuel cell with an acidic electrolyte?', s: ['{H2} -> 2{H^+} + 2e^-', '{O2} + 4{H^+} + 4e^- -> 2{H2O}', '{O2} + 2{H2O} + 4e^- -> 4{OH^-}', '2{H2O} -> {O2} + 4{H^+} + 4e^-'], d: 1,
        c: 'Reduction occurs at the cathode: oxygen gains electrons and combines with {H^+}. The third equation is the alkaline cathode.',
        mt: 'Asidik elektrolitli hidrojen yakıt hücresinin katodunda hangi yarı tepkime olur?', ct: 'Katotta indirgenme: {O2}, {H^+} ve elektronlarla su verir. Üçüncü denklem bazik ortamın katodudur.' },
      { id: 'ib-r13-5', z: 2, m: 'Which fuel has the highest specific energy (energy released per gram)?<br>ΔH_c / kJ mol^-1 and M / g mol^-1: hydrogen −286, 2.02; methane −891, 16.05; ethanol −1367, 46.08; octane −5470, 114.26', s: ['hydrogen', 'methane', 'ethanol', 'octane'], d: 0,
        c: 'Specific energies (kJ g^-1): hydrogen 142, methane 55.5, octane 47.9, ethanol 29.7.',
        mt: 'Hangi yakıtın gram başına açığa çıkardığı enerji (özgül enerji) en büyüktür?', ct: 'kJ g^-1: hidrojen 142, metan 55,5, oktan 47,9, etanol 29,7.' },
      { id: 'ib-r13-6', z: 3, m: 'Burning 0.500 g of ethanol (ΔH_c = −1367 kJ mol^-1, M = 46.08 g mol^-1) heats 200 g of water. Only 60.0 % of the heat released reaches the water. What is the temperature rise of the water? (c = 4.18 J g^-1 K^-1)', s: ['7.1 K', '10.6 K', '17.7 K', '29.6 K'], d: 1,
        c: 'q = [[0.500|46.08]] × 1367 = 14.8 kJ; to water 0.600 × 14.8 = 8.90 kJ; ΔT = [[8900|200 × 4.18]] = 10.6 K. 17.7 K assumes no loss.',
        mt: '0,500 g etanol yakılarak 200 g su ısıtılıyor; açığa çıkan ısının yalnız %60,0\'ı suya geçiyor. Suyun sıcaklık artışı nedir?', ct: 'Toplam ısı 14,8 kJ; suya 8,90 kJ; ΔT = 8900/(200 × 4,18) = 10,6 K.' }
    ]
  });

  HZ.konuTanim({
    id: 'ib-r14', alan: 'r1', ad: 'R1.4 Entropy and spontaneity', hl: true,
    giris: ['(HL) Entropy, predicting and calculating ΔS, Gibbs energy, the temperature dependence of spontaneity and ΔG° = −RT ln K.', '(HL) Entropi, ΔS\'yi tahmin ve hesaplama, Gibbs enerjisi, kendiliğindenliğin sıcaklıkla değişimi ve ΔG = −RT ln K.'],
    ozet: [
      { b: 'Entropy', hl: true, m: [
        ['Entropy S (J K^-1 mol^-1) measures the dispersal of energy and matter: S(gas) >> S(liquid) > S(solid). Entropy increases with temperature, with the number of particles and on mixing.', 'Entropi enerji ve madde dağılımının ölçüsüdür: gaz >> sıvı > katı. Sıcaklık, tanecik sayısı ve karışmayla artar.'],
        ['ΔS^° = ΣS^°(products) − ΣS^°(reactants). Standard entropies of elements are not zero.', 'ΔS = Σ ürünler − Σ girenler. Elementlerin standart entropisi sıfır değildir.'],
        ['The sign of ΔS can be predicted from the change in the number of moles of gas: more gas → ΔS > 0.', 'ΔS\'nin işareti gaz mol sayısı değişiminden tahmin edilir: gaz artarsa ΔS > 0.']
      ] },
      { b: 'Gibbs energy', hl: true, m: [
        ['ΔG^° = ΔH^° − TΔS^°, with T in K and ΔS converted to kJ K^-1 mol^-1. A reaction is spontaneous when ΔG < 0.', 'ΔG = ΔH − TΔS (T kelvin, ΔS kJ\'ye çevrilir). ΔG < 0 ise tepkime kendiliğindendir.'],
        ['ΔH < 0 and ΔS > 0: spontaneous at all temperatures. ΔH > 0 and ΔS < 0: never. ΔH < 0 and ΔS < 0: spontaneous below T = ΔH/ΔS. ΔH > 0 and ΔS > 0: spontaneous above T = ΔH/ΔS.', 'Dört durum: (−, +) her sıcaklıkta; (+, −) hiçbir zaman; (−, −) T = ΔH/ΔS\'nin altında; (+, +) üstünde.'],
        ['ΔG^° = −RT ln K: ΔG^° < 0 corresponds to K > 1. At equilibrium ΔG = 0 (the Gibbs energy of the mixture is at a minimum).', 'ΔG = −RT ln K: ΔG < 0 ise K > 1. Dengede ΔG = 0.']
      ] }
    ],
    formuller: [
      ['Entropy change', 'ΔS^° = ΣS^°(products) − ΣS^°(reactants)', 'Multiply by coefficients.', 'Katsayılarla çarpın.'],
      ['Gibbs energy', 'ΔG^° = ΔH^° − TΔS^°', 'ΔH in kJ mol^-1, ΔS in kJ K^-1 mol^-1, T in K.', 'Birimleri eşleyin.'],
      ['Temperature of the change in spontaneity', 'T = [[ΔH|ΔS]]', 'Where ΔG = 0.', 'ΔG = 0 olduğu sıcaklık.'],
      ['Gibbs energy and K', 'ΔG^° = −RT ln K', 'R = 8.31 J K^-1 mol^-1 → ΔG in J mol^-1.', 'ΔG J mol^-1 cinsinden.']
    ],
    tuzaklar: [
      ['ΔS is usually given in J K^-1 mol^-1 and ΔH in kJ mol^-1: divide ΔS by 1000 before using ΔG = ΔH − TΔS.', 'ΔS genellikle J, ΔH kJ cinsindendir: ΔS\'yi 1000\'e bölün.'],
      ['Spontaneous does not mean fast: a thermodynamically favourable reaction may have a very high activation energy.', 'Kendiliğinden olmak hızlı olmak demek değildir: aktivasyon enerjisi çok yüksek olabilir.']
    ],
    ornekler: [
      { m: 'For {CaCO3}(s) -> CaO(s) + {CO2}(g), ΔH^° = +178 kJ mol^-1 and ΔS^° = +161 J K^-1 mol^-1. Determine the minimum temperature at which the decomposition is spontaneous.', mt: 'Kalsiyum karbonatın ayrışmasının kendiliğinden olduğu en düşük sıcaklığı bulun.',
        a: [['ΔG = 0 at the changeover: T = [[ΔH|ΔS]]', 'ΔG = 0 noktası.'], ['T = [[178|0.161]] = 1106 K (833 °C)', 'T = 1106 K.'], ['Above 1106 K, TΔS > ΔH and ΔG < 0.', '1106 K üstünde ΔG < 0.']],
        c: '1106 K' }
    ],
    kartlar: [
      ['Predict the sign of ΔS for {N2}(g) + 3{H2}(g) -> 2{NH3}(g).', T('Negative: 4 mol of gas → 2 mol of gas.', 'Negatif: 4 mol gazdan 2 mol gaz.')],
      ['When is a reaction with ΔH > 0 and ΔS > 0 spontaneous?', T('At high temperature, above T = ΔH/ΔS.', 'Yüksek sıcaklıkta, T = ΔH/ΔS\'nin üstünde.')],
      ['Relationship between ΔG^° and K?', T('ΔG^° = −RT ln K', 'ΔG = −RT ln K')],
      ['Value of ΔG at equilibrium?', T('Zero.', 'Sıfır.')],
      ['Why can a spontaneous reaction be slow?', T('Spontaneity is thermodynamic; rate depends on activation energy.', 'Kendiliğindenlik termodinamiktir; hız aktivasyon enerjisine bağlıdır.')]
    ],
    sorular: [
      { id: 'ib-r14-1', z: 2, hl: true, m: 'Which reaction has the largest positive entropy change?', s: ['{N2}(g) + 3{H2}(g) -> 2{NH3}(g)', '{CaCO3}(s) -> CaO(s) + {CO2}(g)', '2{H2O2}(l) -> 2{H2O}(l) + {O2}(g)', '{NH4NO3}(s) -> {N2O}(g) + 2{H2O}(g)'], d: 3,
        c: 'Three moles of gas form from one mole of solid. The second and third produce one mole of gas each; the first decreases the moles of gas.',
        mt: 'Hangi tepkimenin entropi değişimi en büyük pozitif değerdedir?', ct: 'Bir mol katıdan üç mol gaz oluşur. Diğerlerinde bir mol gaz oluşur ya da gaz azalır.' },
      { id: 'ib-r14-2', z: 3, hl: true, m: 'Calculate ΔS^° for 2{SO2}(g) + {O2}(g) -> 2{SO3}(g).<br>S^° / J K^-1 mol^-1: {SO2} 248; {O2} 205; {SO3} 257', s: ['−196 J K^-1 mol^-1', '−187 J K^-1 mol^-1', '+18 J K^-1 mol^-1', '+187 J K^-1 mol^-1'], d: 1,
        c: 'ΔS^° = 2(257) − [2(248) + 205] = 514 − 701 = −187 J K^-1 mol^-1 (3 mol gas → 2 mol gas, negative as expected).',
        mt: 'Verilen standart entropilerle ΔS\'yi hesaplayın.', ct: '2(257) − [2(248) + 205] = −187 J K^-1 mol^-1.' },
      { id: 'ib-r14-3', z: 3, hl: true, m: 'For {N2}(g) + 3{H2}(g) -> 2{NH3}(g), ΔH^° = −92 kJ mol^-1 and ΔS^° = −199 J K^-1 mol^-1. What is ΔG^° at 298 K?', s: ['−151 kJ mol^-1', '−92 kJ mol^-1', '−33 kJ mol^-1', '+5.9 × 10^4 kJ mol^-1'], d: 2,
        c: 'ΔG^° = −92 − 298 × (−0.199) = −92 + 59.3 = −33 kJ mol^-1. Not converting ΔS to kJ gives +5.9 × 10^4.',
        mt: 'Amonyak sentezi için 298 K\'de ΔG nedir?', ct: 'ΔG = −92 − 298 × (−0,199) = −33 kJ mol^-1.' },
      { id: 'ib-r14-4', z: 3, hl: true, m: 'For {CaCO3}(s) -> CaO(s) + {CO2}(g), ΔH^° = +178 kJ mol^-1 and ΔS^° = +161 J K^-1 mol^-1. Above which temperature is the decomposition spontaneous?', s: ['1.1 K', '298 K', '1106 K', '1.11 × 10^6 K'], d: 2,
        c: 'T = [[ΔH|ΔS]] = [[178 000 J mol^-1|161 J K^-1 mol^-1]] = 1106 K.',
        mt: 'Kalsiyum karbonatın ayrışması hangi sıcaklığın üstünde kendiliğindendir?', ct: 'T = 178 000/161 = 1106 K.' },
      { id: 'ib-r14-5', z: 3, hl: true, m: 'At 298 K a reaction has ΔG^° = −5.71 kJ mol^-1. What is the value of the equilibrium constant? (R = 8.31 J K^-1 mol^-1; ln 10 = 2.30)', s: ['0.10', '1.0', '2.3', '10'], d: 3,
        c: 'ln K = [[−ΔG^°|RT]] = [[5710|8.31 × 298]] = 2.30 → K = 10.',
        mt: '298 K\'de ΔG = −5,71 kJ mol^-1 olan tepkimenin denge sabiti nedir?', ct: 'ln K = 5710/(8,31 × 298) = 2,30 → K = 10.' },
      { id: 'ib-r14-6', z: 2, hl: true, m: 'A reaction is spontaneous only at low temperatures. What are the signs of ΔH and ΔS?', s: ['ΔH negative, ΔS negative', 'ΔH negative, ΔS positive', 'ΔH positive, ΔS positive', 'ΔH positive, ΔS negative'], d: 0,
        c: 'With ΔH < 0 and ΔS < 0, ΔG = ΔH − TΔS is negative only while TΔS is smaller in magnitude than ΔH, i.e. at low T.',
        mt: 'Bir tepkime yalnız düşük sıcaklıklarda kendiliğinden. ΔH ve ΔS\'nin işaretleri nedir?', ct: 'ΔH < 0 ve ΔS < 0: −TΔS terimi küçük kaldıkça, yani düşük sıcaklıkta ΔG < 0.' }
    ]
  });

  HZ.konuTanim({
    id: 'ib-r21', alan: 'r2', ad: 'R2.1 How much? The amount of chemical change',
    giris: ['Mole ratios from equations, limiting reactants, percentage yield, atom economy and titration calculations.', 'Denklemlerden mol oranları, sınırlayıcı bileşen, yüzde verim, atom ekonomisi ve titrasyon hesapları.'],
    ozet: [
      { b: 'Equations and mole ratios', m: [
        ['Coefficients of a balanced equation give the mole ratios; state symbols (s), (l), (g) and (aq) complete the equation.', 'Denkleştirilmiş denklemin katsayıları mol oranlarını verir; hâl simgeleri denklemi tamamlar.'],
        ['Route: mass → amount (n = m/M) → mole ratio → amount of the substance asked for → mass, gas volume or concentration.', 'Yol: kütle → mol → mol oranı → istenen maddenin molü → kütle, gaz hacmi ya da derişim.']
      ] },
      { b: 'Limiting reactant, yield and atom economy', m: [
        ['Divide the amount of each reactant by its coefficient: the smallest result identifies the limiting reactant, which fixes the theoretical yield; the others are in excess.', 'Her girenin molünü katsayısına bölün: en küçük sonuç sınırlayıcı bileşendir ve teorik verimi belirler; diğerleri artandır.'],
        ['Percentage yield = (experimental yield ÷ theoretical yield) × 100. Yields fall below 100 % because of incomplete or reversible reactions, side reactions and losses during transfer and purification.', 'Yüzde verim = (deneysel ÷ teorik) × 100. Tamamlanmayan ya da tersinir tepkimeler, yan tepkimeler ve aktarım/saflaştırma kayıpları verimi düşürür.'],
        ['Atom economy = (molar mass of desired product ÷ total molar mass of all reactants) × 100, using the coefficients. Addition reactions have 100 % atom economy.', 'Atom ekonomisi = (istenen ürünün molar kütlesi ÷ girenlerin toplam molar kütlesi) × 100, katsayılarla. Katılma tepkimelerinde %100.']
      ] },
      { b: 'Titration', m: [
        ['At the equivalence point the amounts react exactly in the ratio of the equation: n = c × V (V in dm^3).', 'Eşdeğerlik noktasında maddeler denklem oranında tam tepkir: n = c × V (V dm^3).'],
        ['Back titration: an excess of a reagent of known amount reacts with the sample; the excess is titrated. Useful for insoluble solids such as {CaCO3} in chalk or antacids.', 'Geri titrasyon: örneğe bilinen miktarda aşırı reaktif eklenir, artan kısım titre edilir; çözünmeyen katılar için kullanılır.']
      ] }
    ],
    formuller: [
      ['Percentage yield', '[[experimental yield|theoretical yield]] × 100 %', 'Both in the same units (g or mol).', 'Aynı birimde (g ya da mol).'],
      ['Atom economy', '[[M(desired product)|Σ M(all reactants)]] × 100 %', 'Use the coefficients of the balanced equation.', 'Denklem katsayılarını kullanın.'],
      ['Titration', 'n = c × V', 'V in dm^3; apply the mole ratio.', 'V dm^3; mol oranını uygulayın.']
    ],
    tuzaklar: [
      ['Calculate the theoretical yield from the limiting reactant, never from the reactant in excess.', 'Teorik verimi sınırlayıcı bileşenden hesaplayın, artandan değil.'],
      ['In atom economy each reactant counts with its coefficient: 2 mol of a reactant count twice.', 'Atom ekonomisinde girenler katsayılarıyla sayılır.']
    ],
    ornekler: [
      { m: '4.00 g of hydrogen reacts with 16.0 g of oxygen: 2{H2} + {O2} -> 2{H2O}. Identify the limiting reactant and calculate the mass of water formed. (M: {H2} 2.02, {O2} 32.00, {H2O} 18.02 g mol^-1)', mt: '4,00 g hidrojen 16,0 g oksijenle tepkimeye giriyor. Sınırlayıcı bileşeni bulun ve oluşan suyun kütlesini hesaplayın.',
        a: [['n({H2}) = 1.98 mol → ÷ 2 = 0.990; n({O2}) = 0.500 mol → ÷ 1 = 0.500', 'Mol ÷ katsayı.'], ['Oxygen is limiting; n({H2O}) = 2 × 0.500 = 1.00 mol', 'Oksijen sınırlayıcı.'], ['m = 1.00 × 18.02 = 18.0 g', 'Kütle.']],
        c: '{O2} limiting; 18.0 g' },
      { m: '25.00 cm^3 of ethanoic acid solution is titrated with 0.100 mol dm^-3 NaOH; 21.50 cm^3 is needed. Calculate the concentration of the acid.', mt: '25,00 cm^3 etanoik asit çözeltisi 0,100 mol dm^-3 NaOH ile titre ediliyor; 21,50 cm^3 harcanıyor. Asidin derişimini hesaplayın.',
        a: [['n(NaOH) = 0.100 × 0.02150 = 2.15 × 10^-3 mol', 'Bazın molü.'], ['{CH3COOH} + NaOH -> {CH3COONa} + {H2O}: 1 : 1', 'Oran 1 : 1.'], ['c = [[2.15 × 10^-3|0.02500]] = 0.0860 mol dm^-3', 'Derişim.']],
        c: '0.0860 mol dm^-3' }
    ],
    kartlar: [
      ['How do you identify the limiting reactant?', T('Divide each amount (mol) by its coefficient; the smallest value is limiting.', 'Her molü katsayısına bölün; en küçük olan sınırlayıcıdır.')],
      ['Formula for atom economy?', T('M(desired product) ÷ ΣM(reactants) × 100 %', 'İstenen ürün ÷ girenlerin toplamı × 100.')],
      ['Give two reasons for a yield below 100 %.', T('Incomplete/reversible reaction; side reactions; losses on transfer or purification.', 'Tamamlanmayan tepkime, yan tepkimeler, kayıplar.')],
      ['When is a back titration used?', T('When the sample is insoluble or reacts slowly, e.g. {CaCO3} in an antacid tablet.', 'Örnek çözünmüyorsa ya da yavaş tepkiyorsa.')],
      ['Atom economy of an addition reaction?', T('100 %', '%100')]
    ],
    sorular: [
      { id: 'ib-r21-1', z: 3, m: '5.00 g of aluminium reacts with 10.0 g of chlorine: 2Al + 3{Cl2} -> 2{AlCl3}. What is the maximum mass of {AlCl3} that can form? (M: Al 26.98; {Cl2} 70.90; {AlCl3} 133.33 g mol^-1)', s: ['6.27 g', '12.5 g', '18.8 g', '24.7 g'], d: 1,
        c: 'Al: [[0.185|2]] = 0.0927; {Cl2}: [[0.141|3]] = 0.0470 → chlorine is limiting. n({AlCl3}) = 0.141 × [[2|3]] = 0.0940 mol → 12.5 g. 24.7 g is based on Al.',
        mt: '5,00 g alüminyum 10,0 g klorla tepkimeye giriyor. En fazla kaç gram {AlCl3} oluşabilir?', ct: 'Mol ÷ katsayı: Al 0,0927, {Cl2} 0,0470 → klor sınırlayıcı. {AlCl3} 0,0940 mol = 12,5 g.' },
      { id: 'ib-r21-2', z: 2, m: 'Heating 10.0 g of calcium carbonate produced 4.20 g of calcium oxide. What is the percentage yield? (M: {CaCO3} 100.09, CaO 56.08 g mol^-1)', s: ['42.0 %', '56.0 %', '75.0 %', '133 %'], d: 2,
        c: 'Theoretical: 0.0999 mol CaO = 5.60 g; yield = [[4.20|5.60]] × 100 = 75.0 %.',
        mt: '10,0 g kalsiyum karbonat ısıtılınca 4,20 g CaO elde ediliyor. Yüzde verim nedir?', ct: 'Teorik CaO 5,60 g; verim 4,20/5,60 × 100 = %75,0.' },
      { id: 'ib-r21-3', z: 2, m: 'What is the atom economy for producing ethanol by fermentation, {C6H12O6} -> 2{C2H5OH} + 2{CO2}? (M: {C6H12O6} 180.18; {C2H5OH} 46.08 g mol^-1)', s: ['25.6 %', '48.9 %', '51.1 %', '100 %'], d: 2,
        c: 'Atom economy = [[2 × 46.08|180.18]] × 100 = 51.1 %. 25.6 % forgets the coefficient 2; 48.9 % is the share of {CO2}.',
        mt: 'Fermantasyonla etanol üretiminin atom ekonomisi nedir?', ct: '2 × 46,08/180,18 × 100 = %51,1.' },
      { id: 'ib-r21-4', z: 2, m: '25.00 cm^3 of sodium hydroxide solution is neutralized by 20.00 cm^3 of 0.150 mol dm^-3 sulfuric acid. What is the concentration of the sodium hydroxide?', s: ['0.0600 mol dm^-3', '0.120 mol dm^-3', '0.188 mol dm^-3', '0.240 mol dm^-3'], d: 3,
        c: '{H2SO4} + 2NaOH -> {Na2SO4} + 2{H2O}: n(acid) = 3.00 × 10^-3 mol → n(NaOH) = 6.00 × 10^-3 mol; c = [[6.00 × 10^-3|0.02500]] = 0.240 mol dm^-3. 0.120 ignores the 1 : 2 ratio.',
        mt: '25,00 cm^3 NaOH çözeltisi 20,00 cm^3 0,150 mol dm^-3 sülfürik asitle nötrleşiyor. NaOH\'nin derişimi nedir?', ct: 'Oran 1 : 2: NaOH 6,00 × 10^-3 mol; c = 0,240 mol dm^-3.' },
      { id: 'ib-r21-5', z: 3, m: 'A 0.500 g sample of impure calcium carbonate is added to 50.0 cm^3 of 0.200 mol dm^-3 HCl (an excess). The excess acid needs 22.0 cm^3 of 0.100 mol dm^-3 NaOH for neutralization. What is the percentage by mass of {CaCO3} in the sample? (M({CaCO3}) = 100.09 g mol^-1)', s: ['22.0 %', '39.0 %', '78.1 %', '156 %'], d: 2,
        c: 'HCl added 0.0100 mol; excess 2.20 × 10^-3 mol; reacted 7.80 × 10^-3 mol → {CaCO3} = 3.90 × 10^-3 mol (1 : 2) = 0.390 g → 78.1 %. Forgetting the 1 : 2 ratio gives 156 %.',
        mt: '0,500 g saf olmayan {CaCO3} 50,0 cm^3 0,200 mol dm^-3 HCl\'ye (aşırı) ekleniyor. Artan asit 22,0 cm^3 0,100 mol dm^-3 NaOH ile nötrleşiyor. Örnekteki {CaCO3} yüzdesi nedir?', ct: 'Eklenen HCl 0,0100 mol; artan 0,00220; harcanan 0,00780 mol → {CaCO3} 0,00390 mol = 0,390 g → %78,1.' },
      { id: 'ib-r21-6', z: 2, m: 'How many moles of oxygen are needed for the complete combustion of 0.20 mol of propan-1-ol, {C3H7OH}?', s: ['0.90', '1.0', '1.8', '2.0'], d: 0,
        c: '{C3H7OH} + 4.5{O2} -> 3{CO2} + 4{H2O} (O: 1 + 9 = 6 + 4). 0.20 × 4.5 = 0.90 mol. 1.0 mol ignores the oxygen atom in the alcohol.',
        mt: '0,20 mol propan-1-olün tam yanması için kaç mol oksijen gerekir?', ct: 'Denklem: {C3H7OH} + 4,5{O2} -> 3{CO2} + 4{H2O}; 0,20 × 4,5 = 0,90 mol.' },
      { id: 'ib-r21-7', z: 2, m: 'What volume of hydrogen, measured at STP, is produced when 0.540 g of aluminium reacts with excess hydrochloric acid? 2Al + 6HCl -> 2{AlCl3} + 3{H2} (A_r(Al) = 26.98; molar volume 22.7 dm^3 mol^-1)', s: ['0.454 dm^3', '0.681 dm^3', '1.36 dm^3', '2.04 dm^3'], d: 1,
        c: 'n(Al) = 0.0200 mol → n({H2}) = 0.0200 × [[3|2]] = 0.0300 mol → V = 0.0300 × 22.7 = 0.681 dm^3.',
        mt: '0,540 g alüminyum aşırı HCl ile tepkimeye girince STP\'de kaç dm^3 hidrojen oluşur?', ct: 'Al 0,0200 mol; {H2} 0,0300 mol; 0,0300 × 22,7 = 0,681 dm^3.' },
      { id: 'ib-r21-8', z: 3, m: 'In an ammonia plant, {N2} + 3{H2} <=> 2{NH3}, 28.0 kg of nitrogen (with excess hydrogen) gives 13.6 kg of ammonia. What is the percentage yield? (M: {N2} 28.02; {NH3} 17.04 g mol^-1)', s: ['20.0 %', '39.9 %', '48.6 %', '79.9 %'], d: 1,
        c: 'Theoretical: 999 mol {N2} → 1998 mol {NH3} = 34.1 kg; yield = [[13.6|34.1]] × 100 = 39.9 %. 79.9 % forgets the factor 2.',
        mt: 'Amonyak tesisinde 28,0 kg azottan (hidrojen aşırı) 13,6 kg amonyak elde ediliyor. Yüzde verim nedir?', ct: 'Teorik amonyak 34,1 kg; verim 13,6/34,1 × 100 = %39,9.' }
    ]
  });

  HZ.konuTanim({
    id: 'ib-r22', alan: 'r2', ad: 'R2.2 How fast? The rate of chemical change',
    giris: ['Measuring rates, collision theory, the Maxwell–Boltzmann distribution, catalysts and (HL) rate equations, half-life, mechanisms and the Arrhenius equation.', 'Hız ölçümü, çarpışma kuramı, Maxwell–Boltzmann dağılımı, katalizörler ve (HL) hız denklemi, yarılanma süresi, mekanizma ve Arrhenius denklemi.'],
    ozet: [
      { b: 'Measuring rates', m: [
        ['Rate = change in concentration (or mass, gas volume, absorbance) per unit time. The rate at a given moment is the gradient of the tangent to the curve at that time.', 'Hız = birim zamandaki derişim (ya da kütle, gaz hacmi) değişimi. Bir andaki hız eğriye o anda çizilen teğetin eğimidir.'],
        ['Methods: gas collection in a syringe, mass loss on a balance, colour change with a colorimeter, pH or conductivity; for clock reactions rate ∝ 1/time.', 'Yöntemler: şırıngada gaz, terazide kütle kaybı, kolorimetreyle renk, pH ya da iletkenlik; saat tepkimelerinde hız ∝ 1/süre.']
      ] },
      { b: 'Collision theory and the factors affecting rate', m: [
        ['Particles react only when they collide with energy at least equal to E_a and with a suitable orientation.', 'Tanecikler yalnız en az E_a enerjisiyle ve uygun yönelimle çarpışırsa tepkir.'],
        ['Higher concentration, gas pressure or surface area increases the frequency of collisions. Higher temperature increases collision frequency and, more importantly, the fraction of particles with E ≥ E_a.', 'Derişim, basınç ve yüzey alanı çarpışma sıklığını artırır. Sıcaklık sıklığı ve özellikle E_a\'yı aşan tanecik oranını artırır.'],
        ['Maxwell–Boltzmann distribution: at higher T the peak moves to higher energy and becomes lower; the area under the curve (total number of particles) does not change.', 'Maxwell–Boltzmann: sıcaklık artınca tepe sağa kayar ve alçalır; eğri altındaki alan (tanecik sayısı) değişmez.'],
        ['A catalyst provides an alternative pathway with a lower E_a. It is not consumed and does not change ΔH or the position of equilibrium.', 'Katalizör daha düşük E_a\'lı başka bir yol sağlar; harcanmaz; ΔH ve denge konumunu değiştirmez.']
      ] },
      { b: 'Rate equations, mechanisms and Arrhenius', hl: true, m: [
        ['Rate = k[A]^m[B]^n. The orders m and n are found by experiment (not from the coefficients); the overall order is m + n.', 'Hız = k[A]^m[B]^n. Dereceler deneyle bulunur (katsayılardan değil); toplam derece m + n.'],
        ['Zero order: rate independent of [A]; first order: rate ∝ [A] and constant half-life t_{½} = ln 2/k; second order: rate ∝ [A]^2. Units of k: zero order mol dm^-3 s^-1, first s^-1, second dm^3 mol^-1 s^-1.', 'Sıfırıncı derece: hız [A]\'dan bağımsız; birinci: hız ∝ [A], sabit yarılanma süresi; ikinci: hız ∝ [A]^2. k birimleri derece ile değişir.'],
        ['The rate-determining step is the slowest step; species in the rate equation appear in that step or before it. Molecularity is the number of particles in an elementary step.', 'Hız belirleyen basamak en yavaş basamaktır; hız denklemindeki türler bu basamakta ya da öncesinde bulunur.'],
        ['Arrhenius: k = Ae^{−E_a/RT}, so ln k = −E_a/(RT) + ln A; a graph of ln k against 1/T is a straight line with gradient −E_a/R.', 'Arrhenius: ln k – 1/T grafiği eğimi −E_a/R olan bir doğrudur.']
      ] }
    ],
    formuller: [
      ['Average rate', 'rate = [[Δ(concentration)|Δt]]', 'Units: mol dm^-3 s^-1.', 'Birim: mol dm^-3 s^-1.'],
      ['Rate equation (HL)', 'rate = k[A]^m[B]^n', 'Orders from experiment.', 'Dereceler deneyden.'],
      ['First-order half-life (HL)', 't_{½} = [[ln 2|k]] = [[0.693|k]]', 'Independent of concentration.', 'Derişimden bağımsız.'],
      ['Arrhenius (HL)', 'ln k = −[[E_a|RT]] + ln A', 'Gradient of ln k vs 1/T is −E_a/R.', 'Eğim −E_a/R.'],
      ['Two temperatures (HL)', 'ln [[k_2|k_1]] = [[E_a|R]] ([[1|T_1]] − [[1|T_2]])', 'T in kelvin; R = 8.31 J K^-1 mol^-1.', 'T kelvin.']
    ],
    tuzaklar: [
      ['Orders are not the coefficients of the overall equation unless the reaction is a single elementary step.', 'Dereceler, tepkime tek basamaklı değilse genel denklemin katsayıları değildir.'],
      ['A catalyst lowers E_a of the forward and reverse reactions by the same amount.', 'Katalizör ileri ve geri tepkimelerin E_a\'sını aynı miktarda düşürür.'],
      ['A rise in temperature increases the rate mainly because more particles have E ≥ E_a, not only because collisions are more frequent.', 'Sıcaklık hızı esas olarak E_a\'yı aşan tanecik sayısını artırarak yükseltir.']
    ],
    ornekler: [
      { m: 'Explain, using the Maxwell–Boltzmann distribution, why a small rise in temperature can greatly increase the rate of reaction.', mt: 'Maxwell–Boltzmann dağılımını kullanarak küçük bir sıcaklık artışının hızı neden çok artırdığını açıklayın.',
        a: [['At higher T the curve flattens and shifts to higher energies; the area is unchanged.', 'Eğri yayılır ve sağa kayar; alan aynı kalır.'], ['The area to the right of E_a (particles with E ≥ E_a) increases considerably.', 'E_a\'nın sağındaki alan belirgin biçimde büyür.'], ['So a much larger fraction of collisions are successful; collision frequency also rises slightly.', 'Başarılı çarpışma oranı çok artar; çarpışma sıklığı da biraz artar.']],
        c: 'More particles with E ≥ E_a' },
      { m: '(HL) For A + B -> C, doubling [A] at constant [B] doubles the initial rate; doubling [B] at constant [A] has no effect. Deduce the rate equation and the units of k.', mt: '(HL) [A] iki katına çıkınca başlangıç hızı iki katına çıkıyor; [B] iki katına çıkınca değişmiyor. Hız denklemini ve k\'nın birimini bulun.',
        a: [['[A] × 2 → rate × 2: first order in A.', 'A\'ya göre birinci derece.'], ['[B] × 2 → no change: zero order in B.', 'B\'ye göre sıfırıncı derece.'], ['rate = k[A]; k = rate/[A] → units s^-1.', 'k birimi s^-1.']],
        c: 'rate = k[A]; s^-1' }
    ],
    kartlar: [
      ['Two conditions for a successful collision?', T('Energy ≥ E_a and correct orientation.', 'E_a\'ya eşit ya da büyük enerji ve uygun yönelim.')],
      ['How does a catalyst increase the rate?', T('It provides an alternative pathway with lower activation energy.', 'Daha düşük aktivasyon enerjili başka bir yol sağlar.')],
      ['What stays constant when the Maxwell–Boltzmann curve changes with T?', T('The area under the curve (number of particles).', 'Eğri altındaki alan (tanecik sayısı).')],
      ['(HL) Units of k for a first-order reaction?', T('s^-1', 's^-1')],
      ['(HL) What does the gradient of ln k against 1/T give?', T('−E_a/R', '−E_a/R')],
      ['(HL) What is the rate-determining step?', T('The slowest step in the mechanism.', 'Mekanizmanın en yavaş basamağı.')]
    ],
    sorular: [
      { id: 'ib-r22-1', z: 2, m: 'Marble chips react with hydrochloric acid. The total volume of {CO2} collected is 60 cm^3 after 30 s and 90 cm^3 after 60 s. What is the average rate of gas production between 30 s and 60 s?', s: ['0.50 cm^3 s^-1', '1.0 cm^3 s^-1', '1.5 cm^3 s^-1', '2.0 cm^3 s^-1'], d: 1,
        c: '[[90 − 60|60 − 30]] = 1.0 cm^3 s^-1. 1.5 is the average from 0 to 60 s and 2.0 the average over the first 30 s.',
        mt: 'Mermer parçaları HCl ile tepkimeye giriyor. 30 s\'de toplam 60 cm^3, 60 s\'de toplam 90 cm^3 {CO2} toplanıyor. 30–60 s arasındaki ortalama hız nedir?', ct: '(90 − 60)/(60 − 30) = 1,0 cm^3 s^-1.' },
      { id: 'ib-r22-2', z: 2, m: 'Which change increases the rate of a reaction mainly by increasing the fraction of particles with energy greater than or equal to the activation energy?', s: ['increasing the concentration of a reactant', 'grinding a solid reactant into a powder', 'increasing the pressure of a gaseous reactant', 'increasing the temperature'], d: 3,
        c: 'Temperature shifts the Maxwell–Boltzmann distribution so many more particles exceed E_a. The other changes only increase the collision frequency.',
        mt: 'Hangi değişiklik tepkime hızını esas olarak aktivasyon enerjisini aşan tanecik oranını artırarak yükseltir?', ct: 'Sıcaklık dağılımı kaydırır, E_a\'yı aşan tanecik oranı artar. Diğerleri yalnız çarpışma sıklığını artırır.' },
      { id: 'ib-r22-3', z: 2, m: 'Which statement about a catalyst is correct?', s: ['It increases the kinetic energy of the colliding particles.', 'It changes the enthalpy change of the reaction.', 'It provides an alternative pathway with a lower activation energy.', 'It shifts the position of equilibrium towards the products.'], d: 2,
        c: 'The catalysed route has a lower E_a; ΔH, the particle energies and the equilibrium position are unchanged.',
        mt: 'Katalizörle ilgili hangi ifade doğrudur?', ct: 'Katalizör daha düşük E_a\'lı bir yol sunar; ΔH, tanecik enerjisi ve denge konumu değişmez.' },
      { id: 'ib-r22-4', z: 2, m: 'The temperature of a gas sample is increased. How does its Maxwell–Boltzmann distribution change?', s: ['The peak moves to higher energy and becomes higher.', 'The area under the curve increases.', 'The curve shifts to lower energy.', 'The peak moves to higher energy and becomes lower; the area stays the same.'], d: 3,
        c: 'The particles spread over a wider range of energies: the peak shifts right and drops; the number of particles (area) is constant.',
        mt: 'Bir gaz örneğinin sıcaklığı artırılıyor. Maxwell–Boltzmann dağılımı nasıl değişir?', ct: 'Tepe sağa kayar ve alçalır; alan (tanecik sayısı) aynı kalır.' },
      { id: 'ib-r22-5', z: 3, hl: true, m: 'For 2NO(g) + {O2}(g) -> 2{NO2}(g) the following initial rates were measured:<br>[NO] = 0.010, [{O2}] = 0.010 mol dm^-3: rate 2.5 × 10^-5 mol dm^-3 s^-1<br>[NO] = 0.020, [{O2}] = 0.010 mol dm^-3: rate 1.0 × 10^-4 mol dm^-3 s^-1<br>[NO] = 0.020, [{O2}] = 0.020 mol dm^-3: rate 2.0 × 10^-4 mol dm^-3 s^-1<br>What is the rate equation?', s: ['rate = k[NO][{O2}]', 'rate = k[NO]^2[{O2}]', 'rate = k[NO]^2[{O2}]^2', 'rate = k[NO][{O2}]^2'], d: 1,
        c: 'Doubling [NO] (rows 1→2) multiplies the rate by 4: second order. Doubling [{O2}] (rows 2→3) doubles the rate: first order.',
        mt: 'Verilen başlangıç hızlarına göre hız denklemi nedir?', ct: '[NO] iki katına çıkınca hız 4 katına çıkar: ikinci derece. [{O2}] iki katına çıkınca hız 2 katına çıkar: birinci derece.' },
      { id: 'ib-r22-6', z: 2, hl: true, m: 'What are the units of the rate constant of a reaction that is second order overall?', s: ['s^-1', 'mol dm^-3 s^-1', 'dm^3 mol^-1 s^-1', 'dm^6 mol^-2 s^-1'], d: 2,
        c: 'k = [[rate|[A]^2]] = [[mol dm^-3 s^-1|(mol dm^-3)^2]] = dm^3 mol^-1 s^-1.',
        mt: 'Toplam ikinci dereceden bir tepkimenin hız sabitinin birimi nedir?', ct: 'k = hız/[A]^2 → dm^3 mol^-1 s^-1.' },
      { id: 'ib-r22-7', z: 3, hl: true, m: 'A first-order reaction has a half-life of 40 s. What percentage of the reactant has reacted after 120 s?', s: ['33.3 %', '66.7 %', '75.0 %', '87.5 %'], d: 3,
        c: '120 s = 3 half-lives: (½)^3 = 12.5 % remains, so 87.5 % has reacted.',
        mt: 'Birinci dereceden bir tepkimenin yarılanma süresi 40 s. 120 s sonra girenin yüzde kaçı tepkimeye girmiştir?', ct: '120 s üç yarılanma süresidir; %12,5 kalır, %87,5 tepkimeye girer.' },
      { id: 'ib-r22-8', z: 3, hl: true, m: 'The rate constant of a reaction doubles when the temperature rises from 300 K to 310 K. What is the activation energy? (R = 8.31 J K^-1 mol^-1; ln 2 = 0.693)', s: ['0.576 kJ mol^-1', '5.76 kJ mol^-1', '53.6 kJ mol^-1', '536 kJ mol^-1'], d: 2,
        c: 'E_a = [[R ln 2|1/300 − 1/310]] = [[8.31 × 0.693|1.075 × 10^-4]] = 5.36 × 10^4 J mol^-1 = 53.6 kJ mol^-1.',
        mt: 'Sıcaklık 300 K\'den 310 K\'ye çıkınca hız sabiti iki katına çıkıyor. Aktivasyon enerjisi nedir?', ct: 'E_a = R ln2/(1/300 − 1/310) = 53,6 kJ mol^-1.' }
    ]
  });

  HZ.konuTanim({
    id: 'ib-r23', alan: 'r2', ad: 'R2.3 How far? The extent of chemical change',
    giris: ['Dynamic equilibrium, the equilibrium constant, Le Chatelier\'s principle and (HL) the reaction quotient, equilibrium calculations and ΔG° = −RT ln K.', 'Dinamik denge, denge sabiti, Le Chatelier ilkesi ve (HL) tepkime oranı, denge hesapları ve ΔG = −RT ln K.'],
    ozet: [
      { b: 'Dynamic equilibrium and K', m: [
        ['In a closed system at equilibrium the forward and reverse rates are equal and the concentrations are constant (not necessarily equal).', 'Kapalı sistemde dengede ileri ve geri hızlar eşittir, derişimler sabittir (eşit olmaları gerekmez).'],
        ['For aA + bB <=> cC + dD: K = [C]^c[D]^d ÷ ([A]^a[B]^b). Pure solids and liquids are left out of heterogeneous equilibria.', 'aA + bB ⇌ cC + dD için K ifadesi; heterojen dengede saf katı ve sıvılar yazılmaz.'],
        ['K >> 1: products dominate; K << 1: reactants dominate. Reversing the equation gives 1/K; doubling the coefficients gives K^2.', 'K >> 1 ürünler, K << 1 girenler baskın. Denklem ters çevrilince 1/K, katsayılar ikiye katlanınca K^2.']
      ] },
      { b: 'Le Chatelier\'s principle', m: [
        ['A system at equilibrium responds to a change so as to partially counteract it: adding a reactant shifts the position to the right; increasing the pressure favours the side with fewer moles of gas.', 'Dengedeki sistem değişikliği kısmen karşılayacak yöne kayar: giren eklenirse sağa; basınç artarsa gaz molü az olan tarafa.'],
        ['Only a change of temperature changes K. For an exothermic forward reaction, raising the temperature decreases K.', 'K yalnız sıcaklıkla değişir. İleri tepkime ekzotermikse sıcaklık artışı K\'yı küçültür.'],
        ['A catalyst increases the forward and reverse rates equally: equilibrium is reached sooner but its position and K do not change.', 'Katalizör iki yönü eşit hızlandırır: denge daha çabuk kurulur, konum ve K değişmez.'],
        ['Haber process {N2} + 3{H2} <=> 2{NH3}, ΔH = −92 kJ mol^-1: about 200 atm, 450 °C and an iron catalyst, a compromise between yield, rate and cost.', 'Haber süreci: yaklaşık 200 atm, 450 °C ve demir katalizör; verim, hız ve maliyet uzlaşması.']
      ] },
      { b: 'Reaction quotient and equilibrium calculations', hl: true, m: [
        ['The reaction quotient Q has the same form as K but uses the concentrations at any moment: Q < K → net forward reaction; Q > K → net reverse reaction; Q = K → equilibrium.', 'Q, K ile aynı ifadedir ama anlık derişimlerle hesaplanır: Q < K ileri, Q > K geri, Q = K denge.'],
        ['ICE tables: initial, change (from the stoichiometry) and equilibrium concentrations. When K is very small the change x can be neglected compared with the initial concentrations.', 'ICE tablosu: başlangıç, değişim, denge. K çok küçükse x başlangıç derişimleri yanında ihmal edilir.'],
        ['ΔG^° = −RT ln K connects the position of equilibrium with thermodynamics.', 'ΔG = −RT ln K denge konumunu termodinamiğe bağlar.']
      ] }
    ],
    formuller: [
      ['Equilibrium constant', 'K = [[[C]^c[D]^d|[A]^a[B]^b]]', 'Equilibrium concentrations in mol dm^-3.', 'Denge derişimleri.'],
      ['Related equations', 'K(reverse) = [[1|K]]; K(× n) = K^n', 'Same temperature.', 'Aynı sıcaklıkta.'],
      ['Reaction quotient (HL)', 'Q < K → forward; Q > K → reverse', 'Q uses the concentrations at that moment.', 'Q anlık derişimlerle.']
    ],
    tuzaklar: [
      ['Pressure changes shift only equilibria with different numbers of gas moles on the two sides.', 'Basınç değişimi yalnız iki tarafta gaz molü farklıysa dengeyi kaydırır.'],
      ['A catalyst, or an inert gas added at constant volume, does not shift the position of equilibrium.', 'Katalizör ya da sabit hacimde eklenen soy gaz denge konumunu değiştirmez.'],
      ['Do not include solids or pure liquids (or water as the solvent) in K.', 'Katıları ve saf sıvıları (çözücü suyu) K\'ya yazmayın.']
    ],
    ornekler: [
      { m: '{N2O4}(g, colourless) <=> 2{NO2}(g, brown), ΔH = +58 kJ mol^-1. Predict the colour change when (a) the mixture is heated, (b) the pressure is increased at constant temperature.', mt: '{N2O4} (renksiz) ⇌ 2{NO2} (kahverengi), ΔH = +58 kJ. (a) Isıtılınca (b) sabit sıcaklıkta basınç artınca renk nasıl değişir?',
        a: [['(a) Forward reaction is endothermic: heating shifts the position to the right → darker brown (K increases).', '(a) İleri endotermik: ısıtınca sağa kayar, renk koyulaşır.'], ['(b) Higher pressure favours fewer gas moles (1 mol {N2O4}): position shifts left → paler (although the immediate effect of compression is darker).', '(b) Basınç artışı az gaz molü olan sola kaydırır, renk açılır (sıkıştırma anında önce koyulaşır).']],
        c: '(a) darker; (b) paler' },
      { m: '(HL) 0.500 mol of {H2} and 0.500 mol of {I2} are heated in a 1.00 dm^3 flask: {H2} + {I2} <=> 2HI. At equilibrium [HI] = 0.780 mol dm^-3. Calculate K.', mt: '(HL) 1,00 dm^3 kapta 0,500 mol {H2} ve 0,500 mol {I2} ısıtılıyor. Dengede [HI] = 0,780 mol dm^-3. K\'yı hesaplayın.',
        a: [['Change: HI +0.780 → {H2} and {I2} each −0.390.', 'Değişim: {H2} ve {I2} 0,390 azalır.'], ['Equilibrium: [{H2}] = [{I2}] = 0.110 mol dm^-3.', 'Denge derişimleri 0,110.'], ['K = [[0.780^2|0.110 × 0.110]] = 50.3', 'K ≈ 50.']],
        c: 'K ≈ 50' }
    ],
    kartlar: [
      ['Two features of dynamic equilibrium?', T('Forward rate = reverse rate; concentrations constant (closed system).', 'İleri hız = geri hız; derişimler sabit.')],
      ['Which factor changes the value of K?', T('Temperature only.', 'Yalnız sıcaklık.')],
      ['Effect of a catalyst on equilibrium?', T('Equilibrium reached faster; position and K unchanged.', 'Denge daha çabuk kurulur; konum ve K değişmez.')],
      ['K for the reverse reaction?', T('1/K', '1/K')],
      ['(HL) Q > K: which way does the reaction go?', T('Reverse (towards reactants).', 'Geri yönde (girenlere).')],
      ['Conditions of the Haber process?', T('About 200 atm, 450 °C, iron catalyst.', 'Yaklaşık 200 atm, 450 °C, demir katalizör.')]
    ],
    sorular: [
      { id: 'ib-r23-1', z: 2, m: 'What is the equilibrium constant expression for {CaCO3}(s) <=> CaO(s) + {CO2}(g)?', s: ['K = [[[CaO][{CO2}]|[{CaCO3}]]]', 'K = [[1|[{CO2}]]]', 'K = [[[{CaCO3}]|[CaO][{CO2}]]]', 'K = [{CO2}]'], d: 3,
        c: 'Pure solids have constant "concentrations" and are omitted, so only the gas appears: K = [{CO2}].',
        mt: '{CaCO3}(k) ⇌ CaO(k) + {CO2}(g) dengesinin denge sabiti ifadesi nedir?', ct: 'Saf katılar yazılmaz; yalnız gaz kalır: K = [{CO2}].' },
      { id: 'ib-r23-2', z: 2, m: 'Which equilibrium shifts to the right when the pressure is increased at constant temperature?', s: ['{H2}(g) + {I2}(g) <=> 2HI(g)', '{N2O4}(g) <=> 2{NO2}(g)', '2{SO2}(g) + {O2}(g) <=> 2{SO3}(g)', '{CaCO3}(s) <=> CaO(s) + {CO2}(g)'], d: 2,
        c: '3 mol of gas on the left, 2 mol on the right: higher pressure favours the right. The first has equal gas moles; the second and fourth shift left.',
        mt: 'Sabit sıcaklıkta basınç artırılınca hangi denge sağa kayar?', ct: 'Solda 3, sağda 2 mol gaz: basınç artışı sağı tercih eder.' },
      { id: 'ib-r23-3', z: 2, m: 'For {N2}(g) + 3{H2}(g) <=> 2{NH3}(g), ΔH = −92 kJ mol^-1. What happens when the temperature is increased?', s: ['K decreases and the equilibrium yield of ammonia decreases.', 'K increases and the equilibrium yield of ammonia increases.', 'K is unchanged but the rate decreases.', 'K decreases but the equilibrium yield of ammonia increases.'], d: 0,
        c: 'The forward reaction is exothermic, so heating favours the endothermic reverse reaction: K and the yield fall (the rate still increases).',
        mt: 'Amonyak dengesinde sıcaklık artırılınca ne olur?', ct: 'İleri tepkime ekzotermiktir; ısıtma geri yönü destekler: K ve verim azalır (hız yine artar).' },
      { id: 'ib-r23-4', z: 3, m: 'For 2{SO2}(g) + {O2}(g) <=> 2{SO3}(g), K = 400 at a certain temperature. What is K for {SO3}(g) <=> {SO2}(g) + ½{O2}(g) at the same temperature?', s: ['0.00250', '0.0500', '20.0', '200'], d: 1,
        c: 'Reverse: 1/400 = 0.00250; halve the coefficients: K = (0.00250)^{1/2} = 0.0500.',
        mt: 'K = 400 olan dengenin ters ve katsayıları yarıya indirilmiş hâlinin K değeri nedir?', ct: 'Ters: 1/400 = 0,00250; yarıya indirince karekök: 0,0500.' },
      { id: 'ib-r23-5', z: 2, m: 'What is the effect of adding a catalyst to a system already at equilibrium?', s: ['The position of equilibrium shifts towards the products.', 'The value of K increases.', 'Only the rate of the forward reaction increases.', 'The forward and reverse rates increase equally and the composition does not change.'], d: 3,
        c: 'A catalyst lowers E_a for both directions by the same amount, so both rates increase equally; K and the composition are unchanged.',
        mt: 'Dengedeki bir sisteme katalizör eklenmesinin etkisi nedir?', ct: 'İki yönün hızı eşit artar; K ve bileşim değişmez.' },
      { id: 'ib-r23-6', z: 3, hl: true, m: 'For {H2}(g) + {I2}(g) <=> 2HI(g), K = 50 at 700 K. A mixture at 700 K contains [{H2}] = 0.10, [{I2}] = 0.10 and [HI] = 1.0 mol dm^-3. Which statement is correct?', s: ['Q = 100, so the mixture reacts in the reverse direction.', 'Q = 100, so the mixture reacts in the forward direction.', 'Q = 10, so the mixture reacts in the forward direction.', 'Q = 50, so the system is at equilibrium.'], d: 0,
        c: 'Q = [[1.0^2|0.10 × 0.10]] = 100 > K = 50: net reverse reaction until Q falls to 50.',
        mt: 'K = 50 iken verilen derişimlerdeki karışım hangi yönde tepkir?', ct: 'Q = 1,0^2/(0,10 × 0,10) = 100 > 50: net tepkime geri yönde.' },
      { id: 'ib-r23-7', z: 3, hl: true, m: '0.200 mol of {PCl5} is placed in a 1.00 dm^3 flask and heated: {PCl5}(g) <=> {PCl3}(g) + {Cl2}(g). At equilibrium 0.050 mol of {Cl2} is present. What is the value of K?', s: ['0.0125', '0.0167', '0.0333', '0.333'], d: 1,
        c: 'Equilibrium: [{PCl5}] = 0.150, [{PCl3}] = [{Cl2}] = 0.050 mol dm^-3; K = [[0.050 × 0.050|0.150]] = 0.0167. Using the initial 0.200 gives 0.0125.',
        mt: '1,00 dm^3 kaba 0,200 mol {PCl5} konup ısıtılıyor; dengede 0,050 mol {Cl2} var. K nedir?', ct: 'Denge: [{PCl5}] = 0,150; [{PCl3}] = [{Cl2}] = 0,050; K = 0,0025/0,150 = 0,0167.' },
      { id: 'ib-r23-8', z: 2, hl: true, m: 'Which statement is correct for a reaction with ΔG^° = +20 kJ mol^-1 at 298 K?', s: ['K < 1, so the reactants are favoured at equilibrium.', 'K > 1, so the products are favoured at equilibrium.', 'K = 0, so no products form.', 'The reaction cannot reach equilibrium.'], d: 0,
        c: 'ln K = −ΔG^°/RT < 0 → K < 1 (here K ≈ 3 × 10^-4); some products still form.',
        mt: '298 K\'de ΔG = +20 kJ mol^-1 olan tepkime için hangisi doğrudur?', ct: 'ln K = −ΔG/RT < 0 → K < 1; girenler baskındır ama biraz ürün oluşur.' }
    ]
  });
})();
