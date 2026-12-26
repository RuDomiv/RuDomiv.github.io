/**
 * Contenido de la pagina del PPP (Projet Personnel et Professionnel), en los
 * tres idiomas. Mismas convenciones de redaccion que `content.ts`.
 *
 * Los elementos aun no publicados (video, cartas, diapositivas)
 * se declaran con estado 'soon' o 'inProgress' y se muestran como tarjetas
 * "Proximamente", nunca como enlaces rotos. Para publicarlos basta con rellenar
 * las constantes de abajo (URL o archivo en /public).
 */

import type { Locale } from './content';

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
  date: string;
  context: string;
  takeaways: string[];
  impact: string;
  /** Texto del enlace a la rueda de habilidades blandas, si la entrevista la cita. */
  wheelLink?: string;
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
    };
    wheel: {
      title: string;
      lead: string;
      alt: string;
      open: string;
      columns: { skill: string; current: string; target: string };
      /** En el mismo orden que SOFT_SKILLS_SCORES. */
      skills: string[];
    };
  };
  interviews: {
    title: string;
    lead: string;
    labels: { context: string; takeaways: string; impact: string };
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

/** Imagen de la rueda de habilidades blandas, dentro de /public. */
export const SOFT_SKILLS_WHEEL = 'soft-skills-wheel.webp';

/** Valores leidos de la rueda: autoevaluacion actual y objetivo, sobre 10. */
export const SOFT_SKILLS_SCORES = [
  { current: 9, target: 9 },
  { current: 9, target: 9 },
  { current: 8, target: 9 },
  { current: 8, target: 9 },
  { current: 8, target: 9 },
  { current: 7, target: 8 },
  { current: 7, target: 8 },
  { current: 6, target: 8 },
];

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
    },
    wheel: {
      title: 'Rueda de habilidades blandas',
      lead: 'Autoevaluación de 1 (principiante) a 10 (dominio), con mi objetivo para los próximos uno o dos años.',
      alt: 'Gráfico radial, en inglés, con mi autoevaluación de ocho habilidades blandas y el objetivo de desarrollo de cada una. Los valores figuran en la tabla contigua.',
      open: 'Ampliar la imagen',
      columns: { skill: 'Habilidad', current: 'Actual', target: 'Objetivo' },
      skills: [
        'Comunicación técnica y pedagógica',
        'Adaptabilidad e interculturalidad',
        'Trabajo en equipo y liderazgo',
        'Resolución de problemas y pensamiento analítico',
        'Rigor y atención al detalle',
        'Gestión del tiempo y organización',
        'Autonomía e iniciativa',
        'Delegación',
      ],
    },
  },
  interviews: {
    title: 'Entrevistas con referentes',
    lead: 'Tres conversaciones con profesionales, a través de la red de egresados AIN7, los eventos del N7 y mi universidad de origen.',
    labels: { context: 'Contexto', takeaways: 'Aprendizajes clave', impact: 'Impacto en mi PPP' },
    items: [
      {
        name: 'Exdirectora de operaciones, Airbus',
        role: 'Nombre omitido por privacidad',
        date: 'Octubre de 2026',
        context: 'Mesa redonda de networking de AIN7, con unos diez estudiantes.',
        takeaways: [
          'El crecimiento profesional a largo plazo depende de conocerse a uno mismo y de aprender durante toda la vida, no solo de las competencias técnicas iniciales.',
          'La pasión auténtica y la claridad de propósito destacan en grandes organizaciones aeroespaciales como Airbus.',
        ],
        impact: 'Reforzó mi interés por Airbus, mi plan B, y me impulsó a evaluar con honestidad mis habilidades blandas.',
        wheelLink: 'Ver mi rueda de habilidades blandas',
      },
      {
        name: 'Valentin Aumont',
        role: 'Client manager de Airbus en Capgemini, exalumno del N7',
        date: 'Octubre de 2026',
        context: 'Conversación individual.',
        takeaways: [
          'Las empresas valoran el doctorado industrial (CIFRE) porque une la investigación académica con las restricciones concretas de la industria.',
          'Más allá del rigor técnico, el networking y las habilidades blandas orientadas al cliente son decisivos para progresar en la consultoría y el sector aeroespacial.',
        ],
        impact: 'Validó directamente mi plan C: hacer un doctorado industrial CIFRE antes de pasar a la academia.',
      },
      {
        name: 'Daniel Jaramillo',
        role: 'Profesor, Pontificia Universidad Javeriana. Doctor en Telecomunicaciones, Supélec y Orange Labs',
        date: 'Junio de 2026',
        context: 'Profesor de mi universidad de origen. Hizo su doctorado en CentraleSupélec (antes Supélec), en Francia, con un convenio CIFRE de tres años con Orange Labs, cofinanciado por la ANRT.',
        takeaways: [
          'Un doctorado CIFRE exige equilibrar dos entornos distintos, el rigor teórico de la academia y las demandas prácticas de la industria, con buena gestión del tiempo y adaptabilidad.',
          'Colaborar con un socio industrial mantiene la investigación ligada a aplicaciones reales y abre la puerta a patentes y estándares, además de las publicaciones tradicionales.',
          'En lo personal, un doctorado en el extranjero es emocionalmente exigente y suele limitar el tiempo con los seres queridos. La resiliencia, la paciencia de familia y amigos y una buena mentoría son esenciales.',
        ],
        impact: 'Es mi principal referente para el plan C: un doctorado industrial en Francia, por ejemplo con NXP, seguido de una carrera de docencia e investigación en la Javeriana.',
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
      'La estructura del código de este ePortfolio, así como los borradores de varios textos, se elaboraron con la asistencia de Claude (Anthropic), un modelo de IA generativa, utilizado para refactorizar el código y proponer redacciones. Revisé, corregí y validé todo el contenido; los datos, los planes y las decisiones son míos.',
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
    },
    wheel: {
      title: 'Soft skills wheel',
      lead: 'Self-assessment from 1 (novice) to 10 (mastery), with my target for the next one to two years.',
      alt: 'Radar chart with my self-assessment of eight soft skills and the development target for each one. The values are listed in the adjacent table.',
      open: 'Enlarge the image',
      columns: { skill: 'Skill', current: 'Current', target: 'Target' },
      skills: [
        'Technical and pedagogical communication',
        'Adaptability and interculturality',
        'Teamwork and leadership',
        'Problem solving and analytical thinking',
        'Rigor and attention to detail',
        'Time management and organization',
        'Autonomy and initiative',
        'Delegation',
      ],
    },
  },
  interviews: {
    title: 'Role model interviews',
    lead: 'Three conversations with professionals, through the AIN7 alumni network, N7 events and my home university.',
    labels: { context: 'Context', takeaways: 'Key takeaways', impact: 'Impact on my PPP' },
    items: [
      {
        name: 'Former Operations Director, Airbus',
        role: 'Name omitted for privacy',
        date: 'October 2026',
        context: 'AIN7 networking roundtable, with about ten students.',
        takeaways: [
          'Long-term career growth depends on continuous self-awareness and lifelong learning, not just initial technical skills.',
          'Authentic passion and clarity of purpose stand out in large aerospace organizations like Airbus.',
        ],
        impact: 'Reinforced my interest in Airbus, my Plan B, and pushed me to assess my soft skills honestly.',
        wheelLink: 'See my soft skills wheel',
      },
      {
        name: 'Valentin Aumont',
        role: 'Client manager for Airbus at Capgemini, N7 alumnus',
        date: 'October 2026',
        context: 'One-to-one discussion.',
        takeaways: [
          'Companies actively value the industrial PhD (CIFRE) format because it bridges academic research with concrete industrial constraints.',
          'Beyond technical rigor, networking and client-oriented soft skills are decisive for career progression in consulting and aerospace.',
        ],
        impact: 'Directly validated my Plan C: pursuing a CIFRE industrial PhD before transitioning to academia.',
      },
      {
        name: 'Daniel Jaramillo',
        role: 'Professor, Pontificia Universidad Javeriana. PhD in Telecommunications, Supélec and Orange Labs',
        date: 'June 2026',
        context: 'Professor at my home university. He completed his PhD at CentraleSupélec (formerly Supélec), in France, under a three-year CIFRE agreement with Orange Labs, co-funded by ANRT.',
        takeaways: [
          'Managing a CIFRE PhD means balancing two distinct environments, the theoretical rigor of academia and the practical demands of industry, which requires strong time management and adaptability.',
          'Collaborating with an industrial partner keeps research anchored in real-world applications, opening doors to patents and industry standards alongside traditional publications.',
          'On the personal side, a PhD abroad is emotionally demanding and often limits time with loved ones. Resilience, patience from family and friends, and strong mentorship are essential.',
        ],
        impact: 'He is my main role model for Plan C: an industrial PhD in France, for example with NXP, followed by a teaching and research career at Javeriana.',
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
      'The code structure of this ePortfolio, as well as drafts of several texts, were produced with the assistance of Claude (Anthropic), a generative AI model, used to refactor the code and suggest wording. I reviewed, corrected and validated all content; the data, plans and decisions are my own.',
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
    },
    wheel: {
      title: 'Roue des soft skills',
      lead: 'Auto-évaluation de 1 (débutant) à 10 (maîtrise), avec mon objectif pour les un à deux ans à venir.',
      alt: 'Graphique radar, en anglais, présentant mon auto-évaluation de huit soft skills et l’objectif de développement de chacune. Les valeurs figurent dans le tableau voisin.',
      open: 'Agrandir l’image',
      columns: { skill: 'Compétence', current: 'Actuel', target: 'Objectif' },
      skills: [
        'Communication technique et pédagogique',
        'Adaptabilité et interculturalité',
        'Travail en équipe et leadership',
        'Résolution de problèmes et esprit analytique',
        'Rigueur et souci du détail',
        'Gestion du temps et organisation',
        'Autonomie et initiative',
        'Délégation',
      ],
    },
  },
  interviews: {
    title: 'Entretiens avec des professionnels',
    lead: 'Trois échanges avec des professionnels, grâce au réseau des diplômés AIN7, aux événements du N7 et à mon université d’origine.',
    labels: { context: 'Contexte', takeaways: 'Enseignements clés', impact: 'Impact sur mon PPP' },
    items: [
      {
        name: 'Ancienne directrice des opérations, Airbus',
        role: 'Nom omis pour des raisons de confidentialité',
        date: 'Octobre 2026',
        context: 'Table ronde de networking de l’AIN7, avec une dizaine d’étudiants.',
        takeaways: [
          'L’évolution de carrière à long terme repose sur la connaissance de soi et l’apprentissage tout au long de la vie, pas seulement sur les compétences techniques initiales.',
          'Une passion authentique et des objectifs clairs font la différence dans de grandes organisations aérospatiales comme Airbus.',
        ],
        impact: 'Cet échange a renforcé mon intérêt pour Airbus, mon plan B, et m’a poussé à évaluer honnêtement mes soft skills.',
        wheelLink: 'Voir ma roue des soft skills',
      },
      {
        name: 'Valentin Aumont',
        role: 'Client manager d’Airbus chez Capgemini, ancien élève du N7',
        date: 'Octobre 2026',
        context: 'Échange individuel.',
        takeaways: [
          'Les entreprises apprécient la thèse industrielle (CIFRE), car elle relie la recherche académique aux contraintes concrètes de l’industrie.',
          'Au-delà de la rigueur technique, le réseau et les soft skills orientées client sont décisifs pour évoluer dans le conseil et l’aérospatial.',
        ],
        impact: 'Cet échange a directement validé mon plan C : réaliser une thèse CIFRE avant de rejoindre le monde académique.',
      },
      {
        name: 'Daniel Jaramillo',
        role: 'Professeur, Pontificia Universidad Javeriana. Docteur en télécommunications, Supélec et Orange Labs',
        date: 'Juin 2026',
        context: 'Professeur dans mon université d’origine. Il a réalisé sa thèse à CentraleSupélec (anciennement Supélec), en France, dans le cadre d’une convention CIFRE de trois ans avec Orange Labs, cofinancée par l’ANRT.',
        takeaways: [
          'Mener une thèse CIFRE, c’est concilier deux environnements distincts, la rigueur théorique du monde académique et les exigences pratiques de l’industrie, ce qui demande une bonne gestion du temps et de l’adaptabilité.',
          'Collaborer avec un partenaire industriel ancre la recherche dans des applications réelles et ouvre la voie à des brevets et à des normes, en plus des publications traditionnelles.',
          'Sur le plan personnel, une thèse à l’étranger est exigeante émotionnellement et limite souvent le temps passé avec ses proches. La résilience, la patience de la famille et des amis et un bon mentorat sont essentiels.',
        ],
        impact: 'Il est mon principal modèle pour le plan C : une thèse industrielle en France, par exemple avec NXP, suivie d’une carrière d’enseignement et de recherche à la Javeriana.',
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
      'La structure du code de cet ePortfolio, ainsi que les brouillons de plusieurs textes, ont été réalisés avec l’aide de Claude (Anthropic), un modèle d’IA générative, utilisé pour restructurer le code et proposer des formulations. J’ai relu, corrigé et validé l’ensemble du contenu ; les données, les plans et les décisions sont les miens.',
  },
};

export const PPP_CONTENT: Record<Locale, PppContent> = { es, en, fr };
