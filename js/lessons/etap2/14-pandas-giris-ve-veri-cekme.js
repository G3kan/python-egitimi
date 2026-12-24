export default {
  id: "14-pandas-giris-ve-veri-cekme",
  stage: 2,
  shortTitle: "Pandas: Veri Çekme & Özellikler",
  title: "Pandas Nedir? Veri Çekme, İlk Özellikler ve Veri Tipleri",
  duration: "22 dk",
  summary:
    "Veri biliminin İsviçre çakısı Pandas'a hoş geldin! Series ve DataFrame yapısını, CSV/Excel'den veri çekmeyi, veriyi ilk tanıma komutlarını ve veri tiplerini (feature types) öğren.",
  goals: [
    "Pandas'ın neden Excel + NumPy'ın en güçlü birleşimi olduğunu kavramak",
    "Series (tek sütun) ve DataFrame (tablo) yapılarını ayırt etmek",
    "pd.read_csv(), pd.read_excel(), pd.read_json() ile veri çekme mantığını öğrenmek",
    "Veriyi ilk inceleme komutlarını (.head(), .tail(), .shape, .columns, .info(), .describe(), .value_counts()) uygulamak",
    "Özellik (feature) veri tiplerini (sayısal, kategorik, tarih) tanıyıp .astype() / pd.to_datetime() ile dönüştürmek",
  ],
  blocks: [
    {
      type: "section",
      title: "1. Pandas Nedir? Neden ve Niçin Kullanırız?",
      html: `
        <p>NumPy sayılarla harikadır ama gerçek veri setlerinde aynı tabloda hem <strong>isim</strong> (metin), hem <strong>yaş</strong> (sayı), hem <strong>tarih</strong> hem de <strong>şehir</strong> (kategori) bir arada bulunur. Üstelik sütunların başlıkları vardır!</p>
        <p><strong>Pandas</strong>, Python'da tablo verileriyle çalışmak için geliştirilmiş en popüler kütüphanedir. İki temel yapı sunar:</p>
        <ul>
          <li><strong>Series:</strong> Tek bir sütun (etiketli 1 boyutlu dizi).</li>
          <li><strong>DataFrame:</strong> Satır ve sütunlardan oluşan tam bir veri tablosu (Excel sayfası gibi!).</li>
        </ul>
      `,
    },
    {
      type: "section",
      title: "2. Veri Çekme (Okuma) Yolları",
      html: `
        <p>Gerçek projelerde veriyi elle yazmayız, dosyalardan veya internetten doğrudan çekeriz:</p>
        <ul>
          <li><code>pd.read_csv("veri.csv")</code> → En yaygın veri formatı (virgülle ayrılmış tablo). Doğrudan bir URL de verebilirsin!</li>
          <li><code>pd.read_excel("rapor.xlsx")</code> → Excel dosyalarını okur.</li>
          <li><code>pd.read_json("kayitlar.json")</code> → JSON API/dosyalarını okur.</li>
          <li><code>pd.DataFrame(sozluk)</code> → Python sözlüğünden hızlıca tablo oluşturur.</li>
        </ul>
      `,
    },
    {
      type: "callout",
      variant: "datascience",
      title: "Veri Bilimi Kavramı: Özellik (Feature) ve Veri Tipleri",
      html: `<p>Veri biliminde tablodaki her bir sütuna <strong>özellik (feature)</strong> denir. Her özelliğin doğru tipte olması hayati önem taşır:</p>
      <ul>
        <li><strong>Sayısal (<code>int64</code>, <code>float64</code>):</strong> Yaş, fiyat, maaş gibi matematik yapılabilen değerler.</li>
        <li><strong>Kategorik / Metin (<code>object</code>, <code>string</code>, <code>category</code>):</strong> Şehir, cinsiyet, ürün kategorisi.</li>
        <li><strong>Tarih/Zaman (<code>datetime64</code>):</strong> Satış tarihi (yıl, ay, gün çıkarmak için mutlaka <code>pd.to_datetime()</code> ile dönüştürülür!).</li>
        <li><strong>Mantıksal (<code>bool</code>):</strong> Aktif mi, iade edildi mi?</li>
      </ul>`,
    },
    {
      type: "playground",
      title: "Dene ve Gör: CSV'den Veri Çekme ve İlk Keşif (EDA)",
      description:
        "Tarayıcıda dosya sistemi olmadığı için <code>io.StringIO</code> ile gerçek bir CSV dosyasını <code>pd.read_csv()</code> ile okuyoruz. Kendi bilgisayarında sadece dosya yolunu yazman yeterli!",
      code: `import io
import pandas as pd

csv_metni = """isim,sehir,yas,maas,baslama_tarihi
Ali,Ankara,28,32000,2022-03-15
Ayşe,İstanbul,34,45000,2020-07-01
Mehmet,İzmir,25,29000,2023-01-10
Zeynep,İstanbul,31,41000,2021-09-20
Can,Ankara,29,35000,2022-11-05
"""

df = pd.read_csv(io.StringIO(csv_metni))

print("--- İlk 3 Satır (.head(3)) ---")
print(df.head(3))

print("\\nBoyut (.shape):", df.shape)
print("Sütunlar (.columns):", list(df.columns))

print("\\n--- Veri Tipleri (.dtypes) ---")
print(df.dtypes)

print("\\n--- Sayısal Özet (.describe()) ---")
print(df.describe())

print("\\n--- Şehir Dağılımı (.value_counts()) ---")
print(df["sehir"].value_counts())`,
    },
    {
      type: "section",
      title: "3. İlk 60 Saniye Kontrol Listesi ve Tip Dönüştürme",
      html: `
        <p>Bir veri setini açtığında profesyonel veri bilimcilerin her zaman çalıştırdığı 5 komut: <code>df.head()</code>, <code>df.shape</code>, <code>df.info()</code>, <code>df.describe()</code> ve <code>df.nunique()</code>.</p>
        <p>Eğer bir sayı sütunu metin (<code>object</code>) gibi okunduysa <code>pd.to_numeric(df["sutun"], errors="coerce")</code>, tarih sütunu metin okunduysa <code>pd.to_datetime(df["tarih"])</code> ile hemen düzeltirsin.</p>
      `,
    },
    {
      type: "playground",
      title: "Dene ve Gör: Veri Tipi Dönüşümü (astype, to_numeric, to_datetime)",
      code: `import pandas as pd

df = pd.DataFrame({
    "tarih": ["2025-01-10", "2025-02-15", "2025-03-20"],
    "fiyat": ["150.5", "200.0", "hatali_veri"],
    "adet": ["2", "5", "3"]
})

df["tarih"] = pd.to_datetime(df["tarih"])
df["adet"] = df["adet"].astype(int)
# errors="coerce" sayıya çevrilemeyen bozuk değeri güvenli şekilde NaN yapar!
df["fiyat"] = pd.to_numeric(df["fiyat"], errors="coerce")

print(df)
print("\\nYeni tipler:\\n", df.dtypes)
print("\\nTarihten ay bilgisi çıkarma:", list(df["tarih"].dt.month))`,
    },
    {
      type: "exercise",
      title: "CSV Verisini Çek, Tipleri Düzelt ve Özet Çıkar",
      prompt: `
        <p>Aşağıdaki <code>csv_veri</code> metnini <code>pd.read_csv(io.StringIO(csv_veri))</code> ile <code>df</code> değişkenine oku, ardından:</p>
        <ol>
          <li><code>df["tarih"]</code> sütununu <code>pd.to_datetime()</code> ile tarih tipine çevir.</li>
          <li><code>df["tutar"]</code> sütununu <code>pd.to_numeric(..., errors="coerce")</code> ile sayısal tipe çevir.</li>
          <li><code>satir_sayisi</code> değişkenine tablonun satır sayısını (<code>df.shape[0]</code>), <code>sehir_sayilari</code> değişkenine ise <code>df["sehir"].value_counts()</code> sonucunu ata.</li>
        </ol>
      `,
      starterCode: `import io
import pandas as pd

csv_veri = """tarih,sehir,tutar
2025-01-05,Ankara,1200
2025-01-06,İstanbul,2500
2025-01-07,Ankara,1800
2025-01-08,İzmir,bilinmiyor
"""

df = 
# Tipleri dönüştür:


satir_sayisi = 
sehir_sayilari = 

print(df.dtypes)
print("Satır:", satir_sayisi)
print(sehir_sayilari)`,
      hint: `<code>df = pd.read_csv(io.StringIO(csv_veri))</code>, sonra <code>df["tarih"] = pd.to_datetime(df["tarih"])</code> ve <code>df["tutar"] = pd.to_numeric(df["tutar"], errors="coerce")</code>.`,
      solution: `import io
import pandas as pd

csv_veri = """tarih,sehir,tutar
2025-01-05,Ankara,1200
2025-01-06,İstanbul,2500
2025-01-07,Ankara,1800
2025-01-08,İzmir,bilinmiyor
"""

df = pd.read_csv(io.StringIO(csv_veri))
df["tarih"] = pd.to_datetime(df["tarih"])
df["tutar"] = pd.to_numeric(df["tutar"], errors="coerce")

satir_sayisi = df.shape[0]
sehir_sayilari = df["sehir"].value_counts()

print(df.dtypes)
print("Satır:", satir_sayisi)
print(sehir_sayilari)`,
      testCode: `
import pandas as pd
df = _ns.get("df")
assert isinstance(df, pd.DataFrame), "df bir Pandas DataFrame olmalı."
assert pd.api.types.is_datetime64_any_dtype(df["tarih"]), "tarih sütunu datetime tipinde olmalı (pd.to_datetime)."
assert pd.api.types.is_numeric_dtype(df["tutar"]), "tutar sütunu sayısal tipinde olmalı (pd.to_numeric)."
assert df["tutar"].isna().sum() == 1, "bilinmiyor değeri errors='coerce' ile NaN'a dönmeli."
assert _ns.get("satir_sayisi") == 4, "satir_sayisi 4 olmalı."
assert _ns.get("sehir_sayilari")["Ankara"] == 2, "sehir_sayilari içinde Ankara 2 kez geçmeli."
`,
    },
  ],
  quiz: [
    {
      question: "Bir DataFrame'in sütun adlarını, eksik olmayan değer sayılarını ve veri tiplerini tek seferde görmek için hangi metot kullanılır?",
      options: ["df.info()", "df.tail()", "df.sum()"],
      answer: 0,
      explanation: "df.info() tablonun röntgenini çeker: satır sayısı, sütun isimleri, non-null sayıları ve veri tiplerini listeler.",
    },
    {
      question: "Sayısal olması gereken bir sütunda 'bilinmiyor' gibi metinler varsa, hata vermeden onları NaN yapmak için hangi parametre kullanılır?",
      options: ['pd.to_numeric(s, errors="coerce")', "s.astype(str)", "s.head()"],
      answer: 0,
      explanation: 'errors="coerce" geçersiz değerleri otomatik olarak NaN (eksik veri) yapar ve programın çökmesini engeller.',
    },
  ],
  jupyterHomework: {
    notebookName: "14_pandas_giris_ve_veri_cekme.ipynb",
    intro:
      "Aşağıdaki CSV dosyasını bilgisayarına indirip (veya internetten çekerek) kendi Jupyter Notebook'unda ilk keşif analizini (EDA) yap:",
    downloads: [
      { label: "musteriler.csv", path: "./data/musteriler.csv" },
      { label: "kirli_satislar.csv", path: "./data/kirli_satislar.csv" },
    ],
    tasks: [
      "<code>14_pandas_giris_ve_veri_cekme.ipynb</code> defterini oluştur ve <code>import pandas as pd</code> çalıştır.",
      "İnternetten doğrudan gerçek bir veri seti çek: <code>url = 'https://raw.githubusercontent.com/mwaskom/seaborn-data/master/tips.csv'</code> ve <code>df = pd.read_csv(url)</code> (veya kendi bilgisayarındaki bir CSV/Excel dosyasını oku).",
      "Ayrı hücrelerde sırasıyla <code>df.head()</code>, <code>df.tail()</code>, <code>df.shape</code>, <code>df.info()</code>, <code>df.describe()</code> ve <code>df['day'].value_counts()</code> komutlarını çalıştır.",
      "Bir Markdown hücresine <em>'Bu veri setinde kaç satır, kaç sütun ve hangi veri tipleri var?'</em> sorusunun cevabını kendi cümlelerinle yazıp defteri kaydet.",
    ],
  },
};
