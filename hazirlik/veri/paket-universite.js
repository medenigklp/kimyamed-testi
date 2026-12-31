/* Hazırlık Merkezi · Üniversite Kimyası paketi
   ÖABT konu dosyaları lisans düzeyindedir; burada derslere dağıtılır. Yeni konular: veri/universite-konu.js. */
HZ.paketTanim({
  id: 'universite', ad: 'Üniversite Kimyası', kisa: 'Üniversite',
  ust: 'Vize · final · bütünleme',
  alt: 'Kimya, kimya mühendisliği, eczacılık ve tıp öğrencileri için 12 ders: madde madde özet, formüller, çözümlü örnekler, ders denemeleri, 60 dakikalık klasik sınav provaları ve iki dilli terim sözlüğü.',
  sinav: {
    tarihMetin: ['12 ders', 'Genel Kimya\'dan Biyokimya\'ya'],
    soru: 20, sure: 40, ceza: 0, cezaMetin: 'Yanlış', cezaAlt: 'doğruyu götürmez',
    kural: 'Yanlış cevaplar doğruları götürmez; her soruyu cevaplamaya çalış.'
  },
  terim: {
    denemeler: 'Ders denemeleri', deneme: 'Ders denemesi', baslat: 'Denemeyi başlat',
    denemeAciklama: 'Her ders için 20 soruluk, 40 dakikalık bir deneme. Bitirince konu konu doğru sayını ve çözümleri görürsün; zayıf konular Gelişim sekmesinde listelenir.',
    yazili: 'Klasik sınav', yazililar: 'Klasik sınavlar', sozluk: 'Terimler (TR–EN)'
  },
  dersDenemesi: { soru: 20, sure: 40 },
  gizle: ['plan'],
  sekmeler: [['yazili', 'Klasik sınavlar'], ['sozluk', 'Terimler (TR–EN)']],
  yaziliGiris: 'Vize ve final tarzında açık uçlu sorular: her provada 4 soru, 60 dakika, 100 puan. Kâğıda çöz; bitirince model çözüm ve puanlama ölçütüyle kendi kâğıdını puanla.',
  olgular: {
    baslik: 'Bu bölümde',
    liste: [['12', 'ders'], ['53', 'konu'], ['316', 'çözümlü soru + sınırsız hesap sorusu'], ['12', 'klasik sınav provası (4 soru, 60 dk)'], ['185', 'Türkçe–İngilizce terim']],
    not: 'Konular lisans düzeyindedir; ÖABT ve Kimya Olimpiyatı bölümleriyle aynı motoru ve ilerleme kaydını paylaşır.'
  },
  alanlar: [
    { id: 'genel1', ad: 'Genel Kimya I', konular: ['t-madde', 't-atom', 't-periyodik', 't-bag', 't-vsepr', 't-mol', 't-gaz'] },
    { id: 'genel2', ad: 'Genel Kimya II', konular: ['t-mo', 't-etkilesim', 't-cozelti', 'a-asitbaz', 'f-kinetik'] },
    { id: 'analitik1', ad: 'Analitik Kimya I', konular: ['a-istatistik', 'a-tampon', 'a-titrasyon', 'a-ksp'] },
    { id: 'analitik2', ad: 'Analitik Kimya II', konular: ['a-cokturme', 'a-edta', 'a-redoks'] },
    { id: 'enstrumantal', ad: 'Enstrümantal Analiz', konular: ['a-enstrumantal', 'u-kromatografi', 'u-elektroanalitik', 'o-spektro'] },
    { id: 'anorganik1', ad: 'Anorganik Kimya I', konular: ['n-asitbaz', 'n-katihal', 'n-grup', 'n-nukleer'] },
    { id: 'anorganik2', ad: 'Anorganik Kimya II', konular: ['n-koord', 'n-kat', 'n-redoks'] },
    { id: 'organik1', ad: 'Organik Kimya I', konular: ['o-adlandirma', 'o-stereo', 'o-asitlik', 'o-alken', 'o-sne', 'o-alkol'] },
    { id: 'organik2', ad: 'Organik Kimya II', konular: ['o-aromatik', 'o-karbonil', 'u-amin', 'u-perisiklik'] },
    { id: 'fizikokimya1', ad: 'Fizikokimya I', konular: ['f-termo1', 'f-termo2', 'f-denge', 'f-cozelti'] },
    { id: 'fizikokimya2', ad: 'Fizikokimya II', konular: ['f-elektro', 'u-kuantum', 'u-molspektro'] },
    { id: 'biyokimya', ad: 'Biyokimya', konular: ['u-amino', 'u-enzim', 'u-karbonhidrat', 'u-lipit', 'u-nukleik', 'u-metabolizma'] }
  ],
  onkosul: {
    't-vsepr': ['t-bag'], 't-mo': ['t-atom', 't-bag'], 't-etkilesim': ['t-vsepr'], 't-gaz': ['t-mol'], 't-cozelti': ['t-mol'],
    'f-denge': ['f-termo1'], 'f-termo2': ['f-termo1'], 'f-elektro': ['f-denge'], 'f-kinetik': ['f-denge'],
    'a-tampon': ['a-asitbaz'], 'a-titrasyon': ['a-tampon'], 'a-ksp': ['f-denge'], 'a-cokturme': ['a-ksp'], 'a-edta': ['f-denge'], 'a-redoks': ['f-elektro'],
    'u-kromatografi': ['a-istatistik'], 'u-elektroanalitik': ['f-elektro'], 'a-enstrumantal': ['t-atom'],
    'n-koord': ['t-vsepr'], 'n-kat': ['n-koord'], 'n-redoks': ['f-elektro'], 'n-katihal': ['t-bag'],
    'o-stereo': ['o-adlandirma'], 'o-sne': ['o-stereo'], 'o-alkol': ['o-sne'], 'o-aromatik': ['o-alken'], 'o-karbonil': ['o-alkol'], 'u-amin': ['o-karbonil'], 'u-perisiklik': ['o-alken'], 'o-spektro': ['o-karbonil'],
    'u-kuantum': ['t-atom'], 'u-molspektro': ['u-kuantum'],
    'u-amino': ['a-asitbaz'], 'u-enzim': ['f-kinetik', 'u-amino'], 'u-karbonhidrat': ['o-stereo'], 'u-lipit': ['o-karbonil'], 'u-nukleik': ['t-etkilesim'], 'u-metabolizma': ['f-termo2', 'f-elektro']
  },
  sozluk: [
    ['mol', 'mole', 'Avogadro sayısı kadar tanecik'], ['molar kütle', 'molar mass'], ['sınırlayıcı bileşen', 'limiting reagent'], ['verim', 'yield'], ['en basit formül', 'empirical formula'], ['molekül formülü', 'molecular formula'],
    ['derişim', 'concentration'], ['molarite', 'molarity'], ['molalite', 'molality'], ['mol kesri', 'mole fraction'], ['seyreltme', 'dilution'], ['çözünürlük', 'solubility'],
    ['koligatif özellik', 'colligative property'], ['donma noktası alçalması', 'freezing-point depression'], ['kaynama noktası yükselmesi', 'boiling-point elevation'], ['ozmotik basınç', 'osmotic pressure'], ['buhar basıncı', 'vapor pressure'],
    ['ideal gaz', 'ideal gas'], ['kısmi basınç', 'partial pressure'], ['efüzyon', 'effusion'], ['ortalama karekök hız', 'root-mean-square speed'], ['sıkıştırılabilirlik çarpanı', 'compressibility factor'],
    ['kuantum sayısı', 'quantum number'], ['orbital', 'orbital'], ['elektron dizilimi', 'electron configuration'], ['etkin çekirdek yükü', 'effective nuclear charge'], ['iyonlaşma enerjisi', 'ionization energy'], ['elektron ilgisi', 'electron affinity'], ['elektronegatiflik', 'electronegativity'],
    ['formal yük', 'formal charge'], ['rezonans', 'resonance'], ['bağ derecesi', 'bond order'], ['hibritleşme', 'hybridization'], ['ortaklanmamış elektron çifti', 'lone pair'], ['molekül orbitali', 'molecular orbital'], ['karşı bağ orbitali', 'antibonding orbital'], ['paramanyetik', 'paramagnetic'], ['diyamanyetik', 'diamagnetic'],
    ['moleküller arası kuvvetler', 'intermolecular forces'], ['hidrojen bağı', 'hydrogen bond'], ['dipol–dipol etkileşimi', 'dipole–dipole interaction'], ['London kuvvetleri', 'London dispersion forces'],
    ['birim hücre', 'unit cell'], ['yüzey merkezli kübik', 'face-centered cubic (fcc)'], ['hacim merkezli kübik', 'body-centered cubic (bcc)'], ['örgü enerjisi', 'lattice energy'], ['koordinasyon sayısı', 'coordination number'],
    ['entalpi', 'enthalpy'], ['entropi', 'entropy'], ['Gibbs serbest enerjisi', 'Gibbs free energy'], ['iç enerji', 'internal energy'], ['iş', 'work'], ['ısı kapasitesi', 'heat capacity'], ['kalorimetre', 'calorimeter'], ['oluşum entalpisi', 'enthalpy of formation'], ['bağ enerjisi', 'bond enthalpy'], ['istemli', 'spontaneous'], ['tersinir süreç', 'reversible process'], ['adyabatik', 'adiabatic'], ['izotermal', 'isothermal'],
    ['denge sabiti', 'equilibrium constant'], ['tepkime oranı', 'reaction quotient'], ['Le Chatelier ilkesi', "Le Chatelier's principle"],
    ['asitlik sabiti', 'acid dissociation constant'], ['eşlenik baz', 'conjugate base'], ['tampon çözelti', 'buffer solution'], ['tampon kapasitesi', 'buffer capacity'], ['titrasyon', 'titration'], ['eşdeğerlik noktası', 'equivalence point'], ['dönüm noktası', 'end point'], ['indikatör', 'indicator'], ['birincil standart', 'primary standard'], ['geri titrasyon', 'back titration'],
    ['çözünürlük çarpımı', 'solubility product'], ['ortak iyon etkisi', 'common-ion effect'], ['çökelek', 'precipitate'], ['gravimetrik analiz', 'gravimetric analysis'], ['oluşum sabiti', 'formation constant'], ['ligand', 'ligand'], ['şelat', 'chelate'],
    ['yükseltgenme', 'oxidation'], ['indirgenme', 'reduction'], ['yükseltgen', 'oxidizing agent'], ['indirgen', 'reducing agent'], ['anot', 'anode'], ['katot', 'cathode'], ['tuz köprüsü', 'salt bridge'], ['standart indirgenme potansiyeli', 'standard reduction potential'], ['derişim pili', 'concentration cell'], ['elektroliz', 'electrolysis'], ['disproporsiyon', 'disproportionation'],
    ['hız yasası', 'rate law'], ['hız sabiti', 'rate constant'], ['tepkime mertebesi', 'reaction order'], ['yarılanma süresi', 'half-life'], ['aktivasyon enerjisi', 'activation energy'], ['katalizör', 'catalyst'], ['tepkime mekanizması', 'reaction mechanism'], ['hız belirleyen basamak', 'rate-determining step'], ['ara ürün', 'intermediate'], ['kararlı hâl yaklaşımı', 'steady-state approximation'],
    ['doğruluk', 'accuracy'], ['kesinlik', 'precision'], ['standart sapma', 'standard deviation'], ['sistematik hata', 'systematic error'], ['rastgele hata', 'random error'], ['güven aralığı', 'confidence interval'], ['kalibrasyon eğrisi', 'calibration curve'], ['tespit sınırı', 'limit of detection'],
    ['soğurma (absorbans)', 'absorbance'], ['geçirgenlik', 'transmittance'], ['molar soğurma katsayısı', 'molar absorptivity'], ['kromatografi', 'chromatography'], ['durgun faz', 'stationary phase'], ['hareketli faz', 'mobile phase'], ['alıkonma süresi', 'retention time'], ['ayrıştırma', 'resolution'], ['teorik tabaka', 'theoretical plate'], ['kütle spektrometrisi', 'mass spectrometry'], ['kimyasal kayma', 'chemical shift'], ['yarılma', 'splitting'],
    ['koordinasyon bileşiği', 'coordination compound'], ['kristal alan yarılması', 'crystal field splitting'], ['spektrokimyasal seri', 'spectrochemical series'], ['yüksek spin', 'high spin'], ['düşük spin', 'low spin'], ['yarı ömür', 'half-life (nuclear)'], ['bağlanma enerjisi', 'binding energy'],
    ['fonksiyonel grup', 'functional group'], ['izomer', 'isomer'], ['stereoizomer', 'stereoisomer'], ['enantiyomer', 'enantiomer'], ['diastereomer', 'diastereomer'], ['kiral merkez', 'stereocenter (chiral center)'], ['rasemik karışım', 'racemic mixture'], ['mezo bileşik', 'meso compound'], ['nükleofil', 'nucleophile'], ['elektrofil', 'electrophile'], ['ayrılan grup', 'leaving group'], ['karbokatyon', 'carbocation'], ['yer değiştirme', 'substitution'], ['ayrılma (eliminasyon)', 'elimination'], ['katılma', 'addition'], ['aromatiklik', 'aromaticity'], ['karbonil grubu', 'carbonyl group'], ['ester', 'ester'], ['amit', 'amide'], ['amin', 'amine'], ['aldol tepkimesi', 'aldol reaction'], ['Grignard ayıracı', 'Grignard reagent'], ['dien', 'diene'], ['dienofil', 'dienophile'],
    ['dalga fonksiyonu', 'wave function'], ['özdeğer', 'eigenvalue'], ['belirsizlik ilkesi', 'uncertainty principle'], ['kutu içinde parçacık', 'particle in a box'], ['harmonik osilatör', 'harmonic oscillator'], ['katı dönücü', 'rigid rotor'], ['seçim kuralı', 'selection rule'], ['titreşim kipi', 'vibrational mode'], ['floresans', 'fluorescence'], ['fosforesans', 'phosphorescence'],
    ['amino asit', 'amino acid'], ['izoelektrik nokta', 'isoelectric point'], ['peptit bağı', 'peptide bond'], ['birincil yapı', 'primary structure'], ['denatürasyon', 'denaturation'], ['enzim', 'enzyme'], ['substrat', 'substrate'], ['yarışmalı inhibisyon', 'competitive inhibition'], ['dönüşüm sayısı', 'turnover number'], ['monosakkarit', 'monosaccharide'], ['anomer', 'anomer'], ['glikozit bağı', 'glycosidic bond'], ['indirgen şeker', 'reducing sugar'], ['yağ asidi', 'fatty acid'], ['trigliserit', 'triglyceride'], ['sabunlaşma', 'saponification'], ['fosfolipit', 'phospholipid'], ['nükleotit', 'nucleotide'], ['çift sarmal', 'double helix'], ['baz eşleşmesi', 'base pairing'], ['glikoliz', 'glycolysis'], ['sitrik asit döngüsü', 'citric acid cycle'], ['oksidatif fosforilasyon', 'oxidative phosphorylation']
  ],
  dosyalar: ['veri/konu-temel.js', 'veri/konu-analitik.js', 'veri/konu-anorganik.js', 'veri/konu-organik.js', 'veri/konu-fizikokimya.js', 'veri/universite-konu.js', 'veri/universite-klasik.js', 'veri/universite-denemeler.js']
});
