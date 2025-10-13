// Render cart items and allow updates

(function renderCart() {
  const list = APP.qs("#cart-items");
  const total = APP.qs("#cart-total");

  function update() {
    list.innerHTML = "";
    if (APP.cart.length === 0) {
      const empty = document.createElement("div");
      empty.className = "card visible";
      empty.style.padding = "16px";
      empty.textContent = "Your cart is empty.";
      list.appendChild(empty);
      total.textContent = APP.formatPrice(0);
      return;
    }

    APP.cart.forEach(item => {
      const c = APP.byId(item.id);
      const card = document.createElement("div");
      card.className = "card visible";
      card.innerHTML = `
        <div class="card-body">
          <div style="display:flex;gap:14px;align-items:center;">
            <img src="${c.image}" alt="${c.title}" style="width:80px;height:60px;object-fit:cover;border-radius:8px;">
            <div style="flex:1;">
              <h3 class="card-title" style="margin:0;">${c.title}</h3>
              <p class="card-subtitle" style="margin:0;">${APP.formatPrice(c.price)} × <input type="number" min="1" value="${item.qty}" data-action="qty" data-id="${c.id}" style="width:60px;"> = <strong>${APP.formatPrice(c.price * item.qty)}</strong></p>
            </div>
            <button class="btn" data-action="remove" data-id="${c.id}">Remove</button>
          </div>
        </div>
      `;
      list.appendChild(card);
    });

    total.textContent = APP.formatPrice(APP.cartTotal());
  }

  document.addEventListener("input", (e) => {
    const t = e.target;
    if (!(t instanceof HTMLElement)) return;
    if (t.dataset.action === "qty") {
      const id = t.dataset.id;
      const qty = Number(t.value || "1");
      APP.setQty(id, qty);
      update();
    }
  });
  document.addEventListener("click", (e) => {
    const t = e.target;
    if (!(t instanceof HTMLElement)) return;
    if (t.dataset.action === "remove") {
      APP.removeFromCart(t.dataset.id);
      update();
    }
  });

  update();
})();