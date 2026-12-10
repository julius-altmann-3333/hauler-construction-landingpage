(() => {
  "use strict";

  const main = document.getElementById("cs-gallery-main");
  const thumbs = document.getElementById("cs-gallery-thumbs");
  const prev = document.getElementById("cs-gallery-prev");
  const next = document.getElementById("cs-gallery-next");
  const counter = document.getElementById("cs-gallery-counter");
  if (!main || !thumbs || !prev || !next || !counter) return;

  // Set to true to enable autoplay (pauses on hover over the controls, thumbnails and image).
  const AUTOPLAY = false;
  const AUTOPLAY_MS = 6000;

  const u = (id, w) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=85`;
  const images = [
    { id: "1734903251828-b8d4c0423e56", alt: "Semi truck on a winding mountain road" },
    { id: "1560872531-552417aded86",    alt: "Yellow excavator seen from above" },
    { id: "1760727466072-598be6b318ee", alt: "White delivery truck in the city" },
    { id: "1768053823555-b75cd4ead6c4", alt: "Excavator bucket dumping soil against a blue sky" },
    { id: "1579992822406-2092a7bd5a36", alt: "White cargo van parked in the city" },
    { id: "1682033239272-6b60b828a9a2", alt: "Heavy truck on the highway" },
    { id: "1660367439240-d38cb03a4365", alt: "Heavy mining machinery" }
  ].map(item => ({ src: u(item.id, 1800), thumb: u(item.id, 300), alt: item.alt }));

  let index = 0;
  let timer = null;

  images.forEach((item, i) => {
    const img = document.createElement("img");
    img.src = item.thumb;
    img.alt = item.alt;
    img.loading = "lazy";
    img.className = "cs-gallery-thumb" + (i === 0 ? " is-active" : "");
    img.setAttribute("role", "listitem");
    img.tabIndex = 0;
    img.addEventListener("click", () => show(i));
    img.addEventListener("keydown", e => {
      if (e.key === "Enter" || e.key === " ") { e.preventDefault(); show(i); }
    });
    thumbs.appendChild(img);
  });
  counter.textContent = `1 / ${images.length}`;

  function show(i) {
    index = (i + images.length) % images.length;
    main.style.opacity = "0.35";
    const nextImage = new Image();
    const done = () => { main.style.opacity = "1"; };
    nextImage.onload = () => {
      main.src = nextImage.src;
      main.alt = images[index].alt;
      done();
    };
    nextImage.onerror = done;
    nextImage.src = images[index].src;

    [...thumbs.children].forEach((el, n) => el.classList.toggle("is-active", n === index));
    counter.textContent = `${index + 1} / ${images.length}`;
    // Scroll the thumbnail strip only (never the page).
    const active = thumbs.children[index];
    if (active) {
      thumbs.scrollTo({ left: active.offsetLeft - (thumbs.clientWidth - active.clientWidth) / 2, behavior: "smooth" });
    }
  }

  prev.addEventListener("click", () => show(index - 1));
  next.addEventListener("click", () => show(index + 1));

  // Swipe support on the main image
  let startX = null;
  main.addEventListener("touchstart", e => { startX = e.touches[0].clientX; }, { passive: true });
  main.addEventListener("touchend", e => {
    if (startX === null) return;
    const dx = e.changedTouches[0].clientX - startX;
    if (Math.abs(dx) > 40) show(index + (dx < 0 ? 1 : -1));
    startX = null;
  }, { passive: true });

  if (AUTOPLAY) {
    const stop = () => { if (timer) window.clearInterval(timer); timer = null; };
    const start = () => { stop(); timer = window.setInterval(() => show(index + 1), AUTOPLAY_MS); };
    [prev, next, thumbs, main].forEach(el => {
      el.addEventListener("mouseenter", stop);
      el.addEventListener("mouseleave", start);
    });
    start();
  }
})();
