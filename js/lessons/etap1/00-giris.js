export default {
  id: "00-giris",
  shortTitle: "Neden Python? Niçin? Nasıl?",
  title: "Giriş: Neden Python? Niçin? Nasıl?",
  duration: "10 dk",
  summary:
    "Daha önce hiç kod yazmadıysan doğru yerdesin! Python'ın ne olduğunu, veri biliminde neden en çok tercih edildiğini ve bu eğitimi nasıl en verimli şekilde takip edeceğini keşfet.",
  goals: [
    "Programlamanın aslında ne olduğunu günlük hayattan benzetmelerle kavramak",
    "Python'ın neden veri bilimi ve yapay zekâ dünyasının ortak dili olduğunu anlamak",
    "Bu sitedeki canlı kod alanlarını kullanmayı öğrenip ilk Python kodunu çalıştırmak",
    "Etap 1 (Python Temelleri) → Etap 2 (Veri Bilimi) yol haritasını görmek",
  ],
  blocks: [
    {
      type: "section",
      title: "Programlama Nedir? (Gözün Hiç Korkmasın)",
      html: `
        <p>Programlama, bilgisayara adım adım ne yapması gerektiğini anlatmaktır. Tıpkı bir yemek tarifinde <em>"1. Suyu kaynat, 2. Makarnayı ekle, 3. 8 dakika bekle"</em> demek gibi, bilgisayara da net adımlar veririz.</p>
        <p>Aradaki tek fark: Bilgisayarlar Türkçe veya İngilizce değil, <strong>programlama dilleri</strong> üzerinden verilen açık ve kesin talimatları anlar. <strong>Python</strong>, bu diller arasında insan diline en yakın, okuması ve yazması en kolay olanıdır.</p>
      `,
    },
    {
      type: "section",
      title: "Neden ve Niçin Python?",
      html: `
        <ul>
          <li><strong>Okuması kolay, sade sözdizimi:</strong> Karmaşık semboller yerine neredeyse düz İngilizce cümleler gibi okunur.</li>
          <li><strong>Veri bilimi ve yapay zekânın 1 numaralı dili:</strong> NumPy, Pandas, Scikit-learn, PyTorch gibi dev kütüphaneler Python üzerine kuruludur.</li>
          <li><strong>Dev topluluk ve ücretsiz kaynak:</strong> Karşılaştığın her hatanın veya sorunun cevabını saniyeler içinde bulabilirsin.</li>
          <li><strong>Tek dille çok iş:</strong> Sadece veri analizi değil; otomasyon, web geliştirme, yapay zekâ ve bilimsel hesaplamada da kullanılır.</li>
        </ul>
      `,
    },
    {
      type: "callout",
      variant: "datascience",
      title: "Veri Bilimi Yol Haritamız",
      html: `
        <p>Bu eğitim iki büyük etaptan oluşuyor:</p>
        <p><strong>Etap 1 (Şu an buradasın):</strong> Hiç bilmeyenler için <code>print()</code>'ten <code>class</code> kavramına kadar Python temelleri, <code>import</code> ve <code>help()</code> kullanımı, ayrıca kendi bilgisayarında <strong>Anaconda &amp; Jupyter Notebook</strong> pratiği.</p>
        <p><strong>Etap 2 (Yakında):</strong> NumPy, Pandas, veri temizleme, grafik çizimi (Matplotlib/Seaborn) ve gerçek veri setleriyle analiz!</p>
      `,
    },
    {
      type: "section",
      title: "Bu Eğitim Nasıl Çalışıyor?",
      html: `
        <p>Bu sitede gördüğün tüm kod kutuları <strong>doğrudan senin tarayıcında</strong> gerçek Python 3 çalıştırır. Hiçbir sunucuya bağlı değildir ve kurulum gerektirmez.</p>
        <p>Aynı zamanda gerçek bir veri bilimci gibi alışkanlık kazanman için, <strong>her bölümün sonunda</strong> kendi bilgisayarındaki Anaconda &amp; Jupyter Notebook ortamında yapacağın kısa ve işaretlenebilir ödevler seni bekliyor.</p>
      `,
    },
    {
      type: "playground",
      title: "İlk Deneme: Tarayıcıda Gerçek Python Çalıştır!",
      description:
        "Aşağıdaki <strong>▶ Çalıştır</strong> butonuna bas (ilk çalıştırmada Python motorunun yüklenmesi 3–5 saniye sürebilir). Ardından metni kendi adınla değiştirip tekrar dene!",
      code: `print("Merhaba Python! Veri bilimi yolculuğum başlıyor.")
print("3 + 5 =", 3 + 5)`,
    },
    {
      type: "callout",
      variant: "tip",
      title: "Yeni Başlayanlar İçin Altın Kural: Hata Almaktan Korkma!",
      html: `<p>Kod yazarken kırmızı hata mesajları görmek son derece normaldir; deneyimli yazılımcılar bile her gün hata görür. Hata mesajı bilgisayarın sana <em>"Şu satırda ne demek istediğini anlayamadım"</em> deme şeklidir. Bu sitede hata aldığında altında <strong>Türkçe ipucu</strong> da göreceksin.</p>`,
    },
  ],
  quiz: [
    {
      question: "Veri biliminde Python'ın en çok tercih edilmesinin temel sebebi nedir?",
      options: [
        "Sadece çok pahalı bilgisayarlarda çalışması",
        "Okunabilir olması ve NumPy, Pandas gibi güçlü veri bilimi kütüphanelerine sahip olması",
        "Yalnızca oyun yapmak için tasarlanmış olması",
      ],
      answer: 1,
      explanation:
        "Python hem öğrenmesi kolay sade bir dildir hem de veri analizi ve yapay zekâ için en zengin kütüphane ekosistemine sahiptir.",
    },
    {
      question: "Bu sitedeki kod kutularını çalıştırmak için bilgisayarına önceden Python kurman gerekir mi?",
      options: [
        "Hayır, kodlar doğrudan tarayıcının içinde gerçek Python ile çalışır",
        "Evet, mutlaka ücretli bir sunucu kiralamak gerekir",
      ],
      answer: 0,
      explanation:
        "Tarayıcıda WebAssembly (Pyodide) teknolojisi sayesinde kurulumsuz gerçek Python çalıştırıyoruz. Kendi bilgisayarındaki pratikler içinse bir sonraki bölümde Anaconda ve Jupyter'ı kuracağız.",
    },
  ],
  jupyterHomework: {
    notebookName: "Hazırlık (Kurulum Öncesi)",
    intro:
      "Bir sonraki bölümde Anaconda ve Jupyter Notebook kuracağız. Şimdiden küçük bir hazırlık yaparak yolculuğa hazır ol:",
    tasks: [
      "Bilgisayarında eğitim dosyalarını düzenli tutacağın bir klasör oluştur (örneğin Masaüstü'nde <code>python-egitimim</code> klasörü).",
      "Yukarıdaki canlı kod alanında kendi adını yazdırarak ilk Python çıktını al.",
      "Üst menüdeki <strong>⚡ Serbest Alan</strong> butonuna tıklayıp rastgele bir toplama veya çarpma işlemi dene.",
    ],
  },
};
