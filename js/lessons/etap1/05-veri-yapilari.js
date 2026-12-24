export default {
  id: "05-veri-yapilari",
  shortTitle: "Veri Yapıları (list, dict, tuple, set)",
  title: "Veri Yapıları: Listeler, Sözlükler, Demetler ve Kümeler",
  duration: "22 dk",
  summary:
    "Veri biliminde tek bir sayıyla değil, binlerce veriyle çalışırız. Verileri düzenli tutmanın dört temel yolunu: list, dict, tuple ve set kavramlarını öğren.",
  goals: [
    "Liste (list) oluşturmak, indekslemek, dilimlemek (slicing) ve eleman eklemek",
    "Sözlük (dict) ile anahtar–değer (key–value) çiftleri kurmak",
    "Demet (tuple) ve Küme (set) yapılarını ne zaman kullanacağını bilmek",
    "len(), sum(), min(), max() gibi yerleşik özet fonksiyonlarını listelerde uygulamak",
  ],
  blocks: [
    {
      type: "section",
      title: "1. Listeler (list) — Sıralı ve Değiştirilebilir",
      html: `
        <p>Liste, birden fazla veriyi köşeli parantez <code>[...]</code> içinde sırayla tutar. Python'da indeksleme her zaman <strong>0'dan başlar</strong>! Sondan saymak için negatif indeks (<code>-1</code> son eleman) kullanılır.</p>
        <ul>
          <li><code>sayilar[0]</code> → İlk eleman</li>
          <li><code>sayilar[-1]</code> → Son eleman</li>
          <li><code>sayilar[1:4]</code> → 1. indeksten 4. indekse kadar dilim (4 dahil değil)</li>
          <li><code>sayilar.append(99)</code> → Listenin sonuna eleman ekler</li>
        </ul>
      `,
    },
    {
      type: "playground",
      title: "Dene ve Gör: Liste İşlemleri ve Özet İstatistikler",
      code: `satislar = [120, 340, 210, 480, 190]

print("İlk gün:", satislar[0])
print("Son gün:", satislar[-1])
print("İlk 3 gün:", satislar[:3])

satislar.append(510)
print("Yeni liste:", satislar)
print("Toplam gün:", len(satislar))
print("Toplam satış:", sum(satislar))
print("En düşük / En yüksek:", min(satislar), "/", max(satislar))
print("Ortalama satış:", sum(satislar) / len(satislar))`,
    },
    {
      type: "section",
      title: "2. Sözlükler (dict) — Anahtar : Değer Yapısı",
      html: `
        <p>Sözlük, verileri süslü parantez <code>{...}</code> içinde <strong>anahtar: değer</strong> (<code>key: value</code>) çiftleri halinde saklar. Gerçek hayattaki bir kimlik kartı veya JSON verisi gibidir.</p>
      `,
    },
    {
      type: "callout",
      variant: "datascience",
      title: "Veri Bilimi Bağlantısı: Pandas Tabloları Sözlüklerden Doğar!",
      html: `<p>Etap 2'de Pandas ile tablo (DataFrame) oluştururken en sık kullandığımız yöntem bir Python sözlüğüdür: <code>{"isim": ["Ali", "Ayşe"], "puan": [85, 92]}</code>. Sözlük mantığını şimdi kavramak Pandas'ı çok kolaylaştıracak.</p>`,
    },
    {
      type: "playground",
      title: "Dene ve Gör: Sözlük (dict) Kullanımı",
      code: `ogrenci = {
    "ad": "Zeynep",
    "bolum": "Veri Bilimi",
    "notlar": [88, 94, 90]
}

print("Öğrenci:", ogrenci["ad"])
print("Not ortalaması:", sum(ogrenci["notlar"]) / len(ogrenci["notlar"]))

# Yeni anahtar ekleme
ogrenci["mezun_mu"] = False
print("Anahtarlar:", list(ogrenci.keys()))`,
    },
    {
      type: "section",
      title: "3. Kısaca Demet (tuple) ve Küme (set)",
      html: `
        <ul>
          <li><strong>Demet (<code>tuple</code>):</strong> Normal parantez <code>(41.0, 29.0)</code> ile yazılır. Liste gibidir ama oluşturulduktan sonra <strong>değiştirilemez</strong> (koordinatlar, sabit ayarlar için ideal).</li>
          <li><strong>Küme (<code>set</code>):</strong> Süslü parantez <code>{"elma", "armut"}</code> ile yazılır. <strong>Tekrar eden elemanları otomatik siler!</strong> Veri setindeki benzersiz kategorileri bulmak için birebirdir.</li>
        </ul>
      `,
    },
    {
      type: "playground",
      title: "Dene ve Gör: set() ile Benzersiz Değerleri Bulma",
      code: `sehirler = ["Ankara", "İzmir", "Ankara", "Bursa", "İzmir", "Ankara"]
benzersiz_sehirler = set(sehirler)

print("Tüm kayıtlar:", len(sehirler))
print("Benzersiz şehirler:", benzersiz_sehirler)
print("Kaç farklı şehir var?", len(benzersiz_sehirler))`,
    },
    {
      type: "exercise",
      title: "Haftalık Sıcaklık Özeti",
      prompt: `
        <p>Verilen <code>sicakliklar</code> listesini kullanarak:</p>
        <ol>
          <li>Listeye <code>.append()</code> ile <code>26</code> değerini ekle.</li>
          <li><code>ortalama</code> değişkenine listenin ortalamasını hesaplayıp ata.</li>
          <li><code>ozet</code> adında bir sözlük (<code>dict</code>) oluştur: içinde <code>"en_yuksek"</code>, <code>"en_dusuk"</code> ve <code>"ortalama"</code> anahtarları ve ilgili değerleri olsun.</li>
        </ol>
      `,
      starterCode: `sicakliklar = [20, 22, 19, 25, 24]

# 1) 26 değerini ekle:

# 2) Ortalamayı hesapla:
ortalama = 

# 3) ozet sözlüğünü oluştur:
ozet = {
    
}

print(ozet)`,
      hint: `<code>sicakliklar.append(26)</code> ekledikten sonra <code>sum(sicakliklar) / len(sicakliklar)</code> ile ortalamayı, <code>max(sicakliklar)</code> ve <code>min(sicakliklar)</code> ile uç değerleri bulabilirsin.`,
      solution: `sicakliklar = [20, 22, 19, 25, 24]
sicakliklar.append(26)
ortalama = sum(sicakliklar) / len(sicakliklar)

ozet = {
    "en_yuksek": max(sicakliklar),
    "en_dusuk": min(sicakliklar),
    "ortalama": ortalama
}

print(ozet)`,
      testCode: `
assert len(_ns.get("sicakliklar", [])) == 6 and _ns["sicakliklar"][-1] == 26, "sicakliklar listesine 26 eklenmeli (toplam 6 eleman)."
assert abs(_ns.get("ortalama", 0) - (136 / 6)) < 1e-6, "ortalama doğru hesaplanmamış."
ozet = _ns.get("ozet")
assert isinstance(ozet, dict), "ozet bir sözlük (dict) olmalı."
assert ozet.get("en_yuksek") == 26, "ozet['en_yuksek'] 26 olmalı."
assert ozet.get("en_dusuk") == 19, "ozet['en_dusuk'] 19 olmalı."
assert abs(ozet.get("ortalama", 0) - (136 / 6)) < 1e-6, "ozet['ortalama'] değeri doğru olmalı."
`,
    },
  ],
  quiz: [
    {
      question: "meyveler = ['elma', 'armut', 'muz'] listesinde meyveler[1] neyi verir?",
      options: ["'elma'", "'armut'", "'muz'"],
      answer: 1,
      explanation: "Python'da indeksler 0'dan başlar: 0 -> 'elma', 1 -> 'armut', 2 -> 'muz'.",
    },
    {
      question: "Bir listedeki tekrar eden değerleri temizleyip sadece benzersiz olanları görmek için hangisi en pratiktir?",
      options: ["set(liste)", "tuple(liste)", "int(liste)"],
      answer: 0,
      explanation: "set() küme yapısı her elemandan yalnızca bir tane barındırır.",
    },
  ],
  jupyterHomework: {
    notebookName: "05_veri_yapilari.ipynb",
    intro:
      "Kendi Jupyter Notebook'unda küçük bir mini veri kataloğu oluştur:",
    tasks: [
      "<code>05_veri_yapilari.ipynb</code> defterini aç ve Markdown ile bölüm başlığını yaz.",
      "Son 7 günlük adım sayını (veya hayali 7 sayı) bir <code>list</code> içinde tut; <code>sum()</code>, <code>min()</code>, <code>max()</code> ve ortalamayı hesapla.",
      "Sevdiğin bir film veya kitap için <code>ad</code>, <code>yil</code>, <code>puan</code> ve <code>turler</code> (liste) anahtarlarını içeren bir <code>dict</code> oluştur.",
      "İçinde tekrar eden şehir adları olan 8 elemanlı bir liste yaz ve <code>set()</code> ile kaç benzersiz şehir olduğunu bulup defteri kaydet.",
    ],
  },
};
