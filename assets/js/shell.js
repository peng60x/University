/**
 * Shared HTML shell injector — Università di Verona.
 * Elimina la duplicazione di skip-link, topbar, footer del TOC e paginazione
 * tra index.html e tutte le pagine dei corsi.
 * Richiede catalog.js caricato prima e viene eseguito prima di core.js.
 */
(function () {
  'use strict';

  var catalog = window.LEZIONI_CATALOG;
  var body = document.body;
  if (!body) return;

  var root = body.getAttribute('data-root') || '';
  var courseId = body.getAttribute('data-course-id') || '';
  var lessonId = body.getAttribute('data-lesson-id') || '';
  var isLesson = Boolean(lessonId);

  function esc(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function findCourseAndLessons(cid, lid) {
    var res = { course: null, module: null, lesson: null, prev: null, next: null };
    if (!catalog || !Array.isArray(catalog.courses)) return res;

    var course = null;
    for (var i = 0; i < catalog.courses.length; i++) {
      if (catalog.courses[i].id === cid) {
        course = catalog.courses[i];
        break;
      }
    }
    if (!course) return res;
    res.course = course;

    var flat = [];
    (course.modules || []).forEach(function (mod) {
      (mod.lessons || []).forEach(function (l) {
        if (l.status === 'available' && l.href) {
          flat.push({ mod: mod, lesson: l });
        }
      });
    });

    for (var j = 0; j < flat.length; j++) {
      if (flat[j].lesson.id === lid) {
        res.module = flat[j].mod;
        res.lesson = flat[j].lesson;
        res.prev = j > 0 ? flat[j - 1].lesson : null;
        res.next = j < flat.length - 1 ? flat[j + 1].lesson : null;
        break;
      }
    }
    return res;
  }

  var ctx = findCourseAndLessons(courseId, lessonId);
  var siteTitle = (catalog && catalog.siteTitle) || 'Università di Verona';
  var siteShort = (catalog && catalog.siteShort) || 'UV';
  var sidebarTarget = isLesson ? 'lesson-toc' : 'app-sidebar';

  var SVG_SIDEBAR =
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
    '<rect x="3" y="4" width="18" height="16" rx="2"></rect>' +
    '<path d="M9 4v16"></path>' +
    '</svg>';

  var SVG_SEARCH =
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
    '<circle cx="11" cy="11" r="7"></circle>' +
    '<path d="M21 21l-4.35-4.35"></path>' +
    '</svg>';

  var SVG_FS =
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
    '<path d="M8 3H5a2 2 0 0 0-2 2v3M21 8V5a2 2 0 0 0-2-2h-3M3 16v3a2 2 0 0 0 2 2h3M16 21h3a2 2 0 0 0 2-2v-3"></path>' +
    '</svg>';

  var SVG_MOON =
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
    '<path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path>' +
    '</svg>';

  // 0. Global shared SVG arrow markers (must NOT use display:none)
  if (!document.getElementById('global-svg-defs')) {
    body.insertAdjacentHTML(
      'afterbegin',
      '<svg id="global-svg-defs" width="0" height="0" aria-hidden="true" style="position:absolute;width:0;height:0;overflow:hidden;pointer-events:none">' +
      '<defs>' +
      '<marker id="ah-main" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">' +
      '<path d="M1 1.5L9 5L1 8.5" fill="none" stroke="var(--border-bright)" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>' +
      '</marker>' +
      '<marker id="ah-accent" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">' +
      '<path d="M1 1.5L9 5L1 8.5" fill="none" stroke="var(--accent)" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>' +
      '</marker>' +
      '<marker id="ah-ok" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">' +
      '<path d="M1 1.5L9 5L1 8.5" fill="none" stroke="var(--ok)" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>' +
      '</marker>' +
      '<marker id="ah-risk" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">' +
      '<path d="M1 1.5L9 5L1 8.5" fill="none" stroke="var(--risk)" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>' +
      '</marker>' +
      '</defs>' +
      '</svg>'
    );
  }

  // 1. Skip-link
  if (!document.querySelector('.skip-link')) {
    body.insertAdjacentHTML(
      'afterbegin',
      '<a class="skip-link" href="#main-content">Vai al contenuto principale</a>'
    );
  }

  // 2. Unified Topbar
  if (!document.querySelector('header.topbar')) {
    var crumbHtml = '';
    if (isLesson) {
      var courseName = ctx.course ? (ctx.course.shortTitle || ctx.course.title) : courseId;
      var courseUrl = root + 'index.html' + (courseId ? '?course=' + encodeURIComponent(courseId) : '');
      var lessonLabel = ctx.lesson
        ? ctx.lesson.code + ' ' + ctx.lesson.title
        : (body.getAttribute('data-crumb') || lessonId);
      crumbHtml =
        '<span class="topbar-sep" aria-hidden="true">/</span>' +
        '<a class="topbar-crumb-link" href="' + esc(courseUrl) + '">' + esc(courseName) + '</a>' +
        '<span class="topbar-sep" aria-hidden="true">/</span>' +
        '<span class="topbar-crumb">' + esc(lessonLabel) + '</span>';
    } else {
      crumbHtml =
        '<span class="topbar-sep" aria-hidden="true">/</span>' +
        '<span class="topbar-crumb" id="topbar-crumb">Indice dei corsi</span>';
    }

    var progressHtml = isLesson
      ? '<div class="topbar-progress" aria-hidden="true"><span></span></div>'
      : '';

    var topbarHtml =
      '<header class="topbar">' +
      '<div class="topbar-left">' +
      '<button type="button" class="icon-btn sidebar-toggle-btn" id="sidebar-toggle" aria-expanded="true" aria-controls="' + esc(sidebarTarget) + '" aria-label="Nascondi barra laterale" title="Nascondi barra laterale">' +
      SVG_SIDEBAR +
      '</button>' +
      '<a class="brand" href="' + esc(root + 'index.html') + '">' +
      '<span class="brand-mark" aria-hidden="true">' + esc(siteShort) + '</span>' +
      '<span>' + esc(siteTitle) + '</span>' +
      '</a>' +
      crumbHtml +
      '</div>' +
      '<div class="topbar-right">' +
      '<button type="button" class="icon-btn search-toggle-btn" id="search-toggle" aria-haspopup="dialog" aria-controls="global-search-modal" aria-label="Ricerca globale (Ctrl+K)" title="Ricerca globale (Ctrl+K)">' +
      SVG_SEARCH +
      '<span class="btn-text">Cerca</span>' +
      '<kbd class="kbd-hint" id="search-kbd-hint">Ctrl K</kbd>' +
      '</button>' +
      '<button type="button" class="icon-btn" id="fullscreen-toggle" aria-pressed="false" aria-label="Attiva schermo intero" title="Attiva schermo intero">' +
      SVG_FS +
      '<span class="btn-text" id="fullscreen-label">Schermo intero</span>' +
      '</button>' +
      '<button type="button" class="icon-btn" id="theme-toggle" aria-pressed="false" aria-label="Passa al tema scuro" title="Passa al tema scuro">' +
      SVG_MOON +
      '<span class="btn-text" id="theme-label">Scuro</span>' +
      '</button>' +
      '</div>' +
      progressHtml +
      '</header>';

    var skipEl = document.querySelector('.skip-link');
    if (skipEl) {
      skipEl.insertAdjacentHTML('afterend', topbarHtml);
    } else {
      body.insertAdjacentHTML('afterbegin', topbarHtml);
    }
  }

  // 3. Lesson TOC footer (course navigator + back link + slide ref)
  if (isLesson) {
    var toc = document.getElementById('lesson-toc');
    if (toc && !toc.querySelector('.toc-footer')) {
      var slidesText = (ctx.lesson && ctx.lesson.slides) || body.getAttribute('data-slides') || '';
      toc.insertAdjacentHTML(
        'beforeend',
        '<div class="toc-footer">' +
        '<div class="toc-course-nav" id="toc-course-nav"></div>' +
        '<a class="toc-back" href="' + esc(root + 'index.html') + '">← Tutti i corsi</a>' +
        (slidesText ? '<span>' + esc(slidesText) + '</span>' : '') +
        '</div>'
      );
    }

    // 4. Auto-generated Lesson Pager (prev / complete button / next)
    var mainEl = document.querySelector('main.lesson');
    if (mainEl && !mainEl.querySelector('.lesson-pager')) {
      var courseBackUrl = root + 'index.html' + (courseId ? '?course=' + encodeURIComponent(courseId) : '');
      var courseBackTitle = ctx.course ? (ctx.course.shortTitle || ctx.course.title) : 'Indice del corso';

      var prevHtml = ctx.prev
        ? '<a class="pager-link" href="' + esc(root + ctx.prev.href) + '">' +
          '<span class="pager-dir">← Unità precedente</span>' +
          '<span class="pager-title">' + esc(ctx.prev.code + ' ' + ctx.prev.title) + '</span>' +
          '</a>'
        : '<a class="pager-link" href="' + esc(courseBackUrl) + '">' +
          '<span class="pager-dir">← Torna a</span>' +
          '<span class="pager-title">' + esc(courseBackTitle) + '</span>' +
          '</a>';

      var nextHtml = ctx.next
        ? '<a class="pager-link pager-next" href="' + esc(root + ctx.next.href) + '">' +
          '<span class="pager-dir">Unità successiva →</span>' +
          '<span class="pager-title">' + esc(ctx.next.code + ' ' + ctx.next.title) + '</span>' +
          '</a>'
        : '';

      mainEl.insertAdjacentHTML(
        'beforeend',
        '<div class="lesson-pager">' +
        prevHtml +
        '<div class="ctrl-row">' +
        '<button type="button" class="btn btn-primary" id="mark-complete-btn" data-lesson-id="' + esc(lessonId) + '" aria-pressed="false">' +
        'Segna unità come completata' +
        '</button>' +
        nextHtml +
        '</div>' +
        '</div>'
      );
    }
  }
})();
