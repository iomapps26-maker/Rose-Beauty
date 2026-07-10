/* =====================================================
   ROSÉ AURUM — Luxury Beauty Lounge — script.js
===================================================== */

document.addEventListener('DOMContentLoaded', function () {

  /* ---------- PRELOADER ---------- */
  const preloader = document.getElementById('preloader');
  window.addEventListener('load', () => {
    setTimeout(() => preloader.classList.add('hide'), 500);
  });
  // Fallback in case 'load' is delayed by slow external assets
  setTimeout(() => preloader && preloader.classList.add('hide'), 3500);

  /* ---------- AOS INIT ---------- */
  if (window.AOS) {
    AOS.init({ duration: 800, once: true, offset: 80 });
  }

  /* ---------- STICKY HEADER ---------- */
  const header = document.getElementById('mainHeader');
  function handleHeaderScroll() {
    if (window.scrollY > 60) header.classList.add('scrolled');
    else header.classList.remove('scrolled');
  }
  window.addEventListener('scroll', handleHeaderScroll);
  handleHeaderScroll();

  /* ---------- CUSTOM CURSOR ---------- */
  const cursorDot = document.querySelector('.cursor-dot');
  const cursorRing = document.querySelector('.cursor-ring');
  if (cursorDot && cursorRing && window.matchMedia('(min-width:992px)').matches) {
    let mouseX = 0, mouseY = 0, ringX = 0, ringY = 0;
    document.addEventListener('mousemove', (e) => {
      mouseX = e.clientX; mouseY = e.clientY;
      cursorDot.style.left = mouseX + 'px';
      cursorDot.style.top = mouseY + 'px';
    });
    (function animateRing() {
      ringX += (mouseX - ringX) * 0.18;
      ringY += (mouseY - ringY) * 0.18;
      cursorRing.style.left = ringX + 'px';
      cursorRing.style.top = ringY + 'px';
      requestAnimationFrame(animateRing);
    })();
    document.querySelectorAll('a, button, .service-card, .gallery-item, .why-card').forEach(el => {
      el.addEventListener('mouseenter', () => cursorRing.classList.add('grow'));
      el.addEventListener('mouseleave', () => cursorRing.classList.remove('grow'));
    });
  }

  /* ---------- GSAP (reserved for future enhancements) ---------- */
  // Hero entrance now handled by pure CSS (.hero-anim) so it always renders
  // correctly even if this script or the GSAP CDN is slow to load.

  /* ---------- HERO SLIDER (vanilla JS, no external dependency) ---------- */
  const heroSlides = document.querySelectorAll('.hero-slide');
  const heroDots = document.querySelectorAll('.hero-dot');
  let heroIndex = 0;
  function showHeroSlide(i) {
    heroSlides.forEach(s => s.classList.remove('active'));
    heroDots.forEach(d => d.classList.remove('active'));
    heroSlides[i].classList.add('active');
    heroDots[i].classList.add('active');
    heroIndex = i;
  }
  if (heroSlides.length) {
    setInterval(() => showHeroSlide((heroIndex + 1) % heroSlides.length), 5000);
    heroDots.forEach(dot => {
      dot.addEventListener('click', () => showHeroSlide(parseInt(dot.getAttribute('data-slide'), 10)));
    });
  }

  /* ---------- TESTIMONIALS SWIPER ---------- */
  if (window.Swiper) {
    new Swiper('.testimonialSwiper', {
      loop: true,
      autoplay: { delay: 5000, disableOnInteraction: false },
      pagination: { el: '.swiper-pagination', clickable: true },
      speed: 800,
    });
  }

  /* ---------- ANIMATED COUNTERS ---------- */
  const counters = document.querySelectorAll('.counter');
  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        const target = parseInt(el.getAttribute('data-target'), 10);
        let count = 0;
        const step = Math.max(target / 80, 1);
        const tick = () => {
          count += step;
          if (count < target) {
            el.textContent = Math.floor(count);
            requestAnimationFrame(tick);
          } else {
            el.textContent = target;
          }
        };
        tick();
        counterObserver.unobserve(el);
      }
    });
  }, { threshold: 0.5 });
  counters.forEach(c => counterObserver.observe(c));

  /* ---------- THREAD DIVIDER DRAW-ON-SCROLL ---------- */
  const threadPaths = document.querySelectorAll('.thread-path');
  const threadObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('drawn');
        threadObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.3 });
  threadPaths.forEach(p => threadObserver.observe(p));

  /* ---------- RIPPLE BUTTON EFFECT ---------- */
  document.querySelectorAll('.ripple').forEach(btn => {
    btn.addEventListener('click', function (e) {
      const rect = this.getBoundingClientRect();
      const circle = document.createElement('span');
      const size = Math.max(rect.width, rect.height);
      circle.style.width = circle.style.height = size + 'px';
      circle.style.left = (e.clientX - rect.left - size / 2) + 'px';
      circle.style.top = (e.clientY - rect.top - size / 2) + 'px';
      circle.classList.add('ripple-effect');
      this.appendChild(circle);
      setTimeout(() => circle.remove(), 650);
    });
  });

  /* ---------- LIGHTBOX GALLERY ---------- */
  const lightboxModal = document.getElementById('lightboxModal');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxClose = document.getElementById('lightboxClose');
  document.querySelectorAll('[data-lightbox]').forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      lightboxImg.src = link.getAttribute('href');
      lightboxModal.classList.add('active');
    });
  });
  function closeLightbox() { lightboxModal.classList.remove('active'); lightboxImg.src = ''; }
  lightboxClose.addEventListener('click', closeLightbox);
  lightboxModal.addEventListener('click', (e) => { if (e.target === lightboxModal) closeLightbox(); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeLightbox(); });

  /* ---------- BACK TO TOP ---------- */
  const backToTop = document.getElementById('backToTop');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 500) backToTop.classList.add('show');
    else backToTop.classList.remove('show');
  });
  backToTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

  /* ---------- APPOINTMENT FORM ---------- */
  const appointmentForm = document.getElementById('appointmentForm');
  const formSuccess = document.getElementById('formSuccess');
  if (appointmentForm) {
    appointmentForm.addEventListener('submit', function (e) {
      e.preventDefault();
      formSuccess.classList.add('show');
      appointmentForm.reset();
      setTimeout(() => formSuccess.classList.remove('show'), 6000);
    });
  }

  /* ---------- NEWSLETTER FORM ---------- */
  const newsletterForm = document.getElementById('newsletterForm');
  const newsletterSuccess = document.getElementById('newsletterSuccess');
  if (newsletterForm) {
    newsletterForm.addEventListener('submit', function (e) {
      e.preventDefault();
      newsletterSuccess.classList.add('show');
      newsletterForm.reset();
      setTimeout(() => newsletterSuccess.classList.remove('show'), 5000);
    });
  }

  /* ---------- FOOTER YEAR ---------- */
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ---------- CLOSE MOBILE MENU ON LINK CLICK ---------- */
  const navMenu = document.getElementById('navMenu');
  document.querySelectorAll('#navMenu .nav-link, #navMenu .btn').forEach(link => {
    link.addEventListener('click', () => {
      if (navMenu.classList.contains('show') && window.bootstrap) {
        const bsCollapse = bootstrap.Collapse.getOrCreateInstance(navMenu);
        bsCollapse.hide();
      }
    });
  });

});
