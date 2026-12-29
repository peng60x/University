(function () {
  'use strict';

  var catalog = window.LEZIONI_CATALOG;
  if (!catalog || !Array.isArray(catalog.courses)) return;

  var sidebarNav = document.getElementById('sidebar-nav');
  var sidebarFooter = document.getElementById('sidebar-footer');
  var overviewContainer = document.getElementById('course-overview');
  var modulesContainer = document.getElementById('catalog-modules');
  var searchInput = document.getElementById('catalog-search');
  var filterGroup = document.getElementById('status-filter');
  var crumbEl = document.getElementById('topbar-crumb');
  var statCourses = document.getElementById('stat-courses');
  var statLessons = document.getElementById('stat-lessons');
  var statDone = document.getElementById('stat-done');

  var currentFilter = 'all';
  var currentQuery = '';
  var currentCourse = readInitialCourse();
  var STORAGE_SIDEBAR_MODS = 'lezioni-sidebar-modules';

  var SVG_CHEVRON =
    '<svg class="sidebar-mod-chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
    '<path d="M9 18l6-6-6-6"></path>' +
    '</svg>';

  function getModStore() {
    try {
      var raw = localStorage.getItem(STORAGE_SIDEBAR_MODS);
      var parsed = raw ? JSON.parse(raw) : {};
      return parsed && typeof parsed === 'object' ? parsed : {};
    } catch (e) {
      return {};
    }
  }

  function setModStore(obj) {
    try {
      localStorage.setItem(STORAGE_SIDEBAR_MODS, JSON.stringify(obj));
    } catch (e) {}
  }

  function esc(str) {
    if (window.LezioniCore && window.LezioniCore.escapeHtml) {
      return window.LezioniCore.escapeHtml(str);
    }
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function readInitialCourse() {
    try {
      var params = new URLSearchParams(window.location.search);
      var id = params.get('course');
      if (id && findCourse(id)) return id;
    } catch (e) {}
    return 'all';
  }

  function syncCourseUrl() {
    try {
      var url = new URL(window.location.href);
      if (currentCourse === 'all') {
        url.searchParams.delete('course');
      } else {
        url.searchParams.set('course', currentCourse);
      }
      window.history.replaceState(null, '', url.toString());
    } catch (e) {}
  }

  function findCourse(id) {
    for (var i = 0; i < catalog.courses.length; i++) {
      if (catalog.courses[i].id === id) return catalog.courses[i];
    }
    return null;
  }

  function getCourseCounts(course, completed) {
    var available = 0;
    var done = 0;
    (course.modules || []).forEach(function (mod) {
      (mod.lessons || []).forEach(function (l) {
        if (l.status === 'available') {
          available += 1;
          if (completed[l.id]) done += 1;
        }
      });
    });
    return { available: available, done: done };
  }

  function getGlobalCounts(completed) {
    var available = 0;
    var done = 0;
    catalog.courses.forEach(function (c) {
      var cc = getCourseCounts(c, completed);
      available += cc.available;
      done += cc.done;
    });
    return { courses: catalog.courses.length, available: available, done: done };
  }

  function matchesFilter(course, lesson, completedMap) {
    if (currentFilter === 'available' && lesson.status !== 'available') return false;
    if (currentFilter === 'completed' && !completedMap[lesson.id]) return false;

    if (!currentQuery) return true;
    var q = currentQuery.toLowerCase();
    var hay = [
      course.code,
      course.title,
      course.shortTitle || '',
      course.area || '',
      lesson.code,
      lesson.title,
      lesson.summary,
      lesson.slides || '',
      (lesson.topics || []).join(' ')
    ]
      .join(' ')
      .toLowerCase();
    return hay.indexOf(q) !== -1;
  }

  function renderSidebar(completed, totals) {
    if (!sidebarNav) return;

    var html = '';
    html +=
      '<button type="button" class="sidebar-item sidebar-item-all' +
      (currentCourse === 'all' ? ' is-active' : '') +
      '" data-course-select="all" aria-current="' +
      (currentCourse === 'all' ? 'true' : 'false') +
      '">' +
      '<span class="sidebar-title">Tutti i corsi</span>' +
      '<span class="sidebar-count">' + totals.available + '</span>' +
      '</button>';

    html += '<p class="label sidebar-section-lbl">Insegnamenti</p>';

    catalog.courses.forEach(function (course) {
      var counts = getCourseCounts(course, completed);
      var isActive = currentCourse === course.id;
      var label = course.shortTitle || course.title;

      html +=
        '<button type="button" class="sidebar-item' +
        (isActive ? ' is-active' : '') +
        '" data-course-select="' + esc(course.id) +
        '" title="' + esc(course.title) +
        '" aria-current="' + (isActive ? 'true' : 'false') + '">' +
        '<span class="sidebar-code">' + esc(course.code) + '</span>' +
        '<span class="sidebar-title">' + esc(label) + '</span>' +
        '<span class="sidebar-count">' + counts.available + '</span>' +
        '</button>';

      if (counts.available > 0 && (isActive || currentCourse === 'all')) {
        var modState = getModStore();
        html += '<div class="sidebar-mod-wrap">';
        (course.modules || []).forEach(function (mod) {
          var modLessons = (mod.lessons || []).filter(function (l) {
            return l.status === 'available' && l.href;
          });
          if (!modLessons.length) return;
          var modKey = course.id + '/' + mod.id;
          var isModOpen = Object.prototype.hasOwnProperty.call(modState, modKey)
            ? Boolean(modState[modKey])
            : isActive;

          html += '<div class="sidebar-mod-group' + (isModOpen ? ' is-open' : '') + '" data-sidebar-mod-key="' + esc(modKey) + '">';
          html +=
            '<button type="button" class="sidebar-mod-toggle" aria-expanded="' + String(isModOpen) + '" title="' + esc(mod.code + ' — ' + mod.title) + '">' +
            SVG_CHEVRON +
            '<span class="sidebar-mod-title">' + esc('M' + mod.id + ' · ' + mod.title) + '</span>' +
            '<span class="sidebar-mod-count">' + modLessons.length + '</span>' +
            '</button>';
          html += '<div class="sidebar-mod-body"><div class="sidebar-mod-inner"><ul class="sidebar-sublist">';
          modLessons.forEach(function (l) {
            var isDone = Boolean(completed[l.id]);
            html +=
              '<li><a class="sidebar-sublink" href="' + esc(l.href) + '">' +
              '<span class="sub-code">' + esc(l.code) + '</span>' +
              '<span class="sub-title">' + esc(l.title) + '</span>' +
              (isDone ? '<span class="sub-done" title="Completata">✓</span>' : '') +
              '</a></li>';
          });
          html += '</ul></div></div></div>';
        });
        html += '</div>';
      }
    });

    sidebarNav.innerHTML = html;

    if (sidebarFooter) {
      var pct = totals.available > 0 ? Math.round((totals.done / totals.available) * 100) : 0;
      sidebarFooter.innerHTML =
        '<div class="sidebar-prog-row">' +
        '<span>Progresso totale</span>' +
        '<strong class="mono num">' + totals.done + ' / ' + totals.available + '</strong>' +
        '</div>' +
        '<div class="sidebar-prog-bar" aria-hidden="true"><span style="width:' + pct + '%;"></span></div>';
    }
  }

  function renderCourseOverview(completed) {
    if (!overviewContainer) return;

    if (currentCourse !== 'all' || currentQuery) {
      var selected = findCourse(currentCourse);
      if (selected && !currentQuery) {
        var counts = getCourseCounts(selected, completed);
        var statusChip =
          counts.available > 0
            ? '<span class="chip accent">' + counts.available + ' ' + (counts.available === 1 ? 'unità disponibile' : 'unità disponibili') + '</span>'
            : '<span class="chip">In preparazione</span>';
        overviewContainer.innerHTML =
          '<section class="course-banner" aria-label="Corso selezionato">' +
          '<div>' +
          '<p class="label">' + esc(selected.code) + ' · ' + esc(selected.area || 'Corso') + ' · <code>' + esc(selected.folder) + '/</code></p>' +
          '<h2>' + esc(selected.title) + '</h2>' +
          '<p>' + esc(selected.description) + '</p>' +
          '</div>' +
          '<div class="ctrl-row">' +
          statusChip +
          '<button type="button" class="btn" data-course-select="all">← Tutti i corsi</button>' +
          '</div>' +
          '</section>';
      } else {
        overviewContainer.innerHTML = '';
      }
      return;
    }

    var html = '<section class="course-overview" aria-labelledby="courses-heading">';
    html += '<div class="course-overview-head">';
    html += '<h2 id="courses-heading" style="font-size: 1.25rem;">I corsi</h2>';
    html += '<span class="label">' + catalog.courses.length + ' insegnamenti</span>';
    html += '</div>';
    html += '<div class="course-grid">';

    catalog.courses.forEach(function (course) {
      var counts = getCourseCounts(course, completed);
      var chip =
        counts.available > 0
          ? '<span class="chip accent">' + counts.available + ' unità</span>'
          : '<span class="chip">In preparazione</span>';
      var footText =
        counts.available > 0
          ? counts.done + ' / ' + counts.available + ' completate'
          : 'Cartella pronta';

      html +=
        '<button type="button" class="course-card" data-course-select="' + esc(course.id) + '">' +
        '<div class="course-card-top">' +
        '<span class="course-code-badge">' + esc(course.code) + '</span>' +
        chip +
        '</div>' +
        '<h3>' + esc(course.title) + '</h3>' +
        '<p>' + esc(course.description) + '</p>' +
        '<div class="course-card-foot">' +
        '<span>' + esc(course.area || '') + ' · ' + esc(footText) + '</span>' +
        '<span>Apri →</span>' +
        '</div>' +
        '</button>';
    });

    html += '</div></section>';
    overviewContainer.innerHTML = html;
  }

  function renderModules(completed) {
    if (!modulesContainer) return;

    var coursesToRender = currentCourse === 'all' ? catalog.courses : [findCourse(currentCourse)].filter(Boolean);
    var html = '';
    var anyVisible = false;

    coursesToRender.forEach(function (course) {
      var courseCounts = getCourseCounts(course, completed);

      if (currentCourse === 'all' && !currentQuery && currentFilter === 'all' && courseCounts.available === 0) {
        return;
      }

      var courseHtml = '';
      var courseMatches = false;

      (course.modules || []).forEach(function (mod) {
        var visibleLessons = (mod.lessons || []).filter(function (l) {
          return matchesFilter(course, l, completed);
        });

        var showEmptyCoursePlaceholder =
          visibleLessons.length === 0 &&
          currentCourse !== 'all' &&
          !currentQuery &&
          currentFilter === 'all' &&
          mod.showPlaceholderSlot;

        if (!visibleLessons.length && !showEmptyCoursePlaceholder && !(currentCourse !== 'all' && currentFilter === 'completed')) {
          return;
        }

        courseMatches = true;
        anyVisible = true;

        courseHtml += '<section class="module-section" aria-labelledby="mod-' + esc(course.id + '-' + mod.id) + '">';
        courseHtml += '<div class="module-head">';
        courseHtml += '<div>';
        courseHtml += '<p class="label">' + esc(mod.code) + '</p>';
        courseHtml += '<h2 id="mod-' + esc(course.id + '-' + mod.id) + '">' + esc(mod.title) + '</h2>';
        courseHtml += '</div>';
        courseHtml += '<span class="chip">' + visibleLessons.length + ' unità</span>';
        courseHtml += '</div>';

        if (mod.description) {
          courseHtml += '<p style="color: var(--text-dim); margin-bottom: var(--s-4);">' + esc(mod.description) + '</p>';
        }

        courseHtml += '<div class="lesson-list">';

        visibleLessons.forEach(function (lesson) {
          var isDone = Boolean(completed[lesson.id]);
          var statusChip = isDone
            ? '<span class="chip ok">✓ Completata</span>'
            : '<span class="chip accent">Disponibile</span>';

          courseHtml += '<a class="lesson-card" href="' + esc(lesson.href) + '">';
          courseHtml += '<span class="lesson-code">' + esc(lesson.code) + '</span>';
          courseHtml += '<div class="lesson-info">';
          courseHtml += '<h3>' + esc(lesson.title) + '</h3>';
          courseHtml += '<p>' + esc(lesson.summary) + '</p>';
          courseHtml += '<div class="lesson-meta-row">';
          if (lesson.slides) courseHtml += '<span>' + esc(lesson.slides) + '</span>';
          if (lesson.sections) courseHtml += '<span>' + lesson.sections + ' sezioni</span>';
          if (lesson.figures) courseHtml += '<span>' + lesson.figures + ' figure interattive</span>';
          if (lesson.readTime) courseHtml += '<span>~' + esc(lesson.readTime) + '</span>';
          courseHtml += '</div></div>';
          courseHtml += '<div class="lesson-status">' + statusChip + '<span class="label">Apri →</span></div>';
          courseHtml += '</a>';
        });

        if (!visibleLessons.length && currentFilter === 'completed' && currentCourse !== 'all') {
          courseHtml += '<div class="callout"><p>Nessuna unità completata in questo corso. Apri una lezione e usa il pulsante <strong>Segna unità come completata</strong> in fondo alla pagina.</p></div>';
        }

        if (mod.showPlaceholderSlot && !currentQuery && currentFilter === 'all') {
          var placeholderTitle =
            courseCounts.available > 0
              ? 'Prossime unità in preparazione'
              : 'Nessuna lezione ancora caricata';
          var placeholderDesc =
            courseCounts.available > 0
              ? 'Le nuove unità del corso compariranno qui nello stesso formato interattivo.'
              : 'Aggiungi i file HTML in ' + course.folder + '/ partendo da _template/lezione-template.html e registrali in assets/js/catalog.js.';
          courseHtml +=
            '<div class="lesson-card is-placeholder" aria-label="Spazio riservato alle prossime unità">' +
            '<span class="lesson-code">' + esc(mod.id) + '.x</span>' +
            '<div class="lesson-info">' +
            '<h3>' + esc(placeholderTitle) + '</h3>' +
            '<p>' + esc(placeholderDesc) + '</p>' +
            '</div>' +
            '<div class="lesson-status"><span class="chip">Da aggiungere</span></div>' +
            '</div>';
        }

        courseHtml += '</div></section>';
      });

      if (courseMatches) {
        if (currentCourse === 'all') {
          html += '<div class="course-section-group">';
          html += '<div class="course-group-head">';
          html += '<span class="label">' + esc(course.code) + ' · ' + esc(course.title) + '</span>';
          html += '<button type="button" class="course-link-btn" data-course-select="' + esc(course.id) + '">Mostra solo ' + esc(course.shortTitle || course.title) + ' →</button>';
          html += '</div>';
          html += courseHtml;
          html += '</div>';
        } else {
          html += courseHtml;
        }
      }
    });

    if (!anyVisible) {
      if (currentQuery) {
        html = '<div class="callout" style="margin-top: var(--s-5);"><p>Nessuna unità corrisponde alla ricerca <strong>"' + esc(currentQuery) + '"</strong>.</p></div>';
      } else if (currentFilter === 'completed') {
        html = '<div class="callout" style="margin-top: var(--s-5);"><p>Nessuna unità ancora contrassegnata come completata. Apri una lezione e usa il pulsante <strong>Segna unità come completata</strong> in fondo alla pagina.</p></div>';
      } else {
        html = '<div class="callout" style="margin-top: var(--s-5);"><p>Nessuna unità disponibile per il filtro selezionato.</p></div>';
      }
    }

    modulesContainer.innerHTML = html;
  }

  function render() {
    var completed = window.LezioniCore ? window.LezioniCore.getCompleted() : {};
    var totals = getGlobalCounts(completed);

    if (statCourses) statCourses.textContent = String(totals.courses);
    if (statLessons) statLessons.textContent = String(totals.available);
    if (statDone) statDone.textContent = String(totals.done);

    if (crumbEl) {
      var selected = findCourse(currentCourse);
      crumbEl.textContent = selected ? selected.shortTitle || selected.title : 'Indice dei corsi';
    }

    renderSidebar(completed, totals);
    renderCourseOverview(completed);
    renderModules(completed);
  }

  function selectCourse(courseId) {
    if (courseId !== 'all' && !findCourse(courseId)) return;
    currentCourse = courseId;
    syncCourseUrl();
    render();
  }

  document.addEventListener('click', function (e) {
    var modToggle = e.target.closest('.sidebar-mod-toggle');
    if (modToggle) {
      var group = modToggle.closest('.sidebar-mod-group');
      if (!group) return;
      var open = group.classList.toggle('is-open');
      modToggle.setAttribute('aria-expanded', String(open));
      var store = getModStore();
      store[group.getAttribute('data-sidebar-mod-key')] = open;
      setModStore(store);
      return;
    }
    var btn = e.target.closest('[data-course-select]');
    if (!btn) return;
    selectCourse(btn.getAttribute('data-course-select'));
  });

  document.addEventListener('lezioni:select-course', function (e) {
    if (e && e.detail && e.detail.courseId) {
      selectCourse(e.detail.courseId);
    }
  });

  if (searchInput) {
    searchInput.addEventListener('input', function () {
      currentQuery = searchInput.value.trim();
      render();
    });
  }

  if (filterGroup) {
    filterGroup.addEventListener('click', function (e) {
      var btn = e.target.closest('button[data-filter]');
      if (!btn) return;
      currentFilter = btn.getAttribute('data-filter');
      filterGroup.querySelectorAll('button').forEach(function (b) {
        var active = b === btn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-pressed', String(active));
      });
      render();
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', render);
  } else {
    render();
  }
})();
