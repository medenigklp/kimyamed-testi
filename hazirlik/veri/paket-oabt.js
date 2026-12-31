HZ.paketTanim({
  id: 'oabt',
  ad: 'ÖABT Kimya',
  kisa: 'ÖABT Kimya',
  ust: 'Öğretmenlik Alan Bilgisi Testi · Kimya/Kimya Teknolojisi',
  alt: 'Lisans düzeyinde Temel, Analitik, Anorganik, Organik Kimya ve Fizikokimya. Konu özetleri, kartlar, soru bankası ve ÖSYM dağılımında süreli denemeler.',
  sinav: {
    ad: '2027-ÖABT', tarih: '2027-05-09', soru: 50, sure: 90, ceza: 0.25, secenek: 5,
    cezaMetin: '4Y = 1D', cezaAlt: 'yanlış götürür',
    kural: 'Ham puan, doğru sayısından yanlış sayısının dörtte biri çıkarılarak bulunur (4 yanlış 1 doğruyu götürür).',
    dagilim: [['temel', 16], ['analitik', 10], ['anorganik', 8], ['organik', 10], ['fizikokimya', 6]]
  },
  dagilimBaslik: 'Sınavın alan dağılımı ve bu bölümdeki içerik',
  kaynakNot: 'Dağılım: ÖSYM 2026-MEB-AGS Kılavuzu (Temel %32, Analitik %20, Anorganik %16, Organik %20, Fizikokimya %12). Kimya ÖABT\'de alan eğitimi testi yoktur.',
  olgular: {
    baslik: 'Rakamlarla ÖABT Kimya',
    liste: [
      ['9 Mayıs 2027', '2027 ÖABT günü (Pazar); AGS bir gün önce'],
      ['50 soru · 90 dk', 'soru başına 1 dakika 48 saniye'],
      ['2.812', '2026\'da Kimya ÖABT\'ye giren aday'],
      ['17,6 net', '2026 ortalaması (standart sapma 9,7)'],
      ['16 / 10 / 8 / 10 / 6', 'Temel / Analitik / Anorganik / Organik / Fizikokimya'],
      ['4 yanlış = 1 doğru', 'boş bırakmak bazen kazandırır']
    ],
    not: 'Kaynak: ÖSYM 2026-MEB-AGS Kılavuzu, 2026-MEB-AGS sonuçlarına ilişkin sayısal bilgiler ve ÖSYM 2027 sınav takvimi. Ortalama yalnız sınavı geçerli adaylar içindir.'
  },
  sekmeler: [['analiz', 'Çıkmış soru analizi']],
  alanlar: [
    { id: 'temel', ad: 'Temel Kimya', renk: '#3730A3', konular: ['t-madde', 't-atom', 't-periyodik', 't-bag', 't-vsepr', 't-mo', 't-etkilesim', 't-mol', 't-gaz', 't-cozelti'] },
    { id: 'analitik', ad: 'Analitik Kimya', renk: '#0E7490', konular: ['a-istatistik', 'a-asitbaz', 'a-tampon', 'a-titrasyon', 'a-ksp', 'a-cokturme', 'a-edta', 'a-redoks', 'a-enstrumantal'] },
    { id: 'anorganik', ad: 'Anorganik Kimya', renk: '#9A3412', konular: ['n-asitbaz', 'n-katihal', 'n-koord', 'n-kat', 'n-redoks', 'n-grup', 'n-nukleer'] },
    { id: 'organik', ad: 'Organik Kimya', renk: '#15803D', konular: ['o-adlandirma', 'o-stereo', 'o-asitlik', 'o-alken', 'o-sne', 'o-alkol', 'o-aromatik', 'o-karbonil', 'o-spektro'] },
    { id: 'fizikokimya', ad: 'Fizikokimya', renk: '#7E22CE', konular: ['f-termo1', 'f-termo2', 'f-denge', 'f-kinetik', 'f-elektro', 'f-cozelti'] }
  ],
  plan: {
    sira: ['t-atom', 'a-istatistik', 'o-adlandirma', 't-periyodik', 'a-asitbaz', 'f-termo1', 't-bag', 'a-tampon', 'o-stereo', 't-vsepr', 'n-asitbaz', 'f-termo2',
      't-mo', 'a-titrasyon', 'o-asitlik', 't-etkilesim', 'n-katihal', 'f-denge', 't-mol', 'a-ksp', 'o-alken', 't-gaz', 'n-koord', 'f-kinetik',
      't-cozelti', 'a-cokturme', 'o-sne', 't-madde', 'n-kat', 'f-elektro', 'a-edta', 'o-alkol', 'n-redoks', 'f-cozelti', 'a-redoks', 'o-aromatik',
      'n-grup', 'a-enstrumantal', 'o-karbonil', 'n-nukleer', 'o-spektro']
  },
  dosyalar: ['veri/konu-temel.js', 'veri/konu-analitik.js', 'veri/konu-anorganik.js', 'veri/konu-organik.js', 'veri/konu-fizikokimya.js', 'veri/oabt-denemeler.js'],
  analiz: {
    baslik: 'ÖABT Kimya çıkmış soru analizi',
    giris: 'ÖSYM\'nin yayımladığı kitapçıkları ve ÖABT soruları üzerine yapılmış akademik çalışmaları inceledik. Denemelerimizdeki konu ağırlıkları bu bulgulara göre kuruldu.',
    bolumler: [
      { b: 'Sınavın bugünkü yapısı', m: [
        '2025\'ten beri ÖABT, MEB Akademi Giriş Sınavı (MEB-AGS) kapsamında yapılıyor. Kimya/Kimya Teknolojisi testi <b>50 soru, 90 dakika</b>.',
        'Alan dağılımı: Temel Kimya %32 (16 soru), Analitik %20 (10), Anorganik %16 (8), Organik %20 (10), Fizikokimya %12 (6). Alan eğitimi soruları kaldırıldı.',
        'KPSS döneminde (2013–2024) test 75 soruydu: alan bilgisi ve 15 alan eğitimi sorusu. 2013–2021 kitapçıklarının tamamı, 2022–2026 kitapçıklarının ise yalnız %10\'u yayımlandı.',
        '2027\'de AGS 8 Mayıs Cumartesi, ÖABT 9 Mayıs Pazar günü; iki oturum ilk kez ayrı günlerde. Başvurular 19–29 Mart 2027.'
      ] },
      { b: '2026 sonuçları ne söylüyor?', m: [
        'Kimya ÖABT\'ye 2.812 aday girdi; ortalama 17,6 net, standart sapma 9,7. Ortalama aday soruların yaklaşık üçte birini net olarak çözebildi.',
        'Karşılaştırma: aynı yıl Fizik ortalaması 19,5, Biyoloji ortalaması 22,0 net. Kimya, sayısal alanların en zor testlerinden biri.',
        'Çıkarım: 25–30 net, adayların büyük bölümünün önüne geçirir. Her konuda temel hesapları hızla yapabilmek ve yanlış sayısını düşük tutmak belirleyici.'
      ] },
      { b: '2019–2021 kitapçıklarında konu sıklığı', m: [
        'Üç yılın 180 alan bilgisi sorusunu tek tek sınıflandırdık (ÖSYM etiket vermez; sınıflandırma bizimdir).',
        '<b>Analitik:</b> çöktürme titrasyonu ve K_{çç} her yıl 2–3 soru; EDTA ve kompleksometri her yıl 1–2; çok protonlu asit titrasyonu, tampon, zayıf asit-baz pH\'si ve kütle-yük denkliği düzenli. Gravimetri, Beer–Lambert, kromatografi, bağıl hata, iyonik şiddet, iyodometri ve permanganometri dönüşümlü.',
        '<b>Temel:</b> kuantum sayıları her yıl 1–2 soru; Lewis yapısı ve formal yük, VSEPR ve bağ açıları, polarlık, periyodik özellikler ve izoelektronik türler, moleküller arası etkileşimler her yıl. Gaz stokiyometrisi, Dalton, Graham, mol ve Avogadro sayısı, sınırlayıcı bileşen ve verim sık. 2026 örnek sorularında da gaz stokiyometrisi, mol, orbitaller ve periyodik özellikler var.',
        '<b>Anorganik:</b> sert-yumuşak asit-baz (HSAB), kompleks adlandırma, geometri, manyetik özellik, kristal alan yarılması ve karbonil geri bağlanması; birim hücre hesabı; asidik ortamda redoks denkleştirme.',
        '<b>Organik:</b> IUPAC adlandırma (1–2), stereomerkez ve R/S, yapı izomerliği, asitlik-bazlık sıralaması, alken ve alkin katılmaları (2), S_N1 ve radikal tepkimeler, elektrofilik ve nükleofilik aromatik yer değiştirme, <sup>1</sup>H NMR sinyal sayısı ve yarılma her yıl. 2026 örneğinde karboksilik asit anhidritleri.',
        '<b>Fizikokimya:</b> Hess ve oluşum entalpisi her yıl; kalorimetri, bağ enerjisi, ΔG = ΔH − TΔS, izotermal entropi, Carnot verimi; Nernst eşitliği ve denge sabiti her yıl; Faraday; Raoult ve koligatif özellikler; Le Chatelier ve K_c; hız sabiti ve aktivasyon enerjisi.'
      ] },
      { b: 'Akademik çalışmaların bulguları', m: [
        '2013–2018 ÖABT\'sindeki 83 analitik kimya sorusu Yenilenmiş Bloom Taksonomisi ile incelenmiş: soruların %49,4\'ü <b>uygulama</b> basamağında, %61,5\'i <b>işlemsel bilgi</b> boyutunda; üstbilişsel soru yok (Kastamonu Eğitim Dergisi, 2019).',
        '2013–2019 ÖABT\'sindeki 66 organik kimya sorusunda <b>anlama</b> basamağı %54,6, hatırlama %19,7; bilgi boyutunda kavramsal %45,5, olgusal %34,8 (2020).',
        'Çıkarım: Analitikte işlem basamaklarını otomatikleştir (titrasyon eğrisi, K_{çç}, EDTA, tampon). Organikte yapı okuma, adlandırma ve mekanizmayı kavrama odaklı çalış; ezber tek başına yetmez.'
      ] },
      { b: 'Denemelerimiz nasıl kuruldu?', m: [
        'Her deneme ÖSYM dağılımına uyar: 16 Temel, 10 Analitik, 8 Anorganik, 10 Organik, 6 Fizikokimya.',
        'Konu ağırlıkları yukarıdaki sıklıklara göre: her yıl çıkan konular her denemede, dönüşümlü çıkanlar denemeler arasında paylaştırıldı.',
        'Hesap soruları gerektirdiği sabitleri ve verileri soru içinde verir; öncüllü (I–II–III) sorular ÖSYM üslubundadır.',
        'Hesap sorularının bir bölümü her açılışta aynı kalır (deneme sabit), "Sınırsız pratik" bölümünde ise aynı soru tipi her seferinde yeni sayılarla gelir.'
      ] }
    ],
    kaynaklar: [
      ['ÖSYM · 2026-MEB-AGS Kılavuzu', 'https://dokuman.osym.gov.tr/pdfdokuman/2026/MEB-AGS/kilavuz_agsd08052026.pdf'],
      ['ÖSYM · 2026-MEB-AGS sonuçlarına ilişkin sayısal bilgiler', 'https://dokuman.osym.gov.tr/web/2026/8/2026-meb-ags-sinav-sonuclarina-liskin-sayisal-bilgiler-3p3l3d-31125057.pdf'],
      ['ÖSYM · 2026 ÖABT Kimya/Kimya Teknolojisi testi (%10)', 'https://dokuman.osym.gov.tr/web/2026/7/2026-meb-ags-ogretmenlik-alan-bilgisi-kimya-kimya-teknolojisi-testi-ve-cevap-anahtari-10-260mf7l8.pdf'],
      ['ÖSYM · 2025 ÖABT Kimya testi (%10)', 'https://dokuman.osym.gov.tr/pdfdokuman/2025/MEB-AGS/OABT/kimya_testi13072025.pdf'],
      ['ÖSYM · 2021 KPSS ÖABT Kimya', 'https://dokuman.osym.gov.tr/pdfdokuman/2021/KPSS/SINAVSORULARI/2021_OABT_Kimya.pdf'],
      ['ÖSYM · 2020 KPSS ÖABT Kimya', 'https://dokuman.osym.gov.tr/pdfdokuman/2020/KPSS/SINAVSORULARI/2020_OABT_Kimya.pdf'],
      ['ÖSYM · 2019 KPSS ÖABT Kimya', 'https://dokuman.osym.gov.tr/pdfdokuman/2019/KPSS/SINAVSORULARI/2019_OABT_Kimya.pdf'],
      ['MEB · Akademi Giriş Sınavı konu dağılımları açıklandı', 'https://www.meb.gov.tr/milli-egitim-bakanligi-akademi-giris-sinavi-konu-dagilimlari-aciklandi/haber/39480/tr'],
      ['Yenilenmiş Bloom Taksonomisine Göre Soru Analizi (KPSS/ÖABT Analitik Kimya), Kastamonu Eğitim Dergisi 27(6), 2019', 'https://dergipark.org.tr/en/download/article-file/848346'],
      ['Öğretmenlik Alan Bilgisi Testlerindeki Organik Kimya Sorularının Yenilenmiş Bloom Taksonomisine Göre Analizi, 2020', 'https://core.ac.uk/download/481567639.pdf']
    ]
  }
});
