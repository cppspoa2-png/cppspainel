/*
 * CPPS · Gestão à Vista — SMS Porto Alegre
 * Autoria: Artemísia de Medeiros Burgos
 * © 2026 — Todos os direitos autorais preservados.
 */

function getTypeClasses(type) {
  const t = type.toLowerCase();
  if (t.includes("campo")) return ["type-campo", "tag-blue"];
  if (t.includes("férias") || t.includes("ferias")) return ["type-ferias", "tag-amber"];
  if (t.includes("folga")) return ["type-folga", "tag-green"];
  if (t.includes("tele")) return ["type-tele", "tag-violet"];
  return ["type-outros", "tag-slate"];
}

export default function AusenciasView({ ausencias }) {
  const sorted = [...ausencias].sort((a, b) => Number(b.today) - Number(a.today));

  return (
    <>
      <div className="section-head">
        <h2>Ausências e Escalas da Equipe</h2>
        <span className="section-meta">
          Somente categoria administrativa · Sem dados clínicos
        </span>
      </div>

      <div className="ausencias-grid">
        {!sorted.length ? (
          <div className="empty-state">Nenhuma ausência registrada para o período.</div>
        ) : (
          sorted.map((u) => {
            const [cardCls, tagCls] = getTypeClasses(u.type);
            return (
              <article
                key={u.id}
                className={`person-card ${cardCls} ${u.today ? "today" : ""}`}
              >
                <div className="person-top">
                  <div>
                    <div className="person-name">{u.name}</div>
                    <div className="person-team">{u.team}</div>
                  </div>
                  <span className={`tag ${tagCls}`}>{u.type}</span>
                </div>
                <div className="person-note">
                  {u.note || "Sem observação adicional."}
                </div>
                <div className="person-period">
                  <span>{u.period}</span>
                  <span
                    style={{
                      color: u.today ? "var(--accent-amber)" : "var(--text-muted)"
                    }}
                  >
                    {u.today ? "HOJE" : "PRÓXIMA"}
                  </span>
                </div>
              </article>
            );
          })
        )}
      </div>
    </>
  );
}
