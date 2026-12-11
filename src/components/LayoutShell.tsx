import { ReactNode, useEffect, useRef, useState } from 'react';
import { NAMI_IMAGES } from '../data/initialData';
import { ViewId } from '../types/nami';
import { SafeImage } from './SafeImage';

interface LayoutShellProps {
  currentView: ViewId;
  onNavigate: (view: ViewId) => void;
  onOpenNotifications: () => void;
  unreadNotifications: number;
  calmVisualMode: boolean;
  floatingAction?: ReactNode;
  overlays?: ReactNode;
  children: ReactNode;
}

const FAMILY_VIEWS = new Set<ViewId>([
  'inicio',
  'organizacion',
  'comunidad',
  'progreso',
  'perfil-familia',
]);

const CHILD_VIEWS = new Set<ViewId>([
  'perfil-lucas',
  'actividades',
  'pizarra',
  'rompecabezas',
  'paso-a-paso',
]);

const CHILD_META: Record<
  'perfil-lucas' | 'actividades' | 'pizarra' | 'rompecabezas' | 'paso-a-paso',
  { title: string; sub: string; badge: boolean; back: ViewId }
> = {
  'perfil-lucas': {
    title: 'Perfil de Lucas',
    sub: '',
    badge: false,
    back: 'perfil-familia',
  },
  actividades: {
    title: 'Actividades',
    sub: 'Espacio tranquilo de Lucas',
    badge: false,
    back: 'perfil-lucas',
  },
  pizarra: {
    title: 'Pizarra Creativa',
    sub: '',
    badge: true,
    back: 'actividades',
  },
  rompecabezas: {
    title: 'Rompecabezas',
    sub: '',
    badge: false,
    back: 'actividades',
  },
  'paso-a-paso': {
    title: 'Paso a Paso',
    sub: 'Guía visual de rutinas',
    badge: false,
    back: 'actividades',
  },
};

const FAMILY_NAV_ITEMS: { view: ViewId; label: string; icon: string }[] = [
  { view: 'inicio', label: 'Inicio', icon: 'home' },
  { view: 'organizacion', label: 'Organiz.', icon: 'sort_by_alpha' },
  { view: 'comunidad', label: 'Comunidad', icon: 'group' },
  { view: 'progreso', label: 'Activ.', icon: 'star' },
  { view: 'perfil-familia', label: 'Perfil', icon: 'person' },
];

const CHILD_NAV_ITEMS: { view: ViewId; label: string; icon: string }[] = [
  { view: 'inicio', label: 'Inicio', icon: 'home' },
  { view: 'organizacion', label: 'Organiz.', icon: 'sort_by_alpha' },
  { view: 'perfil-familia', label: 'Familia', icon: 'family_restroom' },
  { view: 'actividades', label: 'Activ.', icon: 'star' },
  { view: 'perfil-lucas', label: 'Perfil', icon: 'person' },
];

export function LayoutShell({
  currentView,
  onNavigate,
  onOpenNotifications,
  unreadNotifications,
  calmVisualMode,
  floatingAction,
  overlays,
  children,
}: LayoutShellProps) {
  const scrollRef = useRef<HTMLElement | null>(null);
  const [frameScale, setFrameScale] = useState<number | null>(null);

  const isFamily = FAMILY_VIEWS.has(currentView);
  const isChild = CHILD_VIEWS.has(currentView);

  useEffect(() => {
    const updateScale = () => {
      if (window.innerWidth < 768) {
        setFrameScale(null);
        return;
      }
      const availableH = window.innerHeight - 32;
      const availableW = window.innerWidth - 32;
      const nextScale = Math.min(1, availableH / 812, availableW / 375);
      setFrameScale(nextScale);
    };

    updateScale();
    window.addEventListener('resize', updateScale);
    return () => window.removeEventListener('resize', updateScale);
  }, []);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTo({
        top: 0,
        behavior: calmVisualMode ? 'auto' : 'smooth',
      });
    }
  }, [currentView, calmVisualMode]);

  const childInfo = isChild
    ? CHILD_META[
        currentView as
          | 'perfil-lucas'
          | 'actividades'
          | 'pizarra'
          | 'rompecabezas'
          | 'paso-a-paso'
      ]
    : null;

  const navItems = isChild ? CHILD_NAV_ITEMS : FAMILY_NAV_ITEMS;

  const isItemActive = (itemView: ViewId) => {
    if (itemView === currentView) return true;
    if (
      itemView === 'actividades' &&
      (currentView === 'pizarra' ||
        currentView === 'rompecabezas' ||
        currentView === 'paso-a-paso')
    ) {
      return true;
    }
    return false;
  };

  return (
    <div className="min-h-dvh w-full bg-light-surface md:bg-[#F1F5F9] md:h-screen md:overflow-hidden md:flex md:items-center md:justify-center md:p-4">
      {/* Tall 375x812 smartphone frame on desktop/tablet with proportional scale; 100% fullscreen on mobile */}
      <div
        style={
          frameScale !== null
            ? {
                transform: `scale(${frameScale})`,
                transformOrigin: 'center center',
              }
            : undefined
        }
        className="h-dvh w-full flex flex-col bg-light-surface relative overflow-hidden md:w-[375px] md:h-[812px] md:shrink-0 md:rounded-[44px] md:border-[8px] md:border-slate-900 md:shadow-[0_24px_60px_-15px_rgba(15,23,42,0.28)]"
      >
        {/* Family Header */}
        {isFamily && (
          <header className="shrink-0 z-20 bg-light-surface border-b border-light-outline-variant px-4 py-3 flex items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => onNavigate('perfil-familia')}
              className="flex items-center gap-3 text-left min-h-[44px]"
            >
              <SafeImage
                src={NAMI_IMAGES.familia}
                alt="Familia Cardoso"
                className="w-10 h-10 rounded-full object-cover border-2 border-light-primary-container shrink-0"
                fallbackText="FC"
              />
              <span className="font-title text-title-md text-nami-teal whitespace-nowrap">
                Hola, Familia Cardoso
              </span>
            </button>
            <div className="flex items-center gap-1 shrink-0">
              <button
                type="button"
                onClick={onOpenNotifications}
                aria-label="Notificaciones"
                className="relative min-w-[44px] min-h-[44px] rounded-full flex items-center justify-center hover:bg-light-surface-container-low text-light-on-surface transition-colors"
              >
                <span
                  className="material-symbols-outlined text-title-lg"
                  aria-hidden="true"
                >
                  notifications
                </span>
                {unreadNotifications > 0 && (
                  <span className="w-2 h-2 rounded-full bg-nami-orange-bright absolute top-2.5 right-2.5" />
                )}
              </button>
            </div>
          </header>
        )}

        {/* Child Header */}
        {isChild && childInfo && (
          <header className="shrink-0 z-20 bg-light-surface border-b border-light-outline-variant px-4 py-3 flex items-center justify-between gap-3">
            <div className="flex items-center gap-2 min-w-0">
              <button
                type="button"
                onClick={() => onNavigate(childInfo.back)}
                aria-label="Volver"
                className="min-w-[44px] min-h-[44px] rounded-full flex items-center justify-center hover:bg-light-surface-container-low text-light-primary shrink-0"
              >
                <span className="material-symbols-outlined" aria-hidden="true">
                  arrow_back
                </span>
              </button>
              <div className="min-w-0">
                <h1 className="font-title text-title-lg text-nami-teal truncate">
                  {childInfo.title}
                </h1>
                {childInfo.sub && (
                  <p className="font-body text-body-sm text-light-on-surface-variant truncate">
                    {childInfo.sub}
                  </p>
                )}
              </div>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              {childInfo.badge && (
                <span className="px-2.5 py-1 rounded-full bg-light-primary-container text-light-on-primary-container font-label text-label-sm whitespace-nowrap">
                  Pincel suave
                </span>
              )}
              <button
                type="button"
                onClick={() => onNavigate('perfil-lucas')}
                aria-label="Ir al perfil de Lucas"
                className="rounded-full min-w-[44px] min-h-[44px] flex items-center justify-center"
              >
                <SafeImage
                  src={NAMI_IMAGES.lucas}
                  alt="Lucas"
                  className="w-9 h-9 rounded-full object-cover border-2 border-light-primary"
                  fallbackText="L"
                />
              </button>
            </div>
          </header>
        )}

        {/* Internal Scrollable Screen Content */}
        <main
          ref={scrollRef}
          className="flex-1 overflow-y-auto overflow-x-hidden no-scrollbar flex flex-col"
        >
          {children}
        </main>

        {/* Optional Floating Action inside the phone frame */}
        {floatingAction}

        {/* Fixed Bottom Navigation inside the phone frame */}
        {(isFamily || isChild) && (
          <nav
            aria-label={isChild ? 'Navegación infantil' : 'Navegación familiar'}
            className="shrink-0 z-30 bg-light-surface-container-lowest border-t border-light-outline-variant px-2 py-1.5 grid grid-cols-5 items-center"
          >
            {navItems.map((item) => {
              const active = isItemActive(item.view);
              return (
                <button
                  key={item.view}
                  type="button"
                  onClick={() => onNavigate(item.view)}
                  className={`flex flex-col items-center justify-center gap-0.5 min-h-[44px] rounded-lg transition-colors ${
                    active
                      ? 'text-light-primary'
                      : 'text-light-on-surface-variant hover:text-light-on-surface'
                  }`}
                >
                  <span
                    className="material-symbols-outlined text-title-lg"
                    style={
                      active ? { fontVariationSettings: "'FILL' 1" } : undefined
                    }
                    aria-hidden="true"
                  >
                    {item.icon}
                  </span>
                  <span className="font-label text-label-sm whitespace-nowrap">
                    {item.label}
                  </span>
                </button>
              );
            })}
          </nav>
        )}

        {/* Modals / Bottom Sheets constrained inside the phone screen */}
        {overlays}
      </div>
    </div>
  );
}
