/* ==========================================================================
   ML & Deep Learning Study Hub — Shared Navigation, Progress, Theme & Helpers
   Works without a build step or ES modules (compatible with file:// & http://)
   ========================================================================== */

(function () {
  const NAV_GROUPS = [
    {
      title: "Inicio y Bases",
      items: [
        { href: "index.html", icon: "🏠", label: "Inicio y Mapa ML" },
        { href: "fundamentos.html", icon: "🧭", label: "Fundamentos y Flujo (ML01-02)" },
        { href: "eda.html", icon: "🔍", label: "Cómo hacer un EDA" }
      ]
    },
    {
      title: "Supervisado: Regresión (ML03)",
      items: [
        { href: "regresion-lineal.html", icon: "📈", label: "Lineal y Polinómica" },
        { href: "regresion-regularizada.html", icon: "⚖️", label: "Ridge, Lasso y Elastic Net" },
        { href: "metricas-regresion.html", icon: "📏", label: "Métricas de Regresión (Lab)" }
      ]
    },
    {
      title: "Supervisado: Clasificación (ML04)",
      items: [
        { href: "clasificacion-lineal-knn-nb.html", icon: "🎯", label: "Logística, k-NN y Naive Bayes" },
        { href: "clasificacion-arboles-ensemble.html", icon: "🌳", label: "Árboles, Random Forest y Boosting" },
        { href: "clasificacion-svm-metricas.html", icon: "🛡️", label: "SVM y Umbral de Decisión" },
        { href: "metricas-clasificacion.html", icon: "📊", label: "Métricas de Clasificación (Lab)" }
      ]
    },
    {
      title: "No Supervisado (ML05-06)",
      items: [
        { href: "clustering.html", icon: "🫧", label: "Clustering (K-Means, Jerárquico, DBSCAN)" },
        { href: "dimensionalidad-anomalias.html", icon: "📉", label: "PCA, t-SNE/UMAP y Anomalías" },
        { href: "metricas-no-supervisado.html", icon: "📐", label: "Métricas No Supervisado (Lab)" }
      ]
    },
    {
      title: "Producción y Práctica",
      items: [
        { href: "despliegue.html", icon: "🚀", label: "Despliegue (Streamlit, FastAPI, Docker)" },
        { href: "caso-real.html", icon: "🏆", label: "Caso Real Completo (12 Fases)" },
        { href: "deep-learning.html", icon: "🧠", label: "Puente a Deep Learning" }
      ]
    }
  ];

  const ALL_PAGES = NAV_GROUPS.flatMap(g => g.items);
  const STORAGE_PROGRESS = "ml_study_progress_v1";
  const STORAGE_THEME = "ml_study_theme_v1";

  function getCurrentPage() {
    const path = window.location.pathname.split("/").pop();
    return path && path.endsWith(".html") ? path : "index.html";
  }

  function getProgress() {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_PROGRESS)) || {};
    } catch {
      return {};
    }
  }

  function setPageDone(page, done) {
    const prog = getProgress();
    prog[page] = done;
    localStorage.setItem(STORAGE_PROGRESS, JSON.stringify(prog));
    renderProgressUI();
  }

  function renderSidebar() {
    const current = getCurrentPage();
    const prog = getProgress();
    const sidebar = document.getElementById("sidebar");
    if (!sidebar) return;

    let navHtml = "";
    NAV_GROUPS.forEach(group => {
      navHtml += `<div class="nav-group-title">${group.title}</div>`;
      group.items.forEach(item => {
        const isActive = item.href === current ? "active" : "";
        const isDone = prog[item.href] ? `<span class="nav-check" title="Estudiado">✔</span>` : "";
        navHtml += `
          <a href="${item.href}" class="nav-link ${isActive}">
            <span>${item.icon}</span>
            <span>${item.label}</span>
            ${isDone}
          </a>`;
      });
    });

    sidebar.innerHTML = `
      <div class="sidebar-header">
        <a href="index.html" class="sidebar-brand">
          <div class="sidebar-brand-icon">🤖</div>
          <div>
            <div>ML & IA Study Hub</div>
          </div>
        </a>
        <div class="sidebar-subtitle">Especialización IA y Big Data · UD4</div>
        <div class="sidebar-progress">
          <div class="sidebar-progress-text">
            <span>Progreso del temario</span>
            <span id="progress-count">0/${ALL_PAGES.length}</span>
          </div>
          <div class="progress-bar-track">
            <div class="progress-bar-fill" id="progress-fill" style="width: 0%"></div>
          </div>
        </div>
      </div>
      <nav class="sidebar-nav">${navHtml}</nav>
    `;
  }

  function renderTopbar() {
    const current = getCurrentPage();
    const pageInfo = ALL_PAGES.find(p => p.href === current) || { label: "Inicio", icon: "🏠" };
    const topbar = document.getElementById("topbar");
    if (!topbar) return;

    topbar.innerHTML = `
      <div class="topbar-left">
        <button class="menu-toggle" id="menu-toggle" aria-label="Abrir menú">☰</button>
        <div class="breadcrumb">
          <a href="index.html">Inicio</a>
          ${current !== "index.html" ? `<span>›</span><span>${pageInfo.icon} ${pageInfo.label}</span>` : ""}
        </div>
      </div>
      <div class="topbar-actions">
        <button class="btn btn-sm" id="mark-done-btn"></button>
        <button class="btn btn-sm" id="theme-toggle" title="Cambiar tema">🌓 Tema</button>
      </div>
    `;

    document.getElementById("menu-toggle").addEventListener("click", () => {
      document.getElementById("sidebar").classList.toggle("open");
    });

    document.getElementById("theme-toggle").addEventListener("click", toggleTheme);

    document.getElementById("mark-done-btn").addEventListener("click", () => {
      const prog = getProgress();
      setPageDone(current, !prog[current]);
      renderSidebar();
    });
  }

  function renderProgressUI() {
    const current = getCurrentPage();
    const prog = getProgress();
    const doneCount = ALL_PAGES.filter(p => prog[p.href]).length;
    const pct = Math.round((doneCount / ALL_PAGES.length) * 100);

    const countEl = document.getElementById("progress-count");
    const fillEl = document.getElementById("progress-fill");
    if (countEl) countEl.textContent = `${doneCount}/${ALL_PAGES.length} (${pct}%)`;
    if (fillEl) fillEl.style.width = `${pct}%`;

    const btn = document.getElementById("mark-done-btn");
    if (btn) {
      if (prog[current]) {
        btn.className = "btn btn-sm btn-success";
        btn.textContent = "✔ Estudiado";
      } else {
        btn.className = "btn btn-sm";
        btn.textContent = "○ Marcar como estudiado";
      }
    }
  }

  function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem(STORAGE_THEME, theme);
    const btn = document.getElementById("theme-toggle");
    if (btn) btn.textContent = theme === "dark" ? "☀️ Claro" : "🌙 Oscuro";
  }

  function toggleTheme() {
    const current = document.documentElement.getAttribute("data-theme") || "light";
    applyTheme(current === "dark" ? "light" : "dark");
  }

  // Lightweight Python syntax highlighter & copy button
  function enhanceCodeBlocks() {
    const keywords = new Set([
      "import", "from", "as", "def", "class", "return", "if", "elif", "else",
      "for", "in", "while", "with", "try", "except", "True", "False", "None",
      "and", "or", "not", "yield", "async", "await"
    ]);

    document.querySelectorAll("pre code.language-python").forEach(block => {
      if (block.dataset.highlighted) return;
      const raw = block.textContent;
      // Tokenize safely
      const escaped = raw
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;");

      const highlighted = escaped.replace(
        /(#[^\n]*)|("(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*')|\b(\d+(?:\.\d+)?)\b|\b([A-Za-z_]\w*)\b/g,
        (match, comment, str, num, word) => {
          if (comment) return `<span class="tok-com">${comment}</span>`;
          if (str) return `<span class="tok-str">${str}</span>`;
          if (num) return `<span class="tok-num">${num}</span>`;
          if (word && keywords.has(word)) return `<span class="tok-kw">${word}</span>`;
          return match;
        }
      );
      block.innerHTML = highlighted;
      block.dataset.highlighted = "1";
    });

    document.querySelectorAll(".copy-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        const pre = btn.closest(".code-block").querySelector("pre");
        navigator.clipboard.writeText(pre.innerText).then(() => {
          const orig = btn.textContent;
          btn.textContent = "✔ Copiado";
          setTimeout(() => (btn.textContent = orig), 1500);
        });
      });
    });
  }

  // Tabs helper
  function initTabs() {
    document.querySelectorAll(".tabs").forEach(tabBar => {
      const buttons = tabBar.querySelectorAll(".tab-btn");
      buttons.forEach(btn => {
        btn.addEventListener("click", () => {
          const targetId = btn.dataset.tab;
          const container = tabBar.parentElement;
          buttons.forEach(b => b.classList.remove("active"));
          btn.classList.add("active");
          container.querySelectorAll(".tab-content").forEach(tc => {
            tc.classList.toggle("active", tc.id === targetId);
          });
        });
      });
    });
  }

  // Quiz helper
  window.checkQuiz = function (btn, isCorrect, explanation) {
    const box = btn.closest(".quiz-box");
    const opts = box.querySelectorAll(".quiz-opt");
    opts.forEach(o => {
      o.classList.remove("correct", "wrong");
      o.disabled = true;
    });
    btn.classList.add(isCorrect ? "correct" : "wrong");
    const fb = box.querySelector(".quiz-feedback");
    if (fb) {
      fb.innerHTML = (isCorrect ? "✅ <strong>¡Correcto!</strong> " : "❌ <strong>No exactamente.</strong> ") + explanation;
      fb.style.background = isCorrect ? "var(--success-soft)" : "var(--danger-soft)";
      fb.classList.add("show");
    }
  };

  window.resetQuiz = function (btn) {
    const box = btn.closest(".quiz-box");
    box.querySelectorAll(".quiz-opt").forEach(o => {
      o.classList.remove("correct", "wrong");
      o.disabled = false;
    });
    const fb = box.querySelector(".quiz-feedback");
    if (fb) fb.classList.remove("show");
  };

  document.addEventListener("DOMContentLoaded", () => {
    const savedTheme = localStorage.getItem(STORAGE_THEME) || "light";
    renderSidebar();
    renderTopbar();
    renderProgressUI();
    applyTheme(savedTheme);
    enhanceCodeBlocks();
    initTabs();
  });
})();
