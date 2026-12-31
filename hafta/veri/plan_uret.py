#!/usr/bin/env python3
"""kimyamed · Haftalık Dersler: plan.js üretici (MEB 2026-2027 çerçeve yıllık planına göre).

Kaynak: MEB TYMM "Kimya Dersi Taslak Yıllık Planlar" (Anadolu ve fen lisesi planları kimyada aynı).
Haftanın öğrenme çıktıları, süreç bileşenleri ve ders saatleri resmî plandan okunur;
kısa başlık ve kimyamed içerik eşleşmesi (modül + bölüm) aşağıdaki tablolarda tutulur.
Kullanım (depo kökünde): python3 hafta/veri/plan_uret.py hafta/veri/meb-cerceve-plan-2026-2027.json .
"""
import json, re, sys, pathlib

RESMI = json.load(open(sys.argv[1], encoding='utf-8'))['ANADOLU']
DEPO = pathlib.Path(sys.argv[2])

M9 = {1: '9-modul-1-kimya-hayattir', 2: '9-modul-2-atom-teorileri', 3: '9-modul-3-orbitaller', 4: '9-modul-4-periyodik-tablo', 5: '9-modul-5-guclu-etkilesimler',
      6: '9-modul-6-molekul-polarligi', 7: '9-modul-7-molekuller-arasi-etkilesimler', 8: '9-modul-8-katilarin-ozellikleri',
      9: '9-modul-9-nanoparcaciklar'}
M10 = {1: '10-modul-1-tepkime-turleri', 2: '10-modul-2-mol', 3: '10-modul-3-stokiyometri', 4: '10-modul-4-gazlar',
       5: '10-modul-5-cozeltiler', 6: '10-modul-6-yesil-kimya'}
M11 = {1: 'modul-1-enerji', 2: 'modul-2-hiz', 3: 'modul-3-denge', 4: 'modul-4-asit-baz', 5: 'modul-5-cozunurluk',
       6: 'modul-6-surdurulebilirlik'}

def K(tablo, m, *b): return [tablo[m], list(b)]

# hafta: (kısa başlık, [kaynaklar], simülasyon, etkinlik)
E9 = {
 1: ('Kimya hayattır', [K(M9, 1, 1, 2, 3)]),
 2: ('Kimyasal maddelerin kullanımı ve güvenlik', [K(M9, 1, 4, 5, 6)], 'lab'),
 3: ('Atom teorileri: Dalton, Thomson ve Rutherford', [K(M9, 2, 1, 2, 3)]),
 4: ('Bohr, modern atom teorisi ve atomun yapısı', [K(M9, 2, 4, 5)]),
 5: ('Atom orbitalleri', [K(M9, 3, 1)]),
 6: ('Orbitallerin bağıl enerjileri', [K(M9, 3, 2)]),
 7: ('Elektron dizilimi', [K(M9, 3, 3, 4, 5)]),
 8: ('Periyodik tabloda yer bulma', [K(M9, 4, 1, 2, 3, 4)]),
 9: ('İyon oluşumu', [K(M9, 4, 5)]),
 10: ('Atom ve iyon yarıçapı', [K(M9, 4, 6)]),
 11: ('İyonlaşma enerjisi ve elektronegatiflik', [K(M9, 4, 7)]),
 12: ('Metalik bağ', [K(M9, 5, 1)]),
 13: ('İyonik bağ', [K(M9, 5, 2)]),
 14: ('İyonik bileşikler ve formüller', [K(M9, 5, 3)]),
 15: ('Kovalent bağ', [K(M9, 5, 4)]),
 16: ('Apolar ve polar kovalent bağ', [K(M9, 5, 5)]),
 17: ('Lewis nokta yapısı', [K(M9, 5, 6)]),
 19: ('Molekül polarlığı', [K(M9, 6, 1)]),
 20: ('Bileşiklerin adlandırılması', [K(M9, 6, 2, 3)]),
 21: ('Moleküller arası etkileşimler: dipol-dipol ve iyon-dipol', [K(M9, 7, 1, 2)]),
 22: ('London kuvvetleri ve hidrojen bağı', [K(M9, 7, 3, 4)]),
 23: ('Katılar ve özellikleri', [K(M9, 8, 1, 2, 3)]),
 24: ('Sıvılar: kaynama sıcaklığı ve buhar basıncı', []),
 25: ('Sıvılar: buhar basıncı ve kaynama', []),
 26: ('Sıvılar: viskozite', []),
 27: ('Sıvılar: viskoziteyi etkileyen etmenler', []),
 28: ('Sıvılar: yüzey gerilimi', []),
 29: ('Sıvılar: adezyon, kohezyon ve kılcallık', []),
 30: ('Sıvıların özellikleri ve etkileşimler', []),
 31: ('Sıvılar: günlük hayattaki örnekler', []),
 32: ('Nanoteknoloji ve metal nanoparçacıklar', [K(M9, 9, 1)]),
 33: ('Metal nanoparçacıkların sentezi', [K(M9, 9, 2)]),
 34: ('Yeşil kimya ve atık önleme ilkesi', [K(M9, 9, 3)]),
 35: ('Metaller, alaşımlar ve çevresel etkiler', [K(M9, 9, 4)]),
}
E10 = {
 1: ('Kimyasal değişimin göstergeleri', [K(M10, 1, 1)]),
 2: ('Kimyasal tepkimelerin oluşumu', [K(M10, 1, 2, 3)]),
 3: ('Tepkime türleri: çökelme ve asit-baz', [K(M10, 1, 4, 5)]),
 4: ('Tepkime türleri: redoks, sentez, analiz ve yanma', [K(M10, 1, 6, 7)]),
 5: ('Mol kavramı ve Avogadro sayısı', [K(M10, 2, 1, 2)]),
 6: ('Mol–kütle ilişkisi', [K(M10, 2, 3, 4)]),
 7: ('Bağıl atom kütlesi ve yüzde bileşim', [K(M10, 2, 6, 7)]),
 8: ('Denklem denkleştirme', [K(M10, 3, 1, 2)]),
 9: ('Stokiyometrik hesaplamalar', [K(M10, 3, 3, 4)]),
 10: ('Verim, saflık ve ardışık tepkimeler', [K(M10, 3, 5, 6, 7)]),
 11: ('Gazların özellikleri', [K(M10, 4, 1)], 'gaz-pistonu'),
 12: ('Kinetik moleküler teori', [K(M10, 4, 6)], 'gaz-pistonu'),
 13: ('Gaz yasaları: Boyle ve Charles', [K(M10, 4, 2, 3)], 'gaz-pistonu'),
 14: ('Gaz yasaları: Gay-Lussac ve Avogadro', [K(M10, 4, 4, 5)], 'gaz-pistonu'),
 15: ('İdeal gaz yasası', [K(M10, 4, 7, 8, 9)], 'gaz-pistonu'),
 16: ('Graham difüzyon ve efüzyon yasası', [K(M10, 4, 10)], 'difuzyon', 'difuzyon-tahmin'),
 17: ('Çözünme süreci', [K(M10, 5, 1)]),
 19: ('Maddelerin birbiri içinde çözünebilirliği', [K(M10, 5, 2)]),
 20: ('Çözünme olayının sınıflandırılması', [K(M10, 5, 3)]),
 21: ('Çözünme olaylarında enerji ve sınıflandırma', [K(M10, 5, 3)]),
 22: ('Çözünürlük', [K(M10, 5, 4)]),
 23: ('Çözünürlüğe etki eden faktörler', [K(M10, 5, 5)]),
 24: ('Çözünme hızı ve çözünürlük', [K(M10, 5, 6)]),
 25: ('Çözeltilerin sınıflandırılması', [K(M10, 5, 7)]),
 26: ('Çözünürlük hesaplamaları', [K(M10, 5, 8)]),
 27: ('Molarite', [K(M10, 5, 9)]),
 28: ('Seyreltme, deriştirme ve ppm', [K(M10, 5, 10)]),
 29: ('Koligatif özellikler', [K(M10, 5, 11)]),
 30: ('Koligatif özellikler: karma sorular', [K(M10, 5, 11, 12)]),
 31: ('Yeşil kimya', [K(M10, 6, 1)]),
 32: ('Makro ve mikro ölçekli deneyler', [K(M10, 6, 2)]),
 33: ('Su ayak izi ve karbon ayak izi', [K(M10, 6, 3)]),
 34: ('Atmosfer, hava kirliliği ve ozon', [K(M10, 6, 4, 5)]),
 35: ('Asit yağmurları, sera etkisi ve çözümler', [K(M10, 6, 6, 7, 8)]),
}
E11 = {
 1: ('Tepkimelerde enerji değişimi', [K(M11, 1, 1)]),
 2: ('Ekzotermik ve endotermik tepkimeler', [K(M11, 1, 2)]),
 3: ('Maddelerin enerji kaynağı olma potansiyeli', [K(M11, 1, 3)]),
 4: ('Bağ enerjileriyle tepkime entalpisi', [K(M11, 1, 4)]),
 5: ('Standart oluşum entalpisi', [K(M11, 1, 5)]),
 6: ('Standart tepkime entalpisinin hesaplanması', [K(M11, 1, 6, 7, 8, 9)]),
 7: ('Tepkimelerin gerçekleşme şartları', [K(M11, 2, 1, 2, 3)]),
 8: ('Ortalama tepkime hızı', [K(M11, 2, 4)]),
 9: ('Derişim–zaman grafikleri', [K(M11, 2, 5)]),
 10: ('Tepkime hızına etki eden faktörler', [K(M11, 2, 6)]),
 11: ('Sıcaklık ve katalizörün hıza etkisi', [K(M11, 2, 7)]),
 12: ('Hız denklemi', [K(M11, 2, 8, 9, 10)]),
 13: ('Tersinir tepkimeler', [K(M11, 3, 1)]),
 14: ('Fiziksel ve kimyasal değişimlerde denge', [K(M11, 3, 2)]),
 15: ('Denge sabiti ifadesinin yazılması', [K(M11, 3, 3)]),
 16: ('Denge sabitiyle hesaplar ve tepkime oranı', [K(M11, 3, 4, 6)]),
 17: ('Dengeyi etkileyen faktörler: derişim ve hacim', [K(M11, 3, 7)]),
 18: ('Dengeyi etkileyen faktörler: sıcaklık ve katalizör', [K(M11, 3, 8)]),
 19: ('Denge grafikleri', [K(M11, 3, 9)]),
 20: ('Suyun otoiyonizasyonu, pH ve pOH', [K(M11, 4, 1, 2)]),
 21: ('Asit-baz teorileri ve oksitler', [K(M11, 4, 3, 4, 5)]),
 22: ('Asitlerin ve bazların kuvveti', [K(M11, 4, 6)]),
 23: ('pH hesapları', [K(M11, 4, 7)]),
 24: ('pH hesapları ve nötralleşmeye giriş', [K(M11, 4, 7)]),
 25: ('Nötralleşme tepkimeleri', [K(M11, 4, 8)]),
 26: ('Titrasyon', [K(M11, 4, 9)]),
 27: ('Titrasyon eğrileri ve indikatörler', [K(M11, 4, 9)]),
 28: ('Asidik ve bazik ürünler · çözünürlük dengesi', [K(M11, 4, 10), K(M11, 5, 1)]),
 29: ('Molar çözünürlük ve Kçç', [K(M11, 5, 2, 3)]),
 30: ('Çözünürlüğe etki eden faktörler', [K(M11, 5, 4, 5, 6, 7, 8)]),
 31: ('Fermantasyonla yeşil hidrojen', [K(M11, 6, 1)]),
 32: ('Hidrojen gazı miktarı ve yeşil enerji', [K(M11, 6, 1)]),
 33: ('Nanoteknolojik ürünler', [K(M11, 6, 2)]),
 34: ('Nanoteknoloji ve mikroplastikler', [K(M11, 6, 2, 3)]),
 35: ('Mikroplastik ve nanoplastikler', [K(M11, 6, 3, 4, 5)]),
}

def temizle(s):
    return re.sub(r'\s+', ' ', s or '').strip()

def cikti_ayir(metin):
    """'9.1.1. Kimya biliminin ...' -> ('KİM.9.1.1', 'Kimya biliminin ...')"""
    m = re.search(r'(?:KİM\.)?(\d+\.\d+\.\d+)\.?\s*(.*)', temizle(metin))
    return ('KİM.' + m.group(1), m.group(2).strip()) if m else (None, '')

def surec_ayir(metin):
    parcalar = re.split(r'(?:^|\n)\s*(?=[a-zçğıöşü]\)\s)', metin or '')
    return [temizle(p) for p in parcalar if re.match(r'\s*[a-zçğıöşü]\)', p or '')]

CIKTI, PLAN = {}, {}
for sinif, tablo, saat in (('9', E9, 2), ('10', E10, 2), ('11', E11, 4)):
    haftalar = {}
    for h in RESMI[sinif]:
        no = h['no']
        if not h['satirlar']:
            continue
        konu_resmi, ciktilar, surecler, parcalar, toplam = [], [], [], [], 0
        for st in h['satirlar']:
            kod, ifade = cikti_ayir(st['cikti'])
            if not kod:
                continue
            CIKTI.setdefault(kod, ifade)
            if kod not in ciktilar: ciktilar.append(kod)
            s = int(st['saat']) if re.fullmatch(r'\d+', st['saat'] or '') else 0
            toplam += s
            parcalar.append({'kod': kod, 'saat': s})
            konu = re.sub(r'^[^:]{3,60}:\s*', '', temizle(st['konu'])) if ':' in (st['konu'] or '')[:70] else temizle(st['konu'])
            if konu and konu not in konu_resmi: konu_resmi.append(konu)
            maddeler = surec_ayir(st['surec'])
            if maddeler: surecler.append({'kod': kod, 'maddeler': maddeler})
        e = tablo.get(no)
        if not e:
            print('UYARI: eşleşme yok', sinif, no, konu_resmi); continue
        d = {'konu': e[0], 'icerik': ' · '.join(konu_resmi), 'cikti': ciktilar, 'saat': toplam or saat}
        if len(parcalar) > 1: d['parcalar'] = parcalar
        if surecler: d['surec'] = surecler
        if e[1]: d['kaynak'] = e[1]
        if len(e) > 2 and e[2]: d['sim'] = e[2]
        if len(e) > 3 and e[3]: d['etkinlik'] = e[3]
        if h.get('gun'): d['gun'] = temizle(h['gun'])
        if 'OKUL TEMELL' in (h.get('diger') or ''): d['otp'] = True
        haftalar[str(no)] = d
    PLAN[sinif] = {'ad': sinif + '. Sınıf', 'saat': saat, 'haftalar': haftalar}

SIM = {
 'gaz-pistonu': {'ad': 'Gaz pistonu: basınç, hacim, sıcaklık ve mol', 'yol': 'sim/gaz-pistonu.html'},
 'difuzyon': {'ad': 'Difüzyon tüpü: Graham yasası', 'yol': 'sim/difuzyon.html'},
 'lab': {'ad': 'Sanal laboratuvar', 'yol': '../lab/index.html'},
}
ETKINLIK = {'difuzyon-tahmin': {'ad': 'Halka nerede oluşur? Tahmin et, deneyle sına', 'yol': 'sim/difuzyon.html?gorev=tahmin'}}

veri = {'kaynak': 'MEB 2026-2027 Kimya Dersi Çerçeve Yıllık Planı (Anadolu ve fen liseleri)',
        'plan': PLAN, 'cikti': dict(sorted(CIKTI.items(), key=lambda x: [int(n) for n in x[0][4:].split('.')])),
        'sim': SIM, 'etkinlik': ETKINLIK}
cikis = DEPO / 'hafta' / 'veri' / 'plan.js'
cikis.write_text('/* kimyamed · Haftalık Dersler — plan verisi (otomatik üretildi: hafta/veri/plan_uret.py) */\n'
                 'window.HAFTA_VERI = ' + json.dumps(veri, ensure_ascii=False, separators=(',', ':')) + ';\n', encoding='utf-8')
print('yazıldı:', cikis, cikis.stat().st_size, 'bayt ·', len(CIKTI), 'öğrenme çıktısı')
for s in PLAN:
    hs = PLAN[s]['haftalar']
    bos = [n for n, d in hs.items() if 'kaynak' not in d]
    print(s, 'sınıf:', len(hs), 'hafta ·', 'içeriksiz:', bos)
