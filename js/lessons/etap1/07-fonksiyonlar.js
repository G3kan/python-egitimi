export default {
  id: "07-fonksiyonlar",
  shortTitle: "Fonksiyonlar (def & lambda)",
  title: "Fonksiyonlar: Kodunu Tekrar Kullanılabilir Yap",
  duration: "18 dk",
  summary:
    "Aynı kodu tekrar tekrar yazmak yerine kendi fonksiyonlarını (def) tanımlamayı, parametre ve return mantığını, ayrıca veri biliminde sık kullanılan lambda fonksiyonlarını öğren.",
  goals: [
    "def ile kendi fonksiyonlarını tanımlamak ve çağırmak",
    "Parametre, varsayılan (default) değer ve return kavramlarını kavramak",
    "print() ile return arasındaki kritik farkı anlamak",
    "Tek satırlık isimsiz lambda fonksiyonlarına giriş yapmak",
  ],
  blocks: [
    {
      type: "section",
      title: "1. Neden Fonksiyon Yazarız?",
      html: `
        <p>Fonksiyonu bir <strong>blender (mikser)</strong> gibi düşünebilirsin: içine meyveleri (<em>parametreleri</em>) atarsın, düğmeye basarsın, sana meyve suyu (<em>return değeri</em>) verir. Bir kere tanımlarsın, istediğin kadar farklı veriyle tekrar tekrar kullanırsın!</p>
      `,
    },
    {
      type: "playground",
      title: "Dene ve Gör: Fonksiyon Tanımlama ve Varsayılan Parametre",
      code: `def kdv_hesapla(fiyat, oran=0.20):
    """Verilen fiyata KDV ekler ve yeni fiyatı döndürür."""
    return fiyat * (1 + oran)

# Varsayılan %20 KDV ile
print("Standart KDV:", kdv_hesapla(100))

# Özel %10 KDV ile
print("İndirimli KDV:", kdv_hesapla(100, oran=0.10))

# Fonksiyonun kendi yardım metnini (docstring) görmek:
help(kdv_hesapla)`,
    },
    {
      type: "callout",
      variant: "warning",
      title: "print() ile return Arasındaki Fark!",
      html: `<p><code>print()</code> sonucu sadece ekranda gösterir, başka bir hesaplamada kullanamazsın. <code>return</code> ise sonucu fonksiyonun dışına teslim eder; böylece bir değişkene atayıp sonraki işlemlerde kullanabilirsin.</p>`,
    },
    {
      type: "section",
      title: "2. Kısa ve İsimsiz Fonksiyonlar: lambda",
      html: `
        <p>Tek satırlık çok basit işlemler için <code>def</code> yazmak yerine <code>lambda</code> kullanabiliriz: <code>kare = lambda x: x ** 2</code>.</p>
      `,
    },
    {
      type: "callout",
      variant: "datascience",
      title: "Veri Bilimi Bağlantısı: Pandas'ta .apply(lambda ...)",
      html: `<p>Etap 2'de Pandas ile bir tablodaki tüm satırlara hızlı dönüşüm uygularken <code>df["fiyat"].apply(lambda x: x * 1.2)</code> ifadesini çok göreceksin. Şimdiden gözün alışsın!</p>`,
    },
    {
      type: "playground",
      title: "Dene ve Gör: lambda Kullanımı",
      code: `tl_to_usd = lambda tl: round(tl / 35.0, 2)

print("350 TL =", tl_to_usd(350), "USD")
print("1000 TL =", tl_to_usd(1000), "USD")`,
    },
    {
      type: "exercise",
      title: "Ortalama Hesaplayan Fonksiyon Yaz",
      prompt: `
        <p><code>ortalama_hesapla(sayilar)</code> adında bir fonksiyon tanımla:</p>
        <ul>
          <li>Parametre olarak bir sayı listesi (<code>sayilar</code>) alsın.</li>
          <li>Eğer liste boşsa (<code>len(sayilar) == 0</code>) <code>0</code> döndürsün.</li>
          <li>Değilse listenin ortalamasını <code>return</code> etsin.</li>
        </ul>
      `,
      starterCode: `def ortalama_hesapla(sayilar):
    # Kodunu buraya yaz
    pass

print(ortalama_hesapla([10, 20, 30]))
print(ortalama_hesapla([]))`,
      hint: `<code>if len(sayilar) == 0: return 0</code> yazdıktan sonra <code>return sum(sayilar) / len(sayilar)</code> döndürebilirsin.`,
      solution: `def ortalama_hesapla(sayilar):
    if len(sayilar) == 0:
        return 0
    return sum(sayilar) / len(sayilar)

print(ortalama_hesapla([10, 20, 30]))
print(ortalama_hesapla([]))`,
      testCode: `
assert "ortalama_hesapla" in _ns and callable(_ns["ortalama_hesapla"]), "ortalama_hesapla adında bir fonksiyon tanımlamalısın."
fn = _ns["ortalama_hesapla"]
assert fn([10, 20, 30]) == 20, "ortalama_hesapla([10, 20, 30]) sonucu 20 dönmeli."
assert fn([5, 15]) == 10, "ortalama_hesapla([5, 15]) sonucu 10 dönmeli."
assert fn([]) == 0, "Boş liste verildiğinde 0 dönmeli."
`,
    },
  ],
  quiz: [
    {
      question: "Bir fonksiyonun ürettiği değeri başka bir değişkene aktarabilmek için hangisi kullanılmalıdır?",
      options: ["print()", "return", "input()"],
      answer: 1,
      explanation: "return, fonksiyonun sonucunu çağrıldığı yere geri gönderir.",
    },
    {
      question: "Fonksiyonun ilk satırına üç tırnakla yazılan açıklama metnine (docstring) ne işe yarar?",
      options: [
        "Kodun hızını artırır",
        "help(fonksiyon_adi) veya Jupyter'da Shift+Tab ile fonksiyonun belgesini gösterir",
        "Hata vermesine sebep olur",
      ],
      answer: 1,
      explanation: "Docstring'ler hem senin hem de ekip arkadaşlarının fonksiyonu help() ve Jupyter ipuçlarıyla kolayca anlamasını sağlar.",
    },
  ],
  jupyterHomework: {
    notebookName: "07_fonksiyonlar.ipynb",
    intro:
      "Kendi Jupyter defterinde yeniden kullanılabilir veri temizleme ve hesaplama fonksiyonları oluştur:",
    tasks: [
      "<code>07_fonksiyonlar.ipynb</code> defterini aç ve Markdown başlığını ekle.",
      "İçinde Türkçe docstring (<code>\"\"\"...\"\"\"</code>) bulunan <code>metin_temizle(metin)</code> fonksiyonu yaz: boşlukları silip küçük harfe çevirerek <code>return</code> etsin.",
      "Bir sonraki hücrede <code>metin_temizle?</code> (veya <code>help(metin_temizle)</code>) çalıştırarak kendi yazdığın yardım belgesinin Jupyter'da nasıl göründüğünü izle!",
      "Bir fiyat listesini indirim oranıyla güncelleyen bir fonksiyon yaz (varsayılan <code>indirim=0.10</code>) ve farklı listelerle test edip defteri kaydet.",
    ],
  },
};
