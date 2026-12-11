export type ViewId =
  | 'bienvenido'
  | 'inicio'
  | 'organizacion'
  | 'comunidad'
  | 'progreso'
  | 'perfil-familia'
  | 'perfil-lucas'
  | 'actividades'
  | 'pizarra'
  | 'rompecabezas'
  | 'paso-a-paso';

export type AppointmentStatus = 'confirmar' | 'confirmado' | 'completado';

export interface Appointment {
  id: string;
  category: string;
  title: string;
  schedule: string;
  dayNumber: number;
  status: AppointmentStatus;
}

export interface ForumReply {
  id: string;
  author: string;
  time: string;
  text: string;
}

export interface ForumPost {
  id: string;
  author: string;
  avatar?: string;
  time: string;
  tag: string;
  content: string;
  highlight?: string;
  repliesCount: number;
  likes: number;
  liked: boolean;
  replies: ForumReply[];
}

export interface ChatMessage {
  id: string;
  sender: string;
  text: string;
  isOwn: boolean;
}

export interface RoutineItem {
  id: string;
  title: string;
  subtitle: string;
  icon: string;
  accentBg: string;
  accentText: string;
  done: boolean;
  liked: 'yes' | 'no' | null;
}

export interface MoodOption {
  id: string;
  label: string;
  icon: string;
  iconColor: string;
  message: string;
}

export type TipKey = 'comida' | 'habitos' | 'gustos' | 'sensorial';

export interface TipInfo {
  key: TipKey;
  label: string;
  badge: string;
  author: string;
  text: string;
}

export type RoutinePeriod = 'manana' | 'tarde' | 'noche';

export interface RoutineStep {
  short: string;
  title: string;
  desc: string;
  icon: string;
}

export interface RoutinePeriodData {
  label: string;
  steps: RoutineStep[];
}

export type ActivityCategory = 'all' | 'calma' | 'juegos' | 'rutinas';

export type MiniActivityKind = 'sonidos' | 'respirar' | 'memotest';

export interface DayProgress {
  id: string;
  short: string;
  count: number;
  minutes: number;
  heightPct: number;
  info: string;
  isToday?: boolean;
}

export interface NamiPreferences {
  calmVisualMode: boolean;
  softSounds: boolean;
}
