/**
 * Docente UNPHU
 *
 * Interacciones:
 * - Acordeones accesibles en Preguntas frecuentes ([data-accordion])
 * - Pestañas accesibles en Vida universitaria ([data-life-tabs])
 * - Modal accesible del Diplomado Modelo Educativo UNPHU y Modelo Educativo en síntesis ([data-dcu-modal-open])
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

    function initModals() {
        var openers = document.querySelectorAll('[data-dcu-modal-open]');
        if (!openers.length) return;

        openers.forEach(function (opener) {
            var modalId = opener.getAttribute('data-dcu-modal-open');
            var dialog = modalId ? document.getElementById(modalId) : null;
            if (!dialog) return;

            var lastFocused = null;
            var closeButtons = dialog.querySelectorAll('[data-dcu-modal-close]');
            var modalTabs = dialog.querySelectorAll('[data-modal-tab]');
            var modalPanels = dialog.querySelectorAll('[data-modal-panel]');
            var notice = dialog.querySelector('[data-dcu-modal-notice]');

            function activateModalTab(name) {
                modalTabs.forEach(function (tab) {
                    var active = tab.getAttribute('data-modal-tab') === name;
                    tab.classList.toggle('is-active', active);
                    tab.setAttribute('aria-selected', active ? 'true' : 'false');
                    tab.tabIndex = active ? 0 : -1;
                });

                modalPanels.forEach(function (panel) {
                    panel.hidden = panel.getAttribute('data-modal-panel') !== name;
                });
            }

            opener.addEventListener('click', function () {
                lastFocused = document.activeElement;
                if (notice) {
                    notice.hidden = true;
                    notice.textContent = '';
                }
                if (typeof dialog.showModal === 'function') {
                    dialog.showModal();
                } else {
                    dialog.setAttribute('open', '');
                }
                document.body.style.overflow = 'hidden';
            });

            closeButtons.forEach(function (btn) {
                btn.addEventListener('click', function () {
                    if (typeof dialog.close === 'function') {
                        dialog.close();
                    } else {
                        dialog.removeAttribute('open');
                        document.body.style.overflow = '';
                        if (lastFocused && typeof lastFocused.focus === 'function') {
                            lastFocused.focus();
                        }
                    }
                });
            });

            dialog.addEventListener('click', function (event) {
                if (event.target === dialog && typeof dialog.close === 'function') {
                    dialog.close();
                }
            });

            dialog.addEventListener('close', function () {
                document.body.style.overflow = '';
                if (lastFocused && typeof lastFocused.focus === 'function') {
                    lastFocused.focus();
                }
            });

            modalTabs.forEach(function (tab) {
                tab.addEventListener('click', function () {
                    activateModalTab(tab.getAttribute('data-modal-tab'));
                });

                tab.addEventListener('keydown', function (event) {
                    var keys = ['ArrowLeft', 'ArrowRight', 'Home', 'End'];
                    if (keys.indexOf(event.key) === -1) return;

                    event.preventDefault();
                    var list = Array.prototype.slice.call(modalTabs);
                    var index = list.indexOf(tab);
                    var nextIndex = index;

                    if (event.key === 'ArrowRight') nextIndex = (index + 1) % list.length;
                    if (event.key === 'ArrowLeft') nextIndex = (index - 1 + list.length) % list.length;
                    if (event.key === 'Home') nextIndex = 0;
                    if (event.key === 'End') nextIndex = list.length - 1;

                    list[nextIndex].focus();
                    activateModalTab(list[nextIndex].getAttribute('data-modal-tab'));
                });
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
                var message = label + ': enlace oficial pendiente de configurar.';
                var parentDialog = link.closest('dialog[open]');
                var modalNotice = parentDialog ? parentDialog.querySelector('[data-dcu-modal-notice]') : null;

                if (modalNotice) {
                    modalNotice.textContent = message;
                    modalNotice.hidden = false;
                } else {
                    showToast(message);
                }
            });
        });
    }

    function init() {
        initAccordion();
        initLifeTabs();
        initModals();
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
