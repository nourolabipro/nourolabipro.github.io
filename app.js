const serviceCards = [...document.querySelectorAll('.secondary-services .service-card:nth-child(n+5)')];
const serviceFilters = document.querySelectorAll('.service-filter');
const serviceCategories = ['sicherheit', 'energie', 'technik', 'technik', 'sicherheit', 'energie', 'technik', 'technik', 'technik'];
serviceCards.forEach((card, index) => { card.dataset.category = serviceCategories[index] || 'technik'; });
serviceFilters.forEach((filter) => {
  filter.addEventListener('click', () => {
    serviceFilters.forEach((item) => item.classList.toggle('is-active', item === filter));
    const selected = filter.dataset.filter;
    serviceCards.forEach((card, index) => {
      const visible = selected === 'all' || card.dataset.category === selected;
      card.classList.toggle('is-filtered-out', !visible);
      if (visible) {
        card.style.animation = 'none';
        requestAnimationFrame(() => { card.style.animation = `pageEnter .45s ease ${Math.min(index * 0.04, 0.25)}s both`; });
      }
    });
  });
});

const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const heroVisual = document.querySelector('.hero-visual');
if (!prefersReducedMotion && heroVisual && window.matchMedia('(min-width: 901px)').matches) {
  window.addEventListener('scroll', () => {
    const bounds = heroVisual.getBoundingClientRect();
    if (bounds.bottom > 0 && bounds.top < window.innerHeight) {
      const offset = (window.innerHeight / 2 - (bounds.top + bounds.height / 2)) * 0.045;
      heroVisual.style.transform = `translateY(${offset}px)`;
    }
  }, { passive: true });
}

document.body.classList.add('page-enter');
document.querySelectorAll('a[href^="/leistungen/"]').forEach((link) => {
  link.addEventListener('click', (event) => {
    const destination = link.getAttribute('href');
    if (!destination || prefersReducedMotion) return;
    event.preventDefault();
    document.body.classList.remove('page-enter');
    document.body.style.opacity = '0';
    document.body.style.transform = 'translateY(7px)';
    document.body.style.transition = 'opacity .25s ease, transform .25s ease';
    window.setTimeout(() => { window.location.href = destination; }, 230);
  });
});

// Service CTAs preselect the requested service in the appointment form.
const serviceSelect = document.querySelector('#appointment-form select[name="service"]');
const serviceAliases = [
  ['Photovoltaik', 'Photovoltaik'],
  ['Smart Home', 'Smart Home'],
  ['Wallbox', 'Wallbox & E-Mobilität'],
  ['E-Mobilität', 'Wallbox & E-Mobilität'],
  ['Elektroinstallation', 'Elektroinstallation'],
  ['Prüfung', 'Prüfung & Wartung'],
  ['Wartung', 'Prüfung & Wartung'],
  ['Sprechanlage', 'Sprechanlage'],
  ['Überwachungskamera', 'Überwachungskamera'],
  ['Netzwerktechnik', 'Netzwerktechnik'],
  ['Kundendienst', 'Kundendienst'],
  ['Beleuchtung', 'Beleuchtung'],
  ['Messung', 'Messung'],
  ['KNX', 'KNX Gebäudeautomation'],
  ['Siemens LOGO', 'Siemens LOGO']
];
document.querySelectorAll('a[href="#termin"]').forEach((link) => {
  link.addEventListener('click', () => {
    if (!serviceSelect) return;
    const source = link.closest('article, section')?.innerText || '';
    const match = serviceAliases.find(([needle]) => source.includes(needle));
    if (match) serviceSelect.value = match[1];
  });
});

// Lightweight 3D depth effect for cards; disabled automatically for reduced motion.
if (!prefersReducedMotion && window.matchMedia('(pointer: fine)').matches) {
  document.querySelectorAll('.service-card-photo, .service-feature, .gallery-item, .testimonial-card').forEach((card) => {
    card.addEventListener('pointermove', (event) => {
      const rect = card.getBoundingClientRect();
      const rotateX = ((event.clientY - rect.top) / rect.height - 0.5) * -3.5;
      const rotateY = ((event.clientX - rect.left) / rect.width - 0.5) * 4;
      card.style.setProperty('--tilt-x', `${rotateX.toFixed(2)}deg`);
      card.style.setProperty('--tilt-y', `${rotateY.toFixed(2)}deg`);
      card.classList.add('is-tilting');
    });
    card.addEventListener('pointerleave', () => {
      card.style.removeProperty('--tilt-x');
      card.style.removeProperty('--tilt-y');
      card.classList.remove('is-tilting');
    });
  });
}


// Premium scroll and pointer interactions across the remaining sections.
const scrollProgress = document.querySelector('.scroll-progress span');
const revealItems = document.querySelectorAll('.reveal, .section-heading, .intro-content, .work-inner, .appointment-intro, .appointment-form, .contact-grid');
if (revealItems.length && 'IntersectionObserver' in window) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('is-visible');
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -7% 0px' });
  revealItems.forEach((item) => revealObserver.observe(item));
}

let scrollTick = false;
const updateScrollEffects = () => {
  const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
  if (scrollProgress) scrollProgress.style.width = `${maxScroll > 0 ? (window.scrollY / maxScroll) * 100 : 0}%`;
  document.body.style.setProperty('--scroll-y', `${window.scrollY}px`);
  scrollTick = false;
};
window.addEventListener('scroll', () => {
  if (!scrollTick) {
    window.requestAnimationFrame(updateScrollEffects);
    scrollTick = true;
  }
}, { passive: true });
updateScrollEffects();

if (!prefersReducedMotion && window.matchMedia('(pointer: fine)').matches) {
  document.querySelectorAll('.service-feature-media, .gallery-item img, .service-card-photo img').forEach((media) => {
    const parent = media.closest('.service-feature-media, .gallery-item, .service-card-photo');
    if (!parent) return;
    parent.addEventListener('pointermove', (event) => {
      const rect = parent.getBoundingClientRect();
      const x = ((event.clientX - rect.left) / rect.width - 0.5) * 10;
      const y = ((event.clientY - rect.top) / rect.height - 0.5) * 8;
      media.style.setProperty('--image-shift-x', `${x.toFixed(2)}px`);
      media.style.setProperty('--image-shift-y', `${y.toFixed(2)}px`);
    });
    parent.addEventListener('pointerleave', () => {
      media.style.removeProperty('--image-shift-x');
      media.style.removeProperty('--image-shift-y');
    });
  });

  document.querySelectorAll('.button-primary, .header-cta, .button-outline, .feature-link').forEach((button) => {
    button.addEventListener('pointermove', (event) => {
      const rect = button.getBoundingClientRect();
      const x = ((event.clientX - rect.left) / rect.width - 0.5) * 5;
      const y = ((event.clientY - rect.top) / rect.height - 0.5) * 5;
      button.style.setProperty('--magnet-x', `${x.toFixed(2)}px`);
      button.style.setProperty('--magnet-y', `${y.toFixed(2)}px`);
    });
    button.addEventListener('pointerleave', () => {
      button.style.removeProperty('--magnet-x');
      button.style.removeProperty('--magnet-y');
    });
  });
}
