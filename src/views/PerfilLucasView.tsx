import { MOOD_OPTIONS, NAMI_IMAGES } from '../data/initialData';
import { SafeImage } from '../components/SafeImage';
import { RoutineItem, ViewId } from '../types/nami';

interface PerfilLucasViewProps {
  routines: RoutineItem[];
  onToggleRoutineDone: (id: string) => void;
  onVoteRoutine: (id: string, vote: 'yes' | 'no') => void;
  selectedMoodId: string;
  onSelectMood: (moodId: string) => void;
  onNavigate: (view: ViewId) => void;
}

export function PerfilLucasView({
  routines,
  onToggleRoutineDone,
  onVoteRoutine,
  selectedMoodId,
  onSelectMood,
  onNavigate,
}: PerfilLucasViewProps) {
  const doneCount = routines.filter((r) => r.done).length;
  const activeMood =
    MOOD_OPTIONS.find((m) => m.id === selectedMoodId) || MOOD_OPTIONS[0];

  return (
    <section className="flex-1 px-4 py-4 pb-6 flex flex-col gap-6">
      {/* Lucas Profile Header Card */}
      <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-xl p-6 shadow-sm flex flex-col items-center text-center gap-2">
        <SafeImage
          src={NAMI_IMAGES.lucas}
          alt="Lucas"
          className="w-20 h-20 rounded-full object-cover border-4 border-light-primary-container"
          fallbackText="L"
        />
        <h2 className="font-headline text-headline-lg text-light-on-surface">
          Lucas
        </h2>
        <div className="flex items-center gap-2">
          <span className="px-3 py-1 rounded-full bg-light-primary-container text-light-on-primary-container font-label text-label-md">
            8 años
          </span>
          <span className="px-3 py-1 rounded-full bg-light-surface-container text-light-on-surface-variant font-label text-label-md">
            TEA (2021)
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 items-start">
        {/* Rutinas Diarias */}
        <div className="flex flex-col gap-3">
          <div className="flex items-center justify-between">
            <h3 className="font-title text-title-md text-light-on-surface">
              Rutinas Diarias
            </h3>
            <span className="px-3 py-1 rounded-full bg-light-primary-container text-light-on-primary-container font-label text-label-sm tabular-nums">
              {doneCount} de {routines.length} listas
            </span>
          </div>

          <div className="flex flex-col gap-3">
            {routines.map((routine) => (
              <article
                key={routine.id}
                className={`bg-light-surface-container-lowest border rounded-lg p-3.5 shadow-sm flex flex-col gap-3 transition-colors ${
                  routine.done
                    ? 'border-light-primary-container'
                    : 'border-light-outline-variant'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-3">
                    <span
                      className={`w-10 h-10 rounded-md flex items-center justify-center shrink-0 ${routine.accentBg} ${routine.accentText}`}
                    >
                      <span
                        className="material-symbols-outlined"
                        aria-hidden="true"
                      >
                        {routine.icon}
                      </span>
                    </span>
                    <div>
                      <h4 className="font-title text-title-sm">
                        {routine.title}
                      </h4>
                      <p className="font-body text-body-sm text-light-on-surface-variant">
                        {routine.subtitle}
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => onToggleRoutineDone(routine.id)}
                    aria-label={`Completar ${routine.title}`}
                    className={`min-w-[44px] min-h-[44px] rounded-full flex items-center justify-center transition-colors ${
                      routine.done
                        ? 'bg-light-primary text-light-on-primary'
                        : 'border-2 border-light-outline-variant bg-light-surface-container-lowest text-transparent hover:border-light-primary'
                    }`}
                  >
                    <span
                      className="material-symbols-outlined text-title-md"
                      aria-hidden="true"
                    >
                      check
                    </span>
                  </button>
                </div>

                <div className="flex items-center justify-between pt-2 border-t border-light-outline-variant gap-2">
                  <span className="font-body text-body-sm text-light-on-surface-variant">
                    ¿Te gustó?
                  </span>
                  <div className="flex gap-1.5">
                    <button
                      type="button"
                      onClick={() => onVoteRoutine(routine.id, 'yes')}
                      className={`px-3 py-1.5 min-h-[36px] rounded-full font-label text-label-sm transition-colors ${
                        routine.liked === 'yes'
                          ? 'bg-success-soft text-success'
                          : 'bg-light-surface-container text-light-on-surface-variant hover:bg-light-surface-container-high'
                      }`}
                    >
                      Me gustó
                    </button>
                    <button
                      type="button"
                      onClick={() => onVoteRoutine(routine.id, 'no')}
                      className={`px-3 py-1.5 min-h-[36px] rounded-full font-label text-label-sm transition-colors ${
                        routine.liked === 'no'
                          ? 'bg-warning-soft text-warning'
                          : 'bg-light-surface-container text-light-on-surface-variant hover:bg-light-surface-container-high'
                      }`}
                    >
                      No me gustó
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* Mood + Quick Activities */}
        <div className="flex flex-col gap-6">
          {/* Registro de Conducta */}
          <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-xl p-4 shadow-sm flex flex-col gap-3">
            <h3 className="font-title text-title-md text-light-on-surface">
              1. ¿Cómo estás hoy?
            </h3>
            <div className="grid grid-cols-2 gap-2">
              {MOOD_OPTIONS.map((mood) => {
                const active = mood.id === selectedMoodId;
                return (
                  <button
                    key={mood.id}
                    type="button"
                    onClick={() => onSelectMood(mood.id)}
                    className={`p-3 min-h-[48px] rounded-md flex items-center gap-2 font-label text-label-lg transition-colors ${
                      active
                        ? 'border-2 border-light-primary bg-light-primary-container/30'
                        : 'border border-light-outline-variant bg-light-surface-container-low hover:bg-light-surface-container'
                    }`}
                  >
                    <span
                      className={`material-symbols-outlined ${mood.iconColor}`}
                      aria-hidden="true"
                    >
                      {mood.icon}
                    </span>
                    <span>{mood.label}</span>
                  </button>
                );
              })}
            </div>
            <div className="bg-light-primary-container/40 rounded-lg p-3 flex items-center gap-2 text-light-primary">
              <span className="material-symbols-outlined shrink-0" aria-hidden="true">
                favorite
              </span>
              <p className="font-body text-body-sm text-balance">
                {activeMood.message}
              </p>
            </div>
          </div>

          {/* Quick Activities */}
          <div className="flex flex-col gap-3">
            <h3 className="font-title text-title-md text-light-on-surface">
              Actividades que te van a sorprender
            </h3>
            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => onNavigate('pizarra')}
                className="text-left bg-light-surface-container-lowest border border-light-primary-container rounded-lg p-3.5 shadow-sm flex flex-col gap-2 hover:bg-light-primary-container/20 transition-colors"
              >
                <span className="w-10 h-10 rounded-md bg-light-primary-container text-light-primary flex items-center justify-center">
                  <span className="material-symbols-outlined" aria-hidden="true">
                    palette
                  </span>
                </span>
                <div>
                  <h4 className="font-title text-title-sm">Pizarra creativa</h4>
                  <p className="font-body text-body-sm text-light-on-surface-variant">
                    Dibuja lo que sientes
                  </p>
                </div>
              </button>

              <button
                type="button"
                onClick={() => onNavigate('rompecabezas')}
                className="text-left bg-light-surface-container-lowest border border-light-primary-container rounded-lg p-3.5 shadow-sm flex flex-col gap-2 hover:bg-light-primary-container/20 transition-colors"
              >
                <span className="w-10 h-10 rounded-md bg-light-primary-container text-light-primary flex items-center justify-center">
                  <span className="material-symbols-outlined" aria-hidden="true">
                    extension
                  </span>
                </span>
                <div>
                  <h4 className="font-title text-title-sm">Rompecabezas</h4>
                  <p className="font-body text-body-sm text-light-on-surface-variant">
                    Arma figuras sin apuro
                  </p>
                </div>
              </button>

              <button
                type="button"
                onClick={() => onNavigate('paso-a-paso')}
                className="text-left bg-light-surface-container-lowest border border-warning-soft rounded-lg p-3.5 shadow-sm flex flex-col gap-2 hover:bg-warning-soft/30 transition-colors"
              >
                <span className="w-10 h-10 rounded-md bg-warning-soft text-warning flex items-center justify-center">
                  <span className="material-symbols-outlined" aria-hidden="true">
                    format_list_numbered
                  </span>
                </span>
                <div>
                  <h4 className="font-title text-title-sm">Paso a paso</h4>
                  <p className="font-body text-body-sm text-light-on-surface-variant">
                    Guía visual diaria
                  </p>
                </div>
              </button>

              <button
                type="button"
                onClick={() => onNavigate('actividades')}
                className="text-left bg-light-surface-container-lowest border border-success-soft rounded-lg p-3.5 shadow-sm flex flex-col gap-2 hover:bg-success-soft/30 transition-colors"
              >
                <span className="w-10 h-10 rounded-md bg-success-soft text-success flex items-center justify-center">
                  <span className="material-symbols-outlined" aria-hidden="true">
                    air
                  </span>
                </span>
                <div>
                  <h4 className="font-title text-title-sm">Ver todas</h4>
                  <p className="font-body text-body-sm text-light-on-surface-variant">
                    Calma y juegos
                  </p>
                </div>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
