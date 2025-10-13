// Common utilities, global state, nav, cart, page helpers, and theme toggle

window.APP = (function() {
  const saved = JSON.parse(localStorage.getItem("saved_courses") || "[]");
  const cart = JSON.parse(localStorage.getItem("cart") || "[]");

  const qs = (sel, parent = document) => parent.querySelector(sel);
  const qsa = (sel, parent = document) => [...parent.querySelectorAll(sel)];
  const formatPrice = (p) => `${Number(p).toFixed(2)}`;
  const byId = (id) => DATA.courses.find(c => c.id === id);
  const bySlug = (slug) => DATA.courses.find(c => c.slug === slug);

  function saveCart() { localStorage.setItem("cart", JSON.stringify(cart)); }
  function saveSaved() { localStorage.setItem("saved_courses", JSON.stringify(saved)); }

  // Theme
  function applyTheme(t) {
    document.documentElement.dataset.theme = t;
    localStorage.setItem("theme", t);
    const btn = qs("#theme-toggle");
    if (btn) btn.textContent = t === "light" ? "Dark Mode" : "Light Mode";
  }
  function initTheme() {
    const stored = localStorage.getItem("theme");
    const prefersLight = window.matchMedia && window.matchMedia("(prefers-color-scheme: light)").matches;
    const initial = stored || (prefersLight ? "light" : "dark");
    applyTheme(initial);
    const btn = qs("#theme-toggle");
    btn?.addEventListener("click", () => {
      const next = document.documentElement.dataset.theme === "light" ? "dark" : "light";
      applyTheme(next);
    });
  }

  // Loader
  document.addEventListener("DOMContentLoaded", () => {
    const loader = qs("#loader");
    setTimeout(() => loader && loader.classList.add("hidden"), 400);
    const year = qs("#year");
    if (year) year.textContent = new Date().getFullYear().toString();
    initTheme();
  });

  // Navbar toggle
  (function setupNav() {
    const toggle = qs(".nav-toggle");
    const nav = qs(".nav");
    toggle?.addEventListener("click", () => {
      const visible = getComputedStyle(nav).display !== "none";
      nav.style.display = visible ? "none" : "flex";
    });
  })();

  // Cart operations
  function addToCart(courseId, qty = 1) {
    const item = cart.find(i => i.id === courseId);
    if (item) item.qty += qty;
    else cart.push({ id: courseId, qty });
    saveCart();
  }
  function removeFromCart(courseId) {
    const i = cart.findIndex(x => x.id === courseId);
    if (i >= 0) cart.splice(i, 1);
    saveCart();
  }
  function setQty(courseId, qty) {
    const item = cart.find(i => i.id === courseId);
    if (item) { item.qty = Math.max(1, qty); saveCart(); }
  }
  function cartTotal() {
    return cart.reduce((sum, i) => {
      const c = byId(i.id);
      return sum + (c ? c.price * i.qty : 0);
    }, 0);
  }

  // Saved courses
  function toggleSave(courseId) {
    const idx = saved.indexOf(courseId);
    if (idx >= 0) saved.splice(idx, 1);
    else saved.push(courseId);
    saveSaved();
  }

  // Expose
  return {
    qs, qsa, formatPrice,
    saved, cart, addToCart, removeFromCart, setQty, cartTotal,
    toggleSave, byId, bySlug
  };
})();