// Hero carousel (home page only)
const slides = [...document.querySelectorAll(".slide")];
const dotsWrap = document.getElementById("carouselDots");

if (slides.length && dotsWrap) {
  let currentSlide = 0;

  slides.forEach((slide, index) => {
    const dot = document.createElement("button");
    dot.className = `dot${index === 0 ? " active" : ""}`;
    dot.type = "button";
    dot.setAttribute("aria-label", `Show hero image ${index + 1}`);
    dot.addEventListener("click", () => showSlide(index));
    dotsWrap.appendChild(dot);
  });

  function showSlide(index) {
    dotsWrap.children[currentSlide].classList.remove("active");
    slides[currentSlide].classList.remove("active");
    currentSlide = (index + slides.length) % slides.length;
    slides[currentSlide].classList.add("active");
    dotsWrap.children[currentSlide].classList.add("active");
  }

  setInterval(() => showSlide(currentSlide + 1), 5200);
}

// Mobile menu
const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.getElementById("navLinks");

if (menuToggle && navLinks) {
  menuToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  });

  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
    });
  });
}

// Active nav link — highlight the current page
const currentPage = location.pathname.split("/").pop() || "index.html";
document.querySelectorAll(".nav-links a").forEach((link) => {
  const href = link.getAttribute("href");
  if (!href) return;
  const page = href.split("#")[0].split("/").pop();
  if (page === currentPage || (currentPage === "" && page === "index.html")) {
    link.setAttribute("aria-current", "page");
  }
});

// WhatsApp enquiry form
const whatsappForm = document.getElementById("whatsappForm");
if (whatsappForm) {
  whatsappForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const message = [
      "Hello The Kellyn School, I would like to make an enquiry.",
      "",
      `Parent name: ${data.get("parent-name") || ""}`,
      `Phone number: ${data.get("phone") || ""}`,
      `Email address: ${data.get("email") || "Not provided"}`,
      `Programme: ${data.get("programme") || ""}`,
      `Message: ${data.get("message") || "Not provided"}`
    ].join("\n");
    window.open(`https://wa.me/254721868276?text=${encodeURIComponent(message)}`, "_blank", "noopener");
  });
}

// Scroll reveal
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.16 });

document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));

// Copyright year
const yearEl = document.getElementById("year");
if (yearEl) yearEl.textContent = new Date().getFullYear();

// FAQ accordion
document.querySelectorAll(".faq-item").forEach((item) => {
  const question = item.querySelector(".faq-question");
  if (!question) return;
  question.addEventListener("click", () => {
    const isOpen = item.classList.toggle("open");
    question.setAttribute("aria-expanded", String(isOpen));
  });
});
