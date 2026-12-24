/**
 * PyVeri — Ana Uygulama Arayüzü
 * Ders navigasyonu, etkileşimli kod alanları, quiz, Jupyter ödev takibi ve localStorage kaydı.
 */

import { LESSONS } from "./lessons/index.js";
import { runPython, onPyStatusChange } from "./pyrunner.js";

const STORAGE_KEY = "pyveri_progress_v1";
const THEME_KEY = "pyveri_theme_v1";

// Durum (State)
let state = loadState();
let currentLessonId = null;

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      return {
        completedLessons: Array.isArray(parsed.completedLessons) ? parsed.completedLessons : [],
        completedExercises: Array.isArray(parsed.completedExercises) ? parsed.completedExercises : [],
        homeworkChecks: parsed.homeworkChecks && typeof parsed.homeworkChecks === "object" ? parsed.homeworkChecks : {},
      };
    }
  } catch (_) {}
  return { completedLessons: [], completedExercises: [], homeworkChecks: {} };
}

function saveState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (_) {}
}

// DOM Referansları
const els = {
  sidebar: document.getElementById("sidebar"),
  backdrop: document.getElementById("sidebar-backdrop"),
  sidebarToggle: document.getElementById("sidebar-toggle"),
  sidebarClose: document.getElementById("sidebar-close"),
  lessonNavStage1: document.getElementById("lesson-nav-stage1"),
  lessonNavStage2: document.getElementById("lesson-nav-stage2"),
  lessonContainer: document.getElementById("lesson-container"),
  topbarStage: document.getElementById("topbar-stage"),
  topbarTitle: document.getElementById("topbar-title"),
  progressText: document.getElementById("progress-text"),
  progressBar: document.getElementById("progress-bar"),
  progressFill: document.getElementById("progress-fill"),
  homeworkProgressText: document.getElementById("homework-progress-text"),
  pyStatus: document.getElementById("py-status"),
  themeToggle: document.getElementById("theme-toggle"),
  resetBtn: document.getElementById("reset-progress-btn"),
  sandboxOpenBtn: document.getElementById("sandbox-open-btn"),
  sandboxDialog: document.getElementById("sandbox-dialog"),
  sandboxCloseBtn: document.getElementById("sandbox-close-btn"),
  sandboxCode: document.getElementById("sandbox-code"),
  sandboxRunBtn: document.getElementById("sandbox-run-btn"),
  sandboxClearBtn: document.getElementById("sandbox-clear-btn"),
  sandboxOutput: document.getElementById("sandbox-output"),
};

// Tema Yönetimi
function initTheme() {
  const saved = localStorage.getItem(THEME_KEY);
  const prefersDark = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
  const theme = saved || (prefersDark ? "dark" : "light");
  applyTheme(theme);
}

function applyTheme(theme) {
  document.documentElement.setAttribute("data-theme", theme);
  els.themeToggle.textContent = theme === "dark" ? "☀️" : "🌙";
  els.themeToggle.title = theme === "dark" ? "Açık temaya geç" : "Karanlık temaya geç";
  try {
    localStorage.setItem(THEME_KEY, theme);
  } catch (_) {}
}

// Pyodide Durum Göstergesi
onPyStatusChange((status, message) => {
  els.pyStatus.className = `py-status status-${status}`;
  const label = els.pyStatus.querySelector(".status-label");
  if (label) label.textContent = message;
});

// Mobil Menü
function openSidebar() {
  els.sidebar.classList.add("open");
  els.backdrop.hidden = false;
}

function closeSidebar() {
  els.sidebar.classList.remove("open");
  els.backdrop.hidden = true;
}

// İlerleme Hesaplama & Sol Menü Render
function updateProgressUI() {
  const total = LESSONS.length;
  const done = state.completedLessons.filter((id) => LESSONS.some((l) => l.id === id)).length;
  const pct = total > 0 ? Math.round((done / total) * 100) : 0;

  els.progressText.textContent = `${done} / ${total}`;
  els.progressFill.style.width = `${pct}%`;
  els.progressBar.setAttribute("aria-valuenow", String(pct));

  const checkedHwCount = Object.values(state.homeworkChecks).filter(Boolean).length;
  els.homeworkProgressText.textContent = `Jupyter Ödev Adımları: ${checkedHwCount} tamamlandı`;
}

function renderSidebar() {
  els.lessonNavStage1.innerHTML = "";
  els.lessonNavStage2.innerHTML = "";

  LESSONS.forEach((lesson, index) => {
    const isCompleted = state.completedLessons.includes(lesson.id);
    const isActive = lesson.id === currentLessonId;

    const li = document.createElement("li");
    const a = document.createElement("a");
    a.href = `#${lesson.id}`;
    a.className = `lesson-nav-link${isActive ? " active" : ""}${isCompleted ? " completed" : ""}`;
    a.innerHTML = `
      <span class="lesson-num">${isCompleted ? "✓" : index}</span>
      <span class="lesson-nav-title">${escapeHtml(lesson.shortTitle || lesson.title)}</span>
    `;
    a.addEventListener("click", () => closeSidebar());
    li.appendChild(a);

    if (lesson.stage === 2) {
      els.lessonNavStage2.appendChild(li);
    } else {
      els.lessonNavStage1.appendChild(li);
    }
  });

  updateProgressUI();
}

// Yardımcı: HTML Escape
function escapeHtml(str) {
  return String(str)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

// Textarea Tab desteği (4 boşluk ekleme) & Ctrl+Enter ile çalıştırma
function enhanceCodeTextarea(textarea, onRun) {
  textarea.addEventListener("keydown", (e) => {
    if (e.key === "Tab") {
      e.preventDefault();
      const start = textarea.selectionStart;
      const end = textarea.selectionEnd;
      textarea.value = textarea.value.substring(0, start) + "    " + textarea.value.substring(end);
      textarea.selectionStart = textarea.selectionEnd = start + 4;
    } else if ((e.ctrlKey || e.metaKey) && e.key === "Enter") {
      e.preventDefault();
      if (onRun) onRun();
    }
  });
}

// Ders İçeriği Render
function renderLesson(lessonId) {
  const index = LESSONS.findIndex((l) => l.id === lessonId);
  const lesson = index >= 0 ? LESSONS[index] : LESSONS[0];
  currentLessonId = lesson.id;

  const stageLabel = lesson.stage === 2 ? "Etap 2 · Veri Bilimi" : "Etap 1 · Python Temelleri";
  if (els.topbarStage) els.topbarStage.textContent = lesson.stage === 2 ? "Etap 2" : "Etap 1";
  els.topbarTitle.textContent = lesson.title;
  document.title = `${lesson.title} — PyVeri`;

  const isCompleted = state.completedLessons.includes(lesson.id);
  const container = els.lessonContainer;
  container.innerHTML = "";

  // 1. Hero
  const hero = document.createElement("header");
  hero.className = "lesson-hero";
  hero.innerHTML = `
    <div class="lesson-meta-row">
      <span class="pill">${stageLabel} · Bölüm ${index >= 0 ? index : 0}</span>
      <span class="pill pill-muted">⏱ ${escapeHtml(lesson.duration || "15 dk")}</span>
      ${isCompleted ? '<span class="pill pill-done">✓ Tamamlandı</span>' : ""}
    </div>
    <h1>${escapeHtml(lesson.title)}</h1>
    <p class="lesson-lead">${escapeHtml(lesson.summary)}</p>
  `;
  container.appendChild(hero);

  // 2. Öğrenme Hedefleri
  if (lesson.goals && lesson.goals.length) {
    const goalsEl = document.createElement("section");
    goalsEl.className = "goals-card";
    goalsEl.innerHTML = `
      <h2>Bu Bölümde Neler Öğreneceksin?</h2>
      <ul>${lesson.goals.map((g) => `<li>${g}</li>`).join("")}</ul>
    `;
    container.appendChild(goalsEl);
  }

  // 3. İçerik Blokları
  (lesson.blocks || []).forEach((block, bIdx) => {
    if (block.type === "section") {
      const sec = document.createElement("section");
      sec.className = "lesson-section";
      sec.innerHTML = `
        ${block.title ? `<h2>${block.title}</h2>` : ""}
        ${block.html || ""}
      `;
      container.appendChild(sec);
    } else if (block.type === "callout") {
      const icons = {
        info: "💡",
        datascience: "📊",
        tip: "✅",
        warning: "⚠️",
      };
      const variant = block.variant || "info";
      const div = document.createElement("aside");
      div.className = `callout callout-${variant}`;
      div.innerHTML = `
        <div class="callout-title">${icons[variant] || "💡"} ${escapeHtml(block.title || "Not")}</div>
        <div>${block.html}</div>
      `;
      container.appendChild(div);
    } else if (block.type === "code") {
      container.appendChild(createStaticCodeBlock(block));
    } else if (block.type === "playground") {
      container.appendChild(createPlaygroundBlock(block));
    } else if (block.type === "exercise") {
      const exId = `${lesson.id}_ex_${bIdx}`;
      container.appendChild(createExerciseBlock(block, exId));
    }
  });

  // 4. Mini Quiz
  if (lesson.quiz && lesson.quiz.length) {
    container.appendChild(createQuizSection(lesson.quiz));
  }

  // 5. Her Dersin Sonunda Anaconda & Jupyter Notebook Ödevi
  if (lesson.jupyterHomework) {
    container.appendChild(createJupyterHomeworkSection(lesson.id, lesson.jupyterHomework));
  }

  // 6. Alt Navigasyon ve Tamamlama Butonu
  const prevLesson = index > 0 ? LESSONS[index - 1] : null;
  const nextLesson = index >= 0 && index < LESSONS.length - 1 ? LESSONS[index + 1] : null;

  const footerNav = document.createElement("div");
  footerNav.className = "lesson-footer-nav";

  const completeBtn = document.createElement("button");
  completeBtn.type = "button";
  completeBtn.className = isCompleted ? "btn btn-outline" : "btn btn-success";
  completeBtn.textContent = isCompleted ? "✓ Bölüm Tamamlandı (Geri Al)" : "✓ Bu Bölümü Tamamladım";
  completeBtn.addEventListener("click", () => {
    toggleLessonCompleted(lesson.id);
    renderLesson(lesson.id);
  });

  const arrows = document.createElement("div");
  arrows.className = "nav-arrows";

  if (prevLesson) {
    const prevBtn = document.createElement("a");
    prevBtn.href = `#${prevLesson.id}`;
    prevBtn.className = "btn btn-outline";
    prevBtn.textContent = "← Önceki Bölüm";
    arrows.appendChild(prevBtn);
  }
  if (nextLesson) {
    const nextBtn = document.createElement("a");
    nextBtn.href = `#${nextLesson.id}`;
    nextBtn.className = "btn btn-primary";
    nextBtn.textContent = "Sonraki Bölüm →";
    arrows.appendChild(nextBtn);
  }

  footerNav.appendChild(completeBtn);
  footerNav.appendChild(arrows);
  container.appendChild(footerNav);

  renderSidebar();
  window.scrollTo({ top: 0, behavior: "instant" });
}

function toggleLessonCompleted(lessonId) {
  const idx = state.completedLessons.indexOf(lessonId);
  if (idx >= 0) {
    state.completedLessons.splice(idx, 1);
  } else {
    state.completedLessons.push(lessonId);
  }
  saveState();
}

// Statik Kod Bloğu (Kopyalanabilir)
function createStaticCodeBlock(block) {
  const card = document.createElement("div");
  card.className = "static-code-card";

  const header = document.createElement("div");
  header.className = "static-code-header";
  header.innerHTML = `<span>${escapeHtml(block.label || "Örnek")}</span>`;

  const copyBtn = document.createElement("button");
  copyBtn.type = "button";
  copyBtn.className = "btn btn-ghost btn-sm";
  copyBtn.style.color = "#cbd5e1";
  copyBtn.textContent = "Kopyala";
  copyBtn.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(block.code);
      copyBtn.textContent = "Kopyalandı ✓";
      setTimeout(() => (copyBtn.textContent = "Kopyala"), 1600);
    } catch (_) {}
  });
  header.appendChild(copyBtn);

  const pre = document.createElement("pre");
  pre.className = "static-code-pre";
  pre.textContent = block.code;

  card.appendChild(header);
  card.appendChild(pre);
  return card;
}

// Etkileşimli Python Playground
function createPlaygroundBlock(block) {
  const card = document.createElement("div");
  card.className = "code-card";

  card.innerHTML = `
    <div class="code-card-header">
      <div class="code-card-title">▶ ${escapeHtml(block.title || "Dene ve Gör")}</div>
    </div>
    ${block.description ? `<div class="exercise-desc">${block.description}</div>` : ""}
  `;

  const textarea = document.createElement("textarea");
  textarea.className = "code-input";
  textarea.spellcheck = false;
  textarea.value = block.code || "";
  textarea.rows = Math.max(4, (block.code || "").split("\n").length + 1);

  const actions = document.createElement("div");
  actions.className = "editor-actions";

  const runBtn = document.createElement("button");
  runBtn.type = "button";
  runBtn.className = "btn btn-primary btn-sm";
  runBtn.textContent = "▶ Çalıştır";

  const resetBtn = document.createElement("button");
  resetBtn.type = "button";
  resetBtn.className = "btn btn-ghost btn-sm";
  resetBtn.textContent = "Sıfırla";

  const shortcut = document.createElement("span");
  shortcut.className = "editor-shortcut-hint";
  shortcut.textContent = "Ctrl + Enter ile çalıştır";

  actions.append(runBtn, resetBtn, shortcut);

  const output = document.createElement("pre");
  output.className = "code-output";
  output.textContent = "Çalıştırmak için '▶ Çalıştır' butonuna bas...";

  const plotsBox = document.createElement("div");
  plotsBox.className = "plot-gallery";
  plotsBox.hidden = true;

  const execute = async () => {
    runBtn.disabled = true;
    runBtn.textContent = "Çalışıyor...";
    output.classList.remove("has-error");
    output.textContent = "Python çalıştırılıyor...";
    plotsBox.innerHTML = "";
    plotsBox.hidden = true;

    const res = await runPython(textarea.value);
    runBtn.disabled = false;
    runBtn.textContent = "▶ Çalıştır";

    if (res.ok) {
      if (res.images && res.images.length > 0) {
        renderPlots(plotsBox, res.images);
        output.textContent = res.stdout ? res.stdout : "(Grafik başarıyla çizildi.)";
      } else {
        output.textContent = res.stdout ? res.stdout : "(Kod hatasız çalıştı, ancak ekrana bir şey yazdırılmadı.)";
      }
    } else {
      output.classList.add("has-error");
      output.textContent = [res.stdout, res.error, res.hint ? `\n💡 ${res.hint}` : ""].filter(Boolean).join("\n");
    }
  };

  runBtn.addEventListener("click", execute);
  resetBtn.addEventListener("click", () => {
    textarea.value = block.code || "";
    output.classList.remove("has-error");
    output.textContent = "Kod sıfırlandı.";
    plotsBox.innerHTML = "";
    plotsBox.hidden = true;
  });
  enhanceCodeTextarea(textarea, execute);

  card.append(textarea, actions, output, plotsBox);
  return card;
}

function renderPlots(container, images) {
  container.innerHTML = "";
  images.forEach((b64, i) => {
    const img = document.createElement("img");
    img.src = `data:image/png;base64,${b64}`;
    img.alt = `Python grafiği ${i + 1}`;
    img.className = "plot-img";
    container.appendChild(img);
  });
  container.hidden = false;
}

// Otomatik Doğrulamalı Alıştırma
function createExerciseBlock(block, exId) {
  const alreadySolved = state.completedExercises.includes(exId);

  const card = document.createElement("div");
  card.className = "code-card exercise-card";

  const header = document.createElement("div");
  header.className = "code-card-header";
  header.innerHTML = `
    <div class="code-card-title">🧪 Uygulama Görevi: ${escapeHtml(block.title || "Sıra Sende")}</div>
    <span class="pill ${alreadySolved ? "pill-done" : "pill-muted"}" data-badge>${alreadySolved ? "✓ Çözüldü" : "Bekliyor"}</span>
  `;

  const desc = document.createElement("div");
  desc.className = "exercise-desc";
  desc.innerHTML = block.prompt;

  const textarea = document.createElement("textarea");
  textarea.className = "code-input";
  textarea.spellcheck = false;
  textarea.value = block.starterCode || "";
  textarea.rows = Math.max(5, (block.starterCode || "").split("\n").length + 2);

  const actions = document.createElement("div");
  actions.className = "editor-actions";

  const runBtn = document.createElement("button");
  runBtn.type = "button";
  runBtn.className = "btn btn-primary btn-sm";
  runBtn.textContent = "▶ Çalıştır ve Kontrol Et";

  const resetBtn = document.createElement("button");
  resetBtn.type = "button";
  resetBtn.className = "btn btn-ghost btn-sm";
  resetBtn.textContent = "Sıfırla";

  const solutionBtn = document.createElement("button");
  solutionBtn.type = "button";
  solutionBtn.className = "btn btn-outline btn-sm";
  solutionBtn.textContent = "Çözümü Göster";

  actions.append(runBtn, resetBtn);
  if (block.solution) actions.append(solutionBtn);

  const output = document.createElement("pre");
  output.className = "code-output";
  output.textContent = "Kodunu yazıp 'Çalıştır ve Kontrol Et' butonuna bas...";

  const plotsBox = document.createElement("div");
  plotsBox.className = "plot-gallery";
  plotsBox.hidden = true;

  const feedback = document.createElement("div");
  feedback.className = "feedback-banner";
  feedback.hidden = true;

  const execute = async () => {
    runBtn.disabled = true;
    runBtn.textContent = "Kontrol ediliyor...";
    output.classList.remove("has-error");
    feedback.hidden = true;
    plotsBox.innerHTML = "";
    plotsBox.hidden = true;

    const res = await runPython(textarea.value, block.testCode);
    runBtn.disabled = false;
    runBtn.textContent = "▶ Çalıştır ve Kontrol Et";

    if (!res.ok) {
      output.classList.add("has-error");
      output.textContent = [res.stdout, res.error, res.hint ? `\n💡 ${res.hint}` : ""].filter(Boolean).join("\n");
      feedback.hidden = false;
      feedback.className = "feedback-banner fail";
      feedback.textContent = "Kodunda bir hata var. Yukarıdaki çıktıya ve ipucuna bakarak düzeltebilirsin.";
      return;
    }

    if (res.images && res.images.length > 0) {
      renderPlots(plotsBox, res.images);
      output.textContent = res.stdout || "(Grafik çizildi.)";
    } else {
      output.textContent = res.stdout || "(Çıktı yok)";
    }
    feedback.hidden = false;

    if (res.testPassed) {
      feedback.className = "feedback-banner pass";
      feedback.textContent = `🎉 ${res.testMessage}`;
      if (!state.completedExercises.includes(exId)) {
        state.completedExercises.push(exId);
        saveState();
      }
      const badge = header.querySelector("[data-badge]");
      if (badge) {
        badge.className = "pill pill-done";
        badge.textContent = "✓ Çözüldü";
      }
    } else {
      feedback.className = "feedback-banner fail";
      feedback.textContent = `❌ ${res.testMessage}`;
    }
  };

  runBtn.addEventListener("click", execute);
  resetBtn.addEventListener("click", () => {
    textarea.value = block.starterCode || "";
    output.classList.remove("has-error");
    output.textContent = "Başlangıç koduna dönüldü.";
    plotsBox.innerHTML = "";
    plotsBox.hidden = true;
    feedback.hidden = true;
  });
  solutionBtn.addEventListener("click", () => {
    textarea.value = block.solution;
    output.textContent = "Örnek çözüm editöre yerleştirildi. Çalıştırıp inceleyebilirsin.";
    feedback.hidden = true;
  });
  enhanceCodeTextarea(textarea, execute);

  card.append(header, desc, textarea, actions, output, plotsBox, feedback);

  if (block.hint) {
    const details = document.createElement("details");
    details.className = "hint-details";
    details.innerHTML = `<summary>💡 İpucu Göster</summary><p>${block.hint}</p>`;
    card.appendChild(details);
  }

  return card;
}

// Mini Quiz
function createQuizSection(questions) {
  const section = document.createElement("section");
  section.className = "quiz-section";
  section.innerHTML = `
    <h2>🧠 Hızlı Kavram Kontrolü</h2>
    <p class="quiz-intro">Bu bölümde öğrendiklerini pekiştirmek için doğru seçeneğe tıkla.</p>
  `;

  questions.forEach((q, qIdx) => {
    const qBox = document.createElement("div");
    qBox.className = "quiz-question";

    const qText = document.createElement("p");
    qText.className = "quiz-q-text";
    qText.textContent = `${qIdx + 1}. ${q.question}`;

    const optsWrap = document.createElement("div");
    optsWrap.className = "quiz-options";

    const explain = document.createElement("div");
    explain.className = "quiz-explain";
    explain.hidden = true;

    q.options.forEach((opt, optIdx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "quiz-option";
      btn.textContent = opt;
      btn.addEventListener("click", () => {
        const allBtns = optsWrap.querySelectorAll("button");
        allBtns.forEach((b, i) => {
          b.disabled = true;
          if (i === q.answer) b.classList.add("correct");
        });
        if (optIdx !== q.answer) {
          btn.classList.add("wrong");
        }
        explain.hidden = false;
        explain.innerHTML = `<strong>${optIdx === q.answer ? "✅ Doğru!" : "❌ Yanlış."}</strong> ${q.explanation}`;
      });
      optsWrap.appendChild(btn);
    });

    qBox.append(qText, optsWrap, explain);
    section.appendChild(qBox);
  });

  return section;
}

// Her Ders Sonundaki Anaconda & Jupyter Notebook Ödevi
function createJupyterHomeworkSection(lessonId, hw) {
  const section = document.createElement("section");
  section.className = "jupyter-homework";

  const header = document.createElement("div");
  header.className = "jupyter-hw-header";
  header.innerHTML = `
    <h2 class="jupyter-hw-title">📓 Ek Ödev: Anaconda &amp; Jupyter Notebook</h2>
    <span class="jupyter-file-badge">${escapeHtml(hw.notebookName || "odev.ipynb")}</span>
  `;

  const intro = document.createElement("p");
  intro.className = "jupyter-hw-intro";
  intro.innerHTML = hw.intro;

  let downloadsWrap = null;
  if (hw.downloads && hw.downloads.length) {
    downloadsWrap = document.createElement("div");
    downloadsWrap.className = "hw-downloads";
    const dlLabel = document.createElement("span");
    dlLabel.className = "hw-downloads-label";
    dlLabel.textContent = "📥 Ödev Veri Dosyalarını İndir:";
    downloadsWrap.appendChild(dlLabel);

    hw.downloads.forEach((file) => {
      const a = document.createElement("a");
      a.href = file.path;
      a.download = file.label;
      a.className = "hw-download-btn";
      a.textContent = `⬇ ${file.label}`;
      downloadsWrap.appendChild(a);
    });
  }

  const list = document.createElement("ul");
  list.className = "hw-checklist";

  const footer = document.createElement("div");
  footer.className = "jupyter-hw-footer";
  const countSpan = document.createElement("span");

  const updateHwCount = () => {
    const done = hw.tasks.filter((_, i) => state.homeworkChecks[`${lessonId}_hw_${i}`]).length;
    countSpan.textContent = `Bu dersteki ödev ilerlemen: ${done} / ${hw.tasks.length} adım`;
    updateProgressUI();
  };

  hw.tasks.forEach((taskText, idx) => {
    const key = `${lessonId}_hw_${idx}`;
    const isChecked = Boolean(state.homeworkChecks[key]);

    const li = document.createElement("li");
    li.className = `hw-item${isChecked ? " checked" : ""}`;

    const label = document.createElement("label");
    const cb = document.createElement("input");
    cb.type = "checkbox";
    cb.checked = isChecked;
    cb.addEventListener("change", () => {
      state.homeworkChecks[key] = cb.checked;
      li.classList.toggle("checked", cb.checked);
      saveState();
      updateHwCount();
    });

    const span = document.createElement("span");
    span.className = "hw-text";
    span.innerHTML = taskText;

    label.append(cb, span);
    li.appendChild(label);
    list.appendChild(li);
  });

  const tipSpan = document.createElement("span");
  tipSpan.textContent = "İşaretlediklerin bu tarayıcıda otomatik saklanır.";

  footer.append(countSpan, tipSpan);
  updateHwCount();

  section.append(header, intro);
  if (downloadsWrap) section.append(downloadsWrap);
  section.append(list, footer);
  return section;
}

// Serbest Alan (Sandbox) Dialog
function initSandbox() {
  els.sandboxOpenBtn.addEventListener("click", () => {
    els.sandboxDialog.showModal();
  });
  els.sandboxCloseBtn.addEventListener("click", () => {
    els.sandboxDialog.close();
  });
  els.sandboxDialog.addEventListener("click", (e) => {
    if (e.target === els.sandboxDialog) els.sandboxDialog.close();
  });

  const runSandbox = async () => {
    els.sandboxRunBtn.disabled = true;
    els.sandboxRunBtn.textContent = "Çalışıyor...";
    els.sandboxOutput.classList.remove("has-error");
    els.sandboxOutput.textContent = "Python çalıştırılıyor...";

    const res = await runPython(els.sandboxCode.value);
    els.sandboxRunBtn.disabled = false;
    els.sandboxRunBtn.textContent = "▶ Çalıştır";

    if (res.ok) {
      els.sandboxOutput.textContent = res.stdout || "(Çıktı yok)";
    } else {
      els.sandboxOutput.classList.add("has-error");
      els.sandboxOutput.textContent = [res.stdout, res.error, res.hint ? `\n💡 ${res.hint}` : ""].filter(Boolean).join("\n");
    }
  };

  els.sandboxRunBtn.addEventListener("click", runSandbox);
  els.sandboxClearBtn.addEventListener("click", () => {
    els.sandboxOutput.classList.remove("has-error");
    els.sandboxOutput.textContent = "Çıktı temizlendi.";
  });
  enhanceCodeTextarea(els.sandboxCode, runSandbox);
}

// Hash Routing
function handleRoute() {
  const hashId = window.location.hash.replace(/^#/, "");
  const target = LESSONS.some((l) => l.id === hashId) ? hashId : LESSONS[0].id;
  renderLesson(target);
}

// Başlatma
function init() {
  initTheme();
  initSandbox();

  els.themeToggle.addEventListener("click", () => {
    const current = document.documentElement.getAttribute("data-theme");
    applyTheme(current === "dark" ? "light" : "dark");
  });

  els.sidebarToggle.addEventListener("click", openSidebar);
  els.sidebarClose.addEventListener("click", closeSidebar);
  els.backdrop.addEventListener("click", closeSidebar);

  els.resetBtn.addEventListener("click", () => {
    if (confirm("Tüm ders ve Jupyter ödev ilerlemeni sıfırlamak istiyor musun?")) {
      state = { completedLessons: [], completedExercises: [], homeworkChecks: {} };
      saveState();
      renderLesson(currentLessonId);
    }
  });

  window.addEventListener("hashchange", handleRoute);
  handleRoute();
}

init();
