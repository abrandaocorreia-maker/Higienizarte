// WhatsApp comercial da Higienizarte
const WHATSAPP_NUMBER = "5521975833386";
const WHATSAPP_MESSAGE = "Olá! Conheci a Higienizarte pelo site e gostaria de solicitar um orçamento.";
const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`;

document.querySelectorAll("[data-whatsapp]").forEach((link) => {
  link.href = whatsappUrl;
  link.target = "_blank";
  link.rel = "noopener noreferrer";
});

const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");

menuToggle.addEventListener("click", () => {
  const isOpen = mainNav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Fechar menu" : "Abrir menu");
});

mainNav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    mainNav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

document.getElementById("year").textContent = new Date().getFullYear();

// Carrossel principal: troca automática e controles manuais.
const slides = Array.from(document.querySelectorAll(".carousel-slide"));
const dots = Array.from(document.querySelectorAll(".carousel-dot"));
const previousButton = document.querySelector(".carousel-prev");
const nextButton = document.querySelector(".carousel-next");
const carousel = document.querySelector(".hero-carousel");
let activeSlide = 0;
let carouselTimer;

function showSlide(index) {
  activeSlide = (index + slides.length) % slides.length;
  slides.forEach((slide, i) => slide.classList.toggle("is-active", i === activeSlide));
  dots.forEach((dot, i) => {
    dot.classList.toggle("is-active", i === activeSlide);
    if (i === activeSlide) dot.setAttribute("aria-current", "true");
    else dot.removeAttribute("aria-current");
  });
}

function restartCarousel() {
  window.clearInterval(carouselTimer);
  carouselTimer = window.setInterval(() => showSlide(activeSlide + 1), 5000);
}

previousButton.addEventListener("click", () => {
  showSlide(activeSlide - 1);
  restartCarousel();
});

nextButton.addEventListener("click", () => {
  showSlide(activeSlide + 1);
  restartCarousel();
});

dots.forEach((dot, index) => {
  dot.addEventListener("click", () => {
    showSlide(index);
    restartCarousel();
  });
});

carousel.addEventListener("mouseenter", () => window.clearInterval(carouselTimer));
carousel.addEventListener("mouseleave", restartCarousel);
carousel.addEventListener("focusin", () => window.clearInterval(carouselTimer));
carousel.addEventListener("focusout", restartCarousel);
restartCarousel();
