/* ÖABT · Fizikokimya (6 soru) */
HZ.konuTanim({
  id: 'f-termo1', alan: 'fizikokimya', ad: 'Termodinamiğin birinci yasası, entalpi ve kalorimetri',
  giris: `İç enerji, iş ve ısı; ΔH ile ΔU ilişkisi; kalorimetri; Hess yasası, oluşum entalpileri ve bağ enerjileri.`,
  ozet: [
    { b: `Birinci yasa`, m: [
      `ΔU = q + w; kimyada sisteme verilen ısı ve sisteme yapılan iş pozitiftir. Genleşme işi w = −P_{dış}ΔV.`,
      `U, H, S, G durum fonksiyonudur; q ve w yola bağlıdır.`,
      `Sabit hacimde q_V = ΔU (bomba kalorimetresi); sabit basınçta q_P = ΔH (kahve fincanı kalorimetresi).`,
      `ΔH = ΔU + Δn_{gaz}RT.`
    ] },
    { b: `İdeal gaz süreçleri`, m: [
      `İzotermal süreçte ideal gazın iç enerjisi değişmez: ΔU = 0, q = −w. Tersinir izotermal genleşmede w = −nRT ln[[V_2|V_1]].`,
      `Adyabatik süreçte q = 0, ΔU = w; adyabatik genleşmede gaz soğur.`
    ] },
    { b: `Termokimya`, m: [
      `Kalorimetri: q = mcΔT veya q = C_{kal}ΔT; tepkimenin ısısı kalorimetrenin aldığı ısının ters işaretlisidir.`,
      `Hess yasası: tepkime entalpisi izlenen yoldan bağımsızdır; denklemler toplanırken entalpiler de toplanır.`,
      `ΔH°_r = ΣnΔH°_f(ürünler) − ΣnΔH°_f(girenler); elementlerin en kararlı hâlleri için ΔH°_f = 0.`,
      `Bağ enerjileriyle (gaz fazı): ΔH ≈ Σ(kırılan bağlar) − Σ(oluşan bağlar).`
    ] }
  ],
  formuller: [
    [`Birinci yasa`, `ΔU = q + w`],
    [`Entalpi-iç enerji`, `ΔH = ΔU + Δn_g RT`],
    [`Tersinir izotermal iş`, `w = −nRT ln [[V_2|V_1]]`],
    [`Oluşum entalpisi`, `ΔH°_r = ΣΔH°_f(ü) − ΣΔH°_f(g)`],
    [`Bağ enerjisi`, `ΔH = ΣBE_{kırılan} − ΣBE_{oluşan}`]
  ],
  tuzaklar: [
    `Bağ enerjisi hesabında sıra "kırılan − oluşan"; oluşum entalpisinde "ürünler − girenler".`,
    `Suyun fazına dikkat: {H2O}(s) için ΔH°_f = −286, {H2O}(g) için −242 kJ/mol.`,
    `Bomba kalorimetresi ΔU verir, ΔH değil.`
  ],
  kartlar: [
    [`Sabit hacimde alınan ısı neye eşittir?`, `ΔU`],
    [`ΔH ile ΔU ilişkisi?`, `ΔH = ΔU + Δn_g RT`],
    [`İdeal gazın izotermal genleşmesinde ΔU?`, `0`],
    [`Bağ enerjisiyle ΔH?`, `Σ kırılan − Σ oluşan`],
    [`Hess yasasının dayanağı?`, `Entalpinin durum fonksiyonu olması`]
  ],
  ornekler: [
    { m: `{N2}(g) + 3{H2}(g) -> 2{NH3}(g) tepkimesi için 298 K'de ΔH° = −92,2 kJ'dür. ΔU°'yu bulunuz. (R = 8,314 J/(mol * K))`,
      a: [`Δn_g = 2 − 4 = −2.`, `ΔU = ΔH − Δn_gRT = −92,2 − (−2)(8,314 * 10^{-3})(298) = −92,2 + 4,96.`],
      c: `ΔU ≈ −87,2 kJ` }
  ],
  sorular: [
    { id: `f-termo1-01`, z: 2, m: `Standart oluşum entalpileri (kJ/mol): {C3H8}(g) −104; {CO2}(g) −394; {H2O}(s) −286.<br>{C3H8}(g) + 5{O2}(g) -> 3{CO2}(g) + 4{H2O}(s) tepkimesinin standart entalpi değişimi kaç kJ'dür?`,
      s: [`−3054`, `−2742`, `−2430`, `−2326`, `−2222`], d: 4,
      c: `ΔH° = [3(−394) + 4(−286)] − [(−104) + 0] = −1182 − 1144 + 104 = −2222 kJ. (Propanın değerini çıkarmak yerine eklemek −2430 verir.)` },
    { id: `f-termo1-02`, z: 2, m: `Ortalama bağ enerjileri (kJ/mol): C–H 413; O=O 495; C=O 799; O–H 463.<br>{CH4}(g) + 2{O2}(g) -> {CO2}(g) + 2{H2O}(g) tepkimesinin entalpi değişimi yaklaşık kaç kJ'dür?`,
      s: [`−2642`, `−1610`, `−808`, `−404`, `+808`], d: 2,
      c: `Kırılan: 4 * 413 + 2 * 495 = 2642 kJ. Oluşan: 2 * 799 + 4 * 463 = 3450 kJ. ΔH = 2642 − 3450 = −808 kJ.` },
    { id: `f-termo1-03`, z: 2, m: `{N2}(g) + 3{H2}(g) -> 2{NH3}(g) tepkimesi için 298 K'de ΔH° = −92,2 kJ'dür.<br>Aynı sıcaklıkta tepkimenin ΔU° değeri yaklaşık kaç kJ'dür? (R = 8,314 J/(mol * K); 2 * 8,314 * 298 ≈ 4955)`,
      s: [`−87,2`, `−84,7`, `−82,2`, `−79,7`, `−77,2`], d: 0,
      c: `Δn_g = 2 − 4 = −2. ΔU = ΔH − Δn_gRT = −92,2 − (−2)(8,314 * 10^{-3} * 298) = −92,2 + 4,96 ≈ −87,2 kJ.` },
    { id: `f-termo1-04`, z: 2, m: `Isı kapasitesi 10,0 kJ/°C olan bir bomba kalorimetresinde 0,500 g glikoz ({C6H12O6}, 180 g/mol) yakıldığında sıcaklık 0,78 °C artıyor.<br>Glikozun molar yanma iç enerjisi (ΔU) kaç kJ/mol'dür?`,
      s: [`−5616`, `−2808`, `−1404`, `−7,8`, `+2808`], d: 1,
      c: `q_{kal} = 10,0 * 0,78 = 7,8 kJ. n = [[0,500|180]] = 2,78 * 10^{-3} mol. ΔU = −[[7,8|2,78 * 10^{-3}]] ≈ −2808 kJ/mol (sabit hacim, işaret negatif).` },
    { id: `f-termo1-05`, z: 2, m: `2,00 mol ideal gaz 300 K'de tersinir ve izotermal olarak 10,0 L'den 20,0 L'ye genleşiyor.<br>Bu süreçte sisteme yapılan iş (w) yaklaşık kaç kJ'dür? (R = 8,314 J/(mol * K); ln 2 = 0,693)`,
      s: [`−6,91`, `−3,46`, `−1,73`, `0`, `+3,46`], d: 1,
      c: `w = −nRT ln[[V_2|V_1]] = −2,00 * 8,314 * 300 * 0,693 = −3458 J ≈ −3,46 kJ. İzotermal olduğundan ΔU = 0 ve q = +3,46 kJ.` },
    { id: `f-termo1-06`, z: 1, m: `Termodinamiğin birinci yasasıyla ilgili,`, o: [`Entalpi bir durum fonksiyonudur.`, `Sabit hacimli kalorimetrede ölçülen ısı ΔU'ya eşittir.`, `İdeal bir gazın izotermal genleşmesinde iç enerjisi artar.`], k: `yargılarından hangileri doğrudur?`,
      s: [`Yalnız I`, `I ve II`, `I ve III`, `II ve III`, `I, II ve III`], d: 1,
      c: `I ve II doğrudur. İdeal gazın iç enerjisi yalnız sıcaklığa bağlıdır; izotermal süreçte ΔU = 0. III yanlıştır.` }
  ]
});

HZ.konuTanim({
  id: 'f-termo2', alan: 'fizikokimya', ad: 'Entropi, Gibbs serbest enerjisi ve Carnot',
  giris: `İkinci ve üçüncü yasa, entropi değişimi hesapları, ΔG = ΔH − TΔS ve kendiliğindenlik, Carnot verimi.`,
  ozet: [
    { b: `Entropi`, m: [
      `Kendiliğinden süreçte evrenin entropisi artar: ΔS_{evren} = ΔS_{sistem} + ΔS_{çevre} > 0; ΔS_{çevre} = [[−ΔH_{sistem}|T]].`,
      `Tersinir ısı alışverişinde ΔS = [[q_{tr}|T]]; faz geçişinde ΔS = [[ΔH|T]] (Trouton: ΔS_{buh} ≈ 88 J/(mol * K)).`,
      `İdeal gaz izotermal: ΔS = nR ln[[V_2|V_1]]; ısıtma: ΔS = nC_p ln[[T_2|T_1]].`,
      `Üçüncü yasa: mükemmel kristalin 0 K'de entropisi sıfırdır; S° değerleri mutlaktır. ΔS°_r = ΣS°(ü) − ΣS°(g).`
    ] },
    { b: `Gibbs serbest enerjisi`, m: [
      `ΔG = ΔH − TΔS; sabit sıcaklık ve basınçta ΔG < 0 kendiliğinden, ΔG = 0 denge.`,
      `ΔH < 0, ΔS > 0: her sıcaklıkta kendiliğinden. ΔH > 0, ΔS < 0: hiçbir sıcaklıkta. Diğer iki durumda geçiş sıcaklığı T = [[ΔH|ΔS]].`
    ] },
    { b: `Isı makineleri`, m: [
      `Carnot verimi η = 1 − [[T_{soğuk}|T_{sıcak}]]; en çok iş = η * q_{sıcak}.`
    ] }
  ],
  formuller: [
    [`Gibbs`, `ΔG = ΔH − TΔS`],
    [`Geçiş sıcaklığı`, `T = [[ΔH|ΔS]]`],
    [`İzotermal entropi`, `ΔS = nR ln[[V_2|V_1]]`],
    [`Carnot`, `η = 1 − [[T_{soğuk}|T_{sıcak}]]`]
  ],
  tuzaklar: [
    `ΔH kJ, ΔS J/K cinsinden verilir: birimleri eşitlemeden hesap yapma.`,
    `Carnot veriminde sıcaklıklar kelvin olmalı.`,
    `Gaz mol sayısının azaldığı tepkimelerde ΔS genellikle negatiftir.`
  ],
  kartlar: [
    [`Kendiliğindenlik ölçütü (sabit T, P)?`, `ΔG < 0`],
    [`ΔH > 0, ΔS > 0 olan tepkime ne zaman kendiliğinden?`, `Yüksek sıcaklıkta (T > ΔH/ΔS)`],
    [`Üçüncü yasa?`, `Mükemmel kristalin 0 K'de entropisi sıfırdır.`],
    [`Carnot verimi?`, `1 − T_soğuk/T_sıcak`],
    [`1 mol ideal gaz hacmi iki katına çıkınca ΔS?`, `R ln 2 = 5,76 J/K`]
  ],
  ornekler: [
    { m: `{CaCO3}(k) -> CaO(k) + {CO2}(g) için ΔH° = +178 kJ, ΔS° = +161 J/K'dir. Tepkime hangi sıcaklığın üzerinde kendiliğinden olur?`,
      a: [`ΔH > 0 ve ΔS > 0: yüksek sıcaklıkta kendiliğinden.`, `T = [[178 000|161]] ≈ 1106 K.`],
      c: `Yaklaşık 1106 K (833 °C) üzerinde` }
  ],
  sorular: [
    { id: `f-termo2-01`, z: 1, m: `1,00 mol ideal gaz sabit sıcaklıkta hacmi iki katına çıkacak şekilde tersinir genleşiyor.<br>Gazın entropi değişimi kaç J/K'dir? (R = 8,314 J/(mol * K); ln 2 = 0,693)`,
      s: [`0`, `2,88`, `5,76`, `8,31`, `11,5`], d: 2,
      c: `ΔS = nR ln[[V_2|V_1]] = 1,00 * 8,314 * 0,693 = 5,76 J/K.` },
    { id: `f-termo2-02`, z: 2, m: `{CaCO3}(k) -> CaO(k) + {CO2}(g) tepkimesi için ΔH° = +178 kJ ve ΔS° = +161 J/K'dir (sıcaklıkla değişmediği kabul ediliyor).<br>Tepkime yaklaşık hangi sıcaklığın (K) üzerinde kendiliğinden gerçekleşir?`,
      s: [`0,6`, `1,1`, `298`, `553`, `1106`], d: 4,
      c: `ΔG = 0 için T = [[ΔH|ΔS]] = [[178 000 J|161 J/K]] ≈ 1106 K. Bu sıcaklığın üzerinde TΔS > ΔH olur ve ΔG < 0.` },
    { id: `f-termo2-03`, z: 1, m: `500 K ve 300 K sıcaklıktaki iki ısı deposu arasında çalışan bir Carnot makinesi sıcak depodan 1000 J ısı alıyor.<br>Makinenin yapabileceği en büyük iş kaç J'dür?`,
      s: [`100`, `200`, `400`, `600`, `667`], d: 2,
      c: `η = 1 − [[300|500]] = 0,40. En büyük iş = 0,40 * 1000 = 400 J; 600 J soğuk depoya verilir.` },
    { id: `f-termo2-04`, z: 2, m: `Standart molar entropiler (J/(mol * K)): {N2}(g) 191,6; {H2}(g) 130,7; {NH3}(g) 192,5.<br>{N2}(g) + 3{H2}(g) -> 2{NH3}(g) tepkimesinin standart entropi değişimi kaç J/K'dir?`,
      s: [`−583,7`, `−198,7`, `−129,8`, `−65,6`, `+198,7`], d: 1,
      c: `ΔS° = 2(192,5) − [191,6 + 3(130,7)] = 385,0 − 583,7 = −198,7 J/K. Gaz mol sayısı 4'ten 2'ye indiği için negatiftir.` },
    { id: `f-termo2-05`, z: 2, m: `Amonyak sentezi için 298 K'de ΔH° = −92,2 kJ ve ΔS° = −198,7 J/K'dir.<br>Tepkimenin 298 K'deki ΔG° değeri yaklaşık kaç kJ'dür?`,
      s: [`−151,4`, `−92,2`, `−59,2`, `−33,0`, `+33,0`], d: 3,
      c: `ΔG° = ΔH° − TΔS° = −92,2 − 298 * (−0,1987) = −92,2 + 59,2 = −33,0 kJ.` },
    { id: `f-termo2-06`, z: 1, m: `Termodinamiğin ikinci ve üçüncü yasalarıyla ilgili,`, o: [`Mükemmel bir kristalin 0 K'deki entropisi sıfırdır.`, `Bir sıvının buharlaşma entropisi negatiftir.`, `ΔH < 0 ve ΔS > 0 olan bir tepkime her sıcaklıkta kendiliğindendir.`], k: `yargılarından hangileri doğrudur?`,
      s: [`Yalnız II`, `Yalnız III`, `I ve III`, `II ve III`, `I, II ve III`], d: 2,
      c: `I ve III doğrudur. Buharlaşmada düzensizlik artar; ΔS_{buh} pozitiftir. II yanlıştır.` }
  ]
});

HZ.konuTanim({
  id: 'f-denge', alan: 'fizikokimya', ad: 'Kimyasal denge ve termodinamik',
  giris: `K_c ve K_p, tepkime oranı, Le Chatelier ilkesi, ΔG° ile K ilişkisi, van 't Hoff eşitliği ve denge sabitinin işlemleri.`,
  ozet: [
    { b: `Denge sabiti`, m: [
      `K_c derişimlerle, K_p kısmi basınçlarla yazılır; K_p = K_c(RT)^{Δn} (Δn: gaz mol farkı). Saf katı ve sıvılar ifadeye girmez.`,
      `Q < K ise tepkime ürünlere, Q > K ise girenlere kayar.`,
      `Denklem ters çevrilirse 1/K, n ile çarpılırsa K^n, denklemler toplanırsa K'ler çarpılır.`
    ] },
    { b: `Le Chatelier`, m: [
      `Derişim artışı onu tüketen yöne kaydırır. Hacim küçültmek (basınç artışı) gaz mol sayısı az olan tarafa kaydırır.`,
      `Sıcaklık artışı endotermik yöne kaydırır ve yalnız sıcaklık K'yi değiştirir. Katalizör dengeye ulaşma hızını artırır, dengeyi değiştirmez.`,
      `Sabit hacimde soy gaz eklemek dengeyi etkilemez.`
    ] },
    { b: `Termodinamik bağlantı`, m: [
      `ΔG° = −RT ln K = −2,303RT log K (298 K'de 2,303RT = 5,71 kJ/mol). ΔG = ΔG° + RT ln Q.`,
      `van 't Hoff: ln[[K_2|K_1]] = −[[ΔH°|R]]([[1|T_2]] − [[1|T_1]]); endotermik tepkimede sıcaklıkla K artar.`
    ] }
  ],
  formuller: [
    [`K_p – K_c`, `K_p = K_c(RT)^{Δn}`],
    [`Gibbs – K`, `ΔG° = −RT ln K`],
    [`van 't Hoff`, `ln [[K_2|K_1]] = [[ΔH°|R]]([[1|T_1]] − [[1|T_2]])`],
    [`Q ile`, `ΔG = ΔG° + RT ln Q`]
  ],
  tuzaklar: [
    `Katalizör denge sabitini ve denge derişimlerini değiştirmez.`,
    `K_p hesabında R = 0,082 L * atm/(mol * K) kullanılır; ΔG° hesabında 8,314 J/(mol * K).`,
    `Denklem yarıya bölünürse K'nin karekökü alınır.`
  ],
  kartlar: [
    [`K_p ile K_c ilişkisi?`, `K_p = K_c(RT)^{Δn}`],
    [`ΔG° = −RT ln K; K > 1 ise ΔG°?`, `Negatif`],
    [`Endotermik tepkimede T artınca K?`, `Artar`],
    [`Denklem ters çevrilince K?`, `1/K`],
    [`Sabit hacimde He eklenirse denge?`, `Değişmez`]
  ],
  ornekler: [
    { m: `1,00 L'lik kaba 1,00 mol {N2O4} konuluyor; dengede {N2O4}'ün %20'si ayrışıyor ({N2O4} <=> 2{NO2}). K_c'yi bulunuz.`,
      a: [`Ayrışan 0,20 mol {N2O4}, 0,40 mol {NO2} oluşturur.`, `Denge: [{N2O4}] = 0,80 M; [{NO2}] = 0,40 M.`, `K_c = [[0,40^2|0,80]] = 0,20.`],
      c: `K_c = 0,20` }
  ],
  sorular: [
    { id: `f-denge-01`, z: 2, m: `Bir tepkimenin 298 K'deki denge sabiti 1,0 * 10^{-5}'tir.<br>Tepkimenin standart Gibbs serbest enerjisi değişimi yaklaşık kaç kJ'dür? (298 K'de 2,303RT = 5,71 kJ/mol)`,
      s: [`−28,5`, `−12,4`, `+2,85`, `+12,4`, `+28,5`], d: 4,
      c: `ΔG° = −2,303RT log K = −5,71 * (−5) = +28,5 kJ. K < 1 olduğundan ΔG° pozitiftir.` },
    { id: `f-denge-02`, z: 3, m: `Bir tepkimenin denge sabiti 300 K'den 310 K'ye çıkıldığında iki katına çıkıyor.<br>Tepkimenin standart entalpi değişimi yaklaşık kaç kJ/mol'dür? (R = 8,314 J/(mol * K); ln 2 = 0,693)`,
      s: [`5,4`, `17,9`, `26,8`, `53,6`, `107`], d: 3,
      c: `ln 2 = [[ΔH°|R]]([[1|300]] − [[1|310]]) = [[ΔH°|8,314]] * 1,075 * 10^{-4}. ΔH° = [[0,693 * 8,314|1,075 * 10^{-4}]] ≈ 53 600 J/mol = 53,6 kJ/mol.` },
    { id: `f-denge-03`, z: 1, m: `1,00 L'lik kapalı bir kaba 1,00 mol {N2O4} konuluyor. Belirli sıcaklıkta {N2O4}(g) <=> 2{NO2}(g) dengesi kurulduğunda {N2O4}'ün %20'si ayrışmış oluyor.<br>Bu sıcaklıkta K_c kaçtır?`,
      s: [`0,03`, `0,05`, `0,10`, `0,20`, `0,40`], d: 3,
      c: `Dengede [{N2O4}] = 0,80 M, [{NO2}] = 2 * 0,20 = 0,40 M. K_c = [[0,40^2|0,80]] = 0,20.` },
    { id: `f-denge-04`, z: 2, m: `{N2}(g) + 3{H2}(g) <=> 2{NH3}(g) tepkimesi için 400 K'de K_c = 0,50'dir.<br>Aynı sıcaklıkta K_p yaklaşık kaçtır? (R = 0,082 L * atm/(mol * K); 32,8^2 ≈ 1076)`,
      s: [`4,6 * 10^{-4}`, `1,5 * 10^{-2}`, `0,50`, `16,4`, `538`], d: 0,
      c: `Δn = 2 − 4 = −2. K_p = K_c(RT)^{−2} = [[0,50|(0,082 * 400)^2]] = [[0,50|1076]] ≈ 4,6 * 10^{-4}.` },
    { id: `f-denge-05`, z: 2, m: `Kapalı bir kapta {N2O4}(g) <=> 2{NO2}(g) (ΔH > 0) dengesi vardır.<br>Buna göre,`, o: [`Sıcaklık artırılırsa denge sabiti büyür.`, `Kaba katalizör eklenirse {NO2}'nin denge derişimi artar.`, `Sabit sıcaklıkta hacim küçültülürse {N2O4}'ün mol sayısı artar.`], k: `yargılarından hangileri doğrudur?`,
      s: [`Yalnız I`, `Yalnız II`, `Yalnız III`, `I ve II`, `I ve III`], d: 4,
      c: `I doğru: endotermik tepkimede sıcaklık artışı K'yi büyütür. III doğru: hacim küçülünce gaz mol sayısı az olan {N2O4} yönüne kayar. II yanlış: katalizör dengeyi değiştirmez.` },
    { id: `f-denge-06`, z: 1, m: `2{SO2}(g) + {O2}(g) <=> 2{SO3}(g) tepkimesinin belirli sıcaklıktaki denge sabiti 100'dür.<br>Aynı sıcaklıkta {SO3}(g) <=> {SO2}(g) + ½{O2}(g) tepkimesinin denge sabiti kaçtır?`,
      s: [`0,01`, `0,05`, `0,10`, `10`, `50`], d: 2,
      c: `Denklem ters çevrilir (1/100) ve yarıya bölünür (karekök): K = √([[1|100]]) = 0,10.` }
  ]
});

HZ.konuTanim({
  id: 'f-kinetik', alan: 'fizikokimya', ad: 'Kimyasal kinetik',
  giris: `Hız yasası ve derece, başlangıç hızları yöntemi, integral hız yasaları ve yarılanma süresi, Arrhenius eşitliği, mekanizma ve katalizör.`,
  ozet: [
    { b: `Hız yasası`, m: [
      `hız = k[A]^m[B]^n; m ve n deneysel bulunur, katsayılarla aynı olmak zorunda değildir.`,
      `Başlangıç hızları yönteminde bir derişim değiştirilip diğerleri sabit tutulur: derişim 2 katına çıkınca hız 2^m katına çıkar.`,
      `k birimi: sıfırıncı derece M * s^{-1}, birinci derece s^{-1}, ikinci derece M^{-1} * s^{-1}.`
    ] },
    { b: `İntegral hız yasaları`, m: [
      `Sıfırıncı derece: [A] = [A]_0 − kt; t_{½} = [[[A]_0|2k]]. Doğrusal grafik [A]–t.`,
      `Birinci derece: ln[A] = ln[A]_0 − kt; t_{½} = [[0,693|k]] (derişimden bağımsız). Doğrusal grafik ln[A]–t.`,
      `İkinci derece: [[1|[A]]] = [[1|[A]_0]] + kt; t_{½} = [[1|k[A]_0]]. Doğrusal grafik 1/[A]–t.`
    ] },
    { b: `Sıcaklık, mekanizma, katalizör`, m: [
      `Arrhenius: k = Ae^{−E_a/RT}; ln[[k_2|k_1]] = [[E_a|R]]([[1|T_1]] − [[1|T_2]]).`,
      `Mekanizmada en yavaş basamak hızı belirler; hız yasasında ara ürün bulunmamalı (ön denge yaklaşımıyla yok edilir).`,
      `Katalizör aktivasyon enerjisini düşüren yeni bir yol sunar; ΔH ve K'yi değiştirmez, ileri ve geri hızları aynı oranda artırır.`,
      `Enzimlerde Michaelis–Menten: v = [[V_{maks}[S]|K_M + [S]]]; [S] = K_M iken v = V_{maks}/2.`
    ] }
  ],
  formuller: [
    [`Birinci derece`, `ln [[[A]_0|[A]]] = kt`],
    [`Yarılanma (1. derece)`, `t_{½} = [[0,693|k]]`],
    [`İkinci derece`, `[[1|[A]]] − [[1|[A]_0]] = kt`],
    [`Arrhenius`, `ln [[k_2|k_1]] = [[E_a|R]]([[1|T_1]] − [[1|T_2]])`]
  ],
  tuzaklar: [
    `Hız yasasının derecesi denkleştirilmiş denklemin katsayılarından okunmaz (temel basamak değilse).`,
    `Birinci derecede yarılanma süresi derişimden bağımsızdır; ikinci derecede derişim azaldıkça uzar.`,
    `Katalizör tepkime entalpisini değiştirmez.`
  ],
  kartlar: [
    [`k birimi M^{-1}s^{-1} ise derece?`, `2`],
    [`Birinci derecede t½?`, `0,693/k`],
    [`ln[A]–t grafiği doğrusal ise derece?`, `1`],
    [`Katalizör neyi değiştirir?`, `Aktivasyon enerjisini (yolu); ΔH ve K'yi değil`],
    [`Michaelis–Menten'de [S] = K_M iken v?`, `V_maks/2`],
    [`Yavaş basamağın önemi?`, `Hız yasasını belirler`]
  ],
  ornekler: [
    { m: `Bir tepkimenin hız sabiti 298 K'den 318 K'ye çıkıldığında 3 katına çıkıyor. Aktivasyon enerjisini bulunuz. (ln 3 = 1,10; R = 8,314 J/(mol * K))`,
      a: [`ln 3 = [[E_a|8,314]]([[1|298]] − [[1|318]]).`, `[[1|298]] − [[1|318]] = 2,11 * 10^{-4} K^{-1}.`, `E_a = [[1,10 * 8,314|2,11 * 10^{-4}]] ≈ 43 300 J/mol.`],
      c: `E_a ≈ 43 kJ/mol` }
  ],
  sorular: [
    { id: `f-kinetik-01`, z: 1, m: `A + B -> ürünler tepkimesi için aynı sıcaklıkta yapılan deneylerin sonuçları:<table><tr><th>Deney</th><th>[A] (M)</th><th>[B] (M)</th><th>Başlangıç hızı (M/s)</th></tr><tr><td>1</td><td>0,10</td><td>0,10</td><td>2,0 * 10^{-3}</td></tr><tr><td>2</td><td>0,20</td><td>0,10</td><td>8,0 * 10^{-3}</td></tr><tr><td>3</td><td>0,10</td><td>0,20</td><td>4,0 * 10^{-3}</td></tr></table>Tepkimenin hız yasası aşağıdakilerden hangisidir?`,
      s: [`hız = k[A][B]`, `hız = k[A][B]^2`, `hız = k[A]^2`, `hız = k[A]^2[B]^2`, `hız = k[A]^2[B]`], d: 4,
      c: `Deney 1→2: [A] 2 katı, hız 4 katı → A'ya göre ikinci derece. Deney 1→3: [B] 2 katı, hız 2 katı → B'ye göre birinci derece. hız = k[A]^2[B].` },
    { id: `f-kinetik-02`, z: 1, m: `Birinci dereceden bir tepkimenin yarılanma süresi 20 dakikadır.<br>Tepkenin derişiminin başlangıç değerinin %12,5'ine düşmesi için kaç dakika geçmelidir?`,
      s: [`20`, `40`, `60`, `80`, `160`], d: 2,
      c: `%12,5 = [[1|8]] = ([[1|2]])^3: üç yarılanma süresi, 3 * 20 = 60 dakika.` },
    { id: `f-kinetik-03`, z: 3, m: `Bir tepkimenin hız sabiti 298 K'den 318 K'ye çıkıldığında 3 katına çıkıyor.<br>Tepkimenin aktivasyon enerjisi yaklaşık kaç kJ/mol'dür? (R = 8,314 J/(mol * K); ln 3 = 1,10; [[1|298]] − [[1|318]] = 2,11 * 10^{-4} K^{-1})`,
      s: [`2,17`, `4,33`, `10,4`, `21,6`, `43,3`], d: 4,
      c: `E_a = [[R ln 3|[[1|298]] − [[1|318]]]] = [[8,314 * 1,10|2,11 * 10^{-4}]] ≈ 43 300 J/mol = 43,3 kJ/mol.` },
    { id: `f-kinetik-04`, z: 1, m: `Hız sabitinin birimi M^{-1} * s^{-1} olan bir tepkimenin toplam derecesi kaçtır?`,
      s: [`0`, `2`, `1`, `3`, `½`], d: 1,
      c: `hız (M/s) = k * M^n eşitliğinden k birimi M^{1−n} s^{-1}'dir. M^{-1}s^{-1} için 1 − n = −1 → n = 2.` },
    { id: `f-kinetik-05`, z: 2, m: `2NO(g) + {O2}(g) -> 2{NO2}(g) tepkimesi için önerilen mekanizma:<br>1. NO + NO <=> {N2O2} (hızlı, dengede)<br>2. {N2O2} + {O2} -> 2{NO2} (yavaş)<br>Bu mekanizmaya uygun hız yasası aşağıdakilerden hangisidir?`,
      s: [`hız = k[NO]^2[{O2}]`, `hız = k[NO][{O2}]`, `hız = k[{N2O2}][{O2}]`, `hız = k[NO]^2`, `hız = k[{NO2}]^2`], d: 0,
      c: `Yavaş basamak: hız = k_2[{N2O2}][{O2}]. Ön dengeden [{N2O2}] = K[NO]^2. Yerine konunca hız = k_2K[NO]^2[{O2}] = k[NO]^2[{O2}]; ara ürün hız yasasında yer almaz.` },
    { id: `f-kinetik-06`, z: 1, m: `Kimyasal kinetikle ilgili,`, o: [`Katalizör tepkimenin aktivasyon enerjisini artırır.`, `Birinci dereceden bir tepkimenin yarılanma süresi başlangıç derişimiyle doğru orantılıdır.`, `Katalizör tepkimenin entalpi değişimini (ΔH) değiştirmez.`], k: `yargılarından hangileri doğrudur?`,
      s: [`Yalnız III`, `I ve II`, `I ve III`, `II ve III`, `I, II ve III`], d: 0,
      c: `I yanlış: katalizör daha düşük aktivasyon enerjili bir yol sunar. II yanlış: birinci derecede t_{½} = [[0,693|k]], derişimden bağımsızdır. III doğru: ΔH durum fonksiyonudur; katalizör yalnız yolu değiştirir.` }
  ]
});

HZ.konuTanim({
  id: 'f-elektro', alan: 'fizikokimya', ad: 'Elektrokimya',
  giris: `Galvanik hücre, standart potansiyel, ΔG–E–K ilişkisi, Nernst eşitliği, derişim pili ve Faraday yasalarıyla elektroliz.`,
  ozet: [
    { b: `Galvanik hücre`, m: [
      `Anotta yükseltgenme, katotta indirgenme olur; elektronlar dış devrede anottan katoda akar. Gösterim: anot | anot çözeltisi || katot çözeltisi | katot.`,
      `E°_{hücre} = E°_{katot} − E°_{anot} (indirgenme potansiyelleri); E°_{hücre} > 0 ise hücre kendiliğinden çalışır.`,
      `ΔG° = −nFE°; ΔG° = −RT ln K → E° = [[0,0592|n]] log K (25 °C).`
    ] },
    { b: `Nernst eşitliği`, m: [
      `E = E° − [[0,0592|n]] log Q (25 °C). Dengede E = 0 ve Q = K.`,
      `Derişim pilinde E° = 0; seyreltik taraf anottur: E = [[0,0592|n]] log [[C_{derişik}|C_{seyreltik}]].`,
      `Hidrojen elektrodunda E = −0,0592 pH (P_{H_2} = 1 atm).`
    ] },
    { b: `Elektroliz`, m: [
      `Faraday: m = [[I * t * M|n * F]]; F = 96 485 C/mol e^−.`,
      `Sulu çözelti elektrolizinde aktif metal katyonları ({Na^+}, {K^+}) yerine su indirgenir ({H2} açığa çıkar); {SO4^2-}, {NO3^-} yerine su yükseltgenir ({O2}). Halojenürlerde (derişik) halojen açığa çıkar.`,
      `Erimiş tuz elektrolizinde katotta metal, anotta ametal oluşur.`
    ] }
  ],
  formuller: [
    [`Hücre potansiyeli`, `E°_{hücre} = E°_{katot} − E°_{anot}`],
    [`Gibbs`, `ΔG° = −nFE°`],
    [`Nernst`, `E = E° − [[0,0592|n]] log Q`],
    [`Denge`, `log K = [[nE°|0,0592]]`],
    [`Faraday`, `m = [[ItM|nF]]`]
  ],
  tuzaklar: [
    `Yarı tepkimeyi bir sayıyla çarpmak E°'yi değiştirmez.`,
    `Nernst eşitliğinde Q, hücre tepkimesine göre (ürünler/girenler) yazılır; katılar yazılmaz.`,
    `Sulu {Na2SO4} elektrolizinde Na metali toplanmaz.`
  ],
  kartlar: [
    [`Anotta ne olur?`, `Yükseltgenme`],
    [`ΔG° ile E° ilişkisi?`, `ΔG° = −nFE°`],
    [`E° = 0,0592 V, n = 1 ise K?`, `10`],
    [`Derişim pilinde hangi taraf anot?`, `Seyreltik taraf`],
    [`1 F kaç C?`, `96 485 C (1 mol elektron)`],
    [`Sulu NaCl (derişik) elektrolizinde anot ürünü?`, `{Cl2}`]
  ],
  ornekler: [
    { m: `Zn | {Zn^2+} (0,010 M) || {Cu^2+} (1,0 M) | Cu hücresinin potansiyelini bulunuz. (E°: {Zn^2+}/Zn −0,76 V; {Cu^2+}/Cu +0,34 V)`,
      a: [`E° = 0,34 − (−0,76) = 1,10 V; n = 2.`, `Q = [[[Zn^{2+}]|[Cu^{2+}]]] = 0,010.`, `E = 1,10 − [[0,0592|2]] log 0,010 = 1,10 + 0,0592.`],
      c: `E ≈ 1,16 V` }
  ],
  sorular: [
    { id: `f-elektro-01`, z: 1, m: `Standart indirgenme potansiyelleri: {Zn^2+}/Zn −0,76 V; {Cu^2+}/Cu +0,34 V.<br>Zn | {Zn^2+} || {Cu^2+} | Cu hücresi için standart Gibbs serbest enerjisi değişimi yaklaşık kaç kJ'dür? (F = 96 500 C/mol)`,
      s: [`−318`, `−212`, `−106`, `−1,10`, `+212`], d: 1,
      c: `E° = 0,34 − (−0,76) = 1,10 V, n = 2. ΔG° = −nFE° = −2 * 96 500 * 1,10 = −212 300 J ≈ −212 kJ.` },
    { id: `f-elektro-02`, z: 2, m: `Zn | {Zn^2+} (0,010 M) || {Cu^2+} (1,0 M) | Cu hücresinin 25 °C'deki potansiyeli yaklaşık kaç V'tur? (E°_{hücre} = 1,10 V)`,
      s: [`1,04`, `1,10`, `1,13`, `1,16`, `1,22`], d: 3,
      c: `Hücre tepkimesi Zn + {Cu^2+} -> {Zn^2+} + Cu, n = 2. Q = [[0,010|1,0]] = 10^{-2}. E = 1,10 − [[0,0592|2]] * (−2) = 1,10 + 0,0592 ≈ 1,16 V.` },
    { id: `f-elektro-03`, z: 1, m: `İki elektron aktarılan bir redoks tepkimesinin 25 °C'deki standart hücre potansiyeli 0,0592 V'tur.<br>Tepkimenin denge sabiti kaçtır?`,
      s: [`0,01`, `2`, `10`, `100`, `1000`], d: 3,
      c: `log K = [[nE°|0,0592]] = [[2 * 0,0592|0,0592]] = 2 → K = 100.` },
    { id: `f-elektro-04`, z: 1, m: `{CuSO4} çözeltisinden 2,00 A'lik akım 965 saniye geçiriliyor.<br>Katotta toplanan bakır kaç gramdır? (Cu: 63,5 g/mol; F = 96 500 C/mol)`,
      s: [`0,318`, `0,635`, `1,27`, `2,54`, `6,35`], d: 1,
      c: `q = 2,00 * 965 = 1930 C = 0,0200 mol e^−. {Cu^2+} + 2e^− -> Cu: 0,0100 mol Cu = 0,635 g.` },
    { id: `f-elektro-05`, z: 2, m: `Pt | {H2} (1 atm) | {H^+} (x M) || {H^+} (1 M) | {H2} (1 atm) | Pt hücresinin 25 °C'deki potansiyeli 0,2368 V ölçülüyor.<br>Anot bölmesindeki [{H^+}] kaç M'dir?`,
      s: [`1,0 * 10^{-5}`, `1,0 * 10^{-4}`, `1,0 * 10^{-3}`, `1,0 * 10^{-2}`, `4,0`], d: 1,
      c: `Derişim pili: E = 0,0592 log [[1|x]] = 0,2368 → log [[1|x]] = 4 → x = 1,0 * 10^{-4} M (pH = 4).` },
    { id: `f-elektro-06`, z: 2, m: `Platin elektrotlarla 1 M {Na2SO4} çözeltisi elektroliz ediliyor.<br>Buna göre,`, o: [`Katotta Na metali toplanır.`, `Katotta {H2} gazı açığa çıkar.`, `Anotta {O2} gazı açığa çıkar.`], k: `yargılarından hangileri doğrudur?`,
      s: [`Yalnız I`, `Yalnız II`, `Yalnız III`, `II ve III`, `I, II ve III`], d: 3,
      c: `{Na^+} indirgenmesi sudan çok zordur; katotta 2{H2O} + 2e^− -> {H2} + 2{OH^-}. {SO4^2-} yükseltgenmez; anotta 2{H2O} -> {O2} + 4{H^+} + 4e^−. I yanlıştır.` }
  ]
});

HZ.konuTanim({
  id: 'f-cozelti', alan: 'fizikokimya', ad: 'Çözeltilerin fizikokimyası',
  giris: `Raoult ve Henry yasaları, ideal çözeltilerde buhar bileşimi, sapmalar ve azeotroplar, koligatif özellikler ve faz kuralı.`,
  ozet: [
    { b: `Raoult ve Henry`, m: [
      `Raoult: P_A = X_AP°_A. İki uçucu bileşenli ideal çözeltide P_t = X_AP°_A + X_BP°_B; buharda y_A = [[P_A|P_t]], buhar daha uçucu bileşence zengindir.`,
      `Pozitif sapma (zayıf A–B etkileşimi) minimum kaynama noktalı, negatif sapma (güçlü A–B) maksimum kaynama noktalı azeotrop verebilir.`,
      `Henry: gazın çözünürlüğü kısmi basıncıyla orantılıdır: C = k_HP. Gazların çözünürlüğü sıcaklık artınca azalır.`
    ] },
    { b: `Koligatif özellikler`, m: [
      `Yalnız çözünen tanecik sayısına bağlıdır: ΔT_k = iK_km, ΔT_d = iK_dm, π = iMRT, ΔP = X_{çözünen}P°.`,
      `van 't Hoff faktörü i: NaCl ≈ 2, {CaCl2} ≈ 3; iyon çifti oluşumu i'yi küçültür.`,
      `Su için K_d = 1,86, K_k = 0,52 °C * kg/mol. Osmotik basınç, büyük molekül (polimer, protein) kütlesi tayininde en duyarlı yöntemdir.`
    ] },
    { b: `Faz kuralı`, m: [
      `F = C − P + 2 (C: bileşen, P: faz). Saf maddenin üçlü noktasında F = 0, iki faz eğrisinde F = 1.`
    ] }
  ],
  formuller: [
    [`Raoult`, `P_t = X_AP°_A + X_BP°_B`],
    [`Buhar bileşimi`, `y_A = [[X_AP°_A|P_t]]`],
    [`Donma noktası`, `ΔT_d = iK_dm`],
    [`Osmotik basınç`, `π = iMRT`],
    [`Henry`, `C = k_HP`],
    [`Faz kuralı`, `F = C − P + 2`]
  ],
  tuzaklar: [
    `Sıvı faz bileşimi (X) ile buhar faz bileşimini (y) karıştırma.`,
    `Elektrolitlerde i'yi unutma: 0,1 m {CaCl2} donma noktasını 0,1 m şekerin yaklaşık üç katı düşürür.`,
    `Osmotik basınçta M molarite (mol/L), R = 0,082 L * atm/(mol * K).`
  ],
  kartlar: [
    [`Raoult yasası?`, `P_A = X_A P°_A`],
    [`İdeal çözeltide buhar hangi bileşence zengin?`, `Daha uçucu (P° büyük) bileşen`],
    [`Pozitif sapma hangi azeotropu verir?`, `Minimum kaynama noktalı`],
    [`Henry yasası?`, `C = k_H P`],
    [`Suyun üçlü noktasında serbestlik derecesi?`, `0`],
    [`Polimer molar kütlesi için en duyarlı koligatif yöntem?`, `Osmotik basınç`]
  ],
  ornekler: [
    { m: `25 °C'de benzen için P° = 100 torr, toluen için 30 torr'dur. Benzenin mol kesri 0,40 olan ideal çözeltinin buharındaki benzen mol kesrini bulunuz.`,
      a: [`P_{benzen} = 0,40 * 100 = 40 torr; P_{toluen} = 0,60 * 30 = 18 torr.`, `P_t = 58 torr; y_{benzen} = [[40|58]] = 0,69.`],
      c: `0,69 (sıvıdaki 0,40'tan büyük)` }
  ],
  sorular: [
    { id: `f-cozelti-01`, z: 2, m: `Belirli sıcaklıkta saf benzenin buhar basıncı 100 torr, saf toluenin buhar basıncı 30 torr'dur. Benzenin mol kesri 0,40 olan ideal benzen-toluen çözeltisi hazırlanıyor.<br>Çözeltiyle dengedeki buhar fazında benzenin mol kesri yaklaşık kaçtır?`,
      s: [`0,31`, `0,40`, `0,60`, `0,69`, `0,77`], d: 3,
      c: `P_{benzen} = 0,40 * 100 = 40 torr; P_{toluen} = 0,60 * 30 = 18 torr; P_t = 58 torr. y_{benzen} = [[40|58]] ≈ 0,69.` },
    { id: `f-cozelti-02`, z: 1, m: `0,100 molal {CaCl2} çözeltisinin donma noktası kaç °C'dir? (Tam iyonlaşma kabul ediliyor; su için K_d = 1,86 °C * kg/mol)`,
      s: [`−2,28`, `−1,86`, `−0,74`, `−0,56`, `−0,37`], d: 3,
      c: `{CaCl2} -> {Ca^2+} + 2{Cl^-}: i = 3. ΔT_d = 3 * 1,86 * 0,100 = 0,558 °C; donma noktası ≈ −0,56 °C.` },
    { id: `f-cozelti-03`, z: 2, m: `1,00 g protein suda çözülerek 100,0 mL çözelti hazırlanıyor. Çözeltinin 27 °C'deki osmotik basıncı 2,46 * 10^{-3} atm ölçülüyor.<br>Proteinin molar kütlesi kaç g/mol'dür? (R = 0,082 L * atm/(mol * K))`,
      s: [`1,0 * 10^3`, `1,0 * 10^4`, `2,5 * 10^4`, `1,0 * 10^5`, `1,0 * 10^6`], d: 3,
      c: `M = [[π|RT]] = [[2,46 * 10^{-3}|0,082 * 300]] = 1,0 * 10^{-4} mol/L. 0,100 L'de 1,0 * 10^{-5} mol = 1,00 g → molar kütle 1,0 * 10^5 g/mol.` },
    { id: `f-cozelti-04`, z: 1, m: `25 °C'de 1,00 atm saf oksijen altında {O2}'nin sudaki çözünürlüğü 1,3 * 10^{-3} M'dir.<br>Aynı sıcaklıkta oksijenin kısmi basıncı 0,21 atm olan havayla dengedeki suda {O2} derişimi yaklaşık kaç M'dir?`,
      s: [`6,5 * 10^{-6}`, `6,5 * 10^{-5}`, `2,7 * 10^{-4}`, `1,3 * 10^{-3}`, `6,2 * 10^{-3}`], d: 2,
      c: `Henry yasası: C = k_HP. C = 1,3 * 10^{-3} * 0,21 ≈ 2,7 * 10^{-4} M.` },
    { id: `f-cozelti-05`, z: 2, m: `Çözeltilerle ilgili,`, o: [`Raoult yasasından pozitif sapma gösteren çözeltiler minimum kaynama noktalı azeotrop oluşturabilir.`, `İdeal iki bileşenli bir çözeltiyle dengedeki buhar, daha uçucu bileşence zengindir.`, `Koligatif özellikler, çözünenin türünden bağımsız olarak çözünen tanecik sayısına bağlıdır.`], k: `yargılarından hangileri doğrudur?`,
      s: [`Yalnız I`, `Yalnız II`, `Yalnız III`, `I ve II`, `I, II ve III`], d: 4,
      c: `Üç yargı da doğrudur. Pozitif sapmada A–B çekimi zayıftır, buhar basıncı yükselir ve minimum kaynama noktalı azeotrop oluşabilir; ideal çözeltide buhar uçucu bileşence zenginleşir; koligatif özellikler yalnız tanecik sayısına bağlıdır.` },
    { id: `f-cozelti-06`, z: 1, m: `Saf suyun faz diyagramındaki üçlü noktada Gibbs faz kuralına göre serbestlik derecesi kaçtır?`,
      s: [`−1`, `0`, `1`, `2`, `3`], d: 1,
      c: `F = C − P + 2 = 1 − 3 + 2 = 0. Üçlü noktada sıcaklık ve basınç sabittir; hiçbiri değiştirilemez.` }
  ]
});
