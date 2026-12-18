/*
 * CPPS · Gestão à Vista — SMS Porto Alegre
 * Autoria: Artemísia de Medeiros Burgos
 * © 2026 — Todos os direitos autorais preservados.
 */

export default function AgendaView({ agenda }) {
  const [first, ...rest] = agenda;

  return (
    <>
      <div className="section-head">
        <h2>Agenda Institucional</h2>
        <span className="section-meta">{agenda.length} compromissos registrados</span>
      </div>

      <div className="agenda-grid">
        {!agenda.length ? (
          <div className="empty-state">Nenhum compromisso institucional cadastrado.</div>
        ) : (
          <>
            <div className="agenda-featured">
              <div>
                <span className="tag tag-amber">{first.status}</span>
                <div className="featured-time">{first.time}</div>
                <div className="featured-title">{first.title}</div>
              </div>
              <div className="featured-details">
                <div className="detail-item">
                  <span>Responsável</span>
                  <strong>{first.owner || "CPPS"}</strong>
                </div>
                <div className="detail-item">
                  <span>Local</span>
                  <strong>{first.local || "CPPS"}</strong>
                </div>
              </div>
            </div>

            <div className="agenda-list">
              {rest.length ? (
                rest.map((ev) => (
                  <div key={ev.id} className="agenda-row">
                    <div className="agenda-row-time">
                      {ev.time}
                      <small>{ev.date}</small>
                    </div>
                    <div>
                      <div className="agenda-row-title">{ev.title}</div>
                      <div className="agenda-row-sub">{ev.owner || "CPPS"}</div>
                    </div>
                    <div className="agenda-row-local">{ev.local || "—"}</div>
                    <span
                      className={`tag ${
                        ev.status === "Em andamento" ? "tag-amber" : "tag-blue"
                      }`}
                    >
                      {ev.status}
                    </span>
                  </div>
                ))
              ) : (
                <div className="empty-state">Sem outros compromissos na lista.</div>
              )}
            </div>
          </>
        )}
      </div>
    </>
  );
}
