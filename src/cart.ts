// Render cart items and allow updates (TypeScript)
import { qs, formatPrice, cartTotal, setQty, removeFromCart, byId } from "./common";

// eslint-disable-next-line @typescript-eslint/no-explicit-any
declare const APP: any;

(function renderCart() {
  const list = qs("#cart-items") as HTMLElement;
  const total = qs("#cart-total") as HTMLElement;

  function update() {
    if (!list || !total) return;
    list.innerHTML = "";
    if (APP.cart.length === 0) {
      const empty = document.createElement("div");
      empty.className = "card visible";
      (empty.style as CSSStyleDeclaration).padding = "16px";
      empty.textContent = "Your cart is empty.";
      list.appendChild(empty);
      total.textContent = formatPrice(0);
      return;
    }

    APP.cart.forEach((item: { id: string; qty: number }) => {
      const c = byId(item.id);
      if (!c) return; // Skip if course missing
      const card = document.createElement("div");
      card.className = "card visible";
      card.innerHTML = `
        <div class="card-body">
          <div style="display:flex;gap:14px;align-items:center;">
            <img src="${c.image}" alt="${c.title}" style="width:80px;height:60px;object-fit:cover;border-radius:8px;">
            <div style="flex:1;">
              <h3 class="card-title" style="margin:0;">${c.title}</h3>
              <p class="card-subtitle" style="margin:0;">${formatPrice(c.price)} × <input type="number" min="1" value="${item.qty}" data-action="qty" data-id="${c.id}" style="width:60px;"> = <strong>${formatPrice(c.price * item.qty)}</strong></p>
            </div>
            <button class="btn" data-action="remove" data-id="${c.id}">Remove</button>
          </div>
        </div>
      `;
      list.appendChild(card);
    });

    total.textContent = formatPrice(cartTotal());
  }

  document.addEventListener("input", (e) => {
    const t = e.target as HTMLElement;
    if (!t || !(t instanceof HTMLElement)) return;
    if (t.dataset.action === "qty") {
      const id = t.dataset.id as string;
      const qty = Number((t as HTMLInputElement).value || "1");
      setQty(id, qty);
      update();
    }
  });
  document.addEventListener("click", (e) => {
    const t = e.target as HTMLElement;
    if (!t || !(t instanceof HTMLElement)) return;
    if (t.dataset.action === "remove") {
      removeFromCart(t.dataset.id as string);
      update();
    }
  });

  update();
})();