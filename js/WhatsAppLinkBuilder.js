/**
 * Responsabilidad única (SRP): Construir enlaces seguros de WhatsApp.
 */
export class WhatsAppLinkBuilder {
  /**
   * @param {string} phone Número en formato internacional sin '+'
   */
  constructor(phone) {
    this.phone = phone;
  }

  /**
   * @param {string} message Mensaje a prellenar
   * @returns {string} URL de WhatsApp
   */
  build(message) {
    return `https://wa.me/${this.phone}?text=${encodeURIComponent(message)}`;
  }
}
