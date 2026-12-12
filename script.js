// Configurações principais da Higienizarte
const WHATSAPP_NUMBER = "5521975833386";
const WHATSAPP_MESSAGE = "Olá! Conheci a Higienizarte pelo site e gostaria de solicitar um orçamento.";
const WHATSAPP_STORE_MESSAGE = "Olá! Gostaria de conhecer os produtos da Loja Higienizarte.";

// URL do seu Web App do Google Apps Script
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

function formatArticleDate(value) {
  if (!value) return "";
  const str = String(value).trim();
  if (/^\d{2}\/\d{2}\/\d{4}$/.test(str)) return str;
  const parsed = new Date(str);
  if (!Number.isNaN(parsed.getTime())) {
    return parsed.toLocaleDateString("pt-BR", { timeZone: "UTC" });
  }
  return str;
}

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
  }
];

let articles = [...DEFAULT_ARTICLES];
let galleryItems = [];
let storeItems = [];

function getArticleShareUrl(id) {
  const url = new URL(window.location.origin + window.location.pathname);
  url.searchParams.set("artigo", id);
  return url.toString();
}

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
    prompt("Copie o link abaixo:", text);
  }
}

async function loadSiteData() {
  if (!APPS_SCRIPT_URL) {
    renderTips();
    renderGallery();
    renderStore();
    renderEditorList();
    checkUrlArticleOnLoad();
    return;
  }

  try {
    const response = await fetch(`${APPS_SCRIPT_URL}?action=all&t=${Date.now()}`);
    const data = await response.json();

    if (data && data.ok) {
      if (Array.isArray(data.articles) && data.articles.length > 0) {
        articles = data.articles;
      }
      if (Array.isArray(data.gallery)) {
        galleryItems = data.gallery;
      }
      if (Array.isArray(data.store)) {
        storeItems = data.store;
      }
    }
  } catch (err) {
    console.warn("Usando dados locais/padrão:", err);
  }

  renderTips();
  renderGallery();
  renderStore();
  renderEditorList();
  checkUrlArticleOnLoad();
}

function checkUrlArticleOnLoad() {
  const articleParam = new URLSearchParams(window.location.search).get("artigo");
  if (articleParam) {
    openArticleModal(articleParam);
  }
}

function renderTips() {
  const tipsGrid = document.getElementById("tipsGrid");
  if (!tipsGrid) return;

  const homeArticles = articles.filter((a) => String(a.featured || "sim").toLowerCase() !== "nao").slice(0, 3);
  tipsGrid.innerHTML = homeArticles
    .map((article, index) => {
      const isHighlight = article.id === "conservar-sofa" || index === 0;
      const dateStr = formatArticleDate(article.date);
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
              <span class="tip-date">📅 ${escapeHtml(dateStr)}</span>
              <button type="button" class="tip-read-btn" data-read-id="${escapeHtml(article.id)}">Ler artigo →</button>
            </div>
          </div>
        </article>
      `;
    })
    .join("");

  tipsGrid.querySelectorAll("[data-read-id]").forEach((btn) => {
    btn.addEventListener("click", () => openArticleModal(btn.dataset.readId));
  });
}

function renderGallery() {
  const galleryGrid = document.getElementById("galleryGrid");
  if (!galleryGrid || !Array.isArray(galleryItems) || galleryItems.length === 0) return;

  galleryGrid.innerHTML = galleryItems
    .map((item) => {
      const hasImage = Boolean(String(item.image || "").trim());
      return `
        <figure class="gallery-item">
          ${
            hasImage
              ? `<div class="gallery-photo-slot"><img src="${escapeHtml(item.image)}" alt="${escapeHtml(item.title)}" style="width:100%;height:100%;object-fit:cover;border-radius:inherit;"></div>`
              : `<div class="gallery-photo-slot"><span>🌿</span><strong>${escapeHtml(item.category || "Serviço")}</strong><small>${escapeHtml(item.title || "")}</small></div>`
          }
          <figcaption>
            <strong>${escapeHtml(item.title || "")}</strong>
            <span>${escapeHtml(item.location || "")}</span>
          </figcaption>
        </figure>
      `;
    })
    .join("");
}

function renderStore() {
  const storeGrid = document.getElementById("storeGrid");
  if (!storeGrid) return;

  const activeProducts = storeItems.filter((item) => String(item.active || "sim").toLowerCase() !== "nao");
  if (activeProducts.length === 0) return;

  storeGrid.innerHTML = activeProducts
    .map((product) => {
      const hasAffiliateLink = Boolean(String(product.affiliateUrl || "").trim());
      const hrefUrl = hasAffiliateLink ? product.affiliateUrl : buildWhatsappUrl(`${WHATSAPP_STORE_MESSAGE} (${product.title || "Produto"})`);
      const ctaLabel = hasAffiliateLink ? "Ver no Mercado Livre →" : "Consultar no WhatsApp →";

      return `
        <article class="tip-card">
          ${
            product.image
              ? `<div class="tip-card-img"><img src="${escapeHtml(product.image)}" alt="${escapeHtml(product.title)}"></div>`
              : ""
          }
          <div class="tip-card-body">
            <h3>${escapeHtml(product.title || "")}</h3>
            ${product.price ? `<p><strong>${escapeHtml(product.price)}</strong></p>` : ""}
            ${product.description ? `<p>${escapeHtml(product.description)}</p>` : ""}
            <div class="tip-card-footer">
              <a class="button button-green button-sm" href="${escapeHtml(hrefUrl)}" target="_blank" rel="noopener noreferrer">${ctaLabel}</a>
            </div>
          </div>
        </article>
      `;
    })
    .join("");
}

function openArticleModal(id) {
  const article = articles.find((item) => String(item.id) === String(id));
  if (!article) return;

  const modal = document.getElementById("articleModal");
  const dateStr = formatArticleDate(article.date);
  document.getElementById("modalArticleImage").src = article.image;
  document.getElementById("modalArticleImage").alt = article.title;
  document.getElementById("modalArticleMeta").textContent = `${article.category || "Dicas"}${dateStr ? " • " + dateStr : ""}`;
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

  window.history.replaceState({ articleId: article.id }, "", getArticleShareUrl(article.id));
}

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
              <span class="tip-date">📅 ${escapeHtml(formatArticleDate(article.date))}</span>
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

// Editor oculto (só aparece com ?editor=1)
const params = new URLSearchParams(window.location.search);
const editorPanel = document.getElementById("editorPanel");
const editorTypeEl = document.getElementById("editorType");
const fieldsArticleEl = document.getElementById("fieldsArticle");
const fieldsGalleryEl = document.getElementById("fieldsGallery");
const fieldsStoreEl = document.getElementById("fieldsStore");

function getCurrentEditorType() {
  return editorTypeEl ? editorTypeEl.value : "article";
}

function updateEditorFieldsVisibility() {
  const currentType = getCurrentEditorType();
  if (fieldsArticleEl) fieldsArticleEl.hidden = currentType !== "article";
  if (fieldsGalleryEl) fieldsGalleryEl.hidden = currentType !== "gallery";
  if (fieldsStoreEl) fieldsStoreEl.hidden = currentType !== "store";

  const titleInput = document.getElementById("articleTitle");
  const imageInput = document.getElementById("articleImage");
  const summaryInput = document.getElementById("articleSummary");
  const bodyInput = document.getElementById("articleBody");
  const galleryTitleInput = document.getElementById("galleryTitle");
  const galleryImageInput = document.getElementById("galleryImage");
  const storeTitleInput = document.getElementById("storeTitle");
  const storeUrlInput = document.getElementById("storeAffiliateUrl");

  if (titleInput) titleInput.required = currentType === "article";
  if (imageInput) imageInput.required = currentType === "article";
  if (summaryInput) summaryInput.required = currentType === "article";
  if (bodyInput) bodyInput.required = currentType === "article";

  if (galleryTitleInput) galleryTitleInput.required = currentType === "gallery";
  if (galleryImageInput) galleryImageInput.required = currentType === "gallery";

  if (storeTitleInput) storeTitleInput.required = currentType === "store";
  if (storeUrlInput) storeUrlInput.required = currentType === "store";

  renderEditorList();
}

if (editorTypeEl) {
  editorTypeEl.addEventListener("change", () => {
    document.getElementById("itemId").value = "";
    document.getElementById("itemDate").value = "";
    document.getElementById("editorStatus").textContent = "";
    updateEditorFieldsVisibility();
  });
}

if (params.get("editor") === "1" && editorPanel) {
  editorPanel.hidden = false;
  updateEditorFieldsVisibility();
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

if (resetEditorBtn && editorForm) {
  resetEditorBtn.addEventListener("click", () => {
    const selectedType = getCurrentEditorType();
    const savedPass = document.getElementById("editorPassword").value;
    editorForm.reset();
    if (editorTypeEl) editorTypeEl.value = selectedType;
    document.getElementById("editorPassword").value = savedPass;
    document.getElementById("itemId").value = "";
    document.getElementById("itemDate").value = "";
    document.getElementById("editorStatus").textContent = "";
    updateEditorFieldsVisibility();
  });
}

function buildPayloadForType(type) {
  const password = document.getElementById("editorPassword").value.trim();
  const existingId = document.getElementById("itemId").value.trim();
  const existingDate = document.getElementById("itemDate").value.trim();
  const nowDate = existingDate || new Date().toLocaleDateString("pt-BR");

  if (type === "gallery") {
    return {
      action: "save",
      type: "gallery",
      password,
      id: existingId || `gal-${Date.now()}`,
      title: document.getElementById("galleryTitle").value.trim(),
      location: document.getElementById("galleryLocation").value.trim(),
      category: document.getElementById("galleryCategory").value,
      image: document.getElementById("galleryImage").value.trim(),
      date: nowDate
    };
  }

  if (type === "store") {
    return {
      action: "save",
      type: "store",
      password,
      id: existingId || `prod-${Date.now()}`,
      title: document.getElementById("storeTitle").value.trim(),
      price: document.getElementById("storePrice").value.trim(),
      description: document.getElementById("storeDescription").value.trim(),
      image: document.getElementById("storeImage").value.trim(),
      affiliateUrl: document.getElementById("storeAffiliateUrl").value.trim(),
      active: document.getElementById("storeActive").value
    };
  }

  return {
    action: "save",
    type: "article",
    password,
    id: existingId || `art-${Date.now()}`,
    category: document.getElementById("articleCategory").value,
    featured: document.getElementById("articleFeatured").value,
    title: document.getElementById("articleTitle").value.trim(),
    image: document.getElementById("articleImage").value.trim(),
    summary: document.getElementById("articleSummary").value.trim(),
    body: document.getElementById("articleBody").value.trim(),
    date: nowDate
  };
}

if (editorForm) {
  editorForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    const statusEl = document.getElementById("editorStatus");
    const type = getCurrentEditorType();
    const payload = buildPayloadForType(type);

    if (!APPS_SCRIPT_URL) {
      statusEl.textContent = "Configure a URL do Apps Script no topo do script.js para salvar na nuvem.";
      return;
    }

    statusEl.textContent = "Publicando...";
    try {
      const res = await fetch(APPS_SCRIPT_URL, {
        method: "POST",
        headers: { "Content-Type": "text/plain;charset=utf-8" },
        body: JSON.stringify(payload)
      });
      const result = await res.json();
      if (result.ok) {
        statusEl.textContent = "Publicado com sucesso!";
        const savedPass = document.getElementById("editorPassword").value;
        editorForm.reset();
        if (editorTypeEl) editorTypeEl.value = type;
        document.getElementById("editorPassword").value = savedPass;
        document.getElementById("itemId").value = "";
        document.getElementById("itemDate").value = "";
        updateEditorFieldsVisibility();
        await loadSiteData();
      } else {
        statusEl.textContent = result.error || "Não foi possível publicar. Verifique a senha.";
      }
    } catch (err) {
      statusEl.textContent = "Erro de conexão com o Apps Script.";
    }
  });
}

async function deleteEditorItem(type, id) {
  const statusEl = document.getElementById("editorStatus");
  const password = document.getElementById("editorPassword").value.trim();
  if (!password) {
    if (statusEl) statusEl.textContent = "Digite a senha do editor antes de excluir.";
    return;
  }
  if (!APPS_SCRIPT_URL) return;

  if (statusEl) statusEl.textContent = "Excluindo item...";
  try {
    const res = await fetch(APPS_SCRIPT_URL, {
      method: "POST",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify({ action: "delete", type, id, password })
    });
    const result = await res.json();
    if (result.ok) {
      if (statusEl) statusEl.textContent = "Item excluído.";
      await loadSiteData();
    } else if (statusEl) {
      statusEl.textContent = result.error || "Erro ao excluir.";
    }
  } catch (err) {
    if (statusEl) statusEl.textContent = "Erro de conexão ao excluir.";
  }
}

function renderEditorList() {
  const container = document.getElementById("editorItemsList");
  const titleEl = document.getElementById("editorListTitle");
  if (!container) return;

  const type = getCurrentEditorType();
  let sourceList = articles;
  let headingText = "Artigos cadastrados";

  if (type === "gallery") {
    sourceList = galleryItems;
    headingText = "Trabalhos realizados cadastrados";
  } else if (type === "store") {
    sourceList = storeItems;
    headingText = "Produtos da loja cadastrados";
  }

  if (titleEl) titleEl.textContent = headingText;

  if (!sourceList || sourceList.length === 0) {
    container.innerHTML = "<p>Nenhum item cadastrado nesta seção ainda.</p>";
    return;
  }

  container.innerHTML = sourceList
    .map((item) => {
      const metaText =
        type === "article"
          ? `${item.category || ""} • ${formatArticleDate(item.date)}`
          : type === "gallery"
          ? `${item.location || ""} • ${item.category || ""}`
          : `${item.active === "nao" ? "Oculto" : "Visível"}${item.price ? " • " + item.price : ""}`;

      return `
        <div class="editor-article-row">
          <div>
            <strong>${escapeHtml(item.title || "")}</strong>
            <small> (${escapeHtml(metaText)})</small>
          </div>
          <div>
            ${
              type === "article"
                ? `<button type="button" class="tip-read-btn" data-copy-id="${escapeHtml(item.id)}">🔗 Link</button>`
                : ""
            }
            <button type="button" class="tip-read-btn" data-edit-id="${escapeHtml(item.id)}">Editar</button>
            <button type="button" class="tip-read-btn" data-delete-id="${escapeHtml(item.id)}">Excluir</button>
          </div>
        </div>
      `;
    })
    .join("");

  container.querySelectorAll("[data-copy-id]").forEach((btn) => {
    btn.addEventListener("click", () => {
      copyTextToClipboard(getArticleShareUrl(btn.dataset.copyId), btn);
    });
  });

  container.querySelectorAll("[data-edit-id]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const found = sourceList.find((x) => String(x.id) === String(btn.dataset.editId));
      if (!found) return;

      document.getElementById("itemId").value = found.id || "";
      document.getElementById("itemDate").value = found.date || "";

      if (type === "article") {
        document.getElementById("articleCategory").value = found.category || "Estofados";
        document.getElementById("articleFeatured").value = found.featured || "sim";
        document.getElementById("articleTitle").value = found.title || "";
        document.getElementById("articleImage").value = found.image || "";
        document.getElementById("articleSummary").value = found.summary || "";
        document.getElementById("articleBody").value = found.body || "";
      } else if (type === "gallery") {
        document.getElementById("galleryTitle").value = found.title || "";
        document.getElementById("galleryLocation").value = found.location || "";
        document.getElementById("galleryCategory").value = found.category || "Estofados";
        document.getElementById("galleryImage").value = found.image || "";
      } else if (type === "store") {
        document.getElementById("storeTitle").value = found.title || "";
        document.getElementById("storePrice").value = found.price || "";
        document.getElementById("storeActive").value = found.active || "sim";
        document.getElementById("storeImage").value = found.image || "";
        document.getElementById("storeAffiliateUrl").value = found.affiliateUrl || "";
        document.getElementById("storeDescription").value = found.description || "";
      }

      editorPanel.scrollIntoView({ behavior: "smooth" });
    });
  });

  container.querySelectorAll("[data-delete-id]").forEach((btn) => {
    btn.addEventListener("click", () => {
      deleteEditorItem(type, btn.dataset.deleteId);
    });
  });
}

function escapeHtml(text) {
  const div = document.createElement("div");
  div.textContent = text == null ? "" : String(text);
  return div.innerHTML;
}

loadSiteData();
