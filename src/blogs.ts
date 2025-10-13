// Blogs listing page with SEO-friendly links to static detail pages (TypeScript)
import { qs, qsa } from "./common";
import { DATA } from "./data";

(function renderBlogsPage() {
  const grid = qs("#blogs-grid");

  function render() {
    if (!grid) return;
    grid.innerHTML = "";
    DATA.blogs.forEach(b => {
      const url = `/blogs/${b.slug}/`;
      const card = document.createElement("a");
      card.className = "card";
      card.href = url;
      card.innerHTML = `
        <div class="card-header">
          <img src="${b.cover}" alt="${b.title}">
        </div>
        <div class="card-body">
          <h3 class="card-title">${b.title}</h3>
          <p class="card-subtitle">${b.excerpt}</p>
          <div class="card-meta">
            <span class="chip">${new Date(b.date).toLocaleDateString()}</span>
            <span class="chip">${b.author}</span>
          </div>
        </div>
      `;
      grid.appendChild(card);
    });
    const io = new IntersectionObserver(entries => entries.forEach(e => e.isIntersecting && (e.target as HTMLElement).classList.add("visible")), { threshold: .25 });
    qsa(".card", grid).forEach(c => io.observe(c));
  }

  render();
})();