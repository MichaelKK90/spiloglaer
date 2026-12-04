// ==========================================================================
// spiloglær.dk — SPA Router, Theme Persistence, Filters & Player Modal
// ==========================================================================

import { GAMES, SUBJECTS, HERO_ILLUSTRATION_SVG, HELP_GUIDES, HELP_FAQS } from './data.js';
import { mountMiniGame } from './games.js';

const THEME_KEY = 'spiloglaer_theme';
const VALID_ROUTES = new Set(['hjem', 'for-de-smaa', 'for-de-store', 'hjaelp']);

const state = {
  route: 'hjem',
  filters: {
    small: { query: '', subject: 'Alle' },
    large: { query: '', subject: 'Alle' }
  },
  activeGameId: null
};

const mainEl = document.getElementById('main-content');
const themeToggleBtn = document.getElementById('theme-toggle');
const themeLabelEl = document.getElementById('theme-label');
const mobileMenuBtn = document.getElementById('mobile-menu-btn');
const mobileDrawer = document.getElementById('mobile-drawer');

const modalEl = document.getElementById('game-modal');
const modalShellEl = document.getElementById('game-modal-shell');
const modalTitleEl = document.getElementById('modal-game-title');
const modalMetaEl = document.getElementById('modal-game-meta');
const modalBackBtn = document.getElementById('modal-back-btn');
const modalFsBtn = document.getElementById('modal-fullscreen-btn');
const fsLabelEl = document.getElementById('fullscreen-btn-label');
const gameStageEl = document.getElementById('game-stage');

// ==========================================================================
// Theme Switcher (persisted in localStorage)
// ==========================================================================
function initTheme() {
  let saved = null;
  try {
    saved = localStorage.getItem(THEME_KEY);
  } catch {
    saved = null;
  }
  const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
  const initial = saved === 'dark' || saved === 'light' ? saved : prefersDark ? 'dark' : 'light';
  applyTheme(initial, false);
}

function applyTheme(theme, persist = true) {
  document.documentElement.setAttribute('data-theme', theme);
  const isDark = theme === 'dark';
  themeToggleBtn.setAttribute('aria-label', isDark ? 'Skift til lyst tema' : 'Skift til mørkt tema');
  themeLabelEl.textContent = isDark ? 'Lys' : 'Mørk';
  if (persist) {
    try {
      localStorage.setItem(THEME_KEY, theme);
    } catch {
      // Ignore storage errors in restricted environments
    }
  }
}

themeToggleBtn.addEventListener('click', () => {
  const current = document.documentElement.getAttribute('data-theme');
  applyTheme(current === 'dark' ? 'light' : 'dark');
});

// ==========================================================================
// Mobile Menu Drawer
// ==========================================================================
function setMobileMenu(open) {
  mobileDrawer.hidden = !open;
  mobileMenuBtn.setAttribute('aria-expanded', String(open));
  mobileMenuBtn.setAttribute('aria-label', open ? 'Luk menu' : 'Åbn menu');
}

mobileMenuBtn.addEventListener('click', () => {
  const isOpen = mobileMenuBtn.getAttribute('aria-expanded') === 'true';
  setMobileMenu(!isOpen);
});

// ==========================================================================
// Client-Side SPA Routing
// ==========================================================================
function getRouteFromHash() {
  const raw = window.location.hash.replace(/^#\/?/, '').trim();
  return VALID_ROUTES.has(raw) ? raw : 'hjem';
}

function navigateTo(route, updateHash = true) {
  const target = VALID_ROUTES.has(route) ? route : 'hjem';
  state.route = target;
  setMobileMenu(false);

  if (updateHash && window.location.hash !== `#${target}`) {
    window.location.hash = `#${target}`;
  }

  document.querySelectorAll('[data-route].nav-link').forEach((link) => {
    const isCurrent = link.getAttribute('data-route') === target;
    link.classList.toggle('is-active', isCurrent);
    if (isCurrent) {
      link.setAttribute('aria-current', 'page');
    } else {
      link.removeAttribute('aria-current');
    }
  });

  renderCurrentView();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

document.addEventListener('click', (event) => {
  const routeLink = event.target.closest('[data-route]');
  if (routeLink) {
    event.preventDefault();
    const targetRoute = routeLink.getAttribute('data-route');
    navigateTo(targetRoute);
    return;
  }

  const playBtn = event.target.closest('[data-play-game]');
  if (playBtn) {
    const gameId = playBtn.getAttribute('data-play-game');
    openGameModal(gameId);
  }
});

window.addEventListener('hashchange', () => {
  const nextRoute = getRouteFromHash();
  if (nextRoute !== state.route) {
    navigateTo(nextRoute, false);
  }
});

// ==========================================================================
// View Rendering Helpers
// ==========================================================================
function renderGameCard(game, showAudienceBadge = false) {
  return `
    <article class="game-card">
      <div class="game-thumb">
        ${game.thumbnail}
        ${showAudienceBadge ? `<span class="audience-badge">${game.audienceLabel}</span>` : ''}
        <span class="duration-badge" aria-label="Estimeret spilletid: ${game.duration}">
          <svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2.4" aria-hidden="true">
            <circle cx="12" cy="12" r="9"></circle>
            <polyline points="12 7 12 12 15 14"></polyline>
          </svg>
          ${game.duration}
        </span>
      </div>
      <div class="game-card-body">
        <div class="game-meta-row">
          <span class="subject-badge" data-subject="${game.subject}">${game.subject}</span>
          <span class="grade-label">• ${game.grade}</span>
        </div>
        <h3 class="game-title">${game.title}</h3>
        <p class="game-desc">${game.description}</p>
        <div class="game-card-footer">
          <span class="game-interactive-tag">
            <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2.4" aria-hidden="true">
              <polygon points="5 3 19 12 5 21 5 3"></polygon>
            </svg>
            Klar til spil
          </span>
          <button type="button" class="btn btn-play" data-play-game="${game.id}">
            Spil
          </button>
        </div>
      </div>
    </article>
  `;
}

function renderHomeView() {
  const featuredGames = GAMES.filter((g) => g.featured);

  mainEl.innerHTML = `
    <div class="view-enter">
      <section class="container hero-section">
        <div class="hero-card">
          <div>
            <div class="hero-badge">
              <span class="hero-dot" aria-hidden="true"></span>
              Gratis læringsportal for 0.-9. klasse
            </div>
            <h1 class="hero-title">
              Lær gennem leg på <span class="hero-highlight">spiloglær.dk</span>
            </h1>
            <p class="hero-subtitle">
              Sjove, trygge og reklamefrie læringsspil til dansk, matematik, engelsk, natur/teknik og logik.
              Ingen login eller kodeord – tryk bare på et spil og gå i gang med det samme.
            </p>
            <div class="hero-actions">
              <button type="button" class="btn btn-cta-small" data-route="for-de-smaa">
                Spil for de små (0.-3. kl.)
              </button>
              <button type="button" class="btn btn-cta-large" data-route="for-de-store">
                Spil for de store (4.-9. kl.)
              </button>
            </div>
            <div class="hero-trust">
              <span class="hero-trust-item">✓ Helt uden login</span>
              <span class="hero-trust-item">✓ Virker på iPad & computer</span>
              <span class="hero-trust-item">✓ 12 interaktive spil</span>
            </div>
          </div>

          <div class="hero-illustration">
            ${HERO_ILLUSTRATION_SVG}
          </div>
        </div>
      </section>

      <section class="container section-block">
        <div class="section-header">
          <div>
            <h2 class="section-title">Populære spil lige nu</h2>
            <p class="section-subtitle">Et udvalg af elevernes favoritter – både til de yngste og de ældste klassetrin.</p>
          </div>
          <div style="display:flex; gap:10px; flex-wrap:wrap;">
            <button type="button" class="btn btn-soft" data-route="for-de-smaa">Se alle for de små</button>
            <button type="button" class="btn btn-soft" data-route="for-de-store">Se alle for de store</button>
          </div>
        </div>

        <div class="games-grid">
          ${featuredGames.map((g) => renderGameCard(g, true)).join('')}
        </div>
      </section>

      <section class="container section-block">
        <div class="section-header">
          <div>
            <h2 class="section-title">Så nemt er det i klassen og derhjemme</h2>
            <p class="section-subtitle">Kom i gang på få sekunder uden opsætning.</p>
          </div>
        </div>
        <div class="steps-grid">
          <div class="step-card">
            <span class="step-number">1</span>
            <h3>Vælg klassetrin og fag</h3>
            <p>Gå til <strong>For de små</strong> eller <strong>For de store</strong>, og filtrér nemt på matematik, dansk, engelsk, natur/teknik eller logik.</p>
          </div>
          <div class="step-card">
            <span class="step-number">2</span>
            <h3>Tryk på Spil – uden login</h3>
            <p>Der er ingen brugerkonti, adgangskoder eller ventetid. Spillet åbner direkte i browseren på iPad, Chromebook eller PC.</p>
          </div>
          <div class="step-card">
            <span class="step-number">3</span>
            <h3>Øv i korte, sjove pas</h3>
            <p>Hvert spil varer 8–15 minutter med øjeblikkelig feedback, så eleverne oplever fremgang og motivation fra første minut.</p>
          </div>
        </div>
      </section>
    </div>
  `;
}

function getFilteredGames(audienceKey) {
  const { query, subject } = state.filters[audienceKey];
  const q = query.trim().toLowerCase();
  return GAMES.filter((game) => {
    if (game.audience !== audienceKey) return false;
    if (subject !== 'Alle' && game.subject !== subject) return false;
    if (!q) return true;
    return (
      game.title.toLowerCase().includes(q) ||
      game.description.toLowerCase().includes(q) ||
      game.subject.toLowerCase().includes(q) ||
      game.grade.toLowerCase().includes(q)
    );
  });
}

function renderCatalogView(audienceKey) {
  const isSmall = audienceKey === 'small';
  const filterState = state.filters[audienceKey];
  const filtered = getFilteredGames(audienceKey);

  const eyebrow = isSmall ? 'Indskoling • 0.-3. klasse' : 'Mellemtrin & Udskoling • 4.-9. klasse';
  const title = isSmall ? 'Spil for de små' : 'Spil for de store';
  const lead = isSmall
    ? 'Trygge, farverige og overskuelige læringsspil skræddersyet til elever i 0.-3. klasse.'
    : 'Udfordrende og motiverende fagspil til elever i 4.-9. klasse – lige fra brøker og ligninger til nutids-r og kode.';

  mainEl.innerHTML = `
    <div class="view-enter container">
      <section class="page-banner ${isSmall ? 'page-banner-small' : 'page-banner-large'}">
        <div>
          <span class="page-eyebrow">${eyebrow}</span>
          <h1 class="page-title">${title}</h1>
          <p class="page-lead">${lead}</p>
        </div>
        <div class="page-count-pill" id="catalog-count-pill">
          Viser ${filtered.length} spil
        </div>
      </section>

      <section class="controls-bar" aria-label="Søg og filtrer spil">
        <div class="search-wrap">
          <svg class="search-icon" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <circle cx="11" cy="11" r="8"></circle>
            <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
          </svg>
          <input
            type="search"
            id="catalog-search-input"
            class="search-input"
            placeholder="Søg efter et spil..."
            aria-label="Søg efter et spil"
            value="${filterState.query.replace(/"/g, '&quot;')}"
          />
          <button
            type="button"
            id="catalog-search-clear"
            class="search-clear-btn"
            aria-label="Ryd søgning"
            ${filterState.query ? '' : 'hidden'}
          >×</button>
        </div>

        <div class="filter-pills" role="group" aria-label="Filtrer efter fag">
          ${SUBJECTS.map(
            (subj) => `
            <button
              type="button"
              class="filter-pill ${filterState.subject === subj ? 'is-active' : ''}"
              data-subject="${subj}"
              aria-pressed="${filterState.subject === subj}"
            >
              ${subj}
            </button>
          `
          ).join('')}
        </div>
      </section>

      <section id="catalog-grid-container" aria-live="polite">
        ${renderCatalogGridHtml(filtered)}
      </section>
    </div>
  `;

  const searchInput = document.getElementById('catalog-search-input');
  const clearBtn = document.getElementById('catalog-search-clear');
  const gridContainer = document.getElementById('catalog-grid-container');
  const countPill = document.getElementById('catalog-count-pill');

  function refreshGridOnly() {
    const matches = getFilteredGames(audienceKey);
    countPill.textContent = `Viser ${matches.length} spil`;
    gridContainer.innerHTML = renderCatalogGridHtml(matches);
    clearBtn.hidden = !state.filters[audienceKey].query;
    bindResetEmptyState();
  }

  function bindResetEmptyState() {
    const resetBtn = document.getElementById('empty-reset-btn');
    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        state.filters[audienceKey] = { query: '', subject: 'Alle' };
        renderCatalogView(audienceKey);
      });
    }
  }

  searchInput.addEventListener('input', (e) => {
    state.filters[audienceKey].query = e.target.value;
    refreshGridOnly();
  });

  clearBtn.addEventListener('click', () => {
    state.filters[audienceKey].query = '';
    searchInput.value = '';
    searchInput.focus();
    refreshGridOnly();
  });

  mainEl.querySelectorAll('.filter-pill').forEach((pill) => {
    pill.addEventListener('click', () => {
      const chosen = pill.getAttribute('data-subject');
      state.filters[audienceKey].subject = chosen;
      mainEl.querySelectorAll('.filter-pill').forEach((p) => {
        const active = p.getAttribute('data-subject') === chosen;
        p.classList.toggle('is-active', active);
        p.setAttribute('aria-pressed', String(active));
      });
      refreshGridOnly();
    });
  });

  bindResetEmptyState();
}

function renderCatalogGridHtml(games) {
  if (games.length === 0) {
    return `
      <div class="empty-state">
        <h3>Ingen spil matchede din søgning</h3>
        <p>Prøv et andet søgeord eller vælg "Alle" under fag for at se hele udvalget igen.</p>
        <button type="button" class="btn btn-soft" id="empty-reset-btn">Nulstil filtre</button>
      </div>
    `;
  }

  return `
    <div class="games-grid">
      ${games.map((g) => renderGameCard(g, false)).join('')}
    </div>
  `;
}

function renderHelpView() {
  const guideIcons = [
    `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="2" width="16" height="20" rx="2"></rect><line x1="12" y1="18" x2="12.01" y2="18"></line></svg>`,
    `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>`,
    `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle><path d="M23 21v-2a4 4 0 0 0-3-3.87"></path><path d="M16 3.13a4 4 0 0 1 0 7.75"></path></svg>`
  ];

  mainEl.innerHTML = `
    <div class="view-enter container">
      <section class="page-banner page-banner-help">
        <div>
          <span class="page-eyebrow">Vejledning & FAQ</span>
          <h1 class="page-title">Hjælp til spiloglær.dk</h1>
          <p class="page-lead">
            Her finder du hurtige guides til elever, forældre og lærere – så I får mest muligt ud af spillene på både iPad, Chromebook og computer.
          </p>
        </div>
      </section>

      <section class="help-guides-grid" aria-label="Hurtige guides">
        ${HELP_GUIDES.map(
          (guide, idx) => `
          <article class="help-guide-card">
            <div class="help-icon-box" aria-hidden="true">${guideIcons[idx]}</div>
            <h3>${guide.title}</h3>
            <ul class="help-guide-list">
              ${guide.points.map((pt) => `<li>${pt}</li>`).join('')}
            </ul>
          </article>
        `
        ).join('')}
      </section>

      <section class="section-block">
        <div class="section-header">
          <div>
            <h2 class="section-title">Ofte stillede spørgsmål</h2>
            <p class="section-subtitle">Klik på et spørgsmål for at læse svaret.</p>
          </div>
        </div>

        <div class="faq-list">
          ${HELP_FAQS.map(
            (item, idx) => `
            <div class="faq-item ${idx === 0 ? 'is-open' : ''}">
              <button
                type="button"
                class="faq-question"
                aria-expanded="${idx === 0 ? 'true' : 'false'}"
                aria-controls="faq-ans-${idx}"
              >
                <span>${item.q}</span>
                <svg class="faq-chevron" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <polyline points="6 9 12 15 18 9"></polyline>
                </svg>
              </button>
              <div class="faq-answer" id="faq-ans-${idx}" ${idx === 0 ? '' : 'hidden'}>
                <p>${item.a}</p>
              </div>
            </div>
          `
          ).join('')}
        </div>
      </section>
    </div>
  `;

  mainEl.querySelectorAll('.faq-question').forEach((btn) => {
    btn.addEventListener('click', () => {
      const item = btn.closest('.faq-item');
      const answer = item.querySelector('.faq-answer');
      const willOpen = answer.hidden;
      answer.hidden = !willOpen;
      item.classList.toggle('is-open', willOpen);
      btn.setAttribute('aria-expanded', String(willOpen));
    });
  });
}

function renderCurrentView() {
  if (state.route === 'for-de-smaa') {
    renderCatalogView('small');
  } else if (state.route === 'for-de-store') {
    renderCatalogView('large');
  } else if (state.route === 'hjaelp') {
    renderHelpView();
  } else {
    renderHomeView();
  }
}

// ==========================================================================
// Interactive Game Modal & Fullscreen Toggle
// ==========================================================================
let lastFocusedElement = null;

function openGameModal(gameId) {
  const game = GAMES.find((g) => g.id === gameId);
  if (!game) return;

  lastFocusedElement = document.activeElement;
  state.activeGameId = game.id;

  modalTitleEl.textContent = game.title;
  modalMetaEl.textContent = `${game.subject} • ${game.grade} • ${game.duration}`;
  modalEl.hidden = false;
  document.body.style.overflow = 'hidden';

  mountMiniGame(gameStageEl, game);
  modalBackBtn.focus();
}

function closeGameModal() {
  if (document.fullscreenElement === modalShellEl && document.exitFullscreen) {
    document.exitFullscreen().catch(() => {});
  }
  modalShellEl.classList.remove('is-pseudo-fullscreen', 'is-fullscreen');
  modalFsBtn.setAttribute('aria-pressed', 'false');
  fsLabelEl.textContent = 'Fuld skærm';

  modalEl.hidden = true;
  document.body.style.overflow = '';
  gameStageEl.innerHTML = '';
  state.activeGameId = null;

  if (lastFocusedElement && typeof lastFocusedElement.focus === 'function') {
    lastFocusedElement.focus();
  }
}

function setFullscreenUiState(isFs) {
  modalShellEl.classList.toggle('is-fullscreen', isFs);
  modalFsBtn.setAttribute('aria-pressed', String(isFs));
  fsLabelEl.textContent = isFs ? 'Afslut fuld skærm' : 'Fuld skærm';
}

let wasNativeFs = false;

modalFsBtn.addEventListener('click', () => {
  const isNativeFs = document.fullscreenElement === modalShellEl;
  const isPseudoFs = modalShellEl.classList.contains('is-pseudo-fullscreen');

  if (isNativeFs || isPseudoFs) {
    modalShellEl.classList.remove('is-pseudo-fullscreen');
    setFullscreenUiState(false);
    if (isNativeFs && document.exitFullscreen) {
      document.exitFullscreen().catch(() => {});
    }
    return;
  }

  // Expand to full viewport immediately so fullscreen works reliably everywhere
  modalShellEl.classList.add('is-pseudo-fullscreen');
  setFullscreenUiState(true);

  if (document.fullscreenEnabled && modalShellEl.requestFullscreen) {
    modalShellEl.requestFullscreen().catch(() => {});
  }
});

document.addEventListener('fullscreenchange', () => {
  const active = document.fullscreenElement === modalShellEl;
  if (active) {
    wasNativeFs = true;
    setFullscreenUiState(true);
  } else if (wasNativeFs) {
    wasNativeFs = false;
    if (!modalEl.hidden) {
      modalShellEl.classList.remove('is-pseudo-fullscreen');
      setFullscreenUiState(false);
    }
  }
});

modalBackBtn.addEventListener('click', closeGameModal);

modalEl.addEventListener('click', (event) => {
  if (event.target === modalEl) {
    closeGameModal();
  }
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && !modalEl.hidden) {
    if (modalShellEl.classList.contains('is-pseudo-fullscreen')) {
      modalShellEl.classList.remove('is-pseudo-fullscreen');
      setFullscreenUiState(false);
      return;
    }
    if (!document.fullscreenElement) {
      closeGameModal();
    }
  }
});

// ==========================================================================
// Bootstrap Application
// ==========================================================================
initTheme();
navigateTo(getRouteFromHash(), false);
