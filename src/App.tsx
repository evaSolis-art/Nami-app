import { useEffect, useState } from 'react';
import { LayoutShell } from './components/LayoutShell';
import {
  MiniActivityModal,
  NewPostModal,
  NewTurnoModal,
  NotificationModal,
} from './components/Modals';
import {
  INITIAL_APPOINTMENTS,
  INITIAL_CHAT_MESSAGES,
  INITIAL_POSTS,
  INITIAL_ROUTINES,
  NAMI_IMAGES,
} from './data/initialData';
import {
  Appointment,
  ChatMessage,
  ForumPost,
  MiniActivityKind,
  NamiPreferences,
  RoutineItem,
  ViewId,
} from './types/nami';
import { playSoftChime } from './utils/sound';
import { ActividadesView } from './views/ActividadesView';
import { BienvenidoView } from './views/BienvenidoView';
import { ComunidadView } from './views/ComunidadView';
import { InicioView } from './views/InicioView';
import { OrganizacionView } from './views/OrganizacionView';
import { PasoAPasoView } from './views/PasoAPasoView';
import { PerfilFamiliaView } from './views/PerfilFamiliaView';
import { PerfilLucasView } from './views/PerfilLucasView';
import { PizarraView } from './views/PizarraView';
import { ProgresoView } from './views/ProgresoView';
import { RompecabezasView } from './views/RompecabezasView';

function readStored<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

export default function App() {
  const [currentView, setCurrentView] = useState<ViewId>('bienvenido');
  const [todayCompleted, setTodayCompleted] = useState<number>(() =>
    readStored('nami_today_done', 2)
  );
  const [appointments, setAppointments] = useState<Appointment[]>(() =>
    readStored('nami_appointments', INITIAL_APPOINTMENTS)
  );
  const [selectedDay, setSelectedDay] = useState<number>(12);
  const [pendingCount, setPendingCount] = useState<number>(() =>
    readStored('nami_pending_count', 12)
  );
  const [completedCount, setCompletedCount] = useState<number>(() =>
    readStored('nami_completed_count', 48)
  );

  const [posts, setPosts] = useState<ForumPost[]>(() =>
    readStored('nami_posts', INITIAL_POSTS).map((p) => {
      if (p.avatar && p.avatar.startsWith('http')) {
        if (p.id === 'post-maria') return { ...p, avatar: NAMI_IMAGES.maria };
        if (p.id === 'post-roberto')
          return { ...p, avatar: NAMI_IMAGES.roberto };
        return { ...p, avatar: NAMI_IMAGES.familia };
      }
      return p;
    })
  );
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>(() =>
    readStored('nami_chat_messages', INITIAL_CHAT_MESSAGES)
  );
  const [groupJoined, setGroupJoined] = useState<boolean>(() =>
    readStored('nami_group_joined', false)
  );

  const [routines, setRoutines] = useState<RoutineItem[]>(() =>
    readStored('nami_routines', INITIAL_ROUTINES)
  );
  const [selectedMoodId, setSelectedMoodId] = useState<string>(() =>
    readStored('nami_mood', 'feliz')
  );
  const [activitiesToday, setActivitiesToday] = useState<number>(() =>
    readStored('nami_activities_today', 4)
  );

  const [preferences, setPreferences] = useState<NamiPreferences>(() =>
    readStored('nami_preferences', {
      calmVisualMode: true,
      softSounds: true,
    })
  );

  const [unreadNotifications, setUnreadNotifications] = useState(1);
  const [notifOpen, setNotifOpen] = useState(false);
  const [postModalOpen, setPostModalOpen] = useState(false);
  const [turnoModalOpen, setTurnoModalOpen] = useState(false);
  const [miniActivity, setMiniActivity] = useState<MiniActivityKind | null>(
    null
  );

  useEffect(() => {
    localStorage.setItem('nami_today_done', JSON.stringify(todayCompleted));
  }, [todayCompleted]);

  useEffect(() => {
    localStorage.setItem('nami_appointments', JSON.stringify(appointments));
  }, [appointments]);

  useEffect(() => {
    localStorage.setItem('nami_pending_count', JSON.stringify(pendingCount));
    localStorage.setItem('nami_completed_count', JSON.stringify(completedCount));
  }, [pendingCount, completedCount]);

  useEffect(() => {
    localStorage.setItem('nami_posts', JSON.stringify(posts));
  }, [posts]);

  useEffect(() => {
    localStorage.setItem('nami_chat_messages', JSON.stringify(chatMessages));
  }, [chatMessages]);

  useEffect(() => {
    localStorage.setItem('nami_group_joined', JSON.stringify(groupJoined));
  }, [groupJoined]);

  useEffect(() => {
    localStorage.setItem('nami_routines', JSON.stringify(routines));
  }, [routines]);

  useEffect(() => {
    localStorage.setItem('nami_mood', JSON.stringify(selectedMoodId));
  }, [selectedMoodId]);

  useEffect(() => {
    localStorage.setItem(
      'nami_activities_today',
      JSON.stringify(activitiesToday)
    );
  }, [activitiesToday]);

  useEffect(() => {
    localStorage.setItem('nami_preferences', JSON.stringify(preferences));
    document.documentElement.classList.toggle(
      'calm-mode',
      preferences.calmVisualMode
    );
  }, [preferences]);

  const navigate = (view: ViewId) => {
    setCurrentView(view);
  };

  const handleConfirmAppointment = (id: string) => {
    let changed = false;
    setAppointments((prev) =>
      prev.map((a) => {
        if (a.id === id && a.status === 'confirmar') {
          changed = true;
          return { ...a, status: 'confirmado' };
        }
        return a;
      })
    );
    if (changed) {
      playSoftChime(preferences.softSounds);
      setPendingCount((c) => Math.max(0, c - 1));
      setCompletedCount((c) => c + 1);
    }
  };

  const handleDeleteAppointment = (id: string) => {
    const target = appointments.find((a) => a.id === id);
    setAppointments((prev) => prev.filter((a) => a.id !== id));
    if (target?.status === 'confirmar') {
      setPendingCount((c) => Math.max(0, c - 1));
    }
  };

  const handleSaveTurno = (
    title: string,
    schedule: string,
    dayNumber: number
  ) => {
    const newAppt: Appointment = {
      id: `turno-${Date.now()}`,
      category: 'Organización',
      title,
      schedule,
      dayNumber,
      status: 'confirmar',
    };
    setAppointments((prev) => [newAppt, ...prev]);
    setPendingCount((c) => c + 1);
    playSoftChime(preferences.softSounds);
  };

  const handleToggleLikePost = (postId: string) => {
    setPosts((prev) =>
      prev.map((p) =>
        p.id === postId
          ? {
              ...p,
              liked: !p.liked,
              likes: p.liked ? Math.max(0, p.likes - 1) : p.likes + 1,
            }
          : p
      )
    );
  };

  const handleAddPost = (text: string, tag: string) => {
    const created: ForumPost = {
      id: `post-${Date.now()}`,
      author: 'Familia Cardoso',
      avatar: NAMI_IMAGES.familia,
      time: 'Ahora',
      tag,
      content: text,
      repliesCount: 0,
      likes: 0,
      liked: false,
      replies: [],
    };
    setPosts((prev) => [created, ...prev]);
    playSoftChime(preferences.softSounds);
  };

  const handleAddReply = (postId: string, text: string) => {
    setPosts((prev) =>
      prev.map((p) =>
        p.id === postId
          ? {
              ...p,
              repliesCount: p.repliesCount + 1,
              replies: [
                ...p.replies,
                {
                  id: `rep-${Date.now()}`,
                  author: 'Familia Cardoso',
                  time: 'Ahora',
                  text,
                },
              ],
            }
          : p
      )
    );
    playSoftChime(preferences.softSounds);
  };

  const handleSendChat = (text: string) => {
    setChatMessages((prev) => [
      ...prev,
      {
        id: `chat-${Date.now()}`,
        sender: 'Familia Cardoso',
        text,
        isOwn: true,
      },
    ]);
  };

  const handleToggleRoutineDone = (id: string) => {
    setRoutines((prev) =>
      prev.map((r) => {
        if (r.id !== id) return r;
        const nextDone = !r.done;
        if (nextDone) playSoftChime(preferences.softSounds);
        return { ...r, done: nextDone };
      })
    );
  };

  const handleVoteRoutine = (id: string, vote: 'yes' | 'no') => {
    setRoutines((prev) =>
      prev.map((r) => (r.id === id ? { ...r, liked: vote } : r))
    );
    playSoftChime(preferences.softSounds);
  };

  const handleTogglePreference = (key: keyof NamiPreferences) => {
    setPreferences((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const featuredPost =
    posts.find((p) => p.id === 'post-roberto') || posts[0] || INITIAL_POSTS[1];

  const overlays = (
    <>
      <NotificationModal
        open={notifOpen}
        onClose={() => setNotifOpen(false)}
        onMarkRead={() => setUnreadNotifications(0)}
      />

      <NewPostModal
        open={postModalOpen}
        onClose={() => setPostModalOpen(false)}
        onSubmit={handleAddPost}
      />

      <NewTurnoModal
        open={turnoModalOpen}
        defaultDay={selectedDay}
        onClose={() => setTurnoModalOpen(false)}
        onSave={handleSaveTurno}
      />

      <MiniActivityModal
        kind={miniActivity}
        onClose={() => setMiniActivity(null)}
        onCompleteActivity={() => playSoftChime(preferences.softSounds)}
      />
    </>
  );

  const floatingAction =
    currentView === 'organizacion' ? (
      <button
        type="button"
        onClick={() => setTurnoModalOpen(true)}
        aria-label="Agregar nuevo turno"
        className="absolute bottom-20 md:bottom-24 right-4 z-30 w-14 h-14 rounded-full bg-light-tertiary text-light-on-tertiary shadow-md flex items-center justify-center hover:opacity-95 active:scale-95 transition-transform"
      >
        <span
          className="material-symbols-outlined text-headline-md"
          aria-hidden="true"
        >
          add
        </span>
      </button>
    ) : null;

  return (
    <LayoutShell
      currentView={currentView}
      onNavigate={navigate}
      onOpenNotifications={() => setNotifOpen(true)}
      unreadNotifications={unreadNotifications}
      calmVisualMode={preferences.calmVisualMode}
      floatingAction={floatingAction}
      overlays={overlays}
    >
      {currentView === 'bienvenido' && (
        <BienvenidoView onLogin={() => navigate('inicio')} />
      )}

      {currentView === 'inicio' && (
        <InicioView
          onNavigate={navigate}
          todayCompleted={todayCompleted}
          todayTotal={3}
          onToggleTodayActivity={() => {
            const next = todayCompleted === 2 ? 3 : 2;
            setTodayCompleted(next);
            if (next === 3) playSoftChime(preferences.softSounds);
          }}
          featuredPost={featuredPost}
          onToggleLikePost={handleToggleLikePost}
        />
      )}

      {currentView === 'organizacion' && (
        <OrganizacionView
          appointments={appointments}
          selectedDay={selectedDay}
          onSelectDay={setSelectedDay}
          onConfirmAppointment={handleConfirmAppointment}
          onDeleteAppointment={handleDeleteAppointment}
          pendingCount={pendingCount}
          completedCount={completedCount}
        />
      )}

        {currentView === 'comunidad' && (
          <ComunidadView
            posts={posts}
            onToggleLikePost={handleToggleLikePost}
            onAddReply={handleAddReply}
            onOpenNewPost={() => setPostModalOpen(true)}
            chatMessages={chatMessages}
            onSendChatMessage={handleSendChat}
            groupJoined={groupJoined}
            onToggleGroupJoin={() => setGroupJoined((prev) => !prev)}
          />
        )}

        {currentView === 'progreso' && (
          <ProgresoView activitiesToday={activitiesToday} />
        )}

        {currentView === 'perfil-familia' && (
          <PerfilFamiliaView
            onNavigate={navigate}
            preferences={preferences}
            onTogglePreference={handleTogglePreference}
          />
        )}

        {currentView === 'perfil-lucas' && (
          <PerfilLucasView
            routines={routines}
            onToggleRoutineDone={handleToggleRoutineDone}
            onVoteRoutine={handleVoteRoutine}
            selectedMoodId={selectedMoodId}
            onSelectMood={(id) => {
              setSelectedMoodId(id);
              playSoftChime(preferences.softSounds);
            }}
            onNavigate={navigate}
          />
        )}

        {currentView === 'actividades' && (
          <ActividadesView
            activitiesToday={activitiesToday}
            onNavigate={navigate}
            onOpenMini={(kind) => setMiniActivity(kind)}
          />
        )}

        {currentView === 'pizarra' && (
          <PizarraView
            onNavigate={navigate}
            onSaveDrawing={() => {
              playSoftChime(preferences.softSounds);
              setActivitiesToday((c) => Math.max(4, c + 1));
            }}
          />
        )}

        {currentView === 'rompecabezas' && (
          <RompecabezasView
            onNavigate={navigate}
            onPuzzleWin={() => {
              playSoftChime(preferences.softSounds);
              setActivitiesToday((c) => Math.max(4, c + 1));
            }}
          />
        )}

        {currentView === 'paso-a-paso' && (
          <PasoAPasoView
            onNavigate={navigate}
            onCompleteRoutineStep={() => playSoftChime(preferences.softSounds)}
          />
        )}
    </LayoutShell>
  );
}
