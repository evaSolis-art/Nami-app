import { FormEvent, useEffect, useState } from 'react';
import { MiniActivityKind } from '../types/nami';
import { startAmbientSound, stopAmbientSound } from '../utils/sound';

interface NotificationModalProps {
  open: boolean;
  onClose: () => void;
  onMarkRead: () => void;
}

export function NotificationModal({
  open,
  onClose,
  onMarkRead,
}: NotificationModalProps) {
  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="notif-modal-title"
      className="absolute inset-0 z-50 bg-light-inverse-surface/40 backdrop-blur-[2px] flex items-end justify-center"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md bg-light-surface-container-lowest rounded-t-xl p-6 shadow-lg flex flex-col gap-4"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between">
          <h2 id="notif-modal-title" className="font-title text-title-lg">
            Notificaciones
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar"
            className="min-w-[44px] min-h-[44px] rounded-full flex items-center justify-center hover:bg-light-surface-container-low"
          >
            <span className="material-symbols-outlined" aria-hidden="true">
              close
            </span>
          </button>
        </div>

        <div className="p-4 rounded-md bg-light-primary-container text-light-on-primary-container flex flex-col gap-1">
          <p className="font-title text-title-sm">Recordatorio de turno</p>
          <p className="font-body text-body-sm">
            Fonoaudiología con Dra. Clara Méndez el 12 Oct a las 15:30 hs.
          </p>
        </div>

        <div className="p-4 rounded-md bg-light-secondary-container text-light-on-secondary-container flex flex-col gap-1">
          <p className="font-title text-title-sm">Actividad sugerida</p>
          <p className="font-body text-body-sm">
            Lucas completó 2 de 3 rutinas esta mañana. ¡Queda Armar la mochila!
          </p>
        </div>

        <button
          type="button"
          onClick={() => {
            onMarkRead();
            onClose();
          }}
          className="w-full bg-light-primary text-light-on-primary py-3 rounded-md font-label text-label-lg min-h-[44px]"
        >
          Entendido
        </button>
      </div>
    </div>
  );
}

interface NewPostModalProps {
  open: boolean;
  onClose: () => void;
  onSubmit: (text: string, tag: string) => void;
}

export function NewPostModal({ open, onClose, onSubmit }: NewPostModalProps) {
  const [text, setText] = useState('');
  const [tag, setTag] = useState('Terapia');

  if (!open) return null;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmed = text.trim();
    if (!trimmed) return;
    onSubmit(trimmed, tag);
    setText('');
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="post-modal-title"
      className="absolute inset-0 z-50 bg-light-inverse-surface/40 backdrop-blur-[2px] flex items-end justify-center"
      onClick={onClose}
    >
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-md bg-light-surface-container-lowest rounded-t-xl p-6 shadow-lg flex flex-col gap-4"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between">
          <h2 id="post-modal-title" className="font-title text-title-lg">
            Nueva publicación
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar"
            className="min-w-[44px] min-h-[44px] rounded-full flex items-center justify-center hover:bg-light-surface-container-low"
          >
            <span className="material-symbols-outlined" aria-hidden="true">
              close
            </span>
          </button>
        </div>

        <div className="flex items-center gap-2">
          {['Terapia', 'Rutinas', 'CuidadoDiario'].map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => setTag(t)}
              className={`px-3 py-1.5 rounded-full font-label text-label-sm transition-colors ${
                tag === t
                  ? 'bg-light-secondary text-light-on-secondary'
                  : 'bg-light-secondary-container text-light-on-secondary-container'
              }`}
            >
              {t}
            </button>
          ))}
        </div>

        <textarea
          rows={3}
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Comparte una duda o consejo con otras familias..."
          className="w-full rounded-md border border-light-outline-variant bg-light-surface-container-low p-3 font-body text-body-md focus:border-light-secondary focus:outline-none"
        />

        <button
          type="submit"
          className="w-full bg-light-secondary text-light-on-secondary py-3 rounded-md font-label text-label-lg min-h-[44px] hover:opacity-95"
        >
          Publicar en el foro
        </button>
      </form>
    </div>
  );
}

interface NewTurnoModalProps {
  open: boolean;
  defaultDay: number;
  onClose: () => void;
  onSave: (title: string, schedule: string, dayNumber: number) => void;
}

export function NewTurnoModal({
  open,
  defaultDay,
  onClose,
  onSave,
}: NewTurnoModalProps) {
  const [title, setTitle] = useState('');
  const [schedule, setSchedule] = useState('');

  if (!open) return null;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    onSave(
      title.trim() || 'Consulta de Seguimiento',
      schedule.trim() || '17:00 - Lic. Marcos Silva',
      defaultDay
    );
    setTitle('');
    setSchedule('');
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="turno-modal-title"
      className="absolute inset-0 z-50 bg-light-inverse-surface/40 backdrop-blur-[2px] flex items-end justify-center"
      onClick={onClose}
    >
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-md bg-light-surface-container-lowest rounded-t-xl p-6 shadow-lg flex flex-col gap-4"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between">
          <h2
            id="turno-modal-title"
            className="font-title text-title-lg text-light-on-surface"
          >
            Nuevo Turno
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar"
            className="min-w-[44px] min-h-[44px] rounded-full flex items-center justify-center hover:bg-light-surface-container-low"
          >
            <span className="material-symbols-outlined" aria-hidden="true">
              close
            </span>
          </button>
        </div>

        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Ej. Terapia de Lenguaje"
          className="w-full rounded-md border border-light-outline-variant bg-light-surface-container-low px-3 py-3 font-body text-body-md focus:border-light-primary focus:outline-none"
        />

        <input
          type="text"
          value={schedule}
          onChange={(e) => setSchedule(e.target.value)}
          placeholder="Ej. 11:00 - Lic. Sofía Paz"
          className="w-full rounded-md border border-light-outline-variant bg-light-surface-container-low px-3 py-3 font-body text-body-md focus:border-light-primary focus:outline-none"
        />

        <button
          type="submit"
          className="w-full bg-light-primary text-light-on-primary py-3 rounded-md font-label text-label-lg min-h-[44px] hover:opacity-95"
        >
          Guardar turno
        </button>
      </form>
    </div>
  );
}

interface MiniActivityModalProps {
  kind: MiniActivityKind | null;
  onClose: () => void;
  onCompleteActivity?: () => void;
}

const MEMO_DECK_BASE = [
  { id: 0, icon: 'pets', label: 'Perrito' },
  { id: 1, icon: 'cruelty_free', label: 'Conejito' },
  { id: 2, icon: 'flutter_dash', label: 'Pajarito' },
  { id: 3, icon: 'water', label: 'Olas' },
];

export function MiniActivityModal({
  kind,
  onClose,
  onCompleteActivity,
}: MiniActivityModalProps) {
  const [breathPhase, setBreathPhase] = useState<'inhala' | 'exhala'>('inhala');
  const [soundMode, setSoundMode] = useState<'lluvia' | 'olas' | 'bosque' | null>(
    'lluvia'
  );
  const [cards, setCards] = useState(() =>
    [...MEMO_DECK_BASE, ...MEMO_DECK_BASE]
      .map((c, idx) => ({ ...c, uid: idx, flipped: false, matched: false }))
      .sort((a, b) => ((a.id * 7 + a.uid * 3) % 5) - ((b.id * 7 + b.uid * 3) % 5))
  );
  const [selectedIdx, setSelectedIdx] = useState<number[]>([]);

  useEffect(() => {
    if (kind === 'sonidos' && soundMode) {
      startAmbientSound(soundMode);
      return () => {
        stopAmbientSound();
      };
    }
    stopAmbientSound();
    return undefined;
  }, [kind, soundMode]);

  useEffect(() => {
    if (kind !== 'memotest') return;
    setCards(
      [...MEMO_DECK_BASE, ...MEMO_DECK_BASE]
        .map((c, idx) => ({ ...c, uid: idx, flipped: false, matched: false }))
        .sort(() => Math.random() - 0.5)
    );
    setSelectedIdx([]);
  }, [kind]);

  if (!kind) return null;

  const title =
    kind === 'respirar'
      ? 'Respirar lento'
      : kind === 'sonidos'
      ? 'Sonidos relajantes'
      : 'Memotest visual';

  const handleCardFlip = (index: number) => {
    if (selectedIdx.length >= 2) return;
    const target = cards[index];
    if (target.flipped || target.matched) return;

    const updated = cards.map((c, i) =>
      i === index ? { ...c, flipped: true } : c
    );
    setCards(updated);

    const nextSel = [...selectedIdx, index];
    setSelectedIdx(nextSel);

    if (nextSel.length === 2) {
      const [first, second] = nextSel;
      if (updated[first].id === updated[second].id) {
        setTimeout(() => {
          setCards((prev) =>
            prev.map((c, i) =>
              i === first || i === second ? { ...c, matched: true } : c
            )
          );
          setSelectedIdx([]);
        }, 350);
      } else {
        setTimeout(() => {
          setCards((prev) =>
            prev.map((c, i) =>
              i === first || i === second ? { ...c, flipped: false } : c
            )
          );
          setSelectedIdx([]);
        }, 700);
      }
    }
  };

  const allMatched = cards.every((c) => c.matched);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="mini-modal-title"
      className="absolute inset-0 z-50 bg-light-inverse-surface/40 backdrop-blur-[2px] flex items-center justify-center p-4"
      onClick={() => {
        stopAmbientSound();
        onClose();
      }}
    >
      <div
        className="w-full max-w-sm bg-light-surface-container-lowest rounded-xl p-6 shadow-lg flex flex-col items-center text-center gap-4"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="w-full flex items-center justify-between">
          <h2
            id="mini-modal-title"
            className="font-title text-title-lg text-nami-teal"
          >
            {title}
          </h2>
          <button
            type="button"
            onClick={() => {
              stopAmbientSound();
              onClose();
            }}
            aria-label="Cerrar"
            className="min-w-[44px] min-h-[44px] rounded-full flex items-center justify-center hover:bg-light-surface-container-low"
          >
            <span className="material-symbols-outlined" aria-hidden="true">
              close
            </span>
          </button>
        </div>

        <div className="w-full flex flex-col items-center gap-4 py-3">
          {kind === 'respirar' && (
            <>
              <div
                className={`w-32 h-32 rounded-full bg-light-primary-container text-light-primary flex items-center justify-center transition-transform duration-700 ease-out ${
                  breathPhase === 'inhala' ? 'scale-110' : 'scale-95'
                }`}
              >
                <span className="font-title text-title-md">
                  {breathPhase === 'inhala' ? 'Inhala lento' : 'Exhala suave'}
                </span>
              </div>
              <p className="font-body text-body-sm text-light-on-surface-variant">
                Sigue el tamaño de la burbuja a tu propio ritmo.
              </p>
              <button
                type="button"
                onClick={() =>
                  setBreathPhase((p) => (p === 'inhala' ? 'exhala' : 'inhala'))
                }
                className="px-4 py-2 rounded-full bg-success-soft text-success font-label text-label-md min-h-[44px]"
              >
                Cambiar ritmo
              </button>
            </>
          )}

          {kind === 'sonidos' && (
            <>
              <div className="w-16 h-16 rounded-full bg-light-primary-container text-light-primary flex items-center justify-center">
                <span
                  className="material-symbols-outlined text-headline-lg"
                  aria-hidden="true"
                >
                  {soundMode === 'olas'
                    ? 'waves'
                    : soundMode === 'bosque'
                    ? 'forest'
                    : 'rainy'}
                </span>
              </div>
              <p className="font-body text-body-md text-light-on-surface-variant">
                {soundMode
                  ? `Reproduciendo ${
                      soundMode === 'lluvia'
                        ? 'lluvia suave'
                        : soundMode === 'olas'
                        ? 'olas tranquilas'
                        : 'brisa del bosque'
                    } a volumen bajo.`
                  : 'Sonido en pausa.'}
              </p>
              <div className="flex flex-wrap justify-center gap-2">
                {(
                  [
                    { id: 'lluvia', label: 'Lluvia' },
                    { id: 'olas', label: 'Olas' },
                    { id: 'bosque', label: 'Bosque' },
                  ] as const
                ).map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() =>
                      setSoundMode((prev) => (prev === item.id ? null : item.id))
                    }
                    className={`px-3.5 py-2 rounded-full font-label text-label-md min-h-[44px] ${
                      soundMode === item.id
                        ? 'bg-light-primary text-light-on-primary'
                        : 'bg-light-surface-container text-light-on-surface-variant'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </>
          )}

          {kind === 'memotest' && (
            <>
              <div className="grid grid-cols-4 gap-2 w-full">
                {cards.map((c, idx) => (
                  <button
                    key={c.uid}
                    type="button"
                    onClick={() => handleCardFlip(idx)}
                    aria-label={c.flipped || c.matched ? c.label : 'Carta oculta'}
                    className={`h-14 rounded-md font-title flex items-center justify-center transition-colors ${
                      c.matched
                        ? 'bg-success-soft text-success border border-success/40'
                        : c.flipped
                        ? 'bg-light-primary-container text-light-primary border border-light-primary'
                        : 'bg-light-secondary-container text-light-secondary hover:opacity-90'
                    }`}
                  >
                    {c.flipped || c.matched ? (
                      <span
                        className="material-symbols-outlined"
                        aria-hidden="true"
                      >
                        {c.icon}
                      </span>
                    ) : (
                      '?'
                    )}
                  </button>
                ))}
              </div>
              {allMatched ? (
                <p className="font-label text-label-md text-success">
                  ¡Encontraste todas las parejas, Lucas!
                </p>
              ) : (
                <p className="font-body text-body-sm text-light-on-surface-variant">
                  Encuentra las 4 parejas de animales y naturaleza.
                </p>
              )}
            </>
          )}
        </div>

        <button
          type="button"
          onClick={() => {
            stopAmbientSound();
            onCompleteActivity?.();
            onClose();
          }}
          className="w-full bg-light-primary text-light-on-primary py-3 rounded-md font-label text-label-lg min-h-[44px]"
        >
          Listo
        </button>
      </div>
    </div>
  );
}
