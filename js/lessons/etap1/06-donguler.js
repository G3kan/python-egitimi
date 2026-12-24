export default {
  id: "06-donguler",
  shortTitle: "Döngüler (for & while)",
  title: "Döngüler: for, while ve List Comprehension",
  duration: "18 dk",
  summary:
    "Aynı işlemi tek tek yazmak yerine bilgisayara yüzlerce veya binlerce veri üzerinde otomatik olarak yaptırmayı öğren.",
  goals: [
    "for döngüsü ile listeler, sözlükler ve range() üzerinde gezinmek",
    "while döngüsü ile koşula bağlı tekrarlar yapmak ve break/continue kullanmak",
    "Döngü + if birleşimiyle veri filtrelemek",
    "Veri biliminde çok sık görülen List Comprehension yapısını okumak ve yazmak",
  ],
  blocks: [
    {
      type: "section",
      title: "1. for Döngüsü — Veri Üzerinde Gezinmek",
      html: `
        <p>Elinde 1.000 öğrencinin notu varsa hepsini tek tek kontrol edemezsin. <code>for</code> döngüsü bir listedeki her elemanı sırayla eline alır ve istediğin işlemi yapar.</p>
      `,
    },
    {
      type: "playground",
      title: "Dene ve Gör: for Döngüsü ve range()",
      code: `fiyatlar = [100, 250, 80, 400]

print("--- %20 KDV Eklenmiş Fiyatlar ---")
for fiyat in fiyatlar:
    yeni_fiyat = fiyat * 1.20
    print(f"{fiyat} TL -> {yeni_fiyat:.1f} TL")

print("\\n--- 1'den 5'e kadar sayılar ---")
for i in range(1, 6):
    print("Adım:", i)`,
    },
    {
      type: "section",
      title: "2. while Döngüsü, break ve continue",
      html: `
        <p><code>while</code> döngüsü, verilen koşul <code>True</code> olduğu sürece çalışmaya devam eder. Döngüyü anında bitirmek için <code>break</code>, o adımı atlayıp sonrakine geçmek için <code>continue</code> kullanılır.</p>
      `,
    },
    {
      type: "playground",
      title: "Dene ve Gör: while ve break",
      code: `bakiye = 500
harcama_adimi = 150
tur = 0

while bakiye >= harcama_adimi:
    bakiye -= harcama_adimi
    tur += 1
    print(f"{tur}. alışveriş sonrası kalan: {bakiye} TL")

print("Bakiye sınırına ulaşıldı.")`,
    },
    {
      type: "section",
      title: "3. List Comprehension (Tek Satırda Liste Oluşturma)",
      html: `
        <p>Python'da bir listeden yeni bir liste üretmenin çok şık ve hızlı bir kısa yolu vardır: <strong>List Comprehension</strong>.</p>
      `,
    },
    {
      type: "callout",
      variant: "datascience",
      title: "Veri Bilimi Bağlantısı: Hızlı Veri Filtreleme",
      html: `<p>Veri bilimi kodlarında <code>[x for x in notlar if x >= 50]</code> gibi tek satırlık filtreleme ifadelerini çok sık göreceksin. Normal <code>for</code> döngüsünün kısa halidir!</p>`,
    },
    {
      type: "playground",
      title: "Dene ve Gör: Klasik for vs. List Comprehension",
      code: `notlar = [45, 78, 92, 30, 64, 88]

# Klasik yöntem
gecenler_1 = []
for n in notlar:
    if n >= 50:
        gecenler_1.append(n)

# List Comprehension (aynı iş, tek satır!)
gecenler_2 = [n for n in notlar if n >= 50]

print("Klasik:", gecenler_1)
print("Kısa yol:", gecenler_2)`,
    },
    {
      type: "exercise",
      title: "Yüksek Satışları Filtrele ve Topla",
      prompt: `
        <p>Verilen <code>satislar</code> listesinde <code>200</code> ve üzerindeki satışları bulup:</p>
        <ol>
          <li><code>yuksek_satislar</code> adlı yeni bir listede topla.</li>
          <li><code>yuksek_toplam</code> değişkenine bu yüksek satışların toplamını ata.</li>
        </ol>
      `,
      starterCode: `satislar = [120, 350, 180, 420, 200, 95, 510]

yuksek_satislar = []
# for döngüsü veya list comprehension ile 200 ve üzerini seç:


yuksek_toplam = 

print("Yüksek satışlar:", yuksek_satislar)
print("Toplam:", yuksek_toplam)`,
      hint: `<code>for s in satislar:</code> içinde <code>if s >= 200: yuksek_satislar.append(s)</code> yazabilir, ardından <code>sum(yuksek_satislar)</code> ile toplayabilirsin.`,
      solution: `satislar = [120, 350, 180, 420, 200, 95, 510]

yuksek_satislar = [s for s in satislar if s >= 200]
yuksek_toplam = sum(yuksek_satislar)

print("Yüksek satışlar:", yuksek_satislar)
print("Toplam:", yuksek_toplam)`,
      testCode: `
assert _ns.get("yuksek_satislar") == [350, 420, 200, 510], "yuksek_satislar listesi [350, 420, 200, 510] olmalı (200 dahil!)."
assert _ns.get("yuksek_toplam") == 1480, "yuksek_toplam 1480 olmalı."
`,
    },
  ],
  quiz: [
    {
      question: "range(1, 5) hangi sayıları üretir?",
      options: ["1, 2, 3, 4, 5", "1, 2, 3, 4", "0, 1, 2, 3, 4"],
      answer: 1,
      explanation: "range(başlangıç, bitiş) yapısında başlangıç dahildir, bitiş dahil değildir.",
    },
    {
      question: "Bir döngüyü koşul bitmeden anında sonlandırmak için hangi anahtar kelime kullanılır?",
      options: ["stop", "break", "continue"],
      answer: 1,
      explanation: "break döngüden tamamen çıkar; continue ise sadece o adımı atlayıp sonraki adıma geçer.",
    },
  ],
  jupyterHomework: {
    notebookName: "06_donguler.ipynb",
    intro:
      "Kendi Jupyter Notebook'unda döngülerle küçük bir veri temizleme ve özetleme alıştırması yap:",
    tasks: [
      "<code>06_donguler.ipynb</code> defterini oluştur ve Markdown başlığını ekle.",
      "İçinde dağınık yazılmış 6 isim bulunan bir liste tanımla (ör. <code>[' ali ', 'AYŞE', 'mehmet ']</code>) ve bir <code>for</code> döngüsüyle hepsini <code>.strip().title()</code> yapıp yeni bir listede topla.",
      "Aynı işlemi bir sonraki hücrede <strong>List Comprehension</strong> ile tek satırda yaz.",
      "Bir sözlüğün <code>.items()</code> metodu üzerinde <code>for anahtar, deger in ...</code> döngüsü kurarak ekrana düzenli bir tablo yazdır ve defteri kaydet.",
    ],
  },
};
