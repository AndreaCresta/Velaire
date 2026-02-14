# 💎 VÉLAIRE PARFUMS - Relazione di Progetto Web Design

**Corso:** Digital Humanities, Interactive Systems and Digital Media  
**Insegnamento:** Web Design 2  
**Sessione:** 12 Gennaio 2026

---

## 1. 🎯 Introduzione e Concept

Il progetto **Vélaire Parfums** nasce con l'obiettivo di creare un'esperienza e-commerce immersiva per un brand fittizio di profumeria di nicchia. La sfida progettuale è stata quella di tradurre l'intangibilità del profumo in un linguaggio visivo digitale, puntando su un'estetica **Luxury Minimalist** che valorizza il prodotto attraverso lo spazio negativo, la tipografia e un uso sapiente delle immagini.

Non si tratta di un semplice catalogo online, ma di una **piattaforma di storytelling** dove ogni interazione è pensata per evocare emozioni ("Fragranze & Istanti"). Il sito guida l'utente in un percorso di scoperta, dall'ispirazione visiva (video hero, moodboard) all'acquisto.

### Target Audience
Il progetto si rivolge a un pubblico sofisticato (25-45 anni), appassionato di lusso artigianale e alla ricerca di un'identità olfattiva unica, lontano dai prodotti di massa.

---

## 2. 🛠️ Stack Tecnologico e Scelte Implementative

In accordo con le specifiche del corso, il progetto è stato sviluppato adottando un approccio **"Framework-less"** (Vanilla JS), per dimostrare una solida padronanza degli standard web fondamentali senza dipendere da librerie complesse come React o Vue.

### 🔹 HTML5 Semantico
La struttura del codice segue rigorosamente le best practices semantiche per garantire accessibilità e SEO. Sono stati utilizzati tag come `<header>`, `<nav>`, `<main>`, `<article>`, `<section>` e `<footer>` per definire chiaramente le aree di contenuto e migliorare la leggibilità del codice.

### 🔹 CSS3 & Bootstrap 5.3 (Approccio Ibrido)
Abbiamo scelto un approccio ibrido per lo stile:
*   **Bootstrap 5.3 (Grid System):** Utilizzato esclusivamente come scheletro strutturale per garantire una responsività solida e una griglia coerente su tutti i device.
*   **CSS Custom (`style.css`):** Tutto il design visivo è proprietario. Le classi Bootstrap sono state sovrascritte o estese per creare un'identità unica (es. `navbar-overlay-luxury`, tipografia personalizzata, animazioni, layout "split-screen").

### 🔹 JavaScript ES6+ (Vanilla)
Tutta la logica applicativa è scritta in JavaScript puro, sfruttando le moderne feature di ES6+ (Moduli, Arrow Functions, Template Literals, Async/Await simulato).
*   **Modularità:** Il codice è organizzato in moduli (`main.js`, `db.js`, `cart.js`) per separare le responsabilità (Dati, Logica UI, Logica Carrello).

---

## 3. 🧠 Architettura Software: Il "Mock Backend"

Per simulare un'esperienza e-commerce realistica in un ambiente statico, è stata progettata un'architettura dati leggera ma potente.

### A. Database in JSON (`db.js`)
Al posto di un database SQL, il progetto utilizza un file `db.js` che esporta due costanti relazionali:
1.  **`products`**: Un array di oggetti complessi che rappresenta il catalogo. Ogni oggetto contiene ID, metadati (prezzo, categoria, mood), percorsi multimediali (immagini, video) e descrizioni dettagliate.
2.  **`blogPosts`**: Un array dedicato ai contenuti editoriali, che alimenta dinamicamente la sezione Blog.

**Vantaggio:** Questa struttura permette di aggiungere o modificare prodotti e articoli agendo su un unico file, con le modifiche che si riflettono istantaneamente su tutto il sito (Home, Shop, Blog, Carrello).

### B. Routing Dinamico Client-Side
Per la pagina prodotto (`product.html`), abbiamo implementato un sistema di routing basato su Query Strings. Esiste **un solo file HTML** che funge da template. All'apertura, il JS legge l'ID dall'URL (es. `?id=1`), recupera i dati corrispondenti dal `db.js` e popola il DOM in tempo reale. Questo riduce drasticamente la ridondanza del codice.

### C. State Management (Carrello)
La persistenza del carrello è gestita tramite le API **`localStorage`**. Questo garantisce che la selezione dell'utente venga mantenuta anche dopo la chiusura del browser o il refresh della pagina. Funzioni dedicate gestiscono l'aggiunta, la rimozione e il ricalcolo dei totali in modo reattivo.

---

## 4. ✨ Features e Funzionalità Chiave

### 1. Hero Section "Split-Screen" & Video
La Homepage accoglie l'utente con un impatto visivo forte. Su desktop, un layout 50/50 combina video evocativi e call-to-action. Su mobile, l'interfaccia si adatta utilizzando unità `dvh` (Dynamic Viewport Height) per evitare i classici problemi di visualizzazione delle barre di navigazione su iOS/Android.

### 2. Shop con Filtri Real-Time
La pagina Shop (`shop.html`) offre un'esperienza di navigazione fluida. Un sistema di filtri JavaScript permette di ordinare i prodotti per **Categoria** (Uomo, Donna, Unisex), **Brand** (Vélaire, Partner Brands) o tramite una **Search Bar** intelligente che cerca sia nei nomi che nei brand, il tutto senza ricaricare la pagina.

### 3. Pagina Prodotto Multimediale
Ogni scheda prodotto è una landing page dedicata. Include:
*   **Gallery Interattiva:** Supporto ibrido per Immagini e Video direttamente nella visualizzazione principale.
*   **Mood & Note:** Visualizzazione grafica delle note olfattive.
*   **Cross-Selling:** Suggerimenti di prodotti correlati ("Collection Lumière").

### 4. Blog & Magazine (Nuova Implementazione)
È stata introdotta una sezione **Magazine** completa. Gli articoli sono generati dinamicamente dal `db.js`, permettendo al brand di fare content marketing (es. "La cultura del profumo", "Ingredienti rari") per migliorare l'engagement e la SEO semantica.

### 5. Nuovo Footer Strutturato
Il footer è stato completamente ridisegnato per massimizzare l'usabilità:
*   **Navigazione:** Link rapidi alle sezioni core.
*   **Utility:** Accesso veloce a Nuovi Prodotti e Area Legale (Privacy/Terms).
*   **Newsletter:** Modulo di iscrizione integrato.
*   **Social & Brand:** Contatti chiari e icone social posizionate strategicamente.

---

## 5. 🎨 Design System

Il linguaggio visivo è stato codificato rigorosamente:
*   **Tipografia:**
    *   *Headings:* `Bodoni Moda` (Serif) – Eleganza, Classicità, Moda.
    *   *Body/UI:* `Montserrat` (Sans-Serif) – Leggibilità, Modernità, Tecnica.
*   **Colori:** Un rigoroso bianco e nero per lasciare che siano le immagini dei prodotti a dare colore. Sfondi `#F5F5F5` (Off-white) per creare profondità senza appesantire.
*   **UI Elements:** Bottoni con bordi sottili, hover states minimali, spaziature ampie (White Space) per trasmettere lusso.

---

## 6. Conclusioni

Il progetto Vélaire Parfums dimostra come, con una conoscenza approfondita delle tecnologie web standard, sia possibile costruire un'applicazione e-commerce moderna, performante e visivamente impattante. L'architettura modulare adottata rende il progetto facilmente scalabile per future integrazioni (es. un vero backend API), mantenendo al contempo una complessità di gestione estremamente bassa.
