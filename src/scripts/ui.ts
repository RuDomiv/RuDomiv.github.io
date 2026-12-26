/**
 * Interacciones de la interfaz que no son animacion: menu movil, pestana
 * activa, filtros y vistas de proyectos, dialogos y desplegables.
 *
 * Va aparte de motion.ts a proposito: todo lo de aqui debe funcionar tambien
 * con `prefers-reduced-motion`, porque no es decoracion sino acceso al
 * contenido. Se comunica con el modulo de movimiento solo por eventos:
 *   - 'layout:change'  la altura del documento cambio (recalcular disparadores)
 *   - 'scroll:lock' / 'scroll:unlock'  pausar el scroll suave (dialogo abierto)
 */

const emit = (name: string) => window.dispatchEvent(new CustomEvent(name));

// -----------------------------------------------------------------------------
// Menu de navegacion en pantallas estrechas
// -----------------------------------------------------------------------------
const header = document.getElementById('site-nav');
const menuToggle = header?.querySelector<HTMLButtonElement>('[data-menu-toggle]');
const menuPanel = document.getElementById('nav-panel');
const menuLabel = menuToggle?.querySelector<HTMLElement>('[data-menu-label]');

if (header && menuToggle && menuPanel && menuLabel) {
  const setMenu = (open: boolean, returnFocus = false) => {
    menuToggle.setAttribute('aria-expanded', String(open));
    menuLabel.textContent = open
      ? (menuToggle.dataset.labelClose ?? '')
      : (menuToggle.dataset.labelOpen ?? '');
    menuPanel.hidden = !open;
    header.dataset.menu = open ? 'open' : 'closed';
    if (!open && returnFocus) menuToggle.focus();
  };

  menuToggle.addEventListener('click', () => {
    setMenu(menuToggle.getAttribute('aria-expanded') !== 'true');
  });

  // Escape cierra y devuelve el foco al boton; elegir un destino tambien cierra.
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && !menuPanel.hidden) setMenu(false, true);
  });
  menuPanel.querySelectorAll('a').forEach((link) =>
    link.addEventListener('click', () => setMenu(false))
  );

  // Al pasar a escritorio, el panel deja de tener sentido.
  window.matchMedia('(min-width: 1280px)').addEventListener('change', (mq) => {
    if (mq.matches) setMenu(false);
  });
}

// -----------------------------------------------------------------------------
// Pestana activa en la navegacion (solo en la portada)
//
// Marca con aria-current="location" el enlace de la pestana que ocupa el
// centro de la pantalla. En la pagina del PPP la pestana activa ya viene
// marcada como aria-current="page" desde el HTML.
// -----------------------------------------------------------------------------
const chapters = Array.from(document.querySelectorAll<HTMLElement>('[data-chapter]'));
const navLinks = Array.from(document.querySelectorAll<HTMLAnchorElement>('[data-nav-link]'));

if (chapters.length && navLinks.some((link) => link.getAttribute('href')?.startsWith('#'))) {
  const setActive = (id: string) => {
    navLinks.forEach((link) => {
      if (link.dataset.navLink === id) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    });
  };

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) setActive((entry.target as HTMLElement).id);
      });
    },
    { rootMargin: '-45% 0px -50% 0px' }
  );
  chapters.forEach((chapter) => observer.observe(chapter));
}

// -----------------------------------------------------------------------------
// Proyectos: filtro por area y vista en cuadricula o lista
// -----------------------------------------------------------------------------
const projects = document.querySelector<HTMLElement>('[data-projects]');

if (projects) {
  const items = Array.from(projects.querySelectorAll<HTMLElement>('[data-category]'));
  const filterButtons = Array.from(projects.querySelectorAll<HTMLButtonElement>('[data-filter-btn]'));
  const viewButtons = Array.from(projects.querySelectorAll<HTMLButtonElement>('[data-view-btn]'));
  const status = projects.querySelector<HTMLElement>('[data-projects-status]');

  const announce = (shown: number) => {
    if (!status) return;
    const template = status.dataset.template ?? '';
    status.textContent = template.replace('{n}', String(shown));
  };

  filterButtons.forEach((button) => {
    button.addEventListener('click', () => {
      const key = button.dataset.filterBtn ?? 'all';
      projects.dataset.filter = key;
      filterButtons.forEach((b) => b.setAttribute('aria-pressed', String(b === button)));

      let shown = 0;
      items.forEach((item) => {
        const match = key === 'all' || item.dataset.category === key;
        item.hidden = !match;
        if (match) shown += 1;
      });
      announce(shown);
      emit('layout:change');
    });
  });

  viewButtons.forEach((button) => {
    button.addEventListener('click', () => {
      projects.dataset.view = button.dataset.viewBtn ?? 'grid';
      viewButtons.forEach((b) => b.setAttribute('aria-pressed', String(b === button)));
      emit('layout:change');
    });
  });
}

// -----------------------------------------------------------------------------
// Dialogos modales (detalle STAR de cada proyecto)
//
// <dialog> con showModal(): el resto de la pagina queda inerte, el foco no
// puede salir del dialogo y Escape lo cierra de forma nativa. Aqui se anade
// el cierre al pulsar fuera, la pausa del scroll suave y la devolucion
// explicita del foco al boton de origen.
// -----------------------------------------------------------------------------
document.querySelectorAll<HTMLButtonElement>('[data-dialog-open]').forEach((opener) => {
  const dialog = document.getElementById(opener.dataset.dialogOpen ?? '');
  if (!(dialog instanceof HTMLDialogElement)) return;

  opener.addEventListener('click', () => {
    dialog.showModal();
    document.documentElement.classList.add('dialog-open');
    emit('scroll:lock');
  });

  dialog.addEventListener('close', () => {
    document.documentElement.classList.remove('dialog-open');
    emit('scroll:unlock');
    opener.focus();
  });

  dialog.querySelectorAll('[data-dialog-close]').forEach((button) =>
    button.addEventListener('click', () => dialog.close())
  );

  // Un clic sobre el fondo llega al propio <dialog>, no a su contenido.
  dialog.addEventListener('click', (event) => {
    if (event.target === dialog) dialog.close();
  });
});

// -----------------------------------------------------------------------------
// Desplegables simples (transcripcion del video)
// -----------------------------------------------------------------------------
document.querySelectorAll<HTMLButtonElement>('[data-disclosure]').forEach((button) => {
  const panel = document.getElementById(button.getAttribute('aria-controls') ?? '');
  if (!panel) return;

  button.addEventListener('click', () => {
    const open = button.getAttribute('aria-expanded') !== 'true';
    button.setAttribute('aria-expanded', String(open));
    button.textContent = open
      ? (button.dataset.labelHide ?? '')
      : (button.dataset.labelShow ?? '');
    panel.hidden = !open;
    emit('layout:change');
  });
});

// El bloque de referencias usa <details>, que cambia la altura al abrirse.
document.querySelectorAll('details').forEach((details) =>
  details.addEventListener('toggle', () => emit('layout:change'))
);

// Una cita [n] apunta a una entrada dentro de <details>: hay que abrirlo antes
// de saltar. En fase de captura, para adelantarse al scroll suave de motion.ts.
const revealTarget = (hash: string) => {
  const details = document.getElementById(hash.slice(1))?.closest('details');
  if (!details || details.open) return;
  details.open = true;
  emit('layout:change');
};

document.addEventListener(
  'click',
  (event) => {
    const link = (event.target as Element | null)?.closest?.('a[href^="#ref-"]');
    if (link) revealTarget(link.getAttribute('href') ?? '');
  },
  true
);

// Llegada directa con el ancla en la URL.
if (location.hash.startsWith('#ref-')) {
  revealTarget(location.hash);
  document.getElementById(location.hash.slice(1))?.scrollIntoView();
}

export {};
