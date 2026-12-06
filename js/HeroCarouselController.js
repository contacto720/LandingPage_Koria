/**
 * Controlador del carrusel de portadas del Hero (SRP).
 */
export class HeroCarouselController {
  /**
   * @param {Object} options
   * @param {HTMLElement|null} options.containerEl
   * @param {HTMLElement|null} options.prevBtn
   * @param {HTMLElement|null} options.nextBtn
   * @param {HTMLElement|null} options.dotsEl
   * @param {HTMLElement|null} options.captionEl
   * @param {number} [options.intervalMs=4500]
   */
  constructor({ containerEl, prevBtn, nextBtn, dotsEl, captionEl, intervalMs = 4500 }) {
    this.containerEl = containerEl;
    this.prevBtn = prevBtn;
    this.nextBtn = nextBtn;
    this.dotsEl = dotsEl;
    this.captionEl = captionEl;
    this.intervalMs = intervalMs;
    this.slides = containerEl ? Array.from(containerEl.querySelectorAll('[data-hero-slide]')) : [];
    this.dots = dotsEl ? Array.from(dotsEl.querySelectorAll('[data-hero-dot]')) : [];
    this.currentIndex = 0;
    this.timerId = null;
  }

  init() {
    if (!this.containerEl || this.slides.length === 0) return;

    if (this.prevBtn) {
      this.prevBtn.addEventListener('click', () => {
        this.prev();
        this.restartAutoPlay();
      });
    }

    if (this.nextBtn) {
      this.nextBtn.addEventListener('click', () => {
        this.next();
        this.restartAutoPlay();
      });
    }

    this.dots.forEach((dot, idx) => {
      dot.addEventListener('click', () => {
        this.goTo(idx);
        this.restartAutoPlay();
      });
    });

    this.containerEl.addEventListener('mouseenter', () => this.stopAutoPlay());
    this.containerEl.addEventListener('mouseleave', () => this.startAutoPlay());

    this.goTo(0);
    this.startAutoPlay();
  }

  goTo(index) {
    const total = this.slides.length;
    this.currentIndex = ((index % total) + total) % total;

    this.slides.forEach((slide, idx) => {
      const isActive = idx === this.currentIndex;
      slide.classList.toggle('opacity-100', isActive);
      slide.classList.toggle('opacity-0', !isActive);
      slide.classList.toggle('pointer-events-none', !isActive);
      slide.setAttribute('aria-hidden', isActive ? 'false' : 'true');
    });

    this.dots.forEach((dot, idx) => {
      const isActive = idx === this.currentIndex;
      const bar = dot.querySelector('span') || dot;
      bar.classList.toggle('bg-primary', isActive);
      bar.classList.toggle('w-6', isActive);
      bar.classList.toggle('bg-outline-variant', !isActive);
      bar.classList.toggle('w-2', !isActive);
      dot.setAttribute('aria-current', isActive ? 'true' : 'false');
    });

    const activeSlide = this.slides[this.currentIndex];
    if (this.captionEl && activeSlide) {
      this.captionEl.textContent = activeSlide.getAttribute('data-caption') || '';
    }
  }

  next() {
    this.goTo(this.currentIndex + 1);
  }

  prev() {
    this.goTo(this.currentIndex - 1);
  }

  startAutoPlay() {
    if (this.timerId) return;
    this.timerId = setInterval(() => this.next(), this.intervalMs);
  }

  stopAutoPlay() {
    if (this.timerId) {
      clearInterval(this.timerId);
      this.timerId = null;
    }
  }

  restartAutoPlay() {
    this.stopAutoPlay();
    this.startAutoPlay();
  }
}
