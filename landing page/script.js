(() => {
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  // Elements
  const header = $("header[data-header]");
  const toTop = $("#toTop");

  const cartBtn = $("#cartBtn");
  const cartDrawer = $("#cartDrawer");
  const cartClose = $("#cartClose");
  const cartItemsEl = $("#cartItems");
  const cartTotalEl = $("#cartTotal");
  const checkoutBtn = $("#checkoutBtn");
  const clearCartBtn = $("#clearCartBtn");

  const toast = $("#toast");
  const toastText = $("#toastText");

  const wishlistCountEl = $("#wishlistCount");
  const cartCountEl = $("#cartCount");

  const menuBtn = $("#menuBtn");
  const mobileMenu = $("#mobileMenu");
  const navLinks = $$(".mobile-menu .nav-link");

  const searchBtn = $("#searchBtn");
  const searchPanel = $("#searchPanel");
  const searchClose = $("#searchClose");
  const searchForm = $("#searchForm");
  const searchInput = $("#searchInput");
  const searchResults = $("#searchResults");

  const themeToggle = $("#themeToggle");

  const productGrid = $("#productGrid");
  const heroSwatches = $("#heroSwatches");
  const heroShoeImg = $(".shoe-img");

  // Reviews
  const prevReviewBtn = $("#prevReview");
  const nextReviewBtn = $("#nextReview");
  const reviewTrack = $("#reviewTrack");
  const reviewDots = $("#reviewDots");

  // Countdown
  const cdDays = $("#cdDays");
  const cdHours = $("#cdHours");
  const cdMins = $("#cdMins");
  const cdSecs = $("#cdSecs");

  // Data
  const PRODUCTS = [
    {
      id: "nk-runner-01",
      name: "Nike",
      price: 109,
      rating: 4.8,
      colors: ["black", "red", "blue"],
      imageByColor: {
        black: "assets/shoe-black.png",
        red: "assets/shoe-red.png",
        blue: "assets/shoe-blue.png",
      },
      // tag: "Bestseller",
    },
    {
      id: "nk-runner-02",
      name: "Reebok",
      price: 99,
      rating: 4.6,
      colors: ["white", "black", "red"],
      imageByColor: {
        white: "assets/download.jpg",
        black: "assets/download (1).jpg",
        red: "assets/shopping.webp",
      },
      tag: "New",
    },
    {
      id: "nk-runner-03",
      name: "Nike ShockWave",
      price: 89,
      rating: 4.7,
      colors: ["blue", "black", "red"],
      imageByColor: {
        blue: "assets/shoe-blue12.png",
        black: "assets/images.jpg",
        red: "assets/images (1).jpg",
      },
      tag: "Top Rated",
    },
    {
      id: "nk-runner-04",
      name: "Puma",
      price: 89,
      rating: 4.4,
      colors: ["red", "black", "white"],
      imageByColor: {
        red: "assets/shoe-red25.png",
        black: "assets/shoe-black26.png",
        white: "assets/shoe-white27.png",
      },
      tag: "Trending",
    },
    {
      id: "nk-runner-05",
      name: "Adidas",
      price: 119,
      rating: 4.9,
      colors: ["black", "blue", "white"],
      imageByColor: {
        black: "assets/images.png",
        blue: "assets/images1.png",
        white: "assets/images2.png",
      },
      tag: "Limited",
    },
    {
      id: "nk-runner-06",
      name: "Jordan",
      price: 179,
      rating: 4.5,
      colors: ["blue", "black", "red"],
      imageByColor: {
        blue: "assets/shoe-blueJ.png",
        black: "assets/shoe-blackJ.png",
        red: "assets/shoe-redJ.png",
      },
      tag: "Waterproof",
    },
  ];

  const REVIEWS = [
    {
      id: "r1",
      name: "Maya Johnson",
      rating: 5,
      text: "Super comfortable. The cushioning feels like it absorbs every impact.",
      avatar: "assets/customer1.jpg",
    },
    {
      id: "r2",
      name: "Daniel Smith",
      rating: 4.6,
      text: "Great bounce and breathable material. Perfect for my daily runs.",
      avatar: "assets/customer2.jpg",
    },
    {
      id: "r3",
      name: "Sophia Lee",
      rating: 4.8,
      text: "Lightweight and stylish. I got compliments the first day I wore them.",
      avatar: "assets/customer3.jpg",
    },
    {
      id: "r4",
      name: "Ethan Brown",
      rating: 4.7,
      text: "Good grip and shock absorption. Feels stable even on uneven paths.",
      avatar: "assets/customer1.jpg",
    },
  ];

  // Storage
  const STORAGE_KEYS = {
    cart: "runkicks_cart_v1",
    wishlist: "runkicks_wishlist_v1",
    theme: "runkicks_theme_v1",
  };

  let cart = loadJson(STORAGE_KEYS.cart, []);
  let wishlist = loadJson(STORAGE_KEYS.wishlist, []);
  let currentReviewIndex = 0;

  function loadJson(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      if (!raw) return fallback;
      return JSON.parse(raw);
    } catch {
      return fallback;
    }
  }

  function saveJson(key, value) {
    localStorage.setItem(key, JSON.stringify(value));
  }

  function formatMoney(n) {
    return `$${Number(n).toFixed(2)}`;
  }

  function escapeHtml(str) {
  return String(str)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

  function escapeAttr(str) {
    return escapeHtml(str).replaceAll("\n", " ");
  }

  function showToast(message) {
    if (!toast || !toastText) return;
    toastText.textContent = message;
    toast.hidden = false;
    toast.style.opacity = "1";
    toast.style.transform = "translateX(-50%) translateY(0)";
    window.clearTimeout(showToast._t);
    showToast._t = window.setTimeout(() => {
      toast.style.opacity = "0";
      toast.hidden = true;
    }, 1400);
  }

  // Reveal + Active nav
  const sectionIds = ["home", "new-collection", "men", "women", "sports", "reviews", "contact"];

  const io = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        if (!e.isIntersecting) continue;
        const id = e.target.getAttribute("id");
        if (e.target.classList.contains("reveal")) e.target.classList.add("is-visible");
        if (id) setActiveNav(id);
      }
    },
    { threshold: 0.25 }
  );

  function setActiveNav(id) {
    const active = $(".nav-link[href='#" + id + "']");
    if (!active) return;
    $$(".nav-link").forEach((a) => a.classList.remove("active"));
    active.classList.add("active");
  }

  $$(".reveal").forEach((el) => io.observe(el));
  sectionIds.forEach((id) => {
    const el = document.getElementById(id);
    if (el) io.observe(el);
  });

  // Sticky/back-to-top
  window.addEventListener("scroll", () => {
    if (header) header.dataset.scrolled = window.scrollY > 8 ? "true" : "false";
    if (toTop) toTop.classList.toggle("is-visible", window.scrollY > 700);
  });
  if (toTop) toTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

  // Mobile menu
  if (menuBtn && mobileMenu) {
    menuBtn.addEventListener("click", () => {
      const open = menuBtn.getAttribute("aria-expanded") === "true";
      menuBtn.setAttribute("aria-expanded", (!open).toString());
      mobileMenu.hidden = open;
      mobileMenu.style.display = open ? "none" : "block";
    });
    navLinks.forEach((a) => {
      a.addEventListener("click", () => {
        mobileMenu.hidden = true;
        menuBtn.setAttribute("aria-expanded", "false");
      });
    });
  }

  // Smooth scroll with offset
  document.addEventListener("click", (e) => {
    const a = e.target.closest("a[href^='#']");
    if (!a) return;
    const href = a.getAttribute("href");
    if (!href || href.length < 2) return;

    const id = href.slice(1);
    const target = document.getElementById(id);
    if (!target) return;

    e.preventDefault();
    const y = target.getBoundingClientRect().top + window.pageYOffset - 82;
    window.scrollTo({ top: y, behavior: "smooth" });
  });

  // Theme
  function applyTheme(theme) {
    if (theme === "dark") document.documentElement.setAttribute("data-theme", "dark");
    else document.documentElement.removeAttribute("data-theme");
  }
  const savedTheme = localStorage.getItem(STORAGE_KEYS.theme);
  if (savedTheme) applyTheme(savedTheme);

  if (themeToggle) {
    themeToggle.addEventListener("click", () => {
      const isDark = document.documentElement.getAttribute("data-theme") === "dark";
      const next = isDark ? "light" : "dark";
      applyTheme(next);
      localStorage.setItem(STORAGE_KEYS.theme, next);
    });
  }

  // Search
  function openSearch() {
    if (!searchPanel) return;
    searchPanel.hidden = false;
    searchInput && searchInput.focus();
  }
  function closeSearch() {
    if (!searchPanel) return;
    searchPanel.hidden = true;
    if (searchInput) searchInput.value = "";
    if (searchResults) searchResults.innerHTML = "";
  }

  if (searchBtn) searchBtn.addEventListener("click", openSearch);
  if (searchClose) searchClose.addEventListener("click", closeSearch);

  if (searchForm) {
    searchForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const q = (searchInput?.value || "").trim().toLowerCase();
      renderSearchResults(q);
    });
  }

  if (searchInput) {
    searchInput.addEventListener("input", () => {
      const q = searchInput.value.trim().toLowerCase();
      if (q.length < 2) return;
      renderSearchResults(q);
    });
  }

  function renderSearchResults(q) {
    if (!searchResults) return;
    if (!q) {
      searchResults.innerHTML = "<span class='muted'>Type to search.</span>";
      return;
    }

    const matches = PRODUCTS.filter((p) => p.name.toLowerCase().includes(q) || p.tag.toLowerCase().includes(q));
    if (!matches.length) {
      searchResults.innerHTML = `<div class='muted'>No matches for <strong>${escapeHtml(q)}</strong>.</div>`;
      return;
    }

    searchResults.innerHTML = matches
      .slice(0, 6)
      .map(
        (p) => `
          <div class='cart-item' style='margin-bottom:10px;'>
            <img alt='${escapeHtml(p.name)}' src='${escapeAttr(p.imageByColor.black)}' onerror="this.style.display='none'"/>
            <div>
              <div class='cart-item-title'>${escapeHtml(p.name)}</div>
              <div class='cart-item-meta'>${escapeHtml(p.tag)} • ${formatMoney(p.price)}</div>
            </div>
            <button class='btn btn-primary' type='button' data-add='${escapeAttr(p.id)}' style='margin-left:auto; width:auto;'>Add</button>
          </div>
        `
      )
      .join("");

    $$('button[data-add]', searchResults).forEach((btn) => {
      btn.addEventListener("click", () => {
        const pid = btn.getAttribute("data-add");
        addToCart(pid, "black");
      });
    });
  }

  // Cart
  function cartItemCount() {
    return cart.reduce((sum, it) => sum + it.qty, 0);
  }

  function wishlistCount() {
    return new Set(wishlist).size;
  }

  function syncCounts() {
    if (cartCountEl) cartCountEl.textContent = String(cartItemCount());
    if (wishlistCountEl) wishlistCountEl.textContent = String(wishlistCount());
  }

  function getProductById(id) {
    return PRODUCTS.find((p) => p.id === id);
  }

  function addToCart(productId, color) {
    const product = getProductById(productId);
    if (!product) return;

    const idx = cart.findIndex((it) => it.productId === productId && it.color === color);
    if (idx >= 0) cart[idx].qty += 1;
    else cart.push({ productId, color, qty: 1 });

    saveJson(STORAGE_KEYS.cart, cart);
    syncCounts();
    renderCart();
    showToast("Added to cart.");
  }

  function setCartOpen(open) {
    if (!cartDrawer) return;
    cartDrawer.hidden = !open;
    cartDrawer.dataset.open = open ? "true" : "false";
  }

  function renderCart() {
    if (!cartItemsEl || !cartTotalEl) return;

    if (!cart.length) {
      cartItemsEl.innerHTML = `<div class='muted'>Your cart is empty.</div>`;
      cartTotalEl.textContent = formatMoney(0);
      return;
    }

    let total = 0;
    cartItemsEl.innerHTML = cart
      .map((it) => {
        const p = getProductById(it.productId);
        const img = p?.imageByColor?.[it.color] || p?.imageByColor?.black || "";
        const line = (p?.price || 0) * it.qty;
        total += line;

        return `
          <div class='cart-item'>
            <img src='${escapeAttr(img)}' alt='${escapeAttr(p?.name || "Shoe")}' onerror="this.style.display='none'"/>
            <div>
              <div class='cart-item-title'>${escapeHtml(p?.name || "Shoe")}</div>
              <div class='cart-item-meta'>Color: <strong>${escapeHtml(it.color)}</strong></div>
              <div class='cart-item-meta'>${formatMoney(p?.price || 0)} each</div>
            </div>
            <div class='cart-item-actions'>
              <div class='qty' aria-label='Quantity'>
                <button type='button' data-dec='${escapeAttr(it.productId)}' data-color='${escapeAttr(it.color)}' aria-label='Decrease quantity'>-</button>
                <span>${it.qty}</span>
                <button type='button' data-inc='${escapeAttr(it.productId)}' data-color='${escapeAttr(it.color)}' aria-label='Increase quantity'>+</button>
              </div>
              <button class='btn btn-secondary' type='button' data-remove='${escapeAttr(it.productId)}' data-color='${escapeAttr(it.color)}' style='padding:10px 12px;'>Remove</button>
              <div class='cart-item-meta' style='margin-top:4px; font-weight:900; color:var(--text);'>${formatMoney(line)}</div>
            </div>
          </div>
        `;
      })
      .join("");

    cartTotalEl.textContent = formatMoney(total);

    $$('button[data-inc]', cartItemsEl).forEach((btn) => {
      btn.addEventListener("click", () => {
        const productId = btn.getAttribute("data-inc");
        const color = btn.getAttribute("data-color");
        const idx = cart.findIndex((x) => x.productId === productId && x.color === color);
        if (idx >= 0) cart[idx].qty += 1;
        saveJson(STORAGE_KEYS.cart, cart);
        syncCounts();
        renderCart();
      });
    });

    $$('button[data-dec]', cartItemsEl).forEach((btn) => {
      btn.addEventListener("click", () => {
        const productId = btn.getAttribute("data-dec");
        const color = btn.getAttribute("data-color");
        const idx = cart.findIndex((x) => x.productId === productId && x.color === color);
        if (idx >= 0) {
          cart[idx].qty -= 1;
          if (cart[idx].qty <= 0) cart.splice(idx, 1);
        }
        saveJson(STORAGE_KEYS.cart, cart);
        syncCounts();
        renderCart();
      });
    });

    $$('button[data-remove]', cartItemsEl).forEach((btn) => {
      btn.addEventListener("click", () => {
        const productId = btn.getAttribute("data-remove");
        const color = btn.getAttribute("data-color");
        cart = cart.filter((x) => !(x.productId === productId && x.color === color));
        saveJson(STORAGE_KEYS.cart, cart);
        syncCounts();
        renderCart();
        showToast("Removed.");
      });
    });
  }

  if (cartBtn) cartBtn.addEventListener("click", () => setCartOpen(true));
  if (cartClose) cartClose.addEventListener("click", () => setCartOpen(false));

  if (checkoutBtn) {
    checkoutBtn.addEventListener("click", () => {
      if (!cart.length) return showToast("Cart is empty.");
      showToast("Demo checkout complete ✓");
      cart = [];
      saveJson(STORAGE_KEYS.cart, cart);
      syncCounts();
      renderCart();
      setCartOpen(false);
    });
  }

  if (clearCartBtn) {
    clearCartBtn.addEventListener("click", () => {
      cart = [];
      saveJson(STORAGE_KEYS.cart, cart);
      syncCounts();
      renderCart();
      showToast("Cart cleared.");
    });
  }

  // Wishlist (for UI)
  function toggleWishlist(productId) {
    const exists = wishlist.includes(productId);
    wishlist = exists ? wishlist.filter((x) => x !== productId) : [...wishlist, productId];
    saveJson(STORAGE_KEYS.wishlist, wishlist);
    syncCounts();
    showToast(exists ? "Removed from wishlist." : "Wishlisted.");
  }

  // Products
  function colorClass(c) {
    if (c === "black") return "color-black";
    if (c === "red") return "color-red";
    if (c === "blue") return "color-blue";
    if (c === "white") return "color-white";
    return "";
  }

  function starsHtml(rating) {
    const full = Math.round(Number(rating));
    let html = "";
    for (let i = 0; i < 5; i++) {
      html += i < full ? '<i class="fa-solid fa-star"></i>' : '<i class="fa-regular fa-star"></i>';
    }
    return html;
  }

  function renderProducts() {
    if (!productGrid) return;

    productGrid.innerHTML = PRODUCTS
      .map((p) => {
        const defaultColor = p.colors[0];
        const img = p.imageByColor?.[defaultColor] || p.imageByColor?.black || "";

        return `
          <article class='card' data-product='${escapeAttr(p.id)}'>
            <div class='card-top'>
              <div class='card-img-wrap'>
                <img class='card-img' src='${escapeAttr(img)}' alt='${escapeHtml(p.name)}' onerror="this.style.display='none'" />
              </div>
            </div>

            <div class='card-body'>
              <h3 class='card-title'>${escapeHtml(p.name)}</h3>
              <div class='stars-row' aria-label='Rating'>${starsHtml(p.rating)}</div>

              <div class='price-row'>
                <div class='card-price'>${formatMoney(p.price)}</div>
                <button class='icon-btn wishlist-toggle' type='button' aria-label='Wishlist' data-wishlist='${escapeAttr(p.id)}'>
                  <i class='fa-regular fa-heart'></i>
                </button>
              </div>

              <div class='color-row' aria-label='Available colors'>
                ${p.colors
                  .map(
                    (c) => `
                      <button class='color-pill-btn' type='button' data-color='${escapeAttr(c)}' aria-label='${escapeAttr(c)}'>
                        <span class='color-pill ${colorClass(c)} ${c === defaultColor ? "is-active" : ""}'></span>
                      </button>
                    `
                  )
                  .join("")}
              </div>

              <div class='add-row'>
                <button class='btn btn-primary add-to-cart' type='button' data-add='${escapeAttr(p.id)}' data-color='${escapeAttr(defaultColor)}'>
                  Add to Cart
                  <i class='fa-solid fa-cart-plus'></i>
                </button>
              </div>

              <div class='muted small' style='margin-top:10px;'>Hover to preview • Switch color to update image</div>
            </div>
          </article>
        `;
      })
      .join("");

    $$(".card").forEach((card) => {
      const pid = card.getAttribute("data-product");
      const product = getProductById(pid);
      const img = $(".card-img", card);
      const addBtn = $(".add-to-cart", card);
      const wishlistToggle = $(".wishlist-toggle", card);

      if (wishlistToggle && wishlist.includes(pid)) {
        const i = wishlistToggle.querySelector("i");
        if (i) i.classList.replace("fa-regular", "fa-solid");
      }

      $$(".color-pill-btn", card).forEach((pillBtn) => {
        const c = pillBtn.getAttribute("data-color");
        pillBtn.addEventListener("click", () => {
          $$(".color-pill", card).forEach((el) => el.classList.remove("is-active"));
          const dot = pillBtn.querySelector(".color-pill");
          if (dot) dot.classList.add("is-active");
          if (img) img.src = product.imageByColor?.[c] || product.imageByColor?.black || "";
          if (addBtn) addBtn.setAttribute("data-color", c);
        });
      });

      if (addBtn) {
        addBtn.addEventListener("click", () => {
          const color = addBtn.getAttribute("data-color") || product.colors[0];
          addToCart(pid, color);
        });
      }

      if (wishlistToggle) {
        wishlistToggle.addEventListener("click", () => {
          toggleWishlist(pid);
          const i = wishlistToggle.querySelector("i");
          const likedNow = wishlist.includes(pid);
          if (i) {
            i.classList.toggle("fa-solid", likedNow);
            i.classList.toggle("fa-regular", !likedNow);
          }
        });
      }

      if (product.colors.length > 1 && img) {
        const c0 = product.colors[0];
        const c1 = product.colors[1];
        const img0 = product.imageByColor?.[c0];
        const img1 = product.imageByColor?.[c1];

        card.addEventListener("mouseenter", () => {
          img.src = img1 || img.src;
        });
        card.addEventListener("mouseleave", () => {
          const activeColor = addBtn?.getAttribute("data-color") || c0;
          img.src = product.imageByColor?.[activeColor] || img0 || img.src;
        });
      }
    });
  }

  // Hero color switch
  if (heroSwatches && heroShoeImg) {
    $$('input[name="hero-color"]', heroSwatches).forEach((input) => {
      input.addEventListener("change", () => {
        const selected = heroSwatches.querySelector('input[name="hero-color"]:checked')?.value;
        const imgMap = {
          black: "assets/shoe-black.png",
          red: "assets/shoe-red.png",
          blue: "assets/shoe-blue.png",
          white: "assets/shoe-white.png",
        };
        heroShoeImg.src = imgMap[selected] || imgMap.black;
      });
    });
  }

  // Buy now hero
  const buyNowHero = $("#buyNowHero");
  if (buyNowHero) {
    buyNowHero.addEventListener("click", () => {
      const selected = heroSwatches?.querySelector('input[name="hero-color"]:checked')?.value || "black";
      addToCart(PRODUCTS[0].id, selected);
      setCartOpen(true);
    });
  }

  // Learn more
  const learnMoreBtn = $("#learnMoreBtn");
  if (learnMoreBtn) learnMoreBtn.addEventListener("click", () => showToast("Performance technology unlocked ✓"));

  // Reviews slider
  function starLine(r) {
    const full = Math.round(Number(r));
    let out = "";
    for (let i = 0; i < 5; i++) {
      out += i < full ? "<i class='fa-solid fa-star'></i>" : "<i class='fa-regular fa-star'></i>";
    }
    return out;
  }

  function renderReviews() {
    if (!reviewTrack || !reviewDots) return;

    const total = REVIEWS.length;
    const idx = ((currentReviewIndex % total) + total) % total;
    const r = REVIEWS[idx];

    reviewTrack.innerHTML = `
      <div class='review-card'>
        <div class='review-top'>
          <img src='${escapeAttr(r.avatar)}' alt='${escapeAttr(r.name)}' onerror="this.style.display='none'"/>
          <div class='review-name'>${escapeHtml(r.name)}</div>
          <div class='review-stars' aria-label='Rating'>${starLine(r.rating)}</div>
        </div>
        <p>${escapeHtml(r.text)}</p>
      </div>
    `;

    reviewTrack.style.gridTemplateColumns = "repeat(1, 1fr)";

    reviewDots.innerHTML = "";
    for (let i = 0; i < total; i++) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "dot-btn" + (i === idx ? " is-active" : "");
      btn.setAttribute("aria-label", `Go to review ${i + 1}`);
      btn.addEventListener("click", () => {
        currentReviewIndex = i;
        renderReviews();
      });
      reviewDots.appendChild(btn);
    }
  }

  if (prevReviewBtn)
    prevReviewBtn.addEventListener("click", () => {
      currentReviewIndex--;
      renderReviews();
    });

  if (nextReviewBtn)
    nextReviewBtn.addEventListener("click", () => {
      currentReviewIndex++;
      renderReviews();
    });

  let reviewTimer = null;
  function startReviewTimer() {
    if (reviewTimer) return;
    reviewTimer = window.setInterval(() => {
      currentReviewIndex++;
      renderReviews();
    }, 5500);
  }

  function stopReviewTimer() {
    if (!reviewTimer) return;
    window.clearInterval(reviewTimer);
    reviewTimer = null;
  }

  if (reviewTrack) {
    reviewTrack.addEventListener("mouseenter", stopReviewTimer);
    reviewTrack.addEventListener("mouseleave", startReviewTimer);
  }

  // Countdown
  function startCountdown() {
    const target = Date.now() + 36 * 60 * 60 * 1000;

    function tick() {
      const diff = Math.max(0, target - Date.now());
      const days = Math.floor(diff / (24 * 60 * 60 * 1000));
      const hours = Math.floor((diff % (24 * 60 * 60 * 1000)) / (60 * 60 * 1000));
      const mins = Math.floor((diff % (60 * 60 * 1000)) / (60 * 1000));
      const secs = Math.floor((diff % (60 * 1000)) / 1000);

      if (cdDays) cdDays.textContent = String(days).padStart(2, "0");
      if (cdHours) cdHours.textContent = String(hours).padStart(2, "0");
      if (cdMins) cdMins.textContent = String(mins).padStart(2, "0");
      if (cdSecs) cdSecs.textContent = String(secs).padStart(2, "0");

      if (diff <= 0) return;
      setTimeout(tick, 250);
    }

    tick();
  }

  // Offer button
  const shopOffer = $("#shopOffer");
  if (shopOffer) shopOffer.addEventListener("click", () => (window.location.hash = "#featured"));

  // Escape close
  document.addEventListener("keydown", (e) => {
    if (e.key !== "Escape") return;
    closeSearch();
    if (cartDrawer && !cartDrawer.hidden && cartDrawer.dataset.open === "true") setCartOpen(false);
  });

  // Init
  syncCounts();
  renderCart();
  renderProducts();
  renderReviews();
  startCountdown();
  startReviewTimer();
})();

