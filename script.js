
const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];

const menuToggle = $("#menuToggle");
const navLinks = $("#navLinks");

// Close mobile menu
function closeMobileMenu() {
  navLinks?.classList.remove("open");
  menuToggle?.setAttribute("aria-expanded", "false");
  menuToggle?.setAttribute("aria-label", "Open navigation");
}

// Toggle mobile menu
menuToggle?.addEventListener("click", event => {
  event.stopPropagation();

  const open = navLinks.classList.toggle("open");

  menuToggle.setAttribute("aria-expanded", String(open));
  menuToggle.setAttribute(
    "aria-label",
    open ? "Close navigation" : "Open navigation"
  );
});

// Close menu when clicking outside navbar
document.addEventListener("click", event => {
  if (
    navLinks?.classList.contains("open") &&
    !event.target.closest(".navbar")
  ) {
    closeMobileMenu();
  }
});

// Close menu automatically when scrolling
window.addEventListener("scroll", () => {
  if (navLinks?.classList.contains("open")) {
    closeMobileMenu();
  }
}, { passive: true });

// Close menu after clicking navigation links
$$(".nav-links a").forEach(link => {
  link.addEventListener("click", closeMobileMenu);
});

const bookingChoice = $("#bookingChoice");

function openBookingChoice() {
  bookingChoice.classList.add("open");
  bookingChoice.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}

function closeBookingChoice() {
  bookingChoice.classList.remove("open");
  bookingChoice.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}

$$("[data-book]").forEach(button =>
  button.addEventListener("click", openBookingChoice)
);

$$("[data-close-choice]").forEach(button =>
  button.addEventListener("click", closeBookingChoice)
);

$("#messageChoice")?.addEventListener("click", () => {
  closeBookingChoice();
  $("#contact").scrollIntoView({ behavior: "smooth" });
  setTimeout(() => $("#customerName")?.focus({ preventScroll: true }), 650);
});

document.addEventListener("keydown", event => {
  if (event.key === "Escape") {
    closeMobileMenu();
    closeBookingChoice();
    closeLightbox();
  }
});

const dateInput = $("#appointmentDate");

if (dateInput) {
  const today = new Date();
  const localDate = new Date(
    today.getTime() - today.getTimezoneOffset() * 60000
  ).toISOString().slice(0, 10);

  dateInput.min = localDate;
}

$("#year").textContent = new Date().getFullYear();

const bookingForm = $("#bookingForm");

bookingForm?.addEventListener("submit", event => {
  event.preventDefault();

  if (!bookingForm.reportValidity()) return;

  const form = new FormData(bookingForm);
  const phone = String(form.get("phone") || "").trim();
  const digits = phone.replace(/\D/g, "");

  if (digits.length < 10 || digits.length > 13) {
    $("#formFeedback").textContent = "Please enter a valid mobile number.";
    return;
  }

  const message = [
    "Hello Classic Mens Parlour, I would like to request an appointment.",
    "",
    `Name: ${form.get("name")}`,
    `Mobile: ${form.get("phone")}`,
    `Preferred date: ${form.get("date")}`,
    `Preferred time: ${form.get("time")}`,
    `Service: ${form.get("service")}`,
    form.get("note") ? `Additional request: ${form.get("note")}` : "",
    "",
    "Please confirm availability. Thank you."
  ].filter(Boolean).join("\n");

  const whatsappUrl =
    `https://wa.me/916394697101?text=${encodeURIComponent(message)}`;

  window.open(whatsappUrl, "_blank", "noopener,noreferrer");

  $("#formFeedback").textContent =
    "WhatsApp opened with your appointment request. Please review and press Send.";
});

const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

$$(".reveal").forEach(element => revealObserver.observe(element));

const lightbox = $("#lightbox");
const lightboxImage = $("#lightboxImage");

function closeLightbox() {
  lightbox.classList.remove("open");
  lightbox.setAttribute("aria-hidden", "true");
  lightboxImage.src = "";
  document.body.style.overflow = "";
}

$$(".gallery-item").forEach(item => {
  item.addEventListener("click", () => {
    lightboxImage.src = item.dataset.image;
    lightboxImage.alt = item.querySelector("img").alt;

    lightbox.classList.add("open");
    lightbox.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  });
});

$("#lightboxClose")?.addEventListener("click", closeLightbox);

lightbox?.addEventListener("click", event => {
  if (event.target === lightbox) closeLightbox();
});

// Close mobile menu when switching to desktop
window.addEventListener("resize", () => {
  if (window.innerWidth > 800) {
    closeMobileMenu();
  }
});
