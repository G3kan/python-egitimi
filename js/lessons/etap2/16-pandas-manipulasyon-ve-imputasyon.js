export default {
  id: "16-pandas-manipulasyon-ve-imputasyon",
  stage: 2,
  shortTitle: "Manipülasyon & İmputasyon (NaN)",
  title: "Temel Veri Manipülasyonu ve Eksik Veri Doldurma (İmputasyon)",
  duration: "25 dk",
  summary:
    "Tablodan .loc/.iloc ile nokta atışı veri seçmeyi, gelişmiş koşullu filtrelemeyi, .apply() ile yeni özellik üretmeyi ve gerçek veri setlerinin baş belası eksik verileri (NaN) doğru stratejilerle doldurmayı (imputasyon) öğren.",
  goals: [
    ".loc[] (etiket bazlı) ve .iloc[] (sıra numarası bazlı) veri seçimini hatasız kullanmak",
    "&, |, .isin() ve .between() ile çoklu koşullu filtreleme yapmak",
    ".apply(lambda ...) ve np.where() ile koşullu yeni sütunlar (feature engineering) üretmek",
    "Eksik verileri (.isna().sum()) tespit etmek ve ne zaman silip ne zaman dolduracağını (imputasyon) bilmek",
    "Ortalama, medyan, mod ve grup bazlı imputasyon yöntemlerini uygulamak",
  ],
  blocks: [
    {
      type: "section",
      title: "1. Veri Seçme (.loc ve .iloc) ve Filtreleme",
      html: `
        <ul>
          <li><code>df["maas"]</code> → Tek sütun (Series), <code>df[["ad", "maas"]]</code> → Birden fazla sütun (DataFrame).</li>
          <li><code>df.loc[satir_kosulu, ["sutun1", "sutun2"]]</code> → <strong>Etiket ve koşulla</strong> seçim yapar.</li>
          <li><code>df.iloc[0:3, 0:2]</code> → Tıpkı NumPy gibi <strong>sadece sayısal sıra numarasıyla</strong> seçim yapar.</li>
          <li><strong>Filtreleme yardımcıları:</strong> <code>df["sehir"].isin(["Ankara", "İzmir"])</code> ve <code>df["yas"].between(20, 35)</code> kodu çok okunaklı yapar!</li>
        </ul>
      `,
    },
    {
      type: "playground",
      title: "Dene ve Gör: .loc, .iloc, Filtreleme ve np.where / .apply()",
      code: `import numpy as np
import pandas as pd

df = pd.DataFrame({
    "ad": ["Ali", "Ayşe", "Mehmet", "Zeynep", "Can"],
    "sehir": ["Ankara", "İstanbul", "İzmir", "İstanbul", "Ankara"],
    "yas": [24, 35, 29, 41, 22],
    "maas": [30000, 52000, 38000, 60000, 27000]
})

# Koşullu filtreleme (.isin ve &)
filtre = df["sehir"].isin(["Ankara", "İstanbul"]) & (df["maas"] >= 35000)
print("--- Filtrelenmiş (.loc) ---")
print(df.loc[filtre, ["ad", "sehir", "maas"]])

# Yeni özellik (feature) türetme: np.where ile hızlı etiketleme
df["kidem"] = np.where(df["yas"] >= 30, "Kıdemli", "Genç")

# .apply() ve lambda ile özel dönüşüm
df["net_maas"] = df["maas"].apply(lambda x: x * 0.85)
print("\\n--- Yeni Sütunlarla Tablo ---")
print(df)`,
    },
    {
      type: "section",
      title: "2. Eksik Veriler (NaN) ve İmputasyon Nedir?",
      html: `
        <p>Gerçek hayat veri setlerinde bazı hücreler boştur (Pandas bunları <code>NaN</code> — <em>Not a Number</em> olarak gösterir). Makine öğrenmesi modellerinin çoğu <code>NaN</code> görünce hata verir! Bu yüzden eksik verilerle baş etmenin iki yolu vardır:</p>
        <ol>
          <li><strong>Silme (<code>df.dropna()</code>):</strong> Eksik satır sayısı çok azsa (ör. verinin %1–2'si) silinebilir; ama çok eksik varsa veri kaybına yol açar.</li>
          <li><strong>İmputasyon (Doldurma — <code>.fillna()</code>):</strong> Eksik değerleri mantıklı istatistiksel tahminlerle doldurmak!</li>
        </ol>
        <div class="table-wrap">
          <table class="data-table">
            <thead>
              <tr><th>Veri Tipi / Durum</th><th>Önerilen İmputasyon Stratejisi</th></tr>
            </thead>
            <tbody>
              <tr><td>Normal dağılımlı sayısal sütun</td><td><strong>Ortalama</strong> (<code>df["x"].mean()</code>)</td></tr>
              <tr><td>Aykırı (çok uç) değer içeren sayısal sütun (ör. maaş, ev fiyatı)</td><td><strong>Medyan</strong> (<code>df["x"].median()</code>) — aykırı değerden etkilenmez!</td></tr>
              <tr><td>Kategorik / metin sütun (ör. şehir, meslek)</td><td><strong>Mod (en sık değer)</strong> (<code>df["x"].mode()[0]</code>) veya <code>"Bilinmiyor"</code></td></tr>
              <tr><td>Daha akıllı doldurma (Pro teknik!)</td><td><strong>Grup bazlı medyan/ortalama:</strong> <code>df.groupby("departman")["maas"].transform("median")</code></td></tr>
            </tbody>
          </table>
        </div>
      `,
    },
    {
      type: "callout",
      variant: "datascience",
      title: "Neden Grup Bazlı İmputasyon Çok Değerlidir?",
      html: `<p>Bir şirkette hem stajyerler hem yöneticiler varken, maaşı eksik bir yöneticinin maaşını tüm şirketin ortalamasıyla doldurmak yerine <strong>sadece yöneticilerin medyan maaşıyla</strong> doldurmak çok daha gerçekçidir!</p>`,
    },
    {
      type: "playground",
      title: "Dene ve Gör: Eksik Veri Tespiti ve İmputasyon Yöntemleri",
      code: `import numpy as np
import pandas as pd

df = pd.DataFrame({
    "departman": ["Yazılım", "Yazılım", "Yazılım", "Pazarlama", "Pazarlama", np.nan],
    "yas": [26, np.nan, 32, 28, 35, 30],
    "maas": [45000, 50000, np.nan, 32000, np.nan, 34000]
})

print("--- Eksik Veri Sayıları (.isna().sum()) ---")
print(df.isna().sum())

# 1. Kategorik sütunu en sık geçen değerle (mod) doldur
en_sik_dep = df["departman"].mode()[0]
df["departman"] = df["departman"].fillna(en_sik_dep)

# 2. Yaşı medyan ile doldur
df["yas"] = df["yas"].fillna(df["yas"].median())

# 3. Maaşı kendi departmanının medyanıyla doldur (Grup bazlı imputasyon!)
df["maas"] = df["maas"].fillna(df.groupby("departman")["maas"].transform("median"))

print("\\n--- İmputasyon Sonrası Tablo ---")
print(df)
print("\\nKalan eksik veri:", df.isna().sum().sum())`,
    },
    {
      type: "exercise",
      title: "Eksik Verileri Doldur ve Yeni Özellik Üret",
      prompt: `
        <p>Verilen <code>df</code> tablosunda eksik verileri temizleyip manipülasyon yap:</p>
        <ol>
          <li><code>sehir</code> sütunundaki eksik (<code>NaN</code>) değeri, o sütunun moduyla (<code>df["sehir"].mode()[0]</code>) doldur.</li>
          <li><code>puan</code> sütunundaki eksik değerleri, <code>puan</code> sütununun <strong>medyanı</strong> (<code>median()</code>) ile doldur.</li>
          <li><code>durum</code> adında yeni bir sütun oluştur: <code>puan >= 70</code> ise <code>"Başarılı"</code>, değilse <code>"Geliştirmeli"</code> olsun.</li>
          <li><code>basarili_df</code> değişkenine sadece <code>durum == "Başarılı"</code> olan satırları filtreleyip ata.</li>
        </ol>
      `,
      starterCode: `import numpy as np
import pandas as pd

df = pd.DataFrame({
    "ad": ["Ali", "Ayşe", "Mehmet", "Zeynep", "Can"],
    "sehir": ["Ankara", np.nan, "Ankara", "İzmir", "İstanbul"],
    "puan": [85, 60, np.nan, 90, 50]
})

# 1) sehir sütununu mod ile doldur:

# 2) puan sütununu medyan ile doldur:

# 3) durum sütununu oluştur:

# 4) basarili_df tablosunu filtrele:
basarili_df = 

print(df)
print("\\nBaşarılılar:\\n", basarili_df)`,
      hint: `<code>df["sehir"] = df["sehir"].fillna(df["sehir"].mode()[0])</code>, <code>df["puan"] = df["puan"].fillna(df["puan"].median())</code>, <code>df["durum"] = np.where(df["puan"] >= 70, "Başarılı", "Geliştirmeli")</code> ve <code>basarili_df = df[df["durum"] == "Başarılı"]</code>.`,
      solution: `import numpy as np
import pandas as pd

df = pd.DataFrame({
    "ad": ["Ali", "Ayşe", "Mehmet", "Zeynep", "Can"],
    "sehir": ["Ankara", np.nan, "Ankara", "İzmir", "İstanbul"],
    "puan": [85, 60, np.nan, 90, 50]
})

df["sehir"] = df["sehir"].fillna(df["sehir"].mode()[0])
df["puan"] = df["puan"].fillna(df["puan"].median())
df["durum"] = np.where(df["puan"] >= 70, "Başarılı", "Geliştirmeli")
basarili_df = df[df["durum"] == "Başarılı"]

print(df)
print("\\nBaşarılılar:\\n", basarili_df)`,
      testCode: `
df = _ns.get("df")
assert df["sehir"].isna().sum() == 0 and df.loc[1, "sehir"] == "Ankara", "sehir sütunundaki NaN, mod değeri olan 'Ankara' ile doldurulmalı."
assert df["puan"].isna().sum() == 0 and abs(df.loc[2, "puan"] - 72.5) < 1e-6, "puan sütunundaki NaN, medyan (72.5) ile doldurulmalı."
assert list(df["durum"]) == ["Başarılı", "Geliştirmeli", "Başarılı", "Başarılı", "Geliştirmeli"], "durum sütunu >= 70 koşuluna göre doğru etiketlenmeli."
assert len(_ns.get("basarili_df")) == 3, "basarili_df içinde 3 öğrenci olmalı."
`,
    },
  ],
  quiz: [
    {
      question: "İçinde çok uç (aykırı) yüksek maaşların bulunduğu bir sütundaki eksik değerleri doldurmak için hangisi daha güvenlidir?",
      options: ["Ortalama (mean)", "Medyan (median)", "0 ile doldurmak"],
      answer: 1,
      explanation: "Medyan ortadaki değer olduğu için uç/aykırı değerlerden etkilenmez ve daha gerçekçi bir doldurma sağlar.",
    },
    {
      question: "df.loc[] ile df.iloc[] arasındaki temel fark nedir?",
      options: [
        "loc etiket/isim ve koşulla, iloc ise sadece 0'dan başlayan sayısal pozisyonla seçim yapar",
        "Hiçbir fark yoktur",
        "iloc sadece metin sütunlarında çalışır",
      ],
      answer: 0,
      explanation: "loc = label-based (etiket/isim), iloc = integer-position-based (sayısal sıra) seçimdir.",
    },
  ],
  jupyterHomework: {
    notebookName: "16_pandas_manipulasyon_imputasyon.ipynb",
    intro:
      "Aşağıdaki eksik değerli <code>calisanlar_eksik.csv</code> dosyasını indir (veya Titanic verisini çek) ve kendi Jupyter defterinde imputasyon pratiği yap:",
    downloads: [
      { label: "calisanlar_eksik.csv", path: "./data/calisanlar_eksik.csv" },
    ],
    tasks: [
      "<code>16_pandas_manipulasyon_imputasyon.ipynb</code> defterini aç ve gerçek Titanic verisini çek: <code>df = pd.read_csv('https://raw.githubusercontent.com/mwaskom/seaborn-data/master/titanic.csv')</code>.",
      "<code>df.isna().sum()</code> ile hangi sütunlarda kaç eksik değer olduğunu listele (<code>age</code> ve <code>embarked</code> sütunlarına dikkat!).",
      "<code>age</code> sütunundaki eksikleri yolcu sınıfına (<code>pclass</code>) göre grup bazlı medyanla, <code>embarked</code> sütununu ise mod ile doldur.",
      "<code>df['yas_grubu']</code> adında yeni bir sütun üret (18 altı <code>'Çocuk'</code>, 18–60 <code>'Yetişkin'</code>, 60 üstü <code>'Kıdemli'</code>) ve <code>.value_counts()</code> ile dağılımı inceleyip defteri kaydet.",
    ],
  },
};
