export default {
  id: "08-import-ve-yardim",
  shortTitle: "import ve Yardım (help, dir)",
  title: "Modüller, import Kullanımı ve Yardım Araçları (help, dir, type)",
  duration: "20 dk",
  summary:
    "Python'ın gerçek süper gücü hazır kütüphaneleridir! import etmenin 3 yolunu ve ezber yapmadan kendi kendine keşfetmeni sağlayan help(), dir() araçlarını öğren.",
  goals: [
    "import, import ... as ... ve from ... import ... farklarını bilmek",
    "Python'ın yerleşik math, random ve statistics modüllerini kullanmak",
    "help(), dir() ve type() kullanarak herhangi bir modül veya veri tipini kendi başına keşfetmek",
    "Veri bilimindeki import numpy as np / import pandas as pd alışkanlığına hazır olmak",
  ],
  blocks: [
    {
      type: "section",
      title: "1. Modül Nedir ve import Etmenin 3 Yolu",
      html: `
        <p>Her şeyi sıfırdan yazmak zorunda değiliz! Python'da başkalarının (veya Python ekibinin) önceden yazıp test ettiği kod paketlerine <strong>modül / kütüphane</strong> denir. Bunları kodumuza <code>import</code> ile dahil ederiz:</p>
        <ol>
          <li><strong>Tamamını alma:</strong> <code>import math</code> → Kullanırken <code>math.sqrt(16)</code> yazarsın.</li>
          <li><strong>Takma ad (alias) ile alma:</strong> <code>import statistics as st</code> → Kullanırken kısaca <code>st.mean(liste)</code> yazarsın.</li>
          <li><strong>Sadece gereken parçayı alma:</strong> <code>from math import sqrt, pi</code> → Doğrudan <code>sqrt(16)</code> yazarsın.</li>
        </ol>
      `,
    },
    {
      type: "callout",
      variant: "datascience",
      title: "Veri Bilimi Bağlantısı: Her Defterin İlk Satırları!",
      html: `<p>Veri bilimi projelerinde neredeyse her Jupyter defteri şu takma adlı <code>import</code> satırlarıyla başlar:<br><code>import numpy as np</code><br><code>import pandas as pd</code><br><code>import matplotlib.pyplot as plt</code><br>Artık bu satırların ne anlama geldiğini tam olarak biliyorsun!</p>`,
    },
    {
      type: "playground",
      title: "Dene ve Gör: math, statistics ve random Modülleri",
      code: `import math
import statistics as stats
from random import randint

veriler = [12, 15, 14, 18, 21, 15, 30]

print("Karekök(81):", math.sqrt(81))
print("Pi sayısı:", round(math.pi, 4))
print("Ortalama (mean):", round(stats.mean(veriler), 2))
print("Ortanca (median):", stats.median(veriler))
print("Standart sapma:", round(stats.stdev(veriler), 2))
print("1-100 arası rastgele sayı:", randint(1, 100))`,
    },
    {
      type: "section",
      title: "2. Ezberleme, Keşfet: help(), dir() ve type()",
      html: `
        <p>Hiçbir yazılımcı veya veri bilimci tüm fonksiyonları ezbere bilmez! İhtiyacın olduğunda Python'a sorabileceğin 3 altın araç vardır:</p>
        <ul>
          <li><code>type(nesne)</code> → Bu değişkenin veri tipi nedir?</li>
          <li><code>dir(nesne_veya_modul)</code> → Bu nesnenin veya modülün içinde hangi metotlar/fonksiyonlar var?</li>
          <li><code>help(fonksiyon)</code> → Bu fonksiyon ne işe yarar, hangi parametreleri alır?</li>
        </ul>
      `,
    },
    {
      type: "playground",
      title: "Dene ve Gör: dir() ve help() ile Keşif",
      description:
        "Bir modülün içindeki gizli (<code>__</code> ile başlayan) isimleri filtreleyip kullanılabilir fonksiyonları kolayca listeleyebilirsin:",
      code: `import statistics

# statistics modülündeki tüm kullanılabilir fonksiyonlar:
fonksiyonlar = [f for f in dir(statistics) if not f.startswith("_")]
print("statistics fonksiyonları:", fonksiyonlar[:10])

print("\\n--- statistics.median yardımı ---")
help(statistics.median)`,
    },
    {
      type: "exercise",
      title: "statistics ve math Modülü ile İstatistik Özeti",
      prompt: `
        <p><code>statistics</code> modülünü <code>st</code> takma adıyla, <code>math</code> modülünden ise sadece <code>sqrt</code> fonksiyonunu içe aktar:</p>
        <ol>
          <li><code>ortalama</code> değişkenine <code>puanlar</code> listesinin ortalamasını (<code>st.mean</code>) ata.</li>
          <li><code>medyan</code> değişkenine <code>puanlar</code> listesinin ortancasını (<code>st.median</code>) ata.</li>
          <li><code>kok_deger</code> değişkenine <code>ortalama</code>'nın karekökünü (<code>sqrt</code>) ata.</li>
        </ol>
      `,
      starterCode: `# Gerekli import satırlarını buraya yaz:


puanlar = [60, 75, 80, 85, 100]

ortalama = 
medyan = 
kok_deger = 

print(f"Ortalama: {ortalama}, Medyan: {medyan}, Karekök: {kok_deger:.2f}")`,
      hint: `<code>import statistics as st</code> ve <code>from math import sqrt</code> yazarak başlayabilirsin.`,
      solution: `import statistics as st
from math import sqrt

puanlar = [60, 75, 80, 85, 100]

ortalama = st.mean(puanlar)
medyan = st.median(puanlar)
kok_deger = sqrt(ortalama)

print(f"Ortalama: {ortalama}, Medyan: {medyan}, Karekök: {kok_deger:.2f}")`,
      testCode: `
assert "st" in _ns, "statistics modülünü 'st' takma adıyla import etmelisin (import statistics as st)."
assert "sqrt" in _ns, "math modülünden sqrt fonksiyonunu doğrudan import etmelisin (from math import sqrt)."
assert _ns.get("ortalama") == 80, "ortalama 80 olmalı."
assert _ns.get("medyan") == 80, "medyan 80 olmalı."
assert abs(_ns.get("kok_deger", 0) - (80 ** 0.5)) < 1e-6, "kok_deger, ortalama'nın karekökü olmalı."
`,
    },
  ],
  quiz: [
    {
      question: "import statistics as st satırındaki 'as st' ne anlama gelir?",
      options: [
        "Modülü siler",
        "Modüle kod içinde kısaca 'st' adıyla erişmemizi sağlar",
        "Sadece 'st' fonksiyonunu alır",
      ],
      answer: 1,
      explanation: "as anahtar kelimesi modüle kısa bir takma ad (alias) verir.",
    },
    {
      question: "Bir listenin hangi metotlara sahip olduğunu (append, sort vb.) görmek için hangi yerleşik fonksiyon kullanılır?",
      options: ["dir(list)", "sum(list)", "len(list)"],
      answer: 0,
      explanation: "dir() bir nesnenin veya modülün sahip olduğu tüm özellik ve metotları listeler.",
    },
  ],
  jupyterHomework: {
    notebookName: "08_import_ve_yardim.ipynb",
    intro:
      "Jupyter Notebook'un keşif araçlarıyla Python kütüphanelerini kendi başına incele:",
    tasks: [
      "<code>08_import_ve_yardim.ipynb</code> defterini oluştur ve Markdown başlığını ekle.",
      "<code>import datetime</code> yapıp bugünün tarihini (<code>datetime.date.today()</code>) ekrana yazdır.",
      "<code>import math</code> yazdıktan sonra bir sonraki hücrede <code>math.</code> yazıp <strong>Tab</strong> tuşuna bas — Jupyter'ın otomatik tamamlama menüsünü gör!",
      "<code>dir(str)</code> ve <code>help(str.title)</code> (veya Jupyter'da <code>str.title?</code>) çalıştırarak daha önce bilmediğin 2 yeni metin metodunu dene ve defteri kaydet.",
    ],
  },
};
