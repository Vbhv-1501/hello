// Basic animated, data-driven site logic

const state = {
  courses: [],
  blogs: [],
  saved: JSON.parse(localStorage.getItem("saved_courses") || "[]"),
};

// Simulated dataset (could be replaced with a CMS or API)
const sampleCourses = [
  {
    id: "c1",
    title: "Modern UI Animation with CSS and JS",
    category: "design",
    level: "Intermediate",
    price: 49,
    image: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?q=80&w=1200&auto=format&fit=crop",
    description: "Craft delightful micro-interactions, transitions, and scroll-based animations for modern web apps.",
    checkout_url: "https://buy.stripe.com/test_4gwcNZf7S4J9bXy7ss"
  },
  {
    id: "c2",
    title: "Full-Stack Web Development (Node + React)",
    category: "development",
    level: "Beginner",
    price: 99,
    image: "https://images.unsplash.com/photo-1547658719-da2b51131805?q=80&w=1200&auto=format&fit=crop",
    description: "Build end-to-end applications, REST APIs, and deploy to cloud platforms with best practices.",
    checkout_url: "https://buy.stripe.com/test_fZeaFJf7S3WJcQ8aEE"
  },
  {
    id: "c3",
    title: "Growth Marketing Fundamentals",
    category: "marketing",
    level: "Intermediate",
    price: 59,
    image: "https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=1200&auto=format&fit=crop",
    description: "Understand funnels, retention, and analytical frameworks to grow products effectively.",
    checkout_url: "https://buy.stripe.com/test_7sIcNZ0iQ1BVaQw144"
  },
  {
    id: "c4",
    title: "Advanced React Patterns",
    category: "development",
    level: "Advanced",
    price: 129,
    image: "https://images.unsplash.com/photo-1535157415345-c2d0bbfaea0d?q=80&w=1200&auto=format&fit=crop",
    description: "Master hooks, context, performance optimization, and architecture for scalable apps.",
    checkout_url: ""
  },
  {
    id: "c5",
    title: "Design Systems and Tokens",
    category: "design",
    level: "Intermediate",
    price: 79,
    image: "https://images.unsplash.com/photo-1529101091764-c3526daf38fe?q=80&w=1200&auto=format&fit=crop",
    description: "Build cohesive, accessible, and maintainable design systems that scale.",
    checkout_url: ""
  },
  {
    id: "c6",
    title: "Product Analytics with GA4 + SQL",
    category: "marketing",
    level: "Beginner",
    price: 39,
    image: "https://images.unsplash.com/photo-1559526324-593bc073d938?q=80&w=1200&auto=format&fit=crop",
    description: "Get hands-on with attribution, events, cohorts, and query data for actionable insights.",
    checkout_url: ""
  }
];

const sampleBlogs = [
  {
    id: "b1",
    title: "Designing for Delight: Micro-Interactions in 2025",
    excerpt: "Small moments shape big experiences. Here's how to create them well.",
    cover: "https://images.unsplash.com/photo-1557683316-973673baf926?q=80&w=1200&auto=format&fit=crop",
    author: "Alex Rivera",
    date: "2025-09-10",
    content: `
      Micro-interactions are the subtle feedback loops that guide users...
      Focus on clarity first, then add delight. Use motion to indicate hierarchy,
      changes of state, and causality. Always test with real users.
    `
  },
  {
    id: "b2",
    title: "Shipping Fast Without Breaking Things",
    excerpt: "Process, discipline, and pragmatism—not heroics—make velocity sustainable.",
    cover: "https://images.unsplash.com/photo-1515378791036-0648a3ef77b2?q=80&w=1200&auto=format&fit=crop",
    author: "Priya Rao",
    date: "2025-08-20",
    content: `
      High velocity comes from small batches, continuous testing, and clear ownership.
      Invest in CI, observability, and system boundaries before scaling.
    `
  },
  {
    id: "b3",
    title: "From Zero to One: Your First Full-Stack App",
    excerpt: "Learning is compounding—start small, iterate often, deploy early.",
    cover: "https://images.unsplash.com/photo-1515879218367-8466d910aaa4?q=80&w=1200&auto=format&fit=crop",
    author: "Chris Kim",
    date: "2025-07-02",
    content: `
      Build a simple CRUD app. Add auth later. Don't over-engineer.
      Aim for clarity, one feature at a time. Measure and improve.
    `
  }
];

// Helpers
const qs = (sel, parent = document) => parent.querySelector(sel);
const qsa = (sel, parent = document) => [...parent.querySelectorAll(sel)];
const formatPrice = (p) => `$${p.toFixed(2)}`;

// Loader
document.addEventListener("DOMContentLoaded", () => {
  const loader = qs("#loader");
  setTimeout(() => loader.classList.add("hidden"), 600);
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

// Stats count up
(function countUp() {
  const els = qsa(".stat-number");
  const observer = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      const el = e.target;
      const target = Number(el.dataset.count || "0");
      const dur = 1000;
      const start = performance.now();
      const step = (t) => {
        const p = Math.min((t - start) / dur, 1);
        el.textContent = Math.floor(p * target).toString();
        if (p < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
      observer.unobserve(el);
    });
  }, { threshold: .4 });
  els.forEach(el => observer.observe(el));
})();

// Reveal cards on scroll
function revealOnScroll() {
  const cards = qsa(".card");
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) e.target.classList.add("visible");
    });
  }, { threshold: .25 });
  cards.forEach(c => io.observe(c));
}

// Render courses
function renderCourses(list) {
  const grid = qs("#courses-grid");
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
        <p class="card-subtitle">${c.description.slice(0, 100)}...</p>
        <div class="card-meta">
          <span class="chip">${c.category}</span>
          <span class="chip">${c.level}</span>
          <span class="chip chip-dark">${formatPrice(c.price)}</span>
        </div>
      </div>
      <div class="card-footer">
        <button class="btn btn-primary" data-action="buy" data-id="${c.id}">Buy</button>
        <button class="btn" data-action="details" data-id="${c.id}">Details</button>
        <button class="btn btn-secondary" data-action="save" data-id="${c.id}">${state.saved.includes(c.id) ? "Saved" : "Save"}</button>
      </div>
    `;
    grid.appendChild(card);
  });
  revealOnScroll();
}

// Render blogs
function renderBlogs(list) {
  const grid = qs("#blogs-grid");
  grid.innerHTML = "";
  list.forEach(b => {
    const card = document.createElement("div");
    card.className = "card";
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
      <div class="card-footer">
        <button class="btn" data-action="read" data-id="${b.id}">Read</button>
      </div>
    `;
    grid.appendChild(card);
  });
  revealOnScroll();
}

// Filters
(function setupFilters() {
  const filters = qsa("#course-filters .chip");
  filters.forEach(f => {
    f.addEventListener("click", () => {
      filters.forEach(x => x.classList.remove("active"));
      f.classList.add("active");
      const type = f.dataset.filter;
      const list = type === "all" ? state.courses : state.courses.filter(c => c.category === type);
      renderCourses(list);
    });
  });
})();

// Modals
const courseModal = qs("#course-modal");
const blogModal = qs("#blog-modal");
function openModal(modal) { modal.classList.add("open"); }
function closeModal(modal) { modal.classList.remove("open"); }
qsa(".modal-close").forEach(btn => {
  btn.addEventListener("click", () => {
    const parent = btn.closest(".modal");
    parent && closeModal(parent);
  });
});
window.addEventListener("keydown", e => {
  if (e.key === "Escape") {
    [courseModal, blogModal].forEach(m => closeModal(m));
  }
});

// Course modal populate
function showCourse(id) {
  const c = state.courses.find(x => x.id === id);
  if (!c) return;
  qs("#modal-image").src = c.image;
  qs("#modal-title").textContent = c.title;
  qs("#modal-description").textContent = c.description;
  qs("#modal-category").textContent = c.category;
  qs("#modal-level").textContent = c.level;
  qs("#modal-price").textContent = formatPrice(c.price);
  const buyBtn = qs("#modal-buy");
  buyBtn.onclick = () => {
    if (c.checkout_url) {
      window.open(c.checkout_url, "_blank", "noopener");
    } else {
      alert("Checkout link not configured yet. Contact support or choose another course.");
    }
  };
  const saveBtn = qs("#modal-save");
  saveBtn.onclick = () => toggleSave(c.id);
  openModal(courseModal);
}

// Blog modal populate
function showBlog(id) {
  const b = state.blogs.find(x => x.id === id);
  if (!b) return;
  qs("#blog-modal-title").textContent = b.title;
  qs("#blog-modal-meta").innerHTML = `
    <span class="chip">${new Date(b.date).toLocaleDateString()}</span>
    <span class="chip">${b.author}</span>
  `;
  qs("#blog-modal-content").textContent = b.content.trim();
  openModal(blogModal);
}

// Actions
document.addEventListener("click", (e) => {
  const t = e.target;
  if (!(t instanceof HTMLElement)) return;
  const action = t.dataset.action;
  const id = t.dataset.id;
  if (!action) return;

  if (action === "buy") showCourse(id);
  if (action === "details") showCourse(id);
  if (action === "save") toggleSave(id);
  if (action === "read") showBlog(id);
});

function toggleSave(id) {
  const idx = state.saved.indexOf(id);
  if (idx >= 0) state.saved.splice(idx, 1);
  else state.saved.push(id);
  localStorage.setItem("saved_courses", JSON.stringify(state.saved));
  renderCourses(state.courses);
}

// Year
qs("#year").textContent = new Date().getFullYear().toString();

// Initialize data and render
(function init() {
  state.courses = sampleCourses;
  state.blogs = sampleBlogs;
  renderCourses(state.courses);
  renderBlogs(state.blogs);
})();