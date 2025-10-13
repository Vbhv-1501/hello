// Home page animations and counters

(function countUp() {
  const els = APP.qsa(".stat-number");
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