/* Hazırlık Merkezi · Kimya Olimpiyatı paketi
   Sınav bilgileri: TÜBİTAK 2202 çağrıları ve duyuruları, 1. aşama kimya kitapçıkları (2021–2024), IChO kaynakları. */
HZ.paketTanim({
  id: 'olimpiyat', ad: 'Kimya Olimpiyatı', kisa: 'Olimpiyat',
  ust: 'TÜBİTAK 1. ve 2. aşama · IChO',
  alt: 'Lise müfredatının ötesine geçen konular olimpiyat derinliğinde: madde madde özetler, çözümlü problemler, sınırsız hesap sorusu, 32 soruluk 1. aşama provaları, puanlamalı yazılı provalar ve 12 haftalık madalya programı.',
  sinav: {
    tarihMetin: ['Mayıs 2027', '35. olimpiyat 1. aşama (tarih açıklanınca)'],
    soru: 32, sure: 100, ceza: 0.25, cezaMetin: '4Y = 1D', cezaAlt: 'yanlış götürür',
    kural: 'Her soru eşit değerdedir; dört yanlış bir doğruyu götürür. Emin olmadığın soruyu boş bırakabilirsin.',
    dagilim: [['temel', 5], ['yapi', 6], ['tepkime', 10], ['organik', 5], ['inorganik', 3], ['deney', 3]]
  },
  terim: {
    denemeler: 'Provalar', deneme: 'Prova', baslat: 'Provayı başlat', karma: 'Karma prova',
    denemeAciklama: 'Her prova TÜBİTAK 1. aşama biçimindedir: 32 soru, 100 dakika, dört yanlış bir doğruyu götürür. Bitirince alan alan netini ve soru soru çözümleri görürsün.',
    yazili: 'Yazılı prova', yazililar: 'Yazılı provalar'
  },
  denemeAdKalip: '1. aşama provası {n}',
  gizle: ['plan'],
  sekmeler: [['program', 'Madalya programı'], ['yazili', 'Yazılı provalar'], ['arsiv', 'Arşiv'], ['analiz', 'Olimpiyat yolu']],
  dagilimBaslik: 'Provalarımızın alan dağılımı',
  kaynakNot: 'TÜBİTAK 1. aşama için sabit bir konu dağılımı yayımlamıyor; provalarda bütün alanlar her seferinde yer alsın diye bu dağılımı kullandık.',
  olgular: {
    baslik: 'Sınav hakkında',
    liste: [['32 soru', '1. aşama, çoktan seçmeli (2023, 2024)'], ['100 dk', '1. aşama süresi'], ['4Y = 1D', 'her soru eşit değerde'], ['16 Mayıs', '2026 1. aşama tarihi'], ['20.828', '2026 1. aşamaya katılan öğrenci (bütün dallar)'], ['5 saat', 'IChO teori sınavının üst sınırı']],
    not: 'Kaynak: TÜBİTAK 1. aşama kimya kitapçıkları ve duyuruları. Ayrıntılar ve bağlantılar Olimpiyat yolu sekmesinde.'
  },
  yaziliGiris: '2. aşama ve IChO tarzında, bölümlü uzun problemler: her provada 8 problem, 240 dakika. Kâğıda çöz; bitirince model çözüm ve puan dağılımıyla kendi kâğıdını puanla.',
  alanlar: [
    { id: 'temel', ad: 'Temel kavramlar ve hesaplar', konular: ['ol-stok', 'ol-cozelti', 'ol-gaz'] },
    { id: 'yapi', ad: 'Atom ve molekül yapısı', konular: ['ol-atom', 'ol-bag', 'ol-mo', 'ol-kati'] },
    { id: 'tepkime', ad: 'Tepkimeler: termodinamik, denge, kinetik', konular: ['ol-termo', 'ol-denge', 'ol-asitbaz', 'ol-cozunurluk', 'ol-elektro', 'ol-kinetik'] },
    { id: 'organik', ad: 'Organik kimya', konular: ['ol-org-yapi', 'ol-org-mek', 'ol-org-sentez'] },
    { id: 'inorganik', ad: 'İnorganik kimya', konular: ['ol-anagrup', 'ol-koord'] },
    { id: 'deney', ad: 'Deney becerileri', konular: ['ol-titrimetri', 'ol-ayirma', 'ol-olcum'] }
  ],
  program: {
    baslik: 'Madalya programı', kisa: 'Madalya programı',
    giris: '12 haftada bütün konular, 4 süreli 1. aşama provası, 2 yazılı prova ve resmî kitapçıklarla süreli çalışma. Her hafta yaklaşık 8–10 saat. Görevleri işaretledikçe ilerlemen kaydedilir.',
    haftalar: [
      { b: '1 · Ölç, hesapla', m: 'Mol ve derişim hesaplarını hızlandır; anlamlı rakam ve hata kavramlarını otur.', g: [['konu', 'ol-stok'], ['test', 'ol-stok'], ['konu', 'ol-cozelti'], ['test', 'ol-cozelti'], ['konu', 'ol-olcum']] },
      { b: '2 · Gazlar ve atom', m: 'İdeal ve gerçek gaz, kinetik teori; hidrojen spektrumu ve kutu içinde parçacık.', g: [['konu', 'ol-gaz'], ['test', 'ol-gaz'], ['konu', 'ol-atom'], ['test', 'ol-atom'], ['kart']] },
      { b: '3 · Bağ ve orbitaller', m: 'Lewis, VSEPR ve MO diyagramlarını elle çizerek çalış.', g: [['konu', 'ol-bag'], ['test', 'ol-bag'], ['konu', 'ol-mo'], ['test', 'ol-mo'], ['prova', 1]] },
      { b: '4 · Katılar ve enerji', m: 'Birim hücre hesapları, Born–Haber, Hess ve Gibbs.', g: [['konu', 'ol-kati'], ['test', 'ol-kati'], ['konu', 'ol-termo'], ['test', 'ol-termo'], ['arsiv', 'TÜBİTAK 2024 1. aşama kitapçığını 100 dakikada çöz, optik formla netini hesapla']] },
      { b: '5 · Denge ve titrasyon', m: 'ICE tablosu, Kp–Kc, van \'t Hoff; titrasyon hesapları.', g: [['konu', 'ol-denge'], ['test', 'ol-denge'], ['konu', 'ol-titrimetri'], ['test', 'ol-titrimetri'], ['prova', 2]] },
      { b: '6 · Asit-baz ve çözünürlük', m: 'İkinci derece denklemli pH, tamponlar, seçici çöktürme, kompleksler.', g: [['konu', 'ol-asitbaz'], ['test', 'ol-asitbaz'], ['konu', 'ol-cozunurluk'], ['test', 'ol-cozunurluk'], ['yazili', 1]] },
      { b: '7 · Elektrokimya ve kinetik', m: 'Nernst, Latimer, Faraday; hız yasaları ve mekanizmalar.', g: [['konu', 'ol-elektro'], ['test', 'ol-elektro'], ['konu', 'ol-kinetik'], ['test', 'ol-kinetik'], ['prova', 3]] },
      { b: '8 · Organik I', m: 'Stereokimya ve mekanizmalar: her tepkimede ok itme çiz.', g: [['konu', 'ol-org-yapi'], ['test', 'ol-org-yapi'], ['konu', 'ol-org-mek'], ['test', 'ol-org-mek'], ['arsiv', 'TÜBİTAK 2023 1. aşama kitapçığını süreli çöz']] },
      { b: '9 · Organik II ve ayırma', m: 'Karbonil kimyası, sentez planlama, spektroskopi; ayırma teknikleri.', g: [['konu', 'ol-org-sentez'], ['test', 'ol-org-sentez'], ['konu', 'ol-ayirma'], ['test', 'ol-ayirma'], ['prova', 4]] },
      { b: '10 · İnorganik', m: 'Ana grup kimyası ve koordinasyon bileşikleri.', g: [['konu', 'ol-anagrup'], ['test', 'ol-anagrup'], ['konu', 'ol-koord'], ['test', 'ol-koord'], ['yazili', 2]] },
      { b: '11 · Karma tekrar', m: 'Zayıf konularını Gelişim sekmesinden bul; karma provalarla süre yönetimini çalış.', g: [['yanlis'], ['m', '<a href="#/denemeler">Karma prova</a> — iki kez, her biri 100 dakika'], ['arsiv', 'TÜBİTAK 2022 1. aşama kitapçığını süreli çöz'], ['kart']] },
      { b: '12 · Son hafta', m: 'Yeni konu yok: tekrar, resmî kitapçık ve dinlenme.', g: [['arsiv', 'TÜBİTAK 2021 1. aşama kitapçığını süreli çöz'], ['arsiv', 'Bir IChO teori problemini süre tutarak çöz ve resmî çözümle puanla'], ['kart'], ['m', 'Sınavdan önceki gün hafif tekrar ve erken uyku']] }
    ]
  },
  arsiv: {
    baslik: 'Arşiv: resmî kitapçıklarla süreli çalışma',
    giris: 'Belgeler resmî sitelerde açılır. Kitapçığı yeni sekmede ya da kâğıtta aç, süreyi burada başlat; çoktan seçmelide optik formu işaretle, yazılıda resmî çözümle puanla. Sonuçların kaydedilir.',
    gruplar: [
      { b: 'TÜBİTAK 1. aşama · Kimya', m: 'Dört yanlış bir doğruyu götürür. Cevap anahtarı çözümlü kitapçıkta yer alır.', ogeler: [
        { ad: '2024 · 32. Bilim Olimpiyatları', not: '18 Mayıs 2024 · 32 soru · 100 dk', url: 'https://bilimolimpiyatlari.tubitak.gov.tr/files/TFPV4Gujtgrt8msgyC4bgAgbEL9XqPVGOs0t7nle.pdf', cozum: 'https://bilimolimpiyatlari.tubitak.gov.tr/files/d0OW2qPjkZXWxGJ9EmmOu6MlV77jR2uBhCGd5rrI.pdf', optik: { soru: 32, sure: 100, ceza: 0.25 } },
        { ad: '2023 · 31. Bilim Olimpiyatları', not: '25 Haziran 2023 · 32 soru · 100 dk', url: 'https://bilimolimpiyatlari.tubitak.gov.tr/files/dQvmostQ06JqsFSCpGK8KiQoLpgtg14UMzcwSxdH.pdf', cozum: 'https://bilimolimpiyatlari.tubitak.gov.tr/files/hl4Sk8ikJrPdeAYaO8hUsznd87UnwFfhcjrxAcAw.pdf', optik: { soru: 32, sure: 100, ceza: 0.25 } },
        { ad: '2022 · 30. Bilim Olimpiyatları', not: '50 soru · kitapçık ve cevap anahtarı bir arada', url: 'https://bilimolimpiyatlari.tubitak.gov.tr/files/ukT2LDfRuZJRuu39wKkabNEt1CYjSEq8QaBT8oyl.pdf', cozum: 'https://bilimolimpiyatlari.tubitak.gov.tr/files/PkQJFXjWsy4gLdogzrjZ1YkM7wAIsHvA0vUR2Tpb.pdf', optik: { soru: 50, sure: 150, ceza: 0.25 } },
        { ad: '2021 · 29. Bilim Olimpiyatları', not: '3 Temmuz 2021 · 50 soru · 150 dk', url: 'https://bilimolimpiyatlari.tubitak.gov.tr/files/dzjBtuOhDwoiRpU9fOxww13NNXsx2JDf2Q33NsJB.pdf', cozum: 'https://bilimolimpiyatlari.tubitak.gov.tr/files/91KHArAlxdWK0WGHOlbgTirfCOzm3B0neQtU6MUx.pdf', optik: { soru: 50, sure: 150, ceza: 0.25 } }
      ] },
      { b: 'Uluslararası Kimya Olimpiyatı (IChO)', m: 'Teori problemleri İngilizce yayımlanır; birçok yılın Türkçe çevirisi de aynı sayfalarda yer alır. Süreyi kendine göre ayarlayabilirsin.', ogeler: [
        { ad: 'IChO 2026 · Özbekistan', not: 'Teori ve uygulama problemleri, çözümler ve çeviriler', url: 'https://www.icho2026.uz/problems', yazili: { sure: 300, problem: 9 } },
        { ad: 'IChO 2025 · Birleşik Arap Emirlikleri', not: 'Teori ve uygulama problemleri, çözümler ve çeviriler', url: 'https://www.icho2025.ae/problems', yazili: { sure: 300, problem: 9 } },
        { ad: 'IChO 2023 · İsviçre', not: 'Teori ve uygulama problemleri ile çözümleri (PDF)', url: 'https://www.icho2023.ch/problems', yazili: { sure: 300, problem: 9 } },
        { ad: 'Önceki IChO problemleri (TÜBİTAK)', not: '2016–2019 teori ve uygulama problemleri', url: 'https://icho2020.tubitak.gov.tr/onceki-sorular.html', yazili: { sure: 300, problem: 8 } },
        { ad: 'IChO problem arşivi (1968’den bugüne)', not: 'Bütün yılların teori ve uygulama problemleri', url: 'https://www.icho.sk/competition-problems/' }
      ] },
      { b: 'Bütün dallar ve yıllar', ogeler: [
        { ad: 'TÜBİTAK Bilim Olimpiyatları', not: 'Duyurular, çağrılar ve geçmiş yıl kitapçıkları', url: 'https://bilimolimpiyatlari.tubitak.gov.tr/tr' }
      ] }
    ],
    not: 'Kitapçıklar TÜBİTAK\'ındır; burada yalnız bağlantıları ve süreli çalışma aracı vardır. Kitapçık türünü (A/B) cevap anahtarında doğru seçmeyi unutma.'
  },
  analiz: {
    baslik: 'Olimpiyat yolu ve sınav biçimleri',
    giris: 'TÜBİTAK kimya olimpiyatında aşamalar, sınav biçimleri ve bu paketin nasıl kurulduğu. Bilgiler TÜBİTAK duyuruları, çağrı belgeleri ve resmî kitapçıklardan alındı.',
    bolumler: [
      { b: '1. aşama', m: [
        '2023 ve 2024 kimya kitapçıklarında sınav <b>32 çoktan seçmeli soru, 100 dakikadır</b>; 2021 ve 2022\'de 50 soruydu (2021: 150 dakika).',
        'Her soru eşit değerdedir ve <b>dört yanlış bir doğruyu götürür</b>; periyodik tablo ve sabitler kitapçığın başında verilir.',
        'Son iki sınav mayıs ortasında yapıldı: 17 Mayıs 2025 ve 16 Mayıs 2026. 2026 sınavına bütün dallarda 20.828 öğrenci ve 1.143 öğretmen katıldı.',
        '35. olimpiyatın (2027) tarihi açıklanınca bu bölümdeki geri sayım güncellenecek.'
      ] },
      { b: 'Sonraki aşamalar', m: [
        '1. aşamada başarılı olan öğrenciler, 2. aşamaya hazırlık için düzenlenen <b>yaz okuluna</b> çağrılır; 2025\'te bütün dallarda 511 öğrenci yaz okuluna ve 2. aşamaya katılmaya hak kazandı.',
        '2. aşama yazılı, uzun cevaplı problemlerden oluşur; başarılı öğrencilere ulusal düzeyde madalya verilir (2025\'te 224 öğrenci).',
        'Takım seçme sınavlarıyla uluslararası ve bölgesel olimpiyat takımları belirlenir.',
        'Uluslararası olimpiyatta altın, gümüş ya da bronz madalya alan lise öğrencileri, katıldıkları ilk üniversite giriş sınavında bir defaya mahsus ek katsayı ya da sınavsız yerleştirme hakkından yararlanır (TÜBİTAK çağrısı).'
      ] },
      { b: 'IChO', m: [
        'Uluslararası Kimya Olimpiyatı teori ve uygulama sınavlarından oluşur; ikisi ayrı günlerde yapılır ve her biri en çok 5 saat sürer.',
        'Problemler ve çözümleri her yıl ev sahibi ülkenin sitesinde yayımlanır; bağlantılar Arşiv sekmesindedir.'
      ] },
      { b: 'Bu paket nasıl kuruldu', m: [
        'Konu kapsamı lise kimyasının ötesine geçen olimpiyat konularına göre seçildi: temel hesaplar, atom ve molekül yapısı, termodinamik, denge, kinetik, elektrokimya, organik, inorganik ve deney becerileri.',
        'Çoktan seçmeli sorular 1. aşama tarzında veri, hesap ve yorum gerektirir; her sorunun adım adım çözümü vardır. Hesap sorularının bir kısmı her açılışta yeni sayılarla üretilir.',
        'Yazılı provalar bölümlüdür; her bölümün model çözümü ve puanlama ölçütü verilir, böylece kendi kâğıdını puanlayabilirsin.',
        'Provaların alan dağılımı TÜBİTAK\'ın resmî bir dağılımı değildir; bütün alanları dengeli tutmak için seçildi.'
      ] }
    ],
    kaynaklar: [
      ['TÜBİTAK · 32. Bilim Olimpiyatları 1. aşama kimya kitapçığı (2024)', 'https://bilimolimpiyatlari.tubitak.gov.tr/files/TFPV4Gujtgrt8msgyC4bgAgbEL9XqPVGOs0t7nle.pdf'],
      ['TÜBİTAK · 29. Bilim Olimpiyatları 1. aşama kimya kitapçığı (2021)', 'https://bilimolimpiyatlari.tubitak.gov.tr/files/91KHArAlxdWK0WGHOlbgTirfCOzm3B0neQtU6MUx.pdf'],
      ['TÜBİTAK · 34. Bilim Olimpiyatları 1. aşama sonuçları (2026)', 'https://tubitak.gov.tr/en/node/18910'],
      ['TÜBİTAK · 33. Bilim Olimpiyatları 2. aşama sonuçları', 'https://tubitak.gov.tr/tr/duyuru/33-bilim-olimpiyatlari-ikinci-asama-sinav-sonuclari-aciklandi'],
      ['TÜBİTAK · 2202 Bilim Olimpiyatları Programı 2026 çağrısı (öğrenci)', 'https://tubitak.gov.tr/sites/default/files/2026-01/2202_Bilim_Olimpiyatlari_Programi_2026_Yili_Cagri_Duyurusu-Ogrenci.pdf'],
      ['TÜBİTAK Bilim Olimpiyatları sitesi', 'https://bilimolimpiyatlari.tubitak.gov.tr/tr'],
      ['IChO problem arşivi', 'https://www.icho.sk/competition-problems/'],
      ['IChO 2026 problemleri', 'https://www.icho2026.uz/problems']
    ]
  },
  dosyalar: ['veri/olimpiyat-konu-1.js', 'veri/olimpiyat-konu-2.js', 'veri/olimpiyat-konu-3.js', 'veri/olimpiyat-yazili.js', 'veri/olimpiyat-denemeler.js']
});

/* Ortak hesap sorusu üreteçlerini olimpiyat konularına bağla (her açılışta yeni sayılar). */
(function () {
  var es = {
    'g-stok': 'ol-stok', 'g-seyreltme': 'ol-cozelti', 'g-koligatif': 'ol-cozelti', 'g-raoult': 'ol-cozelti',
    'g-gaz-yogunluk': 'ol-gaz', 'g-graham': 'ol-gaz', 'g-dalton': 'ol-gaz', 'g-bohr': 'ol-atom', 'g-birimhucre': 'ol-kati',
    'g-hess': 'ol-termo', 'g-gibbs': 'ol-termo', 'g-denge-g': 'ol-denge',
    'g-ph-asit': 'ol-asitbaz', 'g-ph-tuz': 'ol-asitbaz', 'g-tampon': 'ol-asitbaz', 'g-titrasyon': 'ol-asitbaz',
    'g-ksp': 'ol-cozunurluk', 'g-ortak-iyon': 'ol-cozunurluk', 'g-nernst': 'ol-elektro', 'g-faraday': 'ol-elektro',
    'g-kinetik1': 'ol-kinetik', 'g-arrhenius': 'ol-kinetik', 'g-yariomur': 'ol-kinetik', 'g-dbe': 'ol-org-yapi',
    'g-redoks-tit': 'ol-titrimetri', 'g-sertlik': 'ol-titrimetri', 'g-gravimetri': 'ol-titrimetri', 'g-beer': 'ol-olcum'
  };
  var U = HZ.veri.uretec;
  Object.keys(es).forEach(function (g) { var u = U[g]; if (u) HZ.uretecTanim('o' + g, { konu: es[g], z: u.z, uret: u.uret }); });
})();
