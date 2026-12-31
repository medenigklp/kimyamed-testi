/* Kimya Olimpiyatı · Tepkimeler: termodinamik, denge, asit-baz, çözünürlük, elektrokimya, kinetik */
HZ.konuTanim({
  id: 'ol-termo', alan: 'tepkime', ad: 'Termokimya ve kimyasal termodinamik',
  giris: `Birinci yasa, Hess yasası ve kalorimetri; entropi, Gibbs serbest enerjisi, istemlilik sıcaklığı ve faz geçişleri.`,
  ozet: [
    { b: `Enerji ve entalpi`, m: [
      `ΔU = q + w; sisteme verilen ısı ve sisteme yapılan iş pozitiftir. Genleşme işi w = −P_{dış}ΔV.`,
      `Sabit hacimde q_V = ΔU (bomba kalorimetresi), sabit basınçta q_P = ΔH. ΔH = ΔU + Δn_{gaz}RT.`,
      `Hess yasası: entalpi durum fonksiyonudur; denklemler toplanınca ΔH'ler de toplanır, ters çevrilince işaret değişir.`,
      `ΔH°_r = ΣΔH°_f(ürün) − ΣΔH°_f(giren); bağ enerjileriyle (gaz fazı) ΔH ≈ Σ kırılan − Σ oluşan.`,
      `Kalorimetri: q = m · c · ΔT ya da q = C_{kal} · ΔT; tepkimenin ısısı çözeltinin ve kalorimetrenin aldığı ısının ters işaretlisidir.`
    ] },
    { b: `Entropi ve Gibbs`, m: [
      `ΔS°_r = ΣS°(ürün) − ΣS°(giren); S° değerleri mutlaktır, elementler için sıfır değildir. Faz geçişinde ΔS = [[ΔH|T]].`,
      `ΔG = ΔH − TΔS; sabit T ve P'de ΔG < 0 istemli, ΔG = 0 denge. İşaret değişiminin olduğu sıcaklık T = [[ΔH|ΔS]].`,
      `ΔH < 0, ΔS > 0 her sıcaklıkta istemli; ΔH > 0, ΔS < 0 hiçbir sıcaklıkta istemli değil; diğer iki durum sıcaklığa bağlı.`,
      `ΔG° = −RT ln K: ΔG° negatifse K > 1.`
    ] }
  ],
  formuller: [
    [`Entalpi–iç enerji`, `ΔH = ΔU + Δn_g RT`],
    [`Oluşum entalpisi`, `ΔH°_r = ΣΔH°_f(ü) − ΣΔH°_f(g)`],
    [`Gibbs`, `ΔG = ΔH − TΔS`],
    [`İstemlilik sınırı`, `T = [[ΔH|ΔS]]`],
    [`Faz geçişi entropisi`, `ΔS = [[ΔH_{geçiş}|T_{geçiş}]]`],
    [`Kalorimetri`, `q = m · c · ΔT`]
  ],
  tuzaklar: [
    `ΔH kJ, ΔS çoğu zaman J/K verilir; birimleri eşitlemeden T = ΔH/ΔS hesaplama.`,
    `Bomba kalorimetresinde ölçülen ΔU'dur; ΔH için Δn_gRT düzeltmesi gerekir (Δn_g yalnız gazlar).`,
    `Elementlerin standart oluşum entalpisi sıfırdır ama standart molar entropisi sıfır değildir.`,
    `Kalorimetride çözelti ısındıysa tepkime ekzotermiktir: ΔH işareti negatif yazılır.`
  ],
  kartlar: [
    [`Bomba kalorimetresi neyi ölçer?`, `ΔU (sabit hacimde ısı)`],
    [`ΔH < 0 ve ΔS > 0 olan tepkime ne zaman istemlidir?`, `Her sıcaklıkta`],
    [`Normal kaynama noktasında ΔG_{buh}?`, `0`],
    [`ΔG° ile K ilişkisi?`, `ΔG° = −RT ln K`],
    [`Hess yasasının dayanağı?`, `Entalpinin durum fonksiyonu olması`],
    [`Bağ enerjisiyle ΔH?`, `Σ kırılan − Σ oluşan`]
  ],
  ornekler: [
    { m: `Grafitin elmasa dönüşümü için 298 K'de ΔH° = +1,9 kJ/mol ve ΔS° = −3,3 J/(mol·K)'dir. Bu dönüşüm standart koşullarda herhangi bir sıcaklıkta istemli olabilir mi?`,
      a: [`ΔG° = ΔH° − TΔS° = 1,9 + T × 0,0033 kJ/mol.`, `Her iki terim de pozitiftir; ΔG° her sıcaklıkta pozitif kalır.`, `1 atm'de dönüşüm istemli değildir; elmas sentezi yüksek basınç gerektirir (basınç, daha yoğun elmas lehine çalışır).`],
      c: `Hayır; 1 atm'de hiçbir sıcaklıkta` },
    { m: `Bir bomba kalorimetresinde (ısı kapasitesi 9,80 kJ/°C) 1,00 g naftalin ({C10H8}, 128 g/mol) yakılınca sıcaklık 4,10 °C artıyor. Naftalinin molar yanma iç enerjisini ve 298 K'deki yanma entalpisini bulunuz. (R = 8,314 J/(mol·K))`,
      a: [`q = 9,80 × 4,10 = 40,18 kJ; n = [[1,00|128]] = 7,813 * 10^{-3} mol.`, `ΔU = −[[40,18|7,813 * 10^{-3}]] = −5143 kJ/mol.`, `{C10H8}(k) + 12{O2} -> 10{CO2} + 4{H2O}(s): Δn_g = 10 − 12 = −2.`, `ΔH = ΔU + Δn_gRT = −5143 + (−2)(8,314 * 10^{-3})(298) = −5148 kJ/mol.`],
      c: `ΔU ≈ −5143 kJ/mol; ΔH ≈ −5148 kJ/mol` }
  ],
  sorular: [
    { id: `ol-termo-01`, z: 2, m: `Aşağıdaki tepkime entalpileri veriliyor:<br>C(grafit) + {O2}(g) -> {CO2}(g)  ΔH° = −393,5 kJ<br>{H2}(g) + ½{O2}(g) -> {H2O}(s)  ΔH° = −285,8 kJ<br>{C2H2}(g) + [[5|2]]{O2}(g) -> 2{CO2}(g) + {H2O}(s)  ΔH° = −1299,6 kJ<br>Asetilenin ({C2H2}) standart oluşum entalpisi kaç kJ/mol'dür?`,
      s: [`−226,8`, `+226,8`, `+512,6`, `+620,3`, `+1299,6`], d: 1,
      c: `2C + {H2} -> {C2H2}: 2(−393,5) + (−285,8) − (−1299,6) = −787,0 − 285,8 + 1299,6 = +226,8 kJ/mol. (Su terimi unutulursa +512,6 bulunur.)` },
    { id: `ol-termo-02`, z: 2, m: `Sıvı benzenin bomba kalorimetresinde ölçülen molar yanma iç enerjisi 298 K'de ΔU = −3263,9 kJ/mol'dür:<br>{C6H6}(s) + [[15|2]]{O2}(g) -> 6{CO2}(g) + 3{H2O}(s)<br>Aynı sıcaklıkta benzenin molar yanma entalpisi kaç kJ/mol'dür? (R = 8,314 J/(mol * K))`,
      s: [`−3275,0`, `−3271,3`, `−3267,6`, `−3263,9`, `−3260,2`], d: 2,
      c: `Δn_g = 6 − 7,5 = −1,5. ΔH = ΔU + Δn_gRT = −3263,9 + (−1,5)(8,314 * 10^{-3})(298) = −3263,9 − 3,7 = −3267,6 kJ/mol.` },
    { id: `ol-termo-03`, z: 3, m: `{CaCO3}(k) -> CaO(k) + {CO2}(g) tepkimesi için ΔH° = +178 kJ ve ΔS° = +161 J/K'dir. ΔH° ve ΔS°'nin sıcaklıkla değişmediği varsayılıyor.<br>Tepkime standart koşullarda hangi sıcaklığın üstünde istemli olur?`,
      s: [`1,1 K`, `298 K`, `561 K`, `833 K`, `1106 K`], d: 4,
      c: `T = [[ΔH°|ΔS°]] = [[178 000 J|161 J/K]] = 1106 K (≈ 833 °C). Birimler eşitlenmezse 1,1 K bulunur; 833 değeri santigrattır.` },
    { id: `ol-termo-04`, z: 2, m: `Benzenin normal kaynama noktası 80,1 °C, molar buharlaşma entalpisi 30,8 kJ/mol'dür.<br>ΔH ve ΔS'nin sıcaklıkla değişmediği varsayılırsa 25 °C ve 1 atm'de benzenin buharlaşmasının ΔG değeri yaklaşık kaç kJ/mol'dür?`,
      s: [`−26,0`, `−4,8`, `0`, `+4,8`, `+30,8`], d: 3,
      c: `ΔS = [[30 800|353,2]] = 87,2 J/(mol * K). ΔG = 30,8 − 298 × 0,0872 = 30,8 − 26,0 = +4,8 kJ/mol: 1 atm'de 25 °C'de buharlaşma istemli değildir.` },
    { id: `ol-termo-05`, z: 2, m: `Bir kahve fincanı kalorimetresinde 50,0 mL 1,00 M HCl ile 50,0 mL 1,00 M NaOH karıştırılıyor; sıcaklık 22,0 °C'den 28,8 °C'ye çıkıyor. Çözeltinin yoğunluğu 1,00 g/mL, öz ısısı 4,18 J/(g * °C)'dir; kalorimetrenin ısı kapasitesi ihmal ediliyor.<br>Nötralleşme entalpisi kaç kJ/mol'dür?`,
      s: [`−56,8`, `−28,4`, `−5,68`, `−2,84`, `+56,8`], d: 0,
      c: `q = 100 × 4,18 × 6,8 = 2842 J. 0,0500 mol su oluşur: ΔH = −[[2,842 kJ|0,0500 mol]] = −56,8 kJ/mol (çözelti ısındığı için negatif).` },
    { id: `ol-termo-06`, z: 2, m: `Termodinamikle ilgili,`, o: [`Elementlerin standart hâllerinin hem oluşum entalpileri hem de standart molar entropileri sıfırdır.`, `ΔH < 0 ve ΔS > 0 olan bir tepkime her sıcaklıkta istemlidir.`, `Mükemmel bir kristalin 0 K'deki entropisi sıfırdır.`], k: `yargılarından hangileri doğrudur?`,
      s: [`Yalnız II`, `Yalnız III`, `I ve II`, `II ve III`, `I, II ve III`], d: 3,
      c: `Standart molar entropiler mutlak değerlerdir ve elementler için de sıfırdan büyüktür (I yanlış). II, ΔG = ΔH − TΔS'nin her T'de negatif olmasından; III, termodinamiğin üçüncü yasasından doğrudur.` }
  ]
});

HZ.konuTanim({
  id: 'ol-denge', alan: 'tepkime', ad: 'Kimyasal denge',
  giris: `Denge sabiti ifadeleri, Kc–Kp ilişkisi, ICE tabloları, ayrışma derecesi, Le Chatelier ilkesi, ΔG° = −RT ln K ve van 't Hoff denklemi.`,
  ozet: [
    { b: `Denge sabiti`, m: [
      `aA + bB ⇌ cC + dD için K_c = [[[C]^c[D]^d|[A]^a[B]^b]]; saf katı ve sıvılar ifadeye girmez.`,
      `K_p = K_c(RT)^{Δn}; Δn gaz ürünlerin ve girenlerin katsayı farkıdır.`,
      `Denklem ters çevrilince K → 1/K; n ile çarpılınca K → K^n; denklemler toplanınca K'ler çarpılır.`,
      `Tepkime oranı Q < K ise ileri, Q > K ise geri yönde ilerler.`
    ] },
    { b: `Hesap stratejileri`, m: [
      `ICE tablosu: başlangıç, değişim (stokiyometriyle), denge. K çok küçükse x ihmali yapılır; sonucu %5 kuralıyla denetle.`,
      `Ayrışma derecesi α: {N2O4} ⇌ 2{NO2} için toplam basınç P ise K_p = [[4α^2P|1 − α^2]].`,
      `Kısmi basınçlar mol kesriyle: P_i = X_iP_{top}.`
    ] },
    { b: `Termodinamik bağlantı`, m: [
      `ΔG° = −RT ln K; ΔG = ΔG° + RT ln Q.`,
      `van 't Hoff: ln [[K_2|K_1]] = −[[ΔH°|R]]([[1|T_2]] − [[1|T_1]]). Ekzotermik tepkimede sıcaklık artınca K küçülür.`,
      `Le Chatelier: derişim, basınç (hacim) ve sıcaklık değişimine sistem karşı koyar; katalizör dengeyi kaydırmaz, dengeye ulaşmayı hızlandırır. Sabit hacimde soy gaz eklemek dengeyi değiştirmez.`
    ] }
  ],
  formuller: [
    [`Kp–Kc`, `K_p = K_c(RT)^{Δn}`],
    [`Gibbs–denge`, `ΔG° = −RT ln K`],
    [`van 't Hoff`, `ln [[K_2|K_1]] = −[[ΔH°|R]]([[1|T_2]] − [[1|T_1]])`],
    [`{N2O4} ayrışması`, `K_p = [[4α^2P|1 − α^2]]`],
    [`Ters denklem`, `K' = [[1|K]]`]
  ],
  tuzaklar: [
    `K ifadesine katı ve saf sıvı yazılmaz; {CaCO3} ⇌ CaO + {CO2} için K_p = P_{CO2}.`,
    `Sıcaklık dışındaki hiçbir değişiklik K'yi değiştirmez.`,
    `van 't Hoff'ta ln kullan; log ile çalışırsan 2,303 çarpanını ekle.`,
    `Denklem yarıya bölünürse K'nin karekökü alınır, yarısı değil.`
  ],
  kartlar: [
    [`Ekzotermik tepkimede sıcaklık artınca K?`, `Küçülür`],
    [`Sabit hacimde He eklemek dengeyi kaydırır mı?`, `Hayır`],
    [`Denklem 2 ile çarpılırsa K?`, `K^2`],
    [`Q > K ise tepkime hangi yöne ilerler?`, `Geri (girenler) yönüne`],
    [`ΔG° = 0 ise K?`, `1`],
    [`Katalizörün dengeye etkisi?`, `Dengeyi kaydırmaz, ulaşmayı hızlandırır`]
  ],
  ornekler: [
    { m: `{PCl5}(g) ⇌ {PCl3}(g) + {Cl2}(g) için 250 °C'de K_c = 0,0414'tür. 1,00 L'lik kaba 0,100 mol {PCl5} konuluyor. Dengede {PCl5}'in ayrışma yüzdesini bulunuz.`,
      a: [`[[x^2|0,100 − x]] = 0,0414 → x^2 + 0,0414x − 0,00414 = 0.`, `x = [[−0,0414 + √(0,001714 + 0,01656)|2]] = [[−0,0414 + 0,1352|2]] = 0,0469 M.`, `Ayrışma = [[0,0469|0,100]] = %46,9 (burada x ihmali yapılamaz).`],
      c: `≈ %47` },
    { m: `{N2}(g) + 3{H2}(g) ⇌ 2{NH3}(g) için 500 K'de K_c = 0,10'dur. Aynı sıcaklıkta K_p'yi bulunuz. (R = 0,0821 L·atm/(mol·K))`,
      a: [`Δn = 2 − 4 = −2.`, `K_p = K_c(RT)^{−2} = [[0,10|(0,0821 × 500)^2]] = [[0,10|1685]] = 5,9 * 10^{-5}.`],
      c: `K_p ≈ 5,9 * 10^{-5}` }
  ],
  sorular: [
    { id: `ol-denge-01`, z: 2, m: `1,00 L'lik kapalı bir kaba 0,500 mol {H2} ve 0,500 mol {I2} konuluyor. 448 °C'de {H2}(g) + {I2}(g) ⇌ 2HI(g) tepkimesi için K_c = 50,0'dır.<br>Dengede HI derişimi kaç mol/L'dir? (√50 = 7,07)`,
      s: [`0,390`, `0,780`, `0,862`, `0,925`, `1,00`], d: 1,
      c: `[[(2x)^2|(0,500 − x)^2]] = 50,0 → [[2x|0,500 − x]] = 7,07 → x = [[3,54|9,07]] = 0,390. [HI] = 2x = 0,780 M.` },
    { id: `ol-denge-02`, z: 2, m: `Belirli bir sıcaklıkta {N2}(g) + 3{H2}(g) ⇌ 2{NH3}(g) tepkimesinin denge sabiti K = 2,5 * 10^{-3}'tür.<br>Aynı sıcaklıkta {NH3}(g) ⇌ ½{N2}(g) + [[3|2]]{H2}(g) tepkimesinin denge sabiti kaçtır?`,
      s: [`1,25 * 10^{-3}`, `2,5 * 10^{-3}`, `5,0 * 10^{-2}`, `10`, `20`], d: 4,
      c: `Denklem ters çevrilip yarıya bölünmüştür: K' = (2,5 * 10^{-3})^{−1/2} = [[1|0,050]] = 20.` },
    { id: `ol-denge-03`, z: 3, m: `{N2O4}(g) ⇌ 2{NO2}(g) dengesinde 25 °C'de toplam basınç 1,00 atm iken {N2O4}'ün %18,5'i ayrışmış durumdadır.<br>Bu sıcaklıkta K_p kaçtır?`,
      s: [`0,0342`, `0,137`, `0,142`, `0,185`, `0,370`], d: 2,
      c: `Başlangıçta 1 mol alınırsa dengede 1 − α ve 2α mol, toplam 1 + α. K_p = [[4α^2P|1 − α^2]] = [[4 × 0,0342|1 − 0,0342]] = [[0,137|0,966]] = 0,142.` },
    { id: `ol-denge-04`, z: 2, m: `Bir tepkimenin 25 °C'deki denge sabiti K = 1,0 * 10^{-5}'tir.<br>Bu tepkimenin standart Gibbs enerjisi değişimi yaklaşık kaç kJ'dür? (R = 8,314 J/(mol * K); ln 10 = 2,303)`,
      s: [`−28,5`, `−12,4`, `+12,4`, `+28,5`, `+65,7`], d: 3,
      c: `ΔG° = −RT ln K = −8,314 × 298 × (−5 × 2,303) = +28 500 J = +28,5 kJ. (ln yerine log kullanılırsa 12,4 bulunur.)` },
    { id: `ol-denge-05`, z: 3, m: `Bir tepkimenin denge sabiti 300 K'de 1,0 * 10^2, 400 K'de 1,0'dır. ΔH° sıcaklıkla değişmiyor.<br>Tepkimenin ΔH° değeri yaklaşık kaç kJ'dür? (R = 8,314 J/(mol * K); ln 100 = 4,61)`,
      s: [`−45,9`, `−20,0`, `+20,0`, `+45,9`, `+105`], d: 0,
      c: `ln [[K_2|K_1]] = −4,61 = −[[ΔH°|8,314]]([[1|400]] − [[1|300]]) = [[ΔH°|8,314]] × 8,33 * 10^{-4} → ΔH° = −[[4,61 × 8,314|8,33 * 10^{-4}]] = −46 000 J ≈ −45,9 kJ. K sıcaklıkla azaldığı için tepkime ekzotermiktir.` },
    { id: `ol-denge-06`, z: 2, m: `2{SO2}(g) + {O2}(g) ⇌ 2{SO3}(g)  ΔH < 0<br>dengesi kapalı bir kapta kurulmuştur. Bu dengeyle ilgili,`, o: [`Sabit sıcaklıkta kabın hacmi küçültülürse {SO3} miktarı artar.`, `Sıcaklık artırılırsa denge sabiti küçülür.`, `Sabit hacim ve sıcaklıkta kaba He eklenirse denge ürünler yönüne kayar.`], k: `yargılarından hangileri doğrudur?`,
      s: [`Yalnız I`, `Yalnız II`, `Yalnız III`, `I ve II`, `I, II ve III`], d: 3,
      c: `Hacim küçülünce denge gaz mol sayısının az olduğu ürünler yönüne kayar (I). Tepkime ekzotermik olduğundan K sıcaklıkla azalır (II). Sabit hacimde He kısmi basınçları değiştirmez; denge kaymaz (III yanlış).` }
  ]
});

HZ.konuTanim({
  id: 'ol-asitbaz', alan: 'tepkime', ad: 'Asit-baz dengeleri, tamponlar ve titrasyon',
  giris: `Zayıf asit ve bazlarda pH, ikinci derece denklem gerektiren durumlar, çok protonlu asitler, amfoter türler, tuz çözeltileri, tamponlar ve titrasyon eğrileri.`,
  ozet: [
    { b: `Zayıf asit ve bazlar`, m: [
      `K_aK_b = K_w = 1,0 * 10^{-14} (25 °C); pK_a + pK_b = 14.`,
      `Zayıf asitte [{H^+}] ≈ √(K_aC) yalnız [[[H^+]|C]] < %5 ise geçerlidir; değilse x^2 + K_ax − K_aC = 0 çözülür.`,
      `Çok protonlu asitlerde pH'yi birinci basamak belirler; {H2A} çözeltisinde [{A^2-}] ≈ K_{a2}.`,
      `Amfoter türler ({HCO3^-}, {H2PO4^-}): pH ≈ [[pK_{a1} + pK_{a2}|2]] (derişimden neredeyse bağımsız).`
    ] },
    { b: `Tuzlar ve tamponlar`, m: [
      `Zayıf bazın tuzu ({NH4Cl}) asidik: K_h = [[K_w|K_b]]. Zayıf asidin tuzu ({CH3COONa}) bazik.`,
      `Henderson–Hasselbalch: pH = pK_a + log [[[A^-]|[HA]]]. Tampon kapasitesi [{A^-}] = [HA] iken ve toplam derişim büyükken en yüksektir.`,
      `Tampona kuvvetli asit/baz eklenince önce stokiyometri (mol), sonra Henderson–Hasselbalch uygulanır.`
    ] },
    { b: `Titrasyon`, m: [
      `Zayıf asit–kuvvetli baz: yarı eşdeğerlikte pH = pK_a; eşdeğerlikte çözelti eşlenik bazdan dolayı baziktir.`,
      `Eşdeğerlikte toplam hacmin arttığını unutma: tuz derişimi seyrelir.`,
      `İndikatör, dönüm aralığı (pK_{In} ± 1) eşdeğerlik noktasındaki dik sıçramaya düşecek şekilde seçilir; kuvvetli asit–kuvvetli bazda sıçrama yaklaşık pH 4–10 arasıdır.`
    ] }
  ],
  formuller: [
    [`Zayıf asit (tam çözüm)`, `x = [[−K_a + √(K_a^2 + 4K_aC)|2]]`],
    [`Tuz hidrolizi`, `K_h = [[K_w|K_b]] ya da [[K_w|K_a]]`],
    [`Henderson–Hasselbalch`, `pH = pK_a + log [[[A^-]|[HA]]]`],
    [`Amfoter tür`, `pH ≈ [[pK_{a1} + pK_{a2}|2]]`],
    [`Yarı eşdeğerlik`, `pH = pK_a`]
  ],
  tuzaklar: [
    `K_aC çok büyük değilse (seyreltik ya da görece kuvvetli asit) √(K_aC) yaklaşımı hata verir.`,
    `Eşdeğerlik noktası pH'si zayıf asit titrasyonunda 7 değildir.`,
    `Tampon hesabında mol oranı da kullanılabilir: aynı hacimde [[[A^-]|[HA]]] = [[n_{A^-}|n_{HA}]].`,
    `İkinci protonun katkısı neredeyse her zaman ihmal edilebilir; ama [{A^2-}] sorulursa K_{a2}'ye eşittir.`
  ],
  kartlar: [
    [`Zayıf asit titrasyonunda yarı eşdeğerlikte pH?`, `pK_a`],
    [`{NH4Cl} çözeltisi asidik mi bazik mi?`, `Asidik`],
    [`{NaHCO3} çözeltisinin pH'si yaklaşık?`, `[[pK_{a1} + pK_{a2}|2]] ≈ 8,3`],
    [`Tampon kapasitesi ne zaman en yüksek?`, `[{A^-}] = [HA] ve derişimler büyük`],
    [`{H2A} çözeltisinde [{A^2-}]?`, `≈ K_{a2}`],
    [`pK_a + pK_b (25 °C)?`, `14`]
  ],
  ornekler: [
    { m: `0,200 M {CH3COOH} ve 0,200 M {CH3COONa} içeren 100 mL tampona 10,0 mL 0,100 M HCl ekleniyor. Yeni pH'yi bulunuz. (pK_a = 4,74; log 0,905 = −0,043)`,
      a: [`Başlangıç: 0,0200 mol HA, 0,0200 mol {A^-}.`, `Eklenen {H^+}: 1,00 * 10^{-3} mol; {A^-} + {H^+} -> HA.`, `HA = 0,0210 mol, {A^-} = 0,0190 mol.`, `pH = 4,74 + log [[0,0190|0,0210]] = 4,74 − 0,043 = 4,70.`],
      c: `pH ≈ 4,70` },
    { m: `0,0500 M {H3PO4} çözeltisinin pH'sini bulunuz. (K_{a1} = 7,5 * 10^{-3}; K_{a2} = 6,2 * 10^{-8})`,
      a: [`K_{a1} büyük: x ihmal edilemez. x^2 + 7,5 * 10^{-3}x − 3,75 * 10^{-4} = 0.`, `x = [[−7,5 * 10^{-3} + √(5,63 * 10^{-5} + 1,50 * 10^{-3})|2]] = [[−0,0075 + 0,0394|2]] = 0,0160 M.`, `pH = −log 0,0160 = 1,80. İkinci basamağın katkısı ihmal edilir.`],
      c: `pH ≈ 1,80` }
  ],
  sorular: [
    { id: `ol-asitbaz-01`, z: 3, m: `0,0100 M HF çözeltisinin pH'si yaklaşık kaçtır? (HF için K_a = 6,8 * 10^{-4}; log 2,29 = 0,36)`,
      s: [`2,58`, `2,64`, `2,70`, `3,17`, `3,58`], d: 1,
      c: `K_aC = 6,8 * 10^{-6}; √ yaklaşımı x = 2,6 * 10^{-3} verir ama bu C'nin %26'sıdır, ihmal geçersiz. x^2 + 6,8 * 10^{-4}x − 6,8 * 10^{-6} = 0 → x = [[−6,8 * 10^{-4} + 5,26 * 10^{-3}|2]] = 2,29 * 10^{-3} M → pH = 3 − 0,36 = 2,64. (Yaklaşımla 2,58 bulunur.)` },
    { id: `ol-asitbaz-02`, z: 2, m: `0,10 M {NH4Cl} çözeltisinin 25 °C'deki pH'si yaklaşık kaçtır? ({NH3} için K_b = 1,8 * 10^{-5}; √5,56 = 2,36; log 7,45 = 0,87)`,
      s: [`5,13`, `5,63`, `7,00`, `8,87`, `9,13`], d: 0,
      c: `K_a({NH4^+}) = [[1,0 * 10^{-14}|1,8 * 10^{-5}]] = 5,56 * 10^{-10}. [{H^+}] = √(5,56 * 10^{-11}) = 7,45 * 10^{-6} M → pH = 6 − 0,87 = 5,13.` },
    { id: `ol-asitbaz-03`, z: 3, m: `0,040 M {H2CO3} çözeltisinde karbonat iyonu derişimi ([{CO3^2-}]) yaklaşık kaç mol/L'dir? (K_{a1} = 4,3 * 10^{-7}; K_{a2} = 5,6 * 10^{-11})`,
      s: [`2,4 * 10^{-17}`, `1,0 * 10^{-14}`, `5,6 * 10^{-11}`, `4,3 * 10^{-7}`, `1,3 * 10^{-4}`], d: 2,
      c: `Birinci basamaktan [{H^+}] ≈ [{HCO3^-}] = √(4,3 * 10^{-7} × 0,040) = 1,3 * 10^{-4} M. İkinci basamakta K_{a2} = [[[H^+][CO3^2-]|[HCO3^-]]]; [{H^+}] ≈ [{HCO3^-}] olduğundan [{CO3^2-}] ≈ K_{a2} = 5,6 * 10^{-11} M.` },
    { id: `ol-asitbaz-04`, z: 2, m: `0,10 M {NaHCO3} çözeltisinin pH'si yaklaşık kaçtır? ({H2CO3} için pK_{a1} = 6,37; pK_{a2} = 10,25)`,
      s: [`6,37`, `7,00`, `7,63`, `8,31`, `10,25`], d: 3,
      c: `{HCO3^-} amfoterdir: hem proton verir hem alır. pH ≈ [[pK_{a1} + pK_{a2}|2]] = [[6,37 + 10,25|2]] = 8,31.` },
    { id: `ol-asitbaz-05`, z: 3, m: `25,0 mL 0,100 M {CH3COOH} çözeltisi 0,100 M NaOH ile titre ediliyor.<br>Eşdeğerlik noktasında çözeltinin pH'si yaklaşık kaçtır? (K_a = 1,8 * 10^{-5}; √2,78 = 1,67; log 5,27 = 0,72)`,
      s: [`4,74`, `5,28`, `7,00`, `7,87`, `8,72`], d: 4,
      c: `Eşdeğerlikte 2,50 mmol asetat 50,0 mL'dedir: 0,0500 M. K_b = 5,56 * 10^{-10}; [{OH^-}] = √(2,78 * 10^{-11}) = 5,27 * 10^{-6} M → pOH = 5,28 → pH = 8,72. (Hacim artışı unutulursa daha yüksek pH bulunur.)` },
    { id: `ol-asitbaz-06`, z: 2, m: `Asit-baz titrasyonları ve tamponlarla ilgili,`, o: [`Zayıf bir asidin kuvvetli bazla titrasyonunda yarı eşdeğerlik noktasında pH = pK_a'dır.`, `Bir tamponun kapasitesi, asit ve eşlenik baz derişimleri eşitken ve toplam derişim büyükken en yüksektir.`, `Kuvvetli asit–kuvvetli baz titrasyonunda dönüm aralığı pH 8,2–10 olan fenolftalein kullanılamaz.`], k: `yargılarından hangileri doğrudur?`,
      s: [`Yalnız I`, `Yalnız II`, `I ve II`, `I ve III`, `I, II ve III`], d: 2,
      c: `I ve II doğrudur. Kuvvetli asit–kuvvetli baz titrasyonunda eşdeğerlikteki sıçrama yaklaşık pH 4–10'u kapsar; fenolftalein uygun bir indikatördür (III yanlış).` }
  ]
});

HZ.konuTanim({
  id: 'ol-cozunurluk', alan: 'tepkime', ad: 'Çözünürlük ve kompleks oluşum dengeleri',
  giris: `Kçç ile molar çözünürlük, ortak iyon etkisi, seçici çöktürme, pH'ye bağlı çözünürlük ve kompleks oluşumuyla çözünme.`,
  ozet: [
    { b: `Kçç ve çözünürlük`, m: [
      `M_xA_y(k) ⇌ xM^{y+} + yA^{x−}: K_{çç} = x^x y^y s^{x+y}. AB için s = √K_{çç}; {AB2} ya da {A2B} için s = ∛[[K_{çç}|4]].`,
      `Farklı formül türündeki tuzların çözünürlükleri Kçç'leriyle doğrudan karşılaştırılamaz; s hesaplanmalıdır.`,
      `Ortak iyon çözünürlüğü azaltır; s ≈ [[K_{çç}|[ortak iyon]^n]].`
    ] },
    { b: `Çökelme ve seçici çöktürme`, m: [
      `Q > K_{çç} çökelme olur; Q = K_{çç} doygun; Q < K_{çç} çökelme olmaz.`,
      `İki iyon aynı çöktürücüyle ayrılırken her biri için çökelmenin başladığı çöktürücü derişimi ayrı ayrı hesaplanır; küçük olan önce çöker.`,
      `Mohr yöntemi: {Ag2CrO4} ancak {Cl^-} neredeyse tükenince çöker; kırmızı renk dönüm noktasını gösterir.`
    ] },
    { b: `pH ve kompleks etkisi`, m: [
      `Bazik anyonlu tuzlar ({CaF2}, {CaCO3}, metal hidroksitleri) asitte daha çok çözünür; nötral anyonlu ({AgCl}) tuzlarda pH etkisizdir.`,
      `Hidroksitlerde tamponlanmış çözeltide s = [[K_{çç}|[OH^-]^n]].`,
      `Kompleks oluşumu çözünürlüğü artırır: {AgCl} + 2{NH3} ⇌ {[Ag(NH3)2]^+} + {Cl^-}, K = K_{çç} · K_{ol}.`
    ] }
  ],
  formuller: [
    [`AB tuzu`, `s = √K_{çç}`],
    [`{AB2} tuzu`, `K_{çç} = 4s^3`],
    [`Ortak iyonlu ortam`, `s = [[K_{çç}|[ortak iyon]^n]]`],
    [`Kompleksle çözünme`, `K = K_{çç} · K_{ol}`],
    [`Çökelme ölçütü`, `Q > K_{çç} → çökelir`]
  ],
  tuzaklar: [
    `{Ag2CrO4} için K_{çç} = (2s)^2 · s = 4s^3; [{Ag^+}] = 2s'dir, s değil.`,
    `İki çözeltiyi karıştırınca derişimler seyrelir; Q'yu karışımın toplam hacmiyle hesapla.`,
    `Tuz eklemek (ortak olmayan iyon) çözünürlüğü azaltmaz; iyonik şiddet etkisiyle biraz artırır.`,
    `Kompleks sorularında serbest ligand derişimini, komplekse bağlanan miktarı çıkararak yaz.`
  ],
  kartlar: [
    [`{Ag2CrO4} için Kçç–s ilişkisi?`, `K_{çç} = 4s^3`],
    [`{CaF2} asitte daha mı çok çözünür?`, `Evet ({F^-} zayıf bazdır)`],
    [`Q < Kçç ise?`, `Çökelme olmaz, çözelti doymamış`],
    [`{AgCl}'nin {NH3}'teki çözünürlüğü neden artar?`, `{[Ag(NH3)2]^+} kompleksi oluşur`],
    [`Mohr yönteminde indikatör?`, `{CrO4^2-} (kırmızı {Ag2CrO4})`],
    [`Ortak iyon etkisi çözünürlüğü nasıl etkiler?`, `Azaltır`]
  ],
  ornekler: [
    { m: `20,0 mL 0,0020 M {BaCl2} ile 30,0 mL 0,0010 M {Na2SO4} karıştırılıyor. {BaSO4} çöker mi? (K_{çç}({BaSO4}) = 1,1 * 10^{-10})`,
      a: [`Toplam hacim 50,0 mL.`, `[{Ba^2+}] = [[0,0020 × 20,0|50,0]] = 8,0 * 10^{-4} M; [{SO4^2-}] = [[0,0010 × 30,0|50,0]] = 6,0 * 10^{-4} M.`, `Q = 8,0 * 10^{-4} × 6,0 * 10^{-4} = 4,8 * 10^{-7} > K_{çç}.`],
      c: `Evet, çöker` },
    { m: `{Fe(OH)3} için K_{çç} = 4,0 * 10^{-38}'dir. 0,010 M {Fe^3+} içeren bir çözeltide çökelmenin başladığı pH'yi bulunuz. (∛4 = 1,59; log 1,59 = 0,20)`,
      a: [`[{OH^-}]^3 = [[4,0 * 10^{-38}|0,010]] = 4,0 * 10^{-36}.`, `[{OH^-}] = ∛4 * 10^{-12} = 1,59 * 10^{-12} M → pOH = 11,80.`, `pH = 14 − 11,80 = 2,20.`],
      c: `pH ≈ 2,2` }
  ],
  sorular: [
    { id: `ol-cozunurluk-01`, z: 2, m: `{Ag2CrO4} için 25 °C'de K_{çç} = 1,1 * 10^{-12}'dir.<br>{Ag2CrO4}'ün saf sudaki molar çözünürlüğü yaklaşık kaç mol/L'dir? (∛275 = 6,50)`,
      s: [`6,5 * 10^{-5}`, `8,2 * 10^{-5}`, `1,0 * 10^{-4}`, `1,3 * 10^{-4}`, `2,6 * 10^{-4}`], d: 0,
      c: `K_{çç} = (2s)^2s = 4s^3 → s^3 = 2,75 * 10^{-13} = 275 * 10^{-15} → s = 6,50 * 10^{-5} M. ([{Ag^+}] = 2s = 1,3 * 10^{-4} M'dir.)` },
    { id: `ol-cozunurluk-02`, z: 2, m: `{AgCl} için K_{çç} = 1,8 * 10^{-10}'dur.<br>{AgCl}'nin 0,010 M {NaCl} çözeltisindeki molar çözünürlüğü kaç mol/L'dir?`,
      s: [`1,8 * 10^{-12}`, `1,8 * 10^{-8}`, `1,8 * 10^{-6}`, `1,3 * 10^{-5}`, `1,8 * 10^{-3}`], d: 1,
      c: `[{Cl^-}] ≈ 0,010 M: s = [[1,8 * 10^{-10}|0,010]] = 1,8 * 10^{-8} M. Saf sudaki 1,3 * 10^{-5} M'nin yaklaşık 700'de biri.` },
    { id: `ol-cozunurluk-03`, z: 3, m: `Hem 0,010 M {Cl^-} hem 0,010 M {CrO4^2-} içeren bir çözeltiye hacmi değiştirmeyecek şekilde yavaş yavaş {AgNO3} ekleniyor.<br>{Ag2CrO4} çökmeye başladığı anda çözeltide kalan [{Cl^-}] yaklaşık kaç mol/L'dir? (K_{çç}: {AgCl} 1,8 * 10^{-10}; {Ag2CrO4} 1,1 * 10^{-12}; √1,1 = 1,05)`,
      s: [`1,8 * 10^{-8}`, `1,0 * 10^{-5}`, `1,7 * 10^{-5}`, `1,3 * 10^{-3}`, `1,0 * 10^{-2}`], d: 2,
      c: `{Ag2CrO4} için gereken [{Ag^+}] = √[[1,1 * 10^{-12}|0,010]] = 1,05 * 10^{-5} M. Bu anda [{Cl^-}] = [[1,8 * 10^{-10}|1,05 * 10^{-5}]] = 1,7 * 10^{-5} M; klorürün %99,8'i çökmüştür.` },
    { id: `ol-cozunurluk-04`, z: 3, m: `{AgCl}'nin 1,0 M {NH3} çözeltisindeki molar çözünürlüğü yaklaşık kaç mol/L'dir? (K_{çç}({AgCl}) = 1,8 * 10^{-10}; K_{ol}({[Ag(NH3)2]^+}) = 1,6 * 10^7; √(2,88 * 10^{-3}) = 0,0537)`,
      s: [`1,3 * 10^{-5}`, `2,9 * 10^{-3}`, `1,7 * 10^{-2}`, `4,8 * 10^{-2}`, `5,4 * 10^{-2}`], d: 3,
      c: `K = K_{çç}K_{ol} = 2,88 * 10^{-3} = [[s^2|(1,0 − 2s)^2]] → [[s|1,0 − 2s]] = 0,0537 → s = [[0,0537|1,107]] = 0,048 M. (Amonyak harcanması ihmal edilirse 0,054 M bulunur.)` },
    { id: `ol-cozunurluk-05`, z: 2, m: `{Mg(OH)2} için K_{çç} = 5,6 * 10^{-12}'dir.<br>pH'si 10,00'a tamponlanmış bir çözeltide {Mg(OH)2}'nin molar çözünürlüğü kaç mol/L'dir?`,
      s: [`5,6 * 10^{-12}`, `5,6 * 10^{-8}`, `5,6 * 10^{-6}`, `1,1 * 10^{-4}`, `5,6 * 10^{-4}`], d: 4,
      c: `pH 10 → [{OH^-}] = 1,0 * 10^{-4} M (sabit). s = [[5,6 * 10^{-12}|(1,0 * 10^{-4})^2]] = 5,6 * 10^{-4} M. Saf sudaki çözünürlük ∛[[K_{çç}|4]] = 1,1 * 10^{-4} M'dir; saf suyun pH'si (≈ 10,3) bu tampondan yüksek olduğundan tamponda daha çok çözünür.` },
    { id: `ol-cozunurluk-06`, z: 2, m: `Çözünürlük dengeleriyle ilgili,`, o: [`Ortak iyon etkisi az çözünen bir tuzun çözünürlüğünü azaltır.`, `{AgCl}'nin sudaki çözünürlüğü, çözeltiye {NaNO3} eklenince azalır.`, `İyon çarpımı Kçç'den büyükse çökelme olmaz.`], k: `yargılarından hangileri doğrudur?`,
      s: [`Yalnız I`, `Yalnız II`, `I ve II`, `I ve III`, `I, II ve III`], d: 0,
      c: `I doğrudur. Ortak olmayan iyon eklemek çözünürlüğü azaltmaz; iyonik şiddet etkisiyle biraz artırır (II yanlış). Q > Kçç ise çözelti aşırı doymuştur ve çökelme olur (III yanlış).` }
  ]
});

HZ.konuTanim({
  id: 'ol-elektro', alan: 'tepkime', ad: 'Elektrokimya',
  giris: `Hücre gösterimi, standart potansiyeller, ΔG° = −nFE°, Nernst denklemi, derişim pilleri, denge sabiti, Latimer diyagramları ve elektroliz.`,
  ozet: [
    { b: `Galvanik hücre`, m: [
      `Anot yükseltgenme, katot indirgenme. Gösterim: anot | anot çözeltisi || katot çözeltisi | katot.`,
      `E°_{hücre} = E°_{katot} − E°_{anot} (indirgenme potansiyelleriyle). Yarı tepkime katsayıyla çarpılsa da E° değişmez.`,
      `ΔG° = −nFE°; E° > 0 ise istemli. log K = [[nE°|0,0592]] (25 °C).`
    ] },
    { b: `Nernst ve derişim pilleri`, m: [
      `E = E° − [[0,0592|n]] log Q (25 °C). Yarı hücre için Q, indirgenme yönünde yazılır.`,
      `{H^+} içeren yarı tepkimelerde potansiyel pH'ye bağlıdır: {MnO4^-} + 8{H^+} + 5{e^-} -> {Mn^2+} + 4{H2O} için E, pH arttıkça her pH biriminde [[8 × 0,0592|5]] V düşer.`,
      `Derişim pilinde E° = 0; E = [[0,0592|n]] log [[derişik|seyreltik]]. Elektronlar seyreltik taraftan (anot) akar.`
    ] },
    { b: `Latimer ve elektroliz`, m: [
      `Potansiyeller toplanmaz, ΔG'ler toplanır: E°_{13} = [[n_1E°_1 + n_2E°_2|n_1 + n_2]].`,
      `Latimer diyagramında bir türün sağındaki potansiyel solundakinden büyükse tür disproporsiyona uğrar ({Cu^+} → {Cu^2+} + Cu).`,
      `Faraday: n_{e} = [[I · t|F]], F = 96 485 C/mol. Seri bağlı kaplardan geçen yük aynıdır.`
    ] }
  ],
  formuller: [
    [`Gibbs–potansiyel`, `ΔG° = −nFE°`],
    [`Nernst (25 °C)`, `E = E° − [[0,0592|n]] log Q`],
    [`Denge sabiti`, `log K = [[nE°|0,0592]]`],
    [`Potansiyel birleştirme`, `E°_{13} = [[n_1E°_1 + n_2E°_2|n_1 + n_2]]`],
    [`Faraday`, `m = [[I · t · M|n · F]]`]
  ],
  tuzaklar: [
    `Yarı tepkimeyi 2 ile çarpınca E° değişmez; ama ΔG° iki katına çıkar.`,
    `Potansiyelleri doğrudan toplamak yanlıştır; elektron sayılarıyla ağırlıklandır.`,
    `Nernst'te Q'ya katı ve saf sıvı girmez; gazlar kısmi basınçla girer.`,
    `Elektrolizde {Al^3+} için n = 3: aynı yükle Cu'dan daha az mol Al elde edilir.`
  ],
  kartlar: [
    [`Galvanik hücrede anotta ne olur?`, `Yükseltgenme`],
    [`E° > 0 ise ΔG° işareti?`, `Negatif`],
    [`Derişim pilinin E°'si?`, `0`],
    [`Latimer'de disproporsiyon ölçütü?`, `Sağdaki E° > soldaki E°`],
    [`1 F kaç coulomb?`, `96 485 C`],
    [`25 °C'de [[RT|F]] ln 10 değeri?`, `0,0592 V`]
  ],
  ornekler: [
    { m: `{Fe^3+} + {e^-} -> {Fe^2+} E° = 0,77 V ve {Fe^2+} + 2{e^-} -> Fe E° = −0,44 V veriliyor. {Fe^3+} + 3{e^-} -> Fe için E°'yu bulunuz.`,
      a: [`ΔG'ler toplanır: −3FE° = −1F(0,77) − 2F(−0,44).`, `3E° = 0,77 − 0,88 = −0,11 → E° = −0,037 V.`],
      c: `E° ≈ −0,04 V` },
    { m: `Zn | {Zn^2+} (0,010 M) || {Cu^2+} (1,0 M) | Cu hücresinin 25 °C'deki potansiyelini bulunuz. (E°: {Cu^2+}/Cu 0,34 V; {Zn^2+}/Zn −0,76 V)`,
      a: [`E° = 0,34 − (−0,76) = 1,10 V; n = 2.`, `Q = [[[Zn^2+]|[Cu^2+]]] = 0,010.`, `E = 1,10 − [[0,0592|2]] log 0,010 = 1,10 + 0,059 = 1,16 V.`],
      c: `E ≈ 1,16 V` }
  ],
  sorular: [
    { id: `ol-elektro-01`, z: 2, m: `Zn | {Zn^2+} (1 M) || {Cu^2+} (1 M) | Cu hücresinin standart potansiyeli 1,10 V'tur.<br>Bu hücre tepkimesinin standart Gibbs enerjisi değişimi yaklaşık kaç kJ'dür? (F = 96 485 C/mol)`,
      s: [`−212,3`, `−106,1`, `−21,2`, `+106,1`, `+212,3`], d: 0,
      c: `n = 2: ΔG° = −nFE° = −2 × 96 485 × 1,10 = −212 300 J ≈ −212,3 kJ. (n = 1 alınırsa −106,1 bulunur.)` },
    { id: `ol-elektro-02`, z: 2, m: `25 °C'de Ag | {Ag^+} (0,0010 M) || {Ag^+} (0,10 M) | Ag derişim pilinin potansiyeli kaç V'tur?`,
      s: [`0,0296`, `0,0592`, `0,118`, `0,236`, `0,800`], d: 2,
      c: `E° = 0, n = 1: E = 0,0592 × log [[0,10|0,0010]] = 0,0592 × 2 = 0,118 V. Anot seyreltik taraftır.` },
    { id: `ol-elektro-03`, z: 3, m: `{MnO4^-} + 8{H^+} + 5{e^-} -> {Mn^2+} + 4{H2O}  E° = 1,51 V<br>Bu yarı hücrede [{MnO4^-}] = [{Mn^2+}] = 1,0 M iken pH = 2,00 ise 25 °C'de yarı hücre potansiyeli yaklaşık kaç V olur?`,
      s: [`1,13`, `1,32`, `1,49`, `1,51`, `1,70`], d: 1,
      c: `E = 1,51 − [[0,0592|5]] log [[1|[H^+]^8]] = 1,51 − 0,01184 × 8 × 2 = 1,51 − 0,19 = 1,32 V. Permanganat asitliği azaldıkça daha zayıf yükseltgen olur.` },
    { id: `ol-elektro-04`, z: 2, m: `Erimiş {Al2O3} elektroliz edilerek alüminyum üretiliyor. Hücreden 9,65 A akım 1,00 saat boyunca geçiriliyor.<br>Katotta kaç gram Al toplanır? (Al: 27,0 g/mol; F = 96 500 C/mol)`,
      s: [`1,08`, `1,62`, `2,16`, `3,24`, `9,72`], d: 3,
      c: `Q = 9,65 × 3600 = 34 740 C → 0,360 mol {e^-}. {Al^3+} + 3{e^-} -> Al: 0,120 mol Al × 27,0 = 3,24 g. (n = 1 alınırsa 9,72 g bulunur.)` },
    { id: `ol-elektro-05`, z: 2, m: `Bir redoks tepkimesinde aktarılan elektron sayısı 2, standart hücre potansiyeli 25 °C'de 0,148 V'tur.<br>Tepkimenin bu sıcaklıktaki denge sabiti yaklaşık kaçtır?`,
      s: [`1,0 * 10^{-5}`, `3,2 * 10^{2}`, `1,0 * 10^{3}`, `1,0 * 10^{4}`, `1,0 * 10^{5}`], d: 4,
      c: `log K = [[nE°|0,0592]] = [[2 × 0,148|0,0592]] = 5,0 → K = 1,0 * 10^5. (n = 1 alınırsa 10^{2,5} ≈ 3,2 * 10^2 bulunur.)` },
    { id: `ol-elektro-06`, z: 3, m: `Bakır için standart indirgenme potansiyelleri: {Cu^2+} + {e^-} -> {Cu^+} E° = 0,15 V; {Cu^+} + {e^-} -> Cu E° = 0,52 V.<br>Bu verilere göre,`, o: [`{Cu^+} iyonu sulu çözeltide disproporsiyona uğrar.`, `{Cu^2+} + 2{e^-} -> Cu yarı tepkimesinin E° değeri 0,67 V'tur.`, `{Cu^+} hem yükseltgen hem indirgen olarak davranabilir.`], k: `yargılarından hangileri doğrudur?`,
      s: [`Yalnız I`, `I ve II`, `I ve III`, `II ve III`, `I, II ve III`], d: 2,
      c: `2{Cu^+} -> {Cu^2+} + Cu için E° = 0,52 − 0,15 = 0,37 V > 0: disproporsiyon istemlidir (I). E° = [[1(0,15) + 1(0,52)|2]] = 0,335 V'tur, potansiyeller toplanmaz (II yanlış). {Cu^+} ara yükseltgenme basamağında olduğundan hem yükseltgenir hem indirgenir (III).` }
  ]
});

HZ.konuTanim({
  id: 'ol-kinetik', alan: 'tepkime', ad: 'Kimyasal kinetik ve tepkime mekanizmaları',
  giris: `Başlangıç hızları yöntemiyle hız yasası, integre hız denklemleri, yarılanma süresi, Arrhenius denklemi, mekanizmalar, ön denge ve kararlı hâl yaklaşımları.`,
  ozet: [
    { b: `Hız yasası`, m: [
      `v = k[A]^m[B]^n; mertebeler deneyle bulunur, katsayılara eşit olmak zorunda değildir.`,
      `Başlangıç hızları yöntemi: bir derişimi sabit tutup diğerini değiştir; hız oranı = (derişim oranı)^{mertebe}.`,
      `k'nin birimi toplam mertebeye göre değişir: 0. derece M/s, 1. derece s^{-1}, 2. derece M^{-1}s^{-1}.`
    ] },
    { b: `İntegre denklemler`, m: [
      `0. derece: [A] = [A]_0 − kt; t_{1/2} = [[[A]_0|2k]].`,
      `1. derece: ln [[[A]_0|[A]]] = kt; t_{1/2} = [[0,693|k]], derişimden bağımsız. n yarılanma sonra kalan kesir ([[1|2]])^n.`,
      `2. derece: [[1|[A]]] − [[1|[A]_0]] = kt; t_{1/2} = [[1|k[A]_0]].`,
      `Hangi grafiğin doğrusal olduğu (t'ye karşı [A], ln[A], 1/[A]) mertebeyi gösterir.`
    ] },
    { b: `Sıcaklık ve mekanizma`, m: [
      `Arrhenius: k = Ae^{−E_a/RT}; ln [[k_2|k_1]] = [[E_a|R]]([[1|T_1]] − [[1|T_2]]).`,
      `En yavaş basamak hızı belirler. Hızlı ön denge varsa ara ürün derişimi denge sabitinden yazılır.`,
      `Kararlı hâl yaklaşımı: tepkin ara ürünün derişimi zamanla değişmez ([[d[I]|dt]] = 0).`,
      `Katalizör yeni ve daha düşük aktivasyon enerjili bir yol açar; ileri ve geri tepkimeleri aynı oranda hızlandırır, ΔH ve K'yi değiştirmez.`
    ] }
  ],
  formuller: [
    [`Birinci derece`, `ln [[[A]_0|[A]]] = kt;  t_{1/2} = [[0,693|k]]`],
    [`İkinci derece`, `[[1|[A]]] − [[1|[A]_0]] = kt`],
    [`Sıfırıncı derece`, `t_{1/2} = [[[A]_0|2k]]`],
    [`Arrhenius`, `ln [[k_2|k_1]] = [[E_a|R]]([[1|T_1]] − [[1|T_2]])`],
    [`Ön denge`, `[I] = K[A][B] (hızlı denge)`]
  ],
  tuzaklar: [
    `Hız yasasına ara ürün yazılmaz; ön denge ya da kararlı hâl yaklaşımıyla girenler cinsinden ifade edilir.`,
    `Arrhenius'ta log kullanırsan 2,303 çarpanını ekle; E_a J/mol, R = 8,314 J/(mol·K).`,
    `%75'in tükenmesi iki, %87,5'in tükenmesi üç yarılanma süresidir (yalnız birinci derecede).`,
    `"Tepkime hızı" ile "A'nın harcanma hızı" katsayı kadar farklı olabilir; soruda hangisinin tanımlandığına bak.`
  ],
  kartlar: [
    [`Birinci derece tepkimenin yarılanma süresi neye bağlıdır?`, `Yalnız k'ye (derişimden bağımsız)`],
    [`Hangi grafik ikinci derecede doğrusaldır?`, `[[1|[A]]] – t`],
    [`Sıfırıncı derecede yarılanma süresi derişimle nasıl değişir?`, `Doğru orantılı`],
    [`Katalizör K'yi değiştirir mi?`, `Hayır`],
    [`Hız belirleyen basamak?`, `Mekanizmanın en yavaş basamağı`],
    [`k'nin birimi M^{-1}s^{-1} ise toplam mertebe?`, `2`]
  ],
  ornekler: [
    { m: `2{N2O5} -> 4{NO2} + {O2} tepkimesi birinci derecedendir; 45 °C'de k = 5,0 * 10^{-4} s^{-1}. [{N2O5}]_0 = 0,0200 M ise 1000 s sonra derişim ve yarılanma süresi nedir? (e^{-0,5} = 0,607)`,
      a: [`ln [[[A]_0|[A]]] = kt = 0,50 → [A] = 0,0200 × e^{-0,5} = 0,0121 M.`, `t_{1/2} = [[0,693|5,0 * 10^{-4}]] = 1386 s.`],
      c: `0,0121 M; ≈ 1390 s` },
    { m: `{H2} + 2ICl -> {I2} + 2HCl tepkimesinin mekanizması: (1) {H2} + ICl -> HI + HCl (yavaş); (2) HI + ICl -> {I2} + HCl (hızlı). Hız yasasını yazınız ve ara ürünü belirtiniz.`,
      a: [`Hızı yavaş birinci basamak belirler: v = k[{H2}][ICl].`, `HI birinci basamakta oluşup ikincide harcanır: ara üründür.`, `Basamakların toplamı genel denklemi verir.`],
      c: `v = k[{H2}][ICl]; ara ürün HI` }
  ],
  sorular: [
    { id: `ol-kinetik-01`, z: 2, m: `A + B → ürünler tepkimesi için sabit sıcaklıkta ölçülen başlangıç hızları:<br>[A] = 0,10 M, [B] = 0,10 M → 2,0 * 10^{-3} M/s<br>[A] = 0,20 M, [B] = 0,10 M → 8,0 * 10^{-3} M/s<br>[A] = 0,10 M, [B] = 0,20 M → 4,0 * 10^{-3} M/s<br>[A] = 0,30 M ve [B] = 0,20 M iken başlangıç hızı kaç M/s olur?`,
      s: [`1,2 * 10^{-2}`, `1,8 * 10^{-2}`, `2,4 * 10^{-2}`, `3,6 * 10^{-2}`, `5,4 * 10^{-2}`], d: 3,
      c: `[A] iki katına çıkınca hız 4 kat: A'ya göre 2. derece. [B] iki katına çıkınca hız 2 kat: B'ye göre 1. derece. v = k[A]^2[B], k = [[2,0 * 10^{-3}|0,010 × 0,10]] = 2,0 M^{-2}s^{-1}. v = 2,0 × 0,090 × 0,20 = 3,6 * 10^{-2} M/s.` },
    { id: `ol-kinetik-02`, z: 2, m: `Birinci dereceden bir tepkimenin hız sabiti 0,0231 dk^{-1}'dir.<br>Başlangıç maddesinin %87,5'inin harcanması kaç dakika sürer?`,
      s: [`15`, `30`, `45`, `60`, `90`], d: 4,
      c: `t_{1/2} = [[0,693|0,0231]] = 30 dk. %87,5 harcanınca [[1|8]] = ([[1|2]])^3 kalır: üç yarılanma süresi = 90 dk.` },
    { id: `ol-kinetik-03`, z: 3, m: `Bir tepkimenin hız sabiti 300 K'de 1,0 * 10^{-3} s^{-1}, 310 K'de 2,0 * 10^{-3} s^{-1}'dir.<br>Tepkimenin aktivasyon enerjisi yaklaşık kaç kJ/mol'dür? (R = 8,314 J/(mol * K); ln 2 = 0,693)`,
      s: [`5,4`, `23,3`, `53,6`, `77,2`, `536`], d: 2,
      c: `ln 2 = [[E_a|R]]([[1|300]] − [[1|310]]) = [[E_a|8,314]] × 1,075 * 10^{-4} → E_a = [[0,693 × 8,314|1,075 * 10^{-4}]] = 53 600 J/mol = 53,6 kJ/mol. (ln yerine log 2 kullanılırsa 23,3 bulunur.)` },
    { id: `ol-kinetik-04`, z: 2, m: `A maddesinin harcanma hızı v = k[A]^2 hız yasasına uyuyor; k = 0,050 M^{-1}s^{-1} ve [A]_0 = 0,20 M'dir.<br>[A]'nın 0,10 M'ye inmesi kaç saniye sürer?`,
      s: [`100`, `139`, `200`, `300`, `400`], d: 0,
      c: `[[1|[A]]] − [[1|[A]_0]] = kt → 10 − 5 = 0,050t → t = 100 s. Bu, ikinci derecenin ilk yarılanma süresidir: [[1|k[A]_0]] = 100 s.` },
    { id: `ol-kinetik-05`, z: 2, m: `2NO(g) + {O2}(g) -> 2{NO2}(g) tepkimesi için önerilen mekanizma:<br>Basamak 1: 2NO ⇌ {N2O2} (hızlı denge)<br>Basamak 2: {N2O2} + {O2} -> 2{NO2} (yavaş)<br>Bu mekanizmaya göre hız yasası aşağıdakilerden hangisidir?`,
      s: [`v = k[NO][{O2}]`, `v = k[NO]^2[{O2}]`, `v = k[{N2O2}][{O2}]`, `v = k[NO]^2`, `v = k[NO]^2[{O2}]^2`], d: 1,
      c: `Yavaş basamak: v = k_2[{N2O2}][{O2}]. Ön dengeden [{N2O2}] = K[NO]^2. v = k_2K[NO]^2[{O2}] = k[NO]^2[{O2}]. Ara ürün hız yasasında kalmaz.` },
    { id: `ol-kinetik-06`, z: 2, m: `Kimyasal kinetikle ilgili,`, o: [`Katalizör, ileri ve geri tepkimelerin aktivasyon enerjilerini aynı miktarda düşürür.`, `Birinci dereceden bir tepkimenin yarılanma süresi başlangıç derişimine bağlı değildir.`, `Sıfırıncı dereceden bir tepkimenin yarılanma süresi başlangıç derişimiyle doğru orantılıdır.`], k: `yargılarından hangileri doğrudur?`,
      s: [`Yalnız I`, `I ve II`, `I ve III`, `II ve III`, `I, II ve III`], d: 4,
      c: `Katalizör geçiş hâlini düşürür; ΔH değişmediğinden iki yönün E_a'sı eşit miktarda azalır (I). t_{1/2} = [[0,693|k]] (II). t_{1/2} = [[[A]_0|2k]] (III). Üçü de doğrudur.` }
  ]
});
