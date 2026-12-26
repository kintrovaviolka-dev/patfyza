// Aplikace Patofyziologie SPA - Klientský kód
document.addEventListener("DOMContentLoaded", () => {
  // --- BEZPEČNÉ ÚLOŽIŠTĚ (LOCALSTORAGE WRAPPER) ---
  const StorageUtil = {
    save(key, value) {
      try {
        localStorage.setItem(key, JSON.stringify(value));
        return true;
      } catch (e) {
        console.error("Chyba při zápisu do localStorage:", e);
        return false;
      }
    },
    load(key, defaultValue) {
      try {
        const item = localStorage.getItem(key);
        return item ? JSON.parse(item) : defaultValue;
      } catch (e) {
        console.error("Chyba při čtení z localStorage:", e);
        return defaultValue;
      }
    }
  };

  // --- INICIALIZACE STAVU ---
  const state = {
    questions: window.COMPLETE_QUESTIONS || [],
    userProgress: StorageUtil.load("pathophys_progress", {}),
    userNotes: StorageUtil.load("pathophys_notes", {}),
    quizStats: StorageUtil.load("pathophys_quiz", { correctCount: 0, totalCount: 0 }),
    
    // Nové datové struktury pro sledování pokroku a chyb na úrovni podotázek
    completedQuestions: StorageUtil.load("pathophys_completed", {}),
    wrongQuestions: StorageUtil.load("pathophys_wrong", {}),
    savedSessions: StorageUtil.load("pathophys_sessions", null),

    theme: localStorage.getItem("pathophys_theme") || (window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light"),
    activeQuestion: null,
    activeTab: "panel-study"
  };

  // Uložení výchozího stavu do localStorage
  const saveState = () => {
    StorageUtil.save("pathophys_progress", state.userProgress);
    StorageUtil.save("pathophys_notes", state.userNotes);
    StorageUtil.save("pathophys_quiz", state.quizStats);
    StorageUtil.save("pathophys_completed", state.completedQuestions);
    StorageUtil.save("pathophys_wrong", state.wrongQuestions);
    StorageUtil.save("pathophys_sessions", state.savedSessions);
  };

  // Použití barevného motivu
  if (state.theme === "dark") {
    document.body.classList.add("dark-mode");
  } else {
    document.body.classList.remove("dark-mode");
  }

  // --- HTML ELEMENTY ---
  const cardsGrid = document.getElementById("cards-grid");
  const searchInput = document.getElementById("search-input");
  const categoryFilter = document.getElementById("category-filter");
  const systemFilter = document.getElementById("system-filter");
  const statusFilter = document.getElementById("status-filter");
  const themeToggle = document.getElementById("theme-toggle");
  
  // Modál
  const detailModal = document.getElementById("detail-modal");
  const modalClose = document.getElementById("modal-close");
  const modalCategory = document.getElementById("modal-category");
  const modalTitle = document.getElementById("modal-title");
  const studyContent = document.getElementById("study-content");
  const studyEkgDemos = document.getElementById("study-ekg-demos");
  const studyAdditionalInfoContainer = document.getElementById("study-additional-info-container");
  const studyAdditionalInfoToggle = document.getElementById("study-additional-info-toggle");
  const studyAdditionalInfoContent = document.getElementById("study-additional-info-content");

  // --- HELPERY PRO ACTIVE RECALL, SHUFFLE A MULTI-EKG ---
  const activeEkgCanvasIds = new Set();

  const registerEkgCanvas = (canvasId, config) => {
    if (!config || !window.initEkgSimulation) return;
    if (!document.getElementById(canvasId)) return;
    window.initEkgSimulation(canvasId, config);
    activeEkgCanvasIds.add(canvasId);
  };

  const destroyEkgCanvas = (canvasId) => {
    if (window.destroyEkgSimulation) {
      window.destroyEkgSimulation(canvasId);
    }
    activeEkgCanvasIds.delete(canvasId);
  };

  const destroyAllEkgCanvases = () => {
    activeEkgCanvasIds.forEach(id => {
      if (window.destroyEkgSimulation) {
        window.destroyEkgSimulation(id);
      }
    });
    activeEkgCanvasIds.clear();
    if (window.destroyEkgSimulation) {
      window.destroyEkgSimulation("quiz-ekg-canvas");
      window.destroyEkgSimulation("smart-quiz-ekg-canvas");
    }
  };

  const escapeHtmlSafe = (str) => String(str ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");

  const normalizeRecallText = (str) => String(str ?? "")
    .trim()
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[-–—_/]+/g, " ")
    .replace(/\s+/g, " ");

  const levenshteinDistance = (a, b) => {
    const m = a.length;
    const n = b.length;
    if (m === 0) return n;
    if (n === 0) return m;
    const dp = Array.from({ length: m + 1 }, () => new Array(n + 1).fill(0));
    for (let i = 0; i <= m; i++) dp[i][0] = i;
    for (let j = 0; j <= n; j++) dp[0][j] = j;
    for (let i = 1; i <= m; i++) {
      for (let j = 1; j <= n; j++) {
        const cost = a[i - 1] === b[j - 1] ? 0 : 1;
        dp[i][j] = Math.min(
          dp[i - 1][j] + 1,
          dp[i][j - 1] + 1,
          dp[i - 1][j - 1] + cost
        );
      }
    }
    return dp[m][n];
  };

  const evaluateTypeInAnswer = (userRaw, correctSpec) => {
    const acceptedList = Array.isArray(correctSpec) ? correctSpec : [correctSpec];
    const normUser = normalizeRecallText(userRaw);
    const canonicalDisplay = String(acceptedList[0] ?? "");
    if (!normUser) {
      return { isCorrect: false, hadTypo: false, matchedCanonical: canonicalDisplay };
    }

    // 1. Přesná shoda bez ohledu na velikost písmen a českou diakritiku
    for (const ans of acceptedList) {
      const normAns = normalizeRecallText(ans);
      if (normUser === normAns) {
        return { isCorrect: true, hadTypo: false, matchedCanonical: String(ans) };
      }
    }

    // 2. Malá tolerance na překlepy (0 pro zkratky <= 3 znaky, 1 pro 4–6 znaků, 2 pro >= 7 znaků)
    for (const ans of acceptedList) {
      const normAns = normalizeRecallText(ans);
      const maxEdits = normAns.length <= 3 ? 0 : (normAns.length <= 6 ? 1 : 2);
      if (maxEdits > 0) {
        const dist = levenshteinDistance(normUser, normAns);
        if (dist <= maxEdits) {
          return { isCorrect: true, hadTypo: true, matchedCanonical: String(ans) };
        }
      }
    }

    return { isCorrect: false, hadTypo: false, matchedCanonical: canonicalDisplay };
  };

  const quizShuffleCache = new Map();
  const getShuffledIndices = (key, length) => {
    const cacheKey = `${key}:${length}`;
    if (quizShuffleCache.has(cacheKey)) {
      return quizShuffleCache.get(cacheKey);
    }
    const indices = Array.from({ length }, (_, i) => i);
    for (let i = indices.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [indices[i], indices[j]] = [indices[j], indices[i]];
    }
    quizShuffleCache.set(cacheKey, indices);
    return indices;
  };

  const renderStudyEkgDemos = (q) => {
    if (!studyEkgDemos) return;
    const demos = Array.isArray(q.ekgDemos) ? q.ekgDemos : [];
    if (demos.length === 0) {
      studyEkgDemos.style.display = "none";
      studyEkgDemos.innerHTML = "";
      return;
    }

    const cardsHTML = demos.map((demo, idx) => `
      <div class="study-ekg-card">
        <div class="study-ekg-header">
          <span>${escapeHtmlSafe(demo.caption || "EKG demonstrace")}</span>
          ${demo.badge ? `<span class="study-ekg-badge">${escapeHtmlSafe(demo.badge)}</span>` : ""}
        </div>
        <canvas id="study-ekg-canvas-${idx}"></canvas>
        ${demo.note ? `<p class="study-ekg-note">${escapeHtmlSafe(demo.note)}</p>` : ""}
      </div>
    `).join("");

    studyEkgDemos.innerHTML = `<h3 class="study-ekg-section-title">EKG demonstrace k tématu</h3>${cardsHTML}`;
    studyEkgDemos.style.display = "flex";
  };

  const initStudyEkgDemos = (q) => {
    const demos = Array.isArray(q && q.ekgDemos) ? q.ekgDemos : [];
    demos.forEach((demo, idx) => {
      const cfg = demo.config || {
        rhythmType: demo.rhythmType || demo.rhythmId,
        heartRate: demo.heartRate,
        voltageScaling: demo.voltageScaling || 1.0,
        hasArtifacts: !!demo.hasArtifacts
      };
      if (cfg.rhythmType) {
        registerEkgCanvas(`study-ekg-canvas-${idx}`, cfg);
      }
    });
  };

  if (studyAdditionalInfoToggle && studyAdditionalInfoContent) {
    studyAdditionalInfoToggle.addEventListener("click", () => {
      const isHidden = studyAdditionalInfoContent.style.display === "none" || studyAdditionalInfoContent.style.display === "";
      studyAdditionalInfoContent.style.display = isHidden ? "block" : "none";
      studyAdditionalInfoToggle.classList.toggle("expanded", isHidden);
      studyAdditionalInfoToggle.setAttribute("aria-expanded", String(isHidden));
    });
  }
  
  // Editor
  const editorContent = document.getElementById("editor-content");
  const saveNotesBtn = document.getElementById("save-notes-btn");
  const saveStatus = document.getElementById("save-status");
  
  // Kvíz
  const quizContainer = document.getElementById("quiz-container");
  
  // Statistiky
  const statTotal = document.getElementById("stat-total");
  const statMastered = document.getElementById("stat-mastered");
  const statMasteredPct = document.getElementById("stat-mastered-pct");
  const statLearning = document.getElementById("stat-learning");
  const statLearningPct = document.getElementById("stat-learning-pct");
  const statQuizScore = document.getElementById("stat-quiz-score");
  const statQuizCount = document.getElementById("stat-quiz-count");

  // Export / Import
  const exportBtn = document.getElementById("export-btn");
  const importBtn = document.getElementById("import-btn");
  const importFile = document.getElementById("import-file");

  // --- DETAILED MEDICAL CONTENT LOADED MODULARLY FROM SCRIPTS ---

  // --- AKTUALIZACE STATISTIK ---
  const updateDashboard = () => {
    const total = state.questions.length;
    let masteredCount = 0;
    let learningCount = 0;

    Object.values(state.userProgress).forEach(status => {
      if (status === "mastered") masteredCount++;
      if (status === "learning") learningCount++;
    });

    const masteredPct = Math.round((masteredCount / total) * 100) || 0;
    const learningPct = Math.round((learningCount / total) * 100) || 0;

    // Zápis do UI
    statTotal.textContent = total;
    statMastered.textContent = masteredCount;
    statMasteredPct.textContent = `${masteredPct} % z celkového počtu`;
    statLearning.textContent = learningCount;
    statLearningPct.textContent = `${learningPct} % z celkového počtu`;

    // Kvízové skóre
    if (state.quizStats.totalCount > 0) {
      const scorePct = Math.round((state.quizStats.correctCount / state.quizStats.totalCount) * 100);
      statQuizScore.textContent = `${scorePct} %`;
      statQuizCount.textContent = `Zodpovězeno ${state.quizStats.totalCount} otázek (${state.quizStats.correctCount} správně)`;
    } else {
      statQuizScore.textContent = "0 %";
      statQuizCount.textContent = "Zodpovězeno 0 otázek";
    }

    // Celkový počet chyb v aplikaci
    const totalMistakes = Object.keys(state.wrongQuestions).length;
    const statMistakesEl = document.getElementById("stat-mistakes");
    const statMistakesDescEl = document.getElementById("stat-mistakes-desc");
    const btnMistakesCountEl = document.getElementById("btn-mistakes-count");
    
    if (statMistakesEl) statMistakesEl.textContent = totalMistakes;
    if (statMistakesDescEl) {
      statMistakesDescEl.textContent = totalMistakes > 0 ? "Kliknutím spustíte Smart Review" : "Žádné nevyřešené chyby";
    }
    if (btnMistakesCountEl) btnMistakesCountEl.textContent = totalMistakes;

    // Klientská analytika podle kategorií
    const categories = [
      { id: "Obecná", label: "Obecná patofyziologie" },
      { id: "Speciální I.", label: "Speciální I." },
      { id: "Speciální II.", label: "Speciální II." },
      { id: "Praktická", label: "Praktická témata" }
    ];

    const analyticsGrid = document.getElementById("analytics-grid");
    if (analyticsGrid) {
      analyticsGrid.innerHTML = "";
      
      const questionsByCategory = {};
      for (let i = 0; i < state.questions.length; i++) {
        const q = state.questions[i];
        if (!questionsByCategory[q.category]) {
          questionsByCategory[q.category] = [];
        }
        questionsByCategory[q.category].push(q);
      }

      categories.forEach(cat => {
        const catQuestions = questionsByCategory[cat.id] || [];
        
        let totalSubQuestions = 0;
        let completedSubQuestions = 0;
        let correctSubQuestions = 0;
        let categoryMistakes = 0;

        catQuestions.forEach(q => {
          const quizQuestions = q.quiz || [];
          totalSubQuestions += quizQuestions.length;
          
          quizQuestions.forEach((item, questionIndex) => {
            const subQId = `${q.id}_q${questionIndex}`;
            if (state.completedQuestions[subQId]) {
              completedSubQuestions++;
              if (state.completedQuestions[subQId].isCorrect) {
                correctSubQuestions++;
              }
            }
            if (state.wrongQuestions[subQId]) {
              categoryMistakes++;
            }
          });
        });

        const completionPct = totalSubQuestions > 0 ? Math.round((completedSubQuestions / totalSubQuestions) * 100) : 0;
        const accuracyPct = completedSubQuestions > 0 ? Math.round((correctSubQuestions / completedSubQuestions) * 100) : 0;

        let badgeClass = "badge-red";
        if (accuracyPct >= 80) {
          badgeClass = "badge-green";
        } else if (accuracyPct >= 50) {
          badgeClass = "badge-orange";
        }

        const card = document.createElement("div");
        card.className = "category-card";
        const rawHTML = `
          <div class="category-header">
            <span class="category-name">${cat.label}</span>
            <span class="accuracy-badge ${badgeClass}">${completedSubQuestions > 0 ? accuracyPct + ' %' : 'N/A'}</span>
          </div>
          <div class="progress-bar-container">
            <div class="progress-bar-fill" style="width: ${completionPct}%;"></div>
          </div>
          <div class="category-footer">
            <span class="completed-text">${completionPct}% (${completedSubQuestions} / ${totalSubQuestions})</span>
            <span class="mistakes-count ${categoryMistakes === 0 ? 'zero' : ''}">${categoryMistakes} chyb</span>
          </div>
        `;
        card.innerHTML = typeof DOMPurify !== 'undefined' ? DOMPurify.sanitize(rawHTML) : "<i>Chyba: Nepodařilo se načíst bezpečnostní modul (DOMPurify). Obsah nelze bezpečně zobrazit.</i>";
        analyticsGrid.appendChild(card);
      });
    }
  };

  // --- RENDER KARET ---
  const renderCards = () => {
    cardsGrid.innerHTML = "";
    
    const searchVal = searchInput.value.toLowerCase().trim();
    const catVal = categoryFilter.value;
    const systemVal = systemFilter.value;
    const statVal = statusFilter.value;

    const filtered = state.questions.filter(q => {
      // 1. Filtr kategorie
      if (catVal !== "all" && q.category !== catVal) return false;

      // 2. Filtr orgánového systému
      if (systemVal !== "all" && q.organSystem !== systemVal) return false;

      // 3. Filtr stavu pokroku
      const currentStatus = state.userProgress[q.id] || "not-started";
      if (statVal !== "all" && currentStatus !== statVal) return false;

      // 3. Vyhledávací filtr
      if (searchVal) {
        const titleMatch = q.title.toLowerCase().includes(searchVal);
        const keywordMatch = q.keyTerms.some(k => k.toLowerCase().includes(searchVal));
        const notesMatch = (state.userNotes[q.id] || "").toLowerCase().includes(searchVal);
        if (!titleMatch && !keywordMatch && !notesMatch) return false;
      }

      return true;
    });

    if (filtered.length === 0) {
      cardsGrid.innerHTML = `
        <div style="grid-column: 1 / -1; text-align: center; padding: 40px; color: var(--text-secondary);">
          <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="margin-bottom: 12px; color: var(--text-muted);"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line><line x1="8" y1="11" x2="14" y2="11"></line></svg>
          <h3>Nebyly nalezeny žádné otázky</h3>
          <p style="margin-top: 8px;">Zkuste upravit vyhledávaný výraz nebo filtry.</p>
          <button id="reset-filters-btn" class="btn btn-primary" style="margin-top: 16px;">Obnovit filtry</button>
        </div>
      `;
      const resetBtn = document.getElementById("reset-filters-btn");
      if (resetBtn) {
        resetBtn.addEventListener("click", () => {
          searchInput.value = "";
          categoryFilter.value = "all";
          systemFilter.value = "all";
          statusFilter.value = "all";
          renderCards();
        });
      }
      return;
    }

    const fragment = document.createDocumentFragment();

    filtered.forEach((q, index) => {
      const cardContainer = document.createElement("div");
      cardContainer.className = "card-container";
      
      const currentStatus = state.userProgress[q.id] || "not-started";
      let statusLabel = "Nezačato";
      let statusClass = "";
      if (currentStatus === "mastered") {
        statusLabel = "Umím";
        statusClass = "status-mastered";
      } else if (currentStatus === "learning") {
        statusLabel = "Učím se";
        statusClass = "status-learning";
      }

      const keywordsTags = q.keyTerms.map(k => `<span class="keyword-tag">${k}</span>`).join("");
      
      let catClass = "";
      if (q.category === "Speciální II.") catClass = "cat-ii";
      else if (q.category === "Praktická") catClass = "cat-pract";
      else if (q.category === "Obecná") catClass = "cat-gen";

      cardContainer.innerHTML = `
        <div class="card-inner" data-id="${q.id}">
          <!-- Přední strana -->
          <div class="card-front">
            <div class="card-badges">
              <span class="card-category ${catClass}">${q.category}</span>
              <span class="card-system-badge">${q.organSystem}</span>
            </div>
            <h3 class="card-title">${q.title}</h3>
            
            <div class="card-footer">
              <div class="card-status-badge">
                <span class="status-dot ${statusClass}"></span>
                <span>${statusLabel}</span>
              </div>
              <div class="card-actions">
                <button class="btn btn-secondary btn-flip-trigger" title="Zobrazit klíčové pojmy">Otočit</button>
                <button class="btn btn-primary btn-study-trigger">Studovat</button>
              </div>
            </div>
          </div>
          
          <!-- Zadní strana -->
          <div class="card-back">
            <div>
              <div class="card-back-title">Klíčové pojmy a synopse</div>
              <div class="keywords-list">
                ${keywordsTags}
              </div>
            </div>
            
            <div class="card-footer">
              <button class="btn btn-secondary btn-flip-back" title="Zpět na název">Zpět</button>
              <button class="btn btn-primary btn-study-trigger">Studovat</button>
            </div>
          </div>
        </div>
      `;

      // Event Listeners pro kartu
      const cardInner = cardContainer.querySelector(".card-inner");
      
      // Otáčení karty na kliknutí na tlačítko "Otočit" / "Zpět" nebo na samotnou kartu
      cardInner.addEventListener("click", (e) => {
        // Zabráníme otáčení, pokud uživatel klikl na tlačítko "Studovat"
        if (e.target.classList.contains("btn-study-trigger")) {
          e.stopPropagation();
          openModal(q.id);
          return;
        }

        // Tlačítko flip
        if (e.target.classList.contains("btn-flip-trigger") || e.target.classList.contains("btn-flip-back")) {
          e.stopPropagation();
          cardInner.classList.toggle("flipped");
          return;
        }

        // Pokud klikne kamkoliv na tělo karty (kromě tlačítek v patce)
        if (!e.target.closest(".card-footer")) {
          cardInner.classList.toggle("flipped");
        }
      });

      fragment.appendChild(cardContainer);
    });

    cardsGrid.appendChild(fragment);
  };

  // --- MODÁLNÍ OKNO / OTEVŘENÍ DETAILU ---
  const openModal = (id) => {
    const q = state.questions.find(item => item.id === id);
    if (!q) return;

    state.activeQuestion = q;
    StorageUtil.save("pathophys_active_q", q.id);
    
    // Nastavení hlavičky
    modalCategory.textContent = `${q.category.toUpperCase()} | ${q.organSystem.toUpperCase()}`;
    if (q.category === "Speciální II.") {
      modalCategory.className = "modal-category cat-ii";
      modalCategory.style.color = "#8b5cf6";
    } else if (q.category === "Praktická") {
      modalCategory.className = "modal-category cat-pract";
      modalCategory.style.color = "#0ea5e9";
    } else if (q.category === "Obecná") {
      modalCategory.className = "modal-category cat-gen";
      modalCategory.style.color = "#10b981";
    } else {
      modalCategory.className = "modal-category";
      modalCategory.style.color = "var(--color-primary)";
    }
    modalTitle.textContent = q.title;

    // Přepnutí na uloženou záložku nebo výchozí studium
    const lastTab = StorageUtil.load("pathophys_active_tab", "panel-study");

    // Načtení výkladu
    studyContent.innerHTML = typeof DOMPurify !== 'undefined' ? DOMPurify.sanitize(q.detailContent || "") : "<i>Chyba: Nepodařilo se načíst bezpečnostní modul (DOMPurify). Výklad nelze bezpečně zobrazit.</i>";

    // Načtení EKG demonstrací do výkladu
    renderStudyEkgDemos(q);

    // Načtení sbalitelných doplňujících podrobností
    if (studyAdditionalInfoContainer && studyAdditionalInfoContent && studyAdditionalInfoToggle) {
      if (q.additionalInfo) {
        studyAdditionalInfoContainer.style.display = "block";
        studyAdditionalInfoContent.style.display = "none";
        studyAdditionalInfoToggle.classList.remove("expanded");
        studyAdditionalInfoToggle.setAttribute("aria-expanded", "false");
        studyAdditionalInfoContent.innerHTML = typeof DOMPurify !== 'undefined'
          ? DOMPurify.sanitize(q.additionalInfo)
          : "<i>Chyba: Nepodařilo se načíst bezpečnostní modul (DOMPurify).</i>";
      } else {
        studyAdditionalInfoContainer.style.display = "none";
        studyAdditionalInfoContent.style.display = "none";
        studyAdditionalInfoContent.innerHTML = "";
      }
    }

    // Načtení poznámek do editoru
    editorContent.innerHTML = typeof DOMPurify !== 'undefined' ? DOMPurify.sanitize(state.userNotes[q.id] || "") : "<i>Chyba: Nepodařilo se načíst bezpečnostní modul (DOMPurify). Poznámky nelze bezpečně zobrazit.</i>";

    // Nastavení stavu učení v modálu
    const currentStatus = state.userProgress[q.id] || "not-started";
    const statusBtns = document.querySelectorAll(".status-btn");
    statusBtns.forEach(btn => {
      btn.classList.remove("active");
      if (btn.getAttribute("data-status") === currentStatus) {
        btn.classList.add("active");
      }
    });

    // Vygenerování kvízu
    renderQuiz(q);

    // Zobrazení modálu a následná inicializace viditelných EKG simulací
    detailModal.showModal();
    document.body.style.overflow = "hidden"; // Zamezení rolování pozadí
    switchTab(lastTab);
  };

  const closeModal = () => {
    detailModal.close();
    state.activeQuestion = null;
    StorageUtil.save("pathophys_active_q", null);
    document.body.style.overflow = ""; // Obnovení rolování
    destroyAllEkgCanvases();
    renderCards();
    updateDashboard();
  };

  modalClose.addEventListener("click", closeModal);

  // Zavření kliknutím mimo obsah dialogu (na backdrop)
  detailModal.addEventListener("click", (e) => {
    if (e.target === detailModal) {
      closeModal();
    }
  });

  // --- LOGIKA ZÁLOŽEK ---
  const switchTab = (tabId) => {
    state.activeTab = tabId;
    StorageUtil.save("pathophys_active_tab", tabId);
    
    // Deaktivace všech tlačítek a panelů
    document.querySelectorAll(".tab-btn").forEach(btn => {
      btn.classList.remove("active");
      if (btn.getAttribute("data-tab") === tabId) {
        btn.classList.add("active");
      }
    });

    document.querySelectorAll(".tab-panel").forEach(panel => {
      panel.classList.remove("active");
    });

    // Aktivace zvoleného panelu
    const activePanel = document.getElementById(tabId);
    if (activePanel) {
      activePanel.classList.add("active");
    }

    // Dynamic EKG rendering toggle on tab switch to optimize CPU usage on mobile/iPad
    destroyAllEkgCanvases();
    const q = state.activeQuestion;
    if (tabId === "panel-quiz" && q && q.quiz) {
      q.quiz.forEach((item, idx) => {
        if (item.ekgConfig && window.initEkgSimulation) {
          setTimeout(() => {
            if (state.activeTab === "panel-quiz" && state.activeQuestion === q) {
              registerEkgCanvas(`quiz-ekg-canvas-${idx}`, item.ekgConfig);
            }
          }, 50);
        }
      });
    } else if (tabId === "panel-study" && q && Array.isArray(q.ekgDemos) && q.ekgDemos.length > 0) {
      setTimeout(() => {
        if (state.activeTab === "panel-study" && state.activeQuestion === q) {
          initStudyEkgDemos(q);
        }
      }, 50);
    }
  };

  document.querySelectorAll(".tab-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      const tabId = btn.getAttribute("data-tab");
      switchTab(tabId);
    });
  });

  // --- LOGIKA STAVU UČENÍ (V MODÁLU) ---
  document.querySelectorAll(".status-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      if (!state.activeQuestion) return;

      const newStatus = btn.getAttribute("data-status");
      state.userProgress[state.activeQuestion.id] = newStatus;
      saveState();

      // Vizuální zpětná vazba v modálu
      document.querySelectorAll(".status-btn").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
    });
  });

  // --- BOHATÝ TEXTOVÝ EDITOR (WYSIWYG) ---
  document.querySelectorAll(".editor-btn").forEach(btn => {
    btn.addEventListener("click", (e) => {
      e.preventDefault();
      const command = btn.getAttribute("data-command");
      const value = btn.getAttribute("data-value") || null;
      
      // Spustit formátovací příkaz na contenteditable elementu
      document.execCommand(command, false, value);
      editorContent.focus();
    });
  });

  // Automatické ukládání poznámek při psaní (s debounce efektem)
  let saveTimeout;
  editorContent.addEventListener("input", () => {
    if (!state.activeQuestion) return;

    clearTimeout(saveTimeout);
    saveTimeout = setTimeout(() => {
      state.userNotes[state.activeQuestion.id] = editorContent.innerHTML;
      saveState();
      
      // Zobrazit informaci o automatickém uložení
      saveStatus.classList.add("show");
      setTimeout(() => {
        saveStatus.classList.remove("show");
      }, 2000);
    }, 1000);
  });

  // Manuální uložení poznámek
  saveNotesBtn.addEventListener("click", () => {
    if (!state.activeQuestion) return;

    state.userNotes[state.activeQuestion.id] = editorContent.innerHTML;
    saveState();
    
    // Zobrazit informaci o uložení
    saveStatus.innerHTML = `
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
      Uloženo úspěšně
    `;
    saveStatus.classList.add("show");
    
    setTimeout(() => {
      saveStatus.classList.remove("show");
      // Vrátit původní text
      setTimeout(() => {
        saveStatus.innerHTML = `
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
          Změny automaticky uloženy
        `;
      }, 300);
    }, 2000);
  });

  // --- LOGIKA INTERAKTIVNÍHO KVÍZU ---
  const renderQuiz = (q) => {
    destroyAllEkgCanvases();
    quizContainer.innerHTML = "";
    const quizQuestions = q.quiz || [];

    if (quizQuestions.length === 0) {
      quizContainer.innerHTML = "<p style='opacity: 0.75;'>Pro toto téma zatím není dostupný kvíz.</p>";
      return;
    }

    quizQuestions.forEach((item, questionIndex) => {
      const subQId = `${q.id}_q${questionIndex}`;
      const savedAnswer = state.completedQuestions[subQId];
      const hasAnswered = !!savedAnswer;

      const quizCard = document.createElement("div");
      quizCard.className = "quiz-card";
      const ekgCanvasHTML = item.ekgConfig
        ? `<div class="quiz-ekg-wrap"><canvas id="quiz-ekg-canvas-${questionIndex}"></canvas></div>`
        : "";

      if (item.type === "type-in") {
        const canonicalAns = Array.isArray(item.correct) ? item.correct[0] : item.correct;
        const acceptedLabel = Array.isArray(item.correct) ? item.correct.join(" / ") : String(item.correct ?? "");
        const prevUserText = hasAnswered && typeof savedAnswer.userText === "string" ? savedAnswer.userText : "";

        quizCard.innerHTML = typeof DOMPurify !== 'undefined' ? DOMPurify.sanitize(`
          <div class="quiz-question">${questionIndex + 1}. ${item.question}<span class="quiz-type-badge">Doplnění</span></div>
          ${ekgCanvasHTML}
          <div class="quiz-type-in-container">
            <input type="text" class="quiz-type-in-input" id="type-in-input-${questionIndex}" placeholder="Napište 1–2 slova..." value="${escapeHtmlSafe(prevUserText)}" ${hasAnswered ? "disabled" : ""} autocomplete="off">
            <button type="button" class="btn btn-primary quiz-type-in-submit" id="type-in-submit-${questionIndex}" ${hasAnswered ? "disabled" : ""}>Ověřit</button>
          </div>
          <div class="quiz-type-in-hint">Tip: diakritika není nutná, tolerance na drobný překlep.</div>
          <div class="quiz-type-in-feedback" id="type-in-feedback-${questionIndex}" style="display: none;"></div>
          <div class="quiz-explanation-container" id="explanation-${questionIndex}"></div>
        `) : "<i>Chyba: Nepodařilo se načíst bezpečnostní modul (DOMPurify). Kvíz nelze bezpečně zobrazit.</i>";

        const inputEl = quizCard.querySelector(`#type-in-input-${questionIndex}`);
        const submitBtn = quizCard.querySelector(`#type-in-submit-${questionIndex}`);
        const feedbackEl = quizCard.querySelector(`#type-in-feedback-${questionIndex}`);
        const expContainer = quizCard.querySelector(`#explanation-${questionIndex}`);
        const baseExplanation = item.explanation || (item.explanations && item.explanations[0]) || "";

        const showTypeInResult = (isCorrect, hadTypo, matchedCanonical) => {
          if (feedbackEl) {
            feedbackEl.style.display = "flex";
            feedbackEl.className = `quiz-type-in-feedback ${isCorrect ? "correct" : "incorrect"}`;
            if (isCorrect) {
              feedbackEl.innerHTML = `<span>✓ Správně! <strong>${escapeHtmlSafe(matchedCanonical || canonicalAns)}</strong></span>` +
                (hadTypo ? `<span class="quiz-type-in-typo-note">(Přijato s drobným překlepem — přesný tvar: <strong>${escapeHtmlSafe(matchedCanonical || canonicalAns)}</strong>)</span>` : "");
            } else {
              feedbackEl.innerHTML = `<span>✗ Nesprávně. Správná odpověď: <strong>${escapeHtmlSafe(acceptedLabel)}</strong></span>`;
            }
          }
          if (expContainer && baseExplanation) {
            expContainer.innerHTML = `
              <div class="quiz-explanation ${isCorrect ? "correct" : "incorrect"}">
                <strong>Vysvětlení:</strong> ${typeof DOMPurify !== 'undefined' ? DOMPurify.sanitize(baseExplanation) : escapeHtmlSafe(baseExplanation)}
              </div>
            `;
          }
        };

        if (hasAnswered) {
          showTypeInResult(!!savedAnswer.isCorrect, !!savedAnswer.hadTypo, savedAnswer.matchedCanonical || canonicalAns);
        }

        const handleSubmit = () => {
          if (!inputEl || !submitBtn || submitBtn.disabled) return;
          const userVal = inputEl.value.trim();
          if (!userVal) return;

          inputEl.disabled = true;
          submitBtn.disabled = true;

          const result = evaluateTypeInAnswer(userVal, item.correct);
          state.completedQuestions[subQId] = {
            type: "type-in",
            userText: userVal,
            isCorrect: result.isCorrect,
            hadTypo: result.hadTypo,
            matchedCanonical: result.matchedCanonical
          };

          if (result.isCorrect) {
            delete state.wrongQuestions[subQId];
            state.quizStats.correctCount++;
            state.quizStats.totalCount++;
            triggerConfetti(submitBtn);
          } else {
            state.wrongQuestions[subQId] = true;
            state.quizStats.totalCount++;
          }

          saveState();
          updateDashboard();
          showTypeInResult(result.isCorrect, result.hadTypo, result.matchedCanonical);
        };

        if (submitBtn) submitBtn.addEventListener("click", handleSubmit);
        if (inputEl) {
          inputEl.addEventListener("keydown", (e) => {
            if (e.key === "Enter") {
              e.preventDefault();
              handleSubmit();
            }
          });
        }
      } else {
        const shuffledOrder = getShuffledIndices(subQId, item.options.length);
        const optionsHTML = shuffledOrder.map((origIndex, displayIndex) => {
          const opt = item.options[origIndex];
          const letter = String.fromCharCode(65 + displayIndex); // A, B, C, D

          let extraClasses = "";
          if (hasAnswered) {
            extraClasses += " disabled";
            if (origIndex === item.correct) {
              extraClasses += " correct";
            } else if (origIndex === savedAnswer.answeredIndex && !savedAnswer.isCorrect) {
              extraClasses += " incorrect";
            }
          }

          return `
            <button class="quiz-option${extraClasses}" data-question-idx="${questionIndex}" data-opt-idx="${origIndex}">
              <span class="quiz-option-letter">${letter}</span>
              <span class="quiz-option-text">${opt}</span>
            </button>
          `;
        }).join("");

        quizCard.innerHTML = typeof DOMPurify !== 'undefined' ? DOMPurify.sanitize(`
          <div class="quiz-question">${questionIndex + 1}. ${item.question}</div>
          ${ekgCanvasHTML}
          <div class="quiz-options">
            ${optionsHTML}
          </div>
          <div class="quiz-explanation-container" id="explanation-${questionIndex}"></div>
        `) : "<i>Chyba: Nepodařilo se načíst bezpečnostní modul (DOMPurify). Kvíz nelze bezpečně zobrazit.</i>";

        const expContainer = quizCard.querySelector(`#explanation-${questionIndex}`);
        const getExpText = (origIdx, isCorrect) => {
          if (item.explanations && item.explanations[origIdx]) return item.explanations[origIdx];
          if (item.explanation) return item.explanation;
          return isCorrect ? "Správná patofyziologická úvaha!" : "Nesprávná úvaha. Přečtěte si výklad k tématu.";
        };

        if (hasAnswered) {
          const isCorrect = savedAnswer.isCorrect;
          const optIdx = savedAnswer.answeredIndex;
          const explanationText = getExpText(optIdx, isCorrect);
          expContainer.innerHTML = `
            <div class="quiz-explanation ${isCorrect ? 'correct' : 'incorrect'}">
              <strong>${isCorrect ? 'Správně!' : 'Nesprávně.'}</strong> ${typeof DOMPurify !== 'undefined' ? DOMPurify.sanitize(explanationText) : escapeHtmlSafe(explanationText)}
            </div>
          `;
        }

        // Event listener pro volbu odpovědi
        const optionsButtons = quizCard.querySelectorAll(".quiz-option");
        let questionAnswered = hasAnswered;

        optionsButtons.forEach(btn => {
          btn.addEventListener("click", () => {
            if (questionAnswered) return; // Zamezení opakovanému klikání

            questionAnswered = true;
            const origOptIdx = parseInt(btn.getAttribute("data-opt-idx"), 10);
            const isCorrect = origOptIdx === item.correct;

            state.completedQuestions[subQId] = {
              answeredIndex: origOptIdx,
              isCorrect: isCorrect
            };

            if (isCorrect) {
              delete state.wrongQuestions[subQId];
            } else {
              state.wrongQuestions[subQId] = true;
            }

            optionsButtons.forEach(b => b.classList.add("disabled"));

            if (isCorrect) {
              btn.classList.add("correct");
              triggerConfetti(btn);
              state.quizStats.correctCount++;
              state.quizStats.totalCount++;
            } else {
              btn.classList.add("incorrect");
              optionsButtons.forEach(b => {
                if (parseInt(b.getAttribute("data-opt-idx"), 10) === item.correct) {
                  b.classList.add("correct");
                }
              });
              state.quizStats.totalCount++;
            }

            saveState();
            updateDashboard();

            const explanationText = getExpText(origOptIdx, isCorrect);
            expContainer.innerHTML = `
              <div class="quiz-explanation ${isCorrect ? 'correct' : 'incorrect'}">
                <strong>${isCorrect ? 'Správně!' : 'Nesprávně.'}</strong> ${typeof DOMPurify !== 'undefined' ? DOMPurify.sanitize(explanationText) : escapeHtmlSafe(explanationText)}
              </div>
            `;
          });
        });
      }

      quizContainer.appendChild(quizCard);

      if (item.ekgConfig && window.initEkgSimulation && state.activeTab === "panel-quiz") {
        registerEkgCanvas(`quiz-ekg-canvas-${questionIndex}`, item.ekgConfig);
      }
    });
  };

  // --- FILTROVÁNÍ A HLEDÁNÍ ---
  searchInput.addEventListener("input", renderCards);
  categoryFilter.addEventListener("change", renderCards);
  systemFilter.addEventListener("change", renderCards);
  statusFilter.addEventListener("change", renderCards);

  // --- PŘEPÍNAČ TÉMATU ---
  themeToggle.addEventListener("click", () => {
    if (document.body.classList.contains("dark-mode")) {
      document.body.classList.remove("dark-mode");
      state.theme = "light";
    } else {
      document.body.classList.add("dark-mode");
      state.theme = "dark";
    }
    localStorage.setItem("pathophys_theme", state.theme);
  });

  // --- EXPORT A IMPORT DAT ---
  exportBtn.addEventListener("click", () => {
    const exportData = {
      progress: state.userProgress,
      notes: state.userNotes,
      quiz: state.quizStats,
      completedQuestions: state.completedQuestions,
      wrongQuestions: state.wrongQuestions,
      savedSessions: state.savedSessions
    };

    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(exportData));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute("href", dataStr);
    downloadAnchor.setAttribute("download", "patofyziologie_studijni_data.json");
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
  });

  importBtn.addEventListener("click", () => {
    importFile.click();
  });

  importFile.addEventListener("change", (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const imported = JSON.parse(event.target.result);
        
        const isObj = (obj) => obj !== null && typeof obj === "object" && !Array.isArray(obj);

        if (!isObj(imported)) throw new Error("Invalid format");

        if (imported.progress !== undefined) {
          if (!isObj(imported.progress)) throw new Error("Invalid progress format");
          for (const key of Object.keys(imported.progress)) {
             if (typeof imported.progress[key] !== "string") throw new Error("Invalid progress value");
          }
          state.userProgress = imported.progress;
        }

        if (imported.notes !== undefined) {
          if (!isObj(imported.notes)) throw new Error("Invalid notes format");
          for (const key of Object.keys(imported.notes)) {
             if (typeof imported.notes[key] !== "string") throw new Error("Invalid notes value");
          }
          state.userNotes = imported.notes;
        }

        if (imported.quiz !== undefined) {
          if (!isObj(imported.quiz)) throw new Error("Invalid quiz format");
          if (typeof imported.quiz.correctCount !== "number" || typeof imported.quiz.totalCount !== "number") {
            throw new Error("Invalid quiz stats format");
          }
          state.quizStats = imported.quiz;
        }

        if (imported.completedQuestions !== undefined) {
          if (!isObj(imported.completedQuestions)) throw new Error("Invalid completedQuestions format");
          state.completedQuestions = imported.completedQuestions;
        }

        if (imported.wrongQuestions !== undefined) {
          if (!isObj(imported.wrongQuestions)) throw new Error("Invalid wrongQuestions format");
          state.wrongQuestions = imported.wrongQuestions;
        }

        if (imported.savedSessions !== undefined) {
          state.savedSessions = imported.savedSessions;
        }

        saveState();
        alert("Data byla úspěšně importována. Stránka se nyní obnoví.");
        window.location.reload();
      } catch (err) {
        alert("Chyba při čtení souboru. Ujistěte se, že jde o platný JSON exportovaný z této aplikace.");
      }
    };
    reader.readAsText(file);
  });

  // --- FUNKCE PRO EFEKT KONFET ---
  const triggerConfetti = (element) => {
    const rect = element.getBoundingClientRect();
    const xCenter = rect.left + rect.width / 2 + window.scrollX;
    const yCenter = rect.top + rect.height / 2 + window.scrollY;

    const colors = ['#2563eb', '#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6', '#ec4899'];
    const shapes = ['50%', '0%', '0% 50%'];

    for (let i = 0; i < 35; i++) {
      const particle = document.createElement('div');
      particle.className = 'confetti-particle';
      
      particle.style.borderRadius = shapes[Math.floor(Math.random() * shapes.length)];
      particle.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
      
      const size = 6 + Math.random() * 8;
      particle.style.width = `${size}px`;
      particle.style.height = `${size}px`;
      
      particle.style.left = `${xCenter}px`;
      particle.style.top = `${yCenter}px`;
      
      const angle = Math.random() * Math.PI * 2;
      const distance = 40 + Math.random() * 90;
      const xDest = Math.cos(angle) * distance;
      const yDest = Math.sin(angle) * distance - 20; 
      const rotation = (Math.random() * 360) + 'deg';
      
      particle.style.setProperty('--x', `${xDest}px`);
      particle.style.setProperty('--y', `${yDest}px`);
      particle.style.setProperty('--r', rotation);
      
      particle.style.animationDelay = `${Math.random() * 0.15}s`;
      
      document.body.appendChild(particle);
      
      setTimeout(() => {
        particle.remove();
      }, 1300);
    }
  };

  // ==========================================
  // --- LOGIKA GEMINI CHATBOTA (Patofyziologie) ---
  // ==========================================
  const chatbotContainer = document.getElementById("gemini-chatbot-container");
  const chatbotFab = document.getElementById("chatbot-fab");
  const chatbotPanel = document.getElementById("chatbot-panel");
  const chatbotMessages = document.getElementById("chatbot-messages");
  const chatbotInput = document.getElementById("chatbot-input");
  const chatbotInputForm = document.getElementById("chatbot-input-form");
  const chatbotTypingIndicator = document.getElementById("chatbot-typing-indicator");
  const chatbotSettingsBtn = document.getElementById("chatbot-settings-btn");
  const chatbotSettingsOverlay = document.getElementById("chatbot-settings-overlay");
  const chatbotApiKeyInput = document.getElementById("chatbot-api-key-input");
  const chatbotSaveKeyBtn = document.getElementById("chatbot-save-key-btn");
  const chatbotClearKeyBtn = document.getElementById("chatbot-clear-key-btn");
  const chatbotSettingsCloseBtn = document.getElementById("chatbot-settings-close-btn");
  const chatbotSuggestions = document.getElementById("chatbot-suggestions");
  const chatbotBadge = document.getElementById("chatbot-badge");
  const statusDot = chatbotContainer.querySelector(".avatar-status-dot");

  let chatHistory = [
    { role: "assistant", text: "Ahoj! Jsem tvůj asistent pro **patofyziologii**. Pomůžu ti pochopit mechanismy vzniku nemocí, funkční poruchy orgánů a kompenzační reakce těla. Na co se chceš zeptat?" }
  ];

  // Load key from localStorage
  const getSavedKey = () => localStorage.getItem("gemini_chat_local_key") || "";
  chatbotApiKeyInput.value = getSavedKey();

  // Rate limiting (client-side)
  let lastMessageTime = 0;
  const CLIENT_MIN_INTERVAL = 3000; // 3 seconds between messages

  // Open/Close Chat
  chatbotFab.addEventListener("click", () => {
    const isOpen = chatbotPanel.classList.toggle("open");
    chatbotFab.classList.toggle("open");
    if (isOpen) {
      chatbotBadge.style.display = "none";
      chatbotInput.focus();
      scrollToBottom();
    }
  });

  document.getElementById("chatbot-close-btn").addEventListener("click", () => {
    chatbotPanel.classList.remove("open");
    chatbotFab.classList.remove("open");
  });

  // Settings Panel Toggle
  chatbotSettingsBtn.addEventListener("click", () => {
    chatbotSettingsOverlay.classList.add("open");
  });

  chatbotSettingsCloseBtn.addEventListener("click", () => {
    chatbotSettingsOverlay.classList.remove("open");
  });

  // Save/Clear key locally
  chatbotSaveKeyBtn.addEventListener("click", () => {
    const key = chatbotApiKeyInput.value.trim();
    if (key) {
      localStorage.setItem("gemini_chat_local_key", key);
      alert("API klíč byl uložen do vašeho prohlížeče.");
      chatbotSettingsOverlay.classList.remove("open");
    } else {
      alert("Prosím zadejte platný klíč.");
    }
  });

  chatbotClearKeyBtn.addEventListener("click", () => {
    localStorage.removeItem("gemini_chat_local_key");
    chatbotApiKeyInput.value = "";
    alert("API klíč byl vymazán. Nyní se dotazy posílají přes proxy server.");
  });

  // Simple Markdown Parser for UI Bubble rendering
  const parseMarkdown = (text) => {
    let html = text
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;");

    // Bold (**text**)
    html = html.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
    
    // Code blocks (```code```)
    html = html.replace(/```([\s\S]*?)```/g, '<pre><code>$1</code></pre>');
    
    // Inline code (`code`)
    html = html.replace(/`(.*?)`/g, '<code>$1</code>');
    
    // Bullet lists
    const lines = html.split('\n');
    let inList = false;
    const processedLines = lines.map(line => {
      const trimmed = line.trim();
      if (trimmed.startsWith('- ') || trimmed.startsWith('* ')) {
        const content = trimmed.substring(2);
        if (!inList) {
          inList = true;
          return '<ul><li>' + content + '</li>';
        }
        return '<li>' + content + '</li>';
      } else {
        if (inList) {
          inList = false;
          return '</ul><p>' + line + '</p>';
        }
        return trimmed ? '<p>' + line + '</p>' : '';
      }
    });
    
    html = processedLines.join('');
    if (inList) {
      html += '</ul>';
    }
    
    return html;
  };

  const scrollToBottom = () => {
    chatbotMessages.scrollTop = chatbotMessages.scrollHeight;
  };

  // Add Message to DOM and History
  const addMessage = (role, text) => {
    chatHistory.push({ role, text });
    
    if (chatHistory.length > 15) {
      chatHistory.shift();
    }

    const messageDiv = document.createElement("div");
    messageDiv.className = `message ${role}`;
    
    const contentDiv = document.createElement("div");
    contentDiv.className = "message-content";

    if (typeof DOMPurify !== 'undefined') {
      if (role === "assistant") {
        contentDiv.innerHTML = DOMPurify.sanitize(parseMarkdown(text));
      } else {
        contentDiv.innerHTML = DOMPurify.sanitize(text);
      }
    } else {
      if (role === "assistant") {
        contentDiv.innerHTML = "<i>Chyba: Nepodařilo se načíst bezpečnostní modul (DOMPurify). Zprávu nelze bezpečně zobrazit.</i>";
      } else {
        contentDiv.textContent = text;
      }
    }
    
    messageDiv.appendChild(contentDiv);
    chatbotMessages.appendChild(messageDiv);
    scrollToBottom();

    if (!chatbotPanel.classList.contains("open") && role === "assistant") {
      chatbotBadge.style.display = "block";
    }
  };

  // Resilient API endpoint resolver for subportals
  const getChatApiUrl = () => {
    if (window.location.hostname === "localhost" || window.location.hostname === "127.0.0.1" || window.location.hostname === "verysadanyway.vercel.app") {
      return "/api/chat";
    }
    return "https://verysadanyway.vercel.app/api/chat";
  };

  // Send request via backend proxy with streaming
  const callProxyServerStream = async (messages, onChunk, onStart) => {
    const response = await fetch(getChatApiUrl(), {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ messages, subject: "patfyz" })
    });

    if (!response.ok) {
      const errData = await response.json().catch(() => ({}));
      throw new Error(errData.error || `Server vrátil chybu ${response.status}.`);
    }

    onStart();

    const reader = response.body.getReader();
    const decoder = new TextDecoder();
    let buffer = "";

    while (true) {
      const { done, value } = await reader.read();
      if (done) break;

      buffer += decoder.decode(value, { stream: true });
      const lines = buffer.split("\n");
      buffer = lines.pop(); // Keep partial line

      for (const line of lines) {
        const trimmed = line.trim();
        if (!trimmed.startsWith("data: ")) continue;
        const jsonStr = trimmed.substring(6);
        try {
          const parsed = JSON.parse(jsonStr);
          if (parsed.text) {
            onChunk(parsed.text);
          }
        } catch (e) {
          // Ignore partial chunk parsing errors
        }
      }
    }

    // Process remaining buffer
    if (buffer.length > 0) {
      const trimmed = buffer.trim();
      if (trimmed.startsWith("data: ")) {
        try {
          const parsed = JSON.parse(trimmed.substring(6));
          if (parsed.text) {
            onChunk(parsed.text);
          }
        } catch (e) {}
      }
    }
  };

  // Send request directly to Gemini API with streaming
  const callGeminiDirectlyStream = async (key, messages, onChunk, onStart) => {
    const systemInstructionText = "Jste odborník na patofyziologii. Pomáháte studentům lékařství porozumět funkčním změnám v organismu při nemoci, mechanismům patogeneze, kompenzačním reakcím a klinickým souvislostem. Odpovídejte věcně, stručně a odborně česky. Používejte markdown pro přehlednost.";
    
    // Format messages for the Gemini API, stitching consecutive same-role messages
    const contents = [];
    for (const msg of messages) {
      const role = msg.role === "assistant" || msg.role === "model" ? "model" : "user";
      if (contents.length > 0 && contents[contents.length - 1].role === role) {
        contents[contents.length - 1].parts.push({ text: msg.text });
      } else {
        contents.push({
          role,
          parts: [{ text: msg.text }]
        });
      }
    }
    if (contents.length > 0 && contents[0].role !== "user") {
      contents.shift();
    }
    if (contents.length === 0) {
      throw new Error("Žádné platné zprávy k odeslání.");
    }

    const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:streamGenerateContent?alt=sse&key=${encodeURIComponent(key)}`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-goog-api-key": key
      },
      body: JSON.stringify({
        contents,
        systemInstruction: {
          parts: [{ text: systemInstructionText }]
        },
        generationConfig: {
          temperature: 0.7,
          maxOutputTokens: 1500
        },
        safetySettings: [
          {
            category: "HARM_CATEGORY_HARASSMENT",
            threshold: "BLOCK_NONE"
          },
          {
            category: "HARM_CATEGORY_HATE_SPEECH",
            threshold: "BLOCK_NONE"
          },
          {
            category: "HARM_CATEGORY_SEXUALLY_EXPLICIT",
            threshold: "BLOCK_NONE"
          },
          {
            category: "HARM_CATEGORY_DANGEROUS_CONTENT",
            threshold: "BLOCK_NONE"
          }
        ]
      })
    });

    if (!response.ok) {
      const errData = await response.json().catch(() => ({}));
      throw new Error(errData.error?.message || `Gemini API vrátilo chybu ${response.status}.`);
    }

    onStart();

    const reader = response.body.getReader();
    const decoder = new TextDecoder();
    let buffer = "";

    while (true) {
      const { done, value } = await reader.read();
      if (done) break;

      buffer += decoder.decode(value, { stream: true });
      const lines = buffer.split("\n");
      buffer = lines.pop(); // Keep partial line

      for (const line of lines) {
        const trimmed = line.trim();
        if (!trimmed.startsWith("data: ")) continue;
        const jsonStr = trimmed.substring(6);
        try {
          const parsed = JSON.parse(jsonStr);
          const text = parsed.candidates?.[0]?.content?.parts?.[0]?.text;
          if (text) {
            onChunk(text);
          }
        } catch (e) {
          // Ignore partial chunk parsing errors
        }
      }
    }

    // Process remaining buffer
    if (buffer.length > 0) {
      const trimmed = buffer.trim();
      if (trimmed.startsWith("data: ")) {
        try {
          const parsed = JSON.parse(trimmed.substring(6));
          const text = parsed.candidates?.[0]?.content?.parts?.[0]?.text;
          if (text) {
            onChunk(text);
          }
        } catch (e) {}
      }
    }
  };

  // Helper to create an assistant message bubble for streaming
  const createAssistantMessageBubble = () => {
    const messageDiv = document.createElement("div");
    messageDiv.className = "message assistant";
    
    const contentDiv = document.createElement("div");
    contentDiv.className = "message-content";
    contentDiv.innerHTML = "";
    
    messageDiv.appendChild(contentDiv);
    chatbotMessages.appendChild(messageDiv);
    scrollToBottom();
    
    return contentDiv;
  };

  // Submit Handler
  chatbotInputForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    
    const now = Date.now();
    if (now - lastMessageTime < CLIENT_MIN_INTERVAL) {
      const errorDiv = document.createElement("div");
      errorDiv.className = "message system";
      errorDiv.innerHTML = '<div class="message-content">Příliš rychlé dotazy. Zkuste to za chvíli.</div>';
      chatbotMessages.appendChild(errorDiv);
      scrollToBottom();
      return;
    }

    const query = chatbotInput.value.trim();
    if (!query) return;

    addMessage("user", query);
    chatbotInput.value = "";
    chatbotInput.disabled = true;
    chatbotInputForm.querySelector("button").disabled = true;
    
    chatbotTypingIndicator.classList.add("active");
    statusDot.className = "avatar-status-dot typing";
    scrollToBottom();

    lastMessageTime = Date.now();

    let contentDiv = null;
    try {
      const savedKey = getSavedKey();
      let responseText = "";
      
      const onStart = () => {
        chatbotTypingIndicator.classList.remove("active");
        statusDot.className = "avatar-status-dot online";
        contentDiv = createAssistantMessageBubble();
      };
      
      const onChunk = (text) => {
        responseText += text;
        if (contentDiv) {
          contentDiv.innerHTML = typeof DOMPurify !== 'undefined' ? DOMPurify.sanitize(parseMarkdown(responseText)) : "<i>Chyba: Nepodařilo se načíst bezpečnostní modul (DOMPurify). Zprávu nelze bezpečně zobrazit.</i>";
          scrollToBottom();
        }
      };

      if (savedKey) {
        await callGeminiDirectlyStream(savedKey, chatHistory, onChunk, onStart);
      } else {
        await callProxyServerStream(chatHistory, onChunk, onStart);
      }

      // Add the final response to chat history
      chatHistory.push({ role: "assistant", text: responseText });
      if (chatHistory.length > 15) {
        chatHistory.shift();
      }

      // Show pulse badge on FAB if closed
      if (!chatbotPanel.classList.contains("open")) {
        chatbotBadge.style.display = "block";
      }
    } catch (err) {
      console.error(err);
      chatbotTypingIndicator.classList.remove("active");
      statusDot.className = "avatar-status-dot online";
      
      // Clean up chatHistory by popping the failed user query
      if (chatHistory.length > 0 && chatHistory[chatHistory.length - 1].role === "user") {
        chatHistory.pop();
      }

      const errorDiv = document.createElement("div");
      errorDiv.className = "message system";
      const messageContent = document.createElement("div");
      messageContent.className = "message-content";
      messageContent.textContent = `Chyba: ${err.message}`;
      errorDiv.appendChild(messageContent);
      chatbotMessages.appendChild(errorDiv);
      scrollToBottom();
    } finally {
      chatbotInput.disabled = false;
      chatbotInputForm.querySelector("button").disabled = false;
      chatbotInput.focus();
    }
  });

  // Setup suggestion chip event listeners
  chatbotSuggestions.querySelectorAll(".suggestion-chip").forEach(chip => {
    chip.addEventListener("click", () => {
      chatbotInput.value = chip.getAttribute("data-query");
      chatbotInputForm.dispatchEvent(new Event("submit"));
    });
  });


  // ==========================================
  // --- LOGIKA SMART REVIEW KVÍZU (CHYBY) ---
  // ==========================================
  const quizSessionModal = document.getElementById("quiz-session-modal");
  const quizModalClose = document.getElementById("quiz-modal-close");
  const quizSetupView = document.getElementById("quiz-setup-view");
  const quizActiveView = document.getElementById("quiz-active-view");
  const quizCompletedView = document.getElementById("quiz-completed-view");
  const setupCategoriesList = document.getElementById("setup-categories-list");
  
  const startNewQuizBtn = document.getElementById("start-new-quiz-btn");
  const resumeQuizBtn = document.getElementById("resume-quiz-btn");
  const pauseSaveQuizBtn = document.getElementById("pause-save-quiz-btn");
  const nextQuizQuestionBtn = document.getElementById("next-quiz-question-btn");
  const closeCompletedQuizBtn = document.getElementById("close-completed-quiz-btn");
  
  // Prvky uvnitř aktivního kvízu
  const quizProgressText = document.getElementById("quiz-progress-text");
  const quizScoreText = document.getElementById("quiz-score-text");
  const quizProgressFill = document.getElementById("quiz-progress-fill");
  const quizQuestionMeta = document.getElementById("quiz-question-meta");
  const quizQuestionText = document.getElementById("quiz-question-text");
  const quizOptionsContainer = document.getElementById("quiz-options-container");
  const quizSessionExplanation = document.getElementById("quiz-session-explanation");
  
  // Prvky uvnitř dokončeného kvízu
  const quizFinalScore = document.getElementById("quiz-final-score");
  const quizFinalRatio = document.getElementById("quiz-final-ratio");
  const quizCompletionMessage = document.getElementById("quiz-completion-message");

  const openQuizModal = () => {
    renderQuizSetup();
    quizSessionModal.showModal();
    document.body.style.overflow = "hidden";
    StorageUtil.save("pathophys_quiz_modal_open", true);
  };

  const closeQuizModal = () => {
    quizSessionModal.close();
    document.body.style.overflow = "";
    StorageUtil.save("pathophys_quiz_modal_open", false);
    if (window.destroyEkgSimulation) {
      window.destroyEkgSimulation('quiz-ekg-canvas');
    }
    renderCards();
    updateDashboard();
  };

  const renderQuizSetup = () => {
    setupCategoriesList.innerHTML = "";
    
    const categories = [
      { id: "Obecná", label: "Obecná patofyziologie" },
      { id: "Speciální I.", label: "Speciální I." },
      { id: "Speciální II.", label: "Speciální II." },
      { id: "Praktická", label: "Praktická témata" }
    ];

    const questionsByCategoryForMistakes = {};
    for (let i = 0; i < state.questions.length; i++) {
      const q = state.questions[i];
      if (!questionsByCategoryForMistakes[q.category]) {
        questionsByCategoryForMistakes[q.category] = [];
      }
      questionsByCategoryForMistakes[q.category].push(q);
    }

    categories.forEach(cat => {
      let categoryMistakes = 0;
      (questionsByCategoryForMistakes[cat.id] || []).forEach(q => {
        (q.quiz || []).forEach((item, questionIndex) => {
          const subQId = `${q.id}_q${questionIndex}`;
          if (state.wrongQuestions[subQId]) {
            categoryMistakes++;
          }
        });
      });

      const itemDiv = document.createElement("div");
      itemDiv.className = "setup-category-item";
      itemDiv.innerHTML = `
        <label class="setup-category-label">
          <input type="checkbox" name="quiz-category" value="${cat.id}" ${categoryMistakes > 0 ? 'checked' : 'disabled'}>
          <span>${cat.label}</span>
          <span class="setup-category-mistakes ${categoryMistakes === 0 ? 'zero' : ''}">${categoryMistakes} chyb</span>
        </label>
      `;
      setupCategoriesList.appendChild(itemDiv);
    });

    if (state.savedSessions && state.savedSessions.isActive) {
      resumeQuizBtn.style.display = "inline-flex";
    } else {
      resumeQuizBtn.style.display = "none";
    }

    quizSetupView.style.display = "block";
    quizActiveView.style.display = "none";
    quizCompletedView.style.display = "none";
  };

  const renderActiveQuizQuestion = () => {
    destroyEkgCanvas("smart-quiz-ekg-canvas");
    const session = state.savedSessions;
    if (!session || !session.isActive) return;

    const currentIdx = session.currentIndex;
    const totalQ = session.questionList.length;

    if (currentIdx >= totalQ) {
      showQuizCompleted();
      return;
    }

    quizSetupView.style.display = "none";
    quizActiveView.style.display = "block";
    quizCompletedView.style.display = "none";

    quizProgressText.textContent = `Otázka ${currentIdx + 1} z ${totalQ}`;
    const progressPct = Math.round((currentIdx / totalQ) * 100);
    quizProgressFill.style.width = `${progressPct}%`;
    
    const accuracy = session.totalCount > 0 ? Math.round((session.correctCount / session.totalCount) * 100) : 100;
    quizScoreText.textContent = `Úspěšnost: ${accuracy}% (${session.correctCount}/${session.totalCount})`;

    const qInfo = session.questionList[currentIdx];
    const topic = state.questions.find(item => item.id === qInfo.topicId);
    const item = topic.quiz[qInfo.qIndex];

    quizQuestionMeta.textContent = `${topic.category.toUpperCase()} | ${topic.title.toUpperCase()}`;
    quizQuestionText.textContent = item.question;
    
    // Inject or destroy dynamic EKG canvas for Smart Review
    let ekgWrap = document.getElementById("smart-quiz-ekg-wrap");
    if (item.ekgConfig) {
      if (!ekgWrap) {
        ekgWrap = document.createElement("div");
        ekgWrap.id = "smart-quiz-ekg-wrap";
        ekgWrap.className = "quiz-ekg-wrap";
        const c = document.createElement("canvas");
        c.id = "smart-quiz-ekg-canvas";
        ekgWrap.appendChild(c);
        quizOptionsContainer.parentNode.insertBefore(ekgWrap, quizOptionsContainer);
      }
      ekgWrap.style.display = "block";
      registerEkgCanvas("smart-quiz-ekg-canvas", item.ekgConfig);
    } else if (ekgWrap) {
      ekgWrap.remove();
    }

    quizOptionsContainer.innerHTML = "";
    quizSessionExplanation.innerHTML = "";
    nextQuizQuestionBtn.style.display = "none";

    const hasAnswered = session.answers[currentIdx] !== undefined;

    if (item.type === "type-in") {
      const canonicalAns = Array.isArray(item.correct) ? item.correct[0] : item.correct;
      const acceptedLabel = Array.isArray(item.correct) ? item.correct.join(" / ") : String(item.correct ?? "");
      const savedAns = session.answers[currentIdx];
      const baseExplanation = item.explanation || (item.explanations && item.explanations[0]) || "";

      const wrap = document.createElement("div");
      wrap.className = "quiz-type-in-container";
      const inputEl = document.createElement("input");
      inputEl.type = "text";
      inputEl.className = "quiz-type-in-input";
      inputEl.placeholder = "Napište 1–2 slova...";
      inputEl.autocomplete = "off";
      if (hasAnswered && savedAns && typeof savedAns.userText === "string") {
        inputEl.value = savedAns.userText;
      }
      inputEl.disabled = hasAnswered;

      const submitBtn = document.createElement("button");
      submitBtn.type = "button";
      submitBtn.className = "btn btn-primary quiz-type-in-submit";
      submitBtn.textContent = "Ověřit";
      submitBtn.disabled = hasAnswered;

      wrap.appendChild(inputEl);
      wrap.appendChild(submitBtn);
      quizOptionsContainer.appendChild(wrap);

      const hint = document.createElement("div");
      hint.className = "quiz-type-in-hint";
      hint.textContent = "Tip: diakritika není nutná, tolerance na drobný překlep.";
      quizOptionsContainer.appendChild(hint);

      const renderSmartTypeInFeedback = (res) => {
        const fbClass = res.isCorrect ? "correct" : "incorrect";
        const fbText = res.isCorrect
          ? `<span>✓ Správně! <strong>${escapeHtmlSafe(res.matchedCanonical || canonicalAns)}</strong></span>` +
            (res.hadTypo ? `<span class="quiz-type-in-typo-note">(Přijato s drobným překlepem — přesný tvar: <strong>${escapeHtmlSafe(res.matchedCanonical || canonicalAns)}</strong>)</span>` : "")
          : `<span>✗ Nesprávně. Správná odpověď: <strong>${escapeHtmlSafe(acceptedLabel)}</strong></span>`;
        quizSessionExplanation.innerHTML = `
          <div class="quiz-type-in-feedback ${fbClass}">${fbText}</div>
          ${baseExplanation ? `<div class="quiz-explanation ${fbClass}" style="margin-top:0.6rem;"><strong>Vysvětlení:</strong> ${typeof DOMPurify !== 'undefined' ? DOMPurify.sanitize(baseExplanation) : escapeHtmlSafe(baseExplanation)}</div>` : ""}
        `;
        nextQuizQuestionBtn.style.display = "inline-flex";
      };

      if (hasAnswered && savedAns) {
        renderSmartTypeInFeedback(savedAns);
      }

      const handleSmartSubmit = () => {
        if (session.answers[currentIdx] !== undefined) return;
        const userVal = inputEl.value.trim();
        if (!userVal) return;

        inputEl.disabled = true;
        submitBtn.disabled = true;
        const result = evaluateTypeInAnswer(userVal, item.correct);
        session.answers[currentIdx] = {
          type: "type-in",
          userText: userVal,
          isCorrect: result.isCorrect,
          hadTypo: result.hadTypo,
          matchedCanonical: result.matchedCanonical
        };
        session.totalCount++;

        if (result.isCorrect) {
          session.correctCount++;
          triggerConfetti(submitBtn);
          delete state.wrongQuestions[qInfo.subQId];
        } else {
          state.wrongQuestions[qInfo.subQId] = true;
        }
        state.completedQuestions[qInfo.subQId] = session.answers[currentIdx];

        saveState();
        updateDashboard();

        const newAccuracy = Math.round((session.correctCount / session.totalCount) * 100);
        quizScoreText.textContent = `Úspěšnost: ${newAccuracy}% (${session.correctCount}/${session.totalCount})`;
        renderSmartTypeInFeedback(result);
      };

      submitBtn.addEventListener("click", handleSmartSubmit);
      inputEl.addEventListener("keydown", (e) => {
        if (e.key === "Enter") {
          e.preventDefault();
          handleSmartSubmit();
        }
      });
      return;
    }

    const shuffledOrder = getShuffledIndices(`smart_${qInfo.subQId}`, item.options.length);
    const getSmartExpText = (origIdx, isCorrect) => {
      if (item.explanations && item.explanations[origIdx]) return item.explanations[origIdx];
      if (item.explanation) return item.explanation;
      return isCorrect ? "Správná patofyziologická úvaha!" : "Nesprávná úvaha.";
    };

    shuffledOrder.forEach((origIndex, displayIndex) => {
      const opt = item.options[origIndex];
      const letter = String.fromCharCode(65 + displayIndex);
      const btn = document.createElement("button");
      btn.className = "quiz-option";
      btn.dataset.optIdx = String(origIndex);
      btn.innerHTML = `
        <span class="quiz-option-letter">${letter}</span>
        <span class="quiz-option-text">${opt}</span>
      `;
      
      if (hasAnswered) {
        btn.classList.add("disabled");
        if (origIndex === item.correct) {
          btn.classList.add("correct");
        } else if (origIndex === session.answers[currentIdx] && origIndex !== item.correct) {
          btn.classList.add("incorrect");
        }
      }

      btn.addEventListener("click", () => {
        if (session.answers[currentIdx] !== undefined) return;

        const isCorrect = origIndex === item.correct;
        session.answers[currentIdx] = origIndex;
        session.totalCount++;
        
        const allBtns = quizOptionsContainer.querySelectorAll(".quiz-option");
        allBtns.forEach(b => b.classList.add("disabled"));

        if (isCorrect) {
          btn.classList.add("correct");
          triggerConfetti(btn);
          session.correctCount++;
          delete state.wrongQuestions[qInfo.subQId];
          state.completedQuestions[qInfo.subQId] = {
            answeredIndex: origIndex,
            isCorrect: true
          };
        } else {
          btn.classList.add("incorrect");
          allBtns.forEach(b => {
            if (parseInt(b.dataset.optIdx, 10) === item.correct) {
              b.classList.add("correct");
            }
          });
          state.wrongQuestions[qInfo.subQId] = true;
          state.completedQuestions[qInfo.subQId] = {
            answeredIndex: origIndex,
            isCorrect: false
          };
        }

        saveState();
        updateDashboard();

        const newAccuracy = Math.round((session.correctCount / session.totalCount) * 100);
        quizScoreText.textContent = `Úspěšnost: ${newAccuracy}% (${session.correctCount}/${session.totalCount})`;

        const explanationText = getSmartExpText(origIndex, isCorrect);
        quizSessionExplanation.innerHTML = `
          <div class="quiz-explanation ${isCorrect ? 'correct' : 'incorrect'}">
            <strong>${isCorrect ? 'Správně!' : 'Nesprávně.'}</strong> ${typeof DOMPurify !== 'undefined' ? DOMPurify.sanitize(explanationText) : escapeHtmlSafe(explanationText)}
          </div>
        `;

        nextQuizQuestionBtn.style.display = "inline-flex";
      });

      quizOptionsContainer.appendChild(btn);
    });

    if (hasAnswered) {
      const savedAnsIdx = session.answers[currentIdx];
      const isCorrect = savedAnsIdx === item.correct;
      const explanationText = getSmartExpText(savedAnsIdx, isCorrect);
      quizSessionExplanation.innerHTML = `
        <div class="quiz-explanation ${isCorrect ? 'correct' : 'incorrect'}">
          <strong>${isCorrect ? 'Správně!' : 'Nesprávně.'}</strong> ${typeof DOMPurify !== 'undefined' ? DOMPurify.sanitize(explanationText) : escapeHtmlSafe(explanationText)}
        </div>
      `;
      nextQuizQuestionBtn.style.display = "inline-flex";
    }
  };

  const showQuizCompleted = () => {
    quizSetupView.style.display = "none";
    quizActiveView.style.display = "none";
    quizCompletedView.style.display = "block";
    destroyEkgCanvas("smart-quiz-ekg-canvas");

    const session = state.savedSessions;
    const accuracy = session.totalCount > 0 ? Math.round((session.correctCount / session.totalCount) * 100) : 100;

    quizFinalScore.textContent = `${accuracy}%`;
    quizFinalRatio.textContent = `${session.correctCount} z ${session.totalCount} správně`;
    
    state.savedSessions = null;
    saveState();
    updateDashboard();
  };

  startNewQuizBtn.addEventListener("click", () => {
    const checkboxes = setupCategoriesList.querySelectorAll("input[name='quiz-category']:checked");
    const selectedCats = Array.from(checkboxes).map(cb => cb.value);

    if (selectedCats.length === 0) {
      alert("Vyberte prosím alespoň jednu kategorii s chybami.");
      return;
    }

    const questionList = [];
    selectedCats.forEach(catId => {
      state.questions.filter(q => q.category === catId).forEach(q => {
        (q.quiz || []).forEach((item, questionIndex) => {
          const subQId = `${q.id}_q${questionIndex}`;
          if (state.wrongQuestions[subQId]) {
            questionList.push({
              subQId: subQId,
              topicId: q.id,
              qIndex: questionIndex
            });
          }
        });
      });
    });

    if (questionList.length === 0) {
      alert("Ve vybraných kategoriích nemáte žádné uložené chyby.");
      return;
    }

    for (let i = questionList.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [questionList[i], questionList[j]] = [questionList[j], questionList[i]];
    }

    state.savedSessions = {
      questionList: questionList,
      currentIndex: 0,
      correctCount: 0,
      totalCount: 0,
      isActive: true,
      answers: {}
    };

    saveState();
    updateDashboard();
    renderActiveQuizQuestion();
  });

  resumeQuizBtn.addEventListener("click", () => {
    if (state.savedSessions && state.savedSessions.isActive) {
      renderActiveQuizQuestion();
    }
  });

  nextQuizQuestionBtn.addEventListener("click", () => {
    if (state.savedSessions) {
      state.savedSessions.currentIndex++;
      saveState();
      renderActiveQuizQuestion();
    }
  });

  pauseSaveQuizBtn.addEventListener("click", () => {
    if (state.savedSessions) {
      saveState();
    }
    closeQuizModal();
  });

  if (closeCompletedQuizBtn) {
    closeCompletedQuizBtn.addEventListener("click", closeQuizModal);
  }

  const reviewMistakesBtn = document.getElementById("review-mistakes-btn");
  const statMistakesCard = document.getElementById("stat-mistakes-card");

  if (reviewMistakesBtn) {
    reviewMistakesBtn.addEventListener("click", openQuizModal);
  }
  if (statMistakesCard) {
    statMistakesCard.addEventListener("click", openQuizModal);
  }
  if (quizModalClose) {
    quizModalClose.addEventListener("click", closeQuizModal);
  }

  quizSessionModal.addEventListener("click", (e) => {
    if (e.target === quizSessionModal) {
      closeQuizModal();
    }
  });

  // Obnovení stavu po reloadu stránky
  const restoredActiveQ = StorageUtil.load("pathophys_active_q", null);
  if (restoredActiveQ) {
    openModal(restoredActiveQ);
  }
  
  const quizModalOpen = StorageUtil.load("pathophys_quiz_modal_open", false);
  if (quizModalOpen) {
    openQuizModal();
    if (state.savedSessions && state.savedSessions.isActive) {
      renderActiveQuizQuestion();
    }
  }

  // --- FEEDBACK & TIPS DIALOG LOGIC ---
  const feedbackFab = document.getElementById("feedback-fab");
  const feedbackDialog = document.getElementById("feedback-dialog");
  const feedbackCloseBtn = document.getElementById("feedback-close-btn");
  const feedbackForm = document.getElementById("feedback-form");
  const feedbackTypeSelect = document.getElementById("feedback-type");
  const feedbackNameInput = document.getElementById("feedback-name");
  const feedbackMessageInput = document.getElementById("feedback-message");
  const feedbackCharCount = document.getElementById("feedback-char-count");

  const statusSending = document.getElementById("feedback-status-sending");
  const statusSuccess = document.getElementById("feedback-status-success");
  const statusError = document.getElementById("feedback-status-error");
  const errorMsg = document.getElementById("feedback-error-msg");
  const errorBackBtn = document.getElementById("feedback-error-back-btn");

  const escapeHTML = (str) => {
    if (!str) return "";
    return str.toString()
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#039;")
      .trim();
  };

  if (feedbackFab && feedbackDialog) {
    feedbackFab.addEventListener("click", () => {
      feedbackForm.style.display = "flex";
      statusSending.style.display = "none";
      statusSuccess.style.display = "none";
      statusError.style.display = "none";
      
      feedbackForm.reset();
      if (feedbackCharCount && feedbackMessageInput) {
        feedbackCharCount.textContent = "0";
      }
      feedbackDialog.showModal();
    });
  }

  if (feedbackCloseBtn && feedbackDialog) {
    feedbackCloseBtn.addEventListener("click", () => {
      feedbackDialog.close();
    });
  }

  if (feedbackDialog) {
    feedbackDialog.addEventListener("click", (e) => {
      const rect = feedbackDialog.getBoundingClientRect();
      const isInDialog = (rect.top <= e.clientY && e.clientY <= rect.top + rect.height &&
        rect.left <= e.clientX && e.clientX <= rect.left + rect.width);
      if (!isInDialog) {
        feedbackDialog.close();
      }
    });
  }

  if (feedbackMessageInput && feedbackCharCount) {
    feedbackMessageInput.addEventListener("input", () => {
      feedbackCharCount.textContent = feedbackMessageInput.value.length;
    });
  }

  if (errorBackBtn && feedbackForm && statusError) {
    errorBackBtn.addEventListener("click", () => {
      statusError.style.display = "none";
      feedbackForm.style.display = "flex";
    });
  }

  if (feedbackForm) {
    feedbackForm.addEventListener("submit", async (e) => {
      e.preventDefault();

      const lastSent = localStorage.getItem("feedback_last_sent_patfyz");
      const now = Date.now();
      if (lastSent && (now - parseInt(lastSent) < 60 * 1000)) {
        const remaining = Math.ceil((60 * 1000 - (now - parseInt(lastSent))) / 1000);
        alert(`Prosím počkejte ještě ${remaining} sekund před dalším odesláním.`);
        return;
      }

      const feedbackType = escapeHTML(feedbackTypeSelect.value);
      const feedbackName = escapeHTML(feedbackNameInput.value) || "Anonymní";
      const feedbackMessage = escapeHTML(feedbackMessageInput.value);

      if (!feedbackMessage) {
        alert("Zpráva nesmí být prázdná.");
        return;
      }

      feedbackForm.style.display = "none";
      statusSending.style.display = "flex";

      try {
        const response = await fetch("https://verysadanyway.vercel.app/api/feedback", {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            type: feedbackType,
            subject: "patfyz",
            name: feedbackName,
            message: feedbackMessage
          })
        });

        if (!response.ok) {
          throw new Error("Chyba při odesílání na server.");
        }

        const data = await response.json();
        if (data.status === "error") {
          throw new Error(data.message || "Chyba při zpracování požadavku.");
        }

        statusSending.style.display = "none";
        statusSuccess.style.display = "flex";
        
        localStorage.setItem("feedback_last_sent_patfyz", Date.now().toString());

        setTimeout(() => {
          feedbackDialog.close();
        }, 2000);

      } catch (err) {
        statusSending.style.display = "none";
        statusError.style.display = "flex";
        if (errorMsg) {
          errorMsg.textContent = `Chyba při odesílání: ${err.message || "Zkuste to znovu."}`;
        }
      }
    });
  }

  // --- LOGIKA POUTÁNÍ NAVIGACE A RESOURCÍ ---
  const backHubBtn = document.getElementById("back-hub-btn");
  if (backHubBtn) {
    backHubBtn.addEventListener("click", () => {
      if (window.location.protocol === 'file:') {
        window.location.href = '../index.html';
      } else {
        window.location.href = 'https://verysadanyway.vercel.app/';
      }
    });
  }

  const resourcesBtn = document.getElementById("resources-btn");
  const resourcesModal = document.getElementById("resources-modal");
  const resourcesModalClose = document.getElementById("resources-modal-close");
  if (resourcesBtn && resourcesModal && resourcesModalClose) {
    resourcesBtn.addEventListener("click", () => {
      resourcesModal.showModal();
    });
    resourcesModalClose.addEventListener("click", () => {
      resourcesModal.close();
    });
  }

  // --- LOGIKA CELKOVÉHO TESTOVACÍHO GENERÁTORU ---
  const getAllQuizQuestions = () => {
    let pool = [];
    if (state && state.questions) {
      state.questions.forEach(topic => {
        if (topic.quiz && Array.isArray(topic.quiz)) {
          topic.quiz.forEach(q => {
            pool.push({
              ...q,
              topicTitle: topic.title,
              category: topic.category
            });
          });
        }
      });
    }
    return pool;
  };

  let genQuizQuestions = [];
  let genCurrentIndex = 0;
  let genCorrectCount = 0;
  let genSelectedSize = 10;
  let genIsAnswered = false;

  const genSizeBtns = document.querySelectorAll(".gen-size-btn");
  genSizeBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      genSizeBtns.forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      genSelectedSize = parseInt(btn.getAttribute("data-size"));
    });
  });

  const genStartBtn = document.getElementById("gen-start-btn");
  const genQuizSetup = document.getElementById("gen-quiz-setup");
  const genQuizActive = document.getElementById("gen-quiz-active");
  const genQuizResults = document.getElementById("gen-quiz-results");

  if (genStartBtn) {
    genStartBtn.addEventListener("click", () => {
      const allPool = getAllQuizQuestions();
      if (allPool.length === 0) {
        alert("Nepodařilo se načíst databázi otázek.");
        return;
      }
      const shuffled = [...allPool].sort(() => Math.random() - 0.5);
      genQuizQuestions = shuffled.slice(0, Math.min(genSelectedSize, shuffled.length));
      genCurrentIndex = 0;
      genCorrectCount = 0;
      
      genQuizSetup.style.display = "none";
      genQuizActive.style.display = "flex";
      genQuizResults.style.display = "none";
      
      loadGenQuestion();
    });
  }

  const loadGenQuestion = () => {
    genIsAnswered = false;
    const item = genQuizQuestions[genCurrentIndex];
    
    document.getElementById("gen-quiz-progress").textContent = `Otázka ${genCurrentIndex + 1} z ${genQuizQuestions.length}`;
    const pctScore = genCurrentIndex > 0 ? Math.round((genCorrectCount / genCurrentIndex) * 100) : 0;
    document.getElementById("gen-quiz-score").textContent = `Úspěšnost: ${pctScore}%`;
    
    document.getElementById("gen-question-text").textContent = `${genCurrentIndex + 1}. [${item.category}] ${item.question}`;
    
    const container = document.getElementById("gen-options-container");
    container.innerHTML = "";
    
    const explanation = document.getElementById("gen-explanation");
    explanation.style.display = "none";
    
    const nextBtn = document.getElementById("gen-next-btn");
    nextBtn.style.display = "none";

    item.options.forEach((opt, idx) => {
      const btn = document.createElement("button");
      btn.className = "quiz-option";
      btn.style.width = "100%";
      btn.style.textAlign = "left";
      btn.style.padding = "10px 14px";
      btn.style.background = "rgba(255,255,255,0.03)";
      btn.style.border = "1px solid var(--border-color)";
      btn.style.color = "var(--text-primary)";
      btn.style.borderRadius = "6px";
      btn.style.cursor = "pointer";
      btn.style.display = "flex";
      btn.style.gap = "10px";
      btn.style.transition = "var(--transition-fast)";
      
      btn.innerHTML = `<span style="font-weight: bold; color: var(--color-primary);">${String.fromCharCode(65 + idx)}</span> <span>${opt}</span>`;
      
      btn.addEventListener("click", () => {
        if (genIsAnswered) return;
        genIsAnswered = true;
        
        const allBtns = container.querySelectorAll(".quiz-option");
        allBtns.forEach(b => b.style.pointerEvents = "none");
        
        const isCorrect = idx === item.correct;
        if (isCorrect) {
          btn.style.borderColor = "var(--color-success)";
          btn.style.background = "rgba(16, 185, 129, 0.1)";
          genCorrectCount++;
        } else {
          btn.style.borderColor = "var(--color-danger)";
          btn.style.background = "rgba(239, 68, 68, 0.1)";
          allBtns[item.correct].style.borderColor = "var(--color-success)";
          allBtns[item.correct].style.background = "rgba(16, 185, 129, 0.1)";
        }
        
        const defaultExp = isCorrect ? "Správná odpověď!" : "Tato možnost není správná.";
        const expText = item.explanations ? item.explanations[idx] : defaultExp;
        explanation.textContent = expText;
        explanation.style.background = isCorrect ? "rgba(16, 185, 129, 0.1)" : "rgba(239, 68, 68, 0.1)";
        explanation.style.borderColor = isCorrect ? "var(--color-success)" : "var(--color-danger)";
        explanation.style.borderStyle = "solid";
        explanation.style.borderWidth = "1px";
        explanation.style.display = "block";
        
        nextBtn.style.display = "block";
        nextBtn.textContent = genCurrentIndex + 1 === genQuizQuestions.length ? "Vyhodnotit test" : "Další otázka";
      });
      
      container.appendChild(btn);
    });
  };

  const nextBtn = document.getElementById("gen-next-btn");
  if (nextBtn) {
    nextBtn.addEventListener("click", () => {
      genCurrentIndex++;
      if (genCurrentIndex < genQuizQuestions.length) {
        loadGenQuestion();
      } else {
        showGenResults();
      }
    });
  }

  const showGenResults = () => {
    genQuizActive.style.display = "none";
    genQuizResults.style.display = "flex";
    
    const finalPct = Math.round((genCorrectCount / genQuizQuestions.length) * 100);
    document.getElementById("gen-results-score-text").textContent = `Úspěšnost: ${finalPct}% (${genCorrectCount} z ${genQuizQuestions.length} správně)`;
  };

  const genRestartBtn = document.getElementById("gen-restart-btn");
  if (genRestartBtn) {
    genRestartBtn.addEventListener("click", () => {
      genQuizSetup.style.display = "flex";
      genQuizActive.style.display = "none";
      genQuizResults.style.display = "none";
    });
  }

  // --- INICIALIZACE STRÁNKY ---
  renderCards();
  updateDashboard();
});
