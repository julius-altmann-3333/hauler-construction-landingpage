(() => {
  "use strict";
  const items = document.querySelectorAll("[data-count]");
  if (!items.length) return;

  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const run = el => {
    const target = Number(el.dataset.count);
    if (reduce || !Number.isFinite(target)) { el.textContent = target; return; }
    const duration = 1200;
    const start = performance.now();
    const tick = now => {
      const p = Math.min((now - start) / duration, 1);
      el.textContent = Math.round(target * (1 - Math.pow(1 - p, 3)));
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  };

  if (!("IntersectionObserver" in window)) return; // static numbers already in the HTML
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) { run(entry.target); observer.unobserve(entry.target); }
    });
  }, { threshold: 0.4 });
  items.forEach(el => observer.observe(el));
})();
