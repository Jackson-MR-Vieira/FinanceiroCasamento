(() => {
  "use strict";

  /* ==========================================================
     DADOS ORIGINAIS DA PLANILHA
     ========================================================== */

  const MESES_LABELS = ["Dez", "Jan", "Fev", "Mar", "Abr", "Mai", "Jun", "Jul", "Ago", "Set", "Out"];

  // Planilha de baixo: "planejamento de pagamento" — previsão completa,
  // mês a mês, tal como estava na planilha original. Somente leitura.
  const PREVISAO = [
    { nome: "ALEXANDRE",       valor: 600,    meses: [0, 0, 0, 0, 0, 0, 0, 0, 600, 0, 0] },
    { nome: "APETITO",         valor: 6000,   meses: [0, 0, 0, 0, 1000, 1000, 1000, 1000, 1000, 1000, 0] },
    { nome: "ANA CERIMONIAL",  valor: 5260,   meses: [1000, 0, 3000, 0, 500, 380, 380, 0, 0, 0, 0] },
    { nome: "FOTÓGRAFO",       valor: 4770,   meses: [1000, 0, 3000, 0, 500, 270, 0, 0, 0, 0, 0] },
    { nome: "DECORAÇÃO",       valor: 4900,   meses: [0, 0, 0, 900, 300, 300, 300, 1000, 1000, 1100, 0] },
    { nome: "CONVITE",         valor: 665.25, meses: [0, 665.25, 0, 0, 0, 0, 0, 0, 0, 0, 0] },
    { nome: "IGREJA",          valor: 620,    meses: [0, 0, 0, 0, 0, 0, 0, 0, 0, 620, 0] },
    { nome: "VESTIDO",         valor: 5990,   meses: [0, 0, 2061.25, 561.25, 561.25, 561.25, 561.25, 561.25, 561.25, 561.25, 0] },
    { nome: "MAQUIAGEM",       valor: 370,    meses: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 370] },
    { nome: "CABELO",          valor: 450,    meses: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 450] },
    { nome: "TERNO",           valor: 1341,   meses: [0, 0, 0, 0, 341, 200, 200, 200, 200, 200, 0] },
    { nome: "DOCES E BOLO",    valor: 1540,   meses: [0, 0, 0, 0, 0, 0, 0, 400, 400, 400, 340] },
    { nome: "BEBIDA",          valor: 350,    meses: [0, 0, 0, 0, 0, 0, 0, 0, 100, 50, 200] },
    { nome: "LEMBRANÇA",       valor: 568,    meses: [0, 0, 0, 0, 0, 0, 240, 328, 0, 0, 0] },
    { nome: "VÍDEO",           valor: 1800,   meses: [0, 600, 400, 200, 200, 200, 200, 0, 0, 0, 0] },
    { nome: "VIOLINISTA",      valor: 600,    meses: [0, 0, 0, 0, 0, 0, 300, 300, 0, 0, 0] },
    { nome: "VESTIDO DAMA",    valor: 300,    meses: [0, 0, 0, 0, 0, 0, 0, 0, 0, 300, 0] },
  ];
  const PREVISAO_NOTA = "TAÇAS — valor a definir";

  // Planilha de cima: "situação atual" — o que de fato já foi pago a cada
  // fornecedor, mês a mês, tal como registrado na planilha original.
  const SEED_ATUAL = [
    { nome: "ALEXANDRE",      valor: 600,    meses: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0] },
    { nome: "APETITO",        valor: 6000,   meses: [0, 0, 0, 0, 1000, 1000, 1000, 1000, 0, 0, 0] },
    { nome: "ANA CERIMONIAL", valor: 5260,   meses: [1000, 0, 3000, 0, 500, 380, 380, 0, 0, 0, 0] },
    { nome: "FOTÓGRAFO",      valor: 4770,   meses: [1000, 0, 3000, 0, 500, 270, 0, 0, 0, 0, 0] },
    { nome: "DECORAÇÃO",      valor: 4900,   meses: [0, 0, 0, 900, 300, 300, 300, 600, 400, 1000, 0] },
    { nome: "CONVITE",        valor: 665.25, meses: [0, 665.25, 0, 0, 0, 0, 0, 0, 0, 0, 0] },
    { nome: "IGREJA",         valor: 620,    meses: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0] },
    { nome: "VESTIDO",        valor: 5990,   meses: [0, 0, 2061.25, 561.25, 561.25, 561.25, 561.25, 561.25, 561.25, 0, 0] },
    { nome: "MAQUIAGEM",      valor: 370,    meses: [0, 0, 0, 0, 0, 0, 0, 0, 50, 0, 0] },
    { nome: "CABELO",         valor: 450,    meses: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0] },
    { nome: "TERNO",          valor: 1341,   meses: [0, 0, 0, 0, 341, 200, 200, 200, 200, 200, 0] },
    { nome: "DOCES E BOLO",   valor: 1540,   meses: [0, 0, 0, 0, 0, 0, 0, 400, 400, 0, 0] },
    { nome: "BEBIDA",         valor: 350,    meses: [0, 0, 0, 0, 0, 0, 0, 0, 100, 0, 0] },
    { nome: "LEMBRANÇA",      valor: 568,    meses: [0, 0, 0, 0, 0, 0, 240, 328, 0, 0, 0] },
    { nome: "VÍDEO",          valor: 1800,   meses: [0, 600, 400, 200, 200, 200, 200, 0, 0, 0, 0] },
    { nome: "VIOLINISTA",     valor: 600,    meses: [0, 0, 0, 0, 0, 0, 300, 300, 0, 0, 0] },
    { nome: "VESTIDO DAMA",   valor: 300,    meses: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0] },
  ];

  const WEDDING_DATE = new Date(2026, 9, 10); // 10 de outubro de 2026
  const STORAGE_KEY = "casamento_situacao_atual_v2";

  // mapeia Date.getMonth() (0=jan ... 11=dez) para o índice em MESES_LABELS
  // (que começa em dezembro, seguindo a planilha original)
  const MONTH_INDEX_MAP = { 11: 0, 0: 1, 1: 2, 2: 3, 3: 4, 4: 5, 5: 6, 6: 7, 7: 8, 8: 9, 9: 10 };

  function getCurrentMonthIndex() {
    const m = new Date().getMonth();
    return MONTH_INDEX_MAP.hasOwnProperty(m) ? MONTH_INDEX_MAP[m] : -1;
  }

  /* ==========================================================
     UTILITÁRIOS
     ========================================================== */

  const fmtBRL = (n) =>
    (n || 0).toLocaleString("pt-BR", { style: "currency", currency: "BRL" });

  const uid = () => Math.random().toString(36).slice(2, 10);

  const sumMeses = (meses) => (meses || []).reduce((s, v) => s + (Number(v) || 0), 0);

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed) && parsed.length) {
          // migra registros antigos que só tinham um único campo "pago"
          return parsed.map((item) => {
            if (!Array.isArray(item.meses)) {
              const meses = new Array(11).fill(0);
              const idx = getCurrentMonthIndex();
              meses[idx >= 0 ? idx : 10] = Number(item.pago) || 0;
              return { ...item, meses };
            }
            return item;
          });
        }
      }
    } catch (e) { /* ignora e usa seed */ }
    return SEED_ATUAL.map((f) => ({ id: uid(), nome: f.nome, valor: f.valor, meses: f.meses.slice() }));
  }

  function saveState() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }

  let state = loadState();
  const expanded = new Set(); // ids com o detalhe mensal aberto

  /* ==========================================================
     TOAST
     ========================================================== */
  const toastEl = document.getElementById("toast");
  let toastTimer = null;
  function showToast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add("is-visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove("is-visible"), 1800);
  }

  /* ==========================================================
     HERO — contagem regressiva
     ========================================================== */
  function renderHero() {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const wed = new Date(WEDDING_DATE);
    wed.setHours(0, 0, 0, 0);
    const diffDays = Math.ceil((wed - today) / 86400000);

    const daysEl = document.getElementById("daysNumber");
    const labelEl = document.querySelector(".countdown__label");
    if (diffDays > 0) {
      daysEl.textContent = diffDays;
      labelEl.textContent = diffDays === 1 ? "dia para o grande dia" : "dias para o grande dia";
    } else if (diffDays === 0) {
      daysEl.textContent = "🎉";
      labelEl.textContent = "é hoje!";
    } else {
      daysEl.textContent = "💍";
      labelEl.textContent = "casados!";
    }

    document.getElementById("weddingDateLabel").textContent =
      WEDDING_DATE.toLocaleDateString("pt-BR", { day: "numeric", month: "long", year: "numeric" });

    const PLANNING_DAYS = 180;
    const pct = Math.max(0, Math.min(1, 1 - diffDays / PLANNING_DAYS));
    const circumference = 565.5;
    requestAnimationFrame(() => {
      document.getElementById("ringProgress").style.strokeDashoffset =
        String(circumference * (1 - pct));
    });
  }

  /* ==========================================================
     RESUMO
     ========================================================== */
  function renderSummary() {
    const total = state.reduce((s, f) => s + (Number(f.valor) || 0), 0);
    const pagoSum = state.reduce((s, f) => s + sumMeses(f.meses), 0);
    const falta = Math.max(total - pagoSum, 0);
    const pct = total > 0 ? Math.min(100, Math.round((pagoSum / total) * 100)) : 0;

    document.getElementById("statTotal").textContent = fmtBRL(total);
    document.getElementById("statPaid").textContent = fmtBRL(pagoSum);
    document.getElementById("statDue").textContent = fmtBRL(falta);
    document.getElementById("progressPercent").textContent = pct + "%";
    document.getElementById("progressBar").setAttribute("aria-valuenow", String(pct));
    requestAnimationFrame(() => {
      document.getElementById("progressFill").style.width = pct + "%";
    });
  }

  /* ==========================================================
     SITUAÇÃO ATUAL (editável)
     ========================================================== */
  const ledgerBody = document.getElementById("ledgerBody");
  const emptyHint = document.getElementById("emptyHint");

  function statusFor(valor, pago) {
    if (pago <= 0) return { cls: "status--pending", label: "Pendente" };
    if (pago >= valor && valor > 0) return { cls: "status--paid", label: "Pago" };
    return { cls: "status--partial", label: "Parcial" };
  }

  function escapeAttr(str) {
    return String(str).replace(/"/g, "&quot;");
  }

  function monthDetailHTML(item) {
    const currentIdx = getCurrentMonthIndex();
    const cells = MESES_LABELS.map((label, i) => {
      const isPast = currentIdx >= 0 && i < currentIdx;
      const isCurrent = i === currentIdx;
      const val = Number(item.meses[i]) || 0;
      const flagClass = isCurrent ? "is-current" : isPast && val <= 0 ? "is-overdue" : "";
      return `
        <div class="month-field ${flagClass}">
          <span class="month-field__label">${label}${isCurrent ? " · agora" : ""}</span>
          <div class="month-field__input">
            <span class="field__prefix">R$</span>
            <input type="number" inputmode="decimal" step="0.01" min="0"
              value="${val}" data-month="${i}" aria-label="Pago em ${label}">
          </div>
        </div>`;
    }).join("");

    return `
      <div class="row-detail" data-id="${item.id}">
        <p class="row-detail__title">Pagamentos por mês</p>
        <div class="month-grid">${cells}</div>
      </div>`;
  }

  function renderLedger() {
    ledgerBody.innerHTML = "";
    emptyHint.hidden = state.length > 0;

    state.forEach((f) => {
      const valor = Number(f.valor) || 0;
      const pago = sumMeses(f.meses);
      const restante = Math.max(valor - pago, 0);
      const st = statusFor(valor, pago);
      const isOpen = expanded.has(f.id);

      const wrap = document.createElement("div");
      wrap.className = "row-wrap";
      wrap.dataset.id = f.id;

      wrap.innerHTML = `
        <div class="row">
          <input class="row__name" type="text" value="${escapeAttr(f.nome)}" aria-label="Nome do fornecedor" data-field="nome">

          <div class="field field--total">
            <span class="field-label">Valor total</span>
            <span class="field__prefix">R$</span>
            <input type="number" inputmode="decimal" step="0.01" min="0" value="${valor}" data-field="valor" aria-label="Valor total">
          </div>

          <button class="pago-btn ${isOpen ? "is-open" : ""}" type="button" data-action="toggle" aria-expanded="${isOpen}">
            <span class="field-label">Pago</span>
            <span class="pago-btn__value">${fmtBRL(pago)}</span>
            <svg class="pago-btn__chevron" width="10" height="6" viewBox="0 0 10 6" aria-hidden="true">
              <path d="M1 1l4 4 4-4" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
          </button>

          <div class="row__meta">
            <div class="row__remaining ${restante === 0 ? "is-zero" : ""}">${fmtBRL(restante)}</div>
            <div class="status ${st.cls}">${st.label}</div>
          </div>

          <button class="row__remove" type="button" data-action="remove" aria-label="Remover ${escapeAttr(f.nome)}">×</button>
        </div>
        ${isOpen ? monthDetailHTML(f) : ""}
      `;

      ledgerBody.appendChild(wrap);
    });
  }

  function refreshRowSummary(wrap, item) {
    const valor = Number(item.valor) || 0;
    const pago = sumMeses(item.meses);
    const restante = Math.max(valor - pago, 0);
    const st = statusFor(valor, pago);

    const pagoValueEl = wrap.querySelector(".pago-btn__value");
    if (pagoValueEl) pagoValueEl.textContent = fmtBRL(pago);

    const remainingEl = wrap.querySelector(".row__remaining");
    remainingEl.textContent = fmtBRL(restante);
    remainingEl.classList.toggle("is-zero", restante === 0);

    const statusEl = wrap.querySelector(".status");
    statusEl.className = "status " + st.cls;
    statusEl.textContent = st.label;
  }

  ledgerBody.addEventListener("input", (e) => {
    const wrap = e.target.closest(".row-wrap");
    if (!wrap) return;
    const id = wrap.dataset.id;
    const item = state.find((f) => f.id === id);
    if (!item) return;

    if (e.target.dataset.field === "nome") {
      item.nome = e.target.value;
    } else if (e.target.dataset.field === "valor") {
      item.valor = e.target.value === "" ? 0 : parseFloat(e.target.value);
    } else if (e.target.dataset.month !== undefined) {
      const idx = Number(e.target.dataset.month);
      item.meses[idx] = e.target.value === "" ? 0 : parseFloat(e.target.value);
      const cell = e.target.closest(".month-field");
      if (cell) cell.classList.remove("is-overdue"); // valor lançado, não está mais "atrasado sem registro"
    }

    refreshRowSummary(wrap, item);
    saveState();
    renderSummary();
  });

  ledgerBody.addEventListener("click", (e) => {
    const removeBtn = e.target.closest('[data-action="remove"]');
    const toggleBtn = e.target.closest('[data-action="toggle"]');

    if (removeBtn) {
      const wrap = removeBtn.closest(".row-wrap");
      const id = wrap.dataset.id;
      const item = state.find((f) => f.id === id);
      state = state.filter((f) => f.id !== id);
      expanded.delete(id);
      saveState();
      renderLedger();
      renderSummary();
      showToast(`"${item ? item.nome : "Fornecedor"}" removido`);
      return;
    }

    if (toggleBtn) {
      const wrap = toggleBtn.closest(".row-wrap");
      const id = wrap.dataset.id;
      if (expanded.has(id)) expanded.delete(id);
      else expanded.add(id);
      renderLedger();
    }
  });

  document.getElementById("addRowBtn").addEventListener("click", () => {
    const novo = { id: uid(), nome: "Novo fornecedor", valor: 0, meses: new Array(11).fill(0) };
    state.push(novo);
    expanded.add(novo.id);
    saveState();
    renderLedger();
    renderSummary();
    const nameInput = ledgerBody.querySelector(`.row-wrap[data-id="${novo.id}"] .row__name`);
    if (nameInput) { nameInput.focus(); nameInput.select(); }
    showToast("Fornecedor adicionado");
  });

  document.getElementById("resetBtn").addEventListener("click", () => {
    if (!confirm("Isso vai substituir os dados atuais pelos valores originais da planilha. Continuar?")) return;
    state = SEED_ATUAL.map((f) => ({ id: uid(), nome: f.nome, valor: f.valor, meses: f.meses.slice() }));
    expanded.clear();
    saveState();
    renderLedger();
    renderSummary();
    showToast("Dados originais restaurados");
  });

  /* ==========================================================
     PREVISÃO (matriz completa, somente leitura)
     ========================================================== */
  function renderMatrix() {
    const body = document.getElementById("matrixBody");
    body.innerHTML = "";

    const totals = new Array(13).fill(0); // valor + 11 meses + restante

    PREVISAO.forEach((f) => {
      const tr = document.createElement("tr");
      const restanteCalc = Math.max(f.valor - sumMeses(f.meses), 0);
      const cells = [f.valor, ...f.meses, restanteCalc];
      cells.forEach((v, i) => (totals[i] += v));

      tr.innerHTML =
        `<td class="matrix__sticky">${escapeAttr(f.nome)}</td>` +
        cells.map((v) => `<td>${fmtBRL(v)}</td>`).join("");
      body.appendChild(tr);
    });

    const noteTr = document.createElement("tr");
    noteTr.className = "is-note";
    noteTr.innerHTML =
      `<td class="matrix__sticky">${escapeAttr(PREVISAO_NOTA)}</td>` +
      new Array(13).fill("<td>—</td>").join("");
    body.appendChild(noteTr);

    const totalTr = document.createElement("tr");
    totalTr.className = "is-total";
    totalTr.innerHTML =
      `<td class="matrix__sticky">Total</td>` +
      totals.map((v) => `<td>${fmtBRL(v)}</td>`).join("");
    body.appendChild(totalTr);
  }

  /* ==========================================================
     TABS
     ========================================================== */
  document.querySelectorAll(".tabs__btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".tabs__btn").forEach((b) => b.classList.remove("is-active"));
      document.querySelectorAll(".panel").forEach((p) => p.classList.remove("is-active"));
      btn.classList.add("is-active");
      document.getElementById("panel-" + btn.dataset.tab).classList.add("is-active");
    });
  });

  /* ==========================================================
     INIT
     ========================================================== */
  renderHero();
  renderSummary();
  renderLedger();
  renderMatrix();
})();
