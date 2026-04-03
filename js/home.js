/* ============================================================
   ELDAN COMPANY LTD — Homepage JavaScript
   Handles: Hero parallax, project carousel, certifications marquee duplicate
   ============================================================ */

(function() {
  'use strict';

  /* ── Hero Slider & Parallax ── */
  const heroSlider = document.getElementById('hero-slider');
  if (heroSlider) {
    // Parallax
    window.addEventListener('scroll', () => {
      const scrolled = window.scrollY;
      heroSlider.style.transform = `translateY(${scrolled * 0.3}px)`;
    }, { passive: true });

    // Slider
    const slides = heroSlider.querySelectorAll('.hero-slide');
    if (slides.length > 1) {
      let currentSlide = 0;
      setInterval(() => {
        slides[currentSlide].classList.remove('active');
        currentSlide = (currentSlide + 1) % slides.length;
        slides[currentSlide].classList.add('active');
      }, 5000);
    }
  }

  /* ── Duplicate certifications for seamless marquee ── */
  const certsTrack = document.querySelector('.certs-track');
  if (certsTrack) {
    const clone = certsTrack.cloneNode(true);
    clone.setAttribute('aria-hidden', 'true');
    certsTrack.parentElement.appendChild(clone);
  }

  /* ── Project Carousel ── */
  const carouselTrack = document.getElementById('project-carousel-track');
  if (carouselTrack) {
    const cards = carouselTrack.querySelectorAll('.project-card');
    const dots = document.querySelectorAll('.carousel-dot');
    const total = cards.length;
    let current = 0;
    let itemsToShow = getItemsToShow();
    let maxIndex = Math.max(0, total - itemsToShow);

    function getItemsToShow() {
      if (window.innerWidth < 768) return 1;
      if (window.innerWidth < 1024) return 2;
      return 3;
    }

    function getCardWidth() {
      if (!cards[0]) return 0;
      const card = cards[0];
      const style = window.getComputedStyle(carouselTrack);
      const gap = parseFloat(style.gap) || 24;
      return card.offsetWidth + gap;
    }

    function goTo(index) {
      itemsToShow = getItemsToShow();
      maxIndex = Math.max(0, total - itemsToShow);
      current = Math.max(0, Math.min(index, maxIndex));
      const offset = current * getCardWidth();
      carouselTrack.style.transform = `translateX(-${offset}px)`;
      dots.forEach((dot, i) => dot.classList.toggle('active', i === current));
    }

    dots.forEach((dot, i) => dot.addEventListener('click', () => goTo(i)));

    const prevBtn = document.getElementById('carousel-prev');
    const nextBtn = document.getElementById('carousel-next');
    if (prevBtn) prevBtn.addEventListener('click', () => goTo(current - 1));
    if (nextBtn) nextBtn.addEventListener('click', () => goTo(current + 1));

    // Keyboard support
    carouselTrack.addEventListener('keydown', e => {
      if (e.key === 'ArrowLeft') goTo(current - 1);
      if (e.key === 'ArrowRight') goTo(current + 1);
    });

    // Touch swipe
    let touchStartX = 0;
    carouselTrack.addEventListener('touchstart', e => { touchStartX = e.touches[0].clientX; }, { passive: true });
    carouselTrack.addEventListener('touchend', e => {
      const diff = touchStartX - e.changedTouches[0].clientX;
      if (Math.abs(diff) > 50) goTo(diff > 0 ? current + 1 : current - 1);
    }, { passive: true });

    window.addEventListener('resize', () => { goTo(0); }, { passive: true });
    goTo(0);
  }

})();
