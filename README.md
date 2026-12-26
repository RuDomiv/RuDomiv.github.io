# CV en línea — Ruslán Domínguez Ivanova

Sitio de una sola página, trilingüe (ES / EN / FR), construido con **Astro +
Tailwind CSS**, con **Lenis** para el scroll suave y **GSAP + ScrollTrigger**
para las animaciones.

El contenido base está en [brief-cv-web.md](brief-cv-web.md). La dirección
visual del sitio ya **no** es la de la sección 4 de ese documento: se sustituyó
por un minimalismo tipo apple.com, casi monocromático, con tipografía del
sistema y capítulos de mucho aire.

## Puesta en marcha

```bash
npm install
npm run dev
```

Abre <http://localhost:4321>. La raíz detecta el idioma del navegador y redirige
a `/es/`, `/en/` o `/fr/`.

| Comando           | Qué hace                              |
| ----------------- | ------------------------------------- |
| `npm run dev`     | Servidor de desarrollo en el 4321     |
| `npm run build`   | Genera el sitio estático en `dist/`   |
| `npm run preview` | Sirve `dist/` para revisarlo en local |

## Organización: las seis pestañas del ePortfolio N7

El sitio sigue el marco de ePortfolio del INP-ENSEEIHT 2026 a 2027 (CAM M1).
La barra muestra seis pestañas; en pantallas de menos de 1280 px pasan a un
menú desplegable.

| Pestaña | Ancla | Contenido |
| --- | --- | --- |
| Bienvenida | `#welcome` | Hero, barra de acciones, estudios actuales, sobre mí |
| Formación de ingeniero | `#engineering` | Proyectos, formación, competencias técnicas |
| Carrera y PPP | `#career` y `/xx/ppp/` | Acceso al PPP, experiencia, cómo trabajo |
| Movilidad | `#mobility` | Doble titulación Colombia y Francia, idiomas |
| Compromiso | `#engagement` | Inducción, docencia, inclusión, RSE |
| Deporte | `#activities` | Ultimate, Pirineos, piano, fútbol sala |

Las anclas anteriores (`#proyectos`, `#experiencia`, `#formacion`...) se
conservan, así que ningún enlace existente se rompe.

El **PPP** tiene página propia en `/es/ppp/`, `/en/ppp/` y `/fr/ppp/`, con siete
apartados: visión general y elevator pitch, tres planes a cinco años y
autoconocimiento, estudio de mercado, entrevistas, movilidad, documentos, y
referencias IEEE con la nota de transparencia sobre IA. Su texto vive en
[`src/i18n/ppp.ts`](src/i18n/ppp.ts).

## Archivos de `public/` y elementos "Próximamente"

Todo lo que aún no existe se muestra como tarjeta "Próximamente", nunca como
enlace roto. En cuanto dejas el archivo en su sitio, el botón o la tarjeta
pasan solos a "Disponible" en la siguiente compilación:

| Archivo en `public/` | Dónde aparece |
| --- | --- |
| `cv-ruslan-dominguez-en.pdf` | Hero, barra, contacto, documentos del PPP |
| `cv-ruslan-dominguez-fr.pdf` | Hero, barra (FR), contacto, documentos del PPP |
| `documentos/lettre-motivation-fr.pdf` | Documentos del PPP |
| `documentos/cover-letter-en.pdf` | Documentos del PPP |
| `documentos/ppp-soutenance.pdf` | Documentos del PPP |

Evita espacios en los nombres: acaban como `%20` en una URL pública. Las rutas
se cambian en `CV_FILES` ([content.ts](src/i18n/content.ts)) y en
`DOCUMENT_FILES` ([ppp.ts](src/i18n/ppp.ts)).

- **Video del pitch:** pega la URL de inserción en `PITCH_VIDEO_URL`
  ([ppp.ts](src/i18n/ppp.ts)).
- **Entrevistas:** se editan en `interviews.items` de `ppp.ts`.
- **Citas:** escribe `[[clave]]` dentro del texto, con la `key` de la fuente en
  `REFERENCES`; el número `[n]` y el enlace se generan solos.
- **Rueda de habilidades blandas:** imagen `soft-skills-wheel.webp`; si cambia,
  actualiza también los valores de `SOFT_SKILLS_SCORES` en `ppp.ts`.
- **Retrato:** `foto.jpg`, recortado a 4:5 con `object-fit: cover`.

## Editar el contenido

Todo el texto vive en dos archivos: [`src/i18n/content.ts`](src/i18n/content.ts)
(portada) y [`src/i18n/ppp.ts`](src/i18n/ppp.ts) (página del PPP). Los tres
idiomas tienen exactamente las mismas claves: TypeScript falla al compilar si
uno se queda atrás.

Convenciones de redacción:

- Registro profesional, sin fórmulas de autopromoción.
- Sin guiones ni rayas como separador. Solo comas, dos puntos y punto. Los
  rangos de fecha se escriben «2026 a 2027», nunca «2026 ‑ 2027».
- Especialidad: microelectrónica, señal mixta, acondicionamiento analógico y
  sistemas embebidos. Sin RF.

Datos que **no** deben entrar al sitio (ver brief, sección 6): fecha de
nacimiento, dirección, teléfono, número de cédula o identificadores oficiales,
y nombres propios de terceros, salvo los entrevistados del PPP que Ruslán
decidió nombrar.

## Proyectos: filtros, vistas y detalle STAR

Todos los proyectos se muestran siempre en el HTML. Encima hay filtros por área
(`Analógico y señal mixta`, `Embebidos e IoT`, `FPGA y DSP`) y un conmutador
cuadrícula o lista. Cada tarjeta abre un `<dialog>` modal con el desarrollo
STAR (situación, tarea, acción, resultado, herramientas y, si existe,
aprendizaje).

El área de cada proyecto está en `PROJECT_CATEGORY_OF`; fotos, esquemas y
enlaces a GitHub en `PROJECT_MEDIA`, ambos en
[`src/i18n/content.ts`](src/i18n/content.ts). La clave es la posición del
proyecto, empezando en 0:

```ts
export const PROJECT_MEDIA: Record<number, ProjectMedia> = {
  0: {
    images: [{ src: 'proyectos/lvdt.jpg', alt: 'Montaje del transductor' }],
    links: [{ label: 'GitHub', url: 'https://github.com/RuDomiv/lvdt' }],
  },
};
```

## Accesibilidad (WCAG 2.1 AA)

- Enlace "Ir al contenido" como primer elemento enfocable; lleva el foco a `<main>`.
- Landmarks `header`, `nav`, `main`, `section`, `article`, `footer`; un solo
  `h1` por página y encabezados sin saltos de nivel.
- Selector de idioma con `aria-label` en cada idioma y `aria-current="page"`.
- Pestaña activa marcada con `aria-current` (`location` en la portada, `page`
  en el PPP).
- Filtros y vistas con `aria-pressed`, recuento anunciado con `role="status"`.
- Diálogos nativos: foco atrapado, Escape para cerrar, foco devuelto al botón.
- Contraste: grises de texto ajustados a 5:1 o más sobre blanco y gris; texto
  sobre negro al 60 % de blanco como mínimo; foco blanco sobre fondos negros.

## Cómo funciona el movimiento

Todo vive en [`src/scripts/motion.ts`](src/scripts/motion.ts). Dos librerías:
**Lenis** para el scroll suave con inercia y **GSAP + ScrollTrigger** para los
revelados.

Lenis y GSAP comparten un único reloj (`gsap.ticker` alimenta `lenis.raf`). Es
el punto que suele hacerse mal: con dos bucles de animación independientes los
disparadores van medio fotograma por detrás de la posición real, y ese desfase
se nota. Los anclajes internos también pasan por `lenis.scrollTo`.

Para animar un elemento basta con marcarlo en el HTML:

| Atributo             | Efecto                                                     |
| -------------------- | ---------------------------------------------------------- |
| `data-hero`          | Entra en cascada al cargar la página                       |
| `data-reveal`        | Fade up al entrar en el viewport, una sola vez             |
| `data-stagger`       | Igual, pero escalonando los hijos directos del contenedor  |
| `data-milestone`     | Hito de la trayectoria: revela y enciende su punto         |

El estado oculto inicial se declara en CSS, no en JavaScript, para que no haya
parpadeo entre el pintado del HTML y la ejecución del script. Como
contrapartida, un temporizador en el `<head>` muestra todo el contenido si el
módulo no llega a inicializarse, de modo que un fallo de JS nunca deja la
página en blanco.

La línea de la trayectoria se dibuja con `scrub` ligado al scroll en lugar de
fijar la sección con `pin`. Se evaluó el pinning: secuestra el scroll durante
varios cientos de píxeles y rompe la inercia de Lenis justo donde más se nota.
El dibujado progresivo da la misma lectura de avance sin detener la página.

Todo se desactiva por completo con `prefers-reduced-motion`.

## Estructura

```
src/
  i18n/content.ts        Contenido ES/EN/FR de la portada + constantes (email, enlaces, PDF)
  i18n/ppp.ts            Contenido ES/EN/FR de la página del PPP + video, documentos, referencias
  i18n/utils.ts          Helpers de rutas por idioma y página, y `base`
  layouts/Base.astro     <head>, SEO, JSON-LD, barra, pie, scripts
  components/            Un componente por sección; components/ppp/ para el PPP
  scripts/motion.ts      Lenis + GSAP: scroll suave, revelados y timeline
  scripts/ui.ts          Menú, pestaña activa, filtros, diálogos, desplegables
  pages/[lang]/index.astro       Genera /es/, /en/ y /fr/
  pages/[lang]/ppp/index.astro   Genera /es/ppp/, /en/ppp/ y /fr/ppp/
  pages/index.astro      Raíz: detecta idioma y redirige
  styles/global.css      Tokens de color y tipografía, y estilos propios
public/                  Archivos servidos tal cual (foto, PDF, robots.txt)
```

## Despliegue en GitHub Pages

`.github/workflows/deploy.yml` construye y publica en cada push a `main`.

1. Crea el repositorio en GitHub y sube el proyecto:

```bash
git init && git add -A && git commit -m "Sitio CV" && git branch -M main
```

2. En GitHub: **Settings → Pages → Build and deployment → Source: GitHub Actions**.
3. Push a `main`. El workflow calcula solo la URL y el `base`:
   - repo `usuario.github.io` → `https://usuario.github.io/`
   - repo `cv` → `https://usuario.github.io/cv/`

Para trabajar en local con un `base` distinto de `/`, define las variables antes
de compilar: `BASE_PATH=/cv SITE_URL=https://usuario.github.io npm run build`.
Los valores por defecto están en [astro.config.mjs](astro.config.mjs). Cambia
ahí `SITE` si usas un dominio propio.

## Pendientes

Marcados en el código con `TODO(Ruslán)`:

- Subir las cartas de motivación y las diapositivas del PPP
  (ver tabla de `public/`). Los CV en inglés y francés ya están.
- Revisar los STAR de los proyectos (situación, tarea y resultado se redactaron
  a partir de las descripciones existentes) y añadir cifras o aprendizajes.
- Añadir fotos, esquemas y repositorios en `PROJECT_MEDIA`.
- Definir el compromiso RSE en el N7.
- Revisar las fechas de consulta de las referencias IEEE.
