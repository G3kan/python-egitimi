export default {
  id: "11-numpy-giris",
  stage: 2,
  shortTitle: "NumPy: Neden? Niçin? İlk Diziler",
  title: "NumPy Nedir? Neden? Niçin? ve İlk Diziler (ndarray)",
  duration: "20 dk",
  summary:
    "Etap 2'ye hoş geldin! Veri biliminin temel taşı olan NumPy'ın neden var olduğunu, normal Python listelerinden farkını ve ilk NumPy dizilerini oluşturmayı öğren.",
  goals: [
    "NumPy'ın (Numerical Python) neden ve niçin veri biliminin temeli olduğunu kavramak",
    "Python listeleri ile NumPy dizileri (ndarray) arasındaki hız ve işlem farkını görmek",
    "import numpy as np standardıyla np.array(), np.zeros(), np.ones(), np.arange(), np.linspace() kullanmak",
    "Bir dizinin kimlik kartını (.shape, .ndim, .size, .dtype) okumak",
  ],
  blocks: [
    {
      type: "section",
      title: "1. NumPy Nedir? Neden ve Niçin Kullanırız?",
      html: `
        <p><strong>NumPy</strong> (<em>Numerical Python</em>), Python'da büyük sayısal verilerle çok hızlı hesaplama yapmak için geliştirilmiş temel kütüphanedir. Pandas, Scikit-learn, TensorFlow ve PyTorch gibi neredeyse tüm veri bilimi ve yapay zekâ kütüphaneleri arka planda <strong>NumPy</strong> üzerine kuruludur.</p>
        <p>Peki zaten Python'da <code>list</code> (liste) varken <strong>niçin</strong> NumPy'a ihtiyacımız var?</p>
        <ul>
          <li><strong>Vektörel işlem gücü (Döngüsüz matematik!):</strong> Normal bir Python listesinde <code>[10, 20, 30] * 2</code> yazarsan sayıları 2 ile çarpmaz, listeyi iki kez tekrarlar! NumPy'da ise <code>np.array([10, 20, 30]) * 2</code> doğrudan <code>[20, 40, 60]</code> verir — <code>for</code> döngüsü yazmana bile gerek kalmaz.</li>
          <li><strong>İnanılmaz hız (10x – 100x daha hızlı):</strong> NumPy dizileri arka planda C diliyle yazılmış, bellekte yan yana duran tek tip verilerden oluşur. Milyonlarca satır veriyi milisaniyeler içinde işler.</li>
          <li><strong>Çok boyutlu veri (Tablo ve Matris):</strong> Excel tabloları (2 boyutlu) veya dijital görüntüler (3 boyutlu piksel matrisleri) NumPy ile zahmetsizce temsil edilir.</li>
        </ul>
      `,
    },
    {
      type: "callout",
      variant: "datascience",
      title: "Veri Bilimi Standardı: import numpy as np",
      html: `<p>Tüm dünyada yazılı olmayan bir kural vardır: NumPy her zaman <code>import numpy as np</code> şeklinde içe aktarılır. Ayrıca <strong>Anaconda</strong> kurduysan NumPy bilgisayarında zaten hazır yüklüdür! Bu sitede de ilk <strong>Çalıştır</strong> tıklamanla tarayıcına otomatik yüklenir.</p>`,
    },
    {
      type: "playground",
      title: "Dene ve Gör: Python Listesi vs. NumPy Dizisi",
      description:
        "Aşağıdaki kodu çalıştır ve normal liste ile NumPy dizisinin <code>* 2</code> işlemine nasıl farklı tepki verdiğini canlı gör:",
      code: `import numpy as np

# Normal Python listesi
liste_fiyat = [100, 200, 300]
print("Python listesi * 2:", liste_fiyat * 2)

# NumPy dizisi (ndarray)
np_fiyat = np.array([100, 200, 300])
print("NumPy dizisi * 2  :", np_fiyat * 2)
print("KDV dahil (%20)   :", np_fiyat * 1.20)
print("Tipi              :", type(np_fiyat))`,
    },
    {
      type: "section",
      title: "2. Hızlı Dizi Oluşturma Fonksiyonları",
      html: `
        <p>Verileri elle tek tek yazmak yerine NumPy'ın hazır üreteçlerini sıkça kullanırız:</p>
        <ul>
          <li><code>np.array([1, 2, 3])</code> → Python listesinden NumPy dizisi üretir</li>
          <li><code>np.zeros(5)</code> / <code>np.ones((2, 3))</code> → Tamamı 0 veya 1 olan diziler üretir</li>
          <li><code>np.arange(0, 10, 2)</code> → Python'daki <code>range()</code> gibi düzenli aralıklı dizi üretir (<code>[0, 2, 4, 6, 8]</code>)</li>
          <li><code>np.linspace(0, 1, 5)</code> → İki sayı arasını eşit parçalara böler (grafik eksenleri için süper!)</li>
        </ul>
      `,
    },
    {
      type: "section",
      title: "3. Bir Dizinin Kimlik Kartı: shape, ndim, size, dtype",
      html: `
        <p>Eline büyük bir veri geldiğinde boyutunu ve tipini anında görmek için bu 4 özelliğe bakarsın:</p>
        <ul>
          <li><code>.shape</code> → Satır ve sütun boyutları (ör. <code>(2, 3)</code> = 2 satır, 3 sütun)</li>
          <li><code>.ndim</code> → Boyut sayısı (1B vektör mü, 2B tablo mu?)</li>
          <li><code>.size</code> → Toplam eleman sayısı</li>
          <li><code>.dtype</code> → Elemanların veri tipi (<code>int64</code>, <code>float64</code> vb.)</li>
        </ul>
      `,
    },
    {
      type: "playground",
      title: "Dene ve Gör: Dizi Üreteçleri ve Kimlik Kartı",
      code: `import numpy as np

# 2 satır, 3 sütunlu bir tablo (2B dizi / matris)
not_tablosu = np.array([
    [80, 90, 85],
    [70, 75, 95]
])

print("Tablo:\\n", not_tablosu)
print("Boyut (shape):", not_tablosu.shape)
print("Boyut sayısı (ndim):", not_tablosu.ndim)
print("Toplam eleman (size):", not_tablosu.size)
print("Veri tipi (dtype):", not_tablosu.dtype)

print("\\narange(0, 20, 5):", np.arange(0, 20, 5))
print("linspace(0, 100, 5):", np.linspace(0, 100, 5))`,
    },
    {
      type: "exercise",
      title: "İlk NumPy Dizilerini Oluştur ve Güncelle",
      prompt: `
        <p><code>import numpy as np</code> yaptıktan sonra:</p>
        <ol>
          <li><code>fiyatlar</code> adında <code>[50, 100, 150, 200]</code> değerlerini içeren bir NumPy dizisi oluştur.</li>
          <li><code>zamli_fiyatlar</code> değişkenine, döngü yazmadan <code>fiyatlar</code> dizisinin <strong>%10 zamlı</strong> halini (<code>fiyatlar * 1.1</code>) ata.</li>
          <li><code>gunler</code> adında <code>np.arange()</code> kullanarak <code>1</code>'den <code>7</code>'ye kadar (7 dahil: <code>[1, 2, 3, 4, 5, 6, 7]</code>) bir NumPy dizisi oluştur.</li>
        </ol>
      `,
      starterCode: `import numpy as np

fiyatlar = 
zamli_fiyatlar = 
gunler = 

print("Zamlı:", zamli_fiyatlar)
print("Günler:", gunler)`,
      hint: `<code>np.array([50, 100, 150, 200])</code>, <code>fiyatlar * 1.1</code> ve <code>np.arange(1, 8)</code> kullanabilirsin (bitiş değeri dahil olmadığı için 8 yazılır).`,
      solution: `import numpy as np

fiyatlar = np.array([50, 100, 150, 200])
zamli_fiyatlar = fiyatlar * 1.1
gunler = np.arange(1, 8)

print("Zamlı:", zamli_fiyatlar)
print("Günler:", gunler)`,
      testCode: `
import numpy as np
assert isinstance(_ns.get("fiyatlar"), np.ndarray), "fiyatlar bir NumPy dizisi (np.array) olmalı."
assert np.allclose(_ns["fiyatlar"], [50, 100, 150, 200]), "fiyatlar [50, 100, 150, 200] değerlerini içermeli."
assert isinstance(_ns.get("zamli_fiyatlar"), np.ndarray), "zamli_fiyatlar bir NumPy dizisi olmalı."
assert np.allclose(_ns["zamli_fiyatlar"], [55.0, 110.0, 165.0, 220.0]), "zamli_fiyatlar %10 zamlı olmalı: [55, 110, 165, 220]."
assert isinstance(_ns.get("gunler"), np.ndarray) and np.array_equal(_ns["gunler"], np.arange(1, 8)), "gunler 1'den 7'ye kadar [1, 2, 3, 4, 5, 6, 7] olmalı."
`,
    },
  ],
  quiz: [
    {
      question: "Python listesi yerine NumPy dizisi kullanmanın en büyük avantajı nedir?",
      options: [
        "Sadece metin saklayabilmesi",
        "Çok daha hızlı olması ve for döngüsü olmadan tüm elemanlara aynı anda matematiksel işlem uygulayabilmesi",
        "İnternetsiz çalışmaması",
      ],
      answer: 1,
      explanation:
        "NumPy dizileri bellekte verimli saklanır ve vektörel işlemlerle döngüsüz, çok hızlı sayısal hesaplama sağlar.",
    },
    {
      question: "3 satır ve 4 sütundan oluşan bir NumPy matrisinin .shape çıktısı nedir?",
      options: ["(4, 3)", "(3, 4)", "12"],
      answer: 1,
      explanation: "NumPy'da shape her zaman (satır_sayısı, sütun_sayısı) sırasıyla verilir: (3, 4).",
    },
  ],
  jupyterHomework: {
    notebookName: "11_numpy_giris.ipynb",
    intro:
      "Kendi Anaconda & Jupyter Notebook ortamında Etap 2'nin ilk defterini aç ve NumPy'ı canlı test et:",
    tasks: [
      "<code>11_numpy_giris.ipynb</code> defterini oluştur ve Markdown ile <code># Etap 2 — Bölüm 11: NumPy'a Giriş</code> başlığını ekle.",
      "<code>import numpy as np</code> satırını çalıştır ve <code>np.__version__</code> ile bilgisayarındaki NumPy sürümünü yazdır.",
      "<code>np.arange(0, 101, 10)</code>, <code>np.zeros((3, 4))</code> ve <code>np.linspace(0, 1, 5)</code> dizilerini oluşturup her birinin <code>.shape</code>, <code>.ndim</code> ve <code>.dtype</code> özelliklerini incele.",
      "Jupyter'da <code>np.linspace?</code> çalıştırarak yardım belgesini oku; <code>endpoint=False</code> parametresinin ne yaptığını deneyip defteri kaydet.",
    ],
  },
};
