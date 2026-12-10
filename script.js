// Configurações principais da Higienizarte
const WHATSAPP_NUMBER = "5521975833386";
const WHATSAPP_MESSAGE = "Olá! Conheci a Higienizarte pelo site e gostaria de solicitar um orçamento.";
const WHATSAPP_STORE_MESSAGE = "Olá! Gostaria de conhecer os produtos da Loja Higienizarte.";

// Cole aqui a URL do seu Web App do Google Apps Script quando publicar (deixe "" enquanto usar os artigos iniciais)
const APPS_SCRIPT_URL = "";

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
    title: "Como manter seu sofá limpo por mais tempo?",
    category: "Estofados",
    date: "10/12/2026",
    featured: "sim",
    image: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=900&q=85",
    summary: "O sofá é um dos móveis mais usados da casa. Veja 8 cuidados simples do dia a dia para evitar manchas e conservar o tecido por muito mais tempo.",
    body: [
      "O sofá é um dos móveis mais utilizados da casa. É onde descansamos, recebemos visitas e compartilhamos bons momentos com a família. Justamente por fazer parte da nossa rotina, ele acaba acumulando poeira, pelos, resíduos de alimentos e pequenas sujeiras do dia a dia.",
      "A boa notícia é que alguns cuidados simples podem ajudar a conservar o tecido, preservar a aparência e prolongar os resultados de uma higienização profissional.",
      "Preparamos 8 dicas práticas para você cuidar melhor do seu sofá!",
      "1. Aspire o sofá regularmente",
      "A poeira não fica apenas na superfície. Pequenas partículas se acumulam entre as fibras, nas costuras, nas frestas e embaixo das almofadas. Utilize um aspirador de pó com acessório adequado para estofados, fazendo movimentos suaves e sem exercer muita pressão. Nossa dica: procure incluir essa tarefa na rotina de limpeza da casa, preferencialmente uma vez por semana, ajustando a frequência conforme o uso do sofá.",
      "2. Limpe pequenos derramamentos imediatamente",
      "Café, sucos, refrigerantes e outros líquidos podem penetrar no tecido e deixar marcas difíceis de remover. Se algo cair no sofá, não espere secar. Utilize um pano branco, limpo e absorvente ou papel-toalha para retirar o excesso. Faça movimentos leves de pressão, sem esfregar. Atenção: esfregar pode espalhar a sujeira e fazer com que ela penetre ainda mais nas fibras.",
      "3. Evite produtos de limpeza improvisados",
      "Uma das maiores causas de danos aos estofados é a utilização de produtos inadequados. Álcool, vinagre, água sanitária, detergentes concentrados e misturas caseiras podem provocar desbotamento, manchas, alterações na textura e outros danos. Antes de utilizar qualquer produto, consulte as recomendações do fabricante do sofá. Lembre-se: uma solução que funciona em determinado tecido pode danificar outro.",
      "4. Tenha cuidado com alimentos e bebidas",
      "Comer no sofá é um hábito comum, mas aumenta as chances de derramamentos e acúmulo de resíduos. Migalhas e restos de alimentos podem ficar escondidos entre as almofadas e nas frestas. Se possível, evite fazer refeições sobre o estofado. Caso aconteça algum acidente, retire os resíduos sólidos delicadamente e aspire a região quando estiver seca.",
      "5. Proteja o sofá da exposição solar excessiva",
      "A exposição prolongada ao sol pode provocar alterações na tonalidade do tecido e acelerar o desgaste de alguns revestimentos. Sempre que possível, evite posicionar o sofá onde receba luz solar direta durante muitas horas. Cortinas e persianas podem ajudar a reduzir essa exposição.",
      "6. Mantenha as almofadas organizadas",
      "Almofadas soltas podem acumular sujeira nas laterais e na parte inferior. Quando o modelo permitir, alterne a posição das almofadas e faça pequenos ajustes para distribuir melhor o desgaste causado pelo uso. Esse cuidado também ajuda a manter uma aparência mais organizada e uniforme. Importante: não retire capas com zíper para lavar na máquina sem antes consultar as instruções do fabricante. Algumas capas podem encolher ou deformar.",
      "7. Cuidado com animais de estimação",
      "Quem tem cães e gatos sabe que os pelos podem se acumular rapidamente nos estofados. Procure remover os pelos regularmente utilizando um acessório apropriado para o tecido. Também é interessante manter as unhas dos animais aparadas e evitar que utilizem o sofá como espaço para brincar ou arranhar. Uma manta lavável pode ser uma boa alternativa para proteger as áreas de maior utilização.",
      "8. Não espere o sofá ficar muito sujo para higienizar",
      "A manutenção diária é importante, mas não substitui uma higienização mais profunda. Com o tempo, resíduos, poeira e sujeiras podem se acumular e comprometer a aparência do estofado, mesmo quando ele parece limpo superficialmente. A frequência ideal depende de fatores como quantidade de pessoas que utilizam o sofá, presença de crianças e animais de estimação, intensidade de uso e condições do ambiente e ventilação. Uma avaliação profissional ajuda a identificar a necessidade de higienização e o procedimento mais adequado para cada estofado.",
      "Um último conselho: cuide do seu sofá todos os dias!",
      "Manter o sofá limpo não precisa ser uma tarefa complicada. Pequenos cuidados, realizados regularmente, fazem diferença na conservação do tecido e ajudam a prolongar a sensação de limpeza e conforto. E lembre-se: cada estofado possui suas particularidades. Na dúvida, evite improvisar com produtos ou técnicas desconhecidas. A Higienizarte acredita que cuidar vai além de limpar. É também orientar, conservar e ajudar você a aproveitar melhor seus ambientes.",
      "Precisa de uma higienização profissional para seu sofá? Entre em contato com a Higienizarte e solicite um orçamento! Higienizarte — Mais do que limpeza."
    ].join("\n\n")
  },
  {
    id: "odores-carro",
    title: "Como evitar odores desagradáveis no carro",
    category: "Automotiva",
    date: "04/12/2026",
    featured: "sim",
    image: "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=900&q=85",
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
    image: "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?auto=format&fit=crop&w=900&q=85",
    summary: "Entenda o momento certo para podar arbustos e manter suas plantas saudáveis e bem formadas.",
    body: [
      "A poda de manutenção remove galhos secos, melhora a entrada de luz e estimula o crescimento saudável das plantas.",
      "Utilize sempre ferramentas limpas e bem afiadas para não machucar os ramos e respeite o formato natural de cada espécie."
    ].join("\n\n")
  }
];

let articles = [...DEFAULT_ARTICLES];

// Gera o link direto compartilhável de um artigo
function getArticleShareUrl(id) {
  const url = new URL(window.location.origin + window.location.pathname);
  url.searchParams.set("artigo", id);
  return url.toString();
}

// Copia texto para a área de transferência
async function copyTextToClipboard(text, btnElement) {
  try {
    await navigator.clipboard.writeText(text);
    if (btnElement) {
      const original = btnElement.textContent;
      btnElement.textContent = "✅ Link copiado!";
      setTimeout(() => {
        btnElement.textContent = original;
      }, 2200);
    }
  } catch (e) {
    prompt("Copie o link do artigo abaixo:", text);
  }
}

// Carrega artigos da planilha via Google Apps Script (se configurado)
async function loadArticles() {
  if (!APPS_SCRIPT_URL) {
    renderTips();
    checkUrlArticleOnLoad();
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
  checkUrlArticleOnLoad();
}

// Se o link acessado tiver ?artigo=ID, abre esse artigo automaticamente
function checkUrlArticleOnLoad() {
  const articleParam = new URLSearchParams(window.location.search).get("artigo");
  if (articleParam) {
    openArticleModal(articleParam);
  }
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

// Abre modal com o artigo completo e atualiza a URL para compartilhamento
function openArticleModal(id) {
  const article = articles.find((item) => String(item.id) === String(id));
  if (!article) return;

  const modal = document.getElementById("articleModal");
  document.getElementById("modalArticleImage").src = article.image;
  document.getElementById("modalArticleImage").alt = article.title;
  document.getElementById("modalArticleMeta").textContent = `${article.category || "Dicas"} • ${article.date || ""}`;
  document.getElementById("modalArticleTitle").textContent = article.title;

  const copyBtn = document.getElementById("copyArticleLinkBtn");
  if (copyBtn) {
    copyBtn.textContent = "🔗 Copiar link";
    copyBtn.onclick = () => copyTextToClipboard(getArticleShareUrl(article.id), copyBtn);
  }

  const formattedHtml = String(article.body || "")
    .split(/\n+/)
    .map((line) => line.trim())
    .filter((line) => line !== "")
    .map((line) => {
      if (/^\d+\.\s+/.test(line) && line.length < 95) {
        return `<h3>${escapeHtml(line)}</h3>`;
      }
      return `<p>${escapeHtml(line)}</p>`;
    })
    .join("");

  document.getElementById("modalArticleContent").innerHTML = formattedHtml;
  modal.hidden = false;

  const box = modal.querySelector(".modal-box");
  if (box) box.scrollTop = 0;

  const shareUrl = getArticleShareUrl(article.id);
  window.history.replaceState({ articleId: article.id }, "", shareUrl);
}

// Limpa o parâmetro ?artigo da URL ao fechar o modal
function clearArticleUrlParam() {
  const url = new URL(window.location.href);
  if (url.searchParams.has("artigo")) {
    url.searchParams.delete("artigo");
    window.history.replaceState({}, "", url.pathname + (url.search ? url.search : ""));
  }
}

const articleModalEl = document.getElementById("articleModal");
const closeArticleBtn = document.getElementById("closeArticleModal");
if (closeArticleBtn && articleModalEl) {
  closeArticleBtn.addEventListener("click", () => {
    articleModalEl.hidden = true;
    clearArticleUrlParam();
  });
  articleModalEl.addEventListener("click", (e) => {
    if (e.target === articleModalEl) {
      articleModalEl.hidden = true;
      clearArticleUrlParam();
    }
  });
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
          <button type="button" class="tip-read-btn" data-copy-id="${escapeHtml(a.id)}">🔗 Link</button>
          <button type="button" class="tip-read-btn" data-edit-id="${escapeHtml(a.id)}">Editar</button>
        </div>
      </div>
    `
    )
    .join("");

  container.querySelectorAll("[data-copy-id]").forEach((btn) => {
    btn.addEventListener("click", () => {
      copyTextToClipboard(getArticleShareUrl(btn.dataset.copyId), btn);
    });
  });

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
