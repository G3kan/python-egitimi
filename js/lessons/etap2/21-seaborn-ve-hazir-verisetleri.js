export default {
  id: "21-seaborn-ve-hazir-verisetleri",
  stage: 2,
  shortTitle: "Seaborn & Hazır Veri Setleri",
  title: "Seaborn ve Hazır Veri Setleri ile Profesyonel Veri Görselleştirme",
  duration: "25 dk",
  summary:
    "Daha az kodla yayın kalitesinde istatistiksel grafikler çiz! Seaborn'un hazır veri setlerini (tips, penguins, titanic, iris), hue/style kırılımlarını ve korelasyon ısı haritasını (heatmap) öğren.",
  goals: [
    "Seaborn'un Matplotlib üzerine kurulu, Pandas DataFrame dostu yapısını kavramak",
    "sns.load_dataset() ile hazır gerçek veri setlerini (tips, penguins, titanic, iris) tanımak",
    "sns.set_theme() ile tek satırda profesyonel görünüm ve renk paleti uygulamak",
    "histplot(kde=True), boxplot, violinplot, scatterplot(hue=..., size=...), barplot ve heatmap kullanmak",
    "Korelasyon matrisini (df.corr()) heatmap ile görselleştirip yorumlamak",
  ],
  blocks: [
    {
      type: "section",
      title: "1. Neden Seaborn? ve Hazır Veri Setleri (sns.load_dataset)",
      html: `
        <p><strong>Seaborn</strong> (<code>import seaborn as sns</code>), arka planda Matplotlib kullanan ama <strong>doğrudan Pandas DataFrame'lerle çalışan</strong> çok şık bir istatistiksel görselleştirme kütüphanesidir. Matplotlib'de 15 satırda yapılan gruplu renkli grafikleri Seaborn'da <code>hue="sutun"</code> ekleyerek <strong>tek satırda</strong> çizersin!</p>
        <p>Üstelik pratik yapman için içinde dünyaca ünlü <strong>hazır veri setleri</strong> gelir (bilgisayarında/Jupyter'da <code>sns.load_dataset("...")</code> ile tek satırda iner):</p>
        <ul>
          <li><code>sns.load_dataset("tips")</code> → Restoran hesapları, bahşişler, gün, öğün ve kişi sayısı (244 satır)</li>
          <li><code>sns.load_dataset("penguins")</code> → Antarktika penguen türlerinin gaga, yüzgeç ve kütle ölçümleri (344 satır)</li>
          <li><code>sns.load_dataset("titanic")</code> → Titanic yolcularının hayatta kalma, sınıf, yaş ve bilet verisi (891 satır)</li>
          <li><code>sns.load_dataset("iris")</code> → 3 süsen çiçeği türünün yaprak ölçümleri (150 satır — makine öğrenmesi klasiği!)</li>
        </ul>
      `,
    },
    {
      type: "callout",
      variant: "info",
      title: "Tarayıcı Notu",
      html: `<p>Tarayıcı güvenlik kuralları (CORS) sebebiyle bu sayfadaki canlı örneklerde <code>tips</code> ve <code>penguins</code> veri setlerinin gerçek yapısındaki veri tablolarını doğrudan oluşturuyoruz. Kendi bilgisayarındaki <strong>Jupyter Notebook</strong>'ta ise tek satırda <code>df = sns.load_dataset("tips")</code> yazarak tam veri setlerini anında çekebilirsin!</p>`,
    },
    {
      type: "playground",
      title: "Dene ve Gör: Seaborn Teması + hue & size ile Çok Değişkenli Scatter & Boxplot",
      description:
        "İlk çalıştırmada <code>seaborn</code> tarayıcıya yüklenecek (birkaç saniye sürebilir). Ardından tek satırlık <code>hue</code> gücünü izle!",
      code: `import numpy as np
import pandas as pd
import seaborn as sns
import matplotlib.pyplot as plt

sns.set_theme(style="whitegrid", palette="Set2")

# Gerçek 'tips' veri seti yapısında örnek veri
rng = np.random.default_rng(42)
n = 90
ogun = rng.choice(["Öğle", "Akşam"], size=n, p=[0.4, 0.6])
gun = rng.choice(["Per", "Cum", "Cmt", "Paz"], size=n)
kisi = rng.integers(1, 6, size=n)
hesap = np.round(rng.uniform(10, 42, size=n) + (ogun == "Akşam") * 6 + kisi * 2.2, 2)
bahsis = np.round(hesap * rng.uniform(0.11, 0.21, size=n), 2)

tips = pd.DataFrame({
    "hesap": hesap,
    "bahsis": bahsis,
    "ogun": ogun,
    "gun": gun,
    "kisi": kisi
})

fig, axes = plt.subplots(1, 2, figsize=(9.6, 3.9))

# 1) 4 değişken tek grafikte: X=hesap, Y=bahsis, Renk=ogun, Boyut=kisi!
sns.scatterplot(data=tips, x="hesap", y="bahsis", hue="ogun", size="kisi", alpha=0.85, ax=axes[0])
axes[0].set_title("Hesap vs. Bahşiş (Öğün & Kişi Sayısı)")

# 2) Gün ve öğüne göre hesap dağılımı (Boxplot)
sns.boxplot(data=tips, x="gun", y="hesap", hue="ogun", order=["Per", "Cum", "Cmt", "Paz"], ax=axes[1])
axes[1].set_title("Günlere Göre Hesap Dağılımı")

plt.tight_layout()`,
    },
    {
      type: "section",
      title: "2. Dağılım (histplot + KDE) ve Korelasyon Isı Haritası (heatmap)",
      html: `
        <p>Bir veri setindeki sayısal sütunların birbiriyle ne kadar güçlü ilişkili olduğunu görmenin en hızlı yolu <strong>korelasyon matrisini</strong> (<code>df.corr(numeric_only=True)</code>) <code>sns.heatmap(..., annot=True, cmap="coolwarm")</code> ile çizmektir:</p>
        <ul>
          <li><strong>+1'e yakınsa:</strong> Güçlü pozitif ilişki (biri artarken diğeri de artar).</li>
          <li><strong>-1'e yakınsa:</strong> Güçlü negatif ilişki (biri artarken diğeri azalır).</li>
          <li><strong>0 civarıysa:</strong> Doğrusal ilişki yok.</li>
        </ul>
      `,
    },
    {
      type: "playground",
      title: "Dene ve Gör: histplot(kde=True) ve Korelasyon Isı Haritası (heatmap)",
      code: `import numpy as np
import pandas as pd
import seaborn as sns
import matplotlib.pyplot as plt

sns.set_theme(style="whitegrid")

# Penguen ölçümleri benzeri çok değişkenli veri
rng = np.random.default_rng(7)
yuzgec = rng.normal(200, 14, 80)
kutle = yuzgec * 24 - 600 + rng.normal(0, 260, 80)
gaga_boy = yuzgec * 0.22 + rng.normal(0, 3.5, 80)
gaga_derinlik = 24 - yuzgec * 0.03 + rng.normal(0, 1.4, 80)

df = pd.DataFrame({
    "yuzgec_mm": yuzgec,
    "kutle_g": kutle,
    "gaga_boy": gaga_boy,
    "gaga_derinlik": gaga_derinlik
})

fig, axes = plt.subplots(1, 2, figsize=(9.4, 3.9))

# Sol: Histogram + Yoğunluk eğrisi (KDE)
sns.histplot(data=df, x="kutle_g", kde=True, bins=15, color="#2563eb", ax=axes[0])
axes[0].set_title("Vücut Kütlesi Dağılımı (Hist + KDE)")

# Sağ: Korelasyon Isı Haritası
corr = df.corr(numeric_only=True)
sns.heatmap(corr, annot=True, fmt=".2f", cmap="coolwarm", vmin=-1, vmax=1, ax=axes[1])
axes[1].set_title("Değişkenler Arası Korelasyon Matrisi")

plt.tight_layout()`,
    },
    {
      type: "exercise",
      title: "Seaborn ile Korelasyon Matrisi ve Dağılım Grafiği Çiz",
      prompt: `
        <p>Verilen <code>df</code> tablosunu kullanarak:</p>
        <ol>
          <li><code>corr_matrisi</code> değişkenine sayısal sütunların korelasyon matrisini (<code>df.corr(numeric_only=True)</code>) ata.</li>
          <li><code>sns.heatmap(corr_matrisi, annot=True, cmap="coolwarm")</code> ile ısı haritasını çizdir.</li>
        </ol>
      `,
      starterCode: `import pandas as pd
import seaborn as sns
import matplotlib.pyplot as plt

df = pd.DataFrame({
    "calisma_saat": [2, 3, 4, 5, 6, 7, 8, 9],
    "sinav_notu": [45, 52, 60, 68, 74, 81, 88, 95],
    "uyku_saat": [8, 7.5, 7, 7, 6.5, 6, 6, 5.5]
})

fig, ax = plt.subplots(figsize=(5.5, 4))

# 1) Korelasyon matrisini hesapla:
corr_matrisi = 

# 2) sns.heatmap() ile çiz:


ax.set_title("Korelasyon Isı Haritası")
plt.tight_layout()
print(corr_matrisi.round(2))`,
      hint: `<code>corr_matrisi = df.corr(numeric_only=True)</code> ve <code>sns.heatmap(corr_matrisi, annot=True, cmap="coolwarm", ax=ax)</code> yazabilirsin.`,
      solution: `import pandas as pd
import seaborn as sns
import matplotlib.pyplot as plt

df = pd.DataFrame({
    "calisma_saat": [2, 3, 4, 5, 6, 7, 8, 9],
    "sinav_notu": [45, 52, 60, 68, 74, 81, 88, 95],
    "uyku_saat": [8, 7.5, 7, 7, 6.5, 6, 6, 5.5]
})

fig, ax = plt.subplots(figsize=(5.5, 4))
corr_matrisi = df.corr(numeric_only=True)
sns.heatmap(corr_matrisi, annot=True, cmap="coolwarm", vmin=-1, vmax=1, ax=ax)
ax.set_title("Korelasyon Isı Haritası")
plt.tight_layout()
print(corr_matrisi.round(2))`,
      testCode: `
cm = _ns.get("corr_matrisi")
assert cm is not None and cm.shape == (3, 3), "corr_matrisi 3x3 boyutlu bir korelasyon matrisi olmalı."
assert cm.loc["calisma_saat", "sinav_notu"] > 0.95, "calisma_saat ile sinav_notu arasında güçlü pozitif korelasyon (>0.95) olmalı."
assert len(_images) >= 1, "sns.heatmap() ile grafik çizilmiş olmalı."
`,
    },
  ],
  quiz: [
    {
      question: "Seaborn'da bir scatter veya boxplot grafiğini üçüncü bir kategorik değişkene göre renklendirmek için hangi parametre kullanılır?",
      options: ["hue", "color_by", "group_color"],
      answer: 0,
      explanation: "Seaborn'da hue='sutun_adi' parametresi veriyi kategorilere ayırıp otomatik renklendirir ve lejant ekler.",
    },
    {
      question: "Bir korelasyon ısı haritasında (heatmap) iki değişken arasındaki korelasyon -0.88 çıktıysa bu ne anlama gelir?",
      options: [
        "Hiç ilişki yoktur",
        "Güçlü negatif ilişki vardır (biri artarken diğeri belirgin şekilde azalır)",
        "Veride hata vardır",
      ],
      answer: 1,
      explanation: "Korelasyon -1 ile +1 arasındadır; -0.88 güçlü bir ters (negatif) ilişki olduğunu gösterir.",
    },
  ],
  jupyterHomework: {
    notebookName: "21_seaborn_hazir_verisetleri.ipynb",
    intro:
      "Aşağıdaki 2 CSV dosyasını bilgisayarına indir (ve istersen <code>sns.load_dataset('penguins')</code> ile de pratik yap) ve Seaborn ile tam kapsamlı bir görsel analiz raporu hazırla:",
    downloads: [
      { label: "restoran_bahsis.csv", path: "./data/restoran_bahsis.csv" },
      { label: "calisanlar_eksik.csv", path: "./data/calisanlar_eksik.csv" },
    ],
    tasks: [
      "<code>restoran_bahsis.csv</code> ve <code>calisanlar_eksik.csv</code> dosyalarını indirip <code>21_seaborn_hazir_verisetleri.ipynb</code> defterinde <code>pd.read_csv()</code> ile oku; <code>sns.set_theme(style='whitegrid', palette='Set2')</code> ayarla.",
      "<code>restoran_bahsis</code> verisinde: (1) <code>sns.histplot(data=df, x='hesap', hue='ogun', kde=True)</code>, (2) <code>sns.boxplot(data=df, x='gun', y='bahsis', hue='ogun')</code>, (3) <code>sns.scatterplot(data=df, x='hesap', y='bahsis', hue='ogun', size='kisi_sayisi')</code> grafiklerini çiz.",
      "<code>calisanlar_eksik.csv</code> verisinin korelasyon matrisini <code>sns.heatmap(calisan.corr(numeric_only=True), annot=True, cmap='coolwarm')</code> ile çizdir.",
      "Bonus olarak <code>penguins = sns.load_dataset('penguins')</code> ile Seaborn'un hazır veri setini çekip <code>sns.pairplot(penguins, hue='species')</code> çalıştır ve bulgularını Markdown hücresine not alıp defteri kaydet!",
    ],
  },
};
