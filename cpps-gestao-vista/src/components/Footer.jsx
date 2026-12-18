/*
 * CPPS · Gestão à Vista — SMS Porto Alegre
 * Autoria: Artemísia de Medeiros Burgos
 * © 2026 — Todos os direitos autorais preservados.
 */

const LABELS = {
  agenda: "Agenda",
  ausencias: "Ausências",
  politicas: "17 Políticas",
  organograma: "Organograma",
  mural: "Mural"
};

export default function Footer({ views = [], activeView = 0, onSelectView, onOpenAdmin }) {
  return (
    <footer className="inst-footer">
      <div className="ticker-text">
        Tecla <strong>E</strong>: Modo Gestão · Tecla <strong>M</strong> ou 3 cliques no relógio: Recado interno · CPPS · SMS Porto Alegre © 2026
      </div>

      <div className="view-nav">
        {views.map((view, idx) => (
          <button
            key={view}
            type="button"
            className={`nav-pill ${activeView === idx ? "active" : ""}`}
            onClick={() => onSelectView(idx)}
          >
            {LABELS[view] || view}
          </button>
        ))}
        <button type="button" className="nav-pill" onClick={onOpenAdmin}>
          Editar (E)
        </button>
      </div>
    </footer>
  );
}
