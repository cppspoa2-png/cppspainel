/*
 * CPPS · Gestão à Vista — SMS Porto Alegre
 * Autoria: Artemísia de Medeiros Burgos
 * © 2026 — Todos os direitos autorais preservados.
 */

import { useEffect, useState } from "react";
import { DEFAULT_STATE, STORAGE_KEY, ROTATION_SECONDS } from "./data/defaultState";
import Header from "./components/Header";
import KpiStrip from "./components/KpiStrip";
import Footer from "./components/Footer";
import MemeToast from "./components/MemeToast";
import MusicPlayer from "./components/MusicPlayer";
import AdminModal from "./components/AdminModal";
import AgendaView from "./components/Views/AgendaView";
import AusenciasView from "./components/Views/AusenciasView";
import PoliticasView from "./components/Views/PoliticasView";
import OrganogramaView from "./components/Views/OrganogramaView";
import MuralView from "./components/Views/MuralView";

const VIEWS = ["agenda", "ausencias", "politicas", "organograma", "mural"];

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_STATE;
    const parsed = JSON.parse(raw);
    return {
      ...DEFAULT_STATE,
      ...parsed,
      equipe:
        Array.isArray(parsed.equipe) && parsed.equipe.length > 0
          ? parsed.equipe
          : DEFAULT_STATE.equipe,
      music: parsed.music ? { ...DEFAULT_STATE.music, ...parsed.music } : DEFAULT_STATE.music,
      politicas:
        Array.isArray(parsed.politicas) && parsed.politicas.length > 0
          ? parsed.politicas
          : DEFAULT_STATE.politicas
    };
  } catch {
    return DEFAULT_STATE;
  }
}

export default function App() {
  const [state, setState] = useState(loadState);
  const [activeView, setActiveView] = useState(0);
  const [progress, setProgress] = useState(0);
  const [adminOpen, setAdminOpen] = useState(false);
  const [memeMsg, setMemeMsg] = useState("");
  const [lastSync, setLastSync] = useState(() =>
    new Date().toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" })
  );

  const handleSave = (nextState) => {
    setState(nextState);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(nextState));
    setLastSync(
      new Date().toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" })
    );
  };

  const triggerMeme = () => {
    const list = state.memes || DEFAULT_STATE.memes;
    if (!list.length) return;
    const picked = list[Math.floor(Math.random() * list.length)];
    setMemeMsg(picked);
    setTimeout(() => setMemeMsg(""), 5500);
  };

  useEffect(() => {
    if (adminOpen) return;
    const tickMs = 250;
    const step = (tickMs / (ROTATION_SECONDS * 1000)) * 100;

    const id = setInterval(() => {
      setProgress((prev) => {
        if (prev + step >= 100) {
          setActiveView((v) => (v + 1) % VIEWS.length);
          return 0;
        }
        return prev + step;
      });
    }, tickMs);

    return () => clearInterval(id);
  }, [adminOpen, activeView]);

  useEffect(() => {
    const onKeyDown = (e) => {
      const tag = document.activeElement?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;

      if (e.key === "e" || e.key === "E") {
        setAdminOpen((open) => !open);
      } else if (e.key === "m" || e.key === "M") {
        triggerMeme();
      } else if (e.key === "Escape") {
        setAdminOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  });

  const handleSelectView = (idx) => {
    setActiveView(idx);
    setProgress(0);
  };

  const currentView = VIEWS[activeView];

  return (
    <div className="app-shell">
      <div className="rotation-track">
        <div className="rotation-fill" style={{ width: `${progress}%` }} />
      </div>

      <Header coffee={state.coffee} lastSync={lastSync} onTriggerMeme={triggerMeme} />

      <KpiStrip state={state} />

      <main className="stage">
        {currentView === "agenda" && (
          <AgendaView active={true} agenda={state.agenda || []} />
        )}
        {currentView === "ausencias" && (
          <AusenciasView active={true} ausencias={state.ausencias || []} />
        )}
        {currentView === "politicas" && (
          <PoliticasView active={true} politicas={state.politicas || []} />
        )}
        {currentView === "organograma" && (
          <OrganogramaView
            active={true}
            equipe={state.equipe || []}
            onOpenAdmin={() => setAdminOpen(true)}
          />
        )}
        {currentView === "mural" && (
          <MuralView
            active={true}
            mural={state.mural || []}
            birthdays={state.birthdays || []}
            poll={state.poll}
          />
        )}
      </main>

      <Footer
        views={VIEWS}
        activeView={activeView}
        onSelectView={handleSelectView}
        onOpenAdmin={() => setAdminOpen(true)}
      />

      <MemeToast message={memeMsg} />
      <MusicPlayer music={state.music} />

      <AdminModal
        open={adminOpen}
        state={state}
        onSave={handleSave}
        onClose={() => setAdminOpen(false)}
      />
    </div>
  );
}
