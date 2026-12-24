export default {
  id: "17-pandas-gruplama-pivot-birlestirme",
  stage: 2,
  shortTitle: "Gruplama, Pivot & Merge",
  title: "Gruplama (groupby), Pivot Tablolar ve Tablo Birleştirme",
  duration: "25 dk",
  summary:
    "Ham satırlardan yönetim raporları üret! groupby ve .agg() ile özet çıkarmayı, Excel'in en sevilen özelliği Pivot Tabloyu Pandas'ta kurmayı ve birden fazla tabloyu merge/concat ile birleştirmeyi öğren.",
  goals: [
    "groupby() ile kategorilere göre toplam, ortalama, adet ve çoklu özet (.agg()) hesaplamak",
    "pd.pivot_table() ile satır ve sütun kırılımlı iki boyutlu özet tablolar oluşturmak",
    "pd.crosstab() ile iki kategorik sütunun frekans tablosunu çıkarmak",
    "pd.merge() (SQL JOIN mantığı) ve pd.concat() ile birden fazla tabloyu birleştirmek",
  ],
  blocks: [
    {
      type: "section",
      title: "1. Gruplama (groupby) ve Çoklu Özet (.agg)",
      html: `
        <p>Veri analizinde en sık sorulan sorular şöyledir: <em>"Hangi şehirde toplam ne kadar satış yapıldı? Hangi kategorinin ortalama fiyatı en yüksek?"</em></p>
        <p>Pandas'ta bunun cevabı <strong><code>groupby()</code></strong>'dır: Veriyi gruplara böler, her gruba bir hesaplama uygular ve sonucu birleştirir (<em>Split → Apply → Combine</em>). Birden fazla istatistiği aynı anda almak için <code>.agg()</code> kullanırız.</p>
      `,
    },
    {
      type: "playground",
      title: "Dene ve Gör: groupby() ve .agg() ile Yönetici Özeti",
      code: `import pandas as pd

satis = pd.DataFrame({
    "sehir": ["Ankara", "İstanbul", "Ankara", "İzmir", "İstanbul", "Ankara"],
    "kategori": ["Elektronik", "Elektronik", "Giyim", "Giyim", "Giyim", "Elektronik"],
    "tutar": [4500, 7200, 800, 1200, 1500, 3800],
    "adet": [1, 2, 3, 4, 2, 1]
})

print("--- Şehre Göre Toplam Ciro ---")
print(satis.groupby("sehir")["tutar"].sum())

print("\\n--- Şehir Bazlı Çoklu Özet (.agg) ---")
ozet = satis.groupby("sehir").agg(
    toplam_ciro=("tutar", "sum"),
    ortalama_satis=("tutar", "mean"),
    siparis_sayisi=("tutar", "count"),
    toplam_adet=("adet", "sum")
).reset_index()
print(ozet)`,
    },
    {
      type: "section",
      title: "2. Pivot Tablo (pivot_table) ve Çapraz Tablo (crosstab)",
      html: `
        <p>Excel'de Pivot Table kullandıysan Pandas'taki <code>pd.pivot_table()</code> seni çok mutlu edecek! Satırlara bir kategoriyi (<code>index</code>), sütunlara başka bir kategoriyi (<code>columns</code>), içine de hesaplanacak değeri (<code>values</code>, <code>aggfunc</code>) koyarsın.</p>
        <p>Sadece kaç kez kesiştiklerini (frekans) saymak istiyorsan <code>pd.crosstab(df["sehir"], df["kategori"])</code> tek satırda işini görür.</p>
      `,
    },
    {
      type: "playground",
      title: "Dene ve Gör: Pivot Table ve Crosstab",
      code: `import pandas as pd

satis = pd.DataFrame({
    "sehir": ["Ankara", "İstanbul", "Ankara", "İzmir", "İstanbul", "Ankara"],
    "kategori": ["Elektronik", "Elektronik", "Giyim", "Giyim", "Giyim", "Elektronik"],
    "tutar": [4500, 7200, 800, 1200, 1500, 3800]
})

pivot = pd.pivot_table(
    satis,
    values="tutar",
    index="sehir",
    columns="kategori",
    aggfunc="sum",
    fill_value=0,
    margins=True  # Genel toplam satır ve sütununu ekler!
)
print("--- Pivot Tablo (Şehir x Kategori Toplam Tutar) ---")
print(pivot)

print("\\n--- Crosstab (Sipariş Adedi Kesişimi) ---")
print(pd.crosstab(satis["sehir"], satis["kategori"]))`,
    },
    {
      type: "section",
      title: "3. Ek Süper Güç: Tablo Birleştirme (merge ve concat)",
      html: `
        <p>Gerçek şirket veritabanlarında müşteri bilgileri bir tabloda, siparişler başka bir tabloda durur:</p>
        <ul>
          <li><code>pd.merge(siparisler, musteriler, on="musteri_id", how="left")</code> → Ortak sütun üzerinden tabloları yan yana birleştirir (SQL <code>JOIN</code> veya Excel <code>DÜŞEYARA / VLOOKUP</code> gibi!).</li>
          <li><code>pd.concat([ocak_df, subat_df], ignore_index=True)</code> → Aynı sütunlara sahip iki tabloyu alt alta ekler.</li>
        </ul>
      `,
    },
    {
      type: "playground",
      title: "Dene ve Gör: pd.merge() ile İki Tabloyu Birleştirme",
      code: `import pandas as pd

musteriler = pd.DataFrame({
    "musteri_id": [1, 2, 3],
    "ad": ["Ali", "Ayşe", "Mehmet"],
    "segment": ["VIP", "Standart", "VIP"]
})

siparisler = pd.DataFrame({
    "siparis_id": [101, 102, 103, 104],
    "musteri_id": [1, 2, 1, 3],
    "tutar": [500, 200, 800, 350]
})

birlesik = pd.merge(siparisler, musteriler, on="musteri_id", how="left")
print("--- Birleştirilmiş Tablo ---")
print(birlesik)

print("\\n--- Segment Bazlı Toplam Harcama ---")
print(birlesik.groupby("segment")["tutar"].sum())`,
    },
    {
      type: "exercise",
      title: "Grup Özeti ve Pivot Tablo Oluştur",
      prompt: `
        <p>Verilen <code>df</code> satış tablosunu kullanarak:</p>
        <ol>
          <li><code>bolge_toplam</code> değişkenine: <code>bolge</code> sütununa göre gruplanmış <code>satis</code> toplamlarını (<code>df.groupby("bolge")["satis"].sum()</code>) ata.</li>
          <li><code>pivot</code> değişkenine: <code>index="bolge"</code>, <code>columns="urun"</code>, <code>values="satis"</code>, <code>aggfunc="sum"</code> ve <code>fill_value=0</code> olacak şekilde <code>pd.pivot_table()</code> sonucunu ata.</li>
        </ol>
      `,
      starterCode: `import pandas as pd

df = pd.DataFrame({
    "bolge": ["Ege", "Ege", "Marmara", "Marmara", "Ege"],
    "urun": ["Kahve", "Çay", "Kahve", "Kahve", "Kahve"],
    "satis": [100, 60, 200, 150, 120]
})

bolge_toplam = 
pivot = 

print("Bölge Toplam:\\n", bolge_toplam)
print("\\nPivot:\\n", pivot)`,
      hint: `<code>bolge_toplam = df.groupby("bolge")["satis"].sum()</code> ve <code>pivot = pd.pivot_table(df, values="satis", index="bolge", columns="urun", aggfunc="sum", fill_value=0)</code>.`,
      solution: `import pandas as pd

df = pd.DataFrame({
    "bolge": ["Ege", "Ege", "Marmara", "Marmara", "Ege"],
    "urun": ["Kahve", "Çay", "Kahve", "Kahve", "Kahve"],
    "satis": [100, 60, 200, 150, 120]
})

bolge_toplam = df.groupby("bolge")["satis"].sum()
pivot = pd.pivot_table(df, values="satis", index="bolge", columns="urun", aggfunc="sum", fill_value=0)

print("Bölge Toplam:\\n", bolge_toplam)
print("\\nPivot:\\n", pivot)`,
      testCode: `
bt = _ns.get("bolge_toplam")
pv = _ns.get("pivot")
assert bt["Ege"] == 280 and bt["Marmara"] == 350, "bolge_toplam içinde Ege=280, Marmara=350 olmalı."
assert pv.loc["Ege", "Kahve"] == 220 and pv.loc["Marmara", "Çay"] == 0, "pivot tablosunda Ege-Kahve=220 ve Marmara-Çay=0 (fill_value=0) olmalı."
`,
    },
  ],
  quiz: [
    {
      question: "pd.pivot_table() içinde kesişimi boş olan hücrelerin NaN yerine 0 görünmesi için hangi parametre eklenir?",
      options: ["fill_value=0", "dropna=True", "reset=0"],
      answer: 0,
      explanation: "fill_value=0 parametresi pivot tablosundaki boş kombinasyonları temiz şekilde 0 ile doldurur.",
    },
    {
      question: "İki farklı tabloyu ortak 'musteri_id' sütunu üzerinden yan yana birleştirmek için hangi fonksiyon kullanılır?",
      options: ["pd.merge()", "pd.describe()", "pd.to_datetime()"],
      answer: 0,
      explanation: "pd.merge() ortak anahtar sütun(lar) üzerinden tabloları birleştirir (Excel VLOOKUP / SQL JOIN gibi).",
    },
  ],
  jupyterHomework: {
    notebookName: "17_pandas_gruplama_pivot_merge.ipynb",
    intro:
      "Aşağıdaki CSV dosyalarını bilgisayarına indirip kendi Jupyter defterinde grup özetleri, pivot tablo ve merge pratiği yap:",
    downloads: [
      { label: "musteriler.csv", path: "./data/musteriler.csv" },
      { label: "siparisler_ocak.csv", path: "./data/siparisler_ocak.csv" },
    ],
    tasks: [
      "<code>17_pandas_gruplama_pivot_merge.ipynb</code> defterini oluştur ve Titanic veya Tips veri setini <code>pd.read_csv()</code> ile çek.",
      "Tips verisinde <code>groupby('day').agg({'total_bill': ['mean', 'sum'], 'tip': 'mean'})</code> çalıştırıp en yüksek bahşiş bırakılan günü bul.",
      "<code>pd.pivot_table(df, values='tip', index='day', columns='time', aggfunc='mean', margins=True)</code> ile gün ve öğün bazlı pivot tablo üret.",
      "Küçük iki örnek tablo (<code>urunler</code> ve <code>satislar</code>) tanımlayıp <code>pd.merge(..., how='left')</code> ile birleştir ve defteri kaydet.",
    ],
  },
};
