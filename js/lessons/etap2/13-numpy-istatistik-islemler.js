export default {
  id: "13-numpy-istatistik-islemler",
  stage: 2,
  shortTitle: "NumPy İstatistik & Eksenler (axis)",
  title: "NumPy ile İstatistik, Vektörel Hesap ve Eksenler (axis)",
  duration: "22 dk",
  summary:
    "Gerçek veri analizinin kalbine gir: ortalama, medyan, standart sapma hesapla; 2B tablolarda axis=0 (sütun) ve axis=1 (satır) mantığını kavra ve rastgele veri simülasyonu yap.",
  goals: [
    "np.mean(), np.median(), np.std(), np.sum(), np.min(), np.max(), np.argmax() kullanmak",
    "2 boyutlu tablolarda axis=0 (sütun bazlı) ve axis=1 (satır bazlı) farkını net biçimde anlamak",
    "İki NumPy dizisi arasında döngüsüz vektörel hesaplamalar yapmak",
    "np.random ile tekrar üretilebilir (seed) rastgele veri setleri oluşturmak",
  ],
  blocks: [
    {
      type: "section",
      title: "1. Temel İstatistik Fonksiyonları",
      html: `
        <p>NumPy ile bir veri setinin özetini çıkarmak sadece tek bir fonksiyon çağrısıdır:</p>
        <ul>
          <li><code>np.mean(x)</code> → Ortalama</li>
          <li><code>np.median(x)</code> → Ortanca (aykırı değerlerden etkilenmez!)</li>
          <li><code>np.std(x)</code> → Standart sapma (verilerin ortalamadan ne kadar yayıldığını gösterir)</li>
          <li><code>np.argmin(x)</code> / <code>np.argmax(x)</code> → En küçük / en büyük değerin <strong>indeksini</strong> verir</li>
        </ul>
      `,
    },
    {
      type: "playground",
      title: "Dene ve Gör: Maaş Verisinde Ortalama vs. Medyan",
      description:
        "Listede çok yüksek tek bir aykırı değer (95.000) olduğunda <code>mean</code> ve <code>median</code> arasındaki farka dikkat et!",
      code: `import numpy as np

maaslar = np.array([25000, 27000, 26000, 28000, 29000, 95000])

print("Ortalama (mean)  :", round(np.mean(maaslar), 1))
print("Ortanca (median) :", np.median(maaslar))
print("Standart sapma   :", round(np.std(maaslar), 1))
print("En yüksek maaş   :", np.max(maaslar), "(İndeks:", np.argmax(maaslar), ")")`,
    },
    {
      type: "section",
      title: "2. En Önemli Kavram: axis=0 ve axis=1",
      html: `
        <p>2 boyutlu bir tabloda (örneğin satırlar <em>öğrenciler</em>, sütunlar <em>sınavlar</em> olsun) ortalamayı tüm tablo için değil, <strong>sütun sütun</strong> veya <strong>satır satır</strong> almak isteyebilirsin:</p>
        <ul>
          <li><code>axis=0</code> → <strong>Dikey (sütun bazlı)</strong> hesaplar (her sınavın sınıf ortalaması).</li>
          <li><code>axis=1</code> → <strong>Yatay (satır bazlı)</strong> hesaplar (her öğrencinin kendi ortalaması).</li>
        </ul>
      `,
    },
    {
      type: "callout",
      variant: "tip",
      title: "Akılda Tutma Kısayolu",
      html: `<p><code>axis=0</code> aşağı doğru (satırları ezerek) sütun özetini verir. <code>axis=1</code> sağa doğru (sütunları ezerek) satır özetini verir.</p>`,
    },
    {
      type: "playground",
      title: "Dene ve Gör: axis=0 vs. axis=1",
      code: `import numpy as np

# 3 öğrenci (satır) x 2 sınav (sütun: Vize, Final)
sinavlar = np.array([
    [70, 80],  # 1. Öğrenci
    [90, 95],  # 2. Öğrenci
    [50, 65],  # 3. Öğrenci
])

print("Genel ortalama:", np.mean(sinavlar))
print("Sınav ortalamaları (axis=0 -> Vize, Final):", np.mean(sinavlar, axis=0))
print("Öğrenci ortalamaları (axis=1):", np.mean(sinavlar, axis=1))`,
    },
    {
      type: "section",
      title: "3. Rastgele Veri Üretme (Simülasyon)",
      html: `
        <p>Veri biliminde test verisi üretmek veya deney yapmak için <code>np.random</code> kullanılır. <code>np.random.default_rng(42)</code> gibi sabit bir tohum (<code>seed</code>) verirsen kodu her çalıştırdığında aynı rastgele sayıları elde edersin — bu da deneylerin tekrarlanabilir olmasını sağlar!</p>
      `,
    },
    {
      type: "playground",
      title: "Dene ve Gör: Tekrarlanabilir Rastgele Veri (Simülasyon)",
      code: `import numpy as np

rng = np.random.default_rng(42)

# 1000 kişinin boyunu ortalama 172 cm, std 8 cm olacak şekilde üret
boylar = rng.normal(loc=172, scale=8, size=1000)

print("İlk 5 kişi:", np.round(boylar[:5], 1))
print("Simülasyon ortalaması:", round(np.mean(boylar), 2))
print("180 cm üzeri kişi sayısı:", np.sum(boylar > 180))`,
    },
    {
      type: "exercise",
      title: "Mağaza Satış Tablosunu axis ile Analiz Et",
      prompt: `
        <p>Aşağıdaki <code>satis_tablosu</code>nda satırlar <strong>3 mağazayı</strong>, sütunlar ise <strong>4 haftayı</strong> temsil ediyor:</p>
        <ol>
          <li><code>magaza_toplam</code> değişkenine: her mağazanın 4 haftalık toplam satışını (<code>axis=1</code> ile <code>np.sum</code>) ata.</li>
          <li><code>hafta_ortalama</code> değişkenine: her haftanın mağazalar arası ortalama satışını (<code>axis=0</code> ile <code>np.mean</code>) ata.</li>
          <li><code>en_iyi_magaza_indeks</code> değişkenine: toplam satışı en yüksek olan mağazanın indeksini (<code>np.argmax(magaza_toplam)</code>) ata.</li>
        </ol>
      `,
      starterCode: `import numpy as np

satis_tablosu = np.array([
    [100, 120, 130, 150],  # Mağaza 0
    [200, 180, 220, 240],  # Mağaza 1
    [90,  110, 100, 100],  # Mağaza 2
])

magaza_toplam = 
hafta_ortalama = 
en_iyi_magaza_indeks = 

print("Mağaza toplamları:", magaza_toplam)
print("Haftalık ortalamalar:", hafta_ortalama)
print("En iyi mağaza indeksi:", en_iyi_magaza_indeks)`,
      hint: `<code>np.sum(satis_tablosu, axis=1)</code>, <code>np.mean(satis_tablosu, axis=0)</code> ve <code>np.argmax(magaza_toplam)</code> kullanabilirsin.`,
      solution: `import numpy as np

satis_tablosu = np.array([
    [100, 120, 130, 150],  # Mağaza 0
    [200, 180, 220, 240],  # Mağaza 1
    [90,  110, 100, 100],  # Mağaza 2
])

magaza_toplam = np.sum(satis_tablosu, axis=1)
hafta_ortalama = np.mean(satis_tablosu, axis=0)
en_iyi_magaza_indeks = np.argmax(magaza_toplam)

print("Mağaza toplamları:", magaza_toplam)
print("Haftalık ortalamalar:", hafta_ortalama)
print("En iyi mağaza indeksi:", en_iyi_magaza_indeks)`,
      testCode: `
import numpy as np
assert np.array_equal(_ns.get("magaza_toplam"), np.array([500, 840, 400])), "magaza_toplam [500, 840, 400] olmalı (axis=1)."
assert np.allclose(_ns.get("hafta_ortalama"), np.array([130.0, 136.6666667, 150.0, 163.3333333])), "hafta_ortalama sütun bazlı (axis=0) ortalama olmalı."
assert int(_ns.get("en_iyi_magaza_indeks", -1)) == 1, "en_iyi_magaza_indeks 1 olmalı (Mağaza 1: 840)."
`,
    },
  ],
  quiz: [
    {
      question: "2 boyutlu bir tabloda her sütunun ortalamasını almak için hangi parametre kullanılır?",
      options: ["axis=0", "axis=1", "axis=2"],
      answer: 0,
      explanation: "axis=0 sütunlar boyunca (dikey) özet çıkarır; axis=1 ise satırlar boyunca (yatay) özet çıkarır.",
    },
    {
      question: "np.argmax(dizi) fonksiyonu ne döndürür?",
      options: [
        "Dizideki en büyük değeri",
        "Dizideki en büyük değerin bulunduğu indeksi",
        "Dizinin uzunluğunu",
      ],
      answer: 1,
      explanation: "np.max() en büyük değeri verirken, np.argmax() o en büyük değerin hangi indekste olduğunu döndürür.",
    },
  ],
  jupyterHomework: {
    notebookName: "13_numpy_istatistik_ve_eksenler.ipynb",
    intro:
      "NumPy serisini kendi Jupyter defterinde gerçekçi bir mini simülasyonla tamamla:",
    tasks: [
      "<code>13_numpy_istatistik_ve_eksenler.ipynb</code> defterini oluştur ve Markdown başlığını yaz.",
      "<code>rng = np.random.default_rng(42)</code> kullanarak 30 günlük ve 4 farklı ürünün satışlarını temsil eden <code>(30, 4)</code> boyutlu rastgele tam sayı matrisi (<code>rng.integers(50, 300, size=(30, 4))</code>) üret.",
      "Her ürünün 30 günlük toplam ve ortalama satışını (<code>axis=0</code>) ve en yüksek toplam satış yapılan günü (<code>axis=1</code> + <code>np.argmax</code>) bul.",
      "Hız farkını kendi gözünle gör! Jupyter'da bir hücreye <code>%timeit sum(range(100000))</code>, diğerine <code>%timeit np.sum(np.arange(100000))</code> yazıp çalıştır ve farkı Markdown hücresine not alıp defteri kaydet.",
    ],
  },
};
