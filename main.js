/* ============================================================
   PROTAX24 group — Lógica y Animaciones (Anime.js)
   ============================================================ */

/* ---- Utilidad: Intersection Observer para scroll triggers ---- */
function onVisible(targets, callback, options = {}) {
  const defaults = { threshold: 0.15, rootMargin: '0px 0px -40px 0px' };
  const obs = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        callback(entry.target);
        obs.unobserve(entry.target);
      }
    });
  }, { ...defaults, ...options });

  document.querySelectorAll(targets).forEach(el => obs.observe(el));
}

/* ---- Header: sombra al hacer scroll ---- */
function initHeader() {
  const header = document.querySelector('.site-header');
  if (!header) return;
  window.addEventListener('scroll', () => {
    header.classList.toggle('scrolled', window.scrollY > 10);
  }, { passive: true });
}

/* ---- Hero: animación de entrada con Anime.js ---- */
function initHeroAnimation() {
  anime.timeline({ easing: 'easeOutExpo' })
    .add({
      targets: '.hero-label',
      opacity: [0, 1],
      translateY: [20, 0],
      duration: 700,
      delay: 200,
    })
    .add({
      targets: '.hero-title',
      opacity: [0, 1],
      translateY: [35, 0],
      duration: 900,
    }, '-=400')
    .add({
      targets: '.hero-subtitle',
      opacity: [0, 1],
      translateY: [25, 0],
      duration: 700,
    }, '-=600')
    .add({
      targets: '.hero-cta',
      opacity: [0, 1],
      translateY: [20, 0],
      scale: [0.95, 1],
      duration: 600,
    }, '-=400')
    .add({
      targets: '.hero-img-wrap',
      opacity: [0, 1],
      translateX: [60, 0],
      duration: 1000,
    }, '-=900');
}

/* ---- Parallax suave en imagen Hero ---- */
function initHeroParallax() {
  const img = document.querySelector('.hero-img-wrap img');
  if (!img) return;

  window.addEventListener('scroll', () => {
    const scrollY = window.scrollY;
    const offset  = scrollY * 0.18;
    img.style.transform = `translateY(${offset}px)`;
  }, { passive: true });
}

/* ---- Beneficios: fade-up en cascade ---- */
function initBenefitsAnimation() {
  onVisible('.benefits-section', (section) => {
    anime({
      targets: '.benefit-item',
      opacity: [0, 1],
      translateY: [40, 0],
      delay: anime.stagger(120, { start: 100 }),
      duration: 700,
      easing: 'easeOutCubic',
    });
  });
}

/* ---- Tarjetas de Servicios: stagger al scroll ---- */
function initCardsAnimation() {
  onVisible('.services-section', (section) => {
    anime({
      targets: '.service-card',
      opacity: [0, 1],
      translateY: [55, 0],
      scale: [0.94, 1],
      delay: anime.stagger(130, { start: 80 }),
      duration: 750,
      easing: 'easeOutBack',
    });
  }, { threshold: 0.10 });
}

/* ---- Logística: fade-up en bloque ---- */
function initLogisticsAnimation() {
  onVisible('.logistics-section', (section) => {
    anime({
      targets: '.logistics-item',
      opacity: [0, 1],
      translateX: [-30, 0],
      delay: anime.stagger(100, { start: 150 }),
      duration: 700,
      easing: 'easeOutCubic',
    });
  });
}

/* ---- Formulario y mapa: scale-in ---- */
function initContactAnimation() {
  onVisible('.contact-section', (section) => {
    anime({
      targets: ['.map-container', '.contact-form-wrap'],
      opacity: [0, 1],
      translateY: [40, 0],
      delay: anime.stagger(180, { start: 100 }),
      duration: 800,
      easing: 'easeOutCubic',
    });
  }, { threshold: 0.08 });
}

/* ---- Títulos de sección: fade-up genérico ---- */
function initSectionTitles() {
  document.querySelectorAll('.section-anim-title').forEach(el => {
    const obs = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        anime({
          targets: el,
          opacity: [0, 1],
          translateY: [30, 0],
          duration: 700,
          easing: 'easeOutCubic',
        });
        obs.unobserve(el);
      }
    }, { threshold: 0.2 });
    obs.observe(el);
  });
}

/* ---- Número estadísticos: contador animado ---- */
function initCounters() {
  const counters = document.querySelectorAll('[data-count]');
  if (!counters.length) return;

  const obs = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const el  = entry.target;
      const end = parseInt(el.dataset.count, 10);
      anime({
        targets: { val: 0 },
        val: end,
        round: 1,
        duration: 1800,
        easing: 'easeOutExpo',
        update(anim) { el.textContent = anim.animations[0].currentValue; },
      });
      obs.unobserve(el);
    });
  }, { threshold: 0.5 });

  counters.forEach(el => obs.observe(el));
}

/* ---- Formulario → WhatsApp ---- */
function initWhatsAppForm() {
  const form = document.querySelector('.contact-form');
  if (!form) return;

  const WA_NUMBER = '523333865259';

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const nombre   = form.querySelector('#nombre').value.trim();
    const empresa  = form.querySelector('#empresa').value.trim();
    const telefono = form.querySelector('#telefono').value.trim();
    const email    = form.querySelector('#email').value.trim();
    const servicio = form.querySelector('#servicio');
    const servicioTexto = servicio.options[servicio.selectedIndex].text !== 'Servicio de interés'
      ? servicio.options[servicio.selectedIndex].text
      : 'No especificado';
    const mensaje  = form.querySelector('#mensaje').value.trim();

    // Validación mínima
    if (!nombre || !telefono || !email) {
      alert('Por favor completa los campos obligatorios: Nombre, Teléfono y Email.');
      return;
    }

    const texto =
`¡Hola! Me comunico desde el sitio web de PROTAX24 group y me gustaría recibir información.

👤 *Nombre:* ${nombre}
🏢 *Empresa:* ${empresa || 'No especificada'}
📱 *Teléfono:* ${telefono}
📧 *Email:* ${email}
📋 *Servicio de interés:* ${servicioTexto}
💬 *Mensaje:* ${mensaje || 'Sin mensaje adicional'}`;

    const url = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(texto)}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  });
}

/* ---- Inicialización principal ---- */
document.addEventListener('DOMContentLoaded', () => {
  initHeader();
  initHeroAnimation();
  initHeroParallax();
  initBenefitsAnimation();
  initCardsAnimation();
  initLogisticsAnimation();
  initContactAnimation();
  initSectionTitles();
  initCounters();
  initWhatsAppForm();
});
