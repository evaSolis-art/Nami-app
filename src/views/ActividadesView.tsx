import { useState } from 'react';
import {
  ActivityCategory,
  MiniActivityKind,
  ViewId,
} from '../types/nami';

interface ActividadesViewProps {
  activitiesToday: number;
  onNavigate: (view: ViewId) => void;
  onOpenMini: (kind: MiniActivityKind) => void;
}

interface ActivityCardConfig {
  id: string;
  cat: Exclude<ActivityCategory, 'all'>;
  badgeLabel: string;
  title: string;
  subtitle: string;
  icon: string;
  cardBorder: string;
  iconBg: string;
  iconText: string;
  badgeBg: string;
  badgeText: string;
  goTo?: ViewId;
  mini?: MiniActivityKind;
}

const ACTIVITIES: ActivityCardConfig[] = [
  {
    id: 'sonidos',
    cat: 'calma',
    badgeLabel: 'Calma',
    title: 'Sonidos relajantes',
    subtitle: 'Lluvia, olas y calma',
    icon: 'cloud',
    cardBorder: 'border-light-primary-container',
    iconBg: 'bg-light-primary-container',
    iconText: 'text-light-primary',
    badgeBg: 'bg-light-primary-container',
    badgeText: 'text-light-on-primary-container',
    mini: 'sonidos',
  },
  {
    id: 'paso-a-paso',
    cat: 'rutinas',
    badgeLabel: 'Rutinas',
    title: 'Paso a paso',
    subtitle: 'Guía visual diaria',
    icon: 'format_list_numbered',
    cardBorder: 'border-warning-soft',
    iconBg: 'bg-warning-soft',
    iconText: 'text-warning',
    badgeBg: 'bg-warning-soft',
    badgeText: 'text-warning',
    goTo: 'paso-a-paso',
  },
  {
    id: 'pizarra',
    cat: 'juegos',
    badgeLabel: 'Creativo',
    title: 'Pizarra creativa',
    subtitle: 'Dibuja lo que sientes',
    icon: 'palette',
    cardBorder: 'border-light-primary-container',
    iconBg: 'bg-light-primary-container',
    iconText: 'text-light-primary',
    badgeBg: 'bg-light-primary-container',
    badgeText: 'text-light-on-primary-container',
    goTo: 'pizarra',
  },
  {
    id: 'rompecabezas',
    cat: 'juegos',
    badgeLabel: 'Juegos',
    title: 'Rompecabezas',
    subtitle: 'Arma figuras sin apuro',
    icon: 'extension',
    cardBorder: 'border-light-primary-container',
    iconBg: 'bg-light-primary-container',
    iconText: 'text-light-primary',
    badgeBg: 'bg-light-primary-container',
    badgeText: 'text-light-on-primary-container',
    goTo: 'rompecabezas',
  },
  {
    id: 'memotest',
    cat: 'juegos',
    badgeLabel: 'Juegos',
    title: 'Memotest visual',
    subtitle: 'Parejas de animales',
    icon: 'grid_view',
    cardBorder: 'border-light-secondary-container',
    iconBg: 'bg-light-secondary-container',
    iconText: 'text-light-secondary',
    badgeBg: 'bg-light-secondary-container',
    badgeText: 'text-light-secondary',
    mini: 'memotest',
  },
  {
    id: 'respirar',
    cat: 'calma',
    badgeLabel: 'Calma',
    title: 'Respirar lento',
    subtitle: 'Juego con burbujas',
    icon: 'air',
    cardBorder: 'border-success-soft',
    iconBg: 'bg-success-soft',
    iconText: 'text-success',
    badgeBg: 'bg-success-soft',
    badgeText: 'text-success',
    mini: 'respirar',
  },
];

export function ActividadesView({
  activitiesToday,
  onNavigate,
  onOpenMini,
}: ActividadesViewProps) {
  const [filter, setFilter] = useState<ActivityCategory>('all');

  const visibleActivities =
    filter === 'all' ? ACTIVITIES : ACTIVITIES.filter((a) => a.cat === filter);

  return (
    <section className="flex-1 px-4 py-4 pb-6 flex flex-col gap-4">
      <div className="bg-light-primary-container rounded-xl p-4 flex items-center justify-between gap-3">
        <div className="flex flex-col gap-2">
          <h2 className="font-headline text-headline-md text-light-on-primary-container text-balance">
            ¿Qué quieres hacer hoy, Lucas?
          </h2>
          <p className="font-body text-body-sm text-light-on-primary-container text-balance">
            Elige una actividad para jugar o relajarte a tu ritmo.
          </p>
          <span className="self-start inline-flex items-center gap-1 px-3 py-1 rounded-full bg-light-surface-container-lowest text-light-primary font-label text-label-sm tabular-nums">
            {activitiesToday} actividades hoy
          </span>
        </div>
        <span className="w-12 h-12 rounded-lg bg-light-surface-container-lowest text-light-primary flex items-center justify-center shrink-0">
          <span
            className="material-symbols-outlined text-headline-md"
            aria-hidden="true"
          >
            celebration
          </span>
        </span>
      </div>

      {/* Category Filter Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1">
        {(
          [
            { id: 'all', label: 'Todas' },
            { id: 'calma', label: 'Calma' },
            { id: 'juegos', label: 'Juegos' },
            { id: 'rutinas', label: 'Rutinas' },
          ] as const
        ).map((tab) => {
          const active = filter === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setFilter(tab.id)}
              className={`shrink-0 px-4 py-2 min-h-[40px] rounded-full font-label text-label-md transition-colors whitespace-nowrap ${
                active
                  ? 'bg-light-primary text-light-on-primary'
                  : 'bg-light-surface-container-low text-light-on-surface-variant border border-light-outline-variant hover:bg-light-surface-container'
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Activity Cards Grid */}
      <div className="grid grid-cols-2 gap-3 items-stretch">
        {visibleActivities.map((act) => (
          <button
            key={act.id}
            type="button"
            onClick={() => {
              if (act.goTo) onNavigate(act.goTo);
              else if (act.mini) onOpenMini(act.mini);
            }}
            className={`text-left bg-light-surface-container-lowest border ${act.cardBorder} rounded-lg p-3.5 shadow-sm flex flex-col justify-between gap-4 hover:shadow-md transition-shadow`}
          >
            <div className="flex items-start justify-between gap-2">
              <span
                className={`w-10 h-10 rounded-md ${act.iconBg} ${act.iconText} flex items-center justify-center shrink-0`}
              >
                <span className="material-symbols-outlined" aria-hidden="true">
                  {act.icon}
                </span>
              </span>
              <span
                className={`px-2 py-0.5 rounded-full ${act.badgeBg} ${act.badgeText} font-label text-label-sm`}
              >
                {act.badgeLabel}
              </span>
            </div>
            <div>
              <h3 className="font-title text-title-sm text-light-on-surface">
                {act.title}
              </h3>
              <p className="font-body text-body-sm text-light-on-surface-variant">
                {act.subtitle}
              </p>
            </div>
          </button>
        ))}
      </div>
    </section>
  );
}
