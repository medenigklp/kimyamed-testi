/* Tıp ve TUS · Tıbbi Biyokimya — Moleküler biyoloji, hormonlar, klinik biyokimya */
HZ.konuTanim({
  id: 'tus-molekuler', alan: 'molekuler', ad: 'Moleküler biyoloji: replikasyon, onarım, transkripsiyon, translasyon',
  giris: `DNA replikasyonu ve onarım yolları, transkripsiyon ve mRNA işlenmesi, translasyon ve onu hedefleyen toksin ve antibiyotikler, mutasyon tipleri, imprinting ve laboratuvar teknikleri.`,
  ozet: [
    { b: `Replikasyon ve DNA onarımı`, m: [
      `Replikasyon yarı korunumludur ve 5'→3' yönünde ilerler. Helikaz zinciri açar, primaz RNA primeri koyar; prokaryotta DNA polimeraz III sentezler, DNA polimeraz I primeri çıkarıp boşluğu doldurur (5'→3' ekzonükleaz), ligaz birleştirir. 3'→5' ekzonükleaz aktivitesi hata düzeltmedir.`,
      `Topoizomerazlar süper sarmalı giderir: florokinolonlar bakteri DNA giraz ve topoizomeraz IV'ü, etoposid insan topoizomeraz II'yi, irinotekan ve topotekan topoizomeraz I'i inhibe eder. Telomeraz kendi RNA kalıbıyla telomerleri uzatan bir ters transkriptazdır.`,
      `Yanlış eşleşme onarımı (MSH2, MLH1): bozukluğunda Lynch sendromu, mikrosatellit instabilitesi. Nükleotid eksizyon onarımı UV'nin oluşturduğu timin dimerlerini keser: kseroderma pigmentozum. Baz eksizyon onarımı (glikozilaz) deaminasyon ve oksidasyon hasarını onarır.`,
      `Çift zincir kırıkları homolog rekombinasyonla (BRCA1, BRCA2) ya da homolog olmayan uç birleştirmeyle onarılır. Fanconi anemisinde zincirler arası çapraz bağlar onarılamaz.`
    ] },
    { b: `Transkripsiyon ve translasyon`, m: [
      `RNA polimeraz I rRNA, II mRNA, III tRNA ve 5S rRNA yapar; α-amanitin (Amanita phalloides) RNA polimeraz II'yi inhibe eder. Bakterilerde tek RNA polimeraz vardır; rifampin onu inhibe eder.`,
      `mRNA işlenmesi: 5' uca 7-metilguanozin şapka, 3' uca poli-A kuyruk (AAUAAA sinyali); intronları snRNP'ler (spliceozom) çıkarır; SLE'deki anti-Smith antikorları snRNP'lere yöneliktir.`,
      `Başlama kodonu AUG (metiyonin; bakteride formilmetiyonin), durdurma kodonları UAA, UAG, UGA. Aminoasil-tRNA sentetaz doğru amino asidi tRNA'ya ATP harcayarak bağlar. Prokaryot ribozomu 70S (30S + 50S), ökaryot ribozomu 80S (40S + 60S).`,
      `Difteri toksini ve Pseudomonas ekzotoksin A eEF-2'yi ADP-riboziller; Shiga toksini ve risin 60S alt birimdeki 28S rRNA'dan adenin çıkarır. Aminoglikozidler (30S, yanlış okuma), tetrasiklinler (30S, aminoasil-tRNA'nın A bölgesine bağlanmasını engeller), kloramfenikol (50S, peptidil transferaz), makrolidler (50S, translokasyon), linezolid (50S, başlama kompleksi).`,
      `Golgide lizozomal enzimlere mannoz-6-fosfat eklenir (N-asetilglukozamin-1-fosfotransferaz); eksikliğinde I-hücre hastalığı: enzimler hücre dışına salınır, plazmada artar.`
    ] },
    { b: `Mutasyonlar, gen düzenlenmesi ve teknikler`, m: [
      `Nokta mutasyonları: sessiz, yanlış anlamlı (orak hücre: β-globinde Glu6Val), anlamsız (erken durdurma kodonu). Çerçeve kayması 3'ün katı olmayan ekleme ya da silinmeyle olur: Duchenne kas distrofisi; Becker'de okuma çerçevesi korunur, tablo hafiftir.`,
      `Trinükleotid tekrar hastalıkları ve antisipasyon: Huntington (CAG), frajil X (CGG), miyotonik distrofi (CTG), Friedreich ataksisi (GAA).`,
      `Epigenetik: CpG adalarının metilasyonu ve histon deasetilasyonu (HDAC) geni susturur, histon asetilasyonu (HAT) transkripsiyonu artırır. İmprinting: 15q11–q13'te babasal allel yoksa Prader–Willi, annesel allel (UBE3A) yoksa Angelman sendromu.`,
      `Lac operonu: allolaktoz represörü ayırır; glukoz azalınca cAMP–CAP kompleksi transkripsiyonu artırır. Teknikler: PCR (denatürasyon ≈ 95 °C, bağlanma, uzama 72 °C, Taq polimeraz), Southern (DNA), Northern (RNA), Western (protein), FISH, mikrodizin, CRISPR–Cas9.`
    ] }
  ],
  formuller: [
    [`Chargaff kuralı (çift zincirli DNA)`, `%A = %T; %G = %C; %A + %G = %50`, `Tek zincirli DNA ve RNA'da geçerli değildir.`],
    [`PCR'de çoğalma`, `kopya sayısı = başlangıç * 2^n`, `n: döngü sayısı (ideal verimde).`]
  ],
  tuzaklar: [
    `Difteri toksini eEF-2'yi (translasyon durur), kolera toksini Gs'yi (cAMP artar) ADP-riboziller; ikisi karıştırılmamalıdır.`,
    `DNA polimeraz I'in 5'→3' ekzonükleaz aktivitesi primeri çıkarır; 3'→5' ekzonükleaz aktivitesi hata düzeltmedir.`,
    `Duchenne ve Becker aynı gende (distrofin) olur; ağırlık farkını okuma çerçevesinin kayıp kaymaması belirler.`
  ],
  ornekler: [
    { m: `Kalıp zinciri 3'-TAC GGA CTT ATT-5' olan DNA bölümünden yapılan mRNA ve peptit nedir?`,
      a: [`mRNA kalıba tamamlayıcı ve ters yönlüdür, T yerine U gelir: 5'-AUG CCU GAA UAA-3'.`, `Kodonlar: AUG metiyonin (başlama), CCU prolin, GAA glutamat, UAA durdurma.`, `Peptit N ucundan C ucuna: Met–Pro–Glu.`],
      c: `mRNA 5'-AUG CCU GAA UAA-3'; peptit Met–Pro–Glu` }
  ],
  kartlar: [
    [`α-amanitinin inhibe ettiği enzim?`, `RNA polimeraz II.`],
    [`Kseroderma pigmentozumda bozuk onarım yolu?`, `Nükleotid eksizyon onarımı.`],
    [`Lynch sendromunda bozuk onarım yolu?`, `Yanlış eşleşme onarımı (MSH2, MLH1).`],
    [`Difteri toksininin hedefi?`, `eEF-2 (ADP-ribozilasyon).`],
    [`I-hücre hastalığında eklenemeyen işaret?`, `Mannoz-6-fosfat.`],
    [`Frajil X sendromundaki tekrar dizisi?`, `CGG.`]
  ],
  sorular: [
    { id: 'tus-mb-1', z: 2, m: `Güneş gören deride erken yaşta çok sayıda bazal hücreli karsinom ve melanom gelişen çocuğun fibroblastlarında UV ışınının oluşturduğu timin dimerleri onarılamıyor. Bozuk olan onarım mekanizması aşağıdakilerden hangisidir?`, s: [`Yanlış eşleşme onarımı`, `Nükleotid eksizyon onarımı`, `Baz eksizyon onarımı`, `Homolog rekombinasyon`, `Homolog olmayan uç birleştirme`], d: 1,
      c: `Kseroderma pigmentozum: hasarlı bölgeyi tanıyıp bir oligonükleotit olarak kesen nükleotid eksizyon onarımı (XP genleri) bozuktur.` },
    { id: 'tus-mb-2', z: 3, m: `42 yaşında sağ kolon kanseri tanısı alan hastanın annesinde endometriyum, dayısında kolon kanseri öyküsü var; tümör dokusunda mikrosatellit instabilitesi saptanıyor. En olası germ hattı mutasyonu aşağıdaki genlerin hangisindedir?`, s: [`APC`, `BRCA2`, `KRAS`, `MLH1`, `RB1`], d: 3,
      c: `Lynch sendromu (HNPCC): yanlış eşleşme onarım genlerinde (MLH1, MSH2) germ hattı mutasyonu; tekrarlayan dizilerde hatalar birikir (mikrosatellit instabilitesi).` },
    { id: 'tus-mb-3', z: 2, m: `Ormandan topladığı mantarları yedikten 12 saat sonra kusma ve diyare, birkaç gün içinde akut karaciğer yetmezliği gelişen hastada sorumlu toksinin inhibe ettiği enzim aşağıdakilerden hangisidir?`, s: [`RNA polimeraz II`, `RNA polimeraz I`, `RNA polimeraz III`, `DNA polimeraz δ`, `Ribozomal peptidil transferaz`], d: 0,
      c: `Amanita phalloides'in α-amanitini RNA polimeraz II'yi inhibe eder; mRNA sentezi durur, en çok hepatositler etkilenir.` },
    { id: 'tus-mb-4', z: 2, m: `Aşısız 5 yaşındaki çocukta boğazda gri psödomembran, boyunda şişlik ve miyokardit gelişiyor. Sorumlu toksinin etki mekanizması aşağıdakilerden hangisidir?`, s: [`Gs proteininin ADP-ribozilasyonu`, `Gi proteininin ADP-ribozilasyonu`, `60S alt birimdeki 28S rRNA'dan adenin çıkarılması`, `Sinaptobrevinin yıkılması`, `Uzama faktörü eEF-2'nin ADP-ribozilasyonu`], d: 4,
      c: `Difteri toksini eEF-2'yi ADP-riboziller ve translokasyonu durdurur. Gs: kolera, Gi: boğmaca, 28S rRNA: Shiga toksini ve risin, sinaptobrevin: tetanoz ve botulinum toksinleri.` },
    { id: 'tus-mb-5', z: 2, m: `Bakteride 30S alt birime bağlanıp aminoasil-tRNA'nın A bölgesine girmesini engelleyerek protein sentezini durduran antibiyotik aşağıdakilerden hangisidir?`, s: [`Kloramfenikol`, `Tetrasiklin`, `Eritromisin`, `Linezolid`, `Rifampin`], d: 1,
      c: `Tetrasiklinler 30S'ye bağlanıp A bölgesini kapatır. Kloramfenikol 50S peptidil transferazı, eritromisin translokasyonu, linezolid başlama kompleksini engeller; rifampin RNA polimerazı inhibe eder.` },
    { id: 'tus-mb-6', z: 3, m: `Kaba yüz görünümü, eklem hareketlerinde kısıtlılık ve psikomotor gerilik olan 1 yaşındaki çocukta plazmada lizozomal enzimlerin aktivitesi çok yüksek, fibroblastlarda ise çok düşük bulunuyor. En olası bozukluk aşağıdakilerden hangisidir?`, s: [`Tek bir lizozomal hidrolazın eksikliği`, `Proteazom bozukluğu`, `N-asetilglukozamin-1-fosfotransferaz eksikliği`, `Sinyal tanıma partikülü bozukluğu`, `Peroksizom biyogenez kusuru`], d: 2,
      c: `I-hücre hastalığı: Golgide mannoz-6-fosfat eklenemediği için lizozomal enzimler lizozoma yönlendirilemez, hücre dışına salınır; hücre içinde substratlar birikir.` },
    { id: 'tus-mb-7', z: 3, m: `Duchenne kas distrofisinin Becker kas distrofisinden çok daha ağır seyretmesinin en olası moleküler açıklaması aşağıdakilerden hangisidir?`, s: [`Duchenne'de genin promotor bölgesinin metillenmesi`, `Duchenne'de trinükleotid tekrar genişlemesi olması`, `Becker'in otozomal, Duchenne'in X'e bağlı olması`, `Duchenne'de silinmenin okuma çerçevesini kaydırması`, `Becker'de distrofin geninin hiç ifade edilmemesi`], d: 3,
      c: `İkisi de distrofin genindedir. Duchenne'de çerçeve kayması erken durdurma kodonu oluşturur, işlevsel distrofin yapılmaz; Becker'de çerçeve korunur, kısa ama kısmen işlevsel protein yapılır.` },
    { id: 'tus-mb-8', z: 2, m: `Çift zincirli bir DNA örneğinde guanin oranı %22 bulunuyor. Bu örnekte timin oranı yüzde kaçtır?`, s: [`22`, `28`, `44`, `56`, `78`], d: 1,
      c: `Chargaff kuralı: %G = %C = 22, toplam %44. Kalan %56 A ve T'ye eşit bölünür: %T = 28.` },
    { id: 'tus-mb-9', z: 3, m: `Yenidoğanda belirgin hipotoni, beslenme güçlüğü; ileri yaşlarda aşırı yeme, obezite, hipogonadizm ve zihinsel yetersizlik gelişen çocukta 15q11–q13 bölgesinde annesel uniparental dizomi saptanıyor. Bu tabloyu açıklayan mekanizma aşağıdakilerden hangisidir?`, s: [`Mitokondriyal kalıtım`, `Trinükleotid tekrar genişlemesi`, `X kromozomu inaktivasyonu`, `Tam olmayan penetrans`, `Genomik imprinting nedeniyle babasal allelin bulunmaması`], d: 4,
      c: `Prader–Willi sendromu: bu bölgede yalnız babasal alleller ifade edilir; iki kopya da anneden gelince (ya da babasal bölge silinince) ifade edilen gen kalmaz.` }
  ]
});

HZ.konuTanim({
  id: 'tus-hormon', alan: 'klinik', ad: 'Hormonlar ve sinyal iletimi',
  giris: `Reseptör tipleri ve ikinci haberciler, G proteinlerini hedefleyen toksinler, insülin ve glukagonun metabolik etkileri, steroid ve tiroid hormonlarının sentezi.`,
  ozet: [
    { b: `Reseptörler ve ikinci haberciler`, m: [
      `Hücre içi (nükleer) reseptörler: steroid hormonları, tiroid hormonu (T3), kalsitriol ve retinoik asit; ligand–reseptör kompleksi DNA'ya bağlanıp transkripsiyonu değiştirir.`,
      `Gs → adenilil siklaz → cAMP → PKA: glukagon, β-adrenerjik, ACTH, TSH, LH, FSH, PTH, kalsitonin, ADH (V2). Gi: α2, M2, D2. Gq → fosfolipaz C → IP3 ({Ca^2+}) ve DAG (PKC): α1, M1, M3, V1, H1, AT1; GnRH, TRH, oksitosin.`,
      `Tirozin kinaz reseptörleri: insülin, IGF-1, EGF, PDGF. JAK–STAT: büyüme hormonu, prolaktin, eritropoetin, sitokinler. cGMP: ANP ve BNP (reseptör guanilil siklaz), NO (çözünür guanilil siklaz).`,
      `Kolera toksini Gs'yi ADP-ribozilleyerek sürekli aktif tutar; boğmaca toksini Gi'yi ADP-ribozilleyerek inhibisyonu kaldırır. İki durumda da cAMP artar.`
    ] },
    { b: `İnsülin ve glukagon`, m: [
      `İnsülin kas ve yağ dokusunda GLUT4'ü zara taşır; glikojen sentazı, PFK-2'yi (fruktoz-2,6-bisfosfat), asetil-CoA karboksilazı, HMG-CoA redüktazı ve lipoprotein lipazı uyarır; hormon duyarlı lipazı baskılar, {K^+}'yı hücre içine sokar.`,
      `Glukagon karaciğerde glikojenoliz, glukoneogenez ve ketogenezi artırır; kasta glukagon reseptörü yoktur. Uzun açlıkta glukoz ihtiyacı azalır, beyin keton cisimlerini kullanır.`,
      `Proinsülinden insülin ve C-peptit eşit miktarda salınır: hipoglisemide insülin yüksek, C-peptit düşükse eksojen insülin; ikisi de yüksekse insülinoma ya da sülfonilüre kullanımı düşünülür.`
    ] },
    { b: `Steroid ve tiroid hormonları`, m: [
      `Steroid sentezi kolesterolün StAR ile mitokondriye taşınması ve kolesterol desmolazla (CYP11A1) pregnenolona çevrilmesiyle başlar; ACTH bu basamağı uyarır.`,
      `21-hidroksilaz eksikliği en sık konjenital adrenal hiperplazidir: kortizol ve aldosteron ↓, androjen ve 17-hidroksiprogesteron ↑; tuz kaybı, hipotansiyon, hiperkalemi, kızlarda virilizasyon. 11β-hidroksilaz eksikliğinde 11-deoksikortikosteron birikir: hipertansiyon, hipokalemi, virilizasyon. 17α-hidroksilaz eksikliğinde hipertansiyon ve cinsel gelişme yokluğu görülür.`,
      `Aromataz androjeni östrojene, 5α-redüktaz testosteronu dihidrotestosterona çevirir (finasterid inhibe eder).`,
      `Tiroid peroksidaz tiroglobulindeki tirozinleri iyotlar ve birleştirir (propiltiyourasil ve metimazol inhibe eder). Periferde 5'-deiyodinaz T4'ü aktif T3'e çevirir; propiltiyourasil bu basamağı da inhibe eder.`
    ] }
  ],
  formuller: [
    [`Endojen insülin göstergesi`, `proinsülin -> insülin + C-peptit (1 : 1)`, `Ticari insülin preparatları C-peptit içermez.`],
    [`Periferik aktivasyon`, `T4 -> T3 (5'-deiyodinaz)`, `Ters T3 (rT3) inaktiftir.`]
  ],
  tuzaklar: [
    `21-hidroksilaz eksikliğinde hipotansiyon ve tuz kaybı, 11β-hidroksilaz eksikliğinde hipertansiyon görülür; fark 11-deoksikortikosteronun mineralokortikoid etkisidir.`,
    `İnsülin reseptörü tirozin kinazdır; JAK–STAT yolunu büyüme hormonu ve prolaktin kullanır.`,
    `Tiroid hormonu peptit kökenli olsa da lipofiliktir ve nükleer reseptör üzerinden etki eder.`
  ],
  ornekler: [
    { m: `46,XX bebekte doğumda dış genital organlar belirsiz; 2. haftada kusma, dehidratasyon, hiponatremi ve hiperkalemi gelişiyor; serum 17-hidroksiprogesteron çok yüksek. Tanı ve patogenez nedir?`,
      a: [`17-hidroksiprogesteronun birikmesi 21-hidroksilaz basamağında bir blok olduğunu gösterir.`, `Aldosteron yapılamaz: tuz kaybı, hiponatremi, hiperkalemi. Kortizol yapılamaz: ACTH artar, adrenal hiperplazi gelişir.`, `Biriken öncüller androjen yoluna kayar: kız bebekte virilizasyon.`],
      c: `21-hidroksilaz eksikliği (tuz kaybettiren konjenital adrenal hiperplazi)` }
  ],
  kartlar: [
    [`JAK–STAT yolunu kullanan hormonlar?`, `Büyüme hormonu, prolaktin, eritropoetin, sitokinler.`],
    [`Gq–IP3 yolunu kullanan reseptör örnekleri?`, `α1, M3, V1, H1, AT1; GnRH, TRH, oksitosin.`],
    [`Steroid sentezinin hız belirleyici basamağı?`, `Kolesterolün mitokondriye taşınması (StAR) ve kolesterol desmolaz.`],
    [`Tiroid peroksidazı inhibe eden ilaçlar?`, `Propiltiyourasil ve metimazol.`],
    [`ANP'nin ikinci habercisi?`, `cGMP (reseptör guanilil siklaz).`],
    [`Eksojen insülinle oluşan hipoglisemide C-peptit?`, `Düşük.`]
  ],
  sorular: [
    { id: 'tus-hr-1', z: 2, m: `Aşağıdaki hormonlardan hangisi etkisini hücre içi (nükleer) reseptör aracılığıyla gösterir?`, s: [`Tiroid hormonu (T3)`, `Glukagon`, `İnsülin`, `Adrenalin`, `Büyüme hormonu`], d: 0,
      c: `T3 hücreye girer ve nükleer reseptöre (TR) bağlanarak gen ifadesini değiştirir. Glukagon ve adrenalin Gs, insülin tirozin kinaz, büyüme hormonu JAK–STAT kullanır.` },
    { id: 'tus-hr-2', z: 2, m: `Pirinç suyu görünümünde bol, sulu diyaresi olan hastada etkenin toksininin bağırsak epitelindeki etkisi aşağıdakilerden hangisidir?`, s: [`Gi proteinini ADP-ribozilleyerek adenilil siklazı inhibe etmesi`, `Gs proteinini ADP-ribozilleyerek cAMP'yi sürekli artırması`, `eEF-2'yi inaktive etmesi`, `cGMP'yi azaltması`, `{Na^+}/{K^+}-ATPaz pompasını inhibe etmesi`], d: 1,
      c: `Kolera toksini Gs'nin GTPaz aktivitesini durdurur; sürekli cAMP artışı CFTR'den klorür ve su salgısına yol açar.` },
    { id: 'tus-hr-3', z: 2, m: `Aşağıdaki hormonlardan hangisinin reseptörü JAK–STAT sinyal yolunu kullanır?`, s: [`İnsülin`, `Glukagon`, `Aldosteron`, `Antidiüretik hormon (V2 reseptörü)`, `Prolaktin`], d: 4,
      c: `Prolaktin, büyüme hormonu ve eritropoetin reseptörlerinin kendi kinaz aktivitesi yoktur; JAK kinazlarla STAT'ları fosforiller. İnsülin reseptörü tirozin kinazdır, V2 Gs ile çalışır, aldosteron nükleer reseptörlüdür.` },
    { id: 'tus-hr-4', z: 3, m: `Diyabetli eşinin insülinlerine erişimi olan 34 yaşındaki kadında tekrarlayan hipoglisemi atakları var. Atak sırasında kan glukozu 38 mg/dL, insülin yüksek, C-peptit düşük ölçülüyor. En olası neden aşağıdakilerden hangisidir?`, s: [`İnsülinoma`, `Sülfonilüre kullanımı`, `Addison hastalığı`, `Eksojen insülin kullanımı`, `Glikojen depo hastalığı`], d: 3,
      c: `Endojen insülin C-peptitle birlikte salınır. İnsülin yüksekken C-peptidin düşük olması dışarıdan insülin verildiğini gösterir; insülinoma ve sülfonilürede ikisi de yüksektir.` },
    { id: 'tus-hr-5', z: 3, m: `Doğumda dış genital organları belirsiz olan 46,XX bebekte 2. haftada kusma, dehidratasyon, hiponatremi ve hiperkalemi gelişiyor; serum 17-hidroksiprogesteron çok yüksek. Eksik olan enzim aşağıdakilerden hangisidir?`, s: [`11β-hidroksilaz`, `21-hidroksilaz`, `17α-hidroksilaz`, `5α-redüktaz`, `Aromataz`], d: 1,
      c: `21-hidroksilaz eksikliğinde aldosteron ve kortizol yapılamaz (tuz kaybı), öncüller androjene kayar (virilizasyon); 17-hidroksiprogesteron tanısal belirteçtir.` },
    { id: 'tus-hr-6', z: 3, m: `Hipertansiyonu ve hipokalemisi olan, erken puberte bulguları gösteren 4 yaşındaki erkek çocukta serum 11-deoksikortizol ve 11-deoksikortikosteron düzeyleri yüksek. Eksik olan enzim aşağıdakilerden hangisidir?`, s: [`21-hidroksilaz`, `17α-hidroksilaz`, `11β-hidroksilaz`, `3β-hidroksisteroid dehidrojenaz`, `Kolesterol desmolaz`], d: 2,
      c: `11β-hidroksilaz eksikliğinde biriken 11-deoksikortikosteron güçlü mineralokortikoiddir: hipertansiyon ve hipokalemi; androjen fazlalığı erken puberte yapar.` },
    { id: 'tus-hr-7', z: 2, m: `İnsülinin metabolik etkileri arasında aşağıdakilerden hangisi yer alır?`, s: [`Hepatositte fruktoz-2,6-bisfosfat düzeyinin artması`, `Glukoz-6-fosfataz aktivitesinin artması`, `Yağ dokusunda hormon duyarlı lipazın aktive olması`, `Karnitin palmitoiltransferaz I aktivitesinin artması`, `Fosfoenolpiruvat karboksikinaz sentezinin artması`], d: 0,
      c: `İnsülin PFK-2'yi defosforile ederek aktive eder; fruktoz-2,6-bisfosfat PFK-1'i uyarır, glikoliz hızlanır. Diğer seçenekler glukagonun ya da açlığın etkileridir.` },
    { id: 'tus-hr-8', z: 3, m: `Gebeliğin ilk üç ayında hipertiroidi tedavisinde tercih edilen propiltiyourasilin metimazolden farklı olarak gösterdiği ek etki aşağıdakilerden hangisidir?`, s: [`Tiroid peroksidazı inhibe etmesi`, `TSH reseptörünü bloke etmesi`, `Tiroide iyot alımını engellemesi`, `Tiroglobulin proteolizini engellemesi`, `Periferde T4'ün T3'e dönüşümünü inhibe etmesi`], d: 4,
      c: `İki ilaç da tiroid peroksidazı inhibe eder; propiltiyourasil ayrıca periferik 5'-deiyodinazı inhibe ederek aktif T3 yapımını azaltır.` }
  ]
});

HZ.konuTanim({
  id: 'tus-klinik', alan: 'klinik', ad: 'Klinik biyokimya: asit–baz, enzimler ve plazma proteinleri',
  giris: `Kan gazı yorumlama, anyon açığı ve Winter formülü, osmolal açık, tanıda kullanılan enzimler ve tümör belirteçleri, serum protein elektroforezi ve HbA1c.`,
  ozet: [
    { b: `Asit–baz dengesi`, m: [
      `Henderson–Hasselbalch: pH = 6,1 + log([{HCO3^-}] / (0,03 × p{CO2})). Normal değerler: pH 7,35–7,45; p{CO2} 35–45 mmHg; {HCO3^-} 22–26 mmol/L.`,
      `Anyon açığı = {Na^+} − ({Cl^-} + {HCO3^-}), normal ≈ 8–12 mmol/L. Artmış anyon açıklı metabolik asidoz: laktik asidoz, ketoasidoz, böbrek yetmezliği, metanol, etilen glikol, salisilat. Normal anyon açıklı (hiperkloremik): diyare, renal tübüler asidoz, asetazolamid.`,
      `Winter formülü: beklenen p{CO2} = 1,5 × {HCO3^-} + 8 ± 2. Ölçülen değer bu aralıktan yüksekse eşlik eden solunumsal asidoz, düşükse solunumsal alkaloz vardır.`,
      `Kusma ve nazogastrik aspirasyon hipokloremik, hipokalemik metabolik alkaloz yapar. Salisilat zehirlenmesi önce solunum merkezini uyararak solunumsal alkaloz, sonra artmış anyon açıklı metabolik asidoz yapar.`
    ] },
    { b: `Tanıda enzimler ve belirteçler`, m: [
      `ALT karaciğere daha özgüldür; AST/ALT oranının 2'den büyük olması alkolik karaciğer hastalığını düşündürür. ALP ve GGT kolestazda artar; ALP kemikte (osteoblast) de bulunur, GGT bulunmaz.`,
      `Kardiyak troponin (I, T) miyokard hasarının en özgül ve duyarlı belirtecidir: 3–4 saatte yükselir, 7–10 gün yüksek kalır. CK-MB 2–3 günde normale döndüğü için erken reinfarktüsü göstermede yararlıdır.`,
      `Pankreatitte amilaz ve lipaz artar; lipaz daha özgüldür. Tümör belirteçleri: AFP (hepatoselüler karsinom, yolk kesesi tümörü), CEA (kolorektal), CA-125 (over), CA 19-9 (pankreas), PSA (prostat), β-hCG (koryokarsinom).`
    ] },
    { b: `Plazma proteinleri ve diğer testler`, m: [
      `Serum protein elektroforezi: albümin, α1 (α1-antitripsin), α2 (haptoglobin, seruloplazmin, α2-makroglobulin), β (transferrin, C3), γ (immünoglobulinler). Multipl miyelomda γ bölgesinde dar tabanlı M piki; nefrotik sendromda albümin ↓, α2 ↑; α1-antitripsin eksikliğinde α1 bandı siliktir.`,
      `Pozitif akut faz reaktanları: CRP, fibrinojen, ferritin, hepsidin, serum amiloid A. Negatif akut faz: albümin, transferrin.`,
      `HbA1c son 2–3 ayın ortalama glukozunu yansıtır; hemoliz ve kanama gibi eritrosit ömrünün kısaldığı durumlarda yanlış düşük çıkar.`,
      `Hesaplanan osmolalite = 2 × {Na^+} + glukoz/18 + BUN/2,8. Ölçülen ile hesaplanan arasındaki fark 10'dan büyükse (osmolal açık) metanol ya da etilen glikol zehirlenmesi düşünülür; tedavide fomepizol alkol dehidrojenazı inhibe eder.`
    ] }
  ],
  formuller: [
    [`Henderson–Hasselbalch (bikarbonat tamponu)`, `pH = 6,1 + log [[{HCO3^-}|0,03 * p{CO2}]]`, `p{CO2} mmHg, {HCO3^-} mmol/L.`],
    [`Anyon açığı`, `AG = {Na^+} − ({Cl^-} + {HCO3^-})`, `Normal ≈ 8–12 mmol/L.`],
    [`Winter formülü`, `beklenen p{CO2} = 1,5 * {HCO3^-} + 8 ± 2`, `Metabolik asidozda solunumsal kompanzasyonu değerlendirir.`],
    [`Hesaplanan osmolalite`, `2 * {Na^+} + [[glukoz|18]] + [[BUN|2,8]]`, `Glukoz ve BUN mg/dL; osmolal açık 10'dan büyükse anlamlıdır.`]
  ],
  tuzaklar: [
    `Diyare ve renal tübüler asidoz anyon açığını değiştirmez, klorürü artırır; laktik asidoz ve ketoasidoz anyon açığını artırır.`,
    `Troponin CK-MB'den daha özgüldür ama günlerce yüksek kalır; erken reinfarktüs CK-MB ile daha iyi gösterilir.`,
    `ALP yüksek, GGT normalse ALP'nin kaynağı karaciğer değil kemiktir.`
  ],
  ornekler: [
    { m: `Tip 1 diyabetli hastanın kan gazında pH 7,26, p{CO2} 23 mmHg, {HCO3^-} 10 mmol/L; {Na^+} 136, {Cl^-} 100 mmol/L. Asit–baz bozukluğunu yorumlayın.`,
      a: [`pH ve {HCO3^-} düşük: birincil bozukluk metabolik asidozdur.`, `Anyon açığı = 136 − (100 + 10) = 26: artmış anyon açıklı metabolik asidoz (ketoasidoz).`, `Winter: beklenen p{CO2} = 1,5 * 10 + 8 = 23 ± 2. Ölçülen 23 mmHg aralıkta: solunumsal kompanzasyon uygundur, ek solunumsal bozukluk yoktur.`],
      c: `Uygun solunumsal kompanzasyonlu, artmış anyon açıklı metabolik asidoz (diyabetik ketoasidoz)` }
  ],
  kartlar: [
    [`Anyon açığı formülü ve normal değeri?`, `{Na^+} − ({Cl^-} + {HCO3^-}); yaklaşık 8–12 mmol/L.`],
    [`Winter formülü?`, `Beklenen p{CO2} = 1,5 × {HCO3^-} + 8 ± 2.`],
    [`Miyokard hasarında en özgül belirteç?`, `Kardiyak troponin (I veya T).`],
    [`Kolestazda birlikte artan iki enzim?`, `ALP ve GGT.`],
    [`Multipl miyelomda elektroforez bulgusu?`, `γ bölgesinde dar tabanlı M piki.`],
    [`HbA1c hangi durumda yanlış düşük çıkar?`, `Eritrosit ömrünün kısaldığı durumlarda (hemoliz, kanama).`]
  ],
  sorular: [
    { id: 'tus-kl-1', z: 3, m: `Üç gündür ağır diyaresi olan hastada {Na^+} 136, {Cl^-} 114, {HCO3^-} 12 mmol/L ölçülüyor. Anyon açığı ve asit–baz bozukluğu aşağıdakilerin hangisinde doğru verilmiştir?`, s: [`26; artmış anyon açıklı metabolik asidoz`, `22; artmış anyon açıklı metabolik asidoz`, `14; artmış anyon açıklı metabolik asidoz`, `10; normal anyon açıklı (hiperkloremik) metabolik asidoz`, `10; metabolik alkaloz`], d: 3,
      c: `Anyon açığı = 136 − (114 + 12) = 10 (normal). Diyareyle bikarbonat kaybedilir, yerini klorür alır: hiperkloremik metabolik asidoz.` },
    { id: 'tus-kl-2', z: 2, m: `Çok sayıda aspirin tableti yutan hastada ilk saatlerde görülmesi beklenen asit–baz bozukluğu aşağıdakilerden hangisidir?`, s: [`Metabolik alkaloz`, `Solunumsal alkaloz`, `Solunumsal asidoz`, `Hiperkloremik metabolik asidoz`, `Kompanse metabolik alkaloz`], d: 1,
      c: `Salisilat solunum merkezini doğrudan uyarır: önce solunumsal alkaloz gelişir; ilerleyen saatlerde oksidatif fosforilasyonun ayrışması ve organik asitlerle artmış anyon açıklı metabolik asidoz eklenir.` },
    { id: 'tus-kl-3', z: 2, m: `Doğumdan 4 hafta sonra beslenmeden hemen sonra fışkırır tarzda kusmaları başlayan bebekte epigastriyumda zeytin büyüklüğünde kitle ele geliyor. Bu bebekte beklenen asit–baz ve elektrolit bozukluğu aşağıdakilerden hangisidir?`, s: [`Hipokloremik, hipokalemik metabolik alkaloz`, `Hiperkloremik metabolik asidoz`, `Artmış anyon açıklı metabolik asidoz`, `Solunumsal asidoz`, `Hiperkalemik metabolik asidoz`], d: 0,
      c: `Pilor stenozunda midenin HCl'si kusmayla kaybedilir; hacim azlığı aldosteronu artırır, böbrekten {K^+} ve {H^+} kaybı alkalozu sürdürür.` },
    { id: 'tus-kl-4', z: 2, m: `Göğüs ağrısıyla acile başvuran hastada miyokard hasarını en duyarlı ve en özgül biçimde gösteren laboratuvar testi aşağıdakilerden hangisidir?`, s: [`Miyoglobin`, `CK-MB`, `AST`, `LDH`, `Kardiyak troponin I`], d: 4,
      c: `Kardiyak troponinler miyokarda özgüdür; yüksek duyarlıklı testlerle saatler içinde saptanır. Miyoglobin erken yükselir ama iskelet kasında da bulunur.` },
    { id: 'tus-kl-5', z: 2, m: `Kemik ağrıları olan 70 yaşındaki hastada serum ALP belirgin yüksek, GGT ve bilirubin normal bulunuyor. ALP yüksekliğinin en olası kaynağı aşağıdakilerden hangisidir?`, s: [`İntrahepatik kolestaz`, `Koledok taşı`, `Pankreas başı tümörü`, `Kemikte osteoblastik aktivite artışı (ör. Paget hastalığı)`, `Akut pankreatit`], d: 3,
      c: `ALP kemik ve karaciğerden kaynaklanabilir; GGT kemikte bulunmaz. GGT'nin normal olması ALP'nin kemik kökenli olduğunu gösterir.` },
    { id: 'tus-kl-6', z: 2, m: `Kemik ağrıları, hiperkalsemi, böbrek yetmezliği ve anemisi olan 65 yaşındaki hastanın serum protein elektroforezinde aşağıdakilerden hangisi beklenir?`, s: [`γ bölgesinde dar tabanlı monoklonal pik`, `α1 bandının silikleşmesi`, `Albümin bandının belirginleşmesi`, `β bandının kaybolması`, `α2 bandında artış ve albüminde azalma`], d: 0,
      c: `Multipl miyelomda tek bir plazma hücresi klonu aynı immünoglobulini üretir: γ bölgesinde dar tabanlı M piki. α2 artışıyla birlikte albümin azalması nefrotik sendromu düşündürür.` },
    { id: 'tus-kl-7', z: 3, m: `Otoimmün hemolitik anemisi olan diyabetli hastada HbA1c, ev ölçümlerindeki glukoz düzeylerine göre beklenenden belirgin düşük çıkıyor. Bunun nedeni aşağıdakilerden hangisidir?`, s: [`Glukozun hemoglobine bağlanmasının hızlanması`, `Eritrositlerin glikasyon için dolaşımda daha kısa süre kalması`, `Hemoglobinin oksijen afinitesinin artması`, `Böbrekten glukoz atılımının artması`, `İnsülin direncinin azalması`], d: 1,
      c: `HbA1c enzimsiz glikasyonun eritrosit ömrü boyunca birikmesidir; hemolizde genç eritrositler çoğunlukta olduğundan değer yanlış düşük çıkar.` },
    { id: 'tus-kl-8', z: 3, m: `Kazara antifriz içen hastada artmış anyon açıklı metabolik asidoz, yüksek osmolal açık ve idrarda kalsiyum oksalat kristalleri saptanıyor. Tedavide kullanılan fomepizolün inhibe ettiği enzim aşağıdakilerden hangisidir?`, s: [`Aldehit dehidrojenaz`, `Glikolat oksidaz`, `Alkol dehidrojenaz`, `Laktat dehidrojenaz`, `Sitokrom P450 2E1`], d: 2,
      c: `Etilen glikol alkol dehidrojenazla glikolik ve oksalik aside yükseltgenir; fomepizol bu ilk basamağı kompetitif inhibe eder, toksik metabolitler oluşmaz.` }
  ]
});
