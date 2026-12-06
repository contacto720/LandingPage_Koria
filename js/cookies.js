(() => {
  const key = 'koria-cookie-preferences-v1';
  const valid = value => typeof value?.analytics === 'boolean' && typeof value?.ads === 'boolean';
  let choice = null;
  try {
    const raw = localStorage.getItem(key);
    const parsed = raw ? JSON.parse(raw) : null;
    if (valid(parsed)) choice = parsed;
  } catch (_) {}
  window.KoriaCookies = { get: () => choice };

  const panel = document.createElement('section');
  panel.className = 'cookie-panel';
  panel.hidden = Boolean(choice);
  panel.setAttribute('aria-labelledby', 'cookie-title');
  panel.innerHTML = `
    <h2 id="cookie-title">Tú eliges qué compartir</h2>
    <p>Las cookies guardan pequeños datos en tu navegador. Con tu permiso, medimos visitas y anuncios. Puedes seguir navegando si rechazas las opcionales.</p>
    <div class="cookie-options" hidden>
      <label><input type="checkbox" name="analytics"> Analítica · Google Analytics 4</label>
      <label><input type="checkbox" name="ads"> Publicidad · Meta Pixel</label>
      <button type="button" data-save>Guardar preferencias</button>
    </div>
    <div class="cookie-actions">
      <button type="button" data-accept>Aceptar todas</button>
      <button type="button" data-reject>Rechazar opcionales</button>
      <button type="button" data-config aria-expanded="false">Configurar</button>
    </div>
    <details><summary>¿Cómo funcionan las cookies?</summary>
      <div style="display:flex;align-items:center;gap:12px;margin-top:10px;padding:10px;border-radius:10px;background:#f6f3ec;border:1px solid #d4c4b4;">
        <img src="./images/smkp/cube-face-somos-oficial.png" loading="lazy" width="72" height="72" style="width:64px;height:64px;object-fit:contain;margin:0;border-radius:8px;background:#fff;padding:4px;" alt="Somos Marketing Perú E.I.R.L.">
        <p style="margin:0;font-size:0.85rem;color:#504539;"><strong>Koria Joyas y Accesorios · Tecnología por Somos Marketing Perú E.I.R.L.</strong><br>Analítica mide qué páginas se visitan y Publicidad mide clics de anuncios. Ambas son opcionales.</p>
      </div>
    </details>`;
  document.body.append(panel);

  const opener = document.createElement('button');
  opener.type = 'button';
  opener.className = 'cookie-reopen';
  opener.textContent = 'Preferencias de cookies';
  (document.querySelector('footer > div') || document.querySelector('footer') || document.body).append(opener);

  const options = panel.querySelector('.cookie-options');
  const config = panel.querySelector('[data-config]');
  const analytics = panel.querySelector('[name=analytics]');
  const ads = panel.querySelector('[name=ads]');

  function cleanupTrackers(next) {
    if (!next.ads && window.fbq) {
      window.fbq('consent', 'revoke');
    }
    for (const cookie of document.cookie.split(';')) {
      const name = cookie.split('=')[0].trim();
      if ((!next.analytics && /^_ga(?:_|$)/.test(name)) || (!next.ads && /^_(fbp|fbc)$/.test(name))) {
        document.cookie = name + '=; Max-Age=0; Path=/';
      }
    }
  }

  function save(next) {
    const revoked = (choice?.analytics && !next.analytics) || (choice?.ads && !next.ads);
    choice = next;
    let stored = false;
    try {
      localStorage.setItem(key, JSON.stringify(next));
      stored = true;
    } catch (_) {}
    panel.hidden = true;
    opener.focus({ preventScroll: true });
    cleanupTrackers(next);
    if (revoked && stored) {
      location.reload();
      return;
    }
    window.dispatchEvent(new CustomEvent('koria:cookie-choice', { detail: next }));
  }

  function configure(open) {
    options.hidden = !open;
    config.setAttribute('aria-expanded', String(open));
  }

  config.addEventListener('click', () => configure(options.hidden));
  opener.addEventListener('click', () => {
    analytics.checked = Boolean(choice?.analytics);
    ads.checked = Boolean(choice?.ads);
    panel.hidden = false;
    configure(true);
    analytics.focus();
  });
  panel.querySelector('[data-accept]').onclick = () => save({ analytics: true, ads: true });
  panel.querySelector('[data-reject]').onclick = () => save({ analytics: false, ads: false });
  panel.querySelector('[data-save]').onclick = () => save({ analytics: analytics.checked, ads: ads.checked });
})();
