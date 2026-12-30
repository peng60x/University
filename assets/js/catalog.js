/**
 * Registro centrale dei corsi, moduli e lezioni — Università di Verona.
 * Per aggiungere una nuova unità, aggiungi un oggetto in `lessons`
 * dentro il modulo del corso corrispondente (o crea un nuovo modulo).
 * Usare uno script globale garantisce il funzionamento anche aprendo index.html via file://.
 */
window.LEZIONI_CATALOG = {
  siteTitle: "Università di Verona",
  siteShort: "UV",
  programLabel: "Laurea in Informatica · Dispense visive e interattive",
  siteSubtitle: "Raccolta modulare dei corsi universitari con diagrammi interattivi, simulazioni passo-passo e verifiche pratiche.",
  courses: [
    {
      id: "programmazione-1",
      code: "PROG I",
      title: "Programmazione I",
      shortTitle: "Programmazione I",
      area: "Informatica",
      folder: "corsi/programmazione-1",
      description: "Dai fondamenti dell'informatica e degli algoritmi alle strutture di controllo, variabili, logica booleana e programmazione in linguaggio C.",
      modules: [
        {
          id: "01",
          code: "Modulo 01",
          title: "Algoritmi e risoluzione dei problemi",
          description: "Dai fondamenti dell'informatica e degli algoritmi alla loro rappresentazione grafica, tracing ed esercizi avanzati.",
          lessons: [
            {
              id: "programmazione-1/01.1",
              code: "01.1",
              title: "Fondamenti dell'informatica e degli algoritmi",
              href: "corsi/programmazione-1/01-1-fondamenti-informatica-algoritmi.html",
              slides: "Slide 1–14 e 58–61",
              summary: "Dato e informazione, calcolatore, definizione e proprietà degli algoritmi, specifica–algoritmo–programma, flusso di controllo vs esecuzione e architettura dell'esecutore.",
              sections: 9,
              figures: 13,
              readTime: "18 min",
              status: "available",
              topics: ["informatica", "dati", "algoritmo", "diagramma di flusso", "cpu", "bus", "memoria", "proprietà"]
            },
            {
              id: "programmazione-1/01.2",
              code: "01.2",
              title: "Variabili, diagrammi di flusso e sequenza",
              href: "corsi/programmazione-1/01-2-variabili-diagrammi-flusso-sequenza.html",
              slides: "Slide 15–24 + 6 esercizi",
              summary: "Variabili e costanti, assegnamento, operatori aritmetici (/ e %), confronto e logici, Leggi/Scrivi, blocchi dei diagrammi di flusso e sei esercizi svolti sulla sequenza.",
              sections: 8,
              figures: 10,
              readTime: "22 min",
              status: "available",
              topics: ["variabili", "costanti", "assegnamento", "operatori", "divisione intera", "modulo", "leggi", "scrivi", "diagramma di flusso", "sequenza", "esercizi"]
            },
            {
              id: "programmazione-1/01.3",
              code: "01.3",
              title: "Algebra di Boole",
              href: "corsi/programmazione-1/01-3-algebra-di-boole.html",
              slides: "Slide 62–74",
              summary: "Valori di verità, variabili logiche, operatori AND/OR/NOT, intervalli e condizioni composte, precedenza, tabelle di verità, equivalenza, leggi di De Morgan e proprietà booleane.",
              sections: 10,
              figures: 9,
              readTime: "20 min",
              status: "available",
              topics: ["algebra di boole", "and", "or", "not", "tabelle di verità", "de morgan", "equivalenza", "proprietà", "condizioni", "intervalli"]
            },
            {
              id: "programmazione-1/01.4",
              code: "01.4",
              title: "Selezione",
              href: "corsi/programmazione-1/01-4-selezione.html",
              slides: "Slide 25–27 + 10 esercizi",
              summary: "Selezione semplice, doppia e annidata, condizioni semplici e composte, casi limite, validazione dell'input e dieci esercizi svolti con diagrammi di flusso interattivi.",
              sections: 5,
              figures: 4,
              readTime: "25 min",
              status: "available",
              topics: ["selezione", "semplice", "doppia", "annidata", "casi limite", "valore assoluto", "equazione", "anno bisestile", "terna pitagorica", "triangolo"]
            },
            {
              id: "programmazione-1/01.5",
              code: "01.5",
              title: "Iterazione e programmazione strutturata",
              href: "corsi/programmazione-1/01-5-iterazione-programmazione-strutturata.html",
              slides: "Slide 28–34 + 6 esercizi",
              summary: "Cicli a condizione iniziale (while) e finale (do...while), contatori e accumulatori, terminazione, teorema di Böhm-Jacopini e sei esercizi svolti con tracing interattivo.",
              sections: 7,
              figures: 6,
              readTime: "26 min",
              status: "available",
              topics: ["iterazione", "ciclo", "while", "do-while", "contatore", "accumulatore", "terminazione", "bohm-jacopini", "fattoriale", "somma"]
            },
            {
              id: "programmazione-1/01.6",
              code: "01.6",
              title: "Tracing e verifica degli algoritmi",
              href: "corsi/programmazione-1/01-6-tracing-verifica-algoritmi.html",
              slides: "Slide 35–57",
              summary: "Tracing passo per passo, moltiplicazione mediante somme ripetute, quattro raffinamenti successivi (da do...while a tutti gli interi), invariante del ciclo e verifica dei casi limite.",
              sections: 10,
              figures: 5,
              readTime: "24 min",
              status: "available",
              topics: ["tracing", "verifica", "somme ripetute", "raffinamento successivo", "do-while", "while", "segno", "invariante", "casi limite"]
            },
            {
              id: "programmazione-1/01.7",
              code: "01.7",
              title: "Algoritmi ed esercizi avanzati",
              href: "corsi/programmazione-1/01-7-algoritmi-esercizi-avanzati.html",
              slides: "Esercitazioni PDF (03–04)",
              summary: "Strategie risolutive fondamentali e 11 algoritmi completi: media, massimo, somma tra estremi, MCD/mcm, sentinella, numeri primi, filtro vocali, frequenza massimo, terne consecutive, distributore e potenze.",
              sections: 13,
              figures: 12,
              readTime: "35 min",
              status: "available",
              topics: ["media", "massimo", "minimo", "sentinella", "mcd", "mcm", "numero primo", "vocali", "frequenza", "terne pitagoriche", "finestra scorrevole", "distributore", "potenza"]
            }
          ],
          showPlaceholderSlot: false
        },
        {
          id: "02",
          code: "Modulo 02",
          title: "Il linguaggio C",
          description: "Introduzione al linguaggio C, struttura di un programma, tipi di dato, input/output, cast, costanti simboliche e primi esercizi completi compilabili.",
          lessons: [
            {
              id: "programmazione-1/02.1",
              code: "02.1",
              title: "Introduzione al linguaggio C",
              href: "corsi/programmazione-1/02-1-introduzione-linguaggio-c.html",
              slides: "PDF 01 (pag. 1–23, 59–61)",
              summary: "Caratteristiche del C, compilazione, Hello World anatomizzato, commenti e indentazione, macchina astratta (CPU/BUS/memoria/stdin/stdout), area del cerchio e sintassi vs semantica.",
              sections: 9,
              figures: 5,
              readTime: "22 min",
              status: "available",
              topics: ["linguaggio c", "hello world", "main", "stdio.h", "printf", "scanf", "macchina astratta", "sintassi", "semantica", "compilazione"]
            },
            {
              id: "programmazione-1/02.2",
              code: "02.2",
              title: "Primi programmi ed esercizi in C (1.4–1.8)",
              href: "corsi/programmazione-1/02-2-primi-programmi-esercizi-c.html",
              slides: "PDF 04 (pag. 4–6, Es. 1.4–1.8)",
              summary: "Corrispondenza pseudocodice–C, tipi e specificatori, divisione e cast, #define, compilazione GCC e cinque programmi completi: radianti, velocità, distributore con monete, parte intera/decimale e pari/dispari.",
              sections: 10,
              figures: 6,
              readTime: "28 min",
              status: "available",
              topics: ["c17", "tipi di dato", "scanf", "printf", "cast", "define", "gcc", "radianti", "velocità", "distributore", "pari dispari"]
            },
            {
              id: "programmazione-1/02.3",
              code: "02.3",
              title: "Variabili, tipi di dato, costanti e operatori",
              href: "corsi/programmazione-1/02-3-variabili-tipi-costanti-operatori.html",
              slides: "PDF 01 (pag. 24–43, 52–58)",
              summary: "Dichiarazione e nomi, tipi int/float/double/char, IEEE 754, ASCII ed escape, macro #define, precedenza e associatività, conversioni implicite, cast esplicito e operazioni sui caratteri.",
              sections: 10,
              figures: 5,
              readTime: "30 min",
              status: "available",
              topics: ["variabili", "tipi", "int", "float", "double", "char", "ascii", "escape", "define", "precedenza", "associatività", "cast", "conversioni"]
            },
            {
              id: "programmazione-1/02.4",
              code: "02.4",
              title: "Input, output e programmazione sequenziale",
              href: "corsi/programmazione-1/02-4-input-output-programmazione-sequenziale.html",
              slides: "PDF 01 (pag. 44–51, 59–61) · PDF 02",
              summary: "Modello IPO, printf e specificatori, scanf e operatore &, differenza tra %f e %lf, buffer con %c, errori sintattici/logici/runtime e nove esercizi sequenziali svolti e interattivi.",
              sections: 6,
              figures: 7,
              readTime: "34 min",
              status: "available",
              topics: ["ipo", "printf", "scanf", "indirizzo", "lf", "buffer", "c", "sequenziale", "errori", "cerchio", "fahrenheit", "minuti", "secondi", "media", "portafoglio"]
            },
            {
              id: "programmazione-1/02.5",
              code: "02.5",
              title: "Strutture di selezione",
              href: "corsi/programmazione-1/02-5-strutture-di-selezione.html",
              slides: "PDF 01_strutture_controllo (pag. 1–15)",
              summary: "Costrutti if, if-else, else if e selezioni annidate, valori di verità (0 / ≠0), operatori relazionali e logici (&&, ||, !), corto circuito, precedenza, dangling else ed errori classici.",
              sections: 11,
              figures: 5,
              readTime: "30 min",
              status: "available",
              topics: ["selezione", "if", "else", "else if", "annidamento", "relazionali", "logici", "corto circuito", "precedenza", "dangling else", "valore assoluto", "voto"]
            },
            {
              id: "programmazione-1/02.6",
              code: "02.6",
              title: "Esercizi sulle strutture di selezione (1–10)",
              href: "corsi/programmazione-1/02-6-esercizi-strutture-selezione.html",
              slides: "PDF 02 (3 es.) · PDF 03 (7 es.)",
              summary: "Tutti i dieci esercizi condizionali in C: multipli con corto circuito, caratteri consecutivi, triangolo, valore assoluto, anno bisestile, esame, massimo, segno, equazione 1° grado e voto.",
              sections: 2,
              figures: 2,
              readTime: "32 min",
              status: "available",
              topics: ["esercizi", "multipli", "caratteri consecutivi", "triangolo", "valore assoluto", "bisestile", "promosso", "maggiore", "segno", "equazione", "voto"]
            },
            {
              id: "programmazione-1/02.7",
              code: "02.7",
              title: "Strutture di iterazione",
              href: "corsi/programmazione-1/02-7-strutture-di-iterazione.html",
              slides: "PDF 01_strutture_controllo (pag. 16–33)",
              summary: "Cicli while, for e do-while, fattoriale con accumulatore e controllo anti-overflow, contatori, autoincremento/autodecremento, cicli annidati ed errori tipici.",
              sections: 11,
              figures: 4,
              readTime: "30 min",
              status: "available",
              topics: ["iterazione", "while", "for", "do-while", "fattoriale", "accumulatore", "overflow", "contatore", "autoincremento", "cicli annidati", "off-by-one"]
            }
          ],
          showPlaceholderSlot: false
        },
        {
          id: "03",
          code: "Modulo 03",
          title: "Array, cicli e matrici",
          description: "Array monodimensionali, algoritmi iterativi senza array, esercizi e applicazioni avanzate (polinomi e istogrammi), matrici bidimensionali ed esercizi.",
          lessons: [
            {
              id: "programmazione-1/03.1",
              code: "03.1",
              title: "Gli array: dichiarazione, indici, memoria e operazioni",
              href: "corsi/programmazione-1/03-1-array-dichiarazione-indici-memoria.html",
              slides: "PDF 01_array (14 pag.)",
              summary: "Dichiarazione e indici da 0 a DIM-1, accessi fuori dai limiti (UB), memoria contigua e sizeof (%zu), divieto VLA, inizializzazione, scansione con for e copia elemento per elemento.",
              sections: 10,
              figures: 4,
              readTime: "28 min",
              status: "available",
              topics: ["array", "vettore", "indici", "memoria contigua", "sizeof", "size_t", "vla", "inizializzazione", "for", "copia"]
            },
            {
              id: "programmazione-1/03.2",
              code: "03.2",
              title: "Algoritmi iterativi senza array",
              href: "corsi/programmazione-1/03-2-algoritmi-iterativi-senza-array.html",
              slides: "PDF 03 (es. 1–5) · PDF 02 (es. 2–4)",
              summary: "Otto esercizi iterativi (più variante -1) senza array: numeri pari, somma 0..n, multipli di 3, vocali fino a #, tabellina n×n, test di primalità, media fino a 0 e pari/dispari.",
              sections: 2,
              figures: 1,
              readTime: "30 min",
              status: "available",
              topics: ["iterazione", "contatore", "accumulatore", "pari", "multipli", "vocali", "getchar", "eof", "sentinella", "tabellina", "primo", "break", "continue"]
            },
            {
              id: "programmazione-1/03.3",
              code: "03.3",
              title: "Esercizi sugli array",
              href: "corsi/programmazione-1/03-3-esercizi-sugli-array.html",
              slides: "PDF 02 · PDF 03 · PDF 02_matrici",
              summary: "Cinque esercizi completi sugli array: media di 15 interi, scansione diretta/inversa e conteggi, somme col precedente, coppia di somma massima e duplicazione delle vocali.",
              sections: 2,
              figures: 1,
              readTime: "28 min",
              status: "available",
              topics: ["array", "media", "scansione inversa", "conteggi", "somme consecutive", "coppia massima", "vocali", "due indici"]
            },
            {
              id: "programmazione-1/03.4",
              code: "03.4",
              title: "Polinomi e istogrammi verticali",
              href: "corsi/programmazione-1/03-4-polinomi-e-istogrammi.html",
              slides: "PDF 02_matrici (primi 3 es.)",
              summary: "Prodotto di due polinomi di grado massimo 8 (tabella dei termini incrociati e risultato[i+j]) e istogrammi verticali verso il basso e verso l'alto con allineamento dinamico %*d.",
              sections: 4,
              figures: 2,
              readTime: "30 min",
              status: "available",
              topics: ["polinomi", "grado", "convoluzione", "istogramma", "verticale", "massimo", "printf", "allineamento"]
            },
            {
              id: "programmazione-1/03.5",
              code: "03.5",
              title: "Le matrici: dichiarazione, indici, memoria e cicli annidati",
              href: "corsi/programmazione-1/03-5-matrici-dichiarazione-indici-memoria.html",
              slides: "PDF 01_matrici (3 pag.)",
              summary: "Array bidimensionali in C: dichiarazione m[RIGHE][COLONNE], indici (i, j), linearizzazione row-major k = i*C + j, sizeof, scansione per righe e colonne e copia cella per cella.",
              sections: 8,
              figures: 2,
              readTime: "24 min",
              status: "available",
              topics: ["matrici", "array 2d", "row-major", "linearizzazione", "sizeof", "righe", "colonne", "copia"]
            },
            {
              id: "programmazione-1/03.6",
              code: "03.6",
              title: "Esercizi sulle matrici: identità, rotazione e simmetria",
              href: "corsi/programmazione-1/03-6-esercizi-sulle-matrici.html",
              slides: "PDF 02_matrici (ultimi 3 es.)",
              summary: "Tre esercizi completi sulle matrici quadrate: verifica identità 8×8, rotazione 90° antioraria 5×5 (con confronto trasposizione e oraria) e simmetria 5×5 sul triangolo superiore.",
              sections: 5,
              figures: 3,
              readTime: "28 min",
              status: "available",
              topics: ["matrici", "identità", "diagonale principale", "rotazione", "antioraria", "trasposta", "simmetria"]
            }
          ],
          showPlaceholderSlot: false
        },
        {
          id: "04",
          code: "Modulo 04",
          title: "Sottoprogrammi e funzioni",
          description: "Funzioni e procedure void, prototipi C17, visibilità e stack, passaggio dei parametri, esercizi su fattoriale/binomiale/composizione e cifrario di Cesare.",
          lessons: [
            {
              id: "programmazione-1/04.1",
              code: "04.1",
              title: "I sottoprogrammi: funzioni, prototipi, definizione e chiamata",
              href: "corsi/programmazione-1/04-1-sottoprogrammi-funzioni-prototipi.html",
              slides: "PDF 01_sottoprogrammi (pag. 1–20)",
              summary: "Modello black box, vantaggi e scomposizione funzionale, funzioni vs procedure void, prototipi (void) in C17, parametri formali/attuali, return, fattoriale e coefficiente binomiale.",
              sections: 12,
              figures: 4,
              readTime: "30 min",
              status: "available",
              topics: ["sottoprogrammi", "funzioni", "void", "prototipo", "parametri", "return", "black box", "fattoriale", "binomiale"]
            },
            {
              id: "programmazione-1/04.2",
              code: "04.2",
              title: "Visibilità, record di attivazione e stack",
              href: "corsi/programmazione-1/04-2-visibilita-record-attivazione-stack.html",
              slides: "PDF 01_sottoprogrammi (pag. 21–35)",
              summary: "Struttura del programma, scope locale e globale, shadowing, struct, record di attivazione, stack LIFO (push/pop) con simulatore main -> a -> b -> c e chiamate ripetute.",
              sections: 12,
              figures: 3,
              readTime: "28 min",
              status: "available",
              topics: ["scope", "visibilità", "shadowing", "record di attivazione", "stack", "lifo", "push", "pop", "durata di vita"]
            },
            {
              id: "programmazione-1/04.3",
              code: "04.3",
              title: "Scambio di informazioni e passaggio dei parametri",
              href: "corsi/programmazione-1/04-3-scambio-informazioni-passaggio-parametri.html",
              slides: "PDF 01_sottoprogrammi (pag. 36–44)",
              summary: "Comunicazione chiamante–chiamato, passaggio per posizione e per valore, traccia della circonferenza (pag. 40–44), return vs assegnazione e introduzione al passaggio per indirizzo (& e *).",
              sections: 9,
              figures: 3,
              readTime: "26 min",
              status: "available",
              topics: ["parametri", "passaggio per valore", "passaggio per indirizzo", "puntatore", "circonferenza", "return", "chiamante", "chiamato"]
            },
            {
              id: "programmazione-1/04.4",
              code: "04.4",
              title: "Fattoriale, binomiale e validazione degli interi",
              href: "corsi/programmazione-1/04-4-fattoriale-binomiale-validazione.html",
              slides: "PDF 02_esercizi_assegnati(3) (pag. 1)",
              summary: "Sei esercizi progressivi sui sottoprogrammi: fattoriale (unsigned long long), binomiale composto, acquisizione robusta fgets+strtol, leggi_positivo e binomiale a due livelli di validazione.",
              sections: 8,
              figures: 3,
              readTime: "30 min",
              status: "available",
              topics: ["fattoriale", "binomiale", "validazione", "fgets", "strtol", "errno", "eof", "composizione"]
            },
            {
              id: "programmazione-1/04.5",
              code: "04.5",
              title: "Esercizi sui sottoprogrammi: valore assoluto, massimo e media",
              href: "corsi/programmazione-1/04-5-valore-assoluto-massimo-media.html",
              slides: "PDF 02_esercizi_assegnati(3) (pag. 1–2)",
              summary: "Tre esercizi di progettazione modulare: val_abs con protezione INT_MIN (unsigned int), massimo riutilizzato in massimo(massimo(a, b), c) con controllo isfinite e media di due interi via double.",
              sections: 4,
              figures: 2,
              readTime: "28 min",
              status: "available",
              topics: ["sottoprogrammi", "valore assoluto", "int_min", "unsigned int", "massimo", "isfinite", "media", "double", "composizione"]
            },
            {
              id: "programmazione-1/04.6",
              code: "04.6",
              title: "Il cifrario di Cesare: cifratura, decifratura e confronto",
              href: "corsi/programmazione-1/04-6-cifrario-di-cesare.html",
              slides: "PDF 02_esercizi_assegnati(3) (pag. 1)",
              summary: "Unità conclusiva sui sottoprogrammi: ruota circolare mod 26, verificalettera, cifra, decifra, correzione Z→A (z→c), fgets su originale[22], laboratorio sincronizzato e verifica manuale fino a '\\0'.",
              sections: 8,
              figures: 4,
              readTime: "34 min",
              status: "available",
              topics: ["cifrario di cesare", "stringhe", "fgets", "modulo 26", "verificalettera", "cifra", "decifra", "terminatore nullo", "confronto stringhe"]
            }
          ],
          showPlaceholderSlot: false
        }
      ]
    },
    {
      id: "programmazione-lab",
      code: "PROG LAB",
      title: "Programmazione Laboratorio",
      shortTitle: "Prog. Laboratorio",
      area: "Informatica",
      folder: "corsi/programmazione-lab",
      description: "Ambiente di lavoro Linux (Ubuntu), file system, shell Bash, terminale e strumenti per scrivere, compilare e verificare programmi in linguaggio C.",
      modules: [
        {
          id: "00",
          code: "Modulo 00",
          title: "Dev-C++ e compilatori C su Windows",
          description: "Installazione, creazione, compilazione, esecuzione e debugging di programmi C in ambiente Dev-C++.",
          lessons: [
            {
              id: "programmazione-lab/00.1",
              code: "00.1",
              title: "Dev-C++: installazione, creazione, compilazione ed esecuzione",
              href: "corsi/programmazione-lab/00-1-devcpp-installazione-compilazione-esecuzione.html",
              slides: "00 Istruzioni per compilatori C per Windows.pdf (pag. 1–4)",
              summary: "Ambiente IDE Dev-C++ (6 aree), salvataggio sorgente .c, anatomia hello world, scorciatoie F9/F10/F11/F12, log di compilazione e diagnostica dell'errore ';' mancante.",
              sections: 9,
              figures: 5,
              readTime: "20 min",
              status: "available",
              topics: ["dev-c++", "ide", "windows", "compilazione", "esecuzione", "linker", "hello world", "f9", "f10", "f11", "log", "errori", "warning", "punto e virgola"]
            },
            {
              id: "programmazione-lab/00.2",
              code: "00.2",
              title: "Dev-C++: debugging, breakpoint e controllo delle variabili",
              href: "corsi/programmazione-lab/00-2-devcpp-debugging-breakpoint-variabili.html",
              slides: "00 Istruzioni per compilatori C per Windows.pdf (pag. 5–7)",
              summary: "Configurazione informazioni di debug (-g), simulatore debugger interattivo, breakpoint (F4), avvio (F5), Step Successivo/Interno/Esterno e osservazione delle variabili (Watch).",
              sections: 8,
              figures: 4,
              readTime: "20 min",
              status: "available",
              topics: ["debugging", "debugger", "breakpoint", "f4", "f5", "f6", "step over", "step into", "step out", "watch", "osservazione", "variabili", "-g", "-o0"]
            }
          ],
          showPlaceholderSlot: false
        },
        {
          id: "01",
          code: "Modulo 01",
          title: "Linux, file system e ambiente di lavoro",
          description: "Dalla struttura del sistema operativo Linux e del file system ad albero alla shell Bash e agli strumenti di laboratorio.",
          lessons: [
            {
              id: "programmazione-lab/01.1",
              code: "01.1",
              title: "Linux e file system",
              href: "corsi/programmazione-lab/01-1-linux-e-file-system.html",
              slides: "LabProgrammazione-Lez1.pdf (slide 1–22)",
              summary: "Kernel Linux vs sistema operativo, distribuzioni e Ubuntu, tipi di file e link, albero gerarchico con radice /, path assoluti e relativi, simboli ~ . .. e 16 directory principali.",
              sections: 8,
              figures: 8,
              readTime: "24 min",
              status: "available",
              topics: ["linux", "kernel", "open source", "distribuzioni", "ubuntu", "debian", "file system", "link", "albero", "radice", "path", "percorso assoluto", "percorso relativo", "home", "directory"]
            },
            {
              id: "programmazione-lab/01.2",
              code: "01.2",
              title: "Ambiente di lavoro e shell Bash",
              href: "corsi/programmazione-lab/01-2-ambiente-lavoro-shell-bash.html",
              slides: "LabProgrammazione-Lez1.pdf (slide 23–41, 43–44)",
              summary: "GUI e CLI sullo stesso file system, terminale vs shell Bash, anatomia del prompt, sintassi comando [opzioni] [argomenti], maiuscole/minuscole, man/help/--help, TAB, Gedit e primo esercizio.",
              sections: 10,
              figures: 8,
              readTime: "22 min",
              status: "available",
              topics: ["gui", "cli", "terminale", "shell", "bash", "prompt", "sintassi", "opzioni", "case sensitive", "man", "help", "tab", "autocompletamento", "gedit", "pwd", "ls"]
            },
            {
              id: "programmazione-lab/01.3",
              code: "01.3",
              title: "Gestione di file e directory",
              href: "corsi/programmazione-lab/01-3-gestione-file-directory.html",
              slides: "LabProgrammazione-Lez1.pdf (slide 43–44, 47–53) · unix-commands.pdf",
              summary: "Navigazione e gestione del file system: pwd, ls (-l/-a/-R/-lh/-1), cd, mkdir (-p), touch, cp, mv, rm/rmdir, cat/less/head/tail, grep, wc, sort, split, cmp, diff ed esercizio ProvaLab01.",
              sections: 13,
              figures: 8,
              readTime: "30 min",
              status: "available",
              topics: ["pwd", "ls", "cd", "mkdir", "touch", "cp", "mv", "rm", "rmdir", "cat", "less", "more", "head", "tail", "grep", "wc", "sort", "split", "cmp", "diff", "vi", "emacs"]
            },
            {
              id: "programmazione-lab/01.4",
              code: "01.4",
              title: "Proprietà e permessi dei file in Linux",
              href: "corsi/programmazione-lab/01-4-proprieta-e-permessi.html",
              slides: "LabProgrammazione-Lez1.pdf (slide 45–46, 54, 60) · unix-commands.pdf",
              summary: "User (u), group (g), others (o), permessi rwx su file e directory, selezione u/g/o, ls -l e ls -ld, chmod simbolico e ottale (calcolatore 3×3), chown, chgrp, id ed esercizio ProvaPermessi01.",
              sections: 10,
              figures: 7,
              readTime: "26 min",
              status: "available",
              topics: ["permessi", "proprietà", "user", "group", "others", "rwx", "chmod", "ottale", "simbolico", "chown", "chgrp", "id", "umask", "directory", "sticky bit"]
            },
            {
              id: "programmazione-lab/01.5",
              code: "01.5",
              title: "Funzionalità della shell Bash",
              href: "corsi/programmazione-lab/01-5-funzionalita-shell-bash.html",
              slides: "LabProgrammazione-Lez1.pdf (slide 42, 55) · unix-commands.pdf",
              summary: "Flussi stdin/stdout/stderr (0/1/2), redirezione (>, >>, <, 2>, 2>&1), pipe (|), globbing interattivo, brace expansion, virgolette, alias, variabili d'ambiente, history ed esercizio ProvaShell01.",
              sections: 10,
              figures: 7,
              readTime: "26 min",
              status: "available",
              topics: ["stdin", "stdout", "stderr", "redirezione", "pipe", "globbing", "brace expansion", "virgolette", "alias", "export", "printenv", "path", "unset", "history"]
            },
            {
              id: "programmazione-lab/01.6",
              code: "01.6",
              title: "Script Bash ed esercitazioni",
              href: "corsi/programmazione-lab/01-6-script-bash-esercitazioni.html",
              slides: "LabProgrammazione-Lez1.pdf (slide 56–61)",
              summary: "Scripting Bash vs compilazione C, shebang #!/bin/bash, ./hello.sh vs bash vs bash -n, set -e e || exit 1, versione corretta dello script trash, Esercizio 1 (USER/C-prog) ed Esercizio 2 (primo.sh).",
              sections: 9,
              figures: 6,
              readTime: "24 min",
              status: "available",
              topics: ["script", "bash", "shebang", "chmod", "set -e", "trash", "primo.sh", "stampa.c", "esercizio", "crlf", "lf"]
            },
            {
              id: "programmazione-lab/01.7",
              code: "01.7",
              title: "Altri strumenti UNIX",
              href: "corsi/programmazione-lab/01-7-altri-strumenti-unix.html",
              slides: "unix-commands.pdf (Process Control, Compiler, Help)",
              summary: "Programmi e processi (PID), ps, foreground/background (&), job control (jobs, fg, bg, Ctrl+C/Z/S/Q), segnali con kill, info utente/sistema, script, compilazione C con cc (-std=c17 -Wall -Wextra -pedantic) ed esercizio finale.",
              sections: 11,
              figures: 6,
              readTime: "26 min",
              status: "available",
              topics: ["pid", "processi", "ps", "foreground", "background", "jobs", "fg", "bg", "kill", "sigterm", "sigkill", "whoami", "quota", "script", "cc", "a.out", "lint"]
            }
          ],
          showPlaceholderSlot: false
        },
        {
          id: "02",
          code: "Modulo 02",
          title: "Introduzione a GCC ed esercizi in C",
          description: "Compilazione da terminale con GCC, conversioni numeriche, cast e parità, calcoli con il denaro e gestione dei caratteri con scanf.",
          lessons: [
            {
              id: "programmazione-lab/02.1",
              code: "02.1",
              title: "GCC e primi programmi in C: conversioni e area del cerchio",
              href: "corsi/programmazione-lab/02-1-gcc-primi-programmi-c.html",
              slides: "Soluzioni.zip / Testo.pdf (pag. 1–4, Es. 1–4)",
              summary: "Compilazione GCC (-o, non --o), float, scanf/printf, #define e primi 4 esercizi: gradirad.c, areaCerchio.c, velocita.c (0.64 vs fattore fisico) e temperatura.c (Celsius→Fahrenheit).",
              sections: 9,
              figures: 5,
              readTime: "24 min",
              status: "available",
              topics: ["gcc", "-o", "a.out", "float", "scanf", "printf", "define", "gradirad", "area cerchio", "velocita", "mph", "celsius", "fahrenheit"]
            },
            {
              id: "programmazione-lab/02.2",
              code: "02.2",
              title: "Conversioni di tipo, parte intera e decimale, resto e parità",
              href: "corsi/programmazione-lab/02-2-conversioni-tipo-parita.html",
              slides: "Soluzioni.zip / Testo.pdf (pag. 5, Es. 6–7)",
              summary: "Conversione implicita e cast (int), troncamento verso zero sulla retta, parteintdec.c (originale vs 2 righe %g), divisione / e resto % (negativi), ! e !!, pari.c corretto con !!(num % 2).",
              sections: 8,
              figures: 4,
              readTime: "24 min",
              status: "available",
              topics: ["cast", "troncamento", "float", "int", "parte intera", "parte decimale", "parteintdec", "modulo", "resto", "negazione", "pari", "dispari"]
            },
            {
              id: "programmazione-lab/02.3",
              code: "02.3",
              title: "Calcoli con il denaro: banconote, bottigliette e resto in monete",
              href: "corsi/programmazione-lab/02-3-calcoli-denaro-banconote-resto.html",
              slides: "Soluzioni.zip / Testo.pdf (pag. 4 Es. 5, pag. 5 Es. 10)",
              summary: "Totale banconote (portafogli.c), macchinetta.c (bottigliette da 40 cent e resto in monete da 20, 10, 5, 1), posizione del cast (int)cifra*100 e precisione float vs double.",
              sections: 9,
              figures: 4,
              readTime: "26 min",
              status: "available",
              topics: ["portafogli", "banconote", "macchinetta", "centesimi", "resto", "monete", "cast", "float", "double", "divisione intera"]
            },
            {
              id: "programmazione-lab/02.4",
              code: "02.4",
              title: "Caratteri, conversione minuscolo-maiuscolo e acquisizione con scanf",
              href: "corsi/programmazione-lab/02-4-caratteri-scanf.html",
              slides: "Soluzioni.zip / Testo.pdf (pag. 5, Es. 8–9)",
              summary: "Tipo char e codifica ASCII, conversione car - 'a' + 'A' (carintomaiuscolo.c), newline residuo con scanf %c e confronto delle 4 alternative di duecaratteri.c.",
              sections: 8,
              figures: 4,
              readTime: "24 min",
              status: "available",
              topics: ["char", "ascii", "carintomaiuscolo", "duecaratteri", "scanf", "%c", "newline", "spaziatura", "%*c", "maiuscolo", "minuscolo"]
            }
          ],
          showPlaceholderSlot: false
        },
        {
          id: "03",
          code: "Modulo 03",
          title: "Costrutti condizionali e primi cicli",
          description: "Selezione if/else if/else, operatori logici e cortocircuito, esercizi su caratteri, anno bisestile, equazioni, triangoli, scacchiera e primi cicli in C.",
          lessons: [
            {
              id: "programmazione-lab/03.1",
              code: "03.1",
              title: "Costrutti condizionali, classificazione dei caratteri e anno bisestile",
              href: "corsi/programmazione-lab/03-1-costrutti-condizionali-caratteri-bisestile.html",
              slides: "Soluzioni(1).zip / Testo.pdf (pag. 1–4, 8 · Es. 1, 3)",
              summary: "if, if-else ed else if vs if separati, operatori relazionali e logici (&&, ||, !) con cortocircuito, classificazione ASCII (esercizio_01.c) e anno bisestile gregoriano (bisestile.c).",
              sections: 10,
              figures: 4,
              readTime: "24 min",
              status: "available",
              topics: ["if", "else if", "condizioni", "operatori logici", "cortocircuito", "ascii", "esercizio_01", "bisestile", "modulo", "scanf"]
            },
            {
              id: "programmazione-lab/03.2",
              code: "03.2",
              title: "Condizioni annidate, equazione di secondo grado e classificazione dei triangoli",
              href: "corsi/programmazione-lab/03-2-condizioni-annidate-equazione-triangoli.html",
              slides: "Soluzioni(1).zip / Testo.pdf (pag. 3–4, 9–10 · Es. 2, 4)",
              summary: "if annidati, discriminante di ax²+bx+c=0 (eq.c), leggi di De Morgan, disuguaglianza triangolare e classificazione equilatero/isoscele/scaleno (triangolo.c).",
              sections: 9,
              figures: 4,
              readTime: "26 min",
              status: "available",
              topics: ["if annidati", "discriminante", "equazione secondo grado", "eq.c", "de morgan", "triangolo.c", "disuguaglianza triangolare", "equilatero", "isoscele", "scaleno"]
            },
            {
              id: "programmazione-lab/03.3",
              code: "03.3",
              title: "Calcolatrice e calcolo dei fusi orari",
              href: "corsi/programmazione-lab/03-3-calcolatrice-fusi-orari.html",
              slides: "Soluzioni(1).zip / Testo.pdf (pag. 5, 11 · Es. 5, 6)",
              summary: "Calcolatrice intera con guardia divisione per zero e INT_MIN / -1 (operazione.c), costanti simboliche #define, riporto dei minuti e cambio giorno per San Francisco e Teheran (fuso.c).",
              sections: 7,
              figures: 3,
              readTime: "24 min",
              status: "available",
              topics: ["calcolatrice", "operazione.c", "divisione intera", "divisione per zero", "limits.h", "define", "fuso.c", "fusi orari", "riporto", "san francisco", "teheran"]
            },
            {
              id: "programmazione-lab/03.4",
              code: "03.4",
              title: "Coordinate della scacchiera, posizione della regina e del re",
              href: "corsi/programmazione-lab/03-4-scacchiera-regina-re.html",
              slides: "Soluzioni(1).zip / Testo.pdf (pag. 6 · Es. 7)",
              summary: "Scacchiera 8×8 con origine (1,1) in basso a sinistra, validazione a 3 livelli, differenze dx/dy, direzioni verticali, orizzontali e diagonali e confronto pendenza float vs intero (regina.c).",
              sections: 7,
              figures: 2,
              readTime: "26 min",
              status: "available",
              topics: ["scacchiera", "regina.c", "coordinate", "dx", "dy", "diagonali", "pendenza", "de morgan", "define"]
            },
            {
              id: "programmazione-lab/03.5",
              code: "03.5",
              title: "Introduzione ai cicli: tabelline, asterischi e media di dieci numeri",
              href: "corsi/programmazione-lab/03-5-introduzione-cicli-tabelline-asterischi-media.html",
              slides: "Soluzioni(1).zip / Testo.pdf (pag. 7 · Es. 8, 9, 11)",
              summary: "Cicli while, for e do-while, errori off-by-one, contatore vs accumulatore, tabellina con guardia INT_MAX / 10 (Es. 8), riga di asterischi (Es. 9) e media di 10 double senza array (Es. 11).",
              sections: 8,
              figures: 4,
              readTime: "26 min",
              status: "available",
              topics: ["cicli", "while", "for", "do-while", "off-by-one", "tabellina", "asterischi", "media", "accumulatore", "contatore", "limits.h"]
            },
            {
              id: "programmazione-lab/03.6",
              code: "03.6",
              title: "Conteggio delle cifre e numeri strettamente monotoni decrescenti",
              href: "corsi/programmazione-lab/03-6-conteggio-cifre-monotonia-decrescente.html",
              slides: "Soluzioni(1).zip / Testo.pdf (pag. 7 · Es. 10, 12 · nummonotono.c)",
              summary: "Estrazione cifre con % 10 e /= 10, conteggio cifre inclusi 0 e negativi con while e do-while (Es. 10) e flag logico con terminazione anticipata per numeri strettamente monotoni decrescenti (Es. 12).",
              sections: 7,
              figures: 3,
              readTime: "26 min",
              status: "available",
              topics: ["cifre", "modulo", "divisione intera", "while", "do-while", "monotono", "nummonotono.c", "flag", "terminazione anticipata", "int_min"]
            }
          ],
          showPlaceholderSlot: false
        },
        {
          id: "04",
          code: "Modulo 04",
          title: "Esercizi sui cicli e introduzione a GDB",
          description: "Validazione con do-while, divisori, sequenze con sentinella, cicli annidati grafici, successioni numeriche, cifre/palindromi e debugging con GDB.",
          lessons: [
            {
              id: "programmazione-lab/04.1",
              code: "04.1",
              title: "Cicli, divisori e media di una sequenza con sentinella",
              href: "corsi/programmazione-lab/04-1-cicli-divisori-media-sentinella.html",
              slides: "Soluzioni(2).zip / Testo.pdf (pag. 1–2 · Es. 1, 2 · div.c, medsequenza.c)",
              summary: "Ripasso while/do-while per validazione input, ricerca divisori positivi con guardia INT_MAX (div.c) e media/conteggio con sentinella -1, cast pre-divisione e controllo cont == 0 (medsequenza.c).",
              sections: 7,
              figures: 3,
              readTime: "26 min",
              status: "available",
              topics: ["do-while", "while", "validazione", "divisori", "div.c", "sentinella", "medsequenza.c", "media", "cast", "limits.h"]
            },
            {
              id: "programmazione-lab/04.2",
              code: "04.2",
              title: "Cicli annidati: rettangolo pieno e rettangolo con bordi",
              href: "corsi/programmazione-lab/04-2-cicli-annidati-rettangoli.html",
              slides: "Soluzioni(2).zip / Testo.pdf (pag. 2, 4–5 · Es. 3, 4)",
              summary: "Cicli for e while annidati, indici (i, j), posizione di \\n e j = 0, rettangolo pieno (rettangolo1.c, rettangolo1while.c) e con bordi * e interno X (rettangolo2.c, rettangolo2while.c).",
              sections: 7,
              figures: 3,
              readTime: "26 min",
              status: "available",
              topics: ["cicli annidati", "rettangolo1.c", "rettangolo2.c", "for", "while", "bordo", "matrici", "indici"]
            },
            {
              id: "programmazione-lab/04.3",
              code: "04.3",
              title: "Quadrato con diagonale principale e tavola pitagorica",
              href: "corsi/programmazione-lab/04-3-quadrato-diagonale-tavola-pitagorica.html",
              slides: "Soluzioni(2).zip / Testo.pdf (pag. 2, 6 · Es. 5, 6)",
              summary: "Diagonale principale i == j vs secondaria (rettangolo3.c, rettangolo3while.c), tavola pitagorica 10×10 con contatori da 1, simmetria e allineamento %4d.",
              sections: 7,
              figures: 3,
              readTime: "26 min",
              status: "available",
              topics: ["quadrato", "diagonale principale", "rettangolo3.c", "tavola pitagorica", "%4d", "cicli annidati", "simmetria"]
            },
            {
              id: "programmazione-lab/04.4",
              code: "04.4",
              title: "Numeri triangolari, somma e prodotto in base a un indice",
              href: "corsi/programmazione-lab/04-4-numeri-triangolari-somma-prodotto.html",
              slides: "Soluzioni(2).zip / Testo.pdf (pag. 3, 7 · Es. 7, 8)",
              summary: "Verifica dei numeri triangolari con while e guardia anti-overflow break (numtriangolare.c) e partizione somma/prodotto attorno a un indice 0..9 senza array con elementi neutri 0 e 1 (sommaprod.c).",
              sections: 7,
              figures: 3,
              readTime: "26 min",
              status: "available",
              topics: ["numeri triangolari", "numtriangolare.c", "sommaprod.c", "break", "overflow", "elementi neutri", "limits.h", "long long"]
            },
            {
              id: "programmazione-lab/04.5",
              code: "04.5",
              title: "Inversione delle cifre, numeri palindromi e numeri affiatati",
              href: "corsi/programmazione-lab/04-5-inversione-palindromi-affiatati.html",
              slides: "Soluzioni(2).zip / Testo.pdf (pag. 3 · Es. 9, 10)",
              summary: "Ricostruzione rev = rev * 10 + rem con long long e gestione dei negativi (invpalindromo.c); coppie di numeri affiatati con prodotto cifre e terminazione anticipata (numeriaffiatati.c).",
              sections: 7,
              figures: 2,
              readTime: "26 min",
              status: "available",
              topics: ["inversione", "palindromo", "invpalindromo.c", "affiatati", "numeriaffiatati.c", "prodotto cifre", "long long", "overflow"]
            },
            {
              id: "programmazione-lab/04.6",
              code: "04.6",
              title: "Stato del programma, debugging e introduzione a GDB",
              href: "corsi/programmazione-lab/04-6-stato-debugging-gdb.html",
              slides: "Soluzioni(2).zip / Testo.pdf (pag. 8–14 · Introduzione a GDB)",
              summary: "Bug, debugging, stato del programma, crash/loop infinito/errore logico, compilazione gcc -g -O0, avvio gdb e simulazione guidata di breakpoint, continue e print.",
              sections: 7,
              figures: 3,
              readTime: "26 min",
              status: "available",
              topics: ["gdb", "debugging", "bug", "stato", "breakpoint", "gcc -g", "print", "next", "continue", "info locals"]
            }
          ],
          showPlaceholderSlot: false
        }
      ]
    },
    {
      id: "analisi-1",
      code: "AN I",
      title: "Analisi I",
      shortTitle: "Analisi I",
      area: "Matematica",
      folder: "corsi/analisi-1",
      description: "Numeri reali, successioni, limiti, continuità, calcolo differenziale e integrale per funzioni di una variabile reale.",
      modules: [
        {
          id: "01",
          code: "Modulo 01",
          title: "Contenuti del corso in preparazione",
          description: "Spazio predisposto per le dispense interattive di Analisi I (definizioni, grafici dinamici, dimostrazioni guidate ed esercizi svolti).",
          lessons: [],
          showPlaceholderSlot: true
        }
      ]
    },
    {
      id: "algebra-lineare",
      code: "ALG L",
      title: "Algebra Lineare",
      shortTitle: "Algebra Lineare",
      area: "Matematica",
      folder: "corsi/algebra-lineare",
      description: "Vettori, matrici, sistemi lineari, spazi vettoriali, applicazioni lineari, autovalori, autovettori e diagonalizzazione.",
      modules: [
        {
          id: "01",
          code: "Modulo 01",
          title: "Contenuti del corso in preparazione",
          description: "Spazio predisposto per le dispense interattive di Algebra Lineare (matrici, riduzioni di Gauss, visualizzazioni geometriche ed esercizi).",
          lessons: [],
          showPlaceholderSlot: true
        }
      ]
    },
    {
      id: "matematica-di-base",
      code: "MAT B",
      title: "Matematica di Base",
      shortTitle: "Matematica di Base",
      area: "Matematica",
      folder: "corsi/matematica-di-base",
      description: "Insiemi, logica proposizionale, relazioni, funzioni, induzione, combinatoria elementare e basi di aritmetica.",
      modules: [
        {
          id: "01",
          code: "Modulo 01",
          title: "Contenuti del corso in preparazione",
          description: "Spazio predisposto per le dispense interattive di Matematica di Base (teoria degli insiemi, dimostrazioni per induzione ed esercizi).",
          lessons: [],
          showPlaceholderSlot: true
        }
      ]
    },
    {
      id: "easo",
      code: "EASO",
      title: "Elementi di architettura e sistemi operativi (EASO)",
      shortTitle: "EASO",
      area: "Sistemi",
      folder: "corsi/easo",
      description: "Architettura degli elaboratori, rappresentazione binaria, CPU, gerarchia di memoria, processi, scheduling e gestione delle risorse.",
      modules: [
        {
          id: "01",
          code: "Modulo 01",
          title: "Contenuti del corso in preparazione",
          description: "Spazio predisposto per le dispense interattive di Elementi di architettura e sistemi operativi (EASO).",
          lessons: [],
          showPlaceholderSlot: true
        }
      ]
    }
  ]
};
