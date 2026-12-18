/*
 * CPPS · Gestão à Vista — SMS Porto Alegre
 * Autoria: Artemísia de Medeiros Burgos
 * © 2026 — Todos os direitos autorais preservados.
 */

export default function MuralView({ mural, birthdays, poll }) {
  const totalVotes = poll.options.reduce((s, o) => s + o.votes, 0) || 1;

  return (
    <>
      <div className="section-head">
        <h2>Mural Institucional e Marcos</h2>
        <span className="section-meta">Comunicação interna</span>
      </div>

      <div className="mural-grid">
        <div className="mural-list">
          {!mural.length ? (
            <div className="empty-state">Sem comunicados ativos.</div>
          ) : (
            mural.map((m) => (
              <article key={m.id} className="mural-card">
                <span className="tag tag-amber">{m.type}</span>
                <h3>{m.title}</h3>
                <p>{m.text}</p>
              </article>
            ))
          )}
        </div>

        <div className="mural-side">
          <div className="side-box">
            <h3>Marcos do Mês</h3>
            {birthdays.map((b, idx) => (
              <div key={idx} className="bday-item">
                <span>{b.name}</span>
                <span className="tag tag-slate">{b.date}</span>
              </div>
            ))}
          </div>

          <div className="side-box">
            <h3>{poll.question}</h3>
            {poll.options.map((o, idx) => {
              const pct = Math.round((o.votes / totalVotes) * 100);
              return (
                <div key={idx} className="poll-option">
                  <div className="poll-head">
                    <span>{o.label}</span>
                    <span>{pct}%</span>
                  </div>
                  <div className="poll-bar">
                    <div className="poll-fill" style={{ width: `${pct}%` }} />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </>
  );
}
