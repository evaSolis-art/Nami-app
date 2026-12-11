import { useEffect, useState } from 'react';
import { NAMI_IMAGES } from '../data/initialData';
import { SafeImage } from '../components/SafeImage';
import { ViewId } from '../types/nami';

interface RompecabezasViewProps {
  onNavigate: (view: ViewId) => void;
  onPuzzleWin: () => void;
}

const TILE_POSITIONS = ['0% 0%', '100% 0%', '0% 100%', '100% 100%'];
const FALLBACK_COLORS = [
  'bg-nami-teal/20',
  'bg-nami-sky/30',
  'bg-success-soft',
  'bg-warning-soft',
];

export function RompecabezasView({
  onNavigate,
  onPuzzleWin,
}: RompecabezasViewProps) {
  const [tiles, setTiles] = useState<number[]>([0, 2, 1, 3]);
  const [selected, setSelected] = useState<number | null>(null);
  const [showGuide, setShowGuide] = useState(true);
  const [imgLoaded, setImgLoaded] = useState(true);

  useEffect(() => {
    const img = new Image();
    img.referrerPolicy = 'no-referrer';
    img.onload = () => setImgLoaded(true);
    img.onerror = () => setImgLoaded(false);
    img.src = NAMI_IMAGES.trexPuzzle;
  }, []);

  const correctCount = tiles.filter((piece, idx) => piece === idx).length;
  const isSolved = correctCount === 4;

  const handleTileClick = (idx: number) => {
    if (selected === null) {
      setSelected(idx);
      return;
    }
    if (selected === idx) {
      setSelected(null);
      return;
    }
    const next = [...tiles];
    const temp = next[selected];
    next[selected] = next[idx];
    next[idx] = temp;
    setTiles(next);
    setSelected(null);
    if (next.every((p, i) => p === i)) {
      onPuzzleWin();
    }
  };

  const handleShuffle = () => {
    const permutations = [
      [2, 0, 3, 1],
      [1, 3, 0, 2],
      [3, 1, 2, 0],
      [0, 2, 1, 3],
    ];
    const currentStr = tiles.join(',');
    const options = permutations.filter((p) => p.join(',') !== currentStr);
    const chosen = options[Math.floor(Math.random() * options.length)] || [
      2, 0, 3, 1,
    ];
    setTiles(chosen);
    setSelected(null);
  };

  return (
    <section className="flex-1 px-4 py-4 pb-6 flex flex-col gap-4 w-full">
      <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-xl p-4 shadow-sm flex items-center justify-between gap-3">
        <div className="flex flex-col gap-2">
          <h2 className="font-title text-title-md text-light-on-surface">
            T-Rex Tranquilo
          </h2>
          <p className="font-body text-body-sm text-light-on-surface-variant text-pretty">
            Toca dos tarjetas para intercambiarlas y armar el dibujo.
          </p>
          <span className="self-start px-3 py-1 rounded-full bg-light-surface-container text-light-on-surface font-label text-label-md tabular-nums">
            {correctCount} de 4 en su lugar
          </span>
        </div>
        <div className="flex flex-col items-center gap-1 shrink-0">
          <SafeImage
            src={NAMI_IMAGES.trexPuzzle}
            alt="Modelo T-Rex"
            className="w-16 h-16 rounded-md object-cover border border-light-primary-container"
            fallbackIcon="pets"
          />
          <span className="font-body text-body-sm text-light-on-surface-variant">
            Modelo
          </span>
        </div>
      </div>

      <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-xl p-4 shadow-sm flex flex-col gap-4">
        <div className="grid grid-cols-2 gap-2">
          {tiles.map((piece, idx) => {
            const isSelected = selected === idx;
            const isInPlace = piece === idx;
            return (
              <button
                key={idx}
                type="button"
                onClick={() => handleTileClick(idx)}
                aria-label={`Pieza ${piece + 1}`}
                className={`relative aspect-square rounded-lg overflow-hidden border-2 transition-transform ${
                  isSelected
                    ? 'border-light-primary scale-95'
                    : isInPlace
                    ? 'border-success'
                    : 'border-light-outline-variant'
                } ${!imgLoaded ? FALLBACK_COLORS[piece] : ''}`}
                style={
                  imgLoaded
                    ? {
                        backgroundImage: `url('${NAMI_IMAGES.trexPuzzle}')`,
                        backgroundSize: '200% 200%',
                        backgroundPosition: TILE_POSITIONS[piece],
                      }
                    : undefined
                }
              >
                {!imgLoaded && (
                  <div className="w-full h-full flex flex-col items-center justify-center gap-1 text-light-primary">
                    <span
                      className="material-symbols-outlined text-headline-lg"
                      aria-hidden="true"
                    >
                      extension
                    </span>
                    <span className="font-title text-title-md">
                      Pieza {piece + 1}
                    </span>
                  </div>
                )}
                {showGuide && (
                  <span className="absolute top-2 left-2 w-6 h-6 rounded-full bg-light-surface-container-lowest/90 text-light-on-surface font-label text-label-sm flex items-center justify-center shadow-xs">
                    {piece + 1}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {isSolved && (
          <p className="text-center px-3 py-2 rounded-md bg-success-soft text-success font-label text-label-md">
            ¡Excelente, Lucas! Armaste el T-Rex Tranquilo.
          </p>
        )}

        <div className="grid grid-cols-2 gap-3">
          <button
            type="button"
            onClick={handleShuffle}
            className="py-3 min-h-[44px] rounded-md border border-light-outline-variant bg-light-surface-container-lowest font-label text-label-lg flex items-center justify-center gap-1.5 hover:bg-light-surface-container-low"
          >
            <span
              className="material-symbols-outlined text-title-md"
              aria-hidden="true"
            >
              refresh
            </span>{' '}
            Mezclar
          </button>
          <button
            type="button"
            onClick={() => setShowGuide((prev) => !prev)}
            className={`py-3 min-h-[44px] rounded-md font-label text-label-lg flex items-center justify-center gap-1.5 ${
              showGuide
                ? 'bg-light-primary-container text-light-on-primary-container'
                : 'bg-light-surface-container text-light-on-surface-variant'
            }`}
          >
            <span
              className="material-symbols-outlined text-title-md"
              aria-hidden="true"
            >
              {showGuide ? 'visibility' : 'visibility_off'}
            </span>{' '}
            Guía 1-4
          </button>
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
      </div>
    </section>
  );
}
