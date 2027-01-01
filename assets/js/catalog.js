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
        },
        {
          id: "05",
          code: "Modulo 05",
          title: "Array e sequenze avanzate",
          description: "Dichiarazione, inizializzazione e scansione degli array, caratteri, array ordinati con sentinella, MCD/mcm e coppie consecutive.",
          lessons: [
            {
              id: "programmazione-lab/05.1",
              code: "05.1",
              title: "Array: dichiarazione, inizializzazione, voti e ricerca delle occorrenze",
              href: "corsi/programmazione-lab/05-1-array-voti-occorrenze.html",
              slides: "Testo.zip / Testo.pdf (pag. 1–10, 12 · Es. array 1, 3)",
              summary: "Memoria contigua, indici 0..N-1, inizializzazione completa/parziale/{0}, char word[] senza '\\0', statistiche su 10 voti 18..30 (esercizio_01array.c) e conteggio occorrenze (esercizio_03array.c).",
              sections: 7,
              figures: 3,
              readTime: "28 min",
              status: "available",
              topics: ["array", "indici", "inizializzazione", "esercizio_01array.c", "esercizio_03array.c", "voti", "occorrenze", "scansione", "overflow"]
            },
            {
              id: "programmazione-lab/05.2",
              code: "05.2",
              title: "Array di caratteri: inversione, vocali e combinazioni di colori",
              href: "corsi/programmazione-lab/05-2-array-caratteri-mastermind.html",
              slides: "Testo.zip / Testo.pdf (pag. 11, 14 · esercizio_02array.c, mastermind.c)",
              summary: "Array char senza '\\0', gestione Invio con getchar(), inversione sul posto in N/2 scambi, sostituzione vocali minuscole e confronto posizionale in mastermind.c.",
              sections: 7,
              figures: 3,
              readTime: "28 min",
              status: "available",
              topics: ["char", "array caratteri", "esercizio_02array.c", "inversione", "swap", "vocali", "mastermind.c", "getchar"]
            },
            {
              id: "programmazione-lab/05.3",
              code: "05.3",
              title: "Array ordinati con sentinella e verifica delle cifre presenti",
              href: "corsi/programmazione-lab/05-3-array-ordinati-cifre-presenti.html",
              slides: "Testo.zip / Testo.pdf (pag. 13 · ordinamentoArray.c, cifrearray.c)",
              summary: "Sentinella STOP (-1) e controllo capacità sizeof, verifica ordine crescente/decrescente con due flag non stretti (ordinamentoArray.c) e doppio flag presenza cifre (cifrearray.c).",
              sections: 7,
              figures: 2,
              readTime: "28 min",
              status: "available",
              topics: ["sentinella", "stop", "sizeof", "ordinamentoArray.c", "flag", "cifrearray.c", "presenza cifre", "terminazione anticipata"]
            },
            {
              id: "programmazione-lab/05.4",
              code: "05.4",
              title: "Massimo comun divisore, minimo comune multiplo e coppie consecutive di quadrati",
              href: "corsi/programmazione-lab/05-4-mcd-mcm-coppie-quadrati.html",
              slides: "Testo.zip / Testo.pdf (pag. 14–15 · mcdmcm.c, coppie.c.c)",
              summary: "Ricerca decrescente del MCD e calcolo sicuro di mcm = (a/MCD)*b in long long (mcdmcm.c); finestra scorrevole senza array per coppie consecutive di quadrati con sentinella 99 (coppie.c.c).",
              sections: 7,
              figures: 2,
              readTime: "28 min",
              status: "available",
              topics: ["mcd", "mcm", "mcdmcm.c", "coppie.c.c", "quadrati", "finestra scorrevole", "sentinella", "overflow", "long long"]
            }
          ],
          showPlaceholderSlot: false
        },
        {
          id: "06",
          code: "Modulo 06",
          title: "Esercizi su array",
          description: "Generazione di sequenze numeriche (Fibonacci e primi), massimi locali, somme cumulative, trasformazioni di caratteri, duplicati e permutazioni.",
          lessons: [
            {
              id: "programmazione-lab/06.1",
              code: "06.1",
              title: "Array: numeri di Fibonacci e numeri primi",
              href: "corsi/programmazione-lab/06-1-array-fibonacci-primi.html",
              slides: "Soluzioni(3).zip / Testo.pdf (pag. 1–3 · Es. 1–2)",
              summary: "Successione di Fibonacci per ricorrenza con confronto {1,1} PDF vs {0,1} sorgente (fibonacci.c) e numeri primi minori di 50 con flag isPrime, limite n/2 e indice primePos con guardia DIM (primi.c).",
              sections: 7,
              figures: 3,
              readTime: "28 min",
              status: "available",
              topics: ["array", "fibonacci", "fibonacci.c", "ricorrenza", "numeri primi", "primi.c", "isPrime", "primePos", "cicli annidati", "capacità"]
            },
            {
              id: "programmazione-lab/06.2",
              code: "06.2",
              title: "Array: massimi locali e somme cumulative per indici pari e dispari",
              href: "corsi/programmazione-lab/06-2-massimi-locali-somme-cumulative.html",
              slides: "Soluzioni(3).zip / Testo.pdf (pag. 4–5 · Es. 3–4)",
              summary: "Conteggio dei massimi locali stretti con gestione separata dei bordi ed errata della slide corretta (minlocali.c); somme cumulative per parità dell'indice in long long e confronto con ricorrenza out[i-2]+in[i] (Es4.c).",
              sections: 7,
              figures: 3,
              readTime: "28 min",
              status: "available",
              topics: ["massimi locali", "minlocali.c", "bordi", "confronti concatenati", "somme cumulative", "Es4.c", "indici pari", "indici dispari", "overflow", "long long", "ricorrenza"]
            },
            {
              id: "programmazione-lab/06.3",
              code: "06.3",
              title: "Array di caratteri: vocali, somma delle cifre e sostituzione delle occorrenze",
              href: "corsi/programmazione-lab/06-3-array-caratteri-vocali-sostituzione.html",
              slides: "Soluzioni(3).zip / Testo.pdf (pag. 6–7 · Es. 5–6)",
              summary: "Array char[20] senza '\\0', scanf(' %c'), '1' vs 1 e conversione ch-'0', sostituzione vocali e bug '1'..'5' corretto in Es5.c; sostituzione case-sensitive di ogni occorrenza di c con r in Es6.c.",
              sections: 7,
              figures: 3,
              readTime: "28 min",
              status: "available",
              topics: ["char", "array caratteri", "scanf %c", "ascii", "Es5.c", "vocali", "somma cifre", "Es6.c", "sostituzione", "case-sensitive"]
            },
            {
              id: "programmazione-lab/06.4",
              code: "06.4",
              title: "Array: eliminazione dei duplicati, valori senza ripetizioni e permutazioni",
              href: "corsi/programmazione-lab/06-4-duplicati-unici-permutazioni.html",
              slides: "Soluzioni(3).zip / Testo.pdf (pag. 8–9 · Es. 7–8 + variante)",
              summary: "Eliminazione duplicati con sentinella 0 e MAX = 100 (duplicati.c), variante dei soli valori di frequenza 1 e verifica delle permutazioni per molteplicità esatte con DIM = 5 (permutazioni.c).",
              sections: 7,
              figures: 2,
              readTime: "28 min",
              status: "available",
              topics: ["duplicati", "duplicati.c", "valori distinti", "frequenza", "sentinella", "permutazioni", "permutazioni.c", "molteplicità", "flag"]
            }
          ],
          showPlaceholderSlot: false
        },
        {
          id: "07",
          code: "Modulo 07",
          title: "Le matrici",
          description: "Array bidimensionali in C, memoria row-major, occorrenze, trasposta, linearizzazione, frequenze, somme per righe/colonne, estremi direzionali e diagonali.",
          lessons: [
            {
              id: "programmazione-lab/07.1",
              code: "07.1",
              title: "Matrici in C: inizializzazione, occorrenze, trasposta e conversione in vettore",
              href: "corsi/programmazione-lab/07-1-matrici-occorrenze-trasposta-vettore.html",
              slides: "Soluzioni(4).zip / Testo.pdf (pag. 1–6 · Es. 1–3)",
              summary: "Array bidimensionali row-major, inizializzazione parziale/{0}, conteggio occorrenze (M1.c), trasposta quadrata T[j][i] = M[i][j] (M2.c) e linearizzazione 4×6 in vettore 24 (M3.c).",
              sections: 7,
              figures: 3,
              readTime: "28 min",
              status: "available",
              topics: ["matrici", "array bidimensionali", "row-major", "M1.c", "occorrenze", "M2.c", "trasposta", "M3.c", "linearizzazione", "vettore"]
            },
            {
              id: "programmazione-lab/07.2",
              code: "07.2",
              title: "Matrici: valori con almeno due occorrenze e carattere più frequente",
              href: "corsi/programmazione-lab/07-2-almeno-due-carattere-frequente.html",
              slides: "Soluzioni(4).zip / Testo.pdf (pag. 7 · Es. 4 + occorrenze.c)",
              summary: "Conteggio in avanti con condizione cont == 2 sulla penultima occorrenza (almeno2.c) e ricerca del carattere più frequente su matrice 3×3 di char con stampa mascherata '*' (occorrenze.c).",
              sections: 7,
              figures: 2,
              readTime: "28 min",
              status: "available",
              topics: ["matrici", "almeno2.c", "penultima", "duplicati", "occorrenze.c", "carattere frequente", "char", "parità", "quattro cicli"]
            },
            {
              id: "programmazione-lab/07.3",
              code: "07.3",
              title: "Matrici: somme per righe e colonne e ricerca dei punteggi massimi",
              href: "corsi/programmazione-lab/07-3-somme-righe-colonne-massimi.html",
              slides: "Soluzioni(4).zip / Testo.pdf (pag. 8 · Es. 5)",
              summary: "Concorso di bruttezza (concorso.c): somme simultanee di righe (Giud) e colonne (Cand) in un'unica passata, verifica totale incrociato (82), indici dei massimi e parità tra candidati 3 e 5.",
              sections: 7,
              figures: 2,
              readTime: "26 min",
              status: "available",
              topics: ["matrici", "concorso.c", "somme righe", "somme colonne", "massimo", "indice", "parità", "accumulatori"]
            },
            {
              id: "programmazione-lab/07.4",
              code: "07.4",
              title: "Matrici: estremi direzionali, gestione dei vicini e navigazione diagonale a zig-zag",
              href: "corsi/programmazione-lab/07-4-estremi-direzionali-zigzag.html",
              slides: "Soluzioni(4).zip / Testo.pdf (pag. 9–10 · Es. 6–7)",
              summary: "Discrepanza minimi PDF vs massimi M4.c, doppio conteggio celle/direzioni (5 vs 6), cortocircuito && e linearizzazione diagonale a zig-zag con priorità sui bordi (navigazione.c).",
              sections: 7,
              figures: 2,
              readTime: "28 min",
              status: "available",
              topics: ["matrici", "M4.c", "estremi direzionali", "vicini", "cortocircuito", "navigazione.c", "zig-zag", "diagonali"]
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
          title: "Numeri reali e intervalli",
          description: "Insiemi numerici, proprietà di campo ordinato di ℝ, postulato di Eudosso-Archimede, intervalli limitati/illimitati e proprietà degli intervalli inscatolati.",
          lessons: [
            {
              id: "analisi-1/01.1",
              code: "01.1",
              title: "Insiemi numerici, proprietà dei numeri reali e intervalli",
              href: "corsi/analisi-1/01-1-insiemi-numerici-proprieta-intervalli.html",
              slides: "01. Numeri reali.pdf, pp. 3–5 e 13",
              summary: "Inclusioni ℕ ⊊ ℤ ⊊ ℚ ⊊ ℝ, campo ordinato, postulato di Eudosso-Archimede, intervalli limitati/illimitati e approssimazione di √2 tramite intervalli inscatolati.",
              sections: 5,
              figures: 7,
              readTime: "24 min",
              status: "available",
              topics: ["insiemi numerici", "naturali", "interi", "razionali", "reali", "irrazionali", "campo ordinato", "eudosso", "archimede", "intervalli", "inscatolati", "radice di 2"]
            },
            {
              id: "analisi-1/01.2",
              code: "01.2",
              title: "Maggioranti, minoranti, massimo, minimo, estremo superiore e inferiore",
              href: "corsi/analisi-1/01-2-maggioranti-minoranti-sup-inf.html",
              slides: "01. Numeri reali.pdf, pp. 6–11",
              summary: "Maggioranti e minoranti, insiemi limitati e illimitati, massimo e minimo, supremum e infimum, teorema di completezza dei numeri reali e procedura in 5 passi.",
              sections: 7,
              figures: 5,
              readTime: "24 min",
              status: "available",
              topics: ["maggioranti", "minoranti", "limitato", "illimitato", "massimo", "minimo", "sup", "inf", "supremum", "infimum", "completezza"]
            },
            {
              id: "analisi-1/01.3",
              code: "01.3",
              title: "Potenze, radici ed esponenti reali",
              href: "corsi/analisi-1/01-3-potenze-radici-esponenti-reali.html",
              slides: "01. Numeri reali.pdf, pp. 14–18",
              summary: "Estensione graduale di aˣ da esponenti naturali a interi negativi, razionali e irrazionali (2^π via intervalli inscatolati), radice quadrata e valore assoluto √(t²) = |t|.",
              sections: 7,
              figures: 5,
              readTime: "24 min",
              status: "available",
              topics: ["potenze", "radici", "ricorrenza", "esponente negativo", "esponente razionale", "esponente irrazionale", "valore assoluto", "intervalli inscatolati"]
            },
            {
              id: "analisi-1/01.4",
              code: "01.4",
              title: "Quantificatori logici e negazioni",
              href: "corsi/analisi-1/01-4-quantificatori-logici-negazioni.html",
              slides: "01. Numeri reali.pdf, pp. 19–20",
              summary: "Quantificatori universale (∀), esistenziale (∃), di esistenza e unicità (∃!), regole di negazione, disuguaglianze negate e importanza dell'ordine dei quantificatori.",
              sections: 6,
              figures: 4,
              readTime: "20 min",
              status: "available",
              topics: ["quantificatori", "per ogni", "esiste", "esiste unico", "negazione", "controesempio", "disuguaglianze", "ordine quantificatori"]
            }
          ],
          showPlaceholderSlot: false
        },
        {
          id: "02",
          code: "Modulo 02",
          title: "Funzioni",
          description: "Definizione di funzione, dominio, immagine, iniettività, suriettività, biettività e proprietà delle principali funzioni elementari.",
          lessons: [
            {
              id: "analisi-1/02.1",
              code: "02.1",
              title: "Definizione di funzione, dominio, immagine, iniettività, suriettività e biettività",
              href: "corsi/analisi-1/02-1-funzioni-dominio-immagine-biettivita.html",
              slides: "02. Funzioni.pdf, pp. 1–4",
              summary: "Funzioni reali di variabile reale, immagine f(A), definizioni e criteri grafici di iniettività, suriettività e biettività (rette orizzontali), esempi x², x³, 2ˣ e ruolo del dominio.",
              sections: 8,
              figures: 3,
              readTime: "24 min",
              status: "available",
              topics: ["funzioni", "dominio", "codominio", "immagine", "iniettiva", "suriettiva", "biettiva", "rette orizzontali", "x^2", "x^3", "2^x"]
            },
            {
              id: "analisi-1/02.2",
              code: "02.2",
              title: "Monotonia, limitatezza, funzioni pari e dispari",
              href: "corsi/analisi-1/02-2-monotonia-limitatezza-pari-dispari.html",
              slides: "02. Funzioni.pdf, pp. 5–7",
              summary: "Quattro tipi di monotonia, funzioni non monotone e legame con l'iniettività, limitatezza dell'immagine (sin x vs 1/(1−x²)), funzioni pari/dispari e parità dei polinomi.",
              sections: 7,
              figures: 6,
              readTime: "24 min",
              status: "available",
              topics: ["monotonia", "crescente", "decrescente", "limitatezza", "sin x", "pari", "dispari", "simmetria", "polinomi"]
            },
            {
              id: "analisi-1/02.3",
              code: "02.3",
              title: "Funzioni polinomiali, razionali e valore assoluto",
              href: "corsi/analisi-1/02-3-polinomi-razionali-valore-assoluto.html",
              slides: "02. Funzioni.pdf, pp. 8–10",
              summary: "Polinomi e grado, dominio delle razionali (asintoti e buco di semplificazione), valore assoluto, √(x²) = |x| e due disequazioni del PDF svolte e verificate graficamente.",
              sections: 8,
              figures: 4,
              readTime: "26 min",
              status: "available",
              topics: ["polinomi", "grado", "funzioni razionali", "dominio", "valore assoluto", "disequazioni", "radice quadrata"]
            },
            {
              id: "analisi-1/02.4",
              code: "02.4",
              title: "Funzione esponenziale e disequazioni esponenziali",
              href: "corsi/analisi-1/02-4-funzione-esponenziale-disequazioni.html",
              slides: "02. Funzioni.pdf, pp. 11–12",
              summary: "Numero di Eulero e, funzione exp(x) = eˣ, proprietà algebriche e analitiche (positività, monotonia stretta, asintoto y = 0) e due disequazioni esponenziali complete.",
              sections: 8,
              figures: 5,
              readTime: "22 min",
              status: "available",
              topics: ["esponenziale", "e", "eulero", "exp", "monotonia", "disequazioni esponenziali", "asintoto"]
            },
            {
              id: "analisi-1/02.5",
              code: "02.5",
              title: "Funzione logaritmica, equazioni e disequazioni",
              href: "corsi/analisi-1/02-5-funzione-logaritmica-equazioni-disequazioni.html",
              slides: "02. Funzioni.pdf, pp. 13–19",
              summary: "Logaritmo naturale come inversa di eˣ, proprietà analitiche e algebriche, segni, confronti e tutti e 5 gli esercizi del PDF (equazioni, disequazioni e sostituzioni).",
              sections: 8,
              figures: 6,
              readTime: "30 min",
              status: "available",
              topics: ["logaritmo", "ln", "inversa", "proprietà logaritmi", "dominio", "disequazioni logaritmiche", "sostituzione"]
            },
            {
              id: "analisi-1/02.6",
              code: "02.6",
              title: "Funzioni trigonometriche: seno, coseno e tangente",
              href: "corsi/analisi-1/02-6-funzioni-trigonometriche.html",
              slides: "02. Funzioni.pdf, pp. 21–25",
              summary: "Circonferenza goniometrica, radianti, valori notevoli, segni nei quadranti, sinusoide e cosinusoide, periodicità, parità, identità fondamentale e tangente.",
              sections: 8,
              figures: 5,
              readTime: "26 min",
              status: "available",
              topics: ["trigonometria", "seno", "coseno", "tangente", "radianti", "circonferenza goniometrica", "periodicità", "parità", "identità fondamentale"]
            }
          ],
          showPlaceholderSlot: false
        },
        {
          id: "03",
          code: "Modulo 03",
          title: "Limiti",
          description: "Limiti per x → +∞, algebra dei limiti, forme indeterminate, monotonia, gerarchia degli infiniti, teorema del confronto, x → −∞, x → x₀ e successioni.",
          lessons: [
            {
              id: "analisi-1/03.1",
              code: "03.1",
              title: "Limiti per x → +∞: definizioni, algebra dei limiti e funzioni razionali",
              href: "corsi/analisi-1/03-1-limiti-infinito-algebra-razionali.html",
              slides: "03. Limiti.pdf, pp. 1–12",
              summary: "Definizioni ε–K e M–K, esistenza e unicità (oscillazione di sin x), algebra dei limiti finiti e con ∞, forme indeterminate, polinomi e confronto dei gradi nelle razionali.",
              sections: 8,
              figures: 5,
              readTime: "30 min",
              status: "available",
              topics: ["limiti", "epsilon", "unicità", "algebra dei limiti", "forme indeterminate", "polinomi", "funzioni razionali"]
            },
            {
              id: "analisi-1/03.2",
              code: "03.2",
              title: "Teorema di monotonia e gerarchia degli infiniti",
              href: "corsi/analisi-1/03-2-teorema-monotonia-gerarchia-infiniti.html",
              slides: "03. Limiti.pdf, pp. 13–21",
              summary: "Estremi sup/inf, teorema di monotonia (enunciato e dimostrazione), limiti di log x, eˣ, aˣ (a > 0) e aⁿ (a ≤ 0), gerarchia log x ≪ xᵅ ≪ bˣ ed esempi svolti.",
              sections: 8,
              figures: 4,
              readTime: "30 min",
              status: "available",
              topics: ["monotonia", "sup", "inf", "logaritmo", "esponenziale", "gerarchia degli infiniti", "asintotico"]
            },
            {
              id: "analisi-1/03.3",
              code: "03.3",
              title: "Teorema del confronto, potenze con esponente variabile e numero di Eulero",
              href: "corsi/analisi-1/03-3-teorema-confronto-numero-eulero.html",
              slides: "03. Limiti.pdf, pp. 22–33",
              summary: "Teorema dei carabinieri (enunciato, dimostrazione e varianti ±∞), funzioni limitate su divergenti, esempi A–E, esercizio con parametro α, metodo per B(x)^E(x) e numero di Eulero e.",
              sections: 8,
              figures: 5,
              readTime: "35 min",
              status: "available",
              topics: ["confronto", "carabinieri", "sin x / x", "potenze variabili", "parametro", "numero di Eulero", "forma indeterminata 1^∞"]
            },
            {
              id: "analisi-1/03.4",
              code: "03.4",
              title: "Limiti a meno infinito, limiti in un punto e successioni",
              href: "corsi/analisi-1/03-4-limiti-meno-infinito-punto-successioni.html",
              slides: "03. Limiti.pdf, pp. 34–45",
              summary: "Limiti per x → −∞ (sostituzione x = −t, razionali e radicali), definizioni ε–δ e M–δ in x₀, limiti unilaterali, esempi 1/x, a tratti e log x, successioni e sette casi di kⁿ.",
              sections: 8,
              figures: 5,
              readTime: "35 min",
              status: "available",
              topics: ["meno infinito", "epsilon-delta", "punto di accumulazione", "limiti unilaterali", "razionalizzazione", "successioni", "successione geometrica"]
            }
          ],
          showPlaceholderSlot: false
        },
        {
          id: "04",
          code: "Modulo 04",
          title: "Calcolo dei limiti",
          description: "Limite fondamentale del seno, notazione o-piccolo di Landau, proprietà algebriche, sviluppi elementari e calcolo di forme indeterminate.",
          lessons: [
            {
              id: "analisi-1/04.1",
              code: "04.1",
              title: "Limite fondamentale del seno e o-piccolo di Landau",
              href: "corsi/analisi-1/04-1-limite-seno-o-piccolo.html",
              slides: "04. Calcolo dei limiti.pdf, pp. 1–6",
              summary: "Dimostrazione geometrica di lim (sin x)/x = 1 (radianti), sviluppo sin x = x + o(x), definizione di o-piccolo di Landau, cinque proprietà algebriche e trappole su differenze e quozienti.",
              sections: 8,
              figures: 7,
              readTime: "30 min",
              status: "available",
              topics: ["limite fondamentale del seno", "o-piccolo", "Landau", "teorema del confronto", "forma indeterminata 0/0", "resti trascurabili", "non-unicità"]
            },
            {
              id: "analisi-1/04.2",
              code: "04.2",
              title: "Confronto tra potenze e sviluppi delle funzioni elementari",
              href: "corsi/analisi-1/04-2-confronto-potenze-sviluppi.html",
              slides: "04. Calcolo dei limiti.pdf, pp. 7–10",
              summary: "Regole xᵅ = o(xᵝ) per x → 0⁺ e x → +∞, somma di o-piccolo (min/max esponenti), cinque sviluppi fondamentali (sin, exp, log, cos al 2° ordine, potenze), sostituzioni u(x) → 0 e scelta della precisione.",
              sections: 8,
              figures: 6,
              readTime: "35 min",
              status: "available",
              topics: ["confronto potenze", "somma o-piccolo", "sviluppi asintotici", "esponenziale", "logaritmo", "coseno", "potenze", "sostituzione"]
            },
            {
              id: "analisi-1/04.3",
              code: "04.3",
              title: "Applicazioni degli sviluppi: quozienti, differenze di radicali e prodotti",
              href: "corsi/analisi-1/04-3-applicazioni-sviluppi.html",
              slides: "04. Calcolo dei limiti.pdf, pp. 11–13, 15–16",
              summary: "Quattro esercizi svolti passo-passo: 3(a) quoziente con seno e potenze (1/3), 3(b) differenza di radici settime con doppio metodo (0), radice meno coseno al 2° ordine (1) e prodotto esponenziale composto per radicale (1/2).",
              sections: 6,
              figures: 4,
              readTime: "30 min",
              status: "available",
              topics: ["esercizi limiti", "sviluppi asintotici", "radici settime", "differenza potenze", "esponenziale composto", "forma indeterminata 0/0", "+∞ − ∞"]
            },
            {
              id: "analisi-1/04.4",
              code: "04.4",
              title: "Forme indeterminate del tipo 1^∞: potenze, logaritmo ed esponenziale",
              href: "corsi/analisi-1/04-4-forme-indeterminate-uno-infinito.html",
              slides: "04. Calcolo dei limiti.pdf, pp. 14, 17",
              summary: "Risoluzione di 1^+∞ tramite exp(b log a) e log(1+t) = t(1+o(1)), regola b(a−1) → L ⇒ a^b → e^L, esercizi 3(c) (e⁻⁵, verifica variante x²−2) e (cos x)^(1/x²) (1/√e). Chiusura Modulo 04.",
              sections: 6,
              figures: 4,
              readTime: "30 min",
              status: "available",
              topics: ["forma indeterminata 1^∞", "potenze variabili", "logaritmo", "esponenziale", "numero di Eulero", "coseno"]
            }
          ],
          showPlaceholderSlot: false
        },
        {
          id: "05",
          code: "Modulo 05",
          title: "Continuità",
          description: "Definizione di continuità, proprietà algebriche, composizione, intorni, permanenza del segno, teoremi di Weierstrass e degli zeri, algoritmo di bisezione.",
          lessons: [
            {
              id: "analisi-1/05.1",
              code: "05.1",
              title: "Funzioni continue, intorni e permanenza del segno",
              href: "corsi/analisi-1/05-1-continuita-intorni-permanenza-segno.html",
              slides: "05. Continuità.pdf, pp. 1–6",
              summary: "Continuità in un punto e sul dominio (anche agli estremi di [a,b]), cinque esempi, algebra e composizione, funzioni elementari, intorni di x₀ e ±∞, forma ε–δ e teorema di permanenza del segno.",
              sections: 8,
              figures: 4,
              readTime: "30 min",
              status: "available",
              topics: ["continuità", "discontinuità", "funzioni composte", "intorni", "epsilon-delta", "permanenza del segno"]
            },
            {
              id: "analisi-1/05.2",
              code: "05.2",
              title: "Teorema di Weierstrass, massimo e minimo globali",
              href: "corsi/analisi-1/05-2-teorema-weierstrass-massimo-minimo.html",
              slides: "05. Continuità.pdf, pp. 7–9",
              summary: "Massimo e minimo globali vs limitatezza/sup/inf, teorema di Weierstrass (tre ipotesi e conseguenze), esempio cos x su [0, 4π] e quattro controesempi (non chiuso, non limitato, discontinuo).",
              sections: 6,
              figures: 1,
              readTime: "25 min",
              status: "available",
              topics: ["Weierstrass", "massimo globale", "minimo globale", "limitatezza", "controesempi", "intervallo chiuso e limitato"]
            },
            {
              id: "analisi-1/05.3",
              code: "05.3",
              title: "Teorema degli zeri di Bolzano e applicazioni",
              href: "corsi/analisi-1/05-3-teorema-zeri-bolzano-applicazioni.html",
              slides: "05. Continuità.pdf, pp. 10–13",
              summary: "Definizione di zero, teorema di Bolzano (f(a)f(b) < 0), controesempi su salto e dominio bucato (1/x), radici reali dei polinomi dispari (a_d > 0 e a_d < 0) e suriettività del logaritmo naturale.",
              sections: 5,
              figures: 4,
              readTime: "30 min",
              status: "available",
              topics: ["Bolzano", "teorema degli zeri", "controesempi", "polinomi dispari", "radici reali", "suriettività logaritmo"]
            },
            {
              id: "analisi-1/05.4",
              code: "05.4",
              title: "Algoritmo di bisezione, dimostrazione di Bolzano e convergenza",
              href: "corsi/analisi-1/05-4-algoritmo-bisezione-dimostrazione-bolzano.html",
              slides: "05. Continuità.pdf, pp. 13–17",
              summary: "Regole di bisezione, intervalli inscatolati di lunghezza (b−a)/2ⁿ → 0, principio di Cantor, convergenza degli estremi, dimostrazione completa di Bolzano, stima dell'errore ed esempio numerico √2. Chiusura Modulo 05.",
              sections: 6,
              figures: 4,
              readTime: "35 min",
              status: "available",
              topics: ["bisezione", "intervalli inscatolati", "dimostrazione Bolzano", "convergenza", "stima errore", "radice di 2"]
            }
          ],
          showPlaceholderSlot: false
        },
        {
          id: "06",
          code: "Modulo 06",
          title: "Derivate",
          description: "Rapporto incrementale, derivata, retta tangente, differenziabilità, regole di derivazione, Fermat, Lagrange, Rolle e derivata della funzione inversa.",
          lessons: [
            {
              id: "analisi-1/06.1",
              code: "06.1",
              title: "Definizione di derivata, retta tangente, differenziabilità e derivate elementari",
              href: "corsi/analisi-1/06-1-definizione-derivata-tangente-elementari.html",
              slides: "06. Derivate .pdf, pp. 1–6",
              summary: "Rapporto incrementale e pendenza della secante, definizione di derivata, retta tangente, equivalenza derivabilità/differenziabilità (o-piccolo), notazione di Leibniz e derivate di potenze, radicali, eˣ, log x, sin x e cos x.",
              sections: 8,
              figures: 3,
              readTime: "35 min",
              status: "available",
              topics: ["derivata", "rapporto incrementale", "retta tangente", "differenziabilità", "Leibniz", "derivate elementari"]
            },
            {
              id: "analisi-1/06.2",
              code: "06.2",
              title: "Regole di derivazione: somma, prodotto, quoziente e composizione",
              href: "corsi/analisi-1/06-2-regole-derivazione-leibniz-catena.html",
              slides: "06. Derivate .pdf, pp. 7–11",
              summary: "Linearità della derivata, regola di Leibniz (con dimostrazione via o(h)), regola del quoziente, regola della catena, quattro correzioni ai refusi del PDF (pp. 8, 10, 11) e derivata di tan x.",
              sections: 8,
              figures: 2,
              readTime: "35 min",
              status: "available",
              topics: ["regole derivazione", "Leibniz", "quoziente", "regola della catena", "funzioni composte", "tangente"]
            },
            {
              id: "analisi-1/06.3",
              code: "06.3",
              title: "Differenziabilità, continuità, derivate laterali, estremi e teorema di Fermat",
              href: "corsi/analisi-1/06-3-continuita-derivate-laterali-fermat.html",
              slides: "06. Derivate .pdf, pp. 12–17",
              summary: "Derivabile ⇒ continua (controesempio |x|), derivate laterali, punti angolosi/cuspidi/tangenti verticali/oscillazione, estremi locali e globali, teorema di Fermat con dimostrazione ed esercizio x³−3x²+1 su [−1,1].",
              sections: 8,
              figures: 3,
              readTime: "35 min",
              status: "available",
              topics: ["Fermat", "derivate laterali", "punto angoloso", "cuspide", "tangente verticale", "estremi locali", "ottimizzazione"]
            },
            {
              id: "analisi-1/06.4",
              code: "06.4",
              title: "Teoremi di Rolle e Lagrange, costanza e monotonia delle funzioni",
              href: "corsi/analisi-1/06-4-rolle-lagrange-costanza-monotonia.html",
              slides: "06. Derivate .pdf, pp. 18–23",
              summary: "Teorema di Lagrange e di Rolle con dimostrazioni complete (funzione ausiliaria e Weierstrass/Fermat), funzione costante, criterio del segno della derivata, controesempio su dominio disconnesso, studio di x³−3x e conseguenze.",
              sections: 8,
              figures: 4,
              readTime: "40 min",
              status: "available",
              topics: ["Lagrange", "Rolle", "valor medio", "funzione ausiliaria", "costanza", "monotonia", "intervallo"]
            }
          ],
          showPlaceholderSlot: false
        },
        {
          id: "07",
          code: "Modulo 07",
          title: "Derivate successive",
          description: "Derivate di ordine superiore, convessità, concavità, punti di flesso, criteri con la derivata seconda, polinomi di Taylor e Maclaurin, teorema di de l'Hôpital.",
          lessons: [
            {
              id: "analisi-1/07.1",
              code: "07.1",
              title: "Derivate successive, funzioni convesse, concave e punti di flesso",
              href: "corsi/analisi-1/07-1-derivate-successive-convessita-flessi.html",
              slides: "07. Derivate successive.pdf, pp. 1–5",
              summary: "Definizione e notazioni di f'' e f⁽ⁿ⁾, controesempio x|x|, ciclo modulo 4 di sin/cos, convessità e concavità (geometrica, algebrica, stretta), pendenze delle corde, sei esempi chiave, punti di flesso e caratterizzazione delle funzioni affini.",
              sections: 8,
              figures: 4,
              readTime: "40 min",
              status: "available",
              topics: ["derivate successive", "convessità", "concavità", "punti di flesso", "pendenze corde", "funzioni affini", "modulo 4"]
            },
            {
              id: "analisi-1/07.2",
              code: "07.2",
              title: "Criteri di convessità e concavità, estremi e studio della funzione gaussiana",
              href: "corsi/analisi-1/07-2-criteri-convessita-estremi-gaussiana.html",
              slides: "07. Derivate successive.pdf, pp. 6–9",
              summary: "Criterio del segno di f'' (non stretto e stretto), retta tangente di sostegno e disuguaglianze (x²≥2x−1, log x≤x−1, log(1+x)≤x), estremi globali di funzioni convesse/concave, criterio locale f''(x₀), casi inconcludenti e studio completo della gaussiana standard.",
              sections: 8,
              figures: 4,
              readTime: "40 min",
              status: "available",
              topics: ["criterio derivata seconda", "retta tangente", "estremi globali", "estremi locali", "gaussiana standard", "flessi"]
            },
            {
              id: "analisi-1/07.3",
              code: "07.3",
              title: "Polinomio di Taylor e di Maclaurin, resto di Peano e sviluppi notevoli",
              href: "corsi/analisi-1/07-3-taylor-maclaurin-peano-sviluppi.html",
              slides: "07. Derivate successive.pdf, pp. 10–12",
              summary: "Fattoriale, polinomio di Taylor e Maclaurin con unicità, sviluppo di eˣ fino all'ordine 7, teorema con resto di Peano, sviluppi notevoli di eˣ, sin x, cos x (con doppia correzione PDF p. 12), log(1+x) e arctan x, composizione, regole su o(xᵃ) ed esercizi.",
              sections: 8,
              figures: 4,
              readTime: "45 min",
              status: "available",
              topics: ["Taylor", "Maclaurin", "resto di Peano", "fattoriale", "sviluppi notevoli", "o-piccolo", "correzione cos x"]
            },
            {
              id: "analisi-1/07.4",
              code: "07.4",
              title: "Applicazioni di Taylor al calcolo dei limiti e scelta dell'ordine di sviluppo",
              href: "corsi/analisi-1/07-4-limiti-taylor-scelta-ordine.html",
              slides: "07. Derivate successive.pdf, pp. 13–20",
              summary: "Tutti gli 8 limiti delle pp. 13–20 risolti con Taylor (incluso Es. 4 di p. 17 e la variante +1 di p. 16), sviluppi composti, forme 1^∞, sviluppo (1+t)ᵅ, velocità di convergenza a e, 4 esercizi extra ed errori frequenti.",
              sections: 8,
              figures: 4,
              readTime: "45 min",
              status: "available",
              topics: ["limiti Taylor", "scelta ordine", "sviluppi composti", "forma 1^inf", "potenza binomiale", "numero di Eulero"]
            },
            {
              id: "analisi-1/07.5",
              code: "07.5",
              title: "Teorema di de l'Hôpital e dimostrazione della formula di Taylor",
              href: "corsi/analisi-1/07-5-de-lhopital-dimostrazione-taylor.html",
              slides: "07. Derivate successive.pdf, pp. 21–26",
              summary: "Enunciato e checklist di de l'Hôpital, intuizione via Cauchy, gerarchia degli infiniti (log x ≪ xᵅ ≪ eˣ), controesempi (x+sin x)/(x+1) e 1/x, forma 0·∞ con arctan x, dimostrazione rigorosa di Taylor con resto di Peano ed esercizi. Chiusura Modulo 07.",
              sections: 8,
              figures: 4,
              readTime: "45 min",
              status: "available",
              topics: ["de l'Hopital", "Cauchy", "gerarchia infiniti", "controesempi", "dimostrazione Taylor", "resto di Peano"]
            }
          ],
          showPlaceholderSlot: false
        },
        {
          id: "08",
          code: "Modulo 08",
          title: "Integrali",
          description: "Integrale definito e somme di Riemann, teorema fondamentale del calcolo, primitive, integrazione per sostituzione, funzioni razionali e integrazione per parti.",
          lessons: [
            {
              id: "analisi-1/08.1",
              code: "08.1",
              title: "Integrale definito, somme di Riemann, area con segno e proprietà",
              href: "corsi/analisi-1/08-1-integrale-definito-riemann-proprieta.html",
              slides: "08. Integrali.pdf, pp. 1–5 (prima parte)",
              summary: "Suddivisione equidistante, somme di Riemann e Darboux (destre, sinistre, sup/inf), continuità uniforme, area con segno vs area geometrica, integrali diretti (k, x, x²), linearità, confronto, additività, estremi invertiti ed esercizi.",
              sections: 8,
              figures: 4,
              readTime: "40 min",
              status: "available",
              topics: ["integrale definito", "somme di Riemann", "Darboux", "area con segno", "linearità", "estremi invertiti"]
            },
            {
              id: "analisi-1/08.2",
              code: "08.2",
              title: "Teorema fondamentale del calcolo, primitive e integrali indefiniti",
              href: "corsi/analisi-1/08-2-teorema-fondamentale-primitive-indefiniti.html",
              slides: "08. Integrali.pdf, pp. 5–11",
              summary: "Funzione integrale, teorema fondamentale del calcolo con dimostrazione completa (h>0 e h<0), Newton–Leibniz, primitive e costante C, formule elementari, somme di potenze via Riemann e i 4 esempi di p. 11 (con nota sul refuso d'estremo).",
              sections: 8,
              figures: 4,
              readTime: "45 min",
              status: "available",
              topics: ["teorema fondamentale", "funzione integrale", "Newton-Leibniz", "primitive", "integrali indefiniti", "somme di potenze"]
            },
            {
              id: "analisi-1/08.3",
              code: "08.3",
              title: "Integrazione per sostituzione: teorema, cambio di variabile ed esempi",
              href: "corsi/analisi-1/08-3-integrazione-sostituzione.html",
              slides: "08. Integrali.pdf, pp. 12–13",
              summary: "Regola della catena al contrario, teorema di sostituzione con dimostrazione, trasformazione dei tre elementi (funzione, differenziale, estremi), i due esempi di p. 13 (x sin(x²) e cos(1/x)/x²), 5 schemi ricorrenti ed esercizi.",
              sections: 8,
              figures: 4,
              readTime: "35 min",
              status: "available",
              topics: ["sostituzione", "cambio di variabile", "regola della catena", "estremi trasformati", "log|g(x)|"]
            },
            {
              id: "analisi-1/08.4",
              code: "08.4",
              title: "Integrazione delle funzioni razionali: divisione e fratti semplici",
              href: "corsi/analisi-1/08-4-funzioni-razionali-fratti-semplici.html",
              slides: "08. Integrali.pdf, pp. 14–26",
              summary: "Algoritmo generale, divisione tra polinomi, discriminante e fattorizzazione, fratti semplici (radici distinte, ripetute, quadratici irriducibili), tutti i 6 esempi delle pp. 15–26 risolti integralmente ed esercizi extra.",
              sections: 8,
              figures: 4,
              readTime: "50 min",
              status: "available",
              topics: ["funzioni razionali", "fratti semplici", "divisione polinomi", "completamento quadrato", "radici ripetute", "somma di cubi"]
            },
            {
              id: "analisi-1/08.5",
              code: "08.5",
              title: "Integrazione per parti, identità trigonometriche ed esercizi",
              href: "corsi/analisi-1/08-5-integrazione-parti-trigonometrici.html",
              slides: "08. Integrali.pdf, pp. 27–31",
              summary: "Formula di integrazione per parti con dimostrazione da Leibniz, scelta dei fattori, i 4 esempi delle pp. 28–31 (xeˣ, log x, sin² x con due metodi, log(2x+1)/(2x+1)²), casi ripetuti/ciclici, scelta del metodo ed esercizi. Chiusura Modulo 08.",
              sections: 8,
              figures: 4,
              readTime: "45 min",
              status: "available",
              topics: ["integrazione per parti", "Leibniz", "log x", "sin^2 x", "identità trigonometriche", "ripasso integrali"]
            }
          ],
          showPlaceholderSlot: false
        },
        {
          id: "09",
          code: "Modulo 09",
          title: "Esercitazioni",
          description: "Raccolta di 31 pagine di esercitazioni (23 ott, 13–20 nov, 4 dic): disequazioni trigonometriche, limiti con radicali/esponenziali/Taylor, derivate composte e studi completi di funzioni logaritmiche ed esponenziali.",
          lessons: [
            {
              id: "analisi-1/09.1",
              code: "09.1",
              title: "Disequazioni trigonometriche e limiti elementari",
              href: "corsi/analisi-1/09-1-disequazioni-trigonometriche-limiti.html",
              slides: "A1d-2026-10-23.pdf, pp. 1–7",
              summary: "Circonferenza goniometrica e disequazioni (cos α ≥ 1/3, 2sin²x−sin x−1 < 0, prodotto cos(sin−cos) < 0, log(cos(x²−1)) ≥ 0), razionalizzazione di radici quadrate e cubiche, limiti con esponenziali e potenze a base variabile (tutti i 9 esempi risolti).",
              sections: 8,
              figures: 4,
              readTime: "45 min",
              status: "available",
              topics: ["disequazioni trigonometriche", "circonferenza goniometrica", "razionalizzazione", "radici cubiche", "esponenziali"]
            },
            {
              id: "analisi-1/09.2",
              code: "09.2",
              title: "Derivate composte, potenze variabili e monotonia",
              href: "corsi/analisi-1/09-2-derivate-composte-potenze-monotonia.html",
              slides: "A1d-2026-11-13_20.pdf, pp. 1–5",
              summary: "Regola della catena, logaritmi di potenze/quozienti/radicali, dominio vs derivabilità in Es. 3, potenze g(x)^h(x), torre x^(x^x) (confrontata con (x^x)^x) e corollario di monotonia da Lagrange (tutti i 6 esempi svolti + 5 extra).",
              sections: 8,
              figures: 4,
              readTime: "50 min",
              status: "available",
              topics: ["regola della catena", "derivabilità", "potenze a esponente variabile", "derivazione logaritmica", "torre di potenze", "Lagrange", "monotonia"]
            },
            {
              id: "analisi-1/09.3",
              code: "09.3",
              title: "Limiti con sviluppi di Taylor, o-piccolo e forme indeterminate",
              href: "corsi/analisi-1/09-3-limiti-taylor-o-piccolo.html",
              slides: "A1d-2026-12-04.PDF, pp. 2–4 (es. 2–4)",
              summary: "Regole dell'o-piccolo, scelta dell'ordine, composizioni di Maclaurin e risoluzione completa degli es. 2–4: differenza di logaritmi (con nota sul termine t³/3), arctan(x³)−(arctan x)³ e forma 1^∞ meno e, più 5 esercizi extra.",
              sections: 8,
              figures: 4,
              readTime: "48 min",
              status: "available",
              topics: ["Taylor", "Maclaurin", "o-piccolo", "composizioni", "arctan", "forma 1^inf", "cancellazione"]
            },
            {
              id: "analisi-1/09.4",
              code: "09.4",
              title: "Studio di funzioni logaritmiche",
              href: "corsi/analisi-1/09-4-studio-funzioni-logaritmiche.html",
              slides: "13–20 nov, pp. 6–12 · 4 dic, pp. 1–2 (es. 1)",
              summary: "Studio completo di f(x)=ln((x−2)/(x²−1)) (due rami, AV −1,1,2, min A, max B, flesso c≈6.258 via H(x)) e F(x)=ln(x/(x²+1)) (sempre negativa, max glob. (1,−ln 2), flesso esatto d=√(2+√5)), con andamento −ln x, confronto ed errori.",
              sections: 8,
              figures: 4,
              readTime: "55 min",
              status: "available",
              topics: ["studio di funzione", "logaritmo", "asintoti", "monotonia", "concavità", "flessi", "biquadratica"]
            },
            {
              id: "analisi-1/09.5",
              code: "09.5",
              title: "Studio di funzioni esponenziali",
              href: "corsi/analisi-1/09-5-studio-funzioni-esponenziali.html",
              slides: "13–20 nov, pp. 13–17 · 4 dic, pp. 4–6 (es. 5)",
              summary: "Studio completo di g(x)=xe^(1/(2x(x−1))) (3 rami, AV 0 e 1, asintoto bilatero y=x, cubica ausiliaria con α,β,γ e 2 flessi su (0,1)) e h(x)=xe^(−1/x) con h(0)=0 (discontinuità in 0, asintoto y=x−1, max (−1,−e), nessun flesso). Chiusura Modulo 09.",
              sections: 8,
              figures: 4,
              readTime: "55 min",
              status: "available",
              topics: ["studio di funzione", "esponenziale", "asintoto obliquo", "polinomio cubico", "discontinuità", "concavità", "chiusura esercitazioni"]
            }
          ],
          showPlaceholderSlot: false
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
