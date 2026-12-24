export default {
  id: "22-coklu-tablolar-ve-birlestirme",
  stage: 2,
  shortTitle: "Çoklu Tablolar (merge & concat)",
  title: "Çoklu Tabloları Birleştirme (merge, concat) ve Uçtan Uca Veri Projesi",
  duration: "28 dk",
  summary:
    "Gerçek dünyada veriler asla tek bir dosyada gelmez! Aylık dosyaları pd.concat() ile alt alta eklemeyi, Müşteriler + Siparişler + Ürünler gibi çoklu tabloları pd.merge() (inner, left, right, outer) ile birleştirip kârlılık analizi yapmayı öğren.",
  goals: [
    "pd.concat() ile aynı yapıdaki aylık/bölgesel tabloları alt alta birleştirmek",
    "pd.merge() içindeki inner, left, right ve outer birleştirme türlerinin farkını net biçimde kavramak",
    "Anahtar sütun adları farklı olduğunda left_on ve right_on parametrelerini kullanmak",
    "3 farklı tabloyu (Siparişler + Müşteriler + Ürünler) zincirleme birleştirip ciro ve kâr analizi yapmak",
    "İndirilebilir 4 gerçek CSV dosyasıyla kendi bilgisayarında uçtan uca bir veri bilimi projesi tamamlamak",
  ],
  blocks: [
    {
      type: "section",
      title: "1. İki Farklı Birleştirme İhtiyacı: concat vs. merge",
      html: `
        <ul>
          <li><strong>Alt Alta Ekleme (<code>pd.concat</code>):</strong> Ocak ve Şubat satışları iki ayrı dosyada gelmiştir; sütunları aynıdır. <code>pd.concat([ocak, subat], ignore_index=True)</code> ile tek tablo yaparsın.</li>
          <li><strong>Anahtar Üzerinden Yan Yana Birleştirme (<code>pd.merge</code>):</strong> Sipariş tablosunda sadece <code>musteri_id</code> vardır, müşterinin adı ve şehri ise başka bir tablodadır. Ortak kimlik (<code>on="musteri_id"</code>) üzerinden iki tabloyu birleştirirsin.</li>
        </ul>
      `,
    },
    {
      type: "section",
      title: "2. merge Türleri: inner, left, right, outer",
      html: `
        <div class="table-wrap">
          <table class="data-table">
            <thead>
              <tr><th>Tür (<code>how=</code>)</th><th>Nasıl Çalışır?</th><th>Ne Zaman Kullanılır?</th></tr>
            </thead>
            <tbody>
              <tr><td><code>"inner"</code> (Varsayılan)</td><td>Sadece <strong>her iki tabloda da</strong> eşleşen kayıtları alır.</td><td>Yalnızca siparişi olan müşterileri incelemek istediğinde.</td></tr>
              <tr><td><code>"left"</code> (En Sık!)</td><td>Sol tablodaki <strong>tüm satırları</strong> korur, sağda karşılığı yoksa <code>NaN</code> koyar.</td><td>Hiç sipariş vermemiş müşterileri bile kaybetmeden görmek istediğinde!</td></tr>
              <tr><td><code>"right"</code></td><td>Sağ tablodaki tüm satırları korur.</td><td>Left join'in tersi.</td></tr>
              <tr><td><code>"outer"</code></td><td>İki tablodaki tüm kayıtları birleştirir (eşleşmeyenler <code>NaN</code>).</td><td>İki kaynak arasında kayıp kayıt/uyuşmazlık denetimi yaparken.</td></tr>
            </tbody>
          </table>
        </div>
        <p><strong>İpucu:</strong> İki tabloda anahtar sütunun adı farklıysa (ör. birinde <code>musteri_id</code>, diğerinde <code>id</code>), <code>pd.merge(sol, sag, left_on="musteri_id", right_on="id", how="left")</code> yazarsın.</p>
      `,
    },
    {
      type: "playground",
      title: "Dene ve Gör: inner vs. left Join Farkı (Sipariş Vermeyen Müşteriyi Yakala!)",
      code: `import pandas as pd

musteriler = pd.DataFrame({
    "musteri_id": [101, 102, 103],
    "ad": ["Ali", "Ayşe", "Burak (Hiç siparişi yok)"],
    "sehir": ["Ankara", "İstanbul", "İzmir"]
})

siparisler = pd.DataFrame({
    "siparis_id": [1, 2, 3],
    "musteri_id": [101, 102, 101],
    "tutar": [750, 220, 520]
})

print("--- INNER JOIN (Sadece eşleşenler) ---")
print(pd.merge(musteriler, siparisler, on="musteri_id", how="inner"))

print("\\n--- LEFT JOIN (Tüm müşteriler korunur, Burak NaN ile görünür!) ---")
sol_birlesik = pd.merge(musteriler, siparisler, on="musteri_id", how="left")
print(sol_birlesik)

print("\\nHiç sipariş vermeyenler:")
print(sol_birlesik[sol_birlesik["siparis_id"].isna()][["musteri_id", "ad"]])`,
    },
    {
      type: "playground",
      title: "Dene ve Gör: concat + 3 Tablolu Zincirleme Merge + Kâr Analizi",
      description:
        "Önce Ocak ve Şubat siparişlerini <code>concat</code> ile birleştiriyoruz, sonra <code>musteriler</code> ve <code>urunler</code> tablolarını <code>merge</code> ile ekleyip kategori bazlı kârı hesaplıyoruz:",
      code: `import pandas as pd

ocak = pd.DataFrame({"siparis_id": [1, 2], "musteri_id": [101, 102], "urun_id": ["P01", "P02"], "adet": [2, 1], "birim_fiyat": [750, 1250]})
subat = pd.DataFrame({"siparis_id": [3, 4], "musteri_id": [101, 103], "urun_id": ["P02", "P01"], "adet": [1, 3], "birim_fiyat": [1250, 750]})

musteriler = pd.DataFrame({"musteri_id": [101, 102, 103], "segment": ["VIP", "Standart", "VIP"]})
urunler = pd.DataFrame({"urun_id": ["P01", "P02"], "kategori": ["Ses", "Aksesuar"], "birim_maliyet": [420, 680]})

# 1. Aylık tabloları alt alta birleştir
tum_siparisler = pd.concat([ocak, subat], ignore_index=True)

# 2. Müşteri ve Ürün tablolarını zincirleme merge et
tam_tablo = (
    tum_siparisler
    .merge(musteriler, on="musteri_id", how="left")
    .merge(urunler, on="urun_id", how="left")
)

# 3. Ciro ve Kâr sütunlarını türet
tam_tablo["ciro"] = tam_tablo["adet"] * tam_tablo["birim_fiyat"]
tam_tablo["kar"] = tam_tablo["adet"] * (tam_tablo["birim_fiyat"] - tam_tablo["birim_maliyet"])

print(tam_tablo[["siparis_id", "segment", "kategori", "ciro", "kar"]])
print("\\nSegment Bazlı Toplam Kâr:")
print(tam_tablo.groupby("segment")["kar"].sum())`,
    },
    {
      type: "exercise",
      title: "İki Aylık Siparişi ve Ürün Maliyetini Birleştir",
      prompt: `
        <p>Verilen <code>ocak</code>, <code>subat</code> ve <code>urunler</code> tablolarını kullanarak:</p>
        <ol>
          <li><code>tum_siparisler</code> değişkenine <code>ocak</code> ve <code>subat</code> tablolarını <code>pd.concat(..., ignore_index=True)</code> ile alt alta birleştir.</li>
          <li><code>birlesik</code> değişkenine <code>tum_siparisler</code> ile <code>urunler</code> tablosunu <code>urun_id</code> üzerinden <code>how="left"</code> ile <code>pd.merge()</code> et.</li>
          <li><code>birlesik["kar"]</code> sütununu <code>birlesik["adet"] * (birlesik["fiyat"] - birlesik["maliyet"])</code> formülüyle hesapla.</li>
          <li><code>toplam_kar</code> değişkenine <code>birlesik["kar"].sum()</code> sonucunu ata.</li>
        </ol>
      `,
      starterCode: `import pandas as pd

ocak = pd.DataFrame({"urun_id": ["U1", "U2"], "adet": [2, 1], "fiyat": [100, 250]})
subat = pd.DataFrame({"urun_id": ["U1", "U3"], "adet": [3, 2], "fiyat": [100, 150]})
urunler = pd.DataFrame({"urun_id": ["U1", "U2", "U3"], "maliyet": [60, 150, 90]})

tum_siparisler = 
birlesik = 

# kar sütunu ve toplam_kar:
toplam_kar = 

print(birlesik)
print("Toplam Kâr:", toplam_kar)`,
      hint: `<code>tum_siparisler = pd.concat([ocak, subat], ignore_index=True)</code>, <code>birlesik = pd.merge(tum_siparisler, urunler, on="urun_id", how="left")</code>, <code>birlesik["kar"] = birlesik["adet"] * (birlesik["fiyat"] - birlesik["maliyet"])</code>.`,
      solution: `import pandas as pd

ocak = pd.DataFrame({"urun_id": ["U1", "U2"], "adet": [2, 1], "fiyat": [100, 250]})
subat = pd.DataFrame({"urun_id": ["U1", "U3"], "adet": [3, 2], "fiyat": [100, 150]})
urunler = pd.DataFrame({"urun_id": ["U1", "U2", "U3"], "maliyet": [60, 150, 90]})

tum_siparisler = pd.concat([ocak, subat], ignore_index=True)
birlesik = pd.merge(tum_siparisler, urunler, on="urun_id", how="left")
birlesik["kar"] = birlesik["adet"] * (birlesik["fiyat"] - birlesik["maliyet"])
toplam_kar = birlesik["kar"].sum()

print(birlesik)
print("Toplam Kâr:", toplam_kar)`,
      testCode: `
assert len(_ns.get("tum_siparisler")) == 4, "tum_siparisler concat sonrası 4 satır olmalı."
b = _ns.get("birlesik")
assert "maliyet" in b.columns and "kar" in b.columns, "birlesik tablosunda maliyet ve kar sütunları bulunmalı."
assert _ns.get("toplam_kar") == 420, "toplam_kar 420 olmalı (80 + 100 + 120 + 120)."
`,
    },
  ],
  quiz: [
    {
      question: "Aynı sütunlara sahip 'ocak.csv' ve 'subat.csv' tablolarını alt alta tek tabloda toplamak için hangisi kullanılır?",
      options: ["pd.concat([ocak, subat], ignore_index=True)", "pd.merge(ocak, subat)", "df.pivot_table()"],
      answer: 0,
      explanation: "Aynı yapıdaki tabloları satır bazında alt alta eklemek için pd.concat() kullanılır.",
    },
    {
      question: "Sol tablodaki hiçbir kaydı kaybetmeden (sağda eşleşmesi olmasa bile NaN bırakarak) birleştirme yapmak için hangi merge türü seçilir?",
      options: ['how="inner"', 'how="left"', 'how="right"'],
      answer: 1,
      explanation: 'how="left" sol tablonun tamamını korur; bu sayede örneğin hiç sipariş vermemiş müşterileri de tespit edebilirsin.',
    },
  ],
  jupyterHomework: {
    notebookName: "22_coklu_tablo_projesi.ipynb",
    intro:
      "Büyük Etap 2 Projesi! Aşağıdaki <strong>4 gerçek CSV dosyasını bilgisayarına indir</strong>, Jupyter Notebook klasörüne koy ve uçtan uca çoklu tablo analizi yap:",
    downloads: [
      { label: "musteriler.csv", path: "./data/musteriler.csv" },
      { label: "urunler.csv", path: "./data/urunler.csv" },
      { label: "siparisler_ocak.csv", path: "./data/siparisler_ocak.csv" },
      { label: "siparisler_subat.csv", path: "./data/siparisler_subat.csv" },
    ],
    tasks: [
      "Yukarıdaki 4 CSV dosyasını indirip <code>22_coklu_tablo_projesi.ipynb</code> ile aynı klasöre koy ve hepsini <code>pd.read_csv()</code> ile oku.",
      "<code>siparisler_ocak</code> ve <code>siparisler_subat</code> tablolarını <code>pd.concat(..., ignore_index=True)</code> ile birleştir; <code>tarih</code> sütununu <code>pd.to_datetime()</code> yap.",
      "Birleşik sipariş tablosuna önce <code>musteriler</code> (<code>musteri_id</code>), sonra <code>urunler</code> (<code>urun_id</code>) tablosunu <code>pd.merge(..., how='left')</code> ile ekle; ayrıca <code>musteriler</code> tablosunu sola koyarak <strong>hiç sipariş vermemiş müşteriyi</strong> (<code>left join</code> + <code>isna()</code>) yakala!",
      "<code>ciro</code> ve <code>kar</code> sütunlarını hesapla; <code>pd.pivot_table()</code> ile <strong>Şehir × Kategori</strong> kâr tablosunu çıkar ve Seaborn/Matplotlib ile en kârlı kategorileri görselleştirip defteri kaydet!",
    ],
  },
};
