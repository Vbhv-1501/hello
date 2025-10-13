// Common utilities, global state, nav, cart, page helpers, and theme toggle (TypeScript)

import { DATA, Course } from "./data";

type CartItem = { id: string; qty: number };

const saved: string[] = JSON.parse(localStorage.getItem("saved_courses") || "[]");
const cart: CartItem[] = JSON.parse(localStorage.getItem("cart") || "[]");

export const qs = (sel: string, parent: Document | HTMLElement = document) => parent.querySelector(sel) as HTMLElement | null;
export const qsa = (sel: string, parent: Document | HTMLElement = document) => Array.from(parent.querySelectorAll(sel)) as HTMLElement[];
export const formatPrice = (p: number) => `$${Number(p).toFixed(2)}`;
export const byId = (id: string) => DATA.courses.find((c: Course) => c.id === id);
export const bySlug = (slug: string) => DATA.courses.find((c: Course) => c.slug === slug);

function saveCart() { localStorage.setItem("cart", JSON.stringify(cart)); }
function saveSaved() { localStorage.setItem("saved_courses", JSON.stringify(saved)); }

// Theme
function applyTheme(t: "light" | "dark") {
  (document.documentElement as HTMLElement).dataset.theme = t;
  localStorage.setItem("theme", t);
  const btn = qs("#theme-toggle");
  if (btn) btn.textContent = t === "light" ? "Dark Mode" : "Light Mode";
}
function initTheme() {
  const stored = localStorage.getItem("theme") as "light" | "dark" | null;
  const prefersLight = window.matchMedia && window.matchMedia("(prefers-color-scheme: light)").matches;
  const initial: "light" | "dark" = stored || (prefersLight ? "light" : "dark");
  applyTheme(initial);
  const btn = qs("#theme-toggle");
  btn?.addEventListener("click", () => {
    const isLight = (document.documentElement as HTMLElement).dataset.theme === "light";
    applyTheme(isLight ? "dark" : "light");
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
    if (!nav) return;
    const visible = getComputedStyle(nav).display !== "none";
    (nav as HTMLElement).style.display = visible ? "none" : "flex";
  });
})();

// Cart operations
export function addToCart(courseId: string, qty = 1) {
  const item = cart.find(i => i.id === courseId);
  if (item) item.qty += qty;
  else cart.push({ id: courseId, qty });
  saveCart();
}
export function removeFromCart(courseId: string) {
  const i = cart.findIndex(x => x.id === courseId);
  if (i >= 0) cart.splice(i, 1);
  saveCart();
}
export function setQty(courseId: string, qty: number) {
  const item = cart.find(i => i.id === courseId);
  if (item) { item.qty = Math.max(1, qty); saveCart(); }
}
export function cartTotal() {
  return cart.reduce((sum, i) => {
    const c = byId(i.id);
    return sum + (c ? c.price * i.qty : 0);
  }, 0);
}

// Saved courses
export function toggleSave(courseId: string) {
  const idx = saved.indexOf(courseId);
  if (idx >= 0) saved.splice(idx, 1);
  else saved.push(courseId);
  saveSaved();
}

// Expose to window for non-module script tags
// eslint-disable-next-line @typescript-eslint/no-explicit-any
(window as any).APP = {
  qs, qsa, formatPrice,
  saved, cart, addToCart, removeFromCart, setQty, cartTotal,
  toggleSave, byId, bySlug
};