import { FormEvent, useState } from 'react';
import { NAMI_IMAGES } from '../data/initialData';
import { SafeImage } from '../components/SafeImage';

interface BienvenidoViewProps {
  onLogin: () => void;
}

export function BienvenidoView({ onLogin }: BienvenidoViewProps) {
  const [email, setEmail] = useState('ejemplo@nami.com');
  const [password, setPassword] = useState('nami12345');
  const [showPassword, setShowPassword] = useState(false);
  const [mode, setMode] = useState<'login' | 'register' | 'forgot'>('login');
  const [feedback, setFeedback] = useState<string | null>(null);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (mode === 'forgot') {
      setFeedback(
        `Enviamos un enlace de recuperación a ${email || 'tu correo'}.`
      );
      return;
    }
    if (mode === 'register') {
      setFeedback('¡Cuenta creada para Familia Cardoso! Entrando a tu espacio...');
      setTimeout(() => onLogin(), 600);
      return;
    }
    onLogin();
  };

  return (
    <section className="flex-1 flex flex-col justify-between px-4 py-6 w-full">
      <div className="flex-1 flex flex-col justify-center">
        <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-xl p-6 shadow-sm flex flex-col gap-5">
          <div className="flex flex-col items-center text-center gap-2">
            <SafeImage
              src={NAMI_IMAGES.mascotLogo}
              alt="Mascota y logo de Nami"
              className="w-36 h-36 mx-auto object-contain rounded-lg"
              fallbackIcon="waves"
            />
            <h1 className="font-display text-display-lg-mobile text-nami-teal text-balance">
              {mode === 'register'
                ? 'Crear cuenta en Nami'
                : mode === 'forgot'
                ? 'Recuperar acceso'
                : 'Bienvenido a Nami'}
            </h1>
            <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
              Tu espacio de calma y organización.
            </p>
          </div>

          {feedback && (
            <div className="p-3 rounded-md bg-success-soft text-success font-body text-body-sm text-center">
              {feedback}
            </div>
          )}

          <form onSubmit={handleSubmit} className="flex flex-col gap-3" noValidate>
            <label className="flex flex-col gap-1">
              <span className="font-label text-label-md text-light-on-surface">
                Email o Usuario
              </span>
              <div className="relative flex items-center">
                <span
                  aria-hidden="true"
                  className="absolute left-3 text-light-on-surface-variant flex items-center"
                >
                  <span className="material-symbols-outlined text-title-md">
                    person
                  </span>
                </span>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="ejemplo@nami.com"
                  className="w-full rounded-md border border-light-outline-variant bg-light-surface-container-low pl-10 pr-4 py-3 font-body text-body-md text-light-on-surface focus:border-light-primary focus:bg-light-surface-container-lowest focus:ring-1 focus:ring-light-primary focus:outline-none"
                />
              </div>
            </label>

            {mode !== 'forgot' && (
              <div className="flex flex-col gap-1">
                <label
                  htmlFor="login-password"
                  className="font-label text-label-md text-light-on-surface"
                >
                  Contraseña
                </label>
                <div className="relative flex items-center">
                  <span
                    aria-hidden="true"
                    className="absolute left-3 text-light-on-surface-variant flex items-center"
                  >
                    <span className="material-symbols-outlined text-title-md">
                      lock
                    </span>
                  </span>
                  <input
                    id="login-password"
                    type={showPassword ? 'text' : 'password'}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full rounded-md border border-light-outline-variant bg-light-surface-container-low pl-10 pr-11 py-3 font-body text-body-md text-light-on-surface focus:border-light-primary focus:bg-light-surface-container-lowest focus:ring-1 focus:ring-light-primary focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    aria-label="Mostrar u ocultar contraseña"
                    className="absolute right-1 min-w-[44px] min-h-[44px] text-light-on-surface-variant hover:text-light-primary flex items-center justify-center"
                  >
                    <span
                      className="material-symbols-outlined text-title-md"
                      aria-hidden="true"
                    >
                      {showPassword ? 'visibility_off' : 'visibility'}
                    </span>
                  </button>
                </div>
                {mode === 'login' && (
                  <div className="flex justify-end pt-1">
                    <button
                      type="button"
                      onClick={() => {
                        setFeedback(null);
                        setMode('forgot');
                      }}
                      className="font-label text-label-md text-light-primary hover:underline py-1"
                    >
                      ¿Olvidaste tu contraseña?
                    </button>
                  </div>
                )}
              </div>
            )}

            <button
              type="submit"
              className="w-full inline-flex items-center justify-center bg-light-primary text-light-on-primary px-6 py-3 min-h-[44px] rounded-md shadow-sm hover:opacity-95 active:scale-[0.98] transition-transform"
            >
              <span className="font-label text-label-lg">
                {mode === 'forgot'
                  ? 'Enviar enlace'
                  : mode === 'register'
                  ? 'Crear cuenta'
                  : 'Acceder'}
              </span>
            </button>
          </form>

          {mode === 'login' ? (
            <>
              <div className="flex items-center gap-3">
                <div className="flex-1 h-px bg-light-outline-variant" />
                <span className="font-label text-label-sm text-light-on-surface-variant uppercase">
                  O accede con
                </span>
                <div className="flex-1 h-px bg-light-outline-variant" />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={onLogin}
                  className="flex items-center justify-center gap-2 py-3 px-3 min-h-[44px] rounded-md border border-light-outline-variant bg-light-surface-container-lowest hover:bg-light-surface-container-low transition-colors"
                >
                  <span className="font-title text-title-md text-light-on-surface">
                    Google
                  </span>
                </button>
                <button
                  type="button"
                  onClick={onLogin}
                  className="flex items-center justify-center gap-1.5 py-3 px-3 min-h-[44px] rounded-md border border-light-outline-variant bg-light-surface-container-lowest hover:bg-light-surface-container-low transition-colors"
                >
                  <span
                    className="material-symbols-outlined text-title-md text-light-on-surface"
                    aria-hidden="true"
                  >
                    phone_iphone
                  </span>
                  <span className="font-title text-title-md text-light-on-surface">
                    iOS
                  </span>
                </button>
              </div>

              <p className="text-center font-body text-body-md text-light-on-surface-variant">
                ¿No tienes cuenta?{' '}
                <button
                  type="button"
                  onClick={() => {
                    setFeedback(null);
                    setMode('register');
                  }}
                  className="font-label text-label-lg text-light-primary hover:underline ml-1"
                >
                  Regístrate
                </button>
              </p>
            </>
          ) : (
            <p className="text-center font-body text-body-md text-light-on-surface-variant">
              <button
                type="button"
                onClick={() => {
                  setFeedback(null);
                  setMode('login');
                }}
                className="font-label text-label-lg text-light-primary hover:underline"
              >
                Volver al inicio de sesión
              </button>
            </p>
          )}
        </div>
      </div>

      <footer className="pt-4 text-center">
        <p className="font-body text-body-sm text-light-on-surface-variant italic">
          "Dando vida a tus rutinas con amor y cuidado."
        </p>
      </footer>
    </section>
  );
}
