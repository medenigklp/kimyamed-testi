/* Tıp ve TUS · Tıbbi Biyokimya — Hem ve bilirubin, nükleotidler, vitaminler ve eser elementler */
HZ.konuTanim({
  id: 'tus-hem', alan: 'ozel', ad: 'Hem sentezi, porfiriler, bilirubin ve demir',
  giris: `Hem sentezi ve düzenlenmesi, kurşun zehirlenmesi, porfiriler, bilirubin metabolizması ve sarılık tipleri, demir metabolizması.`,
  ozet: [
    { b: `Hem sentezi ve porfiriler`, m: [
      `Hem sentezi mitokondride başlar: glisin + süksinil-CoA → δ-ALA (ALA sentaz; hız belirleyici, B6 bağımlı, hemle baskılanır, CYP indükleyen ilaçlarla uyarılır). Sitozolde ALA dehidrataz porfobilinojeni (PBG) yapar; son basamakta ferrokelataz mitokondride {Fe^2+} ekler.`,
      `Kurşun ALA dehidrataz ve ferrokelatazı inhibe eder: ALA ve çinko protoporfirin artar; mikrositer anemi, bazofilik noktalanma, karın ağrısı, periferik nöropati.`,
      `Akut intermittan porfiri (PBG deaminaz, otozomal dominant): karın ağrısı, nöropsikiyatrik bulgular, bekleyince koyulaşan idrar; ışık duyarlılığı yoktur. İdrarda ALA ve PBG artar. Barbitürat, sülfonamid, alkol ve açlık tetikler; tedavi hemin ve glukozdur.`,
      `Porfiria kutanea tarda (üroporfirinojen dekarboksilaz) en sık porfiridir: güneş gören deride bül ve skar, çay renkli idrar; hepatit C, alkol ve demir yüküyle ilişkilidir. Eritropoetik protoporfiri (ferrokelataz) ağrılı ışık duyarlılığı yapar.`
    ] },
    { b: `Bilirubin ve sarılıklar`, m: [
      `Hem oksijenaz hemi biliverdine çevirir (CO ve {Fe^2+} açığa çıkar); biliverdin redüktaz bilirubini yapar. Konjuge olmamış bilirubin suda çözünmez, albümine bağlı taşınır; karaciğerde UGT1A1 glukuronik asitle konjuge eder.`,
      `Bağırsakta bakteriler bilirubini ürobilinojene çevirir; bir kısmı stercobilin olarak dışkıya rengini verir, bir kısmı emilip ürobilin olarak idrarla atılır.`,
      `Gilbert (UGT1A1 aktivitesi hafif azalmış): açlık ve stresle hafif indirekt hiperbilirubinemi, iyi huylu. Crigler–Najjar tip I (UGT yok): ağır indirekt hiperbilirubinemi ve kernikterus; tip II fenobarbitale yanıt verir.`,
      `Dubin–Johnson (MRP2 kanaliküler taşıyıcı): direkt hiperbilirubinemi, siyah karaciğer; Rotor benzerdir ama karaciğer siyah değildir. Hemolizde indirekt bilirubin ve idrar ürobilinojeni artar, bilirubinüri olmaz; tıkanma sarılığında direkt bilirubin, bilirubinüri ve akolik dışkı görülür.`
    ] },
    { b: `Demir metabolizması`, m: [
      `Demir duodenumda {Fe^2+} olarak (DMT1) emilir, ferroportinle kana verilir; hepsidin ferroportini yıktırarak emilimi ve makrofajdan salımı azaltır. Plazmada transferrin {Fe^3+} taşır, depo formu ferritindir.`,
      `Demir eksikliği: ferritin ↓, TDBK ↑, transferrin satürasyonu ↓. Kronik hastalık anemisi: hepsidin ↑, ferritin normal ya da ↑, TDBK ↓. Herediter hemokromatoz (HFE C282Y): ferritin ve transferrin satürasyonu ↑.`
    ] }
  ],
  formuller: [
    [`Transferrin satürasyonu`, `[[serum demiri|TDBK]] * 100`, `Demir eksikliğinde düşer, hemokromatozda artar.`]
  ],
  tuzaklar: [
    `Akut intermittan porfiride ışık duyarlılığı yoktur; deri bulguları PCT ve eritropoetik porfirilerde görülür.`,
    `Hemolitik sarılıkta idrarda bilirubin bulunmaz: konjuge olmamış bilirubin albümine bağlıdır ve böbrekten süzülmez.`,
    `Kronik hastalık anemisinde ferritin bir akut faz reaktanı olarak normal ya da yüksektir.`
  ],
  ornekler: [
    { m: `Sülfonamid başladıktan sonra şiddetli karın ağrısı, kabızlık, taşikardi ve konfüzyon gelişen 28 yaşındaki kadının idrarı bekleyince koyu kırmızı renge dönüyor; deride lezyon yok. Tanı ve tedavi nedir?`,
      a: [`İlaç ALA sentazı indükler; PBG deaminaz yarı aktif olduğu için ALA ve PBG birikir.`, `Porfirinojen öncülleri birikmediğinden ışık duyarlılığı olmaz; ALA ve PBG nörotoksiktir (karın ağrısı, nöropati, psikiyatrik bulgular).`, `Tedavi: tetikleyiciyi kesmek, hemin (ALA sentazı baskılar) ve glukoz.`],
      c: `Akut intermittan porfiri (PBG deaminaz)` }
  ],
  kartlar: [
    [`Hem sentezinin hız belirleyici enzimi ve koenzimi?`, `ALA sentaz; piridoksal fosfat (B6).`],
    [`Kurşunun inhibe ettiği iki enzim?`, `ALA dehidrataz ve ferrokelataz.`],
    [`Akut intermittan porfiride eksik enzim?`, `Porfobilinojen deaminaz.`],
    [`Gilbert sendromunda bozuk olan?`, `UGT1A1 aktivitesi (hafif azalma).`],
    [`Hem oksijenaz tepkimesinin ürünleri?`, `Biliverdin, CO ve {Fe^2+}.`],
    [`Hepsidinin hedefi?`, `Ferroportin.`]
  ],
  sorular: [
    { id: 'tus-hm-1', z: 3, m: `Sülfonamid başladıktan sonra şiddetli karın ağrısı, kabızlık, taşikardi ve konfüzyon gelişen genç kadının idrarı bekleyince koyu kırmızıya dönüyor; deride lezyon yok. En olası enzim eksikliği aşağıdakilerden hangisidir?`, s: [`Üroporfirinojen dekarboksilaz`, `Ferrokelataz`, `Porfobilinojen deaminaz`, `ALA dehidrataz`, `Üroporfirinojen III sentaz`], d: 2,
      c: `Akut intermittan porfiri: ilaçlar ALA sentazı indükler, PBG deaminaz yetersizliğinde ALA ve PBG birikir; ışık duyarlılığı olmaması deri porfirilerinden ayırır.` },
    { id: 'tus-hm-2', z: 2, m: `Eski bir binanın boyalarını kazıyan işçide mikrositer anemi, karın ağrısı ve eritrositlerde bazofilik noktalanma saptanıyor. Kurşunun inhibe ettiği enzimler aşağıdakilerin hangisinde birlikte verilmiştir?`, s: [`ALA sentaz ve ALA dehidrataz`, `ALA dehidrataz ve ferrokelataz`, `PBG deaminaz ve ferrokelataz`, `Üroporfirinojen dekarboksilaz ve ALA sentaz`, `Hem oksijenaz ve biliverdin redüktaz`], d: 1,
      c: `Kurşun sülfhidril gruplu ALA dehidrataz ile ferrokelatazı inhibe eder: ALA artar, demir protoporfirine eklenemez ve yerine çinko girer (çinko protoporfirin).` },
    { id: 'tus-hm-3', z: 2, m: `Hepatit C enfeksiyonu olan 50 yaşındaki erkeğin güneşe maruz kalan el sırtlarında büller, skarlar ve hipertrikoz var; idrarı çay renginde. En olası tanı aşağıdakilerden hangisidir?`, s: [`Akut intermittan porfiri`, `Kurşun zehirlenmesi`, `Eritropoetik protoporfiri`, `Gilbert sendromu`, `Porfiria kutanea tarda`], d: 4,
      c: `PCT'de üroporfirinojen dekarboksilaz aktivitesi düşer; ışığa duyarlı üroporfirinler deride birikir. Hepatit C, alkol, östrojen ve demir yükü tetikler; flebotomi yararlıdır.` },
    { id: 'tus-hm-4', z: 2, m: `Üç gündür oruç tutan 22 yaşındaki erkekte gözlerde hafif sararma fark ediliyor. Total bilirubin 3,1 mg/dL, direkt bilirubin 0,3 mg/dL; karaciğer enzimleri, hemogram ve retikülosit sayısı normal. En olası tanı aşağıdakilerden hangisidir?`, s: [`Gilbert sendromu`, `Dubin–Johnson sendromu`, `Crigler–Najjar tip I`, `Hemolitik anemi`, `Koledokolitiyazis`], d: 0,
      c: `Açlıkla ortaya çıkan, hemoliz ve karaciğer hasarı olmayan hafif indirekt hiperbilirubinemi Gilbert sendromunu düşündürür (UGT1A1 promotor polimorfizmi).` },
    { id: 'tus-hm-5', z: 3, m: `Koledok taşı nedeniyle tam tıkanma sarılığı gelişen hastada aşağıdakilerden hangisi beklenmez?`, s: [`Direkt bilirubin artışı`, `İdrarda bilirubin`, `Akolik dışkı`, `İdrarda ürobilinojen artışı`, `ALP ve GGT artışı`], d: 3,
      c: `Safra bağırsağa ulaşamayınca bakteriler ürobilinojen üretemez; idrar ürobilinojeni azalır ya da kaybolur. Suda çözünen konjuge bilirubin idrara geçer.` },
    { id: 'tus-hm-6', z: 2, m: `Menoraji öyküsü olan 35 yaşındaki kadında mikrositer anemi var. Aşağıdaki laboratuvar bulgularından hangisi demir eksikliği anemisini kronik hastalık anemisinden ayırır?`, s: [`Serum demirinin düşük olması`, `MCV'nin düşük olması`, `Total demir bağlama kapasitesinin yüksek olması`, `Hemoglobinin düşük olması`, `Retikülosit sayısının düşük olması`], d: 2,
      c: `İki tabloda da serum demiri düşebilir. Demir eksikliğinde transferrin sentezi artar (TDBK ↑); kronik hastalık anemisinde TDBK düşer, ferritin normal ya da yüksektir.` },
    { id: 'tus-hm-7', z: 3, m: `Romatoid artritli hastada gelişen anemide demirin makrofajlarda tutulmasından ve bağırsaktan emiliminin azalmasından sorumlu temel molekül aşağıdakilerden hangisidir?`, s: [`Transferrin`, `Ferritin`, `Eritropoetin`, `Hepsidin`, `DMT1`], d: 3,
      c: `İnflamasyonda IL-6 karaciğerde hepsidin sentezini artırır; hepsidin ferroportini yıktırır, demir makrofajda ve enterositte hapsolur.` },
    { id: 'tus-hm-8', z: 2, m: `Hem yıkımında hem oksijenaz tepkimesinin ürünleri arasında aşağıdakilerden hangisi yer alır?`, s: [`Karbon monoksit`, `Ürobilinojen`, `Stercobilin`, `Bilirubin diglukuronid`, `Porfobilinojen`], d: 0,
      c: `Hem oksijenaz porfirin halkasını açar: biliverdin, CO ve {Fe^2+} oluşur. Vücutta endojen CO'nun ana kaynağı budur.` }
  ]
});

HZ.konuTanim({
  id: 'tus-nukleotid', alan: 'ozel', ad: 'Nükleotid metabolizması',
  giris: `Pürin ve pirimidin sentezi, kurtarma yolu, yıkım, gut, Lesch–Nyhan, ADA eksikliği, orotik asidüri ve nükleotid metabolizmasını hedefleyen ilaçlar.`,
  ozet: [
    { b: `Pürin ve pirimidin sentezi`, m: [
      `Pürin halkası PRPP üzerinde kurulur; hız belirleyici glutamin-PRPP amidotransferazdır (AMP, GMP ve IMP inhibe eder). Halka atomları glisin, aspartat, glutamin, {CO2} ve N10-formil-THF'den gelir; ilk pürin IMP'dir.`,
      `Pirimidinde önce halka (orotat) kurulur, sonra PRPP'ye bağlanır. Hız belirleyici sitozolik CPS-II'dir (glutamin kullanır; PRPP aktive, UTP inhibe eder). Dihidroorotat dehidrojenaz mitokondridedir (leflunomid inhibe eder); UMP sentaz orotatı UMP'ye çevirir.`,
      `Ribonükleotid redüktaz NDP'leri dNDP'ye çevirir (hidroksiüre inhibe eder). Timidilat sentaz dUMP'yi N5,N10-metilen-THF ile dTMP'ye çevirir (5-FU inhibe eder); oluşan DHF, DHFR ile THF'ye döner (metotreksat, trimetoprim, pirimetamin inhibe eder).`
    ] },
    { b: `Kurtarma yolu ve yıkım`, m: [
      `Kurtarma yolu: HGPRT hipoksantin ve guanini PRPP ile IMP ve GMP'ye, APRT adenini AMP'ye çevirir. Lesch–Nyhan (X'e bağlı HGPRT eksikliği): hiperürisemi, gut, kendine zarar verme, zekâ geriliği, distoni.`,
      `Pürin yıkımı: adenozin → (ADA) inozin → hipoksantin → (ksantin oksidaz) ksantin → ürik asit. ADA eksikliğinde dATP birikip ribonükleotid redüktazı inhibe eder: ağır kombine immün yetmezlik (SCID).`,
      `Allopurinol ve febuksostat ksantin oksidazı inhibe eder; azatiyoprin ve 6-merkaptopürin de bu enzimle yıkıldığından birlikte kullanımda dozları azaltılır.`,
      `Herediter orotik asidüri (UMP sentaz): B12 ve folata yanıtsız megaloblastik anemi, idrarda orotik asit kristalleri, normal amonyak; tedavi üridindir.`
    ] },
    { b: `Gut`, m: [
      `Gut: ürik asit kristalleri (negatif çift kırıcı, iğne şeklinde) eklemde birikir. Çoğunlukla böbrekten atılım azlığından, daha az aşırı üretimden (Lesch–Nyhan, PRPP sentetaz aşırı aktivitesi, von Gierke, tümör lizis) kaynaklanır.`,
      `Pirimidin yıkım ürünleri (β-alanin, β-aminoizobütirat) suda çözünür; pirimidin yıkımı gut yapmaz.`
    ] }
  ],
  formuller: [
    [`Pürin yıkımı`, `hipoksantin -> ksantin -> ürik asit`, `İki basamağı da ksantin oksidaz katalizler.`]
  ],
  tuzaklar: [
    `Pürinde halka PRPP üzerinde kurulur; pirimidinde önce halka kurulur, sonra PRPP eklenir.`,
    `CPS-I (mitokondri, üre döngüsü, N-asetilglutamatla aktive) ile CPS-II (sitozol, pirimidin sentezi) karıştırılmamalıdır.`,
    `Allopurinol başlanan hastada azatiyoprin dozu azaltılmazsa kemik iliği baskılanır.`
  ],
  ornekler: [
    { m: `Gelişme geriliği, istemsiz hareketler ve dudaklarını ısırma davranışı olan 3 yaşındaki erkek çocukta serum ürik asidi yüksek. Ürik asit neden artar?`,
      a: [`HGPRT eksik olunca hipoksantin ve guanin geri kazanılamaz, yıkıma gider: ürik asit artar.`, `Kullanılmayan PRPP birikir ve de novo pürin sentezini (amidotransferaz) uyarır; üretim daha da artar.`, `Nörolojik bulguların mekanizması tam bilinmez; bazal ganglionlarda dopamin sistemi etkilenir.`],
      c: `Lesch–Nyhan sendromu (HGPRT eksikliği)` }
  ],
  kartlar: [
    [`Pürin sentezinin hız belirleyici enzimi?`, `Glutamin-PRPP amidotransferaz.`],
    [`Pirimidin sentezinin hız belirleyici enzimi?`, `Karbamoil fosfat sentetaz II (sitozol).`],
    [`ADA eksikliğinde biriken toksik molekül?`, `dATP (ribonükleotid redüktazı inhibe eder).`],
    [`5-FU'nun hedef enzimi?`, `Timidilat sentaz.`],
    [`Hidroksiürenin hedef enzimi?`, `Ribonükleotid redüktaz.`],
    [`Herediter orotik asidüride tedavi?`, `Üridin.`]
  ],
  sorular: [
    { id: 'tus-nk-1', z: 3, m: `Gelişme geriliği, istemsiz hareketler ve dudaklarını ısırma davranışı olan 3 yaşındaki erkek çocukta serum ürik asidi yüksek; bezinde turuncu kum benzeri kristaller görülüyor. Eksik olan enzim aşağıdakilerden hangisidir?`, s: [`Ksantin oksidaz`, `Adenozin deaminaz`, `Hipoksantin-guanin fosforiboziltransferaz`, `PRPP sentetaz`, `UMP sentaz`], d: 2,
      c: `Lesch–Nyhan sendromu: HGPRT eksikliğinde kurtarma yolu çalışmaz, PRPP birikip de novo sentezi artırır; ürik asit aşırı üretilir.` },
    { id: 'tus-nk-2', z: 2, m: `Tekrarlayan ağır enfeksiyonları olan bebekte T ve B lenfosit sayıları çok düşük bulunuyor ve adenozin deaminaz eksikliği saptanıyor. Lenfositlerde biriken ve DNA sentezini durduran molekül aşağıdakilerden hangisidir?`, s: [`Ürik asit`, `Orotik asit`, `dTTP`, `dATP`, `IMP`], d: 3,
      c: `ADA eksikliğinde deoksiadenozin fosforile edilip dATP birikir; dATP ribonükleotid redüktazı inhibe ederek bölünen lenfositlerde DNA sentezini durdurur (SCID).` },
    { id: 'tus-nk-3', z: 2, m: `5-florourasilin antikanser etkisinin temel mekanizması aşağıdakilerden hangisidir?`, s: [`Dihidrofolat redüktaz inhibisyonu`, `Ribonükleotid redüktaz inhibisyonu`, `Topoizomeraz II inhibisyonu`, `Ksantin oksidaz inhibisyonu`, `Timidilat sentaz inhibisyonu`], d: 4,
      c: `5-FU, 5-FdUMP'ye dönüşerek timidilat sentaz ve N5,N10-metilen-THF ile kovalent kompleks oluşturur; dTMP yapılamaz ("timinsiz ölüm"). Lökovorin bu kompleksi güçlendirir.` },
    { id: 'tus-nk-4', z: 3, m: `Megaloblastik anemisi B12 ve folat tedavisine yanıt vermeyen 2 yaşındaki çocuğun idrarında orotik asit kristalleri görülüyor; kan amonyağı normal. Tedavide verilmesi gereken aşağıdakilerden hangisidir?`, s: [`Arginin`, `Üridin`, `Folinik asit`, `Biyotin`, `Allopurinol`], d: 1,
      c: `Herediter orotik asidüri: UMP sentaz eksikliğinde pirimidin nükleotidleri yapılamaz. Üridin kurtarma yoluyla UMP'ye çevrilir ve CPS-II'yi geri besleme ile baskılar.` },
    { id: 'tus-nk-5', z: 2, m: `Böbrek naklinden sonra azatiyoprin kullanan hastaya gut nedeniyle allopurinol başlanıyor ve azatiyoprin dozunun azaltılması gerekiyor. Bunun nedeni, allopurinolün aşağıdaki enzimlerden hangisini inhibe etmesidir?`, s: [`Ksantin oksidaz`, `HGPRT`, `Tiyopürin metiltransferaz`, `Adenozin deaminaz`, `Glutamin-PRPP amidotransferaz`], d: 0,
      c: `Azatiyoprin 6-merkaptopürine dönüşür ve ksantin oksidazla yıkılır; enzim bloke edilince 6-MP birikir, kemik iliği baskılanır.` },
    { id: 'tus-nk-6', z: 2, m: `İnsanda pirimidin sentezinin hız belirleyici enzimi aşağıdakilerden hangisidir?`, s: [`Karbamoil fosfat sentetaz I`, `Karbamoil fosfat sentetaz II`, `Aspartat transkarbamoilaz`, `Dihidroorotat dehidrojenaz`, `UMP sentaz`], d: 1,
      c: `Memelilerde sitozolik CPS-II hız belirleyicidir (PRPP aktive, UTP inhibe eder). Bakteride bu görev aspartat transkarbamoilazdadır; CPS-I üre döngüsüne aittir.` },
    { id: 'tus-nk-7', z: 3, m: `Orak hücre anemisinde HbF yapımını artırmak için kullanılan hidroksiüre aşağıdaki enzimlerden hangisini inhibe eder?`, s: [`Ribonükleotid redüktaz`, `Timidilat sentaz`, `Dihidrofolat redüktaz`, `Ksantin oksidaz`, `DNA polimeraz α`], d: 0,
      c: `Hidroksiüre ribonükleotid redüktazdaki tirozil radikalini yok eder; deoksiribonükleotid yapımı azalır. HbF artışı eritropoez stresine bağlı bir yan etkidir.` },
    { id: 'tus-nk-8', z: 2, m: `Yüksek doz metotreksat tedavisinden sonra verilen lökovorinin (folinik asit) toksisiteyi azaltma nedeni aşağıdakilerden hangisidir?`, s: [`Dihidrofolat redüktazı aktive etmesi`, `Metotreksatın böbrekten atılımını artırması`, `Timidilat sentazı inhibe etmesi`, `DHFR basamağını atlayarak doğrudan indirgenmiş folat sağlaması`, `Pürin yıkımını hızlandırması`], d: 3,
      c: `Lökovorin (5-formil-THF) DHFR'ye gerek kalmadan aktif folat havuzuna girer; normal hücrelerde timidilat ve pürin sentezi sürer.` }
  ]
});

HZ.konuTanim({
  id: 'tus-vitamin', alan: 'ozel', ad: 'Vitaminler ve eser elementler',
  giris: `Suda ve yağda çözünen vitaminlerin koenzim işlevleri, eksiklik bulguları, folat–B12 ilişkisi, çinko, bakır ve selenyum.`,
  ozet: [
    { b: `Suda çözünen vitaminler`, m: [
      `B1 (tiamin, TPP): PDH, α-KGDH, transketolaz, dallı zincirli keto asit dehidrojenaz. Eksiklik: kuru beriberi (nöropati), yaş beriberi (yüksek debili kalp yetmezliği), Wernicke–Korsakoff (oftalmopleji, ataksi, konfüzyon). Alkolikte glukozdan önce tiamin verilir.`,
      `B2 (riboflavin; FAD, FMN): ağız köşesi yarıkları, glossit, kornea vaskülarizasyonu. B3 (niasin; NAD, NADP): pellagra (dermatit, diyare, demans); Hartnup, karsinoid sendrom ve izoniazid tedavisinde görülebilir. B5 (pantotenik asit) CoA'nın yapısındadır.`,
      `B6 (piridoksin; PLP): transaminasyon, dekarboksilasyon, ALA sentaz, glikojen fosforilaz, sistatiyonin sentaz. Eksiklik: periferik nöropati, konvülziyon, sideroblastik anemi; izoniazid eksiklik yapar.`,
      `B7 (biyotin): piruvat karboksilaz, asetil-CoA karboksilaz, propiyonil-CoA karboksilaz. Çiğ yumurta akındaki avidin biyotini bağlar: dermatit, alopesi, konjonktivit.`
    ] },
    { b: `Folat, B12 ve C vitamini`, m: [
      `Folat (THF) tek karbon taşır; eksiklikte megaloblastik anemi, homosistein ↑, metilmalonik asit normal, nörolojik bulgu yok. Gebelikte nöral tüp defekti riski artar; alkol, metotreksat ve fenitoin eksiklik yapabilir.`,
      `B12: metiyonin sentaz (homosistein → metiyonin; metili N5-metil-THF'den alır) ve metilmalonil-CoA mutaz. Eksiklikte megaloblastik anemi, homosistein ve metilmalonik asit ↑, subakut kombine dejenerasyon (arka kordon, lateral kortikospinal yol). Nedenler: pernisiyöz anemi, mide ya da ileum rezeksiyonu, katı vegan diyet, metformin.`,
      `Folat tuzağı: B12 eksikliğinde folat N5-metil-THF olarak hapsolur; yalnız folat vermek anemiyi düzeltir ama nörolojik hasarın ilerlemesini önlemez.`,
      `C vitamini: prolil ve lizil hidroksilaz, dopamin β-hidroksilaz, demir emilimi ({Fe^3+} → {Fe^2+}). Eksiklik (skorbüt): diş eti kanaması, perifolliküler hemoraji, tirbuşon kıl, yara iyileşmesinde gecikme.`
    ] },
    { b: `Yağda çözünen vitaminler ve eser elementler`, m: [
      `A vitamini: retinal (rodopsin; gece körlüğü), retinoik asit (epitel farklılaşması; kseroftalmi, Bitot lekeleri). Fazlası: psödotümör serebri, teratojenite.`,
      `D vitamini: deride 7-dehidrokolesterol → D3 → karaciğerde 25-hidroksilaz → 25(OH)D (en iyi durum göstergesi) → böbrekte 1α-hidroksilaz (PTH uyarır) → kalsitriol. Eksiklik: raşitizm, osteomalazi.`,
      `E vitamini membran lipitlerini korur; eksiklikte hemolitik anemi ve spinoserebellar nöropati. K vitamini II, VII, IX, X, protein C ve S'deki glutamatların γ-karboksilasyonunu sağlar; varfarin vitamin K epoksit redüktazı inhibe eder; yenidoğanda eksiklik kanama yapar (PT uzar).`,
      `Çinko eksikliği: akrodermatitis enteropatika (dermatit, alopesi, diyare), yara iyileşmesinde gecikme, tat kaybı. Bakır: Menkes (ATP7A, X'e bağlı; kıvırcık kırılgan saç, nörodejenerasyon), Wilson (ATP7B; seruloplazmin ↓, idrar bakırı ↑, Kayser–Fleischer halkası, karaciğer ve bazal ganglion hasarı). Selenyum: glutatyon peroksidaz (Keshan kardiyomiyopatisi).`
    ] }
  ],
  formuller: [
    [`B12 ve folat eksikliğinin ayrımı`, `homosistein: ikisinde ↑; metilmalonik asit: yalnız B12 eksikliğinde ↑`, `Nörolojik bulgu B12 eksikliğini düşündürür.`]
  ],
  tuzaklar: [
    `Folat eksikliğinde metilmalonik asit normaldir; artmışsa B12 eksikliği vardır.`,
    `Wernicke riski olan hastaya önce tiamin verilmelidir; tiaminsiz glukoz tabloyu ağırlaştırabilir.`,
    `D vitamini durumunu en iyi 25(OH)D gösterir; kalsitriol PTH ile hızla ayarlandığı için yanıltıcı olabilir.`
  ],
  ornekler: [
    { m: `Mide rezeksiyonu sonrası 4 yıldır vitamin desteği almayan 62 yaşındaki erkekte makrositer anemi, ayaklarda uyuşma, pozisyon ve titreşim duyusu kaybı var. Tanıyı hangi laboratuvar bulgusu doğrular?`,
      a: [`Mide rezeksiyonu intrinsik faktörü ortadan kaldırır: B12 emilemez (karaciğer depoları yıllar içinde tükenir).`, `B12'ye bağlı iki enzim durur: metiyonin sentaz (homosistein ↑) ve metilmalonil-CoA mutaz (metilmalonik asit ↑).`, `Metilmalonik asit artışı folat eksikliğinden ayırır; nörolojik bulgular miyelin bozukluğuna bağlıdır.`],
      c: `Metilmalonik asit ve homosistein birlikte yüksek (B12 eksikliği)` }
  ],
  kartlar: [
    [`TPP isteyen dört enzim?`, `PDH, α-KGDH, transketolaz, dallı zincirli keto asit dehidrojenaz.`],
    [`İzoniazidin yol açtığı vitamin eksikliği?`, `Piridoksin (B6).`],
    [`B12 bağımlı iki enzim?`, `Metiyonin sentaz ve metilmalonil-CoA mutaz.`],
    [`Biyotin bağımlı üç karboksilaz?`, `Piruvat karboksilaz, asetil-CoA karboksilaz, propiyonil-CoA karboksilaz.`],
    [`Varfarinin hedefi?`, `Vitamin K epoksit redüktaz.`],
    [`Wilson hastalığında serum seruloplazmin?`, `Düşük.`]
  ],
  sorular: [
    { id: 'tus-vt-1', z: 3, m: `Mide rezeksiyonu sonrası 4 yıldır vitamin desteği almayan 62 yaşındaki erkekte makrositer anemi, ayaklarda uyuşma, pozisyon ve titreşim duyusu kaybı var. Aşağıdaki bulgulardan hangisi tanıyı en iyi destekler?`, s: [`Serum metilmalonik asit ve homosisteinin birlikte artması`, `Yalnız homosisteinin artması, metilmalonik asidin normal olması`, `Serum folatının düşük olması`, `Retikülosit sayısının artması`, `Ferritinin düşük olması`], d: 0,
      c: `B12 eksikliği hem metiyonin sentazı hem metilmalonil-CoA mutazı durdurur; metilmalonik asit artışı B12 eksikliğine özgüdür, folat eksikliğinde normaldir.` },
    { id: 'tus-vt-2', z: 2, m: `Kronik alkol kullanan hastada konfüzyon, ataksi ve nistagmus gelişiyor. Glukoz infüzyonundan önce verilmesi gereken vitamin aşağıdakilerden hangisidir?`, s: [`Piridoksin`, `Niasin`, `Kobalamin`, `Tiamin`, `Folat`], d: 3,
      c: `Wernicke ensefalopatisi: tiamin eksikliğinde glukoz yükü PDH ve α-KGDH'yi zorlar, beyin enerjisi daha da düşer; önce tiamin verilir.` },
    { id: 'tus-vt-3', z: 2, m: `Vücut geliştirmek için uzun süre günde çok sayıda çiğ yumurta akı tüketen adamda dermatit, alopesi ve konjonktivit gelişiyor. Aşağıdaki enzimlerden hangisinin aktivitesi azalmıştır?`, s: [`Piruvat dehidrojenaz`, `Transketolaz`, `Piruvat karboksilaz`, `Alanin aminotransferaz`, `Metilmalonil-CoA mutaz`], d: 2,
      c: `Yumurta akındaki avidin biyotini bağlar; biyotin bağımlı karboksilazlar (piruvat karboksilaz, ACC, propiyonil-CoA karboksilaz) çalışmaz.` },
    { id: 'tus-vt-4', z: 2, m: `Tüberküloz nedeniyle izoniazid başlanan hastada birkaç hafta sonra el ve ayaklarda uyuşma ve yanma gelişiyor. Bunu önlemek için tedaviye aşağıdakilerden hangisi eklenmelidir?`, s: [`Tiamin`, `Piridoksin`, `Siyanokobalamin`, `Folik asit`, `Askorbik asit`], d: 1,
      c: `İzoniazid piridoksal ile hidrazon oluşturur ve PLP'yi azaltır; periferik nöropati gelişir. Profilakside B6 verilir.` },
    { id: 'tus-vt-5', z: 3, m: `Evde doğan, doğumda hiçbir enjeksiyon yapılmayan ve yalnız anne sütüyle beslenen 5 günlük bebekte göbek kanaması ve melena var. PT uzamış, trombosit sayısı normal. Eksik olan vitaminin işlevi aşağıdakilerden hangisidir?`, s: [`Kollajen hidroksilasyonu`, `Tek karbon transferi`, `Transaminasyon`, `Membran lipitlerinin antioksidan korunması`, `Glutamat kalıntılarının γ-karboksilasyonu`], d: 4,
      c: `Yenidoğanda K vitamini depoları azdır, bağırsak florası yoktur ve anne sütünde K vitamini düşüktür. γ-karboksilasyon olmadan II, VII, IX ve X kalsiyum bağlayamaz.` },
    { id: 'tus-vt-6', z: 3, m: `Karaciğer enzimleri yüksek ve davranış değişikliği olan 16 yaşındaki çocukta korneada Kayser–Fleischer halkası görülüyor. Aşağıdaki bulgulardan hangisi beklenir?`, s: [`Serum seruloplazmin yüksekliği`, `Saçlarda kırılganlık ve kıvrılma`, `Bağırsaktan bakır emiliminin azalması`, `Serum seruloplazmin düşüklüğü, idrar bakırı yüksekliği`, `Serum ferritininin aşırı yüksekliği`], d: 3,
      c: `Wilson hastalığında ATP7B bozuktur: bakır safraya atılamaz ve seruloplazmine eklenemez; serbest bakır dokularda birikir, idrarla atılımı artar.` },
    { id: 'tus-vt-7', z: 2, m: `Bir hastanın D vitamini durumunu değerlendirmek için ölçülmesi en uygun metabolit aşağıdakilerden hangisidir?`, s: [`Kolekalsiferol`, `7-dehidrokolesterol`, `25-hidroksivitamin D`, `1,25-dihidroksivitamin D`, `24,25-dihidroksivitamin D`], d: 2,
      c: `25(OH)D'nin yarı ömrü uzundur ve depoları yansıtır; kalsitriol PTH ile sıkı düzenlendiği için eksiklikte bile normal çıkabilir.` },
    { id: 'tus-vt-8', z: 2, m: `Diyaresi, güneş gören yerlerde dermatiti ve unutkanlığı olan hastanın idrarında nötral amino asitlerin (özellikle triptofanın) aşırı atıldığı saptanıyor. Bu hastada eksikliği gelişen vitamin aşağıdakilerden hangisidir?`, s: [`Tiamin`, `Riboflavin`, `Biyotin`, `Pantotenik asit`, `Niasin`], d: 4,
      c: `Hartnup hastalığında nötral amino asit taşıyıcısı bozuktur; triptofan emilemez ve niasin sentezi azalır: pellagra bulguları gelişir.` },
    { id: 'tus-vt-9', z: 3, m: `B12 eksikliğine bağlı megaloblastik anemisi olan hastaya yanlışlıkla yalnız folik asit veriliyor. Bu durumda aşağıdakilerden hangisi beklenir?`, s: [`Anemi düzelir, nörolojik bulgular ilerleyebilir.`, `Anemi ve nörolojik bulgular birlikte düzelir.`, `Anemi kötüleşir, nörolojik bulgular düzelir.`, `Metilmalonik asit normale döner.`, `Homosistein düzeyi belirgin artar.`], d: 0,
      c: `Yüksek doz folat DNA sentezini sürdürerek anemiyi düzeltir; metilmalonil-CoA mutaz yine çalışmadığı için miyelin hasarı sürer.` }
  ]
});
