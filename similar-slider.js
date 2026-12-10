(() => {
  "use strict";
  const track = document.getElementById("cs-similar-track");
  if (!track) return;

  const products = (window.CS_PRODUCTS || []).filter(p => p.featured);
  const t = key => (window.CS ? window.CS.t(key) : key);
  const money = value => new Intl.NumberFormat(window.CS ? window.CS.locale() : "en-IE",
    { style: "currency", currency: "EUR", maximumFractionDigits: 0 }).format(value);
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  function render() {
    track.innerHTML = products.map(p => `
      <a class="cs-car-link" href="#cs-contact-section" data-vehicle="${esc(p.year + " " + p.name)}">
        <article class="cs-car-card">
          <img src="${esc(p.img)}" alt="${esc(p.name)}" loading="lazy">
          <div class="p-4">
            <span class="cs-tag cs-tag-${p.cat}" data-i18n="filter.${p.cat}">${esc(t("filter." + p.cat))}</span>
            <small class="d-block mt-2">${p.year} · ${esc(p.usage)}</small>
            <h3>${esc(p.name)}</h3>
            <strong>${money(p.price)}</strong>
          </div>
        </article>
      </a>`).join("");
  }

  render();
  document.addEventListener("cs:languagechange", render);

  // Arrow controls
  document.querySelectorAll(".cs-similar-control").forEach(button => {
    button.addEventListener("click", () => {
      const amount = Math.min(track.clientWidth * 0.85, 420);
      track.scrollBy({
        left: button.dataset.direction === "right" ? amount : -amount,
        behavior: "smooth"
      });
    });
  });
})();
