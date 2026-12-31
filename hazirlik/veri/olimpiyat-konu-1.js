/* Kimya Olimpiyatı · Temel ve Yapı */
HZ.konuTanim({
  id: 'ol-stok', alan: 'temel', ad: 'Stokiyometri, formül bulma ve verim',
  giris: `Mol hesapları, yanma analiziyle formül bulma, hidratlar, sınırlayıcı bileşen, ardışık tepkimelerde verim ve karışım problemleri.`,
  ozet: [
    { b: `Formül bulma`, m: [
      `Kütlece yüzdeden en basit formül: her elementi mole çevir, en küçüğe böl. 1,5 çıkarsa 2 ile, 1,33 ya da 1,67 çıkarsa 3 ile, 1,25 çıkarsa 4 ile çarp; yuvarlama.`,
      `Molekül formülü = (en basit formül) × k; k = [[M|M_{EF}]]. Molar kütle gaz yoğunluğundan, donma noktası düşmesinden ya da ozmotik basınçtan gelebilir.`,
      `Yanma analizi: C → {CO2}, H → {H2O}. Oksijen fark yoluyla bulunur: m_O = m_{örnek} − (m_C + m_H + m_N…). Yakmada kullanılan {O2}'yi bileşiğe yazma.`,
      `Azot ayrı bir örnekte {NH3} ya da {N2} olarak, halojen {AgX} çökeltisi olarak ölçülür; her ölçümü aynı örnek kütlesine ölçekle.`
    ] },
    { b: `Sınırlayıcı bileşen ve verim`, m: [
      `Her girenin [[n|katsayı]] oranını hesapla; en küçüğü sınırlayıcıdır. Ürün ve harcanan miktarlar sınırlayıcıdan bulunur.`,
      `% verim = [[gerçek|teorik]] × 100. Ardışık basamaklarda toplam verim, verimlerin çarpımıdır (%80 ve %50 → %40).`,
      `Kapalı kapta kütle korunur: tepkime ne kadar ilerlerse ilerlesin toplam kütle değişmez; bu, artan madde sorularında hızlı bir denetimdir.`
    ] },
    { b: `Karışımlar ve hidratlar`, m: [
      `İki bileşenli karışım: iki bilinmeyen için iki denklem kur (toplam kütle ve toplam mol, harcanan reaktif ya da oluşan gaz).`,
      `Doymamış hidrokarbon karışımlarında {Br2} ya da {H2} tüketimi π bağ sayısını verir: alken 1, alkin 2, dien 2 mol {Br2}.`,
      `Hidrat {MX}·x{H2O}: ısıtmadaki kütle kaybı suyun kütlesidir; x = [[n_{su}|n_{tuz}]].`
    ] }
  ],
  formuller: [
    [`Mol`, `n = [[m|M]] = [[N|N_A]]`],
    [`Molekül formülü katsayısı`, `k = [[M|M_{EF}]]`],
    [`Yüzde verim`, `% verim = [[gerçek|teorik]] × 100`],
    [`Toplam verim`, `verim = v_1 · v_2 · v_3 …`],
    [`Hidrattaki su sayısı`, `x = [[n_{su}|n_{tuz}]]`]
  ],
  tuzaklar: [
    `Artan maddenin kütlesi sorulduğunda başlangıç miktarından sınırlayıcıya göre harcananı çıkar; sınırlayıcının kendisi sıfıra iner.`,
    `1,33 ya da 1,5 gibi oranları en yakın tam sayıya yuvarlamak yanlış formül verir.`,
    `Yanma ürünlerinden bulunan H mol sayısı su mol sayısının iki katıdır.`,
    `Verim yalnız ürüne uygulanır; yüzde verim verilmişse artan reaktif hesabını tam dönüşüm varsayımıyla karıştırma, sorunun hangisini istediğine bak.`
  ],
  kartlar: [
    [`Yanma analizinde bileşiğin oksijeni nasıl bulunur?`, `Örnek kütlesinden C, H (ve varsa N, S) kütleleri çıkarılarak`],
    [`Mol oranı 1 : 1,33 çıktı. Ne yapılır?`, `3 ile çarpılır → 3 : 4`],
    [`Sınırlayıcı bileşen nasıl bulunur?`, `Mol sayısı / katsayı oranı en küçük olan giren`],
    [`İki basamakta verimler %80 ve %50. Toplam verim?`, `%40`],
    [`1 mol alkin kaç mol {Br2} ile doyar?`, `2 mol`],
    [`Hidratın ısıtılmasındaki kütle kaybı neyi verir?`, `Kristal suyunun kütlesini`]
  ],
  ornekler: [
    { m: `Yalnız C, H ve N içeren 1,180 g bir bileşik yakıldığında 2,640 g {CO2} ve 1,620 g {H2O} oluşuyor. Aynı kütledeki başka bir örnekteki azotun tamamı {NH3}'e çevrilince 0,340 g {NH3} elde ediliyor. Bileşiğin molar kütlesi yaklaşık 59 g/mol'dür. Molekül formülünü bulunuz. (H: 1, C: 12, N: 14, O: 16)`,
      a: [`n_C = [[2,640|44]] = 0,0600 mol (0,720 g).`, `n_H = 2 × [[1,620|18]] = 0,180 mol (0,180 g).`, `n_N = [[0,340|17]] = 0,0200 mol (0,280 g).`, `0,720 + 0,180 + 0,280 = 1,180 g: bileşikte oksijen yok.`, `C : H : N = 0,060 : 0,180 : 0,020 = 3 : 9 : 1 → en basit formül {C3H9N}, M = 59 g/mol, k = 1.`],
      c: `{C3H9N}` },
    { m: `2Al + {Fe2O3} -> {Al2O3} + 2Fe tepkimesi için 5,40 g Al ve 24,0 g {Fe2O3} karıştırılıyor. Tepkime tam verimle yürürse hangi madde kaç gram artar? Gerçek verim %80 ise kaç gram Fe elde edilir? (Al: 27, Fe: 56, O: 16)`,
      a: [`n_{Al} = [[5,40|27]] = 0,200 mol; n_{Fe2O3} = [[24,0|160]] = 0,150 mol.`, `Oranlar: Al için [[0,200|2]] = 0,100; {Fe2O3} için 0,150. Sınırlayıcı Al.`, `Harcanan {Fe2O3} = 0,100 mol; artan 0,050 mol = 8,00 g.`, `Teorik Fe = 0,200 mol = 11,2 g; %80 verimle 8,96 g.`],
      c: `8,00 g {Fe2O3} artar; 8,96 g Fe` }
  ],
  sorular: [
    { id: `ol-stok-01`, z: 2, m: `Bir {MgSO4}·x{H2O} örneği bütün suyunu kaybedene kadar ısıtıldığında kütlesi %51,2 azalıyor.<br>x kaçtır? ({MgSO4}: 120,4 g/mol; {H2O}: 18,0 g/mol)`,
      s: [`4`, `5`, `6`, `7`, `8`], d: 3,
      c: `Su kesri: [[18,0x|120,4 + 18,0x]] = 0,512 → 18,0x = 61,6 + 9,22x → 8,78x = 61,6 → x ≈ 7,0. Tuz {MgSO4}·7{H2O}'dur.` },
    { id: `ol-stok-02`, z: 3, m: `Etin ({C2H2}) ve eten ({C2H4}) gazlarından oluşan 0,300 mol'lük bir karışım, karanlıkta aşırı bromlu su ile tamamen doyuruluyor ve 0,500 mol {Br2} harcanıyor.<br>Karışımın kütlesi kaç gramdır? (H: 1, C: 12)`,
      s: [`7,8`, `8,0`, `8,2`, `8,4`, `8,6`], d: 1,
      c: `x mol {C2H2} 2x, y mol {C2H4} y mol {Br2} harcar: x + y = 0,300; 2x + y = 0,500 → x = 0,200, y = 0,100. Kütle = 0,200 × 26 + 0,100 × 28 = 5,2 + 2,8 = 8,0 g. (Mol sayıları ters alınırsa 8,2 g bulunur.)` },
    { id: `ol-stok-03`, z: 2, m: `Benzoik asit (122 g/mol) önce %80 verimle metil benzoata (136 g/mol), metil benzoat da %70 verimle metil 3-nitrobenzoata (181 g/mol) dönüştürülüyor.<br>24,4 g benzoik asitten kaç gram metil 3-nitrobenzoat elde edilir?`,
      s: [`13,7`, `15,2`, `20,3`, `25,3`, `29,0`], d: 2,
      c: `n = [[24,4|122]] = 0,200 mol. Toplam verim 0,80 × 0,70 = 0,56 → 0,112 mol ürün × 181 = 20,3 g. (Yalnız ilk verim kullanılırsa 29,0 g, yalnız ikincisi kullanılırsa 25,3 g bulunur.)` },
    { id: `ol-stok-04`, z: 2, m: `Bir hidrokarbonun 1,40 g'ı tamamen yakıldığında 4,40 g {CO2} oluşuyor. Bu hidrokarbonun buharının yoğunluğu, aynı sıcaklık ve basınçtaki {N2} gazının yoğunluğunun 2,5 katıdır.<br>Hidrokarbonun molekül formülü aşağıdakilerden hangisidir? (H: 1, C: 12, N: 14, O: 16)`,
      s: [`{C3H6}`, `{C4H8}`, `{C4H10}`, `{C5H10}`, `{C5H12}`], d: 3,
      c: `n_C = 0,100 mol → 1,20 g C; H = 1,40 − 1,20 = 0,20 g → 0,20 mol H. C : H = 1 : 2 → en basit formül {CH2} (14 g/mol). M = 2,5 × 28 = 70 g/mol → k = 5 → {C5H10}.` },
    { id: `ol-stok-05`, z: 2, m: `2Al + {Fe2O3} -> {Al2O3} + 2Fe tepkimesi için kapalı bir kapta 5,40 g Al ile 24,0 g {Fe2O3} karıştırılıp tepkime tam verimle tamamlanıyor.<br>Tepkime sonunda artan maddenin kütlesi kaç gramdır? (Al: 27, Fe: 56, O: 16)`,
      s: [`1,35`, `2,70`, `4,00`, `5,40`, `8,00`], d: 4,
      c: `n_{Al} = 0,200 mol, n_{Fe2O3} = 0,150 mol. Al için [[0,200|2]] = 0,100 < 0,150 → Al sınırlayıcı. 0,100 mol {Fe2O3} harcanır, 0,050 mol × 160 = 8,00 g artar.` },
    { id: `ol-stok-06`, z: 2, m: `0,10 mol {Al2(SO4)3} ile ilgili,`, o: [`0,30 mol sülfat iyonu içerir.`, `Toplam 1,5 mol atom içerir.`, `Suda tamamen çözünüp iyonlaştığında 0,60 mol iyon oluşturur.`], k: `yargılarından hangileri doğrudur?`,
      s: [`Yalnız I`, `Yalnız II`, `I ve II`, `I ve III`, `I, II ve III`], d: 0,
      c: `Bir formül biriminde 3 sülfat (I doğru), 2 + 3 × 5 = 17 atom (0,10 mol'de 1,7 mol atom; II yanlış) ve 2 + 3 = 5 iyon (0,50 mol iyon; III yanlış) vardır.` }
  ]
});

HZ.konuTanim({
  id: 'ol-cozelti', alan: 'temel', ad: 'Çözeltiler, derişim ve koligatif özellikler',
  giris: `Derişim birimleri arasında dönüşüm, karıştırma ve seyreltme, Raoult yasası, donma ve kaynama noktası, ozmotik basınç ve van 't Hoff faktörü.`,
  ozet: [
    { b: `Derişim birimleri`, m: [
      `Molarite M = [[n_{çözünen}|V_{çözelti} (L)]]; molalite m = [[n_{çözünen}|kg çözücü]]; mol kesri X; kütlece yüzde; ppm = mg/kg (seyreltik sulu çözeltide ≈ mg/L).`,
      `Kütlece yüzde ve yoğunluktan molarite: M = [[1000 · d · w|M_A]] (d g/mL, w kesir).`,
      `Molariteden molaliteye geçerken 1 L çözeltinin kütlesini (1000 d) bul, çözünen kütlesini çıkar, kalan çözücüdür.`,
      `Seyreltme: M_1V_1 = M_2V_2; karıştırma: M_{son} = [[ΣM_iV_i|ΣV_i]] (hacimler toplanır varsayımıyla).`
    ] },
    { b: `Koligatif özellikler`, m: [
      `Yalnız tanecik sayısına bağlıdır: buhar basıncı düşmesi, kaynama noktası yükselmesi, donma noktası düşmesi, ozmotik basınç.`,
      `ΔT_k = i · K_k · m; ΔT_d = i · K_d · m (su için K_d = 1,86, K_k = 0,52 °C·kg/mol); π = i · M · R · T.`,
      `van 't Hoff faktörü i: ideal {NaCl} için 2, {CaCl2} için 3; zayıf elektrolitte i = 1 + α(ν − 1), α iyonlaşma derecesi.`,
      `Ozmotik basınç çok küçük derişimleri bile ölçülebilir kılar; polimer ve protein molar kütleleri böyle bulunur.`
    ] },
    { b: `Raoult yasası`, m: [
      `İdeal karışımda P_A = X_A P°_A; toplam basınç kısmi basınçların toplamıdır.`,
      `Buhardaki mol kesri y_A = [[P_A|P_{top}]]: buhar, uçucu bileşence zenginleşir; damıtmanın temeli budur.`,
      `Uçucu olmayan çözünen için [[ΔP|P°]] = X_{çözünen}.`
    ] }
  ],
  formuller: [
    [`Yüzde ve yoğunluktan molarite`, `M = [[1000 · d · w|M_A]]`],
    [`Donma noktası düşmesi`, `ΔT_d = i · K_d · m`],
    [`Ozmotik basınç`, `π = i · M · R · T`],
    [`Zayıf elektrolitte i`, `i = 1 + α(ν − 1)`],
    [`Raoult`, `P_A = X_A · P°_A`],
    [`Buhar bileşimi`, `y_A = [[P_A|P_{top}]]`]
  ],
  tuzaklar: [
    `Molalitede payda çözeltinin değil çözücünün kütlesidir.`,
    `Ozmotik basınçta mmHg'yi atm'ye çevirmeyi (÷ 760) ve hacmi litreye çevirmeyi unutma.`,
    `Sıvıdaki mol kesri ile buhardaki mol kesri farklıdır; buhar uçucu bileşence zengindir.`,
    `Gerçek çözeltilerde iyon eşleşmesi yüzünden i, ideal değerden biraz küçüktür.`
  ],
  kartlar: [
    [`Molalite neden sıcaklıkla değişmez?`, `Kütleye dayanır, hacme değil`],
    [`0,10 m {CaCl2}'nin ideal i değeri?`, `3`],
    [`Zayıf elektrolitte i formülü?`, `i = 1 + α(ν − 1)`],
    [`Protein molar kütlesi için en duyarlı koligatif özellik?`, `Ozmotik basınç`],
    [`İdeal karışımın buharı hangi bileşence zengindir?`, `Daha uçucu (P° büyük) olan`],
    [`Su için K_d değeri?`, `1,86 °C·kg/mol`]
  ],
  ornekler: [
    { m: `Kütlece %36,5'lik HCl çözeltisinin yoğunluğu 1,18 g/mL'dir. Bu çözeltinin molaritesini ve molalitesini bulunuz. (HCl: 36,5 g/mol)`,
      a: [`1 L çözelti: 1180 g; HCl = 0,365 × 1180 = 430,7 g = 11,8 mol → M = 11,8 mol/L.`, `Su = 1180 − 430,7 = 749,3 g = 0,7493 kg.`, `m = [[11,8|0,7493]] = 15,7 mol/kg.`],
      c: `11,8 M; 15,7 m` },
    { m: `0,0500 m sulu {MgSO4} çözeltisi −0,151 °C'de donuyor. van 't Hoff faktörünü bulunuz ve ideal değerle karşılaştırınız. (K_d = 1,86 °C·kg/mol)`,
      a: [`i = [[ΔT_d|K_d · m]] = [[0,151|1,86 × 0,0500]] = 1,62.`, `İdeal değer 2'dir; fark, {Mg^2+} ile {SO4^2-} arasındaki güçlü iyon eşleşmesinden gelir.`],
      c: `i ≈ 1,62 (ideal 2)` }
  ],
  sorular: [
    { id: `ol-cozelti-01`, z: 2, m: `Kütlece %98,0'lık derişik sülfürik asidin yoğunluğu 1,84 g/mL'dir.<br>Bu çözeltinin molaritesi kaçtır? ({H2SO4}: 98,0 g/mol)`,
      s: [`9,20`, `12,3`, `18,4`, `18,8`, `36,8`], d: 2,
      c: `M = [[1000 × 1,84 × 0,980|98,0]] = 18,4 mol/L. (%98 yerine %100 alınırsa 18,8; proton sayısıyla çarpılırsa 36,8 bulunur.)` },
    { id: `ol-cozelti-02`, z: 2, m: `2,00 M sulu {H2SO4} çözeltisinin yoğunluğu 1,12 g/mL'dir.<br>Bu çözeltinin molalitesi kaç mol/kg'dır? ({H2SO4}: 98,0 g/mol)`,
      s: [`1,79`, `1,92`, `2,00`, `2,16`, `2,43`], d: 3,
      c: `1 L çözelti 1120 g; içinde 2,00 × 98,0 = 196 g asit, 1120 − 196 = 924 g su vardır. m = [[2,00|0,924]] = 2,16 mol/kg. (Çözelti kütlesine bölmek 1,79 verir.)` },
    { id: `ol-cozelti-03`, z: 3, m: `0,100 mol/kg'lık sulu bir HA zayıf asidi çözeltisi −0,205 °C'de donuyor.<br>Bu çözeltide asidin iyonlaşma yüzdesi yaklaşık kaçtır? (Su için K_d = 1,86 °C·kg/mol)`,
      s: [`%10`, `%12`, `%15`, `%20`, `%25`], d: 0,
      c: `i = [[0,205|1,86 × 0,100]] = 1,10. HA ⇌ {H^+} + {A^-} için i = 1 + α → α = 0,10, yani %10.` },
    { id: `ol-cozelti-04`, z: 2, m: `1,00 g protein suda çözülerek 100 mL çözelti hazırlanıyor. Çözeltinin 25 °C'deki ozmotik basıncı 1,24 mmHg'dir.<br>Proteinin molar kütlesi yaklaşık kaç g/mol'dür? (R = 0,0821 L * atm/(mol * K))`,
      s: [`1,50 * 10^3`, `1,50 * 10^4`, `5,00 * 10^4`, `7,50 * 10^4`, `1,50 * 10^5`], d: 4,
      c: `π = [[1,24|760]] = 1,63 * 10^{-3} atm. M = [[π|RT]] = [[1,63 * 10^{-3}|0,0821 × 298]] = 6,67 * 10^{-5} mol/L; 0,100 L'de 6,67 * 10^{-6} mol. Molar kütle = [[1,00|6,67 * 10^{-6}]] ≈ 1,50 * 10^5 g/mol.` },
    { id: `ol-cozelti-05`, z: 2, m: `Belirli bir sıcaklıkta saf benzenin buhar basıncı 75 mmHg, saf toluenin buhar basıncı 22 mmHg'dir. Eşit mol sayıda benzen ve toluen içeren ideal bir karışım bu sıcaklıkta buharıyla dengededir.<br>Buhar fazında benzenin mol kesri yaklaşık kaçtır?`,
      s: [`0,23`, `0,77`, `0,80`, `0,85`, `0,90`], d: 1,
      c: `P_b = 0,5 × 75 = 37,5 mmHg; P_t = 0,5 × 22 = 11 mmHg; P_{top} = 48,5 mmHg. y_b = [[37,5|48,5]] = 0,77. Sıvıda 0,50 olan kesir buharda uçucu bileşen lehine artar.` },
    { id: `ol-cozelti-06`, z: 2, m: `Aynı sıcaklıkta hazırlanan 0,10 m glikoz, 0,10 m {NaCl} ve 0,10 m {CaCl2} sulu çözeltileri ideal davranıyor.<br>Bu çözeltilerle ilgili,`, o: [`Donma noktası en düşük olan {CaCl2} çözeltisidir.`, `Buhar basıncı en yüksek olan glikoz çözeltisidir.`, `{CaCl2} çözeltisinin ozmotik basıncı {NaCl} çözeltisininkinin üç katıdır.`], k: `yargılarından hangileri doğrudur?`,
      s: [`Yalnız I`, `Yalnız II`, `I ve II`, `I ve III`, `I, II ve III`], d: 2,
      c: `Tanecik derişimleri 0,10 (glikoz), 0,20 ({NaCl}) ve 0,30 ({CaCl2}) m'dir. I ve II doğrudur. Ozmotik basınçların oranı [[0,30|0,20]] = 1,5'tir; III yanlıştır.` }
  ]
});

HZ.konuTanim({
  id: 'ol-gaz', alan: 'temel', ad: 'Gazlar, kinetik teori ve gerçek gazlar',
  giris: `İdeal gaz denklemi ve türevleri, Dalton yasası, su üzerinde gaz toplama, kinetik teori, efüzyon ve van der Waals denklemi.`,
  ozet: [
    { b: `İdeal gaz`, m: [
      `PV = nRT; yoğunluk d = [[PM|RT]]; molar kütle M = [[dRT|P]]. R = 0,0821 L·atm/(mol·K) = 8,314 J/(mol·K).`,
      `Sabit V ve T'de basınç mol sayısıyla orantılıdır: kapalı kaptaki tepkimeler basınçlar üzerinden stokiyometriyle çözülebilir.`,
      `Dalton: P_{top} = ΣP_i; P_i = X_i P_{top}. Musluk açılınca her gaz toplam hacme yayılır: P_i' = [[P_iV_i|V_{top}]].`,
      `Su üzerinde toplanan gaz: P_{gaz} = P_{atm} − P_{su buharı}.`
    ] },
    { b: `Kinetik teori`, m: [
      `Ortalama öteleme kinetik enerjisi yalnız sıcaklığa bağlıdır: E_k = [[3|2]]kT (molekül başına), [[3|2]]RT (mol başına).`,
      `Ortalama karekök hız u_{rms} = √[[3RT|M]] (M kg/mol). Aynı sıcaklıkta hafif molekül daha hızlıdır.`,
      `Graham: [[r_1|r_2]] = √[[M_2|M_1]]; aynı hacmin yayılma süreleri molar kütlenin kareköküyle doğru orantılıdır.`
    ] },
    { b: `Gerçek gazlar`, m: [
      `van der Waals: (P + [[an^2|V^2]])(V − nb) = nRT. a molekül arası çekimi, b moleküllerin öz hacmini düzeltir.`,
      `Sıkıştırılabilirlik çarpanı Z = [[PV|nRT]]: çekim baskınsa Z < 1, itme (öz hacim) baskınsa Z > 1.`,
      `İdeallikten sapma yüksek basınç ve düşük sıcaklıkta artar; a değeri büyük gazlar (kolay sıvılaşan) daha çok sapar.`
    ] }
  ],
  formuller: [
    [`İdeal gaz`, `PV = nRT`],
    [`Gaz yoğunluğu`, `d = [[PM|RT]]`],
    [`Ortalama karekök hız`, `u_{rms} = √[[3RT|M]]`],
    [`Graham yasası`, `[[r_1|r_2]] = √[[M_2|M_1]]`],
    [`van der Waals`, `(P + [[an^2|V^2]])(V − nb) = nRT`]
  ],
  tuzaklar: [
    `Sıcaklık her zaman kelvin olmalı; u_{rms} hesabında M kg/mol cinsindendir.`,
    `Su üzerinde toplanan gazda buhar basıncını çıkarmazsan mol sayısı fazla çıkar.`,
    `Yoğuşan ürün (ör. 25 °C'de su) gaz basıncına katılmaz.`,
    `Efüzyon hızı ile süre ters orantılıdır: süreler oranı √M oranına eşittir.`
  ],
  kartlar: [
    [`Aynı sıcaklıktaki iki gazın hangi büyüklüğü kesin eşittir?`, `Ortalama kinetik enerjileri`],
    [`van der Waals a terimi neyi düzeltir?`, `Moleküller arası çekimi`],
    [`Z < 1 ne anlatır?`, `Çekim kuvvetleri baskın`],
    [`He ile {CH4}'ün efüzyon hızları oranı?`, `2 (He iki kat hızlı)`],
    [`Su üzerinde toplanan gazın kısmi basıncı?`, `P_{atm} − P_{su}`],
    [`Gerçek gaz davranışı hangi koşullarda ideale yaklaşır?`, `Düşük basınç, yüksek sıcaklık`]
  ],
  ornekler: [
    { m: `Sabit hacimli bir kapta 25 °C'de 0,40 atm {C3H8} ve 2,50 atm {O2} bulunuyor. Propan tamamen yakılıp kap yeniden 25 °C'ye soğutuluyor (su sıvıdır, buhar basıncını ihmal ediniz). Son basınç kaç atm'dir?`,
      a: [`{C3H8} + 5{O2} -> 3{CO2} + 4{H2O}(s).`, `0,40 atm propan 2,00 atm {O2} harcar; 0,50 atm {O2} artar.`, `Oluşan {CO2}: 3 × 0,40 = 1,20 atm. Su sıvı olduğundan basınca katılmaz.`, `P_{son} = 0,50 + 1,20 = 1,70 atm.`],
      c: `1,70 atm` },
    { m: `27 °C'de He atomlarının ortalama karekök hızı kaç m/s'dir? Aynı hıza {O2} molekülleri hangi sıcaklıkta ulaşır? (R = 8,314 J/(mol·K))`,
      a: [`u = √[[3 × 8,314 × 300|0,004]] = √(1,87 * 10^6) ≈ 1,37 * 10^3 m/s.`, `Aynı hız için [[T|M]] sabit: [[T|32]] = [[300|4]] → T = 2400 K.`],
      c: `≈ 1370 m/s; 2400 K` }
  ],
  sorular: [
    { id: `ol-gaz-01`, z: 2, m: `25 °C ve 745 mmHg basınçta su üzerinde 250 mL oksijen gazı toplanıyor. 25 °C'de suyun buhar basıncı 24 mmHg'dir.<br>Toplanan {O2} kaç moldür? (R = 0,0821 L * atm/(mol * K))`,
      s: [`9,37 * 10^{-3}`, `9,69 * 10^{-3}`, `1,00 * 10^{-2}`, `1,02 * 10^{-2}`, `1,13 * 10^{-2}`], d: 1,
      c: `P_{O2} = 745 − 24 = 721 mmHg = 0,949 atm. n = [[PV|RT]] = [[0,949 × 0,250|0,0821 × 298]] = 9,69 * 10^{-3} mol. (Buhar basıncı çıkarılmazsa 1,00 * 10^{-2} bulunur.)` },
    { id: `ol-gaz-02`, z: 2, m: `Sabit hacimli bir kapta 25 °C'de 0,60 atm {CH4} ve 1,50 atm {O2} bulunuyor. Metan tamamen yakılıp kap yeniden 25 °C'ye getiriliyor. Su sıvı hâldedir ve buhar basıncı ihmal edilmektedir.<br>Kaptaki son basınç kaç atm'dir?`,
      s: [`0,90`, `1,20`, `1,50`, `1,80`, `2,10`], d: 0,
      c: `{CH4} + 2{O2} -> {CO2} + 2{H2O}(s). 0,60 atm {CH4}, 1,20 atm {O2} harcar; 0,30 atm {O2} artar ve 0,60 atm {CO2} oluşur. P = 0,30 + 0,60 = 0,90 atm.` },
    { id: `ol-gaz-03`, z: 3, m: `1,00 mol {CO2} 0,500 L'lik bir kapta 300 K'de bulunuyor. {CO2} için van der Waals sabitleri a = 3,59 L^2 * atm/mol^2 ve b = 0,0427 L/mol'dür.<br>van der Waals denklemine göre gazın basıncı yaklaşık kaç atm'dir? (R = 0,0821 L * atm/(mol * K))`,
      s: [`14,4`, `39,5`, `49,3`, `53,9`, `63,6`], d: 1,
      c: `P = [[nRT|V − nb]] − [[an^2|V^2]] = [[24,63|0,4573]] − [[3,59|0,250]] = 53,9 − 14,4 = 39,5 atm. İdeal gaz 49,3 atm verirdi; çekim baskın olduğundan Z ≈ 0,80.` },
    { id: `ol-gaz-04`, z: 2, m: `Saf bir gazın 27 °C ve 0,820 atm'deki yoğunluğu 1,60 g/L'dir.<br>Bu gazın molar kütlesi kaç g/mol'dür? (R = 0,0821 L * atm/(mol * K))`,
      s: [`24`, `32`, `40`, `44`, `48`], d: 4,
      c: `M = [[dRT|P]] = [[1,60 × 0,0821 × 300|0,820]] = 48 g/mol (ör. {O3}).` },
    { id: `ol-gaz-05`, z: 2, m: `Sabit sıcaklıkta 2,0 L'lik kapta 4,0 atm {N2}, 3,0 L'lik kapta 1,0 atm {O2} bulunuyor. Kaplar arasındaki musluk açılıp gazların karışması sağlanıyor (bağlantı hacmi ihmal).<br>Karışımda {N2}'nin mol kesri yaklaşık kaçtır?`,
      s: [`0,27`, `0,50`, `0,60`, `0,73`, `0,80`], d: 3,
      c: `P_{N2} = [[4,0 × 2,0|5,0]] = 1,6 atm; P_{O2} = [[1,0 × 3,0|5,0]] = 0,6 atm. X_{N2} = [[1,6|2,2]] = 0,73.` },
    { id: `ol-gaz-06`, z: 2, m: `Aynı sıcaklıkta bulunan {H2} ve {O2} gazlarıyla ilgili,`, o: [`Moleküllerinin ortalama kinetik enerjileri eşittir.`, `{H2} moleküllerinin ortalama karekök hızı, {O2} moleküllerininkinin 4 katıdır.`, `Her iki gazın ideal davranıştan sapması yüksek basınç ve düşük sıcaklıkta artar.`], k: `yargılarından hangileri doğrudur?`,
      s: [`Yalnız I`, `I ve II`, `I ve III`, `II ve III`, `I, II ve III`], d: 4,
      c: `Ortalama kinetik enerji yalnız sıcaklığa bağlıdır (I). Hızlar oranı √[[32|2]] = 4 (II). Sapma yüksek basınç ve düşük sıcaklıkta artar (III). Üçü de doğrudur.` }
  ]
});

HZ.konuTanim({
  id: 'ol-atom', alan: 'yapi', ad: 'Atom yapısı, kuantum kimyası ve periyodik eğilimler',
  giris: `Işığın tanecik ve dalga davranışı, hidrojen spektrumu, kutu içinde parçacık, kuantum sayıları, elektron dizilimi, etkin çekirdek yükü ve periyodik eğilimler.`,
  ozet: [
    { b: `Işık ve madde`, m: [
      `E = hν = [[hc|λ]]; hc = 1240 eV·nm kısayolu hesabı hızlandırır.`,
      `Fotoelektrik olay: E_k = hν − Φ; eşik frekansının altında ışık şiddeti ne olursa olsun elektron kopmaz.`,
      `de Broglie: λ = [[h|mv]]; belirsizlik ilkesi: Δx · Δp ≥ [[h|4π]].`
    ] },
    { b: `Hidrojen benzeri atomlar ve modeller`, m: [
      `E_n = −13,6 eV · [[Z^2|n^2]] = −2,18 * 10^{-18} J · [[Z^2|n^2]]. İyonlaşma enerjisi n = 1 için 13,6Z^2 eV.`,
      `Rydberg: [[1|λ]] = R_H Z^2 ([[1|n_1^2]] − [[1|n_2^2]]), R_H = 1,097 * 10^7 m^{-1}. Lyman (n_1 = 1) morötesi, Balmer (n_1 = 2) görünür bölgede.`,
      `Bir boyutlu kutu: E_n = [[n^2h^2|8mL^2]]. Konjuge polienlerde zincir uzadıkça ΔE küçülür, soğurma kırmızıya kayar.`
    ] },
    { b: `Kuantum sayıları, dizilim, eğilimler`, m: [
      `n = 1, 2, …; l = 0…(n − 1); m_l = −l…+l; m_s = ±½. Bir kabukta n^2 orbital, 2n^2 elektron. Düğüm sayısı: toplam n − 1, açısal l, radyal n − l − 1.`,
      `Aufbau, Pauli ve Hund kuralları; Cr [Ar]3d^5 4s^1, Cu [Ar]3d^{10} 4s^1. Geçiş metali katyonu oluşurken elektronlar önce 4s'den ayrılır.`,
      `Periyotta soldan sağa Z_{etkin} artar: yarıçap küçülür, iyonlaşma enerjisi artar. 2A → 3A ve 5A → 6A'da birinci iyonlaşma enerjisi düşer (Be > B, N > O).`,
      `Ardışık iyonlaşma enerjilerinde büyük sıçrama, soy gaz düzenine ulaşıldığını gösterir; sıçramadan önceki elektron sayısı değerlik elektron sayısıdır.`
    ] }
  ],
  formuller: [
    [`Foton enerjisi`, `E = [[hc|λ]]  (hc = 1240 eV·nm)`],
    [`Hidrojen benzeri enerji`, `E_n = −13,6 [[Z^2|n^2]] eV`],
    [`Rydberg`, `[[1|λ]] = R_H Z^2 ([[1|n_1^2]] − [[1|n_2^2]])`],
    [`Kutu içinde parçacık`, `E_n = [[n^2h^2|8mL^2]]`],
    [`de Broglie`, `λ = [[h|mv]]`]
  ],
  tuzaklar: [
    `Belirli bir m_l değeri yalnız l ≥ |m_l| olan alt kabuklarda bulunur.`,
    `İyon yarıçapında anyon her zaman kendi atomundan, katyon küçüktür; izoelektronik dizide Z arttıkça yarıçap azalır.`,
    `Elektron ilgisinde Cl, F'den büyüktür (F'nin küçük hacminde elektron itmesi).`,
    `{Fe^3+} dizilimi [Ar]3d^5'tir, [Ar]3d^3 4s^2 değil.`
  ],
  kartlar: [
    [`n = 3 kabuğunda kaç orbital vardır?`, `9`],
    [`4p orbitalinin radyal düğüm sayısı?`, `2 (n − l − 1)`],
    [`Balmer serisi hangi düzeye iner?`, `n = 2`],
    [`{He^+} iyonunun iyonlaşma enerjisi?`, `54,4 eV (13,6 × 2^2)`],
    [`Birinci iyonlaşma enerjisi: N mi O mu büyük?`, `N (yarı dolu 2p)`],
    [`Cu'nun temel hâl dizilimi?`, `[Ar]3d^{10} 4s^1`]
  ],
  ornekler: [
    { m: `{Li^2+} iyonunda elektron n = 3'ten n = 1'e iniyor. Yayılan fotonun dalga boyunu bulunuz. (hc = 1240 eV·nm)`,
      a: [`Z = 3: ΔE = 13,6 × 9 × (1 − [[1|9]]) = 13,6 × 8 = 108,8 eV.`, `λ = [[1240|108,8]] = 11,4 nm (aşırı morötesi).`],
      c: `≈ 11,4 nm` },
    { m: `Bütadien (C=C–C=C) molekülündeki 4 π elektronunu 0,58 nm uzunluğunda bir boyutlu kutudaki elektronlar gibi düşününüz. En düşük enerjili π → π* geçişinin dalga boyunu tahmin ediniz. (h = 6,63 * 10^{-34} J·s; m_e = 9,11 * 10^{-31} kg; c = 3,00 * 10^8 m/s)`,
      a: [`4 elektron n = 1 ve n = 2 düzeylerini doldurur; geçiş n = 2 → n = 3.`, `ΔE = [[(3^2 − 2^2)h^2|8mL^2]] = [[5 × (6,63 * 10^{-34})^2|8 × 9,11 * 10^{-31} × (0,58 * 10^{-9})^2]] = 8,97 * 10^{-19} J.`, `λ = [[hc|ΔE]] = 2,22 * 10^{-7} m ≈ 222 nm (deneysel değer 217 nm).`],
      c: `≈ 222 nm` }
  ],
  sorular: [
    { id: `ol-atom-01`, z: 2, m: `Hidrojen atomunda elektron n = 4 düzeyinden n = 2 düzeyine iniyor.<br>Yayılan ışığın dalga boyu yaklaşık kaç nm'dir? (R_H = 1,097 * 10^7 m^{-1})`,
      s: [`122`, `365`, `434`, `486`, `656`], d: 3,
      c: `[[1|λ]] = 1,097 * 10^7 × ([[1|4]] − [[1|16]]) = 1,097 * 10^7 × 0,1875 = 2,06 * 10^6 m^{-1} → λ = 486 nm (camgöbeği Balmer çizgisi). 656 nm 3 → 2, 434 nm 5 → 2 geçişidir.` },
    { id: `ol-atom-02`, z: 2, m: `Bir atomun n = 4 kabuğunda m_l = −1 olan orbitallere en çok kaç elektron yerleşebilir?`,
      s: [`2`, `4`, `6`, `8`, `32`], d: 2,
      c: `m_l = −1 için l ≥ 1 olmalı: l = 1, 2, 3 (4p, 4d, 4f). Her birinde m_l = −1 olan bir orbital vardır → 3 orbital × 2 = 6 elektron.` },
    { id: `ol-atom-03`, z: 3, m: `Uzunluğu 0,70 nm olan bir boyutlu bir kutudaki elektron n = 1'den n = 2'ye uyarılıyor.<br>Bu geçiş için gereken fotonun dalga boyu yaklaşık kaç nm'dir? (h = 6,63 * 10^{-34} J * s; m_e = 9,11 * 10^{-31} kg; c = 3,00 * 10^8 m/s)`,
      s: [`180`, `539`, `808`, `1080`, `1617`], d: 1,
      c: `ΔE = [[(2^2 − 1^2)h^2|8mL^2]] = [[3 × (6,63 * 10^{-34})^2|8 × 9,11 * 10^{-31} × (0,70 * 10^{-9})^2]] = 3,69 * 10^{-19} J. λ = [[hc|ΔE]] = [[1,989 * 10^{-25}|3,69 * 10^{-19}]] = 5,39 * 10^{-7} m = 539 nm. (Yalnız E_1 alınırsa 1617 nm bulunur.)` },
    { id: `ol-atom-04`, z: 2, m: `X elementinin ardışık iyonlaşma enerjileri (kJ/mol) sırasıyla 738, 1451, 7733 ve 10543'tür.<br>X'in klorla oluşturduğu kararlı bileşiğin formülü aşağıdakilerden hangisidir?`,
      s: [`{X2Cl}`, `XCl`, `{XCl2}`, `{XCl3}`, `{XCl4}`], d: 2,
      c: `İkinci ve üçüncü iyonlaşma enerjileri arasında büyük sıçrama vardır (1451 → 7733): X'in iki değerlik elektronu vardır (Mg). Bileşik {XCl2}'dir.` },
    { id: `ol-atom-05`, z: 2, m: `İş fonksiyonu 2,30 eV olan sodyum yüzeyine dalga boyu 300 nm olan ışık düşürülüyor.<br>Yüzeyden kopan elektronların en büyük kinetik enerjisi kaç eV'dir? (hc = 1240 eV * nm)`,
      s: [`1,83`, `2,07`, `2,30`, `4,13`, `6,43`], d: 0,
      c: `Foton enerjisi [[1240|300]] = 4,13 eV. E_k = 4,13 − 2,30 = 1,83 eV.` },
    { id: `ol-atom-06`, z: 2, m: `Periyodik özelliklerle ilgili,`, o: [`Birinci iyonlaşma enerjisi oksijende azottan büyüktür.`, `Atom yarıçapları arasında Na > Mg > Al ilişkisi vardır.`, `Klorun elektron ilgisi (açığa çıkan enerjinin büyüklüğü) florunkinden büyüktür.`], k: `yargılarından hangileri doğrudur?`,
      s: [`Yalnız I`, `Yalnız II`, `Yalnız III`, `I ve II`, `II ve III`], d: 4,
      c: `Azotun yarı dolu 2p alt kabuğu kararlıdır: N (1402) > O (1314 kJ/mol), I yanlış. Periyotta yarıçap azalır (II doğru). F'nin küçük 2p kabuğundaki itme yüzünden Cl'nin elektron ilgisi daha büyüktür (III doğru).` }
  ]
});

HZ.konuTanim({
  id: 'ol-bag', alan: 'yapi', ad: 'Kimyasal bağ, Lewis yapıları ve VSEPR',
  giris: `Formal yük, rezonans ve bağ derecesi, genişletilmiş oktet, VSEPR geometrileri, hibritleşme ve molekül polaritesi.`,
  ozet: [
    { b: `Lewis yapıları`, m: [
      `Formal yük = değerlik e − ortaklanmamış e − bağ sayısı. En iyi yapı formal yükleri en küçük olan, negatif yükü elektronegatif atomda taşıyandır.`,
      `3. periyot ve sonrasındaki merkez atomlar oktetini genişletebilir ({PCl5}, {SF6}, {XeF4}); B ve Be'de eksik oktet görülür ({BF3}, {BeCl2}).`,
      `Rezonans: gerçek yapı melezdir; bağ derecesi ortalamadır. {NO3^-} ve {CO3^2-} için [[4|3]], {HCOO^-} için 1,5.`
    ] },
    { b: `VSEPR`, m: [
      `Elektron grubu sayısı (bağlı atom + ortaklanmamış çift) geometriyi belirler: 2 doğrusal, 3 üçgen düzlem, 4 düzgün dörtyüzlü, 5 üçgen çift piramit, 6 düzgün sekizyüzlü.`,
      `İtme sırası: ortaklanmamış–ortaklanmamış > ortaklanmamış–bağ > bağ–bağ. Açılar daralır: {CH4} 109,5°, {NH3} 107°, {H2O} 104,5°.`,
      `Üçgen çift piramitte ortaklanmamış çiftler ekvatoryal konuma yerleşir: {SF4} tahterevalli, {ClF3} T, {XeF2} doğrusal. Sekizyüzlüde iki çift karşılıklı: {XeF4} düzlem kare.`,
      `Ağır hidrürlerde ({H2S}, {PH3}) bağ açısı 90°'ye yaklaşır; hibritleşme zayıftır.`
    ] },
    { b: `Hibritleşme ve polarite`, m: [
      `Elektron grubu sayısı 2, 3, 4, 5, 6 → sp, sp^2, sp^3, sp^3d, sp^3d^2.`,
      `Bağ dipolleri vektörel olarak toplanır; simetrik yapılar ({CO2}, {BF3}, {XeF4}, {SF6}) apolardır.`,
      `Bağ derecesi arttıkça bağ kısalır ve güçlenir: C–C 154 pm, C=C 134 pm, C≡C 120 pm.`
    ] }
  ],
  formuller: [
    [`Formal yük`, `FY = V − N_{ortak.} − B`],
    [`Elektron grubu sayısı`, `EG = bağlı atom + ortaklanmamış çift`],
    [`Rezonansta bağ derecesi`, `BD = [[toplam bağ sayısı|bağ konumu sayısı]]`],
    [`Hibritleşme`, `EG 2 → sp, 3 → sp^2, 4 → sp^3, 5 → sp^3d, 6 → sp^3d^2`]
  ],
  tuzaklar: [
    `Geometri sorulduğunda ortaklanmamış çiftler sayılmaz, yalnız atomların konumu söylenir ({NH3} üçgen piramit, elektron düzeni dörtyüzlü).`,
    `Polar bağları olan molekül apolar olabilir; simetriye bak.`,
    `{NO3^-}'te azotun formal yükü +1'dir; rezonans formal yükü ortadan kaldırmaz.`,
    `{BF3} + {F^-} -> {BF4^-} tepkimesinde B'nin hibritleşmesi sp^2'den sp^3'e geçer.`
  ],
  kartlar: [
    [`{SF4}'ün geometrisi?`, `Tahterevalli (sp^3d, 1 ortaklanmamış çift ekvatoryal)`],
    [`{XeF4}'ün geometrisi?`, `Düzlem kare`],
    [`{CO3^2-}'te C–O bağ derecesi?`, `[[4|3]] ≈ 1,33`],
    [`{ClF3}'ün geometrisi?`, `T şekli`],
    [`{PCl5}'te P'nin hibritleşmesi?`, `sp^3d`],
    [`{H3O^+}'da oksijenin formal yükü?`, `+1`]
  ],
  ornekler: [
    { m: `Tiyosiyanat iyonu ({SCN^-}) için üç rezonans yapısını yazınız ve en önemli yapıyı formal yüklerle belirleyiniz.`,
      a: [`Toplam değerlik elektronu 6 + 4 + 5 + 1 = 16.`, `[S=C=N]^−: S 0, C 0, N −1.`, `[S≡C–N]^−: S +1, C 0, N −2. [S–C≡N]^−: S −1, C 0, N 0.`, `Formal yükleri küçük iki yapı (S=C=N ve S–C≡N) baskındır; negatif yükün daha elektronegatif N üzerinde olduğu S=C=N biraz daha önemlidir.`],
      c: `S=C=N^− (N −1) ve ^−S–C≡N baskın` },
    { m: `{ICl4^-}, {IF5} ve {I3^-} türlerinde merkez iyot atomunun elektron grubu sayısını, hibritleşmesini ve molekül geometrisini belirleyiniz.`,
      a: [`{ICl4^-}: 4 bağ + 2 çift = 6 → sp^3d^2, düzlem kare.`, `{IF5}: 5 bağ + 1 çift = 6 → sp^3d^2, kare piramit.`, `{I3^-}: 2 bağ + 3 çift = 5 → sp^3d, doğrusal (üç çift ekvatoryal).`],
      c: `Düzlem kare; kare piramit; doğrusal` }
  ],
  sorular: [
    { id: `ol-bag-01`, z: 2, m: `Aşağıdaki türlerden hangisinin molekül geometrisi tahterevallidir?`,
      s: [`{XeF4}`, `{SF4}`, `{ClF3}`, `{PCl5}`, `{ICl2^-}`], d: 1,
      c: `{SF4}: 4 bağ + 1 ortaklanmamış çift (sp^3d); çift ekvatoryal konumda → tahterevalli. {XeF4} düzlem kare, {ClF3} T, {PCl5} üçgen çift piramit, {ICl2^-} doğrusaldır.` },
    { id: `ol-bag-02`, z: 2, m: `{CH4}, {NH3}, {H2O} ve {H2S} moleküllerindeki H–X–H bağ açılarının büyükten küçüğe sıralanışı aşağıdakilerden hangisidir?`,
      s: [`{H2S} > {H2O} > {NH3} > {CH4}`, `{CH4} > {H2O} > {NH3} > {H2S}`, `{NH3} > {CH4} > {H2O} > {H2S}`, `{CH4} > {NH3} > {H2O} > {H2S}`, `{CH4} > {NH3} > {H2S} > {H2O}`], d: 3,
      c: `Ortaklanmamış çift sayısı arttıkça açı daralır: {CH4} 109,5°, {NH3} 107°, {H2O} 104,5°. {H2S}'de S'nin büyük, az hibritleşmiş orbitalleri açıyı yaklaşık 92°'ye indirir.` },
    { id: `ol-bag-03`, z: 2, m: `Formal yükleri en küçük olan Lewis yapıları düşünüldüğünde, aşağıdaki türlerin hangisinde merkez atomun formal yükü sıfırdan farklıdır?`,
      s: [`{H3O^+}`, `{CH4}`, `{CO2}`, `{BF3}`, `{CO3^2-}`], d: 0,
      c: `{H3O^+}'da O: 6 − 2 − 3 = +1. {CH4}, {CO2}, {BF3} ve {CO3^2-}'te merkez atomun formal yükü 0'dır (karbonatta yük oksijenler üzerindedir).` },
    { id: `ol-bag-04`, z: 2, m: `Aşağıdaki tepkimelerin hangisinde merkez atomun hibritleşme türü değişir?`,
      s: [`{NH3} + {H^+} -> {NH4^+}`, `{H2O} + {H^+} -> {H3O^+}`, `{BF3} + {F^-} -> {BF4^-}`, `{CH4} + {Cl2} -> {CH3Cl} + HCl`, `{SO4^2-} + {H^+} -> {HSO4^-}`], d: 2,
      c: `{BF3}'te B üç elektron grubuyla sp^2'dir; {F^-} ile dördüncü bağı yapınca {BF4^-}'te sp^3 olur. Diğerlerinde merkez atom tepkimeden önce de sonra da sp^3'tür.` },
    { id: `ol-bag-05`, z: 2, m: `Karbonat iyonundaki ({CO3^2-}) bir C–O bağının bağ derecesi kaçtır?`,
      s: [`1`, `1,33`, `1,5`, `1,67`, `2`], d: 1,
      c: `Üç rezonans yapısında bir çift, iki tek bağ vardır: 4 bağ, 3 konuma dağılır → [[4|3]] ≈ 1,33.` },
    { id: `ol-bag-06`, z: 2, m: `Molekül polaritesiyle ilgili,`, o: [`{XeF4} apolardır.`, `{SF4} polardır.`, `Flor atomlarının eksenel konumlarda bulunduğu {PCl3F2} molekülü apolardır.`], k: `yargılarından hangileri doğrudur?`,
      s: [`Yalnız I`, `Yalnız II`, `I ve II`, `II ve III`, `I, II ve III`], d: 4,
      c: `{XeF4} düzlem karedir, dipoller birbirini götürür. {SF4} tahterevallidir, polardır. {PCl3F2}'de üç Cl ekvatoryal düzlemde, iki F eksende karşılıklıdır; dipoller sıfırlanır. Üçü de doğrudur.` }
  ]
});

HZ.konuTanim({
  id: 'ol-mo', alan: 'yapi', ad: 'Molekül orbital kuramı',
  giris: `Bağ ve karşı bağ orbitalleri, ikinci periyot diyatomik molekülleri, bağ derecesi, manyetik özellikler ve izoelektronik türler.`,
  ozet: [
    { b: `Temel fikir`, m: [
      `Atom orbitallerinin doğrusal birleşimi (LCAO): iki atom orbitalinden bir bağ (enerjisi düşük) ve bir karşı bağ (enerjisi yüksek) molekül orbitali oluşur.`,
      `Bağ derecesi = [[bağ e − karşı bağ e|2]]. Bağ derecesi sıfırsa molekül kararlı değildir ({He2}).`,
      `Eşleşmemiş elektron varsa tür paramanyetiktir; hepsi eşleşmişse diyamanyetik.`
    ] },
    { b: `İkinci periyot diyatomikleri`, m: [
      `{B2}, {C2}, {N2}: s–p karışması yüzünden π2p orbitalleri σ2p'den düşüktür. {O2} ve {F2}: σ2p < π2p.`,
      `{B2} (π2p^2, iki eşleşmemiş) ve {O2} (π*2p^2) paramanyetiktir; {C2}, {N2}, {F2} diyamanyetiktir.`,
      `{O2^+} (2,5) > {O2} (2) > {O2^-} (1,5) > {O2^2-} (1): bağ derecesi azaldıkça bağ uzar ve zayıflar.`,
      `{N2}'nin HOMO'su σ2p'dir; elektron koparılınca bağ derecesi 3'ten 2,5'e düşer.`
    ] },
    { b: `Heteronükleer türler`, m: [
      `Elektronegatif atomun orbitalleri daha düşüktür; bağ orbitali ona, karşı bağ orbitali diğer atoma daha çok benzer.`,
      `CO, {N2}, {CN^-}, {NO^+} ve {C2^2-} 14 elektronlu izoelektronik türlerdir; bağ dereceleri 3'tür.`,
      `NO (11 değerlik e) bağ derecesi 2,5, paramanyetik; {NO^+} 3, {NO^-} 2.`
    ] }
  ],
  formuller: [
    [`Bağ derecesi`, `BD = [[n_{bağ} − n_{karşı bağ}|2]]`],
    [`B, C, N sırası`, `σ2s < σ*2s < π2p < σ2p < π*2p < σ*2p`],
    [`O, F sırası`, `σ2s < σ*2s < σ2p < π2p < π*2p < σ*2p`]
  ],
  tuzaklar: [
    `{O2}'nin paramanyetikliği Lewis yapısıyla açıklanamaz; MO kuramının başarısıdır.`,
    `Elektron eklemek her zaman bağı zayıflatmaz: karşı bağ orbitaline giriyorsa zayıflatır, bağ orbitaline giriyorsa güçlendirir ({C2} → {C2^-} güçlenir).`,
    `İzoelektronik türlerin bağ dereceleri eşit olsa da bağ uzunlukları ve enerjileri aynı değildir.`
  ],
  kartlar: [
    [`{O2}'nin bağ derecesi ve manyetizması?`, `2; paramanyetik`],
    [`{B2} neden paramanyetiktir?`, `İki π2p orbitalinde birer eşleşmemiş elektron`],
    [`{He2^+}'nın bağ derecesi?`, `0,5`],
    [`CO ile izoelektronik bir iyon?`, `{CN^-} ya da {NO^+}`],
    [`{N2^+}'nın bağ derecesi?`, `2,5`],
    [`Bağ derecesi ile bağ uzunluğu ilişkisi?`, `Ters: derece arttıkça bağ kısalır`]
  ],
  ornekler: [
    { m: `{C2}, {C2^-} ve {C2^2-} türlerinin bağ derecelerini ve manyetik özelliklerini karşılaştırınız.`,
      a: [`{C2}: 8 değerlik e → (σ2s)^2(σ*2s)^2(π2p)^4 → BD = [[6 − 2|2]] = 2, diyamanyetik.`, `{C2^-}: eklenen elektron σ2p bağ orbitaline girer → BD 2,5, bir eşleşmemiş e, paramanyetik.`, `{C2^2-}: σ2p dolar → BD 3, diyamanyetik (asetilür iyonu, {N2} ile izoelektronik).`],
      c: `2 (dia) < 2,5 (para) < 3 (dia)` },
    { m: `{O2}'nin bağ uzunluğu 121 pm'dir. {O2^+} ve {O2^-} için bağ uzunluklarını nitel olarak tahmin ediniz ve gerekçelendiriniz.`,
      a: [`{O2}'nin HOMO'su π*2p karşı bağ orbitalidir.`, `{O2^+}: π*'tan elektron çıkar, BD 2,5 → bağ kısalır (≈ 112 pm).`, `{O2^-}: π*'a elektron girer, BD 1,5 → bağ uzar (≈ 135 pm).`],
      c: `{O2^+} < {O2} < {O2^-}` }
  ],
  sorular: [
    { id: `ol-mo-01`, z: 2, m: `Aşağıdaki türlerin hangisinde oksijen–oksijen bağı en kısadır?`,
      s: [`{O2^+}`, `{O2}`, `{O2^-}`, `{O2^2-}`, `Hepsinde eşittir`], d: 0,
      c: `Bağ dereceleri: {O2^+} 2,5; {O2} 2; {O2^-} 1,5; {O2^2-} 1. En yüksek bağ derecesi en kısa bağı verir.` },
    { id: `ol-mo-02`, z: 2, m: `Molekül orbital kuramına göre aşağıdaki türlerden hangisi paramanyetiktir?`,
      s: [`{N2}`, `{C2}`, `{B2}`, `{F2}`, `{CN^-}`], d: 2,
      c: `{B2}'de 6 değerlik elektronunun son ikisi eşit enerjili iki π2p orbitaline Hund kuralıyla birer birer yerleşir → paramanyetik. Diğerlerinde bütün elektronlar eşleşmiştir.` },
    { id: `ol-mo-03`, z: 3, m: `NO, {NO^+} ve {NO^-} türlerinin bağ enerjilerinin büyükten küçüğe sıralanışı aşağıdakilerden hangisidir?`,
      s: [`{NO^-} > NO > {NO^+}`, `NO > {NO^+} > {NO^-}`, `{NO^-} > {NO^+} > NO`, `NO > {NO^-} > {NO^+}`, `{NO^+} > NO > {NO^-}`], d: 4,
      c: `NO'da 11 değerlik elektronu vardır, sonuncusu π* orbitalindedir: BD 2,5. {NO^+} (10 e) BD 3, {NO^-} (12 e) BD 2. Bağ enerjisi bağ derecesiyle artar.` },
    { id: `ol-mo-04`, z: 2, m: `{N2} molekülünden bir elektron koparılarak {N2^+} iyonu oluşturuluyor.<br>Oluşan iyonun bağ derecesi kaçtır?`,
      s: [`1`, `1,5`, `2`, `2,5`, `3`], d: 3,
      c: `{N2}'nin HOMO'su σ2p bağ orbitalidir. Buradan elektron çıkınca bağ elektronu 8'den 7'ye iner: BD = [[7 − 2|2]] = 2,5.` },
    { id: `ol-mo-05`, z: 2, m: `Aşağıdaki türlerden hangisi CO ile izoelektronik değildir?`,
      s: [`{N2}`, `{O2}`, `{CN^-}`, `{NO^+}`, `{C2^2-}`], d: 1,
      c: `CO'da 14 elektron vardır. {N2}, {CN^-}, {NO^+} ve {C2^2-} de 14 elektronludur; {O2}'de 16 elektron bulunur.` },
    { id: `ol-mo-06`, z: 2, m: `Molekül orbital kuramına göre,`, o: [`{He2} molekülünün bağ derecesi sıfırdır.`, `{H2^+} iyonunun bağ derecesi 0,5'tir.`, `{O2} molekülünün bir elektron alması O–O bağını kısaltır.`], k: `yargılarından hangileri doğrudur?`,
      s: [`Yalnız I`, `Yalnız III`, `I ve II`, `I ve III`, `II ve III`], d: 2,
      c: `{He2}: (σ1s)^2(σ*1s)^2 → BD 0 (I doğru). {H2^+}: tek bağ elektronu → BD 0,5 (II doğru). {O2^-}'de eklenen elektron π* orbitaline girer, BD 1,5'e düşer ve bağ uzar (III yanlış).` }
  ]
});

HZ.konuTanim({
  id: 'ol-kati', alan: 'yapi', ad: 'Katılar, kristal yapılar ve örgü enerjisi',
  giris: `Birim hücreler, doluluk oranı ve yoğunluk, iyonik kristal yapılar, yarıçap oranı kuralı, Born–Haber döngüsü ve katı türleri.`,
  ozet: [
    { b: `Kübik birim hücreler`, m: [
      `Köşe [[1|8]], kenar [[1|4]], yüz [[1|2]], hücre içi 1 sayılır.`,
      `Basit kübik: 1 atom, KS 6, a = 2r, doluluk %52. Hacim merkezli (HMK): 2 atom, KS 8, √3a = 4r, %68. Yüzey merkezli (YMK): 4 atom, KS 12, √2a = 4r, %74.`,
      `Yoğunluk: d = [[Z · M|N_A · a^3]] (a cm cinsinden; 1 pm = 10^{-10} cm).`,
      `Hekzagonal sıkı istif ile YMK aynı doluluğa (%74) ve KS 12'ye sahiptir; istif sırası ABAB ile ABCABC farklıdır.`
    ] },
    { b: `İyonik kristaller`, m: [
      `{NaCl}: YMK anyon örgüsü, katyonlar sekizyüzlü boşluklarda; KS 6:6, birim hücrede 4 formül birimi.`,
      `{CsCl}: KS 8:8, 1 formül birimi (HMK değil, iki iç içe basit kübik). ZnS (çinko sülfür): KS 4:4. {CaF2} (fluorit): Ca 8, F 4; 4 formül birimi.`,
      `Yarıçap oranı r_+/r_-: 0,225–0,414 → KS 4; 0,414–0,732 → KS 6; > 0,732 → KS 8.`,
      `Örgü enerjisi yük çarpımıyla artar, iyonlar arası uzaklıkla azalır: MgO >> NaF > NaCl > KBr.`
    ] },
    { b: `Born–Haber ve katı türleri`, m: [
      `ΔH°_f = ΔH_{süb} + İE + [[1|2]]BE + EA + ΔH_{örgü}; örgü enerjisi doğrudan ölçülemez, döngüden hesaplanır.`,
      `Katı türleri: iyonik (sert, kırılgan, eriyikte iletken), kovalent ağ (elmas, {SiO2}; çok yüksek erime noktası), metalik (iletken, dövülebilir), moleküler (düşük erime noktası).`,
      `Kristal kusurları: Schottky (katyon–anyon boşluk çifti, yoğunluk azalır), Frenkel (iyon ara konuma göçer, yoğunluk değişmez).`
    ] }
  ],
  formuller: [
    [`Kristal yoğunluğu`, `d = [[Z · M|N_A · a^3]]`],
    [`HMK`, `√3 a = 4r`],
    [`YMK`, `√2 a = 4r`],
    [`Born–Haber`, `ΔH°_f = ΔH_{süb} + İE + ½BE + EA + ΔH_{örgü}`]
  ],
  tuzaklar: [
    `Birim hücre kenarını pm'den cm'ye çevirirken 10^{-10} kullan; küpünü alınca 10^{-30} olur.`,
    `{CsCl} yapısı HMK değildir: köşeler ve merkez farklı iyonlarla doludur.`,
    `Born–Haber'de klor için bağ enerjisinin yarısı alınır; elektron ilgisi ekzotermiktir (negatif).`,
    `Elmasın erime noktasını moleküler katılarla karıştırma: kovalent ağ katısıdır.`
  ],
  kartlar: [
    [`YMK birim hücrede kaç atom var?`, `4`],
    [`HMK'de atom yarıçapı ile kenar ilişkisi?`, `√3 a = 4r`],
    [`{NaCl} birim hücresinde kaç formül birimi var?`, `4`],
    [`r_+/r_- = 0,60 ise beklenen koordinasyon sayısı?`, `6`],
    [`YMK doluluk oranı?`, `%74`],
    [`Schottky kusuru yoğunluğu nasıl etkiler?`, `Azaltır (iyon çifti eksik)`]
  ],
  ornekler: [
    { m: `{NaCl}'nin birim hücre kenarı 564 pm'dir. Kristalin yoğunluğunu hesaplayınız. ({NaCl}: 58,44 g/mol; N_A = 6,022 * 10^{23})`,
      a: [`Z = 4 formül birimi.`, `a^3 = (5,64 * 10^{-8} cm)^3 = 1,794 * 10^{-22} cm^3.`, `d = [[4 × 58,44|6,022 * 10^{23} × 1,794 * 10^{-22}]] = [[233,8|108,0]] = 2,16 g/cm^3.`],
      c: `2,16 g/cm^3` },
    { m: `Perovskit yapısında Ca köşelerde, Ti hücre merkezinde, O yüz merkezlerindedir. Formülü ve Ti'nin oksijenle koordinasyon sayısını bulunuz.`,
      a: [`Ca: 8 × [[1|8]] = 1; Ti: 1; O: 6 × [[1|2]] = 3 → {CaTiO3}.`, `Merkezdeki Ti, altı yüz merkezindeki oksijenle çevrilidir → KS 6 (sekizyüzlü).`],
      c: `{CaTiO3}; KS 6` }
  ],
  sorular: [
    { id: `ol-kati-01`, z: 2, m: `Demir oda sıcaklığında hacim merkezli kübik (HMK) yapıda kristallenir; birim hücre kenarı 287 pm'dir.<br>Demirin yoğunluğu yaklaşık kaç g/cm^3'tür? (Fe: 55,85 g/mol; N_A = 6,022 * 10^{23})`,
      s: [`1,96`, `3,92`, `5,89`, `7,85`, `15,7`], d: 3,
      c: `a^3 = (2,87 * 10^{-8})^3 = 2,364 * 10^{-23} cm^3. d = [[2 × 55,85|6,022 * 10^{23} × 2,364 * 10^{-23}]] = [[111,7|14,24]] = 7,85 g/cm^3. (Z = 1 alınırsa 3,92, Z = 4 alınırsa 15,7 bulunur.)` },
    { id: `ol-kati-02`, z: 2, m: `Altın yüzey merkezli kübik (YMK) yapıdadır ve yoğunluğu 19,3 g/cm^3'tür.<br>Altın atomunun yarıçapı yaklaşık kaç pm'dir? (Au: 197 g/mol; N_A = 6,022 * 10^{23}; ∛67,8 = 4,08)`,
      s: [`144`, `177`, `204`, `288`, `408`], d: 0,
      c: `a^3 = [[4 × 197|19,3 × 6,022 * 10^{23}]] = 6,78 * 10^{-23} cm^3 = 67,8 * 10^{-24} cm^3 → a = 4,08 * 10^{-8} cm = 408 pm. YMK'de √2a = 4r → r = [[1,414 × 408|4]] = 144 pm.` },
    { id: `ol-kati-03`, z: 2, m: `Bir MX iyonik bileşiğinde katyon yarıçapının anyon yarıçapına oranı 0,55'tir.<br>Yarıçap oranı kuralına göre katyonun koordinasyon sayısı kaç olmalıdır?`,
      s: [`3`, `4`, `6`, `8`, `12`], d: 2,
      c: `0,414 < 0,55 < 0,732 aralığı sekizyüzlü boşluğa karşılık gelir: KS 6 ({NaCl} tipi).` },
    { id: `ol-kati-04`, z: 3, m: `Aşağıdaki veriler kullanıldığında {NaCl}'nin örgü entalpisi (gaz iyonlardan katının oluşumu) kaç kJ/mol bulunur?<br>ΔH°_f(NaCl) = −411; Na(k) → Na(g) +107; Na(g) → {Na^+}(g) +496; {Cl2}(g) bağ enerjisi +244; Cl(g) + {e^-} → {Cl^-}(g) −349 (hepsi kJ/mol)`,
      s: [`−909`, `−787`, `−411`, `−35`, `+787`], d: 1,
      c: `−411 = 107 + 496 + [[244|2]] + (−349) + ΔH_{örgü} → ΔH_{örgü} = −411 − 376 = −787 kJ/mol. (Bağ enerjisinin tamamı alınırsa −909 bulunur.)` },
    { id: `ol-kati-05`, z: 2, m: `Kübik bir birim hücrede A atomları bütün köşelerde, B atomları bütün yüz merkezlerinde, C atomu hücrenin merkezinde bulunuyor.<br>Bileşiğin en basit formülü aşağıdakilerden hangisidir?`,
      s: [`{A8B6C}`, `{AB6C}`, `{A2B3C}`, `ABC`, `{AB3C}`], d: 4,
      c: `A: 8 × [[1|8]] = 1; B: 6 × [[1|2]] = 3; C: 1 → {AB3C} (perovskit, {CaTiO3} tipi; A = Ca, B = O, C = Ti).` },
    { id: `ol-kati-06`, z: 2, m: `Katılarla ilgili,`, o: [`Yüzey merkezli kübik ve hekzagonal sıkı istif yapılarının doluluk oranları aynıdır.`, `{NaCl} birim hücresinde 4 formül birimi bulunur.`, `Elmas, moleküllerden oluşan bir katıdır.`], k: `yargılarından hangileri doğrudur?`,
      s: [`Yalnız I`, `Yalnız II`, `I ve II`, `I ve III`, `II ve III`], d: 2,
      c: `İki sıkı istifin doluluğu %74'tür (I). {NaCl}'de 4 {Na^+} ve 4 {Cl^-} vardır (II). Elmas kovalent ağ katısıdır, molekül içermez (III yanlış).` }
  ]
});
