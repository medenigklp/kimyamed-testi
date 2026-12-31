/* Kimya Olimpiyatı · Organik, İnorganik ve Deney becerileri */
HZ.konuTanim({
  id: 'ol-org-yapi', alan: 'organik', ad: 'Organik yapı, izomeri, stereokimya ve asitlik',
  giris: `Adlandırma, doymamışlık derecesi, yapı ve stereo izomerleri, CIP kuralları, kiral merkezler, konformasyonlar ve organik asit-baz kuvveti.`,
  ozet: [
    { b: `Yapı ve izomeri`, m: [
      `Doymamışlık derecesi DBE = [[2C + 2 + N − H − X|2]]; her halka ya da π bağı 1 sayılır, benzen halkası 4'tür.`,
      `Yapı izomerleri: zincir, konum, fonksiyonel grup (alkol–eter, aldehit–keton, asit–ester). Stereoizomerler: geometrik (E/Z) ve optik.`,
      `Adlandırmada öncelik: karboksilik asit > ester > amit > nitril > aldehit > keton > alkol > amin; çift bağ ve sübstitüentler en küçük numarayı alacak şekilde.`
    ] },
    { b: `Stereokimya`, m: [
      `CIP önceliği bağlı atomun atom numarasına göre; eşitlikte bir sonraki atom kümesine bakılır, çift bağ iki kez sayılır (–CHO: O, O, H > –CH2OH: O, H, H).`,
      `En düşük öncelikli grup arkadayken 1 → 2 → 3 saat yönündeyse R, tersiyse S. Fischer izdüşümünde yatay bağlar okuyucuya doğrudur.`,
      `n kiral merkez en çok 2^n stereoizomer verir; iç simetri düzlemi olan mezo yapılar sayıyı azaltır (2,3-dibromobütan: 3 stereoizomer).`,
      `Enantiyomerlerin fiziksel özellikleri (kaynama noktası, çözünürlük) aynıdır, polarize ışığı zıt yönde çevirirler; diastereomerlerin özellikleri farklıdır.`,
      `Siklohekzan sandalye konformasyonunda büyük grup 1,3-diaksiyal etkileşimlerden kaçmak için ekvatoryal konumu seçer.`
    ] },
    { b: `Organik asit ve bazlar`, m: [
      `Konjuge bazı kararlı kılan her etki asitliği artırır: rezonans (karboksilat, fenoksit), elektron çeken grup (–NO2, –Cl; uzaklaştıkça etki azalır), hibritleşme (sp C–H > sp^2 > sp^3).`,
      `Yaklaşık pK_a: karboksilik asit 4–5, fenol 10, su 15,7, alkol 16–18, terminal alkin 25.`,
      `Bazlık: alifatik aminler > {NH3} > piridin > anilin; anilinde azotun ortaklanmamış çifti halkayla rezonanstadır.`
    ] }
  ],
  formuller: [
    [`Doymamışlık derecesi`, `DBE = [[2C + 2 + N − H − X|2]]`],
    [`Stereoizomer sınırı`, `en çok 2^n (n kiral merkez)`],
    [`Asitlik sırası (yaklaşık)`, `RCOOH > ArOH > {H2O} > ROH > RC≡CH`]
  ],
  tuzaklar: [
    `DBE'de oksijen ve kükürt hesaba girmez; halojen H gibi çıkarılır, azot eklenir.`,
    `Mezo bileşik kiral merkez içerdiği hâlde optikçe aktif değildir.`,
    `R/S ile (+)/(−) arasında doğrudan bir ilişki yoktur; dönme yönü deneyle bulunur.`,
    `Fenolün asitliğini p-konumundaki –NO2 artırır, –CH3 azaltır.`
  ],
  kartlar: [
    [`Benzen halkası DBE'ye kaç katkı yapar?`, `4`],
    [`2,3-dibromobütanın kaç stereoizomeri vardır?`, `3 (RR, SS, mezo)`],
    [`–CHO ile –CH2OH'den hangisi CIP'te önceliklidir?`, `–CHO`],
    [`Enantiyomerlerin kaynama noktaları?`, `Aynı`],
    [`Anilin neden {NH3}'ten zayıf bazdır?`, `N'nin ortaklanmamış çifti halkayla rezonansta`],
    [`Siklohekzanda büyük grup hangi konumu seçer?`, `Ekvatoryal`]
  ],
  ornekler: [
    { m: `{C4H8O} formüllü, karbonil grubu içeren bütün yapı izomerlerini yazınız ve adlandırınız.`,
      a: [`DBE = [[10 − 8|2]] = 1: bir C=O.`, `Aldehitler: bütanal, 2-metilpropanal.`, `Keton: bütan-2-on.`],
      c: `3 izomer: bütanal, 2-metilpropanal, bütan-2-on` },
    { m: `<mol s="OC(=O)C(O)C(O)C(=O)O"></mol><br>Tartarik asidin kaç stereoizomeri vardır? Optikçe aktif olanları belirtiniz.`,
      a: [`İki kiral merkez: en çok 2^2 = 4.`, `(R,R) ve (S,S) enantiyomer çiftidir; ikisi de optikçe aktiftir.`, `(R,S) yapısında iç simetri düzlemi vardır: mezo, optikçe aktif değil; (S,R) ile aynıdır.`],
      c: `3 stereoizomer; 2'si optikçe aktif` }
  ],
  sorular: [
    { id: `ol-org-yapi-01`, z: 2, m: `{C5H9NO} molekül formülüne sahip bir bileşiğin doymamışlık derecesi (halka + π bağı sayısı) kaçtır?`,
      s: [`2`, `3`, `4`, `5`, `6`], d: 0,
      c: `DBE = [[2(5) + 2 + 1 − 9|2]] = [[4|2]] = 2. Oksijen hesaba girmez.` },
    { id: `ol-org-yapi-02`, z: 2, m: `<mol s="CC(C)C1CCC(C)CC1O"></mol><br>İskelet formülü verilen mentol molekülünde kaç kiral karbon atomu vardır?`,
      s: [`1`, `2`, `3`, `4`, `5`], d: 2,
      c: `–OH'nin bağlı olduğu C1, izopropil taşıyan C2 ve metil taşıyan C5 dört farklı gruba bağlıdır: 3 kiral merkez (en çok 2^3 = 8 stereoizomer).` },
    { id: `ol-org-yapi-03`, z: 2, m: `–OH, –CH2OH, –CHO ve –CH3 gruplarının Cahn–Ingold–Prelog önceliklerinin büyükten küçüğe sıralanışı aşağıdakilerden hangisidir?`,
      s: [`–CHO > –OH > –CH2OH > –CH3`, `–OH > –CH2OH > –CHO > –CH3`, `–CH2OH > –CHO > –OH > –CH3`, `–OH > –CH3 > –CHO > –CH2OH`, `–OH > –CHO > –CH2OH > –CH3`], d: 4,
      c: `Bağlı atom O (8) önce gelir: –OH. Karbonlu üç grupta ikinci kümeler: –CHO (O, O, H), –CH2OH (O, H, H), –CH3 (H, H, H). Sıra: –OH > –CHO > –CH2OH > –CH3.` },
    { id: `ol-org-yapi-04`, z: 2, m: `Fenol, p-nitrofenol ve p-metilfenolün (p-krezol) asitlik kuvvetlerinin büyükten küçüğe sıralanışı aşağıdakilerden hangisidir?`,
      s: [`p-krezol > fenol > p-nitrofenol`, `p-nitrofenol > fenol > p-krezol`, `fenol > p-nitrofenol > p-krezol`, `p-nitrofenol > p-krezol > fenol`, `fenol > p-krezol > p-nitrofenol`], d: 1,
      c: `p-NO2 fenoksit yükünü rezonansla dağıtır (pK_a 7,2); –CH3 elektron verir ve anyonu kararsızlaştırır (pK_a 10,3). Fenolün pK_a'sı 10,0'dır.` },
    { id: `ol-org-yapi-05`, z: 2, m: `Aşağıdaki türlerden hangisi sulu çözeltide en zayıf bazdır?`,
      s: [`Anilin`, `{CH3NH2}`, `{NH3}`, `{(CH3)2NH}`, `Piridin`], d: 0,
      c: `Anilinde azotun ortaklanmamış çifti benzen halkasıyla rezonansa girer; konjuge asidinin pK_a'sı 4,6'dır (piridin 5,2, {NH3} 9,25, metilamin 10,6).` },
    { id: `ol-org-yapi-06`, z: 2, m: `Stereokimya ile ilgili,`, o: [`Siklohekzanın sandalye konformasyonunda büyük sübstitüent ekvatoryal konumu tercih eder.`, `Mezo bileşikler optikçe aktiftir.`, `Enantiyomer çiftinin kaynama noktaları aynıdır.`], k: `yargılarından hangileri doğrudur?`,
      s: [`Yalnız I`, `Yalnız II`, `I ve II`, `I ve III`, `II ve III`], d: 3,
      c: `I ve III doğrudur. Mezo bileşiklerin iç simetri düzlemi vardır; ayna görüntüleriyle çakışırlar ve optikçe aktif değildir.` }
  ]
});

HZ.konuTanim({
  id: 'ol-org-mek', alan: 'organik', ad: 'Organik tepkime mekanizmaları',
  giris: `SN1/SN2 ve E1/E2, karbokatyon kararlılığı ve düzenlenmeler, alken katılmaları, aromatik elektrofilik yer değiştirme ve radikal halojenleme.`,
  ozet: [
    { b: `Yer değiştirme ve ayrılma`, m: [
      `SN2: tek basamak, arkadan saldırı, konfigürasyon dönmesi; hız CH3 > 1° > 2° (3° olmaz), güçlü nükleofil ve polar aprotik çözücü (aseton, DMSO) sever.`,
      `SN1: karbokatyon ara ürünü; rasemleşme ve düzenlenme görülür; hız 3° > 2°, polar protik çözücü (su, alkol).`,
      `E2: güçlü baz, ayrılan grup ile H anti-periplanar; Zaitsev (daha sübstitüe alken) ana üründür, hacimli bazla ({(CH3)3CO^-}) Hofmann ürünü artar.`,
      `Ayrılan grup yeteneği: {I^-} > {Br^-} > {Cl^-} >> {F^-}; –OH ancak protonlanınca ({H2O}) ayrılır.`
    ] },
    { b: `Alken ve alkin katılmaları`, m: [
      `HX katılması Markovnikov: H az sübstitüe karbona, X daha kararlı karbokatyona. Peroksitle HBr radikal mekanizmayla anti-Markovnikov katılır.`,
      `Hidroborasyon–yükseltgenme ({BH3}; {H2O2}, NaOH): anti-Markovnikov, syn katılma, düzenlenme yok. Oksimerkürasyon: Markovnikov, düzenlenme yok.`,
      `{Br2} köprülü bromonyum üzerinden anti katılır. Soğuk seyreltik {KMnO4} ya da {OsO4} syn diol; sıcak derişik {KMnO4} ve ozonoliz C=C'yi keser.`,
      `Karbokatyonlar 1,2-hidrür ya da metil kaymasıyla daha kararlı (3°, alilik, benzilik) yapıya düzenlenir.`
    ] },
    { b: `Aromatik yer değiştirme`, m: [
      `Aktifleyici, orto/para yönlendiren: –OH, –OR, –{NH2}, –NHCOR, alkil. Halojenler deaktive eder ama orto/para yönlendirir.`,
      `Meta yönlendiren (deaktive eden): –{NO2}, –COOH, –CHO, –COR, –CN, –{SO3H}.`,
      `Friedel–Crafts alkilleme düzenlenme ve çoklu alkillemeye açıktır; açilleme düzenlenme yapmaz. Güçlü deaktive halkada (nitrobenzen) Friedel–Crafts yürümez.`
    ] }
  ],
  formuller: [
    [`SN2 hızı`, `v = k[RX][Nu]`],
    [`SN1 hızı`, `v = k[RX]`],
    [`Karbokatyon kararlılığı`, `3° ≈ benzilik ≈ alilik > 2° > 1° > metil`],
    [`Radikal kararlılığı`, `3° > 2° > 1° > metil`]
  ],
  tuzaklar: [
    `Neopentil bromür birincil olduğu hâlde SN2'de çok yavaştır (β-dallanma, sterik engel).`,
    `SN1 koşulunda ikincil karbokatyon üçüncüle kayıyorsa ürün kaymış iskeleti taşır.`,
    `Hidroborasyonda H ve OH aynı yüzden katılır; halkada metil ile OH trans çıkar.`,
    `Nitrobenzen Friedel–Crafts tepkimesi vermez; çoğu zaman çözücü olarak kullanılır.`
  ],
  kartlar: [
    [`SN2'de konfigürasyona ne olur?`, `Döner (Walden dönmesi)`],
    [`SN1'de kiral merkezde ne gözlenir?`, `Rasemleşme`],
    [`Peroksitli ortamda HBr nasıl katılır?`, `Anti-Markovnikov (radikal)`],
    [`–{NO2} hangi konuma yönlendirir?`, `Meta`],
    [`E2 için geometrik şart?`, `Anti-periplanar H ve ayrılan grup`],
    [`Hidroborasyonun yönseçiciliği?`, `Anti-Markovnikov, syn`]
  ],
  ornekler: [
    { m: `(R)-2-bromobütan sodyum hidroksitle aseton–su karışımında SN2 tepkimesi veriyor. Ürünün yapısını ve konfigürasyonunu belirtiniz.`,
      a: [`{OH^-} bromun karşı yüzünden saldırır.`, `Öncelikler değişmediğinden (–OH, –Et, –Me, –H) geometrik dönme R'yi S'ye çevirir.`],
      c: `(S)-bütan-2-ol` },
    { m: `3,3-dimetilbüt-1-en HCl ile tepkimeye giriyor. Ana ürünü ve oluşum yolunu açıklayınız.`,
      a: [`Markovnikov protonlanması ikincil karbokatyon verir: {CH3}–{CH^+}–C({CH3})3.`, `Komşu karbondan metil kayması üçüncül karbokatyon oluşturur.`, `{Cl^-} üçüncül karbona bağlanır.`],
      c: `2-kloro-2,3-dimetilbütan (düzenlenmiş ürün)` }
  ],
  sorular: [
    { id: `ol-org-mek-01`, z: 2, m: `Aşağıdaki alkil halojenürlerden hangisi asetonda NaI ile SN2 mekanizmasına göre en hızlı tepkimeye girer?`,
      s: [`{(CH3)3CBr}`, `{CH3CH2Br}`, `{(CH3)2CHBr}`, `{CH3CH2Cl}`, `{(CH3)3CCH2Br}`], d: 1,
      c: `SN2 sterik engele duyarlıdır: birincil > ikincil, üçüncül tepkime vermez. Neopentil bromür β-dallanma yüzünden çok yavaştır. Aynı iskelette Br, Cl'den iyi ayrılan gruptur: en hızlı {CH3CH2Br}.` },
    { id: `ol-org-mek-02`, z: 2, m: `2-metilpropen, peroksit bulunmayan ortamda HBr ile tepkimeye giriyor.<br>Ana ürün aşağıdakilerden hangisidir?`,
      s: [`1-bromo-2-metilpropan`, `2-bromobütan`, `1,2-dibromo-2-metilpropan`, `2-metilpropan-2-ol`, `2-bromo-2-metilpropan`], d: 4,
      c: `Proton {CH2} ucuna katılır, üçüncül karbokatyon oluşur; {Br^-} bu karbona bağlanır (Markovnikov): 2-bromo-2-metilpropan. Peroksitli ortamda 1-bromo-2-metilpropan oluşurdu.` },
    { id: `ol-org-mek-03`, z: 3, m: `1-metilsiklohekzen önce {BH3}·THF ile, ardından NaOH içinde {H2O2} ile tepkimeye sokuluyor.<br>Ana ürün aşağıdakilerden hangisidir?`,
      s: [`trans-2-metilsiklohekzanol`, `cis-2-metilsiklohekzanol`, `1-metilsiklohekzanol`, `metilsiklohekzan`, `2-metilsiklohekzanon`], d: 0,
      c: `Hidroborasyonda B az sübstitüe karbona, H çift bağın diğer karbonuna aynı yüzden (syn) katılır; yükseltgenme konfigürasyonu korur. OH ve H aynı yüzde olduğundan OH ile metil trans konumdadır (anti-Markovnikov, syn).` },
    { id: `ol-org-mek-04`, z: 2, m: `Nitrobenzen {FeBr3} katalizörlüğünde {Br2} ile tepkimeye giriyor.<br>Ana ürün aşağıdakilerden hangisidir?`,
      s: [`1-bromo-2-nitrobenzen`, `1-bromo-4-nitrobenzen`, `Bromobenzen`, `1-bromo-3-nitrobenzen`, `1,3-dibromobenzen`], d: 3,
      c: `–{NO2} halkayı deaktive eder ve orto/para konumlarında pozitif yük taşıyan ara ürünleri kararsızlaştırır; elektrofil meta konumuna girer: 1-bromo-3-nitrobenzen.` },
    { id: `ol-org-mek-05`, z: 3, m: `3-metilbütan-2-ol derişik HBr ile ısıtılıyor.<br>Ana ürün aşağıdakilerden hangisidir?`,
      s: [`2-bromo-3-metilbütan`, `2-bromo-2-metilbütan`, `1-bromo-3-metilbütan`, `3-metilbüt-1-en`, `2-metilbüt-2-en`], d: 1,
      c: `–OH protonlanıp su olarak ayrılır, ikincil karbokatyon oluşur. Komşu üçüncül karbondan 1,2-hidrür kayması daha kararlı üçüncül karbokatyonu verir; {Br^-} buraya bağlanır: 2-bromo-2-metilbütan.` },
    { id: `ol-org-mek-06`, z: 2, m: `Organik tepkime mekanizmalarıyla ilgili,`, o: [`SN1 tepkimelerinde kiral merkezde rasemleşme gözlenir.`, `E2 tepkimesinde ayrılan grup ile koparılan hidrojen anti-periplanar konumda olmalıdır.`, `Hacimli potasyum tert-bütoksitle yapılan eliminasyonda daha çok Zaitsev ürünü oluşur.`], k: `yargılarından hangileri doğrudur?`,
      s: [`Yalnız I`, `Yalnız II`, `I ve II`, `I ve III`, `I, II ve III`], d: 2,
      c: `Düzlemsel karbokatyona iki yüzden saldırı rasemleşme verir (I). E2'nin anti-periplanar şartı (II). Hacimli baz erişilebilir uç hidrojenini koparır ve Hofmann ürünü artar (III yanlış).` }
  ]
});

HZ.konuTanim({
  id: 'ol-org-sentez', alan: 'organik', ad: 'Karbonil kimyası, sentez ve spektroskopi',
  giris: `Aldehit ve ketonlara katılma, Grignard ayıracı, yükseltgenme–indirgenme, karboksilik asit türevleri, aldol ve haloform tepkimeleri, IR, NMR ve kütle spektrometrisi.`,
  ozet: [
    { b: `Karbonil tepkimeleri`, m: [
      `Nükleofilik katılma: Grignard (RMgX) aldehitten 2°, ketondan 3°, formaldehitten 1° alkol verir; {NaBH4} ve {LiAlH4} aldehit/ketonu alkole indirger.`,
      `Ester + 2 RMgX → üçüncül alkol (iki R aynı). Ester {LiAlH4} ile iki alkole indirgenir.`,
      `α-hidrojenli karbonil bileşikleri bazda enolat üzerinden aldol katılması yapar; α-hidrojeni olmayan aldehitler (HCHO, benzaldehit) Cannizzaro tepkimesi verir.`,
      `Haloform: {CH3CO}– ya da {CH3CH(OH)}– içeren bileşikler {I2}/NaOH ile sarı {CHI3} çökeltisi verir.`,
      `Tollens ve Fehling ayıraçları aldehitleri yükseltger (gümüş aynası, kırmızı {Cu2O}); ketonlar tepkime vermez.`
    ] },
    { b: `Yükseltgenme ve türevler`, m: [
      `1° alkol → aldehit (PCC) → karboksilik asit ({KMnO4}, {K2Cr2O7}/{H^+}); 2° alkol → keton; 3° alkol yükseltgenmez.`,
      `Açil türevlerinin tepkinliği: açil klorür > anhidrit > ester > amit. Fischer esterleşmesi asit katalizli dengedir; sabunlaşma geri dönüşsüzdür.`
    ] },
    { b: `Spektroskopi`, m: [
      `IR: C=O ≈ 1700 cm^{-1} (keskin, güçlü); O–H 3200–3550 (geniş), asit O–H 2500–3300 (çok geniş); C≡N ≈ 2250; N–H 3300–3500.`,
      `^1H NMR: sinyal sayısı farklı H ortamı; integral H sayısı; n + 1 kuralı komşu H sayısı. Aldehit H δ 9–10, karboksilik asit H δ 10–12, aromatik δ 7–8.`,
      `Kütle spektrumu: M^+ molar kütle; Cl için M : M + 2 ≈ 3 : 1, Br için ≈ 1 : 1.`
    ] }
  ],
  formuller: [
    [`Grignard ürünleri`, `HCHO → 1°, RCHO → 2°, RCOR' → 3° alkol`],
    [`Açil tepkinliği`, `RCOCl > (RCO)_2O > RCOOR' > RCONH_2`],
    [`n + 1 kuralı`, `komşu n eşdeğer H → n + 1 pik`]
  ],
  tuzaklar: [
    `Esterle Grignard tepkimesinde iki eşdeğer tüketilir; ara ürün keton durmaz.`,
    `Etanal α-hidrojenlidir; Cannizzaro değil aldol verir.`,
    `Etanol de haloform testi verir ({CH3CH(OH)}– yapısı yerinde ketona yükseltgenir).`,
    `^1H NMR'de OH protonu çoğu zaman yarılmaz ve konumu derişime bağlıdır.`
  ],
  kartlar: [
    [`Keton + RMgX (sonra {H3O^+}) ne verir?`, `Üçüncül alkol`],
    [`Haloform testinde sarı çökelti?`, `{CHI3} (iyodoform)`],
    [`Aldehiti ketondan ayıran testler?`, `Tollens, Fehling`],
    [`IR'de 1715 cm^{-1} güçlü pik?`, `C=O`],
    [`Kütle spektrumunda M : M+2 ≈ 1 : 1?`, `Br içerir`],
    [`3° alkol {K2Cr2O7}/{H^+} ile?`, `Yükseltgenmez`]
  ],
  ornekler: [
    { m: `Benzaldehitten başlayarak 1-fenilpropan-1-ol sentezini planlayınız.`,
      a: [`Hedef ikincil alkol: Ar–CH(OH)–{CH2CH3}.`, `Etilmagnezyum bromür ({CH3CH2MgBr}) benzaldehitin karbonil karbonuna katılır (kuru eter).`, `Sulu asitle işlem alkoksiti alkole çevirir.`],
      c: `PhCHO + EtMgBr, sonra {H3O^+}` },
    { m: `{C3H6O2} formüllü bir bileşiğin IR spektrumunda 1740 cm^{-1}'de güçlü pik var, 3200–3550'de pik yok. ^1H NMR: δ 3,7 (3H, tekli), δ 2,0 (3H, tekli). Yapıyı bulunuz.`,
      a: [`DBE = 1: C=O; 1740 cm^{-1} ester karbonilidir; O–H yok.`, `İki tekli metil sinyali: biri O'ya bağlı (δ 3,7), biri karbonile bağlı (δ 2,0); komşu H yok.`],
      c: `Metil asetat, {CH3COOCH3}` }
  ],
  sorular: [
    { id: `ol-org-sentez-01`, z: 2, m: `Etil asetat kuru eterde iki eşdeğer metilmagnezyum bromürle tepkimeye sokulup ardından sulu asitle işleniyor.<br>Oluşan organik ana ürün (etanol dışında) aşağıdakilerden hangisidir?`,
      s: [`Etanol`, `Propanon`, `Propan-2-ol`, `Bütan-2-on`, `2-metilpropan-2-ol`], d: 4,
      c: `Birinci eşdeğer katılıp etoksiti ayırır ve propanon oluşur; keton daha tepkin olduğundan ikinci eşdeğer hemen katılır. Asitle işlemden sonra {(CH3)3COH}, yani 2-metilpropan-2-ol oluşur.` },
    { id: `ol-org-sentez-02`, z: 2, m: `Aşağıdaki bileşiklerden hangisi {I2}/NaOH ile iyodoform (haloform) testi vermez?`,
      s: [`Etanol`, `Pentan-3-on`, `Etanal`, `Propanon`, `Propan-2-ol`], d: 1,
      c: `Test {CH3CO}– ya da {CH3CH(OH)}– yapısı gerektirir. Pentan-3-on ({CH3CH2COCH2CH3}) karbonile bağlı metil taşımaz. Etanol ve propan-2-ol ortamda yükseltgenerek bu yapıyı kazanır.` },
    { id: `ol-org-sentez-03`, z: 3, m: `{C5H10O} formüllü bir bileşiğin ^1H NMR spektrumunda yalnız iki tekli sinyal vardır: δ 1,1 (9H) ve δ 9,5 (1H).<br>Bu bileşik aşağıdakilerden hangisidir?`,
      s: [`Pentanal`, `Pentan-2-on`, `Pentan-3-on`, `2,2-dimetilpropanal`, `3-metilbütanal`], d: 3,
      c: `δ 9,5 aldehit protonudur; komşu H olmadığından tekli. 9H'lik tekli, kuaterner karbona bağlı üç eşdeğer metildir ({(CH3)3C}–). Yapı {(CH3)3CCHO}: 2,2-dimetilpropanal.` },
    { id: `ol-org-sentez-04`, z: 2, m: `Aşağıdaki alkollerden hangisi asitli {K2Cr2O7} çözeltisiyle yükseltgenmez?`,
      s: [`2-metilpropan-2-ol`, `Bütan-1-ol`, `Bütan-2-ol`, `2-metilpropan-1-ol`, `Metanol`], d: 0,
      c: `Üçüncül alkolde –OH'nin bağlı olduğu karbonda hidrojen yoktur; yükseltgenmez ve turuncu dikromat yeşile dönmez.` },
    { id: `ol-org-sentez-05`, z: 2, m: `Bir organik bileşiğin kütle spektrumunda moleküler iyon piki (M^+) ile M + 2 piki yaklaşık 1 : 1 şiddettedir.<br>Bu bileşik büyük olasılıkla aşağıdaki elementlerden hangisini içerir?`,
      s: [`Cl`, `I`, `Br`, `S`, `N`], d: 2,
      c: `^{79}Br ve ^{81}Br doğada yaklaşık eşit bollukta olduğundan M ve M + 2 pikleri 1 : 1 görülür. Klor için oran yaklaşık 3 : 1'dir; iyot tek izotopludur.` },
    { id: `ol-org-sentez-06`, z: 2, m: `Karbonil bileşikleriyle ilgili,`, o: [`Açil klorürler esterlerden daha kolay nükleofilik açil yer değiştirmesi verir.`, `Etanal bazik ortamda Cannizzaro tepkimesi verir.`, `Aldehitler Tollens ayıracıyla gümüş aynası oluşturur, ketonlar oluşturmaz.`], k: `yargılarından hangileri doğrudur?`,
      s: [`Yalnız II`, `Yalnız III`, `I ve III`, `II ve III`, `I, II ve III`], d: 2,
      c: `{Cl^-} çok iyi ayrılan gruptur (I). Etanal α-hidrojenli olduğundan bazda aldol verir; Cannizzaro α-hidrojensiz aldehitlere özgüdür (II yanlış). Tollens aldehitleri yükseltger (III).` }
  ]
});

HZ.konuTanim({
  id: 'ol-anagrup', alan: 'inorganik', ad: 'Ana grup elementlerinin kimyası',
  giris: `s ve p bloku elementlerinin oksitleri, hidrürleri, oksoasitleri ve halojenürleri; amfoterlik, eylemsiz çift etkisi, elektron eksikli bağlar ve soy gaz bileşikleri.`,
  ozet: [
    { b: `s bloku ve 3A`, m: [
      `Alkali metallerin suyla tepkimesi grupta aşağı doğru şiddetlenir. Oksijenle Li → {Li2O}, Na → {Na2O2} (peroksit), K → {KO2} (süperoksit).`,
      `Be ve Al amfoterdir: {Al(OH)3} + {OH^-} -> {[Al(OH)4]^-}. Mg havada yanarken {N2} ile {Mg3N2} de oluşturur.`,
      `Bor elektron eksiklidir: {BF3} Lewis asidi; diboranda ({B2H6}) köprü B–H–B bağları üç merkezli iki elektronludur. {AlCl3} gaz fazında {Al2Cl6} dimeri yapar.`
    ] },
    { b: `4A–6A`, m: [
      `Grupta aşağı inildikçe düşük yükseltgenme basamağı kararlılaşır (eylemsiz çift etkisi): Pb(II) > Pb(IV), Tl(I) > Tl(III).`,
      `{SiO2} kovalent ağ katısıdır; {CO2} moleküler. Si halojenürleri suda hidroliz olur, {CCl4} olmaz (C'de boş d orbitali ve sterik erişim yok).`,
      `{H3PO4} üç, {H3PO3} iki, {H3PO2} bir protonludur: yalnız oksijene bağlı H asidiktir.`,
      `{H2O2} hem yükseltgen hem indirgen; {SO2} genellikle indirgen. Derişik {H2SO4} nem çekici ve dehidrate edicidir.`
    ] },
    { b: `Halojenler ve soy gazlar`, m: [
      `{F2} en güçlü yükseltgendir; yükseltgenme gücü {F2} > {Cl2} > {Br2} > {I2}. Erime ve kaynama noktaları büyüyen London kuvvetleriyle aşağı doğru artar.`,
      `HF zayıf asittir (güçlü H–F bağı, H bağı); HX asitliği HI > HBr > HCl >> HF.`,
      `Oksoasitlerde merkez atoma bağlı O sayısı arttıkça asitlik artar: {HClO4} > {HClO3} > {HClO2} > HClO.`,
      `Xe, F ve O ile bileşik yapar: {XeF2} doğrusal, {XeF4} düzlem kare, {XeO3} üçgen piramit (Xe +6).`,
      `Oksitler: metal oksitleri bazik, ametal oksitleri asidik; {Al2O3}, ZnO, BeO amfoter.`
    ] }
  ],
  formuller: [
    [`Oksoasit asitliği`, `O sayısı ↑ → asitlik ↑`],
    [`Amfoter hidroksit`, `{Al(OH)3} + {OH^-} -> {[Al(OH)4]^-}`],
    [`Diboran`, `2 adet 3 merkez–2 elektron B–H–B bağı`]
  ],
  tuzaklar: [
    `{H3PO3}'ün bir hidrojeni doğrudan P'ye bağlıdır; bu yüzden en çok iki proton verir.`,
    `HF'nin zayıf asit olması florun elektronegatifliğiyle çelişmez; bağ çok güçlüdür.`,
    `{Na2O2}'de oksijen −1, {KO2}'de −½ yükseltgenme basamağındadır.`,
    `Al metali hem asitte hem bazda çözünüp {H2} verir.`
  ],
  kartlar: [
    [`Potasyum oksijende yanınca ne oluşur?`, `{KO2} (süperoksit)`],
    [`{H3PO3} kaç protonludur?`, `2`],
    [`Diboranda köprü bağlarının türü?`, `3 merkezli 2 elektronlu`],
    [`HX asitlerinden en zayıfı?`, `HF`],
    [`{XeF4}'ün geometrisi?`, `Düzlem kare`],
    [`Amfoter bir oksit örneği?`, `{Al2O3} (ya da ZnO)`]
  ],
  ornekler: [
    { m: `Alüminyum hidroksitin hem asit hem baz karakteri gösterdiğini iki tepkimeyle yazınız.`,
      a: [`Baz olarak: {Al(OH)3} + 3{H^+} -> {Al^3+} + 3{H2O}.`, `Asit olarak: {Al(OH)3} + {OH^-} -> {[Al(OH)4]^-}.`],
      c: `Amfoter` },
    { m: `{H3PO2} (hipofosforöz asit) NaOH ile tam nötralleştiriliyor. Oluşan tuzun formülünü ve asidin yapısını açıklayınız.`,
      a: [`{H3PO2}'de yalnız bir H oksijene bağlıdır (H–O–P(=O)H2); diğer ikisi P'ye bağlıdır.`, `Yalnız bir proton verir: {H3PO2} + NaOH -> {NaH2PO2} + {H2O}.`],
      c: `{NaH2PO2}; tek protonlu` }
  ],
  sorular: [
    { id: `ol-anagrup-01`, z: 2, m: `Klorun oksoasitlerinin sulu çözeltideki asitlik kuvvetlerinin sıralanışı aşağıdakilerden hangisidir?`,
      s: [`{HClO4} > {HClO3} > {HClO2} > HClO`, `HClO > {HClO2} > {HClO3} > {HClO4}`, `{HClO3} > {HClO4} > {HClO2} > HClO`, `{HClO2} > HClO > {HClO3} > {HClO4}`, `Dördünün asitliği eşittir`], d: 0,
      c: `Merkez Cl atomuna bağlı ve H taşımayan O sayısı arttıkça konjuge baz rezonansla daha kararlı olur ve O–H bağı daha polarlaşır: {HClO4} en kuvvetli, HClO en zayıftır.` },
    { id: `ol-anagrup-02`, z: 2, m: `Fosforöz asit ({H3PO3}) aşırı NaOH çözeltisiyle tamamen nötralleştiriliyor.<br>Oluşan tuzun formülü aşağıdakilerden hangisidir?`,
      s: [`{NaH2PO3}`, `{Na3PO3}`, `{Na3PO4}`, `{Na2HPO3}`, `{Na2HPO4}`], d: 3,
      c: `{H3PO3}'te iki H oksijene, bir H doğrudan fosfora bağlıdır (HP(=O)(OH)2); yalnız iki proton verir. Tam nötralleşme ürünü {Na2HPO3}'tür.` },
    { id: `ol-anagrup-03`, z: 2, m: `Aşağıdaki oksitlerden hangisi hem HCl hem NaOH çözeltisiyle tepkimeye girer?`,
      s: [`{Na2O}`, `MgO`, `{SO3}`, `{P4O10}`, `{Al2O3}`], d: 4,
      c: `{Al2O3} amfoterdir: asitle {Al^3+}, bazla {[Al(OH)4]^-} oluşturur. {Na2O} ve MgO bazik, {SO3} ve {P4O10} asidiktir.` },
    { id: `ol-anagrup-04`, z: 3, m: `Diboran ({B2H6}) molekülündeki köprü B–H–B bağlarıyla ilgili aşağıdakilerden hangisi doğrudur?`,
      s: [`İyonik bağlardır.`, `Üç merkezli iki elektronlu bağlardır.`, `Hidrojen bağıdır.`, `Üç merkezli dört elektronlu bağlardır.`, `Köprü hidrojenleri bor atomlarıyla aynı düzlemdedir.`], d: 1,
      c: `Diboran 12 değerlik elektronuyla 8 B–H bağı kuramaz: dört uç B–H bağı normal, iki köprü bağının her biri iki elektronu üç atoma (B, H, B) paylaştırır. Köprü hidrojenleri uç hidrojenlerin düzlemine diktir.` },
    { id: `ol-anagrup-05`, z: 2, m: `{XeO3} molekülünde ksenonun yükseltgenme basamağı ve molekül geometrisi aşağıdakilerden hangisinde doğru verilmiştir?`,
      s: [`+3; üçgen düzlem`, `+6; üçgen düzlem`, `+6; üçgen piramit`, `+4; T şekli`, `+6; düzlem kare`], d: 2,
      c: `O −2 → Xe +6. Xe'nin 8 değerlik elektronundan 6'sı üç Xe=O bağına katılır, bir ortaklanmamış çift kalır: AX3E → üçgen piramit.` },
    { id: `ol-anagrup-06`, z: 2, m: `Halojenlerle ilgili,`, o: [`HF, HCl'den daha zayıf bir asittir.`, `Yükseltgenme güçleri {F2} > {Cl2} > {Br2} > {I2} sırasıyla azalır.`, `Erime noktaları {F2}'den {I2}'ye doğru artar.`], k: `yargılarından hangileri doğrudur?`,
      s: [`Yalnız I`, `I ve II`, `I ve III`, `II ve III`, `I, II ve III`], d: 4,
      c: `H–F bağı çok güçlüdür ve HF sulu çözeltide zayıf asittir (I). Elektron alma eğilimi aşağı doğru azalır (II). Molekül büyüdükçe London kuvvetleri artar; {I2} oda sıcaklığında katıdır (III).` }
  ]
});

HZ.konuTanim({
  id: 'ol-koord', alan: 'inorganik', ad: 'Koordinasyon kimyası ve geçiş metalleri',
  giris: `Kompleks adlandırma, koordinasyon sayısı ve geometri, izomeri, kristal alan kuramı, spektrokimyasal seri, manyetik moment, renk ve 18 elektron kuralı.`,
  ozet: [
    { b: `Yapı ve izomeri`, m: [
      `Koordinasyon sayısı 2 doğrusal, 4 düzgün dörtyüzlü ya da düzlem kare, 6 sekizyüzlü. Çok dişli ligandlar: en (2), {C2O4^2-} (2), EDTA (6).`,
      `Metalin yükseltgenme basamağı = kompleks yükü − ligand yükleri toplamı.`,
      `[MA4B2]: cis ve trans; [MA3B3]: fac ve mer; [M(en)3] ve cis-[M(en)2A2] kiraldir. Bağlanma izomerisi: –{NO2} / –ONO, –SCN / –NCS.`,
      `Adlandırma: ligandlar alfabetik (sayı ön ekleri sayılmaz), anyonik ligand -o (kloro, siyano, okzalato), {H2O} akua, {NH3} ammin, CO karbonil; anyon kompleksinde metal -at (ferrat, kuprat).`
    ] },
    { b: `Kristal alan kuramı`, m: [
      `Sekizyüzlü alanda d orbitalleri t_{2g} (3, düşük) ve e_g (2, yüksek) olarak yarılır; ayrışma Δ_o.`,
      `Spektrokimyasal seri: {I^-} < {Br^-} < {Cl^-} < {F^-} < {OH^-} < {H2O} < {NH3} < en < {NO2^-} < {CN^-} < CO.`,
      `d^4–d^7'de güçlü alan düşük spin, zayıf alan yüksek spin verir. KAKE = (−0,4n_{t2g} + 0,6n_{eg})Δ_o (eşleşme enerjisi ayrıca).`,
      `Dörtyüzlü alanda Δ_t ≈ [[4|9]]Δ_o: neredeyse hep yüksek spin. d^8 iyonları (Ni^{2+}, Pd^{2+}, Pt^{2+}) güçlü alanla düzlem kare ve diyamanyetik olur.`
    ] },
    { b: `Manyetizma, renk, 18 elektron`, m: [
      `Yalnız spin manyetik momenti μ = √(n(n + 2)) BM; n eşleşmemiş elektron sayısı (1 → 1,73; 2 → 2,83; 3 → 3,87; 4 → 4,90; 5 → 5,92).`,
      `Gözlenen renk soğurulan rengin tamamlayıcısıdır; Δ büyüdükçe soğurulan ışığın dalga boyu kısalır. d^0 ve d^{10} iyonları genellikle renksizdir.`,
      `18 elektron kuralı: metal değerlik elektronları + ligandların verdiği elektronlar = 18 ({Ni(CO)4}, {Fe(CO)5}, {Cr(CO)6}).`
    ] }
  ],
  formuller: [
    [`Yalnız spin momenti`, `μ = √(n(n + 2)) BM`],
    [`Kristal alan kararlılık enerjisi`, `KAKE = (−0,4n_{t2g} + 0,6n_{eg})Δ_o`],
    [`Dörtyüzlü ayrışma`, `Δ_t ≈ [[4|9]] Δ_o`],
    [`Yükseltgenme basamağı`, `YB = kompleks yükü − Σ ligand yükü`]
  ],
  tuzaklar: [
    `Geçiş metali iyonunun d elektron sayısını bulurken önce 4s elektronlarını çıkar: {Fe^2+} d^6, {Fe^3+} d^5.`,
    `Düşük spin/yüksek spin ayrımı yalnız d^4–d^7 sekizyüzlü komplekslerde anlamlıdır.`,
    `{[Ni(CN)4]^2-} düzlem kare ve diyamanyetik, {[NiCl4]^2-} dörtyüzlü ve paramanyetiktir.`,
    `{Ni(CO)4}'te nikelin yükseltgenme basamağı 0'dır.`
  ],
  kartlar: [
    [`{[Fe(CN)6]^4-}'te Fe'nin d elektron sayısı ve spin?`, `d^6, düşük spin, diyamanyetik`],
    [`En güçlü alan ligandlarından ikisi?`, `{CN^-}, CO`],
    [`[M(en)3] kompleksi kiral midir?`, `Evet`],
    [`3 eşleşmemiş elektronda μ?`, `3,87 BM`],
    [`18 elektron kuralına uyan bir karbonil?`, `{Ni(CO)4} (ya da {Fe(CO)5}, {Cr(CO)6})`],
    [`[MA3B3] izomerleri?`, `fac ve mer`]
  ],
  ornekler: [
    { m: `{[CoF6]^3-} paramanyetik, {[Co(NH3)6]^3+} diyamanyetiktir. Bu farkı kristal alan kuramıyla açıklayınız ve manyetik momentleri hesaplayınız.`,
      a: [`{Co^3+}: d^6.`, `{F^-} zayıf alan: Δ_o < eşleşme enerjisi → t_{2g}^4 e_g^2, 4 eşleşmemiş e, μ = √24 = 4,90 BM.`, `{NH3} daha güçlü alan: t_{2g}^6, eşleşmemiş e yok, μ = 0.`],
      c: `4,90 BM ve 0` },
    { m: `{Fe(CO)5} için 18 elektron sayımını yapınız ve molekülün geometrisini tahmin ediniz.`,
      a: [`Fe(0): 8 değerlik elektronu.`, `5 CO × 2 e = 10.`, `Toplam 18 elektron; beş koordinasyonlu yapı üçgen çift piramittir.`],
      c: `18 e; üçgen çift piramit` }
  ],
  sorular: [
    { id: `ol-koord-01`, z: 2, m: `{K3[Fe(C2O4)3]} kompleks tuzunda demirin yükseltgenme basamağı ve koordinasyon sayısı aşağıdakilerden hangisinde doğru verilmiştir?`,
      s: [`+2; 3`, `+3; 3`, `+2; 6`, `+3; 6`, `+6; 6`], d: 3,
      c: `Kompleks iyon {[Fe(C2O4)3]^3-}: x + 3(−2) = −3 → x = +3. Her okzalat iki dişli olduğundan koordinasyon sayısı 3 × 2 = 6'dır.` },
    { id: `ol-koord-02`, z: 2, m: `Düşük spinli {[Fe(CN)6]^3-} kompleks iyonunun yalnız spin manyetik momenti yaklaşık kaç BM'dir?`,
      s: [`0`, `1,73`, `2,83`, `4,90`, `5,92`], d: 1,
      c: `{Fe^3+}: d^5. Güçlü alan {CN^-} ile t_{2g}^5: bir eşleşmemiş elektron. μ = √(1 × 3) = 1,73 BM. (Yüksek spin d^5 olsaydı 5,92 BM olurdu.)` },
    { id: `ol-koord-03`, z: 3, m: `Düşük spinli {[Co(NH3)6]^3+} kompleksinin kristal alan kararlılık enerjisi (eşleşme enerjisi hariç) kaç Δ_o'dur?`,
      s: [`−2,4 Δ_o`, `−1,6 Δ_o`, `−0,4 Δ_o`, `0`, `+0,6 Δ_o`], d: 0,
      c: `{Co^3+} d^6, düşük spin: t_{2g}^6 e_g^0. KAKE = 6 × (−0,4Δ_o) = −2,4Δ_o. Yüksek spin (t_{2g}^4 e_g^2) olsaydı −0,4Δ_o olurdu.` },
    { id: `ol-koord-04`, z: 3, m: `Sekizyüzlü {[CoCl2(en)2]^+} kompleks iyonunun toplam kaç stereoizomeri vardır? (en: etilendiamin, iki dişli)`,
      s: [`1`, `2`, `3`, `4`, `5`], d: 2,
      c: `trans izomerde simetri düzlemi vardır (akiral, 1). cis izomer ayna görüntüsüyle çakışmaz; bir enantiyomer çifti verir (2). Toplam 3 stereoizomer.` },
    { id: `ol-koord-05`, z: 2, m: `Aşağıdaki komplekslerden hangisinin sekizyüzlü kristal alan yarılma enerjisi (Δ_o) en büyüktür?`,
      s: [`{[CoF6]^3-}`, `{[Co(H2O)6]^3+}`, `{[Co(NH3)6]^3+}`, `{[CoCl6]^3-}`, `{[Co(CN)6]^3-}`], d: 4,
      c: `Aynı metal iyonunda Δ_o spektrokimyasal seriye göre artar: {Cl^-} < {F^-} < {H2O} < {NH3} < {CN^-}. En büyük Δ_o siyano kompleksindedir.` },
    { id: `ol-koord-06`, z: 2, m: `Geçiş metali kompleksleriyle ilgili,`, o: [`Dörtyüzlü kompleksler genellikle yüksek spinlidir.`, `{[Ni(CN)4]^2-} dörtyüzlü ve paramanyetiktir.`, `{Ni(CO)4}'te nikelin yükseltgenme basamağı +4'tür.`], k: `yargılarından hangileri doğrudur?`,
      s: [`Yalnız I`, `Yalnız II`, `I ve II`, `I ve III`, `I, II ve III`], d: 0,
      c: `Δ_t küçük olduğundan dörtyüzlü komplekslerde eşleşme ender görülür (I). d^8 {Ni^2+} güçlü alan {CN^-} ile düzlem kare ve diyamanyetiktir (II yanlış). CO nötr liganttır; {Ni(CO)4}'te Ni'nin yükseltgenme basamağı 0'dır (III yanlış).` }
  ]
});

HZ.konuTanim({
  id: 'ol-titrimetri', alan: 'deney', ad: 'Titrimetrik analiz',
  giris: `Hacimsel cam malzemeler, birincil standartlar ve standartlaştırma, asit-baz, redoks, çöktürme ve kompleksometrik titrasyonlar, geri titrasyon.`,
  ozet: [
    { b: `Malzeme ve standartlar`, m: [
      `Büret (okuma ±0,02–0,05 mL, menisküsün alt kenarı göz hizasında), aktarım pipeti, balon joje hassas; mezür ve beher yaklaşık hacim içindir.`,
      `Birincil standart: saf, kararlı, higroskopik olmayan, molar kütlesi büyük madde: KHP (potasyum hidrojen ftalat), {Na2CO3}, {Na2C2O4}, {K2Cr2O7}.`,
      `NaOH higroskopiktir ve havadaki {CO2}'yi tutar; çözeltisi KHP ile standartlaştırılır.`,
      `Büret, kullanılacak çözeltiyle çalkalanır; ucundaki hava kabarcığı titrasyondan önce çıkarılır.`
    ] },
    { b: `Titrasyon türleri`, m: [
      `Redoks: {KMnO4} kendi indikatörüdür (açık pembe kalıcı renk); iyodometride nişasta mavi kompleks verir.`,
      `Çöktürme: Mohr ({CrO4^2-}, pH 6,5–10), Volhard (geri titrasyon, {Fe^3+}/{SCN^-}), Fajans (adsorpsiyon indikatörü).`,
      `Kompleksometrik: EDTA metal iyonlarıyla 1 : 1 bağlanır; su sertliği pH 10 tamponunda Eriochrome Black T ile.`,
      `Geri titrasyon: analit yavaş ya da az çözünürse (ör. {CaCO3}) aşırı ve bilinen miktarda ayıraç eklenir, artanı titre edilir.`
    ] }
  ],
  formuller: [
    [`Titrasyon temeli`, `n_{titrant} × (stokiyometrik oran) = n_{analit}`],
    [`Molarite`, `M = [[n|V]]`],
    [`Geri titrasyon`, `n_{harcanan} = n_{eklenen} − n_{artan}`],
    [`Sertlik`, `mg {CaCO3}/L = [[n_{EDTA} × 100,1 × 1000|V (L)]] (mg cinsinden)`]
  ],
  tuzaklar: [
    `Mohr yönteminde asidik ortamda kromat dikromata döner, bazik ortamda gümüş oksit/hidroksit çöker.`,
    `{KMnO4}–{Fe^2+} titrasyonunda oran 1 : 5'tir; mol eşitliği kurarken katsayıyı unutma.`,
    `Büretin damıtık suyla ıslak kalması titrantı seyreltir ve harcanan hacmi büyütür.`,
    `Geri titrasyonda analitle tepkimeye giren miktar, eklenenden artanın çıkarılmasıyla bulunur.`
  ],
  kartlar: [
    [`NaOH neden birincil standart değildir?`, `Higroskopik ve {CO2} tutar`],
    [`{KMnO4} titrasyonunda indikatör?`, `{KMnO4}'ün kendisi`],
    [`Su sertliği hangi pH'de EDTA ile ölçülür?`, `pH 10 (amonyak tamponu)`],
    [`Büret okunurken bakılan yer?`, `Menisküsün alt kenarı`],
    [`İyodometride indikatör?`, `Nişasta`],
    [`Geri titrasyon ne zaman kullanılır?`, `Analit yavaş tepkimeli ya da az çözünürse`]
  ],
  ornekler: [
    { m: `0,4084 g KHP (204,2 g/mol) 20,00 mL NaOH çözeltisiyle fenolftalein dönümüne kadar titre ediliyor. NaOH derişimini bulunuz.`,
      a: [`n_{KHP} = [[0,4084|204,2]] = 2,000 * 10^{-3} mol.`, `KHP tek protonludur: n_{NaOH} = 2,000 * 10^{-3} mol.`, `M = [[2,000 * 10^{-3}|0,02000]] = 0,1000 M.`],
      c: `0,1000 M` },
    { m: `25,00 mL {H2O2} çözeltisi asitli ortamda 0,0200 M {KMnO4} ile titre ediliyor ve 30,00 mL harcanıyor (2{MnO4^-} + 5{H2O2} + 6{H^+} -> 2{Mn^2+} + 5{O2} + 8{H2O}). {H2O2} derişimini bulunuz.`,
      a: [`n_{MnO4^-} = 0,0200 × 0,03000 = 6,00 * 10^{-4} mol.`, `n_{H2O2} = [[5|2]] × 6,00 * 10^{-4} = 1,50 * 10^{-3} mol.`, `M = [[1,50 * 10^{-3}|0,02500]] = 0,0600 M.`],
      c: `0,0600 M` }
  ],
  sorular: [
    { id: `ol-titrimetri-01`, z: 2, m: `0,5105 g potasyum hidrojen ftalat (KHP, 204,2 g/mol) suda çözülüp NaOH çözeltisiyle titre ediliyor; dönüm noktasına kadar 25,00 mL NaOH harcanıyor.<br>NaOH çözeltisinin derişimi kaç mol/L'dir?`,
      s: [`0,0500`, `0,100`, `0,125`, `0,200`, `0,250`], d: 1,
      c: `n_{KHP} = [[0,5105|204,2]] = 2,500 * 10^{-3} mol = n_{NaOH}. M = [[2,500 * 10^{-3}|0,02500]] = 0,100 M.` },
    { id: `ol-titrimetri-02`, z: 3, m: `0,250 g kireç taşı örneğine 50,0 mL 0,100 M HCl ekleniyor ve {CaCO3}'ün tamamı tepkimeye giriyor ({CaCO3} + 2HCl -> {CaCl2} + {H2O} + {CO2}). Artan HCl'nin titrasyonu için 20,0 mL 0,100 M NaOH harcanıyor.<br>Örnekteki {CaCO3}'ün kütlece yüzdesi kaçtır? ({CaCO3}: 100 g/mol; örnekteki diğer maddeler asitle tepkime vermiyor)`,
      s: [`%20,0`, `%30,0`, `%40,0`, `%50,0`, `%60,0`], d: 4,
      c: `Eklenen HCl 5,00 mmol, artan 2,00 mmol → harcanan 3,00 mmol. {CaCO3} = [[3,00|2]] = 1,50 mmol = 0,150 g. Yüzde = [[0,150|0,250]] × 100 = %60,0.` },
    { id: `ol-titrimetri-03`, z: 2, m: `{MnO4^-} + 5{Fe^2+} + 8{H^+} -> {Mn^2+} + 5{Fe^3+} + 4{H2O}<br>25,00 mL {Fe^2+} çözeltisinin titrasyonunda 0,0200 M {KMnO4} çözeltisinden 18,00 mL harcanıyor.<br>Çözeltideki {Fe^2+} derişimi kaç mol/L'dir?`,
      s: [`0,0144`, `0,0288`, `0,0500`, `0,0720`, `0,0900`], d: 3,
      c: `n_{MnO4^-} = 0,0200 × 0,01800 = 3,60 * 10^{-4} mol; n_{Fe^2+} = 5 × 3,60 * 10^{-4} = 1,80 * 10^{-3} mol. M = [[1,80 * 10^{-3}|0,02500]] = 0,0720 M. (Oran unutulursa 0,0144 bulunur.)` },
    { id: `ol-titrimetri-04`, z: 2, m: `100,0 mL musluk suyu örneği pH 10 tamponunda Eriochrome Black T indikatörüyle 0,0100 M EDTA çözeltisine karşı titre ediliyor ve 15,00 mL harcanıyor.<br>Suyun toplam sertliği kaç mg {CaCO3}/L'dir? ({CaCO3}: 100 g/mol)`,
      s: [`150`, `200`, `300`, `750`, `1500`], d: 0,
      c: `n_{EDTA} = 0,0100 × 0,01500 = 1,50 * 10^{-4} mol = n({Ca^2+} + {Mg^2+}). {CaCO3} cinsinden 15,0 mg; bu 0,1000 L'de olduğundan 150 mg/L.` },
    { id: `ol-titrimetri-05`, z: 2, m: `Klorürün Mohr yöntemiyle gümüş nitrata karşı titrasyonunda çözeltinin pH'sinin yaklaşık 6,5–10 arasında tutulmasının nedeni aşağıdakilerden hangisidir?`,
      s: [`Gümüş klorürün çözünürlüğü bu aralıkta en düşüktür.`, `İndikatörün rengi yalnız bu aralıkta görülür.`, `Asidik ortamda kromat dikromata dönüşür, bazik ortamda gümüş oksit çöker.`, `Klorür iyonu bu aralığın dışında yükseltgenir.`, `Bu aralıkta gümüş iyonu kompleks oluşturmaz.`], d: 2,
      c: `Asitte 2{CrO4^2-} + 2{H^+} ⇌ {Cr2O7^2-} + {H2O}: kromat azalır, dönüm geç görülür. Bazik ortamda {Ag^+}, {Ag2O} olarak çöker ve titrant boşa harcanır.` },
    { id: `ol-titrimetri-06`, z: 2, m: `Titrasyon tekniğiyle ilgili,`, o: [`Büret okunurken göz menisküsün alt kenarı hizasında olmalıdır.`, `NaOH çözeltisi katı NaOH tartılarak doğrudan birincil standart olarak hazırlanabilir.`, `Büret ucunda titrasyondan önce kalan hava kabarcığı, harcanan hacmin olduğundan büyük okunmasına yol açar.`], k: `yargılarından hangileri doğrudur?`,
      s: [`Yalnız I`, `Yalnız II`, `Yalnız III`, `I ve II`, `I ve III`], d: 4,
      c: `I doğrudur (paralaks hatası önlenir). NaOH higroskopik ve {CO2} tuttuğundan standartlaştırılmalıdır (II yanlış). Kabarcık titrasyon sırasında çıkarsa yerini çözelti doldurur; bu hacim harcanmış gibi okunur (III doğru).` }
  ]
});

HZ.konuTanim({
  id: 'ol-ayirma', alan: 'deney', ad: 'Ayırma, saflaştırma ve tanımlama teknikleri',
  giris: `Yeniden kristallendirme, ekstraksiyon ve dağılma katsayısı, damıtma türleri, kromatografi ve R_f, erime noktası, alev testi ve iyon tanıma.`,
  ozet: [
    { b: `Saflaştırma`, m: [
      `Yeniden kristallendirme: madde sıcak çözücüde çok, soğukta az çözünmeli; çözünmeyen safsızlık sıcak süzmeyle, renkli safsızlık aktif kömürle uzaklaştırılır; yavaş soğutma iri ve saf kristal verir.`,
      `Erime noktası: saf madde dar aralıkta (1–2 °C) erir; safsızlık erime noktasını düşürür ve aralığı genişletir. Karışık erime noktası tanımada kullanılır.`,
      `Damıtma: basit (kaynama farkı büyük), ayrımsal (yakın kaynama noktaları), vakum (yüksek kaynamalı ya da bozunan maddeler), buhar damıtması (suyla karışmayan uçucu maddeler).`
    ] },
    { b: `Ekstraksiyon ve kromatografi`, m: [
      `Dağılma katsayısı K_D = [[[A]_{org}|[A]_{su}]]. n kez V_{org} hacimle çekildikten sonra sulu fazda kalan kesir ([[V_{su}|V_{su} + K_DV_{org}]])^n: aynı toplam hacmi bölerek birkaç kez çekmek daha etkilidir.`,
      `Asit-baz ekstraksiyonu: karboksilik asit {NaHCO3} ile, fenol NaOH ile, amin HCl ile sulu faza geçer; nötral madde organik fazda kalır.`,
      `İnce tabaka kromatografisi: R_f = [[madde yolu|çözücü cephesi yolu]]; silika jel polardır, polar madde daha az ilerler (küçük R_f).`
    ] },
    { b: `Nitel analiz`, m: [
      `Alev renkleri: Li kırmızı, Na sarı, K leylak, Ca turuncu-kırmızı, Sr parlak kırmızı, Ba sarımsı yeşil, Cu yeşil-mavi.`,
      `{AgNO3} ile: AgCl beyaz (seyreltik {NH3}'te çözünür), AgBr krem (derişik {NH3}'te kısmen), AgI sarı (çözünmez).`,
      `{BaCl2} ile beyaz {BaSO4} (asitte çözünmez) sülfatı gösterir; karbonat asitte köpürür.`
    ] }
  ],
  formuller: [
    [`Dağılma katsayısı`, `K_D = [[[A]_{org}|[A]_{su}]]`],
    [`n çekmeden sonra kalan`, `q^n = ([[V_{su}|V_{su} + K_D V_{org}]])^n`],
    [`R_f`, `R_f = [[d_{madde}|d_{çözücü}]]`]
  ],
  tuzaklar: [
    `R_f hiçbir zaman 1'den büyük olamaz.`,
    `Hızlı soğutma küçük ve safsızlık hapseden kristaller verir.`,
    `Fenol {NaHCO3} ile tuz oluşturamaz (pK_a 10); karboksilik asitler oluşturur.`,
    `Safsız madde daha düşük ve geniş aralıkta erir; yüksekte değil.`
  ],
  kartlar: [
    [`Silika jelde polar madde R_f'si büyük mü küçük mü?`, `Küçük`],
    [`Potasyumun alev rengi?`, `Leylak (mor)`],
    [`Safsızlık erime noktasını nasıl etkiler?`, `Düşürür, aralığı genişletir`],
    [`Karboksilik asit hangi sulu çözeltiyle organik fazdan ayrılır?`, `{NaHCO3}`],
    [`Yakın kaynama noktalı sıvılar nasıl ayrılır?`, `Ayrımsal damıtma`],
    [`AgCl derişik amonyakta çözünür mü?`, `Evet (kompleks oluşur)`]
  ],
  ornekler: [
    { m: `Sulu çözeltideki bir maddenin eter–su dağılma katsayısı K_D = 3,0'tür. 100 mL sulu çözelti (a) bir kez 90 mL eterle, (b) üç kez 30'ar mL eterle çekiliyor. Her durumda maddenin yüzde kaçı sulu fazda kalır?`,
      a: [`(a) q = [[100|100 + 3,0 × 90]] = [[100|370]] = 0,270 → %27,0.`, `(b) q = [[100|100 + 3,0 × 30]] = [[100|190]] = 0,526; q^3 = 0,146 → %14,6.`],
      c: `%27,0 ve %14,6: bölerek çekmek daha etkili` },
    { m: `Benzoik asit, naftalin ve anilinden oluşan karışım eterde çözülüyor. Üç bileşeni ekstraksiyonla nasıl ayırırsınız?`,
      a: [`Önce sulu HCl ile çalkala: anilin anilinyum klorür olarak sulu faza geçer.`, `Sonra sulu {NaHCO3} ile çalkala: benzoik asit benzoat olarak sulu faza geçer.`, `Eterde naftalin kalır. Sulu fazlar sırasıyla NaOH ve HCl ile nötralleştirilerek anilin ve benzoik asit geri kazanılır.`],
      c: `HCl → anilin; {NaHCO3} → benzoik asit; eterde naftalin` }
  ],
  sorular: [
    { id: `ol-ayirma-01`, z: 3, m: `Bir maddenin eter–su dağılma katsayısı K_D = 4,0'tür. Bu maddeyi içeren 100 mL sulu çözelti 50'şer mL eterle iki kez çekiliyor.<br>Maddenin yüzde kaçı sulu fazda kalır?`,
      s: [`%4,0`, `%11,1`, `%20,0`, `%25,0`, `%33,3`], d: 1,
      c: `Her çekmede kalan kesir q = [[100|100 + 4,0 × 50]] = [[1|3]]. İki çekmeden sonra ([[1|3]])^2 = 0,111 → %11,1. (Tek seferde 100 mL eterle %20 kalırdı.)` },
    { id: `ol-ayirma-02`, z: 2, m: `Silika jel tabakalı ince tabaka kromatografisinde çözücü cephesi 8,0 cm ilerliyor; A maddesinin lekesi 2,0 cm'de, B maddesinin lekesi 6,0 cm'dedir.<br>Daha polar olan madde ve R_f değeri aşağıdakilerden hangisidir?`,
      s: [`A; R_f = 0,25`, `B; R_f = 0,75`, `A; R_f = 4,0`, `B; R_f = 0,25`, `İkisi eşit polardır`], d: 0,
      c: `Polar silika polar maddeyi daha çok tutar: A daha az ilerlemiştir. R_f = [[2,0|8,0]] = 0,25.` },
    { id: `ol-ayirma-03`, z: 2, m: `Bir sentezden elde edilen katının erime noktası 128–135 °C aralığında ölçülüyor; aynı maddenin literatürdeki erime noktası 136–137 °C'dir.<br>Bu sonuç için en uygun yorum ve işlem aşağıdakilerden hangisidir?`,
      s: [`Ürün saftır; fark ölçüm hatasıdır.`, `Ürün başka bir bileşiktir; atılmalıdır.`, `Erime noktası saflıktan bağımsızdır; işlem gerekmez.`, `Ürün safsızdır; yeniden kristallendirilip ölçüm tekrarlanmalıdır.`, `Isıtma çok yavaş yapıldığı için aralık genişlemiştir.`], d: 3,
      c: `Düşük ve geniş erime aralığı safsızlığın tipik belirtisidir. Yeniden kristallendirme sonrası keskin bir erime noktası beklenir; karışık erime noktasıyla kimlik doğrulanabilir.` },
    { id: `ol-ayirma-04`, z: 1, m: `Alev testinde aşağıdaki iyonlardan hangisi leylak (mor) renk verir?`,
      s: [`{Li^+}`, `{Na^+}`, `{Ca^2+}`, `{Ba^2+}`, `{K^+}`], d: 4,
      c: `Potasyum leylak, lityum kırmızı, sodyum sarı, kalsiyum turuncu-kırmızı, baryum sarımsı yeşil renk verir. Sodyumun güçlü sarısı potasyumu örtebilir; kobalt camı kullanılır.` },
    { id: `ol-ayirma-05`, z: 2, m: `Benzoik asit, naftalin ve anilin içeren bir eter çözeltisi ayırma hunisinde sulu {NaHCO3} çözeltisiyle çalkalanıyor.<br>Sulu faza geçen madde aşağıdakilerden hangisidir?`,
      s: [`Naftalin`, `Anilin`, `Benzoik asit`, `Anilin ve benzoik asit`, `Hiçbiri`], d: 2,
      c: `Benzoik asit (pK_a 4,2) {NaHCO3} ile sodyum benzoata dönüşür ve suda çözünür. Anilin bazdır, naftalin nötraldir; ikisi eterde kalır.` },
    { id: `ol-ayirma-06`, z: 2, m: `Laboratuvar teknikleriyle ilgili,`, o: [`Kaynama noktaları birbirine yakın sıvılar ayrımsal damıtmayla basit damıtmadan daha iyi ayrılır.`, `Yeniden kristallendirmede hızlı soğutma daha saf ve iri kristaller verir.`, `Gümüş klorür çökeleği amonyak çözeltisinde çözünür, gümüş iyodür çözünmez.`], k: `yargılarından hangileri doğrudur?`,
      s: [`Yalnız I`, `Yalnız II`, `I ve II`, `I ve III`, `II ve III`], d: 3,
      c: `Ayrımsal kolon çok sayıda buharlaşma–yoğunlaşma basamağı sağlar (I). Yavaş soğutma saf ve iri kristal verir (II yanlış). AgCl {[Ag(NH3)2]^+} oluşturarak çözünür; AgI'nın Kçç'si çok küçüktür (III).` }
  ]
});

HZ.konuTanim({
  id: 'ol-olcum', alan: 'deney', ad: 'Ölçüm, hata analizi ve spektrofotometri',
  giris: `Anlamlı rakamlar, doğruluk ve kesinlik, sistematik ve rastgele hata, standart sapma ve Q testi, belirsizlik yayılımı, Beer–Lambert yasası ve laboratuvar güvenliği.`,
  ozet: [
    { b: `Ölçüm ve hata`, m: [
      `Toplama ve çıkarmada sonuç en az ondalık basamaklı veriye; çarpma ve bölmede en az anlamlı rakamlı veriye göre yuvarlanır. Logaritmada ondalık basamak sayısı, sayının anlamlı rakam sayısına eşittir (pH = 4,52 → [{H^+}] iki anlamlı rakam).`,
      `Doğruluk gerçek değere yakınlık, kesinlik ölçümlerin birbirine yakınlığıdır.`,
      `Sistematik hata yönlüdür (kalibrasyon, yöntem, kör); tekrarla azalmaz, düzeltilir. Rastgele hata ölçümleri iki yöne dağıtır; tekrar sayısı arttıkça ortalamanın belirsizliği azalır.`
    ] },
    { b: `İstatistik`, m: [
      `Standart sapma s = √[[Σ(x_i − x̄)^2|n − 1]]; bağıl standart sapma [[s|x̄]] × 100.`,
      `Güven aralığı x̄ ± [[ts|√n]].`,
      `Q testi: Q = [[∣şüpheli − en yakın∣|en büyük − en küçük]]; Q > Q_{tablo} ise değer atılır.`,
      `Belirsizlik yayılımı: toplama/çıkarmada mutlak belirsizliklerin kareleri, çarpma/bölmede bağıl belirsizliklerin kareleri toplanıp karekök alınır.`
    ] },
    { b: `Spektrofotometri ve güvenlik`, m: [
      `Beer–Lambert: A = εbc = −log T. Ölçüm λ_{maks}'ta yapılır; bağıl hata A ≈ 0,2–0,8 aralığında en küçüktür.`,
      `Kalibrasyon doğrusu: bilinen derişimlerin absorbansları; bilinmeyen doğrudan okunur (doğrusal aralıkta).`,
      `Derişik asit suya yavaş yavaş eklenir (tersi değil); uçucu ve zehirli maddelerle çeker ocakta çalışılır; GHS piktogramları tehlike türünü gösterir.`
    ] }
  ],
  formuller: [
    [`Standart sapma`, `s = √[[Σ(x_i − x̄)^2|n − 1]]`],
    [`Beer–Lambert`, `A = εbc = −log T`],
    [`Q testi`, `Q = [[aralık (şüpheli–komşu)|toplam aralık]]`],
    [`Güven aralığı`, `μ = x̄ ± [[ts|√n]]`]
  ],
  tuzaklar: [
    `%T'yi kesre çevirmeden logaritma alma: %25,0 → T = 0,250, A = 0,602.`,
    `Standart sapmada n değil n − 1'e bölünür.`,
    `Sistematik hata tekrar sayısını artırmakla giderilmez.`,
    `Q testinde paydaya bütün verinin aralığı yazılır.`
  ],
  kartlar: [
    [`Doğruluk ile kesinlik farkı?`, `Doğruluk gerçeğe, kesinlik birbirine yakınlık`],
    [`Kalibrasyonu bozuk terazinin hatası?`, `Sistematik`],
    [`T = 0,10 ise A?`, `1,00`],
    [`Absorbansın en güvenilir aralığı?`, `≈ 0,2–0,8`],
    [`pH 3,456 ise [{H^+}] kaç anlamlı rakam?`, `3`],
    [`Asit seyreltilirken hangisi hangisine eklenir?`, `Asit suya`]
  ],
  ornekler: [
    { m: `Bir boyar maddenin λ_{maks}'taki molar soğurma katsayısı 1,50 * 10^4 L/(mol·cm)'dir. 1,00 cm küvette absorbansı 0,450 olan çözeltinin derişimini ve geçirgenliğini bulunuz. (10^{-0,45} = 0,355)`,
      a: [`c = [[A|εb]] = [[0,450|1,50 * 10^4]] = 3,00 * 10^{-5} M.`, `T = 10^{-0,450} = 0,355 → %35,5.`],
      c: `3,00 * 10^{-5} M; %T = 35,5` },
    { m: `Bir çözeltinin derişimi dört kez ölçülüyor: 0,1012; 0,1018; 0,1015; 0,1011 M. Ortalamayı ve standart sapmayı bulunuz.`,
      a: [`x̄ = [[0,4056|4]] = 0,1014 M.`, `Sapmalar (10^{-4} birimiyle): −2; +4; +1; −3 → kareler toplamı 30 * 10^{-8}.`, `s = √[[30 * 10^{-8}|3]] = 3,2 * 10^{-4} M.`],
      c: `0,1014 ± 0,0003 M` }
  ],
  sorular: [
    { id: `ol-olcum-01`, z: 2, m: `Bir ölçüm üç kez yapılıyor ve 10,0; 10,2; 10,4 değerleri bulunuyor.<br>Ölçümlerin standart sapması kaçtır?`,
      s: [`0,04`, `0,13`, `0,20`, `0,28`, `0,40`], d: 2,
      c: `x̄ = 10,2. Sapmaların kareleri: 0,04 + 0 + 0,04 = 0,08. s = √[[0,08|3 − 1]] = √0,04 = 0,20. (n'ye bölünürse 0,16 bulunur.)` },
    { id: `ol-olcum-02`, z: 2, m: `Molar soğurma katsayısı 1,20 * 10^4 L/(mol * cm) olan bir maddenin çözeltisi 1,00 cm'lik küvette %25,0 geçirgenlik gösteriyor.<br>Çözeltinin derişimi yaklaşık kaç mol/L'dir? (log 4 = 0,602)`,
      s: [`2,08 * 10^{-5}`, `5,02 * 10^{-5}`, `6,25 * 10^{-5}`, `1,00 * 10^{-4}`, `2,08 * 10^{-3}`], d: 1,
      c: `A = −log 0,250 = log 4 = 0,602. c = [[0,602|1,20 * 10^4 × 1,00]] = 5,02 * 10^{-5} M. (T doğrudan A gibi kullanılırsa 2,08 * 10^{-5} bulunur.)` },
    { id: `ol-olcum-03`, z: 2, m: `Bir çözeltinin pH'si 4,52 olarak ölçülüyor.<br>Hidronyum iyonu derişimi anlamlı rakam kurallarına uygun olarak aşağıdakilerden hangisiyle yazılmalıdır? (10^{-4,52} = 3,0199 * 10^{-5})`,
      s: [`3,0199 * 10^{-5} M`, `3,020 * 10^{-5} M`, `3,02 * 10^{-5} M`, `3 * 10^{-5} M`, `3,0 * 10^{-5} M`], d: 4,
      c: `pH'nin ondalık kısmındaki basamak sayısı (52 → 2), derişimin anlamlı rakam sayısını verir: 3,0 * 10^{-5} M. Tam sayı kısmı (4) yalnız üssü belirler.` },
    { id: `ol-olcum-04`, z: 2, m: `Kalibrasyonu bozuk bir terazi her tartımda gerçek kütleden 0,0050 g fazla gösteriyor.<br>Bu hatayla ilgili aşağıdakilerden hangisi doğrudur?`,
      s: [`Sistematik hatadır; doğruluğu bozar, kesinliği bozmaz.`, `Rastgele hatadır; kesinliği bozar, doğruluğu bozmaz.`, `Sistematik hatadır; kesinliği bozar, doğruluğu bozmaz.`, `Kaba hatadır; tek bir ölçümü etkiler.`, `Rastgele hatadır; çok sayıda tekrarla ortalaması sıfırlanır.`], d: 0,
      c: `Her ölçümü aynı yönde ve miktarda kaydıran hata sistematiktir: ölçümler birbirine yakın (kesin) ama gerçek değerden uzak (doğru değil) olur. Kalibrasyonla düzeltilir.` },
    { id: `ol-olcum-05`, z: 3, m: `Bir derişim beş kez ölçülüyor: 5,12; 5,14; 5,15; 5,13 ve 5,40. %95 güven düzeyinde n = 5 için Q_{tablo} = 0,710'dur.<br>5,40 değeri için Q testinin sonucu aşağıdakilerden hangisidir?`,
      s: [`Q = 0,107; atılmaz`, `Q = 0,710; sınırda`, `Q = 0,893; atılmaz`, `Q = 0,893; atılır`, `Q = 1,00; atılır`], d: 3,
      c: `Q = [[5,40 − 5,15|5,40 − 5,12]] = [[0,25|0,28]] = 0,893 > 0,710: değer atılır; yeni ortalama 5,14 olur.` },
    { id: `ol-olcum-06`, z: 2, m: `Laboratuvar ölçümleri ve güvenlikle ilgili,`, o: [`Spektrofotometrik ölçümlerde bağıl hata absorbansın yaklaşık 0,2–0,8 olduğu aralıkta en küçüktür.`, `Sistematik hatalar ölçüm sayısı artırılarak azaltılır.`, `Derişik sülfürik asit seyreltilirken asit suya yavaş yavaş eklenir.`], k: `yargılarından hangileri doğrudur?`,
      s: [`Yalnız I`, `Yalnız II`, `Yalnız III`, `I ve II`, `I ve III`], d: 4,
      c: `I ve III doğrudur. Sistematik hata her ölçümde aynı yönde olduğundan tekrar sayısını artırmak onu gidermez; kalibrasyon ve kör deneyle düzeltilir (II yanlış).` }
  ]
});
