/* Üniversite Kimyası · Klasik sınav provaları (her ders: 4 soru, 60 dakika, 100 puan) */
(function () {
  var S = `R = 8,314 J/(mol·K) = 0,0821 L·atm/(mol·K); F = 96 485 C/mol; N_A = 6,022 * 10^{23}; h = 6,626 * 10^{-34} J·s; c = 2,998 * 10^8 m/s; 25 °C'de [[2,303RT|F]] = 0,0592 V.`;
  function s(ders, ad, problemler) { return { ders: ders, ad: ad, sure: 60, sabitler: S, problemler: problemler }; }
  HZ.yaziliTanim('universite', [
    s('genel1', 'Genel Kimya I · vize provası', [
      { b: 'Sınırlayıcı bileşen', m: `4,00 g {CH4} ile 20,0 g {O2} kapalı bir kapta tam yanmaya bırakılıyor: {CH4} + 2{O2} -> {CO2} + 2{H2O}. ({CH4} 16,04; {O2} 32,00; {CO2} 44,01 g/mol)`, bolumler: [
        { h: 'a', p: 8, m: `Sınırlayıcı bileşeni belirleyiniz.`, c: `n_{CH4} = 0,249 mol; n_{O2} = 0,625 mol. {CH4} için gereken {O2} = 0,499 mol < 0,625: {CH4} sınırlayıcıdır.`, o: `Mol hesapları 4, karşılaştırma 4.` },
        { h: 'b', p: 8, m: `Oluşan {CO2}'nin kütlesini bulunuz.`, c: `0,249 mol {CO2} × 44,01 = 11,0 g.`, o: `Oran 4, kütle 4.` },
        { h: 'c', p: 9, m: `Tepkimeden sonra artan maddenin kütlesini bulunuz.`, c: `Artan {O2} = 0,625 − 0,499 = 0,126 mol → 4,04 g.`, o: `Harcanan 4, artan kütle 5.` } ] },
      { b: 'Gazlar', m: `1,20 g bir gaz 27 °C ve 1,00 atm'de 500 mL hacim kaplıyor.`, bolumler: [
        { h: 'a', p: 8, m: `Gazın molar kütlesini bulunuz.`, c: `M = [[mRT|PV]] = [[1,20 × 0,0821 × 300|1,00 × 0,500]] = 59,1 g/mol.`, o: `Bağıntı 4, sonuç 4.` },
        { h: 'b', p: 8, m: `Aynı kaba aynı sıcaklıkta 0,0100 mol He ekleniyor. Toplam basınç kaç atm olur?`, c: `n_{gaz} = [[1,20|59,1]] = 0,0203 mol; toplam 0,0303 mol. P = [[0,0303 × 0,0821 × 300|0,500]] = 1,49 atm.`, o: `Toplam mol 4, basınç 4.` },
        { h: 'c', p: 9, m: `He'nin mol kesrini ve kısmi basıncını bulunuz.`, c: `X_{He} = [[0,0100|0,0303]] = 0,330; P_{He} = 0,330 × 1,49 = 0,492 atm.`, o: `Mol kesri 5, kısmi basınç 4.` } ] },
      { b: 'Hidrojen spektrumu', m: `Hidrojen atomunda elektron n = 3 düzeyinden n = 1 düzeyine iniyor. (E_n = −13,6 eV/n^2; hc = 1240 eV·nm)`, bolumler: [
        { h: 'a', p: 8, m: `Yayılan fotonun enerjisini eV ve J cinsinden bulunuz.`, c: `ΔE = 13,6(1 − [[1|9]]) = 12,1 eV = 12,1 × 1,602 * 10^{-19} = 1,94 * 10^{-18} J.`, o: `eV 4, J 4.` },
        { h: 'b', p: 8, m: `Fotonun dalga boyunu bulunuz; hangi seriye ve bölgeye aittir?`, c: `λ = [[1240|12,1]] = 103 nm: Lyman serisi, morötesi.`, o: `λ 5, seri ve bölge 3.` },
        { h: 'c', p: 9, m: `{Li^2+} iyonunun temel hâldeki iyonlaşma enerjisini hesaplayınız.`, c: `Hidrojen benzeri, Z = 3: E = 13,6 × 9 = 122 eV.`, o: `Z^2 bağıntısı 5, sonuç 4.` } ] },
      { b: 'VSEPR', m: `{XeF4}, {SF4}, {ClF3} ve {PCl5} molekülleri veriliyor.`, bolumler: [
        { h: 'a', p: 8, m: `{XeF4} için elektron grubu sayısını, hibritleşmeyi ve molekül geometrisini yazınız.`, c: `4 bağ + 2 ortaklanmamış çift = 6 → sp^3d^2; düzlem kare.`, o: `Grup sayısı 3, hibrit 2, geometri 3.` },
        { h: 'b', p: 8, m: `{SF4} ve {ClF3} için molekül geometrilerini gerekçeleriyle yazınız.`, c: `{SF4}: 4 bağ + 1 çift (çift ekvatoryal) → tahterevalli. {ClF3}: 3 bağ + 2 çift (ikisi ekvatoryal) → T şekli.`, o: `Her geometri 4.` },
        { h: 'c', p: 9, m: `Dört molekülden hangileri polardır?`, c: `{SF4} ve {ClF3} polar; {XeF4} (düzlem kare) ve {PCl5} (üçgen çift piramit) simetrik, apolar.`, o: `Doğru sınıflandırma 9 (her hata −3).` } ] }
    ]),
    s('genel2', 'Genel Kimya II · final provası', [
      { b: 'Kinetik', m: `Birinci dereceden bir bozunma tepkimesinde [A] 0,100 M'den 100 s sonra 0,0741 M'ye iniyor.`, bolumler: [
        { h: 'a', p: 9, m: `Hız sabitini bulunuz.`, c: `k = [[1|100]] ln [[0,100|0,0741]] = [[0,300|100]] = 3,00 * 10^{-3} s^{-1}.`, o: `İntegre denklem 5, sonuç 4.` },
        { h: 'b', p: 8, m: `Yarılanma süresini bulunuz.`, c: `t_{1/2} = [[0,693|3,00 * 10^{-3}]] = 231 s.`, o: `Bağıntı 4, sonuç 4.` },
        { h: 'c', p: 8, m: `A'nın %90'ının tükenmesi için geçen süreyi bulunuz.`, c: `t = [[ln 10|k]] = [[2,303|3,00 * 10^{-3}]] = 768 s.`, o: `Kalan kesir 4, süre 4.` } ] },
      { b: 'Denge', m: `{N2O4}(g) ⇌ 2{NO2}(g) için 298 K'de K_c = 4,6 * 10^{-3}'tür. 1,00 L'lik kaba 0,100 mol {N2O4} konuluyor.`, bolumler: [
        { h: 'a', p: 10, m: `Dengedeki [{NO2}] ve [{N2O4}] derişimlerini bulunuz.`, c: `[[4x^2|0,100 − x]] = 4,6 * 10^{-3} → 4x^2 + 4,6 * 10^{-3}x − 4,6 * 10^{-4} = 0 → x = 0,0102. [{NO2}] = 0,0203 M; [{N2O4}] = 0,0898 M.`, o: `ICE 4, ikinci derece çözüm 4, derişimler 2.` },
        { h: 'b', p: 7, m: `K_p'yi hesaplayınız.`, c: `Δn = 1: K_p = K_c(RT) = 4,6 * 10^{-3} × 0,0821 × 298 = 0,113.`, o: `Bağıntı 4, sonuç 3.` },
        { h: 'c', p: 8, m: `Kabın hacmi sabit sıcaklıkta yarıya indirilirse denge hangi yöne kayar? Neden?`, c: `Basınç artar; denge gaz mol sayısının az olduğu {N2O4} yönüne kayar (Q > K olur).`, o: `Yön 4, gerekçe 4.` } ] },
      { b: 'Asit-baz ve tampon', m: `{CH3COOH} için K_a = 1,8 * 10^{-5} (pK_a 4,74).`, bolumler: [
        { h: 'a', p: 8, m: `0,10 M {CH3COOH} çözeltisinin pH'sini bulunuz.`, c: `[{H^+}] = √(1,8 * 10^{-6}) = 1,34 * 10^{-3} M (%1,3 < %5) → pH 2,87.`, o: `Yaklaşım ve denetim 4, pH 4.` },
        { h: 'b', p: 8, m: `50,0 mL 0,20 M {CH3COOH} ile 50,0 mL 0,10 M NaOH karıştırılıyor. pH kaçtır?`, c: `10,0 mmol HA + 5,0 mmol {OH^-} → 5,0 mmol HA + 5,0 mmol {A^-}: pH = pK_a = 4,74.`, o: `Stokiyometri 4, Henderson–Hasselbalch 4.` },
        { h: 'c', p: 9, m: `Bu tampona 1,0 mL 1,0 M HCl eklenince pH ne olur?`, c: `HA 6,0 mmol, {A^-} 4,0 mmol: pH = 4,74 + log [[4,0|6,0]] = 4,74 − 0,18 = 4,56.`, o: `Yeni mol sayıları 5, pH 4.` } ] },
      { b: 'Elektrokimya', m: `Zn | {Zn^2+} || {Cu^2+} | Cu hücresi; E°({Cu^2+}/Cu) = 0,34 V, E°({Zn^2+}/Zn) = −0,76 V.`, bolumler: [
        { h: 'a', p: 8, m: `Standart hücre potansiyelini ve ΔG°'yi bulunuz.`, c: `E° = 1,10 V; ΔG° = −2 × 96 485 × 1,10 = −212 kJ.`, o: `E° 4, ΔG° 4.` },
        { h: 'b', p: 8, m: `[{Zn^2+}] = 1,0 M ve [{Cu^2+}] = 0,010 M iken hücre potansiyelini bulunuz.`, c: `E = 1,10 − [[0,0592|2]] log [[1,0|0,010]] = 1,10 − 0,059 = 1,04 V.`, o: `Nernst (Q doğru) 5, sonuç 3.` },
        { h: 'c', p: 9, m: `Hücre tepkimesinin 25 °C'deki denge sabitini bulunuz.`, c: `log K = [[2 × 1,10|0,0592]] = 37,2 → K ≈ 1,5 * 10^{37}: tepkime tamamen ürünler yönündedir.`, o: `Bağıntı 5, sonuç 4.` } ] }
    ]),
    s('analitik1', 'Analitik Kimya I · vize provası', [
      { b: 'İstatistik', m: `Bir su örneğinde nitrat derişimi beş kez ölçülüyor (mg/L): 12,6; 12,4; 12,9; 12,5; 12,7. (n = 5 için %95'te t = 2,776)`, bolumler: [
        { h: 'a', p: 9, m: `Ortalamayı ve standart sapmayı bulunuz.`, c: `x̄ = 12,62 mg/L. Sapma kareleri toplamı 0,148; s = √[[0,148|4]] = 0,19 mg/L.`, o: `Ortalama 3, s (n − 1 ile) 6.` },
        { h: 'b', p: 6, m: `Bağıl standart sapmayı yüzde olarak bulunuz.`, c: `BSS = [[0,19|12,62]] × 100 = %1,5.`, o: `Sonuç 6.` },
        { h: 'c', p: 10, m: `%95 güven aralığını yazınız.`, c: `μ = 12,62 ± [[2,776 × 0,19|√5]] = 12,62 ± 0,24 mg/L.`, o: `Bağıntı 5, sonuç 5.` } ] },
      { b: 'Zayıf asit', m: `0,0500 M {HNO2} çözeltisi (K_a = 4,5 * 10^{-4}).`, bolumler: [
        { h: 'a', p: 10, m: `[{H^+}]'yı ikinci derece denklemle bulunuz.`, c: `x^2 + 4,5 * 10^{-4}x − 2,25 * 10^{-5} = 0 → x = [[−4,5 * 10^{-4} + √(9,02 * 10^{-5})|2]] = 4,52 * 10^{-3} M.`, o: `Denklem 5, çözüm 5.` },
        { h: 'b', p: 7, m: `pH'yi bulunuz.`, c: `pH = −log(4,52 * 10^{-3}) = 2,34.`, o: `Sonuç 7.` },
        { h: 'c', p: 8, m: `İyonlaşma yüzdesini bulunuz; √(K_aC) yaklaşımı geçerli midir?`, c: `[[4,52 * 10^{-3}|0,0500]] = %9,0 > %5: yaklaşım geçerli değildir (yaklaşım 4,74 * 10^{-3} M verirdi).`, o: `Yüzde 4, yorum 4.` } ] },
      { b: 'Tampon hazırlama', m: `250 mL, pH 9,50, toplam derişimi 0,200 M olan {NH3}/{NH4Cl} tamponu hazırlanacak. pK_a({NH4^+}) = 9,25; {NH4Cl} 53,49 g/mol; derişik {NH3} 15,0 M.`, bolumler: [
        { h: 'a', p: 8, m: `[{NH3}]/[{NH4^+}] oranını bulunuz.`, c: `10^{9,50 − 9,25} = 10^{0,25} = 1,78.`, o: `Bağıntı 4, sonuç 4.` },
        { h: 'b', p: 8, m: `Gereken {NH4Cl} kütlesini bulunuz.`, c: `Toplam 0,0500 mol; {NH4^+} = [[0,0500|2,78]] = 0,0180 mol → 0,963 g.`, o: `Mol paylaşımı 5, kütle 3.` },
        { h: 'c', p: 9, m: `Gereken derişik amonyak hacmini bulunuz.`, c: `{NH3} = 0,0320 mol → [[0,0320|15,0]] = 2,13 mL.`, o: `Mol 5, hacim 4.` } ] },
      { b: 'Titrasyon eğrisi', m: `50,0 mL 0,100 M formik asit (K_a = 1,8 * 10^{-4}, pK_a 3,74) 0,100 M NaOH ile titre ediliyor.`, bolumler: [
        { h: 'a', p: 6, m: `Başlangıç pH'si?`, c: `[{H^+}] = √(1,8 * 10^{-5}) = 4,24 * 10^{-3} M (%4,2) → pH 2,37.`, o: `Sonuç 6.` },
        { h: 'b', p: 6, m: `25,0 mL NaOH eklendiğinde pH?`, c: `Yarı eşdeğerlik: pH = pK_a = 3,74.`, o: `Sonuç 6.` },
        { h: 'c', p: 7, m: `Eşdeğerlik noktasında pH?`, c: `0,0500 M formiat; K_b = 5,56 * 10^{-11}; [{OH^-}] = √(2,78 * 10^{-12}) = 1,67 * 10^{-6} M → pOH 5,78 → pH 8,22.`, o: `Seyreltme 2, K_b 2, pH 3.` },
        { h: 'd', p: 6, m: `60,0 mL NaOH eklendiğinde pH?`, c: `Aşırı {OH^-} 1,00 mmol / 110 mL = 9,09 * 10^{-3} M → pOH 2,04 → pH 11,96.`, o: `Aşırı baz 3, pH 3.` } ] }
    ]),
    s('analitik2', 'Analitik Kimya II · final provası', [
      { b: 'Çözünürlük', m: `{CaF2} için K_{çç} = 3,9 * 10^{-11}; HF için K_a = 6,8 * 10^{-4}.`, bolumler: [
        { h: 'a', p: 8, m: `{CaF2}'nin saf sudaki molar çözünürlüğünü bulunuz.`, c: `4s^3 = 3,9 * 10^{-11} → s = ∛(9,75 * 10^{-12}) = 2,1 * 10^{-4} M.`, o: `Kçç ifadesi 4, sonuç 4.` },
        { h: 'b', p: 8, m: `0,010 M NaF çözeltisindeki çözünürlüğü bulunuz.`, c: `s = [[3,9 * 10^{-11}|(0,010)^2]] = 3,9 * 10^{-7} M.`, o: `Ortak iyon 4, sonuç 4.` },
        { h: 'c', p: 9, m: `Asidik ortamda çözünürlüğün neden arttığını denklemlerle açıklayınız.`, c: `{F^-} + {H^+} ⇌ HF; serbest {F^-} azalır, Q < Kçç olur ve daha çok {CaF2} çözünür (Le Chatelier).`, o: `Denklem 4, açıklama 5.` } ] },
      { b: 'Gravimetri', m: `0,5000 g örnekteki klorür AgCl olarak çöktürülüp kurutuluyor; 0,6175 g AgCl elde ediliyor. (AgCl 143,32; Cl 35,45 g/mol)`, bolumler: [
        { h: 'a', p: 8, m: `Gravimetrik faktörü yazınız.`, c: `GF = [[35,45|143,32]] = 0,2474.`, o: `Sonuç 8.` },
        { h: 'b', p: 9, m: `Örnekteki klorürün kütlece yüzdesini bulunuz.`, c: `m_{Cl} = 0,6175 × 0,2474 = 0,1528 g → [[0,1528|0,5000]] × 100 = %30,55.`, o: `Kütle 5, yüzde 4.` },
        { h: 'c', p: 8, m: `Çökelek neden saf su yerine seyreltik {HNO3} ile yıkanır?`, c: `Saf suyla yıkama, kolloidal tanecikleri bir arada tutan elektrolit tabakasını uzaklaştırır ve peptizasyona (kolloid olup süzgeçten geçme) yol açar; uçucu {HNO3} kurutmada uzaklaşır.`, o: `Peptizasyon 5, uçuculuk 3.` } ] },
      { b: 'EDTA titrasyonu', m: `25,00 mL {Zn^2+} çözeltisi pH 10'da Eriochrome Black T ile 0,01000 M EDTA'ya karşı titre ediliyor; 18,40 mL harcanıyor. pH 10'da α_{Y^4−} = 0,35; K_{ol}(ZnY^{2−}) = 3,2 * 10^{16}.`, bolumler: [
        { h: 'a', p: 8, m: `[{Zn^2+}]'yı bulunuz.`, c: `n = 1,840 * 10^{-4} mol (1 : 1) → [[1,840 * 10^{-4}|0,02500]] = 7,36 * 10^{-3} M.`, o: `1 : 1 oranı 4, sonuç 4.` },
        { h: 'b', p: 8, m: `Koşullu oluşum sabitini hesaplayınız.`, c: `K' = α_{Y^4−}K_{ol} = 0,35 × 3,2 * 10^{16} = 1,1 * 10^{16}.`, o: `Bağıntı 4, sonuç 4.` },
        { h: 'c', p: 9, m: `Titrasyonun neden pH 10 tamponunda yapıldığını açıklayınız.`, c: `Düşük pH'de EDTA protonlanır, α_{Y^4−} ve K' küçülür (dönüm keskinliği kaybolur); çok yüksek pH'de metal hidroksiti çöker. Ayrıca EBT'nin renk değişimi bu pH'de gözlenir.`, o: `Üç gerekçeden her biri 3.` } ] },
      { b: 'Redoks titrasyonu', m: `25,00 mL 0,0800 M {Fe^2+} çözeltisi 1 M {H2SO4} ortamında 0,1000 M {Ce^4+} ile titre ediliyor. Formal potansiyeller: {Fe^3+}/{Fe^2+} 0,68 V; {Ce^4+}/{Ce^3+} 1,44 V.`, bolumler: [
        { h: 'a', p: 6, m: `Eşdeğerlik hacmi?`, c: `2,000 mmol {Fe^2+} = 2,000 mmol {Ce^4+} → 20,00 mL.`, o: `Sonuç 6.` },
        { h: 'b', p: 6, m: `10,00 mL {Ce^4+} eklendiğinde potansiyel?`, c: `Yarı eşdeğerlik: [{Fe^3+}] = [{Fe^2+}] → E = 0,68 V.`, o: `Sonuç 6.` },
        { h: 'c', p: 7, m: `Eşdeğerlik noktasındaki potansiyel?`, c: `E = [[0,68 + 1,44|2]] = 1,06 V (iki yarı tepkimede de n = 1).`, o: `Bağıntı 4, sonuç 3.` },
        { h: 'd', p: 6, m: `25,00 mL {Ce^4+} eklendiğinde potansiyel?`, c: `{Ce^4+} 0,500 mmol, {Ce^3+} 2,000 mmol: E = 1,44 + 0,0592 log [[0,500|2,000]] = 1,40 V.`, o: `Oran 3, sonuç 3.` } ] }
    ]),
    s('enstrumantal', 'Enstrümantal Analiz · final provası', [
      { b: 'UV–görünür spektroskopi', m: `Bir maddenin 4,00 * 10^{-5} M çözeltisi λ_{maks}'ta 1,00 cm küvette 0,420 absorbans veriyor.`, bolumler: [
        { h: 'a', p: 8, m: `Molar soğurma katsayısını bulunuz.`, c: `ε = [[0,420|1,00 × 4,00 * 10^{-5}]] = 1,05 * 10^4 L/(mol·cm).`, o: `Bağıntı 4, sonuç 4.` },
        { h: 'b', p: 8, m: `Absorbansı 0,315 olan çözeltinin derişimini bulunuz.`, c: `c = [[0,315|1,05 * 10^4]] = 3,00 * 10^{-5} M.`, o: `Sonuç 8.` },
        { h: 'c', p: 9, m: `Bu çözeltinin yüzde geçirgenliğini bulunuz; ölçüm neden λ_{maks}'ta yapılır?`, c: `T = 10^{−0,315} = 0,484 → %48,4. λ_{maks}'ta duyarlılık en yüksektir ve küçük dalga boyu kaymaları absorbansı en az etkiler.`, o: `%T 4, gerekçe 5.` } ] },
      { b: 'Kromatografi', m: `Bir HPLC ayırmasında t_M = 1,20 dk; A ve B için t_R = 6,40 ve 7,10 dk; taban genişlikleri 0,42 ve 0,46 dk.`, bolumler: [
        { h: 'a', p: 8, m: `Alıkonma faktörlerini ve seçiciliği bulunuz.`, c: `k_A = 4,33; k_B = 4,92; α = 1,13.`, o: `k'ler 4, α 4.` },
        { h: 'b', p: 8, m: `A piki için teorik tabaka sayısını bulunuz.`, c: `N = 16([[6,40|0,42]])^2 = 3,7 * 10^3.`, o: `Bağıntı 4, sonuç 4.` },
        { h: 'c', p: 9, m: `Ayrıştırmayı hesaplayıp yorumlayınız.`, c: `R_s = [[2(0,70)|0,88]] = 1,59 ≥ 1,5: pikler taban çizgisine kadar ayrılmıştır.`, o: `R_s 6, yorum 3.` } ] },
      { b: 'Atomik spektroskopi ve standart ekleme', m: `Bir örnekteki bakır AAS ile standart ekleme yöntemiyle tayin ediliyor. 10,0 mL örnek sinyali 0,250. Aynı örneğin 10,0 mL'sine 1,00 mL 100 mg/L Cu standardı eklenince (toplam 11,0 mL) sinyal 0,450 oluyor.`, bolumler: [
        { h: 'a', p: 8, m: `Standart ekleme yöntemi hangi durumda tercih edilir?`, c: `Örnek matrisi sinyali etkiliyorsa (matris etkisi): standartlar örneğin kendi matrisinde ölçülmüş olur.`, o: `Matris etkisi 8.` },
        { h: 'b', p: 10, m: `Örnekteki bakır derişimini hesaplayınız.`, c: `S_1 = kC_x; S_2 = k[[10C_x + 100|11]]. [[0,450|0,250]] = [[10C_x + 100|11C_x]] → 19,8C_x = 10C_x + 100 → C_x = 10,2 mg/L.`, o: `Seyreltmeyi hesaba katan denklem 6, sonuç 4.` },
        { h: 'c', p: 7, m: `Atomik soğurma ile atomik emisyonun temel farkını yazınız.`, c: `AAS'de temel hâldeki atomların oyuk katot lambasından gelen ışığı soğurması, AES'te uyarılmış atomların yaydığı ışık ölçülür.`, o: `Doğru karşılaştırma 7.` } ] },
      { b: 'Potansiyometri', m: `Bir pH elektrodu pH 4,00 tamponunda +0,177 V, pH 7,00 tamponunda 0,000 V gösteriyor; bilinmeyen çözeltide +0,072 V.`, bolumler: [
        { h: 'a', p: 8, m: `Elektrodun eğimini bulunuz.`, c: `[[0 − 0,177|7,00 − 4,00]] = −0,0590 V/pH.`, o: `Sonuç 8.` },
        { h: 'b', p: 9, m: `Bilinmeyen çözeltinin pH'sini bulunuz.`, c: `pH = 7,00 − [[0,072|0,0590]] = 5,78.`, o: `Bağıntı 5, sonuç 4.` },
        { h: 'c', p: 8, m: `İdeal eğim nedir? Cam elektrodun alkali hatasını açıklayınız.`, c: `25 °C'de −59,2 mV/pH. Çok yüksek pH ve yüksek {Na^+} derişiminde cam zar {Na^+}'ya da yanıt verir; ölçülen pH gerçek değerden düşük çıkar.`, o: `İdeal eğim 3, alkali hatası 5.` } ] }
    ]),
    s('anorganik1', 'Anorganik Kimya I · vize provası', [
      { b: 'Asit-baz kuramları', m: `Aşağıdaki tepkimeler veriliyor: (1) {BF3} + {NH3} -> {F3B–NH3}; (2) {Ag^+} + 2{NH3} -> {[Ag(NH3)2]^+}; (3) {CO2} + {OH^-} -> {HCO3^-}.`, bolumler: [
        { h: 'a', p: 9, m: `Her tepkimedeki Lewis asidini ve bazını belirleyiniz.`, c: `(1) {BF3} asit, {NH3} baz; (2) {Ag^+} asit, {NH3} baz; (3) {CO2} asit, {OH^-} baz.`, o: `Her tepkime 3.` },
        { h: 'b', p: 8, m: `HSAB ilkesine göre AgF ile AgI'nın sudaki çözünürlüklerini karşılaştırınız.`, c: `{Ag^+} yumuşak asittir; yumuşak baz {I^-} ile güçlü (kovalent karakterli) bağ yapar: AgI çok az, AgF ise iyi çözünür.`, o: `Sınıflandırma 4, sonuç 4.` },
        { h: 'c', p: 8, m: `Pauling kurallarıyla {H3PO4} ve {HClO4}'ün pK_a değerlerini tahmin ediniz.`, c: `pK_a ≈ 8 − 5p (p: H taşımayan O sayısı). {H3PO4} p = 1 → ≈ 3 (gerçek 2,15); {HClO4} p = 3 → ≈ −7 (çok kuvvetli).`, o: `Kural 4, tahminler 4.` } ] },
      { b: 'Kristal yapı', m: `{NaCl} kaya tuzu yapısındadır; birim hücre kenarı 564 pm. r({Na^+}) = 102 pm, r({Cl^-}) = 181 pm. ({NaCl} 58,44 g/mol)`, bolumler: [
        { h: 'a', p: 9, m: `Birim hücredeki formül birimi sayısını ve yoğunluğu bulunuz.`, c: `Z = 4; d = [[4 × 58,44|6,022 * 10^{23} × (5,64 * 10^{-8})^3]] = 2,16 g/cm^3.`, o: `Z 3, yoğunluk 6.` },
        { h: 'b', p: 8, m: `Yarıçap oranı kuralıyla koordinasyon sayısını doğrulayınız.`, c: `[[102|181]] = 0,56: 0,414–0,732 aralığı → KS 6 (sekizyüzlü).`, o: `Oran 4, KS 4.` },
        { h: 'c', p: 8, m: `MgO'nun örgü enerjisinin {NaCl}'ninkinden yaklaşık kaç kat büyük olmasını beklersiniz? Gerekçelendiriniz.`, c: `Örgü enerjisi ∝ [[z_+z_-|r_+ + r_-]]: yük çarpımı 4 kat, iyonlar arası uzaklık daha küçük (≈ 212 pm'ye karşı 283 pm): ≈ 4 × 1,3 ≈ 5 kat (deneysel ≈ 3800/787 ≈ 4,8).`, o: `Bağıntı 4, tahmin 4.` } ] },
      { b: 'Ana grup kimyası', m: `s ve p bloku elementleriyle ilgili sorular.`, bolumler: [
        { h: 'a', p: 8, m: `Li, Na ve K'nin aşırı oksijende yanma ürünlerini ve oksijenin yükseltgenme basamaklarını yazınız.`, c: `{Li2O} (O −2), {Na2O2} (O −1, peroksit), {KO2} (O −½, süperoksit).`, o: `Her ürün ve basamak yaklaşık 2,7.` },
        { h: 'b', p: 8, m: `{Al(OH)3}'ün amfoterliğini iki denklemle gösteriniz.`, c: `{Al(OH)3} + 3{H^+} -> {Al^3+} + 3{H2O}; {Al(OH)3} + {OH^-} -> {[Al(OH)4]^-}.`, o: `Her denklem 4.` },
        { h: 'c', p: 9, m: `Diboranın ({B2H6}) yapısını ve köprü bağlarını açıklayınız.`, c: `Her B dört H ile çevrilidir: dört uç B–H (2 merkezli 2 e) ve iki köprü B–H–B (3 merkezli 2 e). Köprü hidrojenleri uç H düzlemine dik düzlemdedir.`, o: `Yapı 4, 3m–2e bağ 5.` } ] },
      { b: 'Çekirdek kimyası', m: `^{14}C'nin yarı ömrü 5730 yıl. Proton 1,007276 u, nötron 1,008665 u, ^4He çekirdeği 4,001506 u; 1 u = 931,5 MeV.`, bolumler: [
        { h: 'a', p: 9, m: `Bir ahşap örneğin ^{14}C aktivitesi yaşayan ağacınkinin [[10,6|15,3]]'üdür. Yaşı kaç yıldır?`, c: `t = [[5730|0,693]] ln [[15,3|10,6]] = 8268 × 0,367 = 3,03 * 10^3 yıl.`, o: `Bağıntı 5, sonuç 4.` },
        { h: 'b', p: 8, m: `^{238}U, ^{206}Pb'ye bozunurken kaç α ve kaç β^− yayılır? (U Z = 92, Pb Z = 82)`, c: `Kütle 32 azalır → 8 α (Z 16 azalır → 76). 82'ye çıkmak için 6 β^−.`, o: `α 4, β 4.` },
        { h: 'c', p: 8, m: `^4He çekirdeğinin bağlanma enerjisini MeV cinsinden bulunuz.`, c: `Δm = 2(1,007276) + 2(1,008665) − 4,001506 = 0,030376 u → 28,3 MeV (nükleon başına 7,07 MeV).`, o: `Kütle kusuru 4, enerji 4.` } ] }
    ]),
    s('anorganik2', 'Anorganik Kimya II · final provası', [
      { b: 'Koordinasyon bileşikleri', m: `Kobalt ve platin kompleksleri.`, bolumler: [
        { h: 'a', p: 9, m: `{[Co(NH3)4Cl2]Cl}'yi adlandırınız ve izomerlerini belirtiniz.`, c: `Tetraammindiklorokobalt(III) klorür; cis ve trans geometrik izomerleri vardır.`, o: `Ad 5, izomerler 4.` },
        { h: 'b', p: 8, m: `Düzlem kare {[Pt(NH3)2Cl2]}'nin kaç izomeri vardır? Kanser ilacı olarak kullanılan hangisidir?`, c: `İki izomer: cis ve trans. cis izomer (sisplatin) DNA'ya bağlanarak antikanser etki gösterir.`, o: `Sayı 4, sisplatin 4.` },
        { h: 'c', p: 8, m: `{[Co(en)3]^3+} iyonu optik izomeri gösterir mi? Açıklayınız.`, c: `Evet: üç iki dişli ligandın pervane benzeri dizilimi simetri düzlemi bırakmaz; Δ ve Λ enantiyomerleri vardır.`, o: `Yanıt 3, gerekçe 5.` } ] },
      { b: 'Kristal alan kuramı', m: `{[Fe(H2O)6]^2+} yüksek spin, {[Fe(CN)6]^4-} düşük spindir.`, bolumler: [
        { h: 'a', p: 10, m: `İki kompleks için d elektron dizilimini ve yalnız spin manyetik momentlerini yazınız.`, c: `{Fe^2+} d^6. Yüksek spin t_{2g}^4 e_g^2: 4 eşleşmemiş, μ = 4,90 BM. Düşük spin t_{2g}^6: 0 BM.`, o: `Dizilimler 5, μ'ler 5.` },
        { h: 'b', p: 8, m: `Kristal alan kararlılık enerjilerini Δ_o ve eşleşme enerjisi P cinsinden yazınız.`, c: `Yüksek spin: −0,4Δ_o; düşük spin: −2,4Δ_o + 2P (yüksek spine göre iki ek eşleşme).`, o: `Her ifade 4.` },
        { h: 'c', p: 7, m: `{CN^-}'nin neden düşük spin oluşturduğunu spektrokimyasal seriyle açıklayınız.`, c: `{CN^-} güçlü alan ligandıdır (σ verici ve π alıcı): Δ_o > P olduğundan elektronlar t_{2g}'de eşleşir.`, o: `Seri 3, Δ_o > P 4.` } ] },
      { b: 'Latimer diyagramı', m: `Demir: {Fe^3+} —(0,77 V)→ {Fe^2+} —(−0,44 V)→ Fe.`, bolumler: [
        { h: 'a', p: 9, m: `{Fe^3+}/Fe çiftinin E°'sini hesaplayınız.`, c: `E° = [[1(0,77) + 2(−0,44)|3]] = −0,037 V.`, o: `Ağırlıklandırma 5, sonuç 4.` },
        { h: 'b', p: 8, m: `{Fe^2+} disproporsiyona uğrar mı?`, c: `3{Fe^2+} -> 2{Fe^3+} + Fe: E° = −0,44 − 0,77 = −1,21 V < 0. Hayır, kararlıdır.`, o: `Hesap 4, sonuç 4.` },
        { h: 'c', p: 8, m: `Açık havada {Fe^2+} çözeltisinin zamanla sararmasını açıklayınız. ({O2}/{H2O}: +1,23 V)`, c: `{O2} + 4{H^+} + 4{Fe^2+} -> 2{H2O} + 4{Fe^3+}: E° = 1,23 − 0,77 = 0,46 V > 0; {Fe^2+} oksijenle {Fe^3+}'e yükseltgenir.`, o: `Denklem 4, potansiyel 4.` } ] },
      { b: 'Organometalik ve 18 elektron', m: `Karbonil kompleksleri ve ferrosen.`, bolumler: [
        { h: 'a', p: 12, m: `{Cr(CO)6}, {Fe(CO)5}, {Ni(CO)4} ve {[Mn(CO)5]^-} için değerlik elektron sayımını yapınız.`, c: `Cr 6 + 12 = 18; Fe 8 + 10 = 18; Ni 10 + 8 = 18; {Mn^-} 8 + 10 = 18.`, o: `Her sayım 3.` },
        { h: 'b', p: 6, m: `Ferrosen ({Fe(C5H5)2}) 18 elektron kuralına uyar mı?`, c: `Fe(II) d^6 = 6, her {C5H5^-} 6 e: 6 + 12 = 18 (nötral sayımda Fe 8 + 2 × 5 = 18). Uyar; kararlıdır.`, o: `Sayım 4, sonuç 2.` },
        { h: 'c', p: 7, m: `Metal karbonillerde C≡O gerilme frekansı neden serbest CO'dan (2143 cm^{-1}) düşüktür?`, c: `Metal d elektronlarını CO'nun π* orbitallerine geri verir (π geri bağı): C–O bağ derecesi azalır, frekans düşer.`, o: `π geri bağı 4, bağ derecesi 3.` } ] }
    ]),
    s('organik1', 'Organik Kimya I · vize provası', [
      { b: 'İzomeri ve tepkinlik', m: `{C4H9Br} formüllü alkil bromürler.`, bolumler: [
        { h: 'a', p: 8, m: `Bütün yapı izomerlerini yazıp adlandırınız.`, c: `1-bromobütan, 2-bromobütan, 1-bromo-2-metilpropan, 2-bromo-2-metilpropan.`, o: `Her izomer 2.` },
        { h: 'b', p: 8, m: `Hangisi kiraldir? Enantiyomerlerini R/S ile belirtiniz.`, c: `2-bromobütan: C2'ye Br, Et, Me, H bağlı; (R) ve (S) enantiyomerleri vardır.`, o: `Seçim 4, R/S 4.` },
        { h: 'c', p: 9, m: `SN2'de en hızlı ve SN1'de en hızlı olan izomerleri gerekçeleriyle belirtiniz.`, c: `SN2: 1-bromobütan (birincil, dallanmasız). SN1: 2-bromo-2-metilpropan (üçüncül karbokatyon).`, o: `Her seçim ve gerekçe 4,5.` } ] },
      { b: 'Stereokimya', m: `2,3-dibromobütan.`, bolumler: [
        { h: 'a', p: 8, m: `Kaç kiral merkez vardır ve en çok kaç stereoizomer beklenir?`, c: `İki kiral merkez: en çok 2^2 = 4.`, o: `Sayı 4, sınır 4.` },
        { h: 'b', p: 8, m: `Gerçekte kaç stereoizomer vardır? Mezo yapıyı açıklayınız.`, c: `Üç: (2R,3R), (2S,3S) ve mezo (2R,3S). Mezo yapıda iç simetri düzlemi vardır; optikçe aktif değildir.`, o: `Sayı 4, mezo açıklaması 4.` },
        { h: 'c', p: 9, m: `(2R,3R) ile mezo yapının ilişkisi nedir? Fiziksel özellikleri aynı mıdır?`, c: `Diastereomerdirler; erime noktası, çözünürlük gibi fiziksel özellikleri farklıdır. (2R,3R) ile (2S,3S) enantiyomerdir ve fiziksel özellikleri aynıdır.`, o: `İlişki 5, özellikler 4.` } ] },
      { b: 'Alken tepkimeleri', m: `1-metilsiklohekzen aşağıdaki ayıraçlarla ayrı ayrı tepkimeye sokuluyor.`, bolumler: [
        { h: 'a', p: 12, m: `(i) HBr; (ii) HBr, peroksit; (iii) {BH3}, sonra {H2O2}/NaOH için ana ürünleri yazınız.`, c: `(i) 1-bromo-1-metilsiklohekzan (Markovnikov). (ii) 1-bromo-2-metilsiklohekzan (anti-Markovnikov, radikal; trans baskın). (iii) trans-2-metilsiklohekzanol (anti-Markovnikov, syn).`, o: `Her ürün 4.` },
        { h: 'b', p: 13, m: `(iv) {Br2}/{CCl4}; (v) {OsO4}, sonra {NaHSO3}; (vi) {O3}, sonra Zn/{H2O} için ürünleri yazınız.`, c: `(iv) trans-1,2-dibromo-1-metilsiklohekzan (anti katılma). (v) cis-1-metilsiklohekzan-1,2-diol (syn). (vi) 6-oksoheptanal (halka açılır: keton + aldehit).`, o: `(iv) 4, (v) 4, (vi) 5.` } ] },
      { b: 'Yer değiştirme ve ayrılma', m: `2-bromo-2-metilbütan üç farklı koşulda tepkimeye sokuluyor.`, bolumler: [
        { h: 'a', p: 8, m: `Metanolde ısıtılınca (zayıf nükleofil, protik çözücü) hangi mekanizmalar ve ürünler beklenir?`, c: `SN1 ve E1: 2-metoksi-2-metilbütan ve 2-metilbüt-2-en (Zaitsev) başlıca ürünlerdir.`, o: `Mekanizma 4, ürünler 4.` },
        { h: 'b', p: 8, m: `Etanolde sodyum etoksitle ana ürün nedir?`, c: `Güçlü baz, üçüncül substrat: E2, Zaitsev ürünü 2-metilbüt-2-en.`, o: `Mekanizma 4, ürün 4.` },
        { h: 'c', p: 9, m: `Potasyum tert-bütoksitle ana ürün nedir? Neden farklıdır?`, c: `Hacimli baz erişilebilir {CH3} hidrojenini koparır: Hofmann ürünü 2-metilbüt-1-en baskındır.`, o: `Ürün 5, gerekçe 4.` } ] }
    ]),
    s('organik2', 'Organik Kimya II · final provası', [
      { b: 'Aromatik sentez', m: `Benzenden 1-bromo-3-nitrobenzen ve 1-bromo-4-nitrobenzen sentezlenecek.`, bolumler: [
        { h: 'a', p: 8, m: `1-bromo-3-nitrobenzen için basamak sırasını yazınız.`, c: `Önce nitrolama ({HNO3}/{H2SO4}), sonra bromlama ({Br2}/{FeBr3}): –{NO2} meta yönlendirir.`, o: `Sıra 5, ayıraçlar 3.` },
        { h: 'b', p: 8, m: `1-bromo-4-nitrobenzen için basamak sırasını yazınız.`, c: `Önce bromlama, sonra nitrolama: –Br orto/para yönlendirir; para izomer ayrılır.`, o: `Sıra 5, izomer ayırma 3.` },
        { h: 'c', p: 9, m: `Nitrobenzen neden Friedel–Crafts alkillemesi vermez?`, c: `–{NO2} halkayı güçlü biçimde deaktive eder; zayıf elektrofil (karbokatyon/{AlCl3} kompleksi) halkaya saldıramaz. Ayrıca {AlCl3} nitro grubuyla kompleks yapar.`, o: `Deaktivasyon 6, kompleks 3.` } ] },
      { b: 'Grignard sentezi', m: `Hedef: 2-fenilbütan-2-ol.`, bolumler: [
        { h: 'a', p: 12, m: `Bir ketonla bir Grignard ayıracından başlayan üç farklı sentez yolu yazınız.`, c: `PhMgBr + bütan-2-on; EtMgBr + asetofenon (1-feniletanon); MeMgBr + propiyofenon (1-fenilpropan-1-on). Hepsinden sonra {H3O^+}.`, o: `Her yol 4.` },
        { h: 'b', p: 6, m: `Grignard tepkimesi neden kuru eterde yapılır?`, c: `RMgX çok güçlü bazdır; su ya da alkol onu protonlayıp alkana çevirir. Eter magnezyumu koordine ederek ayıracı kararlı kılar.`, o: `Su ile tepkime 4, eterin rolü 2.` },
        { h: 'c', p: 7, m: `Metil benzoat iki eşdeğer PhMgBr ile tepkimeye sokulursa ürün nedir?`, c: `Önce benzofenon oluşur, ikinci eşdeğer katılır: trifenilmetanol.`, o: `Ara ürün 3, ürün 4.` } ] },
      { b: 'Aldol tepkimeleri', m: `Bazik ortamda aldol tepkimeleri.`, bolumler: [
        { h: 'a', p: 8, m: `Propanalin aldol katılma ürününü yazınız.`, c: `3-hidroksi-2-metilpentanal ({CH3CH2CH(OH)CH(CH3)CHO}).`, o: `Yapı 5, ad 3.` },
        { h: 'b', p: 8, m: `Isıtma ile oluşan aldol yoğuşma ürününü yazınız.`, c: `Dehidrasyon konjuge enal verir: 2-metilpent-2-enal.`, o: `Yapı 5, ad 3.` },
        { h: 'c', p: 9, m: `Benzaldehit ile aşırı propanon NaOH ortamında karıştırılırsa hangi ürün oluşur? Benzaldehit neden kendi kendine aldol vermez?`, c: `Çapraz aldol: (E)-4-fenilbüt-3-en-2-on (benzaldehit aşırıysa dibenzalaseton). Benzaldehitte α-hidrojen yoktur, enolat oluşturamaz; yalnız elektrofil olarak davranır.`, o: `Ürün 5, gerekçe 4.` } ] },
      { b: 'Yapı tayini', m: `{C4H8O2} formüllü bir bileşik: IR'de 1740 cm^{-1}'de güçlü pik, 3200–3550 cm^{-1}'de pik yok. ^1H NMR: δ 4,1 (2H, dörtlü), δ 2,0 (3H, tekli), δ 1,3 (3H, üçlü).`, bolumler: [
        { h: 'a', p: 5, m: `Doymamışlık derecesini bulunuz.`, c: `DBE = [[10 − 8|2]] = 1.`, o: `Sonuç 5.` },
        { h: 'b', p: 6, m: `IR verisini yorumlayınız.`, c: `1740 cm^{-1} ester C=O; O–H gerilmesi yok: alkol ya da karboksilik asit değil.`, o: `Ester 4, O–H yokluğu 2.` },
        { h: 'c', p: 14, m: `NMR sinyallerini atayarak yapıyı bulunuz.`, c: `δ 4,1 dörtlü 2H: O'ya bağlı {CH2} (komşu {CH3}); δ 1,3 üçlü 3H: bu {CH2}'nin {CH3}'ü; δ 2,0 tekli 3H: karbonile bağlı {CH3}. Etil asetat, {CH3COOCH2CH3}.`, o: `Her sinyal ataması 3, yapı 5.` } ] }
    ]),
    s('fizikokimya1', 'Fizikokimya I · vize provası', [
      { b: 'Birinci yasa', m: `2,00 mol ideal gaz 300 K'de 10,0 L'den 30,0 L'ye genişliyor. (ln 3 = 1,099)`, bolumler: [
        { h: 'a', p: 10, m: `Tersinir ve izotermal genişleme için w, q, ΔU ve ΔH'yi bulunuz.`, c: `w = −nRT ln [[V_2|V_1]] = −2,00 × 8,314 × 300 × 1,099 = −5,48 kJ; ΔU = ΔH = 0; q = +5,48 kJ.`, o: `w 4, ΔU ve ΔH 3, q 3.` },
        { h: 'b', p: 7, m: `Aynı genişleme vakuma karşı (serbest genişleme) yapılsaydı w ve q ne olurdu?`, c: `P_{dış} = 0 → w = 0; izotermal ideal gaz ΔU = 0 → q = 0.`, o: `w 4, q 3.` },
        { h: 'c', p: 8, m: `Tek atomlu ideal gaz aynı hacim değişimini tersinir ve adyabatik olarak yapsaydı son sıcaklık ne olurdu? ((1/3)^{2/3} = 0,481)`, c: `T_2 = T_1([[V_1|V_2]])^{γ−1}, γ = [[5|3]]: T_2 = 300 × 0,481 = 144 K.`, o: `Bağıntı 4, sonuç 4.` } ] },
      { b: 'Entropi', m: `Su için C_p = 75,3 J/(mol·K); ΔH_{erime} = 6,01 kJ/mol (273,15 K). (ln(348,15/298,15) = 0,155)`, bolumler: [
        { h: 'a', p: 8, m: `1,00 mol suyun 25 °C'den 75 °C'ye ısıtılmasındaki entropi değişimini bulunuz.`, c: `ΔS = nC_p ln [[T_2|T_1]] = 75,3 × 0,155 = 11,7 J/K.`, o: `Bağıntı 4, sonuç 4.` },
        { h: 'b', p: 8, m: `1,00 mol buzun 0 °C'de erimesindeki entropi değişimini bulunuz.`, c: `ΔS = [[6010|273,15]] = 22,0 J/K.`, o: `Bağıntı 4, sonuç 4.` },
        { h: 'c', p: 9, m: `−10 °C'deki aşırı soğumuş suyun donması istemlidir, oysa sistemin entropisi azalır. Bu nasıl mümkündür?`, c: `Donma ekzotermiktir; açığa çıkan ısı çevrenin entropisini [[−ΔH|T]] kadar artırır ve bu artış sistemin azalmasından büyüktür: ΔS_{evren} > 0 (eşdeğer olarak ΔG < 0).`, o: `Çevre entropisi 5, evren ölçütü 4.` } ] },
      { b: 'Denge ve sıcaklık', m: `{N2} + 3{H2} ⇌ 2{NH3}: ΔH° = −92,2 kJ, ΔS° = −198,7 J/K (sıcaklıktan bağımsız varsayınız).`, bolumler: [
        { h: 'a', p: 10, m: `298 K'de ΔG° ve K'yi bulunuz. (e^{13,3} = 6,0 * 10^5)`, c: `ΔG° = −92,2 + 298 × 0,1987 = −33,0 kJ. ln K = [[33 000|8,314 × 298]] = 13,3 → K ≈ 6 * 10^5.`, o: `ΔG° 5, K 5.` },
        { h: 'b', p: 8, m: `700 K'de K'yi bulunuz. (e^{−8,06} = 3,2 * 10^{-4})`, c: `ΔG° = −92,2 + 700 × 0,1987 = +46,9 kJ → ln K = −[[46 900|8,314 × 700]] = −8,06 → K ≈ 3,2 * 10^{-4}.`, o: `ΔG° 4, K 4.` },
        { h: 'c', p: 7, m: `Haber yönteminde neden yaklaşık 450 °C ve yüksek basınç kullanılır?`, c: `Düşük sıcaklık verimi artırır ama hız çok düşer; katalizörle orta sıcaklık uzlaşmasıdır. Yüksek basınç, mol sayısının azaldığı ürün yönünü destekler.`, o: `Sıcaklık 4, basınç 3.` } ] },
      { b: 'Çözelti fizikokimyası', m: `Benzen için K_k = 2,53 K·kg/mol, K_d = 5,12 K·kg/mol.`, bolumler: [
        { h: 'a', p: 9, m: `2,00 g uçucu olmayan bir madde 50,0 g benzende çözülünce kaynama noktası 0,512 K yükseliyor. Molar kütleyi bulunuz.`, c: `m = [[0,512|2,53]] = 0,202 mol/kg → n = 0,0101 mol → M = 198 g/mol.`, o: `Molalite 4, M 5.` },
        { h: 'b', p: 8, m: `Aynı çözeltinin donma noktası düşmesini hesaplayınız.`, c: `ΔT_d = 5,12 × 0,202 = 1,04 K.`, o: `Sonuç 8.` },
        { h: 'c', p: 8, m: `Benzen (P° = 95 torr) ve toluenden (P° = 28 torr) oluşan ideal karışımda X_{benzen} = 0,40. Toplam buhar basıncını ve buhardaki benzen kesrini bulunuz.`, c: `P = 0,40 × 95 + 0,60 × 28 = 38 + 16,8 = 54,8 torr; y = [[38|54,8]] = 0,69.`, o: `Toplam 4, kesir 4.` } ] }
    ]),
    s('fizikokimya2', 'Fizikokimya II · final provası', [
      { b: 'İkinci derece kinetik', m: `2{NO2} -> 2NO + {O2} tepkimesi {NO2}'ye göre ikinci derecedendir; 573 K'de k = 0,54 M^{-1}s^{-1}, [{NO2}]_0 = 0,0100 M.`, bolumler: [
        { h: 'a', p: 8, m: `İlk yarılanma süresini bulunuz.`, c: `t_{1/2} = [[1|k[A]_0]] = [[1|0,54 × 0,0100]] = 185 s.`, o: `Bağıntı 4, sonuç 4.` },
        { h: 'b', p: 8, m: `[{NO2}]'nin 0,00200 M'ye inmesi için gereken süreyi bulunuz.`, c: `[[1|0,00200]] − [[1|0,0100]] = 400 = 0,54t → t = 741 s.`, o: `İntegre denklem 4, sonuç 4.` },
        { h: 'c', p: 9, m: `600 K'de k = 1,70 M^{-1}s^{-1} ise aktivasyon enerjisini bulunuz. (ln 3,15 = 1,147)`, c: `E_a = [[R ln(k_2/k_1)|1/T_1 − 1/T_2]] = [[8,314 × 1,147|7,85 * 10^{-5}]] = 1,21 * 10^5 J/mol ≈ 121 kJ/mol.`, o: `Bağıntı 5, sonuç 4.` } ] },
      { b: 'Elektrokimya ve termodinamik', m: `E°(AgCl/Ag) = 0,222 V; E°({Ag^+}/Ag) = 0,800 V.`, bolumler: [
        { h: 'a', p: 10, m: `Bu verilerden AgCl'nin çözünürlük çarpımını hesaplayınız.`, c: `AgCl(k) -> {Ag^+} + {Cl^-} = (AgCl + e^- → Ag + Cl^-) − (Ag^+ + e^- → Ag): E° = 0,222 − 0,800 = −0,578 V. log K = [[−0,578|0,0592]] = −9,76 → K_{çç} = 1,7 * 10^{-10}.`, o: `Yarı tepkimelerin birleştirilmesi 5, Kçç 5.` },
        { h: 'b', p: 7, m: `Ag | AgCl | {Cl^-} (0,010 M) elektrodunun 25 °C'deki potansiyelini bulunuz.`, c: `E = 0,222 − 0,0592 log 0,010 = 0,222 + 0,118 = 0,340 V.`, o: `Nernst 4, sonuç 3.` },
        { h: 'c', p: 8, m: `Bir hücre için n = 2 ve [[dE°|dT]] = −6,0 * 10^{-4} V/K ise ΔS°'yi bulunuz.`, c: `ΔS° = nF[[dE°|dT]] = 2 × 96 485 × (−6,0 * 10^{-4}) = −116 J/K.`, o: `Bağıntı 4, sonuç 4.` } ] },
      { b: 'Kuantum mekaniği', m: `h = 6,626 * 10^{-34} J·s; m_e = 9,109 * 10^{-31} kg.`, bolumler: [
        { h: 'a', p: 8, m: `1,00 nm uzunluğundaki bir boyutlu kutuda elektronun n = 1 → 2 geçiş dalga boyunu bulunuz.`, c: `E_1 = [[h^2|8mL^2]] = 6,02 * 10^{-20} J; ΔE = 3E_1 = 1,81 * 10^{-19} J; λ = [[hc|ΔE]] = 1,10 * 10^{-6} m.`, o: `E_1 3, ΔE 2, λ 3.` },
        { h: 'b', p: 8, m: `Hidrojenin 3d ve 4p orbitallerindeki radyal ve açısal düğüm sayılarını yazınız.`, c: `3d: açısal 2, radyal 3 − 2 − 1 = 0. 4p: açısal 1, radyal 4 − 1 − 1 = 2.`, o: `Her orbital 4.` },
        { h: 'c', p: 9, m: `Konumu Δx = 1,0 * 10^{-10} m içinde belirli bir elektronun hız belirsizliğinin alt sınırını bulunuz.`, c: `Δv ≥ [[h|4πmΔx]] = [[6,626 * 10^{-34}|4π × 9,109 * 10^{-31} × 1,0 * 10^{-10}]] = 5,8 * 10^5 m/s.`, o: `Bağıntı 5, sonuç 4.` } ] },
      { b: 'Titreşim spektroskopisi', m: `^1H^{35}Cl'nin temel titreşimi 2886 cm^{-1}'dedir. (Atom kütleleri: H 1,008; D 2,014; ^{35}Cl 34,97 u; 1 u = 1,6605 * 10^{-27} kg; c = 2,998 * 10^{10} cm/s)`, bolumler: [
        { h: 'a', p: 10, m: `Bağın kuvvet sabitini bulunuz.`, c: `μ = [[1,008 × 34,97|35,98]] = 0,980 u = 1,627 * 10^{-27} kg. k = μ(2πcν̃)^2 = 1,627 * 10^{-27} × (5,44 * 10^{14})^2 = 481 N/m.`, o: `μ 4, k 6.` },
        { h: 'b', p: 8, m: `^2H^{35}Cl'nin (DCl) temel titreşim dalga sayısını tahmin ediniz.`, c: `μ_D = [[2,014 × 34,97|36,98]] = 1,904 u. ν̃_D = 2886 × √[[0,980|1,904]] = 2886 × 0,717 = 2070 cm^{-1}.`, o: `μ_D 4, sonuç 4.` },
        { h: 'c', p: 7, m: `{CO2}'nin simetrik gerilme titreşimi neden IR'de görülmez, Raman'da görülür?`, c: `Simetrik gerilmede dipol momenti sıfır kalır (IR etkin değil), polarlanabilirlik değişir (Raman etkin). Simetri merkezi olan moleküllerde karşılıklı dışlama geçerlidir.`, o: `IR 3, Raman 4.` } ] }
    ]),
    s('biyokimya', 'Biyokimya · final provası', [
      { b: 'Amino asitler', m: `Glisinin pK_a değerleri 2,34 ve 9,60.`, bolumler: [
        { h: 'a', p: 8, m: `Glisinin izoelektrik noktasını bulunuz.`, c: `pI = [[2,34 + 9,60|2]] = 5,97.`, o: `Bağıntı 4, sonuç 4.` },
        { h: 'b', p: 8, m: `pH 9,60'ta glisinin hangi türleri, hangi oranda bulunur?`, c: `pH = pK_{a2}: {H3N^+}–{CH2}–{COO^-} (zwitter iyon) ile {H2N}–{CH2}–{COO^-} (anyon) eşit miktarda (1 : 1).`, o: `Türler 4, oran 4.` },
        { h: 'c', p: 9, m: `Lys–Ala–Glu tripeptidinin pH 7'deki yaklaşık net yükünü bulunuz.`, c: `N-ucu +1, Lys yan zinciri +1, Glu yan zinciri −1, C-ucu −1: net yük ≈ 0.`, o: `Her yüklü grup 2, toplam 1.` } ] },
      { b: 'Enzim kinetiği', m: `Bir enzim için K_m = 2,0 mM, V_{maks} = 50 µM/dk. K_i = 0,50 mM olan yarışmalı bir inhibitör kullanılıyor.`, bolumler: [
        { h: 'a', p: 6, m: `[S] = 2,0 mM iken inhibitörsüz hız?`, c: `[S] = K_m: v = 25 µM/dk.`, o: `Sonuç 6.` },
        { h: 'b', p: 9, m: `[I] = 1,0 mM iken görünür K_m nedir?`, c: `K_m' = 2,0(1 + [[1,0|0,50]]) = 6,0 mM; V_{maks} değişmez.`, o: `Bağıntı 5, sonuç 4.` },
        { h: 'c', p: 10, m: `[S] = 2,0 mM ve [I] = 1,0 mM iken hızı bulunuz; inhibisyonu yenmek için ne yapılabilir?`, c: `v = [[50 × 2,0|6,0 + 2,0]] = 12,5 µM/dk. Substrat derişimi artırılırsa hız V_{maks}'a yaklaşır (yarışmalı inhibisyon yenilir).`, o: `Hız 6, yorum 4.` } ] },
      { b: 'Biyoenerjetik', m: `Glikozun tam yükseltgenmesi için ΔG°' = −2870 kJ/mol; ATP hidrolizi ΔG°' = −30,5 kJ/mol.`, bolumler: [
        { h: 'a', p: 9, m: `Glikoz başına 32 ATP üretiliyorsa enerji korunum verimi standart koşullarda yüzde kaçtır?`, c: `[[32 × 30,5|2870]] × 100 = %34.`, o: `Bağıntı 5, sonuç 4.` },
        { h: 'b', p: 8, m: `NADH'nin oksijenle yükseltgenmesinin ΔG°''sini bulunuz. (NAD^+/NADH −0,32 V; {O2}/{H2O} +0,82 V)`, c: `ΔG°' = −2 × 96 485 × 1,14 = −220 kJ/mol.`, o: `ΔE 4, ΔG 4.` },
        { h: 'c', p: 8, m: `Glikolizin net denklemini yazınız.`, c: `Glikoz + 2 NAD^+ + 2 ADP + 2 {P_i} → 2 piruvat + 2 NADH + 2 {H^+} + 2 ATP + 2 {H2O}.`, o: `Ürünler 5, denklik 3.` } ] },
      { b: 'Nükleik asitler ve karbonhidratlar', m: `Çeşitli biyomoleküller.`, bolumler: [
        { h: 'a', p: 9, m: `Çift zincirli bir DNA'da %30 guanin var. Diğer bazların yüzdelerini ve 1000 baz çiftlik bir bölgedeki hidrojen bağı sayısını bulunuz.`, c: `G = C = %30, A = T = %20. 2000 bazın %60'ı G + C → 600 G–C çifti; 400 A–T çifti. H bağı = 3(600) + 2(400) = 2600.`, o: `Yüzdeler 4, H bağı 5.` },
        { h: 'b', p: 8, m: `Maltoz ile sakkarozu glikozit bağları ve indirgenlik bakımından karşılaştırınız.`, c: `Maltoz: glikoz–glikoz α(1→4), serbest hemiasetal var, indirgen. Sakkaroz: glikoz–fruktoz α1→β2, iki anomerik karbon bağlı, indirgen değil.`, o: `Bağlar 4, indirgenlik 4.` },
        { h: 'c', p: 8, m: `A_{260} = 0,80 olan saf dsDNA çözeltisinin derişimini bulunuz; ısıtılınca A_{260} neden artar?`, c: `50 × 0,80 = 40 µg/mL. Isıtma çift sarmalı açar; istiflenme kalkınca bazların soğurması artar (hiperkromik etki).`, o: `Derişim 4, açıklama 4.` } ] }
    ])
  ]);
})();
