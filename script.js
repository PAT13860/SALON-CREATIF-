  // =======================
// SCRIPT.JS 
// =======================

// -----------------------
// 1. BANDEAU COOKIES
// -----------------------
const cookieBanner = document.querySelector(".cookie-banner");
const acceptCookies = document.querySelector("#acceptCookies");
const refuseCookies = document.querySelector("#refuseCookies");
const manageCookiesBtn = document.querySelector("#manageCookiesBtn");

// Vérifie si le choix est déjà enregistré
if (!localStorage.getItem("cookiesChoice")) {
  cookieBanner.style.display = "flex";
}

// Accepter
if (acceptCookies) {
  acceptCookies.addEventListener("click", () => {
    localStorage.setItem("cookiesChoice", "accepted");
    cookieBanner.style.display = "none";
  });
}

// Refuser
if (refuseCookies) {
  refuseCookies.addEventListener("click", () => {
    localStorage.setItem("cookiesChoice", "refused");
    cookieBanner.style.display = "none";
  });
}

// Gérer les cookies : réaffiche le bandeau
if (manageCookiesBtn) {
  manageCookiesBtn.addEventListener("click", () => {
    cookieBanner.style.display = "flex";
  });
}

// -----------------------
// 2. SLIDER / CARROUSEL
// -----------------------
(function () {
  const slides = [...document.querySelectorAll('.slider .slide')];
  if (!slides.length) return; // Protection sans bloquer tout le script

  slides.forEach((s, i) => {
    s.style.transform = `translateX(${i * 100}%)`;
  });

  let index = 0;
  setInterval(() => {
    index = (index + 1) % slides.length;
    slides.forEach((s, j) => {
      s.style.transform = `translateX(${(j - index) * 100}%)`;
    });
  }, 4500);
})();

// -----------------------
// 3. MENU BURGER
// -----------------------
const burger = document.querySelector('.burger');
const navLinks = document.querySelector('.nav-links');

if (burger && navLinks) {
  burger.addEventListener('click', () => {
    navLinks.classList.toggle('nav-active');
    burger.classList.toggle('toggle');
  });
}

// -----------------------
// 4. ANIMATION PARALLAXE
// -----------------------
window.addEventListener('scroll', () => {
  const parallax = document.querySelector('.parallax');
  if (parallax) {
    let offset = window.scrollY;
    parallax.style.backgroundPositionY = offset * 0.5 + 'px';
  }
});

// -----------------------
// 5. ANIMATIONS DOUCES AU SCROLL
// -----------------------
const revealElements = document.querySelectorAll('.reveal');

const revealOnScroll = () => {
  const triggerBottom = window.innerHeight * 0.85;
  revealElements.forEach((el) => {
    const boxTop = el.getBoundingClientRect().top;
    if (boxTop < triggerBottom) {
      el.classList.add('active');
    }
  });
};

window.addEventListener('scroll', revealOnScroll);
revealOnScroll();