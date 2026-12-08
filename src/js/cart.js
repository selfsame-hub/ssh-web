const cartItemsElement = document.getElementById("cart-items");
const cartItemTemplate = document.getElementById("cart-item-template");
const headingItemCount = document.getElementById("heading-item-count");
const navCartCount = document.getElementById("nav-cart-count");
const cartNavLink = document.getElementById("cart-nav-link");
const summaryItemCount = document.getElementById("summary-item-count");
const summarySubtotal = document.getElementById("summary-subtotal");
const summaryTotal = document.getElementById("summary-total");
const checkoutLink = document.getElementById("checkout-link");
const editDialog = document.getElementById("edit-dialog");
const editForm = document.getElementById("edit-form");
const editProductName = document.getElementById("edit-product-name");
const editSpecification = document.getElementById("edit-specification");
const toastMessage = document.getElementById("toast-message");

const currency = new Intl.NumberFormat("pt-BR", {
  style: "currency",
  currency: "BRL",
});

const cartItems = [
  {
    id: "picanha",
    category: "BOVINOS NOBRES",
    name: "Picanha Nobre Bovina",
    image: "../assets/image/culotte-steak.svg",
    imageAlt: "Picanha Nobre Bovina fatiada sobre tábua de madeira",
    unitPrice: 69.9,
    quantity: 1.5,
    unit: "kg",
    quantityLabel: "Peso Estimado:",
    specificationLabel: "Especificação de Corte para o Açougueiro:",
    specification: "Cortar em bifes de 2 dedos e embalar a vácuo",
    tag: "",
  },
  {
    id: "linguica",
    category: "SUÍNOS • RECEITA DA CASA",
    name: "Linguiça Artesanal de Pernil",
    image: "../assets/image/pork-sausage.svg",
    imageAlt: "Linguiça artesanal de pernil em bandeja",
    unitPrice: 34.9,
    quantity: 0.8,
    unit: "kg",
    quantityLabel: "Peso Estimado:",
    specificationLabel: "Especificação de Embalagem:",
    specification: "Embalagem padrão para churrasco",
    tag: "Ervas Frescas & Alho Roxo",
  },
];

const suggestions = {
  salt: {
    id: "sal-parrilla",
    category: "ACOMPANHAMENTOS",
    name: "Sal de Parrilla & Chimichurri",
    image: "../assets/image/salt.svg",
    imageAlt: "Sal de Parrilla e Chimichurri",
    unitPrice: 22.5,
    quantity: 1,
    unit: "un",
    quantityLabel: "Quantidade:",
    specificationLabel: "Especificação:",
    specification: "Pote 350g",
    tag: "",
  },
  charcoal: {
    id: "carvao-ecologico",
    category: "ACOMPANHAMENTOS",
    name: "Carvão Ecológico Especial",
    image: "../assets/image/coal.svg",
    imageAlt: "Carvão ecológico para churrasco",
    imageFit: "contain",
    unitPrice: 29.9,
    quantity: 1,
    unit: "un",
    quantityLabel: "Quantidade:",
    specificationLabel: "Especificação:",
    specification: "Saco 4kg sem fumaça",
    tag: "",
  },
};

let editingItemId = null;
let toastTimeout;

const getItemTotal = (item) => item.unitPrice * item.quantity;

const setField = (card, name, value) => {
  const field = card.querySelector(`[data-field="${name}"]`);
  if (field) field.textContent = value;
};

const createCartCard = (item) => {
  const card = cartItemTemplate.content.firstElementChild.cloneNode(true);
  const image = card.querySelector('[data-field="image"]');
  const tag = card.querySelector('[data-field="tag"]');

  card.dataset.itemId = item.id;
  image.src = item.image;
  image.alt = item.imageAlt;
  image.classList.toggle("product-image--icon", Boolean(item.imageIcon));
  image.classList.toggle("product-image--contain", item.imageFit === "contain");
  setField(card, "category", item.category);
  setField(card, "name", item.name);
  setField(card, "unit-price", `${currency.format(item.unitPrice)}/${item.unit}`);
  setField(card, "quantity-label", item.quantityLabel);
  setField(card, "subtotal", currency.format(getItemTotal(item)));
  setField(card, "spec-label", item.specificationLabel);
  setField(card, "specification", `“${item.specification}”`);
  tag.textContent = item.tag;

  if (!item.tag) {
    card.querySelector(".product-dot").hidden = true;
    tag.hidden = true;
  }

  const quantityOutput = card.querySelector('[data-field="quantity"]');
  const formattedQuantity = new Intl.NumberFormat("pt-BR", {
    minimumFractionDigits: item.unit === "kg" ? 2 : 0,
    maximumFractionDigits: item.unit === "kg" ? 2 : 0,
  }).format(item.quantity);
  const unitLabel = document.createElement("span");
  unitLabel.textContent = item.unit;
  quantityOutput.replaceChildren(document.createTextNode(formattedQuantity), unitLabel);
  card.querySelector('[data-action="remove"]').setAttribute(
    "aria-label",
    `Remover ${item.name} do carrinho`,
  );
  card.querySelector('[data-action="decrease"]').setAttribute(
    "aria-label",
    `Diminuir quantidade de ${item.name}`,
  );
  card.querySelector('[data-action="increase"]').setAttribute(
    "aria-label",
    `Aumentar quantidade de ${item.name}`,
  );

  return card;
};

const updateSummary = () => {
  const itemCount = cartItems.length;
  const total = cartItems.reduce((sum, item) => sum + getItemTotal(item), 0);
  const countLabel = `${itemCount} ${itemCount === 1 ? "item" : "itens"}`;

  headingItemCount.textContent = countLabel;
  navCartCount.textContent = itemCount;
  navCartCount.hidden = itemCount === 0;
  cartNavLink.setAttribute(
    "aria-label",
    `Carrinho, ${itemCount} ${itemCount === 1 ? "item" : "itens"}`,
  );
  summaryItemCount.textContent = itemCount;
  summarySubtotal.textContent = currency.format(total);
  summaryTotal.textContent = currency.format(total);
  const checkoutDisabled = itemCount === 0;
  checkoutLink.setAttribute("aria-disabled", String(checkoutDisabled));
  checkoutLink.tabIndex = checkoutDisabled ? -1 : 0;

  document.querySelectorAll("[data-add-suggestion]").forEach((button) => {
    const suggestion = suggestions[button.dataset.addSuggestion];
    const alreadyAdded = cartItems.some((item) => item.id === suggestion.id);
    button.classList.toggle("is-added", alreadyAdded);
    button.disabled = alreadyAdded;
    button.setAttribute(
      "aria-label",
      alreadyAdded
        ? `${suggestion.name} já está no carrinho`
        : `Adicionar ${suggestion.name} ao carrinho`,
    );
  });
};

const renderCart = (focusTarget) => {
  cartItemsElement.replaceChildren();

  if (cartItems.length === 0) {
    const emptyState = document.createElement("div");
    emptyState.className = "empty-cart";
    emptyState.innerHTML = `
      <img src="../assets/image/icon-shopping-bag.svg" alt="" aria-hidden="true">
      <h2>Seu carrinho está vazio</h2>
      <p>Continue explorando nossos cortes e monte seu próximo churrasco.</p>
    `;
    cartItemsElement.append(emptyState);
  } else {
    cartItems.forEach((item) => cartItemsElement.append(createCartCard(item)));
  }

  updateSummary();

  if (focusTarget) {
    const card = [...cartItemsElement.querySelectorAll(".cart-item")].find(
      (item) => item.dataset.itemId === focusTarget.itemId,
    );
    card?.querySelector(`[data-action="${focusTarget.action}"]`)?.focus({
      preventScroll: true,
    });
  }
};

const showToast = (message) => {
  window.clearTimeout(toastTimeout);
  toastMessage.textContent = message;
  toastMessage.classList.add("is-visible");
  toastTimeout = window.setTimeout(() => {
    toastMessage.classList.remove("is-visible");
  }, 2800);
};

cartItemsElement.addEventListener("click", (event) => {
  const button = event.target.closest("button[data-action]");
  if (!button) return;

  const card = button.closest(".cart-item");
  const itemIndex = cartItems.findIndex(
    (item) => item.id === card.dataset.itemId,
  );
  if (itemIndex === -1) return;

  const item = cartItems[itemIndex];

  if (button.dataset.action === "remove") {
    cartItems.splice(itemIndex, 1);
    renderCart();
    showToast(`${item.name} foi removido do carrinho.`);
    return;
  }

  if (button.dataset.action === "edit") {
    editingItemId = item.id;
    editProductName.textContent = item.name;
    editSpecification.value = item.specification;
    editDialog.showModal();
    editSpecification.focus();
    return;
  }

  const step = item.unit === "kg" ? 0.1 : 1;
  const direction = button.dataset.action === "increase" ? 1 : -1;
  const minimum = item.unit === "kg" ? 0.1 : 1;
  item.quantity = Math.max(
    minimum,
    Math.round((item.quantity + step * direction) * 10) / 10,
  );
  renderCart({ itemId: item.id, action: button.dataset.action });
});

document.querySelector(".suggestion-list").addEventListener("click", (event) => {
  const button = event.target.closest("[data-add-suggestion]");
  if (!button || button.disabled) return;

  const suggestion = suggestions[button.dataset.addSuggestion];
  cartItems.push({ ...suggestion });
  renderCart();
  showToast(`${suggestion.name} foi adicionado ao carrinho.`);
});

document.getElementById("close-edit-dialog").addEventListener("click", () => {
  editDialog.close();
});

document.getElementById("cancel-edit").addEventListener("click", () => {
  editDialog.close();
});

editForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const item = cartItems.find((cartItem) => cartItem.id === editingItemId);
  if (item) {
    item.specification = editSpecification.value.trim();
    renderCart();
    showToast("Especificação atualizada.");
  }

  editDialog.close();
});

checkoutLink.addEventListener("click", (event) => {
  if (cartItems.length === 0) event.preventDefault();
});

let remainingSeconds = 14 * 60 + 57;
const countdownElement = document.getElementById("reservation-countdown");

window.setInterval(() => {
  if (remainingSeconds > 0) remainingSeconds -= 1;
  const minutes = Math.floor(remainingSeconds / 60);
  const seconds = remainingSeconds % 60;
  countdownElement.textContent = `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;

  if (remainingSeconds === 0) {
    countdownElement.textContent = "Expirada";
  }
}, 1000);

renderCart();
