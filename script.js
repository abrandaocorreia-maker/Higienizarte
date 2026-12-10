// Configurações principais da Higienizarte
const WHATSAPP_NUMBER = "5521975833386"; //[span_1](start_span)[span_1](end_span)[span_2](start_span)[span_2](end_span)
const WHATSAPP_MESSAGE = "Olá! Conheci a Higienizarte pelo site e gostaria de solicitar um orçamento."; //[span_3](start_span)[span_3](end_span)
const WHATSAPP_STORE_MESSAGE = "Olá! Gostaria de conhecer os produtos da Loja Higienizarte.";

// Cole aqui a URL do seu Web App do Google Apps Script quando publicar (deixe "" enquanto usar os artigos iniciais)
const APPS_SCRIPT_URL = "https://script.google.com/macros/s/AKfycbz82BZYRulwQsAq83KRfRD0nzmflC-kf4Akh42-LWt1Zu3tIZ622nAOUs6kBWeoTVkFqw/exec";

function buildWhatsappUrl(message) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

document.querySelectorAll("[data-whatsapp]").forEach((link) => {
  link.href = buildWhatsappUrl(WHATSAPP_MESSAGE);
  link.target = "_blank";
  link.rel = "noopener noreferrer";
});

document.querySelectorAll("[data-whatsapp-store]").forEach((link) => {
  link.href = buildWhatsappUrl(WHATSAPP_STORE_MESSAGE);
  link.target = "_blank";
  link.rel = "noopener noreferrer";
});

// Menu mobile
const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");
if (menuToggle && mainNav) {
  menuToggle.addEventListener("click", () => {
    const isOpen = mainNav.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.setAttribute("aria-label", isOpen ? "Fechar menu" : "Abrir menu");
  });
}

const yearEl = document.getElementById("year");
if (yearEl) yearEl.textContent = new Date().getFullYear();

// Artigos iniciais (o artigo sobre conservação de sofás fica em destaque na Home)
const DEFAULT_ARTICLES = [
  {
    id: "conservar-sofa",
    title: "Como conservar seu sofá por mais tempo",
    category: "Estofados",
    date: "10/12/2026",
    featured: "sim",
    image: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=900&q=85", //[span_4](start_span)[span_4](end_span)
    summary: "Cuidados simples no dia a dia evitam manchas profundas, ácaros e desgaste precoce do tecido do seu sofá.",
    body: [
      "O sofá é um dos móveis mais utilizados da casa e acumula poeira, suor, farelos e ácaros mesmo quando parece limpo por fora. Com alguns hábitos simples, você prolonga a vida útil do tecido e mantém o ambiente mais saudável.",
      "1. Aspire semanalmente: use o bocal de escova macia do aspirador de pó para remover poeira e resíduos antes que penetrem nas fibras.",
      "2. Evite produtos caseiros agressivos: misturas com álcool, água sanitária ou excesso de água podem manchar o tecido e causar mofo na espuma interna.",
      "3. Limpe líquidos imediatamente: se cair café, suco ou água, absorva com papel toalha ou pano branco seco pressionando suavemente, sem esfregar.",
      "4. Faça higienização profissional periódica: a extração profunda remove ácaros, bactérias e odores invisíveis, devolvendo o aspecto renovado ao estofado."
    ].join("\n\n")
  },
  {
    id: "odores-carro",
    title: "Como evitar odores desagradáveis no carro",
    category: "Automotiva",
    date: "04/12/2026",
    featured: "sim",
    image: "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=900&q=85", //[span_5](start_span)[span_5](end_span)
    summary: "Dicas práticas para manter bancos, carpetes e ar-condicionado livres de umidade e mau cheiro.",
    body: [
      "O cheiro desagradável dentro do veículo geralmente vem de umidade nos tapetes, resíduos orgânicos nos bancos ou falta de higienização interna.",
      "Evite deixar panos úmidos ou lixo acumulado no carro, faça a aspiração regular dos carpetes e realize a higienização profunda dos bancos para eliminar fungos e bactérias na raiz."
    ].join("\n\n")
  },
  {
    id: "podas-leves",
    title: "Quando e como fazer podas leves no jardim",
    category: "Jardinagem",
    date: "28/11/2026",
    featured: "sim",
    image: "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?auto=format&fit=crop&w=900&q=85", //[span_6](start_span)[span_6](end_span)
    summary: "Entenda o momento certo para podar arbustos e manter suas plantas saudáveis e bem formadas.",
    body: [
      "A poda de manutenção remove galhos secos, melhora a entrada de luz e estimula o crescimento saudável das plantas.",
      "Utilize sempre ferramentas limpas e bem afiadas para não machucar os ramos e respeite o formato natural de cada espécie."
    ].join("\n\n")
  }
];

let articles = [...DEFAULT_ARTICLES];

// Carrega artigos da planilha via Google Apps Script (se configurado)
async function loadArticles() {
  if (!APPS_SCRIPT_URL) {
    renderTips();
    return;
  }
  try {
    const response = await fetch(`${APPS_SCRIPT_URL}?action=list`);
    const data = await response.json();
    if (Array.isArray(data.articles) && data.articles.length > 0) {
      articles = data.articles;
    }
  } catch (err) {
    console.warn("Usando artigos locais:", err);
  }
  renderTips();
}

// Renderiza apenas os resumos leves na página inicial
function renderTips() {
  const tipsGrid = document.getElementById("tipsGrid");
  if (!tipsGrid) return;

  const homeArticles = articles.filter((a) => a.featured !== "nao").slice(0, 3);
  tipsGrid.innerHTML = homeArticles
    .map((article, index) => {
      const isHighlight = article.id === "conservar-sofa" || index === 0;
      return `
        <article class="tip-card ${isHighlight ? "is-featured" : ""}">
          <div class="tip-card-img">
            ${isHighlight ? '<span class="tip-badge">Destaque</span>' : ""}
            <img src="${escapeHtml(article.image)}" alt="${escapeHtml(article.title)}">
          </div>
          <div class="tip-card-body">
            <h3>${escapeHtml(article.title)}</h3>
            <p>${escapeHtml(article.summary)}</p>
            <div class="tip-card-footer">
              <span class="tip-date">📅 ${escapeHtml(article.date || "")}</span>
              <button type="button" class="tip-read-btn" data-read-id="${escapeHtml(article.id)}">Ler artigo →</button>
            </div>
          </div>
        </article>
      `;
    })
    .join("");

  document.querySelectorAll("[data-read-id]").forEach((btn) => {
    btn.addEventListener("click", () => openArticleModal(btn.dataset.readId));
  });

  renderEditorList();
}

// Abre modal com o artigo completo
function openArticleModal(id) {
  const article = articles.find((item) => String(item.id) === String(id));
  if (!article) return;

  const modal = document.getElementById("articleModal");
  document.getElementById("modalArticleImage").src = article.image;
  document.getElementById("modalArticleImage").alt = article.title;
  document.getElementById("modalArticleMeta").textContent = `${article.category || "Dicas"} • ${article.date || ""}`;
  document.getElementById("modalArticleTitle").textContent = article.title;

  const paragraphs = String(article.body || "")
    .split(/\n+/)
    .filter((p) => p.trim() !== "")
    .map((p) => `<p>${escapeHtml(p)}</p>`)
    .join("");

  document.getElementById("modalArticleContent").innerHTML = paragraphs;
  modal.hidden = false;
}

// Modais auxiliares
function setupModal(openBtnId, modalId, closeBtnId, onOpen) {
  const openBtn = document.getElementById(openBtnId);
  const modal = document.getElementById(modalId);
  const closeBtn = document.getElementById(closeBtnId);
  if (!modal) return;

  if (openBtn) {
    openBtn.addEventListener("click", () => {
      if (onOpen) onOpen();
      modal.hidden = false;
    });
  }
  if (closeBtn) {
    closeBtn.addEventListener("click", () => {
      modal.hidden = true;
    });
  }
  modal.addEventListener("click", (e) => {
    if (e.target === modal) modal.hidden = true;
  });
}

setupModal(null, "articleModal", "closeArticleModal");
setupModal("openAreasBtn", "areasModal", "closeAreasModal");
setupModal("openAllTipsBtn", "allTipsModal", "closeAllTipsModal", () => {
  const list = document.getElementById("allTipsList");
  if (!list) return;
  list.innerHTML = articles
    .map(
      (article) => `
      <article class="tip-card">
        <div class="tip-card-img">
          <img src="${escapeHtml(article.image)}" alt="${escapeHtml(article.title)}">
        </div>
        <div class="tip-card-body">
          <h3>${escapeHtml(article.title)}</h3>
          <p>${escapeHtml(article.summary)}</p>
          <div class="tip-card-footer">
            <span class="tip-date">📅 ${escapeHtml(article.date || "")}</span>
            <button type="button" class="tip-read-btn" data-modal-read="${escapeHtml(article.id)}">Ler artigo →</button>
          </div>
        </div>
      </article>
    `
    )
    .join("");

  list.querySelectorAll("[data-modal-read]").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.getElementById("allTipsModal").hidden = true;
      openArticleModal(btn.dataset.modalRead);
    });
  });
});

// ==========================================================
// EDITOR OCULTO (INVISÍVEL PARA VISITANTES; ATIVA COM ?editor=1)
// ==========================================================
const params = new URLSearchParams(window.location.search);
const editorPanel = document.getElementById("editorPanel");

if (params.get("editor") === "1" && editorPanel) {
  editorPanel.hidden = false;
  editorPanel.scrollIntoView({ behavior: "smooth" });
}

const closeEditorBtn = document.getElementById("closeEditorBtn");
if (closeEditorBtn) {
  closeEditorBtn.addEventListener("click", () => {
    window.location.href = window.location.pathname;
  });
}

const editorForm = document.getElementById("editorForm");
const resetEditorBtn = document.getElementById("resetEditorBtn");

if (resetEditorBtn) {
  resetEditorBtn.addEventListener("click", () => {
    editorForm.reset();
    document.getElementById("articleId").value = "";
    document.getElementById("editorStatus").textContent = "";
  });
}

if (editorForm) {
  editorForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    const statusEl = document.getElementById("editorStatus");
    const password = document.getElementById("editorPassword").value.trim();

    const payload = {
      action: "save",
      password,
      id: document.getElementById("articleId").value || `art-${Date.now()}`,
      category: document.getElementById("articleCategory").value,
      featured: document.getElementById("articleFeatured").value,
      title: document.getElementById("articleTitle").value.trim(),
      image: document.getElementById("articleImage").value.trim(),
      summary: document.getElementById("articleSummary").value.trim(),
      body: document.getElementById("articleBody").value.trim(),
      date: new Date().toLocaleDateString("pt-BR")
    };

    if (!APPS_SCRIPT_URL) {
      statusEl.textContent = "Configure a URL do Apps Script no topo do script.js para salvar na nuvem.";
      return;
    }

    statusEl.textContent = "Publicando artigo...";
    try {
      const res = await fetch(APPS_SCRIPT_URL, {
        method: "POST",
        body: JSON.stringify(payload)
      });
      const result = await res.json();
      if (result.ok) {
        statusEl.textContent = "Artigo publicado com sucesso!";
        editorForm.reset();
        document.getElementById("articleId").value = "";
        await loadArticles();
      } else {
        statusEl.textContent = result.error || "Não foi possível publicar. Verifique a senha.";
      }
    } catch (err) {
      statusEl.textContent = "Erro de conexão com o Apps Script.";
    }
  });
}

function renderEditorList() {
  const container = document.getElementById("editorArticlesList");
  if (!container) return;
  container.innerHTML = articles
    .map(
      (a) => `
      <div class="editor-article-row">
        <div>
          <strong>${escapeHtml(a.title)}</strong>
          <small> (${escapeHtml(a.category || "")} • ${escapeHtml(a.date || "")})</small>
        </div>
        <div>
          <button type="button" class="tip-read-btn" data-edit-id="${escapeHtml(a.id)}">Editar</button>
        </div>
      </div>
    `
    )
    .join("");

  container.querySelectorAll("[data-edit-id]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const item = articles.find((x) => String(x.id) === String(btn.dataset.editId));
      if (!item) return;
      document.getElementById("articleId").value = item.id;
      document.getElementById("articleCategory").value = item.category || "Estofados";
      document.getElementById("articleFeatured").value = item.featured || "sim";
      document.getElementById("articleTitle").value = item.title;
      document.getElementById("articleImage").value = item.image;
      document.getElementById("articleSummary").value = item.summary;
      document.getElementById("articleBody").value = item.body;
      editorPanel.scrollIntoView({ behavior: "smooth" });
    });
  });
}

function escapeHtml(text) {
  const div = document.createElement("div");
  div.textContent = text == null ? "" : String(text);
  return div.innerHTML;
}

loadArticles();
