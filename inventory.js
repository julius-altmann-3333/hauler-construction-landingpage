(() => {
  "use strict";

  const grid = document.getElementById("cs-inventory-grid");
  const products = window.CS_PRODUCTS || [];
  if (!grid || !products.length) return;

  const search = document.getElementById("cs-inv-search");
  const sort = document.getElementById("cs-inv-sort");
  const count = document.getElementById("cs-inv-count");
  const empty = document.getElementById("cs-inv-empty");
  const chips = document.querySelectorAll("#cs-filter-chips .cs-chip");

  const state = { cat: "all", q: "", sort: "default" };

  const t = key => (window.CS ? window.CS.t(key) : key);
  const money = value => new Intl.NumberFormat(window.CS ? window.CS.locale() : "en-IE",
    { style: "currency", currency: "EUR", maximumFractionDigits: 0 }).format(value);
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  function visibleProducts() {
    const q = state.q.trim().toLowerCase();
    let list = products.filter(p =>
      (state.cat === "all" || p.cat === state.cat) &&
      (!q || `${p.name} ${p.specs.join(" ")} ${p.year}`.toLowerCase().includes(q))
    );
    if (state.sort === "priceAsc") list = [...list].sort((a, b) => a.price - b.price);
    if (state.sort === "priceDesc") list = [...list].sort((a, b) => b.price - a.price);
    if (state.sort === "yearDesc") list = [...list].sort((a, b) => b.year - a.year || a.price - b.price);
    return list;
  }

  function card(p) {
    return `
      <div class="col-md-6 col-xl-4">
        <article class="cs-product-card">
          <div class="cs-product-media">
            <img src="${esc(p.img)}" alt="${esc(p.name)}" loading="lazy">
            ${p.year >= 2023 ? `<span class="cs-badge-new" data-i18n="inv.new">${esc(t("inv.new"))}</span>` : ""}
          </div>
          <div class="cs-product-body">
            <div><span class="cs-tag cs-tag-${p.cat}" data-i18n="filter.${p.cat}">${esc(t("filter." + p.cat))}</span></div>
            <h3>${esc(p.name)}</h3>
            <div class="cs-product-meta">${p.year} · ${esc(p.usage)}</div>
            <ul class="cs-specs">${p.specs.map(s => `<li>${esc(s)}</li>`).join("")}</ul>
            <div class="cs-product-foot">
              <span class="cs-product-price">${money(p.price)}</span>
              <div class="cs-product-actions">
                <a href="#cs-finance-section" class="btn btn-outline-dark" data-finance-price="${p.price}" data-i18n="inv.finance">${esc(t("inv.finance"))}</a>
                <a href="#cs-contact-section" class="btn btn-dark" data-vehicle="${esc(p.year + " " + p.name)}" data-i18n="inv.enquire">${esc(t("inv.enquire"))}</a>
              </div>
            </div>
          </div>
        </article>
      </div>`;
  }

  function render() {
    const list = visibleProducts();
    grid.innerHTML = list.map(card).join("");
    empty.classList.toggle("d-none", list.length > 0);
    count.textContent = `${list.length} ${t("inv.vehicles")}`;
  }

  function setCategory(cat) {
    state.cat = cat;
    chips.forEach(chip => chip.classList.toggle("is-active", chip.dataset.filter === cat));
    render();
  }

  // Category counts on the category tiles
  document.querySelectorAll("[data-cat-count]").forEach(el => {
    el.textContent = products.filter(p => p.cat === el.dataset.catCount).length;
  });

  // Chips and category tiles share the same data-filter attribute
  document.addEventListener("click", e => {
    const trigger = e.target.closest("[data-filter]");
    if (trigger) setCategory(trigger.dataset.filter);
  });

  if (search) search.addEventListener("input", () => { state.q = search.value; render(); });
  if (sort) sort.addEventListener("change", () => { state.sort = sort.value; render(); });
  document.addEventListener("cs:languagechange", render);

  render();
})();
