export default {
  id: "02-print-degiskenler",
  shortTitle: "print() ve Değişkenler",
  title: "İlk Kodum, print() ve Değişkenler",
  duration: "15 dk",
  summary:
    "Python'da ekrana çıktı yazdırmayı, verileri değişkenlerde saklamayı, temel veri tiplerini (int, float, str, bool) ve modern f-string biçimlendirmeyi öğren.",
  goals: [
    "print() fonksiyonu ile metin ve sayı yazdırmak",
    "Yorum satırları (#) ile koduna not düşmek",
    "Değişken tanımlamak ve doğru isimlendirme kurallarını uygulamak",
    "Temel veri tiplerini (int, float, str, bool) ve type() fonksiyonunu kullanmak",
    "f-string ile temiz ve okunabilir çıktılar üretmek",
  ],
  blocks: [
    {
      type: "section",
      title: "1. print() ve Yorum Satırları",
      html: `
        <p><code>print()</code> fonksiyonu, parantezin içine verdiğin bilgiyi ekrana yazdırır. Metin yazdırırken tek tırnak (<code>'...'</code>) veya çift tırnak (<code>"..."</code>) kullanırız.</p>
        <p><code>#</code> işaretiyle başlayan kısımlar <strong>yorum satırıdır</strong>. Python bunları çalıştırmaz; sadece senin veya ekip arkadaşlarının kodu anlaması için notlardır.</p>
      `,
    },
    {
      type: "playground",
      title: "Dene ve Gör: print() Kullanımı",
      code: `# Bu bir yorum satırıdır, ekranda görünmez
print("Veri bilimine hoş geldin!")
print("Bugün", 2026, "yılındayız.")
print("Elma", "Armut", "Muz", sep=" - ")`,
    },
    {
      type: "section",
      title: "2. Değişken Nedir? (Etiketli Kutu Benzetmesi)",
      html: `
        <p>Değişkeni, içine bir değer koyup üzerine etiket yapıştırdığın bir <strong>kutu</strong> gibi düşünebilirsin. Python'da <code>=</code> işareti "eşittir" değil, <strong>"sağdaki değeri soldaki kutuya koy (ata)"</strong> anlamına gelir.</p>
        <ul>
          <li>Değişken adları harf veya <code>_</code> ile başlar (rakamla başlayamaz: <code>1sayi</code> hatalıdır).</li>
          <li>Boşluk içermez; kelimeler arasına alt çizgi konur (<code>ogrenci_sayisi</code> — buna <em>snake_case</em> denir).</li>
          <li>Büyük/küçük harf duyarlıdır: <code>yas</code> ve <code>Yas</code> iki farklı değişkendir.</li>
        </ul>
      `,
    },
    {
      type: "section",
      title: "3. Dört Temel Veri Tipi ve type()",
      html: `
        <div class="table-wrap">
          <table class="data-table">
            <thead>
              <tr><th>Tip</th><th>Açıklama</th><th>Örnek</th></tr>
            </thead>
            <tbody>
              <tr><td><code>int</code></td><td>Tam sayı</td><td><code>42</code>, <code>-7</code>, <code>0</code></td></tr>
              <tr><td><code>float</code></td><td>Ondalıklı sayı (nokta ile!)</td><td><code>3.14</code>, <code>98.6</code></td></tr>
              <tr><td><code>str</code></td><td>Metin (String)</td><td><code>"İstanbul"</code>, <code>'Python'</code></td></tr>
              <tr><td><code>bool</code></td><td>Mantıksal değer (Doğru/Yanlış)</td><td><code>True</code>, <code>False</code></td></tr>
            </tbody>
          </table>
        </div>
        <p>Bir değişkenin hangi tipte olduğunu öğrenmek için <code>type(degisken)</code> fonksiyonunu kullanırız.</p>
      `,
    },
    {
      type: "callout",
      variant: "datascience",
      title: "Veri Bilimi Bağlantısı: Veri Tipleri Neden Önemli?",
      html: `<p>Gerçek veri setlerinde bazen fiyatlar sayı yerine metin (<code>"150.5"</code>) olarak gelir. Metinle ortalama alamazsın! Bu yüzden bir veri setini açtığında ilk yapacağın işlerden biri sütunların tiplerini (<code>int</code>, <code>float</code>, <code>str</code>) kontrol etmektir.</p>`,
    },
    {
      type: "playground",
      title: "Dene ve Gör: Değişkenler, type() ve f-string",
      description:
        "Metnin başına <code>f</code> koyup süslü parantez <code>{...}</code> içine değişken yazmaya <strong>f-string</strong> denir. Çok temiz çıktı verir!",
      code: `sehir = "Ankara"
nufus_milyon = 5.8
plaka = 6
baskent_mi = True

print(type(sehir))
print(type(nufus_milyon))
print(type(plaka))
print(type(baskent_mi))

print(f"{sehir} (Plaka: {plaka}) yaklaşık {nufus_milyon} milyon nüfusa sahiptir.")`,
    },
    {
      type: "exercise",
      title: "Ürün Bilgi Kartı Oluştur",
      prompt: `
        <p>Aşağıdaki değişkenleri tanımla ve bir <code>f-string</code> ile ekrana yazdır:</p>
        <ul>
          <li><code>urun_adi</code> değişkenine bir metin (<code>str</code>) ata (ör. <code>"Kahve"</code>)</li>
          <li><code>fiyat</code> değişkenine bir ondalıklı veya tam sayı (<code>float</code> veya <code>int</code>) ata (ör. <code>85.5</code>)</li>
          <li><code>stokta_mi</code> değişkenine <code>True</code> değerini ata</li>
          <li><code>print()</code> kullanarak hem ürün adını hem fiyatını ekrana yazdır.</li>
        </ul>
      `,
      starterCode: `# Değişkenlerini aşağıda tanımla:
urun_adi = 
fiyat = 
stokta_mi = 

# Ekrana f-string ile yazdır:
`,
      hint: `Metinleri tırnak içine almayı unutma: <code>urun_adi = "Kahve"</code>, <code>fiyat = 85.5</code>, <code>stokta_mi = True</code>. Sonra <code>print(f"{urun_adi}: {fiyat} TL")</code> yazabilirsin.`,
      solution: `urun_adi = "Kahve"
fiyat = 85.5
stokta_mi = True

print(f"{urun_adi} fiyatı: {fiyat} TL (Stokta: {stokta_mi})")`,
      testCode: `
assert "urun_adi" in _ns and isinstance(_ns["urun_adi"], str) and len(_ns["urun_adi"]) > 0, "urun_adi adında boş olmayan bir metin (str) değişkeni tanımlamalısın."
assert "fiyat" in _ns and isinstance(_ns["fiyat"], (int, float)) and not isinstance(_ns["fiyat"], bool), "fiyat adında sayısal (int veya float) bir değişken tanımlamalısın."
assert "stokta_mi" in _ns and _ns["stokta_mi"] is True, "stokta_mi değişkeni True (bool) olmalı."
assert _ns["urun_adi"] in _output and str(_ns["fiyat"]) in _output, "print() çıktısında hem urun_adi hem fiyat değeri görünmeli."
`,
    },
  ],
  quiz: [
    {
      question: "Aşağıdakilerden hangisi geçerli bir Python değişken adıdır?",
      options: ["2_ogrenci", "ogrenci adi", "ogrenci_adi_2"],
      answer: 2,
      explanation:
        "Değişken adları rakamla başlayamaz ve boşluk içeremez. Harf ve alt çizgi (_) ile başlayan ogrenci_adi_2 geçerlidir.",
    },
    {
      question: 'type("42") ifadesinin sonucu nedir?',
      options: ["int", "str", "float"],
      answer: 1,
      explanation:
        'Tırnak işareti içindeki her şey (sayı gibi görünse bile) Python\'da metin yani str (string) tipindedir.',
    },
  ],
  jupyterHomework: {
    notebookName: "02_print_ve_degiskenler.ipynb",
    intro:
      "Şimdi kendi Jupyter Notebook'unda bu derste öğrendiklerini pekiştir:",
    tasks: [
      "<code>02_print_ve_degiskenler.ipynb</code> adında yeni bir defter oluştur ve ilk hücreye Markdown ile <code># Bölüm 2: Değişkenler ve Veri Tipleri</code> başlığını ekle.",
      "Kendini tanıtan 4 değişken oluştur: <code>ad</code> (str), <code>yas</code> (int), <code>boy</code> (float), <code>python_seviyor_mu</code> (bool).",
      "Yeni bir kod hücresinde bu 4 değişkenin tiplerini <code>type()</code> ile yazdır.",
      "Başka bir hücrede <code>f-string</code> kullanarak tek bir cümle halinde kendini tanıtan çıktıyı <code>print()</code> ile yazdır ve defteri kaydet.",
    ],
  },
};
