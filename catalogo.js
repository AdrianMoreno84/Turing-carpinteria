const SITE_CONFIG = {
  email: 'contacto@turingcarpinteria.com',
  categories: ['Todos', 'Cocinas', 'Clósets', 'Puertas', 'Muebles', 'Mesones','Acabados'],
  products: [
    {
      number: '01',
      name: 'Cocina Integral Lineal: Eficiencia, orden y estilo en un solo frente',
      type: 'Cocinas',
      detail: 'La solución inteligente para apartamentos, estudios o espacios alargados donde cada centímetro cuenta. Concentra todas las zonas de trabajo —almacenamiento, lavado y cocción— en una sola pared, logrando un ambiente despejado, moderno y altamente funcional sin recargar la habitación.',
      image: 'images/cocina-lineal.webp',
      position: 'center 55%'
    },
    {
      number: '02',
      name: 'Cocina Integral en L: Amplitud, fluidez y diseño a tu medida',
      type: 'Cocinas',
      detail: 'La distribución perfecta para espacios amplios que buscan integrar la zona de preparación con el área social de forma abierta y ergonómica. Fabricamos tu cocina desde cero adaptándonos a las dimensiones exactas y al estilo arquitectónico de tu hogar.',
      image: 'images/cocina-en-L.webp',
      position: '25% 45%'
    },
    {
      number: '03',
      name: 'Cocina Integral con Isla o Barra: El punto de encuentro de tu hogar',
      type: 'Cocinas',
      detail: 'Convierte tu cocina en un espacio moderno, social y multifuncional. Ya sea con una isla central independiente o una barra americana integrada, este diseño crea una transición natural entre la zona de cocción y el área social, ganando superficie de trabajo y almacenamiento extra.',
      image: 'images/Cocina-con-isla.webp',
      position: '75% 60%'
    },
    {
      number: '04',
      name: 'Clóset independiente o ropero',
      type: 'Clósets',
      detail: 'Es un mueble completo con estructura propia que no va fijado a la pared, lo que permite moverlo de habitación o llevarlo en una mudanza.',
      image: 'images/Closet-modular.webp',
      position: 'center 55%'
    }, 
    {
      number: '05',
      name: 'Clóset empotrado (a medida)',
      type: 'Clósets',
      detail: 'Se fabrica dentro de un hueco en la pared o de piso a techo para aprovechar cada centímetro sin dejar espacios muertos arriba o a los lados.',
      image: 'images/Closet-empotrar.webp',
      position: '25% 45%'
    }, 
    {
      number: '06',
      name: 'Walk-in closet o vestidor',
      type: 'Clósets',
      detail: 'Es una habitación o zona dedicada exclusivamente al almacenamiento, generalmente abierta (sin puertas frontales), con estanterías, cajoneras e islas centrales.',
      image: 'images/Closet-vestidor.webp',
      position: '75% 60%'
    },  
    {
      number: '07',
      name: 'Abatibles (con bisagras)',
      type: 'Puertas',
      detail: 'Puertas con bisagras laterales que abren hacia adentro o hacia afuera en entradas, habitaciones, patios.',
      image: 'images/puertas-abatibles.webp',
      position: 'center 55%'
    }, 
   {
      number: '08',
      name: 'Corredizas (o barn doors)',
      type: 'Puertas',
      detail: 'Puertas suspendidas que se deslizan de forma horizontal y paralela a la pared mediante un riel y herrajes visibles en la parte superior, en lugar de abrirse con bisagras o empotrarse dentro del muro',
      image: 'images/puertas-corredizas.webp',
      position: '25% 45%',
    }, 
    {
      number: '09',
      name: 'Pivotantes',
      type: 'Puertas',
      detail: 'Puerta que gira sobre un eje vertical (pivote) fijado en la parte superior y en el suelo o marco inferior, en lugar de usar bisagras laterales tradicionales.',
      image: 'images/puerta-pivotante.webp',
      position: '75% 60%'
    }, 
    {
      number: '10',
      name: 'Muebles de baños',
      type: 'Muebles',
      detail: 'Piezas de mobiliario diseñadas específicamente para ambientes húmedos que sirven para guardar objetos, dar soporte a elementos como el lavamanos y aportar estilo al baño.',
      image: 'images/muebles-de-baño.webp',
      position: 'center 55%'
    }, 
    {
      number: '11',
      name: 'Centro de entretenimiento',
      type: 'Muebles',
      detail: 'Pieza o conjunto modular diseñado para sostener un televisor y organizar aparatos multimedia, cables y objetos decorativos en la sala o zona de descanso',
      image: 'images/centro-de-entretenimiento.webp',
      position: '25% 45%'
    }, 
    {
      number: '12',
      name: 'Bibliotecas y libreros',
      type: 'Muebles',
      detail: 'Muebles fabricados en madera diseñados no solo para guardar libros, sino también para aportar calidez, estilo y organización visual a un espacio.',
      image: 'images/bibliotecas-y-libreros.webp',
      position: '75% 60%'
    }, 
    {
      number: '13',
      name: 'Escritorios',
      type: 'Muebles',
      detail: 'Mueble diseñado principalmente para tareas individuales de oficina, estudio o uso de computadora, que suele incluir cajones o compartimentos de organización.',
      image: 'images/escritorio.webp',
      position: 'center 55%'
    }, 
    {
      number: '14',
      name: 'Mesas de centro',
      type: 'Muebles',
      detail: 'Mueble bajo que se coloca en la sala o sala de estar —por lo general frente al sofá o sillones— para apoyar objetos cotidianos, servir bebidas o aperitivos y organizar el espacio.',
      image: 'images/mesas-de-centro.webp',
      position: '25% 45%'
    }, 
    {
      number: '15',
      name: 'Cuarzo compacto (tipo Quarztone)',
      type: 'Mesones',
      detail: 'Muy popular en cocinas modernas por su acabado uniforme, poca porosidad y facilidad de limpieza. Resiste bien manchas y rayones, aunque conviene usar salvamanteles ante calor directo extremo.',
      image: 'images/meson-quarztone.webp',
      position: '75% 60%'
    }, 
    {
      number: '16',
      name: 'Piedra sinterizada (tipo Dekton)',
      type: 'Mesones',
      detail: 'De gama alta y aspecto arquitectónico. Soporta muy bien altas temperaturas, manchas, rayos UV y uso intensivo.',
      image: 'images/meson-dekton.webp',
      position: 'center 55%'
    }, 
    {
      number: '17',
      name: 'Granito (piedra natural)',
      type: 'Mesones',
      detail: ' Clásico y duradero, con vetas únicas en cada pieza. Aguanta bien el calor y los golpes, pero suele requerir sellado periódico para evitar manchas.',
      image: 'images/meson-granito.webp',
      position: '25% 45%'
    },
    {
      number: '18',
      name: 'Mármol',
      type: 'Mesones',
      detail: ' Aporta un estilo elegante y luminoso, pero es más poroso y delicado frente a ácidos, manchas y rayones que el granito o el cuarzo. Requiere sellado y cuidados especiales para mantener su belleza.',
      image: 'images/meson-marmol.webp',
      position: '75% 60%'
    },
    {
      number: '19',
      name: 'Roble',
      type: 'Acabados',
      detail: 'Color cálido, ideal para muebles, pisos y detalles arquitectónicos que buscan un estilo clásico y duradero.',
      image: 'images/roble.webp',
      position: 'center 55%'
    },
  ]
};

document.addEventListener('DOMContentLoaded', () => {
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

  // Renderizado del catálogo
  const filtersContainer = document.getElementById('catalog-filters');
  const productGrid = document.getElementById('product-grid');
  let currentFilter = 'Todos';

  const renderFilters = () => {
    if (!filtersContainer) return;
    filtersContainer.innerHTML = '';
    SITE_CONFIG.categories.forEach(cat => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.textContent = cat;
      if (currentFilter === cat) btn.classList.add('active');
      btn.addEventListener('click', () => {
        currentFilter = cat;
        renderFilters();
        renderProducts();
      });
      filtersContainer.appendChild(btn);
    });
  };

  const renderProducts = () => {
    if (!productGrid) return;
    productGrid.innerHTML = '';
    const filtered = SITE_CONFIG.products.filter(p => {
      if (currentFilter === 'Todos') {
        // Cuando el filtro sea 'Todos', excluimos los elementos de tipo 'Acabados'
        return p.type !== 'Acabados'; 
      }
      return p.type === currentFilter;
    });
    
    filtered.forEach(product => {
      // 1. Definir el número de WhatsApp d
      const telefonoWhatsApp = "573229135097"; 
      
      // 2. Armar el mensaje personalizado con el nombre del producto
      const textoMensaje = `Hola Turing Carpintería, me interesa cotizar este proyecto del catálogo: ${product.name}. ¿Me pueden dar más información?`;
      const mensajeUrl = encodeURIComponent(textoMensaje);

      const article = document.createElement('article');
      article.className = 'product-card';
      article.innerHTML = `
        <div class="product-image">
          <img src="${product.image}" alt="${product.name}" style="object-position: ${product.position}" />
          <span>${product.number}</span>
        </div>
        <span class="product-type">${product.type}</span>
        <h3>${product.name}</h3>
        <p>${product.detail}</p>
        
        
        <a href="https://wa.me/${telefonoWhatsApp}?text=${mensajeUrl}" target="_blank" rel="noopener noreferrer">
          Cotizar proyecto
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"><path d="M6 18 18 6M6 6h12v12"/></svg>
        </a>
      `;
      productGrid.appendChild(article);
    });
};
  

  renderFilters();
  renderProducts();
});