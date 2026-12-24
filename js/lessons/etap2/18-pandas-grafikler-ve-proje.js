export default {
  id: "18-pandas-grafikler-ve-proje",
  stage: 2,
  shortTitle: "Pandas Grafikleri (.plot)",
  title: "Pandas'ın Yerleşik Grafikleri ve Mini Veri Analizi",
  duration: "22 dk",
  summary:
    "Sayılar tek başına bazen hikâyeyi anlatmaz; bir grafik bin satır tabloya bedeldir! Pandas'ın tek satırlık .plot() özelliğiyle çubuk, çizgi, histogram, dağılım ve kutu grafiklerini doğrudan tarayıcıda çiz.",
  goals: [
    "df.plot() ile arka planda Matplotlib kullanarak tek satırda grafik çizmek",
    "Hangi veri sorusu için hangi grafik türünün (bar, line, hist, scatter, box) seçileceğini bilmek",
    "Başlık, eksen etiketi, ızgara ve renklerle grafikleri sunuma hazır hale getirmek",
    "Gruplama + Pivot + Grafik adımlarını tek bir mini analizde birleştirmek",
  ],
  blocks: [
    {
      type: "section",
      title: "1. Hangi Veri İçin Hangi Grafik?",
      html: `
        <p>Pandas, <code>.plot(kind=...)</code> metoduyla doğrudan DataFrame ve Series üzerinden grafik çizer (arka planda Matplotlib kullanır). Doğru grafik seçimi analizin kalitesini belirler:</p>
        <div class="table-wrap">
          <table class="data-table">
            <thead>
              <tr><th>Grafik Türü (<code>kind=</code>)</th><th>Ne Zaman Kullanılır?</th></tr>
            </thead>
            <tbody>
              <tr><td><code>"bar"</code> / <code>"barh"</code></td><td>Kategorileri kıyaslamak (ör. şehirlere göre toplam satış)</td></tr>
              <tr><td><code>"line"</code></td><td>Zaman içindeki değişimi görmek (ör. aylara göre ciro trendi)</td></tr>
              <tr><td><code>"hist"</code></td><td>Tek bir sayısal sütunun dağılımını görmek (ör. yaş veya not dağılımı)</td></tr>
              <tr><td><code>"scatter"</code></td><td>İki sayısal değişken arasındaki ilişkiyi görmek (ör. reklam bütçesi vs. satış)</td></tr>
              <tr><td><code>"box"</code></td><td>Medyanı, yayılımı ve aykırı (uç) değerleri yakalamak</td></tr>
            </tbody>
          </table>
        </div>
      `,
    },
    {
      type: "callout",
      variant: "info",
      title: "Tarayıcıda Canlı Grafik Çizimi!",
      html: `<p>Aşağıdaki <strong>▶ Çalıştır</strong> butonuna bastığında ilk seferde <code>matplotlib</code> birkaç saniyede tarayıcına yüklenir ve çizdiğin grafik hemen kod kutusunun altında <strong>gerçek görsel</strong> olarak belirir!</p>`,
    },
    {
      type: "playground",
      title: "Dene ve Gör: Çubuk (bar) ve Çizgi (line) Grafiği",
      code: `import pandas as pd
import matplotlib.pyplot as plt

aylik = pd.DataFrame({
    "ay": ["Oca", "Şub", "Mar", "Nis", "May", "Haz"],
    "satis": [120, 145, 138, 190, 225, 260],
    "maliyet": [80, 90, 88, 110, 125, 140]
}).set_index("ay")

# 1) Çizgi grafiği (trend)
ax = aylik.plot(kind="line", marker="o", figsize=(6.5, 3.6), title="Aylık Satış ve Maliyet Trendi")
ax.set_xlabel("Ay")
ax.set_ylabel("Bin TL")
ax.grid(True, alpha=0.3)
plt.tight_layout()`,
    },
    {
      type: "playground",
      title: "Dene ve Gör: Histogram (hist) ve Dağılım (scatter) Grafiği",
      code: `import numpy as np
import pandas as pd
import matplotlib.pyplot as plt

rng = np.random.default_rng(7)
reklam = rng.integers(10, 100, size=60)
satis = reklam * 2.4 + rng.normal(0, 25, size=60)

df = pd.DataFrame({"reklam_bin_tl": reklam, "satis_bin_tl": satis})

fig, axes = plt.subplots(1, 2, figsize=(9, 3.6))

# Sol: Histogram (dağılım)
df["satis_bin_tl"].plot(kind="hist", bins=12, ax=axes[0], color="#2563eb", edgecolor="white", title="Satış Dağılımı (Histogram)")
axes[0].set_xlabel("Satış (Bin TL)")

# Sağ: Scatter (ilişki)
df.plot(kind="scatter", x="reklam_bin_tl", y="satis_bin_tl", ax=axes[1], color="#d97706", title="Reklam vs. Satış İlişkisi")
axes[1].grid(True, alpha=0.3)

plt.tight_layout()`,
    },
    {
      type: "exercise",
      title: "Grupla ve Çubuk Grafik Çiz!",
      prompt: `
        <p>Verilen <code>satis_df</code> tablosunu kullanarak:</p>
        <ol>
          <li><code>kategori_ciro</code> değişkenine: <code>kategori</code> bazında toplam <code>tutar</code> değerlerini (<code>groupby("kategori")["tutar"].sum()</code>) hesaplayıp büyükten küçüğe sırala (<code>.sort_values(ascending=False)</code>).</li>
          <li><code>kategori_ciro.plot(kind="bar", title="Kategori Bazlı Ciro")</code> ile çubuk grafiğini çizdir (görsel çıktıyı aşağıda göreceksin!).</li>
        </ol>
      `,
      starterCode: `import pandas as pd
import matplotlib.pyplot as plt

satis_df = pd.DataFrame({
    "kategori": ["Elektronik", "Giyim", "Kitap", "Elektronik", "Giyim", "Ev"],
    "tutar": [5200, 1400, 650, 3800, 1900, 2400]
})

# 1) kategori_ciro serisini hesapla ve büyükten küçüğe sırala:
kategori_ciro = 

# 2) Çubuk grafiğini çiz:


plt.tight_layout()
print(kategori_ciro)`,
      hint: `<code>kategori_ciro = satis_df.groupby("kategori")["tutar"].sum().sort_values(ascending=False)</code> ve ardından <code>kategori_ciro.plot(kind="bar", title="Kategori Bazlı Ciro")</code> yazabilirsin.`,
      solution: `import pandas as pd
import matplotlib.pyplot as plt

satis_df = pd.DataFrame({
    "kategori": ["Elektronik", "Giyim", "Kitap", "Elektronik", "Giyim", "Ev"],
    "tutar": [5200, 1400, 650, 3800, 1900, 2400]
})

kategori_ciro = satis_df.groupby("kategori")["tutar"].sum().sort_values(ascending=False)
kategori_ciro.plot(kind="bar", title="Kategori Bazlı Ciro", color="#2563eb")
plt.ylabel("Toplam Ciro (TL)")
plt.tight_layout()
print(kategori_ciro)`,
      testCode: `
kc = _ns.get("kategori_ciro")
assert kc is not None and kc.index[0] == "Elektronik" and kc.iloc[0] == 9000, "kategori_ciro büyükten küçüğe sıralı olmalı ve en başta Elektronik (9000) yer almalı."
assert len(_images) >= 1, "En az bir grafik çizilmiş olmalı (kategori_ciro.plot(kind='bar'))."
`,
    },
  ],
  quiz: [
    {
      question: "İki sayısal değişken arasındaki ilişkiyi (ör. çalışma saati ile sınav notu) görmek için en uygun Pandas grafik türü hangisidir?",
      options: ['kind="scatter"', 'kind="pie"', 'kind="hist"'],
      answer: 0,
      explanation: "Scatter (saçılım) grafiği iki sayısal değişkenin birlikte nasıl değiştiğini (korelasyonu) gösterir.",
    },
    {
      question: "Tek bir sayısal sütunun değer dağılımını ve yoğunluğunu görmek için hangi grafik kullanılır?",
      options: ['kind="hist"', 'kind="scatter"', 'kind="line"'],
      answer: 0,
      explanation: "Histogram (hist), verileri aralıklara (bins) bölerek hangi değer aralığında kaç gözlem olduğunu gösterir.",
    },
  ],
  jupyterHomework: {
    notebookName: "18_pandas_grafikler_raporu.ipynb",
    intro:
      "Aşağıdaki <code>calisanlar_eksik.csv</code> dosyasını indirip (veya Tips verisiyle) kendi Jupyter Notebook'unda görsel bir analiz raporu hazırla:",
    downloads: [
      { label: "calisanlar_eksik.csv", path: "./data/calisanlar_eksik.csv" },
    ],
    tasks: [
      "<code>18_pandas_grafikler_raporu.ipynb</code> defterini oluştur ve Tips veri setini çek: <code>df = pd.read_csv('https://raw.githubusercontent.com/mwaskom/seaborn-data/master/tips.csv')</code>.",
      "<strong>Grafik 1 (Bar):</strong> Günlere göre ortalama hesap tutarını (<code>df.groupby('day')['total_bill'].mean().plot(kind='bar')</code>) çiz ve başlık ekle.",
      "<strong>Grafik 2 (Scatter):</strong> Hesap tutarı (<code>total_bill</code>) ile bahşiş (<code>tip</code>) arasındaki ilişkiyi <code>kind='scatter'</code> ile çiz.",
      "<strong>Grafik 3 (Hist &amp; Box):</strong> <code>df['total_bill'].plot(kind='hist', bins=20)</code> ve <code>df.boxplot(column='tip', by='day')</code> grafiklerini çiz; son hücreye Markdown ile 3 maddelik yönetici bulgunu yazıp defteri kaydet!",
    ],
  },
};
