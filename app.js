(function () {
  "use strict";

  const MENU_ITEMS = [
    {
      id: "1",
      name: "Biryani bowl",
      desc: "Fragrant basmati rice with spiced chicken and raita.",
      price: 12.99,
      category: "food",
      image:
        "https://images.unsplash.com/photo-1589302168068-964664d93dc0?w=600&h=450&fit=crop",
    },
    {
      id: "2",
      name: "Grilled paneer wrap",
      desc: "Whole-wheat wrap with mint chutney and salad.",
      price: 9.49,
      category: "food",
      image:
        "https://images.unsplash.com/photo-1529006557810-274b9b2fc783?w=600&h=450&fit=crop",
    },
    {
      id: "3",
      name: "Masala dosa",
      desc: "Crispy crepe with potato filling and sambar.",
      price: 8.99,
      category: "breakfast",
      image:
        "https://images.unsplash.com/photo-1630383249896-424e482df921?w=600&h=450&fit=crop",
    },
    {
      id: "4",
      name: "Avocado toast",
      desc: "Sourdough, smashed avocado, and chili flakes.",
      price: 7.5,
      category: "breakfast",
      image:
        "https://images.unsplash.com/photo-1541519227354-08fa5d50c44d?w=600&h=450&fit=crop",
    },
    {
      id: "5",
      name: "Chocolate lava cake",
      desc: "Warm center with vanilla bean ice cream.",
      price: 6.99,
      category: "dessert",
      image:
        "https://images.unsplash.com/photo-1606313564200-e75d5e30476d?w=600&h=450&fit=crop",
    },
    {
      id: "6",
      name: "Mango kulfi",
      desc: "Traditional frozen dessert with pistachios.",
      price: 4.99,
      category: "dessert",
      image:
        "https://images.unsplash.com/photo-1563805042-7684a07331e9?w=600&h=450&fit=crop",
    },
    {
      id: "7",
      name: "Fresh orange juice",
      desc: "Cold-pressed, no added sugar.",
      price: 3.99,
      category: "juice",
      image:
        "https://images.unsplash.com/photo-1600271886742-f048cd449b04?w=600&h=450&fit=crop",
    },
    {
      id: "8",
      name: "Watermelon cooler",
      desc: "Mint and lime sparkler.",
      price: 4.49,
      category: "juice",
      image:
        "https://images.unsplash.com/photo-1523677013144-2d46b7e71fd5?w=600&h=450&fit=crop",
    },
  ];

  const menuGrid = document.getElementById("menuGrid");
  const template = document.getElementById("menuCardTemplate");
  const categoryTrack = document.getElementById("categoryTrack");
  const cartToggle = document.getElementById("cartToggle");
  const cartPanel = document.getElementById("cartPanel");
  const cartBackdrop = document.getElementById("cartBackdrop");
  const cartClose = document.getElementById("cartClose");
  const cartList = document.getElementById("cartList");
  const cartBadge = document.getElementById("cartBadge");
  const cartTotalDisplay = document.getElementById("cartTotalDisplay");
  const orderForm = document.getElementById("orderForm");
  const orderSubmit = document.getElementById("orderSubmit");
  const orderCartHint = document.getElementById("orderCartHint");
  const pageTransition = document.getElementById("pageTransition");

  let cart = {};
  let activeCategory = "all";
  let isFirstMenuRender = true;

  function formatMoney(n) {
    return "$" + n.toFixed(2);
  }

  function setCartOpen(open) {
    cartPanel.classList.toggle("is-open", open);
    cartToggle.setAttribute("aria-expanded", open ? "true" : "false");
    cartPanel.setAttribute("aria-hidden", open ? "false" : "true");
    document.body.style.overflow = open ? "hidden" : "";
  }

  function pulseBadge() {
    cartBadge.classList.add("is-pulse");
    window.clearTimeout(pulseBadge._t);
    pulseBadge._t = window.setTimeout(function () {
      cartBadge.classList.remove("is-pulse");
    }, 380);
  }

  function animateTotal() {
    const inner = cartTotalDisplay.querySelector(".cart-total__inner");
    if (!inner) return;
    inner.classList.add("is-updating");
    window.clearTimeout(animateTotal._t);
    animateTotal._t = window.setTimeout(function () {
      inner.classList.remove("is-updating");
    }, 380);
  }

  function getCartCount() {
    return Object.values(cart).reduce(function (sum, item) {
      return sum + item.qty;
    }, 0);
  }

  function getCartTotal() {
    return Object.values(cart).reduce(function (sum, item) {
      return sum + item.price * item.qty;
    }, 0);
  }

  function updateBadgeNumber() {
    const count = getCartCount();
    cartBadge.textContent = String(count);
    cartBadge.setAttribute("data-count", String(count));
  }

  function updateCartUI(options) {
    options = options || {};
    cartList.innerHTML = "";

    const ids = Object.keys(cart);
    if (ids.length === 0) {
      const empty = document.createElement("li");
      empty.className = "cart-list__empty";
      empty.textContent = "Your cart is empty. Add something tasty!";
      cartList.appendChild(empty);
    } else {
      ids.forEach(function (id) {
        const line = cart[id];
        const li = document.createElement("li");
        li.className = "cart-item";
        li.dataset.id = id;
        if (options.highlightId === id) {
          li.classList.add("is-highlight");
        }
        li.innerHTML =
          '<div><p class="cart-item__name"></p><div class="cart-item__meta">' +
          '<span class="cart-item__qty">' +
          '<button type="button" data-action="dec" aria-label="Decrease">−</button>' +
          "<span></span>" +
          '<button type="button" data-action="inc" aria-label="Increase">+</button>' +
          '</span><span class="cart-item__price"></span></div></div>';
        li.querySelector(".cart-item__name").textContent = line.name;
        li.querySelector(".cart-item__qty span").textContent = String(line.qty);
        li.querySelector(".cart-item__price").textContent = formatMoney(line.price * line.qty);
        cartList.appendChild(li);
      });
    }

    const inner = cartTotalDisplay.querySelector(".cart-total__inner");
    if (inner) inner.textContent = formatMoney(getCartTotal());
    updateBadgeNumber();
    if (options.animateTotal) animateTotal();
  }

  function addToCart(item) {
    const existing = cart[item.id];
    if (existing) {
      existing.qty += 1;
    } else {
      cart[item.id] = {
        id: item.id,
        name: item.name,
        price: item.price,
        qty: 1,
      };
    }
    pulseBadge();
    updateCartUI({ highlightId: item.id, animateTotal: true });
  }

  function renderMenu(items) {
    menuGrid.innerHTML = "";
    items.forEach(function (item, index) {
      const node = template.content.firstElementChild.cloneNode(true);
      node.style.animationDelay = 0.06 * index + "s";
      node.dataset.itemId = item.id;

      const img = node.querySelector(".menu-card__img");
      const media = node.querySelector(".menu-card__media");
      img.src = item.image;
      img.alt = item.name;

      img.addEventListener("load", function () {
        media.classList.add("is-loaded");
      });
      if (img.complete && img.naturalWidth) {
        media.classList.add("is-loaded");
      }

      node.querySelector(".menu-card__name").textContent = item.name;
      node.querySelector(".menu-card__desc").textContent = item.desc;
      node.querySelector(".menu-card__price").textContent = formatMoney(item.price);

      const addBtn = node.querySelector(".add-btn");
      addBtn.addEventListener("click", function () {
        addBtn.classList.remove("is-added");
        void addBtn.offsetWidth;
        addBtn.classList.add("is-added");
        addToCart(item);
      });

      menuGrid.appendChild(node);
    });
  }

  function filterAndShowMenu() {
    const filtered =
      activeCategory === "all"
        ? MENU_ITEMS.slice()
        : MENU_ITEMS.filter(function (m) {
            return m.category === activeCategory;
          });

    function paintMenu() {
      renderMenu(filtered);
    }

    if (isFirstMenuRender) {
      isFirstMenuRender = false;
      paintMenu();
      return;
    }

    menuGrid.classList.add("is-switching");
    window.setTimeout(function () {
      paintMenu();
      menuGrid.classList.remove("is-switching");
    }, 220);
  }

  categoryTrack.addEventListener("click", function (e) {
    const btn = e.target.closest(".category-pill");
    if (!btn) return;
    categoryTrack.querySelectorAll(".category-pill").forEach(function (b) {
      b.classList.toggle("is-active", b === btn);
    });
    activeCategory = btn.dataset.category || "all";
    filterAndShowMenu();
  });

  cartList.addEventListener("click", function (e) {
    const btn = e.target.closest("button[data-action]");
    if (!btn) return;
    const li = btn.closest(".cart-item");
    if (!li) return;
    const id = li.dataset.id;
    const line = cart[id];
    if (!line) return;
    if (btn.dataset.action === "inc") line.qty += 1;
    if (btn.dataset.action === "dec") line.qty -= 1;
    if (line.qty <= 0) delete cart[id];
    updateCartUI({ animateTotal: true });
  });

  cartToggle.addEventListener("click", function () {
    setCartOpen(!cartPanel.classList.contains("is-open"));
  });
  cartBackdrop.addEventListener("click", function () {
    setCartOpen(false);
  });
  cartClose.addEventListener("click", function () {
    setCartOpen(false);
  });

  orderForm.addEventListener("submit", function (e) {
    e.preventDefault();
    if (orderCartHint) orderCartHint.hidden = true;

    if (getCartCount() === 0) {
      if (orderCartHint) orderCartHint.hidden = false;
      return;
    }
    if (!orderForm.checkValidity()) {
      orderForm.reportValidity();
      return;
    }

    orderSubmit.classList.add("is-success");
    orderSubmit.disabled = true;

    window.setTimeout(function () {
      orderSubmit.classList.remove("is-success");
      orderSubmit.disabled = false;
      cart = {};
      updateCartUI();
      orderForm.reset();
      if (orderCartHint) orderCartHint.hidden = true;
    }, 2200);
  });

  window.addEventListener("load", function () {
    pageTransition.classList.add("is-done");
  });

  filterAndShowMenu();
  updateCartUI();
})();
