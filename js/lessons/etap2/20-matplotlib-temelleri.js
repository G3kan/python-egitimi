export default {
  id: "20-matplotlib-temelleri",
  stage: 2,
  shortTitle: "Matplotlib ile Grafik Tasarımı",
  title: "Matplotlib Temelleri: Figure, Axes, Subplots ve Özelleştirme",
  duration: "22 dk",
  summary:
    "Python görselleştirme dünyasının temel motoru Matplotlib'i öğren! Figure ve Axes anatomisini, yan yana çoklu grafik (subplots) kurmayı, açıklama eklemeyi ve grafikleri yüksek çözünürlükte kaydetmeyi uygula.",
  goals: [
    "import matplotlib.pyplot as plt standardını ve Figure / Axes yapısını kavramak",
    "fig, ax = plt.subplots() modern nesne yönelimli yaklaşımıyla grafik çizmek",
    "Başlık, eksen etiketi, lejant (legend), renk, çizgi stili ve ızgara (grid) özelleştirmek",
    "Çoklu grafik paneli (subplots(1, 2) / (2, 2)) oluşturmak ve annotate() ile önemli noktayı vurgulamak",
    "plt.savefig('grafik.png', dpi=300) ile sunuma hazır görsel kaydetmek",
  ],
  blocks: [
    {
      type: "section",
      title: "1. Matplotlib Anatomisi: Figure (Tuval) ve Axes (Grafik)",
      html: `
        <p>Matplotlib'i bir ressamın çalışması gibi düşünebilirsin:</p>
        <ul>
          <li><strong><code>Figure (fig)</code>:</strong> Tüm resim tuvalidir (boyutunu <code>figsize=(genislik, yukseklik)</code> ile belirleriz).</li>
          <li><strong><code>Axes (ax)</code>:</strong> Tuvalin üzerindeki gerçek grafik alanıdır (X ekseni, Y ekseni, başlık ve çizimler buradadır). Tek bir tuvalde 1, 2 veya 4 farklı <code>Axes</code> olabilir!</li>
        </ul>
        <p>Bu yüzden en temiz ve profesyonel başlangıç her zaman <code>fig, ax = plt.subplots()</code> satırıdır.</p>
      `,
    },
    {
      type: "playground",
      title: "Dene ve Gör: Özelleştirilmiş Çizgi Grafiği + Önemli Noktayı Vurgulama",
      code: `import matplotlib.pyplot as plt

aylar = ["Oca", "Şub", "Mar", "Nis", "May", "Haz"]
web_satis = [42, 48, 55, 78, 72, 95]
magaza_satis = [60, 58, 62, 65, 63, 70]

fig, ax = plt.subplots(figsize=(7, 3.8))

ax.plot(aylar, web_satis, marker="o", linewidth=2.5, color="#2563eb", label="Web Satış")
ax.plot(aylar, magaza_satis, marker="s", linestyle="--", linewidth=2, color="#d97706", label="Mağaza Satış")

# Zirve noktaya açıklama oku ekle
ax.annotate(
    "Rekor Ay (95K)",
    xy=("Haz", 95),
    xytext=("Nis", 92),
    arrowprops={"arrowstyle": "->", "color": "#16a34a"},
    fontweight="bold",
    color="#16a34a"
)

ax.set_title("Web vs. Mağaza Aylık Satış Karşılaştırması", fontsize=12, fontweight="bold")
ax.set_xlabel("Aylar")
ax.set_ylabel("Satış (Bin TL)")
ax.grid(True, linestyle=":", alpha=0.5)
ax.legend()

plt.tight_layout()`,
    },
    {
      type: "section",
      title: "2. Çoklu Grafik Paneli (Subplots) ve Kaydetme (savefig)",
      html: `
        <p>Birden fazla grafiği tek bir raporda yan yana göstermek için <code>fig, axes = plt.subplots(1, 2, figsize=(9, 3.8))</code> yazarız. Sol grafik <code>axes[0]</code>, sağ grafik <code>axes[1]</code> olur.</p>
        <p>Kendi bilgisayarında (Jupyter'da) çizdiğin grafiği yüksek kalitede sunumuna eklemek için son satıra <code>fig.savefig("satis_raporu.png", dpi=300, bbox_inches="tight")</code> eklemen yeterlidir.</p>
      `,
    },
    {
      type: "playground",
      title: "Dene ve Gör: 1x2 Subplots (Yatay Çubuk + Saçılım Grafiği)",
      code: `import numpy as np
import matplotlib.pyplot as plt

sehirler = ["İstanbul", "Ankara", "İzmir", "Bursa"]
ciro = [420, 290, 240, 165]

rng = np.random.default_rng(10)
calisma_saat = rng.uniform(1, 10, 35)
sinav_notu = np.clip(35 + calisma_saat * 6.2 + rng.normal(0, 6, 35), 0, 100)

fig, axes = plt.subplots(1, 2, figsize=(9.2, 3.8))

# Sol: Yatay çubuk grafiği (barh)
axes[0].barh(sehirler, ciro, color=["#2563eb", "#3b82f6", "#60a5fa", "#93c5fd"])
axes[0].invert_yaxis()  # En yüksek değer üstte görünsün
axes[0].set_title("Şehirlere Göre Ciro")
axes[0].set_xlabel("Bin TL")

# Sağ: Saçılım (scatter) grafiği
axes[1].scatter(calisma_saat, sinav_notu, color="#d97706", alpha=0.8, edgecolors="white")
axes[1].set_title("Çalışma Saati vs. Sınav Notu")
axes[1].set_xlabel("Haftalık Çalışma (Saat)")
axes[1].set_ylabel("Sınav Notu")
axes[1].grid(True, alpha=0.3)

plt.tight_layout()`,
    },
    {
      type: "exercise",
      title: "Matplotlib ile Başlıklı ve Etiketli Çubuk Grafik Çiz",
      prompt: `
        <p><code>fig, ax = plt.subplots()</code> kullanarak <code>urunler</code> ve <code>satislar</code> listelerinden bir çubuk grafiği (<code>ax.bar</code>) çiz:</p>
        <ol>
          <li>Grafiğe bir başlık ekle: <code>ax.set_title("Ürün Satışları")</code></li>
          <li>Y eksenine etiket ekle: <code>ax.set_ylabel("Adet")</code></li>
          <li>Izgara çizgilerini aç: <code>ax.grid(True, axis="y", alpha=0.3)</code></li>
        </ol>
      `,
      starterCode: `import matplotlib.pyplot as plt

urunler = ["Kahve", "Çay", "Limonata", "Sandviç"]
satislar = [140, 190, 95, 115]

fig, ax = plt.subplots(figsize=(6.5, 3.6))

# Çubuk grafiği, başlık, y-eksen etiketi ve ızgarayı buraya yaz:


plt.tight_layout()`,
      hint: `<code>ax.bar(urunler, satislar, color="#2563eb")</code>, <code>ax.set_title("Ürün Satışları")</code>, <code>ax.set_ylabel("Adet")</code> ve <code>ax.grid(True, axis="y", alpha=0.3)</code>.`,
      solution: `import matplotlib.pyplot as plt

urunler = ["Kahve", "Çay", "Limonata", "Sandviç"]
satislar = [140, 190, 95, 115]

fig, ax = plt.subplots(figsize=(6.5, 3.6))
ax.bar(urunler, satislar, color="#2563eb")
ax.set_title("Ürün Satışları")
ax.set_ylabel("Adet")
ax.grid(True, axis="y", alpha=0.3)

plt.tight_layout()`,
      testCode: `
ax = _ns.get("ax")
assert ax is not None, "fig, ax = plt.subplots() ile ax değişkeni tanımlı olmalı."
assert len(ax.patches) == 4, "4 ürün için ax.bar() ile 4 çubuk çizilmiş olmalı."
assert ax.get_title() != "", "Grafiğe ax.set_title(...) ile başlık eklemelisin."
assert ax.get_ylabel() != "", "Grafiğe ax.set_ylabel(...) ile Y eksen etiketi eklemelisin."
assert len(_images) >= 1, "Grafik çizilmiş olmalı."
`,
    },
  ],
  quiz: [
    {
      question: "Matplotlib'de Figure ve Axes arasındaki ilişki nedir?",
      options: [
        "Figure tüm tuvaldir; Axes ise bu tuval içindeki tekil grafik alanıdır",
        "İkisi de aynı şeydir",
        "Axes sadece pasta grafiklerinde kullanılır",
      ],
      answer: 0,
      explanation: "Tek bir Figure (tuval) içine plt.subplots() ile bir veya birden fazla Axes (grafik) yerleştirebilirsin.",
    },
    {
      question: "Çizdiğin grafiği sunumda bulanık çıkmaması için yüksek çözünürlükle PNG olarak kaydetmek için hangisi kullanılır?",
      options: [
        'fig.savefig("grafik.png", dpi=300, bbox_inches="tight")',
        'plt.print("grafik.png")',
        'ax.to_csv("grafik.png")',
      ],
      answer: 0,
      explanation: 'savefig() ile dpi=300 vermek baskı/sunum kalitesinde net bir görsel üretir; bbox_inches="tight" ise kenar etiketlerinin kesilmesini önler.',
    },
  ],
  jupyterHomework: {
    notebookName: "20_matplotlib_temelleri.ipynb",
    intro:
      "Aşağıdaki <code>aylik_magaza_satis.csv</code> dosyasını bilgisayarına indir ve kendi Jupyter defterinde 2x2'lik bir Matplotlib gösterge paneli (dashboard) tasarla:",
    downloads: [
      { label: "aylik_magaza_satis.csv", path: "./data/aylik_magaza_satis.csv" },
    ],
    tasks: [
      "<code>aylik_magaza_satis.csv</code> dosyasını indir, <code>20_matplotlib_temelleri.ipynb</code> defterinde <code>df = pd.read_csv('aylik_magaza_satis.csv')</code> ile oku.",
      "<code>fig, axes = plt.subplots(2, 2, figsize=(11, 7))</code> ile 4'lü bir grafik paneli oluştur.",
      "Sol üstte <code>web_satis</code> ve <code>magaza_satis</code> çizgi grafiği (lejant + Aralık ayına <code>annotate</code> ok işareti!), sağ üstte aylara göre <code>musteri_sayisi</code> çubuk grafiği, sol altta <code>reklam_butcesi</code> vs. <code>web_satis</code> scatter grafiği, sağ altta <code>web_satis</code> histogramı çiz.",
      "<code>fig.suptitle('2025 Yıllık Satış Paneli', fontsize=14)</code> ekleyip <code>fig.savefig('yillik_satis_paneli.png', dpi=300, bbox_inches='tight')</code> ile bilgisayarına kaydet ve oluşan PNG'yi incele!",
    ],
  },
};
