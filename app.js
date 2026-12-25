(() => {
  const data = window.PPGSMI_PORTAL_DATA;
  if (!data) return;

  const state = {
    category: "todos",
    query: ""
  };

  const els = {
    search: document.getElementById("portal-search"),
    clearSearch: document.getElementById("btn-clear-search"),
    filters: document.getElementById("category-filters"),
    featured: document.getElementById("featured-section"),
    sections: document.getElementById("link-sections"),
    empty: document.getElementById("empty-state"),
    resetBtn: document.getElementById("btn-reset-filters"),
    secretariat: document.getElementById("secretariat-section"),
    shareBtn: document.getElementById("btn-share-portal"),
    toast: document.getElementById("portal-toast")
  };

  const ICONS = {
    folder: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"/></svg>`,
    brand: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>`,
    sparkles: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9L12 3z"/><path d="M19 15l.9 2.1L22 18l-2.1.9L19 21l-.9-2.1L16 18l2.1-.9L19 15z"/></svg>`,
    university: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c0 1.7 2.7 3 6 3s6-1.3 6-3v-5"/></svg>`,
    instagram: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>`,
    youtube: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z"/><polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02"/></svg>`,
    facebook: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>`,
    linkedin: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/></svg>`,
    copy: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="9" width="13" height="13" rx="2" ry="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>`,
    arrowUpRight: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="7" y1="17" x2="17" y2="7"/><polyline points="7 7 17 7 17 17"/></svg>`,
    arrowRight: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>`
  };

  let toastTimer = null;

  function normalizeText(value) {
    return String(value || "")
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .toLowerCase()
      .trim();
  }

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function showToast(message) {
    if (!els.toast) return;
    els.toast.textContent = message;
    els.toast.classList.add("is-visible");
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => {
      els.toast.classList.remove("is-visible");
    }, 2400);
  }

  async function copyToClipboard(text, successMsg) {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
      } else {
        const temp = document.createElement("textarea");
        temp.value = text;
        temp.setAttribute("readonly", "");
        temp.style.position = "fixed";
        temp.style.opacity = "0";
        document.body.appendChild(temp);
        temp.select();
        document.execCommand("copy");
        document.body.removeChild(temp);
      }
      showToast(successMsg || "Link copiado!");
    } catch {
      showToast("Não foi possível copiar automaticamente.");
    }
  }

  function matchesQuery(item, normalizedQuery) {
    if (!normalizedQuery) return true;
    const haystack = normalizeText(
      [item.title, item.description, item.domain, ...(item.keywords || [])].join(" ")
    );
    return normalizedQuery.split(/\s+/).every((term) => haystack.includes(term));
  }

  function countForCategory(catId) {
    const featuredCount =
      catId === "todos" || catId === data.featured.category ? 1 : 0;
    const sectionsCount = data.sections.reduce((acc, sec) => {
      if (catId !== "todos" && sec.id !== catId) return acc;
      return acc + sec.links.length;
    }, 0);
    return featuredCount + sectionsCount;
  }

  function renderFilters() {
    els.filters.innerHTML = data.categories
      .map((cat) => {
        const active = state.category === cat.id;
        return `
          <button
            type="button"
            id="filter-${escapeHtml(cat.id)}"
            class="filter-tab"
            data-category="${escapeHtml(cat.id)}"
            aria-pressed="${active ? "true" : "false"}"
          >
            <span>${escapeHtml(cat.label)}</span>
            <span class="filter-count">${countForCategory(cat.id)}</span>
          </button>
        `;
      })
      .join("");
  }

  function renderFeatured(normalizedQuery) {
    const f = data.featured;
    const visibleByCat =
      state.category === "todos" || state.category === f.category;
    const visibleByQuery = matchesQuery(f, normalizedQuery);

    if (!visibleByCat || !visibleByQuery) {
      els.featured.hidden = true;
      els.featured.innerHTML = "";
      return 0;
    }

    els.featured.hidden = false;
    els.featured.innerHTML = `
      <article class="featured-card" id="card-${escapeHtml(f.id)}">
        <div class="featured-emblem">
          <img
            src="./assets/logo-ninma.png"
            alt="NinMaHub"
            width="52"
            height="52"
          />
        </div>

        <div class="featured-content">
          <div class="featured-kicker">
            <span class="featured-dots" aria-hidden="true">
              <span></span><span></span><span></span>
            </span>
            <span>${escapeHtml(f.badge)}</span>
          </div>
          <h2 class="featured-title">${escapeHtml(f.title)}</h2>
          <p class="featured-desc">${escapeHtml(f.description)}</p>
          <div class="featured-meta">${escapeHtml(f.domain)}</div>
        </div>

        <div class="featured-actions">
          <a
            id="link-${escapeHtml(f.id)}"
            class="btn-primary"
            href="${escapeHtml(f.url)}"
            target="_blank"
            rel="noopener noreferrer"
          >
            <span>${escapeHtml(f.ctaLabel)}</span>
            ${ICONS.arrowRight}
          </a>
          <button
            type="button"
            class="btn-copy-inline"
            data-copy-url="${escapeHtml(f.url)}"
            data-copy-title="${escapeHtml(f.title)}"
            aria-label="Copiar link do ${escapeHtml(f.title)}"
          >
            ${ICONS.copy}
            <span>Copiar link</span>
          </button>
        </div>
      </article>
    `;
    return 1;
  }

  function renderSections(normalizedQuery) {
    let totalShown = 0;

    const html = data.sections
      .map((section) => {
        if (state.category !== "todos" && state.category !== section.id) {
          return "";
        }

        const filteredLinks = section.links.filter((link) =>
          matchesQuery(link, normalizedQuery)
        );

        if (filteredLinks.length === 0) return "";
        totalShown += filteredLinks.length;

        const gridClass =
          filteredLinks.length === 3 ? "cards-grid cards-grid--single-col-3" : "cards-grid";

        const cardsHtml = filteredLinks
          .map(
            (link) => `
            <article class="link-card" id="card-${escapeHtml(link.id)}">
              <div class="link-card-main">
                <div class="card-icon card-icon--${escapeHtml(link.accent || "teal")}" aria-hidden="true">
                  ${ICONS[link.icon] || ICONS.folder}
                </div>
                <div class="card-text">
                  <a
                    id="link-${escapeHtml(link.id)}"
                    class="link-card-anchor"
                    href="${escapeHtml(link.url)}"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <h3 class="card-title">${escapeHtml(link.title)}</h3>
                  </a>
                  <p class="card-desc">${escapeHtml(link.description)}</p>
                </div>
              </div>

              <div class="card-footer">
                <span class="card-domain">${escapeHtml(link.domain)}</span>
                <div class="card-controls">
                  <button
                    type="button"
                    class="btn-card-copy"
                    data-copy-url="${escapeHtml(link.url)}"
                    data-copy-title="${escapeHtml(link.title)}"
                    title="Copiar link"
                    aria-label="Copiar link de ${escapeHtml(link.title)}"
                  >
                    ${ICONS.copy}
                  </button>
                  <span class="card-arrow" aria-hidden="true">
                    ${ICONS.arrowUpRight}
                  </span>
                </div>
              </div>
            </article>
          `
          )
          .join("");

        return `
          <section class="link-section" id="section-${escapeHtml(section.id)}" aria-labelledby="heading-${escapeHtml(section.id)}">
            <div class="section-header">
              <div class="section-title-group">
                <h2 class="section-title" id="heading-${escapeHtml(section.id)}">
                  <span class="section-dot section-dot--${escapeHtml(section.accent)}" aria-hidden="true"></span>
                  <span>${escapeHtml(section.title)}</span>
                </h2>
                <p class="section-subtitle">${escapeHtml(section.subtitle)}</p>
              </div>
            </div>
            <div class="${gridClass}">
              ${cardsHtml}
            </div>
          </section>
        `;
      })
      .join("");

    els.sections.innerHTML = html;
    return totalShown;
  }

  function renderSecretariat() {
    const s = data.secretariat;
    if (!s || !els.secretariat) return;

    els.secretariat.innerHTML = `
      <div class="secretariat-head">
        <h2>${escapeHtml(s.title)}</h2>
        <span class="secretariat-hours">${escapeHtml(s.hours)}</span>
      </div>
      <div class="secretariat-grid">
        <div class="contact-item">
          <span class="contact-label">Localização</span>
          <span class="contact-value">${escapeHtml(s.location)}</span>
        </div>
        <a class="contact-item" href="mailto:${escapeHtml(s.email)}" id="link-email-ppgsmi">
          <span class="contact-label">E-mail do Programa</span>
          <span class="contact-value">${escapeHtml(s.email)}</span>
        </a>
        <a
          class="contact-item"
          href="${escapeHtml(s.whatsappUrl)}"
          target="_blank"
          rel="noopener noreferrer"
          id="link-whatsapp-secretaria"
        >
          <span class="contact-label">WhatsApp da Secretaria</span>
          <span class="contact-value">${escapeHtml(s.whatsappDisplay)}</span>
        </a>
      </div>
    `;
  }

  function render() {
    const normalizedQuery = normalizeText(state.query);
    els.clearSearch.hidden = state.query.length === 0;

    renderFilters();
    const featuredShown = renderFeatured(normalizedQuery);
    const sectionsShown = renderSections(normalizedQuery);
    const total = featuredShown + sectionsShown;

    els.empty.hidden = total > 0;
  }

  /* Eventos */
  els.search.addEventListener("input", (event) => {
    state.query = event.target.value;
    render();
  });

  els.clearSearch.addEventListener("click", () => {
    state.query = "";
    els.search.value = "";
    els.search.focus();
    render();
  });

  els.filters.addEventListener("click", (event) => {
    const btn = event.target.closest("[data-category]");
    if (!btn) return;
    state.category = btn.dataset.category;
    render();
  });

  els.resetBtn.addEventListener("click", () => {
    state.category = "todos";
    state.query = "";
    els.search.value = "";
    render();
  });

  document.addEventListener("click", (event) => {
    const copyBtn = event.target.closest("[data-copy-url]");
    if (!copyBtn) return;
    event.preventDefault();
    event.stopPropagation();
    const url = copyBtn.dataset.copyUrl;
    const title = copyBtn.dataset.copyTitle;
    copyToClipboard(url, `Link copiado: ${title}`);
  });

  els.shareBtn.addEventListener("click", async () => {
    const shareUrl = window.location.href;
    const shareTitle = "PPGSMI · NinMaHub — Central de Links (UFN)";
    const shareText = "Acesse os links oficiais, templates PTT e documentos do PPGSMI/UFN:";

    if (navigator.share && window.isSecureContext) {
      try {
        await navigator.share({ title: shareTitle, text: shareText, url: shareUrl });
        return;
      } catch {
        /* fallback abaixo se usuário cancelar ou falhar */
      }
    }

    copyToClipboard(shareUrl, "Endereço do portal copiado!");
  });

  /* ========================================================================
     PWA — Service Worker e Instalação como Aplicativo (Android + iOS)
     ======================================================================== */

  const PWA_DISMISS_KEY = "ppgsmi_pwa_banner_dismissed_at";
  const DISMISS_COOLDOWN_MS = 7 * 24 * 60 * 60 * 1000; // 7 dias

  const pwaEls = {
    installBtn: document.getElementById("btn-install-app"),
    banner: document.getElementById("pwa-install-banner"),
    bannerInstall: document.getElementById("btn-banner-install"),
    bannerDismiss: document.getElementById("btn-banner-dismiss"),
    iosModal: document.getElementById("ios-install-modal"),
    iosClose: document.getElementById("btn-close-ios-modal"),
    iosOk: document.getElementById("btn-ios-modal-ok")
  };

  let deferredInstallPrompt = null;

  function isAppInstalled() {
    return (
      window.matchMedia("(display-mode: standalone)").matches ||
      window.navigator.standalone === true
    );
  }

  function isIosDevice() {
    const ua = window.navigator.userAgent || "";
    return (
      /iphone|ipad|ipod/i.test(ua) ||
      (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1)
    );
  }

  function wasBannerDismissedRecently() {
    try {
      const ts = Number(localStorage.getItem(PWA_DISMISS_KEY) || 0);
      return ts > 0 && Date.now() - ts < DISMISS_COOLDOWN_MS;
    } catch {
      return false;
    }
  }

  function markBannerDismissed() {
    try {
      localStorage.setItem(PWA_DISMISS_KEY, String(Date.now()));
    } catch {
      /* ignore storage errors */
    }
  }

  function openIosModal() {
    if (!pwaEls.iosModal) return;
    pwaEls.iosModal.hidden = false;
    pwaEls.iosClose?.focus();
  }

  function closeIosModal() {
    if (!pwaEls.iosModal) return;
    pwaEls.iosModal.hidden = true;
  }

  function hideInstallPrompts() {
    if (pwaEls.installBtn) pwaEls.installBtn.hidden = true;
    if (pwaEls.banner) pwaEls.banner.hidden = true;
    closeIosModal();
  }

  async function triggerInstall() {
    if (deferredInstallPrompt) {
      deferredInstallPrompt.prompt();
      try {
        const choice = await deferredInstallPrompt.userChoice;
        if (choice && choice.outcome === "accepted") {
          hideInstallPrompts();
        }
      } finally {
        deferredInstallPrompt = null;
      }
      return;
    }

    if (isIosDevice()) {
      if (pwaEls.banner) pwaEls.banner.hidden = true;
      openIosModal();
    }
  }

  if ("serviceWorker" in navigator) {
    window.addEventListener("load", () => {
      navigator.serviceWorker.register("/sw.js").catch(() => {
        /* silencioso caso ambiente não suporte SW */
      });
    });
  }

  if (!isAppInstalled()) {
    window.addEventListener("beforeinstallprompt", (event) => {
      event.preventDefault();
      deferredInstallPrompt = event;
      if (pwaEls.installBtn) pwaEls.installBtn.hidden = false;
      if (pwaEls.banner && !wasBannerDismissedRecently()) {
        pwaEls.banner.hidden = false;
      }
    });

    if (isIosDevice()) {
      if (pwaEls.installBtn) pwaEls.installBtn.hidden = false;
      if (pwaEls.banner && !wasBannerDismissedRecently()) {
        pwaEls.banner.hidden = false;
      }
    }
  }

  window.addEventListener("appinstalled", () => {
    deferredInstallPrompt = null;
    hideInstallPrompts();
    showToast("App PPGSMI instalado na tela inicial!");
  });

  pwaEls.installBtn?.addEventListener("click", triggerInstall);
  pwaEls.bannerInstall?.addEventListener("click", triggerInstall);
  pwaEls.bannerDismiss?.addEventListener("click", () => {
    if (pwaEls.banner) pwaEls.banner.hidden = true;
    markBannerDismissed();
  });

  pwaEls.iosClose?.addEventListener("click", closeIosModal);
  pwaEls.iosOk?.addEventListener("click", closeIosModal);
  pwaEls.iosModal?.addEventListener("click", (event) => {
    if (event.target === pwaEls.iosModal) closeIosModal();
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && pwaEls.iosModal && !pwaEls.iosModal.hidden) {
      closeIosModal();
    }
  });

  /* Inicialização */
  renderSecretariat();
  render();
})();
