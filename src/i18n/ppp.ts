/**
 * Contenido de la pagina del PPP (Projet Personnel et Professionnel), en los
 * tres idiomas. Mismas convenciones de redaccion que `content.ts`.
 *
 * Los elementos aun no publicados (video, entrevistas, cartas, diapositivas)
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
  reports: 'documentos/rapports.pdf',
};

export type DocumentKey = 'cvEn' | 'cvFr' | 'letterFr' | 'letterEn' | 'slides' | 'reports';

/** Plan al que se alinea una entrevista o un proyecto de movilidad. */
export type PlanKey = 'A' | 'B' | 'C';

export interface Interview {
  plan: PlanKey;
  /** Perfil buscado: lo que se muestra mientras la entrevista no se ha hecho. */
  profile: string;
  sector: string;
  channel: string;
  /** Preguntas que guian la entrevista. */
  questions: string[];
  /**
   * Se rellenan despues de la entrevista; la tarjeta pasa sola a "realizada".
   * TODO(Ruslán): completar tras cada entrevista.
   */
  done?: {
    name: string;
    role: string;
    company: string;
    /** Formato N7: "Comunicacion personal (DD/MM/AAAA)". */
    date: string;
    takeaways: string[];
    impact: string;
  };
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
    planLabel: string;
    labels: {
      profile: string;
      sector: string;
      channel: string;
      questions: string;
      date: string;
      takeaways: string;
      impact: string;
    };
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
    personalTitle: string;
    personalText: string;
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
    title: 'CAM M1, Module 1: Design Thinking 4 Careers, PPP evaluation',
    medium: 'Course slides',
    place: 'Toulouse, France',
    year: '2026',
  },
  {
    authors: 'INP-ENSEEIHT',
    title: 'CAM M1, Module 1, Class 5: ePortfolios and CVs review',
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
      'Proyecto Personal y Profesional de Ruslán Domínguez Ivanova, estudiante de M1 en el INP-ENSEEIHT: planes de carrera, entrevistas, movilidad y documentos de evaluación.',
  },
  header: {
    eyebrow: 'Desarrollo profesional',
    title: 'Proyecto Personal y Profesional',
    lead: 'Mi proyecto de carrera construido con el método de Design Thinking del módulo CAM M1: dónde estoy, de dónde vengo y hacia dónde quiero ir.',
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
    lead: 'Tres vidas posibles, trazadas con el ejercicio de los Odyssey Plans: el camino principal, una alternativa real y el sueño a largo plazo.',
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
        title: 'Doctorado industrial CIFRE y docencia universitaria',
        role: 'Doctorando CIFRE, después profesor universitario',
        sector: 'Investigación en semiconductores y enseñanza superior',
        country: 'Francia, y abierto al extranjero',
        milestones: [
          { when: '2028', text: 'PFE en un equipo de I+D de semiconductores.' },
          { when: '2028 a 2031', text: 'Doctorado CIFRE con una empresa líder como NXP y un laboratorio asociado.' },
          { when: 'Después', text: 'Experiencia en la industria.' },
          { when: 'A largo plazo', text: 'Profesor universitario.' },
        ],
        quote:
          'Educar a otros para que desarrollen su potencial y aporten al mundo es, para mí, la profesión con más sentido.',
      },
    ],
    self: {
      title: 'Autoconocimiento',
      lead: 'Resultados de las herramientas de autoevaluación del módulo.',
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
        { label: 'Roles de equipo Belbin', status: 'soon' },
        { label: 'Rueda de habilidades blandas', status: 'soon' },
      ],
    },
  },
  interviews: {
    title: 'Entrevistas con referentes',
    lead: 'Tres entrevistas con profesionales, una por plan, a través de My Job Glasses, la red de egresados AIN7 o los eventos del N7. Cada una se citará como comunicación personal.',
    planLabel: 'Plan',
    labels: {
      profile: 'Perfil buscado',
      sector: 'Sector',
      channel: 'Canal previsto',
      questions: 'Lo que quiero entender',
      date: 'Fecha',
      takeaways: 'Tres aprendizajes clave',
      impact: 'Impacto en mi proyecto',
    },
    items: [
      {
        plan: 'A',
        profile: 'Ingeniero de diseño de circuitos de señal mixta',
        sector: 'Semiconductores',
        channel: 'My Job Glasses',
        questions: [
          'Cómo se reparte una semana entre diseño, simulación y verificación.',
          'Qué competencias se esperan de un ingeniero junior en señal mixta.',
          'Cómo acceder a un PFE en un equipo de diseño de circuitos integrados.',
        ],
      },
      {
        plan: 'B',
        profile: 'Ingeniero de hardware de aviónica',
        sector: 'Aeronáutica y espacio',
        channel: 'Red de egresados AIN7',
        questions: [
          'Cómo influyen las exigencias de fiabilidad y certificación en el diseño de hardware.',
          'Qué papel tienen las FPGA y el acondicionamiento de señal en la aviónica.',
          'Qué perfil buscan los equipos de hardware para sus prácticas.',
        ],
      },
      {
        plan: 'C',
        profile: 'Doctor CIFRE o profesor investigador en microelectrónica',
        sector: 'Investigación y enseñanza superior',
        channel: 'Eventos del N7',
        questions: [
          'Cómo se construye un proyecto CIFRE entre una empresa y un laboratorio.',
          'Cómo se equilibran la investigación, la docencia y el vínculo con la industria.',
          'Qué recorrido lleva de un doctorado industrial a una plaza de profesor.',
        ],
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
    title: 'Documentos de evaluación',
    lead: 'Los documentos que acompañan mi candidatura y mi presentación ante el jurado del PPP.',
    open: 'Abrir',
    items: {
      cvEn: { title: 'CV en inglés', text: 'PDF, una página.' },
      cvFr: { title: 'CV en francés', text: 'PDF, una página.' },
      letterFr: { title: 'Carta de motivación en francés', text: 'Formato según la norma AFNOR NF Z11-001.' },
      letterEn: { title: 'Carta de motivación en inglés', text: 'Modelo adaptable a cada candidatura.' },
      slides: { title: 'Presentación oral del PPP', text: '6 a 8 diapositivas para el jurado de enero.' },
      reports: { title: 'Informes y evaluaciones', text: 'Informes de laboratorio, de prácticas y de asistencia de docencia.' },
    },
  },
  references: {
    title: 'Referencias y uso de IA',
    lead: 'Fuentes citadas según la norma IEEE, siguiendo la guía de la biblioteca del N7.',
    summary: 'Ver referencias y nota de transparencia',
    refsTitle: 'Referencias',
    available: 'Disponible en',
    accessed: 'Consultado el',
    personalTitle: 'Comunicaciones personales',
    personalText:
      'Las entrevistas no se incluyen en la lista de referencias: se citan en el texto, con el formato “Nombre. Comunicación personal (DD/MM/AAAA)”.',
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
      'Personal and Professional Project of Ruslán Domínguez Ivanova, M1 student at INP-ENSEEIHT: career plans, interviews, mobility and assessment documents.',
  },
  header: {
    eyebrow: 'Career development',
    title: 'Personal and Professional Project',
    lead: 'My career project, built with the Design Thinking approach of the CAM M1 module: where I am, where I come from and where I want to go.',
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
    lead: 'Three possible lives, mapped with the Odyssey Plans exercise: the core path, a real alternative and the long-term dream.',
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
        title: 'CIFRE industrial PhD and university teaching',
        role: 'CIFRE PhD candidate, then university professor',
        sector: 'Semiconductor research and higher education',
        country: 'France, and open to working abroad',
        milestones: [
          { when: '2028', text: 'PFE in a semiconductor R&D team.' },
          { when: '2028 to 2031', text: 'CIFRE PhD with a leading company such as NXP and a partner laboratory.' },
          { when: 'Then', text: 'Industry experience.' },
          { when: 'Long term', text: 'University professor.' },
        ],
        quote:
          'Educating others to unlock their potential and contribute to the world is, to me, the most meaningful profession.',
      },
    ],
    self: {
      title: 'Self-awareness',
      lead: 'Results from the module’s self-assessment tools.',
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
        { label: 'Belbin team roles', status: 'soon' },
        { label: 'Soft skills wheel', status: 'soon' },
      ],
    },
  },
  interviews: {
    title: 'Role model interviews',
    lead: 'Three interviews with professionals, one per plan, through My Job Glasses, the AIN7 alumni network or N7 events. Each one will be cited as a personal communication.',
    planLabel: 'Plan',
    labels: {
      profile: 'Target profile',
      sector: 'Sector',
      channel: 'Planned channel',
      questions: 'What I want to understand',
      date: 'Date',
      takeaways: 'Three key takeaways',
      impact: 'Impact on my project',
    },
    items: [
      {
        plan: 'A',
        profile: 'Mixed-signal circuit design engineer',
        sector: 'Semiconductors',
        channel: 'My Job Glasses',
        questions: [
          'How a week is split between design, simulation and verification.',
          'Which skills are expected from a junior mixed-signal engineer.',
          'How to land a PFE in an integrated circuit design team.',
        ],
      },
      {
        plan: 'B',
        profile: 'Avionics hardware engineer',
        sector: 'Aerospace',
        channel: 'AIN7 alumni network',
        questions: [
          'How reliability and certification requirements shape hardware design.',
          'What role FPGAs and signal conditioning play in avionics.',
          'What profile hardware teams look for in interns.',
        ],
      },
      {
        plan: 'C',
        profile: 'CIFRE PhD or associate professor in microelectronics',
        sector: 'Research and higher education',
        channel: 'N7 events',
        questions: [
          'How a CIFRE project is set up between a company and a laboratory.',
          'How research, teaching and ties with industry are balanced.',
          'What path leads from an industrial PhD to a professorship.',
        ],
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
    title: 'Assessment documents',
    lead: 'The documents supporting my applications and my presentation to the PPP jury.',
    open: 'Open',
    items: {
      cvEn: { title: 'CV in English', text: 'PDF, one page.' },
      cvFr: { title: 'CV in French', text: 'PDF, one page.' },
      letterFr: { title: 'Cover letter in French', text: 'Formatted to the AFNOR NF Z11-001 standard.' },
      letterEn: { title: 'Cover letter in English', text: 'Template adaptable to each application.' },
      slides: { title: 'PPP oral defence slides', text: '6 to 8 slides for the January jury.' },
      reports: { title: 'Reports and assessments', text: 'Lab, internship and teaching assistant reports.' },
    },
  },
  references: {
    title: 'References and AI use',
    lead: 'Sources cited in IEEE format, following the N7 library guidelines.',
    summary: 'Show references and transparency note',
    refsTitle: 'References',
    available: 'Available',
    accessed: 'Accessed',
    personalTitle: 'Personal communications',
    personalText:
      'Interviews are not included in the reference list: they are cited in the text, as “Name. Personal communication (DD/MM/YYYY)”.',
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
      'Projet Personnel et Professionnel de Ruslán Domínguez Ivanova, élève-ingénieur en M1 à l’INP-ENSEEIHT : plans de carrière, entretiens, mobilité et documents d’évaluation.',
  },
  header: {
    eyebrow: 'Développement de carrière',
    title: 'Projet Personnel et Professionnel',
    lead: 'Mon projet de carrière, construit avec la démarche Design Thinking du module CAM M1 : où j’en suis, d’où je viens et où je veux aller.',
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
    lead: 'Trois vies possibles, tracées avec l’exercice des Odyssey Plans : la trajectoire principale, une véritable alternative et le rêve à long terme.',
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
        title: 'Thèse CIFRE et enseignement universitaire',
        role: 'Doctorant CIFRE, puis professeur des universités',
        sector: 'Recherche en semi-conducteurs et enseignement supérieur',
        country: 'France, et ouvert à l’étranger',
        milestones: [
          { when: '2028', text: 'PFE dans une équipe R&D en semi-conducteurs.' },
          { when: '2028 à 2031', text: 'Thèse CIFRE avec un leader comme NXP et un laboratoire partenaire.' },
          { when: 'Ensuite', text: 'Expérience dans l’industrie.' },
          { when: 'À long terme', text: 'Professeur des universités.' },
        ],
        quote:
          'Former les autres pour qu’ils révèlent leur potentiel et contribuent au monde est, pour moi, le métier qui a le plus de sens.',
      },
    ],
    self: {
      title: 'Connaissance de soi',
      lead: 'Résultats des outils d’auto-évaluation du module.',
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
        { label: 'Rôles d’équipe Belbin', status: 'soon' },
        { label: 'Roue des soft skills', status: 'soon' },
      ],
    },
  },
  interviews: {
    title: 'Entretiens avec des professionnels',
    lead: 'Trois entretiens, un par plan, via My Job Glasses, le réseau des diplômés AIN7 ou les événements du N7. Chacun sera cité comme communication personnelle.',
    planLabel: 'Plan',
    labels: {
      profile: 'Profil recherché',
      sector: 'Secteur',
      channel: 'Canal prévu',
      questions: 'Ce que je veux comprendre',
      date: 'Date',
      takeaways: 'Trois enseignements clés',
      impact: 'Impact sur mon projet',
    },
    items: [
      {
        plan: 'A',
        profile: 'Ingénieur conception de circuits à signaux mixtes',
        sector: 'Semi-conducteurs',
        channel: 'My Job Glasses',
        questions: [
          'Comment une semaine se répartit entre conception, simulation et vérification.',
          'Quelles compétences sont attendues d’un ingénieur junior en signaux mixtes.',
          'Comment décrocher un PFE dans une équipe de conception de circuits intégrés.',
        ],
      },
      {
        plan: 'B',
        profile: 'Ingénieur matériel avionique',
        sector: 'Aéronautique et spatial',
        channel: 'Réseau des diplômés AIN7',
        questions: [
          'Comment les exigences de fiabilité et de certification orientent la conception matérielle.',
          'Quel rôle jouent les FPGA et le conditionnement de signal en avionique.',
          'Quel profil les équipes matériel recherchent pour leurs stages.',
        ],
      },
      {
        plan: 'C',
        profile: 'Docteur CIFRE ou enseignant-chercheur en microélectronique',
        sector: 'Recherche et enseignement supérieur',
        channel: 'Événements du N7',
        questions: [
          'Comment se construit un projet CIFRE entre une entreprise et un laboratoire.',
          'Comment s’équilibrent recherche, enseignement et lien avec l’industrie.',
          'Quel parcours mène d’une thèse industrielle à un poste d’enseignant-chercheur.',
        ],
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
    title: 'Documents d’évaluation',
    lead: 'Les documents qui accompagnent mes candidatures et ma présentation devant le jury du PPP.',
    open: 'Ouvrir',
    items: {
      cvEn: { title: 'CV en anglais', text: 'PDF, une page.' },
      cvFr: { title: 'CV en français', text: 'PDF, une page.' },
      letterFr: { title: 'Lettre de motivation en français', text: 'Mise en page selon la norme AFNOR NF Z11-001.' },
      letterEn: { title: 'Lettre de motivation en anglais', text: 'Modèle adaptable à chaque candidature.' },
      slides: { title: 'Support de soutenance du PPP', text: '6 à 8 diapositives pour le jury de janvier.' },
      reports: { title: 'Rapports et évaluations', text: 'Rapports de TP, de stage et d’assistanat d’enseignement.' },
    },
  },
  references: {
    title: 'Références et usage de l’IA',
    lead: 'Sources citées selon la norme IEEE, conformément au guide de la bibliothèque du N7.',
    summary: 'Afficher les références et la note de transparence',
    refsTitle: 'Références',
    available: 'Disponible sur',
    accessed: 'Consulté le',
    personalTitle: 'Communications personnelles',
    personalText:
      'Les entretiens ne figurent pas dans la liste des références : ils sont cités dans le texte, sous la forme « Nom. Communication personnelle (JJ/MM/AAAA) ».',
    aiTitle: 'Note de transparence sur l’IA',
    aiText:
      'La structure du code de cet ePortfolio, ainsi que les brouillons de plusieurs textes et traductions, ont été réalisés avec l’aide de Claude (Anthropic), un modèle d’IA générative, utilisé pour restructurer le code, proposer des formulations et traduire entre l’espagnol, l’anglais et le français. J’ai relu, corrigé et validé l’ensemble du contenu ; les données, les plans et les décisions sont les miens.',
  },
};

export const PPP_CONTENT: Record<Locale, PppContent> = { es, en, fr };
