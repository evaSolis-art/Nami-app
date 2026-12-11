import { useState } from 'react';
import { WEEKLY_PROGRESS } from '../data/initialData';

interface ProgresoViewProps {
  activitiesToday: number;
}

export function ProgresoView({ activitiesToday }: ProgresoViewProps) {
  const [selectedDayId, setSelectedDayId] = useState('hoy');

  const bars = WEEKLY_PROGRESS.map((b) =>
    b.isToday
      ? {
          ...b,
          count: activitiesToday,
          heightPct: Math.min(90, Math.max(25, activitiesToday * 15)),
          info: `Hoy: ${activitiesToday} actividades (${b.minutes} min)`,
        }
      : b
  );

  const selectedDay =
    bars.find((b) => b.id === selectedDayId) || bars[bars.length - 1];

  return (
    <section className="flex-1 px-4 py-4 pb-6 flex flex-col gap-6">
      <div className="bg-nami-sky text-light-on-primary-container rounded-xl p-6 shadow-sm flex flex-col gap-3">
        <span className="font-label text-label-sm uppercase tracking-wider">
          SEGUIMIENTO FAMILIAR
        </span>
        <h2 className="font-display text-display-lg-mobile text-light-on-surface">
          Progreso de Lucas
        </h2>
        <p className="font-body text-body-md text-pretty">
          Resumen diario de sus actividades y preferencias dentro de la app.
        </p>
        <div className="flex flex-wrap gap-2 pt-1">
          <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-light-surface-container-lowest text-light-primary font-label text-label-md">
            <span
              className="material-symbols-outlined text-title-sm"
              aria-hidden="true"
            >
              local_fire_department
            </span>{' '}
            Racha de 5 días
          </span>
          <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-light-primary text-light-on-primary font-label text-label-md tabular-nums">
            <span
              className="material-symbols-outlined text-title-sm"
              aria-hidden="true"
            >
              check_circle
            </span>{' '}
            {activitiesToday} actividades hoy
          </span>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3 items-stretch">
        <article className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-4 shadow-sm flex flex-col justify-between gap-2">
          <div className="flex items-center justify-between">
            <span className="w-9 h-9 rounded-full bg-light-primary-container text-light-primary flex items-center justify-center">
              <span
                className="material-symbols-outlined text-title-md"
                aria-hidden="true"
              >
                check_circle
              </span>
            </span>
            <span className="font-label text-label-sm text-light-primary tabular-nums">
              +1 vs. ayer
            </span>
          </div>
          <div>
            <p className="font-headline text-headline-lg text-light-on-surface tabular-nums">
              {activitiesToday}
            </p>
            <p className="font-body text-body-sm text-light-on-surface-variant text-balance">
              Actividades realizadas hoy
            </p>
          </div>
        </article>

        <article className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-4 shadow-sm flex flex-col justify-between gap-2">
          <div className="flex items-center justify-between">
            <span className="w-9 h-9 rounded-full bg-light-primary-container text-light-primary flex items-center justify-center">
              <span
                className="material-symbols-outlined text-title-md"
                aria-hidden="true"
              >
                schedule
              </span>
            </span>
            <span className="font-label text-label-sm text-light-primary">
              En app
            </span>
          </div>
          <div>
            <p className="font-headline text-headline-lg text-light-on-surface tabular-nums">
              45 min
            </p>
            <p className="font-body text-body-sm text-light-on-surface-variant">
              Promedio: 38 min/día
            </p>
          </div>
        </article>
      </div>

      <div className="grid grid-cols-1 gap-6 items-start">
        <section className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-4 shadow-sm flex flex-col gap-3">
          <div className="flex items-start justify-between">
            <div>
              <h3 className="font-title text-title-md text-light-on-surface">
                Últimos 7 días
              </h3>
              <p className="font-body text-body-sm text-light-on-surface-variant">
                Toca un día para ver el detalle
              </p>
            </div>
            <span className="px-3 py-1 rounded-full bg-light-primary-container text-light-on-primary-container font-label text-label-sm tabular-nums">
              Prom. 3.6/día
            </span>
          </div>

          <div className="bg-light-surface-container-low rounded-lg p-3 grid grid-cols-7 gap-2 items-end h-40">
            {bars.map((bar) => {
              const selected = bar.id === selectedDayId;
              return (
                <button
                  key={bar.id}
                  type="button"
                  onClick={() => setSelectedDayId(bar.id)}
                  className="flex flex-col items-center gap-1 h-full justify-end group"
                >
                  <span
                    className={`font-label text-label-sm tabular-nums ${
                      selected
                        ? 'text-light-primary'
                        : 'text-light-on-surface-variant'
                    }`}
                  >
                    {bar.count}
                  </span>
                  <div
                    className={`w-full rounded-t-md transition-opacity ${
                      bar.isToday
                        ? 'bg-nami-orange-bright'
                        : selected
                        ? 'bg-light-primary'
                        : bar.count >= 5
                        ? 'bg-light-primary/80'
                        : bar.count <= 2
                        ? 'bg-light-primary-container'
                        : 'bg-nami-sky'
                    } ${selected ? 'ring-2 ring-light-primary ring-offset-1' : ''}`}
                    style={{ height: `${bar.heightPct}%` }}
                  />
                  <span
                    className={`font-label text-label-sm ${
                      selected
                        ? 'text-light-primary'
                        : 'text-light-on-surface-variant'
                    }`}
                  >
                    {bar.short}
                  </span>
                </button>
              );
            })}
          </div>

          <p className="font-body text-body-sm text-light-primary tabular-nums">
            {selectedDay.info}
          </p>
        </section>

        <div className="flex flex-col gap-2.5">
          <h3 className="font-title text-title-md text-light-on-surface">
            Las que más disfruta
          </h3>
          <article className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-3.5 shadow-sm flex items-center justify-between">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 rounded-md bg-light-primary-container text-light-primary flex items-center justify-center">
                <span className="material-symbols-outlined" aria-hidden="true">
                  visibility
                </span>
              </span>
              <div>
                <p className="font-title text-title-sm">Memoria Visual</p>
                <p className="font-body text-body-sm text-light-on-surface-variant">
                  Cognitivo • 12 veces
                </p>
              </div>
            </div>
            <span className="px-3 py-1 rounded-full bg-light-primary-container text-light-on-primary-container font-label text-label-md tabular-nums">
              95%
            </span>
          </article>

          <article className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-3.5 shadow-sm flex items-center justify-between">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 rounded-md bg-light-secondary-container text-light-secondary flex items-center justify-center">
                <span className="material-symbols-outlined" aria-hidden="true">
                  palette
                </span>
              </span>
              <div>
                <p className="font-title text-title-sm">Dibujo Libre</p>
                <p className="font-body text-body-sm text-light-on-surface-variant">
                  Creativo • 18 min/sesión
                </p>
              </div>
            </div>
            <span className="px-3 py-1 rounded-full bg-light-primary-container text-light-on-primary-container font-label text-label-md tabular-nums">
              90%
            </span>
          </article>
        </div>
      </div>
    </section>
  );
}
