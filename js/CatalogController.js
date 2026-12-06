/**
 * Controlador de catálogo, tarjetas de categoría, filtrado y disparo de Vista Rápida (SRP + DRY).
 */
export class CatalogController {
  /**
   * @param {Object} options
   * @param {HTMLElement|null} options.gridEl
   * @param {NodeListOf<HTMLElement>} options.filterChips
   * @param {HTMLElement|null} [options.countEl]
   * @param {Array<Object>} options.products
   * @param {import('./WhatsAppLinkBuilder.js').WhatsAppLinkBuilder} options.waBuilder
   * @param {import('./QuickViewModal.js').QuickViewModal} [options.quickViewModal]
   */
  constructor({ gridEl, filterChips, countEl, products, waBuilder, quickViewModal }) {
    this.gridEl = gridEl;
    this.filterChips = filterChips;
    this.countEl = countEl;
    this.products = products;
    this.waBuilder = waBuilder;
    this.quickViewModal = quickViewModal;
  }

  init() {
    this.renderProducts();
    this.bindFilters();
    this.bindCategoryJumps();
  }

  renderProducts() {
    if (!this.gridEl) return;
    this.gridEl.innerHTML = '';

    this.products.forEach((product) => {
      const card = this.createProductCard(product);
      this.gridEl.appendChild(card);
    });

    this.updateCount(this.products.length);
  }

  createProductCard(product) {
    const article = document.createElement('article');
    article.setAttribute('data-category', product.category);
    article.setAttribute('data-component-id', 'card-action');
    article.setAttribute('data-component-type', 'card');
    article.setAttribute('data-component-variant', 'action');
    article.className =
      'product-card h-full bg-surface-container-lowest rounded-lg border border-outline-variant shadow-sm overflow-hidden flex flex-col justify-between';

    const waUrl = this.waBuilder.build(product.waMessage);

    article.innerHTML = `
      <div>
        <button type="button" data-quick-view class="aspect-square bg-surface-container-low p-3 flex items-center justify-center w-full overflow-hidden focus:outline-none group" aria-label="Vista rápida de ${product.title}">
          <img src="${product.image}" alt="${product.alt}" loading="lazy" decoding="async" class="w-full h-full object-contain rounded-md transition-transform duration-300 group-hover:scale-105">
        </button>
        <div class="p-gutter-md flex flex-col gap-1.5">
          <span class="font-mono text-mono-sm text-secondary uppercase" data-design-text-token="mono-sm">${product.categoryLabel}</span>
          <h3 class="font-headline text-title-lg text-on-surface" data-design-text-token="title-lg">${product.title}</h3>
          <p class="font-body text-body-md text-on-surface-variant text-pretty line-clamp-2" data-design-text-token="body-md">
            ${product.description}
          </p>
        </div>
      </div>
      <footer class="px-gutter-md pb-gutter-md flex flex-col gap-2">
        <div class="flex items-center justify-between gap-2 pt-2 border-t border-outline-variant">
          <span class="font-body text-label-sm text-primary" data-design-text-token="label-sm">${product.price}</span>
          <button type="button" data-quick-view class="inline-flex items-center gap-1 px-3 py-1.5 rounded-full border border-outline-variant bg-surface-container-low text-on-surface font-body text-label-sm transition-colors duration-state-change hover:bg-surface-container">
            <span class="material-symbols-outlined text-title-md" aria-hidden="true">visibility</span>
            <span data-design-text-token="label-sm">Vista rápida</span>
          </button>
        </div>
        <a href="${waUrl}" target="_blank" rel="noopener noreferrer" class="w-full inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-full bg-primary text-on-primary font-body text-label-sm transition-colors duration-state-change hover:bg-primary-container">
          <span class="material-symbols-outlined text-title-md" aria-hidden="true">chat</span>
          <span data-design-text-token="label-sm">Pedir por WhatsApp</span>
        </a>
      </footer>
    `;

    article.querySelectorAll('[data-quick-view]').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (this.quickViewModal) {
          this.quickViewModal.open(product);
        }
      });
    });

    return article;
  }

  bindFilters() {
    this.filterChips.forEach((chip) => {
      chip.addEventListener('click', () => {
        const selected = chip.getAttribute('data-filter');
        this.selectCategory(selected);
      });
    });
  }

  bindCategoryJumps() {
    document.querySelectorAll('[data-category-jump]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const selected = btn.getAttribute('data-category-jump');
        this.selectCategory(selected);
        const target = document.getElementById('lista-productos');
        if (target) {
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      });
    });
  }

  selectCategory(selected) {
    const activeChip = Array.from(this.filterChips).find(
      (c) => c.getAttribute('data-filter') === selected
    );
    if (activeChip) {
      this.updateActiveChip(activeChip);
    }
    this.filterCards(selected);
  }

  updateActiveChip(activeChip) {
    this.filterChips.forEach((c) => {
      const isActive = c === activeChip;
      c.setAttribute('aria-pressed', isActive ? 'true' : 'false');
      c.classList.toggle('bg-primary', isActive);
      c.classList.toggle('text-on-primary', isActive);
      c.classList.toggle('bg-surface-container-lowest', !isActive);
      c.classList.toggle('text-on-surface-variant', !isActive);
      c.classList.toggle('border', !isActive);
      c.classList.toggle('border-outline-variant', !isActive);
    });
  }

  filterCards(selected) {
    if (!this.gridEl) return;
    let visible = 0;
    this.gridEl.querySelectorAll('.product-card').forEach((card) => {
      const match = selected === 'all' || card.getAttribute('data-category') === selected;
      card.classList.toggle('hidden', !match);
      if (match) visible += 1;
    });
    this.updateCount(visible);
  }

  updateCount(count) {
    if (this.countEl) {
      this.countEl.textContent = `${count} ${count === 1 ? 'DISEÑO' : 'DISEÑOS'}`;
    }
  }
}
