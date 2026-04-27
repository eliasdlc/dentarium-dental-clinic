export const CONTACT = {
  phone: '809-806-9555',
  phoneDisplay: '+1 (809) 806-9555',
  phoneHref: 'tel:+18098069555',
  whatsappNumber: '18098069555',
  whatsapp: 'https://wa.me/18098069555',
  whatsappPrefilled:
    'https://wa.me/18098069555?text=Hola%2C%20me%20gustar%C3%ADa%20agendar%20una%20cita%20en%20Dentarium',
  email: 'dentariumodontologia@gmail.com',
  address: {
    street: 'Calle Cámara Junior #16 A-B',
    sector: 'Reparto Oquet',
    city: 'Santiago de los Caballeros',
    country: 'República Dominicana',
  },
  instagram: 'https://instagram.com/dentariumrd',
  facebook: 'https://facebook.com/dentariumRD',
  googleMaps:
    'https://www.google.com/maps?q=Calle+Camara+Junior+16+Reparto+Oquet+Santiago+Republica+Dominicana&output=embed',
  hours: {
    weekdays: 'Lunes – Viernes · 8:00 AM – 6:00 PM',
    saturday: 'Sábados · 8:00 AM – 2:00 PM',
    sunday: 'Cerrado domingos · Urgencias por WhatsApp',
  },
};

export type IconName =
  | 'smile'
  | 'tooth'
  | 'shield'
  | 'sparkle'
  | 'award'
  | 'heart'
  | 'user'
  | 'star';

export interface HeroStat {
  num: string;
  label: string;
}

export const HERO_STATS: HeroStat[] = [
  { num: '12+', label: 'Años de experiencia' },
  { num: '8K+', label: 'Sonrisas atendidas' },
  { num: '4.9★', label: 'Reseñas verificadas' },
];

export interface Service {
  id: string;
  icon: IconName;
  title: string;
  description: string;
}

export const SERVICES: Service[] = [
  {
    id: 'estetica',
    icon: 'smile',
    title: 'Estética dental',
    description:
      'Diseño de sonrisa, blanqueamiento profesional y carillas con resultados naturales y duraderos.',
  },
  {
    id: 'general',
    icon: 'tooth',
    title: 'Odontología general',
    description:
      'Limpiezas, restauraciones y chequeos preventivos con la última tecnología digital.',
  },
  {
    id: 'endodoncia',
    icon: 'shield',
    title: 'Endodoncia',
    description:
      'Tratamiento de conducto sin dolor, microscopio dental y anestesia computarizada.',
  },
  {
    id: 'orto',
    icon: 'sparkle',
    title: 'Ortodoncia invisible',
    description:
      'Alineadores transparentes y brackets estéticos. Plan de pago flexible para tu tratamiento.',
  },
  {
    id: 'implantes',
    icon: 'award',
    title: 'Implantes dentales',
    description:
      'Implantes de titanio guiados por software 3D. Recupera tu sonrisa completa.',
  },
  {
    id: 'ninos',
    icon: 'heart',
    title: 'Odontopediatría',
    description:
      'Para los más pequeños. Ambiente cálido y técnicas que les enseñan a no temer al dentista.',
  },
];

export interface WhyFeature {
  icon: IconName;
  title: string;
  description: string;
}

export const WHY_FEATURES: WhyFeature[] = [
  {
    icon: 'heart',
    title: 'Te quitamos el miedo al dentista',
    description:
      'Empezamos por escucharte. Música, anestesia computarizada y procedimientos explicados paso a paso.',
  },
  {
    icon: 'shield',
    title: 'Protocolo hospitalario de esterilización',
    description:
      'Cada instrumento se procesa en autoclave clase B. Tu seguridad es nuestra prioridad.',
  },
  {
    icon: 'sparkle',
    title: 'Tecnología de última generación',
    description:
      'Radiografía digital, escáner intraoral 3D y planificación quirúrgica por software.',
  },
  {
    icon: 'user',
    title: 'Doctores que te conocen por nombre',
    description:
      'Los mismos especialistas en cada visita. Continuidad real, no rotación de personal.',
  },
];

export interface Doctor {
  id: string;
  name: string;
  role: string;
  bio: string;
  initials: string;
}

export const DOCTORS: Doctor[] = [
  {
    id: 'pena',
    name: 'Dra. Carolina Peña',
    role: 'Directora · Estética dental',
    bio: '12 años especializándose en diseño de sonrisa. Formación en São Paulo y Madrid.',
    initials: 'CP',
  },
  {
    id: 'almonte',
    name: 'Dr. Luis Almonte',
    role: 'Endodoncia y rehabilitación',
    bio: "Microscopista certificado. Su lema: 'el tratamiento de conducto puede ser cómodo'.",
    initials: 'LA',
  },
  {
    id: 'suarez',
    name: 'Dra. Patricia Suárez',
    role: 'Ortodoncia invisible',
    bio: 'Alineadores Invisalign certificados. Más de 400 sonrisas transformadas.',
    initials: 'PS',
  },
];

export interface TeamMember {
  name: string;
  role: string;
  bio: string;
  initials: string;
}

export interface TeamGroup {
  id: 'doctores' | 'asistentes' | 'coordinacion';
  label: string;
  members: TeamMember[];
}

export const TEAM_GROUPS: TeamGroup[] = [
  {
    id: 'doctores',
    label: 'Doctores',
    members: [
      { name: 'Dra. Carolina Peña', role: 'Directora · Estética dental', bio: '12 años en diseño de sonrisa. Formación en São Paulo y Madrid.', initials: 'CP' },
      { name: 'Dr. Luis Almonte', role: 'Endodoncia y rehabilitación', bio: "Microscopista certificado. 'El conducto puede ser cómodo'.", initials: 'LA' },
      { name: 'Dra. Patricia Suárez', role: 'Ortodoncia invisible', bio: 'Invisalign Diamond Provider. Más de 400 sonrisas alineadas.', initials: 'PS' },
      { name: 'Dr. Rafael Núñez', role: 'Implantología y cirugía', bio: 'Cirujano oral. Planificación 3D y carga inmediata.', initials: 'RN' },
      { name: 'Dra. Mariela Fermín', role: 'Odontopediatría', bio: 'Especialista en niños con miedo. Técnica Tell-Show-Do.', initials: 'MF' },
      { name: 'Dr. Iván Báez', role: 'Periodoncia', bio: 'Tratamiento de encías y mantenimiento de implantes.', initials: 'IB' },
    ],
  },
  {
    id: 'asistentes',
    label: 'Asistentes clínicas',
    members: [
      { name: 'Yoselín Tavárez', role: 'Asistente clínica jefe', bio: '8 años con la Dra. Peña. La cara amable que te recibe.', initials: 'YT' },
      { name: 'Patricia Domínguez', role: 'Asistente clínica', bio: 'Especialidad en endodoncia. Tu mano que sostienes en la consulta.', initials: 'PD' },
      { name: 'Rosanna Bonilla', role: 'Asistente clínica', bio: 'Procesos de esterilización y soporte de cirugía.', initials: 'RB' },
      { name: 'Karla Espinal', role: 'Asistente de ortodoncia', bio: 'Te acompaña en cada ajuste de tus alineadores.', initials: 'KE' },
    ],
  },
  {
    id: 'coordinacion',
    label: 'Coordinación',
    members: [
      { name: 'Génesis Martínez', role: 'Recepción y citas', bio: 'La voz de Dentarium al teléfono. Te ayuda con tu seguro.', initials: 'GM' },
      { name: 'Luisa Cabrera', role: 'Coordinadora de tratamientos', bio: 'Te explica el plan, los costos y opciones de pago.', initials: 'LC' },
      { name: 'Esmeralda Pichardo', role: 'ARS y facturación', bio: 'Verifica tu cobertura antes de la cita. Sin sorpresas.', initials: 'EP' },
    ],
  },
];

export interface TestimonialPart {
  text: string;
  highlight?: boolean;
}

export interface Testimonial {
  name: string;
  meta: string;
  initials: string;
  stars: number;
  parts: TestimonialPart[];
}

export const TESTIMONIALS: Testimonial[] = [
  {
    name: 'María Rodríguez',
    meta: 'Paciente desde 2022 · Santiago',
    initials: 'MR',
    stars: 5,
    parts: [
      { text: '“Llegué con pánico al dentista y la ' },
      { text: 'Dra. Carolina me quitó el miedo', highlight: true },
      { text: ' desde la primera cita. Súper ' },
      { text: 'profesionales y amables', highlight: true },
      { text: '. Ahora vengo cada 6 meses sin nervios.”' },
    ],
  },
  {
    name: 'José Luis Rosario',
    meta: 'Implantes · 2024',
    initials: 'JR',
    stars: 5,
    parts: [
      { text: '“' },
      { text: 'Excelentes resultados', highlight: true },
      { text: '. El Dr. Almonte me explicó todo paso a paso. Sentí que de verdad le importaba mi caso, no solo cobrar la cita. Recomiendo Dentarium con los ojos cerrados.”' },
    ],
  },
  {
    name: 'Ana Caridad Tejeda',
    meta: 'Ortodoncia invisible · 2023',
    initials: 'AT',
    stars: 5,
    parts: [
      { text: '“El equipo completo es ' },
      { text: 'muy amable', highlight: true },
      { text: '. La Dra. Patricia me hizo el plan de pago para que pudiera empezar mi tratamiento. Resultado: la mejor decisión del año.”' },
    ],
  },
];

export interface Ars {
  name: string;
  tag: string;
  initials: string;
}

export const ARS_LIST: Ars[] = [
  { name: 'Humano', tag: 'Seguros', initials: 'HU' },
  { name: 'Universal', tag: 'Seguros', initials: 'UN' },
  { name: 'Mapfre Salud', tag: 'ARS', initials: 'MS' },
  { name: 'Senasa', tag: 'Subsidiado / Contributivo', initials: 'SN' },
  { name: 'Palic', tag: 'Salud', initials: 'PA' },
  { name: 'Renacer', tag: 'ARS', initials: 'RN' },
  { name: 'APS', tag: 'Asociación', initials: 'AP' },
  { name: 'Monumental', tag: 'ARS', initials: 'MN' },
];

export interface BookingService {
  id: string;
  icon: IconName;
  label: string;
  desc: string;
}

export const BOOKING_SERVICES: BookingService[] = [
  { id: 'general', icon: 'tooth', label: 'Consulta general', desc: 'Chequeo, limpieza y diagnóstico' },
  { id: 'estetica', icon: 'smile', label: 'Estética dental', desc: 'Blanqueamiento, carillas, diseño de sonrisa' },
  { id: 'orto', icon: 'sparkle', label: 'Ortodoncia', desc: 'Brackets o alineadores invisibles' },
  { id: 'implantes', icon: 'award', label: 'Implantes', desc: 'Evaluación 3D y planificación' },
  { id: 'ninos', icon: 'heart', label: 'Odontopediatría', desc: 'Para niños y niñas' },
  { id: 'urgencia', icon: 'shield', label: 'Urgencia / dolor', desc: 'Te atendemos hoy mismo' },
];

export const BOOKING_SLOTS: string[] = [
  '8:30', '9:00', '9:30', '10:00', '10:30', '11:00', '11:30',
  '2:00', '2:30', '3:00', '3:30', '4:00', '4:30', '5:00',
];

export const BOOKING_TAKEN_SLOTS = new Set<string>(['10:00', '3:00', '5:00']);

export const WHATSAPP_FORM_OPTIONS = {
  services: [
    'Consulta general',
    'Limpieza dental',
    'Estética / blanqueamiento',
    'Ortodoncia invisible',
    'Implantes dentales',
    'Tratamiento de conducto',
    'Odontopediatría',
    'Urgencia / dolor',
  ],
  when: [
    'Hoy si es posible',
    'Esta semana',
    'Próxima semana',
    'Sábado en la mañana',
    'Flexible',
  ],
};

export const NAV_LINKS = [
  { href: '#servicios', label: 'Servicios' },
  { href: '#equipo', label: 'Equipo' },
  { href: '#testimonios', label: 'Testimonios' },
  { href: '#ars', label: 'ARS' },
  { href: '#ubicacion', label: 'Ubicación' },
];
