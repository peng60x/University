/**
 * Helper UI condivisi per gli script delle lezioni — Università di Verona.
 * Riduce la duplicazione di escape HTML, tab, stepper/player e primitivi SVG.
 */
(function () {
  'use strict';

  function esc(str) {
    if (window.LezioniCore && typeof window.LezioniCore.escapeHtml === 'function') {
      return window.LezioniCore.escapeHtml(str);
    }
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  /**
   * Collega un gruppo di tab/pulsanti con delegazione eventi e stato aria.
   */
  function tabs(container, selector, onSelect, opts) {
    var el = typeof container === 'string' ? document.getElementById(container) : container;
    if (!el) return null;
    var options = opts || {};
    var activeClass = options.activeClass || 'is-active';
    var attr = options.attr || 'aria-pressed';

    function setActive(activeBtn) {
      var buttons = el.querySelectorAll(selector);
      for (var i = 0; i < buttons.length; i++) {
        var isHit = buttons[i] === activeBtn;
        buttons[i].classList.toggle(activeClass, isHit);
        if (attr) buttons[i].setAttribute(attr, String(isHit));
      }
    }

    el.addEventListener('click', function (e) {
      var btn = e.target.closest(selector);
      if (!btn || !el.contains(btn)) return;
      setActive(btn);
      if (typeof onSelect === 'function') onSelect(btn, e);
    });

    return { setActive: setActive };
  }

  /**
   * Controller unificato per player/stepper passo-passo (Prev / Play / Pause / Next / Scrub).
   */
  function stepper(cfg) {
    var prevBtn = cfg.prevBtn || null;
    var nextBtn = cfg.nextBtn || null;
    var playBtn = cfg.playBtn || null;
    var scrubEl = cfg.scrubEl || null;
    var intervalMs = cfg.intervalMs || 900;
    var playLabel = cfg.playLabel || '▶ Play';
    var pauseLabel = cfg.pauseLabel || '⏸ Pausa';
    var onChange = typeof cfg.onChange === 'function' ? cfg.onChange : function () {};

    var step = typeof cfg.initial === 'number' ? cfg.initial : 0;
    var timer = null;

    function maxStep() {
      if (typeof cfg.getMax === 'function') return Math.max(0, cfg.getMax());
      if (typeof cfg.max === 'number') return Math.max(0, cfg.max);
      if (scrubEl && scrubEl.max !== '') return Math.max(0, parseInt(scrubEl.max, 10) || 0);
      return 0;
    }

    function stop() {
      if (timer) {
        clearInterval(timer);
        timer = null;
      }
      if (playBtn) {
        playBtn.classList.remove('is-playing');
        playBtn.textContent = playLabel;
        playBtn.setAttribute('aria-pressed', 'false');
        playBtn.setAttribute('aria-label', 'Avvia animazione');
      }
    }

    function sync() {
      var max = maxStep();
      if (step > max) step = max;
      if (step < 0) step = 0;
      if (prevBtn) prevBtn.disabled = step <= 0;
      if (nextBtn) nextBtn.disabled = step >= max;
      if (scrubEl) {
        scrubEl.max = String(max);
        scrubEl.value = String(step);
      }
    }

    function set(nextVal, keepPlaying) {
      if (!keepPlaying) stop();
      var max = maxStep();
      step = Math.max(0, Math.min(max, nextVal));
      sync();
      onChange(step, max);
    }

    function togglePlay() {
      if (timer) {
        stop();
        return;
      }
      var max = maxStep();
      if (max <= 0) return;
      if (step >= max) {
        step = 0;
        sync();
        onChange(step, max);
      }
      if (playBtn) {
        playBtn.classList.add('is-playing');
        playBtn.textContent = pauseLabel;
        playBtn.setAttribute('aria-pressed', 'true');
        playBtn.setAttribute('aria-label', 'Pausa animazione');
      }
      timer = setInterval(function () {
        var curMax = maxStep();
        if (step >= curMax) {
          stop();
          return;
        }
        step += 1;
        sync();
        onChange(step, curMax);
      }, intervalMs);
    }

    if (prevBtn) {
      prevBtn.addEventListener('click', function () {
        set(step - 1);
      });
    }
    if (nextBtn) {
      nextBtn.addEventListener('click', function () {
        set(step + 1);
      });
    }
    if (scrubEl) {
      scrubEl.addEventListener('input', function () {
        set(parseInt(scrubEl.value, 10) || 0);
      });
    }
    if (playBtn) {
      playBtn.addEventListener('click', togglePlay);
    }

    return {
      get: function () { return step; },
      set: set,
      stop: stop,
      sync: sync,
      togglePlay: togglePlay,
      isPlaying: function () { return Boolean(timer); }
    };
  }

  /**
   * Primitivi SVG compatti coerenti con i marker globali di shell.js (ah-main/accent/ok/risk).
   */
  var svg = {
    node: function (x, y, w, h, label, cls, rx) {
      return (
        '<rect class="node-box ' + esc(cls || '') + '" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (rx == null ? 6 : rx) + '"/>' +
        '<text x="' + (x + w / 2) + '" y="' + (y + h / 2 + 4.5) + '" text-anchor="middle" font-size="12.5" font-weight="600">' + esc(label) + '</text>'
      );
    },
    term: function (cx, cy, w, h, label, cls) {
      return (
        '<rect class="node-box ' + esc(cls || '') + '" x="' + (cx - w / 2) + '" y="' + (cy - h / 2) + '" width="' + w + '" height="' + h + '" rx="' + (h / 2) + '"/>' +
        '<text x="' + cx + '" y="' + (cy + 4.5) + '" text-anchor="middle" font-size="12.5" font-weight="600">' + esc(label) + '</text>'
      );
    },
    hex: function (cx, cy, w, h, label, cls) {
      var hw = w / 2;
      var hh = h / 2;
      var cut = Math.min(18, hh * 0.85);
      var pts = [
        (cx - hw + cut) + ',' + (cy - hh),
        (cx + hw - cut) + ',' + (cy - hh),
        (cx + hw) + ',' + cy,
        (cx + hw - cut) + ',' + (cy + hh),
        (cx - hw + cut) + ',' + (cy + hh),
        (cx - hw) + ',' + cy
      ].join(' ');
      return (
        '<polygon class="node-box ' + esc(cls || '') + '" points="' + pts + '"/>' +
        '<text x="' + cx + '" y="' + (cy + 4.5) + '" text-anchor="middle" font-size="12.5" font-weight="600">' + esc(label) + '</text>'
      );
    },
    edge: function (d, cls, marker) {
      var mk = marker ? ' marker-end="url(#' + esc(marker) + ')"' : '';
      return '<path class="edge-path ' + esc(cls || '') + '" d="' + esc(d) + '"' + mk + '/>';
    }
  };

  window.LezioniUI = {
    esc: esc,
    tabs: tabs,
    stepper: stepper,
    svg: svg
  };
})();
