const TOOLS_CONFIG = [
  {
    number: '01',
    name: 'Sierra de Mesa',
    type: 'Corte',
    detail: 'Cortes limpios y escuadrados sin astillamiento en tableros de madera y aglomerados.',
    image: 'images/Sierra-de-mesa.webp'
  },
  {
    number: '02',
    name: 'Enchapadora de Cantos',
    type: 'Acabado',
    detail: 'Aplicación profesional de cantos de PVC y chapa de madera con sellado térmico perfecto.',
    image: 'images/Enchapadora.webp'
  },
  {
    number: '03',
    name: 'Caladora',
    type: 'Corte y Acabado',
    detail: 'Cortes curvos, figuras y calados interiores.',
    image: 'images/caladora.webp'
  },
  {
    number: '04',
    name: 'Cepillo',
    type: 'Acabados',
    detail: 'Alisar, nivelar y rebajar superficies.',
    image: 'images/Cepillo.webp'
  },
  {
    number: '05',
    name: 'Taladros',
    type: 'Perforaciones y Acabados',
    detail: 'Hacer agujeros (perforar), acoplar accesorios de carpintería',
    image: 'images/taladros.webp'
  },
  {
    number: '06',
    name: 'Lijadora',
    type: 'Alisar, nivelar y rebajar superficies.',
    detail: 'Desbastar, nivelar y alisar superficies',
    image: 'images/Lijadora.webp'
  }
];

document.addEventListener('DOMContentLoaded', () => {
  // Año dinámico en el footer
  const yearEl = document.getElementById('current-year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // Menú móvil
  const menuToggle = document.getElementById('menu-toggle');
  const mobileNav = document.getElementById('mobile-nav');
  const iconMenu = document.getElementById('icon-menu');
  const iconClose = document.getElementById('icon-close');

  menuToggle?.addEventListener('click', () => {
    const isOpen = !mobileNav.hidden;
    mobileNav.hidden = isOpen;
    iconMenu.hidden = !isOpen;
    iconClose.hidden = isOpen;
  });

  // Modal de Herramientas
  const dialog = document.getElementById('tools-dialog');
  const openBtn = document.getElementById('open-tools-modal');
  const closeBtn = document.getElementById('dialog-close');
  const toolsGrid = document.getElementById('tools-grid');

  const renderTools = () => {
    if (!toolsGrid) return;
    toolsGrid.innerHTML = '';
    TOOLS_CONFIG.forEach(tool => {
      const article = document.createElement('article');
      article.className = 'product-card';
      article.innerHTML = `
        <div class="product-image">
          <img src="${tool.image}" alt="${tool.name}" />
          <span>${tool.number}</span>
        </div>
        <span class="product-type">${tool.type}</span>
        <h3>${tool.name}</h3>
        <p>${tool.detail}</p>
      `;
      toolsGrid.appendChild(article);
    });
  };

  openBtn?.addEventListener('click', () => {
    renderTools();
    dialog?.showModal();
    document.body.style.overflow = 'hidden';
  });

  const closeDialog = () => {
    dialog?.close();
    document.body.style.overflow = '';
  };

  closeBtn?.addEventListener('click', closeDialog);
  dialog?.addEventListener('cancel', (e) => {
    e.preventDefault();
    closeDialog();
  });
  dialog?.addEventListener('click', (e) => {
    if (e.target === dialog) closeDialog();
  });
});