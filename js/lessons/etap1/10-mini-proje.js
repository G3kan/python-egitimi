export default {
  id: "10-mini-proje",
  shortTitle: "Etap 1 Mini Proje (Veri Analizi)",
  title: "Etap 1 Bitirme Mini Projesi: Satış Verisi Analiz Aracı",
  duration: "25 dk",
  summary:
    "Tebrikler, son bölüme geldin! Değişkenler, metin temizleme, if/else, list/dict, döngüler, fonksiyonlar, import ve class — öğrendiğin her şeyi gerçekçi bir mini veri analizinde birleştir.",
  goals: [
    "Ham ve kirli bir satış listesini Python ile temizlemek",
    "statistics modülünü import ederek özet istatistikler çıkarmak",
    "Temizlenmiş veriyi analiz eden bir SatisAnalizi sınıfı oluşturmak",
    "Etap 2'ye (NumPy, Pandas, Görselleştirme) tamamen hazır hale gelmek",
  ],
  blocks: [
    {
      type: "section",
      title: "Senaryo: E-Ticaret Haftalık Satış Raporu",
      html: `
        <p>Bir mağazanın haftalık satış kayıtları eline biraz dağınık şekilde ulaştı: bazı şehir isimleri büyük/küçük harf karışık ve boşluklu, bazı tutarlar ise <code>" TL"</code> metniyle birlikte geliyor.</p>
        <p>Görevin, saf Python (hiçbir dış kütüphane olmadan) kullanarak bu veriyi temizleyen ve raporlayan bir mini analiz aracı yazmak!</p>
      `,
    },
    {
      type: "callout",
      variant: "datascience",
      title: "Etap 2'ye Köprü",
      html: `<p>Şu an yaptığın bu 25 satırlık temizleme ve gruplama mantığı, gerçek veri bilimi projelerinin <strong>%70'ini</strong> oluşturur. Etap 2'de aynı işi Pandas ile 3–4 satırda nasıl hızlandırdığımızı gördüğünde her şey taş gibi yerine oturacak!</p>`,
    },
    {
      type: "exercise",
      title: "SatisAnalizi Sınıfını Tamamla",
      prompt: `
        <p>Aşağıdaki başlangıç kodunda <code>ham_kayitlar</code> listesi verilmiş. <code>SatisAnalizi</code> sınıfının iki metodunu tamamla:</p>
        <ol>
          <li><code>temizle(self)</code>: Her kayıttaki <code>sehir</code> değerini <code>.strip().title()</code> ile temizlesin, <code>tutar</code> değerinden <code>" TL"</code> kısmını silip <code>float</code>'a çevirsin ve temiz sözlüklerden oluşan bir liste döndürsün (ayrıca <code>self.temiz_veriler</code> içine kaydetsin).</li>
          <li><code>rapor(self)</code>: <code>self.temiz_veriler</code> üzerinden <code>toplam_ciro</code>, <code>ortalama_satis</code> (<code>statistics.mean</code> ile) ve <code>benzersiz_sehir_sayisi</code> (<code>set</code> ile) anahtarlarını içeren bir sözlük (<code>dict</code>) döndürsün.</li>
        </ol>
      `,
      starterCode: `import statistics as st

ham_kayitlar = [
    {"sehir": "  ankara ", "tutar": "250 TL"},
    {"sehir": "İSTANBUL", "tutar": "400 TL"},
    {"sehir": "ankara", "tutar": "150 TL"},
    {"sehir": " izmir  ", "tutar": "300 TL"},
    {"sehir": "İSTANBUL ", "tutar": "500 TL"},
]

class SatisAnalizi:
    def __init__(self, kayitlar):
        self.kayitlar = kayitlar
        self.temiz_veriler = []

    def temizle(self):
        temiz = []
        for k in self.kayitlar:
            # sehir ve tutar alanlarını temizle:
            pass
        self.temiz_veriler = temiz
        return temiz

    def rapor(self):
        # toplam_ciro, ortalama_satis ve benzersiz_sehir_sayisi hesapla:
        return {}

analiz = SatisAnalizi(ham_kayitlar)
analiz.temizle()
sonuc = analiz.rapor()
print("Özet Rapor:", sonuc)`,
      hint: `<code>temizle</code> içinde: <code>sehir = k["sehir"].strip().title()</code> ve <code>tutar = float(k["tutar"].replace(" TL", "").strip())</code>. <code>rapor</code> içinde tutarları <code>tutarlar = [v["tutar"] for v in self.temiz_veriler]</code> ve şehirleri <code>sehirler = {v["sehir"] for v in self.temiz_veriler}</code> şeklinde toplayabilirsin.`,
      solution: `import statistics as st

ham_kayitlar = [
    {"sehir": "  ankara ", "tutar": "250 TL"},
    {"sehir": "İSTANBUL", "tutar": "400 TL"},
    {"sehir": "ankara", "tutar": "150 TL"},
    {"sehir": " izmir  ", "tutar": "300 TL"},
    {"sehir": "İSTANBUL ", "tutar": "500 TL"},
]

class SatisAnalizi:
    def __init__(self, kayitlar):
        self.kayitlar = kayitlar
        self.temiz_veriler = []

    def temizle(self):
        temiz = []
        for k in self.kayitlar:
            sehir = k["sehir"].strip().title()
            tutar = float(k["tutar"].replace(" TL", "").strip())
            temiz.append({"sehir": sehir, "tutar": tutar})
        self.temiz_veriler = temiz
        return temiz

    def rapor(self):
        tutarlar = [v["tutar"] for v in self.temiz_veriler]
        sehirler = {v["sehir"] for v in self.temiz_veriler}
        return {
            "toplam_ciro": sum(tutarlar),
            "ortalama_satis": st.mean(tutarlar),
            "benzersiz_sehir_sayisi": len(sehirler),
        }

analiz = SatisAnalizi(ham_kayitlar)
analiz.temizle()
sonuc = analiz.rapor()
print("Özet Rapor:", sonuc)`,
      testCode: `
assert "sonuc" in _ns and isinstance(_ns["sonuc"], dict), "sonuc adında bir sözlük (dict) üretilmeli."
s = _ns["sonuc"]
assert abs(s.get("toplam_ciro", 0) - 1600.0) < 1e-6, "toplam_ciro 1600.0 olmalı."
assert abs(s.get("ortalama_satis", 0) - 320.0) < 1e-6, "ortalama_satis 320.0 olmalı."
assert s.get("benzersiz_sehir_sayisi") == 3, "benzersiz_sehir_sayisi 3 olmalı (Ankara, İstanbul, İzmir)."
`,
    },
    {
      type: "callout",
      variant: "tip",
      title: "🎉 Etap 1 Tamamlandı!",
      html: `<p>Artık Python'ın temel yapı taşlarını, <code>import</code> ve <code>help()</code> ile kendi kendine keşfetmeyi, <code>class</code> mantığını ve <strong>Anaconda + Jupyter Notebook</strong> kullanımını biliyorsun. Etap 2'de (NumPy, Pandas ve Veri Görselleştirme) görüşmek üzere!</p>`,
    },
  ],
  quiz: [
    {
      question: "Bu projede tekrar eden şehir adlarından benzersiz şehir sayısını bulmak için hangi veri yapısı en pratik çözümdü?",
      options: ["set (küme)", "int", "bool"],
      answer: 0,
      explanation: "Küme (set) yapısı tekrar eden elemanları tekilleştirir; len(sehirler) bize doğrudan benzersiz şehir sayısını verir.",
    },
  ],
  jupyterHomework: {
    notebookName: "10_etap1_bitirme_projesi.ipynb",
    intro:
      "Etap 1'i kendi portföyüne ekleyebileceğin düzenli bir Jupyter Notebook raporuyla taçlandır:",
    tasks: [
      "<code>10_etap1_bitirme_projesi.ipynb</code> defterini oluştur ve en üste Markdown ile projenin amacını anlatan bir özet yaz.",
      "Yukarıdaki <code>SatisAnalizi</code> sınıfını defterine taşı, kendi eklediğin 5 yeni satış kaydıyla toplam 10 kayıtlık bir veri seti oluştur.",
      "Sınıfa bir de <code>sehir_bazli_toplam()</code> metodu ekle (her şehirde toplam ne kadar satış yapıldığını sözlük olarak döndürsün).",
      "Son hücreye Markdown ile <em>'Analiz Bulgularım'</em> başlığı açıp en çok satış yapan şehri ve ortalama tutarı yorumla; defteri kaydet!",
    ],
  },
};
