export default {
  id: "01-anaconda-jupyter",
  shortTitle: "Anaconda & Jupyter Notebook",
  title: "Çalışma Ortamın: Anaconda & Jupyter Notebook",
  duration: "20 dk",
  summary:
    "Veri bilimcilerin her gün kullandığı iki temel aracı tanı: Anaconda ve Jupyter Notebook. Kurulumdan ilk defterini (.ipynb) oluşturmaya kadar adım adım rehber.",
  goals: [
    "Anaconda'nın ne işe yaradığını ve neden düz Python kurulumu yerine tercih edildiğini anlamak",
    "Jupyter Notebook'taki Kod (Code) ve Not (Markdown) hücrelerini ayırt etmek",
    "En önemli Jupyter kısayollarını (Shift+Enter, A, B, M, Y, ?) öğrenmek",
    "Kendi bilgisayarında ilk Jupyter Notebook dosyanı oluşturup çalıştırmak",
  ],
  blocks: [
    {
      type: "section",
      title: "Anaconda Nedir? Neden Kullanırız?",
      html: `
        <p>Python'ı tek başına kurduğunda elinde sadece "boş bir mutfak" olur; veri bilimi için gereken tencere, tava ve malzemeleri (NumPy, Pandas, Matplotlib, Jupyter vb.) tek tek kurman gerekir.</p>
        <p><strong>Anaconda</strong> ise veri bilimi için hazırlanmış <strong>hepsi bir arada ücretsiz bir pakettir</strong>. Tek bir kurulumla şunlara aynı anda sahip olursun:</p>
        <ul>
          <li><strong>Python</strong> (güncel sürüm)</li>
          <li><strong>Jupyter Notebook &amp; JupyterLab</strong> (etkileşimli kod defteri)</li>
          <li><strong>Veri bilimi kütüphaneleri</strong> (NumPy, Pandas, Matplotlib, Scikit-learn hazır gelir)</li>
          <li><strong>Conda</strong> (paket ve sanal ortam yöneticisi)</li>
        </ul>
      `,
    },
    {
      type: "section",
      title: "Adım Adım Kurulum ve Başlatma",
      html: `
        <ol>
          <li><a href="https://www.anaconda.com/download" target="_blank" rel="noopener">anaconda.com/download</a> adresine git ve işletim sistemine (Windows / macOS / Linux) uygun <strong>Anaconda Distribution</strong> yükleyicisini indir.</li>
          <li>Kurulum sihirbazında varsayılan ayarlarla ilerleyerek kurulumu tamamla.</li>
          <li>Kurulum bitince bilgisayarında <strong>Anaconda Navigator</strong> uygulamasını aç.</li>
          <li>Açılan ekranda <strong>Jupyter Notebook</strong> (veya modern arayüzü <strong>JupyterLab</strong>) kartındaki <strong>Launch</strong> butonuna tıkla.</li>
          <li>Tarayıcında otomatik olarak dosya yöneticisi açılacak! Sağ üstten <strong>New → Python 3 (ipykernel)</strong> diyerek ilk defterini oluşturabilirsin.</li>
        </ol>
      `,
    },
    {
      type: "callout",
      variant: "info",
      title: "Bilgisayarın Yavaşsa veya Kurulum Yapamıyorsan: Google Colab",
      html: `<p>Eğer şu an kurulum yapmak istemiyorsan, tarayıcıda ücretsiz çalışan <a href="https://colab.research.google.com" target="_blank" rel="noopener">Google Colab</a> da neredeyse birebir aynı Jupyter Notebook mantığıyla çalışır. Tüm ödevleri orada da yapabilirsin!</p>`,
    },
    {
      type: "section",
      title: "Jupyter Notebook Mantığı: Hücreler (Cells)",
      html: `
        <p>Jupyter Notebook, adı üzerinde bir <strong>defterdir</strong> (dosya uzantısı <code>.ipynb</code>). Sayfa, alt alta dizilmiş <strong>hücrelerden (cell)</strong> oluşur. İki temel hücre tipi vardır:</p>
        <ul>
          <li><strong>Code (Kod) Hücresi:</strong> İçine Python kodu yazarsın ve çalıştırdığında çıktısı hemen altında görünür.</li>
          <li><strong>Markdown (Not) Hücresi:</strong> İçine başlıklar, açıklamalar, listeler ve analiz yorumları yazarsın. Veri biliminde kodun yanına "burada ne buldum?" notunu düşmek çok önemlidir.</li>
        </ul>
      `,
    },
    {
      type: "code",
      label: "Markdown Hücresi Örneği (Jupyter'da deneyebilirsin)",
      code: `# İlk Python Defterim
## Bugün Neler Öğrendim?
- **Anaconda** ile Python ve kütüphaneler hazır gelir.
- **Jupyter Notebook** içinde hem kod hem açıklama yazabilirim.
- Hücre çalıştırmak için \`Shift + Enter\` kullanılır.`,
    },
    {
      type: "section",
      title: "Hayat Kurtaran Jupyter Kısayolları",
      html: `
        <p>Jupyter'da hücrenin sol kenarına tıkladığında (veya <code>Esc</code>'e bastığında) <strong>Komut Modu</strong>'na geçersin. Bu modda şu tek harfli kısayollar seni çok hızlandırır:</p>
        <div class="table-wrap">
          <table class="data-table">
            <thead>
              <tr><th>Kısayol</th><th>Ne İşe Yarar?</th></tr>
            </thead>
            <tbody>
              <tr><td><code>Shift + Enter</code></td><td>Aktif hücreyi çalıştırır ve bir sonraki hücreye geçer</td></tr>
              <tr><td><code>Ctrl + Enter</code></td><td>Aktif hücreyi çalıştırır, aynı hücrede kalır</td></tr>
              <tr><td><code>A</code> (Komut modunda)</td><td>Üstüne (Above) yeni hücre ekler</td></tr>
              <tr><td><code>B</code> (Komut modunda)</td><td>Altına (Below) yeni hücre ekler</td></tr>
              <tr><td><code>M</code> (Komut modunda)</td><td>Hücreyi <strong>Markdown</strong> (not) hücresine çevirir</td></tr>
              <tr><td><code>Y</code> (Komut modunda)</td><td>Hücreyi <strong>Code</strong> (kod) hücresine çevirir</td></tr>
              <tr><td><code>D, D</code> (iki kez D)</td><td>Seçili hücreyi siler</td></tr>
              <tr><td><code>print?</code> veya <code>Shift + Tab</code></td><td>Bir fonksiyonun nasıl kullanıldığını anında gösterir!</td></tr>
            </tbody>
          </table>
        </div>
      `,
    },
    {
      type: "callout",
      variant: "datascience",
      title: "Jupyter'da Anlık Yardım: ? ve Shift+Tab",
      html: `<p>Jupyter Notebook'ta bir fonksiyonun ne yaptığını unuttuğunda sonuna soru işareti koyup çalıştırabilirsin (örneğin <code>len?</code> veya <code>print?</code>). Ayrıca parantezin içindeyken <code>Shift + Tab</code> tuşlarına basarsan açılır kutuda yardım belgesi görünür. Tarayıcıdaki Python'da ise aynı işi <code>help(print)</code> ile yaparız!</p>`,
    },
    {
      type: "playground",
      title: "Dene ve Gör: Python'da help() ile Yardım Alma",
      description:
        "Jupyter'da <code>print?</code> yazmanın Python kodu karşılığı <code>help(print)</code>'tir. Çalıştırıp çıktıyı incele:",
      code: `help(print)`,
    },
  ],
  quiz: [
    {
      question: "Jupyter Notebook dosyalarının uzantısı nedir?",
      options: [".docx", ".ipynb", ".exe"],
      answer: 1,
      explanation:
        "Jupyter Notebook dosyaları .ipynb (Interactive Python Notebook) uzantısıyla kaydedilir.",
    },
    {
      question: "Jupyter'da bir hücreyi çalıştırıp hemen alttaki hücreye geçmek için hangi kısayol kullanılır?",
      options: ["Shift + Enter", "Alt + F4", "Ctrl + Z"],
      answer: 0,
      explanation:
        "Shift + Enter en sık kullanacağın Jupyter kısayoludur: hücreyi çalıştırır ve bir sonrakine geçer.",
    },
    {
      question: "Jupyter'da başlık ve açıklama metni yazmak için hangi hücre tipi seçilir?",
      options: ["Code", "Markdown", "Terminal"],
      answer: 1,
      explanation:
        "Markdown hücreleri başlık, liste, kalın yazı ve analiz açıklamaları yazmak için kullanılır.",
    },
  ],
  jupyterHomework: {
    notebookName: "01_ilk_defterim.ipynb",
    intro:
      "Bu bölümün ödevi en önemlisi: Kendi bilgisayarında çalışma ortamını ayağa kaldır ve ilk defterini oluştur!",
    tasks: [
      "Anaconda'yı kur ve <strong>Anaconda Navigator</strong> üzerinden <strong>Jupyter Notebook</strong>'u başlat (veya Google Colab aç).",
      "Daha önce oluşturduğun <code>python-egitimim</code> klasörüne girip yeni bir <strong>Python 3</strong> defteri aç ve adını <code>01_ilk_defterim.ipynb</code> yap.",
      "İlk hücreyi <code>M</code> kısayoluyla <strong>Markdown</strong> yap, içine <code># Python ve Veri Bilimi Defterim</code> başlığını ve 2 maddelik hedef listeni yazıp <code>Shift + Enter</code> ile çalıştır.",
      "İkinci (Code) hücreye <code>print('Jupyter çalışıyor!')</code> yazıp <code>Shift + Enter</code> ile çalıştır.",
      "Üçüncü hücrede <code>print?</code> veya <code>help(len)</code> çalıştırarak Jupyter'ın yerleşik yardım penceresini gör ve defteri <code>Ctrl + S</code> ile kaydet.",
    ],
  },
};
