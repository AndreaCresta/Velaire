# 💎 VÉLAIRE - Relazione di Progetto Web Design

**Candidati:** CRESTA Andrea 4383897, SISTI Dalila 4837341
**Corso:** Digital Humanities, Interactive Systems and Digital Media
**Insegnamento:** Web Design 2
**Sessione:** 12 Gennaio 2026

---

## 1. 🎯 Concept e Visione
Il progetto **Vélaire** nasce con l'obiettivo di tradurre l'esperienza sensoriale di una profumeria di nicchia in un ambiente digitale. Non si tratta di un semplice e-commerce, ma di una piattaforma di *digital storytelling* dove il prodotto è veicolo di emozioni.

Il design segue i codici del **Lusso Minimalista**:
*   **Essentialism:** Rimozione del superfluo per dare massimo risalto alle immagini e al copy evocativo.
*   **Typography-First:** Uso combinato di font serif (`Bodoni Moda`) per titoli eleganti e sans-serif geometrici (`Montserrat`) per la leggibilità tecnica.
*   **Immersività:** Video background, transizioni fluide e layout "Split Screen" per guidare l'utente.

### Target Audience
Un pubblico sofisticato, dai 25 ai 45 anni, che cerca esclusività e artigianalità. L'utente Vélaire non compra solo un profumo, compra un'identità.

---

## 2. 🛠️ Stack Tecnologico
In rigorosa conformità con le specifiche d'esame, il progetto è **Framework-Less**. Abbiamo evitato soluzioni come React o Vue per dimostrare una solida padronanza delle tecnologie web fondamentali.

*   **HTML5 Semantico:** Markup strutturato per garantire accessibilità (a11y) e una corretta indicizzazione SEO. Utilizzo estensivo di tag come `<article>`, `<section>`, `<nav>`, `<footer>`.
*   **CSS3 Custom + Bootstrap 5.3 (Locale):**
    *   Bootstrap è usato esclusivamente come scheletro per la griglia responsive (Grid System) e per alcune utility di base.
    *   Il file `style.css` contiene il codice proprietario che sovrascrive quasi totalmente lo stile di default di Bootstrap, creando un'identità visiva unica.
*   **JavaScript (Vanilla ES6+):** Tutta la logica interattiva (Carrello, Routing dinamico, Rendering del Blog, Filtri) è scritta in pure JavaScript, senza dipendenze esterne.

---

## 3. 🧠 Architettura "Mock Backend"
Una delle sfide principali è stata simulare un'esperienza dinamica complessa in un ambiente puramente statico (Client-Side).

### A. Database Simulato (`db.js`)
Abbiamo creato un file `assets/js/db.js` che agisce da "Database Relazionale in JSON". Esporta due costanti principali:
1.  **`products`**: Array di oggetti contenente ID, nome, prezzo, categoria, brand, note olfattive e percorsi immagini.
2.  **`blogPosts`** (Nuova Implementazione): Array per gli articoli del magazine, permettendo la gestione dinamica dei contenuti editoriali.

**Vantaggio Architetturale:** Questo approccio rende il sito estremamente performante (Zero Latency nel recupero dati) e facilmente portabile.

### B. State Management (`localStorage`)
La persistenza dei dati (Carrello utente) è gestita tramite le API `localStorage` del browser.
*   La funzione `updateCartCount()` e `saveCart()` garantiscono che l'utente non perda i prodotti selezionati anche ricaricando la pagina o chiudendo il browser.

---

## 4. ✨ Features e Funzionalità Core

### 1. Homepage "Split Screen" & Mobile Hero Fix
L'Hero Section desktop utilizza un layout bilanciato 50/50.
*   **Mobile Optimization:** Su mobile, abbiamo implementato l'unità `115dvh` (Dynamic Viewport Height) per compensare le barre di navigazione di iOS/Android e rimosso hover effects per evitare artefatti visivi.

### 2. Shop Multi-Brand con Filtri JS
La pagina Shop genera il DOM delle card prodotto in tempo reale leggendo il `db.js`.
*   Gestisce i filtri (es. "Mondo Vélaire" vs "Brand Selezionati") manipolando l'array sorgente prima del rendering, simulando una query al database.

### 3. Scheda Prodotto (Single Page Logic)
Esiste un unico file `product.html`.
*   Il sistema legge la query string dell'URL (es. `product.html?id=3`), cerca l'ID corrispondente e popola dinamicamente i contenuti.

### 4. Blog & Magazine (Novità)
La nuova sezione Blog è gestita dinamicamente tramite JS, ciclando l'array `blogPosts` per generare le card degli articoli in Home e nella pagina dedicata.

### 5. Nuovo Footer Strutturato
Il footer è stato completamente ridisegnato:
*   **Sezione Brand:** Contatti diretti (Indirizzo, Tel, Fax, Email).
*   **Navigazione Chiara:** Link rapidi alle sezioni principali e legali.
*   **Newsletter:** Modulo di iscrizione integrato.
*   **Layout Responsive:** "Social Left / Copyright Right" su desktop.

---

## 5. 🎨 Design System

*   **Palette:** Black & White per il contrasto massimo, con sfondi `#F5F5F5` per profondità.
*   **Tipografia:** 'Bodoni Moda' (Serif) per l'eleganza, 'Montserrat' (Sans-Serif) per la leggibilità.
*   **Asset Visivi:** Immagini coerenti e ottimizzate per display Retina.

---

## 6. 🚀 Istruzioni per l'Avvio

1.  Scaricare la cartella del progetto.
2.  Mantenere intatta la struttura (`assets/css`, `assets/js`, ecc.).
3.  Aprire `index.html`. Consigliato l'uso di "Live Server" per evitare eventuali blocchi CORS locali sui moduli JS.

---

## 7. Conclusioni
Il progetto Vélaire dimostra la capacità di creare un'esperienza e-commerce moderna e performante utilizzando tecnologie standard W3C, con un forte focus su design e UX.

---
---

## 8. Prompt Iniziale (Originale)
*Di seguito il prompt originale fornito per l'inizializzazione del progetto:*

Agisci come un Senior Front-End Developer esperto in UI/UX Design per il settore lusso.
Dobbiamo sviluppare un sito e-commerce completo per un brand di profumi di nicchia chiamato "Vélaire Parfums".

Il progetto è per un esame universitario e deve rispettare tassativamente questo stack tecnologico:
- HTML5 (Semantico)
- CSS3 (Custom + Bootstrap 5.3 scaricato in locale)
- JavaScript (Vanilla ES6+)
- NO Frameworks complessi, solo JS puro e Bootstrap.

### 1. ESTETICA E DESIGN
Basati sullo stile "Luxury Minimalist".
- **Palette:** Black (#000), White (#FFF), Backgrounds (#F5F5F5).
- **Tipografia:** Font Sans-Serif elegante (es. Montserrat o DM Sans).
- **Responsività:** Mobile-First.

### 2. STRUTTURA DELLE CARTELLE
Imposta il progetto con questa struttura:
/project-root
  /assets
    /css (style.css, bootstrap.min.css)
    /js (main.js, cart.js, db.js, bootstrap.bundle.min.js)
    /img
      /products (Qui metterò le immagini dei profumi)
      /ui (loghi, banner)
  - index.html
  - shop.html
  - product.html
  - about.html
  - contact.html
  - cart.html

### 3. DATABASE E LOGICA (Fondamentale)
Simula un database relazionale usando un file `db.js` che esporta un array di oggetti JSON.

**IMPORTANTE - Nomi File Immagini:**
Ho già i file delle immagini pronti. Nel `db.js` devi usare ESATTAMENTE questi percorsi per i 4 prodotti, non inventarne altri:
1. Rosée -> `assets/img/products/velaire-rosee.jpg`
2. Noire -> `assets/img/products/velaire-noire.jpg`
3. Azurea -> `assets/img/products/velaire-azurea.jpg`
4. Solène -> `assets/img/products/velaire-solene.jpg`

**Dati Prodotti (da inserire nel JSON):**
1. **Vélaire Rosée** (€149,99) - "Un’alba di petali e sogni. Note: Litchi, Rosa centifolia, Muschio bianco." (Cat: Donna/Floreale)
2. **Vélaire Noire** (€149,99) - "Notte d’ombra e di fuoco. Note: Pepe rosa, Rosa turca, Oud." (Cat: Unisex/Intenso)
3. **Vélaire Azurea** (€149,99) - "Un soffio d’aria fresca. Note: Limone di Amalfi, Gelsomino d'acqua, Cedro." (Cat: Unisex/Fresco)
4. **Vélaire Solène** (€149,99) - "Calore liquido, luce sulla pelle. Note: Mandarino, Tuberosa, Vaniglia bourbon." (Cat: Donna/Solare)

**Funzionalità JS richieste:**
- **Caricamento Dinamico:** Le card HTML devono essere generate dal JS leggendo il `db.js`.
- **Product Page Dinamica:** `product.html?id=X` deve popolare la pagina con i dati del prodotto cliccato.
- **Carrello:** Usa `localStorage` per salvare i dati. Funzioni: add, remove, update quantity, calcolo totale.

### 4. PAGINE CHIAVE
- **Home:** Hero image full-screen, sezione "Bestseller" (dinamica dal DB).
- **Navbar:** Logo "Vélaire" (o icona), Link (Uomo, Donna, Storia, Contatti), Carrello con badge contatore.
- **Footer:** 4 colonne minimal (Servizio Clienti, Legale, Social).

### ISTRUZIONI OPERATIVE:
1. Crea la struttura cartelle.
2. Scrivi il `db.js` con i dati e i percorsi immagini corretti che ti ho indicato.
3. Scrivi l'HTML strutturale con classi Bootstrap.
4. Scrivi il CSS per il look lusso.
5. Scrivi il JS per rendere tutto funzionante.

Voglio un codice pulito, modulare e commentato in italiano. Inizia.
