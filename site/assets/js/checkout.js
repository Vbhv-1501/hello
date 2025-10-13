// Checkout flow with internal redirection to success page

(function checkoutFlow() {
  const summary = APP.qs("#order-summary");
  const params = new URLSearchParams(location.search);
  const slug = params.get("course");
  const qtyParam = Number(params.get("qty") || "0");

  let items = [];

  if (slug) {
    const course = DATA.courses.find(c => c.slug === slug);
    if (course) items = [{ id: course.id, qty: Math.max(1, qtyParam || 1) }];
  } else {
    // Use cart
    items = APP.cart.map(i => ({ id: i.id, qty: i.qty }));
  }

  function renderSummary() {
    if (items.length === 0) {
      summary.innerHTML = "No items found. Please add courses to your cart.";
      return;
    }
    const html = items.map(i => {
      const c = APP.byId(i.id);
      return `
        <div style="display:flex;gap:14px;align-items:center;margin:8px 0;">
          <img src="${c.image}" alt="${c.title}" style="width:80px;height:60px;object-fit:cover;border-radius:8px;">
          <div style="flex:1;">
            <strong>${c.title}</strong>
            <div class="card-subtitle">${APP.formatPrice(c.price)} × ${i.qty} = <strong>${APP.formatPrice(c.price * i.qty)}</strong></div>
          </div>
        </div>
      `;
    }).join("");
    const total = items.reduce((sum, i) => {
      const c = APP.byId(i.id);
      return sum + (c ? c.price * i.qty : 0);
    }, 0);
    summary.innerHTML = `
      <h3 style="margin-top:0;">Order Summary</h3>
      ${html}
      <div style="display:flex;justify-content:space-between;margin-top:8px;">
        <strong>Total</strong>
        <strong>${APP.formatPrice(total)}</strong>
      </div>
    `;
  }

  renderSummary();

  const form = APP.qs("#checkout-form");
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = APP.qs("#name").value.trim();
    const email = APP.qs("#email").value.trim();
    const country = APP.qs("#country").value.trim();
    // Simulate order creation
    const orders = JSON.parse(localStorage.getItem("orders") || "[]");
    const orderId = "order_" + Math.random().toString(36).slice(2, 9);
    orders.push({
      id: orderId,
      items,
      name, email, country,
      total: APP.cartTotal(),
      created_at: new Date().toISOString()
    });
    localStorage.setItem("orders", JSON.stringify(orders));
    // Clear cart if coming from cart
    if (!slug) {
      localStorage.setItem("cart", JSON.stringify([]));
    }
    // Internal redirect to success page
    window.location.href = `/success.html?order=${orderId}`;
  });
})();