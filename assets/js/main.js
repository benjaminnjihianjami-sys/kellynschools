const slides = [...document.querySelectorAll(".slide")];
    const dotsWrap = document.getElementById("carouselDots");
    const menuToggle = document.querySelector(".menu-toggle");
    const navLinks = document.getElementById("navLinks");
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

    document.getElementById("whatsappForm").addEventListener("submit", (event) => {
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

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.16 });

    document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
    document.getElementById("year").textContent = new Date().getFullYear();
