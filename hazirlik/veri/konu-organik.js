/* ÖABT · Organik Kimya (10 soru) */
HZ.konuTanim({
  id: 'o-adlandirma', alan: 'organik', ad: 'Adlandırma ve fonksiyonel gruplar',
  giris: `IUPAC kuralları, ana zincir ve numaralandırma, fonksiyonel grup öncelik sırası, halkalı bileşikler ve yaygın adlar.`,
  ozet: [
    { b: `Ana zincir ve numaralandırma`, m: [
      `Ana zincir, en yüksek öncelikli fonksiyonel grubu içeren en uzun karbon zinciridir; eşitlikte daha çok dallanma taşıyan seçilir.`,
      `Numaralandırmada sıra: önce ana fonksiyonel grup, sonra çoklu bağlar, sonra sübstitüentler en küçük numara takımını alır.`,
      `Sübstitüentler alfabetik yazılır; di-, tri-, sek-, ters- (tert-) ön ekleri sıralamaya katılmaz, izo- katılır.`
    ] },
    { b: `Fonksiyonel grup önceliği`, m: [
      `Karboksilik asit > anhidrit > ester > açil halojenür > amit > nitril > aldehit > keton > alkol > amin > alken, alkin.`,
      `Ana grup sonek, diğerleri önek olur: okso (C=O), hidroksi (OH), amino, formil, karboksi, halo, alkoksi.`,
      `Örnek: HO{CH2CH2}CO{CH2}COOH → 5-hidroksi-3-oksopentanoik asit.`
    ] },
    { b: `Halkalar ve yaygın adlar`, m: [
      `Sikloalkanlarda tek sübstitüentte numara yazılmaz; iki sübstitüentte alfabetik önce gelen 1 numarayı alır.`,
      `İzopropil (CH_3)_2CH−, izobütil (CH_3)_2CHCH_2−, sek-bütil CH_3CH_2CH(CH_3)−, ters-bütil (CH_3)_3C−.`,
      `Ester adlandırması: alkil + -oat (etil etanoat = etil asetat); amitler -amit; nitriller -nitril.`
    ] }
  ],
  tuzaklar: [
    `Alfabetik sıra numaralandırmayı yalnız eşitlik durumunda belirler; önce en küçük numara takımına bakılır.`,
    `Alkenli alkollerde OH'ye en küçük numara verilir: pent-4-en-2-ol (pent-1-en-4-ol değil).`,
    `En uzun zincir, çizimde düz görünen zincir olmayabilir.`
  ],
  kartlar: [
    [`Fonksiyonel grup önceliğinde en üstte?`, `Karboksilik asit`],
    [`Keton grubu önek olarak nasıl yazılır?`, `okso-`],
    [`(CH_3)_3C− grubunun adı?`, `ters-bütil (tert-bütil)`],
    [`{CH3COOCH2CH3}'ün IUPAC adı?`, `Etil etanoat (etil asetat)`],
    [`Sıralamaya katılmayan çoklayıcı önekler?`, `di-, tri-, tetra-, sek-, ters-`]
  ],
  ornekler: [
    { m: `<mol s="CC(C)CC(CC)CC" w="210" h="110"></mol><br>Bileşiği IUPAC'a göre adlandırınız.`,
      a: [`En uzun zincir 6 karbondur (heksan).`, `Uçtan numaralandırmalar: {2,4} veya {3,5}; küçük takım {2,4}.`, `2'de metil, 4'te etil; alfabetik: etil önce.`],
      c: `4-etil-2-metilheksan` }
  ],
  sorular: [
    { id: `o-adlandirma-01`, z: 1, m: `<mol s="CC(C)CC(CC)CC" w="210" h="110"></mol><br>Yukarıda iskelet formülü verilen bileşiğin IUPAC adı aşağıdakilerden hangisidir?`,
      s: [`3-etil-5-metilheksan`, `2-metil-4-etilheksan`, `2,4-dietilpentan`, `4-etil-2-metilheksan`, `4-izopropilheksan`], d: 3,
      c: `En uzun zincir altı karbonludur. En küçük numara takımı {2,4} soldan numaralandırmayla elde edilir. Sübstitüentler alfabetik yazılır: 4-etil-2-metilheksan.` },
    { id: `o-adlandirma-02`, z: 1, m: `<mol s="C=CCC(O)C" w="180" h="100"></mol><br>Yukarıdaki bileşiğin IUPAC adı aşağıdakilerden hangisidir?`,
      s: [`Pent-1-en-4-ol`, `Pent-4-en-2-ol`, `Pent-4-en-2-on`, `4-hidroksipent-1-en`, `Pent-2-en-4-ol`], d: 1,
      c: `Ana fonksiyonel grup OH'dir ve en küçük numarayı alır: OH 2'de, çift bağ 4'te. Ad: pent-4-en-2-ol.` },
    { id: `o-adlandirma-03`, z: 2, m: `<mol s="OCCC(=O)CC(=O)O" w="230" h="100"></mol><br>Yukarıdaki bileşiğin IUPAC adı aşağıdakilerden hangisidir?`,
      s: [`1-hidroksi-3-oksopentan-5-oik asit`, `3-okso-5-hidroksipentanoik asit`, `5-hidroksi-3-oksopentanoik asit`, `5-karboksi-3-oksopentan-1-ol`, `3,5-dioksopentan-1-ol`], d: 2,
      c: `En yüksek öncelikli grup COOH'dir; karbonu 1 numaradır. Keton 3'te (okso), OH 5'te (hidroksi). Önekler alfabetik: hidroksi, okso.` },
    { id: `o-adlandirma-04`, z: 1, m: `<mol s="CCC1CCCC(C)C1" w="170" h="120"></mol><br>Yukarıdaki bileşiğin IUPAC adı aşağıdakilerden hangisidir?`,
      s: [`1-etil-3-metilsikloheksan`, `1-metil-3-etilsikloheksan`, `1-etil-5-metilsikloheksan`, `3-etil-1-metilsikloheksan`, `1-etil-3-metilsiklopentan`], d: 0,
      c: `Halkada sübstitüentler 1 ve 3 konumundadır; her iki yönde de {1,3} çıktığından alfabetik önce gelen etil 1 numarayı alır: 1-etil-3-metilsikloheksan.` },
    { id: `o-adlandirma-05`, z: 1, m: `Aşağıdaki bileşiklerden hangisi bir amittir?`,
      s: [`<mol s="CC(=O)N" w="110" h="80"></mol>`, `<mol s="CC(=O)OC" w="120" h="80"></mol>`, `<mol s="CCN" w="100" h="70"></mol>`, `<mol s="CC#N" w="110" h="60"></mol>`, `<mol s="CC(=O)Cl" w="110" h="80"></mol>`], d: 0,
      c: `Amit grubunda karbonil karbonu azota bağlıdır (–CONH_2): asetamit. Diğerleri sırasıyla ester (metil asetat), amin (etilamin), nitril (asetonitril) ve açil klorürdür (asetil klorür).` }
  ]
});

HZ.konuTanim({
  id: 'o-stereo', alan: 'organik', ad: 'İzomerlik ve stereokimya',
  giris: `Yapı izomerleri, konformasyon analizi, E/Z ve R/S adlandırması, enantiomer, diastereomer ve mezo bileşikler.`,
  ozet: [
    { b: `Konformasyon`, m: [
      `Bütanda anti en kararlı, gauche ondan biraz az kararlı, metillerin çakıştığı konformasyon en kararsızdır.`,
      `Sikloheksanın sandalye konformasyonu en kararlıdır (kayık ve yarım sandalyeden). Büyük sübstitüent ekvatoral konumu tercih eder (1,3-diaksiyal etkileşimden kaçınma).`,
      `cis-1,2 ve trans-1,3 dimetilsikloheksanda bir metil aksiyal, biri ekvatoraldir; trans-1,2 ve cis-1,3'te ikisi birden ekvatoral olabilir.`
    ] },
    { b: `Konfigürasyon`, m: [
      `CIP önceliği: doğrudan bağlı atomun atom numarası; eşitlikte sonraki atomlara bakılır; çoklu bağ atomları tekrarlanmış sayılır (–COOH > –CHO > –CH_2OH).`,
      `R/S: en düşük öncelikli grup gözlemciden uzakta iken 1→2→3 saat yönündeyse R, tersiyse S. Düşük öncelikli grup öndeyse görülen yön tersine çevrilir.`,
      `E/Z: her çift bağ karbonunda yüksek öncelikli gruplar aynı taraftaysa Z, zıt taraftaysa E.`
    ] },
    { b: `Stereoizomer türleri`, m: [
      `Enantiomerler ayna görüntüsüdür, çakışmaz; fiziksel özellikleri aynı, düzlem polarize ışığı zıt yönde eşit açıyla çevirir.`,
      `Diastereomerler ayna görüntüsü olmayan stereoizomerlerdir; fiziksel özellikleri farklıdır.`,
      `n kiral merkezli bileşikte en çok 2^n stereoizomer vardır; mezo bileşikler sayıyı azaltır (2,3-dibromobütan: 3 stereoizomer).`,
      `Rasemik karışım (eşit enantiomer) optikçe inaktiftir.`
    ] }
  ],
  tuzaklar: [
    `Kiral merkez taşıyan her bileşik kiral değildir: mezo bileşikler iç simetri düzlemi taşır.`,
    `R/S ile (+)/(−) arasında doğrudan ilişki yoktur; çevirme yönü deneyle bulunur.`,
    `Halkadaki çift bağlarda (küçük halkalar) E/Z izomerliği tanımlanmaz.`
  ],
  kartlar: [
    [`2,3-dibromobütanın stereoizomer sayısı?`, `3 (RR, SS, mezo)`],
    [`Enantiomerlerin farkı?`, `Düzlem polarize ışığı zıt yönde çevirirler; kiral ortamla farklı etkileşirler.`],
    [`Metilsikloheksanda kararlı konformer?`, `Metil ekvatoral`],
    [`–COOH, –CHO, –CH_2OH önceliği?`, `–COOH > –CHO > –CH_2OH`],
    [`Düşük öncelikli grup öndeyken saat yönü görülürse?`, `S`],
    [`Rasemik karışım nedir?`, `Enantiomerlerin 1:1 karışımı; optikçe inaktif`]
  ],
  ornekler: [
    { m: `cis-1,2-dimetilsikloheksan ile trans-1,2-dimetilsikloheksanın kararlılıklarını karşılaştırınız.`,
      a: [`cis-1,2: sandalyede bir metil aksiyal, biri ekvatoral (a,e).`, `trans-1,2: ikisi ekvatoral (e,e) olabilen konformer baskındır.`, `Aksiyal metil 1,3-diaksiyal etkileşimlerle kararlılığı düşürür.`],
      c: `trans-1,2-dimetilsikloheksan daha kararlıdır.` }
  ],
  sorular: [
    { id: `o-stereo-01`, z: 2, m: `2,3-dibromobütan için yazılabilecek stereoizomerlerin toplam sayısı kaçtır?`,
      s: [`1`, `2`, `3`, `4`, `6`], d: 2,
      c: `İki kiral merkez 4 kombinasyon verir: (2R,3R), (2S,3S), (2R,3S) ve (2S,3R). Son ikisi iç simetri düzlemi taşıyan aynı mezo bileşiktir. Toplam 3 stereoizomer.` },
    { id: `o-stereo-02`, z: 1, m: `Aşağıdaki bileşiklerden hangisi optikçe aktiftir?`,
      s: [`2-bromopropan`, `3-bromopentan`, `2-bromobütan`, `mezo-tartarik asit`, `1-bromobütan`], d: 2,
      c: `2-bromobütanın C2 atomuna dört farklı grup (H, Br, {CH3}, {C2H5}) bağlıdır; bileşik kiraldir. 2-bromopropan ve 3-bromopentanda aynı iki grup vardır; mezo-tartarik asit iç simetri düzlemi taşır.` },
    { id: `o-stereo-03`, z: 2, m: `Cahn–Ingold–Prelog kurallarına göre aşağıdaki grupların hangisinin önceliği en yüksektir?`,
      s: [`–{CH2OH}`, `–CHO`, `–C(CH_3)_3`, `–COOH`, `–CH=CH_2`], d: 3,
      c: `Hepsinde ilk atom C'dir; ikinci atom kümelerine bakılır: –COOH (O,O,O), –CHO (O,O,H), –{CH2OH} (O,H,H), –C(CH_3)_3 (C,C,C), –CH=CH_2 (C,C,H). En yüksek öncelik –COOH'dir.` },
    { id: `o-stereo-04`, z: 2, m: `Sikloheksan konformasyonlarıyla ilgili,`, o: [`Sandalye konformasyonu kayık konformasyonundan daha kararlıdır.`, `cis-1,2-dimetilsikloheksanın en kararlı konformerinde iki metil grubu da ekvatoraldir.`, `Metilsikloheksanda metil grubunun ekvatoral olduğu konformer daha kararlıdır.`], k: `yargılarından hangileri doğrudur?`,
      s: [`Yalnız I`, `Yalnız II`, `Yalnız III`, `I ve III`, `II ve III`], d: 3,
      c: `I ve III doğrudur. cis-1,2 düzende sandalyenin iki konformerinde de bir metil aksiyal, diğeri ekvatoraldir; II yanlıştır.` },
    { id: `o-stereo-05`, z: 2, m: `Bir kiral merkezde öncelik sırası –OH > –{C2H5} > –{CH3} > –H'dir. Molekül, H atomu gözlemciye doğru (öne) yönelmiş şekilde bakıldığında –OH → –{C2H5} → –{CH3} yönü saat yönünde görülüyor.<br>Bu merkezin konfigürasyonu aşağıdakilerden hangisidir?`,
      s: [`R`, `E`, `Z`, `Mezo`, `S`], d: 4,
      c: `Kurala göre en düşük öncelikli grup arkada iken bakılır. H öndeyken görülen yön gerçek yönün tersidir: saat yönü görünüyorsa konfigürasyon S'dir.` },
    { id: `o-stereo-06`, z: 2, m: `(2R,3R)-2,3-dihidroksibütanoik asit ile (2R,3S)-2,3-dihidroksibütanoik asit arasındaki ilişki aşağıdakilerden hangisidir?`,
      s: [`Özdeş`, `Diastereomer`, `Enantiomer`, `Yapı izomeri`, `Konformer`], d: 1,
      c: `Bir merkez aynı (2R), diğeri farklı (3R/3S): ayna görüntüsü değildirler. Ayna görüntüsü olmayan stereoizomerler diastereomerdir. Enantiomeri (2S,3S) olurdu.` },
    { id: `o-stereo-07`, z: 1, m: `Aşağıdaki bileşiklerden hangisi E/Z (geometrik) izomerliği gösterir?`,
      s: [`Pent-2-en`, `2-metilbüt-2-en`, `But-1-en`, `1,1-dikloroeten`, `Propen`], d: 0,
      c: `Pent-2-en'de çift bağın her karbonunda iki farklı grup vardır (C2: H, {CH3}; C3: H, {C2H5}). Diğerlerinde çift bağ karbonlarından biri iki özdeş grup taşır.` }
  ]
});

HZ.konuTanim({
  id: 'o-asitlik', alan: 'organik', ad: 'Organik asitlik-bazlık, rezonans ve indüktif etki',
  giris: `Eşlenik baz kararlılığına göre asitlik, hibritleşme, rezonans ve indüktif etki; aminlerin ve azotlu halkaların bazlığı.`,
  ozet: [
    { b: `Asitliği belirleyenler`, m: [
      `Asitlik, eşlenik bazın kararlılığıyla artar. Aynı periyotta elektronegatiflik ({CH4} < {NH3} < {H2O} < HF), aynı grupta atom büyüklüğü belirleyicidir.`,
      `Hibritleşme: s karakteri arttıkça eşlenik baz kararlı: alkan (pK_a ≈ 50) < alken (≈ 44) < alkin (≈ 25).`,
      `Rezonans: karboksilik asit (pK_a ≈ 4,8) > fenol (≈ 10) > alkol (≈ 16).`,
      `İndüktif etki: elektron çeken grup asitliği artırır ve uzaklıkla azalır: {Cl3C}COOH > {Cl2CH}COOH > {ClCH2}COOH > {CH3COOH}.`,
      `Fenolde o/p konumundaki {NO2} asitliği artırır (p-nitrofenol pK_a 7,2), alkil ve metoksi azaltır.`
    ] },
    { b: `Bazlık`, m: [
      `Alkilaminler amonyaktan baziktir; anilinde azotun çifti halkaya delokalize olduğundan bazlık düşer; amitler neredeyse bazik değildir.`,
      `Piridin (sp^2 N, pK_{aH} 5,2) piperidinden (sp^3 N, 11,1) zayıf bazdır. Pirolde N'nin çifti aromatik sekstete katılır; pirol çok zayıf bazdır.`
    ] }
  ],
  tuzaklar: [
    `Etin, etenden daha asidiktir (sp karbonu).`,
    `İndüktif etki birkaç bağda hızla söner: 3-kloropropanoik asit, kloroasetik asitten belirgin zayıftır.`,
    `Anilin amonyaktan zayıf bazdır.`
  ],
  kartlar: [
    [`Fenol neden alkollerden asidiktir?`, `Fenoksit iyonu rezonansla kararlı`],
    [`Alkin, alken, alkan asitlik sırası?`, `Alkin > alken > alkan`],
    [`Piridin mi piperidin mi daha bazik?`, `Piperidin`],
    [`Pirolün bazlığı neden çok düşüktür?`, `N'nin çifti aromatik π sistemine katılır.`],
    [`p-Nitrofenolün pK_a'sı fenolden büyük mü küçük mü?`, `Küçük (daha asidik, ≈ 7,2)`]
  ],
  ornekler: [
    { m: `Kloroasetik asit, dikloroasetik asit, asetik asit ve 3-kloropropanoik asidi asitlik kuvvetine göre sıralayınız.`,
      a: [`Cl elektron çeker, karboksilat anyonunu kararlı kılar; Cl sayısı arttıkça etki artar.`, `3-kloropropanoik asitte Cl bir karbon uzaktadır, etki zayıflar.`],
      c: `Dikloroasetik > kloroasetik > 3-kloropropanoik > asetik` }
  ],
  sorular: [
    { id: `o-asitlik-01`, z: 1, m: `Asetik asit, fenol, etanol ve etinin asitlik kuvvetlerinin büyükten küçüğe sıralanışı aşağıdakilerden hangisidir?`,
      s: [`Fenol > asetik asit > etanol > etin`, `Asetik asit > etanol > fenol > etin`, `Asetik asit > fenol > etanol > etin`, `Etin > etanol > fenol > asetik asit`, `Asetik asit > fenol > etin > etanol`], d: 2,
      c: `pK_a değerleri yaklaşık: asetik asit 4,8; fenol 10; etanol 16; etin 25. Karboksilat ve fenoksit rezonansla kararlıdır; asetilür iyonu sp karbonu taşır ama alkoksitten kararsızdır.` },
    { id: `o-asitlik-02`, z: 2, m: `Dikloroasetik asit, kloroasetik asit, 3-kloropropanoik asit ve asetik asidin asitlik kuvvetlerinin büyükten küçüğe sıralanışı aşağıdakilerden hangisidir?`,
      s: [`Asetik > 3-kloropropanoik > kloroasetik > dikloroasetik`, `Dikloroasetik > kloroasetik > 3-kloropropanoik > asetik`, `Kloroasetik > dikloroasetik > asetik > 3-kloropropanoik`, `Dikloroasetik > 3-kloropropanoik > kloroasetik > asetik`, `3-kloropropanoik > kloroasetik > dikloroasetik > asetik`], d: 1,
      c: `Elektron çeken Cl karboksilat anyonunu kararlı kılar: iki Cl bir Cl'den etkilidir. Cl'nin karboksile uzaklığı arttıkça indüktif etki azalır; Cl içermeyen asetik asit en zayıftır.` },
    { id: `o-asitlik-03`, z: 2, m: `Sikloheksilamin, anilin, asetamit ve amonyağın sulu çözeltideki bazlık kuvvetlerinin büyükten küçüğe sıralanışı aşağıdakilerden hangisidir?`,
      s: [`Anilin > sikloheksilamin > amonyak > asetamit`, `Amonyak > sikloheksilamin > asetamit > anilin`, `Asetamit > anilin > amonyak > sikloheksilamin`, `Sikloheksilamin > amonyak > anilin > asetamit`, `Sikloheksilamin > anilin > amonyak > asetamit`], d: 3,
      c: `Alkil grubu azotta elektron yoğunluğunu artırır (sikloheksilamin en bazik). Anilinde azotun çifti halkaya, asetamitte karbonile delokalize olur; amitteki rezonans daha güçlüdür.` },
    { id: `o-asitlik-04`, z: 1, m: `Aşağıdaki fenollerden hangisinin asitliği en fazladır?`,
      s: [`Fenol`, `p-Metilfenol (p-krezol)`, `p-Metoksifenol`, `m-Metilfenol`, `p-Nitrofenol`], d: 4,
      c: `p-Konumundaki {NO2} grubu, fenoksit iyonunun negatif yükünü rezonans ve indüksiyonla dağıtır; pK_a ≈ 7,2. Metil ve metoksi elektron verir, asitliği azaltır.` },
    { id: `o-asitlik-05`, z: 2, m: `Azotlu bileşiklerin bazlığıyla ilgili,`, o: [`Etinin asitliği eteninkinden azdır.`, `Piridinin bazlığı piperidininkinden azdır.`, `Pirolde azotun ortaklanmamış elektron çifti aromatik sisteme katıldığından pirol çok zayıf bir bazdır.`], k: `yargılarından hangileri doğrudur?`,
      s: [`Yalnız I`, `Yalnız II`, `Yalnız III`, `I ve III`, `II ve III`], d: 4,
      c: `II doğru: piridin azotu sp^2'dir, çift çekirdeğe yakındır. III doğru. I yanlış: sp karbonundaki eşlenik baz daha kararlıdır; etin (pK_a 25) eten (44) den asidiktir.` },
    { id: `o-asitlik-06`, z: 1, m: `Asetik asidin etanolden çok daha kuvvetli asit olmasının temel nedeni aşağıdakilerden hangisidir?`,
      s: [`Asetat iyonunun negatif yükünün rezonansla iki oksijene dağılması`, `Asetik asidin molar kütlesinin daha büyük olması`, `Etanolün suda çözünmemesi`, `Asetik asitte hidrojen bağı bulunmaması`, `Etoksit iyonunun rezonansla kararlı olması`], d: 0,
      c: `Asetat iyonunda negatif yük iki eşdeğer oksijen üzerinde delokalizedir; eşlenik baz kararlılaşır. Etoksitte yük tek oksijende kalır.` }
  ]
});

HZ.konuTanim({
  id: 'o-alken', alan: 'organik', ad: 'Alkanlar, alkenler ve alkinler',
  giris: `Radikal halojenleme, elektrofilik katılma ve Markovnikov kuralı, karbokatyon çevrilmesi, hidroborasyon, ozonoliz, alkinlerin indirgenmesi ve hidratasyonu.`,
  ozet: [
    { b: `Alkanlar`, m: [
      `Radikal halojenleme: başlama, ilerleme, sonlanma basamakları. Radikal kararlılığı 3° > 2° > 1° > metil.`,
      `Bromlama klorlamadan çok daha seçicidir (3° H'yi tercih eder). Monohalojenleme ürün sayısı eşdeğer olmayan H türü sayısına eşittir.`
    ] },
    { b: `Alkenlere katılma`, m: [
      `HX ve asit katalizli su katılması Markovnikov'dur (H daha çok H taşıyan karbona); karbokatyon üzerinden yürür, 1,2-hidrür veya metil kayması olabilir.`,
      `Peroksit varlığında HBr anti-Markovnikov katılır (radikal mekanizma).`,
      `Oksimerkürasyon-demerkürasyon Markovnikov alkol verir, çevrilme olmaz. Hidroborasyon-yükseltgenme anti-Markovnikov ve syn katılmadır.`,
      `{Br2} katılması halonyum iyonu üzerinden anti'dir: trans-büt-2-en mezo, cis-büt-2-en rasemik 2,3-dibromobütan verir.`,
      `{H2}/Pt ve {OsO4} (soğuk seyreltik {KMnO4}) syn katılır. Ozonoliz (Zn/{H2O} veya {(CH3)2S}) aldehit ve keton verir; sıcak derişik {KMnO4} karbonları karboksilik asit, keton veya {CO2}'ye yükseltger.`
    ] },
    { b: `Alkinler`, m: [
      `Terminal alkinler asidiktir; {NaNH2} ile asetilür oluşur, alkil halojenürle alkillenir.`,
      `Lindlar katalizörü cis-alken, Na/sıvı {NH3} trans-alken verir.`,
      `{HgSO4}/{H2SO4} ile hidratasyon Markovnikov enol üzerinden keton verir (terminal alkinden metil keton); hidroborasyon terminal alkinden aldehit verir.`
    ] }
  ],
  tuzaklar: [
    `3-metilbüt-1-en'e HCl katılmasında hidrür kayması nedeniyle ana ürün 2-kloro-2-metilbütandır.`,
    `Hidroborasyonda H ve OH aynı taraftan (syn) katılır: 1-metilsiklopentenden trans-2-metilsiklopentanol oluşur.`,
    `Alkin hidratasyonu aldehit değil keton verir (etin hariç: asetaldehit).`
  ],
  kartlar: [
    [`HBr + alken, peroksit varlığında?`, `Anti-Markovnikov (radikal)`],
    [`Hidroborasyon-yükseltgenmenin yönelimi ve stereokimyası?`, `Anti-Markovnikov, syn`],
    [`trans-büt-2-en + {Br2} ürünü?`, `mezo-2,3-dibromobütan`],
    [`Lindlar ile alkin indirgemesi?`, `cis-alken`],
    [`Na/{NH3}(s) ile alkin indirgemesi?`, `trans-alken`],
    [`2-metilpent-2-en ozonolizi?`, `Aseton + propanal`]
  ],
  ornekler: [
    { m: `3-metilbüt-1-en'e HCl katılmasının ana ürününü mekanizmayla açıklayınız.`,
      a: [`{H^+} terminal karbona katılır, 2° karbokatyon oluşur (C2).`, `Komşu C3'teki H, hidrür olarak kayar; daha kararlı 3° karbokatyon oluşur.`, `{Cl^-} 3° karbokatyona bağlanır.`],
      c: `2-kloro-2-metilbütan (çevrilmiş ürün)` }
  ],
  sorular: [
    { id: `o-alken-01`, z: 2, m: `2-Metilbütanın ışık altında klorla monoklorlanması sonucu oluşabilecek yapı izomeri ürünlerin sayısı kaçtır? (Stereoizomerler ayrı sayılmayacaktır.)`,
      s: [`2`, `3`, `4`, `5`, `6`], d: 2,
      c: `(CH_3)_2CH{CH2CH3}'te eşdeğer olmayan dört H türü vardır: iki eşdeğer {CH3} (C1), C2–H, C3–{H2}, C4–{H3}. Ürünler: 1-kloro-2-metilbütan, 2-kloro-2-metilbütan, 2-kloro-3-metilbütan, 1-kloro-3-metilbütan.` },
    { id: `o-alken-02`, z: 3, m: `3-Metilbüt-1-en'e HCl katılmasıyla oluşan ana ürün aşağıdakilerden hangisidir?`,
      s: [`1-Kloro-3-metilbütan`, `2-Kloro-3-metilbütan`, `1-Kloro-2-metilbütan`, `2-Kloro-2-metilbütan`, `3-Kloro-3-metilbüt-1-en`], d: 3,
      c: `Markovnikov katılmasıyla önce 2° karbokatyon (C2) oluşur. Komşu C3'ten 1,2-hidrür kaymasıyla daha kararlı 3° karbokatyon oluşur ve {Cl^-} buraya bağlanır: 2-kloro-2-metilbütan.` },
    { id: `o-alken-03`, z: 2, m: `1-Metilsiklopentenin önce {BH3} (THF), sonra {H2O2}/NaOH ile tepkimesinden oluşan ana ürün aşağıdakilerden hangisidir?`,
      s: [`1-Metilsiklopentanol`, `trans-2-Metilsiklopentanol`, `cis-2-Metilsiklopentanol`, `Siklopentilmetanol`, `2-Metilsiklopentanon`], d: 1,
      c: `Hidroborasyon anti-Markovnikov'dur: OH, daha az sübstitüe C2'ye bağlanır. H ve B (sonra OH) aynı yüzden katıldığından katılan H ile OH cis, metil ile OH ise trans konumda olur.` },
    { id: `o-alken-04`, z: 2, m: `Bir alken ozonla tepkimeye sokulup ardından Zn/{H2O} ile işlendiğinde yalnız aseton ve propanal oluşuyor.<br>Alken aşağıdakilerden hangisidir?`,
      s: [`2-Metilpent-1-en`, `3-Metilpent-2-en`, `2-Metilpent-2-en`, `Heks-2-en`, `4-Metilpent-2-en`], d: 2,
      c: `Aseton (CH_3)_2C=O ve propanal O=CHCH_2CH_3 parçaları çift bağla birleştirilir: (CH_3)_2C=CHCH_2CH_3, yani 2-metilpent-2-en.` },
    { id: `o-alken-05`, z: 2, m: `But-2-in ile ilgili,`, o: [`{H2} ile Lindlar katalizörü varlığında cis-büt-2-en oluşturur.`, `Sıvı amonyakta Na ile trans-büt-2-en oluşturur.`, `{HgSO4}/{H2SO4} ile hidratasyonundan bütan-2-on oluşur.`], k: `yargılarından hangileri doğrudur?`,
      s: [`Yalnız I`, `Yalnız II`, `Yalnız III`, `I ve III`, `I, II ve III`], d: 4,
      c: `Üçü de doğrudur. Lindlar katalizörü syn hidrojenlemeyle cis, Na/{NH3} ise trans alken verir; hidratasyon enol üzerinden ketona (bütan-2-on) dönüşür.` },
    { id: `o-alken-06`, z: 3, m: `trans-Büt-2-en'e {CCl4} içinde {Br2} katılmasıyla oluşan ürün aşağıdakilerden hangisidir?`,
      s: [`Rasemik (2R,3R)/(2S,3S)-2,3-dibromobütan`, `Yalnız (2R,3R)-2,3-dibromobütan`, `1,2-Dibromobütan`, `2-Bromobütan`, `mezo-2,3-Dibromobütan`], d: 4,
      c: `{Br2} katılması bromonyum iyonu üzerinden anti yönlüdür. trans alkene anti katılma mezo ürünü verir; cis alken ise rasemik karışım verirdi.` }
  ]
});

HZ.konuTanim({
  id: 'o-sne', alan: 'organik', ad: 'Alkil halojenürler: S_N1, S_N2, E1, E2',
  giris: `Nükleofilik yer değiştirme ve ayrılma mekanizmaları, kinetik, stereokimya, çözücü ve substrat etkisi, Zaitsev ve Hofmann ürünleri.`,
  ozet: [
    { b: `S_N2 ve S_N1`, m: [
      `S_N2: tek basamaklı, hız = k[RX][Nu]; nükleofil arkadan saldırır, konfigürasyon döner (Walden). Hız: metil > 1° > 2° >> 3° (sterik engel). Polar aprotik çözücü (DMSO, aseton, DMF) hızlandırır.`,
      `S_N1: iki basamaklı, hız = k[RX]; karbokatyon ara ürünü, rasemleşme, çevrilme. Hız: 3° > 2° (alil, benzil de hızlı). Polar protik çözücü ve zayıf nükleofil (solvoliz).`,
      `İyi ayrılan grup zayıf bazdır: {I^-} > {Br^-} > {Cl^-} > {F^-}; OH ancak protonlanınca veya tosilata dönüşünce ayrılır.`
    ] },
    { b: `E2 ve E1`, m: [
      `E2: tek basamaklı, güçlü baz; H ve ayrılan grup anti-periplanar olmalı. Genellikle Zaitsev (daha sübstitüe) alken; hacimli baz (t-BuOK) Hofmann (az sübstitüe) alkeni verir.`,
      `E1: karbokatyon üzerinden, S_N1 ile yarışır; yüksek sıcaklık ayrılmayı kayırır; Zaitsev ürünü.`,
      `3° halojenür + güçlü baz → E2; 1° halojenür + güçlü, küçük nükleofil → S_N2.`
    ] }
  ],
  tuzaklar: [
    `S_N1'in hızı nükleofilin derişimine bağlı değildir.`,
    `E2'de gerekli geometri anti-periplanardır (sin değil).`,
    `Polar protik çözücüde nükleofillik {I^-} > {Br^-} > {Cl^-} > {F^-}; polar aprotikte sıra terse döner.`
  ],
  kartlar: [
    [`S_N2'nin hız ifadesi?`, `hız = k[RX][Nu]`],
    [`S_N2 stereokimyası?`, `Konfigürasyon dönmesi (Walden)`],
    [`S_N1 stereokimyası?`, `Rasemleşme (karbokatyon düzlemsel)`],
    [`Hacimli baz hangi alkeni verir?`, `Hofmann (az sübstitüe)`],
    [`E2 geometrisi?`, `Anti-periplanar H ve ayrılan grup`],
    [`S_N2 için en uygun çözücü türü?`, `Polar aprotik (DMSO, aseton, DMF)`]
  ],
  ornekler: [
    { m: `2-bromo-2-metilbütanın (a) NaOEt/EtOH ve (b) t-BuOK/t-BuOH ile tepkimelerinin ana ürünlerini belirleyiniz.`,
      a: [`3° halojenür, güçlü bazla E2 verir.`, `(a) Küçük etoksit iç H'yi koparır: daha sübstitüe 2-metilbüt-2-en (Zaitsev).`, `(b) Hacimli t-BuO^− uçtaki erişilebilir {CH3} hidrojenini koparır: 2-metilbüt-1-en (Hofmann).`],
      c: `(a) 2-metilbüt-2-en; (b) 2-metilbüt-1-en` }
  ],
  sorular: [
    { id: `o-sne-01`, z: 1, m: `{CH3Br}, {CH3CH2Br}, (CH_3)_2CHBr ve (CH_3)_3CBr bileşiklerinin aseton içinde {NaI} ile S_N2 tepkime hızlarının büyükten küçüğe sıralanışı aşağıdakilerden hangisidir?`,
      s: [`{CH3Br} > {CH3CH2Br} > (CH_3)_2CHBr > (CH_3)_3CBr`, `(CH_3)_3CBr > (CH_3)_2CHBr > {CH3CH2Br} > {CH3Br}`, `{CH3CH2Br} > {CH3Br} > (CH_3)_2CHBr > (CH_3)_3CBr`, `(CH_3)_2CHBr > {CH3CH2Br} > {CH3Br} > (CH_3)_3CBr`, `{CH3Br} > (CH_3)_2CHBr > {CH3CH2Br} > (CH_3)_3CBr`], d: 0,
      c: `S_N2'de nükleofil arkadan saldırır; sterik engel arttıkça hız düşer: metil > 1° > 2° >> 3°. 3° halojenür pratikte S_N2 vermez.` },
    { id: `o-sne-02`, z: 2, m: `(R)-2-Bromobütan, aseton içinde NaOH ile S_N2 tepkimesi veriyor.<br>Oluşan alkol aşağıdakilerden hangisidir?`,
      s: [`(R)-Bütan-2-ol`, `(S)-Bütan-2-ol`, `Rasemik bütan-2-ol`, `Bütan-1-ol`, `2-Metilpropan-2-ol`], d: 1,
      c: `S_N2'de {OH^-} ayrılan bromun tam karşısından saldırır ve konfigürasyon döner. OH grubu Br'nin önceliğini aldığından (R)-bromür (S)-alkole dönüşür.` },
    { id: `o-sne-03`, z: 2, m: `2-Bromo-2-metilbütanın potasyum ters-bütoksit (t-BuOK) ile tepkimesinde oluşan ana ürün aşağıdakilerden hangisidir?`,
      s: [`2-Metilbüt-2-en`, `3-Metilbüt-1-en`, `2-ters-Bütoksi-2-metilbütan`, `2-Metilbütan-2-ol`, `2-Metilbüt-1-en`], d: 4,
      c: `3° halojenür güçlü bazla E2 verir. Hacimli t-BuO^− sterik olarak erişilebilir uç {CH3} hidrojenini koparır; az sübstitüe Hofmann ürünü 2-metilbüt-1-en ana üründür.` },
    { id: `o-sne-04`, z: 2, m: `Alkil halojenür tepkimeleriyle ilgili,`, o: [`S_N1 tepkimesinin hızı nükleofilin derişimine bağlı değildir.`, `E2 tepkimesinde koparılan H ile ayrılan grubun sin-periplanar olması gerekir.`, `S_N2 tepkimeleri polar aprotik çözücülerde hızlanır.`], k: `yargılarından hangileri doğrudur?`,
      s: [`Yalnız I`, `Yalnız II`, `Yalnız III`, `I ve III`, `II ve III`], d: 3,
      c: `I ve III doğrudur. E2 için gereken geometri anti-periplanardır; II yanlıştır.` },
    { id: `o-sne-05`, z: 1, m: `{CH3Br} ile {OH^-} arasındaki S_N2 tepkimesinde her iki tepkenin derişimi de iki katına çıkarılırsa tepkime hızı kaç katına çıkar?`,
      s: [`1`, `2`, `4`, `8`, `½`], d: 2,
      c: `hız = k[{CH3Br}][{OH^-}]; iki derişim de iki katına çıkınca hız 2 * 2 = 4 katına çıkar.` },
    { id: `o-sne-06`, z: 3, m: `(CH_3)_3CBr, (CH_3)_2CHBr, {CH3CH2Br} ve benzil bromürün ({C6H5CH2Br}) sulu etanoldeki S_N1 solvoliz hızlarıyla ilgili aşağıdakilerden hangisi doğrudur?`,
      s: [`{CH3CH2Br}, (CH_3)_2CHBr'den hızlıdır.`, `(CH_3)_3CBr en yavaş olandır.`, `Hız nükleofil derişimiyle doğru orantılıdır.`, `Benzil bromür, birincil olmasına rağmen {CH3CH2Br}'den çok hızlıdır.`, `Benzil bromürün hızı karbokatyon kararlılığından etkilenmez.`], d: 3,
      c: `S_N1 hızı karbokatyon kararlılığına bağlıdır. Benzil karbokatyonu rezonansla kararlı olduğundan benzil bromür, birincil olsa da etil bromürden çok hızlı solvoliz verir. 3° bromür en hızlılardandır.` }
  ]
});

HZ.konuTanim({
  id: 'o-alkol', alan: 'organik', ad: 'Alkoller, eterler ve epoksitler',
  giris: `Alkollerin yükseltgenmesi, Lucas testi, dehidratasyon, Williamson eter sentezi, epoksit açılması ve Grignard ile alkol sentezi.`,
  ozet: [
    { b: `Alkol tepkimeleri`, m: [
      `Yükseltgenme: 1° alkol → aldehit (PCC) → karboksilik asit ({KMnO4}, {K2Cr2O7}/{H^+}); 2° → keton; 3° alkol kolay yükseltgenmez.`,
      `Lucas testi ({ZnCl2}/HCl): 3° alkol hemen, 2° birkaç dakikada bulanıklık verir; 1° oda sıcaklığında vermez (S_N1 hızı).`,
      `Asitle dehidratasyon (E1, 2° ve 3°) Zaitsev alkenini verir; düşük sıcaklıkta 1° alkollerden eter oluşabilir.`,
      `HX, {SOCl2} ve {PBr3} OH'yi halojenle değiştirir.`
    ] },
    { b: `Eterler ve epoksitler`, m: [
      `Williamson sentezi: alkoksit + 1° (veya metil) alkil halojenür, S_N2. 3° halojenür kullanılırsa ayrılma baskın olur.`,
      `Eterler HI veya HBr ile parçalanır.`,
      `Epoksit açılması: bazik/nükleofilik ortamda az sübstitüe karbona (S_N2), asidik ortamda daha sübstitüe karbona saldırı; iki durumda da anti açılma.`
    ] },
    { b: `Grignard ile alkol sentezi`, m: [
      `RMgX + metanal → 1° alkol; + diğer aldehitler → 2° alkol; + keton → 3° alkol; + ester (2 eşdeğer) → 3° alkol; + epoksit → iki karbon uzamış 1° alkol; + {CO2} → karboksilik asit.`
    ] }
  ],
  tuzaklar: [
    `MTBE sentezinde {CH3O^-} + (CH_3)_3CBr seçilirse E2 ile izobüten oluşur; doğru çift (CH_3)_3CO^− + {CH3I}'dir.`,
    `Epoksitlerde bazik ve asidik açılmanın bölge seçiciliği terstir.`,
    `3° alkoller dikromatla yükseltgenmez; renk turuncu kalır.`
  ],
  kartlar: [
    [`2° alkolün yükseltgenme ürünü?`, `Keton`],
    [`Lucas testinde hemen bulanan alkol?`, `3° alkol`],
    [`Williamson için hangi alkil halojenür?`, `Metil veya 1°`],
    [`Grignard + keton ürünü?`, `3° alkol`],
    [`Bazik ortamda epoksit hangi karbondan açılır?`, `Az sübstitüe karbondan`]
  ],
  ornekler: [
    { m: `2,2-dimetiloksiranın (a) {CH3ONa}/{CH3OH} ve (b) {CH3OH}/{H^+} ile açılma ürünlerini yazınız.`,
      a: [`(a) Bazik ortamda metoksit az engelli {CH2} karbonuna S_N2 ile saldırır.`, `(b) Asidik ortamda protonlanmış epoksitte pozitif yük 3° karbonda daha iyi taşınır; metanol bu karbona saldırır.`],
      c: `(a) 1-metoksi-2-metilpropan-2-ol; (b) 2-metoksi-2-metilpropan-1-ol` }
  ],
  sorular: [
    { id: `o-alkol-01`, z: 1, m: `Bütan-2-ol'ün asitlendirilmiş {K2Cr2O7} çözeltisiyle tepkimesinden oluşan organik ürün aşağıdakilerden hangisidir?`,
      s: [`Bütanal`, `Bütanoik asit`, `Bütanon`, `But-2-en`, `Tepkime olmaz`], d: 2,
      c: `Bütan-2-ol ikincil alkoldür; yükseltgenince keton (bütanon) oluşur ve daha ileri yükseltgenmez.` },
    { id: `o-alkol-02`, z: 1, m: `Lucas reaktifi ({ZnCl2}/derişik HCl) ile oda sıcaklığında hemen bulanıklık veren alkol aşağıdakilerden hangisidir?`,
      s: [`Bütan-1-ol`, `Bütan-2-ol`, `Metanol`, `2-Metilpropan-2-ol`, `2-Metilpropan-1-ol`], d: 3,
      c: `Lucas testi S_N1 üzerinden yürür; 3° karbokatyon en hızlı oluşur. 2-Metilpropan-2-ol (3°) hemen, 2° alkol birkaç dakikada bulanıklık verir; 1° alkoller oda sıcaklığında vermez.` },
    { id: `o-alkol-03`, z: 2, m: `Metil ters-bütil eter (MTBE) Williamson eter sentezi ile hazırlanmak isteniyor.<br>En uygun tepken çifti aşağıdakilerden hangisidir?`,
      s: [`(CH_3)_3CONa + {CH3I}`, `{CH3ONa} + (CH_3)_3CBr`, `{CH3OH} + (CH_3)_3COH, NaOH`, `{CH3I} + (CH_3)_3CBr`, `{CH3ONa} + (CH_3)_3COH`], d: 0,
      c: `Williamson S_N2'dir; alkil halojenür metil veya 1° olmalıdır. ters-Bütoksit metil iyodüre saldırır. {CH3O^-} + 3° bromür ise E2 ile izobüten verir.` },
    { id: `o-alkol-04`, z: 1, m: `Aşağıdakilerden hangisi {CH3MgBr} ile tepkimeye sokulup ürün sulu asitle işlendiğinde üçüncül alkol oluşur?`,
      s: [`Metanal`, `Propanon`, `Etanal`, `Karbon dioksit`, `Oksiran (etilen oksit)`], d: 1,
      c: `Ketonlara Grignard katılması üçüncül alkol verir: propanon + {CH3MgBr} → 2-metilpropan-2-ol. Metanal 1°, etanal 2° alkol, {CO2} karboksilik asit, oksiran 1° alkol verir.` },
    { id: `o-alkol-05`, z: 3, m: `2,2-Dimetiloksiranın metanol içinde sodyum metoksitle (bazik ortam) tepkimesinden oluşan ana ürün aşağıdakilerden hangisidir?`,
      s: [`2-Metoksi-2-metilpropan-1-ol`, `2-Metilpropan-1,2-diol`, `1,2-Dimetoksi-2-metilpropan`, `İzobütil metil eter`, `1-Metoksi-2-metilpropan-2-ol`], d: 4,
      c: `Bazik ortamda güçlü nükleofil metoksit S_N2 ile sterik olarak az engelli {CH2} karbonuna saldırır; halka açılınca O^− 3° karbonda kalır ve protonlanır: 1-metoksi-2-metilpropan-2-ol. Asidik ortamda ise 2-metoksi-2-metilpropan-1-ol oluşurdu.` },
    { id: `o-alkol-06`, z: 2, m: `2-Metilbütan-2-ol derişik {H2SO4} ile ısıtıldığında oluşan ana ürün aşağıdakilerden hangisidir?`,
      s: [`2-Metilbüt-1-en`, `2-Metilbüt-2-en`, `3-Metilbüt-1-en`, `Di-ters-amil eter`, `2-Metilbütan`], d: 1,
      c: `Asit katalizli dehidratasyon E1 üzerinden yürür; 3° karbokatyondan daha sübstitüe (Zaitsev) alken 2-metilbüt-2-en ana üründür.` }
  ]
});

HZ.konuTanim({
  id: 'o-aromatik', alan: 'organik', ad: 'Aromatiklik ve aromatik yer değiştirme',
  giris: `Hückel kuralı, aromatik heterohalkalar, elektrofilik aromatik yer değiştirme, yönlendirme etkileri, Friedel–Crafts sınırlamaları, nükleofilik aromatik yer değiştirme.`,
  ozet: [
    { b: `Aromatiklik`, m: [
      `Hückel: halkalı, düzlemsel, tam konjuge ve (4n + 2) π elektronlu sistem aromatiktir; 4n π elektronlu düzlemsel sistem antiaromatiktir.`,
      `Aromatik: benzen, siklopentadienil anyonu, tropilyum (sikloheptatrienil) katyonu, piridin, pirol, furan, naftalen. Antiaromatik: siklobütadien, siklopropenil anyonu. Siklooktatetraen düzlemsel değildir (aromatik değil).`,
      `Piridinde N'nin çifti halka düzleminde, π sistemine katılmaz; pirolde katılır.`
    ] },
    { b: `Elektrofilik aromatik yer değiştirme`, m: [
      `Mekanizma: elektrofil saldırısıyla arenyum (σ kompleksi) oluşur, {H^+} kaybıyla aromatiklik geri gelir.`,
      `Halojenleme ({FeBr3}), nitrolama ({HNO3}/{H2SO4}, {NO2^+}), sülfolama ({SO3}, tersinir), Friedel–Crafts alkilleme ve açilleme ({AlCl3}).`,
      `Alkillemede karbokatyon çevrilmesi ve çoklu alkilleme olur; açillemede çevrilme yoktur, ürün daha az etkin olduğundan tek açilleme olur. Güçlü deaktive halkalar (nitrobenzen) Friedel–Crafts vermez.`
    ] },
    { b: `Yönlendirme`, m: [
      `Aktive edici o/p yönlendiriciler: –{NH2}, –OH, –OR, –NHCOR, alkil.`,
      `Deaktive edici m yönlendiriciler: –{NO2}, –CN, –COR, –COOH, –{SO3H}, –{CF3}, –N{R3^+}.`,
      `Halojenler deaktive eder ama o/p yönlendirir. Etkinlik: fenol > toluen > benzen > klorobenzen > nitrobenzen.`
    ] },
    { b: `Diğer tepkimeler`, m: [
      `Nükleofilik aromatik yer değiştirme: o/p konumunda güçlü elektron çeken grup taşıyan aril halojenürde katılma-ayrılma (Meisenheimer kompleksi).`,
      `Yan zincir yükseltgenmesi: benzilik H taşıyan alkilbenzenler sıcak {KMnO4} ile benzoik aside dönüşür; ters-bütilbenzen dönüşmez.`
    ] }
  ],
  tuzaklar: [
    `Siklopentadien aromatik değildir (sp^3 karbon); anyonu aromatiktir.`,
    `Klorobenzen benzenden yavaş tepkime verir ama o/p ürünler oluşur.`,
    `Friedel–Crafts açillemesinde çoklu açilleme olmaz.`
  ],
  kartlar: [
    [`Hückel kuralı?`, `(4n + 2) π elektron, düzlemsel, halkalı, tam konjuge`],
    [`Siklooktatetraen aromatik mi?`, `Hayır; düzlemsel değil (taç biçimi)`],
    [`–{NO2} grubu nasıl yönlendirir?`, `Meta; deaktive edici`],
    [`Halojenlerin etkisi?`, `Deaktive edici, o/p yönlendirici`],
    [`Friedel–Crafts alkillemesinin iki sorunu?`, `Karbokatyon çevrilmesi ve çoklu alkilleme`],
    [`Hangi alkilbenzen benzoik aside yükseltgenmez?`, `ters-Bütilbenzen (benzilik H yok)`]
  ],
  ornekler: [
    { m: `Toluen ve nitrobenzenin nitrolanmasında ana ürünleri ve hızları karşılaştırınız.`,
      a: [`Metil grubu elektron verir, arenyum iyonunu o/p saldırısında kararlı kılar: toluen benzenden hızlı, o- ve p-nitrotoluen verir.`, `{NO2} grubu elektron çeker; o/p saldırısında pozitif yük {NO2}'nin bağlı olduğu karbona gelir. Meta saldırısı daha az kararsızdır: nitrobenzen yavaş, m-dinitrobenzen verir.`],
      c: `Toluen: hızlı, o/p. Nitrobenzen: yavaş, meta.` }
  ],
  sorular: [
    { id: `o-aromatik-01`, z: 2, m: `Aşağıdaki türlerden hangisi aromatiktir?`,
      s: [`Siklobütadien`, `Siklooktatetraen`, `Siklopentadienil anyonu`, `Siklopentadien`, `Siklopropenil anyonu`], d: 2,
      c: `Siklopentadienil anyonu düzlemsel, halkalı, tam konjugedir ve 6 π elektronu taşır (4n + 2, n = 1). Siklobütadien ve siklopropenil anyonu 4 π elektronlu (antiaromatik), siklooktatetraen düzlemsel değil, siklopentadien sp^3 karbon içerir.` },
    { id: `o-aromatik-02`, z: 1, m: `Nitrobenzenin {FeBr3} katalizörlüğünde {Br2} ile tepkimesinden oluşan ana ürün aşağıdakilerden hangisidir?`,
      s: [`1-Bromo-2-nitrobenzen`, `1-Bromo-4-nitrobenzen`, `1,3,5-Tribromobenzen`, `Bromobenzen`, `1-Bromo-3-nitrobenzen`], d: 4,
      c: `{NO2} grubu güçlü deaktive edici ve meta yönlendiricidir; ana ürün m-bromonitrobenzendir (1-bromo-3-nitrobenzen).` },
    { id: `o-aromatik-03`, z: 2, m: `Friedel–Crafts tepkimeleriyle ilgili,`, o: [`Alkillemede karbokatyon çevrilmesi nedeniyle beklenmeyen ürünler oluşabilir.`, `Açillemede ürün başlangıç maddesinden daha etkin olduğundan çoklu açilleme gerçekleşir.`, `Nitrobenzen Friedel–Crafts açillemesi vermez.`], k: `yargılarından hangileri doğrudur?`,
      s: [`Yalnız I`, `Yalnız II`, `I ve III`, `II ve III`, `I, II ve III`], d: 2,
      c: `I ve III doğrudur. Açil grubu halkayı deaktive eder; ürün daha az etkin olduğundan tek açilleme olur. II yanlıştır.` },
    { id: `o-aromatik-04`, z: 1, m: `Fenol, toluen, benzen, klorobenzen ve nitrobenzenin elektrofilik aromatik yer değiştirme tepkimelerindeki etkinliklerinin büyükten küçüğe sıralanışı aşağıdakilerden hangisidir?`,
      s: [`Fenol > toluen > benzen > klorobenzen > nitrobenzen`, `Toluen > fenol > benzen > nitrobenzen > klorobenzen`, `Nitrobenzen > klorobenzen > benzen > toluen > fenol`, `Fenol > benzen > toluen > klorobenzen > nitrobenzen`, `Fenol > toluen > klorobenzen > benzen > nitrobenzen`], d: 0,
      c: `–OH rezonansla güçlü aktive eder, –{CH3} zayıf aktive eder. Cl indüktif olarak deaktive eder (benzenden yavaş), –{NO2} en güçlü deaktive edicidir.` },
    { id: `o-aromatik-05`, z: 2, m: `Aşağıdaki alkilbenzenlerden hangisi sıcak ve derişik {KMnO4} ile yükseltgendiğinde benzoik asit oluşturmaz?`,
      s: [`Toluen`, `Etilbenzen`, `İzopropilbenzen`, `ters-Bütilbenzen`, `Propilbenzen`], d: 3,
      c: `Yan zincir yükseltgenmesi için halkaya bağlı karbonda (benzilik konum) en az bir H gerekir. ters-Bütil grubunun benzilik karbonunda H yoktur.` },
    { id: `o-aromatik-06`, z: 3, m: `1-Kloro-2,4-dinitrobenzen ılık sulu NaOH ile 2,4-dinitrofenole dönüşüyor; klorobenzen ise aynı koşulda tepkime vermiyor.<br>Bu tepkimenin mekanizması ve farkın nedeni aşağıdakilerin hangisinde doğru verilmiştir?`,
      s: [`Nükleofilik aromatik yer değiştirme (katılma-ayrılma) ; Meisenheimer kompleksinin o/p nitro gruplarıyla kararlılaşması`, `S_N1 ; aril karbokatyonunun nitro gruplarıyla kararlılaşması`, `Elektrofilik aromatik yer değiştirme ; nitro gruplarının halkayı aktive etmesi`, `Benzin mekanizması ; nitro gruplarının H koparmayı kolaylaştırması`, `S_N2 ; arka yüz saldırısının kolaylaşması`], d: 0,
      c: `{OH^-} klor taşıyan karbona katılır, negatif yüklü Meisenheimer ara ürünü oluşur; yük o ve p konumlarındaki {NO2} gruplarına delokalize olur. Klorobenzende bu kararlılaştırma olmadığından tepkime olmaz.` }
  ]
});

HZ.konuTanim({
  id: 'o-karbonil', alan: 'organik', ad: 'Aldehitler, ketonlar, karboksilik asitler ve türevleri',
  giris: `Nükleofilik katılma, indirgeme seçiciliği, ayırt etme testleri, enolatlar ve aldol, açil türevlerinin etkinliği ve nükleofilik açil yer değiştirme.`,
  ozet: [
    { b: `Aldehit ve ketonlar`, m: [
      `Karbonil karbonu elektrofildir; aldehitler ketonlardan daha etkindir (sterik ve elektronik).`,
      `Katılmalar: hidrat, asetal (alkol/{H^+}; koruyucu grup), imin (1° amin), enamin (2° amin), siyanohidrin (HCN), Grignard.`,
      `NaBH_4 aldehit ve ketonları indirger, ester ve asitleri indirgemez; LiAlH_4 hepsini indirger.`,
      `Tollens (amonyaklı {AgNO3}) ve Fehling aldehitleri ayırt eder. İyodoform testi ({I2}/NaOH) metil ketonlar, asetaldehit ve CH_3CH(OH)− içeren alkollerde sarı {CHI3} verir.`
    ] },
    { b: `Enol ve enolatlar`, m: [
      `α-hidrojenleri asidiktir (pK_a ≈ 19–20). Aldol katılması β-hidroksi aldehit/keton verir; ısıtılınca α,β-doymamış karbonil bileşiğine dönüşür (aldol kondenzasyonu).`,
      `α-H taşımayan aldehitler derişik bazla Cannizzaro tepkimesi verir.`
    ] },
    { b: `Karboksilik asit türevleri`, m: [
      `Etkinlik: açil klorür > anhidrit > ester ≈ asit > amit > karboksilat. Tepkimeler katılma-ayrılma (tetrahedral ara ürün) mekanizmasıyla yürür.`,
      `Fischer esterleşmesi asit katalizli ve dengededir; bazik hidroliz (sabunlaşma) tersinmezdir.`,
      `Anhidrit + alkol → ester + karboksilik asit (asetilsalisilik asit: salisilik asit + asetik anhidrit).`,
      `Ester + 2 eşdeğer Grignard → 3° alkol; β-keto asitler ısıtılınca dekarboksilasyona uğrar.`
    ] }
  ],
  tuzaklar: [
    `NaBH_4 esteri indirgemez: keto-esterde yalnız keton indirgenir.`,
    `Etanol de iyodoform testine olumlu yanıt verir (önce asetaldehite yükseltgenir).`,
    `Aldol ürünü ısıtılmadan önce β-hidroksi karbonil bileşiğidir.`
  ],
  kartlar: [
    [`Tollens testi hangi grubu ayırt eder?`, `Aldehit (gümüş aynası)`],
    [`İyodoform testine olumlu yanıt veren yapı?`, `CH_3CO− veya CH_3CH(OH)−`],
    [`Açil türevleri etkinlik sırası?`, `Açil klorür > anhidrit > ester > amit`],
    [`NaBH_4 hangi grupları indirger?`, `Aldehit ve keton`],
    [`Etanal + seyreltik NaOH?`, `3-hidroksibütanal (aldol)`],
    [`Ester + 2 eşd. RMgX?`, `3° alkol`]
  ],
  ornekler: [
    { m: `Etil asetat 2 eşdeğer {CH3MgBr} ile tepkimeye sokulup sulu asitle işleniyor. Ürünü bulunuz.`,
      a: [`Birinci eşdeğer katılır, etoksit ayrılır: propanon oluşur.`, `Keton ikinci eşdeğerle katılır, alkoksit oluşur.`, `Asitle işlenince 3° alkol elde edilir.`],
      c: `2-metilpropan-2-ol` }
  ],
  sorular: [
    { id: `o-karbonil-01`, z: 1, m: `Aşağıdaki bileşiklerden hangisi Tollens testine olumlu yanıt verir (gümüş aynası oluşturur)?`,
      s: [`Propanon`, `Bütanon`, `Propanal`, `Propan-2-ol`, `Etil asetat`], d: 2,
      c: `Tollens reaktifi aldehitleri karboksilat iyonuna yükseltger ve {Ag^+} metalik gümüşe indirgenir. Seçeneklerde yalnız propanal aldehittir.` },
    { id: `o-karbonil-02`, z: 2, m: `İyodoform testine ({I2}/NaOH) olumlu yanıt veren bileşiklerle ilgili,`, o: [`pentan-3-on`, `etanol`, `propanon`], k: `bileşiklerinden hangileri sarı iyodoform çökeleği oluşturur?`,
      s: [`Yalnız I`, `Yalnız II`, `I ve III`, `II ve III`, `I, II ve III`], d: 3,
      c: `Test, CH_3CO− grubu veya bu gruba yükseltgenebilen CH_3CH(OH)− grubu taşıyan bileşiklerde olumludur. Etanol asetaldehite yükseltgenir; propanon metil ketondur. Pentan-3-on'da metil keton yoktur.` },
    { id: `o-karbonil-03`, z: 1, m: `Asetil klorür, asetik anhidrit, etil asetat ve asetamidin nükleofilik açil yer değiştirme tepkimelerindeki etkinliklerinin büyükten küçüğe sıralanışı aşağıdakilerden hangisidir?`,
      s: [`Asetamit > etil asetat > asetik anhidrit > asetil klorür`, `Asetil klorür > asetik anhidrit > etil asetat > asetamit`, `Asetik anhidrit > asetil klorür > asetamit > etil asetat`, `Etil asetat > asetil klorür > asetik anhidrit > asetamit`, `Asetil klorür > etil asetat > asetik anhidrit > asetamit`], d: 1,
      c: `Ayrılan grubun bazlığı azaldıkça (Cl^− < karboksilat < alkoksit < amidür) ve karbonilin rezonansla kararlılaşması azaldıkça etkinlik artar.` },
    { id: `o-karbonil-04`, z: 2, m: `<mol s="CC(=O)CCC(=O)OC" w="220" h="90"></mol><br>Metil 4-oksopentanoat metanolde {NaBH4} ile tepkimeye sokuluyor.<br>Oluşan ana ürün aşağıdakilerden hangisidir?`,
      s: [`4-Hidroksipentanoik asit`, `Pentan-1,4-diol`, `4-Oksopentan-1-ol`, `Tepkime olmaz`, `Metil 4-hidroksipentanoat`], d: 4,
      c: `NaBH_4 ketonları indirger, esterleri indirgemez. Yalnız keton grubu alkole dönüşür: metil 4-hidroksipentanoat. (LiAlH_4 kullanılsaydı pentan-1,4-diol oluşurdu.)` },
    { id: `o-karbonil-05`, z: 2, m: `Etanalin oda sıcaklığında seyreltik NaOH çözeltisiyle tepkimesinden oluşan ana ürün aşağıdakilerden hangisidir?`,
      s: [`Bütanal`, `Büt-2-enal`, `Etanol ve asetik asit`, `3-Hidroksibütanal`, `2-Hidroksibütanal`], d: 3,
      c: `Baz α-H'yi koparır, enolat ikinci etanal molekülünün karboniline katılır: aldol katılmasıyla 3-hidroksibütanal oluşur. Isıtılınca su kaybederek büt-2-enal (krotonaldehit) verir.` },
    { id: `o-karbonil-06`, z: 1, m: `Asetik anhidritin etanolle tepkimesinden oluşan ürünler aşağıdakilerin hangisinde doğru verilmiştir?`,
      s: [`Etil asetat + su`, `Etil asetat + asetik asit`, `Dietil eter + asetik asit`, `Asetaldehit + etil asetat`, `Etil asetat + etanol`], d: 1,
      c: `Etanol bir açil grubuna saldırır; tetrahedral ara üründen asetat ayrılır. Ürünler etil asetat ve asetik asittir (nükleofilik açil yer değiştirme).` },
    { id: `o-karbonil-07`, z: 2, m: `Etil asetat 2 eşdeğer {CH3MgBr} ile tepkimeye sokulduktan sonra sulu asitle işleniyor.<br>Oluşan organik ana ürün aşağıdakilerden hangisidir?`,
      s: [`Propan-2-ol`, `Propanon`, `2-Metilpropan-2-ol`, `Bütan-2-ol`, `2-Metilpropan-1-ol`], d: 2,
      c: `Birinci eşdeğer esterle katılma-ayrılma yaparak propanon oluşturur; keton ikinci eşdeğerle 3° alkoksite dönüşür. Asitle işlenince 2-metilpropan-2-ol elde edilir.` }
  ]
});

HZ.konuTanim({
  id: 'o-spektro', alan: 'organik', ad: 'Organik spektroskopi',
  giris: `^1H ve ^{13}C NMR sinyal sayısı, kimyasal kayma, yarılma ve integral; IR bantları; kütle spektrumunda izotop örüntüleri; doymamışlık derecesi.`,
  ozet: [
    { b: `^1H NMR`, m: [
      `Sinyal sayısı = kimyasal olarak eşdeğer olmayan H türü sayısı; integral H sayılarının oranını verir.`,
      `Kimyasal kayma (δ, ppm): alkil 0,9–1,7; C=O veya aren komşusu 2,0–2,7; O–CH 3,3–4,2; alken 4,5–6,5; aromatik 6,5–8; aldehit 9–10; karboksilik asit 10–12.`,
      `Yarılma: n + 1 kuralı (n: komşu karbonlardaki eşdeğer H sayısı). Etil: üçlü (3H) + dörtlü (2H); izopropil: ikili (6H) + yedili (1H); ters-bütil: tekli (9H).`
    ] },
    { b: `^{13}C NMR, IR ve kütle`, m: [
      `^{13}C sinyal sayısı eşdeğer olmayan karbon türü sayısıdır; C=O 160–220 ppm, aromatik 110–160 ppm.`,
      `IR: C=O 1680–1750, O–H geniş 3200–3550, asit O–H 2500–3300, aldehit C–H 2720/2820, C≡N 2250 cm^{-1}.`,
      `Kütle spektrumu: M^+ molekül iyonu. Cl için M : M+2 ≈ 3 : 1; Br için ≈ 1 : 1. Azot kuralı: tek kütle numaralı molekül iyonu tek sayıda N gösterir.`,
      `Doymamışlık derecesi = [[2C + 2 + N − H − X|2]]; 4 ve üzeri çoğu zaman benzen halkası düşündürür.`
    ] }
  ],
  formuller: [
    [`Doymamışlık derecesi`, `DBE = [[2C + 2 + N − H − X|2]]`],
    [`Yarılma`, `çokluk = n + 1`]
  ],
  tuzaklar: [
    `Etil asetatta {CH2} δ ≈ 4,1 (O'ya bağlı), metil propanoatta {CH2} δ ≈ 2,3 (C=O'ya bağlı).`,
    `Eşdeğer H'ler birbirini yarmaz.`,
    `p-ksilenin ^{13}C spektrumunda yalnız 3 sinyal vardır.`
  ],
  kartlar: [
    [`Bütanonun ^1H NMR sinyal sayısı?`, `3`],
    [`Etil grubunun yarılma örüntüsü?`, `Üçlü (3H) ve dörtlü (2H)`],
    [`Aldehit H'sinin δ değeri?`, `9–10 ppm`],
    [`M : M+2 = 1 : 1 neyi gösterir?`, `Bir Br atomu`],
    [`{C7H6O2} doymamışlık derecesi?`, `5`],
    [`p-Ksilenin ^{13}C sinyal sayısı?`, `3`]
  ],
  ornekler: [
    { m: `{C4H8O2} formüllü bir esterin ^1H NMR spektrumu: δ 1,1 (üçlü, 3H), 2,3 (dörtlü, 2H), 3,7 (tekli, 3H). Yapıyı bulunuz.`,
      a: [`Tekli 3H, δ 3,7: O'ya bağlı {CH3} (metoksi).`, `Üçlü + dörtlü: etil grubu; {CH2} δ 2,3 olduğundan C=O'ya bağlı.`, `CH_3CH_2–CO–OCH_3.`],
      c: `Metil propanoat` }
  ],
  sorular: [
    { id: `o-spektro-01`, z: 1, m: `Bütanonun (CH_3COCH_2CH_3) ^1H NMR spektrumunda kaç sinyal gözlenir?`,
      s: [`2`, `3`, `4`, `5`, `8`], d: 1,
      c: `Üç farklı H türü vardır: C=O'ya bağlı {CH3} (tekli), {CH2} (dörtlü) ve uçtaki {CH3} (üçlü).` },
    { id: `o-spektro-02`, z: 2, m: `Etil asetatın (CH_3COOCH_2CH_3) ^1H NMR spektrumunun doğru tanımı aşağıdakilerden hangisidir?`,
      s: [`İki sinyal: tekli ve dörtlü`, `Üç sinyal: üçlü (3H), üçlü (2H), tekli (3H)`, `Dört sinyal`, `Üç sinyal: tekli (3H), dörtlü (2H), üçlü (3H)`, `Üç sinyal: ikili (3H), dörtlü (2H), tekli (3H)`], d: 3,
      c: `Asetil {CH3} komşusunda H yoktur: tekli (δ ≈ 2,0). O–{CH2} üç H'ye komşudur: dörtlü (δ ≈ 4,1). Uç {CH3} iki H'ye komşudur: üçlü (δ ≈ 1,2).` },
    { id: `o-spektro-03`, z: 2, m: `{C4H8O2} formüllü bir bileşiğin IR spektrumunda 1740 cm^{-1}'de şiddetli bant, ^1H NMR spektrumunda δ 1,1 (üçlü, 3H), 2,3 (dörtlü, 2H) ve 3,7 (tekli, 3H) sinyalleri görülüyor.<br>Bileşik aşağıdakilerden hangisidir?`,
      s: [`Metil propanoat`, `Etil asetat`, `Bütanoik asit`, `Propil formiat`, `2-Metilpropanoik asit`], d: 0,
      c: `1740 cm^{-1} ester karbonilidir. δ 3,7 tekli 3H metoksi grubudur. Etil grubundaki {CH2} δ 2,3'te olduğundan C=O'ya bağlıdır (etil asetatta O–{CH2} δ 4,1 olurdu). Yapı CH_3CH_2COOCH_3.` },
    { id: `o-spektro-04`, z: 1, m: `Bir organik bileşiğin kütle spektrumunda molekül iyonu piki (M^+) ile M+2 piki yaklaşık 3 : 1 şiddet oranında görülüyor.<br>Bu durum bileşiğin aşağıdakilerden hangisini içerdiğini gösterir?`,
      s: [`Bir Br atomu`, `İki Cl atomu`, `Bir S atomu`, `Bir N atomu`, `Bir Cl atomu`], d: 4,
      c: `Klorun ^{35}Cl ve ^{37}Cl izotopları yaklaşık 3 : 1 oranındadır. Brom için oran 1 : 1, iki Cl için M : M+2 : M+4 ≈ 9 : 6 : 1 olur.` },
    { id: `o-spektro-05`, z: 1, m: `{C7H6O2} formüllü bir bileşiğin doymamışlık derecesi (halka + π bağı sayısı) kaçtır?`,
      s: [`4`, `5`, `6`, `7`, `8`], d: 1,
      c: `DBE = [[2 * 7 + 2 − 6|2]] = [[10|2]] = 5. Örneğin benzoik asit: halka 1 + üç C=C 3 + C=O 1.` },
    { id: `o-spektro-06`, z: 2, m: `p-Ksilenin (1,4-dimetilbenzen) ^{13}C NMR spektrumunda kaç sinyal gözlenir?`,
      s: [`3`, `4`, `5`, `8`, `10`], d: 0,
      c: `Simetri nedeniyle üç karbon türü vardır: iki eşdeğer {CH3}, metil taşıyan iki eşdeğer halka karbonu ve dört eşdeğer C–H halka karbonu.` }
  ]
});
