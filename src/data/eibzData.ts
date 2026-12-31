import type { ServiceKey } from '../utils/cubeLogic';

export const SITE_URL = 'https://www.e-ibz.com';
export const SITE_DISPLAY = 'www.e-ibz.com';

export const LIVE_VIDEOS = {
  explicativo: 'https://www.e-ibz.com/video_explicativo_eibz.mp4',
  oratoria: 'https://www.e-ibz.com/video_oratoria.mp4',
  redes: 'https://www.e-ibz.com/video_redessociales.mp4',
  textos: 'https://www.e-ibz.com/video_textos.mp4',
} as const;

export interface ServiceItem {
  key: ServiceKey;
  index: string;
  shortLabel: string;
  faceLabel: string;
  contactArea: string;
  accentHex: string;
  accentTintBg: string;
  accentText: string;
  title: string;
  summary: string;
  description: string;
  bullets: readonly string[];
  deliverableNote: string;
  videoUrl?: string;
}

export const SERVICES: readonly ServiceItem[] = [
  {
    key: 'oratoria',
    index: '01',
    shortLabel: 'Oratoria',
    faceLabel: 'Cara 01',
    contactArea: 'Oratoria e Impacto',
    accentHex: '#E52534',
    accentTintBg: 'bg-[#E52534]/8',
    accentText: 'text-[#C81E2B]',
    title: 'El vídeo manda en el internet actual: domina la cámara, tu voz persuasiva y el escenario',
    summary:
      'En el internet actual, el vídeo es la pieza clave que decide en segundos si convences o pasas desapercibido. Entrenamos tu discurso y tu voz persuasiva para ganar autoridad.',
    description:
      'En el internet de hoy, el vídeo se ha convertido en la pieza clave: ya nadie lee primero, primero te ve y te escucha. En cuestión de segundos, tu presencia ante la cámara y la fuerza de una voz persuasiva deciden si generas confianza o si tu mensaje se diluye entre el ruido. Los profesionales en Ibiza necesitan comunicar con seguridad, claridad y autoridad desde la primera frase —ya sea en vídeo, en redes, frente a un cliente o en un escenario— para transformar cada intervención en una oportunidad real.',
    bullets: [
      'Voz persuasiva, ritmo y lenguaje corporal: entonación, pausas y presencia ante cámara que transmiten credibilidad real.',
      'Estructura lógica de alto impacto para vídeo y sala: gancho en los primeros 5 segundos, 3 ideas clave y cierre memorable.',
      'Control del miedo escénico y entrenamiento práctico grabado para dominar la cámara, el micrófono y cualquier entrevista.',
    ],
    deliverableNote: 'Guion maestro, ensayos grabados y corrección de puesta en escena',
    videoUrl: LIVE_VIDEOS.oratoria,
  },
  {
    key: 'redes',
    index: '02',
    shortLabel: 'Redes Sociales',
    faceLabel: 'Cara 02',
    contactArea: 'Gestión de Redes Sociales',
    accentHex: '#38A852',
    accentTintBg: 'bg-[#38A852]/10',
    accentText: 'text-[#217A36]',
    title: 'Tus redes sociales son tu escaparate las 24 horas del día: haz que trabajen a tu favor',
    summary:
      'Publicar sin rumbo resta. Construimos redes sociales ordenadas, reconocibles y constantes que proyectan autoridad y atraen clientes en Ibiza.',
    description:
      'Tus clientes potenciales revisan tus redes sociales antes de llamarte o entrar por tu puerta. Si encuentran un perfil abandonado o publicaciones improvisadas, la confianza cae en segundos. Diseñamos y gestionamos canales coherentes, con ritmo constante y piezas de vídeo y diseño que reflejan la calidad real de tu trabajo.',
    bullets: [
      'Calendario editorial estratégico y constante, alineado con los objetivos reales de tu negocio.',
      'Guionización y producción de vídeo corto y piezas visuales directas al grano que captan atención en segundos.',
      'Coherencia total de tono, estética e identidad entre tus redes sociales y tu página web.',
    ],
    deliverableNote: 'Plan mensual de contenidos, guiones de vídeo corto y guía de estilo',
    videoUrl: LIVE_VIDEOS.redes,
  },
  {
    key: 'redaccion',
    index: '03',
    shortLabel: 'Textos y Redacción',
    faceLabel: 'Cara 03',
    contactArea: 'Textos y Redacción Profesional',
    accentHex: '#3674B5',
    accentTintBg: 'bg-[#3674B5]/10',
    accentText: 'text-[#1F5894]',
    title: 'En internet no se lee, se escanea: ni más ni menos palabras de la cuenta',
    summary:
      'Quien entra a tu web solo ve títulos y portadas. Escribimos con la medida justa para que quien escanea se detenga, confíe y actúe.',
    description:
      'En internet apenas se lee: la gente escanea, pasa la vista por títulos y portadas y decide en segundos si se queda o se marcha. Por eso escribimos usando ni más ni menos palabras de la cuenta. Nosotros hacemos que tus titulares frenen el desplazamiento, que tus mensajes se entiendan de un vistazo y que cada frase lleve a tu cliente exactamente adonde necesitas.',
    bullets: [
      'Titulares, portadas y jerarquía visual diseñados para quien escanea rápido desde móvil u ordenador.',
      'Redacción precisa sin paja ni tecnicismos: ni más ni menos palabras de la cuenta para generar confianza en segundos.',
      'Artículos de autoridad, notas de prensa y reescritura de webs existentes para convertir visitas en contactos.',
    ],
    deliverableNote: 'Arquitectura verbal completa de portada, servicios y páginas clave',
    videoUrl: LIVE_VIDEOS.textos,
  },
  {
    key: 'ia',
    index: '04',
    shortLabel: 'Consultoría en IA',
    faceLabel: 'Cara 04',
    contactArea: 'Consultoría en IA',
    accentHex: '#F27D24',
    accentTintBg: 'bg-[#F27D24]/10',
    accentText: 'text-[#B8540A]',
    title: 'Multiplica tu productividad sin perder tu voz humana',
    summary: 'Flujos prácticos con inteligencia artificial para producir más rápido sin perder tu voz humana.',
    description:
      'Implementamos flujos de trabajo prácticos con IA para que tu equipo ahorre horas cada semana con criterio estratégico.',
    bullets: [
      'Asistentes y flujos a medida para estructurar contenidos, guiones y propuestas.',
      'Formación práctica adaptada a despachos, empresas y profesionales en Ibiza.',
      'Auditoría de herramientas digitales para modernizar tus procesos de comunicación.',
    ],
    deliverableNote: 'Flujos configurados con tu tono de marca y formación práctica al equipo',
  },
];

export interface MethodPhaseItem {
  phase: 1 | 2 | 3;
  code: string;
  label: string;
  title: string;
  description: string;
  statusTitle: string;
  statusCaption: string;
  accentHex: string;
}

export const METHOD_PHASES: readonly MethodPhaseItem[] = [
  {
    phase: 1,
    code: 'Fase 01',
    label: 'La Base',
    title: 'Diagnóstico: Alineamos los centros',
    description:
      'Auditamos tu presencia actual, detectamos audiencias mezcladas y fijamos los cimientos reales de tu marca.',
    statusTitle: 'Estado 01 · Diagnóstico',
    statusCaption: 'Piezas dispersas: mensajes sin jerarquía ni foco claro.',
    accentHex: '#E52534',
  },
  {
    phase: 2,
    code: 'Fase 02',
    label: 'Capas Intermedias',
    title: 'Arquitectura: Movimientos de precisión',
    description:
      'Definimos tono de voz, separamos rutas por perfil de cliente y estructuramos web, textos y discurso.',
    statusTitle: 'Estado 02 · Arquitectura',
    statusCaption: 'Alineamos la base estratégica y ordenamos los canales.',
    accentHex: '#F27D24',
  },
  {
    phase: 3,
    code: 'Fase 03',
    label: 'Cara Resuelta',
    title: 'Resolución: Coherencia total',
    description:
      'Orientamos cada esquina para que todas tus caras muestren un mensaje nítido que genera confianza y ventas.',
    statusTitle: 'Estado 03 · Resolución e-IBZ',
    statusCaption: 'Identidad resuelta: coherencia total en textos, redes y oratoria.',
    accentHex: '#38A852',
  },
];

export interface AlgorithmMove {
  index: string;
  cubeStep: string;
  title: string;
  description: string;
  accentHex: string;
}

export const ALGORITHM_MOVES: readonly AlgorithmMove[] = [
  {
    index: '01',
    cubeStep: 'Cruz Base',
    title: 'Propósito',
    description: 'Alineamos tu propuesta de valor con el núcleo del negocio.',
    accentHex: '#E52534',
  },
  {
    index: '02',
    cubeStep: 'Esquinas',
    title: 'Cimientos',
    description: 'Cerramos pilares de identidad visual, tono y ventaja.',
    accentHex: '#E52534',
  },
  {
    index: '03',
    cubeStep: 'Capa Media',
    title: 'Audiencias',
    description: 'Separamos rutas para cada perfil sin mezclar mensajes.',
    accentHex: '#F27D24',
  },
  {
    index: '04',
    cubeStep: 'Cruz Top',
    title: 'Narrativa',
    description: 'Redactamos textos claros que conectan al instante.',
    accentHex: '#FFC82C',
  },
  {
    index: '05',
    cubeStep: 'Bordes',
    title: 'Canales',
    description: 'Sincronizamos web, redes y presencia en Ibiza.',
    accentHex: '#3674B5',
  },
  {
    index: '06',
    cubeStep: 'Posición',
    title: 'Oratoria',
    description: 'Preparamos tu puesta en escena en sala y cámara.',
    accentHex: '#38A852',
  },
  {
    index: '07',
    cubeStep: 'Resuelto',
    title: 'Escala IA',
    description: 'Sistematizamos con IA para mantener el ritmo sin esfuerzo.',
    accentHex: '#38A852',
  },
];

export interface GuideStep {
  index: number;
  stepCode: string;
  shortTitle: string;
  category: string;
  duration: string;
  accentHex: string;
  title: string;
  description: string;
  checklist: readonly string[];
  deliverable: string;
  outcome: string;
  contactArea: string;
}

export const GUIDE_STEPS: readonly GuideStep[] = [
  {
    index: 0,
    stepCode: 'Paso 01',
    shortTitle: 'Auditoría 360°',
    category: 'Diagnóstico',
    duration: '48 horas',
    accentHex: '#E52534',
    title: 'Detectamos qué ve tu cliente antes de contactarte',
    description:
      'Analizamos tu página web, tus perfiles sociales y tus apariciones públicas desde los ojos de un cliente nuevo en Ibiza para localizar fricciones en los primeros 50 milisegundos.',
    checklist: [
      'Revisión completa de primera impresión, velocidad y claridad de oferta en web.',
      'Auditoría de coherencia visual y verbal entre Google, Instagram, LinkedIn y web.',
      'Mapa de prioridades: qué corregir primero para desbloquear confianza inmediata.',
    ],
    deliverable: 'Informe de Diagnóstico 360° y Hoja de Ruta',
    outcome:
      'Sabrás exactamente qué frena hoy a tus clientes y en qué orden vamos a resolverlo sin improvisar.',
    contactArea: 'Identidad Digital Integral',
  },
  {
    index: 1,
    stepCode: 'Paso 02',
    shortTitle: 'Textos Web',
    category: 'Copywriting',
    duration: '1 semana',
    accentHex: '#3674B5',
    title: 'Escribimos mensajes claros que convierten visitas en consultas',
    description:
      'Sustituimos el lenguaje técnico o genérico por titulares directos, propuestas de valor nítidas y llamadas a la acción pensadas para tu público objetivo.',
    checklist: [
      'Definición de propuesta de valor y tono de voz propio de tu marca.',
      'Redacción persuasiva de portada, servicios y páginas clave sin paja.',
      'Separación de rutas para distintos perfiles de cliente sin mezclar mensajes.',
    ],
    deliverable: 'Copywriting completo y arquitectura verbal de tu web',
    outcome:
      'Cualquier visitante entenderá qué haces, para quién y por qué elegirte en menos de 5 segundos.',
    contactArea: 'Textos y Redacción Profesional',
  },
  {
    index: 2,
    stepCode: 'Paso 03',
    shortTitle: 'Redes Sociales',
    category: 'Canales',
    duration: '1–2 semanas',
    accentHex: '#38A852',
    title: 'Alineamos tus redes con la imagen profesional de tu web',
    description:
      'Dejamos atrás las publicaciones improvisadas y construimos un calendario editorial visual, ágil y coherente con tus objetivos comerciales.',
    checklist: [
      'Optimización de biografías, enlaces, destacados y estética de perfil.',
      'Guiones de vídeo corto y piezas visuales pensadas para generar autoridad.',
      'Calendario editorial mensual conectado con tus servicios prioritarios.',
    ],
    deliverable: 'Estrategia de Contenidos + Pack de Guiones y Calendario',
    outcome:
      'Tus redes dejan de ser un escaparate abandonado y empiezan a atraer clientes cualificados.',
    contactArea: 'Gestión de Redes Sociales',
  },
  {
    index: 3,
    stepCode: 'Paso 04',
    shortTitle: 'Oratoria',
    category: 'Puesta en escena',
    duration: '2–3 sesiones',
    accentHex: '#F27D24',
    title: 'Entrenamos tu discurso para cámara, sala y medios',
    description:
      'Preparamos a profesionales en Ibiza para dominar la cámara, potenciar una voz persuasiva y defender su proyecto con seguridad, claridad y autoridad.',
    checklist: [
      'Estructura de discurso magnético: apertura, 3 ideas fuerza y cierre.',
      'Práctica real ante cámara y micrófono con corrección de voz y postura.',
      'Técnicas concretas para controlar los nervios y responder preguntas difíciles.',
    ],
    deliverable: 'Guion maestro + Entrenamiento práctico grabado',
    outcome: 'Comunicarás con la misma solvencia en persona o en vídeo que en tu página web.',
    contactArea: 'Oratoria e Impacto',
  },
  {
    index: 4,
    stepCode: 'Paso 05',
    shortTitle: 'Escala IA',
    category: 'Sistematización',
    duration: '1 semana',
    accentHex: '#FFC82C',
    title: 'Sistematizamos tu comunicación con IA sin perder tu voz',
    description:
      'Integramos flujos prácticos de inteligencia artificial para que tu equipo produzca borradores, guiones y respuestas en la mitad de tiempo.',
    checklist: [
      'Configuración de asistentes entrenados con el tono y estilo de tu empresa.',
      'Plantillas y flujos rápidos para artículos, redes sociales y propuestas.',
      'Formación práctica al equipo con criterios claros de revisión humana.',
    ],
    deliverable: 'Manual de Flujos IA a medida + Sesión de formación',
    outcome:
      'Cubo resuelto: mantienes tu identidad digital viva, coherente y constante sin esfuerzo extra.',
    contactArea: 'Consultoría en IA',
  },
];

export interface ArScenario {
  index: number;
  code: string;
  pillar: string;
  title: string;
  tag: string;
  targetSeconds: number;
  targetLabel: string;
  prompt: string;
  accentHex: string;
}

export const AR_SCENARIOS: readonly ArScenario[] = [
  {
    index: 0,
    code: '01',
    pillar: 'Oratoria · Pitch 60s',
    title: 'Apertura magnética ante cámara',
    tag: 'Escenario 01 · Pitch 60s',
    targetSeconds: 15,
    targetLabel: 'Objetivo: 15s apertura',
    prompt:
      '«Mira a lente: abre con el problema concreto que resuelves hoy en Ibiza y fija tu idea central en una sola frase.»',
    accentHex: '#E52534',
  },
  {
    index: 1,
    code: '02',
    pillar: 'Redes · Vídeo vertical',
    title: 'Gancho en 3 segundos + cierre',
    tag: 'Escenario 02 · Vídeo vertical',
    targetSeconds: 20,
    targetLabel: 'Objetivo: 3s gancho',
    prompt:
      '«Empieza sin saludos: lanza una pregunta directa en los primeros 3 segundos y cierra con una sola acción clara.»',
    accentHex: '#38A852',
  },
  {
    index: 2,
    code: '03',
    pillar: 'Marca · Cubo 360°',
    title: 'Defender precio y diferenciación',
    tag: 'Escenario 03 · Cubo 360°',
    targetSeconds: 45,
    targetLabel: 'Objetivo: 45s valor',
    prompt:
      '«Explica por qué tu método ordena las piezas del cliente antes de mencionar el precio. Pausa 2 segundos al final.»',
    accentHex: '#3674B5',
  },
];

export interface CaseStudy {
  id: string;
  sector: string;
  discipline: string;
  accentHex: string;
  title: string;
  problemTitle: string;
  problemText: string;
  solutionTitle: string;
  solutionText: string;
  outcomeMetric: string;
}

export const CASE_STUDIES: readonly CaseStudy[] = [
  {
    id: 'sant-antoni',
    sector: 'Institucional · Sant Antoni',
    discipline: 'Usabilidad y Arquitectura',
    accentHex: '#3674B5',
    title: 'De «bazar de banners» a un panel ciudadano',
    problemTitle: 'El problema · Piezas mezcladas',
    problemText:
      'Carruseles interminables de carteles inconexos y un mismo menú mezclando al residente que busca un trámite (IBI, cita previa) con el turista que busca playas.',
    solutionTitle: 'La solución e-IBZ',
    solutionText:
      'Sustituir los banners por un panel central directo con los 4–6 trámites clave y separar caminos: portada volcada al ciudadano y puente limpio al portal turístico.',
    outcomeMetric: '4–6 trámites prioritarios accesibles en 1 clic desde portada',
  },
  {
    id: 'salud-ibiza',
    sector: 'Salud y Servicios · Ibiza',
    discipline: 'Copywriting y Conversión',
    accentHex: '#F27D24',
    title: 'Separar especialidades y hablar al dolor real',
    problemTitle: 'El problema · Fricción verbal',
    problemText:
      'Mezclar Psicología Clínica con Peritaje Caligráfico en el mismo escaparate, abrir con una lista fría de títulos y colocar artículos largos en portada que distraen de pedir cita.',
    solutionTitle: 'La solución e-IBZ',
    solutionText:
      'Convertir la portada en un distribuidor lógico (Clínica vs. Gabinete Pericial), abrir con un titular centrado en el paciente y mover los artículos al blog.',
    outcomeMetric: '2 rutas independientes con llamada a cita visible desde el primer pantallazo',
  },
];

export const CONTACT_AREAS: readonly string[] = [
  'Identidad Digital Integral',
  'Oratoria e Impacto',
  'Gestión de Redes Sociales',
  'Textos y Redacción Profesional',
  'Consultoría en IA',
];

export interface PresentationSlide {
  step: string;
  title: string;
  highlight: string;
  body: string;
  heroStateIndex: number;
  accentHex: string;
}

export const PRESENTATION_SLIDES: readonly PresentationSlide[] = [
  {
    step: '01 / 04',
    title: '50 milisegundos deciden tu credibilidad',
    highlight: '75% de primera impresión',
    body: 'Antes de leer tu propuesta, tu visitante ya ha activado el modo confianza o el modo alarma. Una web desordenada hace que un servicio excelente parezca improvisado.',
    heroStateIndex: 0,
    accentHex: '#E52534',
  },
  {
    step: '02 / 04',
    title: 'Alineamos web, redes y voz en un solo sistema',
    highlight: 'Textos · Redes · Oratoria',
    body: 'De nada sirve una web cuidada si tus redes contradicen tu tono o tu discurso en directo no transmite la misma autoridad. Ordenamos todas las caras a la vez.',
    heroStateIndex: 2,
    accentHex: '#3674B5',
  },
  {
    step: '03 / 04',
    title: 'Sin giros aleatorios: La Lógica e-IBZ',
    highlight: 'Algoritmo en 7 movimientos',
    body: 'Igual que un cubo 3×3 se resuelve con secuencias exactas, trabajamos desde el propósito y las audiencias hasta la puesta en escena y la sistematización con IA.',
    heroStateIndex: 4,
    accentHex: '#F27D24',
  },
  {
    step: '04 / 04',
    title: 'Estrategia cercana desde Eivissa',
    highlight: 'Diagnóstico en 48 horas',
    body: 'Auditamos tu presencia actual y trazamos una hoja de ruta clara para empresas, despachos, clubes e instituciones en Ibiza sin humo digital.',
    heroStateIndex: 5,
    accentHex: '#38A852',
  },
];