/* ÖABT · Anorganik Kimya (8 soru) */
HZ.konuTanim({
  id: 'n-asitbaz', alan: 'anorganik', ad: 'Asit-baz kuramları, HSAB ve oksoasitler',
  giris: `Brønsted–Lowry ve Lewis kuramları, sert-yumuşak asit-baz ilkesi, oksoasitlerin kuvveti ve seviyeleme etkisi.`,
  ozet: [
    { b: `Kuramlar`, m: [
      `Brønsted–Lowry: asit proton verir, baz alır; her asit-baz tepkimesinde iki eşlenik çift vardır. Su amfiprotiktir.`,
      `Lewis: asit elektron çifti alır ({BF3}, {AlCl3}, {CO2}, metal katyonları), baz elektron çifti verir ({NH3}, {H2O}, {F^-}, CO).`
    ] },
    { b: `Sert-yumuşak asit-baz (HSAB)`, m: [
      `Sert asitler küçük, yüksek yüklü, az polarlanabilir: {H^+}, {Li^+}, {Na^+}, {Mg^2+}, {Ca^2+}, {Al^3+}, {Fe^3+}, {Ti^4+}.`,
      `Yumuşak asitler büyük, düşük yüklü, polarlanabilir: {Cu^+}, {Ag^+}, {Au^+}, {Hg^2+}, {Cd^2+}, {Pd^2+}, {Pt^2+}. Sınırda: {Fe^2+}, {Co^2+}, {Ni^2+}, {Cu^2+}, {Zn^2+}, {Pb^2+}.`,
      `Sert bazlar: {F^-}, {OH^-}, {H2O}, {NH3}, {O^2-}, {CO3^2-}. Yumuşak bazlar: {I^-}, {CN^-}, {SCN^-} (S ucu), CO, {R2S}, {PR3}, {H^-}.`,
      `Sert asit sert bazla, yumuşak asit yumuşak bazla daha kararlı bileşik oluşturur (HgS, AgI kararlı; {AlF6^3-} kararlı).`
    ] },
    { b: `Asit kuvveti`, m: [
      `Hidrohalojen asitler suda HF < HCl < HBr < HI (H–X bağı zayıflar).`,
      `Pauling kuralı ({EO_p(OH)_q}): p = 0 → pK_a ≈ 8; p = 1 → ≈ 2; p = 2 → ≈ −3; p = 3 → ≈ −8. Ardışık pK_a'lar yaklaşık 5 birim artar.`,
      `Aynı merkez atomda O sayısı arttıkça kuvvet artar: HClO < {HClO2} < {HClO3} < {HClO4}. Aynı tipte EN arttıkça artar: HIO < HBrO < HClO.`,
      `{H3PO3} [HPO(OH)_2] iki protonlu, {H3PO2} [{H2PO(OH)}] tek protonludur; P'ye bağlı H asidik değildir.`,
      `Seviyeleme etkisi: suda {HClO4}, HCl, HBr, HI eşit kuvvette ({H3O^+}) görünür; kuvvetleri saf asetik asit gibi daha zayıf bazik çözücüde ayırt edilir.`
    ] }
  ],
  formuller: [
    [`Pauling kuralı`, `pK_{a1} ≈ 8 − 5p`, `p: H taşımayan O sayısı`]
  ],
  tuzaklar: [
    `Hidrojen atomu sayısı protonluluğu belirlemez: {H3PO3} iki protonludur.`,
    `{CO2}'nin {OH^-} ile tepkimesinde {CO2} Lewis asididir.`,
    `Sıvı amonyak gibi bazik çözücüler asitleri seviyeler; kuvvet farkını göstermez.`
  ],
  kartlar: [
    [`{Hg^2+} sert mi yumuşak mı?`, `Yumuşak asit`],
    [`{F^-} sert mi yumuşak mı?`, `Sert baz`],
    [`{H3PO3} kaç protonludur?`, `2 (HPO(OH)_2)`],
    [`{HClO4} ve {HNO3}'ü ayırt eden çözücü?`, `Saf asetik asit (seviyeleme yapmayan, zayıf bazik)`],
    [`Pauling kuralında p = 2 için pK_a?`, `≈ −3 (kuvvetli asit, örneğin {H2SO4})`],
    [`{Al^3+} hidratı neden asidiktir?`, `Yüksek yük/yarıçap oranı koordine suyun O–H bağını polarlar; proton kolay ayrılır.`]
  ],
  ornekler: [
    { m: `{HClO4}, {H2SO4}, {H3PO4} ve HClO asitlerini Pauling kuralıyla kuvvetlerine göre sıralayınız.`,
      a: [`Formüller: {ClO3(OH)} p = 3; {SO2(OH)2} p = 2; {PO(OH)3} p = 1; Cl(OH) p = 0.`, `pK_a tahminleri ≈ −8, −3, 2, 8.`],
      c: `{HClO4} > {H2SO4} > {H3PO4} > HClO` }
  ],
  sorular: [
    { id: `n-asitbaz-01`, z: 1, m: `Sert-yumuşak asit-baz (HSAB) ilkesine göre aşağıdaki çiftlerden hangisi yumuşak asit–yumuşak baz çiftidir?`,
      s: [`{Al^3+} – {F^-}`, `{Hg^2+} – {I^-}`, `{Li^+} – {OH^-}`, `{Fe^3+} – {H2O}`, `{Mg^2+} – {CO3^2-}`], d: 1,
      c: `{Hg^2+} büyük ve polarlanabilir yumuşak bir asit, {I^-} yumuşak bir bazdır. Diğer çiftlerin hepsi sert asit–sert baz çiftidir.` },
    { id: `n-asitbaz-02`, z: 2, m: `{H3PO4}, {H2SO4}, {HClO4} ve HClO'nun sulu çözeltideki asitlik kuvvetlerinin büyükten küçüğe sıralanışı aşağıdakilerden hangisidir?`,
      s: [`{HClO4} > {H2SO4} > {H3PO4} > HClO`, `HClO > {H3PO4} > {H2SO4} > {HClO4}`, `{H2SO4} > {HClO4} > HClO > {H3PO4}`, `{HClO4} > HClO > {H2SO4} > {H3PO4}`, `{H3PO4} > {H2SO4} > {HClO4} > HClO`], d: 0,
      c: `H taşımayan oksijen sayısı (p) {HClO4}'te 3, {H2SO4}'te 2, {H3PO4}'te 1, HClO'da 0'dır. p arttıkça eşlenik baz rezonansla daha kararlı olur ve asit kuvvetlenir.` },
    { id: `n-asitbaz-03`, z: 2, m: `Asit-baz kuramlarıyla ilgili,`, o: [`{NH4^+} + {H2O} <=> {NH3} + {H3O^+} tepkimesinde {H2O} Brønsted asididir.`, `{Ag^+} + 2{NH3} -> [{Ag(NH3)2}]^+ tepkimesinde {Ag^+} Lewis asididir.`, `{CO2} + {OH^-} -> {HCO3^-} tepkimesinde {CO2} Lewis asididir.`], k: `yargılarından hangileri doğrudur?`,
      s: [`Yalnız II`, `Yalnız III`, `I ve III`, `II ve III`, `I, II ve III`], d: 3,
      c: `II ve III doğrudur: {Ag^+} ve {CO2} elektron çifti alır. I yanlış: {H2O}, {NH4^+}'ten proton alır; Brønsted bazıdır.` },
    { id: `n-asitbaz-04`, z: 2, m: `Fosforöz asit ({H3PO3}) için yapı ve protonluluk aşağıdakilerin hangisinde doğru verilmiştir?`,
      s: [`P(OH)_3 ; üç protonlu`, `{H2PO(OH)} ; tek protonlu`, `PO(OH)_3 ; üç protonlu`, `HPO(OH)_2 ; iki protonlu`, `HPO(OH)_2 ; üç protonlu`], d: 3,
      c: `{H3PO3}'te bir H doğrudan P'ye bağlıdır: HPO(OH)_2. Yalnız O'ya bağlı iki H iyonlaşır; asit iki protonludur. {H2PO(OH)} hipofosforöz asittir ({H3PO2}).` },
    { id: `n-asitbaz-05`, z: 3, m: `{HClO4} ile {HNO3}'ün asitlik kuvvetlerini deneysel olarak karşılaştırmak için aşağıdaki çözücülerden hangisi en uygundur?`,
      s: [`Su`, `Sıvı amonyak`, `Etilendiamin`, `Seyreltik NaOH çözeltisi`, `Saf asetik asit`], d: 4,
      c: `Su ve daha bazik çözücüler (amonyak, etilendiamin) her iki asidi de tamamen iyonlaştırır (seviyeleme etkisi). Saf asetik asit zayıf bazik olduğundan iki asidin iyonlaşma derecesi farkı ölçülebilir.` }
  ]
});

HZ.konuTanim({
  id: 'n-katihal', alan: 'anorganik', ad: 'Katı hal: kristal yapılar, birim hücre ve örgü enerjisi',
  giris: `Kübik birim hücreler, yoğunluk ve yarıçap hesabı, iyonik örgü tipleri, yarıçap oranı, Born–Haber döngüsü ve kristal kusurları.`,
  ozet: [
    { b: `Metalik birim hücreler`, m: [
      `Basit kübik: 1 atom, a = 2r, koordinasyon sayısı 6, doluluk %52.`,
      `Hacim merkezli kübik (HMK): 2 atom, a√3 = 4r, KS 8, doluluk %68 (Fe, Na, K, Cr, W).`,
      `Yüzey merkezli kübik (YMK, kübik sıkı istif): 4 atom, a√2 = 4r, KS 12, doluluk %74 (Cu, Ag, Au, Al). Hekzagonal sıkı istif de %74 ve KS 12'dir (Mg, Zn, Ti).`,
      `Atom payları: köşe ⅛, kenar ¼, yüzey ½, merkez 1. Yoğunluk d = [[Z * M|N_A * a^3]].`
    ] },
    { b: `İyonik örgüler`, m: [
      `NaCl (6:6, 4 formül birimi), CsCl (8:8, 1), çinko blendi ZnS (4:4, 4), florit {CaF2} (8:4, 4), rutil {TiO2} (6:3).`,
      `Yarıçap oranı r_+/r_−: 0,225–0,414 dörtyüzlü (KS 4); 0,414–0,732 sekizyüzlü (KS 6); > 0,732 kübik (KS 8).`
    ] },
    { b: `Örgü enerjisi`, m: [
      `Born–Haber: ΔH_f = ΔH_{süblimleşme} + IE + ½D + EA + U (U: gaz iyonlardan örgü oluşum enerjisi, negatif).`,
      `Örgü enerjisi iyon yükleri çarpımıyla artar, iyonlar arası uzaklıkla azalır.`
    ] },
    { b: `Kusurlar`, m: [
      `Schottky: eşit sayıda katyon ve anyon boşluğu; yoğunluk azalır (NaCl, KCl).`,
      `Frenkel: iyon (genellikle küçük katyon) ara konuma geçer; yoğunluk değişmez (AgCl, AgBr, ZnS).`
    ] }
  ],
  formuller: [
    [`Yoğunluk`, `d = [[Z M|N_A a^3]]`],
    [`HMK`, `a√3 = 4r`],
    [`YMK`, `a√2 = 4r`],
    [`Born–Haber`, `ΔH_f = ΔH_s + IE + ½D + EA + U`]
  ],
  tuzaklar: [
    `Yoğunluk hesabında a'yı cm'ye çevir: 1 pm = 10^{-10} cm.`,
    `HMK'de atomlar cisim köşegeni boyunca, YMK'de yüzey köşegeni boyunca temas eder.`,
    `Frenkel kusurunda yoğunluk azalmaz; iyon kristalden ayrılmaz.`
  ],
  kartlar: [
    [`YMK birim hücrede atom sayısı ve KS?`, `4 atom, KS 12`],
    [`HMK'de r ile a ilişkisi?`, `r = a√3/4`],
    [`NaCl örgüsünde koordinasyon?`, `6:6, birim hücrede 4 NaCl`],
    [`CsCl örgüsünde koordinasyon?`, `8:8`],
    [`r+/r− = 0,5 için KS?`, `6 (sekizyüzlü)`],
    [`Schottky kusurunun yoğunluğa etkisi?`, `Azaltır`]
  ],
  ornekler: [
    { m: `Bakır YMK yapıda kristallenir, birim hücre kenarı 361 pm'dir. Bakırın yoğunluğunu hesaplayınız. (Cu: 63,55 g/mol; N_A = 6,022 * 10^{23})`,
      a: [`Z = 4. a = 3,61 * 10^{-8} cm; a^3 = 4,705 * 10^{-23} cm^3.`, `d = [[4 * 63,55|6,022 * 10^{23} * 4,705 * 10^{-23}]] = [[254,2|28,33]].`],
      c: `8,97 g/cm^3` }
  ],
  sorular: [
    { id: `n-katihal-01`, z: 1, m: `Yüzey merkezli kübik birim hücre için birim hücredeki atom sayısı ve koordinasyon sayısı aşağıdakilerin hangisinde doğru verilmiştir?`,
      s: [`4 ; 12`, `1 ; 6`, `2 ; 8`, `4 ; 8`, `6 ; 12`], d: 0,
      c: `8 köşe * ⅛ + 6 yüzey * ½ = 4 atom. Her atomun 12 en yakın komşusu vardır (sıkı istif).` },
    { id: `n-katihal-02`, z: 2, m: `Bakır, birim hücre kenar uzunluğu 361 pm olan yüzey merkezli kübik yapıda kristallenir.<br>Bakırın yoğunluğu yaklaşık kaç g/cm^3'tür? (Cu: 63,55 g/mol; N_A = 6,02 * 10^{23}; 3,61^3 = 47,0)`,
      s: [`2,24`, `4,49`, `8,97`, `13,5`, `17,9`], d: 2,
      c: `d = [[4 * 63,55|6,02 * 10^{23} * (3,61 * 10^{-8})^3]] = [[254,2|6,02 * 10^{23} * 4,70 * 10^{-23}]] = [[254,2|28,3]] ≈ 8,97 g/cm^3. (Z = 1 alınırsa 2,24 bulunur.)` },
    { id: `n-katihal-03`, z: 2, m: `Demir oda sıcaklığında birim hücre kenarı 287 pm olan hacim merkezli kübik yapıdadır.<br>Demir atomunun yarıçapı yaklaşık kaç pm'dir? (√2 = 1,414; √3 = 1,732)`,
      s: [`101,5`, `124,3`, `143,5`, `203,0`, `235,8`], d: 1,
      c: `HMK'de atomlar cisim köşegeni boyunca temas eder: a√3 = 4r → r = [[287 * 1,732|4]] = 124,3 pm. (101,5 pm YMK bağıntısıyla, 143,5 pm basit kübik bağıntısıyla bulunur.)` },
    { id: `n-katihal-04`, z: 2, m: `{Mg^2+} iyonunun yarıçapı 72 pm, {O^2-} iyonununki 140 pm'dir.<br>Yarıçap oranı kuralına göre MgO kristalinde katyonun koordinasyon sayısı kaçtır?`,
      s: [`1`, `2`, `3`, `4`, `6`], d: 4,
      c: `r_+/r_− = [[72|140]] = 0,51; 0,414–0,732 aralığında sekizyüzlü boşluklar tercih edilir. KS = 6, NaCl tipi örgü.` },
    { id: `n-katihal-05`, z: 3, m: `NaCl için aşağıdaki veriler veriliyor (kJ/mol): NaCl(k) oluşum entalpisi −411; Na(k) süblimleşme entalpisi +107; Na birinci iyonlaşma enerjisi +496; {Cl2} bağ ayrışma enerjisi +244; Cl elektron ilgisi −349.<br>Gaz hâlindeki {Na^+} ve {Cl^-} iyonlarından 1 mol NaCl(k) oluşurken açığa çıkan örgü enerjisi kaç kJ'dür?`,
      s: [`−1131`, `−909`, `−787`, `−624`, `−411`], d: 2,
      c: `Born–Haber: −411 = 107 + 496 + ½(244) + (−349) + U → −411 = 376 + U → U = −787 kJ/mol. (Bağ enerjisinin tamamı alınırsa −909 bulunur.)` },
    { id: `n-katihal-06`, z: 2, m: `Kristal kusurlarıyla ilgili,`, o: [`Schottky kusurunda kristalin yoğunluğu azalır.`, `Frenkel kusuru, katyonu anyonuna göre çok küçük olan AgCl gibi kristallerde yaygındır.`, `Frenkel kusurunda kristalin yoğunluğu azalır.`], k: `yargılarından hangileri doğrudur?`,
      s: [`Yalnız I`, `Yalnız III`, `I ve II`, `II ve III`, `I, II ve III`], d: 2,
      c: `I ve II doğrudur. Frenkel kusurunda iyon kristalden ayrılmaz, ara konuma geçer; kütle ve hacim değişmediğinden yoğunluk değişmez. III yanlıştır.` }
  ]
});

HZ.konuTanim({
  id: 'n-koord', alan: 'anorganik', ad: 'Koordinasyon bileşikleri: adlandırma, izomerlik ve bağ',
  giris: `Ligand türleri, IUPAC adlandırması, yapı ve stereo izomerlik, değerlik bağı kuramı, 18 elektron kuralı ve karbonil kompleksleri.`,
  ozet: [
    { b: `Temel kavramlar`, m: [
      `Ligand tek dişli ({NH3}, {Cl^-}, CO), iki dişli (en, okzalat, acac^−) veya çok dişli ({EDTA^4-}) olabilir; şelat etkisi kompleksi kararlı kılar.`,
      `Koordinasyon sayısı 2 doğrusal, 4 dörtyüzlü veya kare düzlem, 6 sekizyüzlü geometri verir.`
    ] },
    { b: `Adlandırma`, m: [
      `Önce katyon, sonra anyon; kompleks kısımda ligandlar alfabetik sırayla (di-, tri- ön ekleri sıralamaya katılmaz), sonra metal ve yükseltgenme basamağı.`,
      `Anyonik ligandlar -o: kloro, siyano, hidrokso, okzalato, nitro (N), nitrito (O), tiyosiyanato. Nötr: akua, ammin, karbonil, nitrozil.`,
      `Kompleks anyon ise metal adı -at ekiyle: ferrat, kuprat, argentat, aurat, plumbat, kobaltat. Örnek: {K3[Fe(CN)6]} potasyum hekzasiyanoferrat(III).`
    ] },
    { b: `İzomerlik`, m: [
      `Yapı izomerleri: iyonlaşma ([{CoBr(NH3)5}]{SO4} / [{Co(SO4)(NH3)5}]Br), hidrat, bağlanma (N{O2^-} / O–NO^−, SCN^− / NCS^−), koordinasyon izomerliği.`,
      `Geometrik: kare düzlem MA_2B_2 cis/trans; sekizyüzlü MA_4B_2 cis/trans; MA_3B_3 fac/mer.`,
      `Optik: [{Co(en)3}]^3+ ve cis-[{CoCl2(en)2}]^+ kiraldir; trans izomer akiraldir. [{CoCl2(en)2}]^+ toplam 3 stereoizomer.`
    ] },
    { b: `Değerlik bağı kuramı ve organometalikler`, m: [
      `[{Co(NH3)6}]^3+ d^2sp^3 (iç orbital, düşük spin, diyamanyetik); [{CoF6}]^3- sp^3d^2 (dış orbital, yüksek spin).`,
      `[{Ni(CN)4}]^2- dsp^2 kare düzlem, diyamanyetik; [{NiCl4}]^2- sp^3 dörtyüzlü, paramanyetik.`,
      `18 elektron kuralı: Ni(CO)_4, Fe(CO)_5, Cr(CO)_6 uyar; V(CO)_6 17 elektronlu; {Mn2(CO)10} ve {Co2(CO)8} M–M bağıyla 18'e ulaşır.`,
      `CO σ-verici ve π-alıcıdır; metalden π* orbitaline geri bağlanma arttıkça C–O bağı zayıflar ve ν(CO) azalır (serbest CO 2143 cm^{-1}; negatif yüklü karbonillerde en düşük).`
    ] }
  ],
  formuller: [
    [`18 elektron sayımı`, `metal grup no − yük + ligand elektronları`, `CO, PR_3, NH_3 2 e^−; Cl^− (iyonik) 2 e^−`],
    [`Spin-only moment`, `μ = √(n(n + 2)) BM`]
  ],
  tuzaklar: [
    `Ligandlar alfabetik sıralanırken di-, tetra- gibi ön ekler hesaba katılmaz: tetraamminediklorokobalt(III).`,
    `Kompleks anyonda metal adı -at ekini alır: hekzasiyanoferrat, tetrakloroplatinat.`,
    `trans-[{CoCl2(en)2}]^+ ayna düzlemi taşır, optikçe aktif değildir.`
  ],
  kartlar: [
    [`{K3[Fe(CN)6]}'nın adı?`, `Potasyum hekzasiyanoferrat(III)`],
    [`[{CoCl2(en)2}]^+ kaç stereoizomere sahiptir?`, `3 (trans + cis'in iki enantiomeri)`],
    [`MA_3B_3 sekizyüzlü kompleksin izomerleri?`, `fac ve mer`],
    [`[{Ni(CN)4}]^2- geometrisi ve manyetizması?`, `Kare düzlem, diyamanyetik (dsp^2)`],
    [`V(CO)_6 kaç elektronludur?`, `17`],
    [`Bağlanma izomerliği örneği?`, `[{Co(NH3)5(NO2)}]^2+ (nitro) ve [Co(NH_3)_5(ONO)]^{2+} (nitrito)`]
  ],
  ornekler: [
    { m: `[{Fe(CO)4}]^2-, [{Co(CO)4}]^- ve Ni(CO)_4 türlerini C–O gerilme frekansına göre sıralayınız.`,
      a: [`Üç tür de 18 elektronlu ve izoelektroniktir.`, `Negatif yük arttıkça metal daha elektronca zengin, π* orbitaline geri bağlanma artar.`, `C–O bağ derecesi düşer, ν(CO) küçülür.`],
      c: `Ni(CO)_4 > [{Co(CO)4}]^- > [{Fe(CO)4}]^2-` }
  ],
  sorular: [
    { id: `n-koord-01`, z: 1, m: `{K3[Fe(CN)6]} bileşiğinin IUPAC'a göre adı aşağıdakilerden hangisidir?`,
      s: [`Potasyum hekzasiyanodemir(III)`, `Potasyum hekzasiyanoferrat(II)`, `Potasyum hekzasiyanoferrat(III)`, `Tripotasyum siyanoferrat(VI)`, `Potasyum demir(III) siyanür`], d: 2,
      c: `Kompleks kısım anyondur ([{Fe(CN)6}]^3-), bu yüzden metal adı ferrat olur. 3 {K^+} ile yük −3; 6 {CN^-} için Fe'nin yükseltgenme basamağı +3'tür.` },
    { id: `n-koord-02`, z: 2, m: `[{CoCl2(en)2}]^+ (en: etilendiamin) iyonunun toplam stereoizomer sayısı kaçtır?`,
      s: [`2`, `3`, `4`, `6`, `7`], d: 1,
      c: `trans izomeri ayna düzlemine sahiptir (1 izomer). cis izomeri kiraldir ve iki enantiomer verir. Toplam 3 stereoizomer.` },
    { id: `n-koord-03`, z: 2, m: `Değerlik bağı kuramına göre,`, o: [`[{Ni(CN)4}]^2- iyonu kare düzlemdir ve diyamanyetiktir.`, `[{Co(NH3)6}]^3+ iyonu dış orbital (sp^3d^2) kompleksidir.`, `[{NiCl4}]^2- iyonu dörtyüzlüdür ve paramanyetiktir.`], k: `yargılarından hangileri doğrudur?`,
      s: [`Yalnız I`, `I ve II`, `I ve III`, `II ve III`, `I, II ve III`], d: 2,
      c: `{Ni^2+} d^8'dir. Güçlü alanlı {CN^-} ile elektronlar eşleşir, dsp^2 kare düzlem ve diyamanyetik kompleks oluşur (I). Zayıf alanlı {Cl^-} ile sp^3 dörtyüzlü, iki eşleşmemiş elektronlu kompleks oluşur (III). [{Co(NH3)6}]^3+ düşük spinli d^2sp^3 iç orbital kompleksidir (II yanlış).` },
    { id: `n-koord-04`, z: 2, m: `Aşağıdaki karbonil komplekslerinden hangisi 18 elektron kuralına uymaz?`,
      s: [`Ni(CO)_4`, `Fe(CO)_5`, `Cr(CO)_6`, `V(CO)_6`, `Mo(CO)_6`], d: 3,
      c: `Ni (10 e^−) + 4 * 2 = 18; Fe (8) + 5 * 2 = 18; Cr ve Mo (6) + 6 * 2 = 18. V (5) + 6 * 2 = 17; V(CO)_6 17 elektronlu, paramanyetiktir ve kolayca [V(CO)_6]^− anyonuna indirgenir.` },
    { id: `n-koord-05`, z: 3, m: `Aşağıdaki türlerin hangisinde C–O gerilme titreşim frekansı en düşüktür?`,
      s: [`CO (serbest)`, `[{Fe(CO)4}]^2-`, `[Mn(CO)_6]^+`, `Ni(CO)_4`, `[{Co(CO)4}]^-`], d: 1,
      c: `Metal üzerindeki elektron yoğunluğu arttıkça CO'nun π* orbitaline geri bağlanma artar, C–O bağ derecesi ve frekansı düşer. En negatif yüklü [{Fe(CO)4}]^2- en düşük ν(CO) değerine sahiptir; serbest CO en yükseğe.` },
    { id: `n-koord-06`, z: 1, m: `[{Co(NH3)5(NO2)}]Cl_2 ile [Co(NH_3)_5(ONO)]Cl_2 bileşikleri arasındaki izomerlik türü aşağıdakilerden hangisidir?`,
      s: [`İyonlaşma izomerliği`, `Hidrat izomerliği`, `Koordinasyon izomerliği`, `Optik izomerlik`, `Bağlanma izomerliği`], d: 4,
      c: `Nitrit ligandı metale N atomuyla (nitro) veya O atomuyla (nitrito) bağlanabilir. Aynı ligandın farklı atomla bağlanması bağlanma izomerliğidir.` }
  ]
});

HZ.konuTanim({
  id: 'n-kat', alan: 'anorganik', ad: 'Kristal alan kuramı, manyetizma ve renk',
  giris: `d orbitallerinin yarılması, kristal alan kararlılık enerjisi, yüksek-düşük spin, spektrokimyasal seri, manyetik moment, renk ve Jahn–Teller etkisi.`,
  ozet: [
    { b: `Yarılma`, m: [
      `Sekizyüzlü alan: t_{2g} (d_{xy}, d_{xz}, d_{yz}) −0,4Δ_o; e_g (d_{z^2}, d_{x^2−y^2}) +0,6Δ_o.`,
      `Dörtyüzlü alan: e altta, t_2 üstte; Δ_t ≈ [[4|9]]Δ_o, bu yüzden dörtyüzlü kompleksler hemen hep yüksek spinlidir. Kare düzlemde d_{x^2−y^2} en yüksektedir.`,
      `KAKE = (−0,4 n_{t2g} + 0,6 n_{eg}) Δ_o (+ eşleşme enerjisi P farkı).`
    ] },
    { b: `Yüksek ve düşük spin`, m: [
      `Δ_o > P ise elektronlar t_{2g}'de eşleşir (düşük spin); Δ_o < P ise e_g'ye çıkar (yüksek spin). Fark yalnız d^4–d^7'de görülür.`,
      `Spektrokimyasal seri: {I^-} < {Br^-} < {S^2-} < {SCN^-} < {Cl^-} < {F^-} < {OH^-} < {C2O4^2-} < {H2O} < {NCS^-} < {NH3} < en < bipy < phen < {NO2^-} < {CN^-} < CO.`,
      `Δ_o metalin yükseltgenme basamağıyla ve periyotla (3d < 4d < 5d) artar; 4d ve 5d kompleksleri genellikle düşük spinlidir.`
    ] },
    { b: `Manyetizma, renk, Jahn–Teller`, m: [
      `Spin-only manyetik moment μ = √(n(n + 2)) BM: n = 1, 2, 3, 4, 5 için 1,73; 2,83; 3,87; 4,90; 5,92.`,
      `Kompleks, soğurduğu ışığın tamamlayıcı rengini gösterir; Δ_o = [[hc N_A|λ]] (mol başına). d^0 ve d^{10} türleri ({Zn^2+}, {Sc^3+}) genellikle renksizdir.`,
      `Jahn–Teller: dejenere orbitallerde eşit olmayan dolum (d^9 {Cu^2+}, yüksek spin d^4, düşük spin d^7) sekizyüzlü yapıyı bozar (genellikle z ekseninde uzama).`
    ] }
  ],
  formuller: [
    [`KAKE`, `(−0,4 n_{t_{2g}} + 0,6 n_{e_g}) Δ_o`],
    [`Manyetik moment`, `μ = √(n(n + 2)) BM`],
    [`Yarılma enerjisi`, `Δ_o = [[hc N_A|λ]]`],
    [`Dörtyüzlü`, `Δ_t ≈ [[4|9]] Δ_o`]
  ],
  tuzaklar: [
    `d^3 ve d^8 sekizyüzlü kompleksler için yüksek/düşük spin ayrımı yoktur.`,
    `Ligand alanı güçlendikçe soğurulan ışığın enerjisi artar, dalga boyu kısalır.`,
    `[{Fe(CN)6}]^4- düşük spinli d^6'dır (t_{2g}^6), diyamanyetiktir; Jahn–Teller göstermez.`
  ],
  kartlar: [
    [`Spin-only μ, 4 eşleşmemiş elektron?`, `4,90 BM`],
    [`d^6 düşük spinin KAKE'si?`, `−2,4 Δ_o (eşleşme hariç)`],
    [`Spektrokimyasal seride en güçlü iki ligand?`, `{CN^-} ve CO`],
    [`Jahn–Teller beklenen iyon örneği?`, `{Cu^2+} (d^9)`],
    [`Δ_t ile Δ_o ilişkisi?`, `Δ_t ≈ 4/9 Δ_o`],
    [`[{Zn(H2O)6}]^2+ neden renksiz?`, `d^{10}; d–d geçişi yok`]
  ],
  ornekler: [
    { m: `[{Fe(H2O)6}]^2+ ve [{Fe(CN)6}]^4- komplekslerinin spin durumlarını, manyetik momentlerini ve KAKE değerlerini karşılaştırınız.`,
      a: [`{Fe^2+} d^6. {H2O} zayıf alan: t_{2g}^4 e_g^2, 4 eşleşmemiş elektron; μ = √24 = 4,90 BM; KAKE = −0,4 * 4 + 0,6 * 2 = −0,4 Δ_o.`, `{CN^-} güçlü alan: t_{2g}^6, 0 eşleşmemiş elektron; diyamanyetik; KAKE = −2,4 Δ_o (+2P).`],
      c: `Su kompleksi yüksek spin (4,90 BM), siyano kompleksi düşük spin (0 BM).` }
  ],
  sorular: [
    { id: `n-kat-01`, z: 1, m: `Yüksek spinli [{Fe(H2O)6}]^2+ kompleksinin spin-only manyetik momenti yaklaşık kaç BM'dir? (Fe: Z = 26)`,
      s: [`0`, `2,83`, `3,87`, `4,90`, `5,92`], d: 3,
      c: `{Fe^2+} d^6; yüksek spinde t_{2g}^4 e_g^2 dizilimiyle 4 eşleşmemiş elektron vardır. μ = √(4 * 6) = √24 = 4,90 BM.` },
    { id: `n-kat-02`, z: 2, m: `[{Co(NH3)6}]^3+ kompleksi düşük spinlidir.<br>Kompleksin kristal alan kararlılık enerjisi (eşleşme enerjisi ihmal edilerek) kaç Δ_o'dur?`,
      s: [`−2,4`, `−2,0`, `−1,6`, `−1,2`, `−0,4`], d: 0,
      c: `{Co^3+} d^6. Düşük spinde t_{2g}^6 e_g^0: KAKE = 6 * (−0,4) = −2,4 Δ_o.` },
    { id: `n-kat-03`, z: 2, m: `Aşağıdaki komplekslerden hangisi düşük spinlidir?`,
      s: [`[{Fe(CN)6}]^3-`, `[{CoF6}]^3-`, `[{Fe(H2O)6}]^3+`, `[{MnCl4}]^2-`, `[{Cr(H2O)6}]^2+`], d: 0,
      c: `{CN^-} spektrokimyasal serinin en güçlü ligandlarındandır; {Fe^3+} (d^5) ile t_{2g}^5 düşük spinli kompleks oluşturur. {F^-}, {H2O} ve dörtyüzlü [{MnCl4}]^2- yüksek spinlidir.` },
    { id: `n-kat-04`, z: 2, m: `Aşağıdaki sekizyüzlü komplekslerin hangisinde belirgin bir Jahn–Teller bozunması beklenir?`,
      s: [`[{Cr(H2O)6}]^3+`, `[{Zn(H2O)6}]^2+`, `[{Fe(CN)6}]^4-`, `[{Cu(H2O)6}]^2+`, `[{Mn(H2O)6}]^2+`], d: 3,
      c: `{Cu^2+} d^9: t_{2g}^6 e_g^3; e_g orbitallerinden biri tek, diğeri çift elektronludur. Bu dejenere olmayan dolum Jahn–Teller bozunmasına (eksen boyunca uzama) yol açar. Diğer dizilimler (d^3, d^{10}, düşük spin d^6, yüksek spin d^5) simetriktir.` },
    { id: `n-kat-05`, z: 3, m: `[{Ti(H2O)6}]^3+ iyonu 500 nm dalga boyundaki ışığı en fazla soğuruyor.<br>Bu kompleksin kristal alan yarılma enerjisi (Δ_o) yaklaşık kaç kJ/mol'dür? (h = 6,63 * 10^{-34} J * s; c = 3,00 * 10^8 m/s; N_A = 6,02 * 10^{23})`,
      s: [`120`, `239`, `299`, `359`, `478`], d: 1,
      c: `{Ti^3+} d^1 olduğundan soğurma doğrudan t_{2g} -> e_g geçişidir. Δ_o = [[hcN_A|λ]] = [[6,63 * 10^{-34} * 3,00 * 10^8 * 6,02 * 10^{23}|5,00 * 10^{-7}]] = 2,39 * 10^5 J/mol = 239 kJ/mol.` },
    { id: `n-kat-06`, z: 2, m: `Koordinasyon bileşiklerinin rengiyle ilgili,`, o: [`[{Zn(H2O)6}]^2+ iyonu renksizdir.`, `Ligandın alan kuvveti arttıkça kompleksin soğurduğu ışığın dalga boyu kısalır.`, `Aynı metal ve ligand için dörtyüzlü kompleksin yarılma enerjisi sekizyüzlününkinden büyüktür.`], k: `yargılarından hangileri doğrudur?`,
      s: [`Yalnız I`, `I ve II`, `I ve III`, `II ve III`, `I, II ve III`], d: 1,
      c: `I doğru: {Zn^2+} d^{10}, d–d geçişi yoktur. II doğru: Δ büyüdükçe soğurulan fotonun enerjisi artar, dalga boyu kısalır. III yanlış: Δ_t ≈ [[4|9]]Δ_o.` }
  ]
});

HZ.konuTanim({
  id: 'n-redoks', alan: 'anorganik', ad: 'Redoks tepkimeleri, denkleştirme ve Latimer diyagramları',
  giris: `Yükseltgenme basamakları, asidik ve bazik ortamda yarı tepkime yöntemi, disproporsiyon ve Latimer diyagramlarıyla potansiyel hesabı.`,
  ozet: [
    { b: `Yükseltgenme basamağı`, m: [
      `Elementlerde 0; bileşiklerde F her zaman −1, O genellikle −2 (peroksitte −1, {OF2}'de +2), H ametallerle +1, metal hidrürlerinde −1.`,
      `Ortalama yükseltgenme basamağı kesirli çıkabilir: {Fe3O4}'te +8/3, {Na2S4O6}'da S için +2,5.`
    ] },
    { b: `Denkleştirme (yarı tepkime yöntemi)`, m: [
      `Asidik ortam: O'ları {H2O} ile, H'leri {H^+} ile, yükleri elektronla denkleştir; elektronları eşitleyip topla.`,
      `Bazik ortam: önce asidik ortamdaki gibi denkleştir, sonra her {H^+} için iki tarafa {OH^-} ekleyip {H^+} + {OH^-} → {H2O} sadeleştir.`
    ] },
    { b: `Latimer diyagramları ve disproporsiyon`, m: [
      `Komşu olmayan iki tür arasındaki potansiyel elektron sayısıyla ağırlıklandırılır: E° = [[n_1E_1° + n_2E_2°|n_1 + n_2]].`,
      `Bir türün sağındaki potansiyel solundakinden büyükse tür disproporsiyona uğrar (örneğin {Cu^+} -> {Cu^2+} + Cu, çünkü 0,52 V > 0,15 V).`,
      `Disproporsiyon örneği: {Cl2} + 2{OH^-} -> {Cl^-} + {ClO^-} + {H2O}; {H2O2} -> {H2O} + ½{O2}.`
    ] }
  ],
  formuller: [
    [`Latimer (komşu olmayan)`, `E°_{13} = [[n_1E_1° + n_2E_2°|n_1 + n_2]]`, `potansiyeller değil ΔG° değerleri toplanır`]
  ],
  tuzaklar: [
    `Latimer diyagramında potansiyeller doğrudan toplanmaz; n * E (yani ΔG°) toplanır.`,
    `Bazik ortamda denkleştirilmiş tepkimede {H^+} bulunmaz.`,
    `{Na2S2O8}'de S'nin yükseltgenme basamağı +6'dır; peroksit köprüsündeki O'lar −1'dir.`
  ],
  kartlar: [
    [`Bazik ortamda denkleştirmenin son adımı?`, `Her {H^+} için iki tarafa {OH^-} ekle, {H2O} oluştur, sadeleştir.`],
    [`Disproporsiyon nedir?`, `Aynı elementin hem yükseltgenip hem indirgendiği tepkime.`],
    [`{Cu^+} suda kararlı mıdır?`, `Hayır; E°(Cu^+/Cu) = 0,52 V > E°(Cu^{2+}/Cu^+) = 0,15 V, disproporsiyona uğrar.`],
    [`Tetratiyonatta S'nin ortalama basamağı?`, `+2,5`],
    [`Latimer'de iki basamağı birleştirme?`, `E = (n_1E_1 + n_2E_2)/(n_1 + n_2)`]
  ],
  ornekler: [
    { m: `Bazik ortamda {Cr(OH)3} + {ClO3^-} -> {CrO4^2-} + {Cl^-} tepkimesini denkleştiriniz.`,
      a: [`Yükseltgenme: {Cr(OH)3} + 5{OH^-} -> {CrO4^2-} + 4{H2O} + 3e^−.`, `İndirgenme: {ClO3^-} + 3{H2O} + 6e^− -> {Cl^-} + 6{OH^-}.`, `Yükseltgenmeyi 2 ile çarpıp topla ve sadeleştir.`],
      c: `2{Cr(OH)3} + {ClO3^-} + 4{OH^-} -> 2{CrO4^2-} + {Cl^-} + 5{H2O}` }
  ],
  sorular: [
    { id: `n-redoks-01`, z: 1, m: `Asidik ortamda gerçekleşen<br>{MnO4^-} + {Fe^2+} + {H^+} -> {Mn^2+} + {Fe^3+} + {H2O}<br>tepkimesi en küçük tam sayılarla denkleştirildiğinde {H^+}'nın katsayısı kaç olur?`,
      s: [`1`, `4`, `5`, `8`, `10`], d: 3,
      c: `{MnO4^-} + 8{H^+} + 5e^− -> {Mn^2+} + 4{H2O}; 5{Fe^2+} -> 5{Fe^3+} + 5e^−. Toplam: {MnO4^-} + 5{Fe^2+} + 8{H^+} -> {Mn^2+} + 5{Fe^3+} + 4{H2O}.` },
    { id: `n-redoks-02`, z: 2, m: `Bazik ortamda gerçekleşen<br>{Cr(OH)3} + {ClO3^-} -> {CrO4^2-} + {Cl^-}<br>tepkimesi en küçük tam sayılarla denkleştirildiğinde {OH^-}'ın katsayısı ve tepkimedeki yeri aşağıdakilerin hangisinde doğru verilmiştir?`,
      s: [`2 ; girenler`, `4 ; ürünler`, `4 ; girenler`, `5 ; ürünler`, `10 ; girenler`], d: 2,
      c: `2{Cr(OH)3} + 10{OH^-} -> 2{CrO4^2-} + 8{H2O} + 6e^−; {ClO3^-} + 3{H2O} + 6e^− -> {Cl^-} + 6{OH^-}. Toplayıp sadeleştirince 2{Cr(OH)3} + {ClO3^-} + 4{OH^-} -> 2{CrO4^2-} + {Cl^-} + 5{H2O}.` },
    { id: `n-redoks-03`, z: 3, m: `Bakır için Latimer diyagramı: {Cu^2+} —(0,15 V)→ {Cu^+} —(0,52 V)→ Cu<br>Buna göre E°({Cu^2+}/Cu) değeri ve {Cu^+} iyonunun sulu çözeltideki davranışı aşağıdakilerin hangisinde doğru verilmiştir?`,
      s: [`0,67 V ; kararlıdır`, `0,34 V ; disproporsiyona uğrar`, `0,34 V ; kararlıdır`, `0,37 V ; disproporsiyona uğrar`, `0,67 V ; disproporsiyona uğrar`], d: 1,
      c: `E° = [[1 * 0,15 + 1 * 0,52|2]] = 0,335 ≈ 0,34 V. {Cu^+}'nın sağındaki potansiyel (0,52 V) solundakinden (0,15 V) büyük olduğundan 2{Cu^+} -> {Cu^2+} + Cu kendiliğindendir.` },
    { id: `n-redoks-04`, z: 1, m: `Aşağıdaki türlerin hangisinde kükürdün ortalama yükseltgenme basamağı +2,5'tir?`,
      s: [`{Na2S2O3}`, `{Na2SO3}`, `{Na2S2O8}`, `{H2S}`, `{Na2S4O6}`], d: 4,
      c: `{Na2S4O6}: 2(+1) + 4x + 6(−2) = 0 → x = +2,5. {Na2S2O3}'te +2, {Na2SO3}'te +4, {Na2S2O8}'de +6 (peroksit köprüsü), {H2S}'de −2.` },
    { id: `n-redoks-05`, z: 1, m: `Aşağıdaki tepkimelerden hangisi bir disproporsiyon tepkimesidir?`,
      s: [`Zn + {Cu^2+} -> {Zn^2+} + Cu`, `{Cl2} + 2NaOH -> NaCl + NaClO + {H2O}`, `2{H2} + {O2} -> 2{H2O}`, `NaCl + {AgNO3} -> AgCl + {NaNO3}`, `{CH4} + 2{O2} -> {CO2} + 2{H2O}`], d: 1,
      c: `{Cl2}'deki klorun (0) bir kısmı {Cl^-}'ye (−1) indirgenir, bir kısmı {ClO^-}'ye (+1) yükseltgenir. Aynı elementin hem yükseltgenip hem indirgendiği tepkime disproporsiyondur.` }
  ]
});

HZ.konuTanim({
  id: 'n-grup', alan: 'anorganik', ad: 'Element grupları kimyası',
  giris: `s-blok metalleri, bor ve alüminyum, karbon ailesi ve allotroplar, azot-fosfor, kalkojenler, halojenler ve soy gaz bileşikleri.`,
  ozet: [
    { b: `s-blok`, m: [
      `Alkali metaller suyla {H2} vererek tepkimeye girer; alev renkleri Li kırmızı, Na sarı, K mor.`,
      `Oksijenle yanma ürünleri: Li → {Li2O} (oksit), Na → {Na2O2} (peroksit), K, Rb, Cs → {KO2} (süperoksit).`,
      `Be amfoterdir ve kovalent bileşikler oluşturur; Li–Mg ve Be–Al arasında çapraz ilişki vardır.`
    ] },
    { b: `p-blok`, m: [
      `Bor elektron eksiğidir: {B2H6}'da köprü B–H–B bağları üç merkezli iki elektronlu bağdır. {AlCl3} gaz fazında {Al2Cl6} dimeri oluşturur.`,
      `Karbon allotropları: elmas (sp^3, yalıtkan), grafit (sp^2, katmanlar boyunca iletken), fullerenler, grafen.`,
      `Etkisiz çift etkisi: ağır p-blok elementlerinde ns^2 elektronları bağa zor katılır; Tl^+, {Pb^2+}, {Bi^3+} kararlı, {Pb^4+} güçlü yükseltgen.`,
      `{N2} üçlü bağı nedeniyle tepkimesizdir. Beyaz fosfor ({P4}) çok etkin, kırmızı fosfor polimerik ve daha kararlıdır.`
    ] },
    { b: `Halojenler ve soy gazlar`, m: [
      `Yükseltgen gücü {F2} > {Cl2} > {Br2} > {I2}; kaynama noktası tersine artar. HF hidrojen bağı nedeniyle zayıf asittir.`,
      `İnterhalojenler: ClF, {ClF3}, {BrF5}, {IF7}. Oksoasitler: HClO, {HClO2}, {HClO3}, {HClO4}.`,
      `Xe bileşikleri: {XeF2} (doğrusal), {XeF4} (kare düzlem), {XeF6}, {XeO3} (üçgen piramit).`
    ] }
  ],
  tuzaklar: [
    `Na yanınca oksit değil peroksit ({Na2O2}) oluşturur.`,
    `HF'nin zayıf asit olması, F'nin elektronegatifliğinin düşük olduğu anlamına gelmez; güçlü H–F bağı ve hidrojen bağı nedeniyledir.`,
    `Grafit iletken, elmas yalıtkandır; ikisi de saf karbondur.`
  ],
  kartlar: [
    [`K oksijenle yanınca?`, `{KO2} (süperoksit)`],
    [`Diboranda köprü bağı?`, `Üç merkezli iki elektronlu B–H–B bağı`],
    [`Etkisiz çift etkisinin örneği?`, `Pb'nin +2, Tl'nin +1 basamağının kararlı olması`],
    [`Grafitte C hibritleşmesi?`, `sp^2`],
    [`{XeF4} şekli?`, `Kare düzlem`],
    [`Halojenlerde kaynama noktası eğilimi?`, `{F2} < {Cl2} < {Br2} < {I2}`]
  ],
  ornekler: [
    { m: `{Na2O2}'nin suyla tepkimesini yazınız ve ürünün özelliğini belirtiniz.`,
      a: [`{Na2O2} + 2{H2O} -> 2NaOH + {H2O2}`, `{H2O2} kararsızdır, ısıyla {H2O} ve {O2}'ye ayrışır; bu yüzden peroksitler oksijen kaynağı olarak kullanılır.`],
      c: `NaOH ve {H2O2} (sonra {O2})` }
  ],
  sorular: [
    { id: `n-grup-01`, z: 1, m: `Li, Na ve K metallerinin fazla oksijende yanmasıyla oluşan başlıca ürünler sırasıyla aşağıdakilerin hangisinde doğru verilmiştir?`,
      s: [`{Li2O} ; {Na2O2} ; {KO2}`, `{Li2O} ; {Na2O} ; {K2O}`, `{Li2O2} ; {Na2O2} ; {K2O2}`, `{LiO2} ; {NaO2} ; {KO2}`, `{Li2O} ; {NaO2} ; {K2O2}`], d: 0,
      c: `Küçük {Li^+} küçük {O^2-} ile, {Na^+} peroksit ({O2^2-}) ile, büyük {K^+} süperoksit ({O2^-}) ile en kararlı örgüyü oluşturur.` },
    { id: `n-grup-02`, z: 2, m: `Grup 14'te kurşunun +2, karbonun ise +4 yükseltgenme basamağında daha kararlı olmasının temel nedeni aşağıdakilerden hangisidir?`,
      s: [`Lantanit büzülmesi`, `Kurşunun elektronegatifliğinin karbondan büyük olması`, `Kurşunun d orbitali bulundurmaması`, `Jahn–Teller etkisi`, `Etkisiz (inert) çift etkisi`], d: 4,
      c: `Ağır p-blok elementlerinde 6s^2 elektronları relativistik etkilerle çekirdeğe yakındır ve bağa zor katılır. Bu yüzden grup basamağının iki eksiği ({Pb^2+}, Tl^+, {Bi^3+}) daha kararlıdır.` },
    { id: `n-grup-03`, z: 2, m: `Diboran ({B2H6}) molekülündeki köprü B–H–B bağları için aşağıdakilerden hangisi doğrudur?`,
      s: [`İyonik bağdır.`, `π bağıdır.`, `Üç merkezli iki elektronlu bağdır.`, `Hidrojen bağıdır.`, `İki merkezli iki elektronlu bağdır.`], d: 2,
      c: `Bor elektron eksiğidir; köprüdeki her H, iki B atomuyla yalnız bir elektron çiftini paylaşır. Bu üç merkezli iki elektronlu (muz) bağdır.` },
    { id: `n-grup-04`, z: 1, m: `Halojenlerle ilgili,`, o: [`HF'nin sulu çözeltisi, HCl gibi kuvvetli asittir.`, `Yükseltgen güçleri {F2} > {Cl2} > {Br2} > {I2} şeklindedir.`, `Normal kaynama noktaları {F2}'den {I2}'ye doğru azalır.`], k: `yargılarından hangileri doğrudur?`,
      s: [`Yalnız I`, `Yalnız II`, `Yalnız III`, `I ve III`, `II ve III`], d: 1,
      c: `I yanlış: güçlü H–F bağı ve hidrojen bağı nedeniyle HF zayıf asittir. II doğrudur. III yanlış: elektron sayısı ve London kuvvetleri arttığından kaynama noktası {F2}'den {I2}'ye doğru artar.` },
    { id: `n-grup-05`, z: 1, m: `Grafitteki karbon atomlarının hibritleşmesi ve grafitin katmanlarına paralel elektrik iletkenliği aşağıdakilerin hangisinde doğru verilmiştir?`,
      s: [`sp^3 ; yalıtkan`, `sp ; iletken`, `sp^2 ; yalıtkan`, `sp^2 ; iletken`, `sp^3 ; iletken`], d: 3,
      c: `Grafitte her C üç C'ye bağlıdır (sp^2); kalan p elektronları katman boyunca delokalize π sistemi oluşturur ve iletkenlik sağlar. Elmas sp^3 ve yalıtkandır.` }
  ]
});

HZ.konuTanim({
  id: 'n-nukleer', alan: 'anorganik', ad: 'Çekirdek kimyası',
  giris: `Bozunma türleri, kararlılık kuşağı, birinci dereceden bozunma kinetiği, radyoaktif tarihlendirme ve bağlanma enerjisi.`,
  ozet: [
    { b: `Bozunma türleri`, m: [
      `α: ^4_2He yayılır; A 4, Z 2 azalır. β^−: nötron protona dönüşür; Z 1 artar, A değişmez. β^+ ve elektron yakalama: Z 1 azalır. γ: enerji yayımı.`,
      `Nötron/proton oranı kararlılık kuşağının üstündeyse β^−, altındaysa β^+ veya elektron yakalama; Z > 83 çekirdekler genellikle α bozunması yapar.`,
      `Giricilik: α < β < γ; iyonlaştırma gücü tersine.`
    ] },
    { b: `Kinetik`, m: [
      `Radyoaktif bozunma birinci derecedendir ve sıcaklık, basınç, kimyasal hâlden bağımsızdır: N = N_0 e^{−kt}, t_{½} = [[0,693|k]].`,
      `n yarı ömür sonra kalan kesir ([[1|2]])^n. Aktivite A = kN (Bq; 1 Ci = 3,7 * 10^{10} Bq).`,
      `^{14}C ile tarihlendirmede t_{½} = 5730 yıl.`
    ] },
    { b: `Bağlanma enerjisi`, m: [
      `Kütle kusuru Δm, bağlanma enerjisine dönüşür: E = Δm c^2; 1 u = 931,5 MeV.`,
      `Nükleon başına bağlanma enerjisi ^{56}Fe civarında en büyüktür; ağır çekirdekler fisyonla, hafifler füzyonla enerji verir.`
    ] }
  ],
  formuller: [
    [`Bozunma`, `N = N_0 e^{−kt}`],
    [`Yarı ömür`, `t_{½} = [[0,693|k]]`],
    [`Kütle-enerji`, `1 u = 931,5 MeV`]
  ],
  tuzaklar: [
    `α ve β sayısını bulurken önce kütle numarası farkından α sayısını, sonra atom numarası dengesinden β sayısını bul.`,
    `Radyoaktif bozunma hızı sıcaklıkla değişmez.`,
    `β^− bozunmasında kütle numarası değişmez.`
  ],
  kartlar: [
    [`^{238}U → ^{206}Pb serisinde α ve β^− sayısı?`, `8 α, 6 β^−`],
    [`Nükleon başına bağlanma enerjisi en büyük çekirdek?`, `^{56}Fe civarı`],
    [`^{14}C yarı ömrü?`, `5730 yıl`],
    [`n/p oranı yüksek çekirdek hangi bozunmayı yapar?`, `β^−`],
    [`1 u kaç MeV'e eşittir?`, `931,5 MeV`]
  ],
  ornekler: [
    { m: `Bir arkeolojik ahşap örneğinin ^{14}C aktivitesi canlı ağacınkinin %25'idir. Örneğin yaşı nedir?`,
      a: [`Kalan kesir [[1|4]] = ([[1|2]])^2 → 2 yarı ömür.`, `2 * 5730 = 11 460 yıl.`],
      c: `Yaklaşık 11 460 yıl` }
  ],
  sorular: [
    { id: `n-nukleer-01`, z: 2, m: `^{238}_{92}U çekirdeği bir dizi α ve β^− bozunmasıyla kararlı ^{206}_{82}Pb çekirdeğine dönüşüyor.<br>Bu süreçte yayılan α ve β^− taneciklerinin sayısı sırasıyla kaçtır?`,
      s: [`6 ; 8`, `8 ; 8`, `10 ; 2`, `7 ; 4`, `8 ; 6`], d: 4,
      c: `Kütle numarası 238 − 206 = 32 azalmıştır; yalnız α değiştirir: 32/4 = 8 α. 8 α ile Z 92 − 16 = 76'ya iner; 82'ye çıkması için 6 β^− gerekir.` },
    { id: `n-nukleer-02`, z: 1, m: `Yarı ömrü 6 gün olan bir radyoizotopun 80 g'lık örneğinden 24 gün sonra kaç gram bozunmadan kalır?`,
      s: [`0,3`, `0,6`, `1,3`, `2,5`, `5`], d: 4,
      c: `24 gün = 4 yarı ömür. Kalan = 80 * ([[1|2]])^4 = 5 g.` },
    { id: `n-nukleer-03`, z: 1, m: `Bir mumyalanmış bitki örneğinin ^{14}C aktivitesi günümüzdeki canlı bitkilerin aktivitesinin %25'idir.<br>Örneğin yaşı yaklaşık kaç yıldır? (^{14}C için t_{½} = 5730 yıl)`,
      s: [`2865`, `5730`, `11460`, `17190`, `22920`], d: 2,
      c: `%25 = [[1|4]] = ([[1|2]])^2: iki yarı ömür geçmiştir; 2 * 5730 = 11 460 yıl.` },
    { id: `n-nukleer-04`, z: 3, m: `^4_2He çekirdeğinin nükleon başına bağlanma enerjisi yaklaşık kaç MeV'tir?<br>(Atom kütleleri: ^1H 1,007825 u; n 1,008665 u; ^4He 4,002603 u; 1 u = 931,5 MeV)`,
      s: [`1,1`, `3,5`, `7,1`, `14,1`, `28,3`], d: 2,
      c: `Kütle kusuru: 2 * 1,007825 + 2 * 1,008665 − 4,002603 = 0,030377 u. Bağlanma enerjisi 0,030377 * 931,5 = 28,3 MeV; nükleon başına [[28,3|4]] = 7,1 MeV.` },
    { id: `n-nukleer-05`, z: 2, m: `Radyoaktiflikle ilgili,`, o: [`α ışınlarının giricilik gücü, β ve γ ışınlarınınkinden düşüktür.`, `Bir β^− bozunmasında çekirdeğin kütle numarası değişmez.`, `Bir radyoizotopun yarı ömrü sıcaklık ve basınçtan bağımsızdır.`], k: `yargılarından hangileri doğrudur?`,
      s: [`Yalnız I`, `Yalnız II`, `Yalnız III`, `I ve II`, `I, II ve III`], d: 4,
      c: `Üçü de doğrudur. α taneciği en az giricidir; β^− bozunmasında nötron protona dönüşür, kütle numarası değişmez; çekirdek bozunması sıcaklık ve basınçtan etkilenmez.` }
  ]
});
