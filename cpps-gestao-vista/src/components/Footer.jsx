/*
 * CPPS · Gestão à Vista — SMS Porto Alegre
 * Autoria: Artemísia de Medeiros Burgos
 * © 2026 — Todos os direitos autorais preservados.
 */

const VIEWS = ["1. Agenda", "2. Ausências", "3. Políticas", "4. Mural"];

export default function Footer({
  ausencias,
  currentView,
  paused,
  onGoToView,
  onTogglePause,
  onOpenAdmin
}) {
  const todayNames = ausencias
    .filter((u) => u.today)
    .map((u) => `${u.name} (${u.type})`);

  const ticker = todayNames.length
    ? `Hoje fora da sala / campo: ${todayNames.join("  ·  ")}`
    : "Toda a equipe prevista na base hoje.";

  return (
    <footer className="inst-footer">
      <div className="ticker-text">{ticker}</div>
      <div className="view-nav">
        {VIEWS.map((label, idx) => (
          <button
            key={label}
            className={`nav-pill ${currentView === idx ? "active" : ""}`}
            onClick={() => onGoToView(idx)}
          >
            {label}
          </button>
        ))}
        <button className="nav-pill" onClick={onTogglePause}>
          {paused ? "Retomar" : "Pausar"}
        </button>
        <button
          className="nav-pill"
          onClick={onOpenAdmin}
          title="Atalho: tecla E"
        >
          Gestão (E)
        </button>
      </div>
    </footer>
  );
}
