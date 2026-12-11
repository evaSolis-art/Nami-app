import {
  Appointment,
  ChatMessage,
  DayProgress,
  ForumPost,
  MoodOption,
  RoutineItem,
  RoutinePeriod,
  RoutinePeriodData,
  TipInfo,
  TipKey,
} from '../types/nami';

export const NAMI_IMAGES = {
  familia:
    'https://lh3.googleusercontent.com/aida/ALJJyrALiLxQ1lG3ebXz-93ZxUsK-VpFfIrJyhvxMjCOZi69g3asqd3z4j9rmiOkIy4JGYbIV6K2DTpqQaz72hYnObOrkXC6LFgHVWHPypwtV0jaFDhEtwALnL-IYH7nioI91I1J_v6E1CV9M8AYw4b9PalIr2C5e_kXcSk8e1uVukpd9QHWKAZTFI7Pb9SEiEO1X8MvUa8eutyZjJUCE0BXfQRqBPFVEeEAbSWzvgmAdcRhDcRDb_JkdtCg',
  lucas:
    'https://lh3.googleusercontent.com/aida/ALJJyrDCs56p0flag7zw81r3jmmoLjdwKs6UW1TFlERpudCGmVIBW_haZg_By3z-5JQ6CjdIPz8MlHve3Ji6oEs92EZP8WdiBf2nUsU6N2hQT_LS6aSN8A_MH-DNynUGmJhb9GanSLKmuTgr8ZBwX7-BCnok8YmCgCBmO1JTpBnXFEPGrkYpJTwAjvLjUtbuPLM6-phOreIWqYutzGuZeyIV6WMlSQxp3jQNS2SgIkwL4L71JIu3g-8',
  mascotLogo: '/assets/aistudio/nami_logo_7063aab5.png',
  roberto:
    'https://lh3.googleusercontent.com/aida/ALJJyrDO-RahJUSdSCkleUd1evE85WgCBprEY8hXq5khfarX4ZjTgTmM79PZ-uLj_Ypj7L_Zct9476x-8w0Roj1VWm_jUBCXelqGghcab0DIwQzs4Up9ngw2cAEpGjvmYucADihZqCK28hcyIr8Pamm2r1dRPZ2N3CKeWIyNckV73S-YnTKf4LHVDQMCmyciQAN067nCIHKBKx3px4KP0YKPk7adikh3kaDSRCmgDZbKTbCea2UkgbagkCg',
  maria:
    'https://lh3.googleusercontent.com/aida/ALJJyrCcxFCihfsnROfyt5ZKrEcHif31ORsVJNSaJiCBV0K1Lkkjt0d0RwpKUGOwHyhA6WJbUWfMeBUYOB777pOz_z3KXbKLr6bO3q8j0EDENERiZfO5b3JrZcAgnMcJ-hebxyybqQszhL201LlmnUJ40kHSs16J49xKQvSM1fQd9kc1Cxag57VOy8AbCmBaBZazeqrSTDTmWjH8PawM4_xg9Kh_0VfYx8k65kISbrtFeKZ3XeFx3RJb',
  trexPuzzle:
    'https://lh3.googleusercontent.com/aida/ALJJyrBoOCajyGvhLfHfOiJUT12HtugU3n_pgUsj7JO6atrOBQPQYldsS68q2blB4eWTKfTD5c9pSJkC3snYbGxBZsxU223nW2tayLFgrCy0J8qwC6sh6maj8T48RrF61C1WOuTAIEtvYQ1lItcGpx5xiYmIH3KszTvN8TZQUQRFKaFeVGT-R6AG6jMYpa5zhEph5FxIAOvVati46vOuoW4jia6k1LR3YTU3B7-NIi4_rAFAEKiPLg',
} as const;

export const WEEK_DAYS = [
  { label: 'LUN', num: 10 },
  { label: 'MAR', num: 11 },
  { label: 'MIE', num: 12 },
  { label: 'JUE', num: 13 },
  { label: 'VIE', num: 14 },
  { label: 'SAB', num: 15 },
];

export const INITIAL_APPOINTMENTS: Appointment[] = [
  {
    id: 'turno-1',
    category: 'Organización',
    title: 'Fonoaudiología',
    schedule: '09:30 - Dr. Martínez',
    dayNumber: 12,
    status: 'confirmar',
  },
  {
    id: 'turno-2',
    category: 'Organización',
    title: 'Psicopedagogía',
    schedule: '14:00 - Lic. Clara Gómez',
    dayNumber: 12,
    status: 'confirmado',
  },
  {
    id: 'turno-3',
    category: 'Organización',
    title: 'Terapia Ocupacional',
    schedule: 'Ayer, 16:30 - Lic. Rossi',
    dayNumber: 11,
    status: 'completado',
  },
];

export const INITIAL_POSTS: ForumPost[] = [
  {
    id: 'post-maria',
    author: 'María R.',
    avatar: NAMI_IMAGES.maria,
    time: 'Hace 15 min',
    tag: 'Terapia',
    content: '¿Alguien tiene experiencia reciente con ',
    highlight: 'DIR/Floortime? Mi hijo empezó esta semana.',
    repliesCount: 12,
    likes: 24,
    liked: false,
    replies: [
      {
        id: 'rep-1',
        author: 'Laura Cardoso',
        time: 'Hace 8 min',
        text: 'Nosotros empezamos hace 3 meses y Lucas disfruta muchísimo seguir su propio interés en el juego.',
      },
    ],
  },
  {
    id: 'post-roberto',
    author: 'Roberto G.',
    avatar: NAMI_IMAGES.roberto,
    time: 'Hace 2h',
    tag: 'CuidadoDiario',
    content:
      '¿Alguien tiene recomendaciones de especialistas en integración sensorial en zona norte?',
    repliesCount: 12,
    likes: 8,
    liked: false,
    replies: [
      {
        id: 'rep-2',
        author: 'Sofía Benítez',
        time: 'Hace 1h',
        text: 'Te envié el contacto de nuestro centro de referencia por mensaje directo.',
      },
    ],
  },
];

export const INITIAL_CHAT_MESSAGES: ChatMessage[] = [
  {
    id: 'chat-1',
    sender: 'Laura (mamá de Leo)',
    text: '¡Les comparto las tarjetas nuevas para la rutina de la noche!',
    isOwn: false,
  },
  {
    id: 'chat-2',
    sender: 'Familia Cardoso',
    text: '¡Gracias Laura! Las vamos a probar hoy con Lucas.',
    isOwn: true,
  },
];

export const COMMUNITY_TIPS: Record<TipKey, TipInfo> = {
  comida: {
    key: 'comida',
    label: 'Comida',
    badge: 'Comida',
    author: 'Por Clara T.',
    text: 'Usar platos con divisiones evita que los sabores y texturas se mezclen; da tranquilidad al probar alimentos nuevos.',
  },
  habitos: {
    key: 'habitos',
    label: 'Hábitos',
    badge: 'Hábitos',
    author: 'Por Martín C.',
    text: 'Un temporizador visual de arena ayuda a cerrar el tiempo de pantalla sin sorpresas.',
  },
  gustos: {
    key: 'gustos',
    label: 'Gustos',
    badge: 'Gustos',
    author: 'Por Valeria P.',
    text: 'Dejar que elija entre dos remeras suaves le da autonomía sin abrumarlo.',
  },
  sensorial: {
    key: 'sensorial',
    label: 'Sensorial',
    badge: 'Sensorial',
    author: 'Por Diego L.',
    text: 'Llevar auriculares reductores de ruido en salidas al súper hace una diferencia enorme.',
  },
};

export const WEEKLY_PROGRESS: DayProgress[] = [
  {
    id: 'lun',
    short: 'Lun',
    count: 3,
    minutes: 32,
    heightPct: 45,
    info: 'Lunes: 3 actividades (32 min)',
  },
  {
    id: 'mar',
    short: 'Mar',
    count: 5,
    minutes: 54,
    heightPct: 75,
    info: 'Martes: 5 actividades (54 min)',
  },
  {
    id: 'mie',
    short: 'Mié',
    count: 4,
    minutes: 40,
    heightPct: 60,
    info: 'Miércoles: 4 actividades (40 min)',
  },
  {
    id: 'jue',
    short: 'Jue',
    count: 2,
    minutes: 22,
    heightPct: 30,
    info: 'Jueves: 2 actividades (22 min)',
  },
  {
    id: 'vie',
    short: 'Vie',
    count: 4,
    minutes: 41,
    heightPct: 60,
    info: 'Viernes: 4 actividades (41 min)',
  },
  {
    id: 'sab',
    short: 'Sáb',
    count: 3,
    minutes: 34,
    heightPct: 45,
    info: 'Sábado: 3 actividades (34 min)',
  },
  {
    id: 'hoy',
    short: 'Hoy',
    count: 4,
    minutes: 45,
    heightPct: 60,
    info: 'Hoy: 4 actividades (45 min)',
    isToday: true,
  },
];

export const INITIAL_ROUTINES: RoutineItem[] = [
  {
    id: 'rut-1',
    title: 'Lavarse los dientes',
    subtitle: 'Mañana • 2 minutos',
    icon: 'clean_hands',
    accentBg: 'bg-light-primary-container',
    accentText: 'text-light-primary',
    done: true,
    liked: 'yes',
  },
  {
    id: 'rut-2',
    title: 'Desayunar tranquilo',
    subtitle: 'Mañana • Sin apuros',
    icon: 'bakery_dining',
    accentBg: 'bg-light-primary-container',
    accentText: 'text-light-primary',
    done: true,
    liked: 'yes',
  },
  {
    id: 'rut-3',
    title: 'Armar la mochila',
    subtitle: 'Mañana • Paso a paso',
    icon: 'backpack',
    accentBg: 'bg-light-secondary-container',
    accentText: 'text-light-secondary',
    done: false,
    liked: 'no',
  },
];

export const MOOD_OPTIONS: MoodOption[] = [
  {
    id: 'feliz',
    label: 'Feliz',
    icon: 'sentiment_very_satisfied',
    iconColor: 'text-warning',
    message: '¡Qué alegría que estés feliz hoy, Lucas! Sigue así.',
  },
  {
    id: 'tranquilo',
    label: 'Tranquilo',
    icon: 'sentiment_satisfied',
    iconColor: 'text-success',
    message: 'Qué lindo estar tranquilo hoy, Lucas. Disfruta tu espacio.',
  },
  {
    id: 'cansado',
    label: 'Cansado',
    icon: 'bedtime',
    iconColor: 'text-light-secondary',
    message: 'Está bien sentirse cansado, Lucas. Podemos hacer algo suave.',
  },
  {
    id: 'molesto',
    label: 'Molesto',
    icon: 'sentiment_dissatisfied',
    iconColor: 'text-light-error',
    message: 'Gracias por contarnos, Lucas. Vamos a respirar lento juntos.',
  },
];

export const ROUTINE_PERIODS: Record<RoutinePeriod, RoutinePeriodData> = {
  manana: {
    label: 'Rutina de Mañana',
    steps: [
      {
        short: 'Cara',
        title: 'Lavarse la cara',
        desc: 'Usa agua tibia y seca tu cara con la toalla suave.',
        icon: 'water_drop',
      },
      {
        short: 'Dientes',
        title: 'Cepillar los dientes',
        desc: 'Cepilla arriba y abajo contando despacito.',
        icon: 'clean_hands',
      },
      {
        short: 'Ropa',
        title: 'Elegir la ropa',
        desc: 'Ponte tu remera cómoda y zapatillas.',
        icon: 'checkroom',
      },
      {
        short: 'Desayuno',
        title: 'Desayunar tranquilo',
        desc: 'Disfruta tu desayuno sin apuros.',
        icon: 'bakery_dining',
      },
    ],
  },
  tarde: {
    label: 'Rutina de Tarde',
    steps: [
      {
        short: 'Mochila',
        title: 'Guardar la mochila',
        desc: 'Deja la mochila en su lugar.',
        icon: 'backpack',
      },
      {
        short: 'Merienda',
        title: 'Tomar la merienda',
        desc: 'Siéntate tranquilo a merendar.',
        icon: 'local_cafe',
      },
      {
        short: 'Juego',
        title: 'Juego libre',
        desc: 'Elige tu rompecabezas o pizarra.',
        icon: 'toys',
      },
      {
        short: 'Orden',
        title: 'Ordenar juguetes',
        desc: 'Guarda cada juguete en su caja.',
        icon: 'inventory_2',
      },
    ],
  },
  noche: {
    label: 'Rutina de Noche',
    steps: [
      {
        short: 'Baño',
        title: 'Baño tibio',
        desc: 'Agua calentita y luz suave.',
        icon: 'bathtub',
      },
      {
        short: 'Pijama',
        title: 'Poner el pijama',
        desc: 'Ponte tu pijama suave preferido.',
        icon: 'checkroom',
      },
      {
        short: 'Cuento',
        title: 'Leer un cuento',
        desc: 'Comparte una historia en familia.',
        icon: 'menu_book',
      },
      {
        short: 'Dormir',
        title: 'A descansar',
        desc: 'Cerramos los ojos despacito.',
        icon: 'bedtime',
      },
    ],
  },
};
