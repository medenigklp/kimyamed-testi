/* Tıp ve TUS · Tıbbi Biyokimya — Biyoenerjetik, lipit ve amino asit metabolizması */
HZ.konuTanim({
  id: 'tus-enerji', alan: 'metab1', ad: 'Biyoenerjetik: PDH, TCA ve oksidatif fosforilasyon',
  giris: `Piruvat dehidrojenaz kompleksi, TCA döngüsünün düzenlenmesi, elektron taşıma zinciri, inhibitörler, ayırıcılar ve ATP verimi.`,
  ozet: [
    { b: `PDH ve TCA döngüsü`, m: [
      `Piruvat dehidrojenaz kompleksi mitokondride piruvatı asetil-CoA'ya çevirir; beş kofaktör ister: TPP (B1), lipoik asit, CoA (B5), FAD (B2), NAD⁺ (B3). Arsenik lipoik asidi bağlayarak kompleksi durdurur.`,
      `PDH; asetil-CoA, NADH ve ATP ile (PDH kinaz fosforilasyonu) baskılanır; insülin ve {Ca^2+} PDH fosfatazı uyararak aktive eder.`,
      `PDH eksikliği: laktik asidoz ve nörolojik bulgular; karbonhidrat yükü tabloyu ağırlaştırır, ketojenik diyet (yağdan ve ketojenik amino asitlerden zengin) önerilir.`,
      `TCA'nın hız belirleyicisi izositrat dehidrojenazdır (ADP ve {Ca^2+} aktive, ATP ve NADH inhibe eder). α-ketoglutarat dehidrojenaz da TPP ve lipoik asit ister. Bir asetil-CoA başına 3 NADH, 1 {FADH2}, 1 GTP → yaklaşık 10 ATP.`
    ] },
    { b: `Elektron taşıma zinciri`, m: [
      `Kompleks I (NADH dehidrojenaz; rotenon, amobarbital) → koenzim Q ← Kompleks II (süksinat dehidrojenaz, {FADH2}) → Kompleks III (sitokrom bc1; antimisin A) → sitokrom c → Kompleks IV (sitokrom oksidaz; siyanür, CO, azid, {H2S}) → {O2}.`,
      `ATP sentaz (Kompleks V) proton gradyanını kullanır; oligomisin proton kanalını kapatır: ATP sentezi ve buna bağlı oksijen tüketimi birlikte durur.`,
      `P/O oranları: NADH 2,5, {FADH2} 1,5 ATP. Sitozolik NADH malat–aspartat mekiğiyle (karaciğer, kalp) 2,5, gliserol-3-fosfat mekiğiyle (kas, beyin) 1,5 ATP verir; glukoz başına toplam 30–32 ATP.`
    ] },
    { b: `Ayırıcılar ve zehirlenmeler`, m: [
      `Ayırıcılar (2,4-dinitrofenol, yüksek doz salisilat, kahverengi yağdaki termogenin/UCP1) iç zarı protona geçirgen yapar: oksijen tüketimi artar, ATP sentezi düşer, enerji ısı olarak açığa çıkar.`,
      `Siyanür sitokrom oksidazdaki {Fe^3+}'e bağlanır: dokular oksijeni kullanamaz, venöz kan arteriyelleşir, laktik asidoz gelişir. Tedavi: hidroksokobalamin; nitritler (methemoglobin siyanürü bağlar) ve tiyosülfat (rodanazla tiyosiyanat).`,
      `CO hem hemoglobine hem sitokrom oksidaza bağlanır; yangın kazazedelerinde CO ve siyanür zehirlenmesi birlikte görülebilir.`
    ] }
  ],
  formuller: [
    [`Asetil-CoA başına TCA`, `3 NADH + 1 {FADH2} + 1 GTP ≈ 10 ATP`, `NADH 2,5; {FADH2} 1,5 ATP.`],
    [`Glukozun aerobik verimi`, `glukoz -> 6 {CO2} + 30–32 ATP`, `Gliserol-3-fosfat mekiğiyle 30, malat–aspartat mekiğiyle 32.`]
  ],
  tuzaklar: [
    `Oligomisin ayırıcı değildir: ATP sentazı durdurur, oksijen tüketimi de durur; ayırıcılarda ise oksijen tüketimi artar.`,
    `Kompleks II proton pompalamaz; bu yüzden {FADH2} NADH'den daha az ATP verir.`,
    `PDH eksikliğinde yüksek karbonhidratlı diyet laktik asidozu artırır.`
  ],
  ornekler: [
    { m: `Kilo vermek için 2,4-dinitrofenol kullanan genç kadında ateş, terleme ve taşikardi gelişiyor. Mitokondride ne olur?`,
      a: [`DNP protonları iç zardan matrikse taşır; proton gradyanı ATP sentazdan geçmeden kaybolur.`, `Gradyan düştükçe elektron taşınması hızlanır: oksijen tüketimi artar, ATP sentezi azalır.`, `Kimyasal enerji ısıya dönüşür: hipertermi; ATP azalığı glikolizi ve laktatı artırır.`],
      c: `Oksidatif fosforilasyon ayrışır: O₂ tüketimi ↑, ATP ↓, ısı ↑.` }
  ],
  kartlar: [
    [`PDH kompleksinin beş kofaktörü?`, `TPP, lipoik asit, CoA, FAD, NAD⁺.`],
    [`TCA döngüsünün hız belirleyici enzimi?`, `İzositrat dehidrojenaz.`],
    [`Siyanürün bağlandığı kompleks?`, `Kompleks IV (sitokrom oksidaz).`],
    [`Oligomisinin hedefi?`, `ATP sentazın proton kanalı (Fo).`],
    [`Kahverengi yağdaki ayırıcı protein?`, `Termogenin (UCP1).`],
    [`Gliserol-3-fosfat mekiğinde sitozolik NADH başına ATP?`, `1,5.`]
  ],
  sorular: [
    { id: 'tus-ee-1', z: 2, m: `Piruvat dehidrojenaz kompleksinin çalışması için aşağıdaki vitaminlerden hangisi gerekmez?`, s: [`Tiamin`, `Riboflavin`, `Niasin`, `Pantotenik asit`, `Biyotin`], d: 4,
      c: `PDH kofaktörleri: TPP (B1), FAD (B2), NAD⁺ (B3), CoA (B5) ve lipoik asit. Biyotin karboksilazların (piruvat karboksilaz, asetil-CoA karboksilaz) kofaktörüdür.` },
    { id: 'tus-ee-2', z: 3, m: `Gelişme geriliği, hipotoni ve tekrarlayan laktik asidozu olan 1 yaşındaki çocukta kan piruvat ve alanin düzeyleri yüksek; karbonhidrattan zengin beslenmeyle tablo kötüleşiyor. Aşağıdaki diyetlerden hangisi en uygundur?`, s: [`Yüksek karbonhidratlı, düşük yağlı`, `Ketojenik (yüksek yağlı, düşük karbonhidratlı)`, `Fenilalaninden kısıtlı`, `Laktozsuz`, `Fruktozsuz`], d: 1,
      c: `PDH eksikliğinde piruvat asetil-CoA'ya çevrilemez, laktat ve alanine kayar. Yağlar ve ketojenik amino asitler (lizin, lösin) asetil-CoA'yı PDH'yi atlayarak sağlar.` },
    { id: 'tus-ee-3', z: 2, m: `Kapalı alandaki yangından kurtarılan hastada koma, ağır laktik asidoz ve venöz oksijen doygunluğunun arteriyele yakın yüksek olduğu saptanıyor. Toksik maddenin en olası etki yeri aşağıdakilerden hangisidir?`, s: [`Kompleks I`, `Kompleks II`, `Kompleks III`, `Kompleks IV (sitokrom oksidaz)`, `ATP sentaz`], d: 3,
      c: `Plastik yanmasıyla oluşan siyanür sitokrom oksidazı bloke eder; dokular oksijeni çekemediği için venöz kan oksijenden zengin kalır, anaerobik glikolizle laktat birikir.` },
    { id: 'tus-ee-4', z: 3, m: `Kilo vermek için internetten aldığı 2,4-dinitrofenolü kullanan 24 yaşındaki kadında ateş, terleme ve taşikardi gelişiyor. Bu maddenin mitokondriye etkisi aşağıdakilerden hangisidir?`, s: [`Oksijen tüketimi artar, ATP sentezi azalır.`, `Oksijen tüketimi azalır, ATP sentezi artar.`, `Oksijen tüketimi ve ATP sentezi birlikte durur.`, `Sitokrom c salımı engellenir.`, `Kompleks I geri dönüşsüz inhibe edilir.`], d: 0,
      c: `DNP bir ayırıcıdır: proton gradyanını ATP sentazı atlayarak boşaltır; elektron taşınması ve oksijen tüketimi hızlanırken ATP üretimi düşer, enerji ısıya dönüşür.` },
    { id: 'tus-ee-5', z: 3, m: `İzole mitokondri süspansiyonuna ADP ve süksinat varlığında oligomisin eklenince oksijen tüketimi duruyor; ardından 2,4-dinitrofenol eklenince oksijen tüketimi yeniden başlıyor. Bu deney aşağıdakilerden hangisini gösterir?`, s: [`Oligomisin kompleks IV'ü inhibe eder.`, `DNP ATP sentazı aktive eder.`, `Elektron taşınması ATP sentezine proton gradyanı aracılığıyla bağlıdır.`, `Oligomisin bir ayırıcıdır.`, `Elektron taşınması ATP sentazdan tamamen bağımsızdır.`], d: 2,
      c: `ATP sentaz kapanınca gradyan boşalamaz ve elektron akışı durur (eşleşme). Ayırıcı gradyanı başka yoldan boşaltınca elektron akışı ve oksijen tüketimi ATP sentezi olmadan yeniden başlar.` },
    { id: 'tus-ee-6', z: 2, m: `Süksinatın fumarata yükseltgenmesinde açığa çıkan elektronlar elektron taşıma zincirine aşağıdakilerden hangisi aracılığıyla girer?`, s: [`Kompleks I`, `Sitokrom c`, `Kompleks IV`, `NADH`, `Kompleks II üzerinden koenzim Q`], d: 4,
      c: `Süksinat dehidrojenaz hem TCA enzimi hem Kompleks II'dir; elektronlar {FADH2} üzerinden doğrudan koenzim Q'ya aktarılır, Kompleks I atlanır.` },
    { id: 'tus-ee-7', z: 2, m: `TCA döngüsünün hız belirleyici enzimi aşağıdakilerden hangisidir?`, s: [`Sitrat sentaz`, `Akonitaz`, `İzositrat dehidrojenaz`, `Süksinat dehidrojenaz`, `Malat dehidrojenaz`], d: 2,
      c: `İzositrat dehidrojenaz ADP ve {Ca^2+} ile aktive, ATP ve NADH ile inhibe olur; döngünün akışını enerji durumuna göre ayarlar.` },
    { id: 'tus-ee-8', z: 3, m: `İskelet kası hücresinde (sitozolik NADH gliserol-3-fosfat mekiğiyle taşınırken) bir glukozun tam yükseltgenmesinden yaklaşık kaç ATP elde edilir? (NADH 2,5; {FADH2} 1,5 ATP)`, s: [`2`, `15`, `30`, `32`, `38`], d: 2,
      c: `Glikoliz: 2 ATP + 2 NADH (mekikle 2 × 1,5 = 3); PDH: 2 NADH = 5; TCA: 6 NADH + 2 {FADH2} + 2 GTP = 15 + 3 + 2 = 20. Toplam 2 + 3 + 5 + 20 = 30 ATP (malat–aspartat mekiğiyle 32).` }
  ]
});

HZ.konuTanim({
  id: 'tus-lipit', alan: 'metab2', ad: 'Lipit metabolizması ve lipoproteinler',
  giris: `Yağ asidi sentezi ve β-oksidasyon, keton cisimleri, kolesterol sentezi, lipoproteinler, ailevi dislipidemiler ve sfingolipidozlar.`,
  ozet: [
    { b: `Yağ asidi sentezi ve yıkımı`, m: [
      `Sentez sitozolde olur: asetil-CoA mitokondriden sitrat olarak çıkar (ATP-sitrat liyaz). Hız belirleyici asetil-CoA karboksilazdır (biyotin; sitrat ve insülin aktive, palmitoil-CoA ve glukagon/AMPK inhibe eder); ürünü malonil-CoA'dır.`,
      `Yağ asidi sentazı NADPH kullanır, ana ürün palmitattır (C16); NADPH pentoz fosfat yolu ve malik enzimden gelir.`,
      `β-oksidasyon mitokondridedir: uzun zincirli yağ asitleri karnitin mekiğiyle girer; hız belirleyici CPT-I malonil-CoA ile inhibe edilir, böylece sentez ve yıkım aynı anda çalışmaz.`,
      `Palmitatın tam yükseltgenmesi: 7 döngü, 8 asetil-CoA, 7 NADH, 7 {FADH2} → net 106 ATP. Tek karbonlu yağ asitleri propiyonil-CoA verir (biyotin ve B12 ile süksinil-CoA'ya). Çok uzun zincirliler peroksizomda kısaltılır (Zellweger, X'e bağlı adrenolökodistrofi).`
    ] },
    { b: `Keton cisimleri ve kolesterol`, m: [
      `Keton cisimleri (asetoasetat, β-hidroksibütirat, aseton) karaciğer mitokondrisinde HMG-CoA sentaz ile yapılır. Karaciğer onları kullanamaz (süksinil-CoA:asetoasetat CoA transferaz yoktur); uzun açlıkta beyin keton cisimlerini kullanır, eritrosit kullanamaz.`,
      `Karnitin eksikliği (valproik asit, hemodiyaliz de yapabilir) ve MCAD eksikliği: açlıkta hipoketotik hipoglisemi. MCAD'de idrarda dikarboksilik asitler, kanda orta zincirli (C8) açilkarnitinler artar.`,
      `Kolesterol sentezinin hız belirleyicisi HMG-CoA redüktazdır (ER): statinler kompetitif inhibe eder; insülin aktive, glukagon ve kolesterol baskılar. Safra asidi sentezinin hız belirleyicisi 7α-hidroksilazdır.`
    ] },
    { b: `Lipoproteinler ve sfingolipidozlar`, m: [
      `Şilomikron (apoB-48, apoC-II, apoE), VLDL (apoB-100, apoC-II, apoE), LDL (apoB-100), HDL (apoA-I, LCAT'ı aktive eder). Lipoprotein lipaz apoC-II ile aktive olur ve şilomikron ile VLDL trigliseridini yıkar.`,
      `Tip I (LPL ya da apoC-II eksikliği): şilomikron artışı, akut pankreatit, eruptif ksantom, kremamsı serum. Tip IIa (ailevi hiperkolesterolemi, LDL reseptör kusuru): LDL artışı, tendon ksantomu, erken koroner hastalık. Tip III (apoE2/E2): kalıntı (IDL) artışı, palmar ksantom.`,
      `Sfingolipidozlar: Gaucher (β-glukoserebrozidaz; hepatosplenomegali, buruşuk kâğıt görünümlü hücreler, kemik krizleri), Niemann–Pick (sfingomiyelinaz; kiraz kırmızısı nokta, hepatosplenomegali, köpük hücreleri), Tay–Sachs (heksozaminidaz A; kiraz kırmızısı nokta, hepatosplenomegali yok), Fabry (α-galaktozidaz A, X'e bağlı; anjiyokeratom, nöropatik ağrı, böbrek yetmezliği), Krabbe (galaktoserebrozidaz; globoid hücreler), metakromatik lökodistrofi (arilsülfataz A).`
    ] }
  ],
  formuller: [
    [`Çift karbonlu doymuş yağ asidi (Cn)`, `döngü = [[n|2]] − 1; asetil-CoA = [[n|2]]`, `Palmitat: 7 döngü, 8 asetil-CoA.`],
    [`Palmitatın net ATP verimi`, `8 * 10 + 7 * 2,5 + 7 * 1,5 − 2 = 106`, `Aktivasyonda iki yüksek enerjili bağ harcanır.`]
  ],
  tuzaklar: [
    `Malonil-CoA CPT-I'i inhibe eder: tokluk durumunda yeni sentezlenen yağ asitleri hemen yıkılmaz.`,
    `Karaciğer keton cisimlerini üretir ama kullanamaz; eritrosit de mitokondrisi olmadığı için kullanamaz.`,
    `Tay–Sachs'ta kiraz kırmızısı nokta vardır ama hepatosplenomegali yoktur; Niemann–Pick'te ikisi birliktedir.`
  ],
  ornekler: [
    { m: `Gastroenterit nedeniyle 18 saat beslenemeyen 14 aylık çocukta letarji ve hipoglisemi gelişiyor; idrarda keton negatif, dikarboksilik asitler pozitif; kanda C8 açilkarnitin yüksek. Tanı ve patogenez nedir?`,
      a: [`Açlıkta enerji yağ asidi oksidasyonundan sağlanmalıdır; ketonun olmaması β-oksidasyonun bozulduğunu gösterir (hipoketotik hipoglisemi).`, `Orta zincirli açil-CoA'lar birikip ω-oksidasyona kayar (dikarboksilik asidüri), karnitinle birleşir (C8 açilkarnitin).`, `Asetil-CoA ve enerji azlığı glukoneogenezi de bozar: hipoglisemi.`],
      c: `MCAD eksikliği` }
  ],
  kartlar: [
    [`Yağ asidi sentezinin hız belirleyici enzimi?`, `Asetil-CoA karboksilaz (biyotin).`],
    [`CPT-I'i inhibe eden molekül?`, `Malonil-CoA.`],
    [`Keton cisimlerini kullanamayan iki doku?`, `Karaciğer ve eritrosit.`],
    [`Tip I hiperlipoproteineminin nedeni?`, `Lipoprotein lipaz ya da apoC-II eksikliği.`],
    [`Gaucher hastalığında biriken lipit?`, `Glukoserebrozit.`],
    [`LCAT'ı aktive eden apolipoprotein?`, `ApoA-I.`]
  ],
  sorular: [
    { id: 'tus-li-1', z: 3, m: `Gastroenterit nedeniyle 18 saat beslenemeyen 14 aylık çocukta letarji ve hipoglisemi gelişiyor. İdrarda keton negatif, dikarboksilik asitler pozitif; kanda C8 açilkarnitin yüksek. En olası enzim eksikliği aşağıdakilerden hangisidir?`, s: [`Orta zincirli açil-CoA dehidrojenaz`, `Glukoz-6-fosfataz`, `HMG-CoA liyaz`, `Karnitin palmitoiltransferaz II`, `Propiyonil-CoA karboksilaz`], d: 0,
      c: `MCAD eksikliği: açlıkta hipoketotik hipoglisemi, dikarboksilik asidüri ve orta zincirli açilkarnitin artışı. Uzun açlıktan kaçınma ve sık beslenme önerilir.` },
    { id: 'tus-li-2', z: 2, m: `Asetil-CoA karboksilaz için aşağıdakilerden hangisi doğrudur?`, s: [`Glukagonla aktive olur.`, `Palmitoil-CoA ile uyarılır.`, `Biyotin bağımlıdır ve sitratla aktive olur.`, `Mitokondri matriksinde bulunur.`, `NADPH üretir.`], d: 2,
      c: `ACC sitozolik, biyotin bağımlı bir karboksilazdır; sitrat ve insülinle (defosforilasyon) aktive, palmitoil-CoA ve glukagon/AMPK (fosforilasyon) ile inhibe olur.` },
    { id: 'tus-li-3', z: 2, m: `Aşağıdaki dokulardan hangisi keton cisimlerini enerji kaynağı olarak kullanamaz?`, s: [`Beyin`, `Kalp kası`, `İskelet kası`, `Böbrek korteksi`, `Karaciğer`], d: 4,
      c: `Karaciğerde asetoasetatı asetoasetil-CoA'ya çeviren süksinil-CoA:asetoasetat CoA transferaz (tiyoforaz) yoktur; karaciğer keton cisimlerini üretip diğer dokulara verir.` },
    { id: 'tus-li-4', z: 3, m: `Aşil tendonlarında ksantomları olan ve 34 yaşında miyokard infarktüsü geçiren erkekte total kolesterol 420 mg/dL, LDL kolesterol 340 mg/dL, trigliserit normal. Babasında da erken koroner hastalık öyküsü var. En olası moleküler bozukluk aşağıdakilerden hangisidir?`, s: [`Lipoprotein lipaz eksikliği`, `ApoC-II eksikliği`, `ApoE2 homozigotluğu`, `LDL reseptör geninde mutasyon`, `LCAT eksikliği`], d: 3,
      c: `Ailevi hiperkolesterolemi (tip IIa, otozomal dominant): LDL reseptörü kusurlu olduğundan LDL dolaşımdan temizlenemez; tendon ksantomları ve erken ateroskleroz gelişir.` },
    { id: 'tus-li-5', z: 3, m: `Yağlı yemeklerden sonra tekrarlayan akut pankreatit atakları geçiren 8 yaşındaki çocuğun buzdolabında bir gece bekletilen serumunun üstünde kremamsı bir tabaka oluşuyor, alttaki kısım berrak kalıyor. En olası bozukluk aşağıdakilerden hangisidir?`, s: [`LDL reseptör eksikliği`, `ApoB-100 mutasyonu`, `Lipoprotein lipaz eksikliği`, `HMG-CoA redüktaz aşırı aktivitesi`, `ApoA-I eksikliği`], d: 2,
      c: `Tip I hiperlipoproteinemi: şilomikronlar temizlenemez ve üstte krem tabakası oluşturur; berrak alt kısım VLDL'nin normal olduğunu gösterir. Çok yüksek trigliserit pankreatite yol açar.` },
    { id: 'tus-li-6', z: 2, m: `Splenomegali, kemik ağrıları ve pansitopenisi olan genç erişkinin kemik iliğinde sitoplazması buruşuk kâğıt görünümünde makrofajlar görülüyor. Bu hücrelerde biriken lipit aşağıdakilerden hangisidir?`, s: [`Sfingomiyelin`, `Glukoserebrozit`, `GM2 gangliozit`, `Galaktoserebrozit`, `Seramid triheksozit`], d: 1,
      c: `Gaucher hastalığı: β-glukoserebrozidaz eksikliğinde glukoserebrozit makrofajlarda birikir; en sık lizozomal depo hastalığıdır, enzim replasman tedavisi vardır.` },
    { id: 'tus-li-7', z: 2, m: `El ve ayaklarda yanıcı ağrılar, gövdede anjiyokeratomlar ve proteinürisi olan 25 yaşındaki erkeğin dayısında da genç yaşta böbrek yetmezliği öyküsü var. Eksik olan enzim aşağıdakilerden hangisidir?`, s: [`β-glukoserebrozidaz`, `Sfingomiyelinaz`, `Heksozaminidaz A`, `α-galaktozidaz A`, `Arilsülfataz A`], d: 3,
      c: `Fabry hastalığı X'e bağlıdır (dayıda öykü); α-galaktozidaz A eksikliğinde seramid triheksozit damar endotelinde, sinirde ve böbrekte birikir.` },
    { id: 'tus-li-8', z: 3, m: `Palmitatın (C16) mitokondride tam yükseltgenmesinden net kaç ATP elde edilir? (NADH 2,5; {FADH2} 1,5 ATP; aktivasyon 2 ATP eşdeğeri)`, s: [`80`, `96`, `106`, `108`, `129`], d: 2,
      c: `7 döngü: 7 NADH (17,5) + 7 {FADH2} (10,5) = 28 ATP; 8 asetil-CoA × 10 = 80 ATP. Toplam 108 − 2 (aktivasyon) = 106 ATP. (129, eski P/O oranları 3 ve 2 ile bulunan değerdir.)` },
    { id: 'tus-li-9', z: 2, m: `Statinlerin plazma LDL kolesterolünü düşürmesinin temel mekanizması aşağıdakilerden hangisidir?`, s: [`Bağırsakta kolesterol emilimini engellemeleri`, `Lipoprotein lipazı aktive etmeleri`, `Safra asitlerini bağlamaları`, `LCAT'ı inhibe etmeleri`, `Hepatosit içi kolesterol azalınca LDL reseptör sentezinin artması`], d: 4,
      c: `HMG-CoA redüktaz inhibisyonu hepatosit kolesterolünü düşürür; SREBP aktive olur ve LDL reseptör sayısı artar, LDL kandan daha hızlı temizlenir.` },
    { id: 'tus-li-10', z: 2, m: `Uzun süredir valproik asit kullanan epileptik çocukta kas güçsüzlüğü ve açlıkta hipoketotik hipoglisemi gelişiyor. Bu tablo en olası olarak aşağıdakilerden hangisinin eksikliğine bağlıdır?`, s: [`Karnitin`, `Biyotin`, `Tiamin`, `Kolin`, `Lipoik asit`], d: 0,
      c: `Valproat karnitinle birleşip idrarla atılarak ikincil karnitin eksikliği yapar; uzun zincirli yağ asitleri mitokondriye giremez, keton yapımı ve kas enerjisi bozulur.` }
  ]
});

HZ.konuTanim({
  id: 'tus-aa', alan: 'metab2', ad: 'Amino asit metabolizması, üre döngüsü ve özel ürünler',
  giris: `Transaminasyon ve üre döngüsü, hiperamonyemi, kalıtsal amino asit hastalıkları ve amino asitlerden türeyen biyolojik moleküller.`,
  ozet: [
    { b: `Azotun uzaklaştırılması`, m: [
      `Transaminazlar piridoksal fosfat (B6) ister: ALT (alanin + α-KG <=> piruvat + glutamat), AST (aspartat + α-KG <=> oksaloasetat + glutamat). Glutamat dehidrojenaz amonyağı serbestler.`,
      `Üre döngüsü: CPS-I (mitokondri; N-asetilglutamatla aktive) → ornitin transkarbamoilaz (OTC, mitokondri) → argininosüksinat sentetaz (ikinci azot aspartattan) → argininosüksinat liyaz (fumarat) → arginaz (üre + ornitin).`,
      `OTC eksikliği (X'e bağlı, en sık üre döngüsü bozukluğu): hiperamonyemi, orotik asidüri (karbamoil fosfat pirimidin yoluna kayar), düşük BUN; megaloblastik anemi yoktur. CPS-I eksikliğinde orotik asit artmaz.`,
      `Hiperamonyemi α-ketoglutaratı glutamata çekerek TCA döngüsünü yavaşlatır, astrositte glutamin birikimiyle beyin ödemine yol açar. Tedavi: protein kısıtlaması, laktüloz, rifaksimin, sodyum benzoat ve fenilbütirat.`
    ] },
    { b: `Kalıtsal amino asit hastalıkları`, m: [
      `Fenilketonüri: fenilalanin hidroksilaz (BH4 kofaktör) eksikliği; küf kokusu, zekâ geriliği, açık ten (melanin azalır), egzama; tirozin esansiyel olur. BH4 eksikliğinde (dihidropteridin redüktaz) dopamin ve serotonin sentezi de bozulur.`,
      `Alkaptonüri: homogentizat oksidaz eksikliği; idrar bekleyince kararır, okronozis (kıkırdakta mavi-siyah pigment), artrit. Albinizm: tirozinaz eksikliği.`,
      `Akçaağaç şurubu idrar hastalığı: dallı zincirli α-keto asit dehidrojenaz (TPP bağımlı) eksikliği; lösin, izolösin, valin birikir; yenidoğanda ensefalopati.`,
      `Homosistinüri: sistatiyonin β-sentaz (B6) eksikliği; homosistein ve metiyonin artar, lens aşağı-içe kayar, marfanoid yapı, tromboz, zekâ geriliği; sistein esansiyel olur. Sistinüri: sistin, ornitin, lizin, arginin taşıyıcı bozukluğu → altıgen sistin taşları.`
    ] },
    { b: `Amino asitlerden özel ürünler`, m: [
      `Tirozin → DOPA (tirozin hidroksilaz, hız belirleyici, BH4) → dopamin (DOPA dekarboksilaz, B6) → noradrenalin (dopamin β-hidroksilaz; C vitamini, bakır) → adrenalin (PNMT, SAM; kortizol uyarır). Yıkım ürünleri: VMA (feokromositomada idrarda artar), HVA.`,
      `Triptofan → serotonin (BH4, B6) → melatonin; triptofandan niasin de yapılır (yaklaşık 60 mg → 1 mg). Serotonin yıkım ürünü 5-HİAA karsinoid sendromda artar.`,
      `Histidin → histamin (B6); glutamat → GABA (glutamat dekarboksilaz, B6); arginin → NO + sitrülin (NOS; NADPH, BH4); glisin + arginin + SAM → kreatin; glisin + süksinil-CoA → hem.`
    ] }
  ],
  formuller: [
    [`Transaminasyon`, `amino asit + α-KG <=> α-keto asit + glutamat`, `Koenzim: piridoksal fosfat.`],
    [`Ürenin azotları`, `1 N amonyaktan (karbamoil fosfat), 1 N aspartattan`, `Fumarat TCA'ya bağlanır (aspartat–argininosüksinat şantı).`]
  ],
  tuzaklar: [
    `OTC eksikliğinde orotik asit artar ama megaloblastik anemi olmaz; herediter orotik asidüride (UMP sentaz) megaloblastik anemi vardır, amonyak normaldir.`,
    `Fenilketonüride tirozin esansiyel olur; diyette fenilalanin kısıtlanırken tirozin eklenir.`,
    `Homosistinüride lens aşağı-içe, Marfan sendromunda yukarı-dışa kayar.`
  ],
  ornekler: [
    { m: `Protein alımından sonra kusma ve letarji gelişen 3 yaşındaki erkek çocukta kan amonyağı yüksek, BUN düşük, idrarda orotik asit artmış; megaloblastik anemi yok. Tanı nedir, orotik asit neden artar?`,
      a: [`Hiperamonyemi ve düşük BUN üre döngüsü bozukluğunu gösterir.`, `OTC çalışmayınca mitokondride biriken karbamoil fosfat sitozole çıkar ve pirimidin yolunda orotik aside dönüşür.`, `UMP sentaz sağlam olduğu için megaloblastik anemi görülmez; erkekte görülmesi X'e bağlı kalıtımla uyumludur.`],
      c: `Ornitin transkarbamoilaz eksikliği` }
  ],
  kartlar: [
    [`Transaminazların koenzimi?`, `Piridoksal fosfat (B6).`],
    [`CPS-I'in zorunlu aktivatörü?`, `N-asetilglutamat.`],
    [`Alkaptonüride eksik enzim?`, `Homogentizat oksidaz.`],
    [`MSUD'de biriken amino asitler?`, `Lösin, izolösin, valin.`],
    [`Feokromositomada idrarda artan metabolit?`, `Vanilmandelik asit (VMA) ve metanefrinler.`],
    [`Nitrik oksitin substratı?`, `Arginin (ürünler: NO + sitrülin).`]
  ],
  sorular: [
    { id: 'tus-aa-1', z: 3, m: `Protein alımından sonra kusma ve letarji gelişen 3 yaşındaki erkek çocukta kan amonyağı yüksek, BUN düşük ve idrarda orotik asit artmış bulunuyor; megaloblastik anemi yok. En olası enzim eksikliği aşağıdakilerden hangisidir?`, s: [`Karbamoil fosfat sentetaz I`, `Ornitin transkarbamoilaz`, `Arginaz`, `UMP sentaz`, `Argininosüksinat liyaz`], d: 1,
      c: `OTC eksikliğinde biriken karbamoil fosfat pirimidin yoluna kayar ve orotik asit artar. CPS-I eksikliğinde orotik asit artmaz; UMP sentaz eksikliğinde amonyak normal, megaloblastik anemi vardır.` },
    { id: 'tus-aa-2', z: 2, m: `Yenidoğan taramasında fenilalanin düzeyi yüksek bulunan bebeğin diyetinde aşağıdaki amino asitlerden hangisi koşullu esansiyel hâle gelir?`, s: [`Triptofan`, `Lösin`, `Tirozin`, `Sistein`, `Arginin`], d: 2,
      c: `Fenilalanin hidroksilaz tirozini fenilalaninden üretir; enzim eksik olunca tirozin diyetle alınmalıdır.` },
    { id: 'tus-aa-3', z: 2, m: `Bezlerindeki idrarın bekleyince siyaha döndüğü fark edilen bir bebek, ileri yaşlarda kulak kıkırdağında mavi-siyah renk değişikliği ve omurga artriti geliştiriyor. Eksik olan enzim aşağıdakilerden hangisidir?`, s: [`Fenilalanin hidroksilaz`, `Tirozinaz`, `Fumarilasetoasetat hidrolaz`, `Homogentizat oksidaz`, `Tirozin aminotransferaz`], d: 3,
      c: `Alkaptonüri: homogentizik asit birikir, idrarda havayla oksitlenip kararır; bağ dokusunda polimerleşerek okronozise ve dejeneratif artrite yol açar.` },
    { id: 'tus-aa-4', z: 3, m: `Uzun boylu, uzun parmaklı ve öğrenme güçlüğü olan 14 yaşındaki çocukta lensin aşağı-içe yer değiştirdiği ve derin ven trombozu geliştiği saptanıyor; plazma homosistein ve metiyonin düzeyleri yüksek. Tedavide aşağıdakilerden hangisi yer alır?`, s: [`Piridoksin (B6) ve metiyonini kısıtlı diyet`, `Fenilalanini kısıtlı diyet`, `Lösin kısıtlaması`, `Biyotin`, `Laktozsuz diyet`], d: 0,
      c: `Sistatiyonin β-sentaz eksikliği: enzim PLP bağımlıdır, hastaların bir kısmı yüksek doz B6'ya yanıt verir. Metiyonin kısıtlanır; sistein, folat, B12 ve betain eklenir.` },
    { id: 'tus-aa-5', z: 2, m: `Yenidoğanda emme güçlüğü, kusma, kas tonusunda dalgalanma ve idrarında yanık şeker kokusu var. Bu hastalıkta eksik olan enzim kompleksinin çalışması için aşağıdaki vitaminlerden hangisi gereklidir?`, s: [`Tiamin`, `Piridoksin`, `Biyotin`, `Kobalamin`, `Folat`], d: 0,
      c: `Akçaağaç şurubu idrar hastalığında eksik olan dallı zincirli α-keto asit dehidrojenaz, PDH ve α-KGDH gibi TPP (B1) ister; tiamine yanıtlı formlar vardır.` },
    { id: 'tus-aa-6', z: 2, m: `Paroksismal hipertansiyon atakları, baş ağrısı, terleme ve çarpıntısı olan hastada 24 saatlik idrarda artmış olarak bulunması en olası metabolit aşağıdakilerden hangisidir?`, s: [`5-hidroksiindol asetik asit`, `Vanilmandelik asit`, `Homogentizik asit`, `Orotik asit`, `Metilmalonik asit`], d: 1,
      c: `Feokromositoma katekolamin salgılar; noradrenalin ve adrenalin MAO ve COMT ile vanilmandelik aside (ve metanefrinlere) yıkılır. 5-HİAA karsinoid sendromda artar.` },
    { id: 'tus-aa-7', z: 2, m: `Karaciğer metastazı olan ince bağırsak nöroendokrin tümörlü hastada yüz kızarması, diyare ve güneş gören yerlerde pellagra benzeri dermatit gelişiyor. Dermatitin en olası nedeni aşağıdakilerden hangisidir?`, s: [`Tirozin eksikliği`, `Histamin fazlalığı`, `B12 emilim bozukluğu`, `Biyotin eksikliği`, `Triptofanın serotonin sentezine kayması sonucu niasin yapımının azalması`], d: 4,
      c: `Karsinoid tümör triptofanın büyük kısmını serotonine çevirir; triptofandan niasin sentezi azalır ve pellagra bulguları (dermatit, diyare, demans) ortaya çıkar.` },
    { id: 'tus-aa-8', z: 2, m: `Endotel hücresinde nitrik oksit sentezinde aşağıdakilerden hangisi substrat olarak kullanılır?`, s: [`Ornitin`, `Sitrülin`, `Glutamin`, `Arginin`, `Lizin`], d: 3,
      c: `Nitrik oksit sentaz arginini NADPH, {O2} ve BH4 ile NO ve sitrüline çevirir; NO düz kasta çözünür guanilil siklazı uyararak cGMP'yi artırır.` },
    { id: 'tus-aa-9', z: 3, m: `Hiperamonyeminin beyindeki toksik etkisini açıklayan temel biyokimyasal mekanizma aşağıdakilerden hangisidir?`, s: [`Amonyağın hemoglobine bağlanması`, `Beyinde üre sentezinin artması`, `α-ketoglutaratın glutamat ve glutamine çekilerek TCA döngüsünün yavaşlaması`, `Aspartatın birikmesi`, `Kreatin sentezinin artması`], d: 2,
      c: `Beyinde amonyak glutamat dehidrojenaz ve glutamin sentetazla temizlenir; bu sırada α-ketoglutarat tükenir, ATP üretimi düşer, astrositte glutamin ozmotik ödem yapar.` },
    { id: 'tus-aa-10', z: 2, m: `Tekrarlayan böbrek taşları olan hastanın idrar mikroskopisinde altıgen kristaller görülüyor ve siyanür–nitroprusid testi pozitif bulunuyor. Bu hastalıkta bozuk olan aşağıdakilerden hangisidir?`, s: [`Sistatiyonin β-sentaz`, `Sistin, ornitin, lizin ve arginin için tübüler taşıyıcı`, `Nötral amino asit taşıyıcısı`, `Ksantin oksidaz`, `Homogentizat oksidaz`], d: 1,
      c: `Sistinüride proksimal tübül ve bağırsaktaki dibazik amino asit taşıyıcısı bozuktur; az çözünen sistin altıgen taşlar oluşturur. Tedavi: bol sıvı, idrarı alkalileştirme.` }
  ]
});
