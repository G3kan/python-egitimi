export default {
  id: "03-operatorler-metin",
  shortTitle: "İşlemler & Metin Metotları",
  title: "İşlemler, Karşılaştırma ve Metinlerle Çalışma",
  duration: "18 dk",
  summary:
    "Matematiksel ve mantıksal operatörlerle hesap yapmayı, tip dönüşümlerini ve veri temizlemede en sık kullanılan metin (string) metotlarını öğren.",
  goals: [
    "Python matematik operatörlerini (+, -, *, /, //, %, **) kullanmak",
    "Karşılaştırma (==, !=, <, >) ve mantıksal (and, or, not) ifadeleri anlamak",
    "int(), float(), str() ile veri tiplerini dönüştürmek",
    "Metin temizleme için .strip(), .lower(), .upper(), .replace(), .split() metotlarını uygulamak",
  ],
  blocks: [
    {
      type: "section",
      title: "1. Matematiksel Operatörler",
      html: `
        <p>Python, dev bir hesap makinesi gibi çalışır. Dört işlemin yanında veri biliminde çok işimize yarayan üç özel operatör daha vardır:</p>
        <ul>
          <li><code>/</code> : Normal bölme (her zaman <code>float</code> döner: <code>10 / 2 → 5.0</code>)</li>
          <li><code>//</code> : Tam sayı bölmesi (küsüratı atar: <code>10 // 3 → 3</code>)</li>
          <li><code>%</code> : Kalan (Mod) bulma (<code>10 % 3 → 1</code> — tek/çift sayı kontrolünde sık kullanılır)</li>
          <li><code>**</code> : Üs alma (<code>2 ** 3 → 8</code> — karekök için <code>9 ** 0.5 → 3.0</code>)</li>
        </ul>
      `,
    },
    {
      type: "playground",
      title: "Dene ve Gör: Hesaplama ve Karşılaştırma",
      code: `a = 15
b = 4

print("Toplam:", a + b)
print("Normal bölme:", a / b)
print("Tam bölme:", a // b)
print("Kalan (mod):", a % b)
print("Üs alma (2^5):", 2 ** 5)

# Karşılaştırma ve Mantıksal Operatörler (True / False döner)
yas = 22
ehliyet_var = True
print("18'den büyük mü?", yas >= 18)
print("Araba kullanabilir mi?", yas >= 18 and ehliyet_var)`,
    },
    {
      type: "section",
      title: "2. Tip Dönüşümü (Casting)",
      html: `
        <p>Bazen bir sayı metin olarak gelir: <code>"250"</code>. Bununla toplama yapmak için önce <code>int("250")</code> veya <code>float("250.5")</code> ile sayıya çeviririz.</p>
      `,
    },
    {
      type: "section",
      title: "3. Metin (String) Temizleme Metotları",
      html: `
        <p>Metinlerin sonuna nokta (<code>.</code>) koyarak hazır yeteneklerini (<strong>metotlarını</strong>) çağırabiliriz:</p>
        <ul>
          <li><code>.strip()</code> : Başındaki ve sonundaki gereksiz boşlukları temizler</li>
          <li><code>.lower()</code> / <code>.upper()</code> : Tüm harfleri küçük / büyük yapar</li>
          <li><code>.replace("eski", "yeni")</code> : Metin içindeki bir parçayı değiştirir</li>
          <li><code>.split(",")</code> : Metni belirli bir ayıraca göre parçalayıp listeye çevirir</li>
        </ul>
      `,
    },
    {
      type: "callout",
      variant: "datascience",
      title: "Veri Bilimi Bağlantısı: Kirli Veriyi Temizlemek",
      html: `<p>Anketlerden veya Excel tablolarından gelen veriler genelde dağınıktır: <code>"  ankara "</code>, <code>"ANKARA"</code>, <code>"Ankara"</code>. Bilgisayar bunları 3 farklı şehir sanır! Tek bir <code>sehir.strip().lower()</code> komutuyla hepsini <code>"ankara"</code> haline getirip veriyi temizlersin.</p>`,
    },
    {
      type: "playground",
      title: "Dene ve Gör: Kirli Veriyi Temizle",
      code: `ham_veri = "   1.250 TL   "
temiz = ham_veri.strip().replace(" TL", "").replace(".", "")
fiyat = int(temiz)

print("Temizlenmiş metin:", temiz)
print("KDV dahil (%20):", fiyat * 1.20)

etiketler = "python,veri bilimi,yapay zeka"
print("Parçalanmış liste:", etiketler.split(","))`,
    },
    {
      type: "exercise",
      title: "Kirli Şehir ve Fiyat Verisini Temizle",
      prompt: `
        <p>Elinde <code>ham_sehir = "  iStanBul  "</code> ve <code>ham_fiyat = "450 TL"</code> verileri var.</p>
        <ol>
          <li><code>temiz_sehir</code> değişkenini: baş/son boşlukları silinmiş ve tüm harfleri küçük olacak şekilde oluştur (<code>"istanbul"</code>).</li>
          <li><code>fiyat_sayi</code> değişkenini: <code>" TL"</code> kısmını silip tam sayıya (<code>int</code>) çevirerek oluştur (<code>450</code>).</li>
          <li><code>indirimli_fiyat</code> değişkenine <code>fiyat_sayi</code>'nın %10 indirimli halini (<code>fiyat_sayi * 0.9</code>) ata ve ekrana yazdır.</li>
        </ol>
      `,
      starterCode: `ham_sehir = "  iStanBul  "
ham_fiyat = "450 TL"

temiz_sehir = 
fiyat_sayi = 
indirimli_fiyat = 

print(temiz_sehir, indirimli_fiyat)`,
      hint: `<code>ham_sehir.strip().lower()</code> kullanabilirsin. Fiyat için: <code>int(ham_fiyat.replace(" TL", ""))</code>.`,
      solution: `ham_sehir = "  iStanBul  "
ham_fiyat = "450 TL"

temiz_sehir = ham_sehir.strip().lower()
fiyat_sayi = int(ham_fiyat.replace(" TL", ""))
indirimli_fiyat = fiyat_sayi * 0.9

print(temiz_sehir, indirimli_fiyat)`,
      testCode: `
assert _ns.get("temiz_sehir") == "istanbul", "temiz_sehir değeri 'istanbul' olmalı (küçük harf ve boşluksuz)."
assert _ns.get("fiyat_sayi") == 450 and isinstance(_ns.get("fiyat_sayi"), int), "fiyat_sayi tam sayı (int) olarak 450 olmalı."
assert abs(_ns.get("indirimli_fiyat", 0) - 405.0) < 1e-6, "indirimli_fiyat 405.0 olmalı (450 * 0.9)."
`,
    },
  ],
  quiz: [
    {
      question: "17 % 5 işleminin sonucu kaçtır?",
      options: ["3", "2", "3.4"],
      answer: 1,
      explanation: "17'nin 5'e bölümünden kalan 2'dir (% operatörü kalanı verir).",
    },
    {
      question: 'Python\'da eşitlik kontrolü (iki değer eşit mi?) hangi operatörle yapılır?',
      options: ["=", "==", "!="],
      answer: 1,
      explanation: "Tek = atama yapar, çift == ise iki değerin eşit olup olmadığını kontrol eder.",
    },
  ],
  jupyterHomework: {
    notebookName: "03_operatorler_ve_metin.ipynb",
    intro:
      "Kendi Jupyter defterinde hem hesaplama hem de gerçek hayat metin temizleme pratiği yap:",
    tasks: [
      "<code>03_operatorler_ve_metin.ipynb</code> defterini oluştur ve Markdown başlık ekle.",
      "Bir hücrede Vücut Kitle İndeksi (VKİ) hesapla: <code>kilo / (boy ** 2)</code> formülünü kullanarak sonucu <code>f-string</code> ile yazdır.",
      "Başka bir hücrede <code>eposta = '  Ali.Yilmaz@ORNEK.COM  '</code> metnini temizleyip tamamen küçük harfli ve boşluksuz hale getir, ardından <code>.split('@')</code> ile kullanıcı adı ve alan adını ayır.",
      "Son hücrede <code>str.replace?</code> çalıştırarak Jupyter'da metot belgesini incele ve defteri kaydet.",
    ],
  },
};
