// Courses page rendering and ecommerce actions (cart + checkout redirect)

(function renderCoursesPage() {
  const filters = APP.qsa("#course-filters .chip");
  const grid = APP.qs("#courses-grid");

  function render(list) {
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
            <span class="chip chip-dark">${APP.formatPrice(c.price)}</span>
          </div>
        </div>
        <div class="card-footer">
          <button class="btn btn-primary" data-action="buy" data-id="${c.id}">Buy Now</button>
          <button class="btn" data-action="add" data-id="${c.id}">Add to Cart</button>
          <button class="btn btn-secondary" data-action="save" data-id="${c.id}">${APP.saved.includes(c.id) ? "Saved" : "Save"}</button>
        </div>
      `;
      grid.appendChild(card);
    });
    const io = new IntersectionObserver(entries => entries.forEach(e => e.isIntersecting && e.target.classList.add("visible")), { threshold: .25 });
    APP.qsa(".card", grid).forEach(c => io.observe(c));
  }

  function applyFilter(type) {
    const list = type === "all" ? DATA.courses : DATA.courses.filter(c => c.category === type);
    render(list);
  }

  filters.forEach(f => {
    f.addEventListener("click", () => {
      filters.forEach(x => x.classList.remove("active"));
      f.classList.add("active");
      applyFilter(f.dataset.filter);
    });
  });

  document.addEventListener("click", (e) => {
    const t = e.target;
    if (!(t instanceof HTMLElement)) return;
    const action = t.dataset.action;
    const id = t.dataset.id;
    if (!action || !id) return;

    if (action === "add") {
      APP.addToCart(id, 1);
      t.textContent = "Added";
      setTimeout(() => t.textContent = "Add to Cart", 1000);
    }
    if (action === "save") {
      APP.toggleSave(id);
      t.textContent = APP.saved.includes(id) ? "Saved" : "Save";
    }
    if (action === "buy") {
      // Internal checkout redirection
      const c = APP.byId(id);
      if (c) {
        const url = `/checkout.html?course=${encodeURIComponent(c.slug)}&qty=1`;
        window.location.href = url;
      }
    }
  });

  applyFilter("all");
})();