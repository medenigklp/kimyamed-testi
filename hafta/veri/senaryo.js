/* kimyamed · Haftalık Dersler — MEB ortak yazılı konu-soru dağılım senaryoları
   Kaynak: MEB Ölçme, Değerlendirme ve Sınav Hizmetleri Genel Müdürlüğü (ÖDSGM), 2026-2027 eğitim-öğretim yılı
   1. dönem ortak yazılı sınav konu-soru dağılım tabloları (kimya, Anadolu liseleri).
   Her senaryo, "kod" dizisindeki öğrenme çıktılarından kaçar soru sorulacağını aynı sırayla verir.
   2. dönem tabloları yayımlandığında "2-1" ve "2-2" anahtarlarıyla eklenecek. */
window.HAFTA_SENARYO = {
  kaynak: 'MEB ÖDSGM · 2026-2027 1. dönem ortak yazılı konu-soru dağılım tabloları',
  kural: 'Sorular açık uçlu ya da açık uçlu ve kısa cevaplı olur; çoktan seçmeli, eşleştirme, doğru/yanlış gibi soru türleri kullanılmaz.',
  tablolar: {
    '9': {
      '1-1': {
        kod: ['KİM.9.1.1', 'KİM.9.1.2', 'KİM.9.1.3', 'KİM.9.1.4', 'KİM.9.1.5'],
        senaryo: [[0, 1, 2, 2, 1], [1, 0, 2, 2, 1], [1, 1, 2, 2, 0], [1, 1, 2, 1, 0], [1, 1, 2, 2, 1]]
      },
      '1-2': {
        kod: ['KİM.9.1.3', 'KİM.9.1.4', 'KİM.9.1.5', 'KİM.9.1.6', 'KİM.9.1.7', 'KİM.9.1.8', 'KİM.9.2.1', 'KİM.9.2.2', 'KİM.9.2.3'],
        senaryo: [[1, 0, 1, 1, 1, 2, 1, 0, 0], [0, 1, 0, 1, 1, 2, 1, 0, 0], [0, 0, 0, 1, 1, 2, 1, 1, 0], [0, 1, 1, 1, 1, 1, 1, 1, 0], [0, 0, 0, 1, 1, 2, 1, 1, 1],
                  [0, 0, 1, 1, 1, 2, 1, 1, 1], [0, 0, 1, 1, 1, 1, 1, 2, 1], [0, 0, 1, 1, 1, 2, 1, 2, 1], [0, 1, 0, 1, 1, 2, 1, 2, 1]]
      }
    },
    '10': {
      '1-1': {
        kod: ['KİM.10.1.1', 'KİM.10.1.2', 'KİM.10.1.3', 'KİM.10.1.4', 'KİM.10.1.5'],
        senaryo: [[0, 1, 2, 2, 1], [1, 0, 2, 1, 2], [1, 1, 2, 1, 2], [1, 1, 1, 2, 1], [1, 1, 2, 2, 2], [1, 1, 2, 2, 0]]
      },
      '1-2': {
        kod: ['KİM.10.1.3', 'KİM.10.1.4', 'KİM.10.1.5', 'KİM.10.1.6', 'KİM.10.1.7', 'KİM.10.1.8', 'KİM.10.1.9', 'KİM.10.1.10'],
        senaryo: [[0, 1, 0, 1, 2, 2, 0, 0], [1, 0, 0, 1, 2, 2, 1, 0], [0, 0, 0, 1, 2, 1, 2, 0], [0, 1, 0, 1, 1, 1, 1, 1],
                  [1, 0, 0, 1, 2, 1, 1, 1], [0, 0, 1, 1, 1, 2, 1, 1], [0, 0, 0, 1, 2, 2, 2, 1], [0, 0, 1, 1, 2, 2, 2, 1]]
      }
    },
    '11': {
      '1-1': {
        kod: ['KİM.11.1.1', 'KİM.11.1.2', 'KİM.11.1.3', 'KİM.11.1.4', 'KİM.11.1.5'],
        senaryo: [[1, 2, 1, 3, 0], [0, 2, 1, 2, 1], [1, 1, 1, 3, 1], [1, 2, 1, 1, 1], [1, 2, 1, 3, 0]]
      },
      '1-2': {
        kod: ['KİM.11.1.2', 'KİM.11.1.4', 'KİM.11.1.5', 'KİM.11.1.6', 'KİM.11.1.7', 'KİM.11.1.8', 'KİM.11.2.1', 'KİM.11.2.2', 'KİM.11.2.3'],
        senaryo: [[0, 1, 0, 1, 2, 1, 1, 0, 0], [0, 0, 0, 1, 2, 1, 1, 1, 0], [0, 0, 0, 1, 1, 1, 1, 1, 1], [0, 0, 0, 1, 2, 1, 1, 1, 1],
                  [0, 1, 0, 1, 1, 1, 1, 1, 1], [0, 1, 1, 1, 2, 1, 1, 0, 0], [1, 1, 1, 1, 2, 1, 1, 1, 0]]
      }
    }
  }
};
