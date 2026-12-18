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
import AdminModal from "./components/AdminModal";
import AgendaView from "./components/Views/AgendaView";
import AusenciasView from "./components/Views/AusenciasView";
import PoliticasView from "./components/Views/PoliticasView";
import MuralView from "./components/Views/MuralView";
import MusicPlayer from "./components/MusicPlayer";


export default function App() {
  const [state, setState] = useState(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? { ...structuredClone(DEFAULT_STATE), ...JSON.parse(raw) } : structuredClone(DEFAULT_STATE);
    } catch {
      return structuredClone(DEFAULT_STATE);
    }
  });

  const [currentView, setCurrentView] = useState(0);
  const [currentPolicy, setCurrentPolicy] = useState(0);
  const [paused, setPaused] = useState(false);
  const [elapsed, setElapsed] = useState(0);
  const [adminOpen, setAdminOpen] = useState(false);
  const [memeMsg, setMemeMsg] = useState("");
  const [lastSync, setLastSync] = useState(
    new Date().toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" })
  );

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    setLastSync(new Date().toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" }));
  }, [state]);

  const showMeme = () => {
    if (!state.memes.length) return;
    const msg = state.memes[Math.floor(Math.random() * state.memes.length)];
    setMemeMsg(msg);
    setTimeout(() => setMemeMsg(""), 5500);
  };

  useEffect(() => {
    const onKeyDown = (e) => {
      if (["INPUT", "TEXTAREA", "SELECT"].includes(e.target.tagName)) return;
      const key = e.key.toLowerCase();
      if (key === "e") setAdminOpen((v) => !v);
      else if (key === "m") showMeme();
      else if (e.key === "ArrowRight") {
        setCurrentView((v) => (v + 1) % 4);
        setElapsed(0);
      } else if (e.key === "ArrowLeft") {
        setCurrentView((v) => (v + 3) % 4);
        setElapsed(0);
      } else if (e.key === " ") {
        e.preventDefault();
        setPaused((p) => !p);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [state.memes]);

  useEffect(() => {
    if (paused || adminOpen) return;
    const timer = setInterval(() => {
      setElapsed((prev) => {
        const next = prev + 0.25;
        if (next >= ROTATION_SECONDS) {
          if (currentView === 2) {
            setCurrentPolicy((p) => (p + 1) % state.politicas.length);
          }
          setCurrentView((v) => (v + 1) % 4);
          return 0;
        }
        return next;
      });
    }, 250);
    return () => clearInterval(timer);
  }, [paused, adminOpen, currentView, state.politicas.length]);

  const progress = Math.min(100, (elapsed / ROTATION_SECONDS) * 100);

  return (
    <>
      <div className="rotation-track">
        <div className="rotation-fill" style={{ width: `${progress}%` }} />
      </div>

      <div className="app-shell">
        <Header coffee={state.coffee} lastSync={lastSync} onTriggerMeme={showMeme} />
        <KpiStrip state={state} />

        <main className="stage">
          <div className={`view-panel ${currentView === 0 ? "active" : ""}`}>
            <AgendaView agenda={state.agenda} />
          </div>
          <div className={`view-panel ${currentView === 1 ? "active" : ""}`}>
            <AusenciasView ausencias={state.ausencias} />
          </div>
          <div className={`view-panel ${currentView === 2 ? "active" : ""}`}>
            <PoliticasView
              politicas={state.politicas}
              currentPolicy={currentPolicy}
              onSelectPolicy={setCurrentPolicy}
            />
          </div>
          <div className={`view-panel ${currentView === 3 ? "active" : ""}`}>
            <MuralView
              mural={state.mural}
              birthdays={state.birthdays}
              poll={state.poll}
            />
          </div>
        </main>

        <Footer
          ausencias={state.ausencias}
          currentView={currentView}
          paused={paused}
          onGoToView={(i) => {
            setCurrentView(i);
            setElapsed(0);
          }}
          onTogglePause={() => setPaused((p) => !p)}
          onOpenAdmin={() => setAdminOpen(true)}
        />
      </div>

      <MemeToast message={memeMsg} />
       <MusicPlayer music={state.music} />

      {adminOpen && (
        <AdminModal
          state={state}
          setState={setState}
          onReset={() => {
            if (confirm("Restaurar os dados de exemplo?")) {
              setState(structuredClone(DEFAULT_STATE));
            }
          }}
          onClose={() => setAdminOpen(false)}
        />
      )}
    </>
  );
}
