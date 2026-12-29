/**
 * Strumenti codice offline — Università di Verona:
 * - Evidenziazione sintattica C zero-dipendenze (compatibile file:// e temi chiaro/scuro)
 * - Pulsante Copia su ogni blocco <pre> con fallback compatibile file://
 * - Supporto automatico per blocchi codice dinamici (MutationObserver protetto)
 */
(function () {
  'use strict';

  var C_KEYWORDS = {
    auto: 1, break: 1, case: 1, continue: 1, default: 1, do: 1, else: 1,
    enum: 1, extern: 1, for: 1, goto: 1, if: 1, inline: 1, register: 1,
    restrict: 1, return: 1, sizeof: 1, static: 1, struct: 1, switch: 1,
    typedef: 1, union: 1, volatile: 1, while: 1, _Alignas: 1, _Alignof: 1,
    _Atomic: 1, _Bool: 1, _Generic: 1, _Noreturn: 1, _Static_assert: 1
  };

  var C_TYPES = {
    void: 1, char: 1, short: 1, int: 1, long: 1, float: 1, double: 1,
    signed: 1, unsigned: 1, const: 1, bool: 1, size_t: 1, ssize_t: 1,
    ptrdiff_t: 1, FILE: 1, int8_t: 1, int16_t: 1, int32_t: 1, int64_t: 1,
    uint8_t: 1, uint16_t: 1, uint32_t: 1, uint64_t: 1
  };

  var C_CONSTS = {
    NULL: 1, EOF: 1, stdin: 1, stdout: 1, stderr: 1, true: 1, false: 1,
    EXIT_SUCCESS: 1, EXIT_FAILURE: 1
  };

  function esc(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function highlightStringLiteral(lit) {
    var out = '';
    var i = 0;
    while (i < lit.length) {
      var ch = lit[i];
      if (ch === '\\' && i + 1 < lit.length) {
        out += '<span class="tok-fmt">' + esc(lit.slice(i, i + 2)) + '</span>';
        i += 2;
      } else if (ch === '%' && lit[0] === '"') {
        var m = lit.slice(i).match(/^%(?:[-+ #0]*\d*(?:\.\d+)?(?:hh|h|ll|l|j|z|t|L)?[diuoxXfFeEgGaAcspn]|%)/);
        if (m) {
          out += '<span class="tok-fmt">' + esc(m[0]) + '</span>';
          i += m[0].length;
        } else {
          out += esc(ch);
          i += 1;
        }
      } else {
        out += esc(ch);
        i += 1;
      }
    }
    return '<span class="tok-str">' + out + '</span>';
  }

  // Single-pass C tokenizer
  var TOKEN_RE = /\/\*[\s\S]*?\*\/|\/\/[^\n]*|"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|^[ \t]*#[ \t]*[a-zA-Z_]+|\b(?:0[xX][0-9a-fA-F]+|0[bB][01]+|(?:\d+\.\d*|\.\d+|\d+)(?:[eE][+-]?\d+)?[uUlLfF]*)\b|\b[a-zA-Z_]\w*\b/gm;

  function highlightC(raw) {
    var src = String(raw || '');
    var out = '';
    var last = 0;
    TOKEN_RE.lastIndex = 0;
    var match;

    while ((match = TOKEN_RE.exec(src)) !== null) {
      if (match.index > last) {
        out += esc(src.slice(last, match.index));
      }
      var tok = match[0];
      last = match.index + tok.length;

      if (tok.slice(0, 2) === '/*' || tok.slice(0, 2) === '//') {
        out += '<span class="tok-comment">' + esc(tok) + '</span>';
      } else if (tok[0] === '"' || tok[0] === "'") {
        out += highlightStringLiteral(tok);
      } else if (tok.trim()[0] === '#') {
        out += '<span class="tok-preproc">' + esc(tok) + '</span>';
        // Highlight <header.h> right after #include
        if (/include$/.test(tok)) {
          var rest = src.slice(last);
          var hm = rest.match(/^([ \t]*)(<[^>\n]+>)/);
          if (hm) {
            out += esc(hm[1]) + '<span class="tok-str">' + esc(hm[2]) + '</span>';
            last += hm[0].length;
            TOKEN_RE.lastIndex = last;
          }
        }
      } else if (/^[0-9.]/.test(tok)) {
        out += '<span class="tok-num">' + esc(tok) + '</span>';
      } else if (Object.prototype.hasOwnProperty.call(C_KEYWORDS, tok)) {
        out += '<span class="tok-kw">' + esc(tok) + '</span>';
      } else if (Object.prototype.hasOwnProperty.call(C_TYPES, tok)) {
        out += '<span class="tok-type">' + esc(tok) + '</span>';
      } else if (Object.prototype.hasOwnProperty.call(C_CONSTS, tok)) {
        out += '<span class="tok-const">' + esc(tok) + '</span>';
      } else {
        var nextChar = src.slice(last).match(/^[ \t]*(\()/);
        if (nextChar) {
          out += '<span class="tok-fn">' + esc(tok) + '</span>';
        } else if (/^[A-Z][A-Z0-9_]{1,}$/.test(tok)) {
          out += '<span class="tok-const">' + esc(tok) + '</span>';
        } else {
          out += esc(tok);
        }
      }
    }

    if (last < src.length) {
      out += esc(src.slice(last));
    }
    return out;
  }

  function isCCode(text, codeEl) {
    if (codeEl) {
      var cls = (codeEl.className || '') + ' ' + ((codeEl.parentElement && codeEl.parentElement.className) || '');
      if (/\b(?:language-c|lang-c|code-c)\b/.test(cls)) return true;
      if (codeEl.getAttribute('data-lang') === 'c') return true;
    }
    var t = String(text || '');
    if (!t.trim()) return false;
    var score = 0;
    if (/^\s*#\s*(?:include|define|ifdef|ifndef|pragma)\b/m.test(t)) score += 3;
    if (/\bint\s+main\s*\(/.test(t)) score += 3;
    if (/\b(?:printf|scanf|fprintf|fscanf|fgets|puts|putchar|getchar|malloc|free)\s*\(/.test(t)) score += 2;
    if (/\breturn\s+[^;\n]+;/.test(t)) score += 2;
    if (/\b(?:int|float|double|char|void|unsigned|long|short|const)\s+[a-zA-Z_]\w*\s*(?:[=;,[])/.test(t)) score += 1;
    if (/^\s*(?:Mentre|Esegui|Se |Leggi\(|Scrivi\(|Fine\b|1\.\s+Leggi)/m.test(t)) return false;
    return score >= 2;
  }

  function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      return navigator.clipboard.writeText(text).catch(function () {
        return fallbackCopy(text);
      });
    }
    return fallbackCopy(text);
  }

  function fallbackCopy(text) {
    return new Promise(function (resolve, reject) {
      try {
        var ta = document.createElement('textarea');
        ta.value = text;
        ta.setAttribute('readonly', '');
        ta.style.position = 'fixed';
        ta.style.left = '-9999px';
        ta.style.top = '0';
        document.body.appendChild(ta);
        ta.select();
        var ok = document.execCommand('copy');
        document.body.removeChild(ta);
        if (ok) resolve();
        else reject(new Error('copy failed'));
      } catch (e) {
        reject(e);
      }
    });
  }

  function applyHighlight(codeEl) {
    if (!codeEl || codeEl.getAttribute('data-code-managed') === 'true') return;
    var raw = codeEl.textContent || '';
    if (!isCCode(raw, codeEl)) {
      codeEl.removeAttribute('data-highlighted');
      return;
    }
    codeEl.setAttribute('data-hl-guard', '1');
    codeEl.innerHTML = highlightC(raw);
    codeEl.classList.add('is-highlighted-c');
    codeEl.setAttribute('data-highlighted', 'c');
    codeEl.removeAttribute('data-hl-guard');
  }

  function wrapWithCopy(pre) {
    if (!pre || pre.hasAttribute('data-no-code-tools')) return;
    if (pre.parentElement && pre.parentElement.classList.contains('code-block')) return;

    var codeEl = pre.querySelector('code') || pre;
    var wrapper = document.createElement('div');
    wrapper.className = 'code-block';
    pre.parentNode.insertBefore(wrapper, pre);
    wrapper.appendChild(pre);

    var btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'code-copy-btn';
    btn.textContent = 'Copia';
    btn.setAttribute('aria-label', 'Copia codice negli appunti');
    wrapper.appendChild(btn);

    var resetTimer = null;
    btn.addEventListener('click', function () {
      var text = codeEl.textContent || '';
      copyText(text)
        .then(function () {
          btn.textContent = '✓ Copiato';
          btn.classList.add('is-copied');
          if (resetTimer) clearTimeout(resetTimer);
          resetTimer = setTimeout(function () {
            btn.textContent = 'Copia';
            btn.classList.remove('is-copied');
            resetTimer = null;
          }, 1800);
        })
        .catch(function () {
          btn.textContent = 'Errore';
          if (resetTimer) clearTimeout(resetTimer);
          resetTimer = setTimeout(function () {
            btn.textContent = 'Copia';
            resetTimer = null;
          }, 1500);
        });
    });
  }

  var observed = typeof WeakSet === 'function' ? new WeakSet() : null;

  function observeDynamicCode(codeEl) {
    if (!window.MutationObserver || !codeEl || !codeEl.id) return;
    if (codeEl.getAttribute('data-code-managed') === 'true') return;
    if (observed && observed.has(codeEl)) return;
    if (observed) observed.add(codeEl);

    var observer = new MutationObserver(function () {
      if (codeEl.getAttribute('data-hl-guard') === '1') return;
      observer.disconnect();
      applyHighlight(codeEl);
      observer.observe(codeEl, { childList: true, characterData: true, subtree: true });
    });
    observer.observe(codeEl, { childList: true, characterData: true, subtree: true });
  }

  function enhanceElement(pre) {
    if (!pre || pre.hasAttribute('data-no-code-tools')) return;
    wrapWithCopy(pre);
    var codeEl = pre.querySelector('code');
    if (codeEl) {
      applyHighlight(codeEl);
      observeDynamicCode(codeEl);
    }
  }

  function enhanceAll(rootEl) {
    var scope = rootEl || document;
    var pres = scope.querySelectorAll('pre');
    for (var i = 0; i < pres.length; i++) {
      enhanceElement(pres[i]);
    }
  }

  window.LezioniCode = {
    highlightC: highlightC,
    isCCode: isCCode,
    enhanceElement: enhanceElement,
    enhanceAll: enhanceAll
  };
})();
