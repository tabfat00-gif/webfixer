let cart = [];
let activeCategory = "all";
let selectedProduct = null;

const grid = document.getElementById("products-grid");
const searchInput = document.getElementById("search");
const cartPanel = document.getElementById("cart-panel");
const overlay = document.getElementById("overlay");

const checkoutSection = document.getElementById("checkout-section");
const checkoutForm = document.getElementById("checkout-form");
const countrySelect = document.getElementById("country");
const wilayaSelect = document.getElementById("wilaya");
const wilayaField = document.getElementById("wilaya-field");
const communeSelect = document.getElementById("commune");
const communeField = document.getElementById("commune-field");
const reviewSection = document.getElementById("review-section");

let algerianLocations = [];

function formatPrice(price) {
  return `${storeConfig.currencySymbol}${price.toFixed(2)}`;
}

function getSubtotal() {
  return cart.reduce((sum, item) => {
    const product = products.find(p => p.id === item.id);
    return sum + (product ? product.price * item.quantity : 0);
  }, 0);
}

function getDeliveryFee() {
  const subtotal = getSubtotal();
  const method = document.getElementById("delivery").value;
  const settings = storeConfig.deliverySettings;

  return subtotal >= settings.freeDeliveryMinimum ? 0 : settings[method];
}

function updateCheckoutTotal() {
  const subtotal = getSubtotal();
  const fee = getDeliveryFee();

  document.getElementById("checkout-subtotal").textContent = formatPrice(subtotal);
  document.getElementById("delivery-fee").textContent = formatPrice(fee);
  document.getElementById("checkout-total").textContent = formatPrice(subtotal + fee);
}

function renderProducts() {
  const search = searchInput.value.toLowerCase();

  const filtered = products.filter(product => {
    const matchesCategory =
      activeCategory === "all" || product.category === activeCategory;

    const matchesSearch =
      product.name.toLowerCase().includes(search) ||
      product.description.toLowerCase().includes(search);

    return matchesCategory && matchesSearch;
  });

  grid.innerHTML = filtered.length
    ? filtered.map(product => `
      <article class="product-card">
        <div class="product-image">
          <img src="${product.image}" alt="${product.name}" loading="lazy">
        </div>
        <div class="product-info">
          <h3>${product.name}</h3>
          <p>${formatPrice(product.price)}</p>
          <button class="add-button" data-add="${product.id}">Add to bag</button>
        </div>
      </article>
    `).join("")
    : "<p>No products found.</p>";
}

function addToCart(id, size, color, quantity = 1) {
  const product = products.find(p => p.id === id);
  if (!product) return;

  size = size || product.sizes[0];
  color = color || product.colors[0];

  const key = `${id}|${size}|${color}`;
  const existing = cart.find(item => item.key === key);

  if (existing) {
    existing.quantity += quantity;
  } else {
    cart.push({ id, size, color, key, quantity });
  }

  renderCart();
}

function changeQuantity(key, amount) {
  const item = cart.find(item => item.key === key);
  if (!item) return;

  item.quantity += amount;

  if (item.quantity <= 0) {
    cart = cart.filter(item => item.key !== key);
  }

  renderCart();
}

function removeFromCart(key) {
  cart = cart.filter(item => item.key !== key);
  renderCart();
}

function renderCart() {
  const count = cart.reduce((sum, item) => sum + item.quantity, 0);

  document.getElementById("cart-count").textContent = count;
  document.getElementById("cart-total").textContent = formatPrice(getSubtotal());

  const cartItems = document.getElementById("cart-items");

  if (!cart.length) {
    cartItems.innerHTML = "<p>Your bag is empty.</p>";
    return;
  }

  cartItems.innerHTML = cart.map(item => {
    const product = products.find(p => p.id === item.id);

    return `
      <div class="cart-item">
        <div>
          <strong>${product.name}</strong>
          <p>${item.size} / ${item.color}</p>
          <p>${formatPrice(product.price)} × ${item.quantity}</p>
          <button data-cart-action="remove" data-key="${item.key}">Remove</button>
        </div>
        <div>
          <button data-cart-action="minus" data-key="${item.key}">−</button>
          <strong>${item.quantity}</strong>
          <button data-cart-action="plus" data-key="${item.key}">+</button>
        </div>
      </div>
    `;
  }).join("");
}

function openCart() {
  cartPanel.classList.add("open");
  overlay.classList.add("open");
}

function closeCart() {
  cartPanel.classList.remove("open");
  overlay.classList.remove("open");
}

function openCheckout() {
  if (!cart.length) return;

  closeCart();
  reviewSection.hidden = true;
  checkoutForm.hidden = false;
  document.getElementById("order-success").hidden = true;
  checkoutSection.hidden = false;
  updateCheckoutTotal();
  checkoutSection.scrollIntoView({ behavior: "smooth" });
}

function openProductDetails(id) {
  const product = products.find(p => p.id === id);
  if (!product) return;

  selectedProduct = product;

  document.getElementById("modal-image").src = product.image;
  document.getElementById("modal-image").alt = product.name;
  document.getElementById("modal-name").textContent = product.name;
  document.getElementById("modal-price").textContent = formatPrice(product.price);
  document.getElementById("modal-description").textContent = product.description;

  document.getElementById("modal-size").innerHTML =
    product.sizes.map(size => `<option value="${size}">${size}</option>`).join("");

  document.getElementById("modal-color").innerHTML =
    product.colors.map(color => `<option value="${color}">${color}</option>`).join("");

  document.getElementById("modal-quantity").value = 1;

  const modal = document.getElementById("product-modal");
  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
}

function closeProductDetails() {
  const modal = document.getElementById("product-modal");
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
}

function renderReview() {
  const reviewItems = document.getElementById("review-items");

  reviewItems.innerHTML = cart.map(item => {
    const product = products.find(p => p.id === item.id);

    return `
      <div class="cart-item">
        <div>
          <strong>${product.name}</strong>
          <p>Size: ${item.size} | Color: ${item.color}</p>
          <p>Quantity: ${item.quantity}</p>
        </div>
        <strong>${formatPrice(product.price * item.quantity)}</strong>
      </div>
    `;
  }).join("");

  const data = new FormData(checkoutForm);
  const country = data.get("country");
  const wilaya = country === "Algeria" ? data.get("wilaya") : "";
  const commune = country === "Algeria" ? data.get("commune") : "";

  document.getElementById("review-customer").innerHTML = `
    <p><strong>Delivery details</strong></p>
    <p>Country: ${country}</p>
    ${wilaya ? `<p>Wilaya: ${wilaya}</p>` : ""}
    ${commune ? `<p>Commune: ${commune}</p>` : ""}
    <p>Delivery method: ${data.get("delivery") === "home" ? "Home delivery" : "Pickup office"}</p>
  `;

  updateCheckoutTotal();
}

async function loadAlgerianLocations() {
  try {
    const response = await fetch("communes.json");
    if (!response.ok) throw new Error("Could not load communes.json");

    algerianLocations = await response.json();

    wilayaSelect.innerHTML = '<option value="">Select wilaya</option>';

    algerianLocations.forEach(wilaya => {
      const option = document.createElement("option");
      option.value = wilaya.name;
      option.textContent = wilaya.name;
      wilayaSelect.appendChild(option);
    });
  } catch (error) {
    console.error("Location data error:", error);
    wilayaSelect.innerHTML = '<option value="">Could not load wilayas</option>';
  }
}

wilayaSelect.addEventListener("change", () => {
  const selectedWilaya = algerianLocations.find(
    wilaya => wilaya.name === wilayaSelect.value
  );

  communeSelect.innerHTML = '<option value="">Select commune</option>';

  if (!selectedWilaya) return;

  selectedWilaya.communes.forEach(commune => {
    const option = document.createElement("option");
    option.value = commune.name;
    option.textContent = commune.name;
    communeSelect.appendChild(option);
  });
});

loadAlgerianLocations();

grid.addEventListener("click", event => {
  const addButton = event.target.closest("[data-add]");

  if (addButton) {
    addToCart(Number(addButton.dataset.add));
    return;
  }

  const card = event.target.closest(".product-card");
  if (!card) return;

  const button = card.querySelector("[data-add]");
  if (button) openProductDetails(Number(button.dataset.add));
});

document.getElementById("filters").addEventListener("click", event => {
  const button = event.target.closest("[data-category]");
  if (!button) return;

  activeCategory = button.dataset.category;

  document.querySelectorAll(".filter").forEach(filter => {
    filter.classList.toggle("active", filter === button);
  });

  renderProducts();
});

searchInput.addEventListener("input", renderProducts);

document.getElementById("cart-toggle").addEventListener("click", openCart);
document.getElementById("cart-close").addEventListener("click", closeCart);
overlay.addEventListener("click", closeCart);

document.getElementById("cart-items").addEventListener("click", event => {
  const button = event.target.closest("[data-cart-action]");
  if (!button) return;

  const key = button.dataset.key;
  const action = button.dataset.cartAction;

  if (action === "plus") changeQuantity(key, 1);
  if (action === "minus") changeQuantity(key, -1);
  if (action === "remove") removeFromCart(key);
});

document.getElementById("checkout-button").addEventListener("click", openCheckout);

document.getElementById("delivery").addEventListener("change", updateCheckoutTotal);

countrySelect.addEventListener("change", () => {
  const isAlgeria = countrySelect.value === "Algeria";

  wilayaField.hidden = !isAlgeria;
  communeField.hidden = !isAlgeria;

  wilayaSelect.required = isAlgeria;
  communeSelect.required = isAlgeria;

  if (!isAlgeria) {
    wilayaSelect.value = "";
    communeSelect.innerHTML = '<option value="">Select commune</option>';
  }
});

checkoutForm.addEventListener("submit", event => {
  event.preventDefault();

  if (!cart.length || !checkoutForm.reportValidity()) return;

  checkoutForm.hidden = true;
  reviewSection.hidden = false;
  renderReview();
  reviewSection.scrollIntoView({ behavior: "smooth" });
});

document.getElementById("edit-details").addEventListener("click", () => {
  reviewSection.hidden = true;
  checkoutForm.hidden = false;
  checkoutForm.scrollIntoView({ behavior: "smooth" });
});

document.getElementById("confirm-order").addEventListener("click", () => {
  if (!cart.length) return;

  const orderNumber = "DEMO-" + Math.floor(100000 + Math.random() * 900000);
  const total = getSubtotal() + getDeliveryFee();

  reviewSection.hidden = true;

  const success = document.getElementById("order-success");
  success.hidden = false;
  success.innerHTML = `
    <h3>Demo order confirmed!</h3>
    <p>Reference: <strong>${orderNumber}</strong></p>
    <p>Total: <strong>${formatPrice(total)}</strong></p>
    <p>This is only a simulation. No order was sent and no personal data was saved.</p>
  `;

  checkoutForm.reset();
  cart = [];
  renderCart();
  success.scrollIntoView({ behavior: "smooth" });
});

document.getElementById("modal-close").addEventListener("click", closeProductDetails);

document.getElementById("product-modal").addEventListener("click", event => {
  if (event.target.id === "product-modal") closeProductDetails();
});

document.getElementById("modal-add").addEventListener("click", () => {
  if (!selectedProduct) return;

  const size = document.getElementById("modal-size").value;
  const color = document.getElementById("modal-color").value;
  const quantity = Math.max(
    1,
    Math.min(10, Number(document.getElementById("modal-quantity").value) || 1)
  );

  addToCart(selectedProduct.id, size, color, quantity);
  closeProductDetails();
  openCheckout();
});

function applyStoreConfig() {
  Object.entries(storeConfig.theme).forEach(([name, value]) => {
    document.documentElement.style.setProperty(`--${name}`, value);
  });

  document.title = storeConfig.pageTitle;
  document.getElementById("store-meta-description").content =
    storeConfig.metaDescription;

  document.getElementById("store-announcement").textContent =
    storeConfig.announcement;

  document.getElementById("store-logo").innerHTML =
    `${storeConfig.storeName}<span>.</span>`;

  document.getElementById("store-about-label").textContent =
    `ABOUT ${storeConfig.storeName}`;

  document.getElementById("store-tagline").textContent =
    storeConfig.storeTagline;

  document.getElementById("store-description").textContent =
    storeConfig.storeDescription;

  document.getElementById("store-footer-brand").textContent =
    `${storeConfig.storeName}. — Fashion Store Demo Template`;

  const emailLink = document.getElementById("store-email-link");
  const whatsappLink = document.getElementById("store-whatsapp-link");

  emailLink.href = `mailto:${storeConfig.contact.email}`;
  whatsappLink.href = `https://wa.me/${storeConfig.contact.whatsapp}`;

  const instagramLink = document.getElementById("store-instagram-link");
  const facebookLink = document.getElementById("store-facebook-link");

  instagramLink.href = storeConfig.contact.instagram || "#";
  facebookLink.href = storeConfig.contact.facebook || "#";

  instagramLink.hidden = !storeConfig.contact.instagram;
  facebookLink.hidden = !storeConfig.contact.facebook;
}

applyStoreConfig();

renderProducts();
renderCart();

countrySelect.dispatchEvent(new Event("change"));
