/**
 * =========================================================================
 * CONFIGURACIÓN EDITABLE DE TURING CARPINTERÍA
 * Modifica aquí los datos de contacto, redes y productos del catálogo.
 * =========================================================================
 */
const SITE_CONFIG = {
  email: 'contacto@turingcarpinteria.com',
  facebookUrl: 'https://www.facebook.com/',
  instagramUrl: 'https://www.instagram.com/',
  tiktokUrl: 'https://www.tiktok.com/',
  categories: ['Todos', 'Cocinas', 'Clósets', 'Oficina'],
  products: [
    {
      number: '01',
      name: 'Cocina Integral Ébano',
      type: 'Cocinas',
      detail: 'Herrajes de cierre lento, iluminación LED cálida y superficies de alta resistencia.',
      image: 'images/turing-cocina-marmol.webp',
      position: 'center 55%'
    },
    {
      number: '02',
      name: 'Vestier Arquitectónico',
      type: 'Clósets',
      detail: 'Distribución modular a medida con acabados texturizados y perfiles minimalistas.',
      image: 'images/turing-cocina-marmol.webp',
      position: '25% 45%'
    },
    {
      number: '03',
      name: 'Estación Ejecutiva',
      type: 'Oficina',
      detail: 'Gestión oculta de cableado, tableros robustos y ergonomía para espacios modernos.',
      image: 'images/turing-cocina-marmol.webp',
      position: '75% 60%'
    }
  ]
};

/**
 * =========================================================================
 * LÓGICA DE LA PÁGINA (Menú móvil, modal y filtros del catálogo)
 * =========================================================================
 */
document.addEventListener('DOMContentLoaded', () => {
  // 1. Actualizar año en el pie de página
  const yearEl = document.getElementById('current-year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // 2. Rellenar correos y enlaces de redes desde SITE_CONFIG
  document.querySelectorAll('[data-email-href]').forEach(el => {
    el.setAttribute('href', `mailto:${SITE_CONFIG.email}`);
  });
  document.querySelectorAll('[data-email-text] span').forEach(el => {
    el.textContent = SITE_CONFIG.email;
  });
 document.querySelectorAll('[data-facebook-href]').forEach(el => {
    el.setAttribute('href', SITE_CONFIG.facebookUrl);
  });
  document.querySelectorAll('[data-instagram-href]').forEach(el => {
    el.setAttribute('href', SITE_CONFIG.instagramUrl);
  });
  document.querySelectorAll('[data-tiktok-href]').forEach(el => {
    el.setAttribute('href', SITE_CONFIG.tiktokUrl);
  });

  // 3. Control del menú en dispositivos móviles
  const menuToggle = document.getElementById('menu-toggle');
  const mobileNav = document.getElementById('mobile-nav');
  const iconMenu = document.getElementById('icon-menu');
  const iconClose = document.getElementById('icon-close');

  const setMobileMenu = (isOpen) => {
    mobileNav.hidden = !isOpen;
    iconMenu.hidden = isOpen;
    iconClose.hidden = !isOpen;
    menuToggle.setAttribute('aria-expanded', String(isOpen));
    menuToggle.setAttribute('aria-label', isOpen ? 'Cerrar menú' : 'Abrir menú');
  };

  menuToggle?.addEventListener('click', () => {
    const isCurrentlyOpen = !mobileNav.hidden;
    setMobileMenu(!isCurrentlyOpen);
  });

  document.querySelectorAll('[data-close-menu]').forEach(link => {
    link.addEventListener('click', () => setMobileMenu(false));
  });

  // 4. Control de la ventana modal y filtros del catálogo
  const dialog = document.getElementById('catalog-dialog');
  const dialogClose = document.getElementById('dialog-close');
  const filtersContainer = document.getElementById('catalog-filters');
  const productGrid = document.getElementById('product-grid');
  let currentFilter = 'Todos';
  let lastFocusedElement = null;

  const renderFilters = () => {
    if (!filtersContainer) return;
    filtersContainer.innerHTML = '';

    SITE_CONFIG.categories.forEach(category => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.textContent = category;
      btn.setAttribute('aria-pressed', String(currentFilter === category));
      if (currentFilter === category) btn.classList.add('active');

      btn.addEventListener('click', () => {
        currentFilter = category;
        renderFilters();
        renderProducts();
      });

      filtersContainer.appendChild(btn);
    });
  };

  const renderProducts = () => {
    if (!productGrid) return;
    productGrid.innerHTML = '';

    const filtered = SITE_CONFIG.products.filter(
      p => currentFilter === 'Todos' || p.type === currentFilter
    );

    filtered.forEach(product => {
      const subject = encodeURIComponent(`Cotización: ${product.name}`);
      const article = document.createElement('article');
      article.className = 'product-card';
      article.innerHTML = `
        <div class="product-image">
          <img src="${product.image}" alt="${product.name}" style="object-position: ${product.position || 'center'}" />
          <span>${product.number}</span>
        </div>
        <span class="product-type">${product.type}</span>
        <h3>${product.name}</h3>
        <p>${product.detail}</p>
        <a href="mailto:${SITE_CONFIG.email}?subject=${subject}">
          Cotizar proyecto
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <path d="M6 18 18 6M6 6h12v12" />
          </svg>
        </a>
      `;
      productGrid.appendChild(article);
    });
  };

  const openModal = () => {
    setMobileMenu(false);
    lastFocusedElement = document.activeElement;
    renderFilters();
    renderProducts();
    dialog?.showModal();
    document.body.style.overflow = 'hidden';
  };

  const closeModal = () => {
    dialog?.close();
    document.body.style.overflow = '';
    lastFocusedElement?.focus();
  };

  document.querySelectorAll('[data-open-catalog]').forEach(btn => {
    btn.addEventListener('click', openModal);
  });

  dialogClose?.addEventListener('click', closeModal);

  dialog?.addEventListener('cancel', (e) => {
    e.preventDefault();
    closeModal();
  });

  dialog?.addEventListener('click', (e) => {
    if (e.target === dialog) closeModal();
  });
});