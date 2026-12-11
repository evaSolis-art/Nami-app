import { FormEvent, useState } from 'react';
import { COMMUNITY_TIPS, NAMI_IMAGES } from '../data/initialData';
import { SafeImage } from '../components/SafeImage';
import { ChatMessage, ForumPost, TipKey } from '../types/nami';

interface ComunidadViewProps {
  posts: ForumPost[];
  onToggleLikePost: (postId: string) => void;
  onAddReply: (postId: string, text: string) => void;
  onOpenNewPost: () => void;
  chatMessages: ChatMessage[];
  onSendChatMessage: (text: string) => void;
  groupJoined: boolean;
  onToggleGroupJoin: () => void;
}

type CommunityFilter = 'foro' | 'chats' | 'profesionales';
type AccordionKey = 'consejos' | 'faq' | 'historias' | 'chats' | 'pro';

export function ComunidadView({
  posts,
  onToggleLikePost,
  onAddReply,
  onOpenNewPost,
  chatMessages,
  onSendChatMessage,
  groupJoined,
  onToggleGroupJoin,
}: ComunidadViewProps) {
  const [search, setSearch] = useState('');
  const [activePill, setActivePill] = useState<CommunityFilter>('foro');
  const [openAccs, setOpenAccs] = useState<Record<AccordionKey, boolean>>({
    consejos: false,
    faq: false,
    historias: false,
    chats: false,
    pro: false,
  });
  const [activeTip, setActiveTip] = useState<TipKey>('comida');
  const [chatInput, setChatInput] = useState('');
  const [expandedPostId, setExpandedPostId] = useState<string | null>(null);
  const [replyDraft, setReplyDraft] = useState('');

  const query = search.trim().toLowerCase();

  const toggleAccordion = (key: AccordionKey) => {
    setOpenAccs((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const handlePillSelect = (pill: CommunityFilter) => {
    setActivePill(pill);
    if (pill === 'chats') {
      setOpenAccs((prev) => ({ ...prev, chats: true }));
    } else if (pill === 'profesionales') {
      setOpenAccs((prev) => ({ ...prev, pro: true }));
    }
  };

  const handleChatSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmed = chatInput.trim();
    if (!trimmed) return;
    onSendChatMessage(trimmed);
    setChatInput('');
  };

  const handleReplySubmit = (e: FormEvent, postId: string) => {
    e.preventDefault();
    const trimmed = replyDraft.trim();
    if (!trimmed) return;
    onAddReply(postId, trimmed);
    setReplyDraft('');
  };

  const filteredPosts = posts.filter((post) => {
    if (!query) return true;
    return (
      post.author.toLowerCase().includes(query) ||
      post.content.toLowerCase().includes(query) ||
      (post.highlight || '').toLowerCase().includes(query) ||
      post.tag.toLowerCase().includes(query)
    );
  });

  const tipData = COMMUNITY_TIPS[activeTip];

  return (
    <section className="flex-1 px-4 py-4 pb-6 flex flex-col gap-4">
      {/* Search Bar */}
      <div className="relative flex items-center">
        <span
          aria-hidden="true"
          className="absolute left-3 text-light-on-surface-variant flex items-center"
        >
          <span className="material-symbols-outlined text-title-md">search</span>
        </span>
        <input
          type="search"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Buscar en foro, chats o consejos..."
          className="w-full rounded-full border border-light-outline-variant bg-light-surface-container-lowest pl-10 pr-4 py-3 font-body text-body-md focus:border-light-secondary focus:outline-none"
        />
      </div>

      {/* Category Filter Pills */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1">
        {(
          [
            { id: 'foro', label: 'Foro' },
            { id: 'chats', label: 'Chats' },
            { id: 'profesionales', label: 'Recomendaciones' },
          ] as const
        ).map((pill) => (
          <button
            key={pill.id}
            type="button"
            onClick={() => handlePillSelect(pill.id)}
            className={`shrink-0 px-4 py-2 min-h-[40px] rounded-full font-label text-label-md transition-colors whitespace-nowrap ${
              activePill === pill.id
                ? 'bg-light-secondary text-light-on-secondary'
                : 'bg-light-secondary-container text-light-on-secondary-container'
            }`}
          >
            {pill.label}
          </button>
        ))}
      </div>

      {/* Hero Banner */}
      <section className="bg-light-secondary-container rounded-xl p-4 flex items-center justify-between gap-3">
        <div className="flex flex-col gap-1">
          <h2 className="font-headline text-headline-md text-light-secondary">
            Conecta y Comparte
          </h2>
          <p className="font-body text-body-sm text-light-on-secondary-container text-pretty">
            Espacio seguro para familias, dudas y apoyo profesional.
          </p>
        </div>
        <div className="w-12 h-12 rounded-full bg-light-surface-container-lowest text-light-secondary flex items-center justify-center shrink-0">
          <span
            className="material-symbols-outlined text-headline-md"
            style={{ fontVariationSettings: "'FILL' 1" }}
            aria-hidden="true"
          >
            groups
          </span>
        </div>
      </section>

      <div className="grid grid-cols-1 gap-6 items-start">
        {/* Left Column: Forum & Groups */}
        <div className="flex flex-col gap-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span
                className="material-symbols-outlined text-light-secondary"
                aria-hidden="true"
              >
                forum
              </span>
              <h3 className="font-title text-title-lg text-light-on-surface">
                Foro
              </h3>
            </div>
            <button
              type="button"
              onClick={onOpenNewPost}
              className="inline-flex items-center gap-1 px-4 py-2 min-h-[40px] rounded-full bg-light-secondary text-light-on-secondary font-label text-label-md hover:opacity-95"
            >
              <span
                className="material-symbols-outlined text-label-lg"
                aria-hidden="true"
              >
                add
              </span>{' '}
              Publicar
            </button>
          </div>

          <div className="flex flex-col gap-3">
            {filteredPosts.length === 0 ? (
              <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-6 text-center">
                <p className="font-body text-body-md text-light-on-surface-variant">
                  No se encontraron publicaciones para "{search}".
                </p>
              </div>
            ) : (
              filteredPosts.map((post) => (
                <article
                  key={post.id}
                  className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-4 shadow-sm flex flex-col gap-3"
                >
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <SafeImage
                        src={post.avatar || NAMI_IMAGES.familia}
                        alt={post.author}
                        className="w-10 h-10 rounded-full object-cover"
                        fallbackText={post.author.slice(0, 2).toUpperCase()}
                      />
                      <div>
                        <p className="font-title text-title-sm text-light-on-surface">
                          {post.author}
                        </p>
                        <p className="font-body text-body-sm text-light-on-surface-variant">
                          {post.time}
                        </p>
                      </div>
                    </div>
                    <span className="px-3 py-1 rounded-full bg-light-secondary-container text-light-secondary font-label text-label-sm">
                      {post.tag}
                    </span>
                  </div>

                  <p className="font-body text-body-md text-light-on-surface">
                    {post.content}
                    {post.highlight && (
                      <strong className="text-light-secondary font-semibold">
                        {post.highlight}
                      </strong>
                    )}
                  </p>

                  <div className="flex items-center gap-4 text-light-on-surface-variant">
                    <button
                      type="button"
                      onClick={() =>
                        setExpandedPostId((prev) =>
                          prev === post.id ? null : post.id
                        )
                      }
                      className="flex items-center gap-1 hover:text-light-secondary min-h-[36px]"
                    >
                      <span
                        className="material-symbols-outlined text-title-md"
                        aria-hidden="true"
                      >
                        chat_bubble
                      </span>
                      <span className="tabular-nums font-body text-body-sm">
                        {post.repliesCount} respuestas
                      </span>
                    </button>
                    <button
                      type="button"
                      onClick={() => onToggleLikePost(post.id)}
                      className={`flex items-center gap-1 min-h-[36px] transition-colors ${
                        post.liked
                          ? 'text-light-error'
                          : 'hover:text-light-error'
                      }`}
                    >
                      <span
                        className="material-symbols-outlined text-title-md"
                        style={
                          post.liked
                            ? { fontVariationSettings: "'FILL' 1" }
                            : undefined
                        }
                        aria-hidden="true"
                      >
                        favorite
                      </span>
                      <span className="tabular-nums font-body text-body-sm">
                        {post.likes}
                      </span>
                    </button>
                  </div>

                  {expandedPostId === post.id && (
                    <div className="pt-3 border-t border-light-outline-variant flex flex-col gap-2">
                      {post.replies.map((rep) => (
                        <div
                          key={rep.id}
                          className="bg-light-surface-container-low rounded-md p-2.5 flex flex-col gap-0.5"
                        >
                          <div className="flex items-center justify-between">
                            <span className="font-title text-label-md text-light-on-surface">
                              {rep.author}
                            </span>
                            <span className="font-body text-body-sm text-light-on-surface-variant">
                              {rep.time}
                            </span>
                          </div>
                          <p className="font-body text-body-sm text-light-on-surface">
                            {rep.text}
                          </p>
                        </div>
                      ))}
                      <form
                        onSubmit={(e) => handleReplySubmit(e, post.id)}
                        className="flex items-center gap-2 pt-1"
                      >
                        <input
                          type="text"
                          value={replyDraft}
                          onChange={(e) => setReplyDraft(e.target.value)}
                          placeholder="Escribe una respuesta amable..."
                          className="flex-1 rounded-full border border-light-outline-variant bg-light-surface-container-low px-3 py-2 font-body text-body-sm focus:border-light-secondary focus:outline-none"
                        />
                        <button
                          type="submit"
                          className="px-3.5 py-2 rounded-full bg-light-secondary text-light-on-secondary font-label text-label-sm min-h-[36px]"
                        >
                          Responder
                        </button>
                      </form>
                    </div>
                  )}
                </article>
              ))
            )}
          </div>

          {/* Group Card */}
          <article className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-3.5 shadow-sm flex items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-md bg-light-primary-container text-light-primary flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined" aria-hidden="true">
                  groups
                </span>
              </div>
              <div>
                <h4 className="font-title text-title-sm text-light-on-surface">
                  Familias TEA 6 a 10 años
                </h4>
                <p className="font-body text-body-sm text-light-on-surface-variant">
                  {groupJoined ? '143 miembros' : '142 miembros'} · Activo hoy
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={onToggleGroupJoin}
              className={`px-3.5 py-1.5 min-h-[36px] rounded-full font-label text-label-md transition-colors whitespace-nowrap ${
                groupJoined
                  ? 'bg-success-soft text-success'
                  : 'bg-light-primary-container text-light-on-primary-container'
              }`}
            >
              {groupJoined ? 'Unido' : 'Unirme'}
            </button>
          </article>
        </div>

        {/* Accordions */}
        <div className="flex flex-col gap-3">
          {/* Consejos de usuarios */}
          <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg shadow-sm overflow-hidden">
            <button
              type="button"
              onClick={() => toggleAccordion('consejos')}
              className="w-full p-4 flex items-center justify-between gap-3 text-left"
            >
              <div className="flex items-center gap-3">
                <span className="w-10 h-10 rounded-md bg-light-primary-container text-light-primary flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined" aria-hidden="true">
                    lightbulb
                  </span>
                </span>
                <div>
                  <h4 className="font-title text-title-sm text-light-on-surface">
                    Consejos de usuarios
                  </h4>
                  <p className="font-body text-body-sm text-light-on-surface-variant">
                    Comida, hábitos, gustos y más
                  </p>
                </div>
              </div>
              <span
                className={`material-symbols-outlined text-light-on-surface-variant transition-transform ${
                  openAccs.consejos ? 'rotate-180' : ''
                }`}
                aria-hidden="true"
              >
                expand_more
              </span>
            </button>
            {openAccs.consejos && (
              <div className="px-4 pb-4 flex flex-col gap-3">
                <div className="flex flex-wrap gap-2">
                  {(Object.keys(COMMUNITY_TIPS) as TipKey[]).map((key) => (
                    <button
                      key={key}
                      type="button"
                      onClick={() => setActiveTip(key)}
                      className={`px-3 py-1 rounded-full font-label text-label-md min-h-[34px] ${
                        activeTip === key
                          ? 'bg-light-primary text-light-on-primary'
                          : 'bg-light-primary-container text-light-on-primary-container'
                      }`}
                    >
                      {COMMUNITY_TIPS[key].label}
                    </button>
                  ))}
                </div>
                <div className="bg-light-surface-container-low rounded-md p-3 flex flex-col gap-2">
                  <div className="flex items-center justify-between">
                    <span className="px-2 py-0.5 rounded-full bg-warning-soft text-warning font-label text-label-sm">
                      {tipData.badge}
                    </span>
                    <span className="font-body text-body-sm text-light-on-surface-variant">
                      {tipData.author}
                    </span>
                  </div>
                  <p className="font-body text-body-md text-light-on-surface">
                    {tipData.text}
                  </p>
                </div>
              </div>
            )}
          </div>

          {/* Preguntas frecuentes */}
          <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg shadow-sm overflow-hidden">
            <button
              type="button"
              onClick={() => toggleAccordion('faq')}
              className="w-full p-4 flex items-center justify-between gap-3 text-left"
            >
              <div className="flex items-center gap-3">
                <span className="w-10 h-10 rounded-md bg-light-secondary-container text-light-secondary flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined" aria-hidden="true">
                    help
                  </span>
                </span>
                <div>
                  <h4 className="font-title text-title-sm text-light-on-surface">
                    Preguntas frecuentes
                  </h4>
                  <p className="font-body text-body-sm text-light-on-surface-variant">
                    Dudas comunes de familias
                  </p>
                </div>
              </div>
              <span
                className={`material-symbols-outlined text-light-on-surface-variant transition-transform ${
                  openAccs.faq ? 'rotate-180' : ''
                }`}
                aria-hidden="true"
              >
                expand_more
              </span>
            </button>
            {openAccs.faq && (
              <div className="px-4 pb-4 flex flex-col gap-2">
                <h5 className="font-title text-title-sm text-light-on-surface">
                  ¿Cómo anticipar cambios de rutina sin generar ansiedad?
                </h5>
                <p className="font-body text-body-md text-light-on-surface-variant">
                  Avísale con apoyos visuales o pictogramas al menos 15 minutos
                  antes, explicando qué actividad termina y cuál sigue de forma
                  concreta.
                </p>
              </div>
            )}
          </div>

          {/* Historias reales */}
          <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg shadow-sm overflow-hidden">
            <button
              type="button"
              onClick={() => toggleAccordion('historias')}
              className="w-full p-4 flex items-center justify-between gap-3 text-left"
            >
              <div className="flex items-center gap-3">
                <span className="w-10 h-10 rounded-md bg-light-secondary-container text-light-secondary flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined" aria-hidden="true">
                    menu_book
                  </span>
                </span>
                <div>
                  <h4 className="font-title text-title-sm text-light-on-surface">
                    Historias reales
                  </h4>
                  <p className="font-body text-body-sm text-light-on-surface-variant">
                    Experiencias de otras familias
                  </p>
                </div>
              </div>
              <span
                className={`material-symbols-outlined text-light-on-surface-variant transition-transform ${
                  openAccs.historias ? 'rotate-180' : ''
                }`}
                aria-hidden="true"
              >
                expand_more
              </span>
            </button>
            {openAccs.historias && (
              <div className="px-4 pb-4">
                <div className="bg-light-secondary-container rounded-md p-3 flex flex-col gap-1">
                  <h5 className="font-title text-title-sm text-light-secondary">
                    El primer día de cole sin lágrimas
                  </h5>
                  <p className="font-body text-body-md text-light-on-surface">
                    “Visitamos el aula vacía tres días antes y sacamos fotos de
                    su pupitre. Cuando llegó el lunes, ya sentía el lugar como
                    propio.”
                  </p>
                  <span className="font-body text-body-sm text-light-on-surface-variant">
                    — Sofía M., mamá de Mateo (8 años)
                  </span>
                </div>
              </div>
            )}
          </div>

          {/* Chats */}
          <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg shadow-sm overflow-hidden">
            <button
              type="button"
              onClick={() => toggleAccordion('chats')}
              className="w-full p-4 flex items-center justify-between gap-3 text-left"
            >
              <div className="flex items-center gap-3">
                <span className="w-10 h-10 rounded-md bg-light-primary-container text-light-primary flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined" aria-hidden="true">
                    chat
                  </span>
                </span>
                <div>
                  <h4 className="font-title text-title-sm text-light-on-surface">
                    Chats
                  </h4>
                  <p className="font-body text-body-sm text-light-on-surface-variant">
                    4 conversaciones · 3 mensajes sin leer
                  </p>
                </div>
              </div>
              <span
                className={`material-symbols-outlined text-light-on-surface-variant transition-transform ${
                  openAccs.chats ? 'rotate-180' : ''
                }`}
                aria-hidden="true"
              >
                expand_more
              </span>
            </button>
            {openAccs.chats && (
              <div className="px-4 pb-4 flex flex-col gap-3">
                <div className="bg-light-surface-container-low rounded-lg p-3 flex flex-col gap-2 border border-light-outline-variant">
                  <div className="flex items-center justify-between">
                    <span className="font-label text-label-md text-light-on-surface">
                      Rutinas y Pictogramas · 18 familias
                    </span>
                    <span className="font-label text-label-sm text-success">
                      En línea
                    </span>
                  </div>
                  <div className="flex flex-col gap-2 max-h-44 overflow-y-auto">
                    {chatMessages.map((msg) => (
                      <div
                        key={msg.id}
                        className={`rounded-md p-2 max-w-[85%] ${
                          msg.isOwn
                            ? 'bg-light-primary text-light-on-primary self-end'
                            : 'bg-light-surface-container-lowest border border-light-outline-variant self-start'
                        }`}
                      >
                        {!msg.isOwn && (
                          <p className="font-label text-label-sm text-light-secondary">
                            {msg.sender}
                          </p>
                        )}
                        <p className="font-body text-body-sm">{msg.text}</p>
                      </div>
                    ))}
                  </div>
                  <form
                    onSubmit={handleChatSubmit}
                    className="flex items-center gap-2"
                  >
                    <input
                      type="text"
                      value={chatInput}
                      onChange={(e) => setChatInput(e.target.value)}
                      placeholder="Escribir un mensaje rápido..."
                      className="flex-1 rounded-full border border-light-outline-variant bg-light-surface-container-lowest px-3 py-2 font-body text-body-sm focus:border-light-primary focus:outline-none"
                    />
                    <button
                      type="submit"
                      aria-label="Enviar mensaje"
                      className="min-w-[40px] min-h-[40px] rounded-full bg-light-primary text-light-on-primary flex items-center justify-center shrink-0"
                    >
                      <span
                        className="material-symbols-outlined text-title-sm"
                        aria-hidden="true"
                      >
                        send
                      </span>
                    </button>
                  </form>
                </div>
              </div>
            )}
          </div>

          {/* Recomendaciones de profesionales */}
          <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg shadow-sm overflow-hidden">
            <button
              type="button"
              onClick={() => toggleAccordion('pro')}
              className="w-full p-4 flex items-center justify-between gap-3 text-left"
            >
              <div className="flex items-center gap-3">
                <span className="w-10 h-10 rounded-md bg-light-primary-container text-light-primary flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined" aria-hidden="true">
                    badge
                  </span>
                </span>
                <div>
                  <h4 className="font-title text-title-sm text-light-on-surface">
                    Recomendaciones de profesionales
                  </h4>
                  <p className="font-body text-body-sm text-light-on-surface-variant">
                    Guías de especialistas verificados
                  </p>
                </div>
              </div>
              <span
                className={`material-symbols-outlined text-light-on-surface-variant transition-transform ${
                  openAccs.pro ? 'rotate-180' : ''
                }`}
                aria-hidden="true"
              >
                expand_more
              </span>
            </button>
            {openAccs.pro && (
              <div className="px-4 pb-4">
                <div className="p-3 rounded-md bg-light-primary-container/40 border border-light-primary-container flex flex-col gap-1">
                  <p className="font-title text-title-sm text-light-primary">
                    Lic. Sofía Benítez · Terapia Ocupacional
                  </p>
                  <p className="font-body text-body-sm text-light-on-surface">
                    “Crea un rincón de calma con luz cálida y auriculares suaves
                    para momentos de sobrecarga sensorial.”
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
