/* IB Kimya · Structure 1 — Models of the particulate nature of matter (S1.1–S1.5)
   Maddeler [İngilizce, Türkçe]; sorularda mt = kökün Türkçesi, ct = çözümün Türkçesi. */
(function () {
  var T = function (en, tr) { return en + '<span class="tr">' + tr + '</span>'; };

  HZ.konuTanim({
    id: 'ib-s11', alan: 's1', ad: 'S1.1–S1.2 Particles, the nuclear atom and isotopes',
    giris: ['Elements, compounds and mixtures, separation techniques, kinetic molecular theory, subatomic particles and isotopes.', 'Element, bileşik ve karışımlar; ayırma yöntemleri; kinetik tanecik kuramı; atom altı tanecikler ve izotoplar.'],
    ozet: [
      { b: 'Elements, compounds and mixtures', m: [
        ['Elements contain one kind of atom; compounds contain two or more elements chemically combined in a fixed ratio; mixtures are physically combined and keep the properties of their components.', 'Element tek tür atom içerir; bileşikte elementler sabit oranda kimyasal olarak birleşir; karışımda bileşenler özelliklerini korur.'],
        ['Homogeneous mixtures have a uniform composition (salt water, air); heterogeneous mixtures do not (sand in water, oil and water).', 'Homojen karışımın her yeri aynı bileşimdedir (tuzlu su, hava); heterojen karışımda bileşim yerden yere değişir (kumlu su, yağ–su).'],
        ['Separation: filtration (insoluble solid), evaporation or crystallization (dissolved solid), distillation and fractional distillation (different boiling points), paper chromatography (different affinities for the stationary and mobile phases), solvation, magnetic attraction.', 'Ayırma: süzme (çözünmeyen katı), buharlaştırma ya da kristallendirme (çözünmüş katı), damıtma ve ayrımsal damıtma (kaynama noktası farkı), kâğıt kromatografisi (fazlara ilgi farkı), çözme, mıknatısla ayırma.'],
        ['R_f = distance moved by the spot ÷ distance moved by the solvent front, both measured from the baseline; 0 < R_f < 1.', 'R_f = lekenin aldığı yol ÷ çözücü cephesinin aldığı yol (ikisi de başlangıç çizgisinden); 0 < R_f < 1.']
      ] },
      { b: 'Kinetic molecular theory', m: [
        ['The absolute temperature (kelvin) is proportional to the average kinetic energy of the particles: T(K) = t(°C) + 273.15.', 'Mutlak sıcaklık (kelvin) taneciklerin ortalama kinetik enerjisiyle doğru orantılıdır: T(K) = t(°C) + 273,15.'],
        ['On a heating curve the temperature is constant during melting and boiling: the energy supplied overcomes intermolecular forces, so potential energy rises while kinetic energy does not.', 'Isıtma eğrisinde erime ve kaynama sırasında sıcaklık sabittir: verilen enerji tanecikler arası kuvvetleri yener; potansiyel enerji artar, kinetik enerji artmaz.'],
        ['Changes of state: melting, freezing, vaporization (evaporation at the surface, boiling throughout), condensation, sublimation (solid → gas) and deposition (gas → solid).', 'Hâl değişimleri: erime, donma, buharlaşma (yüzeyde) ve kaynama (her yerde), yoğunlaşma, süblimleşme (katı → gaz), kırağılaşma (gaz → katı).']
      ] },
      { b: 'The nuclear atom', m: [
        ['Atomic number Z = number of protons; mass number A = protons + neutrons. Nuclide notation: ^{A}_{Z}X. In a neutral atom the number of electrons equals Z.', 'Atom numarası Z = proton sayısı; kütle numarası A = proton + nötron. Gösterim: ^{A}_{Z}X. Nötr atomda elektron sayısı Z\'dir.'],
        ['Protons (relative mass 1, charge +1), neutrons (1, 0) and electrons (1/1836, −1). Almost all the mass is in the tiny, dense, positive nucleus.', 'Proton (bağıl kütle 1, yük +1), nötron (1, 0), elektron (1/1836, −1). Kütlenin neredeyse tamamı küçük, yoğun ve pozitif çekirdektedir.'],
        ['Isotopes: same Z, different numbers of neutrons. Same chemical properties (same electron configuration), different physical properties such as mass, density and rate of diffusion.', 'İzotoplar: Z aynı, nötron sayısı farklı. Kimyasal özellikleri aynı (elektron dizilimi aynı), kütle, yoğunluk, yayılma hızı gibi fiziksel özellikleri farklı.'],
        ['Relative atomic mass A_r is the weighted mean of the masses of the isotopes: A_r = Σ(isotopic mass × % abundance) ÷ 100.', 'Bağıl atom kütlesi A_r izotop kütlelerinin bolluğa göre ağırlıklı ortalamasıdır: A_r = Σ(izotop kütlesi × % bolluk) ÷ 100.']
      ] },
      { b: 'Mass spectra of elements', hl: true, m: [
        ['In the mass spectrum of an element each peak is one isotope: the m/z value gives the isotopic mass and the relative peak height gives the abundance.', 'Bir elementin kütle spektrumunda her tepe bir izotoptur: m/z izotop kütlesini, tepenin bağıl yüksekliği bolluğu verir.'],
        ['Chlorine shows peaks at m/z 35 and 37 in a 3 : 1 ratio, so A_r = (35 × 3 + 37 × 1) ÷ 4 = 35.5. For {Cl2^+} ions the peaks are at 70, 72, 74 in a 9 : 6 : 1 ratio.', 'Klor m/z 35 ve 37\'de 3 : 1 oranında tepe verir: A_r = 35,5. {Cl2^+} iyonlarında tepeler 70, 72, 74\'te, oran 9 : 6 : 1.']
      ] }
    ],
    formuller: [
      ['R_f value', 'R_f = [[distance moved by spot|distance moved by solvent front]]', 'Dimensionless; compare R_f values only under identical conditions.', 'Birimsizdir; R_f değerleri ancak aynı koşullarda karşılaştırılır.'],
      ['Kelvin temperature', 'T(K) = t(°C) + 273.15', 'Gas-law and kinetic-energy ratios always use kelvin.', 'Gaz yasası ve kinetik enerji oranlarında hep kelvin kullanılır.'],
      ['Relative atomic mass', 'A_r = [[Σ (isotopic mass × % abundance)|100]]', 'Weighted mean, not the simple mean of the isotopic masses.', 'Basit ortalama değil, ağırlıklı ortalamadır.']
    ],
    tuzaklar: [
      ['Isotopes react in the same way: chemistry depends on electrons, and isotopes have identical electron configurations.', 'İzotoplar aynı şekilde tepkimeye girer: kimya elektronlara bağlıdır ve izotopların elektron dizilimi aynıdır.'],
      ['R_f has no units and can never exceed 1; measure from the baseline, not from the bottom edge of the paper.', 'R_f birimsizdir ve 1\'i geçemez; ölçüm kâğıdın kenarından değil başlangıç çizgisinden yapılır.'],
      ['A flat section of a heating curve does not mean that no energy is absorbed: the energy goes into separating the particles.', 'Isıtma eğrisindeki düz bölüm enerji alınmadığı anlamına gelmez: enerji tanecikleri birbirinden ayırmaya gider.']
    ],
    ornekler: [
      { m: 'Boron has two stable isotopes, ^{10}B and ^{11}B, and A_r(B) = 10.81. Calculate the percentage abundance of ^{11}B.', mt: 'Borun iki kararlı izotopu var: ^{10}B ve ^{11}B; A_r(B) = 10,81. ^{11}B\'nin yüzde bolluğunu hesaplayın.',
        a: [['Let x = % abundance of ^{11}B; then ^{10}B is (100 − x) %.', '^{11}B bolluğu x olsun; ^{10}B (100 − x) olur.'], ['10.81 = [[10(100 − x) + 11x|100]] → 1081 = 1000 + x', '1081 = 1000 + x'], ['x = 81: ^{11}B 81 %, ^{10}B 19 %.', '^{11}B %81, ^{10}B %19.']],
        c: '^{11}B: 81 %' },
      { m: 'In a paper chromatogram the solvent front moved 8.0 cm and a dye spot moved 3.2 cm from the baseline. Calculate R_f and state what a larger R_f value would mean.', mt: 'Kromatogramda çözücü cephesi 8,0 cm, boya lekesi 3,2 cm ilerledi. R_f\'yi hesaplayın; daha büyük R_f ne anlama gelir?',
        a: [['R_f = [[3.2|8.0]] = 0.40', 'R_f = 0,40'], ['A larger R_f means the component is more soluble in the mobile phase (solvent) and less attracted to the stationary phase (water in the paper).', 'Büyük R_f: bileşen hareketli fazda (çözücü) daha çok çözünür, durgun faza (kâğıttaki su) daha az tutunur.']],
        c: 'R_f = 0.40' }
    ],
    kartlar: [
      ['Define isotopes.', T('Atoms of the same element (same number of protons) with different numbers of neutrons.', 'Proton sayısı aynı, nötron sayısı farklı atomlar.')],
      ['Why do isotopes have identical chemical properties?', T('They have the same electron configuration; chemical reactions involve electrons.', 'Elektron dizilimleri aynıdır; tepkimelerde elektronlar rol alır.')],
      ['What does a constant-temperature section of a heating curve show?', T('A change of state: energy overcomes intermolecular forces, average kinetic energy stays constant.', 'Hâl değişimi: enerji tanecikler arası kuvvetleri yener, ortalama kinetik enerji sabit kalır.')],
      ['Which method separates two miscible liquids with boiling points 78 °C and 100 °C?', T('Fractional distillation.', 'Ayrımsal damıtma.')],
      ['Particles in ^{37}Cl^{-}?', T('17 protons, 20 neutrons, 18 electrons.', '17 proton, 20 nötron, 18 elektron.')],
      ['How is R_f calculated?', T('Distance moved by the spot ÷ distance moved by the solvent front (from the baseline).', 'Lekenin yolu ÷ çözücü cephesinin yolu (başlangıç çizgisinden).')]
    ],
    sorular: [
      { id: 'ib-s11-1', z: 2, m: 'Copper consists of two isotopes, ^{63}Cu (69.2 %) and ^{65}Cu (30.8 %). What is the relative atomic mass of copper?', s: ['63.4', '63.6', '64.0', '64.4'], d: 1,
        c: 'A_r = [[63 × 69.2 + 65 × 30.8|100]] = 63.6. 64.0 is the simple mean; 64.4 swaps the abundances.',
        mt: 'Bakır iki izotoptan oluşur: ^{63}Cu (%69,2) ve ^{65}Cu (%30,8). Bakırın bağıl atom kütlesi nedir?', ct: 'Ağırlıklı ortalama: (63 × 69,2 + 65 × 30,8)/100 = 63,6. 64,0 basit ortalama, 64,4 bollukları ters almaktır.' },
      { id: 'ib-s11-2', z: 2, m: 'Which species contains 16 protons, 18 neutrons and 18 electrons?', s: ['^{34}S^{2-}', '^{32}S^{2-}', '^{34}Cl^{-}', '^{36}Ar'], d: 0,
        c: '16 protons → sulfur; 16 + 18 = 34 → ^{34}S; 18 electrons → charge 2−. ^{34}Cl^{-} has 17 protons and 17 neutrons.',
        mt: 'Hangi tanecik 16 proton, 18 nötron ve 18 elektron içerir?', ct: '16 proton kükürttür; kütle numarası 16 + 18 = 34; 18 elektron için yük 2− olmalı: ^{34}S^{2−}.' },
      { id: 'ib-s11-3', z: 2, m: 'A pure solid is heated at a constant rate. Its temperature stays at 80 °C from 4 min to 10 min and at 210 °C from 18 min to 32 min. Which statement is correct?', s: ['The melting point of the substance is 210 °C.', 'The average kinetic energy of the particles increases between 4 min and 10 min.', 'All intermolecular forces are overcome at 80 °C.', 'More energy is absorbed during boiling than during melting.'], d: 3,
        c: 'The first plateau (80 °C) is melting, the second (210 °C) is boiling. At a constant heating rate the longer plateau (14 min vs 6 min) means more energy: vaporization separates the particles completely. Kinetic energy is constant on a plateau.',
        mt: 'Saf bir katı sabit hızla ısıtılıyor. Sıcaklık 4–10. dakikalar arasında 80 °C\'de, 18–32. dakikalar arasında 210 °C\'de sabit kalıyor. Hangi ifade doğrudur?', ct: 'İlk düzlük erime, ikincisi kaynamadır. Isıtma hızı sabitken uzun düzlük (14 dk, 6 dk\'ya karşı) daha çok enerji demektir: kaynamada tanecikler tamamen ayrılır. Düzlükte kinetik enerji sabittir.' },
      { id: 'ib-s11-4', z: 2, m: 'Two dyes are separated by paper chromatography. The solvent front is 12.0 cm from the baseline. Dye X has R_f = 0.35 and dye Y has R_f = 0.60. What is the distance between the centres of the two spots?', s: ['2.5 cm', '3.0 cm', '4.2 cm', '7.2 cm'], d: 1,
        c: 'Distances: X 0.35 × 12.0 = 4.2 cm, Y 0.60 × 12.0 = 7.2 cm; difference 3.0 cm.',
        mt: 'Kâğıt kromatografisinde çözücü cephesi başlangıç çizgisinden 12,0 cm uzakta. X boyası için R_f = 0,35, Y için R_f = 0,60. İki lekenin merkezleri arasındaki uzaklık nedir?', ct: 'X: 0,35 × 12,0 = 4,2 cm; Y: 0,60 × 12,0 = 7,2 cm; fark 3,0 cm.' },
      { id: 'ib-s11-5', z: 1, m: 'Ethanol (boiling point 78 °C) and water (boiling point 100 °C) are completely miscible. Which technique separates them most effectively?', s: ['fractional distillation', 'filtration', 'crystallization', 'paper chromatography'], d: 0,
        c: 'Miscible liquids with different boiling points are separated by fractional distillation; the fractionating column gives repeated vaporization–condensation.',
        mt: 'Etanol (k.n. 78 °C) ve su (k.n. 100 °C) her oranda karışır. Onları en etkili hangi yöntem ayırır?', ct: 'Karışabilen ve kaynama noktaları farklı sıvılar ayrımsal damıtmayla ayrılır.' },
      { id: 'ib-s11-6', z: 3, hl: true, m: 'Bromine consists of ^{79}Br and ^{81}Br in almost equal amounts. How many peaks do {Br2^+} ions give in the mass spectrum, and what is the ratio of their heights?', s: ['2 peaks, 1 : 1', '3 peaks, 1 : 1 : 1', '4 peaks, 1 : 1 : 1 : 1', '3 peaks, 1 : 2 : 1'], d: 3,
        c: 'Combinations: ^{79}Br^{79}Br (158), ^{79}Br^{81}Br and ^{81}Br^{79}Br (160), ^{81}Br^{81}Br (162). Probabilities ½ × ½ : 2 × ½ × ½ : ½ × ½ = 1 : 2 : 1.',
        mt: 'Brom neredeyse eşit miktarda ^{79}Br ve ^{81}Br içerir. {Br2^+} iyonları kütle spektrumunda kaç tepe verir; yükseklik oranı nedir?', ct: '158, 160 ve 162\'de üç tepe; 160 iki farklı birleşimle oluştuğu için oran 1 : 2 : 1.' },
      { id: 'ib-s11-7', z: 2, hl: true, m: 'The mass spectrum of a sample of gallium shows peaks at m/z = 69 (relative height 3.0) and m/z = 71 (relative height 2.0). What is the relative atomic mass of gallium?', s: ['69.6', '69.8', '70.0', '70.2'], d: 1,
        c: 'A_r = [[69 × 3.0 + 71 × 2.0|5.0]] = [[349|5.0]] = 69.8. 70.0 is the unweighted mean and 70.2 swaps the heights.',
        mt: 'Galyumun kütle spektrumunda m/z = 69 (bağıl yükseklik 3,0) ve m/z = 71 (2,0) tepeleri var. Galyumun bağıl atom kütlesi nedir?', ct: '(69 × 3,0 + 71 × 2,0)/5,0 = 69,8.' },
      { id: 'ib-s11-8', z: 2, m: 'Samples of helium at 27 °C and at 327 °C are compared. What is the ratio of the average kinetic energy of the particles at 327 °C to that at 27 °C?', s: ['0.08', '1.0', '2.0', '12.1'], d: 2,
        c: 'Average kinetic energy ∝ T(K): 600 K ÷ 300 K = 2.0. Using °C (327 ÷ 27 = 12.1) is the classic error.',
        mt: 'Helyum örnekleri 27 °C ve 327 °C\'de karşılaştırılıyor. 327 °C\'deki ortalama kinetik enerjinin 27 °C\'dekine oranı nedir?', ct: 'Ortalama kinetik enerji kelvin sıcaklıkla orantılı: 600 K / 300 K = 2,0. °C ile oran almak (12,1) klasik hatadır.' }
    ]
  });

  HZ.konuTanim({
    id: 'ib-s13', alan: 's1', ad: 'S1.3 Electron configurations',
    giris: ['Emission spectra, energy levels, sublevels and orbitals, the aufbau principle, Hund\'s rule and (HL) ionization energies.', 'Yayınım spektrumları, enerji düzeyleri, alt düzeyler ve orbitaller, Aufbau ilkesi, Hund kuralı ve (HL) iyonlaşma enerjileri.'],
    ozet: [
      { b: 'Emission spectra and energy levels', m: [
        ['Electrons occupy discrete energy levels. When an electron falls to a lower level it emits a photon: ΔE = hf = hc/λ.', 'Elektronlar kesikli enerji düzeylerinde bulunur. Alt düzeye inen elektron foton yayar: ΔE = hf = hc/λ.'],
        ['A line spectrum (not a continuous one) is evidence that energy levels are quantized.', 'Sürekli değil çizgi spektrumu oluşması enerji düzeylerinin kuantumlu olduğunu gösterir.'],
        ['Hydrogen: transitions to n = 1 give ultraviolet lines, to n = 2 visible lines, to n = 3 infrared lines. Lines get closer together at higher energy and converge.', 'Hidrojen: n = 1\'e inişler morötesi, n = 2\'ye inişler görünür, n = 3\'e inişler kızılötesi çizgiler verir. Çizgiler yüksek enerjide sıklaşır ve yakınsar.']
      ] },
      { b: 'Sublevels, orbitals and configurations', m: [
        ['Main level n holds up to 2n^2 electrons. Sublevels: s (1 orbital), p (3), d (5), f (7); an orbital holds two electrons of opposite spin (Pauli).', 'n. ana düzey en çok 2n^2 elektron alır. Alt düzeyler: s (1 orbital), p (3), d (5), f (7); bir orbitalde zıt spinli en çok iki elektron (Pauli).'],
        ['Aufbau order: 1s 2s 2p 3s 3p 4s 3d 4p 5s … Hund\'s rule: degenerate orbitals are filled singly, with parallel spins, before pairing.', 'Aufbau sırası: 1s 2s 2p 3s 3p 4s 3d 4p 5s … Hund kuralı: eş enerjili orbitaller önce teker teker, paralel spinle dolar.'],
        ['Exceptions: Cr is [Ar]3d^5 4s^1 and Cu is [Ar]3d^10 4s^1. Transition-metal ions lose 4s electrons first: {Fe^2+} is [Ar]3d^6.', 'İstisnalar: Cr [Ar]3d^5 4s^1, Cu [Ar]3d^10 4s^1. Geçiş metali iyonları önce 4s elektronlarını verir: {Fe^2+} [Ar]3d^6.'],
        ['The s, p, d and f blocks of the periodic table correspond to the sublevel being filled.', 'Periyodik tablonun s, p, d, f blokları dolmakta olan alt düzeye karşılık gelir.']
      ] },
      { b: 'Ionization energies', hl: true, m: [
        ['First ionization energy: the energy needed to remove one mole of electrons from one mole of gaseous atoms, X(g) -> {X^+}(g) + e^-.', 'Birinci iyonlaşma enerjisi: 1 mol gaz atomdan 1 mol elektron koparmak için gereken enerji: X(g) -> {X^+}(g) + e^-.'],
        ['Successive ionization energies jump sharply when an electron is removed from a new, inner shell: the position of the first big jump gives the group.', 'Ardışık iyonlaşma enerjileri iç kabuktan elektron koparılınca birden büyür; ilk büyük sıçramanın yeri grubu gösterir.'],
        ['Across period 3 the general increase dips at Al (the 3p electron is higher in energy and shielded by 3s) and at S (repulsion between paired 3p electrons).', '3. periyotta genel artış Al\'de (3p elektronu daha yüksek enerjide ve 3s ile perdelenmiş) ve S\'de (eşleşmiş 3p elektronlarının itmesi) kesilir.'],
        ['The convergence limit of the hydrogen series ending at n = 1 gives the ionization energy: IE = hcN_A/λ_limit.', 'Hidrojende n = 1\'e inen serinin yakınsama sınırı iyonlaşma enerjisini verir: IE = hcN_A/λ_sınır.']
      ] }
    ],
    formuller: [
      ['Photon energy', 'E = hf = [[hc|λ]]', 'h = 6.63 × 10^-34 J s; c = 3.00 × 10^8 m s^-1 (data booklet).', 'Planck sabiti ve ışık hızı veri kitapçığındadır.'],
      ['Wave equation', 'c = fλ', 'λ in metres: 1 nm = 10^-9 m.', 'λ metre cinsinden: 1 nm = 10^-9 m.'],
      ['Electrons in level n', '2n^2', 'n = 3 holds up to 18 electrons.', 'n = 3 en çok 18 elektron alır.'],
      ['Molar ionization energy (HL)', 'IE = [[hcN_A|λ_{limit}]]', 'Divide by 1000 for kJ mol^-1.', 'kJ mol^-1 için 1000\'e bölün.']
    ],
    tuzaklar: [
      ['4s fills before 3d, but 4s electrons are removed first when transition-metal ions form.', '4s, 3d\'den önce dolar; ama geçiş metali iyonu oluşurken önce 4s elektronları gider.'],
      ['Higher-energy photons have shorter wavelengths: the ultraviolet lines (to n = 1) have the shortest λ.', 'Yüksek enerjili fotonun dalga boyu kısadır: n = 1\'e inişlerin (morötesi) dalga boyu en kısadır.'],
      ['Do not write Cr as [Ar]3d^4 4s^2 or Cu as [Ar]3d^9 4s^2.', 'Cr\'yi [Ar]3d^4 4s^2, Cu\'yu [Ar]3d^9 4s^2 yazmayın.']
    ],
    ornekler: [
      { m: 'Calculate the energy, in J, of a photon of wavelength 486 nm. (h = 6.63 × 10^-34 J s, c = 3.00 × 10^8 m s^-1)', mt: 'Dalga boyu 486 nm olan bir fotonun enerjisini J cinsinden hesaplayın.',
        a: [['λ = 486 × 10^-9 m = 4.86 × 10^-7 m', 'Nanometreyi metreye çevir.'], ['E = [[hc|λ]] = [[6.63 × 10^-34 × 3.00 × 10^8|4.86 × 10^-7]] = 4.09 × 10^-19 J', 'E = hc/λ = 4,09 × 10^-19 J']],
        c: '4.09 × 10^-19 J' },
      { m: '(HL) The first five ionization energies of element X, in kJ mol^-1, are 578, 1817, 2745, 11 577 and 14 842. Deduce the group of X.', mt: 'X elementinin ilk beş iyonlaşma enerjisi (kJ mol^-1) 578, 1817, 2745, 11 577 ve 14 842\'dir. X\'in grubunu bulun.',
        a: [['The largest jump is between IE_3 (2745) and IE_4 (11 577).', 'En büyük sıçrama IE_3 ile IE_4 arasında.'], ['Three electrons are in the outer shell, so X is in group 13 (aluminium if it is in period 3).', 'Dış kabukta üç elektron var: 13. grup (3. periyottaysa alüminyum).']],
        c: 'Group 13' }
    ],
    kartlar: [
      ['Why is the hydrogen emission spectrum a line spectrum?', T('Electrons can only have certain energies; each line is a transition between two fixed levels.', 'Elektronlar yalnız belirli enerjilere sahip olabilir; her çizgi iki sabit düzey arası geçiştir.')],
      ['Electron configuration of {Fe^3+}?', T('[Ar]3d^5 — the 4s electrons are lost first.', '[Ar]3d^5; önce 4s elektronları gider.')],
      ['State Hund\'s rule.', T('Electrons fill degenerate orbitals singly, with parallel spins, before pairing.', 'Eş enerjili orbitaller önce teker teker, paralel spinle dolar; sonra eşleşme olur.')],
      ['Which hydrogen transitions give visible lines?', T('Transitions down to n = 2.', 'n = 2\'ye inen geçişler.')],
      ['How many orbitals are in the n = 3 level?', T('Nine (one 3s, three 3p, five 3d), holding up to 18 electrons.', 'Dokuz orbital (bir 3s, üç 3p, beş 3d); en çok 18 elektron.')],
      ['(HL) Why is the first ionization energy of S lower than that of P?', T('In S two electrons share a 3p orbital; the extra repulsion makes one easier to remove.', 'S\'de iki elektron aynı 3p orbitalindedir; ek itme birini koparmayı kolaylaştırır.')]
    ],
    sorular: [
      { id: 'ib-s13-1', z: 2, m: 'What is the electron configuration of the {Mn^2+} ion? (Z of Mn = 25)', s: ['[Ar]3d^3 4s^2', '[Ar]3d^5', '[Ar]3d^4 4s^1', '[Ar]3d^5 4s^2'], d: 1,
        c: 'Mn is [Ar]3d^5 4s^2. Ions lose the 4s electrons first, so {Mn^2+} is [Ar]3d^5. [Ar]3d^5 4s^2 is the neutral atom.',
        mt: '{Mn^2+} iyonunun elektron dizilimi nedir? (Mn için Z = 25)', ct: 'Mn: [Ar]3d^5 4s^2. İyon oluşurken önce 4s elektronları gider: {Mn^2+} [Ar]3d^5.' },
      { id: 'ib-s13-2', z: 2, m: 'How many unpaired electrons are present in a ground-state atom of iron? (Z = 26)', s: ['1', '2', '3', '4'], d: 3,
        c: 'Fe: [Ar]3d^6 4s^2. Hund\'s rule: five 3d orbitals take one electron each, the sixth pairs → 4 unpaired electrons.',
        mt: 'Temel hâldeki bir demir atomunda kaç eşleşmemiş elektron vardır? (Z = 26)', ct: 'Fe: [Ar]3d^6 4s^2. Beş 3d orbitaline birer elektron, altıncısı eşleşir: 4 eşleşmemiş elektron.' },
      { id: 'ib-s13-3', z: 2, m: 'A photon emitted by an excited atom has a frequency of 6.17 × 10^14 s^-1. What is its wavelength? (c = 3.00 × 10^8 m s^-1)', s: ['206 nm', '486 nm', '617 nm', '2060 nm'], d: 1,
        c: 'λ = [[c|f]] = [[3.00 × 10^8|6.17 × 10^14]] = 4.86 × 10^-7 m = 486 nm (the blue-green hydrogen line).',
        mt: 'Uyarılmış bir atomun yaydığı fotonun frekansı 6,17 × 10^14 s^-1. Dalga boyu nedir?', ct: 'λ = c/f = 4,86 × 10^-7 m = 486 nm.' },
      { id: 'ib-s13-4', z: 2, m: 'Which electron transition in a hydrogen atom emits the photon of highest energy?', s: ['n = 2 -> n = 1', 'n = 3 -> n = 2', 'n = 4 -> n = 2', 'n = 6 -> n = 3'], d: 0,
        c: 'Energy levels converge as n increases, so the gap to n = 1 is far larger than any gap between higher levels. E ∝ (1/n_{low}^2 − 1/n_{high}^2): 0.75, 0.14, 0.19 and 0.08.',
        mt: 'Hidrojen atomunda hangi elektron geçişi en yüksek enerjili fotonu yayar?', ct: 'Düzeyler n büyüdükçe sıklaşır; n = 1\'e iniş en büyük enerji farkıdır.' },
      { id: 'ib-s13-5', z: 2, m: 'An element in period 3 has three unpaired electrons in its ground state. Which element is it?', s: ['Al', 'Si', 'S', 'P'], d: 3,
        c: 'P is [Ne]3s^2 3p^3: three singly occupied 3p orbitals (Hund). Al has 1, Si 2 and S 2 unpaired electrons.',
        mt: '3. periyottaki bir element temel hâlde üç eşleşmemiş elektrona sahip. Bu element hangisidir?', ct: 'P: [Ne]3s^2 3p^3, üç 3p orbitalinde birer elektron. Al\'de 1, Si ve S\'de 2 eşleşmemiş elektron var.' },
      { id: 'ib-s13-6', z: 3, hl: true, m: 'The first five ionization energies of element Q, in kJ mol^-1, are 738, 1451, 7733, 10 543 and 13 630. In which group of the periodic table is Q?', s: ['Group 1', 'Group 2', 'Group 13', 'Group 14'], d: 1,
        c: 'The big jump is between IE_2 and IE_3 (1451 → 7733): two outer electrons, so group 2 (Q is magnesium).',
        mt: 'Q elementinin ilk beş iyonlaşma enerjisi (kJ mol^-1) 738, 1451, 7733, 10 543 ve 13 630\'dur. Q hangi gruptadır?', ct: 'Büyük sıçrama IE_2 ile IE_3 arasında: dış kabukta iki elektron, 2. grup (magnezyum).' },
      { id: 'ib-s13-7', z: 2, hl: true, m: 'In which pair does the first element have the higher first ionization energy?', s: ['Al > Mg', 'S > P', 'Na > Li', 'N > O'], d: 3,
        c: 'N (2p^3, half-filled) has a higher IE_1 than O (2p^4, paired electrons repel). Mg > Al, P > S and Li > Na.',
        mt: 'Hangi çiftte birinci elementin birinci iyonlaşma enerjisi daha büyüktür?', ct: 'N (2p^3, yarı dolu) > O (2p^4, eşleşmiş elektronlar iter). Diğerlerinde ilişki terstir.' },
      { id: 'ib-s13-8', z: 3, hl: true, m: 'The convergence limit of the hydrogen series ending at n = 1 is at 91.2 nm. What is the first ionization energy of hydrogen? (h = 6.63 × 10^-34 J s, c = 3.00 × 10^8 m s^-1, N_A = 6.02 × 10^23 mol^-1)', s: ['328 kJ mol^-1', '984 kJ mol^-1', '1310 kJ mol^-1', '2180 kJ mol^-1'], d: 2,
        c: 'E = [[hc|λ]] = [[6.63 × 10^-34 × 3.00 × 10^8|9.12 × 10^-8]] = 2.18 × 10^-18 J per atom; × N_A = 1.31 × 10^6 J mol^-1 = 1310 kJ mol^-1.',
        mt: 'Hidrojende n = 1\'e inen serinin yakınsama sınırı 91,2 nm\'dir. Hidrojenin birinci iyonlaşma enerjisi nedir?', ct: 'Bir atom için E = hc/λ = 2,18 × 10^-18 J; Avogadro sayısıyla çarp: 1310 kJ mol^-1.' }
    ]
  });

  HZ.konuTanim({
    id: 'ib-s14', alan: 's1', ad: 'S1.4 Counting particles by mass: the mole',
    giris: ['The mole, molar mass, empirical and molecular formulas, concentration and Avogadro\'s law.', 'Mol, molar kütle, basit ve molekül formülü, derişim ve Avogadro yasası.'],
    ozet: [
      { b: 'The mole and molar mass', m: [
        ['One mole contains 6.02 × 10^23 particles (Avogadro constant N_A). Amount n = N/N_A.', '1 mol 6,02 × 10^23 tanecik içerir (Avogadro sabiti N_A). n = N/N_A.'],
        ['Molar mass M in g mol^-1 is numerically equal to the relative formula mass M_r; n = m/M.', 'g mol^-1 cinsinden molar kütle M sayıca bağıl formül kütlesi M_r\'ye eşittir; n = m/M.'],
        ['Empirical formula: simplest whole-number ratio of atoms. Molecular formula = (empirical formula) × k, where k = M ÷ M(empirical).', 'Basit formül: atomların en küçük tam sayı oranı. Molekül formülü = (basit formül) × k; k = M ÷ M(basit).']
      ] },
      { b: 'Concentration', m: [
        ['Concentration c = n/V with V in dm^3, giving mol dm^-3. Mass concentration (g dm^-3) = c × M.', 'Derişim c = n/V (V dm^3), birimi mol dm^-3. Kütle derişimi (g dm^-3) = c × M.'],
        ['Dilution keeps the amount of solute constant: c_1V_1 = c_2V_2.', 'Seyreltmede çözünen miktarı değişmez: c_1V_1 = c_2V_2.'],
        ['A standard solution has an accurately known concentration; it is made by dissolving a weighed solid and making the solution up to the mark in a volumetric flask.', 'Standart çözeltinin derişimi tam bilinir: tartılan katı çözülür ve ölçü balonunda çizgiye tamamlanır.']
      ] },
      { b: 'Avogadro\'s law', m: [
        ['Equal volumes of gases at the same temperature and pressure contain equal numbers of particles, so volume ratios of reacting gases equal mole ratios.', 'Aynı sıcaklık ve basınçta eşit hacimdeki gazlar eşit sayıda tanecik içerir; tepkimedeki gaz hacim oranları mol oranlarıdır.'],
        ['Molar volume of an ideal gas at STP (273 K, 100 kPa) = 22.7 dm^3 mol^-1 (IB data booklet).', 'İdeal gazın STP\'deki (273 K, 100 kPa) molar hacmi 22,7 dm^3 mol^-1\'dir (IB veri kitapçığı).']
      ] }
    ],
    formuller: [
      ['Amount from mass', 'n = [[m|M]]', 'm in g, M in g mol^-1.', 'm gram, M g mol^-1.'],
      ['Number of particles', 'N = n × N_A', 'N_A = 6.02 × 10^23 mol^-1', 'Avogadro sabiti.'],
      ['Concentration', 'c = [[n|V]]', 'V in dm^3: 1 dm^3 = 1000 cm^3.', 'V dm^3: 1 dm^3 = 1000 cm^3.'],
      ['Dilution', 'c_1V_1 = c_2V_2', 'V_2 is the final total volume.', 'V_2 son toplam hacimdir.'],
      ['Gas volume at STP', 'V = n × 22.7 dm^3 mol^-1', '273 K and 100 kPa.', '273 K ve 100 kPa.']
    ],
    tuzaklar: [
      ['Convert cm^3 to dm^3 (÷ 1000) before using c = n/V.', 'c = n/V\'de hacmi cm^3\'ten dm^3\'e çevirin (÷ 1000).'],
      ['Count atoms when the question asks for atoms: 1 mol of {H2O} contains 3 mol of atoms.', 'Soru atom istiyorsa atomları sayın: 1 mol {H2O} 3 mol atom içerir.'],
      ['In empirical-formula work do not round ratios such as 1.5, 1.33 or 1.25: multiply by 2, 3 or 4.', 'Basit formülde 1,5; 1,33; 1,25 gibi oranları yuvarlamayın: 2, 3 ya da 4 ile çarpın.']
    ],
    ornekler: [
      { m: 'A compound contains 40.0 % carbon, 6.7 % hydrogen and 53.3 % oxygen by mass, and its molar mass is 180 g mol^-1. Determine its molecular formula. (A_r: H 1.01, C 12.01, O 16.00)', mt: 'Bir bileşik kütlece %40,0 C, %6,7 H ve %53,3 O içeriyor; molar kütlesi 180 g mol^-1. Molekül formülünü bulun.',
        a: [['Moles in 100 g: C [[40.0|12.01]] = 3.33; H [[6.7|1.01]] = 6.63; O [[53.3|16.00]] = 3.33', '100 g\'daki mol sayıları.'], ['Divide by 3.33: ratio 1 : 2 : 1 → empirical formula {CH2O}, M = 30.03 g mol^-1.', 'En küçüğe böl: 1 : 2 : 1 → {CH2O}.'], ['k = [[180|30.03]] ≈ 6 → molecular formula {C6H12O6}.', 'k = 6 → {C6H12O6}.']],
        c: '{C6H12O6}' },
      { m: '25.0 cm^3 of 0.400 mol dm^-3 NaOH is diluted to 250.0 cm^3. Calculate the new concentration and the mass of NaOH in 10.0 cm^3 of the diluted solution. (M(NaOH) = 40.00 g mol^-1)', mt: '25,0 cm^3 0,400 mol dm^-3 NaOH 250,0 cm^3\'e seyreltiliyor. Yeni derişimi ve seyreltik çözeltinin 10,0 cm^3\'ündeki NaOH kütlesini hesaplayın.',
        a: [['c_2 = [[c_1V_1|V_2]] = [[0.400 × 25.0|250.0]] = 0.0400 mol dm^-3', 'Seyreltme bağıntısı.'], ['n in 10.0 cm^3 = 0.0400 × 0.0100 = 4.00 × 10^-4 mol → m = 4.00 × 10^-4 × 40.00 = 0.0160 g', '10,0 cm^3\'teki mol ve kütle.']],
        c: '0.0400 mol dm^-3; 0.0160 g' }
    ],
    kartlar: [
      ['Value of the Avogadro constant?', T('6.02 × 10^23 mol^-1', '6,02 × 10^23 mol^-1')],
      ['Molar volume of an ideal gas at STP in the IB data booklet?', T('22.7 dm^3 mol^-1 at 273 K and 100 kPa.', '273 K ve 100 kPa\'da 22,7 dm^3 mol^-1.')],
      ['Empirical vs molecular formula?', T('Empirical: simplest whole-number ratio. Molecular: actual numbers of atoms in a molecule.', 'Basit: en küçük tam sayı oranı. Molekül: moleküldeki gerçek atom sayıları.')],
      ['What is a standard solution?', T('A solution of accurately known concentration.', 'Derişimi tam olarak bilinen çözelti.')],
      ['Atoms in 0.50 mol of {CO2}?', T('1.5 mol of atoms = 9.0 × 10^23 atoms.', '1,5 mol atom = 9,0 × 10^23 atom.')],
      ['Convert 0.200 mol dm^-3 NaCl (M = 58.44) to g dm^-3.', T('0.200 × 58.44 = 11.7 g dm^-3', '0,200 × 58,44 = 11,7 g dm^-3')]
    ],
    sorular: [
      { id: 'ib-s14-1', z: 2, m: 'How many oxygen atoms are present in 4.40 g of carbon dioxide? (M({CO2}) = 44.01 g mol^-1, N_A = 6.02 × 10^23 mol^-1)', s: ['6.02 × 10^22', '1.20 × 10^23', '1.81 × 10^23', '2.65 × 10^24'], d: 1,
        c: 'n({CO2}) = [[4.40|44.01]] = 0.100 mol → 0.200 mol O atoms → 0.200 × 6.02 × 10^23 = 1.20 × 10^23. 1.81 × 10^23 counts all atoms.',
        mt: '4,40 g karbon dioksitte kaç oksijen atomu vardır?', ct: 'n = 0,100 mol {CO2}; 0,200 mol O atomu; 0,200 × 6,02 × 10^23 = 1,20 × 10^23. 1,81 × 10^23 bütün atomları sayar.' },
      { id: 'ib-s14-2', z: 2, m: 'A hydrocarbon contains 85.6 % carbon by mass. What is its empirical formula? (A_r: C 12.01, H 1.01)', s: ['{CH3}', '{C2H5}', '{CH}', '{CH2}'], d: 3,
        c: 'C: [[85.6|12.01]] = 7.13 mol; H: [[14.4|1.01]] = 14.3 mol. Ratio 1 : 2.00 → {CH2}.',
        mt: 'Bir hidrokarbon kütlece %85,6 karbon içeriyor. Basit formülü nedir?', ct: 'C 7,13 mol, H 14,3 mol; oran 1 : 2 → {CH2}.' },
      { id: 'ib-s14-3', z: 2, m: 'What mass of copper(II) sulfate pentahydrate, {CuSO4·5H2O} (M = 249.7 g mol^-1), is needed to make 250.0 cm^3 of a 0.100 mol dm^-3 solution?', s: ['3.99 g', '6.24 g', '25.0 g', '62.4 g'], d: 1,
        c: 'n = 0.100 × 0.2500 = 0.0250 mol; m = 0.0250 × 249.7 = 6.24 g. 3.99 g uses the anhydrous salt (159.6 g mol^-1); 25.0 g ignores the 250 cm^3.',
        mt: '250,0 cm^3 0,100 mol dm^-3 çözelti hazırlamak için kaç g {CuSO4·5H2O} gerekir?', ct: 'n = 0,0250 mol; m = 0,0250 × 249,7 = 6,24 g. 3,99 g susuz tuzun kütlesidir.' },
      { id: 'ib-s14-4', z: 2, m: 'What volume of water must be added to 20.0 cm^3 of 2.00 mol dm^-3 HCl to produce 0.500 mol dm^-3 HCl?', s: ['20.0 cm^3', '40.0 cm^3', '60.0 cm^3', '80.0 cm^3'], d: 2,
        c: 'V_2 = [[2.00 × 20.0|0.500]] = 80.0 cm^3 total, so 80.0 − 20.0 = 60.0 cm^3 of water must be added. 80.0 cm^3 is the final volume, not the water added.',
        mt: '20,0 cm^3 2,00 mol dm^-3 HCl\'ye kaç cm^3 su eklenirse 0,500 mol dm^-3 HCl elde edilir?', ct: 'Son hacim 80,0 cm^3; eklenecek su 80,0 − 20,0 = 60,0 cm^3. 80,0 cm^3 toplam hacimdir.' },
      { id: 'ib-s14-5', z: 3, m: '20 cm^3 of a gaseous hydrocarbon {CxHy} reacts completely with 130 cm^3 of oxygen, forming 80 cm^3 of carbon dioxide. All volumes are measured at the same temperature and pressure. What is the formula of the hydrocarbon?', s: ['{C5H12}', '{C4H8}', '{C4H10}', '{C5H10}'], d: 2,
        c: 'Volume ratios are mole ratios: x = 80/20 = 4. {O2} needed per mole = x + y/4 = 130/20 = 6.5 → y/4 = 2.5 → y = 10: {C4H10}.',
        mt: '20 cm^3 gaz hidrokarbon ({CxHy}) 130 cm^3 oksijenle tamamen tepkimeye girip 80 cm^3 {CO2} oluşturuyor. Bütün hacimler aynı sıcaklık ve basınçta. Hidrokarbonun formülü nedir?', ct: 'Hacim oranı mol oranıdır: x = 4; x + y/4 = 6,5 → y = 10: {C4H10}.' },
      { id: 'ib-s14-6', z: 2, m: 'What volume of carbon dioxide, measured at STP, is produced when 5.00 g of calcium carbonate reacts completely with excess hydrochloric acid? (M({CaCO3}) = 100.09 g mol^-1; molar volume at STP = 22.7 dm^3 mol^-1)', s: ['0.0500 dm^3', '0.568 dm^3', '1.13 dm^3', '2.27 dm^3'], d: 2,
        c: '{CaCO3} + 2HCl -> {CaCl2} + {H2O} + {CO2}: n({CO2}) = n({CaCO3}) = [[5.00|100.09]] = 0.0500 mol; V = 0.0500 × 22.7 = 1.13 dm^3.',
        mt: '5,00 g kalsiyum karbonat aşırı HCl ile tamamen tepkimeye girince STP\'de kaç dm^3 {CO2} oluşur?', ct: '1 : 1 oran: 0,0500 mol {CO2}; 0,0500 × 22,7 = 1,13 dm^3.' },
      { id: 'ib-s14-7', z: 3, m: 'A 2.50 g sample of hydrated sodium carbonate, {Na2CO3·xH2O}, is heated to constant mass; 0.927 g of anhydrous {Na2CO3} remains. What is the value of x? (M: {Na2CO3} 105.99, {H2O} 18.02 g mol^-1)', s: ['2', '5', '7', '10'], d: 3,
        c: 'n({Na2CO3}) = [[0.927|105.99]] = 8.75 × 10^-3 mol; water lost = 1.573 g = 0.0873 mol; ratio = 9.98 ≈ 10.',
        mt: '2,50 g sulu sodyum karbonat ({Na2CO3·xH2O}) sabit kütleye kadar ısıtılınca 0,927 g susuz {Na2CO3} kalıyor. x kaçtır?', ct: 'Susuz tuz 8,75 × 10^-3 mol; kaybedilen su 1,573 g = 0,0873 mol; oran ≈ 10.' },
      { id: 'ib-s14-8', z: 2, m: 'Which sample contains the greatest number of atoms? (A_r: H 1.01, He 4.00, C 12.01, N 14.01)', s: ['1.0 g of {H2}', '1.0 g of He', '1.0 g of {CH4}', '1.0 g of {NH3}'], d: 0,
        c: 'Moles of atoms: {H2} 2 × [[1.0|2.02]] = 0.99; He 0.25; {CH4} 5 × [[1.0|16.05]] = 0.31; {NH3} 4 × [[1.0|17.04]] = 0.23.',
        mt: 'Hangi örnek en çok atom içerir?', ct: 'Atom molleri: {H2} 0,99; He 0,25; {CH4} 0,31; {NH3} 0,23.' }
    ]
  });

  HZ.konuTanim({
    id: 'ib-s15', alan: 's1', ad: 'S1.5 Ideal gases',
    giris: ['The ideal gas model, real gases, the gas laws, pV = nRT and graphs of gas behaviour.', 'İdeal gaz modeli, gerçek gazlar, gaz yasaları, pV = nRT ve gaz grafikleri.'],
    ozet: [
      { b: 'The ideal gas model', m: [
        ['Assumptions: particles have negligible volume, there are no intermolecular forces, collisions are perfectly elastic, motion is random, and the average kinetic energy is proportional to T(K).', 'Varsayımlar: tanecik hacmi ihmal edilir, tanecikler arası kuvvet yoktur, çarpışmalar tam esnektir, hareket rastgeledir, ortalama kinetik enerji T(K) ile orantılıdır.'],
        ['Real gases deviate most at high pressure (particle volume is no longer negligible) and low temperature (attractions become significant).', 'Gerçek gazlar en çok yüksek basınçta (tanecik hacmi önem kazanır) ve düşük sıcaklıkta (çekimler önem kazanır) sapar.'],
        ['Gases with strong intermolecular forces (e.g. {NH3}, {H2O}) deviate more than gases with weak forces (He, {H2}).', 'Güçlü etkileşimli gazlar ({NH3}, {H2O}) zayıf etkileşimlilerden (He, {H2}) daha çok sapar.']
      ] },
      { b: 'The gas laws', m: [
        ['pV = nRT with p in Pa, V in m^3, T in K and R = 8.31 J K^-1 mol^-1. Using kPa with dm^3 also works because the factors of 1000 cancel.', 'pV = nRT: p Pa, V m^3, T K ve R = 8,31 J K^-1 mol^-1. kPa ile dm^3 birlikte kullanılırsa 1000\'ler sadeleşir.'],
        ['For a fixed amount of gas: [[p_1V_1|T_1]] = [[p_2V_2|T_2]]. Boyle (constant T): pV = constant. Charles (constant p): V ∝ T. Gay-Lussac (constant V): p ∝ T.', 'Sabit miktar gaz için [[p_1V_1|T_1]] = [[p_2V_2|T_2]]. Boyle (sabit T), Charles (sabit p), Gay-Lussac (sabit V).'],
        ['Molar mass from gas data: M = [[mRT|pV]]; density ρ = [[pM|RT]].', 'Gaz verisinden molar kütle: M = mRT/(pV); yoğunluk ρ = pM/(RT).']
      ] },
      { b: 'Graphs', m: [
        ['At constant T, p against 1/V is a straight line through the origin; p against V is a curve (hyperbola).', 'Sabit T\'de p – 1/V grafiği orijinden geçen doğrudur; p – V grafiği eğridir.'],
        ['At constant p, V against T is a straight line that extrapolates to zero volume at 0 K (−273 °C).', 'Sabit p\'de V – T doğrusu 0 K\'de (−273 °C) sıfır hacme uzanır.']
      ] }
    ],
    formuller: [
      ['Ideal gas equation', 'pV = nRT', 'R = 8.31 J K^-1 mol^-1 with SI units.', 'SI birimleriyle R = 8,31.'],
      ['Combined gas law', '[[p_1V_1|T_1]] = [[p_2V_2|T_2]]', 'Fixed amount of gas; T in kelvin.', 'Sabit miktar gaz; T kelvin.'],
      ['Molar mass of a gas', 'M = [[mRT|pV]]', 'With m in g, p in kPa and V in dm^3, M comes out in g mol^-1.', 'm g, p kPa, V dm^3 ise M g mol^-1 çıkar.']
    ],
    tuzaklar: [
      ['Always convert °C to K before using any gas law.', 'Her gaz yasasında önce °C\'yi K\'ye çevirin.'],
      ['With R = 8.31, use Pa and m^3 (or kPa and dm^3); mixing kPa with m^3 gives an error of 1000.', 'R = 8,31 ile Pa ve m^3 (ya da kPa ve dm^3) kullanın; kPa ile m^3 karışırsa 1000 kat hata olur.'],
      ['Real gases behave most ideally at low pressure and high temperature, not the reverse.', 'Gerçek gazlar en ideale düşük basınç ve yüksek sıcaklıkta yaklaşır.']
    ],
    ornekler: [
      { m: 'A 0.500 g sample of a volatile liquid is vaporized at 100 °C and 101 kPa and occupies 152 cm^3. Determine its molar mass. (R = 8.31 J K^-1 mol^-1)', mt: '0,500 g uçucu bir sıvı 100 °C ve 101 kPa\'da buharlaştırılınca 152 cm^3 hacim kaplıyor. Molar kütlesini bulun.',
        a: [['p = 1.01 × 10^5 Pa, V = 1.52 × 10^-4 m^3, T = 373 K', 'Birimleri SI\'ye çevir.'], ['n = [[pV|RT]] = [[1.01 × 10^5 × 1.52 × 10^-4|8.31 × 373]] = 4.95 × 10^-3 mol', 'n = pV/RT'], ['M = [[0.500|4.95 × 10^-3]] = 101 g mol^-1', 'M = m/n']],
        c: '101 g mol^-1' }
    ],
    kartlar: [
      ['State two assumptions of the ideal gas model.', T('Negligible particle volume; no intermolecular forces (also: elastic collisions, random motion).', 'Tanecik hacmi ihmal edilir; tanecikler arası kuvvet yoktur.')],
      ['When do real gases deviate most from ideal behaviour?', T('At high pressure and low temperature.', 'Yüksek basınç ve düşük sıcaklıkta.')],
      ['Units for pV = nRT with R = 8.31?', T('p in Pa, V in m^3, T in K.', 'p Pa, V m^3, T K.')],
      ['Which plot is a straight line through the origin at constant T?', T('p against 1/V.', 'p – 1/V grafiği.')],
      ['Why does V–T extrapolate to −273 °C?', T('Volume is proportional to absolute temperature; 0 K = −273 °C.', 'Hacim mutlak sıcaklıkla orantılıdır; 0 K = −273 °C.')]
    ],
    sorular: [
      { id: 'ib-s15-1', z: 2, m: 'A fixed amount of gas occupies 2.00 dm^3 at 27 °C and 100 kPa. What volume does it occupy at 127 °C and 200 kPa?', s: ['1.00 dm^3', '1.33 dm^3', '3.00 dm^3', '4.70 dm^3'], d: 1,
        c: 'V_2 = V_1 × [[p_1|p_2]] × [[T_2|T_1]] = 2.00 × [[100|200]] × [[400|300]] = 1.33 dm^3. 4.70 dm^3 uses °C.',
        mt: 'Sabit miktar gaz 27 °C ve 100 kPa\'da 2,00 dm^3 hacim kaplıyor. 127 °C ve 200 kPa\'da hacmi kaç olur?', ct: 'V_2 = 2,00 × (100/200) × (400/300) = 1,33 dm^3. 4,70 dm^3 °C ile hesaplamaktır.' },
      { id: 'ib-s15-2', z: 2, m: 'A gas has a density of 1.43 g dm^-3 at 273 K and 100 kPa. What is its molar mass? (R = 8.31 J K^-1 mol^-1)', s: ['16.2 g mol^-1', '28.1 g mol^-1', '32.4 g mol^-1', '44.0 g mol^-1'], d: 2,
        c: 'M = [[ρRT|p]] = [[1.43 × 8.31 × 273|100]] = 32.4 g mol^-1 (g dm^-3 with kPa gives g mol^-1).',
        mt: 'Bir gazın 273 K ve 100 kPa\'daki yoğunluğu 1,43 g dm^-3. Molar kütlesi nedir?', ct: 'M = ρRT/p = 1,43 × 8,31 × 273/100 = 32,4 g mol^-1.' },
      { id: 'ib-s15-3', z: 2, m: 'Under which conditions does nitrogen gas behave most like an ideal gas?', s: ['high pressure and low temperature', 'high pressure and high temperature', 'low pressure and low temperature', 'low pressure and high temperature'], d: 3,
        c: 'At low pressure the particles are far apart (their volume is negligible) and at high temperature their kinetic energy overwhelms the attractions.',
        mt: 'Azot gazı hangi koşullarda ideal gaza en çok benzer?', ct: 'Düşük basınçta tanecikler birbirinden uzaktır; yüksek sıcaklıkta kinetik enerji çekimleri bastırır.' },
      { id: 'ib-s15-4', z: 2, m: 'A 5.00 dm^3 cylinder contains oxygen at 300 K and 249 kPa. What is the mass of oxygen in the cylinder? (R = 8.31 J K^-1 mol^-1; M({O2}) = 32.00 g mol^-1)', s: ['0.499 g', '8.00 g', '16.0 g', '499 g'], d: 2,
        c: 'n = [[pV|RT]] = [[249 × 10^3 × 5.00 × 10^-3|8.31 × 300]] = 0.499 mol; m = 0.499 × 32.00 = 16.0 g. 0.499 g is the amount in mol.',
        mt: '5,00 dm^3\'lük tüpte 300 K ve 249 kPa\'da oksijen var. Tüpteki oksijen kaç gramdır?', ct: 'n = pV/RT = 0,499 mol; m = 0,499 × 32,00 = 16,0 g.' },
      { id: 'ib-s15-5', z: 2, m: 'For a fixed amount of an ideal gas, which graph is a straight line passing through the origin?', s: ['p against V at constant temperature', 'V against temperature in °C at constant pressure', 'pV against p at constant temperature', 'p against 1/V at constant temperature'], d: 3,
        c: 'pV = constant, so p = constant × (1/V): a straight line through the origin. V against t(°C) is straight but crosses the axis at −273 °C; pV against p is horizontal.',
        mt: 'Sabit miktar ideal gaz için hangi grafik orijinden geçen bir doğrudur?', ct: 'pV = sabit olduğundan p, 1/V ile doğru orantılıdır. V – t(°C) doğrusu −273 °C\'den geçer; pV – p yataydır.' },
      { id: 'ib-s15-6', z: 2, m: 'At STP a 0.632 g sample of a gas occupies 224 cm^3. Which gas could it be? (molar volume at STP = 22.7 dm^3 mol^-1; A_r: C 12.01, O 16.00, S 32.07, Cl 35.45)', s: ['{O2}', '{CO2}', '{SO2}', '{Cl2}'], d: 2,
        c: 'n = [[0.224|22.7]] = 9.87 × 10^-3 mol; M = [[0.632|9.87 × 10^-3]] = 64.0 g mol^-1 → {SO2} (64.07).',
        mt: 'STP\'de 0,632 g gaz 224 cm^3 hacim kaplıyor. Gaz hangisi olabilir?', ct: 'n = 9,87 × 10^-3 mol; M = 64,0 g mol^-1 → {SO2}.' }
    ]
  });
})();
