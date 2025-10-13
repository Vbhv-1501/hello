// Checkout flow with internal redirection to success page (TypeScript)
import { qs, formatPrice, cartTotal, byId } from "./common";
import { DATA } from "./data";

// eslint-disable-next-line @typescript-eslint/no-explicit-any
declare const APP: any;

(function checkoutFlow() {
  const summary = qs("#order-summary") as HTMLElement;
  const params = new URLSearchParams(location.search);
  const slug = params.get("course");
  const qtyParam = Number(params.get("qty") || "0");

  let items: { id: string; qty: number }[] = [];

  if (slug) {
    const course = DATA.courses.find(c => c.slug === slug);
    if (course) items = [{ id: course.id, qty: Math.max(1, qtyParam || 1) }];
  } else {
    // Use cart
    items = APP.cart.map((i: { id: string; qty: number }) => ({ id: i.id, qty: i.qty }));
  }

  function renderSummary() {
    if (!summary) return;
    if (items.length === 0) {
      summary.innerHTML = "No items found. Please add courses to your cart.";
      return;
    }
    const html = items.map(i => {
      const c = byId(i.id)!;
      return `
        <div style="display:flex;gap:14px;align-items:center;margin:8px 0;">
          <img src="${c.image}" alt="${c.title}" style="width:80px;height:60px;object-fit:cover;border-radius:8px;">
          <div style="flex:1;">
            <strong>${c.title}</strong>
            <div class="card-subtitle">${formatPrice(c.price)} × ${i.qty} = <strong>${formatPrice(c.price * i.qty)}</strong></div>
          </div>
        </div>
      `;
    }).join("");
    const total = items.reduce((sum, i) => {
      const c = byId(i.id)!;
      return sum + (c ? c.price * i.qty : 0);
    }, 0);
    summary.innerHTML = `
      <h3 style="margin-top:0;">Order Summary</h3>
      ${html}
      <div style="display:flex;justify-content:space-between;margin-top:8px;">
        <strong>Total</strong>
        <strong>${formatPrice(total)}</strong>
      </div>
    `;
  }

  renderSummary();

  const form = qs("#checkout-form") as HTMLFormElement;
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = (qs("#name") as HTMLInputElement).value.trim();
    const email = (qs("#email") as HTMLInputElement).value.trim();
    const country = (qs("#country") as HTMLInputElement).value.trim();
    // Simulate order creation
    const orders = JSON.parse(localStorage.getItem("orders") || "[]");
    const orderId = "order_" + Math.random().toString(36).slice(2, 9);
    orders.push({
      id: orderId,
      items,
      name, email, country,
      total: cartTotal(),
      created_at: new Date().toISOString()
    });
    localStorage.setItem("orders", JSON.stringify(orders));
    // Clear cart if coming from cart
    if (!slug) {
      localStorage.setItem("cart", JSON.stringify([]));
    }
    window.location.href = `/success.html?order=${orderId}`;
  });
})();