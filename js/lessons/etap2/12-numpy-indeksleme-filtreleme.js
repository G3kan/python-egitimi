export default {
  id: "12-numpy-indeksleme-filtreleme",
  stage: 2,
  shortTitle: "NumPy İndeksleme & Filtreleme",
  title: "NumPy İndeksleme, 2B Matrisler ve Koşullu Filtreleme",
  duration: "20 dk",
  summary:
    "Tek boyutlu ve iki boyutlu (tablo benzeri) NumPy dizilerinden istediğin satır, sütun ve koşullara uyan verileri tek satırda nasıl seçeceğini öğren.",
  goals: [
    "2 boyutlu NumPy dizilerinde [satir, sutun] ile veri seçmek",
    "Belirli bir satırı veya sütunu dilimleme (slicing) ile almak",
    "Boolean maskeleme ile döngüsüz koşullu filtreleme yapmak (dizi[dizi > 50])",
    "reshape() ile bir dizinin satır/sütun yapısını değiştirmek",
  ],
  blocks: [
    {
      type: "section",
      title: "1. 2B Dizilerde (Tablolarda) Satır ve Sütun Seçimi",
      html: `
        <p>2 boyutlu bir NumPy dizisini Excel tablosu gibi düşün. Bir hücreye ulaşmak için <code>tablo[satir, sutun]</code> yazarız (indeksler yine 0'dan başlar!):</p>
        <ul>
          <li><code>tablo[0, 1]</code> → 0. satır, 1. sütundaki tek eleman</li>
          <li><code>tablo[0, :]</code> → 0. satırın tamamı (<code>:</code> "hepsi" demektir)</li>
          <li><code>tablo[:, 2]</code> → 2. sütunun tamamı</li>
        </ul>
      `,
    },
    {
      type: "playground",
      title: "Dene ve Gör: 2B Tablo İndeksleme ve reshape()",
      code: `import numpy as np

# 1'den 12'ye kadar sayıları 3 satır x 4 sütun tabloya dönüştür
tablo = np.arange(1, 13).reshape(3, 4)
print("Tablo:\\n", tablo)

print("\\n0. satır, 2. sütun:", tablo[0, 2])
print("1. satırın tamamı:", tablo[1, :])
print("Son sütunun tamamı:", tablo[:, -1])
print("İlk 2 satır, ilk 2 sütun:\\n", tablo[:2, :2])`,
    },
    {
      type: "section",
      title: "2. Veri Biliminin Süper Gücü: Koşullu Filtreleme (Boolean Mask)",
      html: `
        <p>Bir NumPy dizisine koşul sorduğunda (örneğin <code>notlar >= 50</code>), sana her eleman için <code>True</code> / <code>False</code> dönen bir <strong>maske</strong> üretir. Bu maskeyi köşeli parantezin içine verdiğinde sadece <code>True</code> olan veriler süzülür!</p>
        <p>Birden fazla koşul birleştirirken Python'daki <code>and</code> / <code>or</code> yerine NumPy'da <code>&amp;</code> (ve) ile <code>|</code> (veya) kullanılır ve her koşul paranteze alınır: <code>(x >= 50) &amp; (x &lt;= 80)</code>.</p>
      `,
    },
    {
      type: "callout",
      variant: "datascience",
      title: "Veri Bilimi Bağlantısı: Pandas Filtrelemesinin Birebir Aynısı!",
      html: `<p>Burada öğrendiğin <code>veriler[(veriler >= 20) &amp; (veriler &lt;= 30)]</code> yazımı, Pandas'ta milyonlarca satırlık tabloları filtrelerken kullanacağın yazımla tamamen aynıdır!</p>`,
    },
    {
      type: "playground",
      title: "Dene ve Gör: Tek Satırda Veri Filtreleme",
      code: `import numpy as np

sicakliklar = np.array([12, 18, 25, 31, 9, 27, 35, 19])

maske = sicakliklar >= 25
print("Maske:", maske)
print("Sıcak günler (>=25):", sicakliklar[maske])

# Ilık günler (18 ile 28 arası, ikisi de dahil)
ilik = sicakliklar[(sicakliklar >= 18) & (sicakliklar <= 28)]
print("Ilık günler:", ilik)
print("Kaç sıcak gün var?", np.sum(sicakliklar >= 25))`,
    },
    {
      type: "exercise",
      title: "Geçen Öğrencileri ve İkinci Sütunu Seç",
      prompt: `
        <p>Verilen <code>notlar</code> (1B) ve <code>matris</code> (2B) dizilerini kullanarak:</p>
        <ol>
          <li><code>gecenler</code> değişkenine: <code>notlar</code> içinde <code>60</code> ve üzerindeki notları NumPy filtrelemesiyle ata.</li>
          <li><code>orta_grup</code> değişkenine: <code>notlar</code> içinde <code>50</code> ile <code>80</code> arasındaki (ikisi de dahil) notları ata.</li>
          <li><code>ikinci_sutun</code> değişkenine: <code>matris</code> dizisinin <strong>1. indeksli sütununun</strong> tamamını (<code>matris[:, 1]</code>) ata.</li>
        </ol>
      `,
      starterCode: `import numpy as np

notlar = np.array([35, 55, 60, 72, 85, 91, 48, 80])
matris = np.array([
    [10, 20, 30],
    [40, 50, 60],
    [70, 80, 90]
])

gecenler = 
orta_grup = 
ikinci_sutun = 

print("Geçenler:", gecenler)
print("Orta grup:", orta_grup)
print("2. Sütun:", ikinci_sutun)`,
      hint: `<code>notlar[notlar >= 60]</code>, <code>notlar[(notlar >= 50) &amp; (notlar <= 80)]</code> ve <code>matris[:, 1]</code> kullanabilirsin.`,
      solution: `import numpy as np

notlar = np.array([35, 55, 60, 72, 85, 91, 48, 80])
matris = np.array([
    [10, 20, 30],
    [40, 50, 60],
    [70, 80, 90]
])

gecenler = notlar[notlar >= 60]
orta_grup = notlar[(notlar >= 50) & (notlar <= 80)]
ikinci_sutun = matris[:, 1]

print("Geçenler:", gecenler)
print("Orta grup:", orta_grup)
print("2. Sütun:", ikinci_sutun)`,
      testCode: `
import numpy as np
assert np.array_equal(_ns.get("gecenler"), np.array([60, 72, 85, 91, 80])), "gecenler 60 ve üzeri notlar olmalı: [60, 72, 85, 91, 80]."
assert np.array_equal(_ns.get("orta_grup"), np.array([55, 60, 72, 80])), "orta_grup 50 ile 80 arasındaki (dahil) notlar olmalı."
assert np.array_equal(_ns.get("ikinci_sutun"), np.array([20, 50, 80])), "ikinci_sutun [20, 50, 80] olmalı."
`,
    },
  ],
  quiz: [
    {
      question: "2 boyutlu bir 'tablo' dizisinde 2. indeksli sütunun tamamını seçmek için hangisi yazılır?",
      options: ["tablo[2, :]", "tablo[:, 2]", "tablo[2]"],
      answer: 1,
      explanation: "İlk konum satırları, ikinci konum sütunları temsil eder. ':' tüm satırları, '2' ise 2. indeksli sütunu seçer.",
    },
    {
      question: "NumPy'da iki koşulu 'VE' ile birleştirmek için hangi operatör kullanılır?",
      options: ["and", "&", "&&"],
      answer: 1,
      explanation: "NumPy dizilerinde eleman bazlı VE işlemi için & (ve her koşul için parantez) kullanılır.",
    },
  ],
  jupyterHomework: {
    notebookName: "12_numpy_indeksleme_filtreleme.ipynb",
    intro:
      "Kendi Jupyter Notebook'unda 2B veri tablosu ve filtreleme pratiği yap:",
    tasks: [
      "<code>12_numpy_indeksleme_filtreleme.ipynb</code> defterini oluştur ve Markdown başlığını ekle.",
      "<code>np.arange(1, 26).reshape(5, 5)</code> ile 5x5 bir sayı matrisi üret.",
      "Bu matristen: (a) ortadaki 3x3 bloğu, (b) son satırı, (c) sadece çift sayıları (<code>matris[matris % 2 == 0]</code>) ayrı hücrelerde seçip yazdır.",
      "15'ten büyük tüm değerleri tek satırda <code>0</code> yapmayı dene (<code>kopya = matris.copy(); kopya[kopya > 15] = 0</code>) ve sonucu gözlemleyip defteri kaydet.",
    ],
  },
};
