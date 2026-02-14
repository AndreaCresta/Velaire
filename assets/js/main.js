import { products, blogPosts } from "./db.js";
import {
  addToCart,
  getCartCount,
  getCartItems,
  updateQuantity,
  removeFromCart,
  computeTotals
} from "./cart.js";

// Aggiorna il badge del carrello presente in navbar e nel menu mobile
function refreshCartBadge() {
  const count = getCartCount();

  const badges = document.querySelectorAll("#cart-count-badge, #cart-count-badge-mobile, .navbar-cart-badge, .navbar-cart-badge-standard");
  badges.forEach(badge => {
    badge.textContent = count;
    badge.dataset.count = count; // Utile per CSS se serve

    // Gestione visibilità se vuoto (opzionale, già gestito da CSS :empty)
    if (count === 0) {
      badge.style.display = 'none';
    } else {
      badge.style.display = 'flex';
    }
  });
}

// Formatta prezzo in euro
function formatPrice(value) {
  return new Intl.NumberFormat("it-IT", {
    style: "currency",
    currency: "EUR"
  }).format(value);
}

// Crea una card prodotto
function createProductCard(product) {
  const col = document.createElement("div");
  // Mobile: col-12 (1 per riga), Tablet/Small: col-6 (2 per riga), Desktop: col-lg-3 e col-md-4 (3 o 4 per riga)
  // L'utente ha chiesto esplicitamente "visualizzazione da smartphone ... 1 per riga"
  col.className = "col-12 col-sm-6 col-md-4 col-lg-3";
  col.innerHTML = `
    <div class="card-product h-100">
      <a href="product.html?id=${product.id}" class="d-block">
        <img src="${product.image}" alt="${product.name}" loading="lazy" />
      </a>
      <div class="p-3 d-flex flex-column h-100">
        <div class="d-flex justify-content-between align-items-start mb-2">
          <span class="badge bg-dark">${product.badge}</span>
          <span class="badge bg-outline-dark text-dark">${product.mood}</span>
        </div>
        <h3 class="h6 fw-semibold mb-1 product-name-bodoni">${product.name}</h3>
        <p class="small text-muted mb-2">${product.category}</p>
        ${product.notes ? `<p class="text-secondary small mb-2 product-notes-preview">${product.notes.split(', ').slice(0, 3).map(note => note.trim()).join(' · ')}</p>` : ''}
        <div class="d-flex justify-content-between align-items-center mt-auto">
          <span class="fw-semibold product-price">${formatPrice(product.price)}</span>
          <div class="d-flex gap-2">
            <a class="btn btn-outline-dark btn-sm" href="product.html?id=${product.id}">
              Dettagli
            </a>
            <button class="btn btn-dark btn-sm add-to-cart" data-id="${product.id}">
              Aggiungi
            </button>
          </div>
        </div>
        <div class="product-card-overlay">
          <div class="product-card-quick-actions">
            <span class="product-card-price-tag">${formatPrice(product.price)}</span>
            <button class="product-card-quick-add" data-id="${product.id}" aria-label="Aggiungi al carrello">
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M8 0V16M0 8H16" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>
              </svg>
            </button>
          </div>
        </div>
      </div>
    </div>
  `;
  return col;
}

function renderBestseller() {
  const grid = document.getElementById("bestseller-grid");
  const heroGrid = document.getElementById("hero-bestseller");
  if (!grid || !heroGrid) return;

  // Bestseller: 2 Vélaire e 2 altri brand
  const bestsellers = [
    products.find(p => p.id === 1), // Vélaire Rosée
    products.find(p => p.id === 2), // Vélaire Noire
    products.find(p => p.id === 5), // Dior Sauvage
    products.find(p => p.id === 6)  // Bleu de Chanel
  ];

  grid.innerHTML = ""; // Pulisci il contenuto esistente
  bestsellers.forEach((p) => {
    if (!p) return;
    grid.appendChild(createProductCard(p));
  });

  // Collection Lumière: uno Vélaire, uno Kings, uno Dior
  const collectionProducts = [
    products.find(p => p.id === 1), // Vélaire Rosée
    products.find(p => p.id === 9), // Spirit of Kings Affinity
    products.find(p => p.id === 5)  // Dior Sauvage
  ];

  heroGrid.innerHTML = ""; // Pulisci il contenuto esistente
  collectionProducts.forEach((p) => {
    if (!p) return;
    const card = document.createElement("div");
    card.className = "col-12";
    card.innerHTML = `
      <div class="d-flex align-items-center justify-content-between p-3 border" style="border-radius: 0;">
        <div class="d-flex align-items-center gap-3">
          <div class="ratio ratio-1x1" style="width:72px;">
            <img src="${p.image}" alt="${p.name}" class="object-fit-cover" style="border-radius: 0;" />
          </div>
          <div>
            <p class="small text-muted mb-1">${p.category} · ${p.mood}</p>
            <p class="fw-semibold mb-0 product-name-bodoni">${p.name}</p>
          </div>
        </div>
        <span class="fw-semibold product-price">${formatPrice(p.price)}</span>
      </div>
    `;
    heroGrid.appendChild(card);
  });
}


function renderShop(filter, brandFilter = "all", searchQuery = "") {
  const grid = document.getElementById("shop-grid");
  if (!grid) return;
  grid.innerHTML = "";
  products
    .filter((p) => {
      // Filtro per categoria
      if (filter && filter !== "all") {
        if (filter === "donna" && p.category.toLowerCase() !== "donna") return false;
        if (filter === "uomo" && p.category.toLowerCase() !== "uomo") return false;
        if (filter === "unisex" && p.category.toLowerCase() !== "unisex") return false;
      }
      // Filtro per brand
      if (brandFilter === "velaire" && (p.brand || "").toLowerCase() !== "vélaire".toLowerCase()) return false;
      if (brandFilter === "others" && (p.brand || "").toLowerCase() === "vélaire".toLowerCase()) return false;
      // Filtro per ricerca (nome o brand) - normalizza accenti
      if (searchQuery && searchQuery.trim()) {
        const normalize = (str) => {
          return str.toLowerCase()
            .normalize("NFD")
            .replace(/[\u0300-\u036f]/g, "")
            .trim();
        };
        const query = normalize(searchQuery);
        const nameMatch = normalize(p.name || "").includes(query);
        const brandMatch = normalize(p.brand || "").includes(query);
        if (!nameMatch && !brandMatch) return false;
      }
      return true;
    })
    .forEach((product) => grid.appendChild(createProductCard(product)));
}

function renderProductDetail() {
  const container = document.getElementById("product-detail");
  if (!container) return;

  const params = new URLSearchParams(window.location.search);
  const id = Number(params.get("id"));
  const product = products.find((p) => p.id === id);

  if (!product) return;

  const imageWrapper = document.getElementById("product-main-image");
  const thumbs = document.getElementById("product-thumbs");

  // Helper per capire se il file è un video
  const isVideo = (src) => src.endsWith(".mp4") || src.endsWith(".webm");

  // Helper per generare l'HTML corretto (Video o Immagine)
  const getMediaHTML = (src, isMain = false) => {
    if (isVideo(src)) {
      if (isMain) {
        // Video Principale: Autoplay, Controlli, Loop
        return `<video src="${src}" controls autoplay muted loop playsinline class="img-fluid rounded-4 shadow-sm w-100"></video>`;
      } else {
        // Thumbnail Video: Piccolo, muto, senza controlli
        return `<div class="position-relative d-flex justify-content-center align-items-center">
                  <video src="${src}" muted class="rounded-3 object-fit-cover" width="72" height="72"></video>
                  <i class="bi bi-play-fill position-absolute text-white" style="font-size: 1.5rem; text-shadow: 0 0 5px rgba(0,0,0,0.5);"></i>
                </div>`;
      }
    }
    // Immagine classica
    return `<img src="${src}" alt="${product.name}" class="${isMain ? 'img-fluid rounded-4 shadow-sm w-100' : 'rounded-3 object-fit-cover'}" ${!isMain ? 'width="72" height="72"' : ''} />`;
  };

  // 1. Definisci la sorgente iniziale (la prima della gallery unificata)
  // Se la gallery esiste usa quella, altrimenti fallback su product.image
  const galleryItems = (product.gallery && product.gallery.length > 0) ? product.gallery : [product.image];
  const initialSrc = galleryItems[0];

  // 2. Renderizza il Media Principale Iniziale
  imageWrapper.innerHTML = getMediaHTML(initialSrc, true);

  // 3. Genera le Thumbnails
  thumbs.innerHTML = "";
  galleryItems.forEach((src, idx) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = `btn btn-outline-dark p-1 ${idx === 0 ? "active" : ""}`;

    // Inserisce l'HTML (img o video piccolo) nel bottone
    btn.innerHTML = getMediaHTML(src, false);

    // Evento Click: Scambia il media principale
    btn.addEventListener("click", () => {
      imageWrapper.innerHTML = getMediaHTML(src, true);

      // Aggiorna stato attivo bottoni
      thumbs.querySelectorAll("button").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
    });

    thumbs.appendChild(btn);
  });

  // 4. Popola i Testi (Manteniamo la logica esistente)
  container.querySelector("#product-name").textContent = product.name;
  container.querySelector("#product-description").textContent = product.description;
  container.querySelector("#product-category").textContent = product.category;
  container.querySelector("#product-mood").textContent = product.mood;
  container.querySelector("#product-price").textContent = formatPrice(product.price);

  // Popola la collezione
  const collectionEl = container.querySelector("#product-collection");
  if (collectionEl && product.collection) {
    collectionEl.textContent = product.collection;
  }

  // Popola la nuova sezione dettagli prodotto
  const notesSimple = container.querySelector("#product-notes-simple");
  if (notesSimple) {
    if (product.notes) {
      const notesArray = product.notes.split(", ");
      notesSimple.innerHTML = notesArray.slice(0, 3).map(note =>
        `<span class="product-note-tag">${note.trim()}</span>`
      ).join("");
    }
  }

  const highlightsSimple = container.querySelector("#product-highlights-simple");
  if (highlightsSimple) {
    if (product.highlights && product.highlights.length > 0) {
      highlightsSimple.textContent = product.highlights.join(" · ");
    }
  }

  // 5. Gestione Aggiungi al Carrello
  const qtyInput = container.querySelector("#qty-input");
  const addBtn = container.querySelector("#add-to-cart-btn");

  // Rimuovi vecchi listener clonando il nodo (per evitare doppi click se ricarichi la funzione)
  const newAddBtn = addBtn.cloneNode(true);
  addBtn.parentNode.replaceChild(newAddBtn, addBtn);

  newAddBtn.addEventListener("click", () => {
    const qty = qtyInput ? Math.max(1, Number(qtyInput.value)) : 1;
    addToCart(product, qty);
    refreshCartBadge();

    // Feedback visivo
    const originalText = newAddBtn.innerText;
    newAddBtn.innerText = "AGGIUNTO ✓";
    setTimeout(() => { newAddBtn.innerText = originalText; }, 2000);
  });
}

function renderCartPage() {
  const table = document.getElementById("cart-table");
  if (!table) return;
  const tbody = table.querySelector("tbody");
  const emptyAlert = document.getElementById("empty-cart-alert");
  const subtotalEl = document.getElementById("cart-subtotal");
  const totalEl = document.getElementById("cart-total");

  function paint() {
    const items = getCartItems();
    tbody.innerHTML = "";
    if (!items.length) {
      emptyAlert.classList.remove("d-none");
      table.classList.add("d-none");
    } else {
      emptyAlert.classList.add("d-none");
      table.classList.remove("d-none");
    }

    items.forEach((item) => {
      const tr = document.createElement("tr");
      tr.innerHTML = `
        <td>
          <div class="d-flex align-items-center gap-3">
            <img src="${item.image}" alt="${item.name}" width="72" class="rounded-3" />
            <div>
              <p class="fw-semibold mb-1">${item.name}</p>
              <p class="small text-muted mb-0">100ml Eau de Parfum</p>
            </div>
          </div>
        </td>
        <td class="text-center">
          <input type="number" min="1" value="${item.quantity}" class="form-control form-control-sm qty-input" data-id="${item.id}" />
        </td>
        <td class="text-end">${formatPrice(item.price)}</td>
        <td class="text-end">${formatPrice(item.price * item.quantity)}</td>
        <td class="text-end">
          <button class="btn btn-link text-danger p-0 remove-item" data-id="${item.id}">Rimuovi</button>
        </td>
      `;
      tbody.appendChild(tr);
    });

    const totals = computeTotals();
    subtotalEl.textContent = formatPrice(totals.subtotal);
    totalEl.textContent = formatPrice(totals.total);
    refreshCartBadge();
  }

  tbody.addEventListener("change", (event) => {
    const input = event.target;
    if (input.classList.contains("qty-input")) {
      const id = Number(input.dataset.id);
      const qty = Math.max(1, Number(input.value));
      updateQuantity(id, qty);
      paint();
    }
  });

  tbody.addEventListener("click", (event) => {
    const btn = event.target;
    if (btn.classList.contains("remove-item")) {
      const id = Number(btn.dataset.id);
      removeFromCart(id);
      paint();
    }
  });

  paint();
}

// Eventi per i pulsanti "Aggiungi" nelle card
function bindAddToCartButtons() {
  document.body.addEventListener("click", (event) => {
    const btn = event.target.closest(".add-to-cart");
    if (btn) {
      const id = Number(btn.dataset.id);
      const product = products.find((p) => p.id === id);
      if (product) {
        addToCart(product, 1);
        refreshCartBadge();
      }
    }

    // Gestione del bottone quick-add sulle card
    const quickAddBtn = event.target.closest(".product-card-quick-add");
    if (quickAddBtn) {
      event.preventDefault();
      event.stopPropagation();
      const id = Number(quickAddBtn.dataset.id);
      const product = products.find((p) => p.id === id);
      if (product) {
        addToCart(product, 1);
        refreshCartBadge();

        // Feedback visivo
        const originalHTML = quickAddBtn.innerHTML;
        quickAddBtn.innerHTML = '<svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M4 8L7 11L12 4" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>';
        setTimeout(() => {
          quickAddBtn.innerHTML = originalHTML;
        }, 1000);
      }
    }
  });
}

// Filtri boutique
function bindFilters() {
  const categoryButtons = document.querySelectorAll(".filter-btn");
  const brandButtons = document.querySelectorAll(".brand-filter-btn");
  if (!categoryButtons.length) return;

  const params = new URLSearchParams(window.location.search);
  let currentCategory = params.get("filter") || "all";
  let currentBrand = params.get("brand") || "all";
  let currentSearch = params.get("search") || "";

  const paint = () => renderShop(currentCategory, currentBrand, currentSearch);
  paint();

  categoryButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      currentCategory = btn.dataset.filter;
      categoryButtons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      paint();
    });
  });

  brandButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      currentBrand = btn.dataset.brand;
      brandButtons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      paint();
    });
  });

  // init active state
  categoryButtons.forEach((b) => {
    if (b.dataset.filter === currentCategory) b.classList.add("active");
  });
  brandButtons.forEach((b) => {
    if (b.dataset.brand === currentBrand) b.classList.add("active");
  });
}


// Inizializza funzionalità ricerca
function initSearch() {
  const searchButtons = document.querySelectorAll('#navbar-search-btn, .navbar-icon-btn[aria-label="Cerca"], .navbar-icon-btn-standard[aria-label="Cerca"]');
  const searchInputs = document.querySelectorAll('#navbar-search-input, .navbar-search-input');

  searchButtons.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const searchContainer = btn.closest('.navbar-search-container') || btn.parentElement;
      const searchInput = searchContainer ? searchContainer.querySelector('.navbar-search-input, #navbar-search-input') : null;

      if (searchInput) {
        // Toggle mostra/nascondi input
        const isVisible = searchInput.style.display !== 'none';
        if (isVisible) {
          // Se è visibile, esegui ricerca
          const query = searchInput.value.trim();
          if (query) {
            window.location.href = `shop.html?search=${encodeURIComponent(query)}`;
          } else {
            searchInput.style.display = 'none';
          }
        } else {
          // Mostra input
          searchInput.style.display = 'block';
          searchInput.focus();
        }
      } else {
        // Fallback: prompt
        const query = prompt('Cosa stai cercando?');
        if (query && query.trim()) {
          window.location.href = `shop.html?search=${encodeURIComponent(query.trim())}`;
        }
      }
    });
  });

  // Chiudi ricerca quando si clicca fuori
  document.addEventListener('click', (e) => {
    searchInputs.forEach(input => {
      if (input.style.display !== 'none' && !input.closest('.navbar-search-container')?.contains(e.target)) {
        if (!input.value.trim()) {
          input.style.display = 'none';
        }
      }
    });
  });

  // Enter per cercare
  searchInputs.forEach(input => {
    input.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        e.preventDefault();
        const query = input.value.trim();
        if (query) {
          window.location.href = `shop.html?search=${encodeURIComponent(query)}`;
        }
      }
      if (e.key === 'Escape') {
        input.style.display = 'none';
        input.value = '';
      }
    });
  });
}

// Inizializza funzionalità account
function initAccount() {
  const accountButtons = document.querySelectorAll('.navbar-icon-btn[aria-label="Account"], .navbar-icon-btn-standard[aria-label="Account"]');

  accountButtons.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const accountMenu = document.getElementById('accountMenu');
      if (accountMenu) {
        const isVisible = accountMenu.style.display === 'block';
        accountMenu.style.display = isVisible ? 'none' : 'block';

        // Posiziona il menu vicino al bottone
        const rect = btn.getBoundingClientRect();
        accountMenu.style.top = `${rect.bottom + 10}px`;
        accountMenu.style.right = `${window.innerWidth - rect.right}px`;
      } else {
        // Fallback: alert
        alert('Area Account\n\nFunzionalità in arrivo:\n- Profilo utente\n- Ordini\n- Preferiti\n- Impostazioni');
      }
    });
  });
}


function renderBlog() {
  const grid = document.getElementById("blog-grid");
  if (!grid) return;

  grid.innerHTML = "";
  blogPosts.forEach((post, index) => {
    const col = document.createElement("div");
    // 4 cols desktop, 2 tablet, 1 mobile
    col.className = "col-12 col-md-6 col-lg-3";
    col.innerHTML = `
      <div class="blog-card mb-5 is-clickable" onclick="location.href='${post.link}'" style="cursor: pointer; animation-delay: ${index * 0.1}s">
        <div class="blog-img-wrapper">
             <img src="${post.image}" alt="${post.title}" class="blog-img" loading="lazy">
        </div>
        <p class="blog-category text-muted small text-uppercase mb-2">${post.category}</p>
        <h3 class="blog-title h4">
            <a href="${post.link}" class="text-reset stretched-link">${post.title}</a>
        </h3>
      </div>
    `;
    grid.appendChild(col);
  });
}

function initPage() {
  const page = document.body.dataset.page;
  refreshCartBadge();
  bindAddToCartButtons();

  initHeroVideos();
  initSearch();
  initAccount();

  if (page === "home") {
    renderBestseller();
    initCollectionBuyButton();
  }

  if (page === "shop") {
    bindFilters();
  }

  if (page === "product") {
    renderProductDetail();
  }

  if (page === "cart") {
    renderCartPage();
    renderSuggestedProducts();
  }

  if (page === "blog") {
    renderBlog();
  }

  initMobileMenu();
}

// Inizializza il bottone "Acquista ora" della Collection Lumière
function initCollectionBuyButton() {
  const buyButton = document.querySelector(".btn-collection-buy");
  if (!buyButton) return;

  buyButton.addEventListener("click", () => {
    // Prodotti della Collection Lumière: Vélaire Rosée (1), Affinity (9), Dior Sauvage (5)
    const collectionProductIds = [1, 9, 5];

    collectionProductIds.forEach((productId) => {
      const product = products.find((p) => p.id === productId);
      if (product) {
        addToCart(product, 1);
      }
    });

    refreshCartBadge();

    // Feedback visivo
    const originalText = buyButton.innerText;
    buyButton.innerText = "AGGIUNTO ✓";
    buyButton.style.opacity = "0.7";
    setTimeout(() => {
      buyButton.innerText = originalText;
      buyButton.style.opacity = "1";
    }, 2000);
  });
}

// Renderizza prodotti suggeriti nel carrello
function renderSuggestedProducts() {
  const grid = document.getElementById("suggested-products");
  if (!grid) return;

  const cartItems = getCartItems();
  const cartProductIds = cartItems.map(item => item.id);

  // Filtra prodotti non nel carrello e prendi 4 casuali
  const suggested = products
    .filter(p => !cartProductIds.includes(p.id))
    .sort(() => Math.random() - 0.5)
    .slice(0, 4);

  grid.innerHTML = "";
  suggested.forEach(product => {
    grid.appendChild(createProductCard(product));
  });
}

document.addEventListener("DOMContentLoaded", initPage);

// Gestione video hero singolo
function initHeroVideos() {
  // Gestione video singolo centrale
  const heroSingle = document.getElementById("hero-single-video");
  const videoHero = document.getElementById("video-hero");

  if (heroSingle && videoHero) {
    // Click sul video per aprire shop
    heroSingle.addEventListener("click", (e) => {
      const isButton = e.target.closest("button");
      if (!isButton) {
        window.location.href = "shop.html";
      }
    });

    // Toggle play/pause
    const toggleBtn = heroSingle.querySelector(`[data-toggle-video="video-hero"]`);
    if (toggleBtn) {
      const setIcon = () => {
        toggleBtn.textContent = videoHero.paused ? "▶" : "❚❚";
      };
      setIcon();

      toggleBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        if (videoHero.paused) {
          videoHero.play().catch(() => { });
        } else {
          videoHero.pause();
        }
        setIcon();
      });

      videoHero.addEventListener("play", () => {
        setIcon();
      });
      videoHero.addEventListener("pause", () => {
        setIcon();
      });
    }

    // Avvia il video automaticamente
    videoHero.play().catch(() => { });
    return;
  }

  // Fallback: gestione video hero split (se ancora presente)
  const panels = document.querySelectorAll("[data-hero-panel]");
  if (!panels.length) return;

  panels.forEach((panel) => {
    const videoId = panel.dataset.videoId;
    const video = document.getElementById(videoId);
    if (!video) return;

    // Hover play/pause
    panel.addEventListener("mouseenter", () => {
      panel.classList.add("is-active");
      video.play().catch(() => { });
    });

    panel.addEventListener("mouseleave", () => {
      video.pause();
      panel.classList.remove("is-active");
    });

    // Navigazione clic sull'intero pannello, esclusi i bottoni
    const link = panel.dataset.link;
    panel.addEventListener("click", (e) => {
      const isButton = e.target.closest("button");
      const isAnchor = e.target.closest("a");
      if (!isButton && !isAnchor && link) {
        window.location.href = link;
      }
    });

    // Toggle play/pause
    const toggleBtn = panel.querySelector(`[data-toggle-video="${videoId}"]`);
    if (toggleBtn) {
      const setIcon = () => {
        toggleBtn.textContent = video.paused ? "▶" : "❚❚";
      };
      setIcon();

      toggleBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        if (video.paused) {
          video.play().catch(() => { });
          panel.classList.add("is-active");
        } else {
          video.pause();
          panel.classList.remove("is-active");
        }
        setIcon();
      });

      video.addEventListener("play", () => {
        panel.classList.add("is-active");
        setIcon();
      });
      video.addEventListener("pause", () => {
        panel.classList.remove("is-active");
        setIcon();
      });
    }
  });
}

// Mobile Menu
function initMobileMenu() {
  const toggleBtn = document.querySelector(".mobile-nav-toggle");
  const mobileMenu = document.querySelector(".mobile-full-menu");

  if (!toggleBtn || !mobileMenu) return;

  const closeMenu = () => {
    toggleBtn.classList.remove("open");
    mobileMenu.classList.remove("open");
    document.body.classList.remove("mobile-menu-open");
    document.body.style.overflow = "";
  };

  const openMenu = () => {
    toggleBtn.classList.add("open");
    mobileMenu.classList.add("open");
    document.body.classList.add("mobile-menu-open");
    document.body.style.overflow = "hidden";
  };

  toggleBtn.addEventListener("click", () => {
    const isOpen = toggleBtn.classList.contains("open");
    if (isOpen) {
      closeMenu();
    } else {
      openMenu();
    }
  });

  // Close menu when clicking a link
  const menuLinks = mobileMenu.querySelectorAll(".mobile-menu-link");
  menuLinks.forEach((link) => {
    link.addEventListener("click", closeMenu);
  });
}
