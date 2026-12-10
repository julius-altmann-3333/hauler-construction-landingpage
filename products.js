// Product data — edit this file to change the inventory. Everything else (grid, filters, slider) is generated from it.
(() => {
  "use strict";

  const img = (id, w) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=80`;

  // Photo IDs (Unsplash). Replace with your own vehicle photos for production.
  const PHOTO = {
    semi:   "1734903251828-b8d4c0423e56",
    heavy:  "1682033239272-6b60b828a9a2",
    exc1:   "1560872531-552417aded86",
    exc2:   "1768053823555-b75cd4ead6c4",
    exc3:   "1680463990599-9d318aaecf71",
    mining: "1660367439240-d38cb03a4365",
    van:    "1579992822406-2092a7bd5a36",
    box:    "1760727466072-598be6b318ee"
  };

  // cat: trucks | construction | transport     usage: shown under the title
  const products = [
    { id: "volvo-fh-460",   name: "Volvo FH 460 4x2 Tractor",        cat: "trucks",       year: 2022, usage: "312,000 km", price: 74900,  specs: ["460 hp", "I-Shift", "Euro 6"],                  photo: "semi",   featured: true },
    { id: "actros-1845",    name: "Mercedes-Benz Actros 1845 LS",    cat: "trucks",       year: 2021, usage: "398,000 km", price: 62500,  specs: ["449 hp", "PowerShift", "Euro 6"],               photo: "heavy" },
    { id: "scania-r450",    name: "Scania R 450 Highline",           cat: "trucks",       year: 2023, usage: "186,000 km", price: 96900,  specs: ["450 hp", "Opticruise", "Retarder"],             photo: "semi",   featured: true },
    { id: "daf-xf-480",     name: "DAF XF 480 FT",                   cat: "trucks",       year: 2022, usage: "274,000 km", price: 79500,  specs: ["480 hp", "TraXon", "Space Cab"],                photo: "heavy" },
    { id: "cat-320",        name: "Caterpillar 320 Excavator",       cat: "construction", year: 2021, usage: "4,850 h",    price: 118000, specs: ["20 t", "Tracked", "Quick coupler"],             photo: "exc1",   featured: true },
    { id: "volvo-ec220e",   name: "Volvo EC220E Excavator",          cat: "construction", year: 2022, usage: "3,200 h",    price: 132500, specs: ["22 t", "Tracked", "Tiltrotator-ready"],         photo: "exc2" },
    { id: "komatsu-pc210",  name: "Komatsu PC210LC-11",              cat: "construction", year: 2020, usage: "6,100 h",    price: 96500,  specs: ["21 t", "Tracked", "Long undercarriage"],        photo: "exc3" },
    { id: "hitachi-zx350",  name: "Hitachi ZX350LC-6 Heavy Excavator", cat: "construction", year: 2021, usage: "5,400 h",  price: 149000, specs: ["35 t", "Tracked", "Heavy-duty bucket"],         photo: "mining", featured: true },
    { id: "sprinter-316",   name: "Mercedes-Benz Sprinter 316 Cargo", cat: "transport",   year: 2023, usage: "41,000 km",  price: 32900,  specs: ["163 hp", "11 m³", "Automatic"],                 photo: "van",    featured: true },
    { id: "transit-350",    name: "Ford Transit 350 L3H2",           cat: "transport",    year: 2022, usage: "67,000 km",  price: 27500,  specs: ["170 hp", "13 m³", "Tail lift"],                 photo: "van" },
    { id: "man-tgl",        name: "MAN TGL 12.250 Box Truck",        cat: "transport",    year: 2021, usage: "156,000 km", price: 58900,  specs: ["250 hp", "7.5 t", "6.2 m body"],                photo: "box" },
    { id: "iveco-daily",    name: "Iveco Daily 70C18 Box",           cat: "transport",    year: 2022, usage: "98,000 km",  price: 44500,  specs: ["180 hp", "7.2 t", "Tail lift"],                 photo: "box",    featured: true }
  ].map(p => ({ ...p, img: img(PHOTO[p.photo], 900) }));

  window.CS_PRODUCTS = products;
})();
