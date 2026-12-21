/*
 * CPPS · Gestão à Vista — SMS Porto Alegre
 * Autoria: Artemísia de Medeiros Burgos
 * © 2026 — Todos os direitos autorais preservados.
 */

import { useCallback, useEffect, useState } from "react";
import { DEFAULT_STATE, STORAGE_KEY, ROTATION_SECONDS } from "./data/defaultState";
import { supabase } from "./lib/supabase";
import Header from "./components/Header";
import KpiStrip from "./components/KpiStrip";
import Footer from "./components/Footer";
import MemeToast from "./components/MemeToast";
import MusicPlayer from "./components/MusicPlayer";
import AdminModal from "./components/AdminModal";
import PinModal from "./components/PinModal";
import AgendaView from "./components/Views/AgendaView";
import AusenciasView from "./components/Views/AusenciasView";
import PoliticasView from "./components/Views/PoliticasView";
import OrganogramaView from "./components/Views/OrganogramaView";
import MuralView from "./components/Views/MuralView";

const VIEWS = ["agenda", "ausencias", "politicas", "organograma", "mural"];
const ADMIN_PIN = "2112";

function normalizeState(parsed) {
  return {
    ...DEFAULT_STATE,
    ...parsed,
    theme: parsed?.theme || "natal",
    coffeeBy: parsed?.coffeeBy || "",
    coffeeTime: parsed?.coffeeTime || "",
    memes:
      Array.isArray(parsed?.memes) && parsed.memes.length > 0
        ? parsed.memes
        : DEFAULT_STATE.memes || [],
    equipe:
      Array.isArray(parsed?.equipe) && parsed.equipe.length > 0
        ? parsed.equipe
        : DEFAULT_STATE.equipe || [],
    music: parsed?.music
      ? { ...DEFAULT_STATE.music, ...parsed.music }
      : DEFAULT_STATE.music,
    politicas:
      Array.isArray(parsed?.politicas) && parsed.politicas.length > 0
        ? parsed.politicas
        : DEFAULT_STATE.politicas || []
  };
}

function loadLocalState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return normalizeState(DEFAULT_STATE);
    return normalizeState(JSON.parse(raw));
  } catch {
    return normalizeState(DEFAULT_STATE);
  }
}

export default function App() {
  const [state, setState] = useState(loadLocalState);
  const [activeView, setActiveView] = useState(0);
  const [progress, setProgress] = useState(0);
  const [paused, setPaused] = useState(false);
  const [pinOpen, setPinOpen] = useState(false);
  const [adminOpen, setAdminOpen] = useState(false);
  const [memeMsg, setMemeMsg] = useState("");
  const [onlineStatus, setOnlineStatus] = useState(supabase ? "syncing" : "local");
  const [lastSync, setLastSync] = useState(() =>
    new Date().toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" })
  );

  const loadRemote = useCallback(async () => {
    if (!supabase) {
      setOnlineStatus("local");
      return;
    }

    const { data, error } = await supabase
      .from("cpps_state")
      .select("data, updated_at")
      .eq("id", "main")
      .maybeSingle();

    if (error) {
      setOnlineStatus("local");
      return;
    }

    setOnlineStatus("online");
    if (data?.data && Object.keys(data.data).length > 0) {
      const merged = normalizeState(data.data);
      setState(merged);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(merged));
      setLastSync(
        new Date(data.updated_at || Date.now()).toLocaleTimeString("pt-BR", {
          hour: "2-digit",
          minute: "2-digit"
        })
      );
    }
  }, []);

  useEffect(() => {
    document.body.dataset.theme = state.theme || "natal";
  }, [state.theme]);

  useEffect(() => {
    if (!supabase) {
      setOnlineStatus("local");
      return;
    }

    loadRemote();

    const channel = supabase
      .channel("cpps_state_changes")
      .on(
        "postgres_changes",
        { event: "*", schema: "public", table: "cpps_state", filter: "id=eq.main" },
        (payload) => {
          if (payload.new?.data) {
            const merged = normalizeState(payload.new.data);
            setState(merged);
            localStorage.setItem(STORAGE_KEY, JSON.stringify(merged));
            setOnlineStatus("online");
            setLastSync(
              new Date(payload.new.updated_at || Date.now()).toLocaleTimeString("pt-BR", {
                hour: "2-digit",
                minute: "2-digit"
              })
            );
          }
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, [loadRemote]);

  useEffect(() => {
    if (!supabase) return;
    const id = setInterval(() => {
      loadRemote();
    }, 30000);

    return () => clearInterval(id);
  }, [loadRemote]);

  const handleSave = async (nextState) => {
    const normalized = normalizeState(nextState);
    setState(normalized);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(normalized));
    setLastSync(
      new Date().toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" })
    );

    if (supabase) {
      const { error } = await supabase.from("cpps_state").upsert({
        id: "main",
        data: normalized,
        updated_at: new Date().toISOString()
      });
      setOnlineStatus(error ? "local" : "online");
    }
  };

  const triggerMeme = () => {
    const list = state.memes || [];
    if (!list.length) return;
    const picked = list[Math.floor(Math.random() * list.length)];
    setMemeMsg(picked);
    setTimeout(() => setMemeMsg(""), 5500);
  };

  const requestAdmin = () => {
    if (adminOpen) {
      setAdminOpen(false);
    } else {
      loadRemote();
      setPinOpen(true);
    }
  };

  useEffect(() => {
    if (adminOpen || pinOpen || paused) return;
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
  }, [adminOpen, pinOpen, paused, activeView]);

  useEffect(() => {
    const onKeyDown = (e) => {
      const tag = document.activeElement?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;

      if (e.key === "e" || e.key === "E") {
        requestAdmin();
      } else if (e.key === "m" || e.key === "M") {
        triggerMeme();
      } else if (e.key === " ") {
        e.preventDefault();
        setPaused((p) => !p);
      } else if (e.key === "Escape") {
        setAdminOpen(false);
        setPinOpen(false);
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
    <div className={`app-shell theme-${state.theme || "natal"}`}>
      <div className="rotation-track">
        <div
          className="rotation-fill"
          style={{ width: `${progress}%`, opacity: paused ? 0.45 : 1 }}
        />
      </div>

      <Header
        coffee={state.coffee}
        coffeeBy={state.coffeeBy}
        coffeeTime={state.coffeeTime}
        lastSync={lastSync}
        onlineStatus={onlineStatus}
        onTriggerMeme={triggerMeme}
      />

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
            onOpenAdmin={requestAdmin}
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
        paused={paused}
        onTogglePause={() => setPaused((p) => !p)}
        onSelectView={handleSelectView}
        onOpenAdmin={requestAdmin}
      />

      <MemeToast message={memeMsg} />
      <MusicPlayer music={state.music} />

      <PinModal
        open={pinOpen}
        expectedPin={ADMIN_PIN}
        onSuccess={() => {
          loadRemote();
          setPinOpen(false);
          setAdminOpen(true);
        }}
        onClose={() => setPinOpen(false)}
      />

      <AdminModal
        open={adminOpen}
        state={state}
        onSave={handleSave}
        onClose={() => setAdminOpen(false)}
      />
    </div>
  );
}
