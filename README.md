# Università di Verona — Dispense interattive

Portale modulare per trasformare le lezioni dei corsi universitari in pagine HTML visive, accurate e interattive, mantenendo la lingua originale delle slide (italiano).

## Corsi inclusi

1. **Programmazione I** (`corsi/programmazione-1/`) — M01 (`01.1`–`01.7`), M02 (`02.1`–`02.7`), M03 (`03.1`–`03.6`) e M04 (`04.1`–`04.6`) disponibili
2. **Programmazione Laboratorio** (`corsi/programmazione-lab/`) — M00 (`00.1`–`00.2`), M01 (`01.1`–`01.7`), M02 (`02.1`–`02.4`), M03 (`03.1`–`03.6`), M04 (`04.1`–`04.6`), M05 (`05.1`–`05.4`), M06 (`06.1`–`06.4`) e M07 (`07.1`–`07.4`) disponibili
3. **Analisi I** (`corsi/analisi-1/`) — M01 (`01.1`–`01.4`), M02 (`02.1`–`02.6`), M03 (`03.1`–`03.4`), M04 (`04.1`–`04.4`), M05 (`05.1`–`05.4`), M06 (`06.1`–`06.4`), M07 (`07.1`–`07.5`), M08 (`08.1`–`08.5`) e M09 (`09.1`–`09.5`) disponibili
4. **Algebra Lineare** (`corsi/algebra-lineare/`) — spazio pronto
5. **Matematica di Base** (`corsi/matematica-di-base/`) — spazio pronto
6. **Elementi di architettura e sistemi operativi (EASO)** (`corsi/easo/`) — spazio pronto

## Funzionalità principali

- **Completamente offline**: font (`IBM Plex Mono`, `IBM Plex Sans`, `Source Serif 4`, subset `latin` + `latin-ext`) e **KaTeX v0.16.11** (con 20 font `.woff2`) sono salvati localmente in `assets/vendor/`. Zero dipendenze da CDN.
- **KaTeX sensibile al corso**: `$$...$$`, `\[...\]` e `\(...\)` ovunque; il delimitatore singolo `$...$` è attivo automaticamente solo nei corsi matematici (`analisi-1`, `algebra-lineare`, `matematica-di-base`) o con `data-math-dollar="true"` su `<body>`, così esempi shell come `$HOME` non vengono alterati.
- **Barra laterale richiudibile e raggruppata per moduli** (desktop persistente + drawer mobile `<= 960px`), con sezioni espandibili/collassabili salvate in `localStorage`.
- **Topbar fissa senza layout shift** (`position: fixed` + `body { padding-top: var(--topbar-h) }`), con fallback `<noscript>` per chi naviga senza JavaScript.
- **Ricerca globale (`Ctrl+K` / `Cmd+K`)** accessibile da ogni pagina, con focus trap da tastiera (`Tab`/`Shift+Tab`), `inert`/`aria-hidden` sullo sfondo e blocco scroll dedicato (`body.modal-open`).
- **Evidenziazione sintattica C offline + pulsante Copia** (`assets/js/code-tools.js`).
- **Guscio HTML condiviso + marker SVG globali** (`assets/css/app.css`, `assets/js/boot.js`, `assets/js/shell.js`): skip-link, topbar, footer TOC, paginazione e marker freccia (`ah-main`, `ah-accent`, `ah-ok`, `ah-risk`) definiti in un unico punto.
- **Helper UI condivisi** (`assets/js/ui-helpers.js` → `LezioniUI.esc`, `tabs`, `stepper`, `svg`) e **verifiche rapide multi-istanza** (`LezioniCore.renderQuiz` senza ID fissi).
- **Favicon SVG, `apple-touch-icon.png` e `theme-color`** per desktop e mobile.
- **Controllo versione Git** attivo nel repository locale.

## Struttura delle cartelle

```text
Lezioni/
├── index.html                                    # Portale principale dei 5 corsi
├── assets/
│   ├── css/
│   │   ├── app.css                               # Entry point unico (font locali, tokens, base, interactive, KaTeX)
│   │   ├── tokens.css                            # Colori, tipografia, token sintassi C, temi chiaro/scuro
│   │   ├── base.css                              # Layout textbook, topbar fissa, sidebar, search modal, codice
│   │   └── interactive.css                       # Controlli, stepper, quiz, catalogo corsi, accordion moduli
│   ├── img/
│   │   ├── favicon.svg                           # Icona UV del sito
│   │   └── apple-touch-icon.png                  # Icona 180×180 per iOS/mobile
│   ├── js/
│   │   ├── boot.js                               # Ripristino pre-paint tema e stato sidebar
│   │   ├── catalog.js                            # Registro unico di corsi, moduli e lezioni
│   │   ├── shell.js                              # Defs SVG globali, skip-link, topbar, toc-footer e lesson-pager
│   │   ├── code-tools.js                         # Highlight sintattico C offline + pulsante Copia
│   │   ├── core.js                               # Tema, sidebar, fullscreen, Ctrl+K search, KaTeX, TOC spy, quiz
│   │   ├── ui-helpers.js                         # Helper condivisi per stepper, tab e primitivi SVG
│   │   ├── index.js                              # Logica del portale e navigazione corsi
│   │   ├── lessons/analisi-1/                    # 01-1..01-4, 02-1..02-6, 03-1..03-4, 04-1..04-4, 05-1..05-4, 06-1..06-4, 07-1..07-5, 08-1..08-5, 09-1..09-5.js
│   │   ├── lessons/programmazione-1/             # 01-1..01-7, 02-1..02-7, 03-1..03-6, 04-1..04-6.js
│   │   └── lessons/programmazione-lab/           # 00-1..00-2, 01-1..01-7, 02-1..02-4, 03-1..03-6, 04-1..04-6, 05-1..05-4, 06-1..06-4, 07-1..07-4.js
│   └── vendor/
│       ├── fonts/                                # Font offline .woff2 + fonts.css
│       └── katex/                                # KaTeX v0.16.11 offline + fonts/*.woff2
├── corsi/
│   ├── programmazione-1/                         # 01-1..01-7, 02-1..02-7, 03-1..03-6, 04-1..04-6
│   ├── programmazione-lab/                       # 00-1..00-2, 01-1..01-7, 02-1..02-4, 03-1..03-6, 04-1..04-6, 05-1..05-4, 06-1..06-4, 07-1..07-4
│   ├── analisi-1/                                # 01.1–01.4, 02.1–02.6, 03.1–03.4, 04.1–04.4, 05.1–05.4, 06.1–06.4, 07.1–07.5, 08.1–08.5, 09.1–09.5
│   ├── algebra-lineare/
│   ├── matematica-di-base/
│   └── easo/
└── _template/
    └── lezione-template.html                     # Template minimo per nuove unità
```

## Verifica automatica

```powershell
python scripts/check.py
```

Controlla risorse offline (font + KaTeX + icone), assenza di CDN esterni, uniformità del guscio HTML, `toc-pos`, link/ID, marker SVG, `catalog.js` e CSS.

## Anteprima locale consigliata

```powershell
python -m http.server 8000
```

Poi apri `http://localhost:8000/index.html`.
