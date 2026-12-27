// Ani-Styles — Main JavaScript (Vanilla JS, no frameworks, bright theme only)

const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const inrFormatter = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 0,
});

function formatRupees(amount) {
  return inrFormatter.format(amount);
}

/**
 * Briefly flips an Add to cart button label to "Added" without overlapping timers.
 */
function flashAddedLabel(button, defaultText = "Add to cart") {
  button.textContent = "Added";
  if (button.dataset.timerId) {
    window.clearTimeout(Number(button.dataset.timerId));
  }
  const timerId = window.setTimeout(() => {
    button.textContent = defaultText;
    delete button.dataset.timerId;
  }, 900);
  button.dataset.timerId = String(timerId);
}

// ================= MOBILE MENU =================

const mobileMenuToggle = document.getElementById("mobile-menu-toggle");
const mobileMenu = document.getElementById("mobile-menu");
const iconMenu = document.getElementById("icon-menu");
const iconClose = document.getElementById("icon-close");

function setMobileMenuOpen(isOpen) {
  if (!mobileMenu || !mobileMenuToggle) return;
  mobileMenu.classList.toggle("hidden", !isOpen);
  mobileMenuToggle.setAttribute("aria-expanded", String(isOpen));
  mobileMenuToggle.setAttribute(
    "aria-label",
    isOpen ? "Close navigation menu" : "Open navigation menu"
  );
  if (iconMenu && iconClose) {
    iconMenu.classList.toggle("hidden", isOpen);
    iconClose.classList.toggle("hidden", !isOpen);
  }
}

if (mobileMenuToggle) {
  mobileMenuToggle.addEventListener("click", () => {
    const isExpanded = mobileMenuToggle.getAttribute("aria-expanded") === "true";
    setMobileMenuOpen(!isExpanded);
  });
}

if (mobileMenu) {
  mobileMenu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => setMobileMenuOpen(false));
  });
}

// ================= HERO CATALOGUE CAROUSEL =================

const carouselEl = document.getElementById("poster-carousel");
const posterStage = document.getElementById("poster-stage");
const featuredList = document.getElementById("featured-list");
const posterSlideTemplate = document.getElementById("poster-slide-template");

let currentSlide = 0;
let carouselTimer = null;
let pointerStartX = null;
const slideNodes = [];
const rowNodes = [];

function getSlidePosition(index, active, total) {
  if (index === active) return "0";
  if (index === (active + 1) % total) return "1";
  if (index === (active - 1 + total) % total) return "-1";
  return "hidden";
}

function updateCarousel() {
  const total = slideNodes.length;
  if (total === 0) return;

  slideNodes.forEach((node, index) => {
    node.setAttribute("data-pos", getSlidePosition(index, currentSlide, total));
    node.setAttribute("aria-hidden", String(index !== currentSlide));
  });

  rowNodes.forEach((row, index) => {
    const isActive = index === currentSlide;
    row.setAttribute("aria-pressed", String(isActive));
  });
}

function goToSlide(index) {
  const total = slideNodes.length;
  if (total === 0) return;
  currentSlide = ((index % total) + total) % total;
  updateCarousel();
}

function stopCarouselAutoplay() {
  if (carouselTimer !== null) {
    window.clearInterval(carouselTimer);
    carouselTimer = null;
  }
}

function startCarouselAutoplay() {
  if (prefersReducedMotion || slideNodes.length <= 1) return;
  stopCarouselAutoplay();
  carouselTimer = window.setInterval(() => {
    goToSlide(currentSlide + 1);
  }, 5000);
}

function initCarousel() {
  if (!posterStage || !posterSlideTemplate || !Array.isArray(FEATURED_POSTERS)) return;

  FEATURED_POSTERS.forEach((item, index) => {
    const fragment = posterSlideTemplate.content.cloneNode(true);
    const slide = fragment.querySelector(".poster-slide");
    const bg = fragment.querySelector(".slide-bg");
    const img = fragment.querySelector(".slide-img");
    const fallback = fragment.querySelector(".slide-fallback");
    const fallbackName = fragment.querySelector(".slide-fallback-name");
    const categoryEl = fragment.querySelector(".slide-category");
    const nameEl = fragment.querySelector(".slide-name");
    const priceEl = fragment.querySelector(".slide-price");

    bg.classList.add(item.fallbackClass);
    img.src = item.image;
    img.alt = item.alt || `${item.name} — ${item.category}`;
    img.addEventListener("error", () => {
      img.classList.add("hidden");
      fallback.classList.remove("hidden");
    });

    fallbackName.textContent = item.name;
    categoryEl.textContent = item.category;
    nameEl.textContent = item.name;
    priceEl.textContent = formatRupees(item.price);

    slideNodes.push(slide);
    posterStage.appendChild(fragment);

    // Build clickable + hoverable featured list row (name, type, price)
    if (featuredList) {
      const row = document.createElement("button");
      row.type = "button";
      row.className =
        "catalogue-row flex min-h-14 w-full cursor-pointer items-center justify-between gap-4 px-4 py-3 text-left text-ink hover:bg-ink/5";

      const leftGroup = document.createElement("span");
      leftGroup.className = "flex flex-col";

      const nameSpan = document.createElement("span");
      nameSpan.className = "font-display text-[16px] leading-snug";
      nameSpan.textContent = item.name;

      const catSpan = document.createElement("span");
      catSpan.className = "row-category text-[14px] text-ink/70";
      catSpan.textContent = item.category;

      leftGroup.appendChild(nameSpan);
      leftGroup.appendChild(catSpan);

      const priceSpan = document.createElement("span");
      priceSpan.className = "row-price font-display shrink-0 text-[16px]";
      priceSpan.textContent = formatRupees(item.price);

      row.appendChild(leftGroup);
      row.appendChild(priceSpan);

      row.addEventListener("click", () => {
        goToSlide(index);
        startCarouselAutoplay();
      });
      row.addEventListener("mouseenter", () => {
        goToSlide(index);
      });

      rowNodes.push(row);
      featuredList.appendChild(row);
    }
  });

  updateCarousel();
  startCarouselAutoplay();

  if (carouselEl) {
    carouselEl.addEventListener("mouseenter", stopCarouselAutoplay);
    carouselEl.addEventListener("mouseleave", startCarouselAutoplay);
    carouselEl.addEventListener("focusin", stopCarouselAutoplay);
    carouselEl.addEventListener("focusout", startCarouselAutoplay);

    carouselEl.addEventListener("keydown", (event) => {
      if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
        event.preventDefault();
        goToSlide(currentSlide - 1);
      } else if (event.key === "ArrowRight" || event.key === "ArrowDown") {
        event.preventDefault();
        goToSlide(currentSlide + 1);
      }
    });
  }

  // Touch / pointer swipe support on poster stack
  posterStage.addEventListener("pointerdown", (event) => {
    pointerStartX = event.clientX;
  });
  posterStage.addEventListener("pointerup", (event) => {
    if (pointerStartX === null) return;
    const diff = event.clientX - pointerStartX;
    pointerStartX = null;
    if (Math.abs(diff) > 40) {
      goToSlide(diff < 0 ? currentSlide + 1 : currentSlide - 1);
      startCarouselAutoplay();
    }
  });
  posterStage.addEventListener("pointercancel", () => {
    pointerStartX = null;
  });
}

initCarousel();

// ================= EDITORIAL S-CURVE SHOWCASE =================

const showcaseList = document.getElementById("showcase-list");
const showcaseItemTemplate = document.getElementById("showcase-item-template");

function createCategoryIcon(category) {
  const svgNS = "http://www.w3.org/2000/svg";
  const svg = document.createElementNS(svgNS, "svg");
  svg.setAttribute("viewBox", "0 0 24 24");
  svg.setAttribute("width", "18");
  svg.setAttribute("height", "18");
  svg.setAttribute("fill", "none");
  svg.setAttribute("stroke", "currentColor");
  svg.setAttribute("stroke-width", "1.75");
  svg.setAttribute("stroke-linecap", "round");
  svg.setAttribute("stroke-linejoin", "round");
  svg.setAttribute("aria-hidden", "true");

  const path = document.createElementNS(svgNS, "path");
  if (category === "Wall Posters") {
    path.setAttribute("d", "M5 3h14v18H5z M8 8h8 M8 12h5");
  } else if (category === "Poster Packs") {
    path.setAttribute("d", "M7 3h12v14H7z M4 7h12v14H4z");
  } else if (category === "Polaroids") {
    path.setAttribute("d", "M4 3h16v18H4z M7 6h10v9H7z");
  } else if (category === "Stickers") {
    path.setAttribute("d", "M12 3a9 9 0 1 0 9 9h-6a3 3 0 0 1-3-3V3z M12 3l9 9");
  } else {
    path.setAttribute("d", "M6 3h12a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z M8 8h8");
  }
  svg.appendChild(path);
  return svg;
}

function getShowcaseFrameClass(category) {
  switch (category) {
    case "Wall Posters":
      return "sc-frame-poster";
    case "Poster Packs":
      return "sc-frame-pack";
    case "Polaroids":
      return "sc-frame-polaroid";
    case "Stickers":
      return "sc-frame-sticker";
    case "Cards":
      return "sc-frame-card";
    default:
      return "sc-frame-poster";
  }
}

function renderShowcase() {
  if (!showcaseList || !showcaseItemTemplate || !Array.isArray(PRODUCTS)) return;

  const featuredItems = PRODUCTS.filter((p) => p.featured).sort(
    (a, b) => a.featured.order - b.featured.order
  );

  showcaseList.replaceChildren();

  featuredItems.forEach((product) => {
    const slotOrder = product.featured.order;
    const isLarge = product.featured.size === "large";
    const firstOption = product.options[0];

    const fragment = showcaseItemTemplate.content.cloneNode(true);
    const li = fragment.querySelector(".showcase-item");
    const artWrap = fragment.querySelector(".showcase-art-wrap");
    const mediaBg = fragment.querySelector(".showcase-media-bg");
    const img = fragment.querySelector(".showcase-img");
    const fallback = fragment.querySelector(".showcase-fallback");
    const iconSlot = fragment.querySelector(".showcase-icon");
    const nameEl = fragment.querySelector(".showcase-name");
    const descEl = fragment.querySelector(".showcase-desc");
    const priceEl = fragment.querySelector(".showcase-price");
    const addBtn = fragment.querySelector(".showcase-add");

    li.classList.add(
      `scurve-row-${slotOrder}`,
      isLarge ? "showcase-item-large" : "showcase-item-small"
    );
    artWrap.classList.add(
      `scurve-tilt-${slotOrder}`,
      getShowcaseFrameClass(product.category)
    );
    mediaBg.classList.add(product.fallbackClass);

    img.src = product.showcaseImage || product.image;
    img.alt = product.showcaseAlt || product.alt || `${product.name} — ${product.category}`;
    img.addEventListener("error", () => {
      img.classList.add("hidden");
      fallback.classList.remove("hidden");
    });

    fallback.textContent = product.name;
    iconSlot.appendChild(createCategoryIcon(product.category));
    nameEl.textContent = product.name;
    descEl.textContent = product.description || "";
    priceEl.textContent = formatRupees(firstOption.price);

    addBtn.setAttribute(
      "aria-label",
      `Add to cart: ${product.name} (${firstOption.label})`
    );
    addBtn.addEventListener("click", () => {
      addToCart(product, firstOption, addBtn);
      flashAddedLabel(addBtn, "Add to cart");
    });

    showcaseList.appendChild(fragment);
  });
}

renderShowcase();

// ================= PRODUCT GRID, FILTER & SEARCH =================

const productGrid = document.getElementById("product-grid");
const productCardTemplate = document.getElementById("product-card-template");
const productCount = document.getElementById("product-count");
const filterBar = document.getElementById("filter-bar");
const noResultsEl = document.getElementById("no-results");
const resetFiltersBtn = document.getElementById("reset-filters-btn");
const shopSearchInput = document.getElementById("shop-search");
const navSearchInput = document.getElementById("nav-search");
const navSearchForm = document.getElementById("nav-search-form");

const CATEGORIES = [
  "All",
  "Wall Posters",
  "Poster Packs",
  "Polaroids",
  "Stickers",
  "Cards",
];

let activeCategory = "All";
let searchQuery = "";
const filterButtons = [];

function getShapeClass(category) {
  switch (category) {
    case "Wall Posters":
      return "shape-poster";
    case "Poster Packs":
      return "shape-pack";
    case "Polaroids":
      return "shape-polaroid";
    case "Stickers":
      return "shape-sticker";
    case "Cards":
      return "shape-card";
    default:
      return "shape-poster";
  }
}

function normalizeQuery(text) {
  return text.trim().toLowerCase().replace(/\s+/g, " ");
}

function getFilteredProducts() {
  const query = normalizeQuery(searchQuery);
  return PRODUCTS.filter((product) => {
    const matchesCategory =
      activeCategory === "All" || product.category === activeCategory;
    const haystack = [
      product.name,
      product.character || "",
      product.series || "",
      product.category || "",
    ]
      .join(" ")
      .toLowerCase();
    const matchesSearch = query === "" || haystack.includes(query);
    return matchesCategory && matchesSearch;
  });
}

function renderFilterButtons() {
  if (!filterBar) return;
  CATEGORIES.forEach((category) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.textContent = category;
    btn.className = "filter-btn cursor-pointer text-[15px] font-bold";
    btn.setAttribute("aria-pressed", String(category === activeCategory));
    btn.addEventListener("click", () => {
      activeCategory = category;
      updateFilterStates();
      renderProducts();
    });
    filterButtons.push({ category, btn });
    filterBar.appendChild(btn);
  });
}

function updateFilterStates() {
  filterButtons.forEach(({ category, btn }) => {
    btn.setAttribute("aria-pressed", String(category === activeCategory));
  });
}

function syncSearchInputs(value) {
  searchQuery = value;
  if (shopSearchInput && shopSearchInput.value !== value) {
    shopSearchInput.value = value;
  }
  if (navSearchInput && navSearchInput.value !== value) {
    navSearchInput.value = value;
  }
  renderProducts();
}

function renderProducts() {
  if (!productGrid || !productCardTemplate) return;

  const items = getFilteredProducts();
  productGrid.replaceChildren();

  if (productCount) {
    productCount.textContent =
      items.length === 1 ? "1 item" : `${items.length} items`;
  }

  const isEmpty = items.length === 0;
  if (noResultsEl) {
    noResultsEl.classList.toggle("hidden", !isEmpty);
  }
  productGrid.classList.toggle("hidden", isEmpty);

  items.forEach((product) => {
    const fragment = productCardTemplate.content.cloneNode(true);
    const card = fragment.querySelector(".product-card");
    const mediaBg = fragment.querySelector(".media-bg");
    const imgEl = fragment.querySelector(".product-image");
    const fallbackEl = fragment.querySelector(".product-fallback");
    const polaroidCaption = fragment.querySelector(".polaroid-caption");
    const nameEl = fragment.querySelector(".product-name");
    const chipsContainer = fragment.querySelector(".option-chips");
    const priceEl = fragment.querySelector(".product-price");
    const addBtn = fragment.querySelector(".add-to-cart-btn");
    const detailTrigger = fragment.querySelector(".product-detail-trigger");
    const detailsTextBtn = fragment.querySelector(".details-text-btn");

    // Physical shape matches the product category
    card.classList.add(getShapeClass(product.category));
    mediaBg.classList.add(product.fallbackClass);

    nameEl.textContent = product.name;
    fallbackEl.textContent = product.name;
    polaroidCaption.textContent = product.name;

    imgEl.src = product.image;
    imgEl.alt = product.alt || `${product.name} — ${product.category}`;
    imgEl.addEventListener("error", () => {
      imgEl.classList.add("hidden");
      fallbackEl.classList.remove("hidden");
    });

    if (detailTrigger) {
      detailTrigger.setAttribute("aria-label", `View details for ${product.name}`);
      detailTrigger.addEventListener("click", () => {
        openProductModal(product, detailTrigger);
      });
    }
    if (detailsTextBtn) {
      detailsTextBtn.setAttribute("aria-label", `Details for ${product.name}`);
      detailsTextBtn.addEventListener("click", () => {
        openProductModal(product, detailsTextBtn);
      });
    }

    // Option chips (clicking a chip updates selected option and price)
    let selectedIndex = 0;
    const chipBtns = [];
    chipsContainer.setAttribute("aria-label", `Choose option for ${product.name}`);

    product.options.forEach((option, index) => {
      const chip = document.createElement("button");
      chip.type = "button";
      chip.textContent = option.label;
      chip.className = "option-chip cursor-pointer text-[13px] font-bold";
      chip.setAttribute("aria-pressed", String(index === 0));
      chip.addEventListener("click", () => {
        selectedIndex = index;
        chipBtns.forEach((b, i) => b.setAttribute("aria-pressed", String(i === index)));
        priceEl.textContent = formatRupees(option.price);
      });
      chipBtns.push(chip);
      chipsContainer.appendChild(chip);
    });

    priceEl.textContent = formatRupees(product.options[0].price);

    addBtn.setAttribute("aria-label", `Add to cart: ${product.name}`);
    addBtn.addEventListener("click", () => {
      const selected = product.options[selectedIndex];
      if (!selected) return;
      addToCart(product, selected, addBtn);
      flashAddedLabel(addBtn, "Add to cart");
    });

    productGrid.appendChild(fragment);
  });
}

if (shopSearchInput) {
  shopSearchInput.addEventListener("input", (event) => {
    syncSearchInputs(event.target.value);
  });
}
if (navSearchInput) {
  navSearchInput.addEventListener("input", (event) => {
    syncSearchInputs(event.target.value);
  });
}
if (navSearchForm) {
  navSearchForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const browseSection = document.getElementById("browse");
    if (browseSection) {
      browseSection.scrollIntoView({ behavior: prefersReducedMotion ? "auto" : "smooth" });
    }
  });
}
if (resetFiltersBtn) {
  resetFiltersBtn.addEventListener("click", () => {
    activeCategory = "All";
    updateFilterStates();
    syncSearchInputs("");
  });
}

renderFilterButtons();
if (typeof PRODUCTS !== "undefined" && Array.isArray(PRODUCTS)) {
  renderProducts();
}

// ================= SLIDE-OUT CART =================

const cartToggle = document.getElementById("cart-toggle");
const cartCountEl = document.getElementById("cart-count");
const cartOverlay = document.getElementById("cart-overlay");
const cartDrawer = document.getElementById("cart-drawer");
const cartClose = document.getElementById("cart-close");
const cartItemsList = document.getElementById("cart-items");
const cartEmpty = document.getElementById("cart-empty");
const cartTotalEl = document.getElementById("cart-total");
const cartDrawerSubtitle = document.getElementById("cart-drawer-subtitle");
const cartItemTemplate = document.getElementById("cart-item-template");
const cartAnnouncer = document.getElementById("cart-announcer");

const CART_STORAGE_KEY = "ani-styles-cart";
const cart = [];
let isCartOpen = false;

function saveCart() {
  try {
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
  } catch {
    // Ignore storage quota or private-mode errors safely
  }
}

function loadCart() {
  try {
    const raw = localStorage.getItem(CART_STORAGE_KEY);
    if (!raw) return;
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return;

    parsed.forEach((entry) => {
      if (!entry || typeof entry !== "object") return;
      const qty = Number(entry.quantity);
      const price = Number(entry.price);
      const valid =
        typeof entry.key === "string" &&
        typeof entry.id === "string" &&
        typeof entry.name === "string" &&
        typeof entry.optionLabel === "string" &&
        Number.isFinite(price) &&
        price >= 0 &&
        Number.isInteger(qty) &&
        qty > 0;
      if (!valid) return;
      cart.push({
        key: entry.key,
        id: entry.id,
        name: entry.name,
        optionLabel: entry.optionLabel,
        price,
        quantity: qty,
      });
    });
  } catch {
    // Missing or broken JSON: start safely with an empty cart
    cart.length = 0;
  }
}

function announceCart(message) {
  if (!cartAnnouncer) return;
  cartAnnouncer.textContent = "";
  window.setTimeout(() => {
    cartAnnouncer.textContent = message;
  }, 20);
}

function getCartQuantityTotal() {
  return cart.reduce((sum, item) => sum + item.quantity, 0);
}

function getCartPriceTotal() {
  return cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
}

function bumpCartBadge() {
  if (!cartCountEl || prefersReducedMotion) return;
  cartCountEl.classList.remove("cart-bump");
  void cartCountEl.offsetWidth;
  cartCountEl.classList.add("cart-bump");
}

function animateFlyToCart(sourceBtn) {
  if (prefersReducedMotion || !sourceBtn || !cartToggle) return;
  if (typeof Element.prototype.animate !== "function") return;

  const start = sourceBtn.getBoundingClientRect();
  const end = cartToggle.getBoundingClientRect();

  const flyer = document.createElement("span");
  flyer.setAttribute("aria-hidden", "true");
  flyer.className = "pointer-events-none fixed top-0 left-0 z-50 h-4 w-4 rounded-full bg-vermilion";
  document.body.appendChild(flyer);

  const startX = start.left + start.width / 2 - 8;
  const startY = start.top + start.height / 2 - 8;
  const endX = end.left + end.width / 2 - 8;
  const endY = end.top + end.height / 2 - 8;
  const midX = (startX + endX) / 2;
  const midY = Math.min(startY, endY) - 60;

  const animation = flyer.animate(
    [
      { transform: `translate(${startX}px, ${startY}px) scale(1)`, opacity: 1 },
      { transform: `translate(${midX}px, ${midY}px) scale(1.2)`, opacity: 0.95 },
      { transform: `translate(${endX}px, ${endY}px) scale(0.4)`, opacity: 0.2 },
    ],
    { duration: 500, easing: "cubic-bezier(0.22, 1, 0.36, 1)" }
  );

  animation.addEventListener("finish", () => {
    flyer.remove();
    bumpCartBadge();
  });
  animation.addEventListener("cancel", () => {
    flyer.remove();
  });
}

function updateCartUI() {
  const totalQty = getCartQuantityTotal();
  const totalPrice = getCartPriceTotal();

  if (cartCountEl) cartCountEl.textContent = String(totalQty);
  if (cartToggle) {
    cartToggle.setAttribute(
      "aria-label",
      `Open cart, ${totalQty} ${totalQty === 1 ? "item" : "items"}`
    );
  }
  if (cartDrawerSubtitle) {
    cartDrawerSubtitle.textContent = `${totalQty} ${totalQty === 1 ? "item" : "items"}`;
  }
  if (cartTotalEl) cartTotalEl.textContent = formatRupees(totalPrice);

  const isEmpty = cart.length === 0;
  if (cartEmpty) cartEmpty.classList.toggle("hidden", !isEmpty);
  if (!cartItemsList || !cartItemTemplate) return;

  cartItemsList.replaceChildren();

  cart.forEach((item) => {
    const fragment = cartItemTemplate.content.cloneNode(true);
    fragment.querySelector(".cart-item-name").textContent = item.name;
    fragment.querySelector(".cart-item-option").textContent = item.optionLabel;
    fragment.querySelector(".cart-item-unit").textContent = `${formatRupees(item.price)} each`;
    fragment.querySelector(".cart-item-subtotal").textContent = formatRupees(
      item.price * item.quantity
    );
    fragment.querySelector(".cart-item-qty").textContent = String(item.quantity);

    const minusBtn = fragment.querySelector(".cart-qty-minus");
    const plusBtn = fragment.querySelector(".cart-qty-plus");
    const removeBtn = fragment.querySelector(".cart-item-remove");

    minusBtn.setAttribute(
      "aria-label",
      `Decrease quantity of ${item.name} (${item.optionLabel})`
    );
    plusBtn.setAttribute(
      "aria-label",
      `Increase quantity of ${item.name} (${item.optionLabel})`
    );
    removeBtn.setAttribute(
      "aria-label",
      `Remove ${item.name} (${item.optionLabel}) from cart`
    );

    minusBtn.addEventListener("click", () => changeCartItemQuantity(item.key, -1));
    plusBtn.addEventListener("click", () => changeCartItemQuantity(item.key, 1));
    removeBtn.addEventListener("click", () => removeCartItem(item.key));

    cartItemsList.appendChild(fragment);
  });
}

function addToCart(product, option, sourceBtn) {
  const key = `${product.id}::${option.label}`;
  const existing = cart.find((entry) => entry.key === key);

  if (existing) {
    existing.quantity += 1;
  } else {
    cart.push({
      key,
      id: product.id,
      name: product.name,
      optionLabel: option.label,
      price: option.price,
      quantity: 1,
    });
  }

  saveCart();
  updateCartUI();
  animateFlyToCart(sourceBtn);
  if (prefersReducedMotion) bumpCartBadge();
  announceCart(
    `Added ${product.name}, ${option.label} to cart. ${getCartQuantityTotal()} items total.`
  );
}

function changeCartItemQuantity(key, delta) {
  const index = cart.findIndex((entry) => entry.key === key);
  if (index === -1) return;

  const item = cart[index];
  item.quantity += delta;

  if (item.quantity <= 0) {
    cart.splice(index, 1);
    saveCart();
    updateCartUI();
    announceCart(`Removed ${item.name} (${item.optionLabel}) from cart.`);
    if (cartClose && isCartOpen) cartClose.focus();
    return;
  }

  saveCart();
  updateCartUI();
  announceCart(`${item.name} (${item.optionLabel}) quantity is now ${item.quantity}.`);
}

function removeCartItem(key) {
  const index = cart.findIndex((entry) => entry.key === key);
  if (index === -1) return;

  const [removed] = cart.splice(index, 1);
  saveCart();
  updateCartUI();
  announceCart(`Removed ${removed.name} (${removed.optionLabel}) from cart.`);
  if (cartClose && isCartOpen) cartClose.focus();
}

function getFocusableInDrawer() {
  if (!cartDrawer) return [];
  return Array.from(
    cartDrawer.querySelectorAll(
      'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])'
    )
  ).filter((el) => !el.classList.contains("hidden"));
}

function handleCartFocusTrap(event) {
  if (!isCartOpen || event.key !== "Tab") return;
  const focusable = getFocusableInDrawer();
  if (focusable.length === 0) {
    event.preventDefault();
    cartDrawer.focus();
    return;
  }
  const first = focusable[0];
  const last = focusable[focusable.length - 1];
  if (event.shiftKey) {
    if (document.activeElement === first || document.activeElement === cartDrawer) {
      event.preventDefault();
      last.focus();
    }
  } else if (document.activeElement === last) {
    event.preventDefault();
    first.focus();
  }
}

function openCartDrawer() {
  if (!cartDrawer || !cartOverlay || isCartOpen) return;
  setMobileMenuOpen(false);
  isCartOpen = true;

  cartOverlay.classList.remove("hidden");
  window.requestAnimationFrame(() => {
    cartOverlay.classList.remove("opacity-0");
    cartDrawer.classList.add("is-open");
  });

  cartDrawer.removeAttribute("inert");
  cartDrawer.setAttribute("aria-hidden", "false");
  document.body.classList.add("overflow-hidden");
  document.addEventListener("keydown", handleCartFocusTrap);
  if (cartClose) cartClose.focus();
}

function closeCartDrawer() {
  if (!cartDrawer || !cartOverlay || !isCartOpen) return;
  isCartOpen = false;
  cartOverlay.classList.add("opacity-0");
  cartDrawer.classList.remove("is-open");
  cartDrawer.setAttribute("aria-hidden", "true");
  cartDrawer.setAttribute("inert", "");
  document.body.classList.remove("overflow-hidden");
  document.removeEventListener("keydown", handleCartFocusTrap);

  window.setTimeout(() => {
    if (!isCartOpen) cartOverlay.classList.add("hidden");
  }, 240);

  if (cartToggle) cartToggle.focus();
}

const cartKeepShopping = document.getElementById("cart-keep-shopping");
if (cartToggle) cartToggle.addEventListener("click", openCartDrawer);
if (cartClose) cartClose.addEventListener("click", closeCartDrawer);
if (cartOverlay) cartOverlay.addEventListener("click", closeCartDrawer);
if (cartKeepShopping) cartKeepShopping.addEventListener("click", closeCartDrawer);

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    setMobileMenuOpen(false);
    if (isCartOpen) closeCartDrawer();
    if (isDetailOpen) closeProductModal();
  }
});

// ================= PRODUCT DETAILS MODAL =================

const detailOverlay = document.getElementById("detail-overlay");
const detailModal = document.getElementById("detail-modal");
const detailClose = document.getElementById("detail-close");
const detailMediaBg = document.getElementById("detail-media-bg");
const detailImage = document.getElementById("detail-image");
const detailFallback = document.getElementById("detail-fallback");
const detailCategory = document.getElementById("detail-category");
const detailTitle = document.getElementById("detail-title");
const detailPrice = document.getElementById("detail-price");
const detailDescription = document.getElementById("detail-description");
const detailCharacter = document.getElementById("detail-character");
const detailSeries = document.getElementById("detail-series");
const detailMaterial = document.getElementById("detail-material");
const detailOptions = document.getElementById("detail-options");
const detailAddBtn = document.getElementById("detail-add-btn");

let isDetailOpen = false;
let lastDetailTrigger = null;
let detailProduct = null;
let detailSelectedIndex = 0;

function openProductModal(product, triggerEl) {
  if (!detailOverlay || !detailModal || !product) return;

  detailProduct = product;
  detailSelectedIndex = 0;
  lastDetailTrigger = triggerEl || document.activeElement;

  detailMediaBg.className =
    "relative flex aspect-[2/3] w-full items-center justify-center overflow-hidden border-2 border-ink " +
    (product.fallbackClass || "fallback-ink");
  detailImage.classList.remove("hidden");
  detailFallback.classList.add("hidden");
  detailImage.src = product.image;
  detailImage.alt = product.alt || `${product.name} — ${product.category}`;
  detailFallback.textContent = product.name;

  detailCategory.textContent = product.category;
  detailTitle.textContent = product.name;
  detailDescription.textContent = product.description || "";
  detailCharacter.textContent = product.character || "";
  detailSeries.textContent = product.series || "";
  detailMaterial.textContent = product.material || "";
  detailPrice.textContent = formatRupees(product.options[0].price);

  detailOptions.replaceChildren();
  const chips = [];
  product.options.forEach((opt, idx) => {
    const chip = document.createElement("button");
    chip.type = "button";
    chip.textContent = `${opt.label} — ${formatRupees(opt.price)}`;
    chip.className = "option-chip cursor-pointer text-[13px] font-bold";
    chip.setAttribute("aria-pressed", String(idx === 0));
    chip.addEventListener("click", () => {
      detailSelectedIndex = idx;
      chips.forEach((b, i) => b.setAttribute("aria-pressed", String(i === idx)));
      detailPrice.textContent = formatRupees(opt.price);
    });
    chips.push(chip);
    detailOptions.appendChild(chip);
  });

  isDetailOpen = true;
  detailOverlay.removeAttribute("inert");
  detailOverlay.setAttribute("aria-hidden", "false");
  detailOverlay.classList.remove("hidden");
  detailOverlay.classList.add("flex");
  window.requestAnimationFrame(() => {
    detailOverlay.classList.remove("opacity-0");
  });
  document.body.classList.add("overflow-hidden");
  if (detailClose) detailClose.focus();
}

function closeProductModal() {
  if (!detailOverlay || !isDetailOpen) return;
  isDetailOpen = false;
  detailOverlay.classList.add("opacity-0");
  detailOverlay.setAttribute("aria-hidden", "true");
  detailOverlay.setAttribute("inert", "");
  document.body.classList.remove("overflow-hidden");

  window.setTimeout(() => {
    if (!isDetailOpen) {
      detailOverlay.classList.remove("flex");
      detailOverlay.classList.add("hidden");
    }
  }, 180);

  if (lastDetailTrigger && typeof lastDetailTrigger.focus === "function") {
    lastDetailTrigger.focus();
  }
}

if (detailImage) {
  detailImage.addEventListener("error", () => {
    detailImage.classList.add("hidden");
    detailFallback.classList.remove("hidden");
  });
}
if (detailClose) detailClose.addEventListener("click", closeProductModal);
if (detailOverlay) {
  detailOverlay.addEventListener("click", (event) => {
    if (event.target === detailOverlay) closeProductModal();
  });
}
if (detailAddBtn) {
  detailAddBtn.addEventListener("click", () => {
    if (!detailProduct) return;
    const selected = detailProduct.options[detailSelectedIndex];
    if (!selected) return;
    addToCart(detailProduct, selected, detailAddBtn);
    flashAddedLabel(detailAddBtn, "Add to cart");
  });
}

loadCart();
updateCartUI();

// ================= NEWSLETTER VALIDATION =================

const newsletterForm = document.getElementById("newsletter-form");
const newsletterEmail = document.getElementById("newsletter-email");
const newsletterMessage = document.getElementById("newsletter-message");

// Basic email pattern: something@domain.tld (no spaces)
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

if (newsletterForm && newsletterEmail && newsletterMessage) {
  newsletterForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const cleaned = newsletterEmail.value.trim();

    if (cleaned === "") {
      newsletterMessage.textContent = "Please enter your email address.";
      newsletterEmail.focus();
      return;
    }

    if (!EMAIL_PATTERN.test(cleaned)) {
      newsletterMessage.textContent =
        "Please enter a valid email address like you@example.com.";
      newsletterEmail.focus();
      return;
    }

    // Demo only: nothing is sent because there is no backend.
    newsletterMessage.textContent =
      "Thanks for subscribing. (Demo only — no email was sent.)";
    newsletterEmail.value = "";
  });
}

// ================= FOOTER YEAR =================

const footerYear = document.getElementById("footer-year");
if (footerYear) {
  footerYear.textContent = String(new Date().getFullYear());
}
