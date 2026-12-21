/**
 * Docente UNPHU
 *
 * Interacciones:
 * - Acordeones accesibles en Formación y desarrollo docente y Preguntas frecuentes ([data-accordion])
 * - Pestañas accesibles en Vida universitaria ([data-life-tabs])
 * - Aviso no intrusivo para enlaces institucionales pendientes de URL oficial ([data-pending-link])
 */
(function () {
    'use strict';

    var toastTimer = null;

    function showToast(message) {
        var toast = document.querySelector('[data-dcu-toast]');
        var text = document.querySelector('[data-dcu-toast-text]');
        if (!toast || !text) return;

        text.textContent = message;
        toast.hidden = false;

        if (toastTimer) {
            window.clearTimeout(toastTimer);
        }

        toastTimer = window.setTimeout(function () {
            toast.hidden = true;
            toastTimer = null;
        }, 4000);
    }

    function initAccordion() {
        var containers = document.querySelectorAll('[data-accordion]');
        if (!containers.length) return;

        containers.forEach(function (container) {
            var triggers = container.querySelectorAll('[data-accordion-trigger]');
            triggers.forEach(function (trigger) {
                trigger.addEventListener('click', function () {
                    var panelId = trigger.getAttribute('aria-controls');
                    var panel = panelId ? document.getElementById(panelId) : null;
                    if (!panel) return;

                    var isExpanded = trigger.getAttribute('aria-expanded') === 'true';
                    var nextExpanded = !isExpanded;
                    trigger.setAttribute('aria-expanded', nextExpanded ? 'true' : 'false');
                    panel.hidden = !nextExpanded;

                    var icon = trigger.querySelector('.dcu-dev-item__toggle-icon, .dcu-faq__icon');
                    if (icon) {
                        icon.textContent = nextExpanded ? 'remove' : 'add';
                    }
                });
            });
        });
    }

    function initLifeTabs() {
        var root = document.querySelector('[data-life-tabs]');
        if (!root) return;

        var tabs = root.querySelectorAll('[data-life-tab]');
        var panels = root.querySelectorAll('[data-life-panel]');
        if (!tabs.length || !panels.length) return;

        function activate(name) {
            tabs.forEach(function (tab) {
                var isActive = tab.getAttribute('data-life-tab') === name;
                tab.classList.toggle('is-active', isActive);
                tab.setAttribute('aria-selected', isActive ? 'true' : 'false');
                tab.tabIndex = isActive ? 0 : -1;
            });

            panels.forEach(function (panel) {
                var show = panel.getAttribute('data-life-panel') === name;
                panel.hidden = !show;
            });

            root.classList.toggle('dcu-life--noticias', name === 'noticias');
            root.classList.toggle('dcu-life--actividades', name === 'actividades');
        }

        tabs.forEach(function (tab) {
            tab.addEventListener('click', function () {
                activate(tab.getAttribute('data-life-tab'));
            });

            tab.addEventListener('keydown', function (event) {
                var keys = ['ArrowLeft', 'ArrowRight', 'Home', 'End'];
                if (keys.indexOf(event.key) === -1) return;

                event.preventDefault();
                var list = Array.prototype.slice.call(tabs);
                var index = list.indexOf(tab);
                var nextIndex = index;

                if (event.key === 'ArrowRight') nextIndex = (index + 1) % list.length;
                if (event.key === 'ArrowLeft') nextIndex = (index - 1 + list.length) % list.length;
                if (event.key === 'Home') nextIndex = 0;
                if (event.key === 'End') nextIndex = list.length - 1;

                list[nextIndex].focus();
                activate(list[nextIndex].getAttribute('data-life-tab'));
            });
        });
    }

    function initPendingLinks() {
        var links = document.querySelectorAll('[data-pending-link]');
        if (!links.length) return;

        links.forEach(function (link) {
            link.addEventListener('click', function (event) {
                if (link.getAttribute('href') !== '#pendiente') return;
                event.preventDefault();
                var label = link.getAttribute('data-pending-link') || 'Este recurso';
                showToast(label + ': enlace oficial pendiente de configurar.');
            });
        });
    }

    function init() {
        initAccordion();
        initLifeTabs();
        initPendingLinks();
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }

    window.docenteUnphuLanding = {
        init: init
    };
})();
