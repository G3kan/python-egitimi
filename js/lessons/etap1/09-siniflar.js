export default {
  id: "09-siniflar",
  shortTitle: "Sınıflar ve Nesneler (class)",
  title: "Sınıflar ve Nesneler (class) — Pratik Düzey",
  duration: "20 dk",
  summary:
    "Nesne Yönelimli Programlamanın (OOP) göz korkutmayan, en pratik özeti: class, __init__, self, özellik ve metot kavramlarını veri bilimi bakış açısıyla öğren.",
  goals: [
    "Sınıf (class) ve Nesne (object) arasındaki farkı günlük hayattan benzetmeyle kavramak",
    "__init__ kurucu metodunu ve self kavramını anlamak",
    "Özellik (attribute) ve metot (method) içeren sade bir sınıf yazmak",
    "Veri bilimi kütüphanelerindeki (ör. model = LinearRegression(), model.fit()) sınıf kullanımını okuyabilmek",
  ],
  blocks: [
    {
      type: "section",
      title: "1. Sınıf (class) ve Nesne Nedir?",
      html: `
        <p>Sınıfı bir <strong>kurabiye kalıbı</strong> (veya ev projesi çizimi), nesneyi ise o kalıptan çıkan <strong>gerçek kurabiye</strong> gibi düşünebilirsin.</p>
        <p>Bir kez <code>VeriSeti</code> veya <code>Ogrenci</code> sınıfını (kalıbını) tasarlarsın; sonra o kalıptan istediğin kadar nesne üretirsin. Her nesne hem kendi <strong>verilerini (özellik / attribute)</strong> hem de kendi <strong>yeteneklerini (metot / method)</strong> bir arada taşır.</p>
      `,
    },
    {
      type: "callout",
      variant: "datascience",
      title: "Veri Bilimi Bağlantısı: Makine Öğrenmesi Modelleri Birer Sınıftır!",
      html: `<p>İleride makine öğrenmesi yaparken şu iki satırı çok göreceksin:<br><code>model = LinearRegression()</code> → Kalıptan yeni bir nesne ürettin!<br><code>model.fit(X, y)</code> → Nesnenin <code>fit</code> metodunu çağırdın!<br><code>class</code> mantığını bilmek, Scikit-learn ve Pandas kodlarını gözün kapalı okumanı sağlar.</p>`,
    },
    {
      type: "section",
      title: "2. __init__ ve self Nedir?",
      html: `
        <ul>
          <li><code>__init__</code>: Kalıptan yeni bir nesne üretildiği anda otomatik çalışan "kurulum" metodudur. Nesnenin başlangıç özelliklerini burada atarız.</li>
          <li><code>self</code>: "Bu nesnenin kendisi" demektir. <code>self.ad = ad</code> dediğinde, o nesneye ait <code>ad</code> özelliğini kaydetmiş olursun.</li>
        </ul>
      `,
    },
    {
      type: "playground",
      title: "Dene ve Gör: Basit Bir Veri Analizi Sınıfı",
      code: `class VeriGrubu:
    def __init__(self, ad, degerler):
        self.ad = ad
        self.degerler = degerler

    def ortalama(self):
        return sum(self.degerler) / len(self.degerler)

    def ozet_yazdir(self):
        print(f"[{self.ad}] Adet: {len(self.degerler)} | Ortalama: {self.ortalama():.2f} | Max: {max(self.degerler)}")

# Sınıftan iki farklı nesne üretiyoruz:
ocak = VeriGrubu("Ocak Satışları", [120, 150, 180, 210])
subat = VeriGrubu("Şubat Satışları", [200, 240, 190])

ocak.ozet_yazdir()
subat.ozet_yazdir()`,
    },
    {
      type: "callout",
      variant: "tip",
      title: "Çok Detaya Boğulmaya Gerek Yok!",
      html: `<p>Veri bilimine başlangıç aşamasında karmaşık kalıtım (inheritance) zincirleri yazmana gerek yok. <code>class</code>, <code>__init__</code>, <code>self</code>, özellik ve metot mantığını bilmek başlangıç ve orta düzey veri bilimi için fazlasıyla yeterlidir.</p>`,
    },
    {
      type: "exercise",
      title: "Kendi Urun Sınıfını Yaz",
      prompt: `
        <p><code>Urun</code> adında bir sınıf tanımla:</p>
        <ol>
          <li><code>__init__(self, ad, fiyat)</code> metodu <code>self.ad</code> ve <code>self.fiyat</code> özelliklerini atasın.</li>
          <li><code>indirim_uygula(self, oran)</code> metodu: <code>self.fiyat</code> değerini <code>oran</code> kadar düşürsün (ör. <code>oran=0.20</code> ise <code>self.fiyat = self.fiyat * (1 - oran)</code>) ve yeni fiyatı <code>return</code> etsin.</li>
        </ol>
      `,
      starterCode: `class Urun:
    def __init__(self, ad, fiyat):
        # Özellikleri ata
        pass

    def indirim_uygula(self, oran):
        # Fiyatı güncelle ve döndür
        pass

kulaklik = Urun("Kulaklık", 1000)
print("İndirimli fiyat:", kulaklik.indirim_uygula(0.20))`,
      hint: `<code>__init__</code> içinde <code>self.ad = ad</code> ve <code>self.fiyat = fiyat</code> yaz. <code>indirim_uygula</code> içinde <code>self.fiyat = self.fiyat * (1 - oran)</code> ve <code>return self.fiyat</code> yaz.`,
      solution: `class Urun:
    def __init__(self, ad, fiyat):
        self.ad = ad
        self.fiyat = fiyat

    def indirim_uygula(self, oran):
        self.fiyat = self.fiyat * (1 - oran)
        return self.fiyat

kulaklik = Urun("Kulaklık", 1000)
print("İndirimli fiyat:", kulaklik.indirim_uygula(0.20))`,
      testCode: `
assert "Urun" in _ns and isinstance(_ns["Urun"], type), "Urun adında bir sınıf (class) tanımlamalısın."
u = _ns["Urun"]("Klavye", 500)
assert u.ad == "Klavye" and u.fiyat == 500, "__init__ metodu self.ad ve self.fiyat özelliklerini doğru atamalı."
yeni = u.indirim_uygula(0.10)
assert abs(yeni - 450.0) < 1e-6 and abs(u.fiyat - 450.0) < 1e-6, "indirim_uygula(0.10) fiyatı 450.0 yapmalı ve döndürmeli."
`,
    },
  ],
  quiz: [
    {
      question: "Bir sınıftan yeni bir nesne oluşturulduğunda otomatik olarak çalışan özel metot hangisidir?",
      options: ["__start__", "__init__", "__run__"],
      answer: 1,
      explanation: "__init__ (initialize) metodu nesne yaratıldığı anda otomatik çalışır ve başlangıç özelliklerini kurar.",
    },
    {
      question: "Bir sınıf metodunun ilk parametresi olarak yazılan 'self' neyi temsil eder?",
      options: [
        "O metodun çağrıldığı nesnenin kendisini",
        "Python sürüm numarasını",
        "Sadece sayıları",
      ],
      answer: 0,
      explanation: "self, metodun üzerinde çalıştığı mevcut nesneye (instance) işaret eder.",
    },
  ],
  jupyterHomework: {
    notebookName: "09_siniflar.ipynb",
    intro:
      "Kendi Jupyter defterinde veri bilimi tarzı küçük bir sınıf tasarlayıp test et:",
    tasks: [
      "<code>09_siniflar.ipynb</code> defterini oluştur ve Markdown başlığını yaz.",
      "<code>Ogrenci</code> adında bir sınıf tanımla: <code>ad</code> ve <code>notlar</code> (liste) alsın.",
      "Sınıfa <code>ortalama()</code> ve <code>durum()</code> metotları ekle (ortalama 50 ve üzeriyse <code>'Geçti'</code>, değilse <code>'Kaldı'</code> döndürsün).",
      "Bu sınıftan 3 farklı öğrenci nesnesi oluşturup bir listeye koy, ardından <code>for</code> döngüsüyle tüm öğrencilerin özetini yazdır ve defteri kaydet.",
    ],
  },
};
