import { PointerEvent, useEffect, useRef, useState } from 'react';
import { ViewId } from '../types/nami';

interface PizarraViewProps {
  onNavigate: (view: ViewId) => void;
  onSaveDrawing: () => void;
}

type DrawMode = 'libre' | 'estrella' | 'corazon' | 'nube';

const COLORS = [
  { hex: '#006884', label: 'Azul océano', bgClass: 'bg-nami-teal' },
  { hex: '#5CA2C6', label: 'Celeste', bgClass: 'bg-nami-sky' },
  { hex: '#4C44A2', label: 'Violeta', bgClass: 'bg-nami-violet' },
  { hex: '#0B704B', label: 'Verde', bgClass: 'bg-success' },
  { hex: '#F06A14', label: 'Naranja', bgClass: 'bg-nami-orange-bright' },
];

const SIZES = [
  { value: 3, label: 'Fino', dotClass: 'w-1.5 h-1.5' },
  { value: 7, label: 'Medio', dotClass: 'w-2.5 h-2.5' },
  { value: 14, label: 'Grueso', dotClass: 'w-4 h-4' },
];

const STORAGE_KEY = 'nami_lucas_pizarra_v1';

export function PizarraView({ onNavigate, onSaveDrawing }: PizarraViewProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const historyRef = useRef<ImageData[]>([]);
  const isDrawingRef = useRef(false);

  const [mode, setMode] = useState<DrawMode>('libre');
  const [color, setColor] = useState('#006884');
  const [brushSize, setBrushSize] = useState(7);
  const [savedToast, setSavedToast] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    const savedData = localStorage.getItem(STORAGE_KEY);
    if (savedData) {
      const img = new Image();
      img.onload = () => {
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
      };
      img.src = savedData;
    }
  }, []);

  const pushHistory = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    if (historyRef.current.length > 12) {
      historyRef.current.shift();
    }
    historyRef.current.push(ctx.getImageData(0, 0, canvas.width, canvas.height));
  };

  const getPos = (e: PointerEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current!;
    const rect = canvas.getBoundingClientRect();
    return {
      x: (e.clientX - rect.left) * (canvas.width / rect.width),
      y: (e.clientY - rect.top) * (canvas.height / rect.height),
    };
  };

  const handlePointerDown = (e: PointerEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    pushHistory();
    const p = getPos(e);

    if (mode !== 'libre') {
      ctx.fillStyle = color === '#FFFFFF' ? '#006884' : color;
      ctx.font = `${brushSize * 5 + 18}px sans-serif`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      const glyph =
        mode === 'estrella' ? '★' : mode === 'corazon' ? '♥' : '☁';
      ctx.fillText(glyph, p.x, p.y);
      return;
    }

    isDrawingRef.current = true;
    canvas.setPointerCapture(e.pointerId);
    ctx.beginPath();
    ctx.moveTo(p.x, p.y);
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.strokeStyle = color;
    ctx.lineWidth = brushSize;
    ctx.lineTo(p.x + 0.01, p.y + 0.01);
    ctx.stroke();
  };

  const handlePointerMove = (e: PointerEvent<HTMLCanvasElement>) => {
    if (!isDrawingRef.current) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const p = getPos(e);
    ctx.lineTo(p.x, p.y);
    ctx.stroke();
  };

  const handlePointerUp = () => {
    isDrawingRef.current = false;
  };

  const handleUndo = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const prev = historyRef.current.pop();
    if (prev) {
      ctx.putImageData(prev, 0, 0);
    }
  };

  const handleClear = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    pushHistory();
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
  };

  const handleSave = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    try {
      localStorage.setItem(STORAGE_KEY, canvas.toDataURL('image/png'));
    } catch {
      // Ignore storage quota errors
    }
    onSaveDrawing();
    setSavedToast(true);
    setTimeout(() => setSavedToast(false), 1800);
  };

  return (
    <section className="flex-1 flex flex-col">
      {/* Stamp & Freehand Mode Bar */}
      <div className="px-4 py-2.5 bg-light-surface border-b border-light-outline-variant flex items-center gap-2 overflow-x-auto">
        {(
          [
            { id: 'libre', label: 'Libre' },
            { id: 'estrella', label: 'Estrella' },
            { id: 'corazon', label: 'Corazón' },
            { id: 'nube', label: 'Nube' },
          ] as const
        ).map((m) => (
          <button
            key={m.id}
            type="button"
            onClick={() => setMode(m.id)}
            className={`px-4 py-1.5 min-h-[38px] rounded-full font-label text-label-md transition-colors whitespace-nowrap ${
              mode === m.id
                ? 'bg-light-primary text-light-on-primary'
                : 'bg-light-surface-container text-light-on-surface-variant'
            }`}
          >
            {m.label}
          </button>
        ))}
      </div>

      {/* Drawing Surface */}
      <div className="flex-1 flex flex-col bg-light-surface-container-lowest relative min-h-[280px]">
        <canvas
          ref={canvasRef}
          width={640}
          height={440}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          className="w-full h-full flex-1 touch-none cursor-crosshair bg-light-surface-container-lowest object-contain"
        />
        {savedToast && (
          <p className="absolute top-3 left-1/2 -translate-x-1/2 px-4 py-1.5 rounded-full bg-success text-light-on-primary font-label text-label-md shadow-sm">
            ¡Dibujo guardado!
          </p>
        )}
      </div>

      {/* Controls Toolbar */}
      <div className="bg-light-surface border-t border-light-outline-variant px-4 py-3 flex flex-col gap-3">
        <div className="flex items-center justify-between gap-2 max-w-md mx-auto w-full">
          {COLORS.map((swatch) => {
            const active = color === swatch.hex;
            return (
              <button
                key={swatch.hex}
                type="button"
                onClick={() => setColor(swatch.hex)}
                aria-label={swatch.label}
                className={`w-10 h-10 rounded-full ${swatch.bgClass} transition-transform ${
                  active
                    ? 'ring-2 ring-offset-2 ring-light-primary scale-105'
                    : ''
                }`}
              />
            );
          })}
          <button
            type="button"
            onClick={() => setColor('#FFFFFF')}
            aria-label="Borrador"
            className={`w-10 h-10 rounded-full bg-light-surface-container-lowest border border-light-outline-variant flex items-center justify-center text-light-on-surface-variant ${
              color === '#FFFFFF'
                ? 'ring-2 ring-offset-2 ring-light-primary'
                : ''
            }`}
          >
            <span
              className="material-symbols-outlined text-title-sm"
              aria-hidden="true"
            >
              ink_eraser
            </span>
          </button>
        </div>

        <div className="flex items-center justify-between max-w-md mx-auto w-full">
          <div className="flex items-center gap-1.5">
            {SIZES.map((s) => {
              const active = brushSize === s.value;
              return (
                <button
                  key={s.value}
                  type="button"
                  onClick={() => setBrushSize(s.value)}
                  aria-label={s.label}
                  className={`min-w-[40px] min-h-[40px] rounded-md flex items-center justify-center ${
                    active
                      ? 'bg-light-primary-container border border-light-primary'
                      : 'bg-light-surface-container'
                  }`}
                >
                  <span
                    className={`${s.dotClass} rounded-full ${
                      active ? 'bg-light-primary' : 'bg-light-on-surface'
                    }`}
                  />
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={handleUndo}
              aria-label="Deshacer"
              className="min-w-[40px] min-h-[40px] rounded-md bg-light-surface-container flex items-center justify-center hover:bg-light-surface-container-high"
            >
              <span
                className="material-symbols-outlined text-title-md"
                aria-hidden="true"
              >
                undo
              </span>
            </button>
            <button
              type="button"
              onClick={handleClear}
              aria-label="Limpiar"
              className="min-w-[40px] min-h-[40px] rounded-md bg-light-surface-container flex items-center justify-center hover:bg-light-surface-container-high"
            >
              <span
                className="material-symbols-outlined text-title-md"
                aria-hidden="true"
              >
                delete_sweep
              </span>
            </button>
            <button
              type="button"
              onClick={handleSave}
              aria-label="Guardar"
              className="min-w-[40px] min-h-[40px] rounded-md bg-light-primary text-light-on-primary flex items-center justify-center hover:opacity-95"
            >
              <span
                className="material-symbols-outlined text-title-md"
                aria-hidden="true"
              >
                bookmark_added
              </span>
            </button>
          </div>
        </div>

        <button
          type="button"
          onClick={() => onNavigate('actividades')}
          className="w-full max-w-md mx-auto py-3 min-h-[44px] rounded-full bg-light-tertiary text-light-on-tertiary font-label text-label-lg flex items-center justify-center gap-2 shadow-sm hover:opacity-95"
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
