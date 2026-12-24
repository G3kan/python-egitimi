export default {
  id: "15-pandas-ilk-temizlik-duzenleme",
  stage: 2,
  shortTitle: "İlk Temizlik & Sütun Düzenleme",
  title: "İlk Temizlik Aşamaları: Sütun Adı Değiştirme, Tekrarlar ve Düzenleme",
  duration: "22 dk",
  summary:
    "Gerçek veriler hiçbir zaman temiz gelmez! Sütun adlarını düzenlemeyi, tekrar eden satırları temizlemeyi, dağınık metinleri standartlaştırmayı ve tabloyu sıralamayı öğren.",
  goals: [
    "df.rename(columns={...}) ile seçili sütun adlarını değiştirmek",
    "Tüm sütun adlarını tek satırda temiz ve standart hale (snake_case) getirmek",
    "Tekrar eden (duplicate) satırları .duplicated() ile tespit edip .drop_duplicates() ile silmek",
    "Gereksiz sütunları .drop() ile çıkarmak ve .reset_index(drop=True) ile indeksi yenilemek",
    ".str metotlarıyla metin sütunlarını temizleyip .sort_values() ile sıralamak",
  ],
  blocks: [
    {
      type: "section",
      title: "1. Sütun Adlarını Düzenleme (.rename ve Toplu Standartlaştırma)",
      html: `
        <p>Excel veya anketlerden gelen sütun adları genelde boşluklu, büyük-küçük harf karışık veya uzun olur: <code>" Müşteri Adı "</code>, <code>"Satis Tutari (TL)"</code>. Kod yazarken zorlanmamak için ilk iş sütun adlarını düzenlemektir:</p>
        <ul>
          <li><strong>Tek tek değiştirme:</strong> <code>df = df.rename(columns={"Eski Ad": "yeni_ad"})</code></li>
          <li><strong>Hepsini tek seferde temizleme:</strong> <code>df.columns = df.columns.str.strip().str.lower().str.replace(" ", "_")</code></li>
        </ul>
      `,
    },
    {
      type: "callout",
      variant: "warning",
      title: "Önemli Alışkanlık: Atama Yapmayı Unutma!",
      html: `<p>Pandas'ta <code>df.rename(...)</code>, <code>df.drop(...)</code> veya <code>df.drop_duplicates()</code> gibi metotlar varsayılan olarak <strong>yeni bir tablo döndürür</strong>, orijinali değiştirmez! Değişikliğin kalıcı olması için mutlaka <code>df = df.rename(...)</code> şeklinde yeniden atama yap.</p>`,
    },
    {
      type: "section",
      title: "2. Tekrar Eden Satırlar, Gereksiz Sütunlar ve Metin Temizliği",
      html: `
        <ul>
          <li><code>df.duplicated().sum()</code> → Birebir aynı kaç kopya satır olduğunu sayar.</li>
          <li><code>df = df.drop_duplicates()</code> → Kopya satırları temizler (belirli sütuna göre: <code>subset=["id"]</code>).</li>
          <li><code>df = df.drop(columns=["gereksiz_sutun"])</code> → İstenmeyen sütunu kaldırır.</li>
          <li><code>df["sehir"] = df["sehir"].str.strip().str.title()</code> → Tüm sütundaki metinleri tek seferde temizler.</li>
          <li><code>df = df.sort_values("tutar", ascending=False).reset_index(drop=True)</code> → Büyükten küçüğe sıralayıp satır indekslerini 0, 1, 2... diye sıfırlar.</li>
        </ul>
      `,
    },
    {
      type: "playground",
      title: "Dene ve Gör: Kirli Bir Tabloyu Baştan Sona Temizle",
      code: `import pandas as pd

ham_df = pd.DataFrame({
    " Musteri Adi ": ["  ali ", "AYŞE", "  ali ", "mehmet"],
    "Sehir": ["ankara ", " İSTANBUL", "ankara ", "izmir"],
    "Tutar (TL)": ["150 TL", "320 TL", "150 TL", "210 TL"],
    "Bos_Not": ["-", "-", "-", "-"]
})

print("--- HAM TABLO ---")
print(ham_df)

# 1. Sütun adlarını standartlaştır ve sadeleştir
df = ham_df.copy()
df.columns = df.columns.str.strip().str.lower().str.replace(" ", "_")
df = df.rename(columns={"tutar_(tl)": "tutar", "musteri_adi": "musteri"})

# 2. Gereksiz sütunu sil
df = df.drop(columns=["bos_not"])

# 3. Metin sütunlarını temizle ve tutarı sayıya çevir
df["musteri"] = df["musteri"].str.strip().str.title()
df["sehir"] = df["sehir"].str.strip().str.title()
df["tutar"] = df["tutar"].str.replace(" TL", "", regex=False).astype(float)

# 4. Tekrar eden satırları sil, büyükten küçüğe sırala ve indeksi sıfırla
print("\\nTekrar eden satır sayısı:", df.duplicated().sum())
df = df.drop_duplicates().sort_values("tutar", ascending=False).reset_index(drop=True)

# 5. Yeni sütun (feature) türet: KDV dahil tutar
df["kdv_dahil"] = df["tutar"] * 1.20

print("\\n--- TEMİZLENMİŞ TABLO ---")
print(df)`,
    },
    {
      type: "exercise",
      title: "Ürün Tablosunu Temizle ve Düzenle",
      prompt: `
        <p>Verilen <code>ham</code> tablosu üzerinde şu temizlik adımlarını uygulayıp sonucu <code>temiz_df</code> değişkenine kaydet:</p>
        <ol>
          <li><code>"Urun Adi"</code> sütununu <code>"urun"</code>, <code>"Fiyat_TL"</code> sütununu <code>"fiyat"</code> olarak yeniden adlandır.</li>
          <li><code>"gecici"</code> sütununu sil (<code>drop</code>).</li>
          <li><code>urun</code> sütunundaki baş/son boşlukları silip küçük harfe çevir (<code>.str.strip().str.lower()</code>).</li>
          <li>Tekrar eden satırları sil (<code>drop_duplicates()</code>), <code>fiyat</code> sütununa göre artan sırada (<code>sort_values("fiyat")</code>) sırala ve indeksi sıfırla (<code>reset_index(drop=True)</code>).</li>
        </ol>
      `,
      starterCode: `import pandas as pd

ham = pd.DataFrame({
    "Urun Adi": ["  Kalem ", "Defter", "  Kalem ", "Silgi "],
    "Fiyat_TL": [25, 60, 25, 15],
    "gecici": [1, 2, 1, 3]
})

temiz_df = ham.copy()
# Temizlik adımlarını buraya yaz:


print(temiz_df)`,
      hint: `Sırayla: <code>temiz_df = temiz_df.rename(columns={"Urun Adi": "urun", "Fiyat_TL": "fiyat"})</code>, <code>temiz_df = temiz_df.drop(columns=["gecici"])</code>, <code>temiz_df["urun"] = temiz_df["urun"].str.strip().str.lower()</code>, <code>temiz_df = temiz_df.drop_duplicates().sort_values("fiyat").reset_index(drop=True)</code>.`,
      solution: `import pandas as pd

ham = pd.DataFrame({
    "Urun Adi": ["  Kalem ", "Defter", "  Kalem ", "Silgi "],
    "Fiyat_TL": [25, 60, 25, 15],
    "gecici": [1, 2, 1, 3]
})

temiz_df = ham.copy()
temiz_df = temiz_df.rename(columns={"Urun Adi": "urun", "Fiyat_TL": "fiyat"})
temiz_df = temiz_df.drop(columns=["gecici"])
temiz_df["urun"] = temiz_df["urun"].str.strip().str.lower()
temiz_df = temiz_df.drop_duplicates().sort_values("fiyat").reset_index(drop=True)

print(temiz_df)`,
      testCode: `
import pandas as pd
df = _ns.get("temiz_df")
assert list(df.columns) == ["urun", "fiyat"], "Sütun adları tam olarak ['urun', 'fiyat'] olmalı (gecici silinmeli)."
assert len(df) == 3, "Tekrar eden satır silindikten sonra 3 satır kalmalı."
assert list(df["urun"]) == ["silgi", "kalem", "defter"], "urun sütunu temizlenmeli ve fiyata göre artan sıralanmalı: ['silgi', 'kalem', 'defter']."
assert list(df.index) == [0, 1, 2], "İndeksler reset_index(drop=True) ile [0, 1, 2] olmalı."
`,
    },
  ],
  quiz: [
    {
      question: "Pandas'ta df.drop(columns=['not']) yazıp değişkene atamazsak ne olur?",
      options: [
        "df kalıcı olarak değişir",
        "Orijinal df değişmez; değişiklik için df = df.drop(...) ataması gerekir",
        "Hata verir",
      ],
      answer: 1,
      explanation: "Pandas metotlarının çoğu güvenli şekilde yeni bir DataFrame döndürür; orijinali değiştirmek için tekrar df'ye atama yapılır.",
    },
    {
      question: "Tekrar eden satırları sildikten sonra satır numaralarının 0, 1, 2... diye düzgün gitmesi için hangisi kullanılır?",
      options: ["df.reset_index(drop=True)", "df.head()", "df.dtypes"],
      answer: 0,
      explanation: "drop=True parametresi eski bozuk indekslerin yeni bir sütun olarak tabloya eklenmesini engeller.",
    },
  ],
  jupyterHomework: {
    notebookName: "15_pandas_ilk_temizlik.ipynb",
    intro:
      "Aşağıdaki <code>kirli_satislar.csv</code> dosyasını bilgisayarına indir ve kendi Jupyter defterinde baştan sona temizlik boru hattı (pipeline) kur:",
    downloads: [
      { label: "kirli_satislar.csv", path: "./data/kirli_satislar.csv" },
    ],
    tasks: [
      "<code>15_pandas_ilk_temizlik.ipynb</code> defterini oluştur ve Markdown başlığını ekle.",
      "İçinde en az 2 tekrar eden satır, boşluklu sütun adları ve <code>'120 TL'</code> formatında kirli fiyatlar olan 7 satırlık kendi örnek DataFrame'ini oluştur.",
      "Sütun adlarını tek satırda standartlaştır, metinleri temizle, fiyatları sayıya çevir ve tekrarları sil.",
      "Temizlenmiş tabloyu <code>df.to_csv('temiz_veri.csv', index=False)</code> ile bilgisayarına temiz bir CSV dosyası olarak kaydet!",
    ],
  },
};
