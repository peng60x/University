/**
 * Core condiviso per tutte le pagine — Università di Verona:
 * - Tema chiaro/scuro persistente (localStorage) con icona Sole/Luna
 * - Mostra/nascondi barra laterale sinistra (persistente desktop + drawer mobile)
 * - Schermo intero (Fullscreen API con fallback sicuro)
 * - Progresso di lettura nella topbar
 * - Evidenziazione collegata (data-ref) con delegazione eventi dinamica
 * - Scroll-spy dell'indice laterale (TOC) + navigatore unità del corso
 * - Stato di completamento unità con migrazione automatica chiavi legacy
 * - Helper quiz condiviso con punteggio e reset
 */
(function () {
  'use strict';

  var STORAGE_DONE = 'lezioni-completed';
  var STORAGE_SIDEBAR = 'lezioni-sidebar';
  var LEGACY_UNIT_MAP = {
    '01.1': 'programmazione-1/01.1',
    '01.2': 'programmazione-1/01.2',
    '01.3': 'programmazione-1/01.3',
    '01.4': 'programmazione-1/01.4'
  };

  var ICON_SUN =
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
    '<circle cx="12" cy="12" r="4"></circle>' +
    '<path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41"></path>' +
    '</svg>';

  var ICON_MOON =
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
    '<path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path>' +
    '</svg>';

  var ICON_FS_ENTER =
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
    '<path d="M8 3H5a2 2 0 0 0-2 2v3M21 8V5a2 2 0 0 0-2-2h-3M3 16v3a2 2 0 0 0 2 2h3M16 21h3a2 2 0 0 0 2-2v-3"></path>' +
    '</svg>';

  var ICON_FS_EXIT =
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
    '<path d="M8 3v3a2 2 0 0 1-2 2H3M21 8h-3a2 2 0 0 1-2-2V3M3 16h3a2 2 0 0 1 2 2v3M16 21v-3a2 2 0 0 1 2-2h3"></path>' +
    '</svg>';

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function migrateLegacyCompleted(map) {
    var changed = false;
    Object.keys(LEGACY_UNIT_MAP).forEach(function (legacyKey) {
      if (Object.prototype.hasOwnProperty.call(map, legacyKey)) {
        var newKey = LEGACY_UNIT_MAP[legacyKey];
        if (!map[newKey]) {
          map[newKey] = map[legacyKey];
        }
        delete map[legacyKey];
        changed = true;
      }
    });
    if (changed) {
      try {
        localStorage.setItem(STORAGE_DONE, JSON.stringify(map));
      } catch (e) {}
    }
    return map;
  }

  function getCompleted() {
    try {
      var raw = localStorage.getItem(STORAGE_DONE);
      var parsed = raw ? JSON.parse(raw) : {};
      if (!parsed || typeof parsed !== 'object') return {};
      return migrateLegacyCompleted(parsed);
    } catch (e) {
      return {};
    }
  }

  function setCompleted(lessonId, done) {
    try {
      var map = getCompleted();
      if (done) {
        map[lessonId] = new Date().toISOString();
      } else {
        delete map[lessonId];
      }
      localStorage.setItem(STORAGE_DONE, JSON.stringify(map));
    } catch (e) {}
  }

  function isCompleted(lessonId) {
    return Boolean(getCompleted()[lessonId]);
  }

  function initTheme() {
    var btn = document.getElementById('theme-toggle');
    if (!btn) return;

    function sync() {
      var dark = document.documentElement.getAttribute('data-theme') === 'dark';
      var nextLabel = dark ? 'Chiaro' : 'Scuro';
      btn.setAttribute('aria-pressed', String(dark));
      btn.setAttribute('aria-label', dark ? 'Passa al tema chiaro' : 'Passa al tema scuro');
      btn.title = dark ? 'Passa al tema chiaro' : 'Passa al tema scuro';
      var existingSvg = btn.querySelector('svg');
      if (existingSvg) {
        existingSvg.outerHTML = dark ? ICON_SUN : ICON_MOON;
      } else {
        btn.insertAdjacentHTML('afterbegin', dark ? ICON_SUN : ICON_MOON);
      }
      var label = document.getElementById('theme-label');
      if (label) label.textContent = nextLabel;
    }

    sync();

    var themeAnimTimer = null;
    btn.addEventListener('click', function () {
      var isDark = document.documentElement.getAttribute('data-theme') === 'dark';
      var next = isDark ? 'light' : 'dark';
      document.documentElement.classList.add('theme-anim');
      if (themeAnimTimer) clearTimeout(themeAnimTimer);
      document.documentElement.setAttribute('data-theme', next);
      try {
        localStorage.setItem('lezioni-theme', next);
      } catch (e) {}
      sync();
      themeAnimTimer = setTimeout(function () {
        document.documentElement.classList.remove('theme-anim');
        themeAnimTimer = null;
      }, 260);
    });
  }

  function initSidebar() {
    var btn = document.getElementById('sidebar-toggle');
    var sidebar = document.getElementById('app-sidebar') || document.getElementById('lesson-toc');
    if (!sidebar) return;

    var mq = window.matchMedia ? window.matchMedia('(max-width: 960px)') : null;
    var backdrop = document.getElementById('sidebar-backdrop');
    if (!backdrop) {
      backdrop = document.createElement('div');
      backdrop.className = 'sidebar-backdrop';
      backdrop.id = 'sidebar-backdrop';
      backdrop.setAttribute('aria-hidden', 'true');
      document.body.appendChild(backdrop);
    }

    function isMobile() {
      return mq ? mq.matches : window.innerWidth <= 960;
    }

    function syncAccessibility() {
      var hidden = isMobile() ? !sidebar.classList.contains('is-open') : isDesktopCollapsed();
      sidebar.setAttribute('aria-hidden', String(hidden));
      if ('inert' in sidebar) {
        sidebar.inert = hidden;
      }
    }

    function setMobileOpen(open) {
      sidebar.classList.toggle('is-open', open);
      backdrop.classList.toggle('is-open', open);
      document.body.classList.toggle('sidebar-drawer-open', open);
      syncButton();
      syncAccessibility();
    }

    function isDesktopCollapsed() {
      return document.documentElement.getAttribute('data-sidebar') === 'collapsed';
    }

    function setDesktopCollapsed(collapsed) {
      if (collapsed) {
        document.documentElement.setAttribute('data-sidebar', 'collapsed');
      } else {
        document.documentElement.removeAttribute('data-sidebar');
      }
      try {
        localStorage.setItem(STORAGE_SIDEBAR, collapsed ? 'collapsed' : 'open');
      } catch (e) {}
      syncButton();
      syncAccessibility();
    }

    function syncButton() {
      if (!btn) return;
      var expanded = isMobile() ? sidebar.classList.contains('is-open') : !isDesktopCollapsed();
      btn.setAttribute('aria-expanded', String(expanded));
      btn.setAttribute('aria-label', expanded ? 'Nascondi barra laterale' : 'Mostra barra laterale');
      btn.title = expanded ? 'Nascondi barra laterale' : 'Mostra barra laterale';
      btn.classList.toggle('is-active', expanded && isMobile());
    }

    syncButton();
    syncAccessibility();

    // Enable CSS transitions only after initial paint to avoid load flicker
    if (window.requestAnimationFrame) {
      window.requestAnimationFrame(function () {
        window.requestAnimationFrame(function () {
          document.documentElement.classList.add('sidebar-anim');
        });
      });
    } else {
      document.documentElement.classList.add('sidebar-anim');
    }

    if (btn) {
      btn.addEventListener('click', function () {
        if (isMobile()) {
          setMobileOpen(!sidebar.classList.contains('is-open'));
        } else {
          setDesktopCollapsed(!isDesktopCollapsed());
        }
      });
    }

    backdrop.addEventListener('click', function () {
      setMobileOpen(false);
    });

    sidebar.addEventListener('click', function (e) {
      var closeBtn = e.target.closest('[data-sidebar-close]');
      if (closeBtn) {
        if (isMobile()) {
          setMobileOpen(false);
        } else {
          setDesktopCollapsed(true);
        }
        return;
      }
      if (isMobile() && e.target.closest('a[href], [data-course-select]')) {
        setMobileOpen(false);
      }
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && isMobile() && sidebar.classList.contains('is-open')) {
        setMobileOpen(false);
        if (btn) btn.focus();
      }
    });

    function onViewportChange() {
      if (!isMobile() && sidebar.classList.contains('is-open')) {
        setMobileOpen(false);
      } else {
        syncButton();
        syncAccessibility();
      }
    }

    if (mq && typeof mq.addEventListener === 'function') {
      mq.addEventListener('change', onViewportChange);
    } else {
      window.addEventListener('resize', onViewportChange, { passive: true });
    }
  }

  function initFullscreen() {
    var btn = document.getElementById('fullscreen-toggle');
    if (!btn) return;

    var doc = document;
    var root = doc.documentElement;
    var supported = Boolean(
      doc.fullscreenEnabled ||
        doc.webkitFullscreenEnabled ||
        root.requestFullscreen ||
        root.webkitRequestFullscreen
    );

    if (!supported) {
      btn.hidden = true;
      return;
    }

    function getFsElement() {
      return doc.fullscreenElement || doc.webkitFullscreenElement || null;
    }

    function sync() {
      var active = Boolean(getFsElement());
      btn.setAttribute('aria-pressed', String(active));
      btn.setAttribute('aria-label', active ? 'Esci da schermo intero' : 'Attiva schermo intero');
      btn.title = active ? 'Esci da schermo intero' : 'Attiva schermo intero';
      var existingSvg = btn.querySelector('svg');
      if (existingSvg) {
        existingSvg.outerHTML = active ? ICON_FS_EXIT : ICON_FS_ENTER;
      } else {
        btn.insertAdjacentHTML('afterbegin', active ? ICON_FS_EXIT : ICON_FS_ENTER);
      }
      var label = document.getElementById('fullscreen-label');
      if (label) label.textContent = active ? 'Esci' : 'Schermo intero';
    }

    sync();

    btn.addEventListener('click', function () {
      try {
        if (getFsElement()) {
          var exitFn = doc.exitFullscreen || doc.webkitExitFullscreen;
          if (exitFn) {
            var exitRes = exitFn.call(doc);
            if (exitRes && typeof exitRes.catch === 'function') {
              exitRes.catch(function () {});
            }
          }
        } else {
          var reqFn = root.requestFullscreen || root.webkitRequestFullscreen;
          if (reqFn) {
            var reqRes = reqFn.call(root);
            if (reqRes && typeof reqRes.catch === 'function') {
              reqRes.catch(function () {});
            }
          }
        }
      } catch (e) {}
    });

    doc.addEventListener('fullscreenchange', sync);
    doc.addEventListener('webkitfullscreenchange', sync);
  }

  function initReadingProgress() {
    var bar = document.querySelector('.topbar-progress > span');
    if (!bar) return;

    function update() {
      var doc = document.documentElement;
      var max = doc.scrollHeight - window.innerHeight;
      var ratio = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
      bar.style.transform = 'scaleX(' + ratio.toFixed(4) + ')';
    }

    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update, { passive: true });
    update();
  }

  function initToc() {
    var toc = document.querySelector('.toc');
    if (!toc) return;

    var links = Array.prototype.slice.call(toc.querySelectorAll('ol a[href^="#"]'));
    var posEl = toc.querySelector('.toc-pos');

    var targets = links
      .map(function (a) {
        var id = a.getAttribute('href').slice(1);
        return { link: a, el: document.getElementById(id) };
      })
      .filter(function (x) {
        return x.el;
      });

    if (!targets.length) return;

    var lastActive = -1;

    function setActive(index) {
      if (index === lastActive) return;
      lastActive = index;
      targets.forEach(function (t, i) {
        t.link.classList.toggle('is-active', i === index);
      });
      if (posEl) posEl.textContent = (index + 1) + ' / ' + targets.length;

      var activeLink = targets[index] && targets[index].link;
      if (activeLink && toc.scrollHeight > toc.clientHeight) {
        var linkTop = activeLink.offsetTop;
        var linkBottom = linkTop + activeLink.offsetHeight;
        if (linkTop < toc.scrollTop + 40) {
          toc.scrollTop = Math.max(0, linkTop - 40);
        } else if (linkBottom > toc.scrollTop + toc.clientHeight - 40) {
          toc.scrollTop = linkBottom - toc.clientHeight + 40;
        }
      }
    }

    function computeActive() {
      var doc = document.documentElement;
      if (window.innerHeight + window.scrollY >= doc.scrollHeight - 4) {
        setActive(targets.length - 1);
        return;
      }
      var offset = window.scrollY + 140;
      var current = 0;
      for (var i = 0; i < targets.length; i++) {
        var top = targets[i].el.getBoundingClientRect().top + window.scrollY;
        if (top <= offset) {
          current = i;
        }
      }
      setActive(current);
    }

    computeActive();

    var ticking = false;
    window.addEventListener(
      'scroll',
      function () {
        if (ticking) return;
        ticking = true;
        window.requestAnimationFrame(function () {
          computeActive();
          ticking = false;
        });
      },
      { passive: true }
    );
  }

  function getJsonStore(key) {
    try {
      var raw = localStorage.getItem(key);
      var parsed = raw ? JSON.parse(raw) : {};
      return parsed && typeof parsed === 'object' ? parsed : {};
    } catch (e) {
      return {};
    }
  }

  function setJsonStore(key, obj) {
    try {
      localStorage.setItem(key, JSON.stringify(obj));
    } catch (e) {}
  }

  var SVG_CHEVRON =
    '<svg class="toc-mod-chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
    '<path d="M9 18l6-6-6-6"></path>' +
    '</svg>';

  var STORAGE_TOC_MODS = 'lezioni-toc-modules';

  function initLessonCourseNav() {
    var navContainer = document.getElementById('toc-course-nav');
    var catalog = window.LEZIONI_CATALOG;
    var courseId = document.body.getAttribute('data-course-id');
    var currentLessonId = document.body.getAttribute('data-lesson-id');
    var rootPrefix = document.body.getAttribute('data-root') || '';

    if (!navContainer || !catalog || !Array.isArray(catalog.courses) || !courseId) return;

    var course = null;
    for (var i = 0; i < catalog.courses.length; i++) {
      if (catalog.courses[i].id === courseId) {
        course = catalog.courses[i];
        break;
      }
    }
    if (!course) return;

    var completed = getCompleted();
    var modState = getJsonStore(STORAGE_TOC_MODS);
    var html = '<p class="label toc-course-lbl">' + escapeHtml(course.shortTitle || course.title) + '</p>';
    var hasAny = false;

    (course.modules || []).forEach(function (mod) {
      var lessons = (mod.lessons || []).filter(function (l) {
        return l.status === 'available' && l.href;
      });
      if (!lessons.length) return;
      hasAny = true;

      var containsCurrent = lessons.some(function (l) {
        return l.id === currentLessonId;
      });
      var key = course.id + '/' + mod.id;
      var isOpen = Object.prototype.hasOwnProperty.call(modState, key)
        ? Boolean(modState[key])
        : containsCurrent;

      html += '<div class="toc-mod-group' + (isOpen ? ' is-open' : '') + '" data-mod-key="' + escapeHtml(key) + '">';
      html +=
        '<button type="button" class="toc-mod-toggle" aria-expanded="' + String(isOpen) + '" title="' + escapeHtml(mod.code + ' — ' + mod.title) + '">' +
        SVG_CHEVRON +
        '<span class="toc-mod-title">' + escapeHtml('M' + mod.id + ' · ' + mod.title) + '</span>' +
        '<span class="toc-mod-count">' + lessons.length + '</span>' +
        '</button>';
      html += '<div class="toc-mod-body"><div class="toc-mod-inner"><ul class="toc-course-list">';

      lessons.forEach(function (l) {
        var isCurrent = l.id === currentLessonId;
        var isDone = Boolean(completed[l.id]);
        var cls = 'toc-course-link' + (isCurrent ? ' is-current' : '') + (isDone ? ' is-done' : '');
        html += '<li><a class="' + cls + '" href="' + escapeHtml(rootPrefix + l.href) + '"' + (isCurrent ? ' aria-current="page"' : '') + '>';
        html += '<span class="toc-unit-code">' + escapeHtml(l.code) + '</span>';
        html += '<span class="toc-unit-title">' + escapeHtml(l.title) + '</span>';
        if (isDone) {
          html += '<span class="toc-done-mark" title="Completata" aria-label="Completata">✓</span>';
        }
        html += '</a></li>';
      });

      html += '</ul></div></div></div>';
    });

    navContainer.innerHTML = hasAny ? html : '';

    if (!navContainer.getAttribute('data-mod-bound')) {
      navContainer.setAttribute('data-mod-bound', '1');
      navContainer.addEventListener('click', function (e) {
        var toggle = e.target.closest('.toc-mod-toggle');
        if (!toggle) return;
        var group = toggle.closest('.toc-mod-group');
        if (!group) return;
        var open = group.classList.toggle('is-open');
        toggle.setAttribute('aria-expanded', String(open));
        var state = getJsonStore(STORAGE_TOC_MODS);
        state[group.getAttribute('data-mod-key')] = open;
        setJsonStore(STORAGE_TOC_MODS, state);
      });
    }
  }

  function initLinkedRefs() {
    var activeKeys = [];

    function setHighlights(keys, active) {
      if (!keys || !keys.length) return;
      var els = document.querySelectorAll('[data-ref]');
      for (var i = 0; i < els.length; i++) {
        var el = els[i];
        var elKeys = (el.getAttribute('data-ref') || '').split(/\s+/);
        for (var j = 0; j < keys.length; j++) {
          if (elKeys.indexOf(keys[j]) !== -1) {
            el.classList.toggle('is-lit', active);
            break;
          }
        }
      }
    }

    function clearActive() {
      if (activeKeys.length) {
        setHighlights(activeKeys, false);
        activeKeys = [];
      }
    }

    function handleEnter(e) {
      var target = e.target.closest('.ref[data-ref], .node-group[data-ref], [data-ref-trigger]');
      if (!target) return;
      var attr = (target.getAttribute('data-ref') || target.getAttribute('data-ref-trigger') || '').trim();
      var keys = attr ? attr.split(/\s+/).filter(Boolean) : [];
      if (!keys.length) return;
      clearActive();
      activeKeys = keys;
      setHighlights(activeKeys, true);
    }

    function handleLeave(e) {
      var target = e.target.closest('.ref[data-ref], .node-group[data-ref], [data-ref-trigger]');
      if (!target) return;
      var related = e.relatedTarget;
      if (related && target.contains(related)) return;
      clearActive();
    }

    document.addEventListener('mouseover', handleEnter);
    document.addEventListener('mouseout', handleLeave);
    document.addEventListener('focusin', handleEnter);
    document.addEventListener('focusout', handleLeave);
  }

  function initCompletionButton() {
    var btn = document.getElementById('mark-complete-btn');
    if (!btn) return;
    var lessonId = btn.getAttribute('data-lesson-id');
    if (!lessonId) return;

    function render() {
      var done = isCompleted(lessonId);
      btn.setAttribute('aria-pressed', String(done));
      btn.classList.toggle('btn-ok', done);
      btn.classList.toggle('btn-primary', !done);
      btn.textContent = done ? '✓ Unità completata' : 'Segna unità come completata';
    }

    btn.addEventListener('click', function () {
      setCompleted(lessonId, !isCompleted(lessonId));
      render();
      initLessonCourseNav();
    });

    render();
  }

  function renderQuiz(containerId, questions) {
    var list = document.getElementById(containerId);
    if (!list || !Array.isArray(questions) || !questions.length) return;

    var answered = 0;
    var correct = 0;

    function buildMarkup() {
      var summary =
        '<div class="quiz-summary" role="status" aria-live="polite">' +
        '<span class="quiz-score">Risposte corrette: <strong class="num quiz-score-val">0 / ' + questions.length + '</strong>' +
        ' <span class="muted quiz-answered-val">(0 / ' + questions.length + ' svolte)</span></span>' +
        '<button type="button" class="btn quiz-reset-btn" hidden>Ripeti verifica</button>' +
        '</div>';

      var cards = questions
        .map(function (item, qi) {
          var idxStr = qi + 1 < 10 ? '0' + (qi + 1) : String(qi + 1);
          var optsHtml = item.opts
            .map(function (opt, oi) {
              return (
                '<button type="button" class="quiz-opt" data-qi="' + qi + '" data-oi="' + oi + '">' +
                escapeHtml(opt) +
                '</button>'
              );
            })
            .join('');
          return (
            '<article class="quiz-card" data-qi="' + qi + '">' +
            '<div class="quiz-q"><span class="q-idx">' + idxStr + '</span><span>' + escapeHtml(item.q) + '</span></div>' +
            '<div class="quiz-opts">' + optsHtml + '</div>' +
            '<div class="quiz-feedback" data-qi="' + qi + '"></div>' +
            '</article>'
          );
        })
        .join('');

      list.innerHTML = summary + cards;
    }

    function updateSummary() {
      var scoreEl = list.querySelector('.quiz-score-val');
      var ansEl = list.querySelector('.quiz-answered-val');
      var resetBtn = list.querySelector('.quiz-reset-btn');
      if (scoreEl) scoreEl.textContent = correct + ' / ' + questions.length;
      if (ansEl) ansEl.textContent = '(' + answered + ' / ' + questions.length + ' svolte)';
      if (resetBtn) resetBtn.hidden = answered === 0;
    }

    buildMarkup();

    list.addEventListener('click', function (e) {
      var resetBtn = e.target.closest('.quiz-reset-btn');
      if (resetBtn) {
        answered = 0;
        correct = 0;
        buildMarkup();
        return;
      }

      var btn = e.target.closest('button.quiz-opt');
      if (!btn || btn.disabled) return;
      var qi = parseInt(btn.getAttribute('data-qi'), 10);
      var oi = parseInt(btn.getAttribute('data-oi'), 10);
      var item = questions[qi];
      var card = btn.closest('.quiz-card');
      var feedback = list.querySelector('.quiz-feedback[data-qi="' + qi + '"]');

      card.querySelectorAll('button.quiz-opt').forEach(function (b, idx) {
        b.disabled = true;
        if (idx === item.answer) b.classList.add('is-correct');
        else if (idx === oi) b.classList.add('is-wrong');
      });

      var ok = oi === item.answer;
      answered += 1;
      if (ok) correct += 1;

      if (feedback) {
        feedback.className = 'quiz-feedback is-visible ' + (ok ? 'is-ok' : 'is-risk');
        feedback.innerHTML = '<strong>' + (ok ? 'Esatto. ' : 'Non esattamente. ') + '</strong>' + escapeHtml(item.why);
      }
      updateSummary();
    });
  }

  function initGlobalSearch() {
    var catalog = window.LEZIONI_CATALOG;
    var rootPrefix = document.body.getAttribute('data-root') || '';
    var isLessonPage = Boolean(document.body.getAttribute('data-lesson-id'));
    var triggerBtn = document.getElementById('search-toggle');
    var kbdHint = document.getElementById('search-kbd-hint');

    var isMac = /Mac|iPhone|iPad|iPod/i.test(navigator.platform || navigator.userAgent || '');
    if (kbdHint) {
      kbdHint.textContent = isMac ? '⌘K' : 'Ctrl K';
    }

    var modal = document.getElementById('global-search-modal');
    if (!modal) {
      modal = document.createElement('div');
      modal.className = 'gsearch-backdrop';
      modal.id = 'global-search-modal';
      modal.setAttribute('role', 'dialog');
      modal.setAttribute('aria-modal', 'true');
      modal.setAttribute('aria-label', 'Ricerca globale');
      modal.innerHTML =
        '<div class="gsearch-dialog">' +
        '<div class="gsearch-input-row">' +
        '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="7"></circle><path d="M21 21l-4.35-4.35"></path></svg>' +
        '<input type="search" class="gsearch-input" id="gsearch-input" placeholder="Cerca corso, unità, argomento o sezione…" autocomplete="off" aria-label="Cerca nel portale">' +
        '<button type="button" class="gsearch-esc-btn" id="gsearch-close-btn">ESC</button>' +
        '</div>' +
        '<div class="gsearch-list" id="gsearch-list" role="listbox"></div>' +
        '<div class="gsearch-footer">' +
        '<span>↑↓ naviga · ↵ apri · Esc chiudi</span>' +
        '<span>' + escapeHtml((catalog && catalog.siteTitle) || 'Università di Verona') + '</span>' +
        '</div>' +
        '</div>';
      document.body.appendChild(modal);
    }

    var input = modal.querySelector('#gsearch-input');
    var listEl = modal.querySelector('#gsearch-list');
    var closeBtn = modal.querySelector('#gsearch-close-btn');
    var items = [];
    var activeIdx = 0;
    var lastFocus = null;

    function buildIndex() {
      var entries = [];
      // 1. Current page sections
      if (isLessonPage) {
        var tocLinks = document.querySelectorAll('#lesson-toc ol a[href^="#"]');
        for (var s = 0; s < tocLinks.length; s++) {
          var a = tocLinks[s];
          var href = a.getAttribute('href');
          var numEl = a.querySelector('.toc-num');
          var numTxt = numEl ? numEl.textContent.trim() : '§';
          var titleTxt = a.textContent.replace(numTxt, '').trim();
          entries.push({
            group: 'In questa lezione',
            kind: 'Sezione',
            code: numTxt,
            title: titleTxt,
            sub: 'Salta alla sezione corrente',
            href: href,
            hay: (numTxt + ' ' + titleTxt).toLowerCase()
          });
        }
      }

      // 2. All courses & lessons
      if (catalog && Array.isArray(catalog.courses)) {
        catalog.courses.forEach(function (course) {
          entries.push({
            group: 'Corsi',
            kind: 'Corso',
            code: course.code,
            title: course.title,
            sub: (course.area || '') + ' · ' + (course.description || ''),
            courseId: course.id,
            href: rootPrefix + 'index.html?course=' + encodeURIComponent(course.id),
            hay: [course.code, course.title, course.shortTitle || '', course.area || '', course.description || ''].join(' ').toLowerCase()
          });

          (course.modules || []).forEach(function (mod) {
            (mod.lessons || []).forEach(function (lesson) {
              if (lesson.status !== 'available' || !lesson.href) return;
              entries.push({
                group: 'Unità',
                kind: course.shortTitle || course.title,
                code: lesson.code,
                title: lesson.title,
                sub: mod.code + ' · ' + mod.title + (lesson.slides ? ' · ' + lesson.slides : ''),
                href: rootPrefix + lesson.href,
                hay: [
                  course.code, course.title, course.shortTitle || '',
                  mod.code, mod.title,
                  lesson.code, lesson.title, lesson.summary || '',
                  lesson.slides || '',
                  (lesson.topics || []).join(' ')
                ].join(' ').toLowerCase()
              });
            });
          });
        });
      }
      return entries;
    }

    function filterEntries(query) {
      var all = buildIndex();
      var q = query.trim().toLowerCase();
      if (!q) {
        return all.slice(0, 18);
      }
      var terms = q.split(/\s+/).filter(Boolean);
      return all.filter(function (item) {
        for (var i = 0; i < terms.length; i++) {
          if (item.hay.indexOf(terms[i]) === -1) return false;
        }
        return true;
      }).slice(0, 24);
    }

    function renderResults() {
      items = filterEntries(input.value || '');
      activeIdx = items.length ? 0 : -1;
      if (!items.length) {
        listEl.innerHTML = '<div class="gsearch-empty">Nessun risultato per <strong>"' + escapeHtml(input.value.trim()) + '"</strong>.</div>';
        return;
      }

      var groups = {};
      var order = [];
      items.forEach(function (it, idx) {
        if (!groups[it.group]) {
          groups[it.group] = [];
          order.push(it.group);
        }
        groups[it.group].push({ it: it, idx: idx });
      });

      var html = '';
      order.forEach(function (gName) {
        html += '<div class="gsearch-group-lbl">' + escapeHtml(gName) + '</div>';
        groups[gName].forEach(function (row) {
          var it = row.it;
          var cls = 'gsearch-item' + (row.idx === activeIdx ? ' is-active' : '');
          html +=
            '<a class="' + cls + '" role="option" data-gidx="' + row.idx + '" href="' + escapeHtml(it.href) + '">' +
            '<span class="gsearch-code">' + escapeHtml(it.code) + '</span>' +
            '<span class="gsearch-meta">' +
            '<span class="gsearch-title">' + escapeHtml(it.title) + '</span>' +
            '<span class="gsearch-sub">' + escapeHtml(it.sub) + '</span>' +
            '</span>' +
            '<span class="gsearch-kind">' + escapeHtml(it.kind) + '</span>' +
            '</a>';
        });
      });
      listEl.innerHTML = html;
    }

    function syncActive() {
      var nodes = listEl.querySelectorAll('.gsearch-item');
      for (var i = 0; i < nodes.length; i++) {
        var idx = parseInt(nodes[i].getAttribute('data-gidx'), 10);
        var active = idx === activeIdx;
        nodes[i].classList.toggle('is-active', active);
        if (active && nodes[i].scrollIntoView) {
          nodes[i].scrollIntoView({ block: 'nearest' });
        }
      }
    }

    function selectItem(idx) {
      var it = items[idx];
      if (!it) return;
      close();
      if (it.courseId && !isLessonPage) {
        document.dispatchEvent(new CustomEvent('lezioni:select-course', { detail: { courseId: it.courseId } }));
        return;
      }
      if (it.href && it.href.charAt(0) === '#') {
        var el = document.querySelector(it.href);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
        return;
      }
      window.location.href = it.href;
    }

    var bgSaved = [];

    function setBackgroundInert(inert) {
      if (inert) {
        bgSaved = [];
        var els = document.querySelectorAll('header.topbar, .app-shell, .lesson-shell');
        for (var i = 0; i < els.length; i++) {
          var el = els[i];
          bgSaved.push({
            el: el,
            ariaHidden: el.getAttribute('aria-hidden'),
            inert: Boolean(el.inert)
          });
          el.setAttribute('aria-hidden', 'true');
          if ('inert' in el) el.inert = true;
        }
      } else {
        for (var j = 0; j < bgSaved.length; j++) {
          var item = bgSaved[j];
          if (item.ariaHidden === null) item.el.removeAttribute('aria-hidden');
          else item.el.setAttribute('aria-hidden', item.ariaHidden);
          if ('inert' in item.el) item.el.inert = item.inert;
        }
        bgSaved = [];
      }
    }

    function open() {
      if (modal.classList.contains('is-open')) return;
      lastFocus = document.activeElement;
      modal.classList.add('is-open');
      document.body.classList.add('modal-open');
      setBackgroundInert(true);
      input.value = '';
      renderResults();
      window.requestAnimationFrame(function () {
        input.focus();
      });
    }

    function close() {
      if (!modal.classList.contains('is-open')) return;
      modal.classList.remove('is-open');
      document.body.classList.remove('modal-open');
      setBackgroundInert(false);
      if (lastFocus && typeof lastFocus.focus === 'function') {
        lastFocus.focus();
      }
    }

    modal.addEventListener('keydown', function (e) {
      if (e.key !== 'Tab' || !modal.classList.contains('is-open')) return;
      var dialog = modal.querySelector('.gsearch-dialog');
      if (!dialog) return;
      var focusables = Array.prototype.slice.call(
        dialog.querySelectorAll('input, button, a[href], [tabindex]:not([tabindex="-1"])')
      ).filter(function (el) {
        return !el.disabled && el.offsetParent !== null;
      });
      if (!focusables.length) return;
      var first = focusables[0];
      var last = focusables[focusables.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    });

    if (triggerBtn) {
      triggerBtn.addEventListener('click', open);
    }
    if (closeBtn) {
      closeBtn.addEventListener('click', close);
    }
    modal.addEventListener('click', function (e) {
      if (e.target === modal) close();
    });

    input.addEventListener('input', renderResults);
    input.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        if (items.length) {
          activeIdx = (activeIdx + 1) % items.length;
          syncActive();
        }
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        if (items.length) {
          activeIdx = (activeIdx - 1 + items.length) % items.length;
          syncActive();
        }
      } else if (e.key === 'Enter') {
        e.preventDefault();
        if (activeIdx >= 0) selectItem(activeIdx);
      } else if (e.key === 'Escape') {
        e.preventDefault();
        close();
      }
    });

    listEl.addEventListener('mouseover', function (e) {
      var node = e.target.closest('.gsearch-item');
      if (!node) return;
      activeIdx = parseInt(node.getAttribute('data-gidx'), 10);
      syncActive();
    });

    listEl.addEventListener('click', function (e) {
      var node = e.target.closest('.gsearch-item');
      if (!node) return;
      e.preventDefault();
      selectItem(parseInt(node.getAttribute('data-gidx'), 10));
    });

    document.addEventListener('keydown', function (e) {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        if (modal.classList.contains('is-open')) close();
        else open();
      } else if (e.key === 'Escape' && modal.classList.contains('is-open')) {
        e.preventDefault();
        close();
      }
    });
  }

  function renderMath(rootEl) {
    if (typeof window.renderMathInElement !== 'function') return;
    var courseId = document.body.getAttribute('data-course-id') || '';
    var mathCourses = {
      'analisi-1': 1,
      'algebra-lineare': 1,
      'matematica-di-base': 1
    };
    var allowSingleDollar =
      Boolean(mathCourses[courseId]) ||
      document.body.getAttribute('data-math-dollar') === 'true';

    var delimiters = [
      { left: '$$', right: '$$', display: true },
      { left: '\\[', right: '\\]', display: true },
      { left: '\\(', right: '\\)', display: false }
    ];
    if (allowSingleDollar) {
      delimiters.push({ left: '$', right: '$', display: false });
    }

    try {
      window.renderMathInElement(rootEl || document.body, {
        delimiters: delimiters,
        ignoredTags: ['script', 'noscript', 'style', 'textarea', 'pre', 'code', 'option'],
        ignoredClasses: ['no-math'],
        throwOnError: false
      });
    } catch (e) {}
  }

  function initCodeTools() {
    if (window.LezioniCode && typeof window.LezioniCode.enhanceAll === 'function') {
      window.LezioniCode.enhanceAll();
    }
  }

  function initAll() {
    initTheme();
    initSidebar();
    initFullscreen();
    initGlobalSearch();
    initReadingProgress();
    initToc();
    initLessonCourseNav();
    initLinkedRefs();
    initCompletionButton();
    initCodeTools();
    renderMath(document.body);
  }

  window.LezioniCore = {
    getCompleted: getCompleted,
    setCompleted: setCompleted,
    isCompleted: isCompleted,
    escapeHtml: escapeHtml,
    renderQuiz: renderQuiz,
    renderMath: renderMath
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initAll);
  } else {
    initAll();
  }
})();
