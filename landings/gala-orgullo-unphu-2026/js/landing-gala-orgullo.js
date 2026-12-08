/**
 * Gala Orgullo UNPHU 2026
 * Render de pilares, programa, galería, videos y prensa.
 */
(function () {
    'use strict';

    var data = window.GALA_ORGULLO;
    var activeIndex = 0;

    function escapeHtml(value) {
        return String(value == null ? '' : value)
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;')
            .replace(/'/g, '&#39;');
    }

    function icon(name) {
        return '<span class="material-symbols-outlined" aria-hidden="true">' + escapeHtml(name) + '</span>';
    }

    function initials(name) {
        return String(name || '')
            .replace(/^(Dr\.|Dra\.)\s*/, '')
            .split(' ')
            .slice(0, 2)
            .map(function (part) { return part.charAt(0); })
            .join('')
            .toUpperCase();
    }

    function pad(number) {
        return String(number).padStart(2, '0');
    }

    function pending(label, iconName) {
        return '<p class="gol-pending">' + icon(iconName || 'schedule') +
            '<span>' + escapeHtml(label) + '</span></p>';
    }

    function honoreeCount(pillar) {
        return pillar.honorees.length;
    }

    function renderTabs() {
        return data.pillars.map(function (pillar, index) {
            var selected = index === activeIndex;
            return '<button type="button" class="gol-pill' + (selected ? ' is-selected' : '') + '" role="tab"' +
                ' id="gol-tab-' + index + '"' +
                ' aria-label="' + escapeHtml(pillar.numeral + '. ' + pillar.title) + '"' +
                ' aria-selected="' + (selected ? 'true' : 'false') + '"' +
                ' aria-controls="gol-panel"' +
                ' tabindex="' + (selected ? '0' : '-1') + '">' +
                '<span class="gol-pill__numeral">' + escapeHtml(pillar.numeral) + '</span>' +
                '<span>' + escapeHtml(pillar.title) + '</span>' +
                '</button>';
        }).join('');
    }

    function renderHonoree(honoree, pillar) {
        var speaker = honoree.isSpeaker
            ? '<span class="gol-tag gol-tag--speaker">' + icon('campaign') + 'Palabras de los galardonados</span>'
            : '';

        return '<article class="gol-honoree">' +
            '<p class="gol-honoree__watermark" aria-hidden="true">' + escapeHtml(honoree.number) + '</p>' +
            '<div class="gol-honoree__identity">' +
                '<p class="gol-honoree__initials" aria-hidden="true">' + escapeHtml(initials(honoree.name)) + '</p>' +
                '<p class="gol-honoree__index">Galardonado ' + escapeHtml(pad(honoree.number)) + '</p>' +
            '</div>' +
            '<h3 class="gol-honoree__name">' + escapeHtml(honoree.name) + '</h3>' +
            '<p class="gol-honoree__desc">' + escapeHtml(honoree.description) + '</p>' +
            '<div class="gol-honoree__meta">' +
                '<span class="gol-tag">' + icon('workspace_premium') + escapeHtml(pillar.title) + '</span>' +
                speaker +
            '</div>' +
            '</article>';
    }

    function renderPanel(pillar) {
        var countLabel = honoreeCount(pillar) === 1 ? '1 galardonado' : honoreeCount(pillar) + ' galardonados';
        var media = pillar.video
            ? '<iframe src="https://www.youtube.com/embed/' + escapeHtml(pillar.video) + '" title="' + escapeHtml(pillar.title) + '" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen loading="lazy"></iframe>'
            : '<img src="' + escapeHtml(pillar.still) + '" alt="Imagen de referencia del pilar ' + escapeHtml(pillar.numeral) + ': ' + escapeHtml(pillar.title) + '. El video aún no está publicado." width="1400" height="788" loading="lazy" decoding="async">' +
                '<figcaption>' +
                    '<span class="gol-still__numeral" aria-hidden="true">' + escapeHtml(pillar.numeral) + '</span>' +
                    '<span class="gol-still__kicker">Pilar ' + escapeHtml(pillar.numeral) + ' · ' + escapeHtml(countLabel) + '</span>' +
                    '<span class="gol-still__title">' + escapeHtml(pillar.title) + '</span>' +
                    pending('Próximamente') +
                '</figcaption>';

        return '<div class="gol-panel__intro">' +
            '<p class="gol-panel__summary">' + escapeHtml(pillar.summary) + '</p>' +
            '<p class="gol-panel__presenter">Entrega: ' + escapeHtml(pillar.presenter) + '</p>' +
            '</div>' +
            '<figure class="gol-still">' + media + '</figure>' +
            '<div class="gol-honoree-grid">' +
                pillar.honorees.map(function (honoree) { return renderHonoree(honoree, pillar); }).join('') +
            '</div>';
    }

    function renderPillars(focusTab) {
        var root = document.getElementById('gol-pillars');
        if (!root || !data) return;

        var pillar = data.pillars[activeIndex];
        root.innerHTML =
            '<div class="gol-pill-list" role="tablist" aria-label="Pilares de los galardonados">' + renderTabs() + '</div>' +
            '<div class="gol-panel" role="tabpanel" id="gol-panel" aria-labelledby="gol-tab-' + activeIndex + '" tabindex="0">' +
                renderPanel(pillar) +
            '</div>';

        bindTabs(focusTab);
    }

    function selectPillar(index, focusTab) {
        activeIndex = index;
        renderPillars(focusTab);
    }

    function bindTabs(focusTab) {
        var tabs = Array.prototype.slice.call(document.querySelectorAll('#gol-pillars [role="tab"]'));
        tabs.forEach(function (tab, index) {
            tab.addEventListener('click', function () {
                selectPillar(index, false);
            });
            tab.addEventListener('keydown', function (event) {
                var next = null;
                if (event.key === 'ArrowRight' || event.key === 'ArrowDown') {
                    next = (index + 1) % tabs.length;
                } else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') {
                    next = (index - 1 + tabs.length) % tabs.length;
                } else if (event.key === 'Home') {
                    next = 0;
                } else if (event.key === 'End') {
                    next = tabs.length - 1;
                }
                if (next === null) return;
                event.preventDefault();
                selectPillar(next, true);
            });
        });

        if (focusTab) {
            var selected = document.getElementById('gol-tab-' + activeIndex);
            if (selected) selected.focus();
        }
    }

    function renderProgram() {
        var root = document.getElementById('gol-program');
        if (!root || !data) return;

        root.innerHTML = '<ol class="gol-program">' + data.pillars.map(function (pillar) {
            var people = pillar.honorees.map(function (honoree) {
                return '<li><span class="gol-program__num">' + escapeHtml(honoree.number) + '</span>' +
                    '<span>' + escapeHtml(honoree.name) + '</span></li>';
            }).join('');

            return '<li class="gol-program__pillar">' +
                '<span class="gol-program__mark" aria-hidden="true">' + escapeHtml(pillar.numeral) + '</span>' +
                '<div class="gol-program__card">' +
                    '<div class="gol-program__head">' +
                        '<h3 class="gol-program__title">' + escapeHtml(pillar.title) + '</h3>' +
                    '</div>' +
                    '<p class="gol-program__presenter">Entrega: ' + escapeHtml(pillar.presenter) + '</p>' +
                    '<ol class="gol-program__people">' + people + '</ol>' +
                '</div>' +
            '</li>';
        }).join('') + '</ol>';
    }

    function renderGallery() {
        var root = document.getElementById('gol-gallery');
        if (!root || !data) return;

        root.innerHTML = data.gallery.map(function (item) {
            if (!item.src) {
                var action = item.href
                    ? '<a class="gol-btn gol-btn--primary" href="' + escapeHtml(item.href) + '" target="_blank" rel="noopener noreferrer">' +
                        '<span>' + escapeHtml(item.label || 'Ver más fotos') + '</span>' +
                        icon('open_in_new') +
                    '</a>'
                    : pending(item.pendingLabel || 'Más fotos pronto');
                return '<div class="gol-gallery__pending">' + action + '</div>';
            }

            var featured = item.featured ? ' gol-gallery__item--feature' : '';
            return '<figure class="gol-gallery__item' + featured + '">' +
                '<img src="' + escapeHtml(item.src) + '" alt="' + escapeHtml(item.alt || 'Momento de la Gala Orgullo UNPHU') + '" width="1600" height="1600" loading="lazy" decoding="async">' +
                '</figure>';
        }).join('');
    }

    function renderVideoCard(item) {
        var media = item.url
            ? '<iframe src="' + escapeHtml(item.url) + '" title="' + escapeHtml(item.title) + '" loading="lazy" allowfullscreen></iframe>'
            : '<img src="' + escapeHtml(item.image) + '" alt="" width="1400" height="788" loading="lazy" decoding="async">';
        var mark = item.mark
            ? '<span class="gol-video__mark" aria-hidden="true">' + escapeHtml(item.mark) + '</span>'
            : '';
        var status = item.url
            ? ''
            : '<p class="gol-pending gol-video__status">' + icon('schedule') +
                '<span>' + escapeHtml(item.status || 'Próximamente') + '</span></p>';

        return '<article class="gol-video' + (item.url ? ' gol-video--live' : '') + '">' +
            '<div class="gol-video__media">' + media + mark + '</div>' +
            status +
            '<div class="gol-video__body">' +
                '<p class="gol-video__tag">' + escapeHtml(item.tag) + '</p>' +
                '<h3 class="gol-video__title">' + escapeHtml(item.title) + '</h3>' +
            '</div>' +
        '</article>';
    }

    function renderVideos() {
        var featured = document.getElementById('gol-videos-featured');
        var byPillar = document.getElementById('gol-videos-pillars');
        if (!data) return;

        if (featured) {
            featured.innerHTML = data.videos.map(renderVideoCard).join('');
        }

        if (byPillar) {
            byPillar.innerHTML = data.pillars.map(function (pillar) {
                return renderVideoCard({
                    title: pillar.title,
                    tag: 'Pilar ' + pillar.numeral + ' · ' + honoreeCount(pillar) + ' galardonados',
                    image: pillar.still,
                    url: pillar.video ? 'https://www.youtube.com/embed/' + pillar.video : null,
                    status: 'Próximamente',
                    mark: pillar.video ? '' : pillar.numeral
                });
            }).join('');
        }
    }

    function renderPress() {
        var root = document.getElementById('gol-press');
        if (!root || !data) return;

        root.innerHTML = data.press.map(function (item) {
            var cover = item.image
                ? '<img class="gol-press__cover" src="' + escapeHtml(item.image) + '" alt="" width="1200" height="675" loading="lazy" decoding="async" referrerpolicy="no-referrer">'
                : '';
            var body = '<div class="gol-press__body">' +
                '<p class="gol-press__outlet">' + escapeHtml(item.outlet) + '</p>' +
                '<h3 class="gol-press__title">' + escapeHtml(item.title) + '</h3>' +
                (item.url
                    ? '<a class="gol-press__link" href="' + escapeHtml(item.url) + '" target="_blank" rel="noopener noreferrer">Leer nota ' + icon('arrow_forward') + '</a>'
                    : pending(item.status || 'Enlace próximamente', 'link_off')) +
                '</div>';

            return '<article class="gol-press">' + cover + body + '</article>';
        }).join('');
    }

    function countHonorees() {
        if (!data) return 0;
        return data.pillars.reduce(function (total, pillar) {
            return total + pillar.honorees.length;
        }, 0);
    }

    function init() {
        if (!data) return;
        if (countHonorees() !== 18) {
            console.warn('Gala Orgullo: se esperaban 18 galardonados y hay ' + countHonorees() + '.');
        }
        renderPillars(false);
        renderProgram();
        renderGallery();
        renderVideos();
        renderPress();
        initSpeeches();
    }

    function initSpeeches() {
        var dialog = document.getElementById('gol-speech-dialog');
        var title = document.getElementById('gol-dialog-title');
        var role = document.getElementById('gol-dialog-role');
        var body = document.getElementById('gol-dialog-body');
        if (!dialog || !title || !role || !body) return;

        document.addEventListener('click', function (event) {
            var opener = event.target.closest('[data-gol-speech]');
            if (!opener) return;
            var source = document.getElementById('gol-speech-source-' + opener.getAttribute('data-gol-speech'));
            if (!source) return;
            title.textContent = source.getAttribute('data-title') || '';
            role.textContent = source.getAttribute('data-role') || '';
            body.innerHTML = source.innerHTML;
            if (typeof dialog.showModal === 'function') dialog.showModal();
        });

        dialog.addEventListener('click', function (event) {
            if (event.target === dialog || event.target.closest('[data-gol-dialog-close]')) dialog.close();
        });
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();
