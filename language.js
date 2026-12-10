(() => {
  "use strict";

  const button = document.getElementById("cs-language-toggle");
  if (!button) return;

  const translations = {
    en: {
      "nav.home": "Home", "nav.inventory": "Inventory", "nav.gallery": "Gallery", "nav.specs": "Featured",
      "nav.finance": "Financing", "nav.dealer": "Dealership", "nav.contact": "Contact",
      "hero.eyebrow": "IN STOCK · INSPECTED & READY TO WORK",
      "hero.text": "A long-haul tractor unit with automated I-Shift gearbox, Globetrotter sleeper cab and a full service history — ready to go on the road tomorrow.",
      "hero.cta": "Request a Viewing", "hero.browse": "Browse Inventory", "hero.priceLabel": "ASKING PRICE",
      "hero.year": "Model year", "hero.mileage": "Mileage", "hero.finance": "Calculate financing",
      "trust.stock": "Vehicles in stock", "trust.inspection": "Point inspection", "trust.warranty": "Months warranty", "trust.countries": "EU countries delivered",
      "cat.eyebrow": "SHOP BY CATEGORY", "cat.title": "The right machine for the job.",
      "cat.trucksD": "Tractor units, rigid trucks and heavy haulers.",
      "cat.constructionD": "Excavators, loaders and earthmoving machinery.",
      "cat.transportD": "Cargo vans, box trucks and delivery fleet vehicles.",
      "cat.units": "vehicles",
      "filter.all": "All", "filter.trucks": "Trucks", "filter.construction": "Construction", "filter.transport": "Transport",
      "gallery.eyebrow": "FROM OUR YARD", "gallery.title": "Trucks, machines & vans in focus.",
      "stats.eyebrow": "FEATURED VEHICLE · VOLVO FH 460", "stats.title": "Built to haul. Ready to earn.",
      "stats.power": "Maximum power", "stats.torque": "Peak torque", "stats.disp": "Engine displacement",
      "stats.gearsUnit": "gears", "stats.gears": "Automated I-Shift",
      "f1.t": "I-Shift gearbox", "f1.d": "Automated 12-speed transmission for smooth shifts and lower fuel use.",
      "f2.t": "Globetrotter sleeper cab", "f2.d": "Full-length bunk, storage lockers and a fridge for comfortable long-haul rest.",
      "f3.t": "Driver assistance", "f3.d": "Adaptive cruise control, lane keeping and emergency braking assistance.",
      "f4.t": "Euro 6 emissions", "f4.d": "Clean-running engine that meets current low-emission zone requirements.",
      "f5.t": "Engine brake", "f5.d": "Powerful exhaust brake for confident control on long descents with heavy loads.",
      "f6.t": "Full service history", "f6.d": "Documented maintenance and a 120-point inspection report available on request.",
      "video.eyebrow": "WALKAROUND", "video.title": "Inspect it before you visit.",
      "video.text": "See the cab, engine bay, chassis and bodywork in a short walkaround presentation.",
      "video.cta": "Book an Appointment",
      "inv.eyebrow": "INVENTORY", "inv.title": "Vehicles in stock.", "inv.search": "Search make or model...",
      "inv.empty": "No vehicles match your search.", "inv.vehicles": "vehicles", "inv.enquire": "Enquire", "inv.finance": "Finance", "inv.new": "Just in",
      "sort.default": "Featured", "sort.priceAsc": "Price: low to high", "sort.priceDesc": "Price: high to low", "sort.yearDesc": "Newest first",
      "new.eyebrow": "JUST ARRIVED", "new.title": "Fresh arrivals.",
      "fin.eyebrow": "FINANCING", "fin.title": "Plan your monthly payment.",
      "fin.text": "Adjust price, down payment and term to see an indicative instalment. Our team will prepare a binding financing or leasing offer.",
      "fin.cta": "Request an offer", "fin.price": "Vehicle price (€)", "fin.rate": "Interest rate (% p.a.)",
      "fin.down": "Down payment", "fin.term": "Term (months)", "fin.monthly": "Estimated monthly payment",
      "fin.financed": "Amount financed", "fin.interest": "Total interest", "fin.total": "Total cost",
      "fin.note": "Illustrative calculation only. Final terms depend on credit approval.",
      "svc.eyebrow": "SERVICES", "svc.title": "More than a sale.",
      "s1.t": "120-point inspection", "s1.d": "Every vehicle is checked by our technicians before it is listed.",
      "s2.t": "Delivery across Europe", "s2.d": "We arrange transport and export paperwork to your yard or site.",
      "s3.t": "Up to 12 months warranty", "s3.d": "Optional extended cover for engine, drivetrain and hydraulics.",
      "s4.t": "Financing & leasing", "s4.d": "Flexible plans for single vehicles and complete fleets.",
      "s5.t": "Trade-in", "s5.d": "We value your current truck or machine and offset it against your purchase.",
      "s6.t": "Service & spare parts", "s6.d": "Maintenance, wear parts and mobile service for your fleet.",
      "faq.eyebrow": "FAQ", "faq.title": "Good to know.", "faq.text": "Can't find your answer? Send us an enquiry below.",
      "q1": "Can I inspect a vehicle before buying?", "a1": "Yes. Book an appointment at our yard in Dresden, or ask for a live video inspection and the full inspection report.",
      "q2": "Do you deliver and handle export documents?", "a2": "We organise delivery within Europe and can prepare export documents and registration support on request.",
      "q3": "Is a warranty included?", "a3": "Most vehicles include a limited warranty. Extended cover for up to 12 months is available — ask for the terms of the specific vehicle.",
      "q4": "Do you accept trade-ins?", "a4": "Yes. Send us photos and the key data of your current vehicle and we will prepare a valuation.",
      "q5": "Can you finance a whole fleet?", "a5": "Yes. We work with leasing partners for single vehicles as well as multi-vehicle packages.",
      "dealer.eyebrow": "VISIT OUR YARD", "dealer.title": "IronHaus Dresden.",
      "dealer.text": "Walk the yard, inspect the vehicles in person and talk to our team about financing, delivery and trade-in.",
      "dealer.directions": "Get Directions",
      "social.eyebrow": "SOCIAL", "social.title": "Follow the fleet.",
      "social.text": "New arrivals, handovers and behind-the-scenes from our workshop.",
      "social.note": "Preview tiles — connect the official Instagram API/widget for a live feed.",
      "contact.eyebrow": "LET'S TALK", "contact.title": "Ready to put it to work?",
      "contact.text": "Send an enquiry and our sales team will contact you about availability, financing and delivery.",
      "contact.vehicle": "Vehicle", "contact.sales": "Sales",
      "form.name": "Full name", "form.nameErr": "Please enter your name.",
      "form.email": "Email", "form.emailErr": "Please enter a valid email.",
      "form.phone": "Phone", "form.company": "Company", "form.interest": "I'm interested in",
      "form.date": "Preferred date", "form.time": "Preferred time", "form.message": "Message",
      "form.placeholder": "Tell us what you need: vehicle, use case, budget, delivery location...",
      "form.consent": "I agree to be contacted about this enquiry.", "form.consentErr": "Please confirm your consent.",
      "form.submit": "Send Enquiry",
      "opt.viewing": "Viewing / inspection", "opt.availability": "Vehicle availability", "opt.financing": "Financing / leasing",
      "opt.tradein": "Trade-in", "opt.delivery": "Delivery / export", "opt.general": "General enquiry",
      "opt.morning": "Morning", "opt.afternoon": "Afternoon", "opt.evening": "Evening",
      "footer.tagline": "Trucks · Construction machinery · Transport vehicles"
    },
    de: {
      "nav.home": "Start", "nav.inventory": "Bestand", "nav.gallery": "Galerie", "nav.specs": "Highlight",
      "nav.finance": "Finanzierung", "nav.dealer": "Standort", "nav.contact": "Kontakt",
      "hero.eyebrow": "AUF LAGER · GEPRÜFT & EINSATZBEREIT",
      "hero.text": "Eine Fernverkehrs-Sattelzugmaschine mit automatisiertem I-Shift-Getriebe, Globetrotter-Schlafkabine und lückenlosem Scheckheft — morgen startklar.",
      "hero.cta": "Besichtigung anfragen", "hero.browse": "Bestand ansehen", "hero.priceLabel": "KAUFPREIS",
      "hero.year": "Baujahr", "hero.mileage": "Kilometerstand", "hero.finance": "Finanzierung berechnen",
      "trust.stock": "Fahrzeuge auf Lager", "trust.inspection": "Prüfpunkte", "trust.warranty": "Monate Garantie", "trust.countries": "EU-Länder beliefert",
      "cat.eyebrow": "NACH KATEGORIE", "cat.title": "Die richtige Maschine für jeden Job.",
      "cat.trucksD": "Sattelzugmaschinen, Starrfahrzeuge und Schwerlast-Lkw.",
      "cat.constructionD": "Bagger, Lader und Erdbaumaschinen.",
      "cat.transportD": "Transporter, Koffer-Lkw und Lieferfahrzeuge.",
      "cat.units": "Fahrzeuge",
      "filter.all": "Alle", "filter.trucks": "Lkw", "filter.construction": "Baumaschinen", "filter.transport": "Transport",
      "gallery.eyebrow": "AUS UNSEREM HOF", "gallery.title": "Lkw, Maschinen & Transporter im Fokus.",
      "stats.eyebrow": "HIGHLIGHT · VOLVO FH 460", "stats.title": "Zum Ziehen gebaut. Bereit zum Verdienen.",
      "stats.power": "Maximale Leistung", "stats.torque": "Max. Drehmoment", "stats.disp": "Hubraum",
      "stats.gearsUnit": "Gänge", "stats.gears": "Automatisiertes I-Shift",
      "f1.t": "I-Shift-Getriebe", "f1.d": "Automatisiertes 12-Gang-Getriebe für sanfte Schaltvorgänge und geringeren Verbrauch.",
      "f2.t": "Globetrotter-Schlafkabine", "f2.d": "Volle Liegefläche, Staufächer und Kühlschrank für erholsame Pausen auf Langstrecken.",
      "f3.t": "Fahrerassistenz", "f3.d": "Abstandstempomat, Spurhalteassistent und Notbremsassistent.",
      "f4.t": "Euro-6-Abgasnorm", "f4.d": "Sauberer Motor, der die aktuellen Umweltzonen-Anforderungen erfüllt.",
      "f5.t": "Motorbremse", "f5.d": "Kräftige Auspuffbremse für sichere Kontrolle auf langen Gefällen mit schwerer Last.",
      "f6.t": "Lückenloses Scheckheft", "f6.d": "Dokumentierte Wartung und Prüfbericht über 120 Punkte auf Anfrage.",
      "video.eyebrow": "RUNDGANG", "video.title": "Prüfen Sie es schon vor Ihrem Besuch.",
      "video.text": "Sehen Sie Kabine, Motorraum, Fahrgestell und Aufbau in einer kurzen Rundgang-Präsentation.",
      "video.cta": "Termin vereinbaren",
      "inv.eyebrow": "BESTAND", "inv.title": "Fahrzeuge auf Lager.", "inv.search": "Marke oder Modell suchen...",
      "inv.empty": "Keine Fahrzeuge für Ihre Suche gefunden.", "inv.vehicles": "Fahrzeuge", "inv.enquire": "Anfragen", "inv.finance": "Finanzieren", "inv.new": "Neu eingetroffen",
      "sort.default": "Empfohlen", "sort.priceAsc": "Preis: aufsteigend", "sort.priceDesc": "Preis: absteigend", "sort.yearDesc": "Neueste zuerst",
      "new.eyebrow": "NEU EINGETROFFEN", "new.title": "Frisch im Bestand.",
      "fin.eyebrow": "FINANZIERUNG", "fin.title": "Planen Sie Ihre monatliche Rate.",
      "fin.text": "Passen Sie Preis, Anzahlung und Laufzeit an und sehen Sie eine unverbindliche Rate. Unser Team erstellt Ihnen ein verbindliches Finanzierungs- oder Leasingangebot.",
      "fin.cta": "Angebot anfragen", "fin.price": "Fahrzeugpreis (€)", "fin.rate": "Zinssatz (% p. a.)",
      "fin.down": "Anzahlung", "fin.term": "Laufzeit (Monate)", "fin.monthly": "Geschätzte monatliche Rate",
      "fin.financed": "Finanzierungsbetrag", "fin.interest": "Zinskosten gesamt", "fin.total": "Gesamtkosten",
      "fin.note": "Nur eine Beispielrechnung. Die endgültigen Konditionen hängen von der Bonitätsprüfung ab.",
      "svc.eyebrow": "SERVICE", "svc.title": "Mehr als ein Verkauf.",
      "s1.t": "120-Punkte-Prüfung", "s1.d": "Jedes Fahrzeug wird vor der Aufnahme in den Bestand von unseren Technikern geprüft.",
      "s2.t": "Lieferung in ganz Europa", "s2.d": "Wir organisieren Transport und Exportpapiere bis zu Ihrem Hof oder Ihrer Baustelle.",
      "s3.t": "Bis zu 12 Monate Garantie", "s3.d": "Optionale Garantieverlängerung für Motor, Antriebsstrang und Hydraulik.",
      "s4.t": "Finanzierung & Leasing", "s4.d": "Flexible Modelle für Einzelfahrzeuge und komplette Flotten.",
      "s5.t": "Inzahlungnahme", "s5.d": "Wir bewerten Ihren aktuellen Lkw oder Ihre Maschine und verrechnen sie mit Ihrem Kauf.",
      "s6.t": "Service & Ersatzteile", "s6.d": "Wartung, Verschleißteile und mobiler Service für Ihre Flotte.",
      "faq.eyebrow": "FAQ", "faq.title": "Gut zu wissen.", "faq.text": "Ihre Frage ist nicht dabei? Senden Sie uns unten eine Anfrage.",
      "q1": "Kann ich ein Fahrzeug vor dem Kauf besichtigen?", "a1": "Ja. Vereinbaren Sie einen Termin auf unserem Hof in Dresden oder fordern Sie eine Live-Video-Besichtigung und den vollständigen Prüfbericht an.",
      "q2": "Liefern Sie und kümmern sich um Exportdokumente?", "a2": "Wir organisieren die Lieferung innerhalb Europas und bereiten auf Wunsch Exportdokumente und Zulassungsunterstützung vor.",
      "q3": "Ist eine Garantie enthalten?", "a3": "Die meisten Fahrzeuge haben eine begrenzte Garantie. Eine Verlängerung bis 12 Monate ist möglich — fragen Sie nach den Bedingungen für das jeweilige Fahrzeug.",
      "q4": "Nehmen Sie Fahrzeuge in Zahlung?", "a4": "Ja. Senden Sie uns Fotos und die wichtigsten Daten Ihres Fahrzeugs und wir erstellen eine Bewertung.",
      "q5": "Können Sie eine ganze Flotte finanzieren?", "a5": "Ja. Wir arbeiten mit Leasingpartnern für Einzelfahrzeuge und Paketlösungen zusammen.",
      "dealer.eyebrow": "BESUCHEN SIE UNS", "dealer.title": "IronHaus Dresden.",
      "dealer.text": "Besichtigen Sie unseren Hof, prüfen Sie die Fahrzeuge vor Ort und sprechen Sie mit unserem Team über Finanzierung, Lieferung und Inzahlungnahme.",
      "dealer.directions": "Route planen",
      "social.eyebrow": "SOCIAL MEDIA", "social.title": "Folgen Sie unserer Flotte.",
      "social.text": "Neuzugänge, Übergaben und Einblicke hinter die Kulissen unserer Werkstatt.",
      "social.note": "Vorschaubilder — für einen Live-Feed die offizielle Instagram-API/das Widget anbinden.",
      "contact.eyebrow": "SPRECHEN WIR", "contact.title": "Bereit für den Einsatz?",
      "contact.text": "Senden Sie uns eine Anfrage. Unser Verkaufsteam meldet sich zu Verfügbarkeit, Finanzierung und Lieferung.",
      "contact.vehicle": "Fahrzeug", "contact.sales": "Verkauf",
      "form.name": "Vollständiger Name", "form.nameErr": "Bitte geben Sie Ihren Namen ein.",
      "form.email": "E-Mail", "form.emailErr": "Bitte geben Sie eine gültige E-Mail-Adresse ein.",
      "form.phone": "Telefon", "form.company": "Firma", "form.interest": "Ich interessiere mich für",
      "form.date": "Wunschtermin", "form.time": "Wunschzeit", "form.message": "Nachricht",
      "form.placeholder": "Was benötigen Sie? Fahrzeug, Einsatzzweck, Budget, Lieferort ...",
      "form.consent": "Ich bin damit einverstanden, zu dieser Anfrage kontaktiert zu werden.", "form.consentErr": "Bitte bestätigen Sie Ihre Einwilligung.",
      "form.submit": "Anfrage senden",
      "opt.viewing": "Besichtigung / Prüfung", "opt.availability": "Verfügbarkeit", "opt.financing": "Finanzierung / Leasing",
      "opt.tradein": "Inzahlungnahme", "opt.delivery": "Lieferung / Export", "opt.general": "Allgemeine Anfrage",
      "opt.morning": "Vormittags", "opt.afternoon": "Nachmittags", "opt.evening": "Abends",
      "footer.tagline": "Lkw · Baumaschinen · Transportfahrzeuge"
    }
  };

  const storageKey = "cs-language";
  let language = "en";
  try {
    const saved = localStorage.getItem(storageKey);
    if (saved && translations[saved]) language = saved;
  } catch (e) { /* storage unavailable — ignore */ }

  // Translate everything inside `root` (defaults to the whole document).
  function apply(root = document) {
    const dict = translations[language];
    root.querySelectorAll("[data-i18n]").forEach(el => {
      const value = dict[el.dataset.i18n];
      if (value) el.textContent = value;
    });
    root.querySelectorAll("[data-i18n-placeholder]").forEach(el => {
      const value = dict[el.dataset.i18nPlaceholder];
      if (value) el.setAttribute("placeholder", value);
    });
  }

  function applyLanguage() {
    apply(document);
    button.textContent = language === "en" ? "DE" : "EN";
    button.setAttribute("aria-label", language === "en" ? "Auf Deutsch wechseln" : "Switch to English");
    document.documentElement.lang = language;
    document.dispatchEvent(new CustomEvent("cs:languagechange", { detail: { language } }));
  }

  // Shared helpers for the other scripts (inventory, finance, ...)
  window.CS = {
    t: key => translations[language][key] || translations.en[key] || key,
    lang: () => language,
    locale: () => (language === "de" ? "de-DE" : "en-IE"),
    apply
  };

  button.addEventListener("click", () => {
    language = language === "en" ? "de" : "en";
    try { localStorage.setItem(storageKey, language); } catch (e) { /* ignore */ }
    applyLanguage();
  });

  // Restore a saved German choice on load
  if (language !== "en") applyLanguage();
})();
