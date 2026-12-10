(() => {
  "use strict";
  // If any remote image fails to load, swap in a neutral placeholder so no broken-image icons appear.
  const svg = encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 600"><rect width="800" height="600" fill="#2a2f33"/>' +
    '<text x="400" y="310" fill="#ffc400" font-family="Arial,sans-serif" font-size="34" font-weight="700" text-anchor="middle">IRONHAUS</text>' +
    '<text x="400" y="352" fill="#9aa4a8" font-family="Arial,sans-serif" font-size="20" text-anchor="middle">Image unavailable</text></svg>'
  );
  const placeholder = `data:image/svg+xml;charset=utf-8,${svg}`;

  document.addEventListener("error", event => {
    const img = event.target;
    if (!(img instanceof HTMLImageElement) || img.dataset.fallbackApplied) return;
    img.dataset.fallbackApplied = "1";
    img.src = placeholder;
  }, true);
})();
