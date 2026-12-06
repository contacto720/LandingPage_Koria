/**
 * Controlador del menú móvil (SRP).
 */
export class MobileMenuController {
  /**
   * @param {Object} options
   * @param {HTMLElement|null} options.toggleBtn
   * @param {HTMLElement|null} options.menuEl
   */
  constructor({ toggleBtn, menuEl }) {
    this.toggleBtn = toggleBtn;
    this.menuEl = menuEl;
  }

  init() {
    if (!this.toggleBtn || !this.menuEl) return;

    this.toggleBtn.addEventListener('click', () => {
      const isOpen = !this.menuEl.classList.contains('hidden');
      this.menuEl.classList.toggle('hidden');
      this.toggleBtn.setAttribute('aria-expanded', isOpen ? 'false' : 'true');
    });

    this.menuEl.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        this.menuEl.classList.add('hidden');
        this.toggleBtn.setAttribute('aria-expanded', 'false');
      });
    });
  }
}
