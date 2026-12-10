(() => {
  "use strict";

  const form = document.getElementById("cs-contact-form");
  const status = document.getElementById("cs-form-status");
  if (!form || !status) return;

  // Change this to the real dealership address or replace this handler with your CRM/form API.
  const dealershipEmail = "sales@ironhaus-demo.de";

  const messages = {
    en: {
      invalid: "Please complete the required fields.",
      ok: "Your email client should now open with the enquiry prepared.",
      interestedIn: v => `I'm interested in: ${v}`
    },
    de: {
      invalid: "Bitte füllen Sie die Pflichtfelder aus.",
      ok: "Ihr E-Mail-Programm sollte sich jetzt mit der vorbereiteten Anfrage öffnen.",
      interestedIn: v => `Ich interessiere mich für: ${v}`
    }
  };
  const t = key => (messages[document.documentElement.lang] || messages.en)[key];

  const message = document.getElementById("cs-message");
  const interest = document.getElementById("cs-interest");
  const vehicleLabel = document.getElementById("cs-contact-vehicle");

  // Don't allow past dates
  const dateInput = document.getElementById("cs-date");
  if (dateInput) dateInput.min = new Date().toISOString().split("T")[0];

  // Any element with data-vehicle (hero button, product cards, slider cards) pre-fills the enquiry.
  // Any element with data-interest selects that enquiry type.
  document.addEventListener("click", e => {
    const vehicleEl = e.target.closest("[data-vehicle]");
    if (vehicleEl) {
      const vehicle = vehicleEl.dataset.vehicle;
      if (message) message.value = t("interestedIn")(vehicle);
      if (vehicleLabel) vehicleLabel.textContent = vehicle;
      if (interest) interest.value = vehicleEl.dataset.interest || "Vehicle availability";
    }
    const interestEl = e.target.closest("[data-interest]");
    if (interestEl && interest) interest.value = interestEl.dataset.interest;
  });

  form.addEventListener("submit", event => {
    event.preventDefault();

    if (!form.checkValidity()) {
      form.classList.add("was-validated");
      status.className = "alert alert-danger mb-0";
      status.textContent = t("invalid");
      return;
    }

    const data = new FormData(form);
    const vehicle = vehicleLabel ? vehicleLabel.textContent : "-";
    const subject = encodeURIComponent(`Vehicle enquiry — ${data.get("interest")} — ${data.get("name")}`);
    const body = encodeURIComponent(
      `New vehicle enquiry\n\n` +
      `Vehicle: ${vehicle}\n` +
      `Name: ${data.get("name")}\n` +
      `Company: ${data.get("company") || "-"}\n` +
      `Email: ${data.get("email")}\n` +
      `Phone: ${data.get("phone") || "-"}\n` +
      `Interest: ${data.get("interest")}\n` +
      `Preferred date: ${data.get("date") || "-"}\n` +
      `Preferred time: ${data.get("time") || "-"}\n\n` +
      `Message:\n${data.get("message") || "-"}`
    );

    // Functional no-backend fallback: opens the visitor's configured mail client.
    window.location.href = `mailto:${dealershipEmail}?subject=${subject}&body=${body}`;

    status.className = "alert alert-success mb-0";
    status.textContent = t("ok");
    form.reset();
    form.classList.remove("was-validated");
  });
})();
