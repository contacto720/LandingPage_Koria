/**
 * Responsabilidad única (SRP): Gestionar el modal de Vista Rápida (Quick View)
 * sin checkout ni carrito, derivando 100% a WhatsApp.
 */
export class QuickViewModal {
  /**
   * @param {Object} options
   * @param {HTMLElement|null} options.modalEl
   * @param {import('./WhatsAppLinkBuilder.js').WhatsAppLinkBuilder} options.waBuilder
   */
  constructor({ modalEl, waBuilder }) {
    this.modalEl = modalEl;
    this.waBuilder = waBuilder;
    this.closeBtn = modalEl ? modalEl.querySelector('[data-modal-close]') : null;
    this.backdropEl = modalEl ? modalEl.querySelector('[data-modal-backdrop]') : null;
    this.bindEvents();
  }

  bindEvents() {
    if (!this.modalEl) return;

    if (this.closeBtn) {
      this.closeBtn.addEventListener('click', () => this.close());
    }
    if (this.backdropEl) {
      this.backdropEl.addEventListener('click', () => this.close());
    }
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !this.modalEl.classList.contains('hidden')) {
        this.close();
      }
    });
  }

  /**
   * Abre el modal con los datos del producto seleccionado.
   * @param {Object} product
   */
  open(product) {
    if (!this.modalEl) return;

    const imgEl = this.modalEl.querySelector('[data-qv-image]');
    const catEl = this.modalEl.querySelector('[data-qv-category]');
    const titleEl = this.modalEl.querySelector('[data-qv-title]');
    const priceEl = this.modalEl.querySelector('[data-qv-price]');
    const descEl = this.modalEl.querySelector('[data-qv-description]');
    const matEl = this.modalEl.querySelector('[data-qv-materials]');
    const dimEl = this.modalEl.querySelector('[data-qv-dimensions]');
    const colEl = this.modalEl.querySelector('[data-qv-colors]');
    const timeEl = this.modalEl.querySelector('[data-qv-time]');
    const waBtn = this.modalEl.querySelector('[data-qv-wa]');

    if (imgEl) {
      imgEl.src = product.image;
      imgEl.alt = product.alt;
      imgEl.className = 'w-full max-h-[420px] object-contain rounded-lg';
    }
    if (catEl) catEl.textContent = product.categoryLabel;
    if (titleEl) titleEl.textContent = product.title;
    if (priceEl) priceEl.textContent = product.price;
    if (descEl) descEl.textContent = product.description;
    if (matEl) matEl.textContent = product.materials;
    if (dimEl) dimEl.textContent = product.dimensions;
    if (colEl) colEl.textContent = Array.isArray(product.colors) ? product.colors.join(' · ') : '';
    if (timeEl) timeEl.textContent = product.productionTime;
    if (waBtn) waBtn.href = this.waBuilder.build(product.waMessage);

    this.modalEl.classList.remove('hidden');
    document.body.classList.add('overflow-hidden');
  }

  close() {
    if (!this.modalEl) return;
    this.modalEl.classList.add('hidden');
    document.body.classList.remove('overflow-hidden');
  }
}
