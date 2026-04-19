/* ==============================
   DIGIT GLOBAL · VAAKYA AI
   Interactive JavaScript
============================== */

// ---- Navbar Scroll ----
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  if (window.scrollY > 40) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
  // Back to top
  const btt = document.getElementById('backToTop');
  if (window.scrollY > 400) {
    btt.classList.add('visible');
  } else {
    btt.classList.remove('visible');
  }
});

// ---- Hamburger Menu ----
const hamburger = document.getElementById('hamburger');
const navLinks  = document.getElementById('navLinks');
hamburger.addEventListener('click', () => {
  navLinks.classList.toggle('open');
});
// Close on link click
navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => navLinks.classList.remove('open'));
});

// ---- Back To Top ----
document.getElementById('backToTop').addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

// ---- Intersection Observer for Fade-Up ----
const fadeEls = document.querySelectorAll('.fade-up');
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, {
  threshold: 0.1,
  rootMargin: '0px 0px -60px 0px'
});
fadeEls.forEach(el => observer.observe(el));

// ---- Carousel ----
const slides    = document.querySelectorAll('.carousel-slide');
const dots      = document.querySelectorAll('.dot');
const prevBtn   = document.getElementById('prevBtn');
const nextBtn   = document.getElementById('nextBtn');
let currentSlide = 0;
let autoplayInterval;

function goToSlide(index) {
  slides[currentSlide].classList.remove('active');
  dots[currentSlide].classList.remove('active');
  currentSlide = (index + slides.length) % slides.length;
  slides[currentSlide].classList.add('active');
  dots[currentSlide].classList.add('active');
}

function startAutoplay() {
  autoplayInterval = setInterval(() => goToSlide(currentSlide + 1), 4500);
}
function stopAutoplay() {
  clearInterval(autoplayInterval);
}

prevBtn.addEventListener('click', () => { stopAutoplay(); goToSlide(currentSlide - 1); startAutoplay(); });
nextBtn.addEventListener('click', () => { stopAutoplay(); goToSlide(currentSlide + 1); startAutoplay(); });

dots.forEach((dot, i) => {
  dot.addEventListener('click', () => { stopAutoplay(); goToSlide(i); startAutoplay(); });
});

// Touch swipe on carousel
const carouselWrapper = document.querySelector('.carousel-wrapper');
let touchStartX = 0;
carouselWrapper.addEventListener('touchstart', e => { touchStartX = e.touches[0].clientX; }, { passive: true });
carouselWrapper.addEventListener('touchend', e => {
  const dx = e.changedTouches[0].clientX - touchStartX;
  if (Math.abs(dx) > 40) {
    stopAutoplay();
    goToSlide(dx < 0 ? currentSlide + 1 : currentSlide - 1);
    startAutoplay();
  }
}, { passive: true });

startAutoplay();

// ---- Active Nav Link on Scroll ----
const sections = document.querySelectorAll('section[id]');
const navAnchors = document.querySelectorAll('.nav-links a');

const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      navAnchors.forEach(a => a.classList.remove('active-link'));
      const match = document.querySelector(`.nav-links a[href="#${entry.target.id}"]`);
      if (match) match.classList.add('active-link');
    }
  });
}, { threshold: 0.35 });

sections.forEach(section => sectionObserver.observe(section));

// ---- Smooth Waveform Animation effect on hero stat numbers ----
function animateValue(el, start, end, duration) {
  let startTime = null;
  const update = (time) => {
    if (!startTime) startTime = time;
    const progress = Math.min((time - startTime) / duration, 1);
    el.textContent = Math.floor(progress * (end - start) + start);
    if (progress < 1) requestAnimationFrame(update);
    else el.textContent = end;
  };
  requestAnimationFrame(update);
}

const statNumbers = document.querySelectorAll('.stat-number');
const statObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const el = entry.target;
      const text = el.textContent.replace(/\D/g, '');
      const val = parseInt(text, 10);
      if (!isNaN(val) && val > 0) {
        const suffix = el.textContent.includes('+') ? '+' : (el.textContent.includes('/') ? '/7' : '');
        el.textContent = '0' + suffix;
        const originalEnd = el.textContent;
        animateValue(el, 0, val, 1200);
        setTimeout(() => { el.textContent = val + suffix; }, 1210);
      }
      statObserver.unobserve(el);
    }
  });
}, { threshold: 1 });
statNumbers.forEach(el => statObserver.observe(el));

// ---- Add active link style ----
const style = document.createElement('style');
style.textContent = `
  .nav-links a.active-link {
    color: var(--blue-600);
    background: var(--blue-50);
  }
`;
document.head.appendChild(style);

console.log('%c DIGIT Global · Vaakya AI 🎙️', 'color: #2563eb; font-size: 18px; font-weight: bold;');
console.log('%c Your Business. Your Language. Fully Automated.', 'color: #0ea5e9; font-size: 13px;');
