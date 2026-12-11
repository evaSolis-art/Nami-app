import { useState } from 'react';
import { WEEK_DAYS } from '../data/initialData';
import { Appointment } from '../types/nami';

interface OrganizacionViewProps {
  appointments: Appointment[];
  selectedDay: number;
  onSelectDay: (dayNum: number) => void;
  onConfirmAppointment: (id: string) => void;
  onDeleteAppointment: (id: string) => void;
  pendingCount: number;
  completedCount: number;
}

export function OrganizacionView({
  appointments,
  selectedDay,
  onSelectDay,
  onConfirmAppointment,
  onDeleteAppointment,
  pendingCount,
  completedCount,
}: OrganizacionViewProps) {
  const [menuOpenId, setMenuOpenId] = useState<string | null>(null);
  const [filterByDay, setFilterByDay] = useState(false);

  const visibleAppointments = filterByDay
    ? appointments.filter((a) => a.dayNumber === selectedDay)
    : appointments;

  return (
    <section className="flex-1 px-4 py-4 pb-20 flex flex-col gap-6 relative">
      {/* Weekly Calendar */}
      <div className="flex flex-col gap-3">
        <div className="flex items-center justify-between gap-2">
          <h2 className="font-title text-title-md text-light-on-surface">
            Calendario Semanal
          </h2>
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setFilterByDay((prev) => !prev)}
              className="font-label text-label-sm text-light-primary hover:underline"
            >
              {filterByDay ? 'Ver todos' : `Día ${selectedDay}`}
            </button>
            <span className="font-label text-label-sm text-light-on-surface-variant uppercase">
              DICIEMBRE 2026
            </span>
          </div>
        </div>
        <div className="grid grid-cols-6 gap-2">
          {WEEK_DAYS.map((day) => {
            const active = day.num === selectedDay;
            return (
              <button
                key={day.num}
                type="button"
                onClick={() => onSelectDay(day.num)}
                className={`flex flex-col items-center py-3 rounded-lg border transition-colors min-h-[60px] ${
                  active
                    ? 'border-light-primary bg-light-primary text-light-on-primary shadow-sm'
                    : 'border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface hover:bg-light-surface-container-low'
                }`}
              >
                <span
                  className={`font-label text-label-sm ${
                    active ? 'text-light-on-primary' : 'text-light-on-surface-variant'
                  }`}
                >
                  {day.label}
                </span>
                <span className="font-title text-title-md tabular-nums">
                  {day.num}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 items-start">
        {/* Próximos Turnos */}
        <div className="flex flex-col gap-3">
          <div className="flex items-center justify-between">
            <h2 className="font-title text-title-md text-light-on-surface">
              Próximos Turnos
            </h2>
          </div>

          <div className="flex flex-col gap-3">
            {visibleAppointments.length === 0 ? (
              <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-6 text-center flex flex-col items-center gap-2">
                <p className="font-title text-title-sm text-light-on-surface">
                  Sin turnos para el día {selectedDay}
                </p>
                <button
                  type="button"
                  onClick={() => setFilterByDay(false)}
                  className="font-label text-label-md text-light-primary hover:underline"
                >
                  Mostrar toda la semana
                </button>
              </div>
            ) : (
              visibleAppointments.map((appt) => (
                <article
                  key={appt.id}
                  className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-4 shadow-sm flex flex-col gap-3 relative"
                >
                  <header className="flex items-center justify-between gap-2">
                    <span
                      className={`px-3 py-1 rounded-full font-label text-label-sm ${
                        appt.status === 'completado'
                          ? 'bg-success-soft text-success'
                          : appt.status === 'confirmado'
                          ? 'bg-warning-soft text-warning'
                          : 'bg-light-primary-container text-light-on-primary-container'
                      }`}
                    >
                      {appt.category}
                    </span>
                    <span
                      className={`inline-flex items-center gap-1 px-3 py-1 rounded-full font-label text-label-sm ${
                        appt.status === 'completado'
                          ? 'bg-success-soft text-success'
                          : appt.status === 'confirmado'
                          ? 'bg-warning-soft text-warning'
                          : 'bg-light-primary-container text-light-on-primary-container'
                      }`}
                    >
                      <span
                        className="material-symbols-outlined text-label-md"
                        aria-hidden="true"
                      >
                        {appt.status === 'confirmar' ? 'info' : 'check_circle'}
                      </span>
                      {appt.status === 'completado'
                        ? 'COMPLETADO'
                        : appt.status === 'confirmado'
                        ? 'CONFIRMADO'
                        : 'CONFIRMAR'}
                    </span>
                  </header>

                  <div className="flex flex-col gap-1">
                    <h3 className="font-title text-title-lg text-light-on-surface">
                      {appt.title}
                    </h3>
                    <p className="font-body text-body-md text-light-on-surface-variant flex items-center gap-1">
                      <span
                        className="material-symbols-outlined text-title-sm"
                        aria-hidden="true"
                      >
                        schedule
                      </span>
                      <span className="tabular-nums">{appt.schedule}</span>
                    </p>
                  </div>

                  {appt.status === 'confirmar' && (
                    <footer className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => onConfirmAppointment(appt.id)}
                        className="flex-1 bg-light-primary text-light-on-primary px-4 py-3 min-h-[44px] rounded-md font-label text-label-lg hover:opacity-95"
                      >
                        Confirmar asistencia
                      </button>
                      <div className="relative">
                        <button
                          type="button"
                          onClick={() =>
                            setMenuOpenId((prev) =>
                              prev === appt.id ? null : appt.id
                            )
                          }
                          aria-label="Más opciones"
                          className="w-11 h-11 rounded-md border border-light-outline-variant bg-light-surface-container-lowest flex items-center justify-center text-light-on-surface-variant hover:bg-light-surface-container-low"
                        >
                          <span
                            className="material-symbols-outlined"
                            aria-hidden="true"
                          >
                            more_vert
                          </span>
                        </button>
                        {menuOpenId === appt.id && (
                          <div className="absolute right-0 bottom-12 z-20 w-44 bg-light-surface-container-lowest border border-light-outline-variant rounded-lg shadow-md py-1">
                            <button
                              type="button"
                              onClick={() => {
                                onDeleteAppointment(appt.id);
                                setMenuOpenId(null);
                              }}
                              className="w-full text-left px-3 py-2 font-body text-body-sm text-light-error hover:bg-light-surface-container-low"
                            >
                              Cancelar turno
                            </button>
                          </div>
                        )}
                      </div>
                    </footer>
                  )}
                </article>
              ))
            )}
          </div>
        </div>

        {/* Weekly Summary Card */}
        <section className="bg-nami-sky text-light-on-primary-container rounded-xl p-6 shadow-sm flex flex-col gap-3">
          <h2 className="font-title text-title-lg">Tu semana está al día</h2>
          <p className="font-body text-body-md text-pretty">
            Has completado el 80% de tus objetivos de organización para esta
            semana. ¡Buen trabajo!
          </p>
          <div className="grid grid-cols-2 gap-3">
            <div className="bg-light-surface-container-lowest/45 rounded-lg p-3 flex flex-col gap-1">
              <span className="font-headline text-headline-lg tabular-nums">
                {pendingCount}
              </span>
              <span className="font-label text-label-sm uppercase">
                PENDIENTES
              </span>
            </div>
            <div className="bg-light-surface-container-lowest/45 rounded-lg p-3 flex flex-col gap-1">
              <span className="font-headline text-headline-lg tabular-nums">
                {completedCount}
              </span>
              <span className="font-label text-label-sm uppercase">
                COMPLETADOS
              </span>
            </div>
          </div>
        </section>
      </div>
    </section>
  );
}
