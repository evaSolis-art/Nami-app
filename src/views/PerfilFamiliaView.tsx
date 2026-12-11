import { NAMI_IMAGES } from '../data/initialData';
import { SafeImage } from '../components/SafeImage';
import { NamiPreferences, ViewId } from '../types/nami';

interface PerfilFamiliaViewProps {
  onNavigate: (view: ViewId) => void;
  preferences: NamiPreferences;
  onTogglePreference: (key: keyof NamiPreferences) => void;
}

export function PerfilFamiliaView({
  onNavigate,
  preferences,
  onTogglePreference,
}: PerfilFamiliaViewProps) {
  return (
    <section className="flex-1 px-4 py-4 pb-6 flex flex-col gap-6">
      <div>
        <h2 className="font-headline text-headline-lg text-nami-teal">
          Perfil Familiar
        </h2>
        <p className="font-body text-body-md text-light-on-surface-variant">
          Cuenta, configuración y asistencia de la familia
        </p>
      </div>

      {/* Switch to Child Profile */}
      <button
        type="button"
        onClick={() => onNavigate('perfil-lucas')}
        className="w-full text-left bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-4 shadow-sm flex items-center justify-between gap-3 hover:bg-light-primary-container/30 transition-colors"
      >
        <div className="flex items-center gap-3">
          <SafeImage
            src={NAMI_IMAGES.lucas}
            alt="Lucas"
            className="w-12 h-12 rounded-full object-cover border-2 border-light-primary-container shrink-0"
            fallbackText="LC"
          />
          <div>
            <p className="font-title text-title-sm text-light-on-surface">
              Cambiar a Perfil de Lucas
            </p>
            <p className="font-body text-body-sm text-light-on-surface-variant">
              Acceder a su espacio infantil
            </p>
          </div>
        </div>
        <div className="w-12 h-7 rounded-full bg-light-surface-container-high p-1 flex items-center shrink-0">
          <div className="w-5 h-5 rounded-full bg-light-surface-container-lowest shadow-sm" />
        </div>
      </button>

      <div className="grid grid-cols-1 gap-6 items-start">
        {/* Family Info */}
        <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg divide-y divide-light-outline-variant shadow-sm">
          <div className="p-3.5 flex items-center gap-3">
            <span className="w-10 h-10 rounded-md bg-light-primary-container text-light-primary flex items-center justify-center shrink-0">
              <span className="material-symbols-outlined" aria-hidden="true">
                family_restroom
              </span>
            </span>
            <div>
              <p className="font-body text-body-sm text-light-on-surface-variant">
                Grupo familiar
              </p>
              <p className="font-title text-title-sm text-light-on-surface">
                Laura y Martín Cardoso
              </p>
            </div>
          </div>

          <div className="p-3.5 flex items-center gap-3">
            <span className="w-10 h-10 rounded-md bg-light-primary-container text-light-primary flex items-center justify-center shrink-0">
              <span className="material-symbols-outlined" aria-hidden="true">
                sentiment_satisfied
              </span>
            </span>
            <div>
              <p className="font-body text-body-sm text-light-on-surface-variant">
                Perfil vinculado
              </p>
              <p className="font-title text-title-sm text-light-on-surface">
                Lucas Cardoso • 8 años
              </p>
            </div>
          </div>

          <div className="p-3.5 flex items-center gap-3">
            <span className="w-10 h-10 rounded-md bg-light-primary-container text-light-primary flex items-center justify-center shrink-0">
              <span className="material-symbols-outlined" aria-hidden="true">
                mail
              </span>
            </span>
            <div>
              <p className="font-body text-body-sm text-light-on-surface-variant">
                Correo de contacto
              </p>
              <p className="font-title text-title-sm text-light-on-surface">
                familia.cardoso@nami.com
              </p>
            </div>
          </div>
        </div>

        {/* Settings & Logout */}
        <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg divide-y divide-light-outline-variant shadow-sm">
          <label className="p-3.5 flex items-center justify-between gap-3 cursor-pointer min-h-[60px]">
            <div>
              <p className="font-title text-title-sm">Modo calma visual</p>
              <p className="font-body text-body-sm text-light-on-surface-variant">
                Reduce animaciones y contrastes
              </p>
            </div>
            <input
              type="checkbox"
              checked={preferences.calmVisualMode}
              onChange={() => onTogglePreference('calmVisualMode')}
              className="w-5 h-5 rounded text-light-primary border-light-outline-variant accent-light-primary cursor-pointer"
            />
          </label>

          <label className="p-3.5 flex items-center justify-between gap-3 cursor-pointer min-h-[60px]">
            <div>
              <p className="font-title text-title-sm">Sonidos suaves</p>
              <p className="font-body text-body-sm text-light-on-surface-variant">
                Tonos bajos en actividades
              </p>
            </div>
            <input
              type="checkbox"
              checked={preferences.softSounds}
              onChange={() => onTogglePreference('softSounds')}
              className="w-5 h-5 rounded text-light-primary border-light-outline-variant accent-light-primary cursor-pointer"
            />
          </label>

          <button
            type="button"
            onClick={() => onNavigate('bienvenido')}
            className="w-full text-left p-3.5 flex items-center justify-between hover:bg-light-surface-container-low min-h-[56px]"
          >
            <span className="font-title text-title-sm text-light-error">
              Cerrar sesión
            </span>
            <span
              className="material-symbols-outlined text-light-error"
              aria-hidden="true"
            >
              logout
            </span>
          </button>
        </div>
      </div>
    </section>
  );
}
