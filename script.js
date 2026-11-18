"use strict";

/* =========================================
   JAEYUN SHOP
========================================= */

const CHAT_URL = "https://open.kakao.com/o/s6kZv0Ni";
const CART_KEY = "jaeyunShopCartV2";
const NOTICE_KEY = "jaeyunShopNoticeHiddenUntil";

/* 1. 상품 데이터 */


const products = [
  {
    id: "weapon20",
    name: "기본무기 20강",
    category: "reboot",
    categoryName: "기본무기 20강",
    description: "기본무기 1강에서 20강까지 대리입니다.",
    price: 50000,
    image: "기본무기 20강.png",
    deadline: "소요시간 : 4시간 30분 "
  },
  {
    id: "ticket1000",
    name: "강화티켓 1000장",
    category: "reboot",
    categoryName: "강화티켓 1000장",
    description: "강화티켓 1000장 대리 입니다.",
    price: 20000,
    image: "강화티켓 1000장.png",
    deadline: "소요시간 : 4시간 "
  },
  {
    id: "ticket100",
    name: "강화티켓 100장",
    category: "reboot",
    categoryName: "강화티켓 100장",
    description: "강화티켓 100장 대리 입니다.",
    price: 2000,
    image: "강화티켓100장.png",
    deadline: "소요시간 : 30분 "
  },
  {
    id: "clan15",
    name: "15렙 클랜 제작",
    category: "clan",
    categoryName: "클랜 미네랄",
    description: "1레벨부터 15레벨까지 클랜 제작 서비스입니다. 자세한 내용은 문의해 주세요.",
    price: 400000,
    image: "15렙.png",
    deadline: "일정 조율 필요"
  },
  {
    id: "clan1000",
    name: "클랜 미네랄 1000만",
    category: "clan",
    categoryName: "클랜 미네랄",
    description: "클랜 미네랄 1000만입니다.",
    price: 30000,
    image: "천만대청.png",
    deadline: "재고의 따라 다름(재고X = 1시간)"
  },
  {
    id: "clan500",
    name: "클랜 미네랄 500만",
    category: "clan",
    categoryName: "클랜 미네랄",
    description: "클랜 미네랄 500만입니다.",
    price: 15000,
    image: "오백.png",
    deadline: "재고의 따라 다름(재고X = 30분)"
  },
  {
    id: "exp99",
    name: "경험치 1~99레벨",
    category: "exp",
    categoryName: "경험치",
    description: "1레벨부터 99레벨까지 육성해 드립니다.",
    price: 90000,
    image: "으하핳하.png",
    deadline: "소요시간 : 1일 이상"
  },
  {
    id: "reboot60",
    name: "리부트 1~60레벨",
    category: "reboot",
    categoryName: "리부트",
    description: "원하시는 직업의 레벨을 60까지 올려드립니다.",
    price: 13000,
    image: "리부트레벨1.png",
    deadline: "소요시간 : 1시간 5분 이상"
  },
  {
    id: "reboot80",
    name: "리부트 60~80레벨",
    category: "reboot",
    categoryName: "리부트",
    description: "원하시는 직업의 레벨을 60부터 80까지 올려드립니다.",
    price: 55000,
    image: "리부트 60레벨 80레벨.png",
    deadline: "소요시간 : 4시간 이상 "
  },
  {
    id: "exp50",
    name: "경험치 1~50레벨",
    category: "exp",
    categoryName: "경험치",
    description: "50레벨 육성 서비스입니다.",
    price: 4000,
    image: "경험치50.png",
    deadline: "소요시간 : 30분"
  },
  {
    id: "exp100",
    name: "경험치 100만",
    category: "exp",
    categoryName: "경험치",
    description: "100만 경험치 획득 서비스입니다.",
    price: 20000,
    image: "슈우웃.png",
    deadline: "소요시간 :2시간 "
  },
  {
    id: "mineral100",
    name: "미네랄 100만",
    category: "mineral",
    categoryName: "미네랄",
    description: "미네랄 100만 단위",
    price: 9000,
    image: "100만.png",
    deadline: "소요시간 : 1시간 5분 "
  },
  {
    id: "mineral500",
    name: "미네랄 500만",
    category: "mineral",
    categoryName: "미네랄",
    description: "미네랄 500만 단위",
    price: 40000,
    image: "500만.png",
    deadline: "소요시간 : 4시간30분"
  },
  {
    id: "mineral1000",
    name: "미네랄 1000만",
    category: "mineral",
    categoryName: "미네랄",
    description: "미네랄 1000만 단위",
    price: 70000,
    image: "1000만.png",
    deadline: "소요시간 : 1일 "
  },
  {
    id: "clan100",
    name: "클랜 미네랄 100만",
    category: "clan",
    categoryName: "클랜 미네랄",
    description: "클랜 미네랄 100만입니다.",
    price: 3000,
    image: "500만클미.png",
    deadline: "재고의 따라 다름 (재고X = 20분)"
  },
  {
    id: "aram1000",
    name: "와처 코인 1,000개",
    category: "aram",
    categoryName: "차원탐정 아람",
    description: "차원탐정 아람 와처 코인 1,000개입니다. 1000개당 가격입니다.",
    price: 300,
    image: "처언개.png",
    deadline: "마감 시간 입력"
  },
  {
    id: "aram10000",
    name: "와처 코인 10,000개",
    category: "aram",
    categoryName: "차원탐정 아람",
    description: "차원탐정 아람 와처 코인 10,000개입니다.",
    price: 3000,
    image: "일만개.png",
    deadline: "마감 시간 입력"
  },
  {
    id: "aram50000",
    name: "와처 코인 50,000개",
    category: "aram",
    categoryName: "차원탐정 아람",
    description: "차원탐정 아람 와처 코인 50,000개입니다.",
    price: 15000,
    image: "오망개.png",
    deadline: "마감 시간 입력"
  },
  {
    id: "aram100000",
    name: "와처 코인 100,000개",
    category: "aram",
    categoryName: "차원탐정 아람",
    description: "차원탐정 아람 와처 코인 100,000개입니다.",
    price: 30000,
    image: "십만카이.png",
    deadline: "마감 시간 입력"
  },
{
  id: "magicgo",
  name: "마법고 상품명",
  category: "magicgo",
  categoryName: "마법고",
  description: "마법고 서비스입니다.",
  price: 10000,
  image: "100만.png",
  deadline: "마감 시간 입력"
},
];


/* 2. 공통 도구 */

const $ = (selector, parent = document) =>
  parent.querySelector(selector);

const $$ = (selector, parent = document) =>
  Array.from(parent.querySelectorAll(selector));

const money = amount =>
  Number(amount).toLocaleString("ko-KR") + "원";

function safeStorageGet(key) {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
}

function safeStorageSet(key, value) {
  try {
    localStorage.setItem(key, value);
    return true;
  } catch {
    return false;
  }
}

function showToast(message) {
  const toast = $("#toast");
  if (!toast) return;

  toast.textContent = message;
  toast.classList.add("show");

  clearTimeout(showToast.timer);

  showToast.timer = setTimeout(() => {
    toast.classList.remove("show");
  }, 2300);
}

/* 3. 장바구니 */

function loadCart() {
  try {
    const saved = safeStorageGet(CART_KEY);
    if (!saved) return [];

    const parsed = JSON.parse(saved);
    if (!Array.isArray(parsed)) return [];

    return parsed
      .filter(item => products.some(product => product.id === item.id))
      .map(item => ({
        id: item.id,
        quantity: Math.max(1, Math.floor(Number(item.quantity) || 1))
      }));
  } catch {
    return [];
  }
}

let cart = loadCart();

function saveCart() {
  const saved = safeStorageSet(CART_KEY, JSON.stringify(cart));

  renderCart();
  updateCartCount();

  if (!saved) {
    showToast("브라우저 저장이 제한되어 있을 수 있어요.");
  }
}

function cartDetails() {
  return cart
    .map(item => {
      const product = products.find(p => p.id === item.id);
      if (!product) return null;

      return {
        ...product,
        quantity: item.quantity,
        subtotal: product.price * item.quantity
      };
    })
    .filter(Boolean);
}

function cartQuantity() {
  return cart.reduce((sum, item) => sum + item.quantity, 0);
}

function cartTotal() {
  return cartDetails().reduce((sum, item) => sum + item.subtotal, 0);
}



function createProductCard(product) {
  const card = document.createElement("article");
  card.className = "product-card";
  card.dataset.productId = product.id;
  card.dataset.category = product.category;

  // 상품 이미지
  const imageArea = document.createElement("div");
  imageArea.className = "product-image";

  const discountBadge = document.createElement("span");
  discountBadge.className = "product-discount-badge";

  if (product.category !== "reboot") {
    discountBadge.textContent = "✦ 할인중";
    imageArea.appendChild(discountBadge);
  }

  const fallback = document.createElement("div");
  fallback.className = "product-image-fallback";

  const icon = document.createElement("strong");
  icon.textContent = "🌌";

  const logo = document.createElement("span");
  logo.textContent = "JAEYUN SHOP";

  fallback.append(icon, logo);

  const img = document.createElement("img");
  img.src = product.image;
  img.alt = product.name + " 이미지";
  img.loading = "lazy";

  img.addEventListener("load", () => {
    imageArea.classList.add("has-image");
  });

  img.addEventListener("error", () => {
    imageArea.classList.remove("has-image");
    img.style.display = "none";
  });

  imageArea.append(fallback, img);

  // 상품 정보
  const info = document.createElement("div");
  info.className = "product-info";

  // 카테고리 박스
  const category = document.createElement("span");
  category.className = "product-category";

  // 기존 카테고리 글자는 표시하지 않음
  category.textContent = "";

  // 마감 시간은 카테고리 박스 안에만 표시
  const deadline = document.createElement("span");
  deadline.className = "product-deadline";
  deadline.textContent = product.deadline || "";


deadline.style.cssText = `
  display: inline-block !important;
  color: #ff929b !important;
  font-size: 11px !important;
  font-weight: 900 !important;
  line-height: 1.4 !important;
  white-space: nowrap !important;
  text-align: center !important;
  text-shadow:
    0 0 4px #ff5555,
    0 0 8px #ff3333,
    0 0 13px #ff2222 !important;
`;

category.style.cssText = `
  display: flex !important;
  align-items: center !important;
  justify-content: center !important;
  width: 100% !important;
  min-height: 34px !important;
  padding: 6px 10px !important;
  box-sizing: border-box !important;
  text-align: center !important;
`;


  category.appendChild(deadline);

  // 상품명
  const name = document.createElement("h3");
  name.textContent = product.name;

  // 상품 설명
  const description = document.createElement("p");
  description.className = "product-description";
  description.textContent = product.description;

  // 설명에는 마감 시간을 넣지 않음
  const descriptionRow = document.createElement("div");
  descriptionRow.className = "product-description-row";
  descriptionRow.appendChild(description);

  // 가격
  const price = document.createElement("div");
  price.className = "product-price";

  price.append(
    document.createTextNode(
      Number(product.price).toLocaleString("ko-KR")
    )
  );

  const won = document.createElement("small");
  won.textContent = "원";
  price.append(won);

  // 장바구니 버튼
  const buttons = document.createElement("div");
  buttons.className = "product-buttons";

  const addButton = document.createElement("button");
  addButton.type = "button";
  addButton.className = "add-cart-btn";
  addButton.textContent = "+ 장바구니 담기";

  addButton.addEventListener("click", () => {
    addToCart(product.id);
  });

  buttons.append(addButton);

  // 상품 카드 조립
  info.append(
    category,
    name,
    descriptionRow,
    price,
    buttons
  );

  card.append(imageArea, info);

  return card;
}


/* 5. 상품 필터 및 검색 */

let activeCategory = "reboot";
let searchKeyword = "";

function getFilteredProducts() {
  const keyword = searchKeyword.trim().toLowerCase();

  return products.filter(product => {
    const categoryMatches =
      activeCategory === "all" ||
      product.category === activeCategory;

    const text = [
      product.name,
      product.categoryName,
      product.description
    ].join(" ").toLowerCase();

    return categoryMatches && text.includes(keyword);
  });
}

function renderProductList() {
  const list = $("#productList");
  if (!list) return;

  list.replaceChildren();

  const filtered = getFilteredProducts();

  filtered.forEach(product => {
    list.append(createProductCard(product));
  });

  const empty = $("#emptyState");
  if (empty) empty.hidden = filtered.length > 0;
}

function renderHomeProducts() {
  const list = $("#homeProducts");
  if (!list) return;

  list.replaceChildren();

  products.slice(0, 4).forEach(product => {
    list.append(createProductCard(product));
  });
}

function selectCategory(category) {
  activeCategory = category || "all";

  // 카테고리 변경 시 검색어 초기화
  searchKeyword = "";

  const search = $("#priceSearchInput");
  if (search) search.value = "";

  $$(".filter-chip").forEach(button => {
    button.classList.toggle(
      "selected",
      (button.dataset.filter || "all") === activeCategory
    );
  });

  renderProductList();
}

function setupSearchAndFilters() {
  $$(".filter-chip").forEach(button => {
    button.addEventListener("click", () => {
      selectCategory(button.dataset.filter || "all");
    });
  });

  const search = $("#priceSearchInput");

  if (search) {
    search.addEventListener("input", () => {
      searchKeyword = search.value;
      renderProductList();
    });
  }

  $("#clearSearch")?.addEventListener("click", () => {
    if (search) search.value = "";
    searchKeyword = "";
    renderProductList();
    search?.focus();
  });

  $$(".category-card").forEach(button => {
    button.addEventListener("click", () => {
      selectCategory(button.dataset.category || "all");
      showPage("price");
    });
  });
}

/* 6. 페이지 이동 */

const pageMap = {
  home: "homePage",
  price: "pricePage",
  cart: "cartPage",
  order: "orderPage",
  rules: "rulesPage"
};

function showPage(pageName) {
  const targetId = pageMap[pageName];
  if (!targetId) return;

  Object.entries(pageMap).forEach(([name, id]) => {
    const page = document.getElementById(id);
    if (page) {
      page.classList.toggle("active", name === pageName);
    }
  });

  $$(".nav-item").forEach(button => {
    button.classList.toggle("active", button.dataset.page === pageName);
  });

  if (pageName === "cart") renderCart();

  window.scrollTo({ top: 0, behavior: "smooth" });
}

function setupNavigation() {
  $$("[data-page]").forEach(button => {
    button.addEventListener("click", event => {
      const pageName = button.dataset.page;
      if (!pageMap[pageName]) return;

      event.preventDefault();
      showPage(pageName);
    });
  });

  $("#cartOpen")?.addEventListener("click", () => {
    showPage("cart");
  });
}

/* 7. 장바구니 기능 */

function addToCart(productId) {
  const product = products.find(item => item.id === productId);
  if (!product) return;

  const existing = cart.find(item => item.id === productId);

  if (existing) {
    existing.quantity += 1;
  } else {
    cart.push({ id: productId, quantity: 1 });
  }

  saveCart();
  showToast(product.name + " 상품을 담았어요.");
}

function removeFromCart(productId) {
  cart = cart.filter(item => item.id !== productId);
  saveCart();
  showToast("상품을 삭제했어요.");
}

function updateCartCount() {
  const count = cartQuantity();

  const headerCount = $("#cartCount");
  if (headerCount) headerCount.textContent = count;

  const navCount = $("#navCartCount");
  if (navCount) {
    navCount.textContent = count;
    navCount.hidden = count === 0;
  }

  const summaryCount = $("#summaryCount");
  if (summaryCount) summaryCount.textContent = count + "개";
}

function renderCart() {
  const list = $("#cartItems");
  if (!list) return;

  list.replaceChildren();

  const details = cartDetails();

  details.forEach(item => {
    const row = document.createElement("div");
    row.className = "cart-item";

    const icon = document.createElement("div");
    icon.className = "cart-item-icon";
    icon.textContent = item.category === "aram" ? "🌌" : "🌌";

    const info = document.createElement("div");
    info.className = "cart-item-info";

    const name = document.createElement("strong");
    name.textContent = item.name;

    const quantity = document.createElement("small");
    quantity.textContent = money(item.price) + " × " + item.quantity + "개";

    info.append(name, quantity);

    const right = document.createElement("div");
    right.className = "cart-item-right";

    const subtotal = document.createElement("strong");
    subtotal.textContent = money(item.subtotal);

    const remove = document.createElement("button");
    remove.type = "button";
    remove.className = "remove-item";
    remove.textContent = "삭제";
    remove.addEventListener("click", () => removeFromCart(item.id));

    right.append(subtotal, remove);
    row.append(icon, info, right);
    list.append(row);
  });

  const empty = $("#cartEmpty");
  if (empty) empty.hidden = details.length > 0;

  const summary = $("#cartSummary");
  if (summary) summary.hidden = details.length === 0;

  const total = $("#cartTotalPrice");
  if (total) total.textContent = money(cartTotal());

  updateCartCount();
}

function setupCartControls() {
  $("#clearCart")?.addEventListener("click", () => {
    if (cart.length === 0) {
      showToast("장바구니가 이미 비어 있어요.");
      return;
    }

    cart = [];
    saveCart();
    showToast("장바구니를 비웠어요.");
  });
}

/* 8. 주문 양식 복사 */

function buildOrderForm() {
  const details = cartDetails();

  if (details.length === 0) {
    return [
      "[재윤샵 주문 양식]",
      "",
      "닉네임:",
      "주문 상품:",
      "요청 사항:"
    ].join("\n");
  }

  const lines = details.map((item, index) =>
    `${index + 1}. ${item.name} × ${item.quantity}개 - ${money(item.subtotal)}`
  );

  return [
    "[재윤샵 주문 양식]",
    "",
    ...lines,
    "",
    "총 예상 금액: " + money(cartTotal()),
    "",
    "닉네임:",
    "요청 사항:",
    "",
    "※ 주문 내용을 확인한 후 상담을 진행해 주세요."
  ].join("\n");
}

async function copyOrderForm() {
  if (cart.length === 0) {
    showToast("먼저 장바구니에 상품을 담아 주세요.");
    showPage("price");
    return;
  }

  const text = buildOrderForm();

  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
    } else {
      const textarea = document.createElement("textarea");
      textarea.value = text;
      textarea.setAttribute("readonly", "");
      textarea.style.position = "fixed";
      textarea.style.left = "-9999px";
      document.body.append(textarea);
      textarea.select();

      const success = document.execCommand("copy");
      textarea.remove();

      if (!success) throw new Error("복사 실패");
    }

    showToast("주문 양식을 복사했어요!");
  } catch {
    showToast("복사에 실패했어요. 브라우저 권한을 확인해 주세요.");
  }
}

function setupOrderButtons() {
  $("#copyCartOrder")?.addEventListener("click", event => {
    event.preventDefault();
    copyOrderForm();
  });
}

/* 9. 공지 모달 */

function setupNotice() {
  const modal = $("#noticeModal");
  if (!modal) return;

  const until = Number(safeStorageGet(NOTICE_KEY) || 0);
  modal.hidden = Date.now() < until;

  $$("[data-close='noticeModal']").forEach(button => {
    button.addEventListener("click", () => {
      modal.hidden = true;
    });
  });

  $("#hideNotice24")?.addEventListener("click", () => {
    safeStorageSet(
      NOTICE_KEY,
      String(Date.now() + 24 * 60 * 60 * 1000)
    );

    modal.hidden = true;
  });

  modal.addEventListener("click", event => {
    if (event.target === modal) modal.hidden = true;
  });
}

/* 10. 규칙 확인 후 오픈채팅 이동 */

function setupChatLinks() {
  const popup = $("#jyRuleCheck");
  const yesButton = $("#jyRuleYes");
  const noButton = $("#jyRuleNo");

  if (!popup || !yesButton || !noButton) {
    console.warn("규칙 확인 팝업 요소를 찾을 수 없습니다.");
    return;
  }

  // 페이지 안의 모든 카카오 오픈채팅 링크 감지
  document.addEventListener("click", event => {
    const target = event.target;

    if (!(target instanceof Element)) return;

    const link = target.closest('a[href*="open.kakao.com"]');
    if (!link) return;

    event.preventDefault();

    popup.hidden = false;
    document.body.style.overflow = "hidden";
    yesButton.focus();
  });

  // 규칙을 읽었다고 확인한 경우
  yesButton.addEventListener("click", () => {
    popup.hidden = true;
    document.body.style.overflow = "";

    const chatWindow = window.open(
      CHAT_URL,
      "_blank",
      "noopener,noreferrer"
    );

    if (!chatWindow) {
      showToast("새 창이 차단되었어요. 팝업 허용 후 다시 시도해 주세요.");
    }
  });

  // 아직 읽지 않은 경우 규칙 페이지로 이동
  noButton.addEventListener("click", () => {
    popup.hidden = true;
    document.body.style.overflow = "";

    showPage("rules");
  });

  // 팝업 바깥을 누르면 닫기
  popup.addEventListener("click", event => {
    if (event.target === popup) {
      popup.hidden = true;
      document.body.style.overflow = "";
    }
  });

  // ESC 키로 닫기
  document.addEventListener("keydown", event => {
    if (event.key === "Escape" && !popup.hidden) {
      popup.hidden = true;
      document.body.style.overflow = "";
    }
  });
}

/* 11. 시작 */

function initShop() {
  renderProductList();
  renderHomeProducts();
  renderCart();

  setupSearchAndFilters();
  setupNavigation();
  setupCartControls();
  setupOrderButtons();
  setupNotice();
  setupChatLinks();

  console.log("JAEYUN SHOP: 모든 기능 초기화 완료");
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initShop);
} else {
  initShop();
}

/* ==========================================
   JAEYUN SHOP - GLOBAL BGM SYSTEM
   모든 페이지에서 메인 BGM 유지
========================================== */

(() => {
  const mainBgm = document.getElementById("mainBgm");
  const priceBgm = document.getElementById("priceBgm");

  const volume = document.getElementById("bgmVolume");
  const volumeText = document.getElementById("bgmVolumeText");

  const toggle = document.getElementById("bgmToggle");
  const toggleIcon = document.getElementById("bgmToggleIcon");
  const toggleText = document.getElementById("bgmToggleText");
  const trackName = document.getElementById("bgmTrackName");

  // 필수 요소 확인
  if (
    !mainBgm ||
    !volume ||
    !volumeText ||
    !toggle ||
    !toggleIcon ||
    !toggleText ||
    !trackName
  ) {
    console.error("JAEYUN SHOP BGM 요소를 찾을 수 없습니다.");
    return;
  }

  /* 기본 설정 */
  const DEFAULT_VOLUME = 10;

  let enabled = true;
  let unlocked = false;

  mainBgm.loop = true;
  mainBgm.muted = false;
  mainBgm.volume = DEFAULT_VOLUME / 100;

  // 가격표 전용 음악은 사용하지 않음
  if (priceBgm) {
    priceBgm.pause();
    priceBgm.volume = 0;
  }

  /* ======================================
     볼륨 조절
  ====================================== */

  volume.min = 1;
  volume.max = 100;
  volume.step = 1;
  volume.value = DEFAULT_VOLUME;

  function updateVolume() {
    const value = Number(volume.value);

    mainBgm.volume = value / 100;
    volumeText.textContent = value + "%";
  }

  volume.addEventListener("input", updateVolume);
  volume.addEventListener("change", updateVolume);

  /* ======================================
     버튼 표시
  ====================================== */

  function updateButton() {
    toggleIcon.textContent = enabled ? "♫" : "♪";
    toggleText.textContent = enabled ? "음악 끄기" : "음악 켜기";
  }

  /* ======================================
     메인 BGM 재생
  ====================================== */

  async function playMainBgm() {
    if (!enabled) return;

    updateVolume();

    // 이미 재생 중이면 처음부터 다시 시작하지 않음
    if (!mainBgm.paused) return;

    try {
      await mainBgm.play();
      trackName.textContent = "MAIN THEME";
    } catch (error) {
      console.log("BGM 자동 재생이 차단되었습니다. 사용자 입력을 기다립니다.");
      trackName.textContent = "MAIN THEME";
    }
  }

  /* ======================================
     첫 사용자 상호작용
  ====================================== */

  function unlockAudio() {
    if (unlocked) return;

    unlocked = true;

    if (enabled) {
      playMainBgm();
    }
  }

  document.addEventListener("pointerdown", unlockAudio);
  document.addEventListener("keydown", unlockAudio);

  /* ======================================
     음악 켜기 / 끄기
  ====================================== */

  toggle.addEventListener("click", async () => {
    unlocked = true;

    if (enabled) {
      enabled = false;

      mainBgm.pause();

      if (priceBgm) {
        priceBgm.pause();
      }

      trackName.textContent = "MUSIC OFF";
    } else {
      enabled = true;

      await playMainBgm();
    }

    updateButton();
  });

  /* ======================================
     페이지 이동과 관계없이 음악 유지
  ====================================== */

  // 페이지별 음악 전환 기능 없음
  // 메인, 가격표, 장바구니, 주문 안내, 규칙
  // 모든 화면에서 동일한 mainBgm을 사용함.

  /* ======================================
     초기화
  ====================================== */

  updateVolume();
  updateButton();

  trackName.textContent = "MAIN THEME";

  // 사이트 진입 시 자동 재생 시도
  playMainBgm();

  console.log("JAEYUN SHOP GLOBAL BGM READY");
})();
