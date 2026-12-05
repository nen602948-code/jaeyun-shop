
"use strict";

/* =========================================
   JAEYUN SHOP SETTINGS
========================================= */

const CONFIG = {
  chatUrl: "https://open.kakao.com/o/s6kZv0Ni",
  cartKey: "jaeyunShopCartV5"
};

let currentCategory = "전체";
let cart = [];
let selectedProduct = null;
let detailQuantity = 1;
let selectedOptions = new Set();

/* =========================================
   PRODUCT DATABASE
========================================= */

const products = [
  {
    id: 1,
    name: "리부트 대리 서비스",
    category: "리부트",
    icon: "⚡",
    image: "https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&w=900&q=85",
    price: null,
    description: "리부트 관련 대리 서비스입니다. 자세한 작업 내용과 진행 일정은 문의해 주세요.",
    options: [
      {
        id: "fast",
        name: "빠른 마감",
        description: "우선 작업 진행 옵션",
        price: 500
      },
      {
        id: "priority",
        name: "우선 예약",
        description: "예약 순서 우선 배정",
        price: 1000
      }
    ]
  },
  {
    id: 2,
    name: "경험치 대리 작업",
    category: "경험치",
    icon: "✦",
    image: "https://images.unsplash.com/photo-1511512578047-dfb367046420?auto=format&fit=crop&w=900&q=85",
    price: null,
    description: "경험치 작업 서비스입니다. 원하는 목표와 작업 조건을 문의해 주세요.",
    options: [
      {
        id: "fast",
        name: "빠른 마감",
        description: "우선 작업 진행 옵션",
        price: 500
      },
      {
        id: "priority",
        name: "우선 예약",
        description: "예약 순서 우선 배정",
        price: 1000
      }
    ]
  },
  {
    id: 3,
    name: "100만 미네랄 대리",
    category: "미네랄",
    icon: "💎",
    image: "100만.png",
    price: 8500,
    description: "미네랄 거래 서비스입니다. 희망 수량과 진행 방법을 문의해 주세요.",
    options: [
      {
        id: "fast",
        name: "빠른 마감",
        description: "우선 작업 진행 옵션",
        price: 500
      },
      {
        id: "priority",
        name: "우선 예약",
        description: "예약 순서 우선 배정",
        price: 1000
      }
    ]
  },
  {
    id: 4,
    name: "클랜 미네랄 100만",
    category: "클랜 미네랄",
    icon: "◆",
    image: "500만클미.png",
    price: 3000,
    description: "클랜 미네랄 작업 서비스입니다. 작업 조건은 상담을 통해 안내합니다.",
    options: [
      {
        id: "fast",
        name: "빠른 마감",
        description: "우선 작업 진행 옵션",
        price: 0
      },
      {
        id: "priority",
        name: "우선 예약",
        description: "예약 순서 우선 배정",
        price: 0
      }
    ]
  },
  {
  id: 20,
  name: "마법고 추가컨텐츠 흑룡사무엘",
  category: "마법고",
  icon: "✨",
  image: "흑흑룡사무엘.png",
  price: 3000,
  description: "흑룡 사무엘 추가컨텐츠",
  options: [
    {
      id: "fast",
      name: "빠른마감",
      description: "빠른마감",
      price: 200
    },
    {
      id: "priority",
      name: "우선 예약",
      description: "예약 순서 우선 배정",
      price: 1000
    }
  ]
},
  {
  id: 5,
  name: "마법고 챕터1 ~ 3",
  category: "마법고",
  icon: "✨",
  image: "초레전드마법고.jpg",
  price: 11000,
  description: "마법고 메인챕터 대리 입니다",
  options: [
    {
      id: "fast",
      name: "빠른 마감",
      description: "우선 작업 진행 옵션",
      price: 500
    },
    {
      id: "priority",
      name: "우선 예약",
      description: "예약 순서 우선 배정",
      price: 1000
    }
  ]
},
  {
  id: 6,
  name: "마법고 교장시험",
  category: "마법고",
  icon: "✨",
  image: "교장시험.png",
  price: 15000,
  description: "마법고 교장시험 대리 입니다 원트 클리어 보장합니다.",
  options: [
    {
      id: "fast",
      name: "빠른 마감",
      description: "우선 작업 진행 옵션",
      price: 500
    },
    {
      id: "priority",
      name: "우선 예약",
      description: "예약 순서 우선 배정",
      price: 1000
    }
  ]
},
  {
  id: 7,
  name: "마법고 심화 9개 학파 (원하는학파선택)",
  category: "마법고",
  icon: "✨",
  image: "마법고 학파.png",
  price: 1,
  description: "마법고 9개중 원하는 학파를 골라서 맡겨주세요",
  options: [
    {
      id: "fire",
      name: "화염심회",
      description: "화염심화 대리 작업입니다",
      price: 300
    },
    {
      id: "fast",
      name: "바람심화",
      description: "바람심화 대리 작업입니다",
      price: 300
    },
    {
      id: "sky",
      name: "자연심화",
      description: "자연심화 대리 작업입니다",
      price: 500
    },
    {
      id: "f",
      name: "번개심화",
      description: "번개심화 대리 작업입니다",
      price: 500
    },
    {
      id: "h",
      name: "얼음심화",
      description: "얼음심화 대리 작업입니다",
      price: 800
    },
    {
      id: "i",
      name: "빛 심화",
      description: "빛 심화 대리 작업입니다",
      price: 1005
    },
    {
      id: "d",
      name: "대지심화",
      description: "대지심화 대리 작업입니다",
      price: 1006
    },
    {
      id: "w",
      name: "물 심화",
      description: "물 심화 대리 작업입니다",
      price: 1007
    },
    {
      id: "dark",
      name: "어둠 심화",
      description: "어둠심화 대리 작업입니다",
      price: 2000
    },
    
  ]
},
{
  id: 11,
  name: "마법고 화염 시험",
  category: "마법고",
  icon: "✨",
  image: "화염시험.png",
  price: 2000,
  description: "마법고 화염시험",
  options: [
    {
      id: "fast",
      name: "재료까지 모아주세요",
      description: "재료 10개 획득",
      price: 800
    },
    {
      id: "priority",
      name: "우선 예약",
      description: "예약 순서 우선 배정",
      price: 1000
    }
  ]
},
{
  id: 12,
  name: "마법고 바람 시험",
  category: "마법고",
  icon: "✨",
  image: "바람시험.png",
  price: 2000,
  description: "마법고 바람시험",
  options: [
    {
      id: "fast",
      name: "재료까지 모아주세요",
      description: "재료 10개 획득",
      price: 800
    },
    {
      id: "priority",
      name: "우선 예약",
      description: "예약 순서 우선 배정",
      price: 1000
    }
  ]
},
{
  id: 13,
  name: "마법고 자연 시험",
  category: "마법고",
  icon: "✨",
  image: "자연시험.png",
  price: 2300,
  description: "마법고 바람시험",
  options: [
    {
      id: "fast",
      name: "재료까지 모아주세요",
      description: "재료 10개 획득",
      price: 800
    },
    {
      id: "priority",
      name: "우선 예약",
      description: "예약 순서 우선 배정",
      price: 1000
    }
  ]
},
{
  id: 14,
  name: "마법고 번개 시험",
  category: "마법고",
  icon: "✨",
  image: "번개시험.png",
  price: 2300,
  description: "마법고 번개시험",
  options: [
    {
      id: "fast",
      name: "재료까지 모아주세요",
      description: "재료 10개 획득",
      price: 800
    },
    {
      id: "priority",
      name: "우선 예약",
      description: "예약 순서 우선 배정",
      price: 1000
    }
  ]
},
{
  id: 15,
  name: "마법고 얼음 시험",
  category: "마법고",
  icon: "✨",
  image: "얼음시험.png",
  price: 2500,
  description: "마법고 얼음시험",
  options: [
    {
      id: "fast",
      name: "재료까지 모아주세요",
      description: "재료 10개 획득",
      price: 800
    },
    {
      id: "priority",
      name: "우선 예약",
      description: "예약 순서 우선 배정",
      price: 1000
    }
  ]
},
{
  id: 16,
  name: "마법고 빛 시험",
  category: "마법고",
  icon: "✨",
  image: "빛 시험.png",
  price: 2500,
  description: "마법고 빛 시험",
  options: [
    {
      id: "fast",
      name: "재료까지 모아주세요",
      description: "재료 10개 획득",
      price: 800
    },
    {
      id: "priority",
      name: "우선 예약",
      description: "예약 순서 우선 배정",
      price: 1000
    }
  ]
},
{
  id: 17,
  name: "마법고 대지 시험",
  category: "마법고",
  icon: "✨",
  image: "대지시험.png",
  price: 2800,
  description: "마법고 대지 시험",
  options: [
    {
      id: "fast",
      name: "재료까지 모아주세요",
      description: "재료 10개 획득",
      price: 800
    },
    {
      id: "priority",
      name: "우선 예약",
      description: "예약 순서 우선 배정",
      price: 1000
    }
  ]
},
{
  id: 18,
  name: "마법고 물 시험",
  category: "마법고",
  icon: "✨",
  image: "물 시험.png",
  price: 2500,
  description: "마법고 물 시험",
  options: [
    {
      id: "fast",
      name: "재료까지 모아주세요",
      description: "재료 10개 획득",
      price: 800
    },
    {
      id: "priority",
      name: "우선 예약",
      description: "예약 순서 우선 배정",
      price: 1000
    }
  ]
},
{
  id: 19,
  name: "마법고 어둠 시험",
  category: "마법고",
  icon: "✨",
  image: "어둠시험.png",
  price: 2500,
  description: "마법고 어둠 시험",
  options: [
    {
      id: "fast",
      name: "재료까지 모아주세요",
      description: "재료 10개 획득",
      price: 800
    },
    {
      id: "priority",
      name: "우선 예약",
      description: "예약 순서 우선 배정",
      price: 1000
    }
  ]
},
  {
    id: 22,
    name: "500만 미네랄 대리",
    category: "미네랄",
    icon: "💎",
    image: "500만.png",
    price: 40000,
    description: "미네랄 거래 서비스입니다. 희망 수량과 진행 방법을 문의해 주세요.",
    options: [
      {
        id: "fast",
        name: "빠른 마감",
        description: "우선 작업 진행 옵션",
        price: 500
      },
      {
        id: "priority",
        name: "우선 예약",
        description: "예약 순서 우선 배정",
        price: 1000
      }
    ]
  },
    {
    id: 21,
    name: "1000만 미네랄 대리",
    category: "미네랄",
    icon: "💎",
    image: "1000만.png",
    price: 82500,
    description: "미네랄 거래 서비스입니다. 희망 수량과 진행 방법을 문의해 주세요.",
    options: [
      {
        id: "fast",
        name: "빠른 마감",
        description: "우선 작업 진행 옵션",
        price: 500
      },
      {
        id: "priority",
        name: "우선 예약",
        description: "예약 순서 우선 배정",
        price: 1000
      }
    ]
  },
  
];



/* =========================================
   COMMON FUNCTIONS
========================================= */

const $ = selector => document.querySelector(selector);

const formatPrice = price =>
  Number(price).toLocaleString("ko-KR") + "원";

function showToast(message) {
  const toast = $("#toast");
  toast.textContent = message;
  toast.classList.add("show");

  clearTimeout(showToast.timer);

  showToast.timer = setTimeout(() => {
    toast.classList.remove("show");
  }, 2200);
}

function getProduct(id) {
  return products.find(product => product.id === Number(id));
}

function getOption(product, optionId) {
  return (product.options || []).find(option => option.id === optionId);
}

function syncBodyScroll() {
  const cartOpen = $("#cartOverlay").classList.contains("show");
  const detailOpen = $("#detailOverlay").classList.contains("show");
  const termsOpen = $("#termsOverlay").classList.contains("show");
  const noticeOpen = $("#shutdownNoticeOverlay").classList.contains("show");

  document.body.style.overflow =
    cartOpen || detailOpen || termsOpen || noticeOpen
      ? "hidden"
      : "";
}

/* =========================================
   PAGE NAVIGATION
========================================= */

function setActiveNav(target) {
  document.querySelectorAll(".floating-item[data-target]")
    .forEach(item => {
      item.classList.toggle(
        "active",
        item.dataset.target === target
      );
    });
}

function goTo(target) {
  const homePage = $("#homePage");
  const servicePage = $("#servicePage");
  const guidePage = $("#guidePage");

  homePage.hidden = true;
  servicePage.hidden = true;
  guidePage.hidden = true;

  if (target === "products" || target === "services") {
    servicePage.hidden = false;
    setActiveNav("products");
  } else if (target === "guide") {
    guidePage.hidden = false;
    setActiveNav("guide");
  } else {
    homePage.hidden = false;
    setActiveNav("home");
  }

  window.scrollTo({
    top: 0,
    behavior: "instant"
  });
}

/* =========================================
   CART STORAGE
========================================= */

function loadCart() {
  try {
    const saved = JSON.parse(localStorage.getItem(CONFIG.cartKey));

    if (!Array.isArray(saved)) return [];

    return saved
      .filter(item =>
        Number.isInteger(item.id) &&
        Number.isInteger(item.quantity) &&
        item.quantity > 0 &&
        getProduct(item.id)
      )
      .map(item => {
        const product = getProduct(item.id);

        const options = Array.isArray(item.options)
          ? [...new Set(item.options)].filter(id =>
              getOption(product, id)
            )
          : [];

        return {
          id: item.id,
          quantity: Math.min(item.quantity, 999),
          options
        };
      });
  } catch (error) {
    console.error("Cart loading error:", error);
    return [];
  }
}

function saveCart() {
  try {
    localStorage.setItem(
      CONFIG.cartKey,
      JSON.stringify(cart)
    );
  } catch (error) {
    console.error("Cart saving error:", error);
    showToast("장바구니 저장에 실패했습니다.");
  }
}

/* =========================================
   PRODUCT RENDER
========================================= */

function renderProducts() {
  const list = $("#productList");
  const keyword = $("#productSearch").value.trim().toLowerCase();

  const filtered = products.filter(product => {
    const categoryMatch =
      currentCategory === "전체" ||
      product.category === currentCategory;

    const keywordMatch =
      product.name.toLowerCase().includes(keyword) ||
      product.category.toLowerCase().includes(keyword) ||
      product.description.toLowerCase().includes(keyword);

    return categoryMatch && keywordMatch;
  });

  if (filtered.length === 0) {
    list.innerHTML = `
      <div class="empty-state">
        검색 결과가 없습니다.
      </div>
    `;
    return;
  }

  list.innerHTML = filtered.map(product => `
    <article class="product">
      <div class="product-image-wrap">
        <img
          class="product-image"
          src="${product.image}"
          alt="${product.name}"
          loading="lazy"
          data-product-image="${product.id}"
        >
      </div>

      <div class="product-content">
        <div class="product-category">${product.category}</div>

        <div class="product-name">${product.name}</div>

        <div class="product-price">
          ${product.price === null
            ? "가격 문의"
            : formatPrice(product.price)}
        </div>

        <button
          class="product-button"
          data-detail="${product.id}"
        >
          상품 상세 보기 →
        </button>
      </div>
    </article>
  `).join("");

  list.querySelectorAll("[data-product-image]").forEach(image => {
    image.addEventListener("error", () => {
      const wrap = image.parentElement;
      const product = getProduct(image.dataset.productImage);

      wrap.innerHTML = `
        <div class="product-image-fallback">
          ${product ? product.icon : "✦"}
        </div>
      `;
    }, { once: true });
  });
}

function selectCategory(category) {
  currentCategory = category;

  document.querySelectorAll(".tab").forEach(tab => {
    tab.classList.toggle(
      "active",
      tab.dataset.category === category
    );
  });

  document.querySelectorAll(".category-card").forEach(card => {
    card.classList.toggle(
      "selected",
      card.dataset.category === category
    );
  });

  $("#productSearch").value = "";
  $(".search-box").classList.remove("has-value");

  renderProducts();
  goTo("products");
}

/* =========================================
   CART PRICE CALCULATION
========================================= */

function getItemUnitPrice(item) {
  const product = getProduct(item.id);
  if (!product) return 0;

  const extraPrice = item.options.reduce((sum, optionId) => {
    const option = getOption(product, optionId);
    return sum + (option ? option.price : 0);
  }, 0);

  return (product.price || 0) + extraPrice;
}

function getCartTotal() {
  return cart.reduce((sum, item) => {
    return sum + getItemUnitPrice(item) * item.quantity;
  }, 0);
}

/* =========================================
   ADD TO CART
========================================= */

function addCart(id, quantity = 1, optionIds = []) {
  const product = getProduct(id);
  if (!product) return;

  const options = [...new Set(optionIds)]
    .filter(optionId => getOption(product, optionId))
    .sort();

  const existing = cart.find(item =>
    item.id === product.id &&
    JSON.stringify(item.options) === JSON.stringify(options)
  );

  if (existing) {
    existing.quantity = Math.min(
      existing.quantity + quantity,
      999
    );
  } else {
    cart.push({
      id: product.id,
      quantity: Math.min(quantity, 999),
      options
    });
  }

  saveCart();
  updateCart();
  showToast("장바구니에 담았습니다.");
}

/* =========================================
   QUANTITY CONTROL
========================================= */

function changeQuantity(id, amount, optionKey) {
  const item = cart.find(item =>
    item.id === Number(id) &&
    JSON.stringify(item.options) === optionKey
  );

  if (!item) return;

  item.quantity += amount;

  if (item.quantity <= 0) {
    cart = cart.filter(target => target !== item);
  }

  saveCart();
  updateCart();
}

/* =========================================
   CART RENDER
========================================= */

function updateCart() {
  const count = cart.reduce(
    (sum, item) => sum + item.quantity,
    0
  );

  $("#cartCount").textContent = count;
  $("#sideCartCount").textContent = count;
  $("#cartTotal").textContent = formatPrice(getCartTotal());

  const hasInquiryProduct = cart.some(item => {
    const product = getProduct(item.id);
    return product && product.price === null;
  });

  $("#cartPriceNotice").textContent = hasInquiryProduct
    ? "가격 문의 상품이 포함되어 있습니다. 최종 금액은 상담 후 확정됩니다. 추가 옵션 금액은 예상 금액에 포함됩니다."
    : "";

  const list = $("#cartList");

  if (cart.length === 0) {
    list.innerHTML = `
      <div class="cart-empty">
        장바구니가 비어 있습니다.
      </div>
    `;
    return;
  }

  list.innerHTML = cart.map(item => {
    const product = getProduct(item.id);
    if (!product) return "";

    const options = item.options
      .map(optionId => getOption(product, optionId))
      .filter(Boolean);

    const optionText = options.length
      ? options.map(option => option.name).join(", ")
      : "추가 옵션 없음";

    const unitPrice = getItemUnitPrice(item);

    const priceText = product.price === null
      ? `기본 가격 문의 / 옵션 ${formatPrice(unitPrice)}`
      : formatPrice(unitPrice);

    const optionKey = JSON.stringify(item.options);

    return `
      <div class="cart-item">
        <div class="cart-item-info">
          <strong>${product.name}</strong>
          <small>${priceText}</small>
          <div class="cart-item-options">${optionText}</div>
        </div>

        <div class="quantity">
          <button
            data-quantity="${product.id}"
            data-amount="-1"
            data-options="${encodeURIComponent(optionKey)}"
            aria-label="수량 감소"
          >−</button>

          <span>${item.quantity}</span>

          <button
            data-quantity="${product.id}"
            data-amount="1"
            data-options="${encodeURIComponent(optionKey)}"
            aria-label="수량 증가"
          >+</button>
        </div>
      </div>
    `;
  }).join("");
}

/* =========================================
   CART DRAWER
========================================= */

function openCart() {
  closeProductDetail();
  updateCart();

  $("#cartOverlay").classList.add("show");
  syncBodyScroll();
}

function closeCart() {
  $("#cartOverlay").classList.remove("show");
  syncBodyScroll();
}

function clearCart() {
  if (cart.length === 0) {
    showToast("장바구니가 비어 있습니다.");
    return;
  }

  if (!confirm("장바구니를 비우시겠습니까?")) return;

  cart = [];
  saveCart();
  updateCart();

  showToast("장바구니를 비웠습니다.");
}

/* =========================================
   ORDER MESSAGE
========================================= */

function makeOrderMessage() {
  const lines = cart.map(item => {
    const product = getProduct(item.id);

    const options = item.options
      .map(id => getOption(product, id))
      .filter(Boolean);

    const optionText = options.length
      ? options.map(option =>
          `${option.name}(+${formatPrice(option.price)})`
        ).join(", ")
      : "없음";

    const unitPrice = getItemUnitPrice(item);

    const priceText = product.price === null
      ? `기본 가격 문의 / 옵션 ${formatPrice(unitPrice)}`
      : formatPrice(unitPrice);

    return [
      `상품명: ${product.name}`,
      `수량: ${item.quantity}개`,
      `추가 옵션: ${optionText}`,
      `예상 단가: ${priceText}`
    ].join("\n");
  });

  const inquiry = cart.some(item => {
    const product = getProduct(item.id);
    return product && product.price === null;
  });

  return [
    "[ JAEYUN SHOP 주문 문의 ]",
    "",
    ...lines,
    "",
    `예상 금액: ${formatPrice(getCartTotal())}`,
    inquiry ? "※ 가격 문의 상품은 상담 후 최종 금액이 확정됩니다." : "",
    "",
    "[ 추가 요청 사항 ]",
    ""
  ].filter(Boolean).join("\n");
}

/* =========================================
   COPY ORDER
========================================= */

async function copyOrder() {
  if (cart.length === 0) {
    showToast("장바구니가 비어 있습니다.");
    return;
  }

  const message = makeOrderMessage();

  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(message);
    } else {
      const textarea = document.createElement("textarea");

      textarea.value = message;
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";

      document.body.appendChild(textarea);
      textarea.select();

      const success = document.execCommand("copy");
      textarea.remove();

      if (!success) throw new Error("Copy failed");
    }

    showToast("주문 양식이 복사되었습니다!");
  } catch (error) {
    console.error("Copy error:", error);
    showToast("복사에 실패했습니다. 다시 시도해 주세요.");
  }
}

/* =========================================
   CONTACT
========================================= */

/* =========================================
   TERMS CONFIRMATION
========================================= */

function contact() {
  $("#termsOverlay").classList.add("show");
  syncBodyScroll();
}

function closeTerms() {
  $("#termsOverlay").classList.remove("show");
  syncBodyScroll();
}

// 네 - 카카오톡 이동
$("#termsYes").addEventListener("click", () => {
  closeTerms();

  window.open(
    CONFIG.chatUrl,
    "_blank",
    "noopener,noreferrer"
  );
});

// 아니요 - 이동 차단
$("#termsNo").addEventListener("click", () => {
  closeTerms();
  showToast("이용약관 확인 후 문의해 주세요.");
});

// 배경 클릭 시 닫기
$("#termsOverlay").addEventListener("click", event => {
  if (event.target === $("#termsOverlay")) {
    closeTerms();
  }
});

/* =========================================
   PRODUCT DETAIL
========================================= */

function openProductDetail(id) {
  const product = getProduct(id);
  if (!product) return;

  selectedProduct = product;
  detailQuantity = 1;
  selectedOptions = new Set();

  $("#detailImage").src = product.image;
  $("#detailImage").alt = product.name;

  $("#detailCategory").textContent = product.category;
  $("#detailTitle").textContent = product.name;
  $("#detailDescription").textContent = product.description;

  $("#detailPrice").textContent =
    product.price === null
      ? "가격 문의"
      : formatPrice(product.price);

  renderDetailOptions();
  updateDetailTotal();

  $("#detailOverlay").classList.add("show");
  syncBodyScroll();
}

function closeProductDetail() {
  $("#detailOverlay").classList.remove("show");
  syncBodyScroll();
}

/* =========================================
   DETAIL OPTIONS
========================================= */

function renderDetailOptions() {
  const container = $("#detailOptions");
  const options = selectedProduct.options || [];

  if (!options.length) {
    container.innerHTML = `
      <div class="option-empty">
        선택 가능한 추가 옵션이 없습니다.
      </div>
    `;
    return;
  }

  container.innerHTML = `
    <div class="option-list">
      ${options.map(option => `
        <label class="option-item" data-option-item="${option.id}">
          <div class="option-info">
            <strong>${option.name}</strong>
            <small>${option.description || ""}</small>
          </div>

          <span class="option-price">
            +${formatPrice(option.price)}
          </span>

          <input type="checkbox" data-option="${option.id}">
        </label>
      `).join("")}
    </div>
  `;

  container.querySelectorAll("[data-option]").forEach(input => {
    input.addEventListener("change", () => {
      const id = input.dataset.option;

      if (input.checked) {
        selectedOptions.add(id);
      } else {
        selectedOptions.delete(id);
      }

      input.closest(".option-item")
        .classList.toggle("selected", input.checked);

      updateDetailTotal();
    });
  });
}

/* =========================================
   DETAIL PRICE
========================================= */

function getSelectedExtraPrice() {
  if (!selectedProduct) return 0;

  return (selectedProduct.options || [])
    .filter(option => selectedOptions.has(option.id))
    .reduce((sum, option) => sum + option.price, 0);
}

function updateDetailTotal() {
  if (!selectedProduct) return;

  const extraPrice = getSelectedExtraPrice();
  const basePrice = selectedProduct.price;

  const total = (
    (basePrice || 0) + extraPrice
  ) * detailQuantity;

  $("#detailQuantity").textContent = detailQuantity;

  $("#detailTotal").textContent =
    basePrice === null
      ? `옵션 ${formatPrice(total)} + 기본 가격 문의`
      : formatPrice(total);

  $("#detailPriceNotice").textContent =
    basePrice === null
      ? "기본 상품 가격은 상담 후 확정됩니다. 추가 옵션 비용은 별도 합산됩니다."
      : "선택한 추가 옵션의 가격이 자동으로 합산됩니다.";
}

/* =========================================
   FLOATING NAVIGATION
========================================= */

$("#floatingToggle").addEventListener("click", () => {
  const nav = $("#floatingNav");
  const arrow = $("#floatingArrow");
  const toggle = $("#floatingToggle");

  const collapsed = nav.classList.toggle("collapsed");

  arrow.textContent = collapsed ? "‹" : "›";
  toggle.setAttribute("aria-expanded", String(!collapsed));
  toggle.setAttribute(
    "aria-label",
    collapsed ? "메뉴 펼치기" : "메뉴 접기"
  );
});

document.querySelectorAll(".floating-item[data-target]")
  .forEach(item => {
    item.addEventListener("click", () => {
      goTo(item.dataset.target);
    });
  });

/* =========================================
   EVENT LISTENERS
========================================= */

// 상품 상세 열기
$("#productList").addEventListener("click", event => {
  const button = event.target.closest("[data-detail]");
  if (!button) return;

  openProductDetail(Number(button.dataset.detail));
});

// 장바구니 수량 변경
$("#cartList").addEventListener("click", event => {
  const button = event.target.closest("[data-quantity]");
  if (!button) return;

  const options = JSON.parse(
    decodeURIComponent(button.dataset.options)
  );

  changeQuantity(
    Number(button.dataset.quantity),
    Number(button.dataset.amount),
    JSON.stringify(options)
  );
});

// 카테고리 카드
document.querySelectorAll(".category-card").forEach(card => {
  card.addEventListener("click", () => {
    selectCategory(card.dataset.category);
  });
});

// 카테고리 탭
$("#productTabs").addEventListener("click", event => {
  const tab = event.target.closest(".tab");
  if (!tab) return;

  currentCategory = tab.dataset.category;

  document.querySelectorAll(".tab").forEach(item => {
    item.classList.toggle(
      "active",
      item.dataset.category === currentCategory
    );
  });

  document.querySelectorAll(".category-card").forEach(card => {
    card.classList.toggle(
      "selected",
      card.dataset.category === currentCategory
    );
  });

  renderProducts();
});

// 상품 검색
$("#productSearch").addEventListener("input", () => {
  const hasValue = $("#productSearch").value.length > 0;

  $(".search-box").classList.toggle("has-value", hasValue);
  renderProducts();
});

// 검색어 초기화
$("#clearSearch").addEventListener("click", () => {
  $("#productSearch").value = "";
  $(".search-box").classList.remove("has-value");
  renderProducts();
});

// 장바구니
$("#cartOpen").addEventListener("click", openCart);
$("#navCart").addEventListener("click", openCart);
$("#cartClose").addEventListener("click", closeCart);
$("#clearCart").addEventListener("click", clearCart);
$("#copyOrder").addEventListener("click", copyOrder);

// 장바구니 외부 클릭
$("#cartOverlay").addEventListener("click", event => {
  if (event.target === $("#cartOverlay")) {
    closeCart();
  }
});

// 상품 상세 닫기
$("#detailClose").addEventListener("click", closeProductDetail);

$("#detailOverlay").addEventListener("click", event => {
  if (event.target === $("#detailOverlay")) {
    closeProductDetail();
  }
});

// 상품 상세 수량
$("#detailMinus").addEventListener("click", () => {
  if (detailQuantity > 1) {
    detailQuantity--;
    updateDetailTotal();
  }
});

$("#detailPlus").addEventListener("click", () => {
  if (detailQuantity < 999) {
    detailQuantity++;
    updateDetailTotal();
  }
});

// 상세 화면에서 장바구니 담기
$("#detailAddCart").addEventListener("click", () => {
  if (!selectedProduct) return;

  addCart(
    selectedProduct.id,
    detailQuantity,
    [...selectedOptions]
  );

  closeProductDetail();
});

// 문의
$("#navContact").addEventListener("click", contact);
$("#promoContact").addEventListener("click", contact);
$("#cartContact").addEventListener("click", contact);

// 메인 버튼
$("#heroButton").addEventListener("click", () => {
  goTo("products");
});

// 서비스 화면에서 홈으로
$("#serviceBack").addEventListener("click", () => {
  goTo("home");
});

// 이용안내 화면에서 홈으로
$("#guideBack").addEventListener("click", () => {
  goTo("home");
});

// 로고 클릭
$("#homeLogo").addEventListener("click", event => {
  event.preventDefault();
  goTo("home");
});

// ESC 키로 모든 모달 닫기
document.addEventListener("keydown", event => {
  if (event.key === "Escape") {
    closeCart();
    closeProductDetail();
    closeTerms();
  }
});

/* =========================================
   LIVE ACTIVITY SLIDER
========================================= */

// 0 = 작업중 / 1 = 자리비움 / 2 = 오프라인
// 실제 운영 상태에 맞춰 숫자를 변경하면 됨.
const ACTIVITY_STATUS = 0;

let activityIndex = ACTIVITY_STATUS;

const activitySlider = $("#activitySlider");
const activityTrack = $("#activityTrack");
const activitySlides = document.querySelectorAll(".activity-slide");
const activityDots = document.querySelectorAll(".activity-dot");

const activityStatusData = [
  { emoji: "🟢", label: "작업중" },
  { emoji: "🟠", label: "자리비움" },
  { emoji: "⚫", label: "오프라인" }
];

function showActivitySlide(index) {
  const total = activitySlides.length;
  if (!total) return;

  activityIndex = (index + total) % total;

  activityTrack.style.transform =
    `translateX(-${activityIndex * 100}%)`;

  activityDots.forEach((dot, i) => {
    dot.classList.toggle("active", i === activityIndex);
  });
}

function updateActivityStatus() {
  const status = activityStatusData[ACTIVITY_STATUS] ||
    activityStatusData[0];

  $("#activityMainStatus").textContent = status.emoji;
}

// 이전 / 다음
$("#activityPrev").addEventListener("click", () => {
  showActivitySlide(activityIndex - 1);
});

$("#activityNext").addEventListener("click", () => {
  showActivitySlide(activityIndex + 1);
});

// 페이지 표시 점
activityDots.forEach(dot => {
  dot.addEventListener("click", () => {
    showActivitySlide(Number(dot.dataset.slide));
  });
});

// 모바일 좌우 스와이프
let activityTouchStart = 0;
let activityTouchEnd = 0;

activitySlider.addEventListener("touchstart", event => {
  activityTouchStart = event.changedTouches[0].clientX;
}, { passive: true });

activitySlider.addEventListener("touchend", event => {
  activityTouchEnd = event.changedTouches[0].clientX;

  const distance = activityTouchEnd - activityTouchStart;

  if (Math.abs(distance) < 45) return;

  if (distance < 0) {
    showActivitySlide(activityIndex + 1);
  } else {
    showActivitySlide(activityIndex - 1);
  }
}, { passive: true });
/* =========================================
   SHUTDOWN NOTICE
========================================= */

const shutdownNoticeOverlay = $("#shutdownNoticeOverlay");

// 공지 열기
$("#shutdownNoticeOpen").addEventListener("click", () => {
  shutdownNoticeOverlay.classList.add("show");
  syncBodyScroll();
});

// 공지 닫기
function closeShutdownNotice() {
  shutdownNoticeOverlay.classList.remove("show");
  syncBodyScroll();
}

$("#shutdownNoticeClose").addEventListener(
  "click",
  closeShutdownNotice
);

$("#shutdownNoticeConfirm").addEventListener(
  "click",
  closeShutdownNotice
);

// 팝업 바깥 클릭
shutdownNoticeOverlay.addEventListener("click", event => {
  if (event.target === shutdownNoticeOverlay) {
    closeShutdownNotice();
  }
});

// ESC 키
document.addEventListener("keydown", event => {
  if (event.key === "Escape") {
    closeShutdownNotice();
  }
});
/* =========================================
   INITIALIZATION
========================================= */

cart = loadCart();

renderProducts();
updateCart();
updateActivityStatus();
showActivitySlide(ACTIVITY_STATUS);

console.log("JAEYUN SHOP initialized successfully.");