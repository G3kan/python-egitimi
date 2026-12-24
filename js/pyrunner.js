/**
 * PyVeri — Tarayıcıda Python Çalıştırıcı (Pyodide)
 * Sunucu gerektirmeden WebAssembly ile gerçek Python 3 çalıştırır.
 */

const PYODIDE_CDN = "https://cdn.jsdelivr.net/pyodide/v0.27.4/full/pyodide.js";
const PYODIDE_INDEX_URL = "https://cdn.jsdelivr.net/pyodide/v0.27.4/full/";

let pyodideInstance = null;
let loadingPromise = null;
let loadedPackages = new Set();
let statusListeners = [];

export function onPyStatusChange(cb) {
  statusListeners.push(cb);
}

function notifyStatus(state, message) {
  for (const cb of statusListeners) {
    cb(state, message);
  }
}

function loadScript(src) {
  return new Promise((resolve, reject) => {
    const existing = document.querySelector(`script[src="${src}"]`);
    if (existing) {
      if (window.loadPyodide) return resolve();
      existing.addEventListener("load", resolve);
      existing.addEventListener("error", reject);
      return;
    }
    const script = document.createElement("script");
    script.src = src;
    script.async = true;
    script.onload = resolve;
    script.onerror = () => reject(new Error("Pyodide betiği yüklenemedi. İnternet bağlantını kontrol et."));
    document.head.appendChild(script);
  });
}

export async function ensurePyodide() {
  if (pyodideInstance) return pyodideInstance;
  if (loadingPromise) return loadingPromise;

  loadingPromise = (async () => {
    try {
      notifyStatus("loading", "Python motoru yükleniyor... (ilk seferde ~5 sn)");
      await loadScript(PYODIDE_CDN);
      pyodideInstance = await window.loadPyodide({ indexURL: PYODIDE_INDEX_URL });
      notifyStatus("ready", "Python 3.12 Hazır");
      return pyodideInstance;
    } catch (err) {
      loadingPromise = null;
      notifyStatus("error", "Python motoru yüklenemedi");
      throw err;
    }
  })();

  return loadingPromise;
}

/**
 * Yeni başlayanlar için Python hata mesajlarına Türkçe kısa ipucu ekler.
 */
function getTurkishErrorHint(errorText) {
  if (errorText.includes("SyntaxError")) {
    return "İpucu (SyntaxError): Yazım hatası var. Parantezleri, tırnak işaretlerini veya iki nokta üst üste (:) işaretini kontrol et.";
  }
  if (errorText.includes("IndentationError")) {
    return "İpucu (IndentationError): Girinti (boşluk) hatası var. if, for, def, class altındaki satırların 4 boşluk içeride olduğundan emin ol.";
  }
  if (errorText.includes("NameError")) {
    return "İpucu (NameError): Tanımlanmamış bir değişken veya fonksiyon adı kullandın. Yazımını (büyük/küçük harf dahil) kontrol et.";
  }
  if (errorText.includes("TypeError")) {
    return "İpucu (TypeError): Uyumsuz veri tipleriyle işlem yapılıyor (örneğin bir metin ile sayıyı doğrudan toplamak gibi).";
  }
  if (errorText.includes("ZeroDivisionError")) {
    return "İpucu (ZeroDivisionError): Bir sayıyı sıfıra (0) bölmeye çalıştın.";
  }
  if (errorText.includes("IndexError")) {
    return "İpucu (IndexError): Listenin sınırları dışındaki bir indekse erişmeye çalıştın. İndekslerin 0'dan başladığını unutma.";
  }
  if (errorText.includes("KeyError")) {
    return "İpucu (KeyError): Sözlükte (dict) bulunmayan bir anahtar (key) aradın.";
  }
  if (errorText.includes("ValueError")) {
    return "İpucu (ValueError): Fonksiyona tipi doğru ama değeri geçersiz bir veri verdin (örneğin int('merhaba')).";
  }
  if (errorText.includes("AttributeError")) {
    return "İpucu (AttributeError): Bu veri tipinin veya nesnenin böyle bir özelliği/metodu yok. dir() ile mevcut metotlara bakabilirsin.";
  }
  if (errorText.includes("ModuleNotFoundError")) {
    return "İpucu (ModuleNotFoundError): İçe aktarmaya çalıştığın modül bulunamadı. Modül adını doğru yazdığından emin ol.";
  }
  return null;
}

/**
 * Gerekli bilimsel Python paketlerini (numpy, pandas, matplotlib) Pyodide içinde otomatik yükler.
 */
async function ensurePackages(pyodide, userCode, extraPackages = []) {
  const needed = new Set(extraPackages);
  if (/\b(import\s+numpy|from\s+numpy)\b/.test(userCode)) {
    needed.add("numpy");
  }
  if (/\b(import\s+pandas|from\s+pandas)\b/.test(userCode)) {
    needed.add("pandas");
  }
  if (/\b(import\s+matplotlib|from\s+matplotlib|\.plot\s*\()/.test(userCode)) {
    needed.add("matplotlib");
  }
  if (/\b(import\s+seaborn|from\s+seaborn)\b/.test(userCode)) {
    needed.add("matplotlib");
    needed.add("pandas");
    needed.add("seaborn");
  }

  const toLoad = [...needed].filter((pkg) => !loadedPackages.has(pkg));
  if (toLoad.length === 0) return;

  notifyStatus("loading", `${toLoad.join(", ")} yükleniyor... (ilk seferde birkaç sn)`);
  for (const pkg of toLoad) {
    try {
      await pyodide.loadPackage(pkg);
    } catch (_) {
      await pyodide.loadPackage("micropip");
      await pyodide.runPythonAsync(`import micropip; await micropip.install("${pkg}")`);
    }
    loadedPackages.add(pkg);
  }
  notifyStatus("ready", "Python 3.12 + Veri Bilimi Hazır");
}

/**
 * Kullanıcı Python kodunu izole bir namespace içinde çalıştırır.
 * Opsiyonel olarak testCode ile otomatik doğrulama yapar.
 */
export async function runPython(userCode, testCode = null, extraPackages = []) {
  const pyodide = await ensurePyodide();
  await ensurePackages(pyodide, `${userCode}\n${testCode || ""}`, extraPackages);

  // Tarayıcıda input() desteği
  window.__pyveri_input = (promptText = "") => {
    const val = window.prompt(promptText || "Python girdi bekliyor:");
    return val === null ? "" : val;
  };

  pyodide.globals.set("__user_code__", userCode);
  pyodide.globals.set("__test_code__", testCode || "");

  const runnerScript = `
import sys, io, traceback, builtins, base64
from js import __pyveri_input

_has_mpl = False
try:
    import matplotlib
    matplotlib.use("Agg")
    import matplotlib.pyplot as plt
    plt.close("all")
    _has_mpl = True
except Exception:
    pass

_stdout_buf = io.StringIO()
_stderr_buf = io.StringIO()
_old_stdout, _old_stderr = sys.stdout, sys.stderr
_old_input = builtins.input

def _browser_input(prompt=""):
    if prompt:
        _stdout_buf.write(str(prompt))
    res = str(__pyveri_input(str(prompt)))
    _stdout_buf.write(res + "\\n")
    return res

sys.stdout = _stdout_buf
sys.stderr = _stderr_buf
builtins.input = _browser_input

_ns = {"__name__": "__main__"}
_ok = True
_error = ""
_test_passed = None
_test_message = ""
_images = []

try:
    exec(__user_code__, _ns)
except Exception:
    _ok = False
    _error = traceback.format_exc()

if _ok and _has_mpl:
    try:
        for _fig_num in plt.get_fignums():
            _fig = plt.figure(_fig_num)
            _img_buf = io.BytesIO()
            _fig.savefig(_img_buf, format="png", dpi=115, bbox_inches="tight")
            _img_buf.seek(0)
            _images.append(base64.b64encode(_img_buf.read()).decode("ascii"))
        plt.close("all")
    except Exception:
        pass

_output = _stdout_buf.getvalue()
_err_out = _stderr_buf.getvalue()

if _ok and __test_code__:
    _test_ns = dict(_ns)
    _test_ns["_output"] = _output
    _test_ns["_ns"] = _ns
    _test_ns["_images"] = _images
    try:
        exec(__test_code__, _test_ns)
        _test_passed = True
        _test_message = "Harika! Görev başarıyla tamamlandı."
    except AssertionError as e:
        _test_passed = False
        _test_message = str(e) if str(e) else "Çıktı veya değişkenler beklenenle tam eşleşmedi. Tekrar dene!"
    except Exception as e:
        _test_passed = False
        _test_message = f"Kontrol sırasında hata oluştu: {e}"

sys.stdout, sys.stderr = _old_stdout, _old_stderr
builtins.input = _old_input

(_ok, _output, _err_out, _error, _test_passed, _test_message, _images)
`;

  try {
    const resultProxy = await pyodide.runPythonAsync(runnerScript);
    const [ok, stdout, stderr, tracebackText, testPassed, testMessage, images] = resultProxy.toJs();
    resultProxy.destroy();

    const combinedError = [stderr, tracebackText].filter(Boolean).join("\n").trim();
    const hint = combinedError ? getTurkishErrorHint(combinedError) : null;

    return {
      ok,
      stdout: stdout || "",
      error: combinedError,
      hint,
      testPassed,
      testMessage,
      images: Array.isArray(images) ? images : [],
    };
  } catch (err) {
    return {
      ok: false,
      stdout: "",
      error: String(err),
      hint: null,
      testPassed: testCode ? false : null,
      testMessage: "Kod çalıştırılırken beklenmeyen bir hata oluştu.",
      images: [],
    };
  }
}
