/* Üniversite Kimyası · yeni konular: enstrümantal, organik II, fizikokimya II, biyokimya */
HZ.konuTanim({
  id: 'u-kromatografi', alan: 'enstrumantal', ad: 'Kromatografi: GC ve HPLC',
  giris: `Dağılma ve alıkonma, alıkonma faktörü, seçicilik, ayrıştırma, teorik tabaka, van Deemter denklemi, GC ve HPLC'nin bileşenleri.`,
  ozet: [
    { b: `Temel büyüklükler`, m: [
      `Alıkonma faktörü k = [[t_R − t_M|t_M]]; t_M tutulmayan maddenin çıkış süresidir.`,
      `Seçicilik α = [[k_2|k_1]] (k_2 > k_1). Ayrıştırma R_s = [[2(t_{R2} − t_{R1})|w_1 + w_2]]; R_s ≥ 1,5 taban çizgisine kadar ayrım demektir.`,
      `Teorik tabaka sayısı N = 16([[t_R|w]])^2 = 5,54([[t_R|w_{1/2}]])^2; tabaka yüksekliği H = [[L|N]]. H küçüldükçe kolon verimi artar.`,
      `van Deemter: H = A + [[B|u]] + Cu (A girdap difüzyonu, B boyuna difüzyon, C kütle aktarımı). En uygun akış hızı u_{opt} = √[[B|C]].`
    ] },
    { b: `GC ve HPLC`, m: [
      `GC: taşıyıcı gaz (He, {N2}, {H2}), kapiler kolon, sıcaklık programlama. Dedektörler: FID (organik bileşiklere duyarlı, suya duyarsız), TCD (evrensel), ECD (halojenli bileşikler), MS.`,
      `HPLC: ters fazda (C18) durgun faz apolar, hareketli faz polar (su–metanol/asetonitril); polar madde önce çıkar. Gradiyent elüsyon, GC'deki sıcaklık programlamanın karşılığıdır.`,
      `İyon değiştirme iyonları yüklerine, boyut dışlama molekülleri büyüklüklerine göre ayırır (büyük molekül önce çıkar).`,
      `Nicel analiz pik alanıyla yapılır; iç standart enjeksiyon hacmi değişkenliğini düzeltir.`
    ] }
  ],
  formuller: [
    [`Alıkonma faktörü`, `k = [[t_R − t_M|t_M]]`],
    [`Seçicilik`, `α = [[k_2|k_1]]`],
    [`Ayrıştırma`, `R_s = [[2Δt_R|w_1 + w_2]]`],
    [`Tabaka sayısı`, `N = 16([[t_R|w]])^2`],
    [`van Deemter`, `H = A + [[B|u]] + Cu;  u_{opt} = √[[B|C]]`]
  ],
  tuzaklar: [
    `N formülünde taban genişliği (w) ile yarı yükseklikteki genişlik (w_{1/2}) farklı katsayılarla kullanılır (16 ve 5,54).`,
    `Ters faz HPLC'de iyonlaşmış asit (yüksek pH'de karboksilat) çok polardır ve hızla çıkar.`,
    `Boyut dışlamada sıra tersine döner: büyük moleküller gözeneklere giremez, önce çıkar.`
  ],
  kartlar: [
    [`R_s kaç olunca tam ayrım sayılır?`, `≥ 1,5`],
    [`Ters faz HPLC'de durgun faz?`, `Apolar (C18)`],
    [`FID neye duyarsızdır?`, `Su ve kalıcı gazlara`],
    [`Kolon verimi H ile nasıl ilişkili?`, `H küçüldükçe verim artar`],
    [`GC'de sıcaklık programlamanın HPLC karşılığı?`, `Gradiyent elüsyon`],
    [`van Deemter'de en uygun akış hızı?`, `u_{opt} = √[[B|C]]`]
  ],
  ornekler: [
    { m: `Bir kolonda t_M = 1,20 dk; A ve B maddelerinin alıkonma süreleri 6,40 ve 7,10 dk, taban genişlikleri 0,42 ve 0,46 dk'dır. k_A, k_B, α ve R_s'yi bulunuz.`,
      a: [`k_A = [[6,40 − 1,20|1,20]] = 4,33; k_B = [[5,90|1,20]] = 4,92.`, `α = [[4,92|4,33]] = 1,13.`, `R_s = [[2(0,70)|0,88]] = 1,59 → taban çizgisine kadar ayrım.`],
      c: `k = 4,33 ve 4,92; α = 1,13; R_s = 1,59` }
  ],
  sorular: [
    { id: `u-krom-01`, z: 2, m: `İki maddenin alıkonma süreleri 4,20 ve 4,80 dk, pik taban genişlikleri 0,30 ve 0,34 dk'dır.<br>Ayrıştırma (R_s) yaklaşık kaçtır?`,
      s: [`0,94`, `1,25`, `1,50`, `1,88`, `3,75`], d: 3,
      c: `R_s = [[2(4,80 − 4,20)|0,30 + 0,34]] = [[1,20|0,64]] = 1,88. (2 çarpanı unutulursa 0,94 bulunur.)` },
    { id: `u-krom-02`, z: 2, m: `Bir maddenin alıkonma süresi 5,00 dk, pikinin taban genişliği 0,40 dk'dır.<br>Kolonun bu madde için teorik tabaka sayısı kaçtır?`,
      s: [`2500`, `3600`, `4900`, `6400`, `10 000`], d: 0,
      c: `N = 16([[5,00|0,40]])^2 = 16 × 156,25 = 2500.` },
    { id: `u-krom-03`, z: 2, m: `Tutulmayan bir madde kolondan 1,00 dk'da çıkıyor; X ve Y maddelerinin alıkonma süreleri 3,00 ve 3,50 dk'dır.<br>Y'nin X'e göre seçiciliği (α) kaçtır?`,
      s: [`1,17`, `1,25`, `1,50`, `2,00`, `2,50`], d: 1,
      c: `k_X = [[3,00 − 1,00|1,00]] = 2,00; k_Y = 2,50; α = [[2,50|2,00]] = 1,25. (Alıkonma sürelerinin doğrudan oranı 1,17 verir.)` },
    { id: `u-krom-04`, z: 3, m: `Bir GC kolonu için van Deemter sabitleri A = 0,080 cm, B = 0,30 cm^2/s ve C = 0,010 s'dir.<br>En küçük tabaka yüksekliğini veren akış hızı kaç cm/s'dir?`,
      s: [`1,73`, `3,00`, `5,48`, `9,49`, `30,0`], d: 2,
      c: `[[dH|du]] = −[[B|u^2]] + C = 0 → u_{opt} = √[[B|C]] = √[[0,30|0,010]] = √30 = 5,48 cm/s.` },
    { id: `u-krom-05`, z: 2, m: `C18 ters faz kolonda pH'si 7,0'a tamponlanmış su–metanol karışımıyla benzoik asit (pK_a 4,2), fenol (pK_a 10) ve toluen ayrılıyor.<br>Kolondan çıkış sırası aşağıdakilerden hangisidir?`,
      s: [`Toluen, fenol, benzoik asit`, `Fenol, toluen, benzoik asit`, `Benzoik asit, toluen, fenol`, `Toluen, benzoik asit, fenol`, `Benzoik asit, fenol, toluen`], d: 4,
      c: `pH 7'de benzoik asit benzoat iyonudur: en polar, apolar durgun fazla en az etkileşir ve önce çıkar. Fenol nötral ama polardır; en apolar toluen en son çıkar.` },
    { id: `u-krom-06`, z: 2, m: `Kromatografiyle ilgili,`, o: [`Alev iyonlaşma dedektörü (FID) organik bileşiklere duyarlı, suya duyarsızdır.`, `Gradiyent elüsyon, GC'deki sıcaklık programlamanın HPLC'deki karşılığıdır.`, `Teorik tabaka yüksekliği küçüldükçe kolon verimi artar.`], k: `yargılarından hangileri doğrudur?`,
      s: [`Yalnız I`, `I ve II`, `I ve III`, `II ve III`, `I, II ve III`], d: 4,
      c: `Üçü de doğrudur. FID, C–H bağı yanınca oluşan iyonları algılar; su yanmaz. Gradiyent elüsyon güçlü tutulan maddeleri hızlandırır. N = [[L|H]] olduğundan küçük H daha çok tabaka demektir.` }
  ]
});

HZ.konuTanim({
  id: 'u-elektroanalitik', alan: 'enstrumantal', ad: 'Elektroanalitik yöntemler',
  giris: `Potansiyometri, cam elektrot ve iyon seçici elektrotlar, potansiyometrik titrasyon, kulometri, voltametri ve iletkenlik ölçümleri.`,
  ozet: [
    { b: `Potansiyometri`, m: [
      `Hücre: referans elektrot (Ag/AgCl, doygun kalomel) + indikatör elektrot. Akım çekilmeden potansiyel ölçülür.`,
      `Cam pH elektrodu 25 °C'de ideal olarak pH başına 59,16 mV değişir; yüksek pH'de alkali (sodyum) hatası, çok düşük pH'de asit hatası gösterir.`,
      `İyon seçici elektrot: E = sabit ± [[0,0592|z]] log a. Florür elektrodunda {LaF3} kristali kullanılır.`,
      `Potansiyometrik titrasyonda dönüm noktası E–V eğrisinin en dik noktasıdır (birinci türevin maksimumu, ikinci türevin sıfırı).`
    ] },
    { b: `Kulometri, voltametri, iletkenlik`, m: [
      `Kulometri: Q = nFN; sabit akımda m = [[I · t · M|n · F]]. Kalibrasyon gerektirmeyen mutlak bir yöntemdir.`,
      `Voltametride difüzyon kontrollü sınır akım derişimle orantılıdır (i_{lim} = kC); yarı dalga potansiyeli E_{1/2} türü tanıtır.`,
      `Sıyırma voltametrisi: analit önce elektrotta biriktirilir, sonra çözülerek ölçülür; eser metal tayininde çok duyarlıdır.`,
      `İletkenlik: Λ = [[κ|C]]. Kuvvetli asidin kuvvetli bazla iletkenlik titrasyonunda iletkenlik önce azalır ({H^+}, daha yavaş {Na^+} ile yer değiştirir), eşdeğerlikten sonra artar.`
    ] }
  ],
  formuller: [
    [`Cam elektrot (25 °C)`, `E = sabit − 0,0592 pH`],
    [`İyon seçici elektrot`, `E = sabit ± [[0,0592|z]] log a`],
    [`Kulometri`, `m = [[I · t · M|n · F]]`],
    [`Voltametri`, `i_{lim} = k · C`],
    [`Molar iletkenlik`, `Λ = [[κ|C]]`]
  ],
  tuzaklar: [
    `Anyon seçici elektrotta işaret katyonunkinin tersidir: derişim azaldıkça potansiyel artar (bu sorulardaki eşitliğe bak).`,
    `Kulometride elektron sayısını yarı tepkimeden al: {Cu^2+} için n = 2.`,
    `Potansiyometride akım çekilmez; voltametride akım ölçülür.`
  ],
  kartlar: [
    [`Cam elektrodun ideal eğimi (25 °C)?`, `59,16 mV/pH`],
    [`Kulometrinin kalibrasyon gerektirmeme nedeni?`, `Faraday yasasıyla mutlak ölçüm`],
    [`Voltametride derişimle orantılı büyüklük?`, `Sınır akım`],
    [`Florür seçici elektrodun duyar kristali?`, `{LaF3}`],
    [`Eser metal için en duyarlı voltametri?`, `Sıyırma voltametrisi`],
    [`Potansiyometrik titrasyonda dönüm noktası?`, `E–V eğrisinin en dik noktası`]
  ],
  ornekler: [
    { m: `Bir pH elektrodu pH 4,00 tamponunda +0,177 V, pH 7,00 tamponunda 0,000 V gösteriyor. Bilinmeyen çözeltide +0,072 V okunuyor. Eğimi ve pH'yi bulunuz.`,
      a: [`Eğim = [[0,000 − 0,177|7,00 − 4,00]] = −0,0590 V/pH.`, `pH = 7,00 + [[0,072 − 0,000|−0,0590]] = 7,00 − 1,22 = 5,78.`],
      c: `−59,0 mV/pH; pH 5,78` }
  ],
  sorular: [
    { id: `u-eanal-01`, z: 2, m: `Bir cam elektrot düzeneğinde E = sabit − 0,0592 pH bağıntısı geçerlidir (25 °C). pH 4,00 tamponunda 0,1240 V, bilinmeyen çözeltide 0,2600 V okunuyor.<br>Bilinmeyen çözeltinin pH'si kaçtır?`,
      s: [`1,70`, `2,30`, `4,00`, `5,70`, `6,30`], d: 0,
      c: `ΔE = +0,1360 V → ΔpH = −[[0,1360|0,0592]] = −2,30. pH = 4,00 − 2,30 = 1,70 (potansiyel arttıkça pH azalır).` },
    { id: `u-eanal-02`, z: 2, m: `Bir florür seçici elektrot için E = sabit − 0,0592 log[{F^-}] bağıntısı geçerlidir (25 °C). 1,0 * 10^{-3} M {F^-} standardında −0,100 V, bilinmeyen örnekte −0,041 V okunuyor.<br>Örnekteki {F^-} derişimi kaç mol/L'dir?`,
      s: [`1,0 * 10^{-5}`, `1,0 * 10^{-4}`, `1,0 * 10^{-3}`, `1,0 * 10^{-2}`, `1,0 * 10^{-1}`], d: 1,
      c: `ΔE = +0,059 V = −0,0592 Δlog[{F^-}] → log[{F^-}] bir azalır: [{F^-}] = 1,0 * 10^{-4} M.` },
    { id: `u-eanal-03`, z: 2, m: `Bir {Cu^2+} çözeltisi sabit 0,0500 A akımla 965 s elektroliz ediliyor; akım verimi %100'dür.<br>Katotta kaç miligram bakır toplanır? (Cu: 63,5 g/mol; F = 96 500 C/mol)`,
      s: [`3,97`, `7,94`, `15,9`, `31,8`, `63,5`], d: 2,
      c: `Q = 0,0500 × 965 = 48,25 C → 5,00 * 10^{-4} mol {e^-} → 2,50 * 10^{-4} mol Cu × 63,5 = 15,9 mg. (n = 1 alınırsa 31,8 mg bulunur.)` },
    { id: `u-eanal-04`, z: 2, m: `Bir metal iyonunun 2,00 * 10^{-4} M standart çözeltisi voltametride 3,60 µA, bilinmeyen çözelti aynı koşullarda 2,70 µA sınır akım veriyor.<br>Bilinmeyen çözeltinin derişimi kaç mol/L'dir?`,
      s: [`1,00 * 10^{-4}`, `1,20 * 10^{-4}`, `1,35 * 10^{-4}`, `1,50 * 10^{-4}`, `2,67 * 10^{-4}`], d: 3,
      c: `i_{lim} derişimle orantılıdır: C = 2,00 * 10^{-4} × [[2,70|3,60]] = 1,50 * 10^{-4} M.` },
    { id: `u-eanal-05`, z: 2, m: `Seyreltik HCl çözeltisi NaOH ile iletkenlik ölçülerek titre ediliyor.<br>Eklenen NaOH hacmine karşı iletkenlik nasıl değişir?`,
      s: [`Sürekli artar`, `Sürekli azalır`, `Önce artar, eşdeğerlikten sonra azalır`, `Değişmez`, `Önce azalır, eşdeğerlikten sonra artar`], d: 4,
      c: `Eşdeğerliğe kadar çok hareketli {H^+} iyonları daha yavaş {Na^+} ile yer değiştirir: iletkenlik azalır. Sonra aşırı {OH^-} (yine hareketli) ve {Na^+} birikir: iletkenlik artar. V şeklinde eğrinin dibi eşdeğerliktir.` },
    { id: `u-eanal-06`, z: 2, m: `Elektroanalitik yöntemlerle ilgili,`, o: [`Cam elektrot çok yüksek pH'de alkali (sodyum) hatası gösterir.`, `Sıyırma voltametrisinde analit önce elektrot üzerinde biriktirilir.`, `Kulometride ölçülen temel büyüklük elektrot potansiyelidir.`], k: `yargılarından hangileri doğrudur?`,
      s: [`Yalnız I`, `I ve II`, `I ve III`, `II ve III`, `I, II ve III`], d: 1,
      c: `I ve II doğrudur. Kulometride ölçülen yüktür (Q = I · t); potansiyel ölçen yöntem potansiyometridir (III yanlış).` }
  ]
});

HZ.konuTanim({
  id: 'u-amin', alan: 'organik2', ad: 'Aminler ve azotlu bileşikler',
  giris: `Aminlerin sınıflandırılması ve bazlığı, sentez yolları (Gabriel, indirgen aminleme), açilleme, Hofmann eliminasyonu, diazonyum tuzları ve Sandmeyer tepkimeleri.`,
  ozet: [
    { b: `Yapı ve bazlık`, m: [
      `Azota bağlı karbon sayısına göre birincil, ikincil, üçüncül amin; dört bağlı azot kuaterner amonyum.`,
      `Konjuge asit pK_a: alifatik aminler 10–11, {NH3} 9,25, piridin 5,2, anilin 4,6; amitler pratikte nötraldir (ortaklanmamış çift karbonille rezonansta).`,
      `Sulu ortamda ikincil amin genellikle en kuvvetli bazdır; üçüncül aminin çözünmesi (solvatlanması) zayıftır.`
    ] },
    { b: `Sentez ve tepkimeler`, m: [
      `Gabriel sentezi: potasyum ftalimit + RX, sonra hidrazin → yalnız birincil amin (çoklu alkilleme olmaz).`,
      `İndirgen aminleme: aldehit/keton + amin (imin) + {NaBH3CN} → amin. Nitril, amit ve nitro bileşikleri de indirgenerek amine dönüşür.`,
      `Açilleme: birincil ve ikincil aminler açil klorürle amit verir; üçüncül aminde N–H olmadığından kararlı amit oluşmaz.`,
      `Hofmann eliminasyonu: kuaterner amonyum hidroksit ısıtılınca az sübstitüe alken (Hofmann ürünü) oluşur.`,
      `Diazotlama: ArNH2 + {NaNO2}/HCl (0–5 °C) → {ArN2^+}; Sandmeyer: CuCl → ArCl, CuBr → ArBr, CuCN → ArCN; ısıtılınca fenol; aktif aromatikle azo boyar maddesi.`
    ] }
  ],
  formuller: [
    [`Bazlık (konjuge asit pK_a)`, `R_2NH ≈ RNH_2 > {NH3} > piridin > anilin > amit`],
    [`Gabriel`, `ftalimit^- + RX → N-alkilftalimit → (N_2H_4) RNH_2`],
    [`Sandmeyer`, `{ArN2^+} + CuX → ArX + {N2}`]
  ],
  tuzaklar: [
    `Arendiazonyum tuzları 0–5 °C'de hazırlanır; oda sıcaklığında azot vererek bozunur.`,
    `Aminin alkil halojenürle doğrudan alkillenmesi karışık ürün verir; seçici birincil amin için Gabriel kullanılır.`,
    `Hofmann eliminasyonu Zaitsev kuralına uymaz: hacimli ayrılan grup az sübstitüe alkeni verir.`
  ],
  kartlar: [
    [`Anilin neden alifatik aminlerden zayıf bazdır?`, `N'nin çifti halkayla rezonansta`],
    [`Gabriel sentezinin ürünü?`, `Yalnız birincil amin`],
    [`{ArN2^+} + CuCN ürünü?`, `Benzonitril (ArCN)`],
    [`Diazotlama sıcaklığı?`, `0–5 °C`],
    [`Hofmann eliminasyonunun yönü?`, `Az sübstitüe alken`],
    [`Üçüncül amin açil klorürle amit verir mi?`, `Hayır (N–H yok)`]
  ],
  ornekler: [
    { m: `Benzenden başlayarak 4-bromobenzonitril sentezini planlayınız.`,
      a: [`Nitrolama: {HNO3}/{H2SO4} → nitrobenzen; indirgeme (Sn/HCl ya da {H2}/Pd) → anilin.`, `Bromlama (asetanilit üzerinden korunarak) → 4-bromoanilin.`, `Diazotlama ({NaNO2}/HCl, 0–5 °C), sonra CuCN → 4-bromobenzonitril.`],
      c: `Anilin → p-bromlama → diazotlama → CuCN` }
  ],
  sorular: [
    { id: `u-amin-01`, z: 2, m: `Dietilamin, amonyak, anilin ve asetamidin sulu ortamdaki bazlık kuvvetlerinin büyükten küçüğe sıralanışı aşağıdakilerden hangisidir?`,
      s: [`Anilin > amonyak > dietilamin > asetamit`, `Asetamit > anilin > amonyak > dietilamin`, `Dietilamin > amonyak > anilin > asetamit`, `Amonyak > dietilamin > asetamit > anilin`, `Dietilamin > anilin > amonyak > asetamit`], d: 2,
      c: `Alkil grupları azottaki elektron yoğunluğunu artırır (dietilamin); anilinde çift halkayla, asetamitte karbonille rezonanstadır. Amit en zayıftır.` },
    { id: `u-amin-02`, z: 2, m: `Potasyum ftalimit 1-bromobütanla tepkimeye sokuluyor; ürün hidrazinle ısıtılıyor.<br>Elde edilen amin aşağıdakilerden hangisidir?`,
      s: [`Bütan-1-amin`, `Bütan-2-amin`, `Dibütilamin`, `N-bütilbenzamit`, `Bütanamit`], d: 0,
      c: `Gabriel sentezi: ftalimit anyonu SN2 ile N-bütilftalimit verir; hidrazin ftalhidrazidi ayırır ve yalnız birincil amin, bütan-1-amin kalır.` },
    { id: `u-amin-03`, z: 2, m: `Anilin 0–5 °C'de {NaNO2}/HCl ile, ardından CuCN ile tepkimeye sokuluyor.<br>Ana ürün aşağıdakilerden hangisidir?`,
      s: [`Fenol`, `Klorobenzen`, `Azobenzen`, `Benzonitril`, `Benzamit`], d: 3,
      c: `Diazotlama benzendiazonyum klorürü verir; Sandmeyer tepkimesinde CuCN, {N2} çıkışıyla siyano grubunu halkaya bağlar: benzonitril.` },
    { id: `u-amin-04`, z: 2, m: `Siklohekzanon, metilamin ve {NaBH3CN} ile tepkimeye sokuluyor (indirgen aminleme).<br>Ana ürün aşağıdakilerden hangisidir?`,
      s: [`Siklohekzilamin`, `N-metilsiklohekzilamin`, `N,N-dimetilsiklohekzilamin`, `Siklohekzanol`, `1-metilsiklohekzanol`], d: 1,
      c: `Keton ile birincil amin önce imin (iminyum) oluşturur; {NaBH3CN} C=N bağını seçici indirger: N-metilsiklohekzilamin (ikincil amin).` },
    { id: `u-amin-05`, z: 3, m: `N,N,N-trimetilbütan-2-aminyum hidroksit ısıtılarak Hofmann eliminasyonu yaptırılıyor.<br>Ana alken ürünü aşağıdakilerden hangisidir?`,
      s: [`trans-Büt-2-en`, `cis-Büt-2-en`, `2-metilpropen`, `Bütan`, `Büt-1-en`], d: 4,
      c: `Hacimli trimetilamonyum ayrılan grubu ve geçiş hâlindeki itmeler bazın erişilebilir uç (metil) hidrojenini koparmasını sağlar: az sübstitüe büt-1-en ana üründür (Hofmann kuralı).` },
    { id: `u-amin-06`, z: 2, m: `Azotlu organik bileşiklerle ilgili,`, o: [`Amitler aminlerden çok daha zayıf bazdır.`, `Arendiazonyum tuzları oda sıcaklığında kararlıdır ve uzun süre saklanabilir.`, `Üçüncül aminler açil klorürlerle kolayca kararlı amitler oluşturur.`], k: `yargılarından hangileri doğrudur?`,
      s: [`Yalnız I`, `Yalnız II`, `I ve II`, `I ve III`, `I, II ve III`], d: 0,
      c: `Yalnız I doğrudur. Diazonyum tuzları 0–5 °C'de hazırlanıp hemen kullanılır; ısınınca {N2} vererek bozunur. Üçüncül aminde N–H bulunmadığından nötral amit oluşmaz.` }
  ]
});

HZ.konuTanim({
  id: 'u-perisiklik', alan: 'organik2', ad: 'Konjuge dienler ve Diels–Alder tepkimesi',
  giris: `Konjuge dienlerde 1,2 ve 1,4 katılma, kinetik ve termodinamik kontrol, UV soğurması, Diels–Alder tepkimesinin koşulları ve stereokimyası.`,
  ozet: [
    { b: `Konjuge dienler`, m: [
      `Konjugasyon π elektronlarını yayar, molekülü kararlı kılar; konjugasyon uzadıkça HOMO–LUMO aralığı daralır ve λ_{maks} büyür (β-karoten görünür bölgede soğurur).`,
      `HX katılmasında alilik karbokatyon iki ürün verir: düşük sıcaklıkta hızlı oluşan 1,2-ürünü (kinetik kontrol), yüksek sıcaklıkta daha kararlı (daha sübstitüe alkenli) 1,4-ürünü (termodinamik kontrol).`
    ] },
    { b: `Diels–Alder`, m: [
      `[4 + 2] halkalanma: bir dien ile bir dienofil tek basamakta (uyumlu) siklohekzen halkası oluşturur; ara ürün yoktur.`,
      `Dien s-cis konformasyonuna girebilmelidir; siklopentadien kilitli s-cis olduğundan çok tepkindir. Konjuge olmayan dienler tepkime vermez.`,
      `Dienofile bağlı elektron çeken gruplar (C=O, CN) tepkimeyi hızlandırır; dien üzerindeki elektron verenler de hızlandırır.`,
      `Stereoözgüldür: dienofildeki cis gruplar üründe cis, trans gruplar trans kalır. Halkalı dienlerde endo ürünü kinetik olarak tercih edilir.`
    ] }
  ],
  formuller: [
    [`Diels–Alder`, `dien (4π) + dienofil (2π) → siklohekzen`],
    [`Kinetik / termodinamik`, `düşük T → 1,2-ürün;  yüksek T → 1,4-ürün`]
  ],
  tuzaklar: [
    `s-trans konformasyonda kilitli dien Diels–Alder vermez.`,
    `Diels–Alder'de karbokatyon ya da radikal ara ürün yoktur; stereokimya bu yüzden korunur.`,
    `Termodinamik ürün daha kararlı olandır, daha hızlı oluşan değil.`
  ],
  kartlar: [
    [`Diels–Alder için dienin konformasyonu?`, `s-cis`],
    [`Siklopentadien neden çok tepkindir?`, `Kilitli s-cis`],
    [`Dimetil maleat ile ürünün esterleri?`, `cis`],
    [`Düşük sıcaklıkta {HBr} + bütadien ana ürünü?`, `3-bromobüt-1-en (1,2; kinetik)`],
    [`Konjugasyon uzadıkça λ_{maks}?`, `Büyür (kırmızıya kayar)`],
    [`Halkalı dienlerde tercih edilen ürün?`, `Endo`]
  ],
  ornekler: [
    { m: `Siklopentadien maleik anhidritle tepkimeye giriyor. Ürünün yapısını ve stereokimyasını açıklayınız.`,
      a: [`Siklopentadien s-cis dien, maleik anhidrit güçlü dienofildir.`, `Köprülü bisiklik (norbornen iskeletli) anhidrit oluşur.`, `Anhidrit halkası köprünün altında (endo) konumdadır: geçiş hâlinde ikincil orbital etkileşimi endo ürününü kinetik olarak üstün kılar.`],
      c: `endo-norbornen-2,3-dikarboksilik anhidrit` }
  ],
  sorular: [
    { id: `u-peri-01`, z: 2, m: `Büta-1,3-dien ile maleik anhidrit arasındaki Diels–Alder tepkimesinin ürünü aşağıdakilerden hangisidir?`,
      s: [`cis-1,2,3,6-tetrahidroftalik anhidrit`, `trans-1,2,3,6-tetrahidroftalik anhidrit`, `Ftalik anhidrit`, `Siklohekzen`, `Maleik asit`], d: 0,
      c: `Dienofilin cis karbonil grupları üründe cis kalır; yeni altı üyeli halkada bir C=C (C4–C5) bulunur: cis-1,2,3,6-tetrahidroftalik anhidrit.` },
    { id: `u-peri-02`, z: 2, m: `Aşağıdakilerden hangisi Diels–Alder tepkimesinde dien olarak davranamaz?`,
      s: [`Siklopentadien`, `Büta-1,3-dien`, `2,3-dimetilbüta-1,3-dien`, `Penta-1,4-dien`, `Furan`], d: 3,
      c: `Penta-1,4-dienin çift bağları arasında {CH2} vardır; konjuge değildir ve 4π sistemi oluşturamaz. Furan da halkalı, s-cis kilitli bir diendir.` },
    { id: `u-peri-03`, z: 2, m: `Büta-1,3-diene HBr katılmasında −80 °C'de ana ürün 3-bromobüt-1-en, 40 °C'de ise farklıdır.<br>40 °C'deki ana ürün ve yönlendiren etki aşağıdakilerden hangisidir?`,
      s: [`3-bromobüt-1-en; kinetik kontrol`, `1-bromobüt-2-en; termodinamik kontrol`, `1-bromobüt-2-en; kinetik kontrol`, `3-bromobüt-1-en; termodinamik kontrol`, `1,4-dibromobüt-2-en; radikal katılma`], d: 1,
      c: `Yüksek sıcaklıkta katılma geri dönüşlüdür ve denge daha kararlı, iç (disübstitüe) alkenli 1,4-ürününe kayar: 1-bromobüt-2-en, termodinamik kontrol.` },
    { id: `u-peri-04`, z: 1, m: `Aşağıdaki bileşiklerden hangisinin UV–görünür bölgedeki en uzun dalga boylu soğurması (λ_{maks}) en büyüktür?`,
      s: [`Eten`, `Büta-1,3-dien`, `Heksa-1,3,5-trien`, `Siklohekzen`, `β-karoten`], d: 4,
      c: `β-karotende 11 konjuge çift bağ vardır; HOMO–LUMO aralığı en dardır ve görünür bölgede (≈ 450 nm) soğurur: turuncu görünür.` },
    { id: `u-peri-05`, z: 2, m: `Dimetil maleat ({cis}-büt-2-endioik asit dimetil esteri) büta-1,3-dienle Diels–Alder tepkimesine giriyor.<br>Üründeki iki ester grubunun birbirine göre konumu nasıldır?`,
      s: [`trans (rasemik)`, `cis ve trans karışımı (1 : 1)`, `cis`, `Yalnız (R,R)`, `Tepkime olmaz`], d: 2,
      c: `Diels–Alder stereoözgüldür: dienofildeki cis ilişki üründe korunur. Dimetil fumarat (trans) kullanılsaydı trans ürün oluşurdu.` },
    { id: `u-peri-06`, z: 2, m: `Diels–Alder tepkimesiyle ilgili,`, o: [`Dien s-cis konformasyonda olmalıdır.`, `Dienofile bağlı elektron çeken gruplar tepkimeyi hızlandırır.`, `Tek basamaklı (uyumlu) bir tepkimedir.`], k: `yargılarından hangileri doğrudur?`,
      s: [`Yalnız I`, `I ve II`, `I ve III`, `II ve III`, `I, II ve III`], d: 4,
      c: `Üçü de doğrudur: uçlar ancak s-cis'te birleşebilir; elektron çeken gruplar dienofilin LUMO'sunu düşürür; bağlar aynı anda oluşur, ara ürün yoktur.` }
  ]
});

HZ.konuTanim({
  id: 'u-kuantum', alan: 'fizikokimya2', ad: 'Kuantum kimyasına giriş',
  giris: `Dalga fonksiyonu ve Born yorumu, Schrödinger denklemi, kutu içinde parçacık, harmonik osilatör, katı dönücü ve belirsizlik ilkesi.`,
  ozet: [
    { b: `Temel kavramlar`, m: [
      `Dalga fonksiyonu ψ; |ψ|^2 olasılık yoğunluğudur (Born). Normalizasyon: ∫|ψ|^2 dx = 1.`,
      `Schrödinger denklemi Ĥψ = Eψ: izinli enerjiler Hamilton operatörünün özdeğerleridir.`,
      `Belirsizlik: Δx · Δp ≥ [[h|4π]]; parçacık ne kadar dar bölgeye sıkışırsa momentum belirsizliği o kadar büyür.`
    ] },
    { b: `Model sistemler`, m: [
      `Bir boyutlu kutu: ψ_n = √[[2|L]] sin([[nπx|L]]), E_n = [[n^2h^2|8mL^2]]; düğüm sayısı n − 1; sıfır noktası enerjisi E_1 > 0.`,
      `Harmonik osilatör: E_v = (v + ½)hν, ν = [[1|2π]]√[[k|μ]]; düzeyler eşit aralıklıdır; dalga sayısı ν̃ = [[ν|c]].`,
      `Katı dönücü: E_J = BJ(J + 1) (B dalga sayısı cinsinden), B = [[h|8π^2cI]], I = μr^2; dönme çizgileri 2B aralıklıdır.`,
      `İndirgenmiş kütle μ = [[m_1m_2|m_1 + m_2]]; izotop değişimi titreşim frekansını √(μ oranı) kadar değiştirir.`
    ] }
  ],
  formuller: [
    [`Kutu içinde parçacık`, `E_n = [[n^2h^2|8mL^2]];  ψ_n = √[[2|L]] sin [[nπx|L]]`],
    [`Harmonik osilatör`, `E_v = (v + ½)hν;  ν = [[1|2π]]√[[k|μ]]`],
    [`Katı dönücü`, `E_J = BJ(J + 1);  B = [[h|8π^2cI]]`],
    [`Belirsizlik`, `Δx · Δp ≥ [[h|4π]]`]
  ],
  tuzaklar: [
    `Kutuda düzeyler arası fark n büyüdükçe artar; osilatörde sabittir.`,
    `İndirgenmiş kütleyi atom kütlesi birimiyle (u) bulup kilograma çevir: 1 u = 1,6605 * 10^{-27} kg.`,
    `Olasılık |ψ|^2'nin aralık üzerindeki integralidir; ψ'nin kendisi değil.`
  ],
  kartlar: [
    [`Kutu içinde parçacıkta n. düzeyin düğüm sayısı?`, `n − 1`],
    [`Harmonik osilatör düzey aralıkları?`, `Eşit (hν)`],
    [`Sıfır noktası enerjisi neden var?`, `Belirsizlik ilkesi: E = 0 izinli değil`],
    [`Katı dönücü çizgi aralığı?`, `2B`],
    [`|ψ|^2 neyi verir?`, `Olasılık yoğunluğunu`],
    [`ψ = N sin(πx/L) için N?`, `√[[2|L]]`]
  ],
  ornekler: [
    { m: `1,00 nm uzunluğundaki bir kutuda bulunan elektronun n = 1 → n = 2 geçişinin dalga boyunu bulunuz. (h = 6,626 * 10^{-34} J·s; m_e = 9,109 * 10^{-31} kg; c = 2,998 * 10^8 m/s)`,
      a: [`E_1 = [[(6,626 * 10^{-34})^2|8 × 9,109 * 10^{-31} × (1,00 * 10^{-9})^2]] = 6,02 * 10^{-20} J.`, `ΔE = (4 − 1)E_1 = 1,81 * 10^{-19} J.`, `λ = [[hc|ΔE]] = 1,10 * 10^{-6} m = 1100 nm (yakın kızılötesi).`],
      c: `≈ 1100 nm` }
  ],
  sorular: [
    { id: `u-kuan-01`, z: 3, m: `L uzunluğundaki bir boyutlu kutuda n = 1 durumundaki parçacığın kutunun ortadaki üçte birlik bölgesinde (L/3 ile 2L/3 arası) bulunma olasılığı yaklaşık kaçtır? (sin 120° = −sin 240° = 0,866; π = 3,14)`,
      s: [`0,333`, `0,500`, `0,609`, `0,667`, `0,805`], d: 2,
      c: `P = ∫ [[2|L]] sin^2([[πx|L]]) dx (L/3'ten 2L/3'e) = [[1|3]] − [[sin 240° − sin 120°|2π]] = 0,333 + [[1,732|6,28]] = 0,609. Parçacık kutunun ortasında yoğunlaşır.` },
    { id: `u-kuan-02`, z: 3, m: `HCl molekülünün kuvvet sabiti 516 N/m, indirgenmiş kütlesi 1,63 * 10^{-27} kg'dır.<br>Temel titreşim frekansı dalga sayısı cinsinden yaklaşık kaç cm^{-1}'dir? (c = 2,998 * 10^{10} cm/s)`,
      s: [`1494`, `2987`, `3500`, `4224`, `5974`], d: 1,
      c: `ν = [[1|2π]]√[[516|1,63 * 10^{-27}]] = [[5,63 * 10^{14}|6,283]] = 8,96 * 10^{13} Hz. ν̃ = [[ν|c]] = [[8,96 * 10^{13}|2,998 * 10^{10}]] ≈ 2987 cm^{-1}.` },
    { id: `u-kuan-03`, z: 2, m: `CO molekülünün dönme sabiti B = 1,93 cm^{-1}'dir.<br>Katı dönücü modeline göre J = 2 → J = 3 dönme geçişi kaç cm^{-1}'de görülür?`,
      s: [`3,86`, `5,79`, `7,72`, `11,6`, `23,2`], d: 3,
      c: `Geçiş: Δ E = B[3 × 4 − 2 × 3] = 6B = 11,6 cm^{-1} (genel olarak 2B(J + 1), J alt düzey).` },
    { id: `u-kuan-04`, z: 2, m: `0 ≤ x ≤ L aralığında tanımlı ψ(x) = N sin([[πx|L]]) dalga fonksiyonunun normalizasyon sabiti N aşağıdakilerden hangisidir?`,
      s: [`√[[2|L]]`, `√[[1|L]]`, `[[1|L]]`, `[[2|L]]`, `√[[L|2]]`], d: 0,
      c: `∫ N^2 sin^2([[πx|L]]) dx = N^2 [[L|2]] = 1 → N = √[[2|L]].` },
    { id: `u-kuan-05`, z: 2, m: `Aynı uzunluktaki bir boyutlu kutuya bir elektron yerine bir proton konuluyor.<br>Sıfır noktası enerjisi ve düzeyler arası aralık nasıl değişir?`,
      s: [`İkisi de artar`, `Sıfır noktası enerjisi sıfır olur`, `Değişmez`, `Sıfır noktası artar, aralık azalır`, `İkisi de yaklaşık 1840 kat azalır`], d: 4,
      c: `E_n ∝ [[1|m]]: protonun kütlesi elektronunkinin yaklaşık 1836 katıdır; bütün düzeyler ve aralıklar aynı oranda küçülür. Ağır cisimlerde kuantumlaşma bu yüzden fark edilmez.` },
    { id: `u-kuan-06`, z: 2, m: `Kuantum mekaniğiyle ilgili,`, o: [`Kutu içinde parçacığın n. düzeyinde n − 1 düğüm vardır.`, `Harmonik osilatörde komşu düzeyler arasındaki enerji farkı v arttıkça artar.`, `Dalga fonksiyonunun karesi olasılık yoğunluğunu verir.`], k: `yargılarından hangileri doğrudur?`,
      s: [`Yalnız I`, `Yalnız II`, `I ve II`, `I ve III`, `II ve III`], d: 3,
      c: `I ve III doğrudur. Harmonik osilatörün düzeyleri eşit aralıklıdır (hν); aralığın arttığı model kutu içinde parçacıktır (II yanlış).` }
  ]
});

HZ.konuTanim({
  id: 'u-molspektro', alan: 'fizikokimya2', ad: 'Molekül spektroskopisi',
  giris: `Dönme, titreşim ve elektronik spektroskopi; seçim kuralları, titreşim kipleri, Boltzmann dağılımı, Raman etkinliği ve floresans–fosforesans.`,
  ozet: [
    { b: `Seçim kuralları`, m: [
      `Saf dönme (mikrodalga) spektrumu için kalıcı dipol gerekir; ΔJ = ±1. {N2}, {CO2} gibi apolar moleküller mikrodalga spektrumu vermez.`,
      `IR etkinliği: titreşim sırasında dipol momenti değişmeli; harmonik yaklaşımda Δv = ±1. Raman etkinliği: polarlanabilirlik değişmeli.`,
      `Simetri merkezi olan moleküllerde IR etkin kipler Raman'da, Raman etkin kipler IR'de görülmez (karşılıklı dışlama).`
    ] },
    { b: `Kipler, dağılım, ışıma`, m: [
      `N atomlu molekülde titreşim kipi sayısı: doğrusal 3N − 5, doğrusal olmayan 3N − 6 ({CO2} 4, {H2O} 3).`,
      `Boltzmann: [[N_1|N_0]] = [[g_1|g_0]] e^{−ΔE/kT}; [[hc|k]] = 1,439 cm·K. Oda sıcaklığında titreşim düzeyleri neredeyse yalnız v = 0'dadır; dönme düzeyleri çok dolu.`,
      `Jablonski diyagramı: floresans tekli → tekli (spinle izinli, ns); fosforesans üçlü → tekli (spinle yasak, ms–s); floresans soğurmaya göre kırmızıya kayar.`,
      `İki atomlu molekülde B = [[h|8π^2cμr^2]]: dönme sabitinden bağ uzunluğu bulunur.`
    ] }
  ],
  formuller: [
    [`Titreşim kipi`, `3N − 5 (doğrusal);  3N − 6 (doğrusal olmayan)`],
    [`Boltzmann`, `[[N_1|N_0]] = [[g_1|g_0]] e^{−ΔE/kT}`],
    [`Dönme sabiti`, `B = [[h|8π^2cμr^2]]`],
    [`Dönme çizgileri`, `ν̃ = 2B(J + 1)`]
  ],
  tuzaklar: [
    `{CO2}'nin simetrik gerilmesi IR'de görülmez (dipol değişmez) ama Raman'da görülür.`,
    `Homonükleer iki atomlu moleküllerin titreşimi IR'de görülmez, Raman'da görülür.`,
    `Boltzmann üssünde ΔE/kT birimsizdir; dalga sayısıyla çalışırken 1,439 cm·K kullan.`
  ],
  kartlar: [
    [`{H2O}'nun titreşim kipi sayısı?`, `3`],
    [`{N2} IR spektrumu verir mi?`, `Hayır (dipol değişmez)`],
    [`Raman etkinliği şartı?`, `Polarlanabilirlik değişimi`],
    [`Fosforesans neden yavaştır?`, `Spinle yasak üçlü → tekli geçiş`],
    [`Mikrodalga spektrumu şartı?`, `Kalıcı dipol`],
    [`[[hc|k]] değeri?`, `1,439 cm·K`]
  ],
  ornekler: [
    { m: `^{12}C^{16}O için B = 1,931 cm^{-1}'dir. Bağ uzunluğunu bulunuz. (h = 6,626 * 10^{-34} J·s; c = 2,998 * 10^{10} cm/s; 1 u = 1,6605 * 10^{-27} kg)`,
      a: [`μ = [[12,00 × 16,00|28,00]] u = 6,857 u = 1,139 * 10^{-26} kg.`, `I = [[h|8π^2cB]] = [[6,626 * 10^{-34}|8π^2 × 2,998 * 10^{10} × 1,931]] = 1,450 * 10^{-46} kg·m^2.`, `r = √[[I|μ]] = 1,128 * 10^{-10} m = 113 pm.`],
      c: `r ≈ 113 pm` }
  ],
  sorular: [
    { id: `u-mspek-01`, z: 1, m: `Doğrusal {CO2} molekülünün kaç titreşim kipi vardır?`,
      s: [`2`, `3`, `4`, `5`, `6`], d: 2,
      c: `Doğrusal molekül: 3N − 5 = 3 × 3 − 5 = 4 (simetrik gerilme, asimetrik gerilme ve iki eşenerjili bükülme).` },
    { id: `u-mspek-02`, z: 2, m: `Aşağıdaki titreşimlerden hangisi IR spektrumunda görülmez?`,
      s: [`HCl gerilmesi`, `CO gerilmesi`, `{H2O} bükülmesi`, `{CO2} asimetrik gerilmesi`, `{N2} gerilmesi`], d: 4,
      c: `{N2} gerilmesinde dipol momenti sıfır kalır; IR etkin değildir (Raman etkindir). Diğerlerinde titreşim sırasında dipol değişir.` },
    { id: `u-mspek-03`, z: 2, m: `Bir molekülde birinci uyarılmış titreşim düzeyi temel düzeyden 2000 cm^{-1} yukarıdadır.<br>300 K'de bu iki düzeyin doluluk oranı ([[N_1|N_0]]) yaklaşık kaçtır? ([[hc|k]] = 1,439 cm * K; e^{−9,59} = 6,8 * 10^{-5})`,
      s: [`6,8 * 10^{-5}`, `1,0 * 10^{-3}`, `9,6 * 10^{-3}`, `0,10`, `0,50`], d: 0,
      c: `[[ΔE|kT]] = [[2000 × 1,439|300]] = 9,59 → [[N_1|N_0]] = e^{−9,59} = 6,8 * 10^{-5}: oda sıcaklığında hemen bütün moleküller v = 0'dadır.` },
    { id: `u-mspek-04`, z: 3, m: `^{12}C^{16}O molekülünün dönme sabiti B = 1,931 cm^{-1}, indirgenmiş kütlesi 1,139 * 10^{-26} kg'dır.<br>C–O bağ uzunluğu yaklaşık kaç pm'dir? (h = 6,626 * 10^{-34} J * s; c = 2,998 * 10^{10} cm/s)`,
      s: [`56,4`, `113`, `127`, `160`, `226`], d: 1,
      c: `I = [[h|8π^2cB]] = 1,450 * 10^{-46} kg * m^2; r = √[[I|μ]] = √(1,273 * 10^{-20}) = 1,128 * 10^{-10} m ≈ 113 pm.` },
    { id: `u-mspek-05`, z: 2, m: `Fosforesansın floresanstan çok daha uzun ömürlü olmasının nedeni aşağıdakilerden hangisidir?`,
      s: [`Fosforesansta daha yüksek enerjili foton yayılır.`, `Fosforesans yalnız gaz fazında gözlenir.`, `Fosforesansta titreşim gevşemesi olmaz.`, `Fosforesans spinle yasak üçlü → tekli geçişten kaynaklanır.`, `Floresans kimyasal bir tepkimeyle oluşur.`], d: 3,
      c: `Sistemler arası geçişle üçlü düzeye inen molekülün temel tekli hâle dönüşü spin seçim kuralıyla yasaktır; olasılığı düşük olduğundan ömür ms–s düzeyine çıkar.` },
    { id: `u-mspek-06`, z: 2, m: `Molekül spektroskopisiyle ilgili,`, o: [`Saf dönme spektrumu için molekülün kalıcı dipolü olmalıdır.`, `Raman etkinliği için titreşim sırasında polarlanabilirlik değişmelidir.`, `Doğrusal, N atomlu bir molekülün 3N − 5 titreşim kipi vardır.`], k: `yargılarından hangileri doğrudur?`,
      s: [`Yalnız I`, `I ve II`, `I ve III`, `II ve III`, `I, II ve III`], d: 4,
      c: `Üçü de doğrudur. Doğrusal molekülde iki dönme serbestlik derecesi olduğundan titreşim kipi 3N − 5'tir; doğrusal olmayanlarda 3N − 6.` }
  ]
});

HZ.konuTanim({
  id: 'u-amino', alan: 'biyokimya', ad: 'Amino asitler, peptitler ve proteinler',
  giris: `Amino asitlerin asit-baz davranışı ve izoelektrik nokta, elektroforez, peptit bağı, protein yapı düzeyleri ve denatürasyon.`,
  ozet: [
    { b: `Amino asitler`, m: [
      `Proteinlerdeki amino asitler L-α amino asittir (glisin kiral değildir). Fizyolojik pH'de zwitter iyon hâlindedir.`,
      `α-COOH pK_a ≈ 2, α-{NH3^+} pK_a ≈ 9–10. Nötral yan zincirde pI = [[pK_{a1} + pK_{a2}|2]].`,
      `Asidik amino asitlerde (Asp, Glu) pI en küçük iki pK_a'nın, bazik amino asitlerde (Lys, Arg, His) en büyük iki pK_a'nın ortalamasıdır.`,
      `Elektroforez: pH > pI ise molekül negatif yüklüdür ve anoda (+), pH < pI ise katoda (−) gider; pH = pI'de hareket etmez.`
    ] },
    { b: `Peptitler ve proteinler`, m: [
      `Peptit bağı kısmi çift bağ karakterindedir: düzlemseldir, dönmesi kısıtlıdır, genellikle trans konumdadır.`,
      `Birincil yapı amino asit dizisi; ikincil yapı omurga H bağlarıyla (α-heliks: i ve i + 4 arası; β-tabaka); üçüncül yapı yan zincir etkileşimleri (hidrofobik, iyonik, H bağı, disülfit); dördüncül yapı alt birimlerin düzeni.`,
      `Denatürasyon (ısı, pH, üre) ikincil–dördüncül yapıları bozar; birincil yapı (peptit bağları) korunur.`,
      `n farklı amino asitten, her biri bir kez kullanılarak n! farklı dizi yazılabilir.`
    ] }
  ],
  formuller: [
    [`Nötral amino asit pI`, `pI = [[pK_{a1} + pK_{a2}|2]]`],
    [`Henderson–Hasselbalch`, `pH = pK_a + log [[[baz]|[asit]]]`],
    [`Elektroforez`, `pH > pI → anoda;  pH < pI → katoda`]
  ],
  tuzaklar: [
    `Glutamik asidin pI'si için α-{NH3^+}'in pK_a'sı değil, iki karboksilin pK_a'sı ortalanır.`,
    `Denatürasyon hidroliz değildir: peptit bağları kopmaz.`,
    `Tripeptit dizisi N-ucundan C-ucuna okunur; Ala–Gly ile Gly–Ala farklı peptitlerdir.`
  ],
  kartlar: [
    [`Alaninin pI'si (pK_a 2,34 ve 9,69)?`, `6,02`],
    [`Hangi amino asit kiral değildir?`, `Glisin`],
    [`α-heliksi kararlı kılan etkileşim?`, `Omurgadaki C=O ile N–H arası H bağları`],
    [`Disülfit köprüsü hangi amino asitler arasında?`, `Sistein–sistein`],
    [`pH < pI iken elektroforezde yön?`, `Katoda (−)`],
    [`Denatürasyon hangi yapıyı korur?`, `Birincil yapı`]
  ],
  ornekler: [
    { m: `Lizinin pK_a değerleri 2,18 (α-COOH), 8,95 (α-{NH3^+}) ve 10,53 (yan zincir {NH3^+}). pI'yi bulunuz ve pH 7'deki net yükünü belirtiniz.`,
      a: [`Bazik amino asit: pI = [[8,95 + 10,53|2]] = 9,74.`, `pH 7 < pI: iki amino grubu protonlu (+2), karboksil iyonlaşmış (−1) → net yük ≈ +1.`],
      c: `pI 9,74; pH 7'de ≈ +1` }
  ],
  sorular: [
    { id: `u-amino-01`, z: 1, m: `Alaninin pK_a değerleri 2,34 (α-COOH) ve 9,69 (α-{NH3^+})'dur.<br>Alaninin izoelektrik noktası kaçtır?`,
      s: [`2,34`, `4,70`, `6,02`, `7,00`, `9,69`], d: 2,
      c: `Nötral yan zincir: pI = [[2,34 + 9,69|2]] = 6,02. Bu pH'de zwitter iyon baskındır, net yük sıfırdır.` },
    { id: `u-amino-02`, z: 2, m: `Glutamik asidin pK_a değerleri 2,19 (α-COOH), 4,25 (yan zincir COOH) ve 9,67 (α-{NH3^+})'dir.<br>İzoelektrik noktası kaçtır?`,
      s: [`3,22`, `5,93`, `6,96`, `7,00`, `9,67`], d: 0,
      c: `Net yükün sıfır olduğu tür iki karboksilin protonlanma basamakları arasındadır: pI = [[2,19 + 4,25|2]] = 3,22.` },
    { id: `u-amino-03`, z: 2, m: `Lizin (pI 9,74), glutamik asit (pI 3,22) ve alanin (pI 6,02) karışımı pH 6,0'da elektroforeze tabi tutuluyor.<br>Amino asitlerin hareketiyle ilgili hangisi doğrudur?`,
      s: [`Lizin anoda, glutamik asit katoda gider; alanin kalır.`, `Lizin katoda, glutamik asit anoda gider; alanin neredeyse yerinde kalır.`, `Üçü de anoda gider.`, `Üçü de katoda gider.`, `Lizin ve alanin katoda gider; glutamik asit kalır.`], d: 1,
      c: `pH < pI olan lizin pozitif yüklüdür: katoda. pH > pI olan glutamik asit negatif: anoda. Alaninin pI'si 6,02'dir; pH 6,0'da net yükü ≈ 0.` },
    { id: `u-amino-04`, z: 1, m: `Alanin, glisin ve valinin her biri yalnız bir kez kullanılarak kaç farklı tripeptit yazılabilir?`,
      s: [`2`, `3`, `4`, `6`, `27`], d: 3,
      c: `Üç farklı amino asidin dizilişi 3! = 6'dır (N-ucu → C-ucu yönü önemlidir). Tekrara izin verilseydi 3^3 = 27 olurdu.` },
    { id: `u-amino-05`, z: 2, m: `α-heliks ikincil yapısını kararlı kılan temel etkileşim aşağıdakilerden hangisidir?`,
      s: [`Disülfit köprüleri`, `Yan zincirler arasındaki iyonik etkileşimler`, `Hidrofobik etkileşimler`, `Peptit bağlarının hidrolizi`, `Omurgadaki C=O ile dört kalıntı ötedeki N–H arasındaki hidrojen bağları`], d: 4,
      c: `α-helikste her C=O grubu, dizide dört kalıntı ötedeki amino asidin N–H grubuyla hidrojen bağı yapar; yan zincirler sarmalın dışına yönelir.` },
    { id: `u-amino-06`, z: 2, m: `Proteinlerle ilgili,`, o: [`Peptit bağı kısmi çift bağ karakteri taşır ve düzlemseldir.`, `Denatürasyon proteinin birincil yapısını bozar.`, `Disülfit köprüleri sistein kalıntıları arasında oluşur.`], k: `yargılarından hangileri doğrudur?`,
      s: [`Yalnız I`, `Yalnız II`, `I ve II`, `I ve III`, `II ve III`], d: 3,
      c: `I ve III doğrudur. Denatürasyon kovalent peptit bağlarını koparmaz; birincil yapı korunur, üç boyutlu yapı bozulur (II yanlış).` }
  ]
});

HZ.konuTanim({
  id: 'u-enzim', alan: 'biyokimya', ad: 'Enzimler ve enzim kinetiği',
  giris: `Enzim katalizi, Michaelis–Menten kinetiği, K_m, V_{maks}, k_{kat}, katalitik verim, Lineweaver–Burk grafiği ve inhibisyon türleri.`,
  ozet: [
    { b: `Michaelis–Menten`, m: [
      `v = [[V_{maks}[S]|K_m + [S]]]; K_m, hızın V_{maks}/2 olduğu substrat derişimidir. Küçük K_m yüksek ilgiyi gösterir.`,
      `k_{kat} = [[V_{maks}|[E]_t]] (dönüşüm sayısı); katalitik verim [[k_{kat}|K_m]], difüzyon sınırı ≈ 10^8–10^9 M^{-1}s^{-1}.`,
      `Lineweaver–Burk: [[1|v]] = [[K_m|V_{maks}]] · [[1|[S]]] + [[1|V_{maks}]]; y-kesimi [[1|V_{maks}]], x-kesimi −[[1|K_m]].`
    ] },
    { b: `İnhibisyon ve düzenleme`, m: [
      `Yarışmalı: inhibitör aktif bölgeye bağlanır; görünür K_m artar (K_m(1 + [[[I]|K_i]])), V_{maks} değişmez. Yüksek [S] inhibisyonu yener.`,
      `Yarışmasız (karışık olmayan, non-kompetitif): V_{maks} düşer, K_m değişmez. Yarı yarışmalı (ankompetitif): ikisi de düşer.`,
      `Enzimler aktivasyon enerjisini düşürür; ileri ve geri tepkimeyi aynı oranda hızlandırır, denge sabitini değiştirmez.`,
      `Allosterik enzimler sigmoidal kinetik gösterir; sıcaklık ve pH'ye bağlı en uygun aktivite vardır.`
    ] }
  ],
  formuller: [
    [`Michaelis–Menten`, `v = [[V_{maks}[S]|K_m + [S]]]`],
    [`Lineweaver–Burk`, `[[1|v]] = [[K_m|V_{maks}]] [[1|[S]]] + [[1|V_{maks}]]`],
    [`Dönüşüm sayısı`, `k_{kat} = [[V_{maks}|[E]_t]]`],
    [`Yarışmalı inhibisyon`, `K_m' = K_m(1 + [[[I]|K_i]])`]
  ],
  tuzaklar: [
    `[S] = K_m iken v = V_{maks}/2; [S] = 3K_m iken v = 0,75V_{maks} (doğrusal değil).`,
    `Yarışmalı inhibitör V_{maks}'ı değiştirmez; yalnız ona ulaşmak için gereken [S]'yi artırır.`,
    `Enzim K'yi değiştirmez; dengeye ulaşma süresini kısaltır.`
  ],
  kartlar: [
    [`K_m'nin tanımı?`, `v = V_{maks}/2 iken [S]`],
    [`Katalitik verim ölçüsü?`, `[[k_{kat}|K_m]]`],
    [`Yarışmalı inhibitör K_m'yi nasıl etkiler?`, `Artırır (V_{maks} aynı)`],
    [`Lineweaver–Burk y-kesimi?`, `[[1|V_{maks}]]`],
    [`Non-kompetitif inhibisyon V_{maks}'ı?`, `Düşürür`],
    [`Enzim denge sabitini değiştirir mi?`, `Hayır`]
  ],
  ornekler: [
    { m: `Bir enzim için K_m = 2,0 mM, V_{maks} = 50 µM/dk. K_i = 0,50 mM olan yarışmalı bir inhibitör 1,0 mM derişimde bulunuyor. [S] = 2,0 mM iken inhibitörsüz ve inhibitörlü hızları bulunuz.`,
      a: [`İnhibitörsüz: v = [[50 × 2,0|2,0 + 2,0]] = 25 µM/dk.`, `K_m' = 2,0(1 + [[1,0|0,50]]) = 6,0 mM.`, `İnhibitörlü: v = [[50 × 2,0|6,0 + 2,0]] = 12,5 µM/dk.`],
      c: `25 ve 12,5 µM/dk` }
  ],
  sorular: [
    { id: `u-enzim-01`, z: 1, m: `Michaelis–Menten kinetiğine uyan bir enzimde substrat derişimi K_m'nin 3 katıdır.<br>Tepkime hızı V_{maks}'ın kaçta kaçıdır?`,
      s: [`0,25 V_{maks}`, `0,33 V_{maks}`, `0,50 V_{maks}`, `0,67 V_{maks}`, `0,75 V_{maks}`], d: 4,
      c: `v = [[V_{maks} × 3K_m|K_m + 3K_m]] = [[3|4]]V_{maks} = 0,75V_{maks}.` },
    { id: `u-enzim-02`, z: 2, m: `Bir enzimin Lineweaver–Burk grafiği doğrusunun y-kesimi 0,050 dk/µM, x-kesimi −0,25 µM^{-1}'dir.<br>Enzimin K_m değeri kaç µM'dir?`,
      s: [`0,25`, `4,0`, `5,0`, `20`, `50`], d: 1,
      c: `x-kesimi −[[1|K_m]] = −0,25 → K_m = 4,0 µM. (y-kesiminden V_{maks} = 20 µM/dk bulunur.)` },
    { id: `u-enzim-03`, z: 2, m: `1,0 * 10^{-6} M toplam enzim derişiminde ölçülen V_{maks} = 2,0 * 10^{-4} M/s'dir.<br>Enzimin dönüşüm sayısı (k_{kat}) kaç s^{-1}'dir?`,
      s: [`2,0 * 10^{-10}`, `2,0 * 10^{-2}`, `2,0 * 10^{2}`, `5,0 * 10^{3}`, `2,0 * 10^{4}`], d: 2,
      c: `k_{kat} = [[V_{maks}|[E]_t]] = [[2,0 * 10^{-4}|1,0 * 10^{-6}]] = 2,0 * 10^2 s^{-1}: her enzim molekülü saniyede 200 substratı dönüştürür.` },
    { id: `u-enzim-04`, z: 2, m: `Yarışmalı (kompetitif) bir inhibitör ortama eklendiğinde enzimin görünür K_m ve V_{maks} değerleri nasıl değişir?`,
      s: [`K_m artar, V_{maks} değişmez`, `K_m değişmez, V_{maks} azalır`, `İkisi de azalır`, `İkisi de artar`, `K_m azalır, V_{maks} artar`], d: 0,
      c: `İnhibitör substratla aynı bölge için yarışır: aynı hıza ulaşmak için daha çok substrat gerekir (K_m artar); çok yüksek [S]'de inhibitör tamamen yerinden edilir (V_{maks} aynı).` },
    { id: `u-enzim-05`, z: 2, m: `Bir enzimin farklı substratlara karşı katalitik verimliliğini karşılaştırmak için en uygun büyüklük aşağıdakilerden hangisidir?`,
      s: [`K_m`, `V_{maks}`, `k_{kat}`, `[[k_{kat}|K_m]]`, `[S]`], d: 3,
      c: `[[k_{kat}|K_m]], düşük substrat derişiminde enzim ile substratın buluşup ürün verme hız sabitidir; hem ilgiyi hem dönüşüm hızını içerir.` },
    { id: `u-enzim-06`, z: 2, m: `Enzimlerle ilgili,`, o: [`K_m değeri küçük olan enzimin substratına ilgisi daha yüksektir.`, `Yarışmasız (non-kompetitif) inhibisyon V_{maks}'ı düşürür.`, `Enzimler ileri ve geri tepkimeleri aynı oranda hızlandırır.`], k: `yargılarından hangileri doğrudur?`,
      s: [`Yalnız I`, `I ve II`, `I ve III`, `II ve III`, `I, II ve III`], d: 4,
      c: `Üçü de doğrudur. Yarışmasız inhibitör enzimin bir kısmını etkisizleştirir (V_{maks} düşer). Katalizör olarak enzim iki yönün aktivasyon enerjisini aynı miktarda düşürür; K değişmez.` }
  ]
});

HZ.konuTanim({
  id: 'u-karbonhidrat', alan: 'biyokimya', ad: 'Karbonhidratlar',
  giris: `Monosakkaritler, D/L ve Fischer izdüşümü, halkalı yapılar ve anomerler, mutarotasyon, indirgen şekerler, glikozit bağları ve polisakkaritler.`,
  ozet: [
    { b: `Monosakkaritler`, m: [
      `Aldoz ve ketoz; karbon sayısına göre trioz, pentoz, heksoz. D/L, Fischer izdüşümünde karbonilden en uzak kiral karbondaki –OH'nin yönüne göre belirlenir.`,
      `Açık zincirli aldoheksozda 4 kiral karbon vardır: 2^4 = 16 stereoizomer (8 D, 8 L). Tek kiral merkezde farklı olan diastereomerler epimerdir (glikoz–mannoz C2, glikoz–galaktoz C4).`,
      `Halkalaşma: C5–OH karbonile katılır, piranoz (altı üyeli) hemiasetali oluşur; C1 anomerik karbondur (α ve β). Çözeltide α ⇌ β dönüşümü mutarotasyondur.`
    ] },
    { b: `Disakkaritler ve polisakkaritler`, m: [
      `Serbest hemiasetal taşıyan şekerler indirgendir (Tollens, Fehling, Benedict pozitif): glikoz, fruktoz, maltoz, laktoz. Sakkaroz (α1→β2) indirgen değildir.`,
      `Maltoz α(1→4), sellobiyoz β(1→4), laktoz galaktoz–glikoz β(1→4).`,
      `Nişasta: amiloz α(1→4) doğrusal, amilopektin ayrıca α(1→6) dallanma; glikojen daha sık dallanır. Selüloz β(1→4): düz zincirler H bağlarıyla lif oluşturur; insan enzimleri parçalayamaz.`
    ] }
  ],
  formuller: [
    [`Stereoizomer sayısı`, `2^n (n kiral karbon)`],
    [`Mutarotasyon dengesi`, `[α]_{denge} = x_α[α]_α + x_β[α]_β`]
  ],
  tuzaklar: [
    `Sakkarozda iki anomerik karbon da glikozit bağına katılmıştır; indirgen değildir.`,
    `α ve β anomerler enantiyomer değil, diastereomerdir.`,
    `D-glikozun C2 epimeri mannoz, C4 epimeri galaktozdur.`
  ],
  kartlar: [
    [`Aldoheksozun açık zincirli stereoizomer sayısı?`, `16`],
    [`İndirgen olmayan yaygın disakkarit?`, `Sakkaroz`],
    [`Selülozdaki bağ?`, `β(1→4)`],
    [`Amilopektinin dallanma bağı?`, `α(1→6)`],
    [`Glikozun anomerik karbonu?`, `C1`],
    [`D-glikozun C2 epimeri?`, `D-mannoz`]
  ],
  ornekler: [
    { m: `Saf α-D-glikopiranozun özgül çevirmesi +112°, β-anomerinin +18,7°'dir. Mutarotasyon dengesinde değer +52,7° ölçülüyor. Dengedeki β oranını bulunuz.`,
      a: [`52,7 = 112(1 − x) + 18,7x.`, `93,3x = 59,3 → x = 0,636.`],
      c: `%64 β (β-anomerde bütün büyük gruplar ekvatoryal)` }
  ],
  sorular: [
    { id: `u-karb-01`, z: 1, m: `Açık zincirli bir aldoheksozun kaç stereoizomeri vardır?`,
      s: [`4`, `8`, `16`, `32`, `64`], d: 2,
      c: `Aldoheksozda C2, C3, C4 ve C5 kiraldir: 2^4 = 16 stereoizomer (8'i D, 8'i L serisi).` },
    { id: `u-karb-02`, z: 1, m: `Aşağıdaki şekerlerden hangisi Fehling ayıracını indirgemez?`,
      s: [`Glikoz`, `Fruktoz`, `Maltoz`, `Laktoz`, `Sakkaroz`], d: 4,
      c: `Sakkarozda glikozun C1'i ile fruktozun C2'si bağa katılmıştır; açılabilen hemiasetal kalmaz. Fruktoz bazik ortamda enediol üzerinden aldoza dönüşerek testi verir.` },
    { id: `u-karb-03`, z: 1, m: `Selülozu oluşturan glikoz birimleri arasındaki bağ aşağıdakilerden hangisidir?`,
      s: [`α(1→4)`, `β(1→4)`, `α(1→6)`, `α1→β2`, `β(1→6)`], d: 1,
      c: `Selüloz β(1→4) bağlı düz zincirlerdir; komşu zincirler hidrojen bağlarıyla sağlam lifler oluşturur. α(1→4) nişasta ve glikojende bulunur.` },
    { id: `u-karb-04`, z: 2, m: `α-D-glikopiranozun özgül çevirmesi +112°, β-D-glikopiranozunki +18,7°'dir. Glikoz çözeltisi mutarotasyon dengesine ulaştığında özgül çevirme +52,7° oluyor.<br>Dengede β-anomerin yüzdesi yaklaşık kaçtır?`,
      s: [`%25`, `%36`, `%50`, `%64`, `%75`], d: 3,
      c: `52,7 = 112(1 − x) + 18,7x → x = [[112 − 52,7|112 − 18,7]] = [[59,3|93,3]] = 0,64. β-anomerde bütün –OH grupları ekvatoryal olduğundan daha kararlıdır.` },
    { id: `u-karb-05`, z: 2, m: `D-glikozun yalnız C2'sindeki konfigürasyonu ters olan epimeri aşağıdakilerden hangisidir?`,
      s: [`D-mannoz`, `D-galaktoz`, `D-fruktoz`, `L-glikoz`, `D-alloz`], d: 0,
      c: `D-mannoz, D-glikozun C2 epimeridir. D-galaktoz C4 epimeri, L-glikoz ise enantiyomeridir (bütün kiral merkezler ters).` },
    { id: `u-karb-06`, z: 2, m: `Karbonhidratlarla ilgili,`, o: [`Glikozun piranoz hâlinde C1 anomerik karbondur.`, `Amilopektinin dallanma noktalarında α(1→6) bağları vardır.`, `Laktoz indirgen olmayan bir disakkarittir.`], k: `yargılarından hangileri doğrudur?`,
      s: [`Yalnız I`, `I ve II`, `I ve III`, `II ve III`, `I, II ve III`], d: 1,
      c: `I ve II doğrudur. Laktozun glikoz biriminde serbest hemiasetal bulunur; indirgen bir şekerdir (III yanlış).` }
  ]
});

HZ.konuTanim({
  id: 'u-lipit', alan: 'biyokimya', ad: 'Lipitler',
  giris: `Yağ asitleri ve omega gösterimi, trigliseritler, sabunlaşma sayısı, iyot sayısı, fosfolipitler, steroidler ve biyolojik zarlar.`,
  ozet: [
    { b: `Yağ asitleri ve trigliseritler`, m: [
      `Doymuş yağ asitleri düz zincirle sıkı istiflenir (yüksek erime noktası); cis çift bağ zinciri büker, erime noktasını düşürür. Stearik (18:0) > oleik (18:1) > linoleik (18:2).`,
      `ω gösterimi son çift bağın metil ucundan uzaklığını verir: linoleik asit (cis-9,12) ω-6, α-linolenik asit ω-3.`,
      `Sabunlaşma sayısı = 1 g yağı sabunlaştıran KOH'un mg'ı = [[3 × 56 100|M_{yağ}]] (trigliserit). İyot sayısı = 100 g yağa katılan {I2}'nin gramı: doymamışlığın ölçüsü.`,
      `Hidrojenleme çift bağları doyurur, erime noktasını yükseltir (margarin); kısmi hidrojenleme trans yağ oluşturabilir.`
    ] },
    { b: `Zar lipitleri ve steroidler`, m: [
      `Fosfolipitler amfipatiktir: polar fosfat başı ve iki apolar kuyruk; suda kuyruklar içe dönük çift tabaka oluşturur.`,
      `Sabun (yağ asidi tuzu) misel yapar: apolar kuyruklar içte, iyonik başlar suya dönüktür.`,
      `Steroidler dört kaynaşmış halka (üç altı, bir beş üyeli) taşır: kolesterol, safra asitleri, eşey hormonları.`
    ] }
  ],
  formuller: [
    [`Sabunlaşma sayısı`, `SS = [[3 × 56 100|M]] mg KOH/g`],
    [`İyot sayısı`, `İS = [[n_{C=C} × 253,8 × 100|M]]`]
  ],
  tuzaklar: [
    `Trigliseritte üç ester olduğundan sabunlaşma 3 mol KOH harcar.`,
    `İyot sayısı 100 g yağ için verilir; 1 g için değil.`,
    `Sabunlaşma (bazik hidroliz) geri dönüşsüzdür: karboksilat bir daha alkolle tepkimeye girmez.`
  ],
  kartlar: [
    [`Linoleik asidin ω sınıfı?`, `ω-6`],
    [`Cis çift bağ erime noktasını nasıl etkiler?`, `Düşürür`],
    [`İyot sayısı neyi ölçer?`, `Doymamışlığı`],
    [`Fosfolipitlerin suda oluşturduğu yapı?`, `Çift tabaka`],
    [`Steroid iskeleti?`, `Dört kaynaşmış halka`],
    [`Sabunlaşmada trigliserit başına KOH?`, `3 mol`]
  ],
  ornekler: [
    { m: `Ortalama molar kütlesi 860 g/mol olan bir trigliseritin sabunlaşma sayısını ve yağ asidi zincirlerinde ortalama iki çift bağ varsa iyot sayısını bulunuz.`,
      a: [`SS = [[3 × 56 100|860]] = 196 mg KOH/g.`, `Molekül başına 3 × 2 = 6 C=C: İS = [[6 × 253,8 × 100|860]] = 177.`],
      c: `SS ≈ 196; İS ≈ 177` }
  ],
  sorular: [
    { id: `u-lipit-01`, z: 2, m: `Tristearinin (gliseril tristearat) molar kütlesi 891,5 g/mol'dür.<br>Sabunlaşma sayısı (mg KOH/g) yaklaşık kaçtır? (KOH: 56,11 g/mol)`,
      s: [`62,9`, `126`, `189`, `252`, `566`], d: 2,
      c: `1 g = [[1|891,5]] mol; 3 mol KOH gerekir: [[3 × 56,11 × 1000|891,5]] = 189 mg KOH/g. (Üç ester unutulursa 62,9 bulunur.)` },
    { id: `u-lipit-02`, z: 2, m: `Trioleinin (gliseril trioleat; her oleik zincirde bir C=C) molar kütlesi 885,4 g/mol'dür.<br>İyot sayısı yaklaşık kaçtır? ({I2}: 253,8 g/mol)`,
      s: [`14,3`, `28,7`, `43,0`, `57,3`, `86,0`], d: 4,
      c: `Molekülde 3 C=C: 885,4 g yağ 3 × 253,8 = 761,4 g {I2} katar. 100 g için [[761,4 × 100|885,4]] = 86,0.` },
    { id: `u-lipit-03`, z: 1, m: `Stearik asit (18:0), oleik asit (18:1, cis-9) ve linoleik asidin (18:2, cis-9,12) erime noktalarının büyükten küçüğe sıralanışı aşağıdakilerden hangisidir?`,
      s: [`Stearik > oleik > linoleik`, `Linoleik > oleik > stearik`, `Oleik > stearik > linoleik`, `Stearik > linoleik > oleik`, `Üçü eşittir`], d: 0,
      c: `Her cis çift bağ zincire bükülme getirir ve sıkı istiflenmeyi bozar: çift bağ sayısı arttıkça erime noktası düşer (69 °C, 13 °C, −5 °C).` },
    { id: `u-lipit-04`, z: 1, m: `Linoleik asidin (18 karbonlu, cis-9 ve cis-12 çift bağlı) omega sınıfı aşağıdakilerden hangisidir?`,
      s: [`ω-3`, `ω-6`, `ω-7`, `ω-9`, `ω-12`], d: 1,
      c: `Metil ucundan sayılırsa son çift bağ C12–C13 arasındadır: 18 − 12 = 6 → ω-6.` },
    { id: `u-lipit-05`, z: 2, m: `Fosfolipitlerin suda kendiliğinden çift tabaka oluşturmasının temel nedeni aşağıdakilerden hangisidir?`,
      s: [`Kovalent bağlarla birbirine bağlanmaları`, `Tamamen apolar olmaları`, `Tamamen polar olmaları`, `Polar bir baş ve apolar kuyruklar taşıyan amfipatik yapıları`, `Suda iyonlaşarak çökmeleri`], d: 3,
      c: `Hidrofobik kuyruklar sudan kaçarak birbirine yönelir, polar başlar suyla etkileşir; çift tabaka bu iki eğilimi aynı anda karşılar (hidrofobik etki).` },
    { id: `u-lipit-06`, z: 2, m: `Lipitlerle ilgili,`, o: [`Doymamış yağların hidrojenlenmesi erime noktalarını yükseltir.`, `Kolesterol bir trigliserittir.`, `Trigliseritlerin sabunlaşması geri dönüşlü bir dengedir.`], k: `yargılarından hangileri doğrudur?`,
      s: [`Yalnız I`, `Yalnız II`, `I ve II`, `I ve III`, `I, II ve III`], d: 0,
      c: `Yalnız I doğrudur. Kolesterol bir steroittir. Sabunlaşma geri dönüşsüzdür: oluşan karboksilat alkolle esterleşmez.` }
  ]
});

HZ.konuTanim({
  id: 'u-nukleik', alan: 'biyokimya', ad: 'Nükleik asitler',
  giris: `Nükleotitlerin yapısı, pürin ve pirimidin bazları, fosfodiester bağı, DNA çift sarmalı, baz eşleşmesi, Chargaff kuralları, erime sıcaklığı ve 260 nm soğurması.`,
  ozet: [
    { b: `Yapı`, m: [
      `Nükleotit = azotlu baz + pentoz + fosfat. DNA'da 2'-deoksiriboz ve timin, RNA'da riboz ve urasil bulunur.`,
      `Pürinler adenin (A) ve guanin (G); pirimidinler sitozin (C), timin (T), urasil (U).`,
      `Nükleotitler 3'-5' fosfodiester bağlarıyla bağlanır; diziler 5' → 3' yönünde yazılır.`
    ] },
    { b: `Çift sarmal`, m: [
      `İki iplik antiparaleldir; A–T iki, G–C üç hidrojen bağı yapar. Chargaff: [A] = [T], [G] = [C], pürin = pirimidin.`,
      `GC oranı arttıkça erime sıcaklığı (T_m) yükselir.`,
      `Bazlar 260 nm'de soğurur; çift zincirli DNA için A_{260} = 1,0 ≈ 50 µg/mL. Çift sarmal açılınca soğurma artar (hiperkromik etki).`,
      `Tamamlayıcı iplik ters yönde yazılır: 5'-AGCT-3''ün tamamlayıcısı 5'-AGCT-3''tür (palindromik).`
    ] }
  ],
  formuller: [
    [`Chargaff`, `%A = %T; %G = %C; %A + %G = %50`],
    [`H bağı sayısı`, `2 × (A–T çifti) + 3 × (G–C çifti)`],
    [`dsDNA derişimi`, `c (µg/mL) = 50 × A_{260}`]
  ],
  tuzaklar: [
    `Tamamlayıcı ipliği 5' → 3' yazarken diziyi ters çevirmeyi unutma.`,
    `RNA tek iplikli olduğundan Chargaff eşitlikleri genellikle geçerli değildir.`,
    `Erime sıcaklığını H bağı sayısı kadar baz istiflenmesi de belirler; ama GC oranı iyi bir göstergedir.`
  ],
  kartlar: [
    [`G–C çiftinde kaç H bağı var?`, `3`],
    [`RNA'da timin yerine?`, `Urasil`],
    [`DNA iplikleri paralel mi?`, `Hayır, antiparalel`],
    [`%30 A içeren dsDNA'da %G?`, `%20`],
    [`dsDNA'da A_{260} = 1 kaç µg/mL?`, `≈ 50`],
    [`Pürin bazları?`, `Adenin, guanin`]
  ],
  ornekler: [
    { m: `Çift zincirli bir DNA örneğinin %18'i adenindir. Diğer bazların yüzdelerini bulunuz. 100 baz çiftlik bir bölgede kaç hidrojen bağı vardır?`,
      a: [`%T = %18; %G = %C = [[100 − 36|2]] = %32.`, `100 baz çifti 200 bazdır: A + T = 200 × 0,36 = 72 baz → 36 A–T çifti; G + C = 128 baz → 64 G–C çifti.`, `H bağı = 2(36) + 3(64) = 72 + 192 = 264.`],
      c: `T %18, G %32, C %32; 264 H bağı` }
  ],
  sorular: [
    { id: `u-nuk-01`, z: 1, m: `Çift zincirli bir DNA örneğindeki bazların %22'si adenindir.<br>Guaninin yüzdesi kaçtır?`,
      s: [`%22`, `%28`, `%44`, `%56`, `%78`], d: 1,
      c: `%A = %T = 22 → A + T = %44; G + C = %56 → %G = %28 (Chargaff).` },
    { id: `u-nuk-02`, z: 2, m: `5'-ATGCGC-3' dizisi tamamlayıcı ipliğiyle çift sarmal oluşturuyor.<br>Bu kısa çift sarmalda toplam kaç hidrojen bağı vardır?`,
      s: [`12`, `14`, `16`, `18`, `20`], d: 2,
      c: `İki A–T çifti (2 × 2 = 4) ve dört G–C çifti (4 × 3 = 12): toplam 16 hidrojen bağı.` },
    { id: `u-nuk-03`, z: 2, m: `5'-AGCTTA-3' DNA dizisinin tamamlayıcı ipliği 5' → 3' yönünde aşağıdakilerden hangisidir?`,
      s: [`5'-TCGAAT-3'`, `5'-AGCTTA-3'`, `5'-UCGAAU-3'`, `5'-TAAGCT-3'`, `5'-ATTCGA-3'`], d: 3,
      c: `Eşleşen bazlar 3'-TCGAAT-5' sırasındadır; antiparalel iplik 5' ucundan okununca 5'-TAAGCT-3' olur. Urasil RNA'ya aittir.` },
    { id: `u-nuk-04`, z: 2, m: `Aynı uzunluktaki çift zincirli DNA örneklerinin GC yüzdeleri aşağıda verilmiştir.<br>Erime sıcaklığı (T_m) en yüksek olan hangisidir?`,
      s: [`%30 GC`, `%38 GC`, `%45 GC`, `%51 GC`, `%62 GC`], d: 4,
      c: `G–C çiftleri üç hidrojen bağı yapar ve istiflenme etkileşimleri daha güçlüdür; GC oranı en yüksek örneği ayırmak en çok ısı gerektirir.` },
    { id: `u-nuk-05`, z: 1, m: `Saf çift zincirli bir DNA çözeltisinin 1,00 cm küvetteki 260 nm absorbansı 0,50'dir.<br>DNA derişimi kaç µg/mL'dir? (dsDNA için A_{260} = 1,0 ≈ 50 µg/mL)`,
      s: [`25`, `33`, `40`, `50`, `100`], d: 0,
      c: `c = 50 × 0,50 = 25 µg/mL. (33 ve 40 µg/mL, tek iplikli DNA ve RNA için kullanılan katsayılardır.)` },
    { id: `u-nuk-06`, z: 2, m: `Nükleik asitlerle ilgili,`, o: [`RNA'da timin yerine urasil bulunur.`, `DNA'nın iki ipliği birbirine paraleldir.`, `Pürin bazları adenin ve guanindir.`], k: `yargılarından hangileri doğrudur?`,
      s: [`Yalnız I`, `Yalnız III`, `I ve III`, `II ve III`, `I, II ve III`], d: 2,
      c: `I ve III doğrudur. İplikler antiparaleldir: biri 5' → 3', diğeri 3' → 5' yönündedir (II yanlış).` }
  ]
});

HZ.konuTanim({
  id: 'u-metabolizma', alan: 'biyokimya', ad: 'Biyoenerjetik ve metabolizma',
  giris: `ATP hidrolizi ve eşleşmiş tepkimeler, ΔG ile ΔG°' ilişkisi, biyolojik redoks ve NADH, glikoliz, sitrik asit döngüsü ve oksidatif fosforilasyonun enerji dengesi.`,
  ozet: [
    { b: `Biyoenerjetik`, m: [
      `ATP + {H2O} → ADP + {P_i}: ΔG°' ≈ −30,5 kJ/mol. Hücre koşullarında ΔG çok daha negatiftir (≈ −50 kJ/mol): ΔG = ΔG°' + RT ln Q.`,
      `Eşleşmiş tepkimelerde ΔG'ler toplanır: endergonik bir basamak ATP hidroliziyle birleşince istemli olur.`,
      `Redoks: ΔG°' = −nFΔE°'. NAD^+/NADH −0,32 V, {O2}/{H2O} +0,82 V: NADH'nin oksijenle yükseltgenmesi ≈ −220 kJ/mol.`
    ] },
    { b: `Yollar`, m: [
      `Glikoliz (sitoplazma, anaerobik olabilir): glikoz → 2 piruvat + net 2 ATP + 2 NADH.`,
      `Piruvat → asetil-KoA → sitrik asit döngüsü (mitokondri): her asetil için 3 NADH, 1 {FADH2}, 1 GTP, 2 {CO2}.`,
      `Oksidatif fosforilasyon: NADH başına ≈ 2,5, {FADH2} başına ≈ 1,5 ATP; glikoz başına toplam ≈ 30–32 ATP.`,
      `Oksijen yokken NAD^+ yenilenmesi fermentasyonla sağlanır (laktat ya da etanol).`
    ] }
  ],
  formuller: [
    [`Gibbs (hücre koşulu)`, `ΔG = ΔG°' + RT ln Q`],
    [`Biyolojik redoks`, `ΔG°' = −nFΔE°'`],
    [`Eşleşme`, `ΔG_{toplam} = ΣΔG_i`]
  ],
  tuzaklar: [
    `ΔG°' standart koşulları (pH 7) anlatır; hücredeki gerçek yönü ΔG belirler.`,
    `Glikolizde brüt 4, net 2 ATP oluşur (2 ATP başta harcanır).`,
    `Glikoliz oksijen gerektirmez; sitrik asit döngüsü ve oksidatif fosforilasyon aerobiktir.`
  ],
  kartlar: [
    [`ATP hidrolizinin ΔG°'?`, `≈ −30,5 kJ/mol`],
    [`Glikolizin net ATP kazancı?`, `2`],
    [`NADH başına ATP (yaklaşık)?`, `2,5`],
    [`NAD^+/NADH standart potansiyeli?`, `−0,32 V`],
    [`Glikoz başına toplam ATP (güncel tahmin)?`, `≈ 30–32`],
    [`Fermentasyonun işlevi?`, `NAD^+'yı yenilemek`]
  ],
  ornekler: [
    { m: `37 °C'de [ATP] = 5,0 mM, [ADP] = 0,50 mM, [{P_i}] = 5,0 mM iken ATP hidrolizinin ΔG değerini bulunuz. (ΔG°' = −30,5 kJ/mol; ln(5,0 * 10^{-4}) = −7,60)`,
      a: [`Q = [[(5,0 * 10^{-4})(5,0 * 10^{-3})|5,0 * 10^{-3}]] = 5,0 * 10^{-4}.`, `RT ln Q = 8,314 × 310 × (−7,60) = −19 600 J.`, `ΔG = −30,5 − 19,6 = −50,1 kJ/mol.`],
      c: `ΔG ≈ −50 kJ/mol` }
  ],
  sorular: [
    { id: `u-meta-01`, z: 2, m: `Glikoz + {P_i} → glikoz-6-fosfat + {H2O} için ΔG°' = +13,8 kJ/mol; ATP + {H2O} → ADP + {P_i} için ΔG°' = −30,5 kJ/mol'dür.<br>Glikoz + ATP → glikoz-6-fosfat + ADP eşleşmiş tepkimesinin ΔG°' değeri kaç kJ/mol'dür?`,
      s: [`−44,3`, `−16,7`, `+13,8`, `+16,7`, `+44,3`], d: 1,
      c: `ΔG'ler toplanır: +13,8 + (−30,5) = −16,7 kJ/mol. Endergonik fosforlanma ATP hidroliziyle istemli hâle gelir (heksokinaz).` },
    { id: `u-meta-02`, z: 2, m: `NADH'nin oksijenle yükseltgenmesi: ½{O2} + NADH + {H^+} → {H2O} + NAD^+. Standart potansiyeller: NAD^+/NADH −0,32 V; {O2}/{H2O} +0,82 V.<br>Bu tepkimenin ΔG°' değeri yaklaşık kaç kJ/mol'dür? (F = 96 485 C/mol)`,
      s: [`−440`, `−330`, `−220`, `−110`, `+220`], d: 2,
      c: `ΔE°' = 0,82 − (−0,32) = 1,14 V; n = 2: ΔG°' = −2 × 96 485 × 1,14 = −220 000 J ≈ −220 kJ/mol.` },
    { id: `u-meta-03`, z: 1, m: `Bir glikoz molekülünün glikolizle iki piruvata dönüşümünde net kaç ATP kazanılır?`,
      s: [`2`, `4`, `6`, `30`, `38`], d: 0,
      c: `Hazırlık evresinde 2 ATP harcanır, kazanç evresinde 4 ATP üretilir: net 2 ATP (ve 2 NADH).` },
    { id: `u-meta-04`, z: 3, m: `37 °C'de [ATP] = 5,0 mM, [ADP] = 0,50 mM ve [{P_i}] = 5,0 mM'dir. ATP hidrolizi için ΔG°' = −30,5 kJ/mol'dür.<br>Bu koşullarda ATP hidrolizinin ΔG değeri yaklaşık kaç kJ/mol'dür? (R = 8,314 J/(mol * K); ln(5,0 * 10^{-4}) = −7,60)`,
      s: [`−69,7`, `−60,0`, `−55,0`, `−50,1`, `−30,5`], d: 3,
      c: `Q = [[[ADP][P_i]|[ATP]]] = [[(5,0 * 10^{-4})(5,0 * 10^{-3})|5,0 * 10^{-3}]] = 5,0 * 10^{-4}. ΔG = −30,5 + 8,314 × 10^{-3} × 310 × (−7,60) = −30,5 − 19,6 = −50,1 kJ/mol.` },
    { id: `u-meta-05`, z: 1, m: `Glikozun tamamen {CO2} ve suya yükseltgenmesi sonucunda glikoz başına yaklaşık kaç ATP üretildiği kabul edilir (güncel tahmin)?`,
      s: [`2`, `4`, `12`, `20`, `30–32`], d: 4,
      c: `Glikoliz (2 ATP, 2 NADH), piruvat dehidrogenaz (2 NADH), sitrik asit döngüsü (2 GTP, 6 NADH, 2 {FADH2}); NADH ≈ 2,5 ve {FADH2} ≈ 1,5 ATP ile toplam ≈ 30–32 ATP.` },
    { id: `u-meta-06`, z: 2, m: `Metabolizmayla ilgili,`, o: [`Eşleşmiş tepkimelerde toplam ΔG, tek tek basamakların ΔG'lerinin toplamıdır.`, `NADH'nin oksijenle yükseltgenmesi endergoniktir.`, `Glikoliz yalnız aerobik koşullarda yürür.`], k: `yargılarından hangileri doğrudur?`,
      s: [`Yalnız I`, `Yalnız II`, `I ve II`, `I ve III`, `I, II ve III`], d: 0,
      c: `Yalnız I doğrudur. NADH'nin yükseltgenmesi kuvvetle ekzergoniktir (≈ −220 kJ/mol). Glikoliz oksijen gerektirmez; anaerobik koşulda fermentasyonla sürer.` }
  ]
});
