export default {
  id: "04-karar-yapilari",
  shortTitle: "Karar Yapıları (if / else)",
  title: "Karar Yapıları: if, elif ve else",
  duration: "15 dk",
  summary:
    "Programının koşullara göre farklı kararlar almasını sağla. Girintileme (indentation) kuralını kavra ve verileri otomatik sınıflandır.",
  goals: [
    "if, elif ve else bloklarının çalışma sırasını anlamak",
    "Python'daki 4 boşluklu girintileme (indentation) kuralını hatasız uygulamak",
    "and / or operatörleriyle birden fazla koşulu birleştirmek",
    "Sayısal verileri kategorilere (etiketlere) ayırmak",
  ],
  blocks: [
    {
      type: "section",
      title: "Programlar Nasıl Karar Verir?",
      html: `
        <p>Günlük hayatta sürekli karar veririz: <em>"Eğer yağmur yağıyorsa şemsiye al, değilse güneş gözlüğü al."</em> Python'da bunu <code>if</code> (eğer), <code>elif</code> (değilse eğer) ve <code>else</code> (hiçbiri değilse) ile yazarız.</p>
      `,
    },
    {
      type: "callout",
      variant: "warning",
      title: "Çok Önemli Kural: Girintileme (Indentation) ve İki Nokta (:)",
      html: `<p>Python'da bir <code>if</code> bloğunun içine ait olan satırlar <strong>4 boşluk (veya 1 Tab)</strong> içeriden yazılır ve koşul satırının sonuna mutlaka <code>:</code> konur. Girinti hizası bozulursa <code>IndentationError</code> alırsın.</p>`,
    },
    {
      type: "playground",
      title: "Dene ve Gör: Sıcaklık Sınıflandırma",
      description: "<code>sicaklik</code> değerini 5, 22 ve 35 yaparak çıktının nasıl değiştiğini gözlemle:",
      code: `sicaklik = 28

if sicaklik >= 30:
    durum = "Çok Sıcak"
elif sicaklik >= 18:
    durum = "Ilık"
else:
    durum = "Soğuk"

print(f"Hava {sicaklik}°C -> Kategori: {durum}")`,
    },
    {
      type: "callout",
      variant: "datascience",
      title: "Veri Bilimi Bağlantısı: Özellik Mühendisliği (Feature Engineering)",
      html: `<p>Veri analizinde ham sayıları anlamlı gruplara ayırmak çok yaygındır: yaşları <em>"Genç / Yetişkin / Kıdemli"</em> diye gruplamak veya müşteri harcamalarını <em>"Bronz / Gümüş / Altın"</em> diye etiketlemek hep <code>if / elif / else</code> mantığıyla yapılır.</p>`,
    },
    {
      type: "exercise",
      title: "Sınav Puanını Harf Notuna Çevir",
      prompt: `
        <p>Verilen <code>puan</code> değişkenine göre <code>harf_notu</code> değişkenini belirle:</p>
        <ul>
          <li><code>85</code> ve üzeri ise <code>"AA"</code></li>
          <li><code>70</code> ile <code>84</code> arası (70 dahil) ise <code>"BB"</code></li>
          <li><code>50</code> ile <code>69</code> arası (50 dahil) ise <code>"CC"</code></li>
          <li><code>50</code>'nin altında ise <code>"FF"</code></li>
        </ul>
      `,
      starterCode: `puan = 76

# if / elif / else bloğunu buraya yaz:
harf_notu = ""

print(f"Puan: {puan} -> Not: {harf_notu}")`,
      hint: `En yüksek eşikten aşağı doğru kontrol et: <code>if puan >= 85:</code>, <code>elif puan >= 70:</code>, <code>elif puan >= 50:</code>, <code>else:</code>.`,
      solution: `puan = 76

if puan >= 85:
    harf_notu = "AA"
elif puan >= 70:
    harf_notu = "BB"
elif puan >= 50:
    harf_notu = "CC"
else:
    harf_notu = "FF"

print(f"Puan: {puan} -> Not: {harf_notu}")`,
      testCode: `
assert _ns.get("harf_notu") == "BB", "puan = 76 için harf_notu 'BB' olmalı."
`,
    },
  ],
  quiz: [
    {
      question: "Bir if-elif-else zincirinde ilk koşul (if) doğruysa, alttaki elif blokları kontrol edilir mi?",
      options: [
        "Hayır, ilk doğru blok çalışır ve zincirden çıkılır",
        "Evet, tüm elif blokları yine de çalışır",
      ],
      answer: 0,
      explanation:
        "if-elif-else yapısında koşullar yukarıdan aşağıya kontrol edilir; ilk doğru olan blok çalışır ve geri kalanlar atlanır.",
    },
    {
      question: "Python'da bir if bloğunun içindeki satırları belirtmek için ne kullanılır?",
      options: ["Süslü parantez { }", "Girintileme (4 boşluk)", "Noktalı virgül ;"],
      answer: 1,
      explanation:
        "Python kod bloklarını süslü parantezle değil, girintileme (genellikle 4 boşluk) ile belirler.",
    },
  ],
  jupyterHomework: {
    notebookName: "04_karar_yapilari.ipynb",
    intro:
      "Kendi Jupyter defterinde gerçekçi bir veri sınıflandırma senaryosu yaz:",
    tasks: [
      "<code>04_karar_yapilari.ipynb</code> defterini oluştur ve Markdown ile konu başlığını yaz.",
      "Bir müşterinin yıllık harcamasına (<code>harcama</code>) göre segment belirleyen <code>if / elif / else</code> kodu yaz (ör. 10.000+ ise <code>'VIP'</code>, 3.000+ ise <code>'Sadık'</code>, altı ise <code>'Standart'</code>).",
      "Aynı hücrede <code>harcama</code> değerini 3 kez değiştirip her segmentin doğru çıktığını test et.",
      "Bir de <code>and</code> kullanarak çift koşullu kontrol yaz (örneğin <code>yas >= 18 and ogrenci_mi == True</code> ise indirim uygula) ve defteri kaydet.",
    ],
  },
};
