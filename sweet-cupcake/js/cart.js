// Lógica do carrinho de compras: adiciona, remove e atualiza a interface
const cart = [];

function formatPrice(value) {
  return `R$ ${value.toFixed(2).replace(".", ",")}`;
}

function updateCartCount() {
  const count = cart.length;
  const countEls = document.querySelectorAll(".cart-count");
  countEls.forEach((el) => {
    el.textContent = count;
  });
}

function renderCart(panelIds = {}) {
  const panel = panelIds.panel || document.getElementById("cartItems");
  const totalEl = panelIds.total || document.getElementById("cartTotal");
  if (!panel || !totalEl) return;

  panel.innerHTML = "";

  if (cart.length === 0) {
    panel.innerHTML = '<p class="empty-cart">Carrinho vazio. Adicione cupcakes doces!</p>';
    totalEl.textContent = formatPrice(0);
    return;
  }

  let total = 0;
  cart.forEach((item, index) => {
    total += item.price;
    const itemEl = document.createElement("div");
    itemEl.className = "cart-item";
    itemEl.innerHTML = `
      <div class="cart-item-info">
        <strong>${item.name}</strong>
        <span>${item.description}</span>
      </div>
      <div>
        <span>${formatPrice(item.price)}</span>
        <button class="remove-item" data-index="${index}">✕</button>
      </div>
    `;
    panel.appendChild(itemEl);
  });

  totalEl.textContent = formatPrice(total);

  panel.querySelectorAll(".remove-item").forEach((button) => {
    button.addEventListener("click", () => {
      removeFromCart(Number(button.dataset.index));
    });
  });
}

function addToCart(item) {
  cart.push(item);
  updateCartCount();
  renderCart({ panel: document.getElementById("cartItems"), total: document.getElementById("cartTotal") });
  renderCart({ panel: document.getElementById("cartItemsBuilder"), total: document.getElementById("cartTotalBuilder") });
}

function removeFromCart(index) {
  cart.splice(index, 1);
  updateCartCount();
  renderCart({ panel: document.getElementById("cartItems"), total: document.getElementById("cartTotal") });
  renderCart({ panel: document.getElementById("cartItemsBuilder"), total: document.getElementById("cartTotalBuilder") });
}

window.addToCart = addToCart;
window.removeFromCart = removeFromCart;
window.getCartContents = () => cart;
window.renderCart = renderCart;

// renderize ao carregar para manter os painéis sincronizados
document.addEventListener("DOMContentLoaded", () => {
  updateCartCount();
  renderCart({ panel: document.getElementById("cartItems"), total: document.getElementById("cartTotal") });
  renderCart({ panel: document.getElementById("cartItemsBuilder"), total: document.getElementById("cartTotalBuilder") });
});