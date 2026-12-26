/**
 * Contenido de la pagina del PPP (Projet Personnel et Professionnel), en los
 * tres idiomas. Mismas convenciones de redaccion que `content.ts`.
 *
 * Los elementos aun no publicados (video, cartas, diapositivas)
 * se declaran con estado 'soon' o 'inProgress' y se muestran como tarjetas
 * "Proximamente", nunca como enlaces rotos. Para publicarlos basta con rellenar
 * las constantes de abajo (URL o archivo en /public).
 */

import type { Locale, Status } from './content';

export const PPP_SECTIONS = [
  'overview',
  'plans',
  'interviews',
  'mobility',
  'documents',
  'references',
] as const;
export type PppSectionId = (typeof PPP_SECTIONS)[number];

/**
 * URL de inserción del elevator pitch (YouTube "embed", Vimeo "player"...).
 * Vacia: se muestra el marcador "Proximamente".
 * TODO(Ruslán): pegar la URL de inserción del video de 2 a 3 minutos en inglés.
 */
export const PITCH_VIDEO_URL = '';

/**
 * Archivos del centro de documentos, dentro de /public. Una tarjeta pasa a
 * "Disponible" en cuanto su archivo existe; mientras tanto, "Proximamente".
 * TODO(Ruslán): subir cada documento con estos nombres (o cambiar la ruta).
 */
export const DOCUMENT_FILES: Record<DocumentKey, string> = {
  cvEn: 'cv-ruslan-dominguez-en.pdf',
  cvFr: 'cv-ruslan-dominguez-fr.pdf',
  letterFr: 'documentos/lettre-motivation-fr.pdf',
  letterEn: 'documentos/cover-letter-en.pdf',
  slides: 'documentos/ppp-soutenance.pdf',
};

export type DocumentKey = 'cvEn' | 'cvFr' | 'letterFr' | 'letterEn' | 'slides';

export type PlanKey = 'A' | 'B' | 'C';

export interface Interview {
  /** Nombre, o cargo si la persona no se nombra. */
  name: string;
  role: string;
  context: string;
  /** TODO(Ruslán): faltan los aprendizajes de la entrevista con Daniel Jaramillo. */
  takeaways?: string[];
}

export interface PppContent {
  meta: { title: string; description: string };
  header: { eyebrow: string; title: string; lead: string; back: string; tocLabel: string };
  toc: Record<PppSectionId, string>;
  overview: {
    title: string;
    lead: string;
    videoTitle: string;
    videoPlaceholder: string;
    transcriptShow: string;
    transcriptHide: string;
    transcript: string;
    narrativeTitle: string;
    narrative: { label: string; text: string }[];
    statementLabel: string;
    statement: string;
  };
  plans: {
    title: string;
    lead: string;
    labels: { role: string; sector: string; country: string; milestones: string };
    items: {
      key: PlanKey;
      label: string;
      title: string;
      role: string;
      sector: string;
      country: string;
      milestones: { when: string; text: string }[];
      quote?: string;
    }[];
    self: {
      title: string;
      lead: string;
      typeLabel: string;
      type: string;
      typeName: string;
      source: string;
      traits: { name: string; value: number }[];
      reading: string;
      more: { label: string; status: Status }[];
    };
  };
  interviews: {
    title: string;
    lead: string;
    takeawaysLabel: string;
    items: Interview[];
  };
  mobility: {
    title: string;
    lead: string;
    coreLabel: string;
    coreTitle: string;
    coreText: string;
  };
  documents: {
    title: string;
    lead: string;
    open: string;
    items: Record<DocumentKey, { title: string; text: string }>;
  };
  references: {
    title: string;
    lead: string;
    summary: string;
    refsTitle: string;
    available: string;
    accessed: string;
    aiTitle: string;
    aiText: string;
  };
}

/**
 * Referencias en formato IEEE. Datos neutros: las palabras "Disponible" y
 * "Consultado" se traducen al componer la cita.
 * TODO(Ruslán): revisar fechas de consulta y anadir las fuentes que uses.
 */
export const REFERENCES: {
  authors: string;
  title: string;
  container?: string;
  medium?: string;
  place?: string;
  year?: string;
  url?: string;
  accessed?: Record<Locale, string>;
}[] = [
  {
    authors: 'INP-ENSEEIHT',
    title: 'Design Thinking 4 Careers, PPP evaluation',
    medium: 'Course slides',
    place: 'Toulouse, France',
    year: '2026',
  },
  {
    authors: 'INP-ENSEEIHT',
    title: 'ePortfolios and CVs review',
    medium: 'Course slides',
    place: 'Toulouse, France',
    year: '2026',
  },
  {
    authors: 'NERIS Analytics',
    title: 'Protagonist (ENFJ-A) personality',
    container: '16Personalities',
    url: 'https://www.16personalities.com/enfj-personality',
    accessed: { es: '7 de octubre de 2026', en: 'Oct. 7, 2026', fr: '7 oct. 2026' },
  },
  {
    authors: 'NXP Semiconductors',
    title: 'Company and careers',
    url: 'https://www.nxp.com',
    accessed: { es: '18 de diciembre de 2026', en: 'Dec. 18, 2026', fr: '18 déc. 2026' },
  },
  {
    authors: 'Airbus',
    title: 'Careers',
    url: 'https://www.airbus.com',
    accessed: { es: '18 de diciembre de 2026', en: 'Dec. 18, 2026', fr: '18 déc. 2026' },
  },
  {
    authors: 'ANRT',
    title: 'Le dispositif CIFRE',
    url: 'https://www.anrt.asso.fr',
    accessed: { es: '18 de diciembre de 2026', en: 'Dec. 18, 2026', fr: '18 déc. 2026' },
  },
];

/** Resultados del test de personalidad (captura del 7 de octubre de 2026). */
const TRAITS = [88, 91, 91, 95, 85];

// ---------------------------------------------------------------------------
// ESPANOL
// ---------------------------------------------------------------------------

const es: PppContent = {
  meta: {
    title: 'PPP, Proyecto Personal y Profesional, Ruslán Domínguez Ivanova',
    description:
      'Proyecto Personal y Profesional de Ruslán Domínguez Ivanova, estudiante de M1 en el INP-ENSEEIHT: planes de carrera, entrevistas, movilidad y documentos.',
  },
  header: {
    eyebrow: 'Desarrollo profesional',
    title: 'Proyecto Personal y Profesional',
    lead: 'Mi proyecto de carrera construido con el método de Design Thinking: dónde estoy, de dónde vengo y hacia dónde quiero ir.',
    back: 'Volver al ePortfolio',
    tocLabel: 'En esta página',
  },
  toc: {
    overview: 'Visión general',
    plans: 'Planes a cinco años',
    interviews: 'Entrevistas',
    mobility: 'Movilidad',
    documents: 'Documentos',
    references: 'Referencias',
  },
  overview: {
    title: 'Visión general y elevator pitch',
    lead: 'Mi propuesta de valor en dos o tres minutos, y el recorrido que la sostiene.',
    videoTitle: 'Elevator pitch, 2 a 3 minutos, en inglés',
    videoPlaceholder: 'El video se publicará aquí antes del jurado de enero.',
    transcriptShow: 'Mostrar la transcripción',
    transcriptHide: 'Ocultar la transcripción',
    transcript: 'La transcripción completa se publicará junto con el video.',
    narrativeTitle: 'Presente, pasado reciente y futuro',
    narrative: [
      {
        label: 'Presente',
        text: 'Estudiante de M1 (S7) en el INP-ENSEEIHT, departamento EEEA, itinerario INSYS. Busco una práctica de 3 meses en electrónica desde junio de 2027.',
      },
      {
        label: 'Pasado reciente',
        text: 'Ingeniería Electrónica en la Pontificia Universidad Javeriana: proyectos de instrumentación y señal mixta, asistente de docencia en tres asignaturas y formador de personal técnico.',
      },
      {
        label: 'Futuro',
        text: 'Diseñar circuitos de señal mixta en la industria de los semiconductores y, a largo plazo, enseñar como profesor universitario.',
      },
    ],
    statementLabel: 'Mi punto de partida en Design Thinking',
    statement:
      'Como futuro ingeniero electrónico especializado en microelectrónica, diseño de señal mixta y sistemas embebidos, necesito adquirir experiencia industrial en el diseño y la verificación de circuitos integrados, porque quiero diseñar los circuitos que conectan el mundo físico con los sistemas digitales y, algún día, enseñar a otros a hacerlo.',
  },
  plans: {
    title: 'Tres planes a cinco años',
    lead: 'Tres vidas posibles: el camino principal, una alternativa real y el sueño a largo plazo.',
    labels: { role: 'Puesto', sector: 'Sector', country: 'País', milestones: 'Hitos' },
    items: [
      {
        key: 'A',
        label: 'Plan A, objetivo principal',
        title: 'Diseño de circuitos de señal mixta en NXP Semiconductors',
        role: 'Ingeniero de diseño de circuitos integrados de señal mixta',
        sector: 'Semiconductores',
        country: 'Francia o España',
        milestones: [
          { when: '2027', text: 'Práctica de 3 meses en electrónica analógica o de señal mixta.' },
          { when: '2028', text: 'PFE en NXP: frontales analógicos, diseño de señal mixta y verificación.' },
          { when: '2028 a 2030', text: 'Primer empleo como ingeniero de diseño de señal mixta.' },
          { when: '2031', text: 'Responsable de bloques analógicos dentro de un circuito integrado.' },
        ],
      },
      {
        key: 'B',
        label: 'Plan B, alternativa',
        title: 'Ingeniería de hardware aeroespacial en Airbus',
        role: 'Ingeniero de hardware de aviónica',
        sector: 'Aeronáutica y espacio',
        country: 'Francia, y abierto a otros centros europeos',
        milestones: [
          { when: '2027', text: 'Práctica en electrónica embebida o aviónica.' },
          { when: '2028', text: 'PFE en Airbus: acondicionamiento de señal y FPGA en VHDL.' },
          { when: '2028 a 2030', text: 'Ingeniero de hardware embebido en equipos de alta fiabilidad.' },
          { when: '2031', text: 'Integración de sistemas de aviónica de alta fiabilidad.' },
        ],
      },
      {
        key: 'C',
        label: 'Plan C, sueño a largo plazo',
        title: 'Doctorado industrial CIFRE y docencia en la Pontificia Universidad Javeriana',
        role: 'Doctorando CIFRE, después profesor en mi universidad de origen',
        sector: 'Investigación en semiconductores y enseñanza superior',
        country: 'Francia para el doctorado, Colombia para la docencia',
        milestones: [
          { when: '2028', text: 'PFE en un equipo de I+D de semiconductores.' },
          { when: '2028 a 2031', text: 'Doctorado CIFRE con una empresa líder como NXP y un laboratorio asociado.' },
          { when: 'Después', text: 'Experiencia en la industria.' },
          { when: 'A largo plazo', text: 'Profesor en la Pontificia Universidad Javeriana, en Bogotá.' },
        ],
        quote:
          'Educar a otros para que desarrollen su potencial y aporten al mundo es, para mí, la profesión con más sentido.',
      },
    ],
    self: {
      title: 'Autoconocimiento',
      lead: 'Resultados de mis herramientas de autoevaluación.',
      typeLabel: 'Tipo de personalidad',
      type: 'ENFJ-A',
      typeName: 'Protagonista',
      source: 'Test de 16Personalities, 7 de octubre de 2026',
      traits: [
        { name: 'Extravertido', value: TRAITS[0] },
        { name: 'Intuitivo', value: TRAITS[1] },
        { name: 'Emocional', value: TRAITS[2] },
        { name: 'Planificador', value: TRAITS[3] },
        { name: 'Asertivo', value: TRAITS[4] },
      ],
      reading:
        'Un perfil orientado a las personas y a la planificación, coherente con mi experiencia docente y con el plan C.',
      more: [
        { label: 'Rueda de habilidades blandas', status: 'soon' },
      ],
    },
  },
  interviews: {
    title: 'Entrevistas con referentes',
    lead: 'Tres conversaciones con profesionales, a través de la red de egresados AIN7, los eventos del N7 y mi universidad de origen.',
    takeawaysLabel: 'Lo que aprendí',
    items: [
      {
        name: 'Exdirectora de operaciones en Airbus',
        role: 'Head of FAL A350 Leadtime Reduction Platform',
        context:
          'Encuentro en un evento de AIN7, en el que pude interactuar con ella junto con otra decena de personas.',
        takeaways: [
          'Lo que más remarcó fue la capacidad de evolucionar: conocerse, comprenderse y seguir aprendiendo toda la vida.',
          'No hay que sentir timidez por tener pasión.',
        ],
      },
      {
        name: 'Valentin Aumont',
        role: 'Client manager de Airbus en Capgemini, exalumno del N7',
        context: 'Conversamos sobre mi proyecto de hacer un doctorado industrial.',
        takeaways: [
          'El doctorado industrial es muy buena idea y las empresas están interesadas en este formato.',
          'Las habilidades blandas y las relaciones profesionales son muy importantes.',
        ],
      },
      {
        name: 'Daniel Jaramillo',
        role: 'Profesor del Departamento de Electrónica, Pontificia Universidad Javeriana',
        context:
          'Profesor de mi universidad de origen. Hizo su doctorado en CentraleSupélec, en Francia, en colaboración con la empresa de telecomunicaciones Orange.',
      },
    ],
  },
  mobility: {
    title: 'Movilidad internacional',
    lead: 'Mi experiencia de movilidad internacional y mi apertura a trabajar en otros países.',
    coreLabel: 'Experiencia central',
    coreTitle: 'Doble titulación entre Colombia y Francia',
    coreText:
      'Pontificia Universidad Javeriana en Bogotá (2023 a 2026) e INP-ENSEEIHT en Toulouse (2026 a 2028). Esta doble titulación constituye mi movilidad internacional. Sigo abierto a prácticas y oportunidades profesionales en cualquier país.',
  },
  documents: {
    title: 'Documentos',
    lead: 'Documentos que acompañan mi presentación.',
    open: 'Abrir',
    items: {
      cvEn: { title: 'CV en inglés', text: 'PDF, una página.' },
      cvFr: { title: 'CV en francés', text: 'PDF, una página.' },
      letterFr: { title: 'Carta de motivación en francés', text: 'Formato según la norma AFNOR NF Z11-001.' },
      letterEn: { title: 'Carta de motivación en inglés', text: 'Modelo adaptable a cada candidatura.' },
      slides: { title: 'Presentación oral del PPP', text: '6 a 8 diapositivas para el jurado de enero.' },
    },
  },
  references: {
    title: 'Referencias',
    lead: 'Fuentes citadas según la norma IEEE, siguiendo la guía de la biblioteca del N7.',
    summary: 'Ver referencias y nota de transparencia',
    refsTitle: 'Referencias',
    available: 'Disponible en',
    accessed: 'Consultado el',
    aiTitle: 'Transparencia sobre el uso de IA',
    aiText:
      'La estructura del código de este ePortfolio, así como los borradores de varios textos y traducciones, se elaboraron con la asistencia de Claude (Anthropic), un modelo de IA generativa, utilizado para refactorizar el código, proponer redacciones y traducir entre español, inglés y francés. Revisé, corregí y validé todo el contenido; los datos, los planes y las decisiones son míos.',
  },
};

// ---------------------------------------------------------------------------
// ENGLISH
// ---------------------------------------------------------------------------

const en: PppContent = {
  meta: {
    title: 'PPP, Personal and Professional Project, Ruslán Domínguez Ivanova',
    description:
      'Personal and Professional Project of Ruslán Domínguez Ivanova, M1 student at INP-ENSEEIHT: career plans, interviews, mobility and documents.',
  },
  header: {
    eyebrow: 'Career development',
    title: 'Personal and Professional Project',
    lead: 'My career project, built with the Design Thinking approach: where I am, where I come from and where I want to go.',
    back: 'Back to the ePortfolio',
    tocLabel: 'On this page',
  },
  toc: {
    overview: 'Overview',
    plans: 'Five-year plans',
    interviews: 'Interviews',
    mobility: 'Mobility',
    documents: 'Documents',
    references: 'References',
  },
  overview: {
    title: 'Overview and elevator pitch',
    lead: 'My value proposition in two to three minutes, and the path behind it.',
    videoTitle: 'Elevator pitch, 2 to 3 minutes, in English',
    videoPlaceholder: 'The video will be published here before the January jury.',
    transcriptShow: 'Show transcript',
    transcriptHide: 'Hide transcript',
    transcript: 'The full transcript will be published together with the video.',
    narrativeTitle: 'Present, recent past and future',
    narrative: [
      {
        label: 'Present',
        text: 'M1 (S7) student at INP-ENSEEIHT, EEEA department, INSYS track. Looking for a 3-month electronics internship from June 2027.',
      },
      {
        label: 'Recent past',
        text: 'Electronic Engineering at Pontificia Universidad Javeriana: instrumentation and mixed-signal projects, teaching assistant in three courses and trainer of technical staff.',
      },
      {
        label: 'Future',
        text: 'Designing mixed-signal circuits in the semiconductor industry and, in the long run, teaching as a university professor.',
      },
    ],
    statementLabel: 'My Design Thinking starting point',
    statement:
      'As a future electronic engineer specialised in microelectronics, mixed-signal design and embedded systems, I need to gain industrial experience in integrated circuit design and verification, because I want to design the circuits that connect the physical world to digital systems and, one day, teach others how to do it.',
  },
  plans: {
    title: 'Three five-year plans',
    lead: 'Three possible lives: the core path, a real alternative and the long-term dream.',
    labels: { role: 'Role', sector: 'Sector', country: 'Country', milestones: 'Milestones' },
    items: [
      {
        key: 'A',
        label: 'Plan A, primary goal',
        title: 'Mixed-signal circuit design at NXP Semiconductors',
        role: 'Mixed-signal integrated circuit design engineer',
        sector: 'Semiconductors',
        country: 'France or Spain',
        milestones: [
          { when: '2027', text: '3-month internship in analog or mixed-signal electronics.' },
          { when: '2028', text: 'End-of-studies internship (PFE) at NXP: analog front-ends, mixed-signal design and verification.' },
          { when: '2028 to 2030', text: 'First role as a mixed-signal design engineer.' },
          { when: '2031', text: 'Owner of analog blocks within an integrated circuit.' },
        ],
      },
      {
        key: 'B',
        label: 'Plan B, alternative',
        title: 'Aerospace hardware engineering at Airbus',
        role: 'Avionics hardware engineer',
        sector: 'Aerospace',
        country: 'France, and open to other European sites',
        milestones: [
          { when: '2027', text: 'Internship in embedded electronics or avionics.' },
          { when: '2028', text: 'PFE at Airbus: signal conditioning and FPGA design in VHDL.' },
          { when: '2028 to 2030', text: 'Embedded hardware engineer on high-reliability equipment.' },
          { when: '2031', text: 'Integration of high-reliability avionics systems.' },
        ],
      },
      {
        key: 'C',
        label: 'Plan C, long-term dream',
        title: 'CIFRE industrial PhD and teaching at Pontificia Universidad Javeriana',
        role: 'CIFRE PhD candidate, then professor at my home university',
        sector: 'Semiconductor research and higher education',
        country: 'France for the PhD, Colombia for teaching',
        milestones: [
          { when: '2028', text: 'PFE in a semiconductor R&D team.' },
          { when: '2028 to 2031', text: 'CIFRE PhD with a leading company such as NXP and a partner laboratory.' },
          { when: 'Then', text: 'Industry experience.' },
          { when: 'Long term', text: 'Professor at Pontificia Universidad Javeriana, in Bogotá.' },
        ],
        quote:
          'Educating others to unlock their potential and contribute to the world is, to me, the most meaningful profession.',
      },
    ],
    self: {
      title: 'Self-awareness',
      lead: 'Results from my self-assessment tools.',
      typeLabel: 'Personality type',
      type: 'ENFJ-A',
      typeName: 'Protagonist',
      source: '16Personalities test, 7 October 2026',
      traits: [
        { name: 'Extraverted', value: TRAITS[0] },
        { name: 'Intuitive', value: TRAITS[1] },
        { name: 'Feeling', value: TRAITS[2] },
        { name: 'Judging', value: TRAITS[3] },
        { name: 'Assertive', value: TRAITS[4] },
      ],
      reading:
        'A people-oriented, planning-driven profile, consistent with my teaching experience and with Plan C.',
      more: [
        { label: 'Soft skills wheel', status: 'soon' },
      ],
    },
  },
  interviews: {
    title: 'Role model interviews',
    lead: 'Three conversations with professionals, through the AIN7 alumni network, N7 events and my home university.',
    takeawaysLabel: 'What I learned',
    items: [
      {
        name: 'Former operations director at Airbus',
        role: 'Head of FAL A350 Leadtime Reduction Platform',
        context:
          'We met at an AIN7 event, where I had the chance to interact with her alongside about ten other people.',
        takeaways: [
          'What she stressed most was the ability to evolve: knowing yourself, understanding yourself and learning throughout your life.',
          'Nobody should feel shy about being passionate.',
        ],
      },
      {
        name: 'Valentin Aumont',
        role: 'Client manager for Airbus at Capgemini, N7 alumnus',
        context: 'We talked about my plan to pursue an industrial PhD.',
        takeaways: [
          'An industrial PhD is a very good idea, and companies are interested in this format.',
          'Soft skills and professional relationships are very important.',
        ],
      },
      {
        name: 'Daniel Jaramillo',
        role: 'Professor in the Department of Electronics, Pontificia Universidad Javeriana',
        context:
          'A professor at my home university. He completed his PhD at CentraleSupélec, in France, in collaboration with the telecommunications company Orange.',
      },
    ],
  },
  mobility: {
    title: 'International mobility',
    lead: 'My international mobility experience and my openness to working in other countries.',
    coreLabel: 'Core experience',
    coreTitle: 'Double degree between Colombia and France',
    coreText:
      'Pontificia Universidad Javeriana in Bogotá (2023 to 2026) and INP-ENSEEIHT in Toulouse (2026 to 2028). This double degree is my international mobility. I remain open to internships and career opportunities in any country.',
  },
  documents: {
    title: 'Documents',
    lead: 'Documents that accompany my presentation.',
    open: 'Open',
    items: {
      cvEn: { title: 'CV in English', text: 'PDF, one page.' },
      cvFr: { title: 'CV in French', text: 'PDF, one page.' },
      letterFr: { title: 'Cover letter in French', text: 'Formatted to the AFNOR NF Z11-001 standard.' },
      letterEn: { title: 'Cover letter in English', text: 'Template adaptable to each application.' },
      slides: { title: 'PPP oral defence slides', text: '6 to 8 slides for the January jury.' },
    },
  },
  references: {
    title: 'References',
    lead: 'Sources cited in IEEE format, following the N7 library guidelines.',
    summary: 'Show references and transparency note',
    refsTitle: 'References',
    available: 'Available',
    accessed: 'Accessed',
    aiTitle: 'AI transparency note',
    aiText:
      'The code structure of this ePortfolio, as well as drafts of several texts and translations, were produced with the assistance of Claude (Anthropic), a generative AI model, used to refactor the code, suggest wording and translate between Spanish, English and French. I reviewed, corrected and validated all content; the data, plans and decisions are my own.',
  },
};

// ---------------------------------------------------------------------------
// FRANCAIS
// ---------------------------------------------------------------------------

const fr: PppContent = {
  meta: {
    title: 'PPP, Projet Personnel et Professionnel, Ruslán Domínguez Ivanova',
    description:
      'Projet Personnel et Professionnel de Ruslán Domínguez Ivanova, élève-ingénieur en M1 à l’INP-ENSEEIHT : plans de carrière, entretiens, mobilité et documents.',
  },
  header: {
    eyebrow: 'Développement de carrière',
    title: 'Projet Personnel et Professionnel',
    lead: 'Mon projet de carrière, construit avec la démarche Design Thinking : où j’en suis, d’où je viens et où je veux aller.',
    back: 'Retour à l’ePortfolio',
    tocLabel: 'Sur cette page',
  },
  toc: {
    overview: 'Vue d’ensemble',
    plans: 'Plans à cinq ans',
    interviews: 'Entretiens',
    mobility: 'Mobilité',
    documents: 'Documents',
    references: 'Références',
  },
  overview: {
    title: 'Vue d’ensemble et elevator pitch',
    lead: 'Ma proposition de valeur en deux à trois minutes, et le parcours qui la soutient.',
    videoTitle: 'Elevator pitch, 2 à 3 minutes, en anglais',
    videoPlaceholder: 'La vidéo sera publiée ici avant le jury de janvier.',
    transcriptShow: 'Afficher la transcription',
    transcriptHide: 'Masquer la transcription',
    transcript: 'La transcription complète sera publiée avec la vidéo.',
    narrativeTitle: 'Présent, passé récent et futur',
    narrative: [
      {
        label: 'Présent',
        text: 'Élève-ingénieur en M1 (S7) à l’INP-ENSEEIHT, département EEEA, parcours INSYS. Je recherche un stage de 3 mois en électronique à partir de juin 2027.',
      },
      {
        label: 'Passé récent',
        text: 'Génie électronique à la Pontificia Universidad Javeriana : projets d’instrumentation et de signaux mixtes, assistant d’enseignement dans trois matières et formateur de personnel technique.',
      },
      {
        label: 'Futur',
        text: 'Concevoir des circuits à signaux mixtes dans l’industrie des semi-conducteurs et, à long terme, enseigner comme professeur des universités.',
      },
    ],
    statementLabel: 'Mon point de départ en Design Thinking',
    statement:
      'En tant que futur ingénieur électronicien spécialisé en microélectronique, conception à signaux mixtes et systèmes embarqués, j’ai besoin d’acquérir une expérience industrielle en conception et vérification de circuits intégrés, car je veux concevoir les circuits qui relient le monde physique aux systèmes numériques et, un jour, apprendre à d’autres à le faire.',
  },
  plans: {
    title: 'Trois plans à cinq ans',
    lead: 'Trois vies possibles : la trajectoire principale, une véritable alternative et le rêve à long terme.',
    labels: { role: 'Poste', sector: 'Secteur', country: 'Pays', milestones: 'Étapes' },
    items: [
      {
        key: 'A',
        label: 'Plan A, objectif principal',
        title: 'Conception de circuits à signaux mixtes chez NXP Semiconductors',
        role: 'Ingénieur conception de circuits intégrés à signaux mixtes',
        sector: 'Semi-conducteurs',
        country: 'France ou Espagne',
        milestones: [
          { when: '2027', text: 'Stage de 3 mois en électronique analogique ou à signaux mixtes.' },
          { when: '2028', text: 'PFE chez NXP : frontaux analogiques, conception à signaux mixtes et vérification.' },
          { when: '2028 à 2030', text: 'Premier poste d’ingénieur conception à signaux mixtes.' },
          { when: '2031', text: 'Responsable de blocs analogiques au sein d’un circuit intégré.' },
        ],
      },
      {
        key: 'B',
        label: 'Plan B, alternative',
        title: 'Ingénierie matérielle aérospatiale chez Airbus',
        role: 'Ingénieur matériel avionique',
        sector: 'Aéronautique et spatial',
        country: 'France, et ouvert à d’autres sites européens',
        milestones: [
          { when: '2027', text: 'Stage en électronique embarquée ou en avionique.' },
          { when: '2028', text: 'PFE chez Airbus : conditionnement de signal et FPGA en VHDL.' },
          { when: '2028 à 2030', text: 'Ingénieur matériel embarqué sur des équipements à haute fiabilité.' },
          { when: '2031', text: 'Intégration de systèmes avioniques à haute fiabilité.' },
        ],
      },
      {
        key: 'C',
        label: 'Plan C, rêve à long terme',
        title: 'Thèse CIFRE et enseignement à la Pontificia Universidad Javeriana',
        role: 'Doctorant CIFRE, puis professeur dans mon université d’origine',
        sector: 'Recherche en semi-conducteurs et enseignement supérieur',
        country: 'France pour la thèse, Colombie pour l’enseignement',
        milestones: [
          { when: '2028', text: 'PFE dans une équipe R&D en semi-conducteurs.' },
          { when: '2028 à 2031', text: 'Thèse CIFRE avec un leader comme NXP et un laboratoire partenaire.' },
          { when: 'Ensuite', text: 'Expérience dans l’industrie.' },
          { when: 'À long terme', text: 'Professeur à la Pontificia Universidad Javeriana, à Bogotá.' },
        ],
        quote:
          'Former les autres pour qu’ils révèlent leur potentiel et contribuent au monde est, pour moi, le métier qui a le plus de sens.',
      },
    ],
    self: {
      title: 'Connaissance de soi',
      lead: 'Résultats de mes outils d’auto-évaluation.',
      typeLabel: 'Type de personnalité',
      type: 'ENFJ-A',
      typeName: 'Protagoniste',
      source: 'Test 16Personalities, 7 octobre 2026',
      traits: [
        { name: 'Extraverti', value: TRAITS[0] },
        { name: 'Intuitif', value: TRAITS[1] },
        { name: 'Sentiment', value: TRAITS[2] },
        { name: 'Jugement', value: TRAITS[3] },
        { name: 'Assuré', value: TRAITS[4] },
      ],
      reading:
        'Un profil tourné vers les personnes et la planification, cohérent avec mon expérience d’enseignement et avec le plan C.',
      more: [
        { label: 'Roue des soft skills', status: 'soon' },
      ],
    },
  },
  interviews: {
    title: 'Entretiens avec des professionnels',
    lead: 'Trois échanges avec des professionnels, grâce au réseau des diplômés AIN7, aux événements du N7 et à mon université d’origine.',
    takeawaysLabel: 'Ce que j’ai appris',
    items: [
      {
        name: 'Ancienne directrice des opérations chez Airbus',
        role: 'Head of FAL A350 Leadtime Reduction Platform',
        context:
          'Rencontre lors d’un événement de l’AIN7, où j’ai pu échanger avec elle aux côtés d’une dizaine d’autres personnes.',
        takeaways: [
          'Elle a surtout insisté sur la capacité à évoluer : se connaître, se comprendre et continuer à apprendre toute la vie.',
          'Il ne faut pas être timide lorsqu’on est passionné.',
        ],
      },
      {
        name: 'Valentin Aumont',
        role: 'Client manager d’Airbus chez Capgemini, ancien élève du N7',
        context: 'Nous avons échangé sur mon projet de thèse industrielle.',
        takeaways: [
          'La thèse industrielle est une très bonne idée et les entreprises s’y intéressent.',
          'Les soft skills et les relations professionnelles sont très importantes.',
        ],
      },
      {
        name: 'Daniel Jaramillo',
        role: 'Professeur au département d’électronique, Pontificia Universidad Javeriana',
        context:
          'Professeur dans mon université d’origine. Il a réalisé sa thèse à CentraleSupélec, en France, en collaboration avec l’entreprise de télécommunications Orange.',
      },
    ],
  },
  mobility: {
    title: 'Mobilité internationale',
    lead: 'Mon expérience de mobilité internationale et mon ouverture à travailler dans d’autres pays.',
    coreLabel: 'Expérience principale',
    coreTitle: 'Double diplôme entre la Colombie et la France',
    coreText:
      'Pontificia Universidad Javeriana à Bogotá (2023 à 2026) et INP-ENSEEIHT à Toulouse (2026 à 2028). Ce double diplôme constitue ma mobilité internationale. Je reste ouvert aux stages et aux opportunités professionnelles dans tous les pays.',
  },
  documents: {
    title: 'Documents',
    lead: 'Documents qui accompagnent ma présentation.',
    open: 'Ouvrir',
    items: {
      cvEn: { title: 'CV en anglais', text: 'PDF, une page.' },
      cvFr: { title: 'CV en français', text: 'PDF, une page.' },
      letterFr: { title: 'Lettre de motivation en français', text: 'Mise en page selon la norme AFNOR NF Z11-001.' },
      letterEn: { title: 'Lettre de motivation en anglais', text: 'Modèle adaptable à chaque candidature.' },
      slides: { title: 'Support de soutenance du PPP', text: '6 à 8 diapositives pour le jury de janvier.' },
    },
  },
  references: {
    title: 'Références',
    lead: 'Sources citées selon la norme IEEE, conformément au guide de la bibliothèque du N7.',
    summary: 'Afficher les références et la note de transparence',
    refsTitle: 'Références',
    available: 'Disponible sur',
    accessed: 'Consulté le',
    aiTitle: 'Note de transparence sur l’IA',
    aiText:
      'La structure du code de cet ePortfolio, ainsi que les brouillons de plusieurs textes et traductions, ont été réalisés avec l’aide de Claude (Anthropic), un modèle d’IA générative, utilisé pour restructurer le code, proposer des formulations et traduire entre l’espagnol, l’anglais et le français. J’ai relu, corrigé et validé l’ensemble du contenu ; les données, les plans et les décisions sont les miens.',
  },
};

export const PPP_CONTENT: Record<Locale, PppContent> = { es, en, fr };
