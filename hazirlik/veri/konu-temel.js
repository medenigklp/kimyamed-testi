/* ÖABT · Temel Kimya (16 soru) */
HZ.konuTanim({
  id: 't-madde', alan: 'temel', ad: 'Madde, karışımlar, ayırma ve laboratuvar güvenliği',
  giris: `Saf madde-karışım ayrımı, ayırma yöntemlerinin dayandığı özellikler, ekstraksiyon hesabı ve GHS piktogramları.`,
  ozet: [
    { b: `Madde sınıfları`, m: [
      `Saf madde: element ya da bileşik; belirli erime-kaynama noktası vardır. Bileşikte bileşenler sabit kütle oranındadır ve bileşenlerin özelliklerini taşımaz.`,
      `Karışım: bileşim değişkendir, bileşenler kendi özelliklerini korur. Homojen karışımın (çözelti, alaşım, hava) her noktası aynı bileşimdedir; heterojen karışımda fazlar ayırt edilir.`,
      `Süspansiyon (katı-sıvı), emülsiyon (sıvı-sıvı), aerosol (sıvı/katı-gaz) heterojendir; koloitler (1–1000 nm) Tyndall etkisi gösterir.`
    ] },
    { b: `Ayırma yöntemleri ve dayandığı özellik`, m: [
      `Yoğunluk: ayırma hunisi (karışmayan sıvılar), aktarma, santrifüj. Tanecik boyutu: süzme, diyaliz.`,
      `Kaynama noktası: basit damıtma (uçucu-uçucu olmayan), ayrımsal damıtma (kaynama noktaları yakın sıvılar; kolonda tekrarlanan buharlaşma-yoğuşma).`,
      `Azeotrop karışımlar (etanol-su, kütlece %95,6 etanol) sabit sıcaklıkta kaynar; ayrımsal damıtmayla saf bileşenlerine ayrılamaz.`,
      `Çözünürlük: kristallendirme, ekstraksiyon. Adsorpsiyon: kromatografi. Manyetiklik: mıknatısla ayırma.`
    ] },
    { b: `Ekstraksiyon`, m: [
      `Dağılma katsayısı K = [[C_{organik}|C_{su}]] sabit sıcaklıkta sabittir.`,
      `Aynı toplam hacmi birkaç küçük porsiyona bölmek, tek seferlik ekstraksiyondan daha fazla madde alır.`
    ] },
    { b: `Laboratuvar güvenliği (GHS)`, m: [
      `Alev: yanıcı. Alev üstünde daire: yükseltgen. Patlayan bomba: patlayıcı. Gaz tüpü: basınçlı gaz.`,
      `Kurukafa: akut toksik. Ünlem işareti: tahriş edici, zararlı. Aşındırma (damlalar, el ve yüzey): korozif.`,
      `İnsan silueti üzerinde yıldız: kanserojen, mutajen, solunum hassaslaştırıcı (sağlık tehlikesi). Ölü balık ve ağaç: çevre (sucul ortam) tehlikesi.`,
      `Derişik asit seyreltilirken asit suya, yavaşça ve karıştırılarak eklenir; çeker ocakta çalışılır.`
    ] }
  ],
  formuller: [
    [`Yoğunluk`, `d = [[m|V]]`, `Karışımda hacim korunmuyorsa d = toplam kütle / gerçek hacim.`],
    [`Ekstraksiyon (n porsiyon)`, `kalan kesir = ([[V_{su}|V_{su} + K V_{org}]])^n`, `V_org: her porsiyonun hacmi.`],
    [`Kristallendirme`, `çöken = (S_1 − S_2) × [[su kütlesi|100]]`, `S: g çözünen / 100 g su.`]
  ],
  tuzaklar: [
    `Homojen olmak saf madde olmak demek değildir: alaşımlar ve çözeltiler homojen karışımdır.`,
    `Etanol-su gibi azeotroplar ayrımsal damıtmayla tamamen ayrılamaz.`,
    `Karışımın yoğunluğunu hacim ağırlıklı ortalamayla bulmak, hacim büzülmesi varsa yanlış sonuç verir.`
  ],
  kartlar: [
    [`Alev üstünde daire piktogramı?`, `Yükseltgen (oksitleyici) madde`],
    [`Azeotrop karışım nedir?`, `Sabit bileşimde ve sabit sıcaklıkta kaynayan, buharı sıvıyla aynı bileşimde olan karışım; damıtmayla ayrılamaz.`],
    [`Ayrımsal damıtma hangi karışımlar için kullanılır?`, `Kaynama noktaları birbirine yakın, birbiri içinde çözünen sıvılar.`],
    [`Dağılma katsayısı K neye bağlıdır?`, `Çözünen, çözücü çifti ve sıcaklığa; derişime bağlı değildir (seyreltik çözeltilerde).`],
    [`Kromatografi hangi özelliğe dayanır?`, `Bileşenlerin sabit ve hareketli faza farklı tutunmasına (adsorpsiyon, dağılım).`],
    [`Koloit tanecik boyutu?`, `Yaklaşık 1–1000 nm; ışığı saçar (Tyndall etkisi).`]
  ],
  ornekler: [
    { m: `K = 4 olan bir maddenin 1,00 g'ı 100 mL suda çözünmüştür. Madde, toplam 100 mL organik çözücüyle (a) tek seferde, (b) 2 × 50 mL ile ekstrakte ediliyor. Her durumda organik faza geçen kütleyi bulunuz.`,
      a: [`Tek seferde kalan kesir: [[100|100 + 4 * 100]] = 0,20 → organik faza 0,80 g geçer.`, `İki porsiyonda her adımda kalan kesir: [[100|100 + 4 * 50]] = [[1|3]].`, `İki adım sonra kalan: ([[1|3]])^2 = [[1|9]] ≈ 0,111 → organik faza 0,889 g geçer.`],
      c: `(a) 0,80 g; (b) 0,89 g. Porsiyonlara bölmek daha verimlidir.` },
    { m: `60 mL etanol (d = 0,79 g/mL) ile 40 mL su (d = 1,00 g/mL) karıştırıldığında hacim 96 mL oluyor. Karışımın yoğunluğu kaç g/mL'dir?`,
      a: [`Kütleler: 60 * 0,79 = 47,4 g etanol; 40 g su; toplam 87,4 g.`, `d = [[87,4|96]] = 0,91 g/mL.`],
      c: `0,91 g/mL (hacim ağırlıklı ortalama 0,87 verirdi; büzülme hesaba katılmalı).` }
  ],
  sorular: [
    { id: `t-madde-01`, z: 2, m: `Dağılma katsayısı K = [[C_{organik}|C_{su}]] = 4 olan bir organik maddenin 1,00 g'ı 100 mL suda çözünmüştür. Bu çözelti 25 mL'lik porsiyonlarla 3 kez organik çözücüyle ekstrakte ediliyor.<br>Organik fazlara geçen toplam madde kütlesi kaç gramdır?`,
      s: [`0,750`, `0,800`, `0,875`, `0,900`, `0,938`], d: 2,
      c: `Her ekstraksiyonda suda kalan kesir [[100|100 + 4 * 25]] = 0,5'tir. Üç ekstraksiyon sonra kalan: 0,5^3 = 0,125 g. Organik fazlara geçen 1,00 − 0,125 = 0,875 g. (Tek seferde 75 mL kullanılsaydı yalnız 0,75 g geçerdi.)` },
    { id: `t-madde-02`, z: 1, m: `Ayırma işlemleriyle ilgili,`, o: [`Benzin-su karışımı ayırma hunisiyle ayrılır.`, `Etanol-su karışımı ayrımsal damıtmayla en çok kütlece %95,6 etanol içeren azeotrop bileşimine kadar derişikleştirilebilir.`, `Mürekkepteki boyar maddeler kâğıt kromatografisiyle ayrılabilir.`], k: `yargılarından hangileri doğrudur?`,
      s: [`Yalnız I`, `Yalnız II`, `I ve III`, `II ve III`, `I, II ve III`], d: 4,
      c: `I doğru: benzin ve su karışmaz, yoğunluk farkıyla ayrılır. II doğru: etanol-su kütlece %95,6 etanolde azeotrop oluşturur; damıtmayla bu bileşimin ötesine geçilemez. III doğru: bileşenler sabit faza farklı tutunur.` },
    { id: `t-madde-03`, z: 1, m: `GHS sistemine göre "alev ve altında daire (O)" sembolü taşıyan piktogram, maddenin hangi özelliğini belirtir?`,
      s: [`Yükseltgen olduğunu`, `Yanıcı olduğunu`, `Patlayıcı olduğunu`, `Basınçlı gaz olduğunu`, `Aşındırıcı olduğunu`], d: 0,
      c: `Daire üstünde alev piktogramı yükseltgen (oksitleyici) maddeleri gösterir; bu maddeler yanmayı başlatır veya şiddetlendirir. Yalnız alev yanıcıyı, patlayan bomba patlayıcıyı gösterir.` },
    { id: `t-madde-04`, z: 1, m: `Maddenin sınıflandırılmasıyla ilgili,`, o: [`Pirinç gibi alaşımlar, metallerin tepkimesiyle oluşan bileşiklerdir.`, `Bileşikler, kendilerini oluşturan elementlerin özelliklerini göstermez.`, `Homojen bir karışımın her noktasında bileşim aynıdır.`], k: `yargılarından hangileri doğrudur?`,
      s: [`Yalnız I`, `Yalnız II`, `Yalnız III`, `II ve III`, `I, II ve III`], d: 3,
      c: `II ve III doğrudur. Alaşımlar genellikle metallerin homojen karışımıdır; bileşenler değişken oranda bulunur ve kendi özelliklerini kısmen korur. I yanlıştır.` },
    { id: `t-madde-05`, z: 2, m: `60,0 mL etanol (d = 0,79 g/mL) ile 40,0 mL su (d = 1,00 g/mL) karıştırıldığında, hacim büzülmesi nedeniyle karışımın hacmi 96,0 mL ölçülüyor.<br>Karışımın yoğunluğu kaç g/mL'dir?`,
      s: [`0,91`, `0,93`, `0,95`, `0,97`, `0,99`], d: 0,
      c: `Toplam kütle 60,0 * 0,79 + 40,0 * 1,00 = 47,4 + 40,0 = 87,4 g. d = [[87,4|96,0]] = 0,91 g/mL. Hacimleri toplayıp 100 mL almak 0,87 g/mL gibi yanlış bir sonuç verir.` },
    { id: `t-madde-06`, z: 1, m: `{KNO3}'ün sudaki çözünürlüğü 80 °C'de 169 g/100 g su, 20 °C'de 32 g/100 g sudur. 80 °C'de hazırlanan 269 g doygun {KNO3} çözeltisi 20 °C'ye soğutuluyor.<br>Kaç gram {KNO3} kristallenir?`,
      s: [`105`, `137`, `169`, `201`, `243`], d: 1,
      c: `269 g doygun çözeltide 100 g su ve 169 g {KNO3} vardır. 20 °C'de 100 g su yalnız 32 g çözebilir; 169 − 32 = 137 g kristallenir.` }
  ]
});

HZ.konuTanim({
  id: 't-atom', alan: 'temel', ad: 'Atom yapısı, kuantum sayıları ve elektron dizilimi',
  giris: `Bohr modeli ve hidrojen spektrumu, dalga-tanecik ikiliği, kuantum sayıları, düğümler ve elektron dizilimi kuralları.`,
  ozet: [
    { b: `Bohr modeli ve spektrum`, m: [
      `Tek elektronlu türlerde (H, {He^+}, {Li^2+}) E_n = −2,18 * 10^{-18} J * [[Z^2|n^2]] (13,6 eV * [[Z^2|n^2]]).`,
      `Elektron üst düzeyden alt düzeye inerken foton yayar: ΔE = hν = [[hc|λ]].`,
      `Hidrojen serileri: Lyman (n_{son} = 1, morötesi), Balmer (n_{son} = 2, görünür: 656, 486, 434, 410 nm), Paschen (n_{son} = 3, kızılötesi).`,
      `Bohr modeli çok elektronlu atomların spektrumlarını ve çizgilerin şiddetini açıklayamaz.`
    ] },
    { b: `Kuantum mekaniği`, m: [
      `de Broglie: λ = [[h|mv]]. Heisenberg: Δx * Δp ≥ [[h|4π]]; konum ve momentum aynı anda kesin bilinemez.`,
      `Orbital, Schrödinger denkleminin çözümü olan dalga fonksiyonudur; ψ^2 elektronu bulma olasılık yoğunluğunu verir.`
    ] },
    { b: `Kuantum sayıları`, m: [
      `n = 1, 2, 3...: enerji düzeyi ve boyut. l = 0...n − 1: alt kabuk (s, p, d, f). m_l = −l...+l: yönelim. m_s = ±½.`,
      `Bir kabukta n^2 orbital ve en çok 2n^2 elektron; bir alt kabukta 2l + 1 orbital bulunur.`,
      `Düğüm sayısı: toplam n − 1, açısal l, radyal n − l − 1. (2p: radyal düğüm yok; 3s: 2 radyal düğüm.)`
    ] },
    { b: `Elektron dizilimi`, m: [
      `Aufbau (n + l kuralı), Pauli dışlama ilkesi, Hund kuralı.`,
      `Kararlı yarı dolu ve tam dolu d alt kabuğu: Cr [Ar]3d^5 4s^1, Cu [Ar]3d^{10} 4s^1 (Mo, Ag, Au da benzer).`,
      `Geçiş metali katyonlarında elektronlar önce 4s'den ayrılır: {Fe^2+} [Ar]3d^6, {Fe^3+} [Ar]3d^5.`,
      `Eşleşmemiş elektron varsa tür paramanyetik, yoksa diyamanyetiktir.`
    ] }
  ],
  formuller: [
    [`Bohr enerjisi`, `E_n = −13,6 eV * [[Z^2|n^2]]`],
    [`Rydberg`, `[[1|λ]] = R_H Z^2 ([[1|n_1^2]] − [[1|n_2^2]])`, `R_H = 1,097 * 10^7 m^{-1}`],
    [`Foton`, `E = hν = [[hc|λ]]`, `h = 6,63 * 10^{-34} J * s; c = 3,00 * 10^8 m/s`],
    [`de Broglie`, `λ = [[h|mv]]`, `elektron kütlesi 9,11 * 10^{-31} kg`],
    [`Düğümler`, `radyal = n − l − 1; açısal = l`]
  ],
  tuzaklar: [
    `4s orbitali 3d'den önce dolar ama iyon oluşurken önce 4s boşalır.`,
    `l, n'ye eşit olamaz: (3, 3, ...) kuantum sayısı takımı geçersizdir.`,
    `{He^+} iyonunda n = 2 düzeyinin enerjisi −13,6 eV'tir (Z^2 = 4, n^2 = 4); hidrojenin n = 1 düzeyiyle aynıdır.`
  ],
  kartlar: [
    [`n = 3 kabuğunda kaç orbital ve en çok kaç elektron bulunur?`, `9 orbital, 18 elektron`],
    [`4d orbitalinde radyal ve açısal düğüm sayısı?`, `Radyal 1 (4 − 2 − 1), açısal 2`],
    [`Balmer serisi hangi düzeye iner, hangi bölgededir?`, `n = 2; görünür bölge`],
    [`Cu'nun temel hâl dizilimi?`, `[Ar]3d^{10} 4s^1`],
    [`{Fe^3+} kaç eşleşmemiş elektron taşır?`, `5 ([Ar]3d^5)`],
    [`Heisenberg belirsizlik ilkesi?`, `Δx * Δp ≥ [[h|4π]]`],
    [`Hund kuralı?`, `Eş enerjili orbitallere elektronlar önce tek tek ve paralel spinle yerleşir.`],
    [`Hangi türler için Bohr modeli geçerlidir?`, `Tek elektronlu türler: H, {He^+}, {Li^2+}...`]
  ],
  ornekler: [
    { m: `Hidrojen atomunda elektronun n = 4 düzeyinden n = 2 düzeyine geçişinde yayılan ışığın dalga boyu kaç nm'dir? (R_H = 1,097 * 10^7 m^{-1})`,
      a: [`[[1|λ]] = 1,097 * 10^7 ([[1|4]] − [[1|16]]) = 1,097 * 10^7 * 0,1875 = 2,057 * 10^6 m^{-1}`, `λ = 4,86 * 10^{-7} m = 486 nm (görünür, mavi-yeşil).`],
      c: `486 nm` },
    { m: `{Co^2+} (Z = 27) iyonunun elektron dizilimini yazıp eşleşmemiş elektron sayısını bulunuz.`,
      a: [`Co: [Ar]3d^7 4s^2.`, `Önce 4s'deki iki elektron ayrılır: {Co^2+} [Ar]3d^7.`, `3d^7: beş orbitalden ikisi çift, üçü tek elektronlu.`],
      c: `[Ar]3d^7; 3 eşleşmemiş elektron (paramanyetik)` }
  ],
  sorular: [
    { id: `t-atom-01`, z: 1, m: `Aşağıdaki kuantum sayısı takımlarından (n, l, m_l, m_s) hangisi bir elektron için mümkün değildir?`,
      s: [`(3, 3, 1, +½)`, `(2, 1, 0, +½)`, `(3, 2, −2, −½)`, `(4, 0, 0, +½)`, `(5, 4, −3, −½)`], d: 0,
      c: `l en çok n − 1 olabilir. n = 3 için l = 0, 1, 2 değerlerini alır; l = 3 mümkün değildir. Diğer takımların hepsi kurallara uyar.` },
    { id: `t-atom-02`, z: 2, m: `Hidrojen atomunda elektronun n = 5 düzeyinden n = 2 düzeyine geçişinde yayılan ışığın dalga boyu yaklaşık kaç nm'dir? (R_H = 1,097 * 10^7 m^{-1})`,
      s: [`434`, `486`, `656`, `1282`, `1500`], d: 0,
      c: `[[1|λ]] = 1,097 * 10^7 ([[1|4]] − [[1|25]]) = 1,097 * 10^7 * 0,21 = 2,304 * 10^6 m^{-1}; λ = 434 nm. (656: 3→2, 486: 4→2, 410: 6→2, 1282: 5→3.)` },
    { id: `t-atom-03`, z: 2, m: `4d orbitalindeki radyal ve açısal düğüm sayıları aşağıdakilerin hangisinde doğru verilmiştir?<br>(radyal / açısal)`,
      s: [`1 / 2`, `2 / 1`, `0 / 3`, `1 / 3`, `3 / 0`], d: 0,
      c: `n = 4, l = 2. Açısal düğüm sayısı l = 2; radyal düğüm sayısı n − l − 1 = 1. Toplam düğüm n − 1 = 3 ile tutarlıdır.` },
    { id: `t-atom-04`, z: 2, m: `{Mn^2+} (Z_{Mn} = 25) iyonunun temel hâl elektron dizilimi ve eşleşmemiş elektron sayısı aşağıdakilerin hangisinde doğru verilmiştir?`,
      s: [`[Ar]3d^3 4s^2 ; 3`, `[Ar]3d^4 4s^1 ; 5`, `[Ar]3d^5 ; 3`, `[Ar]3d^3 4s^2 ; 5`, `[Ar]3d^5 ; 5`], d: 4,
      c: `Mn: [Ar]3d^5 4s^2. Katyon oluşurken önce 4s elektronları ayrılır: {Mn^2+} [Ar]3d^5. Hund kuralına göre beş d orbitalinin her birinde birer elektron vardır; 5 eşleşmemiş elektron.` },
    { id: `t-atom-05`, z: 2, m: `2,0 * 10^6 m/s hızla hareket eden bir elektronun de Broglie dalga boyu kaç nm'dir?<br>(h = 6,63 * 10^{-34} J * s, m_e = 9,11 * 10^{-31} kg)`,
      s: [`0,036`, `0,182`, `0,364`, `0,728`, `3,64`], d: 2,
      c: `λ = [[h|mv]] = [[6,63 * 10^{-34}|9,11 * 10^{-31} * 2,0 * 10^6]] = 3,64 * 10^{-10} m = 0,364 nm.` },
    { id: `t-atom-06`, z: 3, m: `Bohr modeline göre {He^+} iyonunda n = 2 düzeyindeki elektronu iyondan koparmak için gereken enerji kaç eV'tir?<br>(Hidrojenin iyonlaşma enerjisi 13,6 eV)`,
      s: [`3,4`, `6,8`, `13,6`, `27,2`, `54,4`], d: 2,
      c: `E_n = −13,6 * [[Z^2|n^2]] eV. Z = 2, n = 2 için E_2 = −13,6 * [[4|4]] = −13,6 eV. Elektronu sonsuza götürmek için 13,6 eV gerekir. (54,4 eV, n = 1'den koparma enerjisidir.)` },
    { id: `t-atom-07`, z: 2, m: `Atom yapısıyla ilgili,`, o: [`Bohr modeli He atomunun çizgi spektrumunu açıklayamaz.`, `Yeterince hassas aletlerle bir elektronun konumu ve momentumu aynı anda kesin olarak belirlenebilir.`, `2p orbitalinde bir radyal düğüm bulunur.`], k: `yargılarından hangileri doğrudur?`,
      s: [`Yalnız I`, `Yalnız II`, `Yalnız III`, `I ve II`, `I, II ve III`], d: 0,
      c: `I doğru: model yalnız tek elektronlu türlerde başarılıdır. II yanlış: Heisenberg belirsizlik ilkesine göre bu sınır ölçüm aletinden değil, maddenin dalga doğasından kaynaklanır. III yanlış: 2p için radyal düğüm sayısı n − l − 1 = 2 − 1 − 1 = 0; tek düğüm açısaldır.` }
  ]
});

HZ.konuTanim({
  id: 't-periyodik', alan: 'temel', ad: 'Periyodik sistem ve periyodik özellikler',
  giris: `Etkin çekirdek yükü, atom ve iyon yarıçapı, iyonlaşma enerjisi, elektron ilgisi, elektronegatiflik ve oksitlerin asit-baz karakteri.`,
  ozet: [
    { b: `Etkin çekirdek yükü`, m: [
      `Z_{etkin} = Z − S. Aynı periyotta soldan sağa artar; bu yüzden yarıçap küçülür, iyonlaşma enerjisi artar.`,
      `Slater kuralları (ns, np elektronu için): aynı gruptaki her elektron 0,35 (1s'de 0,30), n − 1 kabuğundakiler 0,85, daha içtekiler 1,00 perdeleme yapar. nd ve nf elektronu için soldaki bütün elektronlar 1,00.`
    ] },
    { b: `Yarıçap`, m: [
      `Atom yarıçapı periyotta azalır, grupta artar. Lantanit büzülmesi nedeniyle 4d ve 5d metallerinin yarıçapları çok yakındır (Zr ≈ Hf).`,
      `Katyon atomundan küçük, anyon atomundan büyüktür. İzoelektronik türlerde proton sayısı arttıkça yarıçap küçülür: {O^2-} > {F^-} > {Na^+} > {Mg^2+} > {Al^3+}.`
    ] },
    { b: `İyonlaşma enerjisi ve elektron ilgisi`, m: [
      `Birinci iyonlaşma enerjisi periyotta genel olarak artar; istisnalar 2A > 3A (Be > B, Mg > Al) ve 5A > 6A (N > O).`,
      `Ardışık iyonlaşma enerjilerinde soy gaz düzeninden elektron koparılırken büyük sıçrama olur; sıçramadan önceki elektron sayısı değerlik elektron sayısıdır.`,
      `En büyük elektron ilgisi (en çok enerji açığa çıkaran) Cl'dedir; F küçük olduğundan elektron-elektron itmesi fazladır. 2A ve soy gazlar elektron almaya isteksizdir.`
    ] },
    { b: `Elektronegatiflik ve oksitler`, m: [
      `Pauling ölçeğinde F (4,0) en elektronegatif elementtir; metalik karakter sola ve aşağıya doğru artar.`,
      `Metal oksitleri bazik ({Na2O}, CaO), ametal oksitleri asidik ({SO3}, {P4O10}, {Cl2O7}); {Al2O3}, ZnO amfoterdir.`,
      `Çapraz ilişki: Li–Mg, Be–Al, B–Si benzer kimyasal davranış gösterir.`
    ] }
  ],
  formuller: [
    [`Etkin çekirdek yükü`, `Z_{etkin} = Z − S`],
    [`Slater (ns, np)`, `S = 0,35 * (aynı grup) + 0,85 * (n − 1) + 1,00 * (daha iç)`],
    [`İzoelektronik yarıçap`, `p^+ sayısı ↑ ⇒ r ↓`]
  ],
  tuzaklar: [
    `N'nin birinci iyonlaşma enerjisi O'dan büyüktür (yarı dolu 2p^3).`,
    `Elektron ilgisi Cl > F'dir; elektronegatiflik ise F > Cl.`,
    `Ga'nın yarıçapı Al'ninkine çok yakındır (araya giren 3d elektronlarının zayıf perdelemesi).`
  ],
  kartlar: [
    [`Birinci iyonlaşma enerjisinde iki istisna?`, `Be > B (Mg > Al) ve N > O (P > S)`],
    [`{S^2-}, {Cl^-}, {K^+}, {Ca^2+} yarıçap sırası?`, `{S^2-} > {Cl^-} > {K^+} > {Ca^2+}`],
    [`Lantanit büzülmesi neyi açıklar?`, `5d metallerinin yarıçaplarının 4d metallerine çok yakın olmasını (Zr ≈ Hf, Nb ≈ Ta).`],
    [`En büyük elektron ilgisi hangi elementte?`, `Klor`],
    [`Amfoter oksit örnekleri?`, `{Al2O3}, ZnO, BeO`],
    [`Ardışık IE'de sıçrama neyi gösterir?`, `Soy gaz düzeninden elektron koparıldığını; sıçramadan önceki elektron sayısı = değerlik elektronu.`]
  ],
  ornekler: [
    { m: `Slater kurallarına göre N atomunun (Z = 7) bir 2p elektronunun hissettiği etkin çekirdek yükünü bulunuz.`,
      a: [`Dizilim: (1s^2)(2s^2 2p^3). Aynı gruptaki diğer 4 elektron: 4 * 0,35 = 1,40.`, `n − 1 kabuğundaki 2 elektron: 2 * 0,85 = 1,70.`, `S = 3,10; Z_{etkin} = 7 − 3,10 = 3,90.`],
      c: `3,90` },
    { m: `Bir elementin ardışık iyonlaşma enerjileri (kJ/mol) 578, 1817, 2745, 11577'dir. Elementin grubunu ve oksit formülünü bulunuz.`,
      a: [`Büyük sıçrama 3. ile 4. iyonlaşma arasındadır.`, `3 değerlik elektronu vardır: 3A grubu (Al).`, `{X^3+} ve {O^2-}: oksit {X2O3}.`],
      c: `3A grubu; {X2O3}` }
  ],
  sorular: [
    { id: `t-periyodik-01`, z: 1, m: `Bir X elementinin ardışık iyonlaşma enerjileri (kJ/mol) sırasıyla 738, 1451, 7733 ve 10540'tır.<br>X'in klorlu bileşiğinin formülü aşağıdakilerden hangisidir?`,
      s: [`{XCl2}`, `{XCl}`, `{XCl3}`, `{X2Cl}`, `{XCl4}`], d: 0,
      c: `İkinci ve üçüncü iyonlaşma enerjileri arasında büyük sıçrama vardır; X iki değerlik elektronlu 2A elementidir (Mg). {X^2+} ile {Cl^-} {XCl2} bileşiğini oluşturur.` },
    { id: `t-periyodik-02`, z: 1, m: `{S^2-}, {Cl^-}, {K^+} ve {Ca^2+} iyonlarının yarıçaplarının büyükten küçüğe sıralanışı aşağıdakilerden hangisidir?`,
      s: [`{Ca^2+} > {K^+} > {Cl^-} > {S^2-}`, `{Cl^-} > {S^2-} > {Ca^2+} > {K^+}`, `{K^+} > {Ca^2+} > {S^2-} > {Cl^-}`, `{S^2-} > {K^+} > {Cl^-} > {Ca^2+}`, `{S^2-} > {Cl^-} > {K^+} > {Ca^2+}`], d: 4,
      c: `Dört iyon da 18 elektronludur (izoelektronik). Proton sayıları 16, 17, 19, 20'dir; proton sayısı arttıkça elektronlar daha güçlü çekilir ve yarıçap küçülür.` },
    { id: `t-periyodik-03`, z: 2, m: `Periyodik özelliklerle ilgili,`, o: [`Elektron ilgisinin büyüklüğü (açığa çıkan enerji) F > Cl'dir.`, `Birinci iyonlaşma enerjisi N > O'dur.`, `{Al2O3} hem asitlerle hem bazlarla tepkimeye girer.`], k: `yargılarından hangileri doğrudur?`,
      s: [`Yalnız III`, `I ve II`, `I ve III`, `II ve III`, `I, II ve III`], d: 3,
      c: `II doğru (N'nin yarı dolu 2p^3 dizilimi). I yanlış: F atomunun küçük hacmindeki elektron-elektron itmesi nedeniyle en büyük elektron ilgisi Cl'dedir. III doğru: {Al2O3} amfoterdir.` },
    { id: `t-periyodik-04`, z: 3, m: `Slater kurallarına göre Zn atomunda (Z = 30) bir 4s elektronunun hissettiği etkin çekirdek yükü kaçtır?`,
      s: [`1,35`, `2,85`, `4,35`, `5,65`, `6,20`], d: 2,
      c: `Gruplama: (1s)(2s 2p)(3s 3p)(3d)(4s 4p). 4s elektronu için aynı gruptaki 1 elektron 0,35; n − 1 kabuğundaki 18 elektron (3s, 3p, 3d) 18 * 0,85 = 15,30; daha içteki 10 elektron 10,00. S = 25,65; Z_{etkin} = 30 − 25,65 = 4,35.` },
    { id: `t-periyodik-05`, z: 2, m: `Zr (5. periyot) ve Hf (6. periyot) aynı grupta olmalarına rağmen atom yarıçapları neredeyse aynıdır.<br>Bu durumun temel nedeni aşağıdakilerden hangisidir?`,
      s: [`Lantanit büzülmesi`, `Etkisiz çift (inert çift) etkisi`, `d orbitallerinin genişlemesi`, `Jahn–Teller bozunması`, `Hf'nin daha küçük kütle numarası`], d: 0,
      c: `Hf'den önce dolan 4f orbitalleri çekirdek yükünü zayıf perdeler; 14 lantanit boyunca artan etkin çekirdek yükü yarıçapı küçültür. Bu lantanit büzülmesi, beklenen artışı dengeler.` },
    { id: `t-periyodik-06`, z: 1, m: `Aşağıdaki oksitlerden hangisi suyla tepkimeye girdiğinde en kuvvetli asidi oluşturur?`,
      s: [`{Cl2O7}`, `{Na2O}`, `MgO`, `{Al2O3}`, `{P4O10}`], d: 0,
      c: `{Cl2O7} + {H2O} -> 2{HClO4}; perklorik asit en kuvvetli oksoasitlerdendir. {P4O10} orta kuvvette {H3PO4} verir; {Na2O} ve MgO baziktir, {Al2O3} amfoterdir.` }
  ]
});

HZ.konuTanim({
  id: 't-bag', alan: 'temel', ad: 'Kimyasal bağlar, Lewis yapıları ve formal yük',
  giris: `İyonik ve kovalent bağ, örgü enerjisi eğilimleri, Lewis yapısı kurma, formal yük, rezonans, oktet istisnaları ve σ–π bağları.`,
  ozet: [
    { b: `İyonik bağ`, m: [
      `Elektronegatiflik farkı büyük atomlar arasında; örgü enerjisi iyon yükleri çarpımıyla artar, iyonlar arası uzaklıkla azalır: U ∝ [[q_+ q_−|r_+ + r_−]].`,
      `Sıralama örneği: MgO > CaO > NaF > NaCl > KCl > KBr.`
    ] },
    { b: `Lewis yapısı`, m: [
      `Toplam değerlik elektronu sayılır (anyonda eklenir, katyonda çıkarılır); en az elektronegatif atom (H hariç) merkeze yazılır.`,
      `Formal yük: FY = değerlik e^− − ortaklanmamış e^− − ½ bağ e^−. En kararlı yapıda FY'ler sıfıra en yakındır; negatif FY daha elektronegatif atomdadır.`,
      `Rezonans: Gerçek yapı, rezonans yapılarının ortalamasıdır. Bağ derecesi = [[toplam bağ sayısı|bağlantı sayısı]] ({NO3^-}: 4/3, {CO3^2-}: 4/3, {O3}: 1,5).`
    ] },
    { b: `Oktet istisnaları`, m: [
      `Eksik oktet: {BF3}, {BeCl2}. Tek elektronlu (radikal) türler: NO, {NO2}, {ClO2}.`,
      `Genişletilmiş oktet: 3. periyot ve sonrası ({PCl5}, {SF6}, {XeF4}, {I3^-}). 2. periyot elementleri (N, O, F) oktetini genişletemez.`
    ] },
    { b: `Bağın türü ve ölçüleri`, m: [
      `Tekli bağ 1σ; ikili bağ 1σ + 1π; üçlü bağ 1σ + 2π.`,
      `Bağ derecesi arttıkça bağ kısalır ve güçlenir: C≡C < C=C < C–C (uzunluk).`,
      `İyonik karakter yüzdesi = [[μ_{deneysel}|μ_{tam iyonik}]] * 100; μ_{tam iyonik} = e * d (1 D = 3,336 * 10^{-30} C * m).`
    ] }
  ],
  formuller: [
    [`Formal yük`, `FY = V − N − [[B|2]]`, `V: değerlik e^−, N: ortaklanmamış e^−, B: bağ e^−`],
    [`Rezonans bağ derecesi`, `[[toplam bağ|bağlantı sayısı]]`],
    [`Dipol momenti`, `μ = q * d`, `1 D = 3,336 * 10^{-30} C * m`]
  ],
  tuzaklar: [
    `Formal yük yükseltgenme basamağı değildir: CO'da C'nin FY'si −1, yükseltgenme basamağı +2'dir.`,
    `Rezonans yapılar arasında gidip gelme yoktur; tek bir gerçek yapı (ortalama) vardır.`,
    `{NO2^-}'nin N–O bağ derecesi 1,5; {NO3^-}'ninki 1,33'tür. Bu yüzden {NO3^-}'te N–O bağı daha uzundur.`
  ],
  kartlar: [
    [`Formal yük formülü?`, `FY = değerlik e^− − ortaklanmamış e^− − ½ bağ e^−`],
    [`{CO3^2-}'te C–O bağ derecesi?`, `4/3 (üç eşdeğer rezonans yapısı)`],
    [`Hangi elementler oktetini genişletebilir?`, `3. periyot ve sonrasındakiler (boş d orbitalleri / daha büyük atom).`],
    [`Üçlü bağda kaç π bağı vardır?`, `2 π (1 σ)`],
    [`MgO'nun örgü enerjisi neden NaF'den büyük?`, `İyon yükleri 2+ ve 2−; yük çarpımı 4 kat.`],
    [`Paramanyetik bir Lewis türü örneği?`, `NO veya {NO2} (tek sayıda elektron)`]
  ],
  ornekler: [
    { m: `Tiyosiyanat iyonu ({SCN^-}) için üç rezonans yapısının formal yüklerini karşılaştırıp en kararlı yapıyı belirleyiniz.`,
      a: [`Değerlik elektronu: 6 + 4 + 5 + 1 = 16.`, `[S=C=N]^−: S 0, C 0, N −1. [S≡C–N]^−: S +1, C 0, N −2. [S–C≡N]^−: S −1, C 0, N 0.`, `[S=C=N]^− ve [S–C≡N]^− en küçük formal yüklere sahiptir; negatif yük daha elektronegatif N'de olan [S=C=N]^− yapısı genellikle baskın kabul edilir, [S–C≡N]^− de büyük katkı yapar.`],
      c: `[S=C=N]^− ve [S–C≡N]^− başlıca katkıyı yapar; [S≡C–N]^− (N −2) önemsizdir.` },
    { m: `HCl'nin dipol momenti 1,08 D, bağ uzunluğu 127 pm'dir. Bağın iyonik karakter yüzdesini bulunuz.`,
      a: [`Tam iyonik olsaydı: μ = e * d = 1,602 * 10^{-19} C * 1,27 * 10^{-10} m = 2,03 * 10^{-29} C * m.`, `D birimine: [[2,03 * 10^{-29}|3,336 * 10^{-30}]] = 6,10 D.`, `% iyonik = [[1,08|6,10]] * 100 = 17,7.`],
      c: `%17,7` }
  ],
  sorular: [
    { id: `t-bag-01`, z: 2, m: `Siyanat iyonunun ({OCN^-}) en büyük katkıyı yapan rezonans yapısında O, C ve N atomlarının formal yükleri sırasıyla aşağıdakilerin hangisinde doğru verilmiştir?`,
      s: [`0, 0, −1`, `0, −1, 0`, `+1, 0, −2`, `−2, 0, +1`, `−1, 0, 0`], d: 4,
      c: `16 değerlik elektronu vardır. [O–C≡N]^− yapısında FY: O −1, C 0, N 0; [O=C=N]^− yapısında N −1 olur. Negatif formal yükün daha elektronegatif O üzerinde olduğu [O–C≡N]^− yapısı en büyük katkıyı yapar.` },
    { id: `t-bag-02`, z: 3, m: `{NO2^+}, {NO2^-} ve {NO3^-} türlerindeki N–O bağ uzunluklarının kısadan uzuna sıralanışı aşağıdakilerden hangisidir?`,
      s: [`{NO3^-} < {NO2^-} < {NO2^+}`, `{NO2^+} < {NO3^-} < {NO2^-}`, `{NO2^-} < {NO2^+} < {NO3^-}`, `{NO2^-} < {NO3^-} < {NO2^+}`, `{NO2^+} < {NO2^-} < {NO3^-}`], d: 4,
      c: `Bağ dereceleri: {NO2^+} (O=N=O) 2; {NO2^-} iki rezonans yapısıyla 1,5; {NO3^-} üç rezonans yapısıyla 4/3. Bağ derecesi büyüdükçe bağ kısalır: {NO2^+} < {NO2^-} < {NO3^-}.` },
    { id: `t-bag-03`, z: 1, m: `Akrilonitril ({CH2}=CH–C≡N) molekülündeki σ ve π bağlarının sayısı aşağıdakilerin hangisinde doğru verilmiştir?`,
      s: [`6σ, 3π`, `5σ, 3π`, `6σ, 2π`, `7σ, 3π`, `9σ, 0π`], d: 0,
      c: `σ: üç C–H, C=C'nin σ'sı, C–C ve C≡N'nin σ'sı = 6. π: C=C'de 1, C≡N'de 2 = 3.` },
    { id: `t-bag-04`, z: 2, m: `MgO, CaO, NaF ve KCl bileşiklerinin örgü enerjilerinin (mutlak değer) büyükten küçüğe sıralanışı aşağıdakilerden hangisidir?`,
      s: [`CaO > MgO > KCl > NaF`, `NaF > MgO > CaO > KCl`, `MgO > NaF > CaO > KCl`, `KCl > NaF > CaO > MgO`, `MgO > CaO > NaF > KCl`], d: 4,
      c: `Örgü enerjisi iyon yükleri çarpımıyla artar, iyonlar arası uzaklıkla azalır. 2+/2− iyonlu oksitler 1+/1− bileşiklerden çok büyüktür; {Mg^2+} {Ca^2+}'den küçük olduğundan MgO > CaO. NaF'de iyonlar KCl'dekilerden küçüktür: NaF > KCl.` },
    { id: `t-bag-05`, z: 1, m: `Oktet kuralıyla ilgili,`, o: [`{BF3} molekülünde B atomu oktetini tamamlamamıştır.`, `{NO2} molekülü tek sayıda değerlik elektronu içerdiğinden paramanyetiktir.`, `{SF6} molekülünde kükürt atomunun değerlik kabuğunda 12 elektron bulunur.`], k: `yargılarından hangileri doğrudur?`,
      s: [`Yalnız I`, `Yalnız II`, `I ve II`, `I ve III`, `I, II ve III`], d: 4,
      c: `I doğru (B'de 6 elektron). II doğru (17 değerlik elektronu). III doğru: S 3. periyot elementidir; altı S–F bağıyla genişletilmiş oktete (12 elektron) sahiptir. 2. periyottaki O ise oktetini genişletemez.` },
    { id: `t-bag-06`, z: 3, m: `HCl molekülünün dipol momenti 1,08 D, bağ uzunluğu 127 pm'dir.<br>Buna göre H–Cl bağının iyonik karakter yüzdesi yaklaşık kaçtır?<br>(e = 1,602 * 10^{-19} C; 1 D = 3,336 * 10^{-30} C * m)`,
      s: [`12,4`, `17,7`, `22,1`, `35,4`, `42,0`], d: 1,
      c: `Tam iyonik bağ için μ = e * d = 1,602 * 10^{-19} * 1,27 * 10^{-10} = 2,03 * 10^{-29} C * m = 6,10 D. İyonik karakter = [[1,08|6,10]] * 100 ≈ %17,7.` }
  ]
});

HZ.konuTanim({
  id: 't-vsepr', alan: 'temel', ad: 'VSEPR, hibritleşme ve molekül geometrisi',
  giris: `Elektron grubu sayısından geometri, ortaklanmamış çiftlerin etkisi, bağ açısı eğilimleri, hibritleşme ve polarlık.`,
  ozet: [
    { b: `Elektron grubu geometrileri`, m: [
      `2: doğrusal (180°), 3: düzlem üçgen (120°), 4: düzgün dörtyüzlü (109,5°), 5: üçgen çift piramit (90°, 120°), 6: düzgün sekizyüzlü (90°).`,
      `Molekül şekli bağlı atomlara göre adlandırılır: AX_3E üçgen piramit ({NH3}, 107°), AX_2E_2 açısal ({H2O}, 104,5°), AX_2E açısal ({SO2}).`,
      `5 grupta ortaklanmamış çiftler ekvatoral konuma yerleşir: AX_4E tahterevalli ({SF4}), AX_3E_2 T şekli ({ClF3}), AX_2E_3 doğrusal ({XeF2}, {I3^-}).`,
      `6 grupta: AX_5E kare piramit ({BrF5}), AX_4E_2 kare düzlem ({XeF4}).`
    ] },
    { b: `Bağ açısı eğilimleri`, m: [
      `İtme: OÇ–OÇ > OÇ–BÇ > BÇ–BÇ; ortaklanmamış çift sayısı arttıkça açı küçülür: {CH4} 109,5° > {NH3} 107° > {H2O} 104,5°.`,
      `Merkez atomun elektronegatifliği azaldıkça açı küçülür: {NH3} 107° > {PH3} 93,5° > {AsH3} 92°.`,
      `Bağlı atomun elektronegatifliği arttıkça açı küçülür: {NF3} (102°) < {NH3}.`
    ] },
    { b: `Hibritleşme`, m: [
      `Elektron grubu sayısı 2, 3, 4, 5, 6 → sp, sp^2, sp^3, sp^3d, sp^3d^2.`,
      `π bağları hibritleşmeye katılmaz; ikili/üçlü bağ tek elektron grubu sayılır.`
    ] },
    { b: `Polarlık`, m: [
      `Bağ dipolleri birbirini yok ederse molekül apolardır: {CO2}, {BF3}, {CCl4}, {PCl5}, {SF6}, {XeF2}, {XeF4}.`,
      `Polar moleküller: {H2O}, {NH3}, {SO2}, {SF4}, {ClF3}, {BrF5}, {CH2Cl2}.`
    ] }
  ],
  formuller: [
    [`Elektron grubu`, `bağlı atom sayısı + ortaklanmamış çift sayısı`],
    [`Ortaklanmamış çift (merkez)`, `[[V − (bağ için kullanılan e^−) ∓ yük|2]]`, `anyonda yük eklenir`]
  ],
  tuzaklar: [
    `{XeF2} doğrusaldır ama Xe'de 3 ortaklanmamış çift vardır.`,
    `{SO2} açısaldır ve polardır; {CO2} doğrusal ve apolardır.`,
    `{NO2^+} doğrusal (180°), {NO2} yaklaşık 134°, {NO2^-} yaklaşık 115°'dir: tek elektron bir çiftten daha az iter.`
  ],
  kartlar: [
    [`{ClF3} şekli?`, `T şekli (AX_3E_2), sp^3d`],
    [`{SF4} şekli?`, `Tahterevalli (AX_4E), polar`],
    [`{XeF4} şekli ve polarlığı?`, `Kare düzlem, apolar (sp^3d^2)`],
    [`{I3^-} şekli?`, `Doğrusal (AX_2E_3)`],
    [`{BrF5} şekli?`, `Kare piramit (AX_5E), polar`],
    [`{NH3} ve {NF3}'te hangisinin bağ açısı büyük?`, `{NH3} (107°); F bağ elektronlarını kendine çeker, {NF3} 102°.`],
    [`{BF3} + {F^-} → {BF4^-} tepkimesinde B'nin hibritleşmesi?`, `sp^2 → sp^3`]
  ],
  ornekler: [
    { m: `{ClF3} molekülünün geometrisini ve F–Cl–F açılarını VSEPR ile belirleyiniz.`,
      a: [`Cl: 7 değerlik e^−; 3 bağ kullanır, 4 e^− (2 çift) ortaklanmamış kalır: AX_3E_2, 5 elektron grubu.`, `Ortaklanmamış çiftler ekvatoral konumlara yerleşir; F atomları iki eksenel, bir ekvatoral.`, `Şekil T; eksenel F–Cl–F açısı 180°'den, ekvatoral-eksenel açı 90°'den biraz küçüktür (yaklaşık 87,5°).`],
      c: `T şekli; yaklaşık 87,5° ve 175°` },
    { m: `{NH3}, {PH3} ve {NF3} moleküllerini bağ açısına göre sıralayınız.`,
      a: [`Üçü de AX_3E'dir.`, `P, N'den daha az elektronegatif ve büyüktür; bağ çiftleri merkezden uzaklaşır, açı ~93,5°'ye düşer.`, `{NF3}'te F bağ çiftlerini çeker, açı 102°.`],
      c: `{NH3} (107°) > {NF3} (102°) > {PH3} (93,5°)` }
  ],
  sorular: [
    { id: `t-vsepr-01`, z: 2, m: `Aşağıdakilerin hangisinde türün merkez atomunun hibritleşmesi ve molekül geometrisi birlikte doğru verilmiştir?`,
      s: [`{XeF4} – sp^3d^2 – kare düzlem`, `{SF4} – sp^3 – düzgün dörtyüzlü`, `{ClF3} – sp^3d – düzlem üçgen`, `{I3^-} – sp^3d – açısal`, `{BrF5} – sp^3d^2 – üçgen çift piramit`], d: 0,
      c: `{XeF4}: 6 elektron grubu (4 bağ, 2 çift) → sp^3d^2, kare düzlem. {SF4} sp^3d tahterevalli; {ClF3} sp^3d T şekli; {I3^-} sp^3d doğrusal; {BrF5} sp^3d^2 kare piramittir.` },
    { id: `t-vsepr-02`, z: 1, m: `{CH4}, {NH3}, {H2O} ve {H2S} moleküllerindeki H–X–H bağ açılarının büyükten küçüğe sıralanışı aşağıdakilerden hangisidir?`,
      s: [`{CH4} > {NH3} > {H2O} > {H2S}`, `{H2S} > {H2O} > {NH3} > {CH4}`, `{NH3} > {CH4} > {H2O} > {H2S}`, `{CH4} > {H2O} > {NH3} > {H2S}`, `{CH4} > {NH3} > {H2S} > {H2O}`], d: 0,
      c: `Ortaklanmamış çift sayısı arttıkça açı küçülür: {CH4} 109,5°, {NH3} 107°, {H2O} 104,5°. S daha büyük ve daha az elektronegatif olduğundan {H2S}'de açı yaklaşık 92°'dir.` },
    { id: `t-vsepr-03`, z: 2, m: `Moleküllerin polarlığıyla ilgili,`, o: [`{BF3} polardır.`, `{SF4} polardır.`, `{XeF2} apolardır.`], k: `yargılarından hangileri doğrudur?`,
      s: [`Yalnız II`, `Yalnız III`, `I ve II`, `II ve III`, `I, II ve III`], d: 3,
      c: `{SF4} tahterevalli; dipoller birbirini yok etmez, polardır. {XeF2} doğrusaldır, dipoller zıt yönlü ve eşittir, apolardır. {BF3} düzlem üçgendir, apolardır; I yanlıştır.` },
    { id: `t-vsepr-04`, z: 2, m: `Aşağıdaki türlerin hangisinde merkez atomda üç ortaklanmamış elektron çifti bulunur?`,
      s: [`{ClF3}`, `{SF4}`, `{IF5}`, `{XeF4}`, `{XeF2}`], d: 4,
      c: `Xe 8 değerlik elektronunun 2'sini iki bağda kullanır; 6 elektron (3 çift) ortaklanmamış kalır. {ClF3} ve {XeF4}'te 2, {SF4} ve {IF5}'te 1 ortaklanmamış çift vardır.` },
    { id: `t-vsepr-05`, z: 1, m: `{BF3} + {F^-} -> {BF4^-} tepkimesinde B atomunun hibritleşmesindeki değişim aşağıdakilerden hangisidir?`,
      s: [`sp^2 → sp^3`, `sp → sp^2`, `sp^3 → sp^3d`, `sp^3 → sp^2`, `sp^2 → sp`], d: 0,
      c: `{BF3}'te 3 elektron grubu (sp^2, düzlem üçgen); {F^-}'nin elektron çifti boş p orbitaline koordine olunca 4 elektron grubu (sp^3, düzgün dörtyüzlü) oluşur.` },
    { id: `t-vsepr-06`, z: 3, m: `{NO2^+}, {NO2} ve {NO2^-} türlerindeki O–N–O bağ açılarının büyükten küçüğe sıralanışı aşağıdakilerden hangisidir?`,
      s: [`{NO2^-} > {NO2} > {NO2^+}`, `{NO2} > {NO2^+} > {NO2^-}`, `{NO2^+} > {NO2^-} > {NO2}`, `{NO2} > {NO2^-} > {NO2^+}`, `{NO2^+} > {NO2} > {NO2^-}`], d: 4,
      c: `{NO2^+}'da N'de ortaklanmamış elektron yoktur: doğrusal, 180°. {NO2}'de N'de tek elektron vardır; tek elektron bir çiftten daha az iter: yaklaşık 134°. {NO2^-}'de bir ortaklanmamış çift vardır: yaklaşık 115°.` }
  ]
});

HZ.konuTanim({
  id: 't-mo', alan: 'temel', ad: 'Molekül orbital kuramı',
  giris: `Bağ yapıcı ve karşı bağ orbitalleri, bağ derecesi, 2. periyot moleküllerinin dizilimi, manyetik özellik ve heteronükleer moleküller.`,
  ozet: [
    { b: `Temel fikir`, m: [
      `Atom orbitallerinin doğrusal birleşiminden (LCAO) bağ yapıcı (daha düşük enerjili) ve karşı bağ (daha yüksek enerjili) molekül orbitalleri oluşur.`,
      `Bağ derecesi = [[(bağ yapıcı e^−) − (karşı bağ e^−)|2]]. Bağ derecesi sıfırsa molekül kararlı değildir (He_2, Ne_2).`
    ] },
    { b: `2. periyot homonükleer moleküller`, m: [
      `B_2, C_2, N_2: s–p karışması nedeniyle σ_{2p}, π_{2p}'den yüksektedir. O_2, F_2: σ_{2p}, π_{2p}'den düşüktedir.`,
      `B_2 (BD 1, paramanyetik), C_2 (2, diyamanyetik), N_2 (3, diyamanyetik), O_2 (2, paramanyetik: π* orbitallerinde 2 eşleşmemiş e^−), F_2 (1, diyamanyetik).`,
      `O_2 türleri: {O2^+} 2,5; O_2 2; {O2^-} 1,5 (paramanyetik); {O2^2-} 1 (diyamanyetik). Bağ derecesi arttıkça bağ kısalır ve güçlenir.`
    ] },
    { b: `İyonlaşma ve bağ`, m: [
      `HOMO bağ yapıcıysa elektron koparmak bağı zayıflatır (N_2 → {N2^+}: 3 → 2,5); HOMO karşı bağsa güçlendirir (O_2 → {O2^+}: 2 → 2,5).`
    ] },
    { b: `Heteronükleer moleküller`, m: [
      `CO, N_2 ve {CN^-} izoelektroniktir (BD 3). NO 11 değerlik elektronlu, BD 2,5, paramanyetik.`,
      `CO'nun HOMO'su ağırlıkla C üzerinde yoğunlaşmış σ orbitalidir; CO metale C ucundan bağlanır, boş π* orbitali geri bağlanmayı sağlar.`,
      `HF'de H 1s ile F 2p_z bağ yapar; F'nin diğer 2p orbitalleri bağ yapmayan orbitallerdir.`
    ] }
  ],
  formuller: [
    [`Bağ derecesi`, `BD = [[N_b − N_a|2]]`, `N_b: bağ yapıcı, N_a: karşı bağ elektron sayısı`]
  ],
  tuzaklar: [
    `O_2'nin paramanyetikliği Lewis yapısıyla açıklanamaz, MO kuramıyla açıklanır.`,
    `{He2^+}'nın bağ derecesi 0,5'tir; tür kararsız ama vardır.`,
    `{C2^2-} (asetilür) N_2 ile izoelektroniktir: BD 3, diyamanyetik.`
  ],
  kartlar: [
    [`O_2'nin bağ derecesi ve manyetik özelliği?`, `2; paramanyetik (2 eşleşmemiş π* elektronu)`],
    [`B_2 neden paramanyetiktir?`, `s–p karışmasıyla π_{2p} σ_{2p}'den önce dolar; iki π orbitalinde birer elektron kalır.`],
    [`NO'nun bağ derecesi?`, `2,5 (paramanyetik)`],
    [`{O2^2-} bağ derecesi?`, `1 (diyamanyetik)`],
    [`Elektron koparınca bağı güçlenen 2. periyot molekülleri?`, `O_2 ve F_2 (HOMO karşı bağ)`],
    [`CO hangi ucundan metale bağlanır?`, `C ucundan (HOMO C'de yoğun)`]
  ],
  ornekler: [
    { m: `O_2, {O2^+}, {O2^-} ve {O2^2-} türlerinin bağ derecelerini ve manyetik özelliklerini bulunuz.`,
      a: [`O_2 (12 değerlik e^−): σ_{2s}^2 σ*_{2s}^2 σ_{2p}^2 π_{2p}^4 π*_{2p}^2 → BD = (8 − 4)/2 = 2, paramanyetik.`, `{O2^+}: π* 1 elektron → BD 2,5, paramanyetik.`, `{O2^-}: π* 3 elektron → BD 1,5, paramanyetik. {O2^2-}: π* 4 elektron → BD 1, diyamanyetik.`],
      c: `Bağ uzunluğu: {O2^2-} > {O2^-} > O_2 > {O2^+}` }
  ],
  sorular: [
    { id: `t-mo-01`, z: 1, m: `Molekül orbital kuramına göre aşağıdaki türlerden hangisi diyamanyetiktir?`,
      s: [`C_2`, `O_2`, `{O2^-}`, `B_2`, `NO`], d: 0,
      c: `C_2 (8 değerlik e^−): σ_{2s}^2 σ*_{2s}^2 π_{2p}^4; bütün elektronlar eşleşmiştir. O_2 ve B_2'de iki, {O2^-} ve NO'da bir eşleşmemiş elektron vardır.` },
    { id: `t-mo-02`, z: 2, m: `O_2, {O2^+}, {O2^-} ve {O2^2-} türlerindeki O–O bağ uzunluklarının uzundan kısaya sıralanışı aşağıdakilerden hangisidir?`,
      s: [`{O2^+} > O_2 > {O2^-} > {O2^2-}`, `O_2 > {O2^+} > {O2^-} > {O2^2-}`, `{O2^-} > {O2^2-} > {O2^+} > O_2`, `{O2^2-} > O_2 > {O2^-} > {O2^+}`, `{O2^2-} > {O2^-} > O_2 > {O2^+}`], d: 4,
      c: `Bağ dereceleri {O2^+} 2,5; O_2 2; {O2^-} 1,5; {O2^2-} 1. Bağ derecesi küçüldükçe bağ uzar.` },
    { id: `t-mo-03`, z: 2, m: `Aşağıdaki türlerin hangisinden bir elektron koparıldığında oluşan iyonun bağ enerjisi, nötr türünkinden büyük olur?`,
      s: [`O_2`, `N_2`, `C_2`, `B_2`, `{CN^-}`], d: 0,
      c: `O_2'nin HOMO'su karşı bağ π* orbitalidir; elektron koparılınca bağ derecesi 2'den 2,5'e çıkar, bağ güçlenir. Diğer türlerde HOMO bağ yapıcıdır; bağ derecesi düşer.` },
    { id: `t-mo-04`, z: 2, m: `Molekül orbital kuramına göre,`, o: [`NO paramanyetiktir.`, `{He2^+} iyonunun bağ derecesi sıfırdır.`, `CO ile N_2 izoelektroniktir.`], k: `yargılarından hangileri doğrudur?`,
      s: [`Yalnız I`, `Yalnız III`, `I ve III`, `II ve III`, `I, II ve III`], d: 2,
      c: `NO 11 değerlik elektronludur, π*'da bir eşleşmemiş elektron vardır (I doğru). CO ve N_2 10'ar değerlik elektronludur (III doğru). {He2^+}: σ_{1s}^2 σ*_{1s}^1, BD = 0,5 (II yanlış).` },
    { id: `t-mo-05`, z: 2, m: `Asetilür iyonunun ({C2^2-}) bağ derecesi ve manyetik özelliği aşağıdakilerin hangisinde doğru verilmiştir?`,
      s: [`2 ; paramanyetik`, `2,5 ; paramanyetik`, `3 ; paramanyetik`, `1 ; diyamanyetik`, `3 ; diyamanyetik`], d: 4,
      c: `{C2^2-} 10 değerlik elektronludur, N_2 ile izoelektroniktir: σ_{2s}^2 σ*_{2s}^2 π_{2p}^4 σ_{2p}^2. BD = (8 − 2)/2 = 3, bütün elektronlar eşleşmiştir.` }
  ]
});

HZ.konuTanim({
  id: 't-etkilesim', alan: 'temel', ad: 'Moleküller arası etkileşimler ve fiziksel özellikler',
  giris: `İyon-dipol, dipol-dipol, hidrojen bağı ve London kuvvetleri; kaynama noktası, buhar basıncı ve çözünürlük karşılaştırmaları.`,
  ozet: [
    { b: `Etkileşim türleri`, m: [
      `İyon-dipol: iyonik katıların suda çözünmesi. Dipol-dipol: polar moleküller arasında.`,
      `Hidrojen bağı: F, O veya N'ye bağlı H ile başka bir molekülün F, O, N atomundaki ortaklanmamış çift arasında.`,
      `London kuvvetleri: bütün taneciklerde; elektron sayısı (polarlanabilirlik) ve temas yüzeyi arttıkça artar. Dallanma yüzeyi azaltır.`
    ] },
    { b: `Kaynama noktası karşılaştırmaları`, m: [
      `{H2O} (100 °C) > HF (20 °C) > {NH3} (−33 °C): suyun her molekülü iki H bağı verip alabilir.`,
      `HF > HI > HBr > HCl: HF'de H bağı, diğerlerinde London baskın.`,
      `n-pentan (36 °C) > izopentan (28 °C) > neopentan (10 °C).`,
      `o-nitrofenolün kaynama noktası p-nitrofenolden düşüktür: molekül içi H bağı, moleküller arası H bağını azaltır.`
    ] },
    { b: `Sıvıların özellikleri`, m: [
      `Moleküller arası çekim arttıkça kaynama noktası, viskozite ve yüzey gerilimi artar; buhar basıncı azalır.`,
      `Aynı sıcaklıkta buhar basıncı: dietil eter > aseton > etanol > su.`,
      `Çözünürlük: benzer benzeri çözer; {I2} heksanda iyi, suda az çözünür.`
    ] },
    { b: `Faz diyagramları`, m: [
      `Üçlü noktada üç faz dengededir; kritik sıcaklığın üstünde gaz basınçla sıvılaştırılamaz.`,
      `Suyun katı-sıvı eğrisinin eğimi negatiftir (buz sudan az yoğun): basınç artınca erime noktası düşer.`,
      `{CO2}'nin üçlü noktası 5,1 atm'dir: 1 atm'de katı {CO2} erimeden süblimleşir.`
    ] }
  ],
  tuzaklar: [
    `Dimetil eter molekülleri arasında hidrojen bağı yoktur (H, O'ya bağlı değil); su ile H bağı kurabilir.`,
    `Hidrojen bağı molekül içinde de oluşabilir ve kaynama noktasını düşürür.`,
    `{Br2}'nin sıvı, {Cl2}'nin gaz olması London kuvvetleriyle açıklanır.`
  ],
  kartlar: [
    [`HF, HCl, HBr, HI kaynama noktası sırası?`, `HF > HI > HBr > HCl`],
    [`Pentan izomerlerinde kaynama noktası sırası?`, `n-pentan > izopentan > neopentan`],
    [`Hidrojen bağı için şart?`, `H atomu F, O veya N'ye bağlı olmalı ve karşı molekülde F, O, N'de ortaklanmamış çift bulunmalı.`],
    [`Suyun erime noktası basınçla nasıl değişir?`, `Basınç artınca düşer (katı-sıvı eğrisi negatif eğimli).`],
    [`Kritik sıcaklık nedir?`, `Üzerinde gazın yalnız basınç artırılarak sıvılaştırılamadığı sıcaklık.`],
    [`NaCl suda çözünürken baskın etkileşim?`, `İyon-dipol`]
  ],
  ornekler: [
    { m: `Etanol, dimetil eter ve propan (molar kütleleri yaklaşık 46, 46, 44 g/mol) kaynama noktasına göre sıralayınız.`,
      a: [`Etanolde O–H vardır: moleküller arası H bağı.`, `Dimetil eter polardır ama H bağı yapamaz: dipol-dipol ve London.`, `Propan apolardır: yalnız London.`],
      c: `Etanol (78 °C) > dimetil eter (−24 °C) > propan (−42 °C)` }
  ],
  sorular: [
    { id: `t-etkilesim-01`, z: 1, m: `HF, HCl, HBr ve HI'nın normal kaynama noktalarının büyükten küçüğe sıralanışı aşağıdakilerden hangisidir?`,
      s: [`HF > HI > HBr > HCl`, `HI > HBr > HCl > HF`, `HF > HCl > HBr > HI`, `HI > HF > HBr > HCl`, `HCl > HBr > HI > HF`], d: 0,
      c: `HF molekülleri arasında güçlü hidrojen bağı vardır. Diğerlerinde London kuvvetleri baskındır ve elektron sayısıyla artar: HI > HBr > HCl.` },
    { id: `t-etkilesim-02`, z: 2, m: `Moleküller arası etkileşimlerle ilgili,`, o: [`Neopentanın normal kaynama noktası n-pentanınkinden düşüktür.`, `Oda koşullarında {Br2}'nin sıvı, {Cl2}'nin gaz olması London kuvvetlerindeki farktan kaynaklanır.`, `{CH3OCH3} molekülleri arasında hidrojen bağı vardır.`], k: `yargılarından hangileri doğrudur?`,
      s: [`Yalnız II`, `I ve II`, `I ve III`, `II ve III`, `I, II ve III`], d: 1,
      c: `I doğru: küresel neopentanın temas yüzeyi küçüktür. III yanlış: eterde H atomları C'ye bağlıdır, moleküller arası H bağı oluşmaz. II doğru: {Br2}'nin elektron sayısı ve polarlanabilirliği daha büyüktür.` },
    { id: `t-etkilesim-03`, z: 1, m: `Aşağıdaki maddelerden hangisinin suda çözünmesi sırasında baskın etkileşim iyon-dipol etkileşimidir?`,
      s: [`{CH3OH}`, `{I2}`, `{C6H14}`, `NaCl`, `{CO2}`], d: 3,
      c: `NaCl suda {Na^+} ve {Cl^-} iyonlarına ayrışır; iyonlar su dipolleri tarafından sarılır (hidratlaşma). Metanol H bağıyla, {I2} ve {CO2} dipol-indüklenmiş dipol etkileşimiyle çözünür; heksan çözünmez.` },
    { id: `t-etkilesim-04`, z: 1, m: `Aynı sıcaklıkta su, etanol, aseton ve dietil eterin buhar basınçlarının büyükten küçüğe sıralanışı aşağıdakilerden hangisidir?`,
      s: [`Su > etanol > aseton > dietil eter`, `Dietil eter > aseton > etanol > su`, `Aseton > dietil eter > su > etanol`, `Dietil eter > etanol > aseton > su`, `Etanol > su > dietil eter > aseton`], d: 1,
      c: `Buhar basıncı moleküller arası çekim zayıfladıkça artar. Normal kaynama noktaları: dietil eter 35 °C, aseton 56 °C, etanol 78 °C, su 100 °C; buhar basıncı sırası bunun tersidir.` },
    { id: `t-etkilesim-05`, z: 2, m: `Faz diyagramlarıyla ilgili,`, o: [`1 atm basınçta katı {CO2} ısıtıldığında erimeden süblimleşir.`, `Suyun katı-sıvı denge eğrisinin eğimi negatiftir; basınç artınca buzun erime noktası düşer.`, `Kritik sıcaklığın üzerindeki bir gaz, yalnız basınç artırılarak sıvılaştırılabilir.`], k: `yargılarından hangileri doğrudur?`,
      s: [`Yalnız I`, `I ve II`, `I ve III`, `II ve III`, `I, II ve III`], d: 1,
      c: `I doğru: {CO2}'nin üçlü noktası 5,1 atm'dir, 1 atm'de sıvı faz kararlı değildir. II doğru: buz sudan az yoğundur. III yanlış: kritik sıcaklığın üzerinde hiçbir basınçta sıvılaştırma olmaz.` },
    { id: `t-etkilesim-06`, z: 2, m: `o-Nitrofenolün normal kaynama noktası (214 °C), p-nitrofenolünkinden (279 °C) düşüktür.<br>Bu farkın temel nedeni aşağıdakilerden hangisidir?`,
      s: [`o-Nitrofenolün molar kütlesinin daha küçük olması`, `p-Nitrofenolün apolar olması`, `o-Nitrofenolde London kuvvetlerinin bulunmaması`, `p-Nitrofenolün iyonik yapıda olması`, `o-Nitrofenolde molekül içi hidrojen bağı oluşması`], d: 4,
      c: `o-Nitrofenolde OH ve {NO2} grupları komşudur; molekül içi H bağı oluşur ve moleküller arası H bağı azalır. p-Nitrofenolde gruplar uzaktır, moleküller arası H bağları ağ oluşturur. İki izomerin molar kütlesi aynıdır.` }
  ]
});

HZ.konuTanim({
  id: 't-mol', alan: 'temel', ad: 'Mol kavramı ve stokiyometri',
  giris: `Mol, Avogadro sayısı, temel kanunlar, kaba ve molekül formülü, sınırlayıcı bileşen, verim ve ardışık tepkimeler.`,
  ozet: [
    { b: `Mol`, m: [
      `1 mol = 6,022 * 10^{23} tanecik. n = [[m|M]] = [[N|N_A]]; normal koşullarda (0 °C, 1 atm) 1 mol ideal gaz 22,4 L.`,
      `Kütlenin korunumu, sabit oranlar ve katlı oranlar kanunları; katlı oranlar aynı iki elementin farklı bileşikleri için geçerlidir.`
    ] },
    { b: `Formül bulma`, m: [
      `Yakma analizinde C kütlesi = m_{CO_2} * [[12|44]], H kütlesi = m_{H_2O} * [[2|18]]; O kütlesi farktan bulunur.`,
      `Mol oranı en küçük tam sayılara çevrilir (kaba formül); molar kütle / kaba formül kütlesi = katsayı.`
    ] },
    { b: `Tepkime hesapları`, m: [
      `Sınırlayıcı bileşen: (mol / katsayı) oranı en küçük olan girendir; ürün miktarını o belirler.`,
      `% verim = [[gerçek verim|teorik verim]] * 100. Ardışık tepkimelerde toplam verim adım verimlerinin çarpımıdır.`
    ] }
  ],
  formuller: [
    [`Mol`, `n = [[m|M]] = [[N|N_A]] = [[V|22,4]]`, `son eşitlik normal koşullarda gaz için`],
    [`Verim`, `% verim = [[gerçek|teorik]] * 100`],
    [`Toplam verim`, `η = η_1 * η_2 * ...`]
  ],
  tuzaklar: [
    `Sınırlayıcı bileşeni kütleye değil mol/katsayı oranına bakarak bul.`,
    `{N2O4} ile {NO2} aynı kaba formüle sahiptir; katlı oranlar sorusunda en basit formül istenir.`,
    `Ardışık tepkimelerde ara ürün katsayılarını zincirleme taşı (örneğin 1 {FeS2} → 2 {SO2}).`
  ],
  kartlar: [
    [`Avogadro sayısı?`, `6,022 * 10^{23} mol^{-1}`],
    [`Katlı oranlar kanunu?`, `İki element birden çok bileşik oluşturuyorsa, birinin sabit kütlesiyle birleşen diğerinin kütleleri arasında küçük tam sayılı oran vardır.`],
    [`Sınırlayıcı bileşen nasıl bulunur?`, `mol/katsayı oranı en küçük olan giren.`],
    [`Yakma analizinde H kütlesi?`, `m_{H_2O} * 2/18`],
    [`İki adımlı tepkimede verimler %80 ve %50 ise toplam verim?`, `%40`]
  ],
  ornekler: [
    { m: `C, H ve O içeren 0,600 g bir bileşik yakıldığında 0,880 g {CO2} ve 0,360 g {H2O} oluşuyor. Molar kütlesi 180 g/mol ise molekül formülü nedir?`,
      a: [`C: 0,880 * [[12|44]] = 0,240 g (0,020 mol). H: 0,360 * [[2|18]] = 0,040 g (0,040 mol).`, `O: 0,600 − 0,240 − 0,040 = 0,320 g (0,020 mol).`, `Oran 1 : 2 : 1 → kaba formül {CH2O} (30 g/mol); 180/30 = 6.`],
      c: `{C6H12O6}` }
  ],
  sorular: [
    { id: `t-mol-01`, z: 2, m: `Yalnız C, H ve O içeren 0,600 g bir bileşik tamamen yakıldığında 0,880 g {CO2} ve 0,360 g {H2O} oluşmaktadır. Bileşiğin molar kütlesi 180 g/mol'dür.<br>Bileşiğin molekül formülü aşağıdakilerden hangisidir? (H: 1, C: 12, O: 16)`,
      s: [`{C2H4O2}`, `{C3H6O3}`, `{C4H8O4}`, `{C6H12O6}`, `{C5H10O5}`], d: 3,
      c: `C: 0,880 * 12/44 = 0,240 g = 0,020 mol; H: 0,360 * 2/18 = 0,040 g = 0,040 mol; O: 0,600 − 0,280 = 0,320 g = 0,020 mol. Kaba formül {CH2O} (30). 180/30 = 6 → {C6H12O6}.` },
    { id: `t-mol-02`, z: 2, m: `4,8 g Mg ile 7,3 g HCl içeren çözelti tepkimeye giriyor: Mg + 2HCl -> {MgCl2} + {H2}. Tepkime %80 verimle gerçekleşiyor.<br>Oluşan {H2} kaç gramdır? (H: 1, Mg: 24, Cl: 35,5)`,
      s: [`0,16`, `0,20`, `0,32`, `0,40`, `0,48`], d: 0,
      c: `Mg: 0,20 mol; HCl: 0,20 mol. HCl için mol/katsayı = 0,10, Mg için 0,20; sınırlayıcı HCl. Teorik {H2} 0,10 mol = 0,20 g; %80 verimle 0,16 g.` },
    { id: `t-mol-03`, z: 1, m: `Azot ve oksijenden oluşan iki bileşikte 7 g azotla birleşen oksijen kütleleri 4 g ve 16 g'dır. Birinci bileşiğin formülü {N2O}'dur.<br>İkinci bileşiğin en basit formülü aşağıdakilerden hangisidir? (N: 14, O: 16)`,
      s: [`{NO2}`, `NO`, `{N2O3}`, `{N2O5}`, `{NO3}`], d: 0,
      c: `7 g N = 0,5 mol. Birinci bileşik: 4 g O = 0,25 mol → N:O = 2:1 ({N2O}). İkinci: 16 g O = 1 mol → N:O = 1:2 → {NO2}. Katlı oran 4:16 = 1:4.` },
    { id: `t-mol-04`, z: 1, m: `0,5 mol {CH4} ile ilgili,`, o: [`2 g hidrojen içerir.`, `Tamamen yanması için 0,5 mol {O2} gerekir.`, `3,01 * 10^{23} tane molekül içerir.`], k: `yargılarından hangileri doğrudur? (H: 1, N_A = 6,02 * 10^{23})`,
      s: [`Yalnız I`, `Yalnız III`, `I ve III`, `II ve III`, `I, II ve III`], d: 2,
      c: `I: 0,5 * 4 = 2 mol H = 2 g (doğru). III: 0,5 * 6,02 * 10^{23} = 3,01 * 10^{23} (doğru). II: {CH4} + 2{O2} -> {CO2} + 2{H2O}; 1 mol {O2} gerekir (yanlış).` },
    { id: `t-mol-05`, z: 3, m: `Sülfürik asit pirit ({FeS2}) mineralinden üç adımda elde ediliyor:<br>4{FeS2} + 11{O2} -> 2{Fe2O3} + 8{SO2}<br>2{SO2} + {O2} -> 2{SO3}<br>{SO3} + {H2O} -> {H2SO4}<br>60 g {FeS2}'den toplam %80 verimle kaç gram {H2SO4} elde edilir? (FeS_2: 120, H_2SO_4: 98 g/mol)`,
      s: [`9,8`, `39,2`, `49,0`, `78,4`, `98,0`], d: 3,
      c: `60 g {FeS2} = 0,5 mol. Her {FeS2} 2 {SO2}, her {SO2} 1 {SO3}, her {SO3} 1 {H2SO4} verir: teorik 1,0 mol = 98 g. %80 verimle 78,4 g.` }
  ]
});

HZ.konuTanim({
  id: 't-gaz', alan: 'temel', ad: 'Gazlar',
  giris: `İdeal gaz denklemi, gaz yoğunluğu, Dalton ve Graham yasaları, kinetik teori ve gerçek gazlar.`,
  ozet: [
    { b: `İdeal gaz`, m: [
      `PV = nRT; R = 0,082 L * atm/(mol * K) = 8,314 J/(mol * K).`,
      `Gaz yoğunluğu d = [[PM|RT]]; aynı koşullarda yoğunluk molar kütleyle orantılıdır.`,
      `Sabit hacimli kapta tepkime olursa, sabit sıcaklıkta basınç toplam molle orantılı değişir.`
    ] },
    { b: `Karışımlar ve yayılma`, m: [
      `Dalton: P_{toplam} = ΣP_i; P_i = X_i * P_{toplam}. Su üzerinde toplanan gazda P_{gaz} = P_{toplam} − P_{su}.`,
      `Graham: [[r_1|r_2]] = √([[M_2|M_1]]); aynı koşullarda difüzyon ve efüzyon hızları molar kütlenin karekökü ile ters orantılı.`
    ] },
    { b: `Kinetik teori`, m: [
      `Ortalama kinetik enerji yalnız sıcaklığa bağlıdır: E_k = [[3|2]]RT (mol başına).`,
      `u_{rms} = √([[3RT|M]]) (M kg/mol); aynı sıcaklıkta hafif molekül daha hızlıdır.`
    ] },
    { b: `Gerçek gazlar`, m: [
      `van der Waals: (P + [[an^2|V^2]])(V − nb) = nRT; a çekimi, b molekül öz hacmini düzeltir.`,
      `Sıkıştırılabilirlik Z = [[PV|nRT]]; yüksek sıcaklık ve düşük basınçta Z → 1 (ideale yaklaşma).`
    ] }
  ],
  formuller: [
    [`İdeal gaz`, `PV = nRT`],
    [`Gaz yoğunluğu`, `d = [[PM|RT]]`],
    [`Graham`, `[[r_1|r_2]] = √([[M_2|M_1]])`],
    [`Hız`, `u_{rms} = √([[3RT|M]])`],
    [`van der Waals`, `(P + [[an^2|V^2]])(V − nb) = nRT`]
  ],
  tuzaklar: [
    `Aynı sıcaklıkta bütün gazların ortalama kinetik enerjisi eşittir; hızları farklıdır.`,
    `Gerçek gazlar düşük sıcaklık ve yüksek basınçta idealden en çok sapar.`,
    `Su buharı oluşan tepkimelerde, sıcaklık suyun kaynama noktasının altındaysa su gaz basıncına katılmaz.`
  ],
  kartlar: [
    [`Gaz yoğunluğu formülü?`, `d = PM/RT`],
    [`Aynı T'de {H2} ve {O2}'nin u_rms oranı?`, `√(32/2) = 4`],
    [`van der Waals a ve b neyi düzeltir?`, `a: moleküller arası çekim; b: molekül öz hacmi`],
    [`Gerçek gaz ne zaman ideale yaklaşır?`, `Yüksek sıcaklık, düşük basınç`],
    [`Dalton kısmi basınç yasası?`, `P_i = X_i * P_toplam`],
    [`Kinetik enerji neye bağlıdır?`, `Yalnız mutlak sıcaklığa`]
  ],
  ornekler: [
    { m: `Sabit hacimli bir kapta 0,4 mol {H2} ve 0,3 mol {O2} vardır; toplam basınç 1,4 atm'dir. Gazlar tam verimle {H2O}(g) oluşturuyor; sıcaklık sabit ve su gaz hâlinde. Son toplam basınç ve {O2}'nin kısmi basıncı nedir?`,
      a: [`2{H2} + {O2} -> 2{H2O}: 0,4 mol {H2} 0,2 mol {O2} ile tepkimeye girer; sınırlayıcı {H2}.`, `Son durumda 0,4 mol {H2O} + 0,1 mol {O2} = 0,5 mol.`, `P = 1,4 * [[0,5|0,7]] = 1,0 atm; P_{O_2} = 1,0 * [[0,1|0,5]] = 0,2 atm.`],
      c: `1,0 atm; 0,2 atm` }
  ],
  sorular: [
    { id: `t-gaz-01`, z: 1, m: `Aynı koşullarda X gazının difüzyon hızı {CH4} gazının difüzyon hızının yarısıdır.<br>X gazının molar kütlesi kaç g/mol'dür? ({CH4}: 16 g/mol)`,
      s: [`8`, `32`, `48`, `64`, `128`], d: 3,
      c: `[[r_X|r_{CH_4}]] = √([[16|M_X]]) = [[1|2]] → [[16|M_X]] = [[1|4]] → M_X = 64 g/mol ({SO2} olabilir).` },
    { id: `t-gaz-02`, z: 1, m: `Aynı sıcaklıktaki {H2} ve {O2} gazları için ortalama kinetik enerji oranı ([[E_{H_2}|E_{O_2}]]) ve karekök ortalama hız oranı ([[u_{H_2}|u_{O_2}]]) sırasıyla aşağıdakilerden hangisidir?`,
      s: [`1 ; 16`, `1 ; 4`, `16 ; 4`, `4 ; 4`, `1 ; ¼`], d: 1,
      c: `Ortalama kinetik enerji yalnız sıcaklığa bağlıdır: oran 1. u_{rms} ∝ [[1|√M]]: √([[32|2]]) = 4.` },
    { id: `t-gaz-03`, z: 2, m: `van der Waals denklemiyle ilgili,`, o: [`a sabiti moleküller arası çekim kuvvetlerini hesaba katar.`, `b sabiti gaz moleküllerinin öz hacmini hesaba katar.`, `Gerçek gazlar yüksek sıcaklık ve düşük basınçta ideal davranışa yaklaşır.`], k: `yargılarından hangileri doğrudur?`,
      s: [`Yalnız I`, `Yalnız II`, `Yalnız III`, `I ve II`, `I, II ve III`], d: 4,
      c: `Üç yargı da doğrudur. Yüksek sıcaklık ve düşük basınçta moleküller arası çekim ve öz hacim etkisi önemsizleşir; düşük sıcaklık ve yüksek basınçta ise idealden sapma büyür.` },
    { id: `t-gaz-04`, z: 2, m: `27 °C ve 1,64 atm'de yoğunluğu 2,0 g/L olan bir gazın molar kütlesi kaç g/mol'dür? (R = 0,082 L * atm/(mol * K))`,
      s: [`4`, `15`, `28`, `30`, `44`], d: 3,
      c: `M = [[dRT|P]] = [[2,0 * 0,082 * 300|1,64]] = [[49,2|1,64]] = 30 g/mol.` },
    { id: `t-gaz-05`, z: 2, m: `Sabit hacimli bir kapta 0,4 mol {H2} ve 0,3 mol {O2} gazları bulunmakta ve toplam basınç 1,4 atm'dir. Gazlar 2{H2}(g) + {O2}(g) -> 2{H2O}(g) tepkimesine göre tam verimle tepkimeye giriyor. Sıcaklık sabit tutuluyor ve su gaz hâlinde kalıyor.<br>Tepkime sonunda kaptaki toplam basınç kaç atm olur?`,
      s: [`1,0`, `1,2`, `1,4`, `1,6`, `1,8`], d: 0,
      c: `Sınırlayıcı {H2}: 0,4 mol {H2} 0,2 mol {O2} harcar, 0,4 mol {H2O} oluşur; 0,1 mol {O2} artar. Toplam mol 0,7'den 0,5'e iner. P = 1,4 * [[0,5|0,7]] = 1,0 atm.` },
    { id: `t-gaz-06`, z: 2, m: `Su üzerinde 25 °C'de toplanan {O2} gazının toplam basıncı 750 mmHg, hacmi 246 mL'dir. 25 °C'de suyun buhar basıncı 24 mmHg'dır.<br>Toplanan {O2} kaç moldür? (R = 0,082 L * atm/(mol * K); 760 mmHg = 1 atm)`,
      s: [`8,8 * 10^{-3}`, `9,6 * 10^{-3}`, `9,9 * 10^{-3}`, `1,0 * 10^{-2}`, `1,2 * 10^{-2}`], d: 1,
      c: `P_{O_2} = 750 − 24 = 726 mmHg = 0,955 atm. n = [[PV|RT]] = [[0,955 * 0,246|0,082 * 298]] = [[0,2350|24,44]] = 9,6 * 10^{-3} mol.` }
  ]
});

HZ.konuTanim({
  id: 't-cozelti', alan: 'temel', ad: 'Çözeltiler ve derişim birimleri',
  giris: `Molarite, molalite, mol kesri, kütlece yüzde, ppm ve ppb; yoğunluktan derişim, seyreltme ve karıştırma.`,
  ozet: [
    { b: `Derişim birimleri`, m: [
      `Molarite M = [[n_{çözünen}|V_{çözelti} (L)]]; molalite m = [[n_{çözünen}|kg çözücü]]; mol kesri X_i = [[n_i|n_{toplam}]].`,
      `Kütlece % = [[m_{çözünen}|m_{çözelti}]] * 100; ppm = mg/kg (seyreltik sulu çözeltide ≈ mg/L), ppb = μg/kg.`,
      `Sıcaklık artınca hacim değiştiğinden molarite değişir; molalite, mol kesri ve kütlece yüzde değişmez.`
    ] },
    { b: `Dönüşümler`, m: [
      `Kütlece yüzde ve yoğunluktan molarite: M = [[10 * % * d|M_A]] (d g/mL).`,
      `Molariteden molaliteye: 1 L çözeltinin kütlesinden çözünen kütlesi çıkarılır, çözücü kütlesi bulunur.`
    ] },
    { b: `Seyreltme ve karıştırma`, m: [
      `Seyreltmede mol sabittir: M_1V_1 = M_2V_2.`,
      `Karıştırmada ortak iyonun mol sayıları toplanır, toplam hacme bölünür ({CaCl2}'de [{Cl^-}] = 2 * M).`
    ] }
  ],
  formuller: [
    [`Yüzde ve yoğunluktan molarite`, `M = [[10 * % * d|M_A]]`],
    [`Seyreltme`, `M_1V_1 = M_2V_2`],
    [`Karıştırma`, `M_{son} = [[ΣM_iV_i|ΣV_i]]`]
  ],
  tuzaklar: [
    `Mol kesrinde paydaya bütün bileşenlerin molü yazılır; yalnız çözücü molüne bölmek yanlış olur.`,
    `ppm ile ppb arasında 1000 kat vardır: 0,25 ppm = 250 ppb.`,
    `İyon derişiminde tuzun formülündeki katsayıyı unutma: 0,30 M {CaCl2}'de [{Cl^-}] = 0,60 M.`
  ],
  kartlar: [
    [`Sıcaklıkla değişen derişim birimi?`, `Molarite (hacme bağlı)`],
    [`%36,5'lik, d = 1,18 g/mL HCl'nin molaritesi?`, `11,8 M`],
    [`1 ppm sulu çözelti ≈ ?`, `1 mg/L`],
    [`Molalitenin paydası?`, `Çözücünün kilogramı`],
    [`Seyreltmede ne sabit kalır?`, `Çözünenin mol sayısı`]
  ],
  ornekler: [
    { m: `Kütlece %20 etanol (46 g/mol) içeren sulu çözeltide etanolün mol kesri kaçtır?`,
      a: [`100 g çözeltide 20 g etanol (0,435 mol) ve 80 g su (4,444 mol).`, `X = [[0,435|0,435 + 4,444]] = 0,089.`],
      c: `0,089` }
  ],
  sorular: [
    { id: `t-cozelti-01`, z: 1, m: `Kütlece %36,5'lik ve yoğunluğu 1,18 g/mL olan HCl çözeltisinin molaritesi kaçtır? (HCl: 36,5 g/mol)`,
      s: [`1,8`, `3,8`, `5,9`, `10,0`, `11,8`], d: 4,
      c: `M = [[10 * % * d|M_A]] = [[10 * 36,5 * 1,18|36,5]] = 11,8 M.` },
    { id: `t-cozelti-02`, z: 2, m: `2,00 M NaOH çözeltisinin yoğunluğu 1,08 g/mL'dir.<br>Bu çözeltinin molalitesi kaç mol/kg'dır? (NaOH: 40 g/mol)`,
      s: [`2,00`, `2,16`, `2,22`, `2,51`, `2,79`], d: 0,
      c: `1 L çözeltinin kütlesi 1080 g; içindeki NaOH 2,00 * 40 = 80 g; su 1000 g = 1,000 kg. m = [[2,00|1,000]] = 2,00 mol/kg.` },
    { id: `t-cozelti-03`, z: 1, m: `Bir göl suyunda kurşun iyonu derişimi 0,25 mg/L olarak ölçülmüştür.<br>Bu derişim aşağıdakilerden hangisine eşittir? (Çözeltinin yoğunluğu 1,00 g/mL alınacaktır.)`,
      s: [`25 ppb`, `2500 ppb`, `0,025 ppm`, `2,5 ppm`, `250 ppb`], d: 4,
      c: `0,25 mg/L = 0,25 mg/kg = 0,25 ppm. 1 ppm = 1000 ppb olduğundan 250 ppb.` },
    { id: `t-cozelti-04`, z: 2, m: `200 mL 0,30 M {CaCl2} çözeltisi ile 300 mL 0,20 M NaCl çözeltisi karıştırılıyor.<br>Son çözeltide [{Cl^-}] kaç M'dir? (Hacimler toplanabilir kabul edilecektir.)`,
      s: [`0,17`, `0,24`, `0,30`, `0,36`, `0,48`], d: 3,
      c: `{Cl^-} molü: 0,200 * 0,30 * 2 = 0,120 mol ve 0,300 * 0,20 = 0,060 mol; toplam 0,180 mol. 0,500 L'de [{Cl^-}] = 0,36 M.` },
    { id: `t-cozelti-05`, z: 2, m: `Kütlece %20 etanol ({C2H5OH}) içeren sulu çözeltide etanolün mol kesri yaklaşık kaçtır? ({C2H5OH}: 46, {H2O}: 18 g/mol)`,
      s: [`0,049`, `0,089`, `0,098`, `0,10`, `0,20`], d: 1,
      c: `100 g çözeltide 20 g etanol = 0,435 mol, 80 g su = 4,444 mol. X = [[0,435|4,879]] = 0,089. (0,098 sonucu, etanol molünü yalnız su molüne bölmekten gelir.)` },
    { id: `t-cozelti-06`, z: 1, m: `Bir şeker çözeltisinin sıcaklığı 20 °C'den 60 °C'ye çıkarılıyor (buharlaşma yok).<br>Bu çözeltinin,`, o: [`molaritesi`, `molalitesi`, `mol kesri`], k: `niceliklerinden hangileri değişir?`,
      s: [`Yalnız I`, `Yalnız II`, `I ve III`, `II ve III`, `I, II ve III`], d: 0,
      c: `Isıtılınca çözeltinin hacmi genleşir; molarite azalır. Molalite ve mol kesri yalnız mol ve kütlelere bağlıdır, değişmez.` }
  ]
});
