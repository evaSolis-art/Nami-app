import { useState } from 'react';
import { ROUTINE_PERIODS } from '../data/initialData';
import { RoutinePeriod, ViewId } from '../types/nami';

interface PasoAPasoViewProps {
  onNavigate: (view: ViewId) => void;
  onCompleteRoutineStep: () => void;
}

export function PasoAPasoView({
  onNavigate,
  onCompleteRoutineStep,
}: PasoAPasoViewProps) {
  const [period, setPeriod] = useState<RoutinePeriod>('manana');
  const [stepIdx, setStepIdx] = useState(0);

  const routine = ROUTINE_PERIODS[period];
  const step = routine.steps[stepIdx];

  const handlePeriodChange = (next: RoutinePeriod) => {
    setPeriod(next);
    setStepIdx(0);
  };

  const handleNext = () => {
    onCompleteRoutineStep();
    setStepIdx((prev) => (prev + 1) % routine.steps.length);
  };

  return (
    <section className="flex-1 px-4 py-4 pb-6 flex flex-col gap-4 w-full">
      {/* Routine Period Tabs */}
      <div className="grid grid-cols-3 gap-2">
        {(
          [
            { id: 'manana', label: 'Mañana', icon: 'wb_sunny' },
            { id: 'tarde', label: 'Tarde', icon: 'wb_twilight' },
            { id: 'noche', label: 'Noche', icon: 'bedtime' },
          ] as const
        ).map((tab) => {
          const active = period === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => handlePeriodChange(tab.id)}
              className={`py-2.5 px-3 min-h-[44px] rounded-md font-label text-label-md flex items-center justify-center gap-1.5 transition-colors ${
                active
                  ? 'bg-light-primary text-light-on-primary'
                  : 'bg-light-surface-container text-light-on-surface hover:bg-light-surface-container-high'
              }`}
            >
              <span
                className="material-symbols-outlined text-title-sm"
                aria-hidden="true"
              >
                {tab.icon}
              </span>
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Progress Bar Card */}
      <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-3.5 shadow-sm flex flex-col gap-2">
        <div className="flex items-center justify-between">
          <span className="font-label text-label-lg text-light-primary tabular-nums">
            Paso {stepIdx + 1} de {routine.steps.length}
          </span>
          <span className="px-3 py-1 rounded-full bg-light-primary-container text-light-on-primary-container font-label text-label-sm">
            {routine.label}
          </span>
        </div>
        <div className="grid grid-cols-4 gap-1">
          {routine.steps.map((_, idx) => (
            <div
              key={idx}
              className={`h-2 rounded-full transition-colors ${
                idx <= stepIdx
                  ? 'bg-light-primary'
                  : 'bg-light-primary-container'
              }`}
            />
          ))}
        </div>
      </div>

      {/* Main Step Card */}
      <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-xl p-6 shadow-sm flex flex-col items-center text-center gap-3">
        <div className="w-32 h-32 rounded-xl bg-light-primary-container/60 flex items-center justify-center">
          <span
            className="material-symbols-outlined text-light-primary"
            style={{ fontSize: '56px', fontVariationSettings: "'FILL' 1" }}
            aria-hidden="true"
          >
            {step.icon}
          </span>
        </div>
        <span className="px-3 py-1 rounded-full bg-light-surface-container text-light-on-surface-variant font-label text-label-sm">
          Paso {stepIdx + 1}
        </span>
        <h2 className="font-headline text-headline-lg text-nami-teal">
          {step.title}
        </h2>
        <p className="font-body text-body-md text-light-on-surface-variant text-pretty max-w-xs">
          {step.desc}
        </p>
        <div className="w-full grid grid-cols-2 gap-3 pt-2">
          <button
            type="button"
            disabled={stepIdx === 0}
            onClick={() => setStepIdx((prev) => Math.max(0, prev - 1))}
            className="py-3 min-h-[44px] rounded-md bg-light-surface-container text-light-on-surface font-label text-label-lg flex items-center justify-center gap-1 disabled:opacity-45"
          >
            Anterior
          </button>
          <button
            type="button"
            onClick={handleNext}
            className="py-3 min-h-[44px] rounded-md bg-light-primary text-light-on-primary font-label text-label-lg flex items-center justify-center gap-1 hover:opacity-95"
          >
            ¡Listo! Siguiente
          </button>
        </div>
      </div>

      {/* Quick Step Selector Grid */}
      <div className="grid grid-cols-4 gap-2">
        {routine.steps.map((st, idx) => (
          <button
            key={st.short}
            type="button"
            onClick={() => setStepIdx(idx)}
            className={`p-2 min-h-[44px] rounded-lg flex flex-col items-center justify-center gap-1 border transition-colors ${
              idx === stepIdx
                ? 'border-light-primary bg-light-primary-container/50 text-light-primary'
                : 'border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface-variant hover:bg-light-surface-container-low'
            }`}
          >
            <span className="font-label text-label-sm">
              {idx + 1}. {st.short}
            </span>
          </button>
        ))}
      </div>

      <button
        type="button"
        onClick={() => onNavigate('actividades')}
        className="w-full py-3 min-h-[44px] rounded-full bg-light-tertiary text-light-on-tertiary font-label text-label-lg flex items-center justify-center gap-2 shadow-sm hover:opacity-95"
      >
        <span
          className="material-symbols-outlined text-title-md"
          aria-hidden="true"
        >
          arrow_back
        </span>{' '}
        Volver a actividades
      </button>
    </section>
  );
}
