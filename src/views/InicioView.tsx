import { NAMI_IMAGES } from '../data/initialData';
import { SafeImage } from '../components/SafeImage';
import { ForumPost, ViewId } from '../types/nami';

interface InicioViewProps {
  onNavigate: (view: ViewId) => void;
  todayCompleted: number;
  todayTotal: number;
  onToggleTodayActivity: () => void;
  featuredPost: ForumPost;
  onToggleLikePost: (postId: string) => void;
}

export function InicioView({
  onNavigate,
  todayCompleted,
  todayTotal,
  onToggleTodayActivity,
  featuredPost,
  onToggleLikePost,
}: InicioViewProps) {
  const pct = Math.round((todayCompleted / Math.max(1, todayTotal)) * 100);

  return (
    <section className="flex-1 px-4 py-4 pb-6 flex flex-col gap-6">
      <div className="grid grid-cols-1 gap-6 items-start">
        {/* Próximo Turno */}
        <div className="flex flex-col gap-3">
          <h2 className="font-title text-title-md text-light-on-surface">
            Próximo Turno
          </h2>
          <button
            type="button"
            onClick={() => onNavigate('organizacion')}
            className="w-full text-left bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-4 shadow-sm hover:bg-light-surface-container-low transition-colors flex items-center justify-between gap-3"
          >
            <div className="flex items-center gap-3">
              <div className="w-14 h-16 rounded-md bg-light-primary-container text-light-on-primary-container flex flex-col items-center justify-center shrink-0">
                <span className="font-label text-label-sm uppercase">OCT</span>
                <span className="font-headline text-headline-md tabular-nums">
                  12
                </span>
              </div>
              <div className="flex flex-col gap-1">
                <span className="self-start px-2 py-0.5 rounded-full bg-light-primary-container text-light-on-primary-container font-label text-label-sm">
                  Fonoaudiología
                </span>
                <p className="font-title text-title-sm text-light-on-surface">
                  Dra. Clara Méndez
                </p>
                <div className="flex items-center gap-1 text-light-on-surface-variant">
                  <span
                    className="material-symbols-outlined text-label-lg"
                    aria-hidden="true"
                  >
                    schedule
                  </span>
                  <span className="font-body text-body-sm tabular-nums">
                    15:30 hs
                  </span>
                </div>
              </div>
            </div>
            <span
              className="material-symbols-outlined text-light-primary"
              aria-hidden="true"
            >
              chevron_right
            </span>
          </button>
        </div>

        {/* Actividades de Hoy */}
        <div className="flex flex-col gap-3">
          <div className="flex items-center justify-between">
            <h2 className="font-title text-title-md text-light-on-surface">
              Actividades de Hoy
            </h2>
            <span className="font-label text-label-md text-light-primary tabular-nums">
              {todayCompleted} de {todayTotal} completas
            </span>
          </div>
          <article className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-4 shadow-sm flex flex-col gap-3">
            <div className="flex items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => onNavigate('progreso')}
                className="flex items-center gap-3 text-left flex-1"
              >
                <div className="w-12 h-12 rounded-md bg-light-secondary-container text-light-secondary flex items-center justify-center shrink-0">
                  <span
                    className="material-symbols-outlined text-headline-md"
                    style={{ fontVariationSettings: "'FILL' 1" }}
                    aria-hidden="true"
                  >
                    extension
                  </span>
                </div>
                <div>
                  <h3 className="font-title text-title-sm text-light-on-surface">
                    Juegos Cognitivos
                  </h3>
                  <p className="font-body text-body-sm text-light-on-surface-variant">
                    Memoria y atención visual
                  </p>
                </div>
              </button>
              <button
                type="button"
                onClick={onToggleTodayActivity}
                aria-label="Marcar actividad como completa"
                className={`min-w-[44px] min-h-[44px] rounded-full flex items-center justify-center transition-colors ${
                  todayCompleted >= todayTotal
                    ? 'bg-light-primary-container text-light-primary'
                    : 'text-light-primary hover:bg-light-primary-container/60'
                }`}
              >
                <span
                  className="material-symbols-outlined text-headline-md"
                  style={
                    todayCompleted >= todayTotal
                      ? { fontVariationSettings: "'FILL' 1" }
                      : undefined
                  }
                  aria-hidden="true"
                >
                  check_circle
                </span>
              </button>
            </div>

            <div className="flex flex-col gap-1">
              <div className="w-full h-2 rounded-full bg-light-surface-container overflow-hidden">
                <div
                  className="h-full bg-light-primary rounded-full transition-all duration-200"
                  style={{ width: `${pct}%` }}
                />
              </div>
              <div className="flex items-center justify-between">
                <span className="font-body text-body-sm text-light-on-surface-variant">
                  Progreso diario
                </span>
                <span className="font-label text-label-md text-light-primary tabular-nums">
                  {pct}%
                </span>
              </div>
            </div>
          </article>
        </div>
      </div>

      {/* Comunidad */}
      <div className="flex flex-col gap-3">
        <div className="flex items-center justify-between">
          <h2 className="font-title text-title-md text-light-on-surface">
            Comunidad
          </h2>
          <button
            type="button"
            onClick={() => onNavigate('comunidad')}
            className="font-label text-label-md text-light-primary hover:underline min-h-[36px] px-1"
          >
            Ver todo
          </button>
        </div>

        <article className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-4 shadow-sm flex flex-col gap-3">
          <div className="flex items-center gap-2">
            <SafeImage
              src={featuredPost.avatar || NAMI_IMAGES.roberto}
              alt={featuredPost.author}
              className="w-8 h-8 rounded-full object-cover"
              fallbackText="RG"
            />
            <span className="font-title text-title-sm text-light-on-surface">
              {featuredPost.author}
            </span>
            <span className="font-body text-body-sm text-light-on-surface-variant">
              • {featuredPost.time}
            </span>
          </div>

          <button
            type="button"
            onClick={() => onNavigate('comunidad')}
            className="text-left"
          >
            <p className="font-body text-body-md text-light-on-surface text-pretty">
              {featuredPost.content}
            </p>
          </button>

          <div className="flex items-center gap-4 text-light-on-surface-variant">
            <button
              type="button"
              onClick={() => onNavigate('comunidad')}
              className="flex items-center gap-1 hover:text-light-primary min-h-[36px]"
            >
              <span
                className="material-symbols-outlined text-title-md"
                aria-hidden="true"
              >
                chat_bubble
              </span>
              <span className="font-body text-body-sm tabular-nums">
                {featuredPost.repliesCount} respuestas
              </span>
            </button>
            <button
              type="button"
              onClick={() => onToggleLikePost(featuredPost.id)}
              className={`flex items-center gap-1 min-h-[36px] transition-colors ${
                featuredPost.liked
                  ? 'text-light-error'
                  : 'hover:text-light-primary'
              }`}
            >
              <span
                className="material-symbols-outlined text-title-md"
                style={
                  featuredPost.liked
                    ? { fontVariationSettings: "'FILL' 1" }
                    : undefined
                }
                aria-hidden="true"
              >
                favorite
              </span>
              <span className="font-body text-body-sm tabular-nums">
                {featuredPost.likes}
              </span>
            </button>
          </div>

          <div className="pt-2 border-t border-light-outline-variant flex items-center justify-between">
            <span className="font-body text-body-sm text-light-on-surface-variant">
              Tendencia en #CuidadoDiario
            </span>
            <span
              className="material-symbols-outlined text-light-primary text-title-md"
              aria-hidden="true"
            >
              trending_up
            </span>
          </div>
        </article>
      </div>
    </section>
  );
}
