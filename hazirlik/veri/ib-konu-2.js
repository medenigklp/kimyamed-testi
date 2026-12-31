/* IB Kimya · Structure 2 (bonding and structure) ve Structure 3 (classification of matter) */
(function () {
  var T = function (en, tr) { return en + '<span class="tr">' + tr + '</span>'; };

  HZ.konuTanim({
    id: 'ib-s21', alan: 's2', ad: 'S2.1 & S2.3 The ionic and metallic models',
    giris: ['Ion formation, ionic lattices and lattice enthalpy, properties of ionic compounds, metallic bonding and (HL) transition metals.', 'İyon oluşumu, iyonik örgü ve örgü entalpisi, iyonik bileşiklerin özellikleri, metalik bağ ve (HL) geçiş metalleri.'],
    ozet: [
      { b: 'Ionic bonding', m: [
        ['Ions form by electron transfer: metals lose electrons (cations), non-metals gain electrons (anions). Group gives the charge: {Na^+}, {Mg^2+}, {Al^3+}, {N^3-}, {O^2-}, {Cl^-}.', 'İyonlar elektron aktarımıyla oluşur: metaller katyon, ametaller anyon. Yük gruptan çıkar.'],
        ['Polyatomic ions to know: {NH4^+}, {OH^-}, {NO3^-}, {HCO3^-}, {CO3^2-}, {SO4^2-}, {PO4^3-}.', 'Bilinmesi gereken çok atomlu iyonlar: amonyum, hidroksit, nitrat, hidrojen karbonat, karbonat, sülfat, fosfat.'],
        ['Ionic bonding is the electrostatic attraction between oppositely charged ions in a lattice; it dominates when the electronegativity difference is large (roughly ΔEN > 1.8).', 'İyonik bağ, örgüdeki zıt yüklü iyonlar arasındaki elektrostatik çekimdir; elektronegatiflik farkı büyükse (yaklaşık 1,8\'den fazla) baskındır.']
      ] },
      { b: 'Ionic lattices and properties', m: [
        ['Lattice enthalpy (endothermic, lattice → gaseous ions) is larger for smaller ions with higher charges: MgO > CaO > NaF > NaCl > KBr.', 'Örgü entalpisi (endotermik; örgü → gaz iyonlar) küçük ve yüksek yüklü iyonlarda büyüktür: MgO > CaO > NaF > NaCl > KBr.'],
        ['Properties: high melting points; brittle (a shift of layers brings like charges together); conduct when molten or aqueous (mobile ions) but not as solids; many dissolve in water (ion–dipole attractions).', 'Özellikler: yüksek erime noktası; kırılgan (katman kayınca aynı yükler yan yana gelir); sıvı ya da sulu hâlde iletken, katıda iletken değil; çoğu suda çözünür.']
      ] },
      { b: 'Metallic bonding', m: [
        ['Metallic bonding is the electrostatic attraction between a lattice of cations and delocalized electrons.', 'Metalik bağ, katyon örgüsü ile delokalize elektronlar arasındaki elektrostatik çekimdir.'],
        ['Bonding is stronger with more delocalized electrons per atom, higher cation charge and smaller cations: Na < Mg < Al; down group 1 the melting point falls (Li > Na > K).', 'Atom başına delokalize elektron arttıkça, katyon yükü büyüdükçe ve katyon küçüldükçe bağ güçlenir: Na < Mg < Al; 1. grupta aşağı erime noktası düşer.'],
        ['Metals conduct electricity and heat (mobile electrons) and are malleable and ductile (layers of cations slide while the delocalized electrons keep holding them together).', 'Metaller elektrik ve ısı iletir (hareketli elektronlar); dövülür ve tel hâline getirilir (katmanlar kayar, elektronlar onları tutmaya devam eder).']
      ] },
      { b: 'Transition metals', hl: true, m: [
        ['Transition elements have high melting points and strong metallic bonding because both 3d and 4s electrons are delocalized, giving more electrons per cation.', 'Geçiş elementlerinin erime noktası yüksektir: hem 3d hem 4s elektronları delokalize olur, katyon başına elektron artar.']
      ] }
    ],
    formuller: [
      ['Formula of an ionic compound', 'total positive charge = total negative charge', '{Al^3+} and {O^2-} → {Al2O3}; {Ca^2+} and {PO4^3-} → {Ca3(PO4)2}', 'Toplam yükler eşitlenir.'],
      ['Lattice enthalpy trend', 'ΔH_{lat} increases with ionic charge and decreases with ionic radius', 'Qualitative comparison only.', 'Yalnız nitel karşılaştırma.']
    ],
    tuzaklar: [
      ['Solid ionic compounds do not conduct: the ions are fixed. In a melt, ions (not electrons) carry the current.', 'Katı iyonik bileşik iletmez; iyonlar sabittir. Sıvıda akımı elektronlar değil iyonlar taşır.'],
      ['Metals conduct by delocalized electrons; molten or dissolved ionic compounds conduct by mobile ions.', 'Metaller delokalize elektronlarla, iyonik sıvı ve çözeltiler hareketli iyonlarla iletir.'],
      ['Sulfate is {SO4^2-} and nitrate {NO3^-}; do not confuse them with sulfite ({SO3^2-}) and nitrite ({NO2^-}).', 'Sülfat {SO4^2-}, nitrat {NO3^-}; sülfit ve nitritle karıştırmayın.']
    ],
    ornekler: [
      { m: 'Explain why magnesium oxide (melting point 2852 °C) has a much higher melting point than sodium chloride (801 °C).', mt: 'Magnezyum oksidin erime noktasının (2852 °C) sodyum klorürünkinden (801 °C) çok yüksek olmasını açıklayın.',
        a: [['Both are giant ionic lattices; melting separates the ions.', 'İkisi de dev iyonik örgüdür; erime iyonları ayırır.'], ['{Mg^2+} and {O^2-} carry double charges and are smaller than {Na^+} and {Cl^-}.', '{Mg^2+} ve {O^2-} iki yüklüdür ve daha küçüktür.'], ['Stronger electrostatic attraction → larger lattice enthalpy → more energy is needed to separate the ions.', 'Daha güçlü çekim → daha büyük örgü entalpisi → iyonları ayırmak için daha çok enerji.']],
        c: 'Higher ionic charges and smaller ions in MgO.' },
      { m: 'Arrange sodium, magnesium and aluminium in order of increasing melting point and explain the order.', mt: 'Na, Mg ve Al\'yi artan erime noktasına göre sıralayın ve açıklayın.',
        a: [['Order: Na < Mg < Al.', 'Sıra: Na < Mg < Al.'], ['Delocalized electrons per atom: 1, 2, 3; cation charge +1, +2, +3; cation radius decreases.', 'Atom başına delokalize elektron 1, 2, 3; katyon yükü artar, yarıçap küçülür.'], ['Stronger attraction between cations and delocalized electrons → stronger metallic bonding → higher melting point.', 'Katyon–elektron çekimi güçlenir → erime noktası yükselir.']],
        c: 'Na < Mg < Al' }
    ],
    kartlar: [
      ['Define ionic bonding.', T('Electrostatic attraction between oppositely charged ions.', 'Zıt yüklü iyonlar arasındaki elektrostatik çekim.')],
      ['Define metallic bonding.', T('Electrostatic attraction between a lattice of cations and delocalized electrons.', 'Katyon örgüsü ile delokalize elektronlar arasındaki elektrostatik çekim.')],
      ['Why are ionic solids brittle?', T('A force shifts a layer so that ions of the same charge come next to each other and repel.', 'Katman kayınca aynı yüklü iyonlar yan yana gelir ve birbirini iter.')],
      ['Formula of calcium phosphate?', T('{Ca3(PO4)2}', '{Ca3(PO4)2}')],
      ['Why do metals conduct electricity?', T('Delocalized electrons can move through the lattice when a potential difference is applied.', 'Gerilim uygulanınca delokalize elektronlar örgüde hareket eder.')],
      ['Which has the larger lattice enthalpy, NaF or KCl? Why?', T('NaF: smaller ions, so the ions are closer and the attraction is stronger.', 'NaF: iyonlar daha küçük, çekim daha güçlü.')]
    ],
    sorular: [
      { id: 'ib-s21-1', z: 2, m: 'Element X is in group 2 and element Y is in group 15 of the periodic table. What is the formula of the ionic compound formed between them?', s: ['{X3Y2}', '{X2Y3}', '{XY}', '{X2Y}'], d: 0,
        c: 'Group 2 forms {X^2+} and group 15 forms {Y^3-}. Balancing charges: 3 × (+2) = 2 × (−3) → {X3Y2} (like {Mg3N2}).',
        mt: 'X elementi 2. grupta, Y elementi 15. gruptadır. Aralarında oluşan iyonik bileşiğin formülü nedir?', ct: '{X^2+} ve {Y^3-} oluşur; yükleri eşitlemek için {X3Y2} ({Mg3N2} gibi).' },
      { id: 'ib-s21-2', z: 2, m: 'Which compound has the largest lattice enthalpy?', s: ['MgO', 'CaO', 'NaCl', 'KBr'], d: 0,
        c: 'MgO and CaO have 2+ and 2− ions; {Mg^2+} is smaller than {Ca^2+}, so the ions are closer and the attraction is greatest in MgO.',
        mt: 'Hangi bileşiğin örgü entalpisi en büyüktür?', ct: 'MgO ve CaO\'da iyonlar iki yüklüdür; {Mg^2+} daha küçük olduğundan çekim en çok MgO\'dadır.' },
      { id: 'ib-s21-3', z: 2, m: 'Which statement explains why solid sodium chloride does not conduct electricity while molten sodium chloride does?', s: ['Electrons become delocalized only when the solid melts.', 'In the solid the ions cannot move; in the melt they are free to move.', 'Covalent bonds between Na and Cl break on melting.', 'The melt contains free sodium atoms.'], d: 1,
        c: 'Conduction in ionic substances is by mobile ions. In the lattice the ions are held in fixed positions; when molten they can move to the electrodes.',
        mt: 'Katı NaCl\'nin iletmeyip erimiş NaCl\'nin iletmesini hangi ifade açıklar?', ct: 'İyonik maddelerde iletimi hareketli iyonlar sağlar; katıda iyonlar sabit, sıvıda serbesttir.' },
      { id: 'ib-s21-4', z: 2, m: 'Which metal has the strongest metallic bonding?', s: ['Al', 'Mg', 'Na', 'K'], d: 0,
        c: 'Al contributes three delocalized electrons per atom and forms small {Al^3+} cations, so the attraction is strongest (m.p. 660 °C vs Mg 650 °C, Na 98 °C, K 63 °C).',
        mt: 'Hangi metalin metalik bağı en güçlüdür?', ct: 'Al atom başına üç delokalize elektron verir ve küçük {Al^3+} katyonu oluşturur; çekim en güçlüdür.' },
      { id: 'ib-s21-5', z: 2, m: 'Which property of metals is explained by layers of cations sliding past each other while the delocalized electrons keep holding them together?', s: ['malleability', 'high melting point', 'electrical conductivity', 'high density'], d: 0,
        c: 'Malleability (and ductility): the non-directional metallic bonding survives when layers move.',
        mt: 'Katyon katmanları kayarken delokalize elektronların onları tutmaya devam etmesi metallerin hangi özelliğini açıklar?', ct: 'Dövülebilirlik: metalik bağ yönlü değildir, katmanlar kayınca kopmaz.' },
      { id: 'ib-s21-6', z: 3, m: 'Which pair of elements is most likely to form a compound with predominantly ionic bonding? (Electronegativities: Li 1.0, B 2.0, C 2.6, O 3.4, F 4.0, Al 1.6, Si 1.9, Cl 3.2)', s: ['Al and Cl', 'C and O', 'Li and F', 'Si and O'], d: 2,
        c: 'ΔEN: Li–F 3.0 (ionic); Al–Cl 1.6 (polar covalent; {AlCl3} is a molecular solid that sublimes); Si–O 1.5; C–O 0.8.',
        mt: 'Hangi element çifti ağırlıklı olarak iyonik bağlı bileşik oluşturur?', ct: 'Elektronegatiflik farkı: Li–F 3,0 (iyonik); Al–Cl 1,6 (polar kovalent); Si–O 1,5; C–O 0,8.' },
      { id: 'ib-s21-7', z: 3, hl: true, m: 'Iron melts at 1538 °C, calcium at 842 °C. Which statement best explains the difference?', s: ['Iron atoms are larger than calcium atoms.', 'Both the 3d and 4s electrons of iron are delocalized, so there are more delocalized electrons per cation.', 'Iron atoms are held together by covalent bonds.', 'Iron has a smaller nuclear charge than calcium.'], d: 1,
        c: 'In transition metals the 3d and 4s energies are close and both sets of electrons contribute to the delocalized sea; Ca has only two (4s) electrons.',
        mt: 'Demir 1538 °C\'de, kalsiyum 842 °C\'de erir. Farkı en iyi hangi ifade açıklar?', ct: 'Geçiş metallerinde 3d ve 4s elektronlarının ikisi de delokalize olur; Ca\'da yalnız iki 4s elektronu vardır.' }
    ]
  });

  HZ.konuTanim({
    id: 'ib-s22', alan: 's2', ad: 'S2.2 The covalent model',
    giris: ['Lewis formulas, coordination bonds, VSEPR shapes, polarity, intermolecular forces, covalent networks and (HL) formal charge, sigma/pi bonds, hybridization and resonance.', 'Lewis yapıları, koordine bağ, VSEPR şekilleri, polarlık, moleküller arası kuvvetler, ağ yapılı katılar ve (HL) biçimsel yük, σ/π bağları, melezleşme, rezonans.'],
    ozet: [
      { b: 'Covalent bonds and Lewis formulas', m: [
        ['A covalent bond is the electrostatic attraction between a shared pair of electrons and the positively charged nuclei. Bond length: C–C 154 pm > C=C 134 pm > C≡C 120 pm; bond strength increases in the same order.', 'Kovalent bağ, ortak elektron çifti ile çekirdekler arasındaki çekimdir. Bağ uzunluğu C–C > C=C > C≡C; bağ sağlamlığı aynı sırayla artar.'],
        ['In a coordination bond both shared electrons come from one atom: {NH4^+}, {H3O^+}, CO.', 'Koordine bağda iki elektronu da aynı atom verir: {NH4^+}, {H3O^+}, CO.'],
        ['Incomplete octets: Be and B ({BeCl2}, {BF3}).', 'Eksik oktet: Be ve B ({BeCl2}, {BF3}).']
      ] },
      { b: 'VSEPR shapes and polarity', m: [
        ['Electron domains (single, double or triple bonds and lone pairs) repel and get as far apart as possible: 2 → linear 180°, 3 → trigonal planar 120°, 4 → tetrahedral 109.5°.', 'Elektron alanları (bağlar ve ortaklanmamış çiftler) birbirinden en uzağa yerleşir: 2 doğrusal 180°, 3 düzlem üçgen 120°, 4 dörtyüzlü 109,5°.'],
        ['Lone pairs repel more strongly than bonding pairs: {CH4} 109.5°, {NH3} about 107° (trigonal pyramidal), {H2O} about 104.5° (bent).', 'Ortaklanmamış çiftler daha çok iter: {CH4} 109,5°, {NH3} ~107° (üçgen piramit), {H2O} ~104,5° (açısal).'],
        ['A molecule with polar bonds is non-polar when the bond dipoles cancel by symmetry ({CO2}, {BF3}, {CCl4}); {H2O}, {NH3} and {CHCl3} are polar.', 'Bağ dipolleri simetriyle sıfırlanırsa molekül apolardır ({CO2}, {BF3}, {CCl4}); {H2O}, {NH3}, {CHCl3} polardır.']
      ] },
      { b: 'Intermolecular forces and structures', m: [
        ['London (dispersion) forces act between all molecules and increase with the number of electrons and the contact area. Dipole–dipole forces act between polar molecules. Hydrogen bonding requires H bonded to N, O or F.', 'London kuvvetleri her molekülde vardır; elektron sayısı ve temas yüzeyiyle artar. Polar moleküller arasında dipol–dipol; H\'nin N, O, F\'ye bağlı olduğu moleküllerde hidrojen bağı.'],
        ['For molecules of similar mass the boiling point increases: London only < dipole–dipole < hydrogen bonding. Branching lowers the boiling point (smaller contact area).', 'Benzer kütlede kaynama noktası: yalnız London < dipol–dipol < hidrojen bağı. Dallanma kaynama noktasını düşürür.'],
        ['Covalent network structures (diamond, graphite, graphene, {SiO2}, Si) have very high melting points. Graphite conducts: each carbon forms three bonds and one electron is delocalized.', 'Ağ yapılı kovalent katıların (elmas, grafit, grafen, {SiO2}, Si) erime noktası çok yüksektir. Grafitte her karbon üç bağ yapar, bir elektron delokalizedir: iletir.'],
        ['Chromatography separates by polarity: on a polar stationary phase a less polar component moves further (higher R_f).', 'Kromatografi polarlığa göre ayırır: polar durgun fazda az polar bileşen daha uzağa gider.']
      ] },
      { b: 'Formal charge, expanded octets, σ/π, hybridization, resonance', hl: true, m: [
        ['Formal charge FC = V − (L + ½B). The preferred Lewis formula has formal charges closest to zero, with any negative charge on the more electronegative atom.', 'Biçimsel yük FC = V − (L + ½B). Tercih edilen yapıda biçimsel yükler sıfıra en yakındır; negatif yük elektronegatif atomdadır.'],
        ['Five domains: trigonal bipyramidal ({PCl5}), seesaw ({SF4}), T-shaped ({ClF3}), linear ({XeF2}). Six domains: octahedral ({SF6}), square pyramidal ({BrF5}), square planar ({XeF4}).', 'Beş alan: üçgen çift piramit, tahterevalli, T, doğrusal. Altı alan: sekizyüzlü, kare piramit, kare düzlem.'],
        ['A single bond is one σ bond; a double bond is σ + π; a triple bond is σ + 2π. Hybridization: 4 domains sp^3, 3 domains sp^2, 2 domains sp.', 'Tekli bağ σ; ikili σ + π; üçlü σ + 2π. Melezleşme: 4 alan sp^3, 3 alan sp^2, 2 alan sp.'],
        ['Resonance: in {CO3^2-} the three C–O bonds are identical (bond order 1⅓); in benzene all six C–C bonds are equal (139 pm).', 'Rezonans: {CO3^2-}\'de üç C–O bağı özdeştir (bağ derecesi 1⅓); benzende altı C–C bağı eşittir.']
      ] }
    ],
    formuller: [
      ['Formal charge (HL)', 'FC = V − (L + [[B|2]])', 'V: valence electrons; L: non-bonding electrons; B: bonding electrons.', 'V değerlik, L ortaklanmamış, B bağ elektronu sayısı.'],
      ['Domains → electron domain geometry', '2 linear · 3 trigonal planar · 4 tetrahedral', 'Lone pairs count as domains but are not part of the molecular geometry.', 'Ortaklanmamış çiftler alan sayılır ama molekül şekline dahil edilmez.']
    ],
    tuzaklar: [
      ['Hydrogen bonds are intermolecular: boiling water breaks hydrogen bonds, not O–H covalent bonds.', 'Hidrojen bağı moleküller arasıdır: su kaynarken O–H kovalent bağları kopmaz.'],
      ['A double or triple bond counts as one electron domain.', 'İkili ya da üçlü bağ tek elektron alanı sayılır.'],
      ['Polar bonds do not guarantee a polar molecule: check the symmetry.', 'Polar bağ, molekülün polar olduğunu garanti etmez: simetriye bakın.']
    ],
    ornekler: [
      { m: 'Deduce the electron domain geometry, molecular geometry and bond angle of {NF3}, and state whether the molecule is polar.', mt: '{NF3} için elektron alanı geometrisini, molekül geometrisini ve bağ açısını bulun; molekül polar mı?',
        a: [['N has 5 valence electrons: three N–F bonds and one lone pair → 4 electron domains.', 'N: üç N–F bağı ve bir ortaklanmamış çift, 4 alan.'], ['Electron domain geometry tetrahedral; molecular geometry trigonal pyramidal.', 'Elektron alanı dörtyüzlü; molekül üçgen piramit.'], ['Bond angle less than 109.5° (about 107°) because the lone pair repels more strongly.', 'Ortaklanmamış çift daha çok iter: açı 109,5°\'den küçük (~107°).'], ['The N–F dipoles do not cancel in a pyramid → polar.', 'Piramitte dipoller sıfırlanmaz: polar.']],
        c: 'Tetrahedral; trigonal pyramidal; < 109.5°; polar' },
      { m: '(HL) Two Lewis formulas are possible for {CO2}: O=C=O and ^{−}O–C≡O^{+}. Use formal charges to decide which is preferred.', mt: '(HL) {CO2} için iki Lewis yapısı var. Biçimsel yükle hangisinin tercih edildiğine karar verin.',
        a: [['O=C=O: each O: 6 − (4 + 2) = 0; C: 4 − (0 + 4) = 0.', 'Tüm biçimsel yükler sıfır.'], ['Single-bonded O: 6 − (6 + 1) = −1; C: 0; triple-bonded O: 6 − (2 + 3) = +1.', 'İkinci yapıda −1 ve +1 yükler var.'], ['All formal charges are zero in O=C=O, so it is preferred.', 'O=C=O tercih edilir.']],
        c: 'O=C=O' }
    ],
    kartlar: [
      ['Shape and bond angle of {NH3}?', T('Trigonal pyramidal, about 107°.', 'Üçgen piramit, ~107°.')],
      ['Conditions for hydrogen bonding?', T('H covalently bonded to N, O or F, attracted to a lone pair on N, O or F of a neighbouring molecule.', 'N, O ya da F\'ye bağlı H ile komşu moleküldeki N, O, F\'nin ortaklanmamış çifti.')],
      ['Why is {CCl4} non-polar although C–Cl is polar?', T('Tetrahedral symmetry: the four bond dipoles cancel.', 'Dörtyüzlü simetri: dört bağ dipolü sıfırlanır.')],
      ['Why does graphite conduct but diamond does not?', T('In graphite each C has one delocalized electron; in diamond all four electrons are in localized bonds.', 'Grafitte her C\'nin bir delokalize elektronu var; elmasta hepsi bağlarda.')],
      ['(HL) Hybridization of C in ethene and ethyne?', T('sp^2 in ethene, sp in ethyne.', 'Etende sp^2, etinde sp.')],
      ['(HL) Shape of {SF4}?', T('Seesaw (5 domains, one lone pair).', 'Tahterevalli (5 alan, bir ortaklanmamış çift).')]
    ],
    sorular: [
      { id: 'ib-s22-1', z: 2, m: 'Which molecule has the smallest bond angle?', s: ['{BF3}', '{CH4}', '{NH3}', '{H2O}'], d: 3,
        c: '{BF3} 120°, {CH4} 109.5°, {NH3} ≈ 107°, {H2O} ≈ 104.5°: two lone pairs on O close the angle most.',
        mt: 'Hangi molekülün bağ açısı en küçüktür?', ct: '{H2O}\'da iki ortaklanmamış çift açıyı en çok daraltır (~104,5°).' },
      { id: 'ib-s22-2', z: 2, m: 'Which molecule is polar?', s: ['{CO2}', '{BF3}', '{CCl4}', '{CHCl3}'], d: 3,
        c: 'In {CHCl3} the C–H and C–Cl dipoles differ, so the tetrahedral molecule has a net dipole. The other three are symmetrical.',
        mt: 'Hangi molekül polardır?', ct: '{CHCl3}\'te C–H ve C–Cl dipolleri farklıdır; net dipol vardır. Diğerleri simetriktir.' },
      { id: 'ib-s22-3', z: 2, m: 'Propane, methoxymethane and ethanol have similar molar masses (44–46 g mol^-1). Which order shows increasing boiling point?', s: ['{C3H8} < {CH3OCH3} < {C2H5OH}', '{CH3OCH3} < {C3H8} < {C2H5OH}', '{C2H5OH} < {CH3OCH3} < {C3H8}', '{C3H8} < {C2H5OH} < {CH3OCH3}'], d: 0,
        c: 'Propane: London only (−42 °C); methoxymethane: polar, dipole–dipole (−24 °C); ethanol: hydrogen bonding (78 °C).',
        mt: 'Propan, metoksimetan ve etanolün molar kütleleri benzer. Hangi sıralama artan kaynama noktasını gösterir?', ct: 'Propan yalnız London (−42 °C), metoksimetan dipol–dipol (−24 °C), etanol hidrojen bağı (78 °C).' },
      { id: 'ib-s22-4', z: 2, m: 'Pentane (boiling point 36 °C) and 2,2-dimethylpropane (boiling point 10 °C) have the same molar mass. Why is the boiling point of 2,2-dimethylpropane lower?', s: ['It has fewer electrons.', 'Its molecules are more polar.', 'Its nearly spherical molecules have a smaller contact area, so the London forces are weaker.', 'It cannot form hydrogen bonds, but pentane can.'], d: 2,
        c: 'Same formula ({C5H12}), same number of electrons; branching reduces the surface contact between molecules and so the London forces. Neither molecule forms hydrogen bonds.',
        mt: 'Pentan (k.n. 36 °C) ve 2,2-dimetilpropan (k.n. 10 °C) aynı molar kütleye sahip. 2,2-dimetilpropanın kaynama noktası neden düşüktür?', ct: 'Elektron sayısı aynı; dallanma temas yüzeyini ve London kuvvetlerini azaltır.' },
      { id: 'ib-s22-5', z: 2, m: 'Which species contains a coordination (dative covalent) bond?', s: ['{NH4^+}', '{CH4}', '{NH3}', '{C2H4}'], d: 0,
        c: 'In {NH4^+} the lone pair of {NH3} forms the fourth N–H bond with {H^+}; once formed all four bonds are identical.',
        mt: 'Hangi tanecikte koordine kovalent bağ vardır?', ct: '{NH4^+}\'te {NH3}\'ün ortaklanmamış çifti {H^+} ile dördüncü bağı yapar.' },
      { id: 'ib-s22-6', z: 2, m: 'Which statement about graphite and diamond is correct?', s: ['Both conduct electricity.', 'Graphite conducts because each carbon atom has one delocalized electron.', 'Diamond has weak London forces between its layers.', 'In graphite each carbon atom is bonded to four other carbon atoms.'], d: 1,
        c: 'Graphite: each C bonds to three others in a layer; the fourth electron is delocalized → conducts. Diamond: each C bonds to four others; no free electrons; no layers.',
        mt: 'Grafit ve elmasla ilgili hangi ifade doğrudur?', ct: 'Grafitte her C üç bağ yapar, dördüncü elektron delokalizedir; elmasta her C dört bağ yapar.' },
      { id: 'ib-s22-7', z: 3, hl: true, m: 'What is the molecular geometry of {XeF4}?', s: ['square planar', 'tetrahedral', 'seesaw', 'square pyramidal'], d: 0,
        c: 'Xe: 8 valence electrons; four Xe–F bonds and two lone pairs → 6 domains (octahedral). The lone pairs are opposite each other → square planar.',
        mt: '{XeF4}\'ün molekül geometrisi nedir?', ct: 'Dört bağ ve iki ortaklanmamış çift: 6 alan; çiftler karşılıklı → kare düzlem.' },
      { id: 'ib-s22-8', z: 3, hl: true, m: 'How many sigma (σ) and pi (π) bonds are present in a molecule of propenenitrile, {CH2=CHCN}?', s: ['σ 5, π 3', 'σ 6, π 3', 'σ 6, π 2', 'σ 9, π 0'], d: 1,
        c: 'Three C–H (3σ), C=C (1σ + 1π), C–C (1σ), C≡N (1σ + 2π): 6σ and 3π.',
        mt: 'Propennitril ({CH2=CHCN}) molekülünde kaç σ ve kaç π bağı vardır?', ct: 'Üç C–H, C=C, C–C ve C≡N: 6 σ, 3 π.' },
      { id: 'ib-s22-9', z: 3, hl: true, m: 'A Lewis formula of the nitrate ion, {NO3^-}, is drawn with one N=O double bond and two N–O single bonds. What is the formal charge on the nitrogen atom?', s: ['−1', '0', '+1', '+2'], d: 2,
        c: 'N: V = 5, no lone pairs (L = 0), four bonds (B = 8): FC = 5 − (0 + 4) = +1. Each single-bonded O is −1 and the double-bonded O is 0: total −1.',
        mt: 'Nitrat iyonu bir N=O ve iki N–O bağıyla çiziliyor. Azotun biçimsel yükü nedir?', ct: 'N için V = 5, L = 0, B = 8: FC = 5 − 4 = +1.' }
    ]
  });

  HZ.konuTanim({
    id: 'ib-s24', alan: 's2', ad: 'S2.4 From models to materials',
    giris: ['The bonding continuum and bonding triangle, alloys, addition polymers and (HL) condensation polymers.', 'Bağlanma sürekliliği ve bağ üçgeni, alaşımlar, katılma polimerleri ve (HL) kondenzasyon polimerleri.'],
    ozet: [
      { b: 'The bonding continuum', m: [
        ['Bonding is a continuum. The bonding triangle uses the average electronegativity (x-axis) and the electronegativity difference (y-axis) to place a substance between ionic, covalent and metallic bonding.', 'Bağlanma süreklidir. Bağ üçgeni, ortalama elektronegatiflik (x) ve fark (y) ile maddeyi iyonik, kovalent ve metalik arasında yerleştirir.'],
        ['Large ΔEN → ionic (top); small ΔEN with low average EN → metallic (bottom left); small ΔEN with high average EN → covalent (bottom right).', 'Büyük fark → iyonik (üst); küçük fark ve düşük ortalama → metalik (sol alt); küçük fark ve yüksek ortalama → kovalent (sağ alt).'],
        ['Covalent character increases as ΔEN decreases: {AlCl3} (ΔEN 1.6) behaves largely as a covalent substance although Al is a metal.', 'Fark azaldıkça kovalent karakter artar: {AlCl3} metal içerse de büyük ölçüde kovalent davranır.']
      ] },
      { b: 'Alloys', m: [
        ['Alloys are mixtures of a metal with other metals or non-metals: steel (Fe + C), stainless steel (Fe + Cr + Ni), brass (Cu + Zn), bronze (Cu + Sn).', 'Alaşım, bir metalin başka metal ya da ametallerle karışımıdır: çelik, paslanmaz çelik, pirinç, bronz.'],
        ['Atoms of different sizes disrupt the regular layers so they slide less easily: alloys are usually harder and stronger than the pure metal and can resist corrosion better.', 'Farklı boyutlu atomlar düzenli katmanları bozar; kayma zorlaşır: alaşımlar genellikle saf metalden sert ve sağlamdır, korozyona dayanıklıdır.']
      ] },
      { b: 'Addition polymers', m: [
        ['Addition polymers form from alkenes when the C=C π bond breaks; there is no by-product: n {CH2=CHCl} -> poly(chloroethene). The repeating unit contains the same atoms as the monomer.', 'Katılma polimeri, alkenlerde C=C π bağının açılmasıyla yan ürünsüz oluşur. Tekrarlanan birim monomerle aynı atomları içerir.'],
        ['Plastics are durable because C–C and C–H bonds are strong and non-polar, which is also why they persist in the environment.', 'Plastikler güçlü ve apolar C–C, C–H bağları sayesinde dayanıklıdır; bu yüzden doğada uzun süre kalırlar.']
      ] },
      { b: 'Condensation polymers', hl: true, m: [
        ['Condensation polymers form when monomers with two functional groups react and release a small molecule such as {H2O} or HCl: polyesters (diol + dicarboxylic acid), polyamides (diamine + dicarboxylic acid).', 'Kondenzasyon polimerleri iki fonksiyonel gruplu monomerlerin küçük bir molekül (su, HCl) ayırarak bağlanmasıyla oluşur: poliester, poliamit.'],
        ['A chain made from n molecules of each monomer forms 2n − 1 linkages and releases 2n − 1 small molecules.', 'Her monomerden n molekülle kurulan zincirde 2n − 1 bağ oluşur, 2n − 1 küçük molekül ayrılır.']
      ] }
    ],
    formuller: [
      ['Bonding triangle coordinates', 'x = [[EN_A + EN_B|2]], y = ΔEN', 'Read the region from the data booklet triangle.', 'Bölgeyi veri kitapçığındaki üçgenden okuyun.'],
      ['Chain length of a polymer', 'n ≈ [[M(polymer)|M(monomer)]]', 'Average value: polymer chains have different lengths.', 'Ortalama değer; zincir uzunlukları farklıdır.']
    ],
    tuzaklar: [
      ['The repeating unit of an addition polymer has no C=C: draw two backbone carbons with bonds extending outside the brackets.', 'Katılma polimerinin tekrarlanan biriminde C=C yoktur: iki ana zincir karbonu ve parantez dışına uzanan bağlar çizilir.'],
      ['An alloy is a mixture, not a compound: its composition can vary.', 'Alaşım bileşik değil karışımdır; bileşimi değişebilir.']
    ],
    ornekler: [
      { m: 'Electronegativities: Al 1.6, Cl 3.2. Locate {AlCl3} on the bonding triangle and comment on its bonding.', mt: 'Al 1,6; Cl 3,2. {AlCl3}\'ü bağ üçgeninde yerleştirip bağlanmasını yorumlayın.',
        a: [['Average EN = [[1.6 + 3.2|2]] = 2.4; ΔEN = 1.6.', 'Ortalama 2,4; fark 1,6.'], ['The point lies in the polar covalent region, close to the ionic boundary.', 'Nokta polar kovalent bölgede, iyonik sınıra yakın.'], ['Consistent with properties: {AlCl3} sublimes at about 180 °C and exists as {Al2Cl6} molecules in the vapour.', 'Özelliklerle uyumlu: {AlCl3} ~180 °C\'de süblimleşir, buharda {Al2Cl6} molekülleri hâlindedir.']],
        c: 'Polar covalent' },
      { m: '(HL) Ethane-1,2-diol, HO{CH2CH2}OH, reacts with benzene-1,4-dicarboxylic acid, HOOC{C6H4}COOH, to form a polyester. Deduce the linkage formed and the by-product.', mt: '(HL) Etan-1,2-diol ile benzen-1,4-dikarboksilik asit poliester oluşturuyor. Oluşan bağı ve yan ürünü bulun.',
        a: [['–OH of the diol reacts with –COOH of the acid: an ester linkage –COO– forms.', 'Alkolün –OH\'si asidin –COOH\'si ile ester bağı (–COO–) yapar.'], ['Each linkage releases one {H2O} molecule (condensation).', 'Her bağda bir su molekülü ayrılır.'], ['Repeating unit: –OC{C6H4}COO{CH2CH2}O– (PET).', 'Tekrarlanan birim (PET).']],
        c: 'Ester linkage; water' }
    ],
    kartlar: [
      ['What do the axes of the bonding triangle show?', T('x: average electronegativity; y: difference in electronegativity.', 'x: ortalama elektronegatiflik; y: elektronegatiflik farkı.')],
      ['Why are alloys harder than pure metals?', T('Different-sized atoms disrupt the layers so they cannot slide easily.', 'Farklı boyutlu atomlar katmanların kaymasını zorlaştırır.')],
      ['Which bond breaks when an alkene polymerizes?', T('The π bond of C=C.', 'C=C\'nin π bağı.')],
      ['Monomer of poly(propene)?', T('Propene, {CH2=CHCH3}.', 'Propen.')],
      ['(HL) By-product of forming a polyamide from a diamine and a dicarboxylic acid?', T('Water (or HCl if an acyl chloride is used).', 'Su (açil klorür kullanılırsa HCl).')]
    ],
    sorular: [
      { id: 'ib-s24-1', z: 2, m: 'Which pair of electronegativities corresponds to a substance with predominantly ionic bonding?', s: ['1.0 and 1.2', '2.2 and 2.6', '1.9 and 2.2', '0.9 and 3.2'], d: 3,
        c: '0.9 and 3.2: ΔEN = 2.3, top of the bonding triangle. 1.0/1.2: metallic; 2.2/2.6: covalent; 1.9/2.2: metalloid region.',
        mt: 'Hangi elektronegatiflik çifti ağırlıklı iyonik bağlı bir maddeye karşılık gelir?', ct: '0,9 ve 3,2: fark 2,3, üçgenin üst bölgesi. 1,0/1,2 metalik; 2,2/2,6 kovalent.' },
      { id: 'ib-s24-2', z: 2, m: 'Why is brass harder than pure copper?', s: ['Zinc atoms form covalent bonds with copper atoms.', 'Brass contains more delocalized electrons per atom than copper.', 'Zinc atoms of a different size disrupt the regular layers, so the layers cannot slide easily.', 'Brass is an ionic compound of copper and zinc.'], d: 2,
        c: 'Brass is an alloy (mixture). Zinc atoms distort the lattice and hinder the sliding of layers, increasing hardness.',
        mt: 'Pirinç neden saf bakırdan serttir?', ct: 'Farklı boyuttaki çinko atomları düzenli katmanları bozar, kayma zorlaşır.' },
      { id: 'ib-s24-3', z: 2, m: 'What is the repeating unit of poly(propene)?', s: ['–{CH2}–{CH2}–', '–{CH2}–CH({CH3})–', '–CH({CH3})–CH({CH3})–', '–{CH2}–{CH2}–{CH2}–'], d: 1,
        c: 'Propene is {CH2=CHCH3}; opening the C=C gives a two-carbon repeating unit carrying one methyl group.',
        mt: 'Poli(propen)in tekrarlanan birimi nedir?', ct: 'Propen {CH2=CHCH3}; C=C açılınca bir metil taşıyan iki karbonlu birim oluşur.' },
      { id: 'ib-s24-4', z: 3, m: 'A sample of poly(chloroethene) has an average molar mass of 1.25 × 10^5 g mol^-1. What is the average number of monomer units per chain? (M({C2H3Cl}) = 62.50 g mol^-1)', s: ['1.25 × 10^3', '2.00 × 10^3', '4.00 × 10^3', '7.81 × 10^6'], d: 1,
        c: 'n = [[1.25 × 10^5|62.50]] = 2.00 × 10^3. Multiplying instead of dividing gives 7.81 × 10^6.',
        mt: 'Poli(kloroeten) örneğinin ortalama molar kütlesi 1,25 × 10^5 g mol^-1. Zincir başına ortalama kaç monomer birimi vardır?', ct: 'n = 1,25 × 10^5 / 62,50 = 2,00 × 10^3.' },
      { id: 'ib-s24-5', z: 2, hl: true, m: 'Which pair of monomers forms a polyamide?', s: ['1,6-diaminohexane and hexanedioic acid', 'ethane-1,2-diol and benzene-1,4-dicarboxylic acid', 'ethene and propene', 'chloroethene alone'], d: 0,
        c: '–NH_2 + –COOH → amide linkage –CONH– + {H2O} (nylon-6,6). The diol/diacid pair gives a polyester; ethene/propene and chloroethene give addition polymers.',
        mt: 'Hangi monomer çifti poliamit oluşturur?', ct: 'Diamin + dikarboksilik asit → amit bağı ve su (naylon-6,6). Diol + diasit poliester verir.' },
      { id: 'ib-s24-6', z: 3, hl: true, m: '50 molecules of a diol and 50 molecules of a dicarboxylic acid join to form one linear polyester chain. How many water molecules are released?', s: ['49', '50', '99', '100'], d: 2,
        c: '100 monomers in a line are joined by 99 ester linkages; each linkage releases one {H2O}.',
        mt: '50 diol ve 50 dikarboksilik asit molekülü tek doğrusal poliester zinciri oluşturuyor. Kaç su molekülü ayrılır?', ct: '100 monomer 99 ester bağıyla bağlanır; her bağda bir su ayrılır.' }
    ]
  });

  HZ.konuTanim({
    id: 'ib-s31', alan: 's3', ad: 'S3.1 The periodic table: classification of elements',
    giris: ['Periods, groups and blocks, periodic trends, group 1 and group 17, period 3 oxides, oxidation states and (HL) transition elements and coloured complexes.', 'Periyot, grup ve bloklar; periyodik eğilimler; 1. ve 17. grup; 3. periyot oksitleri; yükseltgenme basamakları ve (HL) geçiş elementleri ile renkli kompleksler.'],
    ozet: [
      { b: 'Structure of the periodic table', m: [
        ['Periods are rows (number of occupied shells); groups are columns (same outer electron arrangement); the s, p, d and f blocks show the sublevel being filled.', 'Periyotlar satırdır (dolu kabuk sayısı), gruplar sütundur (aynı dış elektron dizilimi); bloklar dolan alt düzeyi gösterir.'],
        ['Metals (left) have low ionization energies and form basic oxides; non-metals (right) have high electronegativities and form acidic oxides; metalloids (B, Si, Ge, As, Sb, Te) lie along the staircase.', 'Metaller (sol) düşük iyonlaşma enerjili ve bazik oksitli; ametaller (sağ) yüksek elektronegatiflikli ve asidik oksitli; yarı metaller merdiven çizgisinde.']
      ] },
      { b: 'Periodic trends', m: [
        ['Across a period the nuclear charge increases while shielding stays similar: atomic radius decreases; ionization energy and electronegativity increase.', 'Periyotta çekirdek yükü artar, perdeleme benzer kalır: yarıçap küçülür; iyonlaşma enerjisi ve elektronegatiflik artar.'],
        ['Down a group a new shell is added: atomic radius increases; ionization energy and electronegativity decrease.', 'Grupta aşağı yeni kabuk eklenir: yarıçap büyür; iyonlaşma enerjisi ve elektronegatiflik azalır.'],
        ['Cations are smaller than their atoms (a shell is lost); anions are larger. Isoelectronic ions shrink as Z increases: {N^3-} > {O^2-} > {F^-} > {Na^+} > {Mg^2+} > {Al^3+}.', 'Katyon atomundan küçük, anyon büyüktür. İzoelektronik iyonlarda Z arttıkça yarıçap küçülür.'],
        ['Electron affinity is the energy change when one mole of electrons is added to one mole of gaseous atoms; the first electron affinity is usually exothermic.', 'Elektron ilgisi, 1 mol gaz atoma 1 mol elektron eklenince enerji değişimidir; birincisi genellikle ekzotermiktir.']
      ] },
      { b: 'Group trends, oxides and oxidation states', m: [
        ['Group 1 reactivity increases down the group: 2M + 2{H2O} -> 2MOH + {H2}. Group 17 reactivity decreases down the group; a more reactive halogen displaces a less reactive halide: {Cl2} + 2{Br^-} -> 2{Cl^-} + {Br2}.', '1. grupta etkinlik aşağı doğru artar; 17. grupta azalır ve etkin halojen az etkin halojenürü açığa çıkarır.'],
        ['Period 3 oxides: {Na2O} and MgO basic; {Al2O3} amphoteric; {SiO2} acidic but insoluble; {P4O10} and {SO3} acidic: {SO3} + {H2O} -> {H2SO4}; {Na2O} + {H2O} -> 2NaOH.', '3. periyot oksitleri: Na ve Mg bazik, Al amfoterik, Si asidik ama çözünmez, P ve S asidik.'],
        ['Non-metal oxides such as {SO2} and NO_x cause acid deposition.', '{SO2} ve NO_x gibi ametal oksitleri asit yağmuruna yol açar.'],
        ['Oxidation states: elements 0; O usually −2 (−1 in peroxides); H +1 (−1 in metal hydrides); the sum equals the charge. Names use Roman numerals: iron(III) oxide is {Fe2O3}.', 'Yükseltgenme basamakları: element 0; O genellikle −2; H +1; toplam yüke eşittir. Adda Roma rakamı kullanılır.']
      ] },
      { b: 'Transition elements and coloured complexes', hl: true, m: [
        ['A transition element has an incomplete d sublevel in at least one stable ion; Sc ({Sc^3+} 3d^0) and Zn ({Zn^2+} 3d^10) are not transition elements.', 'Geçiş elementi en az bir kararlı iyonunda tamamlanmamış d alt düzeyine sahiptir; Sc ve Zn değildir.'],
        ['Properties: variable oxidation states (4s and 3d energies are close; Mn +2 to +7), complex ions, coloured compounds, catalytic activity and magnetism (paramagnetism from unpaired electrons).', 'Özellikler: değişken yükseltgenme basamakları, kompleks iyon, renkli bileşik, katalitik etki, manyetizma.'],
        ['Ligands split the d orbitals; an electron absorbs visible light to move to the higher set and the complementary colour is seen. The splitting depends on the metal, its oxidation state and the ligand: {I^-} < {Cl^-} < {H2O} < {NH3} < {CN^-}.', 'Ligantlar d orbitallerini yarar; elektron görünür ışığı soğurup üst gruba geçer, tamamlayıcı renk görünür. Yarılma metale, yükseltgenme basamağına ve ligandaa bağlıdır.']
      ] }
    ],
    formuller: [
      ['Oxidation states in a species', 'Σ (oxidation states) = charge of the species', 'In {Cr2O7^2-}: 2x + 7(−2) = −2 → x = +6', 'Toplam yükler tanecik yüküne eşittir.'],
      ['Complementary colour (HL)', 'observed colour = complementary to the absorbed colour', 'Absorbs orange → appears blue.', 'Turuncu soğurulursa mavi görünür.']
    ],
    tuzaklar: [
      ['Among isoelectronic species, the one with more protons is smaller.', 'İzoelektronik taneciklerde proton sayısı büyük olan küçüktür.'],
      ['{Al2O3} is amphoteric (reacts with acids and bases); {SiO2} is acidic but does not dissolve in water.', '{Al2O3} amfoteriktir; {SiO2} asidiktir ama suda çözünmez.'],
      ['(HL) Zinc is in the d block but is not a transition element.', '(HL) Çinko d bloğundadır ama geçiş elementi değildir.']
    ],
    ornekler: [
      { m: 'Explain why the atomic radius decreases from sodium to chlorine.', mt: 'Sodyumdan klora atom yarıçapının neden küçüldüğünü açıklayın.',
        a: [['All are in period 3: the outer electrons are in the third shell.', 'Hepsinde dış elektronlar üçüncü kabukta.'], ['The nuclear charge increases from +11 to +17 while shielding by inner electrons stays about the same.', 'Çekirdek yükü +11\'den +17\'ye artar, iç elektronların perdelemesi değişmez.'], ['The outer electrons are attracted more strongly and pulled closer to the nucleus.', 'Dış elektronlar daha güçlü çekilir, çekirdeğe yaklaşır.']],
        c: 'Increasing nuclear charge, similar shielding' },
      { m: '(HL) Deduce the oxidation state of chromium and the charge of the complex in [Cr({H2O})_4{Cl2}]Cl.', mt: '(HL) [Cr({H2O})_4{Cl2}]Cl bileşiğinde kromun yükseltgenme basamağını ve kompleksin yükünü bulun.',
        a: [['One {Cl^-} is outside the brackets → the complex ion is [Cr({H2O})_4{Cl2}]^+.', 'Köşeli parantez dışında bir {Cl^-} var → kompleks +1 yüklü.'], ['x + 4(0) + 2(−1) = +1 → x = +3.', 'Cr +3.']],
        c: 'Cr +3; complex charge +1' }
    ],
    kartlar: [
      ['Trend in first ionization energy down group 1? Why?', T('Decreases: outer electron further from the nucleus and more shielded.', 'Azalır: dış elektron çekirdekten uzak ve daha çok perdelenmiş.')],
      ['Nature of the oxides of Na, Al and S?', T('{Na2O} basic, {Al2O3} amphoteric, {SO3} acidic.', '{Na2O} bazik, {Al2O3} amfoterik, {SO3} asidik.')],
      ['Observation when chlorine water is added to KI(aq)?', T('Colourless → yellow-brown: iodine is displaced.', 'Renksizden sarı-kahveye: iyot açığa çıkar.')],
      ['Oxidation state of S in {H2SO4}?', T('+6', '+6')],
      ['(HL) Why is {Zn^2+}(aq) colourless?', T('3d^10: no d–d transition is possible.', '3d^10: d–d geçişi olamaz.')],
      ['(HL) Three factors that affect the colour of a complex?', T('The metal, its oxidation state and the ligands (also the geometry).', 'Metal, yükseltgenme basamağı ve ligantlar (ayrıca geometri).')]
    ],
    sorular: [
      { id: 'ib-s31-1', z: 2, m: 'Which species has the largest radius?', s: ['{O^2-}', '{F^-}', '{Na^+}', '{Mg^2+}'], d: 0,
        c: 'All four have 10 electrons. {O^2-} has the fewest protons (8), so its electrons are held least tightly.',
        mt: 'Hangi taneciğin yarıçapı en büyüktür?', ct: 'Dördü de 10 elektronludur; en az proton {O^2-}\'de (8) olduğundan en büyük odur.' },
      { id: 'ib-s31-2', z: 2, m: 'Which property decreases across period 3 from sodium to chlorine?', s: ['atomic radius', 'first ionization energy', 'electronegativity', 'nuclear charge'], d: 0,
        c: 'Nuclear charge increases with similar shielding, so the radius decreases while IE and electronegativity increase.',
        mt: '3. periyotta sodyumdan klora hangi özellik azalır?', ct: 'Çekirdek yükü artar, perdeleme benzerdir: yarıçap azalır; iyonlaşma enerjisi ve elektronegatiflik artar.' },
      { id: 'ib-s31-3', z: 2, m: 'Element X is in period 3. Its oxide dissolves in water to give a solution of pH 1. Which element could X be?', s: ['Na', 'Mg', 'Al', 'S'], d: 3,
        c: '{SO3} + {H2O} -> {H2SO4} (strong acid). {Na2O} and MgO give alkaline solutions; {Al2O3} is insoluble and amphoteric.',
        mt: 'X 3. periyottadır. Oksidi suda çözününce pH = 1 olan çözelti veriyor. X hangisi olabilir?', ct: '{SO3} suyla {H2SO4} verir. Na ve Mg oksitleri bazik, {Al2O3} çözünmez.' },
      { id: 'ib-s31-4', z: 2, m: 'Which mixture shows a colour change caused by a displacement reaction?', s: ['{I2}(aq) + KBr(aq)', '{Br2}(aq) + KCl(aq)', '{Cl2}(aq) + KI(aq)', '{I2}(aq) + KCl(aq)'], d: 2,
        c: 'Chlorine is more reactive than iodine: {Cl2} + 2{I^-} -> 2{Cl^-} + {I2}; the solution turns yellow-brown. A less reactive halogen cannot displace a more reactive one.',
        mt: 'Hangi karışımda yer değiştirme tepkimesi nedeniyle renk değişimi görülür?', ct: 'Klor iyottan etkindir: {Cl2} + 2{I^-} -> 2{Cl^-} + {I2}; çözelti sarı-kahve olur.' },
      { id: 'ib-s31-5', z: 2, m: 'In which species does manganese have the highest oxidation state?', s: ['{MnO2}', '{MnO4^-}', '{MnO4^2-}', '{Mn2O3}'], d: 1,
        c: '{MnO2} +4; {MnO4^-}: x − 8 = −1 → +7; {MnO4^2-} +6; {Mn2O3} +3.',
        mt: 'Hangi tanecikte manganın yükseltgenme basamağı en yüksektir?', ct: '{MnO4^-}: x − 8 = −1 → +7. Diğerleri +4, +6, +3.' },
      { id: 'ib-s31-6', z: 3, hl: true, m: 'Which ion is coloured in aqueous solution?', s: ['{Sc^3+}', '{Zn^2+}', '{Cu^+}', '{Cu^2+}'], d: 3,
        c: '{Cu^2+} is 3d^9: an electron can be promoted between the split d orbitals by absorbing visible light. {Sc^3+} (3d^0), {Zn^2+} and {Cu^+} (3d^10) cannot have d–d transitions.',
        mt: 'Hangi iyon sulu çözeltide renklidir?', ct: '{Cu^2+} 3d^9: d–d geçişi olur. 3d^0 ve 3d^10 iyonlarında olmaz.' },
      { id: 'ib-s31-7', z: 3, hl: true, m: 'What is the oxidation state of cobalt in [Co({NH3})_5Cl]{Cl2}?', s: ['+1', '+2', '+3', '+6'], d: 2,
        c: 'Two {Cl^-} outside the brackets → complex ion [Co({NH3})_5Cl]^{2+}. x + 5(0) + (−1) = +2 → x = +3.',
        mt: '[Co({NH3})_5Cl]{Cl2} bileşiğinde kobaltın yükseltgenme basamağı nedir?', ct: 'Kompleks +2 yüklü; x − 1 = +2 → Co +3.' },
      { id: 'ib-s31-8', z: 3, hl: true, m: 'Aqueous [Ni({H2O})_6]^{2+} is green. With excess ammonia the solution turns blue-violet as [Ni({NH3})_6]^{2+} forms. Which statement is correct?', s: ['{NH3} splits the d orbitals more than {H2O}, so the complex absorbs light of higher energy (shorter wavelength).', 'The oxidation state of nickel changes from +2 to +3.', 'Ammonia removes the d electrons of nickel.', '{NH3} produces a smaller splitting, so longer wavelengths are absorbed.'], d: 0,
        c: '{NH3} is higher than {H2O} in the spectrochemical series: larger splitting → absorbed light shifts to shorter wavelength → a different complementary colour. Ni stays +2.',
        mt: '[Ni({H2O})_6]^{2+} yeşildir; aşırı amonyakla [Ni({NH3})_6]^{2+} oluşunca mor-mavi olur. Hangi ifade doğrudur?', ct: '{NH3} spektrokimyasal seride {H2O}\'dan üsttedir: yarılma büyür, daha kısa dalga boylu (yüksek enerjili) ışık soğurulur. Ni +2 kalır.' }
    ]
  });

  HZ.konuTanim({
    id: 'ib-s32', alan: 's3', ad: 'S3.2 Functional groups: classification of organic compounds',
    giris: ['Formulas, homologous series, functional groups, IUPAC naming, structural isomers and (HL) stereoisomers and spectroscopic identification (IR, MS, 1H NMR, IHD).', 'Formüller, homolog seriler, fonksiyonel gruplar, IUPAC adlandırması, yapı izomerleri ve (HL) stereoizomerler ile spektroskopi (IR, MS, 1H NMR, IHD).'],
    ozet: [
      { b: 'Representing organic compounds', m: [
        ['Formulas: molecular, empirical and structural (full, condensed, skeletal). In a skeletal formula every vertex and line end is a carbon atom and H atoms on carbon are not drawn.', 'Formüller: molekül, basit ve yapı (açık, kısaltılmış, iskelet). İskelette her köşe ve uç bir karbondur; karbon üzerindeki H\'ler çizilmez.'],
        ['A homologous series has the same functional group and general formula (alkanes C_nH_{2n+2}, alkenes C_nH_{2n}, alcohols C_nH_{2n+1}OH); successive members differ by {CH2}; the boiling point rises gradually with chain length.', 'Homolog seride fonksiyonel grup ve genel formül aynıdır; ardışık üyeler {CH2} kadar farklıdır; kaynama noktası zincirle düzenli artar.'],
        ['Functional groups: alkene C=C, alkyne C≡C, halogeno –X, hydroxyl –OH, carbonyl (aldehyde –CHO, ketone C=O), carboxyl –COOH, ether –O–, ester –COO–, amino –NH_2, amido –CONH–, phenyl –C_6H_5.', 'Fonksiyonel gruplar: alken, alkin, halojen, hidroksil, karbonil (aldehit, keton), karboksil, eter, ester, amino, amit, fenil.']
      ] },
      { b: 'Naming and structural isomers', m: [
        ['IUPAC: find the longest chain (meth-, eth-, prop-, but-, pent-, hex-), add the suffix of the functional group (-ane, -ene, -ol, -al, -one, -oic acid) and number from the end that gives it the lowest locant: butan-2-ol, 2-methylpropane, pent-1-ene.', 'IUPAC: en uzun zinciri bul, fonksiyonel grubun son ekini ekle, gruba en küçük numarayı verecek uçtan numaralandır.'],
        ['Primary, secondary and tertiary alcohols and halogenoalkanes: the carbon carrying the group is bonded to one, two or three other carbon atoms.', 'Birincil, ikincil, üçüncül: grubu taşıyan karbon bir, iki ya da üç karbona bağlıdır.'],
        ['Structural isomers have the same molecular formula but different connectivity: {C4H10} has two, {C5H12} three and {C6H14} five.', 'Yapı izomerlerinde molekül formülü aynı, bağlanma farklıdır: {C4H10} iki, {C5H12} üç, {C6H14} beş izomer.']
      ] },
      { b: 'Stereoisomers', hl: true, m: [
        ['cis–trans isomers arise from restricted rotation about C=C (or in a ring) when each carbon carries two different groups: cis- and trans-but-2-ene.', 'cis–trans izomerliği, C=C (ya da halka) etrafında dönme kısıtlı olduğunda ve her karbonda iki farklı grup bulunduğunda oluşur.'],
        ['A chiral carbon is bonded to four different groups. Enantiomers are non-superimposable mirror images that rotate plane-polarized light in opposite directions; a racemic (50 : 50) mixture is optically inactive.', 'Kiral karbon dört farklı gruba bağlıdır. Enantiyomerler üst üste çakışmayan ayna görüntüleridir; polarize ışığı zıt yönde çevirir; rasemik karışım etkisizdir.']
      ] },
      { b: 'Spectroscopic identification', hl: true, m: [
        ['IR: O–H in alcohols 3200–3600 cm^-1 (broad); O–H in acids 2500–3000 cm^-1 (very broad); C=O 1700–1750 cm^-1; C–H 2850–3090 cm^-1.', 'IR: alkol O–H 3200–3600 (geniş); asit O–H 2500–3000 (çok geniş); C=O 1700–1750; C–H 2850–3090 cm^-1.'],
        ['Mass spectrum: the molecular ion peak gives M_r; common losses: 15 ({CH3}), 17 (OH), 29 ({C2H5} or CHO), 31 ({CH3O}), 45 (COOH).', 'Kütle spektrumu: molekül iyonu M_r\'yi verir; sık kayıplar 15, 17, 29, 31, 45.'],
        ['1H NMR: number of signals = number of H environments; integration ratio = ratio of H atoms; chemical shift δ (ppm) identifies the environment; n H on adjacent carbons split a signal into n + 1 peaks; TMS (δ = 0) is the reference.', '1H NMR: sinyal sayısı = H ortamı sayısı; alan oranı = H oranı; δ ortamı gösterir; komşu karbonlarda n H → n + 1 tepe; TMS referanstır.'],
        ['Index of hydrogen deficiency IHD = (2C + 2 + N − H − X)/2; each ring or π bond counts as 1; a benzene ring counts as 4.', 'IHD = (2C + 2 + N − H − X)/2; her halka ya da π bağı 1, benzen halkası 4.']
      ] }
    ],
    formuller: [
      ['General formulas', 'alkanes C_nH_{2n+2} · alkenes C_nH_{2n} · alcohols C_nH_{2n+1}OH', 'Cycloalkanes share C_nH_{2n} with alkenes.', 'Sikloalkanlar da C_nH_{2n} formülündedir.'],
      ['Index of hydrogen deficiency (HL)', 'IHD = [[2C + 2 + N − H − X|2]]', 'O and S atoms are ignored; X = halogens.', 'O ve S sayılmaz; X halojen.'],
      ['n + 1 rule (HL)', 'n equivalent H on adjacent carbons → n + 1 peaks', 'H on O usually appears as a singlet.', 'O üzerindeki H genellikle tekli görünür.']
    ],
    tuzaklar: [
      ['Number the chain from the end nearer the functional group; the suffix group takes the lowest locant.', 'Zinciri fonksiyonel gruba yakın uçtan numaralandırın; son ek grubuna en küçük numara verilir.'],
      ['A ketone needs at least three carbon atoms: propanone, not propan-1-one (that would be an aldehyde, propanal).', 'Keton için en az üç karbon gerekir: propanon; propan-1-on denmez (o propanal olurdu).'],
      ['(HL) Splitting comes from H on adjacent carbons, not from H on the same carbon.', '(HL) Yarılmayı komşu karbondaki H\'ler yapar, aynı karbondakiler değil.']
    ],
    ornekler: [
      { m: 'Name {CH3CH(OH)CH2CH3} and classify the alcohol.', mt: '{CH3CH(OH)CH2CH3}\'ü adlandırıp alkolü sınıflandırın.',
        a: [['Longest chain: four carbons → butan-; the –OH is on C2 when numbered from the nearer end.', 'Dört karbonlu zincir; –OH 2. karbonda.'], ['Name: butan-2-ol.', 'Ad: bütan-2-ol.'], ['C2 is bonded to two other carbons → secondary alcohol.', 'C2 iki karbona bağlı: ikincil alkol.']],
        c: 'Butan-2-ol; secondary' },
      { m: '(HL) A compound {C3H6O} shows a strong IR absorption at 1715 cm^-1 and only one signal in its 1H NMR spectrum. Identify the compound.', mt: '(HL) {C3H6O} formüllü bileşik IR\'de 1715 cm^-1\'de güçlü soğurma ve 1H NMR\'de tek sinyal veriyor. Bileşiği bulun.',
        a: [['IHD = [[2(3) + 2 − 6|2]] = 1: one π bond or ring.', 'IHD = 1.'], ['1715 cm^-1 → C=O; no broad O–H band.', '1715 cm^-1 → C=O.'], ['One NMR signal: all six H are equivalent → {CH3COCH3} (propanone). Propanal would give three signals.', 'Tek sinyal: altı H eşdeğer → propanon.']],
        c: 'Propanone' }
    ],
    kartlar: [
      ['Functional group in an ester?', T('–COO– (ester / carboxylate linkage).', '–COO– (ester bağı).')],
      ['What is a homologous series?', T('Compounds with the same functional group and general formula, differing by {CH2}.', 'Aynı fonksiyonel grup ve genel formül; ardışık üyeler {CH2} farklı.')],
      ['Classify 2-methylpropan-2-ol.', T('Tertiary alcohol.', 'Üçüncül alkol.')],
      ['IR range for C=O?', T('1700–1750 cm^-1', '1700–1750 cm^-1')],
      ['(HL) Condition for a chiral carbon?', T('Four different groups attached.', 'Dört farklı gruba bağlı olması.')],
      ['(HL) Splitting of the {CH2} signal in {CH3CH2Cl}?', T('Quartet (three H on the adjacent carbon).', 'Dörtlü (komşu karbonda üç H).')]
    ],
    sorular: [
      { id: 'ib-s32-1', z: 2, m: 'What is the IUPAC name of {CH3CH2CH(CH3)CH2OH}?', s: ['2-methylbutan-1-ol', '3-methylbutan-1-ol', '2-ethylpropan-1-ol', '3-methylbutan-4-ol'], d: 0,
        c: 'Longest chain including C–OH: four carbons; numbering from the OH end puts OH on C1 and the methyl on C2.',
        mt: '{CH3CH2CH(CH3)CH2OH} bileşiğinin IUPAC adı nedir?', ct: 'OH\'yi taşıyan en uzun zincir dört karbonlu; OH C1\'de, metil C2\'de: 2-metilbütan-1-ol.' },
      { id: 'ib-s32-2', z: 2, m: 'How many structural isomers have the molecular formula {C5H12}?', s: ['2', '3', '4', '5'], d: 1,
        c: 'Pentane, 2-methylbutane and 2,2-dimethylpropane.',
        mt: '{C5H12} formülüne sahip kaç yapı izomeri vardır?', ct: 'Pentan, 2-metilbütan ve 2,2-dimetilpropan: üç izomer.' },
      { id: 'ib-s32-3', z: 2, m: 'Which compound is an ester?', s: ['{CH3COOCH3}', '{CH3COCH3}', '{CH3CH2COOH}', '{CH3OCH3}'], d: 0,
        c: '{CH3COOCH3} is methyl ethanoate (–COO– between two carbon groups). {CH3COCH3} is a ketone, {CH3CH2COOH} an acid, {CH3OCH3} an ether.',
        mt: 'Hangi bileşik esterdir?', ct: '{CH3COOCH3} metil etanoattır. Diğerleri keton, karboksilik asit ve eterdir.' },
      { id: 'ib-s32-4', z: 2, m: 'The boiling points of methanol, ethanol, propan-1-ol and butan-1-ol are 65, 78, 97 and 117 °C. Which explanation of this trend is correct?', s: ['The hydrogen bonds become stronger with each extra {CH2} group.', 'London forces increase as the number of electrons increases.', 'The O–H bond becomes more polar along the series.', 'The covalent bonds within the molecules become stronger.'], d: 1,
        c: 'Each alcohol has one –OH, so hydrogen bonding is similar; the growing chain adds electrons and contact area, increasing London forces.',
        mt: 'Metanol, etanol, propan-1-ol ve bütan-1-olün kaynama noktaları 65, 78, 97 ve 117 °C. Bu eğilimin doğru açıklaması hangisidir?', ct: 'Her alkolde bir –OH var; hidrojen bağı benzerdir. Zincir uzadıkça elektron sayısı ve London kuvvetleri artar.' },
      { id: 'ib-s32-5', z: 2, m: 'Which alcohol is tertiary?', s: ['butan-1-ol', 'butan-2-ol', '2-methylpropan-1-ol', '2-methylpropan-2-ol'], d: 3,
        c: 'In 2-methylpropan-2-ol, {(CH3)3COH}, the carbon carrying OH is bonded to three carbons.',
        mt: 'Hangi alkol üçüncüldür?', ct: '2-metilpropan-2-olde OH taşıyan karbon üç karbona bağlıdır.' },
      { id: 'ib-s32-6', z: 3, hl: true, m: 'Which compound contains a chiral carbon atom?', s: ['propan-2-ol', 'butan-2-ol', '2-methylpropan-2-ol', 'pentan-3-ol'], d: 1,
        c: 'Butan-2-ol: C2 carries H, OH, {CH3} and {C2H5} — four different groups. In pentan-3-ol C3 carries two identical ethyl groups.',
        mt: 'Hangi bileşik kiral karbon atomu içerir?', ct: 'Bütan-2-olde C2: H, OH, {CH3} ve {C2H5} — dört farklı grup. Pentan-3-olde iki etil özdeştir.' },
      { id: 'ib-s32-7', z: 3, hl: true, m: 'How many signals, and in what integration ratio, appear in the 1H NMR spectrum of ethyl ethanoate, {CH3COOCH2CH3}?', s: ['4 signals, 3 : 1 : 1 : 3', '2 signals, 3 : 2', '3 signals, 1 : 1 : 1', '3 signals, 3 : 2 : 3'], d: 3,
        c: 'Three environments: {CH3}–C=O (3H, singlet), O–{CH2} (2H, quartet), {CH3} of the ethyl group (3H, triplet).',
        mt: 'Etil etanoatın 1H NMR spektrumunda kaç sinyal ve hangi alan oranı görülür?', ct: 'Üç ortam: {CH3}CO (3H, tekli), O{CH2} (2H, dörtlü), etilin {CH3}\'ü (3H, üçlü).' },
      { id: 'ib-s32-8', z: 3, hl: true, m: 'What is the index of hydrogen deficiency (IHD) of nitrobenzene, {C6H5NO2}?', s: ['3', '4', '5', '6'], d: 2,
        c: 'IHD = [[2(6) + 2 + 1 − 5|2]] = 5: benzene ring (4) + N=O (1).',
        mt: 'Nitrobenzenin ({C6H5NO2}) hidrojen eksikliği indeksi kaçtır?', ct: 'IHD = (12 + 2 + 1 − 5)/2 = 5: benzen halkası 4 + N=O 1.' }
    ]
  });
})();
