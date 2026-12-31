/* ÖABT · Analitik Kimya (10 soru) */
HZ.konuTanim({
  id: 'a-istatistik', alan: 'analitik', ad: 'Analitik temeller: hata, anlamlı rakam ve istatistik',
  giris: `Doğruluk ve kesinlik, hata türleri, standart sapma, güven aralığı, Q testi, kalibrasyon ve gözlenebilme sınırı.`,
  ozet: [
    { b: `Hata türleri`, m: [
      `Sistematik (belirli) hata: yöntem, alet ya da kişiden kaynaklanır, tek yönlüdür; doğruluğu bozar. Kalibrasyon ve kör deneme ile düzeltilir.`,
      `Rastgele (belirsiz) hata: her iki yönde dağılır; kesinliği bozar; ölçüm sayısı artırılarak ortalamanın belirsizliği azaltılır.`,
      `Kaba hata: dikkatsizlikten kaynaklanan büyük sapma; aykırı değer olarak görülür.`
    ] },
    { b: `Doğruluk ve kesinlik`, m: [
      `Mutlak hata E = x − x_{gerçek}; bağıl hata = [[E|x_{gerçek}]] * 100 (% veya ppt için 1000).`,
      `Standart sapma s = √([[Σ(x_i − x̄)^2|N − 1]]); bağıl standart sapma (% RSD, varyasyon katsayısı) = [[s|x̄]] * 100.`,
      `Kesinliği yüksek ölçümler doğru olmayabilir (sistematik hata varsa).`
    ] },
    { b: `Anlamlı rakam`, m: [
      `Toplama-çıkarmada sonuç en az ondalık basamaklı veriye göre; çarpma-bölmede en az anlamlı rakamlı veriye göre yuvarlanır.`,
      `Logaritmada mantisteki basamak sayısı, sayının anlamlı rakam sayısına eşittir: [{H3O^+}] = 4,0 * 10^{-4} → pH = 3,40.`
    ] },
    { b: `İstatistiksel araçlar`, m: [
      `Güven aralığı μ = x̄ ± [[t * s|√N]] (t, serbestlik derecesi N − 1 ve güven düzeyine göre).`,
      `Q testi: Q = [[∣şüpheli − en yakın∣|en büyük − en küçük]]; Q > Q_{kritik} ise değer atılır.`,
      `Kalibrasyonda en küçük kareler doğrusu y = mx + b; gözlenebilme sınırı LOD = [[3s_{kör}|m]], tayin sınırı LOQ = [[10s_{kör}|m]].`,
      `Standart ekleme yöntemi matriks etkisini, iç standart yöntemi ise hacim ve alet dalgalanmalarını giderir.`
    ] }
  ],
  formuller: [
    [`Standart sapma`, `s = √([[Σ(x_i − x̄)^2|N − 1]])`],
    [`% RSD`, `[[s|x̄]] * 100`],
    [`Güven aralığı`, `μ = x̄ ± [[t s|√N]]`],
    [`Q testi`, `Q = [[∣x_q − x_n∣|w]]`, `w: değişim aralığı`],
    [`Gözlenebilme sınırı`, `LOD = [[3s_{kör}|m]]`]
  ],
  tuzaklar: [
    `Standart sapmada payda N değil N − 1'dir (örnek standart sapması).`,
    `Kesinlik ≠ doğruluk: birbirine yakın ama gerçek değerden uzak ölçümler sistematik hata gösterir.`,
    `pH = 3,40 iki anlamlı rakamlıdır; [{H3O^+}] 4,0 * 10^{-4} yazılır, 3,98 * 10^{-4} değil.`
  ],
  kartlar: [
    [`Sistematik hata neyi etkiler?`, `Doğruluğu`],
    [`Rastgele hata neyi etkiler?`, `Kesinliği`],
    [`Q testinde Q hesaplaması?`, `|şüpheli − en yakın| / (en büyük − en küçük)`],
    [`LOD formülü?`, `3s_kör / kalibrasyon eğimi`],
    [`Logaritmada anlamlı rakam kuralı?`, `Mantisteki basamak sayısı = sayının anlamlı rakam sayısı`],
    [`Standart ekleme yöntemi ne zaman kullanılır?`, `Matriks etkisinin büyük olduğu örneklerde`]
  ],
  ornekler: [
    { m: `Bir numunede yapılan beş ölçüm: 10,2; 10,4; 10,0; 10,6; 10,3 mg. Ortalamayı, standart sapmayı ve % RSD'yi bulunuz.`,
      a: [`x̄ = [[51,5|5]] = 10,30 mg.`, `Sapmalar: −0,1; 0,1; −0,3; 0,3; 0. Kareler toplamı 0,20.`, `s = √([[0,20|4]]) = 0,22 mg; % RSD = [[0,22|10,30]] * 100 = 2,2.`],
      c: `10,30 mg; 0,22 mg; %2,2` }
  ],
  sorular: [
    { id: `a-istatistik-01`, z: 1, m: `Gerçek değeri 20,00 mg olan bir örnek için yapılan ölçümün sonucu 19,80 mg bulunmuştur.<br>Ölçümün bağıl hatası yüzde kaçtır?`,
      s: [`−10`, `−2,0`, `−1,0`, `−0,20`, `+1,0`], d: 2,
      c: `E = 19,80 − 20,00 = −0,20 mg. Bağıl hata = [[−0,20|20,00]] * 100 = −1,0% (−10 ppt).` },
    { id: `a-istatistik-02`, z: 2, m: `Bir analizde elde edilen sonuçlar: 10,2; 10,4; 10,0; 10,6; 10,3 mg.<br>Sonuçların bağıl standart sapması (% RSD) yaklaşık kaçtır?`,
      s: [`1,0`, `1,5`, `2,2`, `3,0`, `4,3`], d: 2,
      c: `x̄ = 10,30; Σ(x_i − x̄)^2 = 0,20; s = √([[0,20|4]]) = 0,224. % RSD = [[0,224|10,30]] * 100 ≈ 2,2.` },
    { id: `a-istatistik-03`, z: 2, m: `Bir titrasyonda bulunan hacimler 25,12; 25,16; 25,14 ve 25,40 mL'dir. %90 güven düzeyinde dört ölçüm için Q_{kritik} = 0,76'dır.<br>25,40 mL değeri için hesaplanan Q ve karar aşağıdakilerin hangisinde doğru verilmiştir?`,
      s: [`0,857 – tutulur`, `0,857 – atılır`, `0,286 – tutulur`, `0,286 – atılır`, `0,143 – tutulur`], d: 1,
      c: `Q = [[25,40 − 25,16|25,40 − 25,12]] = [[0,24|0,28]] = 0,857. 0,857 > 0,76 olduğundan değer atılır.` },
    { id: `a-istatistik-04`, z: 1, m: `Analitik ölçümlerdeki hatalarla ilgili,`, o: [`Kalibrasyonu bozuk bir büretle yapılan ölçümlerdeki hata rastgele hatadır.`, `Ölçüm sayısı artırıldığında ortalamanın rastgele hatadan kaynaklanan belirsizliği azalır.`, `Kesinliği yüksek ölçümler mutlaka doğrudur.`], k: `yargılarından hangileri doğrudur?`,
      s: [`Yalnız II`, `Yalnız III`, `I ve II`, `I ve III`, `I, II ve III`], d: 0,
      c: `I yanlış: bozuk kalibrasyon her ölçümü aynı yönde etkiler; hata sistematiktir. II doğrudur. III yanlış: ölçümler birbirine çok yakın olsa da (kesin) sistematik hata varsa gerçek değerden uzak olabilir.` },
    { id: `a-istatistik-05`, z: 2, m: `pH'si 3,40 olarak ölçülen bir çözeltinin [{H3O^+}] değeri, anlamlı rakam kurallarına uygun olarak aşağıdakilerin hangisinde verilmiştir?`,
      s: [`4,0 * 10^{-4} M`, `4 * 10^{-4} M`, `3,98 * 10^{-4} M`, `3,981 * 10^{-4} M`, `4,00 * 10^{-4} M`], d: 0,
      c: `pH = 3,40 değerinin mantisi (,40) iki basamaklıdır; [{H3O^+}] = 10^{-3,40} = 3,98 * 10^{-4}, iki anlamlı rakamla 4,0 * 10^{-4} M yazılır.` },
    { id: `a-istatistik-06`, z: 2, m: `Bir örnekte dört tekrarlı analizle kurşun derişiminin ortalaması 50,0 mg/L, standart sapması 2,0 mg/L bulunmuştur.<br>%95 güven düzeyinde güven aralığı aşağıdakilerden hangisidir? (3 serbestlik derecesi için t = 3,18)`,
      s: [`50,0 ± 1,6`, `50,0 ± 2,0`, `50,0 ± 4,0`, `50,0 ± 6,4`, `50,0 ± 3,2`], d: 4,
      c: `μ = x̄ ± [[t s|√N]] = 50,0 ± [[3,18 * 2,0|√4]] = 50,0 ± 3,2 mg/L.` },
    { id: `a-istatistik-07`, z: 3, m: `Bir spektrofotometrik yöntemde kalibrasyon doğrusunun eğimi 0,050 L/mg, kör çözeltinin on ölçümünden bulunan standart sapma 0,002 absorbans birimidir.<br>Yöntemin gözlenebilme sınırı (LOD) kaç mg/L'dir?`,
      s: [`0,01`, `0,02`, `0,04`, `0,08`, `0,12`], d: 4,
      c: `LOD = [[3s_{kör}|m]] = [[3 * 0,002|0,050]] = 0,12 mg/L. (Tayin sınırı [[10 * 0,002|0,050]] = 0,40 mg/L olurdu.)` }
  ]
});

HZ.konuTanim({
  id: 'a-asitbaz', alan: 'analitik', ad: 'Asit-baz dengeleri ve pH',
  giris: `Kuvvetli ve zayıf asit-baz pH'si, tuz hidrolizi, çok protonlu asitler, amfiprotik türler, kütle ve yük denkliği.`,
  ozet: [
    { b: `Temel ilişkiler`, m: [
      `K_w = [{H3O^+}][{OH^-}] = 1,0 * 10^{-14} (25 °C); pH + pOH = 14,00. Eşlenik çiftte K_a * K_b = K_w.`,
      `Kuvvetli asit ve baz tam iyonlaşır. Çok seyreltik (yaklaşık 10^{-6} M altı) çözeltilerde suyun iyonlaşması hesaba katılır.`
    ] },
    { b: `Zayıf asit ve baz`, m: [
      `Zayıf asitte [{H3O^+}] ≈ √(K_a C) (iyonlaşma %5'ten küçükse). Zayıf bazda [{OH^-}] ≈ √(K_b C).`,
      `Seyreltildikçe iyonlaşma yüzdesi artar, [{H3O^+}] azalır; K_a yalnız sıcaklığa bağlıdır.`,
      `Tuz hidrolizi: {CH3COONa} bazik ([{OH^-}] = √([[K_w|K_a]] C)), {NH4Cl} asidik ([{H3O^+}] = √([[K_w|K_b]] C)), NaCl nötr.`
    ] },
    { b: `Çok protonlu asitler ve amfiprotik türler`, m: [
      `K_{a1} >> K_{a2} ise pH ilk basamaktan hesaplanır; {H2A} çözeltisinde [{A^2-}] ≈ K_{a2}.`,
      `Amfiprotik tür ({HCO3^-}, {H2PO4^-}, {HPO4^2-}) çözeltisinde pH ≈ [[pK_{a1} + pK_{a2}|2]] (ilgili iki basamak).`,
      `α kesirleri: {HA} için α_0 = [[[H^+]|[H^+] + K_a]], α_1 = [[K_a|[H^+] + K_a]].`
    ] },
    { b: `Denklik eşitlikleri`, m: [
      `Kütle denkliği: analitin bütün türlerinin derişimleri toplamı analitik derişime eşittir.`,
      `Yük denkliği: Σ(pozitif yük * derişim) = Σ(negatif yük * derişim); çift yüklü iyonun derişimi 2 ile çarpılır.`
    ] }
  ],
  formuller: [
    [`Zayıf asit`, `[{H3O^+}] = √(K_a C)`],
    [`Hidroliz (anyon)`, `[{OH^-}] = √([[K_w|K_a]] C)`],
    [`Amfiprotik`, `pH = [[pK_{a1} + pK_{a2}|2]]`],
    [`Eşlenik çift`, `K_a K_b = K_w`]
  ],
  tuzaklar: [
    `1,0 * 10^{-8} M HCl'nin pH'si 8 değil, yaklaşık 6,98'dir.`,
    `Yük denkliğinde [{CO3^2-}] 2 ile çarpılır; kütle denkliğinde katsayı yoktur.`,
    `İyonlaşma yüzdesi seyreltmeyle artar ama asidin kuvveti (K_a) değişmez.`
  ],
  kartlar: [
    [`0,10 M asetik asidin pH'si (K_a = 1,8 * 10^{-5})?`, `2,87`],
    [`{NaHCO3} çözeltisinin pH'si nasıl bulunur?`, `pH ≈ (pK_{a1} + pK_{a2})/2 ≈ 8,3`],
    [`{Na2CO3} için yük denkliği?`, `[{Na^+}] + [{H3O^+}] = 2[{CO3^2-}] + [{HCO3^-}] + [{OH^-}]`],
    [`{H2A} çözeltisinde [{A^2-}] ≈ ?`, `K_{a2}`],
    [`{NH4Cl} çözeltisi asidik mi bazik mi?`, `Asidik (amonyum hidrolizi)`]
  ],
  ornekler: [
    { m: `0,10 M {CH3COONa} çözeltisinin pH'sini bulunuz. (K_a = 1,8 * 10^{-5})`,
      a: [`K_b = [[1,0 * 10^{-14}|1,8 * 10^{-5}]] = 5,6 * 10^{-10}.`, `[{OH^-}] = √(5,6 * 10^{-10} * 0,10) = 7,5 * 10^{-6} M; pOH = 5,13.`, `pH = 14,00 − 5,13 = 8,87.`],
      c: `pH = 8,87` }
  ],
  sorular: [
    { id: `a-asitbaz-01`, z: 1, m: `0,10 M asetik asit çözeltisinin pH'si kaçtır? (K_a = 1,8 * 10^{-5}; log 1,34 = 0,13)`,
      s: [`2,37`, `2,87`, `3,37`, `4,74`, `5,74`], d: 1,
      c: `[{H3O^+}] = √(1,8 * 10^{-5} * 0,10) = √(1,8 * 10^{-6}) = 1,34 * 10^{-3} M; pH = 3 − 0,13 = 2,87.` },
    { id: `a-asitbaz-02`, z: 2, m: `0,10 M sodyum asetat çözeltisinin pH'si kaçtır? (Asetik asit için K_a = 1,8 * 10^{-5}; log 7,45 = 0,87)`,
      s: [`7,00`, `8,37`, `8,87`, `9,26`, `11,13`], d: 2,
      c: `K_b = [[K_w|K_a]] = 5,56 * 10^{-10}. [{OH^-}] = √(5,56 * 10^{-11}) = 7,45 * 10^{-6} M; pOH = 6 − 0,87 = 5,13; pH = 8,87.` },
    { id: `a-asitbaz-03`, z: 2, m: `0,10 M {Na2CO3} çözeltisi için yük denkliği eşitliği aşağıdakilerden hangisidir?`,
      s: [`[{Na^+}] = [{CO3^2-}] + [{HCO3^-}] + [{H2CO3}]`, `[{Na^+}] + [{H3O^+}] = [{CO3^2-}] + [{HCO3^-}] + [{OH^-}]`, `2[{Na^+}] + [{H3O^+}] = [{CO3^2-}] + [{HCO3^-}] + [{OH^-}]`, `[{Na^+}] + [{H3O^+}] = 2[{CO3^2-}] + [{HCO3^-}] + [{OH^-}]`, `[{Na^+}] = 2[{CO3^2-}] + [{HCO3^-}]`], d: 3,
      c: `Pozitif yükler: {Na^+} ve {H3O^+}. Negatif yükler: {CO3^2-} (2 ile çarpılır), {HCO3^-} ve {OH^-}. Birinci seçenek kütle denkliğine benzer ama {Na^+} için 2 katsayısı eksiktir.` },
    { id: `a-asitbaz-04`, z: 2, m: `0,050 M {NaHCO3} çözeltisinin pH'si yaklaşık kaçtır? (Karbonik asit için pK_{a1} = 6,35, pK_{a2} = 10,33)`,
      s: [`5,02`, `6,35`, `7,00`, `8,34`, `10,33`], d: 3,
      c: `{HCO3^-} amfiprotiktir; hem proton verir hem alır. pH ≈ [[pK_{a1} + pK_{a2}|2]] = [[6,35 + 10,33|2]] = 8,34; değer derişimden neredeyse bağımsızdır.` },
    { id: `a-asitbaz-05`, z: 1, m: `Bir zayıf asidin sulu çözeltisi sabit sıcaklıkta saf suyla seyreltiliyor.<br>Buna göre,`, o: [`Asidin iyonlaşma yüzdesi artar.`, `[{H3O^+}] artar.`, `Asitlik sabiti K_a artar.`], k: `yargılarından hangileri doğrudur?`,
      s: [`Yalnız I`, `Yalnız II`, `Yalnız III`, `I ve II`, `I ve III`], d: 0,
      c: `I doğru: iyonlaşma yüzdesi ≈ √([[K_a|C]]) * 100; C azalınca artar. II yanlış: [{H3O^+}] ≈ √(K_a C) azalır. III yanlış: K_a yalnız sıcaklığa bağlıdır, değişmez.` },
    { id: `a-asitbaz-06`, z: 3, m: `1,0 * 10^{-8} M HCl çözeltisinin 25 °C'deki pH'si yaklaşık kaçtır?`,
      s: [`6,98`, `7,00`, `7,02`, `8,00`, `8,50`], d: 0,
      c: `Suyun iyonlaşması ihmal edilemez. [{H^+}] = 10^{-8} + [{OH^-}] ve [{H^+}][{OH^-}] = 10^{-14}: x^2 − 10^{-8}x − 10^{-14} = 0 → x = 1,05 * 10^{-7} M; pH = 6,98. Asit çözeltisinin pH'si 7'nin üstünde olamaz.` },
    { id: `a-asitbaz-07`, z: 3, m: `0,010 M {H2A} çözeltisi için K_{a1} = 1,0 * 10^{-4}, K_{a2} = 1,0 * 10^{-9}'dur.<br>Çözeltideki [{A^2-}] yaklaşık kaç M'dir?`,
      s: [`1,0 * 10^{-12}`, `1,0 * 10^{-11}`, `1,0 * 10^{-9}`, `1,0 * 10^{-6}`, `1,0 * 10^{-3}`], d: 2,
      c: `İkinci basamak çok zayıf olduğundan [{H^+}] ≈ [{HA^-}]. K_{a2} = [[[H^+][A^{2−}]|[HA^−]]] ifadesinde [{H^+}] ve [{HA^-}] sadeleşir: [{A^2-}] ≈ K_{a2} = 1,0 * 10^{-9} M.` }
  ]
});

HZ.konuTanim({
  id: 'a-tampon', alan: 'analitik', ad: 'Tampon çözeltiler',
  giris: `Henderson–Hasselbalch eşitliği, asit-baz eklenince pH, tampon hazırlama, tampon kapasitesi ve uygun tampon seçimi.`,
  ozet: [
    { b: `Tampon nedir?`, m: [
      `Zayıf asit + eşlenik bazı (veya zayıf baz + eşlenik asidi) içeren, az miktarda asit-baz eklenince pH'si az değişen çözelti.`,
      `Henderson–Hasselbalch: pH = pK_a + log [[[A^−]|[HA]]]; bazik tamponda pOH = pK_b + log [[[BH^+]|[B]]].`
    ] },
    { b: `Hesaplama yolu`, m: [
      `Eklenen kuvvetli asit/baz önce mol cinsinden tamponla tepkimeye sokulur (stokiyometri), sonra Henderson–Hasselbalch uygulanır.`,
      `Tampon, zayıf asidin kuvvetli bazla kısmen nötralleştirilmesiyle de hazırlanabilir: yarı nötralleşmede pH = pK_a.`
    ] },
    { b: `Kapasite ve seçim`, m: [
      `Kapasite, bileşenlerin derişimi arttıkça artar ve [{HA}] = [{A^-}] iken en büyüktür.`,
      `Etkin aralık pK_a ± 1; istenen pH'ye pK_a'sı en yakın çift seçilir.`,
      `Seyreltme oranı değiştirmediğinden pH yaklaşık sabit kalır, kapasite azalır.`
    ] }
  ],
  formuller: [
    [`Henderson–Hasselbalch`, `pH = pK_a + log [[[A^−]|[HA]]]`],
    [`Etkin aralık`, `pH = pK_a ± 1`]
  ],
  tuzaklar: [
    `HCl + NaCl tampon değildir: kuvvetli asidin eşlenik bazı ({Cl^-}) proton tutmaz.`,
    `Asit-baz eklenince derişimler değil mol sayıları üzerinden hesap yapmak daha güvenlidir (hacim sadeleşir).`,
    `{NH3}/{NH4^+} tamponunda pK_a = 14 − pK_b = 9,26.`
  ],
  kartlar: [
    [`Tampon kapasitesi ne zaman en büyüktür?`, `[HA] = [A^−] (pH = pK_a)`],
    [`pH = 9 için uygun tampon?`, `{NH4^+}/{NH3} (pK_a 9,26)`],
    [`Seyreltme tamponun pH'sini değiştirir mi?`, `Yaklaşık değiştirmez; kapasiteyi azaltır.`],
    [`Fosfat tamponunda pH 7,2 civarında hangi çift?`, `{H2PO4^-}/{HPO4^2-} (pK_{a2} = 7,21)`],
    [`Yarı nötralleşme noktasında pH?`, `pK_a`]
  ],
  ornekler: [
    { m: `1,0 L çözeltide 0,10 mol {NH3} ve 0,10 mol {NH4Cl} vardır (pK_b = 4,74). Çözeltiye 0,020 mol HCl eklenirse pH ne olur? (log 0,667 = −0,18)`,
      a: [`HCl, {NH3} ile tepkimeye girer: {NH3} 0,080 mol, {NH4^+} 0,120 mol.`, `pK_a = 14 − 4,74 = 9,26.`, `pH = 9,26 + log [[0,080|0,120]] = 9,26 − 0,18 = 9,08.`],
      c: `pH = 9,08 (eklenmeden önce 9,26)` }
  ],
  sorular: [
    { id: `a-tampon-01`, z: 1, m: `0,20 M asetik asit ve 0,10 M sodyum asetat içeren çözeltinin pH'si kaçtır? (pK_a = 4,74; log 2 = 0,30)`,
      s: [`4,44`, `4,74`, `5,04`, `5,34`, `5,64`], d: 0,
      c: `pH = 4,74 + log [[0,10|0,20]] = 4,74 − 0,30 = 4,44.` },
    { id: `a-tampon-02`, z: 2, m: `1,0 L çözeltide 0,10 mol {NH3} ve 0,10 mol {NH4Cl} bulunmaktadır. Çözeltiye hacim değişmeden 0,020 mol HCl ekleniyor.<br>Son çözeltinin pH'si kaçtır? ({NH3} için pK_b = 4,74; log [[2|3]] = −0,18)`,
      s: [`8,90`, `9,08`, `9,26`, `9,44`, `9,62`], d: 1,
      c: `{H^+} + {NH3} -> {NH4^+}: {NH3} 0,080 mol, {NH4^+} 0,120 mol. pK_a = 9,26. pH = 9,26 + log [[0,080|0,120]] = 9,26 − 0,18 = 9,08.` },
    { id: `a-tampon-03`, z: 3, m: `pH'si 5,00 olan bir tampon hazırlamak için 100,0 mL 0,100 M asetik asit çözeltisine kaç mL 0,100 M NaOH çözeltisi eklenmelidir? (pK_a = 4,74; 10^{0,26} = 1,82)`,
      s: [`3,3`, `19,4`, `35,5`, `50,0`, `64,5`], d: 4,
      c: `[[[A^−]|[HA]]] = 10^{5,00 − 4,74} = 1,82. x mL NaOH için {A^-} = 0,100x mmol, {HA} = 10,0 − 0,100x mmol. [[0,100x|10,0 − 0,100x]] = 1,82 → 0,282x = 18,2 → x = 64,5 mL. (35,5 mL oranı ters almanın sonucudur.)` },
    { id: `a-tampon-04`, z: 1, m: `Tampon çözeltilerle ilgili,`, o: [`Tampon çözelti saf suyla seyreltildiğinde pH'si yaklaşık değişmez.`, `Tampon kapasitesi, zayıf asit ile eşlenik bazının derişimleri eşit olduğunda en büyüktür.`, `Asetik asit ile sodyum asetat içeren çözelti bir tampondur.`], k: `yargılarından hangileri doğrudur?`,
      s: [`Yalnız I`, `Yalnız II`, `I ve III`, `II ve III`, `I, II ve III`], d: 4,
      c: `Üçü de doğrudur. Asetik asit/asetat zayıf asit ve eşlenik bazını içerdiğinden tampondur. (HCl ve NaCl ise tampon değildir: {Cl^-} eklenen asidi tutamaz.)` },
    { id: `a-tampon-05`, z: 1, m: `pH'si 9,0 olan bir tampon hazırlamak için aşağıdaki çiftlerden hangisi en uygundur?`,
      s: [`{CH3COOH}/{CH3COO^-} (pK_a = 4,74)`, `{NH4^+}/{NH3} (pK_a = 9,26)`, `HCOOH/{HCOO^-} (pK_a = 3,75)`, `{H2PO4^-}/{HPO4^2-} (pK_a = 7,21)`, `{HCO3^-}/{CO3^2-} (pK_a = 10,33)`], d: 1,
      c: `Tamponun etkin aralığı pK_a ± 1'dir; pK_a'sı 9,0'a en yakın çift {NH4^+}/{NH3} (9,26) seçilir.` },
    { id: `a-tampon-06`, z: 2, m: `1,0 L çözeltide 0,050 mol {NaH2PO4} ve 0,080 mol {Na2HPO4} bulunmaktadır.<br>Çözeltinin pH'si kaçtır? (pK_{a2} = 7,21; log 1,6 = 0,20)`,
      s: [`6,71`, `7,01`, `7,21`, `7,41`, `7,61`], d: 3,
      c: `{H2PO4^-}/{HPO4^2-} çifti için pH = 7,21 + log [[0,080|0,050]] = 7,21 + 0,20 = 7,41.` }
  ]
});

HZ.konuTanim({
  id: 'a-titrasyon', alan: 'analitik', ad: 'Asit-baz titrasyonları ve indikatörler',
  giris: `Titrasyon eğrileri, eşdeğerlik ve yarı eşdeğerlik noktaları, indikatör seçimi, çok protonlu asitler ve karbonat karışımları.`,
  ozet: [
    { b: `Titrasyon eğrileri`, m: [
      `Kuvvetli asit-kuvvetli baz: eşdeğerlikte pH = 7. Zayıf asit-kuvvetli baz: eşdeğerlikte pH > 7 ({A^-} hidrolizi). Zayıf baz-kuvvetli asit: eşdeğerlikte pH < 7.`,
      `Yarı eşdeğerlik noktasında [{HA}] = [{A^-}], pH = pK_a; tampon bölgesi bu noktanın çevresidir.`,
      `Eşdeğerlik noktasına kadar harcanan titrant hacmi asidin kuvvetine değil miktarına bağlıdır.`,
      `Asit ne kadar zayıf ve seyreltikse eşdeğerlik çevresindeki pH sıçraması o kadar küçüktür.`
    ] },
    { b: `İndikatörler`, m: [
      `Geçiş aralığı eşdeğerlik pH'sini içermeli: metil oranj 3,1–4,4; metil kırmızısı 4,2–6,3; bromtimol mavisi 6,0–7,6; fenolftalein 8,2–10.`,
      `Zayıf asit-kuvvetli baz için fenolftalein, zayıf baz-kuvvetli asit için metil kırmızısı uygundur.`
    ] },
    { b: `Çok protonlu asitler ve karbonat`, m: [
      `[[K_{a1}|K_{a2}]] ≥ 10^4 ise ayrı eşdeğerlik noktaları gözlenir; ara noktalarda pH ≈ [[pK_{a1} + pK_{a2}|2]].`,
      `{Na2CO3}'ün HCl ile titrasyonu: fenolftalein noktasına kadar {CO3^2-} -> {HCO3^-}; metil oranj noktasına kadar {HCO3^-} -> {H2CO3}.`,
      `NaOH + {Na2CO3} karışımında (Warder): fenolftaleine kadar V_1, ardından metil oranja kadar V_2. {Na2CO3} = V_2 ile, NaOH = (V_1 − V_2) ile orantılı.`
    ] },
    { b: `Standartlar`, m: [
      `Baz standartlaştırmasında potasyum hidrojen ftalat (KHP), asit standartlaştırmasında {Na2CO3} veya boraks primer standarttır.`
    ] }
  ],
  formuller: [
    [`Eşdeğerlik`, `n_{asit} * (proton sayısı) = n_{baz} * (OH sayısı)`],
    [`Yarı eşdeğerlik`, `pH = pK_a`],
    [`Eşdeğerlikte zayıf asit tuzu`, `[{OH^-}] = √([[K_w|K_a]] C_{tuz})`, `C_tuz toplam hacme göre`]
  ],
  tuzaklar: [
    `Eşdeğerlik noktasındaki tuz derişimi hesaplanırken toplam hacim kullanılır (genellikle iki katına çıkar).`,
    `Aynı derişimdeki zayıf ve kuvvetli asidin titrasyonunda eşdeğerlik hacmi aynıdır.`,
    `Fenolftalein kuvvetli asit-zayıf baz titrasyonu için uygun değildir.`
  ],
  kartlar: [
    [`Zayıf asit-kuvvetli baz titrasyonunda uygun indikatör?`, `Fenolftalein (8,2–10)`],
    [`Yarı eşdeğerlikte pH?`, `pK_a`],
    [`Warder yönteminde {Na2CO3} hangi hacme karşılık gelir?`, `İkinci (metil oranj) hacmine V_2`],
    [`KHP ne için kullanılır?`, `Baz çözeltilerini standartlaştırmak için primer standart`],
    [`{H3PO4}'ün 1. eşdeğerlik noktası pH'si?`, `≈ (pK_{a1} + pK_{a2})/2 ≈ 4,7`]
  ],
  ornekler: [
    { m: `50,0 mL 0,100 M asetik asit 0,100 M NaOH ile titre ediliyor. Eşdeğerlik noktasında pH kaçtır? (K_a = 1,8 * 10^{-5})`,
      a: [`Eşdeğerlikte 50,0 mL NaOH harcanır; 5,00 mmol {CH3COO^-} 100,0 mL'de: 0,0500 M.`, `[{OH^-}] = √([[10^{-14}|1,8 * 10^{-5}]] * 0,0500) = 5,27 * 10^{-6} M.`, `pOH = 5,28; pH = 8,72.`],
      c: `pH = 8,72` }
  ],
  sorular: [
    { id: `a-titrasyon-01`, z: 2, m: `50,0 mL 0,100 M {CH3COOH} çözeltisi 0,100 M NaOH çözeltisiyle titre ediliyor.<br>Eşdeğerlik noktasındaki pH kaçtır? (K_a = 1,8 * 10^{-5}; log 5,27 = 0,72)`,
      s: [`7,00`, `8,22`, `8,72`, `9,26`, `10,72`], d: 2,
      c: `Eşdeğerlikte toplam hacim 100,0 mL, [{CH3COO^-}] = 0,0500 M. K_b = 5,56 * 10^{-10}; [{OH^-}] = √(5,56 * 10^{-10} * 0,0500) = 5,27 * 10^{-6}; pOH = 5,28; pH = 8,72.` },
    { id: `a-titrasyon-02`, z: 1, m: `Bir zayıf asidin kuvvetli bazla titrasyonunda dönüm noktasını belirlemek için aşağıdaki indikatörlerden hangisi en uygundur?`,
      s: [`Fenolftalein (8,2–10,0)`, `Metil oranj (3,1–4,4)`, `Metil kırmızısı (4,2–6,3)`, `Bromkrezol yeşili (3,8–5,4)`, `Timol mavisi, asidik geçiş (1,2–2,8)`], d: 0,
      c: `Eşdeğerlik noktasında yalnız zayıf asidin eşlenik bazı bulunur, pH 7'den büyüktür (yaklaşık 8–9). Geçiş aralığı bu bölgeyi içeren indikatör fenolftaleindir.` },
    { id: `a-titrasyon-03`, z: 3, m: `NaOH ve {Na2CO3} içeren bir karışım 0,100 M HCl ile titre ediliyor. Fenolftalein dönüm noktasına kadar 30,0 mL, ardından metil oranj dönüm noktasına kadar ek olarak 10,0 mL HCl harcanıyor.<br>Karışımdaki NaOH ve {Na2CO3} kütleleri (mg) sırasıyla aşağıdakilerden hangisidir? (NaOH: 40, {Na2CO3}: 106 g/mol)`,
      s: [`120 ; 106`, `80 ; 212`, `40 ; 106`, `160 ; 53`, `80 ; 106`], d: 4,
      c: `Metil oranj aşamasında {HCO3^-} -> {H2CO3}: 10,0 mL * 0,100 = 1,00 mmol {Na2CO3} (106 mg). Fenolftalein aşamasında 1,00 mmol HCl {CO3^2-} -> {HCO3^-} dönüşümünde, kalan 2,00 mmol NaOH'u nötralleştirir: 80 mg.` },
    { id: `a-titrasyon-04`, z: 1, m: `Bir zayıf asidin NaOH ile titrasyonunda eşdeğerlik noktasına 25,0 mL'de ulaşılıyor. 12,5 mL NaOH eklendiğinde çözeltinin pH'si 4,20 ölçülüyor.<br>Asidin K_a değeri yaklaşık kaçtır? (10^{-4,20} = 6,3 * 10^{-5})`,
      s: [`4,2 * 10^{-5}`, `6,3 * 10^{-5}`, `1,0 * 10^{-4}`, `1,6 * 10^{-4}`, `6,3 * 10^{-4}`], d: 1,
      c: `12,5 mL yarı eşdeğerlik noktasıdır; [{HA}] = [{A^-}] ve pH = pK_a = 4,20. K_a = 10^{-4,20} = 6,3 * 10^{-5} (benzoik asit).` },
    { id: `a-titrasyon-05`, z: 2, m: `0,1 M asetik asit ile 0,1 M HCl çözeltilerinin eşit hacimleri ayrı ayrı 0,1 M NaOH ile titre ediliyor.<br>Buna göre,`, o: [`Asetik asit çözeltisinin başlangıç pH'si HCl çözeltisininkinden büyüktür.`, `Eşdeğerlik noktasına kadar asetik asit için harcanan NaOH hacmi, HCl için harcanandan büyüktür.`, `Asetik asidin titrasyonunda eşdeğerlik noktasındaki pH 7'den büyüktür.`], k: `yargılarından hangileri doğrudur?`,
      s: [`Yalnız I`, `Yalnız II`, `I ve III`, `II ve III`, `I, II ve III`], d: 2,
      c: `I ve III doğrudur. II yanlış: iki asidin mol sayıları eşittir; harcanan NaOH hacmi asidin kuvvetine bağlı değildir.` },
    { id: `a-titrasyon-06`, z: 3, m: `25,0 mL 0,100 M {H3PO4} çözeltisi 0,100 M NaOH ile titre ediliyor.<br>İkinci eşdeğerlik noktasına kadar harcanan NaOH hacmi ve bu noktadaki yaklaşık pH aşağıdakilerin hangisinde birlikte doğru verilmiştir? (pK_{a1} = 2,15; pK_{a2} = 7,20; pK_{a3} = 12,35)`,
      s: [`25,0 mL ; 4,68`, `50,0 mL ; 4,68`, `75,0 mL ; 12,35`, `50,0 mL ; 9,78`, `25,0 mL ; 9,78`], d: 3,
      c: `Her eşdeğerlik 2,50 mmol NaOH (25,0 mL) gerektirir; ikinci eşdeğerlik 50,0 mL'dedir. Bu noktada amfiprotik {HPO4^2-} bulunur: pH ≈ [[7,20 + 12,35|2]] = 9,78.` }
  ]
});

HZ.konuTanim({
  id: 'a-ksp', alan: 'analitik', ad: 'Çözünürlük dengeleri',
  giris: `K_çç ile çözünürlük ilişkisi, ortak iyon etkisi, çökelme koşulu, seçimli çöktürme, pH ve iyonik şiddetin etkisi.`,
  ozet: [
    { b: `K_çç ve çözünürlük`, m: [
      `Az çözünen tuz {M_mX_x} için K_{çç} = [M]^m [X]^x (doygun çözeltide).`,
      `Çözünürlük s ile: AB → K_{çç} = s^2; {AB2} veya {A2B} → 4s^3; {AB3} → 27s^4; {A2B3} → 108s^5.`,
      `Farklı formül tipindeki tuzların çözünürlükleri K_{çç} değerleriyle doğrudan karşılaştırılamaz.`
    ] },
    { b: `Çökelme ve seçimli çöktürme`, m: [
      `İyon çarpımı Q > K_{çç} ise çökelme olur; Q = K_{çç} doygun; Q < K_{çç} doymamış. Karıştırmada önce seyrelme hesaba katılır.`,
      `Seçimli çöktürme: çöktürücü yavaşça eklenince, çökmesi için en düşük derişim gereken tuz önce çöker.`
    ] },
    { b: `Çözünürlüğü etkileyenler`, m: [
      `Ortak iyon çözünürlüğü azaltır: s = [[K_{çç}|[ortak iyon]^n]].`,
      `Anyonu bazik olan tuzlar ({CaF2}, {CaCO3}, metal hidroksitleri, sülfürler) asidik ortamda daha çok çözünür.`,
      `Kompleks oluşumu çözünürlüğü artırır (AgCl'nin {NH3}'te çözünmesi).`,
      `İyonik şiddet μ = ½ Σc_iz_i^2 arttıkça aktiflik katsayıları küçülür, çözünürlük artar (yabancı iyon / tuz etkisi). Debye–Hückel sınır yasası: log γ = −0,51z^2√μ.`
    ] }
  ],
  formuller: [
    [`AB tipi`, `s = √(K_{çç})`],
    [`AB_2 tipi`, `K_{çç} = 4s^3`],
    [`Ortak iyonda`, `s = [[K_{çç}|[X]^x]]`],
    [`İyonik şiddet`, `μ = ½ Σ c_i z_i^2`],
    [`Debye–Hückel`, `log γ = −0,51 z^2 √μ`]
  ],
  tuzaklar: [
    `Karıştırma problemlerinde iyon derişimleri yeni hacme göre yeniden hesaplanmalı.`,
    `İnert tuz (örneğin {KNO3}) eklemek çözünürlüğü azaltmaz, iyonik şiddet etkisiyle bir miktar artırır.`,
    `{Ag2CrO4}'ün K_çç'si AgCl'ninkinden küçük olsa da molar çözünürlüğü daha büyüktür.`
  ],
  kartlar: [
    [`{A2B3} tipi tuzda K_çç–s ilişkisi?`, `K_çç = 108s^5`],
    [`Çökelme koşulu?`, `Q > K_çç`],
    [`{CaF2} asitte neden daha çok çözünür?`, `{F^-} protonlanarak HF oluşturur; denge çözünme yönüne kayar.`],
    [`0,050 M {Na2SO4}'ün iyonik şiddeti?`, `0,15`],
    [`İyonik şiddet artınca çözünürlük?`, `Artar (aktiflik katsayıları küçülür)`]
  ],
  ornekler: [
    { m: `0,010 M {Cl^-} ve 0,010 M {CrO4^2-} içeren çözeltiye {AgNO3} yavaşça ekleniyor. Hangisi önce çöker, {Ag2CrO4} çökmeye başlarken [{Cl^-}] ne olur? (K_{çç}: AgCl 1,8 * 10^{-10}, {Ag2CrO4} 1,1 * 10^{-12})`,
      a: [`AgCl için gereken [{Ag^+}] = [[1,8 * 10^{-10}|0,010]] = 1,8 * 10^{-8} M.`, `{Ag2CrO4} için [{Ag^+}] = √([[1,1 * 10^{-12}|0,010]]) = 1,05 * 10^{-5} M. Önce AgCl çöker.`, `{Ag2CrO4} çökerken [{Cl^-}] = [[1,8 * 10^{-10}|1,05 * 10^{-5}]] = 1,7 * 10^{-5} M (%99,8'i çökmüş).`],
      c: `AgCl önce çöker; kalan [{Cl^-}] = 1,7 * 10^{-5} M (Mohr yönteminin temeli).` }
  ],
  sorular: [
    { id: `a-ksp-01`, z: 2, m: `{Ag2CrO4}'ün çözünürlük çarpımı K_{çç} = 1,1 * 10^{-12}'dir.<br>{Ag2CrO4}'ün saf sudaki molar çözünürlüğü yaklaşık kaç M'dir? (∛(0,275) = 0,65)`,
      s: [`1,0 * 10^{-7}`, `1,0 * 10^{-6}`, `3,3 * 10^{-5}`, `6,5 * 10^{-5}`, `1,0 * 10^{-4}`], d: 3,
      c: `{Ag2CrO4} <=> 2{Ag^+} + {CrO4^2-}: K_{çç} = (2s)^2 s = 4s^3. s = ∛([[1,1 * 10^{-12}|4]]) = ∛(2,75 * 10^{-13}) = 6,5 * 10^{-5} M.` },
    { id: `a-ksp-02`, z: 2, m: `pH'si 12,00'de tamponlanmış bir çözeltide {Mg(OH)2}'nin molar çözünürlüğü kaç M'dir? (K_{çç} = 1,8 * 10^{-11})`,
      s: [`1,8 * 10^{-9}`, `1,8 * 10^{-7}`, `4,2 * 10^{-6}`, `1,8 * 10^{-5}`, `1,7 * 10^{-4}`], d: 1,
      c: `pH = 12,00 → [{OH^-}] = 1,0 * 10^{-2} M (tampon sabit tutar). s = [{Mg^2+}] = [[1,8 * 10^{-11}|(1,0 * 10^{-2})^2]] = 1,8 * 10^{-7} M. Saf suda bu değer 1,7 * 10^{-4} M olurdu.` },
    { id: `a-ksp-03`, z: 3, m: `0,010 M {Cl^-} ve 0,010 M {CrO4^2-} içeren bir çözeltiye katı {AgNO3} yavaş yavaş ekleniyor (hacim değişimi ihmal ediliyor).<br>{Ag2CrO4} çökmeye başladığı anda çözeltide kalan [{Cl^-}] kaç M'dir? (K_{çç}: AgCl 1,8 * 10^{-10}; {Ag2CrO4} 1,1 * 10^{-12}; √1,1 = 1,05)`,
      s: [`1,8 * 10^{-8}`, `1,0 * 10^{-5}`, `1,7 * 10^{-5}`, `1,0 * 10^{-3}`, `5,0 * 10^{-3}`], d: 2,
      c: `{Ag2CrO4} için gereken [{Ag^+}] = √([[1,1 * 10^{-12}|0,010]]) = 1,05 * 10^{-5} M. Bu anda [{Cl^-}] = [[1,8 * 10^{-10}|1,05 * 10^{-5}]] = 1,7 * 10^{-5} M.` },
    { id: `a-ksp-04`, z: 2, m: `50 mL 2,0 * 10^{-3} M {Pb(NO3)2} çözeltisi ile 50 mL 2,0 * 10^{-3} M KI çözeltisi karıştırılıyor.<br>Buna göre iyon çarpımı (Q) ve çökelme durumu aşağıdakilerin hangisinde doğru verilmiştir? ({PbI2} için K_{çç} = 7,1 * 10^{-9})`,
      s: [`Q = 8,0 * 10^{-9} ; çökelme olur`, `Q = 1,0 * 10^{-9} ; çökelme olmaz`, `Q = 4,0 * 10^{-6} ; çökelme olur`, `Q = 1,0 * 10^{-6} ; çökelme olur`, `Q = 2,0 * 10^{-9} ; çökelme olmaz`], d: 1,
      c: `Karışınca hacim iki katına çıkar: [{Pb^2+}] = [{I^-}] = 1,0 * 10^{-3} M. Q = (1,0 * 10^{-3})(1,0 * 10^{-3})^2 = 1,0 * 10^{-9} < 7,1 * 10^{-9}: çökelme olmaz. Seyrelme unutulursa Q = 8,0 * 10^{-9} bulunur.` },
    { id: `a-ksp-05`, z: 1, m: `0,050 M {Na2SO4} çözeltisinin iyonik şiddeti kaçtır?`,
      s: [`0,050`, `0,10`, `0,15`, `0,20`, `0,30`], d: 2,
      c: `μ = ½([{Na^+}] * 1^2 + [{SO4^2-}] * 2^2) = ½(0,10 * 1 + 0,050 * 4) = ½(0,30) = 0,15.` },
    { id: `a-ksp-06`, z: 2, m: `Doygun {CaF2} çözeltisiyle dengede katı {CaF2} bulunmaktadır.<br>Buna göre,`, o: [`Çözeltiye NaF eklenirse {CaF2}'nin çözünürlüğü artar.`, `Çözeltinin pH'si düşürülürse {CaF2}'nin çözünürlüğü artar.`, `Çözeltiye {KNO3} eklenirse iyonik şiddet arttığı için {CaF2}'nin çözünürlüğü azalır.`], k: `yargılarından hangileri doğrudur?`,
      s: [`Yalnız I`, `Yalnız II`, `Yalnız III`, `I ve III`, `I, II ve III`], d: 1,
      c: `I yanlış: ortak iyon ({F^-}) çözünürlüğü azaltır. II doğru: {F^-} + {H^+} -> HF; {F^-} azalır, çözünme artar. III yanlış: iyonik şiddet artınca aktiflik katsayıları küçülür ve çözünürlük artar.` }
  ]
});

HZ.konuTanim({
  id: 'a-cokturme', alan: 'analitik', ad: 'Çöktürme titrasyonları ve gravimetri',
  giris: `Mohr, Volhard ve Fajans yöntemleri, titrasyon eğrisi, gravimetrik faktör ve iyi çökelek elde etme koşulları.`,
  ozet: [
    { b: `Arjantometrik titrasyonlar`, m: [
      `Mohr: {CrO4^2-} indikatör; eşdeğerlikten sonra kırmızı-kahve {Ag2CrO4} çöker. Ortam nötr veya hafif bazik (pH 7–10) olmalı: asitte kromat dikromata dönüşür, kuvvetli bazda AgOH/{Ag2O} çöker.`,
      `Volhard: geri titrasyon; aşırı {Ag^+} eklenir, artanı {SCN^-} ile titre edilir; {Fe^3+} indikatörü kırmızı {FeSCN^2+} verir. Asidik ortamda uygulanır.`,
      `Fajans: adsorpsiyon indikatörü (floresein); eşdeğerlikten sonra çökelek yüzeyi pozitif yüklenir, indikatör anyonu tutulup renk değiştirir.`,
      `Eşdeğerlik noktasında [{Ag^+}] = √(K_{çç}) (AgCl için pAg ≈ 4,87).`
    ] },
    { b: `Gravimetri`, m: [
      `Analit, saf ve bileşimi belli bir çökelek olarak ayrılıp tartılır. Gravimetrik faktör = [[a * M_{analit}|b * M_{tartım formu}]].`,
      `% analit = [[m_{çökelek} * GF|m_{numune}]] * 100.`,
      `Büyük kristaller için bağıl aşırı doygunluk [[Q − S|S]] küçük tutulur: seyreltik ve sıcak çözelti, çöktürücüyü yavaş ve karıştırarak ekleme, sindirme (bekletme).`,
      `Homojen çöktürmede çöktürücü çözelti içinde yavaşça oluşturulur (örneğin üre hidroliziyle {OH^-}).`
    ] }
  ],
  formuller: [
    [`Gravimetrik faktör`, `GF = [[a M_{analit}|b M_{tartım}]]`],
    [`Volhard`, `n_{X^−} = n_{Ag^+, toplam} − n_{SCN^−}`],
    [`Eşdeğerlikte`, `[{Ag^+}] = √(K_{çç})`]
  ],
  tuzaklar: [
    `Mohr yöntemi asidik ortamda uygulanmaz.`,
    `Gravimetrik faktörde atom sayılarını eşitleyen a/b katsayılarını unutma ({Fe3O4} ↔ {Fe2O3}: 2/3).`,
    `Çöktürmeyi soğuk ve derişik çözeltide yapmak küçük, süzülmesi zor kristaller verir.`
  ],
  kartlar: [
    [`Mohr yönteminin indikatörü?`, `{CrO4^2-}; kırmızı-kahve {Ag2CrO4}`],
    [`Volhard yönteminin indikatörü?`, `{Fe^3+}; kırmızı {FeSCN^2+}`],
    [`Fajans yönteminde indikatör türü?`, `Adsorpsiyon indikatörü (floresein, eozin)`],
    [`Gravimetride sindirme ne işe yarar?`, `Küçük kristallerin çözünüp büyüklere katılması; daha saf ve süzülebilir çökelek.`],
    [`{BaSO4}'ten S için gravimetrik faktör?`, `32,06/233,4 = 0,1374`]
  ],
  ornekler: [
    { m: `0,5000 g numunedeki sülfat {BaSO4} olarak çöktürülüp 0,4668 g tartılıyor. Numunedeki % S nedir? ({BaSO4}: 233,4; S: 32,06)`,
      a: [`n({BaSO4}) = [[0,4668|233,4]] = 2,000 * 10^{-3} mol.`, `m(S) = 2,000 * 10^{-3} * 32,06 = 0,06412 g.`, `% S = [[0,06412|0,5000]] * 100 = 12,82.`],
      c: `%12,82` }
  ],
  sorular: [
    { id: `a-cokturme-01`, z: 2, m: `0,5000 g bir numunedeki kükürt, sülfata dönüştürülüp {BaSO4} olarak çöktürülüyor; kurutulmuş çökelek 0,4668 g geliyor.<br>Numunedeki kükürdün kütlece yüzdesi kaçtır? ({BaSO4}: 233,4 g/mol; S: 32,06 g/mol)`,
      s: [`6,41`, `12,82`, `19,21`, `25,64`, `38,42`], d: 1,
      c: `n({BaSO4}) = 2,000 * 10^{-3} mol = n(S). m(S) = 0,06412 g; % S = [[0,06412|0,5000]] * 100 = 12,82. (38,42, sülfatın yüzdesidir.)` },
    { id: `a-cokturme-02`, z: 1, m: `Arjantometrik titrasyonlarla ilgili,`, o: [`Mohr yönteminde indikatör olarak kromat iyonu kullanılır.`, `Mohr yöntemi asidik ortamda uygulanırsa kromat dikromata dönüştüğünden dönüm noktası gecikir.`, `Volhard yöntemi Mohr'dan farklı olarak bazik ortamda uygulanır.`], k: `yargılarından hangileri doğrudur?`,
      s: [`Yalnız I`, `Yalnız II`, `Yalnız III`, `I ve II`, `I ve III`], d: 3,
      c: `I ve II doğrudur. Volhard yöntemi asidik (nitrik asitli) ortamda uygulanır; bazik ortamda {Fe^3+} hidroksit olarak çöker. III yanlıştır.` },
    { id: `a-cokturme-03`, z: 2, m: `Klorür içeren bir numune çözeltisine 50,00 mL 0,1000 M {AgNO3} ekleniyor. Çökelek ayrıldıktan sonra artan {Ag^+}, {Fe^3+} indikatörlüğünde 0,1000 M KSCN ile titre ediliyor ve 12,50 mL harcanıyor.<br>Numunedeki klorür kaç mg'dır? (Cl: 35,45 g/mol)`,
      s: [`44,3`, `88,6`, `132,9`, `177,3`, `221,6`], d: 2,
      c: `Toplam {Ag^+} 5,000 mmol; artan {Ag^+} = {SCN^-} = 1,250 mmol. {Cl^-} = 3,750 mmol * 35,45 = 132,9 mg.` },
    { id: `a-cokturme-04`, z: 1, m: `{NaCl} çözeltisinin {AgNO3} ile titrasyonunda eşdeğerlik noktasındaki pAg değeri kaçtır? (AgCl için K_{çç} = 1,8 * 10^{-10}; log 1,34 = 0,13)`,
      s: [`2,00`, `4,87`, `5,00`, `7,00`, `9,74`], d: 1,
      c: `Eşdeğerlikte yalnız doygun AgCl vardır: [{Ag^+}] = √(1,8 * 10^{-10}) = 1,34 * 10^{-5} M; pAg = 5 − 0,13 = 4,87.` },
    { id: `a-cokturme-05`, z: 3, m: `Bir demir cevherindeki demir {Fe2O3} olarak tartılıyor. Sonucun {Fe3O4} cinsinden verilmesi için kullanılacak gravimetrik faktör yaklaşık kaçtır? ({Fe2O3}: 159,69; {Fe3O4}: 231,53 g/mol)`,
      s: [`0,2417`, `0,4833`, `0,6995`, `0,9666`, `1,0345`], d: 3,
      c: `Fe atomlarını eşitlemek için 3 {Fe2O3} ↔ 2 {Fe3O4}: GF = [[2 * 231,53|3 * 159,69]] = [[463,06|479,07]] = 0,9666. (0,6995 Fe için faktördür.)` },
    { id: `a-cokturme-06`, z: 2, m: `Gravimetrik analizde büyük ve kolay süzülen kristaller elde etmek için,`, o: [`seyreltik çözeltilerle çalışmak,`, `çöktürücüyü hızla ve tek seferde eklemek,`, `çöktürmeyi düşük sıcaklıkta yapmak`], k: `işlemlerinden hangileri uygundur?`,
      s: [`Yalnız I`, `Yalnız II`, `Yalnız III`, `I ve II`, `I, II ve III`], d: 0,
      c: `Amaç bağıl aşırı doygunluğu küçük tutmaktır. Seyreltik çözelti Q'yu düşürür (I uygun). Hızlı ve toplu ekleme yerel aşırı doygunluk yaratır, küçük kristaller oluşur (II uygun değil). Sıcaklık artınca S büyür; bu nedenle çöktürme sıcak çözeltide yapılır (III uygun değil).` }
  ]
});

HZ.konuTanim({
  id: 'a-edta', alan: 'analitik', ad: 'Kompleksleşme dengeleri ve EDTA titrasyonları',
  giris: `EDTA'nın yapısı, α_Y kesri ve koşullu oluşum sabiti, metal indikatörleri, su sertliği, geri ve yer değiştirme titrasyonları.`,
  ozet: [
    { b: `EDTA`, m: [
      `Etilendiamintetraasetik asit ({H4Y}) altı dişli bir şelat ligandıdır; metal iyonlarıyla yükten bağımsız olarak 1:1 kompleks oluşturur.`,
      `Yalnız {Y^4-} türü metal bağlar; kesri α_{Y^{4−}} pH düştükçe çok küçülür.`,
      `Koşullu oluşum sabiti K'_f = α_{Y^{4−}} * K_f; titrasyon pH'si K'_f yeterince büyük (≥ 10^8) olacak şekilde seçilir.`
    ] },
    { b: `İndikatörler ve koşullar`, m: [
      `Eriokrom siyahı T (EBT): metal-indikatör kompleksi şarap kırmızısı, serbest indikatör (pH 10) mavi. Dönüm noktasında kırmızıdan maviye.`,
      `Ca tayini için pH 12–13'te mureksit veya kalkon; bu pH'de {Mg^2+} {Mg(OH)2} olarak çöker ve girişim yapmaz.`,
      `pH 10 için {NH3}/{NH4Cl} tamponu kullanılır; {NH3} aynı zamanda yardımcı kompleks yapıcıdır (metal hidroksitlerinin çökmesini önler).`
    ] },
    { b: `Uygulamalar`, m: [
      `Su sertliği: Ca ve Mg toplamı {CaCO3} cinsinden mg/L (ppm) olarak verilir.`,
      `Geri titrasyon: aşırı EDTA eklenir, artanı {Zn^2+} veya {Mg^2+} ile titre edilir.`,
      `Yer değiştirme titrasyonu: Mg–EDTA eklenir, analit Mg'nin yerini alır, açığa çıkan {Mg^2+} titre edilir.`
    ] }
  ],
  formuller: [
    [`Koşullu oluşum sabiti`, `K'_f = α_{Y^{4−}} K_f`],
    [`Eşdeğerlikte`, `[M^{n+}] = √([[C_{MY}|K'_f]])`],
    [`Sertlik`, `ppm CaCO_3 = [[n_{EDTA}(mmol) * 100,09 * 1000|V_{numune}(mL)]]`]
  ],
  tuzaklar: [
    `EBT ile dönüm noktasında renk şarap kırmızısından maviye döner (tersi değil).`,
    `Düşük pH'de EDTA titrasyonu çoğu metal için başarısızdır; α_Y çok küçüktür.`,
    `Sertlik ppm'i numune hacmine göre litreye çevrilmeli (100 mL numunede bulunan mg * 10).`
  ],
  kartlar: [
    [`EDTA metal iyonlarıyla hangi oranda bağlanır?`, `1:1`],
    [`Koşullu oluşum sabiti?`, `K'_f = α_{Y^{4−}} * K_f`],
    [`pH 12'de Ca tayininde Mg neden girişim yapmaz?`, `{Mg(OH)2} olarak çöker.`],
    [`EBT dönüm noktası rengi?`, `Şarap kırmızısından maviye`],
    [`Geri titrasyon ne zaman kullanılır?`, `Metal EDTA ile yavaş tepkimeye girdiğinde, uygun indikatör yoksa ya da metal titrasyon pH'sinde çöktüğünde.`]
  ],
  ornekler: [
    { m: `100,0 mL musluk suyu pH 10'da EBT indikatörüyle 0,01000 M EDTA ile titre ediliyor; 15,00 mL harcanıyor. Suyun sertliği kaç ppm {CaCO3}'tür?`,
      a: [`n(EDTA) = 0,01000 * 15,00 = 0,1500 mmol = n(Ca + Mg).`, `{CaCO3} cinsinden: 0,1500 * 100,09 = 15,01 mg / 100,0 mL.`, `1 L için 150 mg → 150 ppm.`],
      c: `150 ppm {CaCO3} (orta sert)` }
  ],
  sorular: [
    { id: `a-edta-01`, z: 1, m: `100,0 mL su numunesi pH 10'da EBT indikatörüyle 0,01000 M EDTA çözeltisi ile titre ediliyor ve 15,00 mL harcanıyor.<br>Suyun toplam sertliği kaç mg/L {CaCO3}'tür? ({CaCO3}: 100 g/mol)`,
      s: [`15`, `75`, `150`, `300`, `1500`], d: 2,
      c: `n = 0,01000 * 15,00 = 0,150 mmol; {CaCO3} = 15,0 mg / 100,0 mL = 150 mg/L.` },
    { id: `a-edta-02`, z: 2, m: `Ca–EDTA kompleksinin oluşum sabiti K_f = 5,0 * 10^{10}'dur. pH 10'da EDTA türleri içinde {Y^4-} kesri α_{Y^{4−}} = 0,36'dır.<br>Bu pH'deki koşullu oluşum sabiti kaçtır?`,
      s: [`1,8 * 10^{10}`, `3,6 * 10^9`, `7,2 * 10^9`, `5,0 * 10^{10}`, `1,4 * 10^{11}`], d: 0,
      c: `K'_f = α_{Y^{4−}} * K_f = 0,36 * 5,0 * 10^{10} = 1,8 * 10^{10}.` },
    { id: `a-edta-03`, z: 3, m: `50,0 mL 0,0100 M {Ca^2+} çözeltisi pH 10'da 0,0100 M EDTA ile titre ediliyor. Bu pH'de koşullu oluşum sabiti K'_f = 1,8 * 10^{10}'dur.<br>Eşdeğerlik noktasında pCa değeri yaklaşık kaçtır? (√2,78 = 1,67; log 5,27 = 0,72)`,
      s: [`2,30`, `5,27`, `6,28`, `7,00`, `10,26`], d: 2,
      c: `Eşdeğerlikte hacim 100,0 mL, [CaY^{2−}] = 5,0 * 10^{-3} M. [{Ca^2+}] = √([[5,0 * 10^{-3}|1,8 * 10^{10}]]) = √(2,78 * 10^{-13}) = 5,27 * 10^{-7} M; pCa = 7 − 0,72 = 6,28.` },
    { id: `a-edta-04`, z: 2, m: `EDTA titrasyonlarıyla ilgili,`, o: [`EDTA metal iyonlarıyla iyonun yükünden bağımsız olarak 1:1 kompleks oluşturur.`, `pH düştükçe koşullu oluşum sabiti küçülür.`, `EBT indikatörlüğünde {Mg^2+} titrasyonunda dönüm noktasında renk maviden şarap kırmızısına döner.`], k: `yargılarından hangileri doğrudur?`,
      s: [`Yalnız II`, `Yalnız III`, `I ve II`, `I ve III`, `II ve III`], d: 2,
      c: `I ve II doğrudur. III yanlış: başlangıçta Mg–EBT kompleksi şarap kırmızısıdır; eşdeğerlikte EDTA metali indikatörden alır, serbest indikatör mavi görünür.` },
    { id: `a-edta-05`, z: 2, m: `{Ni^2+} içeren bir çözeltiye 25,00 mL 0,05000 M EDTA (aşırı) ekleniyor. Artan EDTA, 0,05000 M {Zn^2+} çözeltisiyle titre ediliyor ve 5,00 mL harcanıyor.<br>Çözeltideki nikel kaç mg'dır? (Ni: 58,69 g/mol)`,
      s: [`58,7`, `73,4`, `88,0`, `106,3`, `124,7`], d: 0,
      c: `Toplam EDTA 1,250 mmol; artan EDTA = {Zn^2+} = 0,250 mmol. {Ni^2+} = 1,000 mmol * 58,69 = 58,7 mg.` },
    { id: `a-edta-06`, z: 1, m: `{Ca^2+} ve {Mg^2+} içeren bir numunede yalnız kalsiyumu EDTA ile tayin etmek için titrasyon pH 12–13'te yapılır.<br>Bu pH'de magnezyumun girişim yapmamasının nedeni aşağıdakilerden hangisidir?`,
      s: [`{Mg^2+}'nın EDTA ile hiç kompleks oluşturmaması`, `Mureksitin {Mg^2+}'yı maskelemesi`, `Mg–EDTA kompleksinin bu pH'de bozunması`, `{Mg^2+}'nın yükseltgenmesi`, `{Mg^2+}'nın {Mg(OH)2} olarak çökmesi`], d: 4,
      c: `Yüksek pH'de {Mg^2+}, {Mg(OH)2} olarak çöker ve titrasyona katılmaz; böylece EDTA yalnız {Ca^2+} ile tepkimeye girer.` }
  ]
});

HZ.konuTanim({
  id: 'a-redoks', alan: 'analitik', ad: 'Redoks titrasyonları',
  giris: `Permanganometri, dikromatometri, iyodometri-iyodimetri ve eşdeğerlik noktası potansiyeli.`,
  ozet: [
    { b: `Permanganometri`, m: [
      `Asidik ortamda {MnO4^-} + 8{H^+} + 5e^− -> {Mn^2+} + 4{H2O}; mor permanganat kendi indikatörüdür (ilk kalıcı pembe renk).`,
      `Standartlaştırma: 2{MnO4^-} + 5{C2O4^2-} + 16{H^+} -> 2{Mn^2+} + 10{CO2} + 8{H2O} (60–90 °C).`,
      `Demir tayini: {MnO4^-} + 5{Fe^2+} + 8{H^+} -> {Mn^2+} + 5{Fe^3+} + 4{H2O}.`
    ] },
    { b: `Dikromat ve seryum`, m: [
      `{Cr2O7^2-} + 14{H^+} + 6e^− -> 2{Cr^3+} + 7{H2O}; {K2Cr2O7} primer standarttır; difenilamin sülfonat indikatörü kullanılır. {Cr2O7^2-} : {Fe^2+} = 1 : 6.`,
      `{Ce^4+} + e^− -> {Ce^3+} kararlı ve güçlü yükseltgendir.`
    ] },
    { b: `İyot yöntemleri`, m: [
      `İyodometri (dolaylı): analit fazla {I^-} ile {I2} açığa çıkarır; {I2} + 2{S2O3^2-} -> 2{I^-} + {S4O6^2-}.`,
      `İyodimetri (doğrudan): indirgen analit standart {I2} (triiyodür) ile titre edilir.`,
      `Nişasta indikatörü iyodometride dönüm noktasına yakın (çözelti açık sarıya dönünce) eklenir; erken eklenirse {I2} nişastaya sıkı bağlanır.`,
      `Bakır tayini: 2{Cu^2+} + 4{I^-} -> 2CuI + {I2}; Cu : {S2O3^2-} = 1 : 1.`
    ] },
    { b: `Eşdeğerlik noktası potansiyeli`, m: [
      `{H^+} katılmayan sistemlerde E_{eş} = [[n_1E_1° + n_2E_2°|n_1 + n_2]] ({Fe^2+}/{Ce^4+}: n_1 = n_2 = 1).`
    ] }
  ],
  formuller: [
    [`Eşdeğerlik potansiyeli`, `E_{eş} = [[n_1E_1° + n_2E_2°|n_1 + n_2]]`],
    [`Elektron dengesi`, `n_{yükseltgen} * e_1 = n_{indirgen} * e_2`]
  ],
  tuzaklar: [
    `Permanganat titrasyonlarında HCl yerine {H2SO4} kullanılır; {Cl^-} permanganatla yükseltgenip hataya yol açar.`,
    `İyodometride nişasta başta eklenmez.`,
    `{Cr2O7^2-} 6 elektron alır: 1 mol dikromat 6 mol {Fe^2+}'yı yükseltger.`
  ],
  kartlar: [
    [`Permanganat asidik ortamda kaç elektron alır?`, `5 ({MnO4^-} → {Mn^2+})`],
    [`Oksalatla standartlaştırmada mol oranı?`, `2 {MnO4^-} : 5 {C2O4^2-}`],
    [`İyodometride titrant?`, `Sodyum tiyosülfat`],
    [`Nişasta ne zaman eklenir?`, `Dönüm noktasına yakın (açık sarı renk)`],
    [`{Fe^2+}/{Ce^4+} titrasyonunda E_eş?`, `(E°_Fe + E°_Ce)/2`]
  ],
  ornekler: [
    { m: `0,2010 g {Na2C2O4} (134,0 g/mol) asidik ortamda {KMnO4} ile titre ediliyor ve 30,00 mL harcanıyor. {KMnO4} derişimi nedir?`,
      a: [`n({C2O4^2-}) = [[0,2010|134,0]] = 1,500 mmol.`, `n({MnO4^-}) = [[2|5]] * 1,500 = 0,600 mmol.`, `M = [[0,600|30,00]] = 0,02000 M.`],
      c: `0,02000 M` }
  ],
  sorular: [
    { id: `a-redoks-01`, z: 1, m: `25,00 mL {Fe^2+} çözeltisi asidik ortamda 0,02000 M {KMnO4} çözeltisiyle titre ediliyor ve dönüm noktasına kadar 20,00 mL harcanıyor.<br>Çözeltideki {Fe^2+} derişimi kaç M'dir?`,
      s: [`0,0160`, `0,0320`, `0,0400`, `0,0800`, `0,1600`], d: 3,
      c: `n({MnO4^-}) = 0,4000 mmol. {MnO4^-} 5 elektron aldığından 5 * 0,4000 = 2,000 mmol {Fe^2+}. [{Fe^2+}] = [[2,000|25,00]] = 0,0800 M.` },
    { id: `a-redoks-02`, z: 2, m: `Bir pirinç numunesindeki bakır çözündürülüp {Cu^2+}'ye dönüştürülüyor ve fazla KI ekleniyor: 2{Cu^2+} + 4{I^-} -> 2CuI + {I2}. Açığa çıkan {I2}, 0,1000 M {Na2S2O3} ile titre ediliyor ve 25,00 mL harcanıyor.<br>Numunedeki bakır kaç mg'dır? (Cu: 63,55 g/mol)`,
      s: [`9,9`, `19,9`, `39,7`, `79,4`, `158,9`], d: 4,
      c: `n({S2O3^2-}) = 2,500 mmol; {I2} = 1,250 mmol; {Cu^2+} = 2 * 1,250 = 2,500 mmol (Cu : tiyosülfat = 1 : 1). 2,500 * 63,55 = 158,9 mg.` },
    { id: `a-redoks-03`, z: 2, m: `1 M {H2SO4} ortamında {Fe^2+} çözeltisi {Ce^4+} ile titre ediliyor. Formal potansiyeller {Ce^4+}/{Ce^3+} için 1,44 V, {Fe^3+}/{Fe^2+} için 0,68 V'tur.<br>Eşdeğerlik noktasındaki potansiyel kaç V'tur?`,
      s: [`0,76`, `1,06`, `1,44`, `2,12`, `2,48`], d: 1,
      c: `Her iki çift tek elektronludur: E_{eş} = [[1,44 + 0,68|2]] = 1,06 V.` },
    { id: `a-redoks-04`, z: 1, m: `Redoks titrasyonlarıyla ilgili,`, o: [`İyodometrik titrasyonlarda nişasta indikatörü titrasyonun başında eklenir.`, `{KMnO4} titrasyonlarında genellikle ayrı bir indikatör gerekmez.`, `{K2Cr2O7} primer standart maddedir.`], k: `yargılarından hangileri doğrudur?`,
      s: [`Yalnız I`, `Yalnız II`, `Yalnız III`, `I ve III`, `II ve III`], d: 4,
      c: `II doğru: permanganatın mor rengi indikatör görevi görür. I yanlış: nişasta dönüm noktasına yakın eklenir. III doğru: {K2Cr2O7} saf ve kararlıdır.` },
    { id: `a-redoks-05`, z: 2, m: `0,2010 g sodyum oksalat ({Na2C2O4}), asidik ortamda {KMnO4} çözeltisiyle titre ediliyor ve 30,00 mL harcanıyor.<br>{KMnO4} çözeltisinin derişimi kaç M'dir? ({Na2C2O4}: 134,0 g/mol)`,
      s: [`0,0013`, `0,0025`, `0,0050`, `0,0100`, `0,0200`], d: 4,
      c: `n({C2O4^2-}) = 1,500 mmol; 2{MnO4^-} : 5{C2O4^2-} oranından n({MnO4^-}) = 0,600 mmol. M = [[0,600|30,00]] = 0,0200 M.` },
    { id: `a-redoks-06`, z: 2, m: `0,1000 g demir cevheri çözündürülüp bütün demir {Fe^2+}'ya indirgeniyor; çözelti 0,01000 M {K2Cr2O7} ile titre ediliyor ve 12,00 mL harcanıyor.<br>Cevherdeki demirin kütlece yüzdesi kaçtır? (Fe: 55,85 g/mol)`,
      s: [`6,7`, `13,4`, `20,1`, `40,2`, `80,4`], d: 3,
      c: `n({Cr2O7^2-}) = 0,1200 mmol; her dikromat 6 {Fe^2+} yükseltger: 0,7200 mmol Fe = 40,21 mg. % Fe = [[40,21|100,0]] * 100 = 40,2.` }
  ]
});

HZ.konuTanim({
  id: 'a-enstrumantal', alan: 'analitik', ad: 'Spektroskopi, kromatografi ve elektroanalitik yöntemler',
  giris: `Beer–Lambert yasası, UV-Vis, IR ve atomik spektroskopi; kromatografide alıkonma ve ayırma; potansiyometri.`,
  ozet: [
    { b: `Moleküler spektroskopi`, m: [
      `Beer–Lambert: A = εbc = −log T (T = I/I_0). Sapmalar: yüksek derişim, kimyasal denge kayması, polikromatik ışık, saçılma.`,
      `UV-Vis: elektronik geçişler (π→π*, n→π*); konjugasyon arttıkça absorpsiyon uzun dalga boyuna kayar.`,
      `IR: titreşim geçişleri. C=O 1680–1750 cm^{-1}, O–H (alkol) 3200–3550 geniş, O–H (asit) 2500–3300 çok geniş, N–H 3300–3500, C≡N 2250, C≡C 2100–2260.`
    ] },
    { b: `Atomik spektroskopi`, m: [
      `AAS: alev veya grafit fırında oluşan temel hâldeki serbest atomlar, analiz edilen elementin oyuk katot lambasının ışığını soğurur; her element için ayrı lamba.`,
      `Emisyon (AES, ICP-OES): uyarılmış atomların yaydığı ışık ölçülür; ICP ile çok element aynı anda tayin edilir.`
    ] },
    { b: `Kromatografi`, m: [
      `Düzlemsel kromatografide R_f = [[maddenin aldığı yol|çözücü cephesinin aldığı yol]].`,
      `Kolon kromatografisinde (GC, HPLC) alıkonma süresi t_R; ayırma çözünürlüğü R_s = [[2Δt_R|w_1 + w_2]] (R_s ≥ 1,5 tam ayırma); kuram tabaka sayısı N = 16([[t_R|w]])^2.`
    ] },
    { b: `Elektroanalitik`, m: [
      `Potansiyometri: indikatör (cam, iyon seçici) ve referans (Ag/AgCl, doymuş kalomel) elektrotları; cam elektrot 25 °C'de pH başına 59,2 mV değişir.`,
      `Kondüktometrik titrasyonda iletkenliğin titrant hacmiyle değişiminden dönüm noktası bulunur.`
    ] }
  ],
  formuller: [
    [`Beer–Lambert`, `A = εbc = −log T`],
    [`R_f`, `[[d_{madde}|d_{çözücü}]]`],
    [`Çözünürlük`, `R_s = [[2(t_{R2} − t_{R1})|w_1 + w_2]]`],
    [`Kuram tabaka sayısı`, `N = 16([[t_R|w]])^2`],
    [`Cam elektrot`, `E = sabit − 0,0592 pH (25 °C)`]
  ],
  tuzaklar: [
    `Derişim iki katına çıkınca absorbans iki katına çıkar, geçirgenlik karesi alınır (%25 → %6,25).`,
    `AAS'de tek lamba ile yalnız o elementin tayini yapılır.`,
    `R_s değeri büyüdükçe ayırma iyileşir; 1,5 civarı tam ayırma kabul edilir.`
  ],
  kartlar: [
    [`Beer–Lambert yasası?`, `A = εbc`],
    [`Keton C=O IR bandı?`, `~1715 cm^{-1}`],
    [`Aldehitin IR'de ayırt edici bandı?`, `2720 ve 2820 cm^{-1} civarında iki C–H bandı`],
    [`AAS'de ışık kaynağı?`, `Analiz edilen elementin oyuk katot lambası`],
    [`Cam elektrotun eğimi?`, `59,2 mV/pH (25 °C)`],
    [`Kuram tabaka sayısı formülü?`, `N = 16(t_R/w)^2`]
  ],
  ornekler: [
    { m: `Bir çözeltinin %T değeri 25'tir. Derişim iki katına çıkarılırsa %T kaç olur?`,
      a: [`A_1 = −log 0,25 = 0,602.`, `Derişim iki katı → A_2 = 1,204.`, `T_2 = 10^{-1,204} = 0,0625 → %6,25.`],
      c: `%6,25 (T karesi alınır)` }
  ],
  sorular: [
    { id: `a-enstrumantal-01`, z: 1, m: `Molar soğurma katsayısı 1,5 * 10^4 L/(mol * cm) olan bir maddenin çözeltisi 1,0 cm'lik küvette 0,45 absorbans veriyor.<br>Çözeltinin derişimi kaç M'dir?`,
      s: [`3,0 * 10^{-7}`, `3,0 * 10^{-6}`, `3,0 * 10^{-5}`, `6,7 * 10^{-5}`, `1,5 * 10^{-4}`], d: 2,
      c: `c = [[A|εb]] = [[0,45|1,5 * 10^4 * 1,0]] = 3,0 * 10^{-5} M.` },
    { id: `a-enstrumantal-02`, z: 2, m: `Bir çözeltinin belirli dalga boyundaki geçirgenliği %25'tir. Aynı küvette derişim iki katına çıkarıldığında geçirgenlik yüzde kaç olur?`,
      s: [`0,32`, `0,63`, `3,1`, `6,25`, `12,5`], d: 3,
      c: `A = −log 0,25 = 0,602; derişim iki katına çıkınca A = 1,204 ve T = 10^{-1,204} = 0,0625 (%6,25). Kısaca T_2 = T_1^2.` },
    { id: `a-enstrumantal-03`, z: 2, m: `{C4H8O} formüllü bir bileşiğin IR spektrumunda 1715 cm^{-1}'de şiddetli ve keskin bir bant görülüyor; 3200–3600 cm^{-1} bölgesinde ve 2700–2850 cm^{-1} bölgesinde ayırt edici bant yoktur.<br>Bileşik aşağıdaki sınıflardan hangisine aittir?`,
      s: [`Alkol`, `Aldehit`, `Karboksilik asit`, `Keton`, `Eter`], d: 3,
      c: `1715 cm^{-1} bandı karbonil (C=O) gerilmesidir. O–H bandı yoktur (alkol ve asit değil); aldehitin 2720/2820 cm^{-1} C–H bantları yoktur. Bileşik ketondur (bütanon).` },
    { id: `a-enstrumantal-04`, z: 2, m: `Bir gaz kromatogramında iki bileşenin alıkonma süreleri 6,40 dk ve 7,00 dk, pik taban genişlikleri her ikisi için 0,30 dk'dır.<br>İki pik arasındaki ayırma çözünürlüğü (R_s) kaçtır?`,
      s: [`0,3`, `1,0`, `1,5`, `2,0`, `2,5`], d: 3,
      c: `R_s = [[2(7,00 − 6,40)|0,30 + 0,30]] = [[1,20|0,60]] = 2,0. 1,5'ten büyük olduğu için pikler tam ayrılmıştır.` },
    { id: `a-enstrumantal-05`, z: 1, m: `Atomik absorpsiyon spektroskopisiyle (AAS) ilgili,`, o: [`Işık kaynağı olarak analiz edilen elementin oyuk katot lambası kullanılır.`, `Işığı temel enerji düzeyindeki serbest atomlar soğurur.`, `Tek bir lamba ile örnekteki bütün elementler aynı anda tayin edilir.`], k: `yargılarından hangileri doğrudur?`,
      s: [`Yalnız I`, `I ve II`, `I ve III`, `II ve III`, `I, II ve III`], d: 1,
      c: `I ve II doğrudur. AAS'de her element kendi oyuk katot lambasını gerektirir; çok elementli eş zamanlı tayin ICP-OES gibi emisyon yöntemleriyle yapılır.` },
    { id: `a-enstrumantal-06`, z: 1, m: `Cam elektrotla 25 °C'de yapılan pH ölçümünde çözeltinin pH'si 1 birim değişirse ölçülen potansiyel yaklaşık kaç mV değişir?`,
      s: [`0,0592`, `29,6`, `59,2`, `118,4`, `592`], d: 2,
      c: `Nernst eşitliğine göre 25 °C'de E = sabit − 0,0592 pH; pH'nin her biriminde 0,0592 V = 59,2 mV değişim olur.` }
  ]
});
