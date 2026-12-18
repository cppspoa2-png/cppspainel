/*
 * CPPS · Gestão à Vista — SMS Porto Alegre
 * Autoria: Artemísia de Medeiros Burgos
 * © 2026 — Todos os direitos autorais preservados.
 */

const GROUPS = [
  { key: "CPPS-DAPS", label: "Coordenação & Apoio (CPPS-DAPS)", accent: "tag-amber" },
  { key: "NEQ", label: "Núcleo de Equidade (NEQ)", accent: "tag-terra" },
  { key: "NPS", label: "Núcleo de Promoção da Saúde (NPS)", accent: "tag-green" },
  { key: "NAPE", label: "Núcleo de Atenção e Políticas Especiais (NAPE)", accent: "tag-blue" },
  { key: "NEQ/NAPE", label: "Atuação Integrada (NEQ/NAPE)", accent: "tag-violet" },
  { key: "PIMPIÁ", label: "PIMPIÁ · AE Santa Marta", accent: "tag-slate" }
];

export default function OrganogramaView({ active, equipe = [], onOpenAdmin }) {
  return (
    <section className={`view-panel ${active ? "active" : ""}`}>
      <div className="section-head">
        <h2>Organograma da Equipe</h2>
        <div className="section-meta" style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
          <span>{equipe.length} trabalhadores registrados</span>
          {onOpenAdmin && (
            <button className="btn" type="button" onClick={onOpenAdmin}>
              Editar (E)
            </button>
          )}
        </div>
      </div>

      {equipe.length === 0 ? (
        <div className="empty-state">
          Nenhum trabalhador cadastrado no organograma. Pressione <strong>E</strong> para adicionar.
        </div>
      ) : (
        <div className="org-tree">
          <div className="org-root-node">
            <span className="tag tag-amber">SMS Porto Alegre · DAPS</span>
            <strong>CPPS — Coordenação de Políticas Públicas de Saúde</strong>
          </div>

          <div className="org-connector" />

          <div className="org-columns">
            {GROUPS.map((g) => {
              const members = equipe.filter((p) => p.nucleus === g.key);
              if (!members.length) return null;
              return (
                <div key={g.key} className="org-col">
                  <div className="org-col-head">
                    <span className={`tag ${g.accent}`}>{g.key}</span>
                    <small>{members.length}</small>
                  </div>
                  <div className="org-col-title">{g.label}</div>

                  <div className="org-members">
                    {members.map((m) => (
                      <div key={m.id} className="org-person">
                        <strong>{m.name}</strong>
                        <span>
                          {m.role} · {m.ch}
                        </span>
                        {m.note && <em className="org-note">{m.note}</em>}
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </section>
  );
}
