(() => {
  const storageKey = 'elektrokonzept-cookie-consent';
  const savedChoice = window.localStorage.getItem(storageKey);
  if (savedChoice) return;

  const banner = document.createElement('aside');
  banner.className = 'cookie-banner';
  banner.setAttribute('role', 'dialog');
  banner.setAttribute('aria-labelledby', 'cookie-title');
  banner.setAttribute('aria-describedby', 'cookie-copy');
  banner.innerHTML = `
    <div class="cookie-banner-copy">
      <span class="cookie-icon" aria-hidden="true">◌</span>
      <div>
        <h2 id="cookie-title">Ihre Privatsphäre ist uns wichtig.</h2>
        <p id="cookie-copy">Wir verwenden nur technisch notwendige Speicherungen, damit diese Website funktioniert. Optionale Marketing- oder Analyse-Cookies werden derzeit nicht eingesetzt.</p>
        <a href="/datenschutz/">Mehr über Datenschutz</a>
      </div>
    </div>
    <div class="cookie-banner-actions">
      <button type="button" class="cookie-button cookie-button-muted" data-cookie-choice="reject">Ablehnen</button>
      <button type="button" class="cookie-button cookie-button-primary" data-cookie-choice="accept">Akzeptieren</button>
    </div>
  `;
  document.body.appendChild(banner);
  requestAnimationFrame(() => banner.classList.add('is-visible'));

  const closeBanner = (choice) => {
    window.localStorage.setItem(storageKey, choice);
    banner.classList.remove('is-visible');
    window.setTimeout(() => banner.remove(), 280);
  };
  banner.querySelectorAll('[data-cookie-choice]').forEach((button) => {
    button.addEventListener('click', () => closeBanner(button.dataset.cookieChoice));
  });
})();
