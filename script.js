// ===== Footer year =====
document.getElementById("year").textContent = new Date().getFullYear();

// ===== Mobile menu toggle =====
const navToggle = document.querySelector(".nav-toggle");
const navLinks = document.getElementById("nav-links");

navToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  navToggle.setAttribute("aria-expanded", isOpen);
});

// Close the menu after tapping a link
navLinks.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    navToggle.setAttribute("aria-expanded", "false");
  });
});

// ===== "Open now?" message (uses Toronto time) =====
// Opening hours in 24h format. Index 0 = Sunday ... 6 = Saturday.
// Use null for a day when the shop is closed.
const HOURS = [
  [11, 17], // Sunday
  null,     // Monday (closed)
  [10, 20], // Tuesday
  [10, 20], // Wednesday
  [10, 20], // Thursday
  [10, 20], // Friday
  [9, 18],  // Saturday
];

function updateOpenStatus() {
  const status = document.getElementById("open-status");
  const torontoNow = new Date(
    new Date().toLocaleString("en-US", { timeZone: "America/Toronto" })
  );
  const today = HOURS[torontoNow.getDay()];
  const hour = torontoNow.getHours() + torontoNow.getMinutes() / 60;
  const isOpen = today !== null && hour >= today[0] && hour < today[1];

  status.textContent = isOpen ? "We're open right now. Come on in." : "We're closed right now. See you soon.";
  status.className = "open-status " + (isOpen ? "open" : "closed");
}

updateOpenStatus();

// ===== Contact form =====
const form = document.getElementById("contact-form");
const formStatus = document.getElementById("form-status");

function showStatus(message, type) {
  formStatus.textContent = message;
  formStatus.className = "form-status " + type;
}

form.addEventListener("submit", async (event) => {
  event.preventDefault();

  // Simple validation: mark empty or invalid fields
  let valid = true;
  form.querySelectorAll("input, textarea").forEach((field) => {
    const ok = field.checkValidity() && field.value.trim() !== "";
    field.parentElement.classList.toggle("invalid", !ok);
    if (!ok) valid = false;
  });

  if (!valid) {
    showStatus("Please fill in every field with a valid email.", "error");
    return;
  }

  // Remind yourself to add the real Formspree ID
  if (form.action.includes("YOUR_FORM_ID")) {
    showStatus("This form isn't connected yet. Add your Formspree ID to the form's action.", "error");
    return;
  }

  const button = form.querySelector("button");
  button.disabled = true;
  button.textContent = "Sending…";

  try {
    const response = await fetch(form.action, {
      method: "POST",
      body: new FormData(form),
      headers: { Accept: "application/json" },
    });

    if (response.ok) {
      form.reset();
      showStatus("Thanks! Your message is on its way. We'll reply soon.", "success");
    } else {
      showStatus("Sorry, something went wrong. Please try again.", "error");
    }
  } catch {
    showStatus("Couldn't send. Please check your connection and try again.", "error");
  } finally {
    button.disabled = false;
    button.textContent = "Send";
  }
});
