/**
 * Contenido del sitio en los tres idiomas.
 *
 * Versiones alineadas en contenido y tono entre los tres idiomas. El contenido
 * de la pagina del PPP vive aparte, en `ppp.ts`, con las mismas convenciones.
 *
 * Convenciones de redaccion:
 *  - Registro profesional, sin formulas de autopromocion.
 *  - Sin guiones ni rayas como separador. Solo comas, dos puntos y punto.
 *    Los rangos de fecha se escriben "2026 a 2027", nunca "2026 - 2027".
 *  - Especialidad: microelectronica, diseno de circuitos de senal mixta,
 *    acondicionamiento analogico y sistemas embebidos. Sin RF.
 *
 * Privacidad: aqui no entran fecha de nacimiento, direccion, telefono,
 * documentos de identidad ni nombres propios de terceros. Ver brief, seccion 6.
 */

export const LOCALES = ['es', 'en', 'fr'] as const;
export type Locale = (typeof LOCALES)[number];

/** Nombre de cada idioma en su propia lengua (selector de idioma). */
export const LOCALE_NAMES: Record<Locale, string> = {
  es: 'Español',
  en: 'English',
  fr: 'Français',
};

/** Las seis pestanas minimas del marco de ePortfolio del INP-ENSEEIHT. */
export const CHAPTERS = [
  'welcome',
  'engineering',
  'career',
  'mobility',
  'engagement',
  'activities',
] as const;
export type ChapterId = (typeof CHAPTERS)[number];

export type ProjectCategory = 'analog' | 'embedded' | 'fpga-dsp';
export const PROJECT_CATEGORIES: ProjectCategory[] = ['analog', 'embedded', 'fpga-dsp'];

/** Estado de un elemento que aun no esta publicado. */
export type Status = 'soon' | 'inProgress' | 'available';

export interface Job {
  role: string;
  period: string;
  detail: string;
}

export interface Org {
  name: string;
  city: string;
  jobs: Job[];
}

export interface ProjectItem {
  title: string;
  /** Una sola frase: es lo que se lee en la tarjeta. */
  summary: string;
  /** Dos a cuatro etiquetas tecnicas. */
  tags: string[];
  /** Desarrollo completo con el metodo STAR, en el panel de detalle. */
  star: {
    situation: string;
    task: string;
    action: string;
    result: string;
    /** Opcional: solo se muestra si existe. Pendiente de redactar por Ruslán. */
    lesson?: string;
  };
}

export interface Content {
  meta: { title: string; description: string };
  nav: {
    download: string;
    langLabel: string;
    skipToContent: string;
    menu: string;
    menuOpen: string;
    menuClose: string;
    home: string;
    items: Record<ChapterId, string>;
  };
  /** Cabecera de cada capitulo (la bienvenida no la lleva: es el hero). */
  chapters: Record<Exclude<ChapterId, 'welcome'>, { title: string; lead: string }>;
  status: Record<Status, string>;
  hero: {
    eyebrow: string;
    name: string;
    lead: string;
    facts: { k: string; v: string }[];
    actionsLabel: string;
    actions: { cvEn: string; cvFr: string; ppp: string; linkedin: string };
    scrollCue: string;
    photoAlt: string;
  };
  highlight: {
    eyebrow: string;
    badge: string;
    school: string;
    city: string;
    rows: { k: string; v: string }[];
  };
  /** Deliberadamente breve: foco tecnico, herramientas y objetivo. Nada mas. */
  about: { eyebrow: string; title: string; text: string };
  experience: {
    eyebrow: string;
    title: string;
    lead: string;
    orgs: Org[];
  };
  projects: {
    eyebrow: string;
    title: string;
    lead: string;
    filterLabel: string;
    viewLabel: string;
    filters: Record<ProjectCategory | 'all', string>;
    views: { grid: string; list: string };
    /** `{n}` y `{total}` se sustituyen en el navegador. */
    statusText: string;
    details: string;
    close: string;
    star: Record<'situation' | 'task' | 'action' | 'result' | 'tools' | 'lesson', string>;
    linksLabel: string;
    items: ProjectItem[];
  };
  education: {
    eyebrow: string;
    title: string;
    items: { title: string; org: string; period: string; detail?: string }[];
  };
  skills: {
    eyebrow: string;
    title: string;
    groups: { label: string; items: string[] }[];
  };
  /** Cada punto es un hecho verificable en una linea, no un relato. */
  soft: {
    eyebrow: string;
    title: string;
    items: { label: string; text: string }[];
  };
  pppTeaser: {
    eyebrow: string;
    title: string;
    text: string;
    points: string[];
    cta: string;
  };
  mobility: {
    eyebrow: string;
    title: string;
    lead: string;
    routeLabel: string;
    route: { place: string; school: string; period: string; detail: string }[];
    points: { label: string; text: string }[];
    pppLink: string;
  };
  languages: {
    eyebrow: string;
    title: string;
    lead: string;
    items: { name: string; level: string; note: string }[];
  };
  engagement: {
    eyebrow: string;
    title: string;
    items: { label: string; period?: string; text: string; status?: Status }[];
  };
  activities: {
    eyebrow: string;
    title: string;
    items: { label: string; text: string }[];
  };
  contact: {
    eyebrow: string;
    title: string;
    lead: string;
    emailLabel: string;
    secondaryEmailLabel: string;
    profilesLabel: string;
    locationLabel: string;
    location: string;
    cvLabel: string;
    newTab: string;
  };
  footer: { updated: string; location: string };
}

// ---------------------------------------------------------------------------
// DATOS COMPARTIDOS ENTRE IDIOMAS
// ---------------------------------------------------------------------------

/** Correo institucional del Toulouse INP, obligatorio en el ePortfolio N7. */
export const EMAIL = 'ruslan.dominguez-ivanova@etu.toulouse-inp.fr';

/** Correo secundario: el de la Pontificia Universidad Javeriana. */
export const EMAIL_SECONDARY = 'ru-dominguez@javeriana.edu.co';

/** Perfiles profesionales. Tomados del CV en LaTeX y del repositorio. */
export const LINKS = {
  linkedin: 'https://www.linkedin.com/in/ruslan-dominguez-ivanova',
  github: 'https://github.com/RuDomiv',
};

/**
 * Retrato. Deja `foto.jpg` en /public y aparece automaticamente;
 * mientras no exista, el sitio cae en el marcador de posicion.
 */
export const PHOTO = 'foto.jpg';
export const PHOTO_FALLBACK = 'foto-placeholder.svg';

/**
 * CV descargables, dentro de /public. Cada boton aparece solo si su archivo
 * existe: mientras falten, el sitio muestra "Proximamente" en su lugar.
 * Para actualizarlos, reemplaza los PDF conservando estos nombres.
 */
export const CV_FILES = {
  en: 'cv-ruslan-dominguez-en.pdf',
  fr: 'cv-ruslan-dominguez-fr.pdf',
} as const;

/** CV que enlaza el boton de la barra en cada idioma. */
export const NAV_CV: Record<Locale, keyof typeof CV_FILES> = {
  es: 'en',
  en: 'en',
  fr: 'fr',
};

export interface ProjectMedia {
  /** Rutas dentro de /public. Recomendado: public/proyectos/nombre.jpg */
  images?: { src: string; alt?: string }[];
  links?: { label: string; url: string }[];
}

/**
 * Area de cada proyecto, en el mismo orden que `projects.items`. Alimenta los
 * filtros de la seccion de proyectos y no cambia con el idioma.
 */
export const PROJECT_CATEGORY_OF: ProjectCategory[] = [
  'analog', // 01 LVDT
  'embedded', // 02 Plataforma educativa ATmega
  'analog', // 03 Biopotenciales EOG y sEMG
  'analog', // 04 Temperatura de precision
  'fpga-dsp', // 05 DSP por autocorrelacion
  'fpga-dsp', // 06 FPGA y VGA
  'embedded', // 07 IoT control de acceso
  'embedded', // 08 Persistencia de vision
  'embedded', // 09 Maqueta mecatronica de bolos
];

/**
 * Fotos y enlaces de cada proyecto (esquemas, fotos de montaje, GitHub).
 *
 * Van aparte del contenido traducido y se comparten entre los tres idiomas.
 * La clave es la posicion del proyecto dentro de `projects.items`, empezando
 * en 0. Todo es opcional: un proyecto sin entrada se ve igual, sin huecos.
 *
 *   export const PROJECT_MEDIA: Record<number, ProjectMedia> = {
 *     0: {
 *       images: [{ src: 'proyectos/lvdt.jpg', alt: 'Montaje del transductor' }],
 *       links: [{ label: 'GitHub', url: 'https://github.com/RuDomiv/lvdt' }],
 *     },
 *   };
 *
 * Si se omite `alt`, se usa el titulo del proyecto en el idioma de la pagina.
 * TODO(Ruslán): anadir fotos, esquemas y repositorios.
 */
export const PROJECT_MEDIA: Record<number, ProjectMedia> = {};

// ---------------------------------------------------------------------------
// ESPANOL
// ---------------------------------------------------------------------------

const es: Content = {
  meta: {
    title: 'Ruslán Domínguez Ivanova, Ingeniería Electrónica',
    description:
      'Estudiante de M1 (S7) en doble titulación de Ingeniería Electrónica en el INP-ENSEEIHT de Toulouse. Microelectrónica, diseño de circuitos de señal mixta, acondicionamiento analógico y sistemas embebidos.',
  },
  nav: {
    download: 'Descargar CV',
    langLabel: 'Idioma',
    skipToContent: 'Ir al contenido',
    menu: 'Navegación principal',
    menuOpen: 'Abrir menú',
    menuClose: 'Cerrar menú',
    home: 'Ruslán Domínguez, inicio',
    items: {
      welcome: 'Inicio',
      engineering: 'Ingeniería',
      career: 'Carrera y PPP',
      mobility: 'Movilidad',
      engagement: 'Compromiso',
      activities: 'Deporte',
    },
  },
  chapters: {
    engineering: {
      title: 'Formación de ingeniero',
      lead: 'Proyectos técnicos, formación académica y herramientas: la evidencia de lo que sé hacer.',
    },
    career: {
      title: 'Desarrollo profesional',
      lead: 'Mi Proyecto Personal y Profesional, la experiencia que lo sostiene y mi forma de trabajar.',
    },
    mobility: {
      title: 'Movilidad internacional',
      lead: 'Una doble titulación entre Colombia y Francia, cuatro idiomas y apertura a oportunidades en cualquier país.',
    },
    engagement: {
      title: 'Sostenibilidad y compromiso cívico',
      lead: 'Acoger, enseñar y compartir lo que sé han acompañado toda mi formación.',
    },
    activities: {
      title: 'Deporte y actividades',
      lead: 'El deporte, la montaña y la música me dan el equilibrio que necesito para sostener un ritmo académico exigente.',
    },
  },
  status: {
    soon: 'Próximamente',
    inProgress: 'En preparación',
    available: 'Disponible',
  },
  hero: {
    eyebrow: 'INP-ENSEEIHT, Toulouse, Francia',
    name: 'Ruslán Domínguez Ivanova',
    lead: 'Estudiante de M1 (S7) en doble titulación de Ingeniería Electrónica en el INP-ENSEEIHT (N7) de Toulouse, Francia. Me especializo en microelectrónica, diseño de circuitos de señal mixta, acondicionamiento analógico y sistemas embebidos.',
    facts: [
      { k: 'Especialidad', v: 'Microelectrónica, señal mixta y sistemas embebidos' },
      { k: 'Estudios', v: 'M1 (S7), INP-ENSEEIHT y Pontificia Universidad Javeriana' },
      { k: 'Ubicación', v: 'Toulouse, Francia' },
      { k: 'Busco', v: 'Práctica de 3 meses en electrónica, desde junio de 2027' },
      { k: 'Idiomas', v: 'Español, inglés, francés y ruso' },
    ],
    actionsLabel: 'Accesos rápidos',
    actions: {
      cvEn: 'CV en inglés',
      cvFr: 'CV en francés',
      ppp: 'Explorar mi PPP',
      linkedin: 'LinkedIn',
    },
    scrollCue: 'Continuar',
    photoAlt: 'Retrato de Ruslán Domínguez Ivanova',
  },
  highlight: {
    eyebrow: 'Estudios actuales',
    badge: 'Estudiante de M1, S7',
    school: 'INP-ENSEEIHT',
    city: 'Toulouse, Francia',
    rows: [
      { k: 'Programa', v: 'Doble titulación, segundo año del ciclo de ingeniero (M1)' },
      { k: 'Departamento', v: 'Electrónica, Energía Eléctrica y Automática (EEEA)' },
      { k: 'Itinerario', v: 'Electrónica, INSYS' },
      { k: 'Periodo', v: '2026 a 2028' },
      { k: 'Inicio', v: '7 de septiembre de 2026' },
    ],
  },
  about: {
    eyebrow: 'Perfil',
    title: 'Sobre mí',
    text: 'Mi trabajo se concentra en la microelectrónica, el diseño de circuitos de señal mixta, el acondicionamiento analógico y los sistemas embebidos. Diseño PCB con Altium Designer y KiCad, simulo con Cadence, describo hardware en VHDL y programo en C, C++ y Python. En el INP-ENSEEIHT profundizo en la integración de sistemas electrónicos.',
  },
  experience: {
    eyebrow: 'Trayectoria',
    title: 'Experiencia',
    lead: 'Tres asignaturas como asistente de docencia, la formación técnica del personal de una empresa y la coordinación de un programa de inducción, en paralelo a mi propia carrera.',
    orgs: [
      {
        name: 'Pontificia Universidad Javeriana',
        city: 'Bogotá, Colombia',
        jobs: [
          {
            role: 'Asistente de docencia',
            period: 'Enero de 2025 a febrero de 2026',
            detail:
              'Acompañé simultáneamente tres cursos: Electrónica analógica y aplicaciones, Análisis de sistemas dinámicos, y Diseño de sistemas con procesadores. Dirigí talleres y laboratorios, resolví consultas y participé en la evaluación.',
          },
          {
            role: 'Asistente administrativo',
            period: 'Junio de 2024',
            detail: 'Gestioné las inscripciones y la logística de la Escuela de Verano.',
          },
          {
            role: 'Coordinador del programa de inducción',
            period: 'Septiembre de 2023 a agosto de 2025',
            detail:
              'Ingresé como voluntario y asumí después la coordinación del grupo. Dirigí el comité de Clausura, encargado de planificar el cierre de la primera semana de los estudiantes nuevos.',
          },
        ],
      },
      {
        name: 'Centor & Cía S.A.S.',
        city: 'Bogotá, Colombia',
        jobs: [
          {
            role: 'Formador en electrónica',
            period: 'Diciembre de 2025 a febrero de 2026',
            detail:
              'Formé al personal técnico en electrónica analógica y digital, con énfasis en el diagnóstico de fallas de su línea de producción.',
          },
        ],
      },
    ],
  },
  projects: {
    eyebrow: 'Trabajo técnico',
    title: 'Proyectos',
    lead: 'Nueve proyectos académicos y de laboratorio. Filtra por área, cambia a la vista de lista o abre cada uno para ver su desarrollo completo con el método STAR.',
    filterLabel: 'Filtrar proyectos por área',
    viewLabel: 'Modo de visualización',
    filters: {
      all: 'Todos',
      analog: 'Analógico y señal mixta',
      embedded: 'Embebidos e IoT',
      'fpga-dsp': 'FPGA y DSP',
    },
    views: { grid: 'Cuadrícula', list: 'Lista' },
    statusText: 'Mostrando {n} de {total} proyectos',
    details: 'Ver detalles',
    close: 'Cerrar',
    star: {
      situation: 'Situación',
      task: 'Tarea',
      action: 'Acción',
      result: 'Resultado',
      tools: 'Herramientas y técnicas',
      lesson: 'Aprendizaje',
    },
    linksLabel: 'Material del proyecto',
    items: [
      {
        title: 'Sistema de acondicionamiento de señal mixta para transductores LVDT',
        summary:
          'Cadena de instrumentación de señal mixta para detectar microdesplazamientos y microfisuras en concreto.',
        tags: ['LVDT', 'Señal mixta', 'Instrumentación'],
        star: {
          situation:
            'Detectar microfisuras en estructuras de concreto exige medir desplazamientos muy pequeños, cuya señal queda cerca del nivel de ruido.',
          task: 'Diseñar la cadena completa de medición a partir de un transductor inductivo LVDT.',
          action:
            'Diseñé e implementé un sistema de instrumentación y acondicionamiento de señal mixta para transductores inductivos de variación lineal (LVDT), orientado a la caracterización y detección de microdesplazamientos y microfisuras en estructuras de concreto.',
          result:
            'La cadena de instrumentación alcanzó una resolución de 60 dB, suficiente para caracterizar microdesplazamientos y microfisuras.',
        },
      },
      {
        title: 'Plataforma educativa de hardware embebido y lógica digital',
        summary:
          'Tarjeta pedagógica con ATmega y guías prácticas para enseñar lógica digital y programación en C.',
        tags: ['PCB', 'ATmega', 'C', 'FSM'],
        star: {
          situation:
            'La enseñanza de lógica digital y programación embebida necesitaba un soporte práctico, económico y fácil de reproducir.',
          task: 'Diseñar y fabricar una tarjeta didáctica y el material de laboratorio que la acompaña.',
          action:
            'Diseñé y fabriqué una tarjeta de circuito impreso pedagógica basada en un microcontrolador ATmega en configuración Arduino Standalone, con registros de desplazamiento integrados. Desarrollé además las guías prácticas para la enseñanza de lógica digital, programación en C, arquitectura de máquinas de estados finitos (FSM) y control de periféricos.',
          result:
            'Una tarjeta fabricada y un conjunto de guías que cubren lógica digital, programación en C, máquinas de estados y control de periféricos.',
        },
      },
      {
        title: 'Adquisición y acondicionamiento de biopotenciales, EOG y sEMG',
        summary:
          'Etapas analógica y digital para adquirir señales EOG y sEMG con electrodos de superficie.',
        tags: ['EOG', 'sEMG', 'Filtrado activo', 'ADC'],
        star: {
          situation:
            'Las señales bioeléctricas son de muy baja amplitud y llegan contaminadas por ruido e interferencias.',
          task: 'Construir la cadena de adquisición desde los electrodos hasta la muestra digital.',
          action:
            'Desarrollé la etapa analógica y digital de un sistema de instrumentación bioelectrónica con electrodos de superficie, integrando amplificación de instrumentación, filtrado activo de bajo ruido y conversión analógico digital para el procesamiento de señales electrooculográficas (EOG) y electromiográficas (sEMG).',
          result:
            'Una cadena completa de adquisición, del electrodo a la señal digitalizada, lista para el procesamiento de señales EOG y sEMG.',
        },
      },
      {
        title: 'Sistema de digitalización e instrumentación de temperatura de precisión',
        summary:
          'Acondicionamiento, filtrado y digitalización de sensores de temperatura con alta linealidad.',
        tags: ['Acondicionamiento', 'Filtrado', 'ADC'],
        star: {
          situation:
            'Una medida de temperatura de precisión depende tanto del sensor como de la linealidad de toda la cadena de conversión.',
          task: 'Diseñar el acondicionamiento analógico y la digitalización de la señal del sensor.',
          action:
            'Diseñé e implementé la etapa de acondicionamiento analógico, filtrado de ruido y digitalización para sensores de temperatura, optimizando la precisión de la conversión lineal en circuitos de señal mixta.',
          result: 'Una cadena de medida con la linealidad de conversión optimizada y el ruido reducido.',
        },
      },
      {
        title: 'Algoritmo DSP de detección de patrones por autocorrelación',
        summary:
          'Algoritmos de autocorrelación en tiempo discreto para reconocer patrones y suprimir ruido.',
        tags: ['DSP', 'Autocorrelación', 'Tiempo discreto'],
        star: {
          situation:
            'Reconocer un patrón dentro de una señal ruidosa es un problema clásico del procesamiento digital.',
          task: 'Implementar un detector de patrones robusto frente al ruido.',
          action:
            'Implementé algoritmos de procesamiento digital de señales basados en filtros de autocorrelación en tiempo discreto, para el reconocimiento de patrones, la extracción de características y la supresión de ruido en señales complejas.',
          result:
            'Algoritmos capaces de reconocer patrones, extraer características y atenuar el ruido en señales complejas.',
        },
      },
      {
        title: 'Diseño de lógica digital y controladores de video en FPGA',
        summary:
          'Arquitectura VHDL para gráficos en tiempo real y sincronismo de video VGA sobre FPGA.',
        tags: ['VHDL', 'FPGA', 'VGA'],
        star: {
          situation:
            'Generar video en tiempo real impone restricciones estrictas de temporización, que se resuelven mejor en hardware.',
          task: 'Diseñar la arquitectura digital completa, desde las entradas del usuario hasta la señal de video.',
          action:
            'Diseñé la arquitectura de hardware digital en VHDL para la renderización de gráficos en tiempo real, la gestión de controladores de entrada y salida y la temporización de sincronismo de video (VGA), implementada sobre tarjetas FPGA.',
          result: 'Gráficos renderizados en tiempo real sobre una pantalla VGA desde una tarjeta FPGA.',
        },
      },
      {
        title: 'Sistema embebido e IoT para control de acceso',
        summary:
          'Prototipo de casillero inteligente con actuadores de solenoide y monitoreo inalámbrico.',
        tags: ['IoT', 'Inalámbrico', 'Solenoides'],
        star: {
          situation:
            'Un casillero compartido necesita controlar el acceso y conocer su estado sin intervención presencial.',
          task: 'Desarrollar un prototipo embebido con apertura controlada y supervisión remota.',
          action:
            'Desarrollé e implementé un prototipo embebido de casillero inteligente con conectividad IoT, integrando el control de actuadores electromecánicos de tipo solenoide, protocolos de comunicación inalámbrica y monitoreo de estado en tiempo real.',
          result:
            'Un prototipo que integra el control de actuadores, la comunicación inalámbrica y el monitoreo de estado en tiempo real.',
        },
      },
      {
        title: 'Display gráfico rotativo por persistencia de visión',
        summary:
          'Display rotativo de LED sincronizado con la posición angular mediante un microcontrolador AVR.',
        tags: ['AVR', 'Arduino', 'Matriz LED'],
        star: {
          situation:
            'Un display por persistencia de visión solo forma una imagen estable si la conmutación de los LED sigue con precisión la rotación.',
          task: 'Sincronizar la matriz de LED con la posición angular del sistema en movimiento.',
          action:
            'Diseñé e implementé un sistema embebido de despliegue visual basado en el fenómeno de persistencia de visión (POV), sincronizando la conmutación de matrices LED mediante un sensor de posición angular y control de temporización con un microcontrolador AVR programado con Arduino.',
          result:
            'Una imagen estable, obtenida al sincronizar el sensor de posición con la temporización del microcontrolador.',
        },
      },
      {
        title: 'Maqueta mecatrónica de juego de bolos con conteo automático',
        summary: 'Maqueta de bolos jugable que cuenta la puntuación de forma automática.',
        tags: ['Mecatrónica', 'Sensores', 'Control'],
        star: {
          situation:
            'En un juego de bolos, llevar la cuenta de la puntuación a mano es lento y propenso a errores.',
          task: 'Construir una maqueta jugable que contara la puntuación sin intervención.',
          action:
            'Integré una maqueta mecatrónica a escala, con sensores de presencia, actuadores y lógica de control, que permitía jugar y contaba la puntuación de forma automática.',
          result:
            'Una maqueta jugable con conteo automático de la puntuación. Los bolos se volvían a colocar a mano: la recolocación automática quedó fuera del alcance del proyecto.',
        },
      },
    ],
  },
  education: {
    eyebrow: 'Estudios',
    title: 'Formación',
    items: [
      {
        title: 'Ciclo de ingeniero, segundo año (M1)',
        org: 'INP-ENSEEIHT, Toulouse, Francia',
        period: 'Desde septiembre de 2026',
        detail: 'Doble titulación. Departamento EEEA, itinerario Electrónica INSYS.',
      },
      {
        title: 'Ingeniería Electrónica',
        org: 'Pontificia Universidad Javeriana, Bogotá, Colombia',
        period: '2023 a 2026',
        detail: 'Programa acreditado por ABET. Distinción San Pedro Claver, insignia Magis (2026).',
      },
      {
        title: 'Bachillerato',
        org: 'Colegio Refous, Cota, Cundinamarca',
        period: '2008 a 2022',
      },
      {
        title: 'Fundamentos de Programación y Tecnologías Digitales',
        org: 'MinTIC Colombia y Universidad Tecnológica de Pereira',
        period: '2022',
        detail: '320 horas',
      },
    ],
  },
  skills: {
    eyebrow: 'Caja de herramientas',
    title: 'Competencias técnicas',
    groups: [
      {
        label: 'Áreas',
        items: [
          'Circuitos de señal mixta',
          'Acondicionamiento analógico',
          'Microelectrónica',
          'Sistemas embebidos',
        ],
      },
      {
        label: 'Diseño electrónico',
        items: ['Altium Designer', 'KiCad', 'Cadence (SPICE)', 'Keysight ADS'],
      },
      { label: 'FPGA', items: ['VHDL', 'Verilog', 'Vivado', 'Quartus II'] },
      {
        label: 'Microcontroladores',
        items: ['AVR (ATmega)', 'ESP32', 'Raspberry Pi', 'PIC (MPLAB IDE)'],
      },
      { label: 'Cálculo científico', items: ['MATLAB', 'Simulink'] },
      { label: 'Programación', items: ['C', 'C++', 'Python'] },
    ],
  },
  soft: {
    eyebrow: 'Método',
    title: 'Cómo trabajo',
    items: [
      {
        label: 'Liderazgo',
        text: 'Coordinador del programa de inducción, tras dos años como voluntario.',
      },
      {
        label: 'Vocación docente',
        text: 'Asistente de docencia en tres asignaturas y formador de personal técnico.',
      },
      {
        label: 'Disciplina',
        text: 'Cinco semestres organizados para cumplir los requisitos de la doble titulación.',
      },
      {
        label: 'Adaptabilidad',
        text: 'Cuatro idiomas y dos sistemas universitarios.',
      },
      {
        label: 'Vocación de comunidad',
        text: 'Fomento activamente la inclusión, el respeto y la convivencia armónica en el campus.',
      },
    ],
  },
  pppTeaser: {
    eyebrow: 'Proyecto Personal y Profesional',
    title: 'Mi PPP',
    text: 'Cómo quiero construir mi carrera: tres planes a cinco años, entrevistas con referentes del sector, mi movilidad internacional y los documentos que evalúa el jurado del N7.',
    points: [
      'Plan A: diseño de circuitos integrados de señal mixta en NXP Semiconductors',
      'Plan B: ingeniería de hardware aeroespacial en Airbus',
      'Plan C: doctorado industrial CIFRE y, a largo plazo, docencia universitaria',
    ],
    cta: 'Explorar el PPP completo',
  },
  mobility: {
    eyebrow: 'Colombia y Francia',
    title: 'Doble titulación',
    lead: 'Mi experiencia central de movilidad es la doble titulación entre la Pontificia Universidad Javeriana y el INP-ENSEEIHT: dos sistemas de ingeniería, tres idiomas de trabajo y un cambio de país en mitad de la carrera.',
    routeLabel: 'Etapas de la doble titulación',
    route: [
      {
        place: 'Bogotá, Colombia',
        school: 'Pontificia Universidad Javeriana',
        period: '2023 a 2026',
        detail: 'Ingeniería Electrónica, programa acreditado por ABET.',
      },
      {
        place: 'Toulouse, Francia',
        school: 'INP-ENSEEIHT',
        period: '2026 a 2028',
        detail: 'Ciclo de ingeniero, departamento EEEA, itinerario INSYS.',
      },
    ],
    points: [
      {
        label: 'Apertura internacional',
        text: 'Abierto a prácticas y oportunidades profesionales en cualquier país, en particular en los polos europeos de semiconductores y aeronáutica.',
      },
      {
        label: 'Idiomas de trabajo',
        text: 'Estudio en francés, trabajo con documentación técnica en inglés y mantengo el ruso en el ámbito familiar.',
      },
    ],
    pppLink: 'Ver la movilidad en mi PPP',
  },
  languages: {
    eyebrow: 'Cuatro idiomas',
    title: 'Idiomas',
    lead: 'Una lengua materna, dos idiomas de trabajo y una lengua familiar. Niveles según el Marco Común Europeo de Referencia.',
    items: [
      { name: 'Español', level: 'Nativo', note: 'Lengua materna' },
      { name: 'Inglés', level: 'C1', note: 'Uso académico y técnico' },
      { name: 'Francés', level: 'B2 (TCF)', note: 'Lengua de estudio en el INP-ENSEEIHT' },
      { name: 'Ruso', level: 'B2', note: 'Lengua familiar' },
    ],
  },
  engagement: {
    eyebrow: 'Comunidad',
    title: 'Compromiso',
    items: [
      {
        label: 'Coordinador del programa de inducción',
        period: 'Septiembre de 2023 a agosto de 2025',
        text: 'Ingresé como voluntario para acoger a los estudiantes nuevos de la Pontificia Universidad Javeriana y asumí después la coordinación del grupo. Dirigí el comité de Clausura de la semana de inducción.',
      },
      {
        label: 'Transmisión de conocimiento',
        period: '2025 a 2026',
        text: 'Como asistente de docencia y formador de personal, acompañé a estudiantes y técnicos en electrónica analógica y digital.',
      },
      {
        label: 'Inclusión y convivencia',
        text: 'Fomento activamente la inclusión, el respeto y la convivencia armónica en el campus.',
      },
      {
        label: 'Compromiso RSE en el INP-ENSEEIHT',
        text: 'Compromiso de responsabilidad social y ambiental dentro del N7, que se definirá durante el año académico.',
        status: 'soon',
      },
    ],
  },
  activities: {
    eyebrow: 'Equilibrio personal',
    title: 'Fuera del laboratorio',
    items: [
      {
        label: 'Ultimate frisbee',
        text: 'Juego en el club de la Asociación Deportiva del INP Toulouse.',
      },
      {
        label: 'Senderismo de montaña',
        text: 'Recorro los Pirineos, a pocas horas de Toulouse.',
      },
      {
        label: 'Piano',
        text: 'Participé en las actividades interfacultades de piano de la Pontificia Universidad Javeriana.',
      },
      {
        label: 'Fútbol sala',
        text: 'Jugué fútbol sala en la universidad, en paralelo a mis estudios.',
      },
    ],
  },
  contact: {
    eyebrow: 'Siguiente paso',
    title: 'Contacto',
    lead: 'Quedo atento a propuestas de prácticas, colaboración académica o cualquier conversación sobre electrónica.',
    emailLabel: 'Correo institucional',
    secondaryEmailLabel: 'Correo secundario',
    profilesLabel: 'Perfiles',
    locationLabel: 'Ubicación',
    location: 'Toulouse, Francia',
    cvLabel: 'Currículum en PDF',
    newTab: 'se abre en una pestaña nueva',
  },
  footer: {
    updated: 'Actualizado en diciembre de 2026',
    location: 'Toulouse, Francia',
  },
};

// ---------------------------------------------------------------------------
// ENGLISH
// ---------------------------------------------------------------------------

const en: Content = {
  meta: {
    title: 'Ruslán Domínguez Ivanova, Electronic Engineering',
    description:
      'M1 (S7) double degree student in Electronic Engineering at INP-ENSEEIHT, Toulouse. Microelectronics, mixed-signal circuit design, analog conditioning and embedded systems.',
  },
  nav: {
    download: 'Download CV',
    langLabel: 'Language',
    skipToContent: 'Skip to content',
    menu: 'Main navigation',
    menuOpen: 'Open menu',
    menuClose: 'Close menu',
    home: 'Ruslán Domínguez, home',
    items: {
      welcome: 'Welcome',
      engineering: 'Engineering',
      career: 'Career & PPP',
      mobility: 'Mobility',
      engagement: 'Engagement',
      activities: 'Sport',
    },
  },
  chapters: {
    engineering: {
      title: 'Engineering course',
      lead: 'Technical projects, academic background and tools: the evidence of what I can do.',
    },
    career: {
      title: 'Career development',
      lead: 'My Personal and Professional Project, the experience behind it and the way I work.',
    },
    mobility: {
      title: 'International mobility',
      lead: 'A double degree between Colombia and France, four languages and openness to opportunities in any country.',
    },
    engagement: {
      title: 'Sustainability and civic engagement',
      lead: 'Welcoming, teaching and sharing what I know have been part of my whole education.',
    },
    activities: {
      title: 'Sport and activities',
      lead: 'Sport, mountains and music give me the balance I need to sustain a demanding academic pace.',
    },
  },
  status: {
    soon: 'Coming soon',
    inProgress: 'In progress',
    available: 'Available',
  },
  hero: {
    eyebrow: 'INP-ENSEEIHT, Toulouse, France',
    name: 'Ruslán Domínguez Ivanova',
    lead: 'M1 (S7) student in the double degree in Electronic Engineering at INP-ENSEEIHT (N7), Toulouse, France. I specialise in microelectronics, mixed-signal circuit design, analog conditioning and embedded systems.',
    facts: [
      { k: 'Specialty', v: 'Microelectronics, mixed-signal and embedded systems' },
      { k: 'Studies', v: 'M1 (S7), INP-ENSEEIHT and Pontificia Universidad Javeriana' },
      { k: 'Location', v: 'Toulouse, France' },
      { k: 'Looking for', v: '3-month electronics internship, from June 2027' },
      { k: 'Languages', v: 'Spanish, English, French and Russian' },
    ],
    actionsLabel: 'Quick links',
    actions: {
      cvEn: 'CV in English',
      cvFr: 'CV in French',
      ppp: 'Explore my PPP',
      linkedin: 'LinkedIn',
    },
    scrollCue: 'Continue',
    photoAlt: 'Portrait of Ruslán Domínguez Ivanova',
  },
  highlight: {
    eyebrow: 'Current studies',
    badge: 'M1 student, S7',
    school: 'INP-ENSEEIHT',
    city: 'Toulouse, France',
    rows: [
      { k: 'Programme', v: 'Double degree, second year of the engineering cycle (M1)' },
      { k: 'Department', v: 'Electronics, Electrical Energy and Automation (EEEA)' },
      { k: 'Track', v: 'Electronics, INSYS' },
      { k: 'Period', v: '2026 to 2028' },
      { k: 'Start', v: '7 September 2026' },
    ],
  },
  about: {
    eyebrow: 'Profile',
    title: 'About me',
    text: 'My work focuses on microelectronics, mixed-signal circuit design, analog conditioning and embedded systems. I design PCBs with Altium Designer and KiCad, simulate with Cadence, describe hardware in VHDL and program in C, C++ and Python. At INP-ENSEEIHT I am deepening my knowledge of electronic systems integration.',
  },
  experience: {
    eyebrow: 'Track record',
    title: 'Experience',
    lead: 'Three courses as a teaching assistant, technical training for a company’s staff and the coordination of an induction programme, alongside my own degree.',
    orgs: [
      {
        name: 'Pontificia Universidad Javeriana',
        city: 'Bogotá, Colombia',
        jobs: [
          {
            role: 'Teaching assistant',
            period: 'January 2025 to February 2026',
            detail:
              'I supported three courses at the same time: Analog Electronics and Applications, Dynamic Systems Analysis, and Processor-Based System Design. I led tutorials and labs, answered questions and took part in assessment.',
          },
          {
            role: 'Administrative assistant',
            period: 'June 2024',
            detail: 'I managed enrolment and logistics for the Summer School.',
          },
          {
            role: 'Induction programme coordinator',
            period: 'September 2023 to August 2025',
            detail:
              'I joined as a volunteer and later took over the coordination of the group. I led the Closing Committee, responsible for planning the end of the new students’ first week.',
          },
        ],
      },
      {
        name: 'Centor & Cía S.A.S.',
        city: 'Bogotá, Colombia',
        jobs: [
          {
            role: 'Electronics trainer',
            period: 'December 2025 to February 2026',
            detail:
              'I trained technical staff in analog and digital electronics, with a focus on fault diagnosis on their production line.',
          },
        ],
      },
    ],
  },
  projects: {
    eyebrow: 'Technical work',
    title: 'Projects',
    lead: 'Nine academic and laboratory projects. Filter by area, switch to the list view or open each one to read its full STAR breakdown.',
    filterLabel: 'Filter projects by area',
    viewLabel: 'Display mode',
    filters: {
      all: 'All',
      analog: 'Analog & mixed-signal',
      embedded: 'Embedded & IoT',
      'fpga-dsp': 'FPGA & DSP',
    },
    views: { grid: 'Grid', list: 'List' },
    statusText: 'Showing {n} of {total} projects',
    details: 'View details',
    close: 'Close',
    star: {
      situation: 'Situation',
      task: 'Task',
      action: 'Action',
      result: 'Result',
      tools: 'Tools and techniques',
      lesson: 'Lesson learned',
    },
    linksLabel: 'Project material',
    items: [
      {
        title: 'Mixed-signal conditioning system for LVDT transducers',
        summary:
          'Mixed-signal instrumentation chain to detect micro-displacements and micro-cracks in concrete.',
        tags: ['LVDT', 'Mixed-signal', 'Instrumentation'],
        star: {
          situation:
            'Detecting micro-cracks in concrete structures requires measuring very small displacements, whose signal sits close to the noise floor.',
          task: 'Design the complete measurement chain around an inductive LVDT transducer.',
          action:
            'I designed and implemented an instrumentation and mixed-signal conditioning system for linear variable differential transformers (LVDT), aimed at characterising and detecting micro-displacements and micro-cracks in concrete structures.',
          result:
            'The instrumentation chain reached a resolution of 60 dB, enough to characterise micro-displacements and micro-cracks.',
        },
      },
      {
        title: 'Educational platform for embedded hardware and digital logic',
        summary:
          'ATmega teaching board and lab guides for digital logic and C programming courses.',
        tags: ['PCB', 'ATmega', 'C', 'FSM'],
        star: {
          situation:
            'Teaching digital logic and embedded programming needed a practical, low-cost and easily reproducible platform.',
          task: 'Design and manufacture a teaching board and the lab material that goes with it.',
          action:
            'I designed and manufactured an educational printed circuit board based on an ATmega microcontroller in Arduino Standalone configuration, with integrated shift registers. I also developed practical guides for teaching digital logic, C programming, finite state machine (FSM) architecture and peripheral control.',
          result:
            'A manufactured board and a set of guides covering digital logic, C programming, state machines and peripheral control.',
        },
      },
      {
        title: 'Acquisition and conditioning of biopotentials, EOG and sEMG',
        summary: 'Analog and digital stages to acquire EOG and sEMG signals with surface electrodes.',
        tags: ['EOG', 'sEMG', 'Active filtering', 'ADC'],
        star: {
          situation:
            'Bioelectric signals have a very low amplitude and arrive contaminated by noise and interference.',
          task: 'Build the acquisition chain from the electrodes to the digital sample.',
          action:
            'I developed the analog and digital stages of a bioelectronic instrumentation system with surface electrodes, integrating instrumentation amplification, active low-noise filtering and analog-to-digital conversion for processing electrooculographic (EOG) and electromyographic (sEMG) signals.',
          result:
            'A complete acquisition chain, from electrode to digitised signal, ready for EOG and sEMG processing.',
        },
      },
      {
        title: 'Precision temperature instrumentation and digitisation system',
        summary: 'Conditioning, filtering and digitisation of temperature sensors with high linearity.',
        tags: ['Conditioning', 'Filtering', 'ADC'],
        star: {
          situation:
            'A precision temperature measurement depends as much on the sensor as on the linearity of the whole conversion chain.',
          task: 'Design the analog conditioning and digitisation of the sensor signal.',
          action:
            'I designed and implemented the analog conditioning, noise filtering and digitisation stages for temperature sensors, optimising linear conversion accuracy in mixed-signal circuits.',
          result: 'A measurement chain with optimised conversion linearity and reduced noise.',
        },
      },
      {
        title: 'DSP pattern detection algorithm via autocorrelation',
        summary: 'Discrete-time autocorrelation algorithms to recognise patterns and suppress noise.',
        tags: ['DSP', 'Autocorrelation', 'Discrete time'],
        star: {
          situation: 'Recognising a pattern inside a noisy signal is a classic digital signal processing problem.',
          task: 'Implement a pattern detector that is robust to noise.',
          action:
            'I implemented digital signal processing algorithms based on discrete-time autocorrelation filters for pattern recognition, feature extraction and noise suppression in complex signals.',
          result:
            'Algorithms able to recognise patterns, extract features and attenuate noise in complex signals.',
        },
      },
      {
        title: 'Digital logic design and video controllers on FPGA',
        summary: 'VHDL architecture for real-time graphics and VGA video timing on FPGA.',
        tags: ['VHDL', 'FPGA', 'VGA'],
        star: {
          situation:
            'Generating real-time video imposes strict timing constraints, which are best handled in hardware.',
          task: 'Design the full digital architecture, from user inputs to the video signal.',
          action:
            'I designed the digital hardware architecture in VHDL for real-time graphics rendering, input/output controller management and video synchronisation timing (VGA), implemented on FPGA boards.',
          result: 'Real-time graphics rendered on a VGA display from an FPGA board.',
        },
      },
      {
        title: 'Embedded IoT system for access control',
        summary: 'Smart locker prototype with solenoid actuators and wireless monitoring.',
        tags: ['IoT', 'Wireless', 'Solenoids'],
        star: {
          situation:
            'A shared locker needs to control access and report its state without anyone being physically present.',
          task: 'Develop an embedded prototype with controlled opening and remote supervision.',
          action:
            'I developed and implemented an embedded smart locker prototype with IoT connectivity, integrating solenoid electromechanical actuator control, wireless communication protocols and real-time status monitoring.',
          result:
            'A prototype that combines actuator control, wireless communication and real-time status monitoring.',
        },
      },
      {
        title: 'Rotating graphic display using persistence of vision',
        summary: 'Rotating LED display synchronised with angular position by an AVR microcontroller.',
        tags: ['AVR', 'Arduino', 'LED matrix'],
        star: {
          situation:
            'A persistence of vision display only forms a stable image if LED switching precisely follows the rotation.',
          task: 'Synchronise the LED matrix with the angular position of the moving system.',
          action:
            'I designed and implemented an embedded visual display system based on the persistence of vision (POV) phenomenon, synchronising LED matrix switching via an angular position sensor and timing control with an AVR microcontroller programmed in Arduino.',
          result:
            'A stable image, obtained by synchronising the position sensor with the microcontroller’s timing.',
        },
      },
      {
        title: 'Mechatronic bowling model with automatic scoring',
        summary: 'Playable scale bowling model that counts the score automatically.',
        tags: ['Mechatronics', 'Sensors', 'Control'],
        star: {
          situation: 'In a bowling game, keeping score by hand is slow and error-prone.',
          task: 'Build a playable model that counts the score without human input.',
          action:
            'I integrated a scale mechatronic model, with presence sensors, actuators and control logic, that could be played and counted the score automatically.',
          result:
            'A playable model with automatic score counting. Pins were reset by hand: automatic pin resetting was outside the scope of the project.',
        },
      },
    ],
  },
  education: {
    eyebrow: 'Studies',
    title: 'Education',
    items: [
      {
        title: 'Engineering degree, second year (M1)',
        org: 'INP-ENSEEIHT, Toulouse, France',
        period: 'Since September 2026',
        detail: 'Double degree. EEEA department, Electronics track INSYS.',
      },
      {
        title: 'Electronic Engineering',
        org: 'Pontificia Universidad Javeriana, Bogotá, Colombia',
        period: '2023 to 2026',
        detail: 'ABET-accredited programme. San Pedro Claver distinction, Magis insignia (2026).',
      },
      {
        title: 'High School Diploma',
        org: 'Colegio Refous, Cota, Cundinamarca',
        period: '2008 to 2022',
      },
      {
        title: 'Fundamentals of Programming and Digital Technologies',
        org: 'MinTIC Colombia and Universidad Tecnológica de Pereira',
        period: '2022',
        detail: '320 hours',
      },
    ],
  },
  skills: {
    eyebrow: 'Toolkit',
    title: 'Technical skills',
    groups: [
      {
        label: 'Areas',
        items: [
          'Mixed-signal circuits',
          'Analog conditioning',
          'Microelectronics',
          'Embedded systems',
        ],
      },
      {
        label: 'Electronic design',
        items: ['Altium Designer', 'KiCad', 'Cadence (SPICE)', 'Keysight ADS'],
      },
      { label: 'FPGA', items: ['VHDL', 'Verilog', 'Vivado', 'Quartus II'] },
      {
        label: 'Microcontrollers',
        items: ['AVR (ATmega)', 'ESP32', 'Raspberry Pi', 'PIC (MPLAB IDE)'],
      },
      { label: 'Scientific computing', items: ['MATLAB', 'Simulink'] },
      { label: 'Programming', items: ['C', 'C++', 'Python'] },
    ],
  },
  soft: {
    eyebrow: 'Approach',
    title: 'How I work',
    items: [
      {
        label: 'Leadership',
        text: 'Induction programme coordinator, after two years as a volunteer.',
      },
      {
        label: 'Teaching vocation',
        text: 'Teaching assistant in three courses and trainer of technical staff.',
      },
      {
        label: 'Discipline',
        text: 'Five semesters organised to meet the double degree requirements.',
      },
      {
        label: 'Adaptability',
        text: 'Four languages and two university systems.',
      },
      {
        label: 'Community commitment',
        text: 'I actively promote inclusion, respect and harmonious coexistence on campus.',
      },
    ],
  },
  pppTeaser: {
    eyebrow: 'Personal and Professional Project',
    title: 'My PPP',
    text: 'How I intend to build my career: three five-year plans, interviews with role models in the field, my international mobility and the documents assessed by the N7 jury.',
    points: [
      'Plan A: mixed-signal integrated circuit design at NXP Semiconductors',
      'Plan B: aerospace hardware engineering at Airbus',
      'Plan C: CIFRE industrial PhD and, in the long run, university teaching',
    ],
    cta: 'Explore the full PPP',
  },
  mobility: {
    eyebrow: 'Colombia and France',
    title: 'Double degree',
    lead: 'My core international mobility experience is the double degree between Pontificia Universidad Javeriana and INP-ENSEEIHT: two engineering systems, three working languages and a change of country halfway through my studies.',
    routeLabel: 'Stages of the double degree',
    route: [
      {
        place: 'Bogotá, Colombia',
        school: 'Pontificia Universidad Javeriana',
        period: '2023 to 2026',
        detail: 'Electronic Engineering, ABET-accredited programme.',
      },
      {
        place: 'Toulouse, France',
        school: 'INP-ENSEEIHT',
        period: '2026 to 2028',
        detail: 'Engineering cycle, EEEA department, INSYS track.',
      },
    ],
    points: [
      {
        label: 'Global openness',
        text: 'Open to internships and career opportunities in any country, especially in Europe’s semiconductor and aerospace hubs.',
      },
      {
        label: 'Working languages',
        text: 'I study in French, work with technical documentation in English and keep Russian as a family language.',
      },
    ],
    pppLink: 'See mobility in my PPP',
  },
  languages: {
    eyebrow: 'Four languages',
    title: 'Languages',
    lead: 'One mother tongue, two working languages and a family language. Levels according to the Common European Framework of Reference.',
    items: [
      { name: 'Spanish', level: 'Native', note: 'Mother tongue' },
      { name: 'English', level: 'C1', note: 'Academic and technical use' },
      { name: 'French', level: 'B2 (TCF)', note: 'Language of study at INP-ENSEEIHT' },
      { name: 'Russian', level: 'B2', note: 'Family language' },
    ],
  },
  engagement: {
    eyebrow: 'Community',
    title: 'Engagement',
    items: [
      {
        label: 'Induction programme coordinator',
        period: 'September 2023 to August 2025',
        text: 'I joined as a volunteer to welcome new students at Pontificia Universidad Javeriana and later took over the coordination of the group. I led the Closing Committee of the induction week.',
      },
      {
        label: 'Knowledge sharing',
        period: '2025 to 2026',
        text: 'As a teaching assistant and staff trainer, I supported students and technicians in analog and digital electronics.',
      },
      {
        label: 'Inclusion and coexistence',
        text: 'I actively promote inclusion, respect and harmonious coexistence on campus.',
      },
      {
        label: 'CSR engagement at INP-ENSEEIHT',
        text: 'A social and environmental responsibility commitment within N7, to be defined during the academic year.',
        status: 'soon',
      },
    ],
  },
  activities: {
    eyebrow: 'Personal balance',
    title: 'Beyond the lab',
    items: [
      {
        label: 'Ultimate frisbee',
        text: 'I play in the INP Toulouse sports association club (AS INP).',
      },
      {
        label: 'Mountain hiking',
        text: 'I explore the Pyrenees, a few hours from Toulouse.',
      },
      {
        label: 'Piano',
        text: 'I took part in the inter-faculty piano activities at Pontificia Universidad Javeriana.',
      },
      {
        label: 'Futsal',
        text: 'I played futsal at university, alongside my studies.',
      },
    ],
  },
  contact: {
    eyebrow: 'Next step',
    title: 'Contact',
    lead: 'I am open to internship proposals, academic collaboration or any conversation about electronics.',
    emailLabel: 'School email',
    secondaryEmailLabel: 'Secondary email',
    profilesLabel: 'Profiles',
    locationLabel: 'Location',
    location: 'Toulouse, France',
    cvLabel: 'Résumé in PDF',
    newTab: 'opens in a new tab',
  },
  footer: {
    updated: 'Updated in December 2026',
    location: 'Toulouse, France',
  },
};

// ---------------------------------------------------------------------------
// FRANCAIS
// ---------------------------------------------------------------------------

const fr: Content = {
  meta: {
    title: 'Ruslán Domínguez Ivanova, Génie Électronique',
    description:
      'Élève-ingénieur en M1 (S7), double diplôme en électronique à l’INP-ENSEEIHT de Toulouse. Microélectronique, conception de circuits à signaux mixtes, conditionnement analogique et systèmes embarqués.',
  },
  nav: {
    download: 'Télécharger le CV',
    langLabel: 'Langue',
    skipToContent: 'Aller au contenu',
    menu: 'Navigation principale',
    menuOpen: 'Ouvrir le menu',
    menuClose: 'Fermer le menu',
    home: 'Ruslán Domínguez, accueil',
    items: {
      welcome: 'Accueil',
      engineering: 'Ingénierie',
      career: 'Carrière & PPP',
      mobility: 'Mobilité',
      engagement: 'Engagement',
      activities: 'Sport',
    },
  },
  chapters: {
    engineering: {
      title: 'Parcours ingénieur',
      lead: 'Projets techniques, formation académique et outils : la preuve de ce que je sais faire.',
    },
    career: {
      title: 'Développement de carrière',
      lead: 'Mon Projet Personnel et Professionnel, l’expérience qui le soutient et ma façon de travailler.',
    },
    mobility: {
      title: 'Mobilité internationale',
      lead: 'Un double diplôme entre la Colombie et la France, quatre langues et une ouverture aux opportunités dans tous les pays.',
    },
    engagement: {
      title: 'Développement durable et engagement citoyen',
      lead: 'Accueillir, enseigner et partager ce que je sais ont accompagné toute ma formation.',
    },
    activities: {
      title: 'Sport et activités',
      lead: 'Le sport, la montagne et la musique m’apportent l’équilibre nécessaire pour tenir un rythme académique exigeant.',
    },
  },
  status: {
    soon: 'Bientôt disponible',
    inProgress: 'En préparation',
    available: 'Disponible',
  },
  hero: {
    eyebrow: 'INP-ENSEEIHT, Toulouse, France',
    name: 'Ruslán Domínguez Ivanova',
    lead: 'Élève-ingénieur en M1 (S7), en double diplôme d’électronique à l’INP-ENSEEIHT (N7) de Toulouse. Je me spécialise en microélectronique, conception de circuits à signaux mixtes, conditionnement analogique et systèmes embarqués.',
    facts: [
      { k: 'Spécialité', v: 'Microélectronique, signaux mixtes et systèmes embarqués' },
      { k: 'Études', v: 'M1 (S7), INP-ENSEEIHT et Pontificia Universidad Javeriana' },
      { k: 'Localisation', v: 'Toulouse, France' },
      { k: 'Recherche', v: 'Stage de 3 mois en électronique, à partir de juin 2027' },
      { k: 'Langues', v: 'Espagnol, anglais, français et russe' },
    ],
    actionsLabel: 'Accès rapides',
    actions: {
      cvEn: 'CV en anglais',
      cvFr: 'CV en français',
      ppp: 'Découvrir mon PPP',
      linkedin: 'LinkedIn',
    },
    scrollCue: 'Continuer',
    photoAlt: 'Portrait de Ruslán Domínguez Ivanova',
  },
  highlight: {
    eyebrow: 'Études actuelles',
    badge: 'Élève en M1, S7',
    school: 'INP-ENSEEIHT',
    city: 'Toulouse, France',
    rows: [
      { k: 'Programme', v: 'Double diplôme, deuxième année du cycle ingénieur (M1)' },
      { k: 'Département', v: 'Électronique, Énergie Électrique et Automatique (EEEA)' },
      { k: 'Parcours', v: 'Électronique, INSYS' },
      { k: 'Période', v: '2026 à 2028' },
      { k: 'Rentrée', v: '7 septembre 2026' },
    ],
  },
  about: {
    eyebrow: 'Profil',
    title: 'À propos de moi',
    text: 'Mon travail porte sur la microélectronique, la conception de circuits à signaux mixtes, le conditionnement analogique et les systèmes embarqués. Je conçois des PCB avec Altium Designer et KiCad, je simule avec Cadence, je décris du matériel en VHDL et je programme en C, C++ et Python. À l’INP-ENSEEIHT, j’approfondis l’intégration de systèmes électroniques.',
  },
  experience: {
    eyebrow: 'Parcours',
    title: 'Expérience',
    lead: 'Trois matières comme assistant d’enseignement, la formation technique du personnel d’une entreprise et la coordination d’un programme d’intégration, en parallèle de mes propres études.',
    orgs: [
      {
        name: 'Pontificia Universidad Javeriana',
        city: 'Bogotá, Colombie',
        jobs: [
          {
            role: 'Assistant d’enseignement (TD et TP)',
            period: 'Janvier 2025 à février 2026',
            detail:
              'J’ai encadré simultanément trois cours : Électronique analogique et applications, Analyse des systèmes dynamiques, et Conception de systèmes à processeurs. J’ai animé des TD et des TP, répondu aux questions et participé à l’évaluation.',
          },
          {
            role: 'Assistant administratif',
            period: 'Juin 2024',
            detail: 'J’ai géré les inscriptions et la logistique de l’École d’été.',
          },
          {
            role: 'Coordinateur du programme d’intégration',
            period: 'Septembre 2023 à août 2025',
            detail:
              'Entré comme bénévole, j’ai ensuite assuré la coordination du groupe. J’ai présidé le comité de clôture, chargé de planifier la fin de la première semaine des nouveaux étudiants.',
          },
        ],
      },
      {
        name: 'Centor & Cía S.A.S.',
        city: 'Bogotá, Colombie',
        jobs: [
          {
            role: 'Formateur en électronique',
            period: 'Décembre 2025 à février 2026',
            detail:
              'J’ai formé le personnel technique en électronique analogique et numérique, en orientant la formation vers le diagnostic des pannes de leur ligne de production.',
          },
        ],
      },
    ],
  },
  projects: {
    eyebrow: 'Travail technique',
    title: 'Projets',
    lead: 'Neuf projets académiques et de laboratoire. Filtrez par domaine, passez en vue liste ou ouvrez chaque projet pour lire son développement complet selon la méthode STAR.',
    filterLabel: 'Filtrer les projets par domaine',
    viewLabel: 'Mode d’affichage',
    filters: {
      all: 'Tous',
      analog: 'Analogique et signaux mixtes',
      embedded: 'Embarqué et IoT',
      'fpga-dsp': 'FPGA et DSP',
    },
    views: { grid: 'Grille', list: 'Liste' },
    statusText: '{n} projets affichés sur {total}',
    details: 'Voir le détail',
    close: 'Fermer',
    star: {
      situation: 'Situation',
      task: 'Tâche',
      action: 'Action',
      result: 'Résultat',
      tools: 'Outils et techniques',
      lesson: 'Ce que j’en retiens',
    },
    linksLabel: 'Ressources du projet',
    items: [
      {
        title: 'Système de conditionnement de signal mixte pour capteurs LVDT',
        summary:
          'Chaîne d’instrumentation à signaux mixtes pour détecter des microdéplacements et des microfissures dans le béton.',
        tags: ['LVDT', 'Signaux mixtes', 'Instrumentation'],
        star: {
          situation:
            'Détecter des microfissures dans des structures en béton suppose de mesurer de très petits déplacements, dont le signal est proche du plancher de bruit.',
          task: 'Concevoir la chaîne de mesure complète autour d’un capteur inductif LVDT.',
          action:
            'J’ai conçu et réalisé un système d’instrumentation et de conditionnement de signal mixte pour capteurs inductifs à variation linéaire (LVDT), destiné à la caractérisation et à la détection de microdéplacements et de microfissures dans des structures en béton.',
          result:
            'La chaîne d’instrumentation a atteint une résolution de 60 dB, suffisante pour caractériser les microdéplacements et les microfissures.',
        },
      },
      {
        title: 'Plateforme pédagogique de matériel embarqué et de logique numérique',
        summary:
          'Carte pédagogique à ATmega et guides de TP pour enseigner la logique numérique et le C.',
        tags: ['PCB', 'ATmega', 'C', 'FSM'],
        star: {
          situation:
            'L’enseignement de la logique numérique et de la programmation embarquée manquait d’un support pratique, peu coûteux et facile à reproduire.',
          task: 'Concevoir et fabriquer une carte pédagogique et le matériel de TP associé.',
          action:
            'J’ai conçu et fabriqué une carte de circuit imprimé pédagogique basée sur un microcontrôleur ATmega en configuration Arduino Standalone, avec registres à décalage intégrés. J’ai également rédigé les guides pratiques pour l’enseignement de la logique numérique, de la programmation en C, de l’architecture des machines à états finis (FSM) et de la commande de périphériques.',
          result:
            'Une carte fabriquée et un ensemble de guides couvrant la logique numérique, le C, les machines à états et la commande de périphériques.',
        },
      },
      {
        title: 'Acquisition et conditionnement de biopotentiels, EOG et sEMG',
        summary:
          'Étages analogique et numérique pour acquérir des signaux EOG et sEMG avec des électrodes de surface.',
        tags: ['EOG', 'sEMG', 'Filtrage actif', 'CAN'],
        star: {
          situation:
            'Les signaux bioélectriques ont une très faible amplitude et arrivent pollués par le bruit et les interférences.',
          task: 'Construire la chaîne d’acquisition, des électrodes jusqu’à l’échantillon numérique.',
          action:
            'J’ai développé l’étage analogique et numérique d’un système d’instrumentation bioélectronique avec électrodes de surface, intégrant l’amplification d’instrumentation, le filtrage actif à faible bruit et la conversion analogique-numérique pour le traitement des signaux électro-oculographiques (EOG) et électromyographiques (sEMG).',
          result:
            'Une chaîne d’acquisition complète, de l’électrode au signal numérisé, prête pour le traitement des signaux EOG et sEMG.',
        },
      },
      {
        title: 'Système d’instrumentation et de numérisation de température de précision',
        summary:
          'Conditionnement, filtrage et numérisation de capteurs de température avec une forte linéarité.',
        tags: ['Conditionnement', 'Filtrage', 'CAN'],
        star: {
          situation:
            'Une mesure de température de précision dépend autant du capteur que de la linéarité de toute la chaîne de conversion.',
          task: 'Concevoir le conditionnement analogique et la numérisation du signal du capteur.',
          action:
            'J’ai conçu et réalisé les étages de conditionnement analogique, de filtrage du bruit et de numérisation pour capteurs de température, en optimisant la précision de la conversion linéaire dans des circuits à signal mixte.',
          result: 'Une chaîne de mesure à la linéarité de conversion optimisée et au bruit réduit.',
        },
      },
      {
        title: 'Algorithme DSP de détection de motifs par autocorrélation',
        summary:
          'Algorithmes d’autocorrélation en temps discret pour reconnaître des motifs et supprimer le bruit.',
        tags: ['DSP', 'Autocorrélation', 'Temps discret'],
        star: {
          situation:
            'Reconnaître un motif dans un signal bruité est un problème classique du traitement numérique du signal.',
          task: 'Implémenter un détecteur de motifs robuste au bruit.',
          action:
            'J’ai implémenté des algorithmes de traitement numérique du signal basés sur des filtres d’autocorrélation en temps discret, pour la reconnaissance de motifs, l’extraction de caractéristiques et la suppression du bruit dans des signaux complexes.',
          result:
            'Des algorithmes capables de reconnaître des motifs, d’extraire des caractéristiques et d’atténuer le bruit dans des signaux complexes.',
        },
      },
      {
        title: 'Conception de logique numérique et contrôleurs vidéo sur FPGA',
        summary: 'Architecture VHDL pour le rendu graphique temps réel et la synchronisation VGA sur FPGA.',
        tags: ['VHDL', 'FPGA', 'VGA'],
        star: {
          situation:
            'Générer de la vidéo en temps réel impose des contraintes de temporisation strictes, mieux traitées en matériel.',
          task: 'Concevoir l’architecture numérique complète, des entrées utilisateur jusqu’au signal vidéo.',
          action:
            'J’ai conçu l’architecture matérielle numérique en VHDL pour le rendu graphique en temps réel, la gestion des contrôleurs d’entrée et de sortie et la temporisation de synchronisation vidéo (VGA), implémentée sur cartes FPGA.',
          result: 'Un rendu graphique en temps réel sur écran VGA, piloté par une carte FPGA.',
        },
      },
      {
        title: 'Système embarqué et IoT pour le contrôle d’accès',
        summary: 'Prototype de casier connecté avec actionneurs à solénoïde et supervision sans fil.',
        tags: ['IoT', 'Sans fil', 'Solénoïdes'],
        star: {
          situation:
            'Un casier partagé doit contrôler l’accès et connaître son état sans intervention sur place.',
          task: 'Développer un prototype embarqué avec ouverture contrôlée et supervision à distance.',
          action:
            'J’ai développé et mis en œuvre un prototype embarqué de casier intelligent avec connectivité IoT, intégrant la commande d’actionneurs électromécaniques de type solénoïde, des protocoles de communication sans fil et la supervision d’état en temps réel.',
          result:
            'Un prototype qui combine la commande d’actionneurs, la communication sans fil et la supervision d’état en temps réel.',
        },
      },
      {
        title: 'Afficheur graphique rotatif par persistance rétinienne',
        summary: 'Afficheur LED rotatif synchronisé sur la position angulaire par un microcontrôleur AVR.',
        tags: ['AVR', 'Arduino', 'Matrice LED'],
        star: {
          situation:
            'Un afficheur à persistance rétinienne ne forme une image stable que si la commutation des LED suit précisément la rotation.',
          task: 'Synchroniser la matrice LED avec la position angulaire du système en mouvement.',
          action:
            'J’ai conçu et réalisé un système embarqué d’affichage basé sur le phénomène de persistance rétinienne (POV), en synchronisant la commutation de matrices LED au moyen d’un capteur de position angulaire et d’une commande de temporisation avec un microcontrôleur AVR programmé sur Arduino.',
          result:
            'Une image stable, obtenue en synchronisant le capteur de position avec la temporisation du microcontrôleur.',
        },
      },
      {
        title: 'Maquette mécatronique de jeu de quilles à comptage automatique',
        summary: 'Maquette de jeu de quilles jouable qui compte les points automatiquement.',
        tags: ['Mécatronique', 'Capteurs', 'Commande'],
        star: {
          situation:
            'Dans un jeu de quilles, tenir le score à la main est lent et source d’erreurs.',
          task: 'Construire une maquette jouable qui compte les points sans intervention.',
          action:
            'J’ai intégré une maquette mécatronique à l’échelle, avec capteurs de présence, actionneurs et logique de commande, qui permettait de jouer et comptait les points automatiquement.',
          result:
            'Une maquette jouable au comptage des points automatique. Les quilles étaient replacées à la main : le relevage automatique sortait du périmètre du projet.',
        },
      },
    ],
  },
  education: {
    eyebrow: 'Études',
    title: 'Formation',
    items: [
      {
        title: 'Diplôme d’ingénieur, 2e année (M1)',
        org: 'INP-ENSEEIHT, Toulouse, France',
        period: 'Depuis septembre 2026',
        detail: 'Double diplôme. Département EEEA, parcours Électronique INSYS.',
      },
      {
        title: 'Diplôme d’ingénieur en électronique (Colombie)',
        org: 'Pontificia Universidad Javeriana, Bogotá, Colombie',
        period: '2023 à 2026',
        detail: 'Programme accrédité ABET. Distinction San Pedro Claver, insigne Magis (2026).',
      },
      {
        title: 'Baccalauréat',
        org: 'Colegio Refous, Cota, Cundinamarca',
        period: '2008 à 2022',
      },
      {
        title: 'Fondements de la Programmation et des Technologies Numériques',
        org: 'MinTIC Colombie et Universidad Tecnológica de Pereira',
        period: '2022',
        detail: '320 heures',
      },
    ],
  },
  skills: {
    eyebrow: 'Boîte à outils',
    title: 'Compétences techniques',
    groups: [
      {
        label: 'Domaines',
        items: [
          'Circuits à signaux mixtes',
          'Conditionnement analogique',
          'Microélectronique',
          'Systèmes embarqués',
        ],
      },
      {
        label: 'Conception électronique',
        items: ['Altium Designer', 'KiCad', 'Cadence (SPICE)', 'Keysight ADS'],
      },
      { label: 'FPGA', items: ['VHDL', 'Verilog', 'Vivado', 'Quartus II'] },
      {
        label: 'Microcontrôleurs',
        items: ['AVR (ATmega)', 'ESP32', 'Raspberry Pi', 'PIC (MPLAB IDE)'],
      },
      { label: 'Calcul scientifique', items: ['MATLAB', 'Simulink'] },
      { label: 'Programmation', items: ['C', 'C++', 'Python'] },
    ],
  },
  soft: {
    eyebrow: 'Méthode',
    title: 'Ma façon de travailler',
    items: [
      {
        label: 'Encadrement',
        text: 'Coordinateur du programme d’intégration, après deux ans comme bénévole.',
      },
      {
        label: 'Vocation pédagogique',
        text: 'Assistant d’enseignement dans trois matières et formateur de personnel technique.',
      },
      {
        label: 'Rigueur',
        text: 'Cinq semestres organisés pour remplir les conditions du double diplôme.',
      },
      {
        label: 'Adaptabilité',
        text: 'Quatre langues et deux systèmes universitaires.',
      },
      {
        label: 'Engagement communautaire',
        text: 'Je favorise activement l’inclusion, le respect et la cohabitation harmonieuse sur le campus.',
      },
    ],
  },
  pppTeaser: {
    eyebrow: 'Projet Personnel et Professionnel',
    title: 'Mon PPP',
    text: 'Comment je compte construire ma carrière : trois plans à cinq ans, des entretiens avec des professionnels du secteur, ma mobilité internationale et les documents évalués par le jury du N7.',
    points: [
      'Plan A : conception de circuits intégrés à signaux mixtes chez NXP Semiconductors',
      'Plan B : ingénierie matérielle aérospatiale chez Airbus',
      'Plan C : thèse CIFRE puis, à long terme, enseignement universitaire',
    ],
    cta: 'Découvrir le PPP complet',
  },
  mobility: {
    eyebrow: 'Colombie et France',
    title: 'Double diplôme',
    lead: 'Ma principale expérience de mobilité internationale est le double diplôme entre la Pontificia Universidad Javeriana et l’INP-ENSEEIHT : deux systèmes d’ingénierie, trois langues de travail et un changement de pays au milieu de mes études.',
    routeLabel: 'Étapes du double diplôme',
    route: [
      {
        place: 'Bogotá, Colombie',
        school: 'Pontificia Universidad Javeriana',
        period: '2023 à 2026',
        detail: 'Génie électronique, programme accrédité ABET.',
      },
      {
        place: 'Toulouse, France',
        school: 'INP-ENSEEIHT',
        period: '2026 à 2028',
        detail: 'Cycle ingénieur, département EEEA, parcours INSYS.',
      },
    ],
    points: [
      {
        label: 'Ouverture internationale',
        text: 'Ouvert aux stages et aux opportunités professionnelles dans tous les pays, en particulier dans les pôles européens des semi-conducteurs et de l’aéronautique.',
      },
      {
        label: 'Langues de travail',
        text: 'J’étudie en français, je travaille avec de la documentation technique en anglais et je pratique le russe en famille.',
      },
    ],
    pppLink: 'Voir la mobilité dans mon PPP',
  },
  languages: {
    eyebrow: 'Quatre langues',
    title: 'Langues',
    lead: 'Une langue maternelle, deux langues de travail et une langue familiale. Niveaux selon le Cadre européen commun de référence.',
    items: [
      { name: 'Espagnol', level: 'Natif', note: 'Langue maternelle' },
      { name: 'Anglais', level: 'C1', note: 'Usage académique et technique' },
      { name: 'Français', level: 'B2 (TCF)', note: 'Langue d’études à l’INP-ENSEEIHT' },
      { name: 'Russe', level: 'B2', note: 'Langue familiale' },
    ],
  },
  engagement: {
    eyebrow: 'Communauté',
    title: 'Engagement',
    items: [
      {
        label: 'Coordinateur du programme d’intégration',
        period: 'Septembre 2023 à août 2025',
        text: 'Entré comme bénévole pour accueillir les nouveaux étudiants de la Pontificia Universidad Javeriana, j’ai ensuite coordonné le groupe. J’ai présidé le comité de clôture de la semaine d’intégration.',
      },
      {
        label: 'Transmission des savoirs',
        period: '2025 à 2026',
        text: 'Comme assistant d’enseignement et formateur, j’ai accompagné des étudiants et des techniciens en électronique analogique et numérique.',
      },
      {
        label: 'Inclusion et vivre-ensemble',
        text: 'Je favorise activement l’inclusion, le respect et la cohabitation harmonieuse sur le campus.',
      },
      {
        label: 'Engagement RSE à l’INP-ENSEEIHT',
        text: 'Un engagement de responsabilité sociale et environnementale au sein du N7, à définir au cours de l’année.',
        status: 'soon',
      },
    ],
  },
  activities: {
    eyebrow: 'Équilibre personnel',
    title: 'Hors du laboratoire',
    items: [
      {
        label: 'Ultimate frisbee',
        text: 'Je joue au club de l’Association Sportive de l’INP Toulouse (AS INP).',
      },
      {
        label: 'Randonnée en montagne',
        text: 'Je parcours les Pyrénées, à quelques heures de Toulouse.',
      },
      {
        label: 'Piano',
        text: 'J’ai participé aux activités interfacultés de piano de la Pontificia Universidad Javeriana.',
      },
      {
        label: 'Futsal',
        text: 'J’ai joué au futsal à l’université, en parallèle de mes études.',
      },
    ],
  },
  contact: {
    eyebrow: 'Prochaine étape',
    title: 'Contact',
    lead: 'Je reste attentif à toute proposition de stage, de collaboration académique ou à toute discussion autour de l’électronique.',
    emailLabel: 'Courriel de l’école',
    secondaryEmailLabel: 'Courriel secondaire',
    profilesLabel: 'Profils',
    locationLabel: 'Localisation',
    location: 'Toulouse, France',
    cvLabel: 'CV au format PDF',
    newTab: 's’ouvre dans un nouvel onglet',
  },
  footer: {
    updated: 'Mis à jour en décembre 2026',
    location: 'Toulouse, France',
  },
};

export const CONTENT: Record<Locale, Content> = { es, en, fr };
