/* Tıp ve TUS · Tıbbi Biyokimya — Biyomoleküller, enzimler, karbonhidrat metabolizması */
HZ.konuTanim({
  id: 'tus-protein', alan: 'yapi', ad: 'Amino asitler, proteinler ve hemoglobin',
  giris: `Amino asitlerin sınıflandırılması ve izoelektrik nokta, protein yapı düzeyleri, kollajen ve hastalıkları, hemoglobin–miyoglobin ve oksijen bağlama.`,
  ozet: [
    { b: `Amino asitler`, m: [
      `Esansiyel amino asitler: fenilalanin, valin, treonin, triptofan, izolösin, metiyonin, histidin, lösin, lizin; arginin büyüme döneminde koşullu esansiyeldir.`,
      `Yalnız ketojenik olanlar lösin ve lizindir. Fenilalanin, tirozin, izolösin, triptofan ve treonin hem ketojenik hem glukojeniktir; diğerleri glukojeniktir.`,
      `Asidik: aspartat, glutamat. Bazik: lizin, arginin, histidin; histidinin yan zinciri (pK ≈ 6) fizyolojik pH'ta tampon görevi görür. Glisin kiral değildir; prolin α-heliksi bozar.`,
      `İzoelektrik nokta (pI), net yükün sıfır olduğu pH'tır: nötr formun iki yanındaki pKa değerlerinin ortalaması alınır. Glisin için pI = [[2,3 + 9,6|2]] ≈ 6,0.`
    ] },
    { b: `Protein yapısı ve kollajen`, m: [
      `Primer yapı peptit bağlarıyla bağlı dizidir; denatürasyon (ısı, üre, β-merkaptoetanol) sekonder, tersiyer ve kuaterner yapıyı bozar, peptit bağlarını koparmaz.`,
      `α-heliks: omurgadaki C=O ile dört kalıntı sonraki N–H arasında hidrojen bağı. β-tabaka: komşu zincirler arasında hidrojen bağı. Tersiyer yapıda disülfit, iyonik ve hidrofobik etkileşimler; kuaterner yapı alt birimlerin birleşmesidir (hemoglobin α2β2).`,
      `Kollajen (Gly–X–Y)n dizisidir; X çoğunlukla prolin, Y hidroksiprolin ya da hidroksilizindir. Prolil ve lizil hidroksilaz C vitamini ve {Fe^2+} ister (eksiklikte skorbüt); çapraz bağları bakır bağımlı lizil oksidaz kurar (Menkes'te bozulur).`,
      `Osteogenezis imperfekta: tip I kollajende çoğunlukla glisinin yerine başka amino asit geçmesi; tekrarlayan kırık, mavi sklera, işitme kaybı. Ehlers–Danlos: kollajen sentezi ya da işlenmesi bozuklukları; eklem hipermobilitesi, deride aşırı esneklik.`
    ] },
    { b: `Hemoglobin ve miyoglobin`, m: [
      `Miyoglobin tek zincirlidir, hiperbolik bağlama eğrisi verir, P50 ≈ 1 mmHg. Hemoglobin dört zincirlidir, kooperatif (sigmoid) eğri verir, P50 ≈ 26 mmHg.`,
      `Eğriyi sağa kaydırıp oksijen salımını kolaylaştıranlar: ↑{CO2}, ↑{H^+} (Bohr etkisi), ↑2,3-BPG, ↑sıcaklık. 2,3-BPG deoksihemoglobinin β zincirlerine bağlanır; HbF (α2γ2) 2,3-BPG'yi zayıf bağladığı için oksijene afinitesi yüksektir.`,
      `CO hemoglobine oksijenden yaklaşık 200 kat güçlü bağlanır: taşıma kapasitesini düşürür ve eğriyi sola kaydırır. Methemoglobinde demir {Fe^3+}'tür ve oksijen bağlayamaz.`,
      `Orak hücre anemisi: β zincirinin 6. pozisyonunda glutamat yerine valin; deoksi hâlde hidrofobik etkileşimle polimerleşme. HbC'de aynı pozisyonda glutamat yerine lizin vardır.`
    ] }
  ],
  formuller: [
    [`İzoelektrik nokta`, `pI = [[pK_1 + pK_2|2]]`, `Nötr formun iki yanındaki pKa değerleri kullanılır.`],
    [`Oksijen bağlama`, `sağa kayma ↔ P50 artar ↔ afinite azalır`, `P50: hemoglobinin %50 doyduğu pO₂.`]
  ],
  tuzaklar: [
    `Denatürasyonda peptit bağları kopmaz; primer yapı korunur.`,
    `2,3-BPG HbA'nın β zincirlerine bağlanır; γ zincirli HbF onu zayıf bağladığından fetal kanın oksijen afinitesi yüksektir.`,
    `CO zehirlenmesinde arteriyel pO₂ normal olabilir; düşen, oksijen içeriği ve oksihemoglobin doygunluğudur.`
  ],
  ornekler: [
    { m: `Aspartik asidin pKa değerleri: α-COOH 2,1; yan zincir COOH 3,9; α-{NH3^+} 9,8. İzoelektrik noktası kaçtır?`,
      a: [`Tam protonlanmış form +1 yüklüdür; α-COOH protonunu verince net yük 0 olur.`, `Yan zincir karboksili de iyonlaşınca yük −1'e düşer; nötr form 2,1 ile 3,9 arasındadır.`, `pI = [[2,1 + 3,9|2]] = 3,0.`],
      c: `pI = 3,0` },
    { m: `Kapalı odada sobadan zehirlenen hastanın oksihemoglobin ayrışma eğrisi ve oksijen taşıma kapasitesi nasıl değişir?`,
      a: [`CO hem bölgelerinin bir kısmını işgal eder: taşıma kapasitesi azalır.`, `Kalan hem bölgeleri oksijeni daha sıkı tutar: eğri sola kayar, dokuya salım güçleşir.`, `Bu yüzden anemiden daha ağır doku hipoksisi gelişir; tedavide %100 ya da hiperbarik oksijen verilir.`],
      c: `Kapasite azalır, eğri sola kayar.` }
  ],
  kartlar: [
    [`Yalnız ketojenik amino asitler?`, `Lösin ve lizin.`],
    [`Kollajende hidroksilasyon için gereken vitamin?`, `C vitamini (prolil ve lizil hidroksilaz).`],
    [`2,3-BPG artışı eğriyi hangi yöne kaydırır?`, `Sağa: P50 artar, dokuya oksijen salımı kolaylaşır.`],
    [`Orak hücre mutasyonu?`, `β zinciri 6. pozisyon: glutamat → valin.`],
    [`Miyoglobinin P50 değeri?`, `Yaklaşık 1 mmHg; hiperbolik eğri.`],
    [`Lizil oksidazın kofaktörü?`, `Bakır.`]
  ],
  sorular: [
    { id: 'tus-pr-1', z: 1, m: `Aşağıdaki amino asitlerden hangisi yalnızca ketojeniktir?`, s: [`Alanin`, `Fenilalanin`, `İzolösin`, `Valin`, `Lizin`], d: 4,
      c: `Yalnız ketojenik amino asitler lösin ve lizindir; fenilalanin ve izolösin hem ketojenik hem glukojenik, alanin ve valin glukojeniktir.` },
    { id: 'tus-pr-2', z: 2, m: `Lizinin pKa değerleri: α-COOH 2,2; α-{NH3^+} 9,0; ε-{NH3^+} 10,5. Lizinin izoelektrik noktası yaklaşık kaçtır?`, s: [`5,6`, `6,1`, `7,4`, `9,75`, `10,5`], d: 3,
      c: `Tam protonlanmış lizin +2'dir; 2,2'de +1, 9,0'da 0, 10,5'te −1 olur. Nötr formun iki yanındaki pKa değerleri 9,0 ve 10,5: pI = [[9,0 + 10,5|2]] = 9,75.` },
    { id: 'tus-pr-3', z: 3, m: `3500 m yüksekliğe çıkan bir dağcının eritrositlerinde birkaç gün içinde 2,3-bisfosfogliserat düzeyi artıyor. Bu değişikliğin sonucu aşağıdakilerden hangisidir?`, s: [`Hemoglobinin oksijen afinitesi artar, eğri sola kayar.`, `Dokulara oksijen salımı kolaylaşır, P50 artar.`, `HbF sentezi uyarılır.`, `2,3-BPG γ zincirlerine bağlanarak etki eder.`, `Bohr etkisi ortadan kalkar.`], d: 1,
      c: `2,3-BPG deoksihemoglobinin β zincirleri arasına bağlanıp T formunu kararlı kılar: afinite azalır, eğri sağa kayar, P50 artar ve dokuya oksijen salımı kolaylaşır.` },
    { id: 'tus-pr-4', z: 2, m: `Orak hücre anemisinde hemoglobin molekülündeki temel değişiklik aşağıdakilerden hangisidir?`, s: [`α zincirinin 6. pozisyonunda glisin yerine valin`, `β zincirinin 6. pozisyonunda glutamat yerine lizin`, `γ zinciri sentezinin artması`, `Hem demirinin {Fe^3+} hâline geçmesi`, `β zincirinin 6. pozisyonunda glutamat yerine valin`], d: 4,
      c: `HbS'de β6 glutamat → valin değişimi deoksi hâlde hidrofobik bir yama oluşturur ve hemoglobin polimerleşir. Glutamat → lizin HbC'dir.` },
    { id: 'tus-pr-5', z: 3, m: `Uzun süredir yalnızca konserve ve hazır gıdayla beslenen 64 yaşındaki erkekte diş eti kanaması, perifolliküler peteşiler, tirbuşon kıllar ve yara iyileşmesinde gecikme saptanıyor. Bu tablodaki temel biyokimyasal bozukluk hangi basamaktadır?`, s: [`Lizil oksidazla çapraz bağ oluşumu`, `Prokollajenin N-terminal ucunun kesilmesi`, `Kollajenin glikozilasyonu`, `Tropokollajenin hücre dışına salgılanması`, `Prolil ve lizil kalıntılarının hidroksilasyonu`], d: 4,
      c: `Skorbüt: C vitamini eksikliğinde prolil ve lizil hidroksilaz çalışmaz; hidroksilasyon olmadan kararlı üçlü sarmal ve çapraz bağ kurulamaz, damarlar kırılganlaşır.` },
    { id: 'tus-pr-6', z: 3, m: `Tekrarlayan kemik kırıkları, mavi sklera ve iletim tipi işitme kaybı olan 6 yaşındaki çocukta en olası moleküler bozukluk aşağıdakilerden hangisidir?`, s: [`Tip I kollajen geninde glisinin yerine başka amino asit geçmesi`, `Fibrillin-1 mutasyonu`, `Lizil hidroksilaz eksikliği`, `Elastin geninde delesyon`, `Tip IV kollajen mutasyonu`], d: 0,
      c: `Osteogenezis imperfekta çoğunlukla COL1A1/COL1A2'de glisin değişimleriyle oluşur; her üç kalıntıda bir bulunması gereken glisin bozulunca üçlü sarmal kurulamaz.` },
    { id: 'tus-pr-7', z: 2, m: `Karbon monoksit zehirlenmesinde aşağıdakilerden hangileri beklenir?`, o: [`Hemoglobinin oksijen taşıma kapasitesi azalır.`, `Oksihemoglobin ayrışma eğrisi sola kayar.`, `Arteriyel pO₂ belirgin olarak düşer.`], s: [`Yalnız I`, `Yalnız II`, `I ve II`, `II ve III`, `I, II ve III`], d: 2,
      c: `CO hem bölgelerini işgal ederek kapasiteyi düşürür ve kalan bölgelerin afinitesini artırır (sola kayma). Çözünmüş oksijeni gösteren arteriyel pO₂ ise genellikle normaldir.` },
    { id: 'tus-pr-8', z: 2, m: `Bir protein 8 M üre ve β-merkaptoetanolle muamele ediliyor. Aşağıdakilerden hangisi bu işlemle bozulmaz?`, s: [`Disülfit bağları`, `α-heliks yapısı`, `Alt birimler arası etkileşimler`, `Peptit bağları`, `Hidrofobik çekirdek`], d: 3,
      c: `Üre kovalent olmayan etkileşimleri, β-merkaptoetanol disülfit bağlarını bozar; peptit bağları (primer yapı) korunur.` },
    { id: 'tus-pr-9', z: 2, m: `Miyoglobin ile hemoglobin karşılaştırıldığında aşağıdakilerden hangisi miyoglobin için doğrudur?`, s: [`Sigmoid oksijen bağlama eğrisi gösterir.`, `2,3-BPG ile düzenlenir.`, `Düşük pO₂'de bile oksijene yüksek afinite gösterir.`, `Bohr etkisi belirgindir.`, `Dört alt birimden oluşur.`], d: 2,
      c: `Miyoglobin tek zincirlidir, kooperatiflik göstermez; P50 ≈ 1 mmHg olduğundan kasta düşük pO₂'de bile oksijeni tutar ve depolar.` }
  ]
});

HZ.konuTanim({
  id: 'tus-enzim', alan: 'yapi', ad: 'Enzimler ve enzim kinetiği',
  giris: `Michaelis–Menten ve Lineweaver–Burk, inhibisyon türleri, allosterik ve kovalent düzenleme, izoenzimler ve klinik enzimler.`,
  ozet: [
    { b: `Kinetik`, m: [
      `Michaelis–Menten: v = [[V_{max}[S]|K_m + [S]]]. Km, hızın Vmax/2 olduğu substrat derişimidir; düşük Km yüksek afinite demektir. Km enzim miktarına bağlı değildir, Vmax enzim miktarıyla artar.`,
      `Lineweaver–Burk (1/v – 1/[S]) grafiğinde y-kesişimi 1/Vmax, x-kesişimi −1/Km, eğim Km/Vmax'tır.`,
      `Allosterik enzimler sigmoid kinetik gösterir (PFK-1, aspartat transkarbamoilaz); yolların hız belirleyen basamaklarını çoğunlukla bunlar katalizler.`
    ] },
    { b: `İnhibisyon`, m: [
      `Kompetitif: aktif bölge için substratla yarışır; görünür Km artar, Vmax değişmez, yüksek [S] ile aşılır. Örnekler: metotreksat (DHFR), statinler (HMG-CoA redüktaz), fomepizol (alkol dehidrojenaz).`,
      `Nonkompetitif: aktif bölge dışına bağlanır; Vmax azalır, Km değişmez; Lineweaver–Burk doğruları x ekseninde kesişir.`,
      `Unkompetitif: yalnız enzim–substrat kompleksine bağlanır; Km ve Vmax birlikte azalır, doğrular paraleldir.`,
      `Geri dönüşsüz inhibisyon: aspirin (COX asetilasyonu), organofosfatlar (asetilkolinesteraz), penisilin (transpeptidaz).`
    ] },
    { b: `Düzenleme ve klinik enzimler`, m: [
      `Kovalent düzenleme: glukagon/adrenalin–PKA fosforilasyonu, insülinin uyardığı fosfatazlarla defosforilasyon. Zimojen aktivasyonu: tripsinojen enteropeptidazla tripsine çevrilir, tripsin diğer zimojenleri açar.`,
      `İzoenzimler: CK-MB kalp, CK-MM iskelet kası, CK-BB beyin; LDH1 kalp ve eritrosit, LDH5 karaciğer ve kas. Miyokard hasarının en duyarlı ve özgül belirteci troponindir (enzim değildir); CK-MB 2–3 günde normale döndüğü için reinfarktüsü göstermede işe yarar.`,
      `ALT karaciğere daha özgüldür; AST/ALT > 2 alkolik karaciğer hasarını düşündürür (piridoksal fosfat eksikliği ALT'yi daha çok düşürür). ALP ile GGT'nin birlikte yükselmesi kolestaz; pankreatitte lipaz amilazdan özgüldür.`
    ] }
  ],
  formuller: [
    [`Michaelis–Menten`, `v = [[V_{max}[S]|K_m + [S]]]`, `[S] = Km iken v = Vmax/2.`],
    [`Kompetitif inhibitörde görünür Km`, `K_m' = K_m (1 + [[[I]|K_i]])`, `Vmax değişmez.`],
    [`Lineweaver–Burk`, `[[1|v]] = [[K_m|V_{max}]] * [[1|[S]]] + [[1|V_{max}]]`, `x-kesişimi −1/Km, y-kesişimi 1/Vmax.`]
  ],
  tuzaklar: [
    `Kompetitif inhibisyonda Vmax değişmez; yeterince substrat eklenince aynı Vmax'a ulaşılır.`,
    `Km afinite ölçüsüdür ve enzim miktarından bağımsızdır; Vmax enzim miktarıyla doğru orantılıdır.`,
    `Troponin enzim değildir; CK-MB'nin değeri erken normale dönmesidir (reinfarktüs).`
  ],
  ornekler: [
    { m: `Km = 2 mM ve Vmax = 120 µmol/dk olan bir enzim için [S] = 6 mM iken başlangıç hızı kaçtır?`,
      a: [`v = [[V_{max}[S]|K_m + [S]]] = [[120 * 6|2 + 6]]`, `v = [[720|8]] = 90 µmol/dk (Vmax'ın %75'i).`],
      c: `90 µmol/dk` },
    { m: `Bir inhibitör varlığında Vmax değişmiyor, görünür Km iki katına çıkıyor. İnhibisyon türünü ve [I] ile Ki ilişkisini bulun.`,
      a: [`Vmax değişmeyip Km artıyorsa inhibisyon kompetitiftir.`, `K_m' = K_m(1 + [I]/K_i) = 2K_m → [I]/K_i = 1.`, `İnhibitör derişimi Ki'ye eşittir.`],
      c: `Kompetitif; [I] = Ki` }
  ],
  kartlar: [
    [`Km'nin anlamı?`, `Hızın Vmax/2 olduğu substrat derişimi; düşük Km yüksek afinite.`],
    [`Nonkompetitif inhibisyonda Km ve Vmax?`, `Km değişmez, Vmax azalır.`],
    [`Unkompetitif inhibisyonda Lineweaver–Burk doğruları?`, `Paralel.`],
    [`Tripsinojeni aktive eden enzim?`, `Enteropeptidaz (enterokinaz).`],
    [`Reinfarktüsü göstermede tercih edilen enzim?`, `CK-MB (2–3 günde normale döner).`],
    [`Statinlerin inhibisyon tipi?`, `HMG-CoA redüktazın kompetitif inhibisyonu.`]
  ],
  sorular: [
    { id: 'tus-en-1', z: 2, m: `Km değeri 4 mM olan bir enzimin Vmax değeri 200 µmol/dk'dır. Substrat derişimi 12 mM iken başlangıç hızı kaç µmol/dk olur?`, s: [`50`, `100`, `133`, `150`, `200`], d: 3,
      c: `v = [[200 * 12|4 + 12]] = [[2400|16]] = 150 µmol/dk. [S] = 3Km olduğunda hız Vmax'ın 3/4'üdür.` },
    { id: 'tus-en-2', z: 2, m: `Lineweaver–Burk grafiğinde inhibitörlü ve inhibitörsüz doğrular y ekseninde kesişiyor. Bu inhibitör için aşağıdakilerden hangisi doğrudur?`, s: [`Vmax'ı azaltır, Km'yi değiştirmez.`, `Km ve Vmax'ı aynı oranda azaltır.`, `Görünür Km'yi artırır, Vmax'ı değiştirmez.`, `Enzime kovalent olarak bağlanır.`, `Yalnız enzim–substrat kompleksine bağlanır.`], d: 2,
      c: `Ortak y-kesişimi (1/Vmax) Vmax'ın değişmediğini, eğimin artması görünür Km'nin arttığını gösterir: kompetitif inhibisyon.` },
    { id: 'tus-en-3', z: 3, m: `Kaçak içki içtikten 18 saat sonra bulanık görme ve ağır metabolik asidozla getirilen hastaya fomepizol başlanıyor. Fomepizolün etki mekanizması aşağıdakilerden hangisidir?`, s: [`Aldehit dehidrojenazı geri dönüşsüz inhibe eder.`, `Alkol dehidrojenazı kompetitif olarak inhibe eder.`, `Formik asidin böbrekten atılımını artırır.`, `Folat bağımlı formik asit yıkımını hızlandırır.`, `Sitokrom oksidazı uyarır.`], d: 1,
      c: `Metanolün zararlı ürünleri (formaldehit, formik asit) alkol dehidrojenazla başlar; fomepizol bu enzimi kompetitif inhibe eder, metanol böbrekten ve diyalizle uzaklaştırılır.` },
    { id: 'tus-en-4', z: 2, m: `Aşağıdaki ilaçlardan hangisi hedef enzimini kovalent bağla geri dönüşsüz olarak inhibe eder?`, s: [`Metotreksat`, `Atorvastatin`, `Fomepizol`, `Trimetoprim`, `Aspirin`], d: 4,
      c: `Aspirin siklooksijenazın serin kalıntısını asetiller; trombositte etki trombosit ömrü boyunca sürer. Diğerleri kompetitif inhibitördür.` },
    { id: 'tus-en-5', z: 2, m: `Akut miyokard infarktüsü nedeniyle izlenen hastada 4. gün yeniden göğüs ağrısı başlıyor. Reinfarktüsü göstermek için en uygun belirteç aşağıdakilerden hangisidir?`, s: [`Troponin I`, `CK-MB`, `LDH1`, `Miyoglobin`, `AST`], d: 1,
      c: `Troponinler 7–10 gün yüksek kalır; CK-MB 48–72 saatte normale döndüğü için 4. günde yeniden yükselmesi yeni bir infarktüsü gösterir.` },
    { id: 'tus-en-6', z: 3, m: `Kronik alkol kullanan 52 yaşındaki erkekte AST 240 U/L, ALT 95 U/L ve GGT 410 U/L bulunuyor. AST/ALT oranının 2'den büyük olmasının en önemli biyokimyasal nedeni aşağıdakilerden hangisidir?`, s: [`Piridoksal fosfat eksikliğinin ALT aktivitesini daha çok azaltması`, `ALT'nin yalnız böbrekte bulunması`, `AST'nin yarı ömrünün ALT'den kısa olması`, `Alkolün ALT'yi doğrudan aktive etmesi`, `GGT'nin AST'ye dönüşmesi`], d: 0,
      c: `Alkoliklerde PLP (B6) eksikliği sık görülür; ALT bu koenzim eksikliğinden AST'den daha fazla etkilenir. Alkol ayrıca mitokondriyal AST salınımını artırır.` },
    { id: 'tus-en-7', z: 2, m: `Doğuştan enteropeptidaz (enterokinaz) eksikliği olan bir bebekte aşağıdaki zimojenlerden hangisinin aktivasyonu doğrudan bozulur?`, s: [`Pepsinojen`, `Prolipaz`, `Amilaz`, `Laktaz`, `Tripsinojen`], d: 4,
      c: `Enteropeptidaz tripsinojeni tripsine çevirir; tripsin de kimotripsinojen, proelastaz ve prokarboksipeptidazları açar. Bu yüzden eksiklikte protein sindirimi ağır bozulur.` },
    { id: 'tus-en-8', z: 3, m: `Km değeri 2 mM olan bir enzimin kompetitif inhibitörü için Ki = 0,5 mM'dir. 1 mM inhibitör varlığında görünür Km kaç mM olur?`, s: [`1`, `2`, `4`, `6`, `8`], d: 3,
      c: `K_m' = K_m(1 + [[[I]|K_i]]) = 2 * (1 + [[1|0,5]]) = 2 * 3 = 6 mM.` },
    { id: 'tus-en-9', z: 2, m: `Aşağıdakilerden hangisi allosterik enzimlerin özelliklerinden biri değildir?`, s: [`Sigmoid hız–substrat eğrisi`, `Birden fazla alt birim`, `Michaelis–Menten kinetiğine birebir uyma`, `Efektörlerin aktif bölge dışına bağlanması`, `Yolların hız belirleyen basamaklarında bulunma`], d: 2,
      c: `Allosterik enzimler kooperatif davranır ve sigmoid eğri verir; hiperbolik Michaelis–Menten kinetiğine uymazlar.` }
  ]
});

HZ.konuTanim({
  id: 'tus-kh', alan: 'metab1', ad: 'Karbonhidrat metabolizması',
  giris: `Glikoliz ve düzenlenmesi, glukoneogenez, glikojen metabolizması ve depo hastalıkları, pentoz fosfat yolu, fruktoz ve galaktoz bozuklukları.`,
  ozet: [
    { b: `Glikoliz ve düzenleme`, m: [
      `Heksokinaz (düşük Km, glukoz-6-fosfatla inhibe) çoğu dokuda; glukokinaz (yüksek Km, glukoz-6-fosfatla inhibe olmaz, insülinle indüklenir) karaciğer ve pankreas β hücresindedir; β hücresinde glukoz algılayıcısıdır.`,
      `Hız belirleyen basamak PFK-1'dir: fruktoz-2,6-bisfosfat ve AMP aktive, ATP ve sitrat inhibe eder. İnsülin fruktoz-2,6-bisfosfatı artırır, glukagon azaltır.`,
      `Piruvat kinaz fruktoz-1,6-bisfosfatla aktive olur, karaciğerde glukagonla (fosforilasyon) inhibe edilir. Eksikliğinde eritrositte ATP düşer, 2,3-BPG artar: hemolitik anemi.`,
      `Eritrositte mitokondri yoktur; enerji yalnız anaerobik glikolizden gelir ve laktat oluşur. Arsenat ve 2,3-BPG şantı net ATP'yi azaltır.`
    ] },
    { b: `Glukoneogenez ve glikojen`, m: [
      `Glikolizi atlayan dört enzim: piruvat karboksilaz (mitokondri, biyotin, asetil-CoA ile aktive), PEPCK, fruktoz-1,6-bisfosfataz (fruktoz-2,6-bisfosfat ve AMP inhibe eder), glukoz-6-fosfataz (karaciğer ve böbrek; kasta yoktur).`,
      `Substratlar: laktat (Cori döngüsü), alanin (glukoz–alanin döngüsü), gliserol ve tek karbonlu yağ asitlerinden gelen propiyonil-CoA. Çift karbonlu yağ asitleri net glukoz veremez (asetil-CoA).`,
      `Glikojen sentaz (UDP-glukoz) insülinle defosforile edilip aktive olur; glikojen fosforilaz (PLP) glukagon ve adrenalinle fosforile edilip aktive olur. Kasta AMP ve {Ca^2+} de fosforilazı uyarır.`,
      `Depo hastalıkları: von Gierke (glukoz-6-fosfataz) ağır açlık hipoglisemisi, laktik asidoz, hiperürisemi, hiperlipidemi, hepatomegali; Pompe (lizozomal asit α-glukozidaz) kardiyomegali, hipotoni; Cori (dallanma yıkıcı enzim) hafif hipoglisemi, laktat normal; McArdle (kas fosforilazı) egzersizle kramp ve miyoglobinüri, egzersizde laktat artmaz.`
    ] },
    { b: `Pentoz fosfat yolu, fruktoz ve galaktoz`, m: [
      `Pentoz fosfat yolunun hız belirleyicisi G6PD'dir; NADPH (glutatyon redüksiyonu, yağ asidi ve steroid sentezi, solunum patlaması) ve riboz-5-fosfat üretir. Transketolaz TPP (B1) ister.`,
      `G6PD eksikliği X'e bağlıdır: oksidan stresle (bakla, primakin, sülfonamidler, enfeksiyon) hemoliz; Heinz cisimcikleri ve ısırılmış hücreler.`,
      `Herediter fruktoz intoleransı (aldolaz B): fruktoz ya da sakkaroz alımından sonra kusma, hipoglisemi, karaciğer hasarı; fruktoz-1-fosfat birikir ve hücre içi fosfat tükenir. Esansiyel fruktozüri (fruktokinaz) zararsızdır.`,
      `Klasik galaktozemi (GALT): katarakt, sarılık, hepatomegali, E. coli sepsisi, zekâ geriliği; galaktokinaz eksikliğinde yalnız katarakt görülür (aldoz redüktazla galaktitol birikimi).`
    ] }
  ],
  formuller: [
    [`Anaerobik glikoliz`, `glukoz -> 2 laktat + 2 ATP`, `NADH laktat dehidrojenazla yeniden NAD⁺'ye çevrilir.`],
    [`Aerobik verim`, `glukoz -> 30–32 ATP`, `Sitozolik NADH'nin mekiğine göre değişir.`]
  ],
  tuzaklar: [
    `Kasta glukoz-6-fosfataz yoktur; kas glikojeni kan glukozuna katkı vermez, kasın kendi enerjisine gider.`,
    `Glukagon karaciğerde fosforilasyonla glikojen fosforilazı aktive eder; glikojen sentazı ve piruvat kinazı inaktive eder.`,
    `Galaktokinaz eksikliğinde ağır sistemik bulgu olmaz; yalnız katarakt görülür.`
  ],
  ornekler: [
    { m: `Altı aylık bebekte beslenme aralarında hipoglisemik nöbetler, belirgin hepatomegali, laktik asidoz ve hiperürisemi var. Glukagon verildiğinde kan glukozu yükselmiyor, laktat artıyor. Kusurlu enzim hangisidir?`,
      a: [`Glukagona yanıtsızlık glikojenin parçalanıp glukoza dönüşemediğini gösterir.`, `Glukoz-6-fosfat glukoza çevrilemeyince glikolize kayar: laktat ve ürik asit (pentoz yolu ve ATP yıkımı) artar.`, `Karaciğer ve böbrek büyür: glukoz-6-fosfataz eksikliği.`],
      c: `Glukoz-6-fosfataz (tip I, von Gierke)` }
  ],
  kartlar: [
    [`Glikolizin hız belirleyen enzimi ve en güçlü aktivatörü?`, `PFK-1; fruktoz-2,6-bisfosfat.`],
    [`Glukoneogenezde biyotin isteyen enzim?`, `Piruvat karboksilaz.`],
    [`McArdle hastalığında egzersizde laktat?`, `Artmaz (kas glikojen fosforilazı eksik).`],
    [`G6PD eksikliğinde periferik yaymada?`, `Heinz cisimcikleri, ısırılmış hücreler.`],
    [`Herediter fruktoz intoleransında eksik enzim?`, `Aldolaz B.`],
    [`Galaktozemide kataraktın nedeni?`, `Aldoz redüktazla oluşan galaktitol.`]
  ],
  sorular: [
    { id: 'tus-kh-1', z: 3, m: `Glukoz-6-fosfataz eksikliğinde aşağıdakilerden hangileri beklenir?`, o: [`Laktik asidoz`, `Hiperürisemi`, `Glukagon verilince belirgin hiperglisemi`], s: [`Yalnız I`, `Yalnız II`, `I ve II`, `II ve III`, `I, II ve III`], d: 2,
      c: `Glukoz-6-fosfat serbest glukoza çevrilemez; glikolize kayıp laktat artar, ATP yıkımı ve pentoz yolunun artmasıyla ürik asit yükselir. Glukagon glukozu yükseltemez.` },
    { id: 'tus-kh-2', z: 3, m: `Egzersizle başlayan kas krampları ve egzersizden sonra koyu renkli idrarı olan 22 yaşındaki erkekte iskemik ön kol egzersiz testinde venöz laktat yükselmiyor, amonyak yükseliyor. En olası enzim eksikliği aşağıdakilerden hangisidir?`, s: [`Kas glikojen fosforilazı`, `Glukoz-6-fosfataz`, `Lizozomal asit α-glukozidaz`, `Dallanma yıkıcı enzim`, `Karaciğer glikojen fosforilazı`], d: 0,
      c: `McArdle hastalığı (tip V): kas glikojeni yıkılamadığı için egzersizde glikoliz ve laktat artmaz; kas hasarı miyoglobinüriye yol açar.` },
    { id: 'tus-kh-3', z: 2, m: `Sıtma profilaksisi için primakin başlanan erkek hastada birkaç gün sonra sarılık ve koyu renkli idrar gelişiyor; periferik yaymada Heinz cisimcikleri görülüyor. Eksik olan enzimin doğrudan ürettiği ve hücreyi oksidan hasardan koruyan molekül aşağıdakilerden hangisidir?`, s: [`ATP`, `2,3-BPG`, `NADH`, `Laktat`, `NADPH`], d: 4,
      c: `G6PD eksikliğinde NADPH üretilemez; glutatyon indirgenmiş hâlde tutulamaz, oksidan stres hemoglobini çöktürür (Heinz cisimciği) ve hemoliz olur.` },
    { id: 'tus-kh-4', z: 3, m: `Altı aylık bebekte meyve suyu ve şekerli mama başlandıktan sonra kusma, terleme, letarji ve hipoglisemi gelişiyor; idrarda indirgen madde pozitif, glukoz oksidaz testi negatif. Kusurlu enzim aşağıdakilerden hangisidir?`, s: [`Fruktokinaz`, `Aldolaz B`, `Galaktoz-1-fosfat üridiltransferaz`, `Laktaz`, `Glukoz-6-fosfataz`], d: 1,
      c: `Herediter fruktoz intoleransı: fruktoz-1-fosfat birikip fosfatı tüketir, glikojenoliz ve glukoneogenez durur, hipoglisemi gelişir. Fruktokinaz eksikliği belirtisizdir.` },
    { id: 'tus-kh-5', z: 2, m: `Anne sütüyle beslenen yenidoğanda sarılık, kusma, hepatomegali ve bilateral katarakt gelişiyor; kan kültüründe E. coli üretiliyor. Tedavide ilk yapılması gereken aşağıdakilerden hangisidir?`, s: [`Fruktozun diyetten çıkarılması`, `Biyotin desteği`, `Sık aralıklarla çiğ mısır nişastası`, `Laktoz ve galaktozun diyetten çıkarılması`, `Protein kısıtlaması`], d: 3,
      c: `Klasik galaktozemi (GALT eksikliği): galaktoz-1-fosfat ve galaktitol birikir. Anne sütü ve laktozlu mamalar kesilip laktozsuz (soya bazlı) mamaya geçilir.` },
    { id: 'tus-kh-6', z: 2, m: `Aşağıdakilerden hangisi karaciğerde glikolizi uyarırken glukoneogenezi baskılar?`, s: [`Fruktoz-2,6-bisfosfat`, `Asetil-CoA`, `Sitrat`, `Glukagon`, `ATP`], d: 0,
      c: `Fruktoz-2,6-bisfosfat PFK-1'i aktive, fruktoz-1,6-bisfosfatazı inhibe eder. İnsülin düzeyini artırır, glukagon azaltır. Asetil-CoA piruvat karboksilazı aktive eder (glukoneogenez lehine).` },
    { id: 'tus-kh-7', z: 2, m: `Aşağıdakilerden hangisi insanda net glukoz sentezi için substrat olamaz?`, s: [`Laktat`, `Alanin`, `Gliserol`, `Propiyonil-CoA`, `Palmitat`], d: 4,
      c: `Palmitat yalnız asetil-CoA verir; piruvat dehidrojenaz geri dönüşsüz olduğu ve TCA'da iki karbon {CO2} olarak kaybedildiği için net glukoz oluşmaz. Propiyonil-CoA süksinil-CoA'ya dönüşür.` },
    { id: 'tus-kh-8', z: 3, m: `Kronik hemolitik anemisi olan bir çocukta eritrosit 2,3-BPG düzeyinin yüksek, ATP düzeyinin düşük olduğu saptanıyor. En olası enzim eksikliği aşağıdakilerden hangisidir?`, s: [`Heksokinaz`, `Glukoz-6-fosfat dehidrojenaz`, `Piruvat kinaz`, `Glutatyon redüktaz`, `Laktat dehidrojenaz`], d: 2,
      c: `Piruvat kinaz eksikliğinde enzimden önceki ara ürünler (1,3-BPG → 2,3-BPG) birikir, son basamağın ATP'si üretilemez. Heksokinaz eksikliğinde 2,3-BPG düşer.` },
    { id: 'tus-kh-9', z: 2, m: `Glukokinaz için aşağıdakilerden hangisi doğrudur?`, s: [`Glukoz-6-fosfat tarafından güçlü biçimde inhibe edilir.`, `Pankreas β hücrelerinde glukoz algılayıcısı olarak çalışır.`, `Km değeri heksokinazdan düşüktür.`, `Eritrositte glikolizin ilk enzimidir.`, `Glukagonla indüklenir.`], d: 1,
      c: `Glukokinazın Km'si yüksektir (≈10 mM); kan glukozu yükseldikçe hızı artar ve β hücresinde insülin salgısını glukoz derişimine bağlar. MODY 2'de bu enzim bozuktur.` },
    { id: 'tus-kh-10', z: 3, m: `Dört aylık bebekte ağır hipotoni, makroglossi ve kardiyomegali var; kan glukozu normal. Kas biyopsisinde lizozomlarda glikojen birikimi görülüyor. En olası enzim eksikliği aşağıdakilerden hangisidir?`, s: [`Lizozomal asit α-1,4-glukozidaz`, `Kas glikojen fosforilazı`, `Glukoz-6-fosfataz`, `Dallandırıcı enzim`, `Dallanma yıkıcı enzim`], d: 0,
      c: `Pompe hastalığı (tip II) lizozomal bir depo hastalığıdır; sitozolik glikojen yıkımı normal olduğundan hipoglisemi görülmez, kalp ve iskelet kası tutulur.` }
  ]
});
