// Courses page rendering and ecommerce actions (TypeScript)

import { qs, qsa, formatPrice, addToCart, toggleSave } from "./common";
import { DATA, Course } from "./data";

(function renderCoursesPage() {
  const filters = qsa("#course-filters .chip") as HTMLButtonElement[];
  const grid = qs("#courses-grid") as HTMLElement;

  function render(list: Course[]) {
    if (!grid) return;
    grid.innerHTML = "";
    list.forEach(c => {
      const card = document.createElement("div");
      card.className = "card";
      card.innerHTML = `
        <div class="card-header">
          <img src="${c.image}" alt="${c.title}">
        </div>
        <div class="card-body">
          <h3 class="card-title">${c.title}</h3>
          <p class="card-subtitle">${c.description.slice(0, 110)}...</p>
          <div class="card-meta">
            <span class="chip">${c.category}</span>
            <span class="chip">${c.level}</span>
            <span class="chip chip-dark">${formatPrice(c.price)}</span>
          </div>
        </div>
        <div class="card-footer">
          <button class="btn btn-primary" data-action="buy" data-id="${c.id}">Buy Now</button>
          <button class="btn" data-action="add" data-id="${c.id}">Add to Cart</button>
          <button class="btn btn-secondary" data-action="save" data-id="${c.id}">Save</button>
        </div>
      `;
      grid.appendChild(card);
    });
    const io = new IntersectionObserver(entries => entries.forEach(e => e.isIntersecting && (e.target as HTMLElement).classList.add("visible")), { threshold: .25 });
    qsa(".card", grid).forEach(c => io.observe(c));
  }

  function applyFilter(type: string) {
    const list = type === "all" ? DATA.courses : DATA.courses.filter(c => c.category === type);
    render(list);
  }

  filters.forEach(f => {
    f.addEventListener("click", () => {
      filters.forEach(x => x.classList.remove("active"));
      f.classList.add("active");
      applyFilter(f.dataset.filter || "all");
    });
  });

  document.addEventListener("click", (e) => {
    const t = e.target as HTMLElement;
    if (!t || !(t instanceof HTMLElement)) return;
    const action = t.dataset.action;
    const id = t.dataset.id;
    if (!action || !id) return;

    if (action === "add") {
      addToCart(id, 1);
      t.textContent = "Added";
      setTimeout(() => t.textContent = "Add to Cart", 1000);
    }
    if (action === "save") {
      toggleSave(id);
      t.textContent = "Saved";
    }
    if (action === "buy") {
      const c = DATA.courses.find(x => x.id === id);
      if (c) {
        const url = `/checkout.html?course=${encodeURIComponent(c.slug)}&qty=1`;
        window.location.href = url;
      }
    }
  });

  applyFilter("all");
})();