/**
 * Landing Template — Scaffold de página + demos interactivas del catálogo
 *
 * AL CLONAR:
 * 1. Copiar solo las funciones necesarias a landings/[nombre]/js/landing-[nombre].js
 * 2. Renombrar el export window.templateLanding → window.[nombre]Landing
 * 3. Reemplazar datos de ejemplo / selectores por los de tu landing o micrositio
 * 4. Retirar los controladores de demostración que tu página no utilice
 *
 * MÓDULOS INCLUIDOS EN ESTE CATÁLOGO (excepto Biblioteca):
 * - Listado incremental + búsqueda con debounce (renderGrid, initSearch)
 * - Filtros por pills y chips (initFilters) + paginación (initPagination)
 * - Directorio con búsqueda sin acentos y ordenación (initDirectoryDemo)
 * - Filtros multicriterio + mapa interactivo y tabla (initDestinationsDemo)
 * - Navegación de micrositio con menú móvil (initMicrositeNav)
 * - Pestañas accesibles por teclado: ServiceThemeTabs, TrackTabs y RomanPillarTabs
 * - Acordeón FAQ de respuesta única (initFaqAccordions)
 * - Carruseles: básico (.requisitos-carousel), autoplay responsive ([data-allies-carousel])
 *   y visor scroll-snap con puntos y leyenda viva ([data-bnc-carousel])
 * - Modales y diálogos: clásico ([data-modal-open]), <dialog> nativo ([data-gol-speech])
 *   y modal con trampa de foco Tab/Shift+Tab (buildFocusTrapModal / protocolo urgente / detalle)
 * - Formularios institucionales: solicitud con consentimiento ([data-tpl-bie-form])
 *   y postulación con máscara de cédula 000-0000000-0, condicionales, validación PDF 10 MB
 *   y clasificador de asunto en vivo ([data-tpl-une-form])
 * - Toast y portapapeles (showToast, copyText)
 *
 * Reutiliza siempre desde ../../shared/js/:
 * - utils.js → debounce, storage, copyToClipboard, validateEmail…
 * - animations.js → data-animate, data-stagger, data-timeline-item, data-animate-number
 * - common.js → scroll suave (#), data-cta
 * - forms.js → validación base de campos cuando hay formularios
 */
(function () {
    'use strict';

    var INITIAL_VISIBLE = 4;

    var SELECTORS = {
        searchInput: '#tpl-search-input',
        searchResult: '#tpl-search-result',
        grid: '#tpl-grid',
        empty: '#tpl-empty',
        loadMore: '#tpl-load-more',
        actionButtons: '[data-action]'
    };

    /* Datos de ejemplo — reemplazar en landings reales */
    var MOCK_ITEMS = [
        { id: 'item-01', title: 'Recurso de ejemplo 1', meta: 'PDF · 1.2 MB', keywords: 'recurso ejemplo uno' },
        { id: 'item-02', title: 'Recurso de ejemplo 2', meta: 'PDF · 0.8 MB', keywords: 'recurso ejemplo dos' },
        { id: 'item-03', title: 'Recurso de ejemplo 3', meta: 'PDF · 2.1 MB', keywords: 'recurso ejemplo tres' },
        { id: 'item-04', title: 'Recurso de ejemplo 4', meta: 'PDF · 1.5 MB', keywords: 'recurso ejemplo cuatro' },
        { id: 'item-05', title: 'Recurso de ejemplo 5', meta: 'PDF · 3.0 MB', keywords: 'recurso ejemplo cinco' },
        { id: 'item-06', title: 'Recurso de ejemplo 6', meta: 'PDF · 0.4 MB', keywords: 'recurso ejemplo seis' }
    ];

    var visibleCount = INITIAL_VISIBLE;
    var currentQuery = '';

    function escapeHtml(text) {
        return String(text || '')
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;')
            .replace(/'/g, '&#39;');
    }

    function normalizeText(text) {
        return String(text || '')
            .normalize('NFD')
            .replace(/[\u0300-\u036f]/g, '')
            .toLowerCase()
            .trim();
    }

    /* ========================================
       LISTADO: búsqueda + render + "Cargar más"
       ======================================== */

    function getFilteredItems() {
        var query = normalizeText(currentQuery);
        if (!query) return MOCK_ITEMS.slice();

        return MOCK_ITEMS.filter(function (item) {
            return normalizeText(item.keywords).indexOf(query) !== -1 ||
                normalizeText(item.title).indexOf(query) !== -1;
        });
    }

    function renderCard(item) {
        return (
            '<article class="tpl-card" data-component="ResourceCard" data-stagger data-title="' + escapeHtml(item.keywords) + '">' +
                '<div>' +
                    '<h3 class="tpl-card__title">' + escapeHtml(item.title) + '</h3>' +
                    '<p class="tpl-card__meta">' + escapeHtml(item.meta) + '</p>' +
                '</div>' +
            '</article>'
        );
    }

    function renderGrid() {
        var grid = document.querySelector(SELECTORS.grid);
        var empty = document.querySelector(SELECTORS.empty);
        var loadMoreBtn = document.querySelector(SELECTORS.loadMore);
        var resultMsg = document.querySelector(SELECTORS.searchResult);

        if (!grid) return;

        var filtered = getFilteredItems();
        var isSearching = normalizeText(currentQuery) !== '';
        var limit = isSearching ? filtered.length : visibleCount;
        var visibleItems = filtered.slice(0, limit);
        var hasMore = !isSearching && filtered.length > limit;

        grid.innerHTML = visibleItems.map(renderCard).join('');

        if (empty) {
            empty.hidden = visibleItems.length > 0;
        }

        if (loadMoreBtn) {
            loadMoreBtn.hidden = !hasMore;
            var remaining = filtered.length - limit;
            loadMoreBtn.textContent = remaining > 0
                ? 'Cargar más (' + remaining + ')'
                : 'Cargar más';
        }

        if (resultMsg) {
            if (!isSearching) {
                resultMsg.hidden = true;
                resultMsg.textContent = '';
            } else if (filtered.length === 0) {
                resultMsg.textContent = 'Sin resultados.';
                resultMsg.hidden = false;
            } else {
                resultMsg.textContent = filtered.length +
                    (filtered.length === 1 ? ' resultado.' : ' resultados.');
                resultMsg.hidden = false;
            }
        }
    }

    function initSearch() {
        var input = document.querySelector(SELECTORS.searchInput);
        if (!input) return;

        var applyQuery = function (value) {
            currentQuery = value;
            visibleCount = INITIAL_VISIBLE;
            renderGrid();
        };

        var onInput = typeof window.utils !== 'undefined' && window.utils.debounce
            ? window.utils.debounce(function (event) {
                applyQuery(event.target.value);
            }, 180)
            : function (event) {
                applyQuery(event.target.value);
            };

        input.addEventListener('input', onInput);
    }

    /* ========================================
       FILTROS: pills (job-*) y chips (acr-*)
       Un solo activo por grupo [data-filter-group].
       ======================================== */

    function initFilters() {
        document.addEventListener('click', function (event) {
            var button = event.target.closest('[data-filter-pill], [data-filter]');
            if (!button) return;

            var group = button.closest('[data-filter-group]');
            if (!group) return;

            var activeClass = button.hasAttribute('data-filter-pill')
                ? 'job-filter-pill--active'
                : 'acr-filter--active';

            group.querySelectorAll('[data-filter-pill], [data-filter]').forEach(function (sibling) {
                sibling.classList.remove(activeClass);
                sibling.setAttribute('aria-pressed', 'false');
            });

            button.classList.add(activeClass);
            button.setAttribute('aria-pressed', 'true');
        });
    }

    /* ========================================
       PAGINACIÓN (demo visual)
       ======================================== */

    function initPagination() {
        document.addEventListener('click', function (event) {
            var button = event.target.closest('.job-pagination__btn[data-page]');
            if (!button || button.disabled) return;

            var page = button.getAttribute('data-page');
            if (page === 'prev' || page === 'next') return;

            var nav = button.closest('.job-pagination');
            if (!nav) return;

            nav.querySelectorAll('.job-pagination__btn').forEach(function (sibling) {
                sibling.classList.remove('job-pagination__btn--active');
            });
            button.classList.add('job-pagination__btn--active');
        });
    }

    /* ========================================
       MODALES: data-modal-open="id" / data-modal-close
       ======================================== */

    var lastFocused = null;

    function openModal(id) {
        var modal = document.getElementById(id);
        if (!modal) return;

        lastFocused = document.activeElement;
        modal.hidden = false;
        document.body.style.overflow = 'hidden';

        var focusTarget = modal.querySelector('[data-modal-close]');
        if (focusTarget) focusTarget.focus();
    }

    function closeModal(modal) {
        if (!modal) return;

        modal.hidden = true;
        document.body.style.overflow = '';

        if (lastFocused && typeof lastFocused.focus === 'function') {
            lastFocused.focus();
        }
    }

    function initModals() {
        document.addEventListener('click', function (event) {
            var opener = event.target.closest('[data-modal-open]');
            if (opener) {
                openModal(opener.getAttribute('data-modal-open'));
                return;
            }

            if (event.target.closest('[data-modal-close]')) {
                closeModal(event.target.closest('.acr-modal-overlay, .tpl-modal'));
                return;
            }

            /* Clic en el fondo del overlay */
            if (event.target.classList.contains('acr-modal-overlay') ||
                event.target.classList.contains('tpl-modal')) {
                closeModal(event.target);
            }
        });

        document.addEventListener('keydown', function (event) {
            if (event.key !== 'Enter' && event.key !== ' ' && event.key !== 'Escape') return;

            if (event.key === 'Escape') {
                document.querySelectorAll('.acr-modal-overlay:not([hidden]), .tpl-modal:not([hidden])')
                    .forEach(closeModal);
                return;
            }

            /* Tarjetas con role="button" abren el modal con teclado */
            var card = event.target.closest('[data-modal-open][tabindex]');
            if (card) {
                event.preventDefault();
                openModal(card.getAttribute('data-modal-open'));
            }
        });
    }

    /* ========================================
       TOAST (origen: documentacion.js)
       ======================================== */

    function showToast(message, variant) {
        variant = variant || 'bottom';

        /* Solo retira toasts flotantes; los ejemplos estáticos viven dentro de .tpl-demo-static */
        var existing = document.querySelector('body > .doc-toast');
        if (existing) {
            existing.remove();
        }

        var toast = document.createElement('div');
        toast.className = 'doc-toast doc-toast--' + variant;
        toast.setAttribute('role', 'status');
        toast.setAttribute('aria-live', 'polite');
        toast.innerHTML =
            '<span class="material-symbols-outlined" aria-hidden="true">check_circle</span>' +
            '<span></span>';
        toast.lastElementChild.textContent = message;

        document.body.appendChild(toast);

        setTimeout(function () {
            toast.classList.add('is-leaving');
            setTimeout(function () {
                toast.remove();
            }, 320);
        }, 2400);
    }

    /* ========================================
       COPIAR AL PORTAPAPELES
       ======================================== */

    function copyText(text) {
        if (typeof window.utils !== 'undefined' && window.utils.copyToClipboard) {
            window.utils.copyToClipboard(text);
        } else if (navigator.clipboard) {
            navigator.clipboard.writeText(text);
        }
    }

    /* ========================================
       CARRUSEL (global.css → .requisitos-carousel)
       ======================================== */

    function initCarousel() {
        document.querySelectorAll('[data-carousel]').forEach(function (carousel) {
            var track = carousel.querySelector('[data-carousel-track]');
            var prev = carousel.querySelector('[data-carousel-prev]');
            var next = carousel.querySelector('[data-carousel-next]');
            if (!track) return;

            var index = 0;

            var move = function (direction) {
                var slides = track.children;
                if (!slides.length) return;

                var step = slides[0].getBoundingClientRect().width + 16; /* gap: 1rem */
                var perView = Math.max(1, Math.round(carousel.querySelector('.requisitos-carousel__viewport').clientWidth / step));
                var maxIndex = Math.max(0, slides.length - perView);

                index = Math.min(maxIndex, Math.max(0, index + direction));
                track.style.transform = 'translateX(' + (-index * step) + 'px)';
            };

            if (prev) prev.addEventListener('click', function () { move(-1); });
            if (next) next.addEventListener('click', function () { move(1); });
        });
    }

    /* ========================================
       ACCIONES [data-action]
       ======================================== */

    function initActions() {
        document.addEventListener('click', function (event) {
            var button = event.target.closest(SELECTORS.actionButtons);
            if (!button) return;

            var action = button.getAttribute('data-action');

            if (action === 'load-more') {
                visibleCount = MOCK_ITEMS.length;
                renderGrid();
                return;
            }

            if (action === 'toggle-docs') {
                var hidden = document.body.classList.toggle('tpl-docs-off');
                var label = button.querySelector('[data-toggle-label]');
                if (label) {
                    label.textContent = hidden ? 'Mostrar etiquetas' : 'Ocultar etiquetas';
                }
                return;
            }

            if (action === 'toast') {
                showToast('Mensaje de confirmación', button.getAttribute('data-toast-variant') || 'bottom');
                return;
            }

            if (action === 'copy') {
                copyText(button.getAttribute('data-copy-target') || '');
                showToast('Copiado al portapapeles', 'top');
                return;
            }

            if (action === 'view' || action === 'download') {
                showToast(action === 'view' ? 'Abriendo documento…' : 'Descarga iniciada', 'bottom');
                return;
            }

            if (action === 'demo-load-more') {
                showToast('Aquí se cargarían más elementos', 'bottom');
                return;
            }

            if (action === 'contact') {
                if (typeof window.configFunctions !== 'undefined' && window.configFunctions.logInfo) {
                    window.configFunctions.logInfo('CTA contact desde template');
                } else {
                    console.log('CTA contact');
                }
            }
        });
    }

    /* ========================================
       NAVEGACIÓN DE MICROSITIO (.intl-nav)
       ======================================== */

    function initMicrositeNav() {
        var toggle = document.querySelector('[data-tpl-nav-toggle]');
        var menu = document.getElementById('tpl-intl-nav-menu');
        if (!toggle || !menu) return;

        var isDesktop = function () {
            return window.matchMedia('(min-width: 1024px)').matches;
        };

        var setOpen = function (open) {
            toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
            menu.hidden = !open;
            var iconEl = toggle.querySelector('[data-tpl-nav-icon]');
            if (iconEl) iconEl.textContent = open ? 'close' : 'menu';
        };

        var syncViewport = function () {
            if (isDesktop()) {
                menu.hidden = false;
                toggle.setAttribute('aria-expanded', 'false');
            } else if (toggle.getAttribute('aria-expanded') !== 'true') {
                menu.hidden = true;
            }
        };

        toggle.addEventListener('click', function () {
            setOpen(toggle.getAttribute('aria-expanded') !== 'true');
        });

        menu.addEventListener('click', function (event) {
            var link = event.target.closest('[data-tpl-nav-link]');
            if (!link) return;
            menu.querySelectorAll('[data-tpl-nav-link]').forEach(function (item) {
                var active = item === link;
                item.classList.toggle('is-active', active);
                if (active) item.setAttribute('aria-current', 'true');
                else item.removeAttribute('aria-current');
            });
            if (!isDesktop()) setOpen(false);
        });

        window.addEventListener('resize', syncViewport);
        syncViewport();
    }

    /* ========================================
       PESTAÑAS ACCESIBLES POR TECLADO
       - ServiceThemeTabs (mipymes.css)
       - TrackTabs (movilidad.css)
       - RomanPillarTabs (gala-orgullo.css)
       ======================================== */

    function bindAccessibleTabs(tabs, onActivate) {
        var list = Array.prototype.slice.call(tabs);
        list.forEach(function (tab, index) {
            tab.addEventListener('click', function () {
                onActivate(tab, false);
            });
            tab.addEventListener('keydown', function (event) {
                var next = null;
                if (event.key === 'ArrowRight' || event.key === 'ArrowDown') {
                    next = (index + 1) % list.length;
                } else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') {
                    next = (index - 1 + list.length) % list.length;
                } else if (event.key === 'Home') {
                    next = 0;
                } else if (event.key === 'End') {
                    next = list.length - 1;
                }
                if (next === null) return;
                event.preventDefault();
                onActivate(list[next], true);
            });
        });
    }

    function initServiceTabs() {
        document.querySelectorAll('[data-services]').forEach(function (root) {
            var tabs = root.querySelectorAll('[data-service-tab]');
            var panels = root.querySelectorAll('[data-service-panel]');
            if (!tabs.length || !panels.length) return;

            bindAccessibleTabs(tabs, function (selectedTab, focusTab) {
                var name = selectedTab.getAttribute('data-service-tab');
                tabs.forEach(function (tab) {
                    var isActive = tab === selectedTab;
                    tab.classList.toggle('is-active', isActive);
                    tab.setAttribute('aria-selected', isActive ? 'true' : 'false');
                    tab.tabIndex = isActive ? 0 : -1;
                    if (isActive && focusTab) tab.focus();
                });
                panels.forEach(function (panel) {
                    panel.hidden = panel.getAttribute('data-service-panel') !== name;
                });
                root.classList.toggle('mpy-services--mipymes', name === 'mipymes');
                root.classList.toggle('mpy-services--emprende', name === 'emprende');
            });
        });
    }

    function initTrackTabs() {
        document.querySelectorAll('[data-tpl-tracks]').forEach(function (root) {
            var tabs = root.querySelectorAll('[data-tpl-track]');
            var panels = root.querySelectorAll('[data-tpl-track-panel]');
            if (!tabs.length || !panels.length) return;

            bindAccessibleTabs(tabs, function (selectedTab, focusTab) {
                var key = selectedTab.getAttribute('data-tpl-track');
                tabs.forEach(function (tab) {
                    var isActive = tab === selectedTab;
                    tab.setAttribute('aria-selected', isActive ? 'true' : 'false');
                    tab.tabIndex = isActive ? 0 : -1;
                    if (isActive && focusTab) tab.focus();
                });
                panels.forEach(function (panel) {
                    panel.hidden = panel.getAttribute('data-tpl-track-panel') !== key;
                });
            });
        });
    }

    function initPillarTabs() {
        document.querySelectorAll('[data-tpl-pillars]').forEach(function (root) {
            var tabs = root.querySelectorAll('[data-tpl-pillar]');
            var panels = root.querySelectorAll('[data-tpl-pillar-panel]');
            if (!tabs.length || !panels.length) return;

            bindAccessibleTabs(tabs, function (selectedTab, focusTab) {
                var key = selectedTab.getAttribute('data-tpl-pillar');
                tabs.forEach(function (tab) {
                    var isActive = tab === selectedTab;
                    tab.classList.toggle('is-selected', isActive);
                    tab.setAttribute('aria-selected', isActive ? 'true' : 'false');
                    tab.tabIndex = isActive ? 0 : -1;
                    if (isActive && focusTab) tab.focus();
                });
                panels.forEach(function (panel) {
                    panel.hidden = panel.getAttribute('data-tpl-pillar-panel') !== key;
                });
            });
        });
    }

    /* ========================================
       ACORDEÓN FAQ (.bst-faq)
       ======================================== */

    function initFaqAccordions() {
        document.querySelectorAll('[data-tpl-faq]').forEach(function (host) {
            host.addEventListener('click', function (event) {
                var button = event.target.closest('.bst-faq__question');
                if (!button) return;

                var panel = document.getElementById(button.getAttribute('aria-controls'));
                if (!panel) return;

                var willOpen = button.getAttribute('aria-expanded') !== 'true';

                host.querySelectorAll('.bst-faq__question[aria-expanded="true"]').forEach(function (other) {
                    if (other === button) return;
                    other.setAttribute('aria-expanded', 'false');
                    var otherPanel = document.getElementById(other.getAttribute('aria-controls'));
                    if (otherPanel) otherPanel.hidden = true;
                    var otherItem = other.closest('.bst-faq__item');
                    if (otherItem) otherItem.classList.remove('is-open');
                });

                button.setAttribute('aria-expanded', willOpen ? 'true' : 'false');
                panel.hidden = !willOpen;
                var item = button.closest('.bst-faq__item');
                if (item) item.classList.toggle('is-open', willOpen);
            });
        });
    }

    /* ========================================
       CARRUSEL AUTOPLAY DE ALIANZAS ([data-allies-carousel])
       ======================================== */

    function prefersReducedMotion() {
        return typeof window.matchMedia === 'function' &&
            window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    }

    function initAlliesCarousels() {
        document.querySelectorAll('[data-allies-carousel]').forEach(function (carousel) {
            var viewport = carousel.querySelector('[data-carousel-viewport]');
            var track = carousel.querySelector('[data-carousel-track]');
            var prevBtn = carousel.querySelector('[data-carousel-prev]');
            var nextBtn = carousel.querySelector('[data-carousel-next]');
            if (!viewport || !track) return;

            var slides = Array.prototype.slice.call(track.children);
            var interval = parseInt(carousel.getAttribute('data-carousel-interval'), 10) || 4500;
            var gap = 16;
            var currentIndex = 0;
            var visibleSlots = 1;
            var timer = null;

            function getVisibleSlots() {
                if (window.innerWidth >= 1024) return 3;
                if (window.innerWidth >= 640) return 2;
                return 1;
            }

            function getMaxIndex() {
                return Math.max(0, slides.length - visibleSlots);
            }

            function updatePosition() {
                if (!slides.length) return;
                var slideWidth = slides[0].getBoundingClientRect().width;
                track.style.transform = 'translateX(-' + (currentIndex * (slideWidth + gap)) + 'px)';
            }

            function updateLayout() {
                visibleSlots = getVisibleSlots();
                var vw = viewport.clientWidth;
                if (!vw) return;
                var slideWidth = (vw - gap * (visibleSlots - 1)) / visibleSlots;
                slides.forEach(function (slide) {
                    slide.style.flexBasis = slideWidth + 'px';
                    slide.style.minWidth = slideWidth + 'px';
                });
                if (currentIndex > getMaxIndex()) currentIndex = getMaxIndex();
                updatePosition();
            }

            function goTo(idx) {
                currentIndex = Math.max(0, Math.min(idx, getMaxIndex()));
                updatePosition();
            }

            function next() {
                goTo(currentIndex >= getMaxIndex() ? 0 : currentIndex + 1);
            }

            function prev() {
                goTo(currentIndex <= 0 ? getMaxIndex() : currentIndex - 1);
            }

            function stopAutoplay() {
                if (timer) {
                    clearInterval(timer);
                    timer = null;
                }
            }

            function startAutoplay() {
                stopAutoplay();
                if (!prefersReducedMotion()) {
                    timer = setInterval(next, interval);
                }
            }

            if (prevBtn) prevBtn.addEventListener('click', function () { prev(); startAutoplay(); });
            if (nextBtn) nextBtn.addEventListener('click', function () { next(); startAutoplay(); });
            carousel.addEventListener('mouseenter', stopAutoplay);
            carousel.addEventListener('mouseleave', startAutoplay);
            window.addEventListener('resize', updateLayout);

            updateLayout();
            startAutoplay();
        });
    }

    /* ========================================
       CARRUSEL SCROLL-SNAP DE INFOGRAFÍAS ([data-bnc-carousel])
       ======================================== */

    function initSnapCarousels() {
        document.querySelectorAll('[data-bnc-carousel]').forEach(function (root) {
            var track = root.querySelector('.bnc-carousel__track');
            var slides = root.querySelectorAll('.bnc-carousel__slide');
            var dots = root.querySelectorAll('.bnc-carousel__dot');
            var caption = root.querySelector('.bnc-carousel__caption');
            var prev = root.querySelector('.bnc-carousel__arrow--prev');
            var next = root.querySelector('.bnc-carousel__arrow--next');
            if (!track || !slides.length) return;

            var current = 0;
            var frame = 0;

            function goTo(index) {
                var target = (index + slides.length) % slides.length;
                track.scrollTo({ left: target * track.clientWidth });
            }

            function sync() {
                if (!track.clientWidth) return;
                var index = Math.max(0, Math.min(slides.length - 1, Math.round(track.scrollLeft / track.clientWidth)));
                if (index === current) return;
                current = index;
                dots.forEach(function (dot, i) {
                    if (i === index) dot.setAttribute('aria-current', 'true');
                    else dot.removeAttribute('aria-current');
                });
                var img = slides[index] && slides[index].querySelector('img');
                if (caption && img) caption.textContent = img.alt;
            }

            if (prev) prev.addEventListener('click', function () { goTo(current - 1); });
            if (next) next.addEventListener('click', function () { goTo(current + 1); });
            dots.forEach(function (dot, i) {
                dot.addEventListener('click', function () { goTo(i); });
            });
            track.addEventListener('keydown', function (event) {
                var step = event.key === 'ArrowRight' ? 1 : event.key === 'ArrowLeft' ? -1 : 0;
                if (!step) return;
                event.preventDefault();
                goTo(current + step);
            });
            track.addEventListener('scroll', function () {
                cancelAnimationFrame(frame);
                frame = requestAnimationFrame(sync);
            });
        });
    }

    /* ========================================
       DIRECTORIO DEMO (directorio.css)
       ======================================== */

    var DEMO_DIRECTORY = [
        {
            title: 'Bienestar Estudiantil (micrositio)',
            tag: 'Bienestar Estudiantil',
            description: 'Unidades de orientación, apoyo emocional, progreso académico, solicitud de cita y protocolo de emergencia.',
            href: '../micrositios/bienestar-estudiantil/index.html',
            added: '2026-10-12',
            badge: 'green',
            cta: 'Abrir micrositio'
        },
        {
            title: 'Movilidad académica',
            tag: 'Internacionalización',
            description: 'Modalidades, requisitos por perfil estudiantil, universidades socias y documentos de movilidad.',
            href: '../micrositios/internacionalizacion/movilidad.html',
            added: '2026-09-17',
            badge: 'blue',
            cta: 'Abrir landing'
        },
        {
            title: 'Documentación institucional',
            tag: 'Documentación',
            description: 'Centro de guías, formularios y reglamentos universitarios con búsqueda rápida por categoría.',
            href: '../landings/documentacion/index.html',
            added: '2026-07-22',
            badge: 'amber',
            cta: 'Abrir landing'
        }
    ];

    function initDirectoryDemo() {
        var grid = document.getElementById('tpl-dir-grid');
        var search = document.getElementById('tpl-dir-search');
        var sort = document.getElementById('tpl-dir-sort');
        var count = document.getElementById('tpl-dir-count');
        var empty = document.getElementById('tpl-dir-empty');
        if (!grid) return;

        var badgeClasses = {
            green: 'bg-[#e5f6e3] text-[#156b1d]',
            blue: 'bg-[#e3eef8] text-[#0a3859]',
            amber: 'bg-[#fef3c7] text-[#92400e]'
        };

        function render() {
            var q = search ? normalizeText(search.value) : '';
            var mode = sort ? sort.value : 'recent';

            var list = DEMO_DIRECTORY.filter(function (item) {
                if (!q) return true;
                return normalizeText(item.title).indexOf(q) !== -1 ||
                    normalizeText(item.tag).indexOf(q) !== -1;
            });

            list.sort(function (a, b) {
                if (mode === 'alpha-asc') return a.title.localeCompare(b.title, 'es');
                if (mode === 'alpha-desc') return b.title.localeCompare(a.title, 'es');
                return b.added.localeCompare(a.added);
            });

            grid.innerHTML = list.map(function (item) {
                var badgeTone = badgeClasses[item.badge] || badgeClasses.green;
                return '<article class="dir-card">' +
                    '<div class="flex items-center justify-between gap-2">' +
                        '<span class="inline-flex items-center rounded-full px-3 py-1 text-xs font-bold ' + badgeTone + '">' + escapeHtml(item.tag) + '</span>' +
                        '<span class="text-xs text-[#707a6c]">' + escapeHtml(item.added) + '</span>' +
                    '</div>' +
                    '<h3 class="mt-3 text-xl font-bold text-[#0a3859]">' + escapeHtml(item.title) + '</h3>' +
                    '<p class="mt-2 text-sm leading-relaxed text-[#40493d]">' + escapeHtml(item.description) + '</p>' +
                    '<a class="mt-5 inline-flex items-center gap-1.5 text-sm font-bold text-[#156b1d] hover:underline" href="' + escapeHtml(item.href) + '">' +
                        escapeHtml(item.cta) +
                        '<span class="material-symbols-outlined text-base" aria-hidden="true">arrow_forward</span>' +
                    '</a>' +
                '</article>';
            }).join('');

            if (empty) empty.hidden = list.length > 0;
            if (count) {
                count.textContent = list.length + (list.length === 1 ? ' elemento de demostración' : ' elementos de demostración');
            }
        }

        if (search) search.addEventListener('input', render);
        if (sort) sort.addEventListener('change', render);
        render();
    }

    /* ========================================
       FILTROS + MAPA Y TABLA DE DESTINOS (movilidad.css)
       ======================================== */

    var DEMO_DESTINATIONS = [
        { country: 'España', university: 'Universidad socia (ejemplo A)', agreement: 'Bilateral', audiences: ['estudiantes', 'docentes'], x: 48, y: 34 },
        { country: 'Colombia', university: 'Universidad socia (ejemplo B)', agreement: 'Bilateral', audiences: ['estudiantes'], x: 29, y: 58 },
        { country: 'República Dominicana', university: 'Red interuniversitaria (ejemplo MOVENI)', agreement: 'Red MOVENI', audiences: ['estudiantes', 'docentes'], x: 31, y: 48 }
    ];

    function initDestinationsDemo() {
        var root = document.querySelector('[data-tpl-destinations]');
        if (!root) return;

        var mapHost = root.querySelector('[data-tpl-dest-map]');
        var tableHost = root.querySelector('[data-tpl-dest-table]');
        var countrySelect = document.getElementById('tpl-dest-country');
        var agreementSelect = document.getElementById('tpl-dest-agreement');
        var state = { audience: 'todos', country: 'todos', agreement: 'todos' };

        function paint() {
            var filtered = DEMO_DESTINATIONS.filter(function (item) {
                var byAud = state.audience === 'todos' || item.audiences.indexOf(state.audience) !== -1;
                var byCountry = state.country === 'todos' || item.country === state.country;
                var byAgr = state.agreement === 'todos' || item.agreement === state.agreement;
                return byAud && byCountry && byAgr;
            });

            if (mapHost) {
                var pins = filtered.map(function (item) {
                    return '<button type="button" class="mov-map__marker" style="left:' + item.x + '%;top:' + item.y + '%" title="' +
                        escapeHtml(item.country + ' — ' + item.university) + '">' +
                        '<span class="sr-only">' + escapeHtml(item.country + ': ' + item.university) + '</span></button>';
                }).join('');

                mapHost.innerHTML = '<div class="mov-map__grid" aria-hidden="true"></div>' + pins +
                    (filtered.length ? '' : '<div class="mov-map__empty"><span class="material-symbols-outlined" aria-hidden="true">map</span><p class="mt-2">Sin marcadores para este filtro.</p></div>');
            }

            if (tableHost) {
                if (!filtered.length) {
                    tableHost.innerHTML = '<div class="mov-empty"><span class="material-symbols-outlined" aria-hidden="true">travel_explore</span><p>No hay registros de ejemplo que coincidan con la combinación seleccionada.</p></div>';
                } else {
                    tableHost.innerHTML = '<div class="mov-table-scroll"><table class="mov-destination-table">' +
                        '<thead><tr><th scope="col">País</th><th scope="col">Institución (ejemplo)</th><th scope="col">Convenio</th></tr></thead>' +
                        '<tbody>' + filtered.map(function (item) {
                            return '<tr><td>' + escapeHtml(item.country) + '</td><td>' + escapeHtml(item.university) + '</td><td><span class="mov-tag">' + escapeHtml(item.agreement) + '</span></td></tr>';
                        }).join('') + '</tbody></table></div>';
                }
            }
        }

        root.addEventListener('click', function (event) {
            var btn = event.target.closest('[data-tpl-dest-audience]');
            if (!btn) return;
            state.audience = btn.getAttribute('data-tpl-dest-audience');
            root.querySelectorAll('[data-tpl-dest-audience]').forEach(function (item) {
                item.setAttribute('aria-pressed', item === btn ? 'true' : 'false');
            });
            paint();
        });

        if (countrySelect) countrySelect.addEventListener('change', function (e) { state.country = e.target.value; paint(); });
        if (agreementSelect) agreementSelect.addEventListener('change', function (e) { state.agreement = e.target.value; paint(); });
        paint();
    }

    /* ========================================
       DIÁLOGO NATIVO <dialog> (gala-orgullo.css)
       ======================================== */

    function initSpeechDialog() {
        var dialog = document.getElementById('tpl-gol-dialog');
        var title = document.getElementById('tpl-gol-dialog-title');
        var role = document.getElementById('tpl-gol-dialog-role');
        var body = document.getElementById('tpl-gol-dialog-body');
        if (!dialog || !title || !role || !body) return;

        document.addEventListener('click', function (event) {
            var opener = event.target.closest('[data-gol-speech]');
            if (!opener) return;
            var source = document.getElementById('gol-speech-source-' + opener.getAttribute('data-gol-speech'));
            if (!source) return;
            title.textContent = source.getAttribute('data-title') || '';
            role.textContent = source.getAttribute('data-role') || '';
            body.innerHTML = source.innerHTML;
            if (typeof dialog.showModal === 'function') {
                dialog.showModal();
            }
        });

        dialog.addEventListener('click', function (event) {
            if (event.target === dialog || event.target.closest('[data-gol-dialog-close]')) {
                dialog.close();
            }
        });
    }

    /* ========================================
       MODAL CON TRAMPA DE FOCO (.bie-modal)
       Protocolo de emergencia y detalle editorial
       ======================================== */

    function buildFocusTrapModal(options) {
        var titleId = options.id + '-title';
        var wrapper = document.createElement('div');
        wrapper.className = 'bie-page';
        wrapper.innerHTML =
            '<div class="bie-modal" role="dialog" aria-modal="true" aria-labelledby="' + escapeHtml(titleId) + '" hidden>' +
                '<div class="bie-modal__panel">' +
                    '<div class="bie-modal__head">' +
                        '<h2 class="bie-modal__title" id="' + escapeHtml(titleId) + '">' + escapeHtml(options.title) + '</h2>' +
                        '<button type="button" class="bie-modal__close" data-bie-modal-close aria-label="Cerrar">' +
                            '<span class="material-symbols-outlined" aria-hidden="true">close</span>' +
                        '</button>' +
                    '</div>' +
                    '<div data-bie-modal-body>' + options.body + '</div>' +
                '</div>' +
            '</div>';

        document.body.appendChild(wrapper);

        var modal = wrapper.querySelector('.bie-modal');
        var panel = modal.querySelector('.bie-modal__panel');
        var titleEl = modal.querySelector('.bie-modal__title');
        var bodyEl = modal.querySelector('[data-bie-modal-body]');
        var closeBtn = modal.querySelector('[data-bie-modal-close]');
        var opener = null;

        function focusable() {
            return Array.prototype.slice.call(panel.querySelectorAll('a[href], button:not([disabled])'));
        }

        function close() {
            modal.hidden = true;
            document.body.style.removeProperty('overflow');
            if (opener && typeof opener.focus === 'function') opener.focus();
        }

        function open(newTitle, newBodyHtml) {
            if (newTitle) titleEl.textContent = newTitle;
            if (newBodyHtml) bodyEl.innerHTML = newBodyHtml;
            opener = document.activeElement;
            modal.hidden = false;
            document.body.style.overflow = 'hidden';
            closeBtn.focus();
        }

        closeBtn.addEventListener('click', close);
        modal.addEventListener('click', function (event) {
            if (event.target === modal) close();
        });
        modal.addEventListener('keydown', function (event) {
            if (event.key === 'Escape') {
                event.preventDefault();
                close();
                return;
            }
            if (event.key !== 'Tab') return;
            var items = focusable();
            if (!items.length) return;
            var first = items[0];
            var last = items[items.length - 1];
            if (event.shiftKey && document.activeElement === first) {
                event.preventDefault();
                last.focus();
            } else if (!event.shiftKey && document.activeElement === last) {
                event.preventDefault();
                first.focus();
            }
        });

        return { open: open, close: close };
    }

    var DETAIL_DEMOS = {
        escucha: {
            title: 'Te escuchamos y orientamos',
            body: '<p class="bie-modal__lead">Acompañamiento confidencial y gratuito para estudiantes activos de la UNPHU.</p>' +
                '<p class="bie-modal__note">Nuestro equipo de orientación y psicología ofrece entrevistas individuales para apoyarte en adaptación universitaria, toma de decisiones vocacionales y manejo saludable del estrés académico.</p>'
        },
        upa: {
            title: 'Unidad de Progreso Académico (UPA)',
            body: '<p class="bie-modal__lead">Estrategias de estudio, planificación del tiempo y tutorías entre pares.</p>' +
                '<p class="bie-modal__note">Articulamos sesiones individuales y grupales junto a las escuelas para fortalecer el rendimiento académico y acompañar procesos de permanencia estudiantil.</p>'
        },
        vida: {
            title: 'Programa de Formación Vida Integral',
            body: '<p class="bie-modal__lead">Formación humana, liderazgo estudiantil, bienestar físico y responsabilidad ciudadana.</p>' +
                '<p class="bie-modal__note">Integra charlas, talleres prácticos y actividades culturales que complementan la formación curricular de todas las facultades.</p>'
        },
        autoridad: {
            title: 'Dirección o Decanato · Semblanza',
            body: '<p class="bie-modal__lead">Unidad Académica o Administrativa · UNPHU</p>' +
                '<p class="bie-modal__note">Espacio reservado para presentar la trayectoria académica, responsabilidades institucionales y canales oficiales de atención de la autoridad correspondiente.</p>'
        }
    };

    function initBieModals() {
        var emergencyModal = null;
        var detailModal = null;

        document.addEventListener('click', function (event) {
            var emergencyBtn = event.target.closest('[data-bie-emergency-open]');
            if (emergencyBtn) {
                event.preventDefault();
                if (!emergencyModal) {
                    emergencyModal = buildFocusTrapModal({
                        id: 'tpl-bie-emergency',
                        title: 'Protocolo ante emergencia psicológica',
                        body: '<p class="bie-modal__lead">Las emergencias psicológicas dentro del campus se atienden de inmediato y no requieren cita previa.</p>' +
                            '<ul class="bie-steps">' +
                                '<li class="bie-step bie-step--urgent">' +
                                    '<span class="bie-step__icon"><span class="material-symbols-outlined" aria-hidden="true">emergency_home</span></span>' +
                                    '<div><p>Acude o acompaña a la persona al Decanato de Bienestar Estudiantil (Edificio 8, primera planta) o comunícate con Seguridad del campus.</p>' +
                                    '<a class="bie-step__action" href="tel:+18095626601"><span class="material-symbols-outlined" aria-hidden="true">call</span>809-562-6601 · ext. 1122 / 1119</a></div>' +
                                '</li>' +
                                '<li class="bie-step">' +
                                    '<span class="bie-step__icon"><span class="material-symbols-outlined" aria-hidden="true">health_and_safety</span></span>' +
                                    '<div><p>Fuera del horario universitario o ante riesgo vital inmediato, contacta al Sistema Nacional de Atención a Emergencias 9-1-1.</p></div>' +
                                '</li>' +
                            '</ul>'
                    });
                }
                emergencyModal.open();
                return;
            }

            var detailBtn = event.target.closest('[data-bst-detail-demo]');
            if (detailBtn) {
                var info = DETAIL_DEMOS[detailBtn.getAttribute('data-bst-detail-demo')];
                if (!info) return;
                if (!detailModal) {
                    detailModal = buildFocusTrapModal({
                        id: 'tpl-bie-detail',
                        title: info.title,
                        body: info.body
                    });
                }
                detailModal.open(info.title, info.body);
            }
        });
    }

    /* ========================================
       FORMULARIOS INSTITUCIONALES (DEMO)
       Sin envío real ni almacenamiento de datos personales
       ======================================== */

    function initCatalogBieForm() {
        var form = document.querySelector('[data-tpl-bie-form]');
        if (!form) return;

        var status = form.querySelector('[data-form-status]');

        form.addEventListener('submit', function (event) {
            event.preventDefault();
            var isValid = true;

            if (window.formFunctions && window.formFunctions.validateForm) {
                isValid = window.formFunctions.validateForm(form).isValid;
            }

            var consent = form.querySelector('[name="consentimiento"]');
            if (consent && !consent.checked) {
                isValid = false;
            }

            if (!status) return;
            status.classList.add('is-visible');

            if (!isValid) {
                status.className = 'bst-form__status bst-form__status--info is-visible';
                status.innerHTML = '<span class="material-symbols-outlined" aria-hidden="true">error</span><span>Revisa los campos obligatorios y marca la casilla de autorización antes de continuar.</span>';
                return;
            }

            status.className = 'bst-form__status bst-form__status--info is-visible';
            status.innerHTML = '<span class="material-symbols-outlined" aria-hidden="true">pending</span><span><strong>[ENVÍO PENDIENTE DE CONEXIÓN]</strong> Validación completada en esta demostración: el formulario no envía datos hasta conectar el servicio institucional.</span>';
        });
    }

    function formatCedula(value) {
        var digits = String(value || '').replace(/\D/g, '').slice(0, 11);
        var parts = [];
        if (digits.length) parts.push(digits.slice(0, 3));
        if (digits.length > 3) parts.push(digits.slice(3, 10));
        if (digits.length > 10) parts.push(digits.slice(10));
        return parts.join('-');
    }

    function initCatalogUneForm() {
        var form = document.querySelector('[data-tpl-une-form]');
        if (!form) return;

        var subjectEl = document.querySelector('[data-tpl-une-subject]');
        var familyBox = form.querySelector('[data-tpl-une-family]');
        var cvLabel = form.querySelector('[data-tpl-cv-label]');
        var status = form.querySelector('[data-une-status]');
        var CEDULA_RX = /^\d{3}-\d{7}-\d{1}$/;
        var MAX_CV = 10 * 1024 * 1024;

        function setGroupError(groupName, message) {
            var group = form.querySelector('[data-une-group="' + groupName + '"]');
            if (!group) return;
            var err = group.querySelector('[data-une-error]');
            if (!err) return;
            err.textContent = message || '';
            err.classList.toggle('is-visible', Boolean(message));
        }

        function syncFormState() {
            var puesto = (form.puesto && form.puesto.value) || 'Puesto';
            var nombre = (form.nombre && form.nombre.value.trim()) || 'Nombre';
            if (subjectEl) {
                subjectEl.textContent = '[Vacante] ' + puesto + ' — ' + nombre;
            }

            var famChosen = form.querySelector('input[name="familiares"]:checked');
            var hasFamily = Boolean(famChosen && famChosen.value === 'si');
            if (familyBox) {
                familyBox.hidden = !hasFamily;
                familyBox.querySelectorAll('input').forEach(function (input) {
                    input.required = hasFamily;
                    input.disabled = !hasFamily;
                    if (!hasFamily) input.value = '';
                });
            }
        }

        form.addEventListener('input', function (event) {
            if (event.target && event.target.name === 'cedula') {
                var formatted = formatCedula(event.target.value);
                if (event.target.value !== formatted) event.target.value = formatted;
            }
            syncFormState();
        });

        form.addEventListener('change', function (event) {
            if (event.target && event.target.name === 'cv' && cvLabel) {
                var file = event.target.files && event.target.files[0];
                cvLabel.textContent = file
                    ? 'Archivo seleccionado: ' + file.name + ' (' + (file.size / (1024 * 1024)).toFixed(2) + ' MB)'
                    : 'Máximo 10 MB · Formato .pdf';
            }
            syncFormState();
        });

        form.addEventListener('submit', function (event) {
            event.preventDefault();
            var ok = true;

            if (window.formFunctions && window.formFunctions.validateForm) {
                ok = window.formFunctions.validateForm(form).isValid;
            }

            var cedula = form.querySelector('[name="cedula"]');
            if (cedula && (!CEDULA_RX.test(cedula.value))) {
                ok = false;
                if (window.formFunctions && window.formFunctions.showFieldError) {
                    window.formFunctions.showFieldError(cedula, 'Usa el formato 000-0000000-0.');
                }
            }

            var famChosen = form.querySelector('input[name="familiares"]:checked');
            if (!famChosen) {
                ok = false;
                setGroupError('familiares', 'Selecciona una opción.');
            } else {
                setGroupError('familiares', '');
            }

            var consent = form.querySelector('[name="consentimiento"]');
            if (!consent || !consent.checked) {
                ok = false;
                setGroupError('consentimiento', 'Debes aceptar la política para continuar.');
            } else {
                setGroupError('consentimiento', '');
            }

            var cvInput = form.querySelector('[name="cv"]');
            var file = cvInput && cvInput.files && cvInput.files[0];
            if (!file) {
                ok = false;
                if (cvInput && window.formFunctions && window.formFunctions.showFieldError) {
                    window.formFunctions.showFieldError(cvInput, 'Adjunta un archivo PDF de prueba.');
                }
            } else {
                var isPdf = file.type === 'application/pdf' || /\.pdf$/i.test(file.name);
                if (!isPdf || file.size > MAX_CV) {
                    ok = false;
                    if (window.formFunctions && window.formFunctions.showFieldError) {
                        window.formFunctions.showFieldError(cvInput, !isPdf ? 'Solo se admiten archivos PDF.' : 'El PDF supera los 10 MB.');
                    }
                } else if (window.formFunctions && window.formFunctions.clearFieldError) {
                    window.formFunctions.clearFieldError(cvInput);
                }
            }

            if (!status) return;
            if (!ok) {
                status.className = 'une-status une-status--info is-visible';
                status.innerHTML = '<span class="material-symbols-outlined" aria-hidden="true">info</span><span>Completa los campos requeridos con formato válido antes de simular el envío.</span>';
                return;
            }

            var subjectText = subjectEl ? subjectEl.textContent : '';
            status.className = 'une-status une-status--success is-visible';
            status.innerHTML = '<span class="material-symbols-outlined" aria-hidden="true">science</span><span><strong>Simulación registrada, sin envío.</strong> Asunto clasificado como «' +
                escapeHtml(subjectText) + '». No se envió ni almacenó ningún documento.</span>';
        });

        syncFormState();
    }

    /* ========================================
       PORTAL INSTITUCIONAL (web-* · unphu.edu.do)
       Visor rotativo del hero + modales editorial y biográfico
       ======================================== */

    function initWebShowcase() {
        var showcases = document.querySelectorAll('[data-web-showcase]');
        var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

        showcases.forEach(function (showcase) {
            var slides = Array.prototype.slice.call(showcase.querySelectorAll('.web-hero__slide'));
            var dots = Array.prototype.slice.call(showcase.querySelectorAll('[data-web-dot]'));
            if (slides.length < 2) return;

            var current = 0;

            function activate(index) {
                current = (index + slides.length) % slides.length;
                slides.forEach(function (slide, idx) {
                    slide.classList.toggle('is-active', idx === current);
                });
                dots.forEach(function (dot, idx) {
                    var active = idx === current;
                    dot.classList.toggle('is-active', active);
                    dot.setAttribute('aria-selected', active ? 'true' : 'false');
                });
            }

            dots.forEach(function (dot) {
                dot.addEventListener('click', function () {
                    var idx = parseInt(dot.getAttribute('data-web-dot'), 10);
                    if (!isNaN(idx)) activate(idx);
                });
            });

            if (!reduceMotion) {
                window.setInterval(function () {
                    activate(current + 1);
                }, 4500);
            }
        });
    }

    function initWebModals() {
        var lastTrigger = null;

        function closeBackdrop(backdrop) {
            if (!backdrop || backdrop.hidden) return;
            backdrop.hidden = true;
            document.body.style.overflow = '';
            if (lastTrigger && typeof lastTrigger.focus === 'function') {
                lastTrigger.focus();
            }
            lastTrigger = null;
        }

        function openBackdrop(backdrop, trigger) {
            if (!backdrop) return;
            lastTrigger = trigger || document.activeElement;
            backdrop.hidden = false;
            document.body.style.overflow = 'hidden';
            var closeBtn = backdrop.querySelector('[data-web-modal-close]');
            if (closeBtn) closeBtn.focus();
        }

        document.querySelectorAll('[data-web-modal-open]').forEach(function (btn) {
            btn.addEventListener('click', function () {
                var targetId = btn.getAttribute('data-web-modal-open');
                openBackdrop(document.getElementById(targetId), btn);
            });
        });

        var execModal = document.getElementById('tpl-web-exec-modal');
        if (execModal) {
            var photoEl = document.getElementById('tpl-web-exec-photo');
            var nameEl = document.getElementById('tpl-web-exec-name');
            var roleEl = document.getElementById('tpl-web-exec-role');
            var bioEl = document.getElementById('tpl-web-exec-bio');

            document.querySelectorAll('[data-web-exec-open]').forEach(function (card) {
                card.addEventListener('click', function () {
                    var name = card.getAttribute('data-exec-name') || '';
                    var role = card.getAttribute('data-exec-role') || '';
                    var photo = card.getAttribute('data-exec-photo') || '';
                    var bio = card.getAttribute('data-exec-bio') || '';

                    if (nameEl) nameEl.textContent = name;
                    if (roleEl) roleEl.textContent = role;
                    if (bioEl) bioEl.textContent = bio;
                    if (photoEl && photo) {
                        photoEl.src = photo;
                        photoEl.alt = name;
                    }
                    openBackdrop(execModal, card);
                });
            });
        }

        document.querySelectorAll('.web-modal-backdrop').forEach(function (backdrop) {
            backdrop.addEventListener('click', function (event) {
                if (event.target === backdrop) {
                    closeBackdrop(backdrop);
                }
            });
            backdrop.querySelectorAll('[data-web-modal-close]').forEach(function (btn) {
                btn.addEventListener('click', function () {
                    closeBackdrop(backdrop);
                });
            });
        });

        document.addEventListener('keydown', function (event) {
            if (event.key !== 'Escape') return;
            document.querySelectorAll('.web-modal-backdrop:not([hidden])').forEach(function (backdrop) {
                closeBackdrop(backdrop);
            });
        });
    }

    function init() {
        renderGrid();
        initSearch();
        initFilters();
        initPagination();
        initModals();
        initCarousel();
        initMicrositeNav();
        initServiceTabs();
        initTrackTabs();
        initPillarTabs();
        initFaqAccordions();
        initAlliesCarousels();
        initSnapCarousels();
        initDirectoryDemo();
        initDestinationsDemo();
        initSpeechDialog();
        initBieModals();
        initCatalogBieForm();
        initCatalogUneForm();
        initWebShowcase();
        initWebModals();
        initActions();
        console.log('Catálogo de componentes cargado correctamente');
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }

    window.templateLanding = {
        renderGrid: renderGrid,
        showToast: showToast,
        openModal: openModal,
        init: init
    };
})();
