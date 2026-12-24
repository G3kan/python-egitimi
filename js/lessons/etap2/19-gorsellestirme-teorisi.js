export default {
  id: "19-gorsellestirme-teorisi",
  stage: 2,
  shortTitle: "Veri Görselleştirme Teorisi",
  title: "Veri Görselleştirme Teorisi: Hangi Grafik, Hangi Değişkenle, Ne Anlatır?",
  duration: "20 dk",
  summary:
    "Kod yazmaya geçmeden önce işin mantığını kavra! Değişken türlerine göre doğru grafiği seçmeyi, her grafiğin aslında hangi soruya cevap verdiğini ve yanıltıcı grafik tuzaklarından kaçınmayı öğren.",
  goals: [
    "Sayısal (sürekli/kesikli), Kategorik (nominal/ordinal) ve Zaman değişkenlerini ayırt etmek",
    "Değişken sayısına ve tipine göre doğru grafiği seçme karar tablosunu kullanmak",
    "Histogram, Boxplot, Scatter, Bar, Line ve Heatmap grafiklerinin ne anlattığını yorumlamak",
    "hue, size ve style ile 2 boyutlu grafiğe 3. ve 4. değişken ekleme mantığını anlamak",
    "Yanıltıcı grafik hatalarından (kesilmiş y-ekseni, 3D pasta grafiği vb.) kaçınmak",
  ],
  blocks: [
    {
      type: "section",
      title: "1. Önce Soru: Elindeki Değişkenler Hangi Tipte?",
      html: `
        <p>Doğru grafik seçiminin sırrı süslü renkler değil, <strong>elindeki değişkenlerin tipini doğru tanımaktır</strong>:</p>
        <ul>
          <li><strong>Sayısal (Nicel / Numerical):</strong> Ölçülebilen veya sayılabilen veriler — ör. <em>boy, maaş, sıcaklık, sipariş adedi</em>.</li>
          <li><strong>Kategorik (Nitel / Categorical):</strong> Etiket veya grup belirten veriler — ör. <em>şehir, cinsiyet, ürün kategorisi, eğitim düzeyi</em>.</li>
          <li><strong>Zaman (Datetime):</strong> Kronolojik sıralı veriler — ör. <em>gün, ay, yıl, saat</em>.</li>
        </ul>
      `,
    },
    {
      type: "section",
      title: "2. Altın Karar Tablosu: Hangi Değişkenle Hangi Grafik?",
      html: `
        <div class="table-wrap">
          <table class="data-table">
            <thead>
              <tr>
                <th>Değişken Kombinasyonu</th>
                <th>En İyi Grafikler</th>
                <th>Ne Anlatır / Hangi Soruya Cevap Verir?</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>1 Sayısal</strong></td>
                <td>Histogram, KDE (Yoğunluk), Boxplot, Violin</td>
                <td>Veriler nerede yoğunlaşıyor? Simetrik mi çarpık mı? Aykırı (uç) değer var mı?</td>
              </tr>
              <tr>
                <td><strong>1 Kategorik</strong></td>
                <td>Bar (Çubuk) / Countplot</td>
                <td>Hangi kategori kaç kez geçiyor? En büyük ve en küçük grup hangisi?</td>
              </tr>
              <tr>
                <td><strong>2 Sayısal</strong></td>
                <td>Scatter (Saçılım), Regplot</td>
                <td>İki sayı birlikte artıyor mu azalıyor mu? (Pozitif/negatif korelasyon ve kümelenme)</td>
              </tr>
              <tr>
                <td><strong>1 Kategorik + 1 Sayısal</strong></td>
                <td>Barplot, Boxplot, Violinplot</td>
                <td>Grupların ortalaması veya dağılımı birbirinden nasıl farklılaşıyor? (Ör. şehre göre maaş)</td>
              </tr>
              <tr>
                <td><strong>Zaman + Sayısal</strong></td>
                <td>Line (Çizgi) Grafiği</td>
                <td>Zaman içinde yükseliş/düşüş trendi veya mevsimsel döngü var mı?</td>
              </tr>
              <tr>
                <td><strong>Çoklu Sayısal / 2 Kat. + 1 Sayısal</strong></td>
                <td>Heatmap (Isı Haritası), Pairplot</td>
                <td>Tüm değişkenler arası korelasyon matrisi veya iki kategori kesişimindeki yoğunluk nedir?</td>
              </tr>
            </tbody>
          </table>
        </div>
      `,
    },
    {
      type: "section",
      title: "3. Bir Grafiğe 3. ve 4. Boyutu Eklemek: hue, size, style",
      html: `
        <p>Ekranımız 2 boyutlu (X ve Y ekseni) ama gerçek veriler çok boyutludur! Görselleştirmede 3. ve 4. değişkenleri görsel kanallarla ekleriz:</p>
        <ul>
          <li><strong>Renk (<code>hue</code>):</strong> Kategorik bir 3. değişkeni ayırmak için (ör. X=hesap tutarı, Y=bahşiş, <code>hue=öğün</code>).</li>
          <li><strong>Boyut (<code>size</code>):</strong> Sayısal bir 3. değişkeni nokta büyüklüğüyle göstermek için (ör. müşteri sayısı).</li>
          <li><strong>Şekil / Stil (<code>style</code>):</strong> İkinci bir kategoriyi nokta/çizgi şekliyle ayırmak için.</li>
        </ul>
      `,
    },
    {
      type: "callout",
      variant: "warning",
      title: "Görselleştirmede 4 Büyük Hata (Bunlardan Kaçın!)",
      html: `
        <ul>
          <li><strong>Pasta (Pie) grafiğini fazla kategoriyle kullanmak:</strong> 3'ten fazla dilim varsa insan gözü açıları kıyaslayamaz — bunun yerine her zaman <strong>yatay çubuk grafiği (barh)</strong> kullan!</li>
          <li><strong>Çubuk grafikte Y eksenini 0'dan başlatmamak:</strong> Küçük bir farkı devasa gibi gösterir ve izleyiciyi yanıltır.</li>
          <li><strong>Başlık, birim ve eksen etiketi unutmak:</strong> "120" ne demek? TL mi, adet mi, bin TL mi? Grafik kendi başına okunabilmelidir.</li>
          <li><strong>Aşırı renk ve 3D efekt:</strong> 3D grafikler veriyi bozar; sade ve yüksek kontrastlı renk paletleri her zaman kazanır.</li>
        </ul>
      `,
    },
    {
      type: "playground",
      title: "Dene ve Gör: Aynı Veriye 3 Farklı Açıdan Bakmak",
      description:
        "Tek bir sayısal dağılımın <strong>Histogram</strong> ve <strong>Boxplot</strong> ile nasıl farklı bilgiler (yoğunluk vs. aykırı değerler) verdiğini canlı karşılaştır:",
      code: `import numpy as np
import matplotlib.pyplot as plt

# 50 normal müşteri harcaması + 2 aykırı (çok yüksek) harcama
rng = np.random.default_rng(42)
harcama = np.append(rng.normal(250, 45, 50), [580, 620])

fig, axes = plt.subplots(1, 2, figsize=(8.5, 3.5))

axes[0].hist(harcama, bins=14, color="#2563eb", edgecolor="white")
axes[0].set_title("Histogram: Yoğunluk Nerede?")
axes[0].set_xlabel("Harcama (TL)")
axes[0].set_ylabel("Müşteri Sayısı")

axes[1].boxplot(harcama, vert=False)
axes[1].set_title("Boxplot: Aykırı (Uç) Değerler")
axes[1].set_xlabel("Harcama (TL)")

plt.tight_layout()`,
    },
  ],
  quiz: [
    {
      question: "Bir sınıftaki öğrencilerin 'çalışma saati' (sayısal) ile 'sınav notu' (sayısal) arasındaki ilişkiyi görmek için en doğru grafik hangisidir?",
      options: ["Pasta (Pie) Grafiği", "Scatter (Saçılım) Grafiği", "Countplot"],
      answer: 1,
      explanation: "İki sayısal değişken arasındaki ilişkiyi ve korelasyonu görmek için Scatter (saçılım) grafiği kullanılır.",
    },
    {
      question: "12 aylık satış değişimini zaman sırasıyla göstermek için hangisi en uygundur?",
      options: ["Line (Çizgi) Grafiği", "Histogram", "Boxplot"],
      answer: 0,
      explanation: "Zaman serilerinde artış/azalış trendini en net gösteren grafik çizgi (line) grafiğidir.",
    },
    {
      question: "Veri setindeki aykırı (çok uç) değerleri ve medyanı tek bakışta yakalamak için hangi grafik birebirdir?",
      options: ["Boxplot (Kutu Grafiği)", "Pasta Grafiği", "Çizgi Grafiği"],
      answer: 0,
      explanation: "Boxplot ortanca değeri (medyan), çeyrekleri (IQR) ve bıyıkların dışındaki aykırı noktaları açıkça gösterir.",
    },
  ],
  jupyterHomework: {
    notebookName: "19_gorsellestirme_teorisi.ipynb",
    intro:
      "Aşağıdaki iki gerçek CSV dosyasını bilgisayarına indir ve kod yazmadan önce bir veri bilimci gibi değişken analizi & grafik seçimi pratiği yap:",
    downloads: [
      { label: "restoran_bahsis.csv", path: "./data/restoran_bahsis.csv" },
      { label: "aylik_magaza_satis.csv", path: "./data/aylik_magaza_satis.csv" },
    ],
    tasks: [
      "Yukarıdaki 2 CSV dosyasını indirip <code>19_gorsellestirme_teorisi.ipynb</code> defteriyle aynı klasöre koy ve ikisini de <code>pd.read_csv()</code> ile yükle.",
      "İki tablonun da <code>.head()</code> ve <code>.dtypes</code> çıktılarını incele.",
      "Bir Markdown hücresinde her sütunun tipini (sayısal / kategorik / zaman) yaz ve şu 4 soruya hangi grafiğin uygun olacağını karar tablosuna göre not et: (1) <em>Bahşiş dağılımı nasıl?</em> (2) <em>Hesap arttıkça bahşiş artıyor mu?</em> (3) <em>12 ayda web satışları nasıl değişti?</em> (4) <em>Öğün ve güne göre hesap dağılımı nasıl?</em>",
      "Bir sonraki iki bölümde bu dosyalarla gerçek Matplotlib ve Seaborn grafikleri çizeceksin — defteri kaydet!",
    ],
  },
};
