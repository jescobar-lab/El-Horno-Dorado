/* ==============================
   VARIABLES
   ============================== */

const header = document.querySelector('.header');

const btnMenu = document.querySelector('.btn-menu');
const menu = document.querySelector('.menu');
const linksMenu = document.querySelectorAll('.menu a');

/* ==============================
   MENÚ
   ============================== */

function cerrarMenu() {
  if (!menu) return;
  if (!menu.classList.contains('activo')) return;
  menu.classList.remove('activo');
}

if (btnMenu && menu) {

  btnMenu.addEventListener('click', function (e) {
    e.stopPropagation();
    menu.classList.toggle('activo');
  });

  menu.addEventListener('click', function (e) {
    e.stopPropagation();
  });

  linksMenu.forEach(function (link) {
  link.addEventListener('click', function (e) {

    const href = this.getAttribute('href');

    // 🔹 Si es un enlace a otra página, NO tocarlo
    if (!href.startsWith('#')) {
      cerrarMenu();
      return;
    }

    // 🔹 Enlace interno con scroll
    e.preventDefault();

    const seccion = document.querySelector(href);
    if (!seccion) return;

    window.scrollTo({
      top: seccion.offsetTop,
      behavior: 'smooth'
    });

    cerrarMenu();
  });
});

  document.addEventListener('click', cerrarMenu);

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      cerrarMenu();
    }
  });

  window.addEventListener('scroll', cerrarMenu);
}

/* ==============================
   SLIDESHOW HEADER
   ============================== */

function iniciarSlideshow(selector, imagenes, intervalo = 5000) {
  const elemento = document.querySelector(selector);
  if (!elemento || !imagenes.length) return;

  let indice = 0;

  elemento.style.backgroundImage = `url('${imagenes[0]}')`;

  setInterval(() => {
    indice = (indice + 1) % imagenes.length;
    elemento.style.backgroundImage = `url('${imagenes[indice]}')`;
  }, intervalo);
}

iniciarSlideshow('.header', [
  'img/bg1.jpg',
  'img/bg2.jpg',
  'img/bg3.jpg'
], 5000);

/* ==============================
   GALERÍA
   ============================== */

// BOTÓN VER MÁS
const btnVerMas = document.querySelector('.btn-ver-mas');
const galeriaGrid = document.querySelector('.galeria-grid');

if (btnVerMas && galeriaGrid) {
    btnVerMas.addEventListener('click', () => {
        galeriaGrid.classList.toggle('expandida');
        btnVerMas.classList.toggle('expandido');

        const texto = btnVerMas.querySelector('span');
        texto.textContent = galeriaGrid.classList.contains('expandida')
            ? 'Ver menos'
            : 'Ver más';
    });
}

// MODAL DE IMÁGENES
const imagenesGaleria = document.querySelectorAll('.galeria-grid img');
const modal = document.querySelector('.galeria-modal');
const modalImg = modal ? modal.querySelector('img') : null;

if (imagenesGaleria.length && modal && modalImg) {

    modalImg.addEventListener('click', e => e.stopPropagation());

    imagenesGaleria.forEach(img => {
        img.addEventListener('click', () => {
            modalImg.src = img.src;
            modal.classList.add('activo');
        });
    });

    modal.addEventListener('click', () => {
        modal.classList.remove('activo');
        modalImg.src = '';
    });
}


/* ==============================
   CARTA
   ============================== */

const categorias = document.querySelectorAll('.carta-categoria');

if (categorias.length > 0) {

    categorias.forEach(categoria => {
        const boton = categoria.querySelector('.carta-categoria-btn');

        if (!boton) return; // seguridad extra

        boton.addEventListener('click', () => {
            const estaActiva = categoria.classList.contains('activo');

            categorias.forEach(cat => {
                cat.classList.remove('activo');
            });

            if (!estaActiva) {
                categoria.classList.add('activo');
            }
        });
    });

}
