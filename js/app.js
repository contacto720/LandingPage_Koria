import { KORIA_CONFIG } from './config.js';
import { WhatsAppLinkBuilder } from './WhatsAppLinkBuilder.js';
import { QuickViewModal } from './QuickViewModal.js';
import { CatalogController } from './CatalogController.js';
import { MobileMenuController } from './MobileMenuController.js';
import { HeroCarouselController } from './HeroCarouselController.js';

/**
 * Punto de entrada de la aplicación (Composición e Inyección de Dependencias).
 */
document.addEventListener('DOMContentLoaded', () => {
  const waBuilder = new WhatsAppLinkBuilder(KORIA_CONFIG.whatsappPhone);

  const heroCarousel = new HeroCarouselController({
    containerEl: document.getElementById('hero-carousel'),
    prevBtn: document.getElementById('hero-prev'),
    nextBtn: document.getElementById('hero-next'),
    dotsEl: document.getElementById('hero-dots'),
    captionEl: document.getElementById('hero-caption'),
  });
  heroCarousel.init();

  const magyCarousel = new HeroCarouselController({
    containerEl: document.getElementById('magy-carousel'),
    prevBtn: document.getElementById('magy-prev'),
    nextBtn: document.getElementById('magy-next'),
    dotsEl: document.getElementById('magy-dots'),
    captionEl: document.getElementById('magy-caption'),
    intervalMs: 5500,
  });
  magyCarousel.init();

  const quickViewModal = new QuickViewModal({
    modalEl: document.getElementById('quick-view-modal'),
    waBuilder,
  });

  const catalog = new CatalogController({
    gridEl: document.getElementById('product-grid'),
    filterChips: document.querySelectorAll('.filter-chip'),
    countEl: document.getElementById('catalog-count'),
    products: KORIA_CONFIG.products,
    waBuilder,
    quickViewModal,
  });
  catalog.init();

  const mobileMenu = new MobileMenuController({
    toggleBtn: document.getElementById('mobile-menu-btn'),
    menuEl: document.getElementById('mobile-menu'),
  });
  mobileMenu.init();
});
