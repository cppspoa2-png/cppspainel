/*
 * CPPS · Gestão à Vista — SMS Porto Alegre
 * Autoria: Artemísia de Medeiros Burgos
 * © 2026 — Todos os direitos autorais preservados.
 */

function statusTag(status) {
  const s = status.toLowerCase();
  if (s.includes("evento")) return "tag-amber";
  if (s.includes("aguardando")) return "tag-blue";
  if (s.includes("respiro")) return "tag-terra";
  return "tag-green";
}

export default function PoliticasView({
  politicas,
  currentPolicy,
  onSelectPolicy
}) {
  const index = currentPolicy % politicas.length;
  const p = politicas[index];

  return (
    <>
      <div className="section-head">
        <h2>Vitrine das 17 Políticas</h2>
        <div className="policy-dots">
          {politicas.map((item, idx) => (
            <span
              key={item.id}
              className={`policy-dot ${idx === index ? "active" : ""}`}
              onClick={() => onSelectPolicy(idx)}
              title={item.name}
            />
          ))}
        </div>
      </div>

      <div className="policy-stage">
        <div className="policy-card-main">
          <div>
            <div style={{ display: "flex", gap: "0.5rem", alignItems: "center" }}>
              <span className="tag tag-amber">{p.nucleus}</span>
              <span className={`tag ${statusTag(p.status)}`}>{p.status}</span>
            </div>
            <h3 className="policy-title">{p.name}</h3>
          </div>
          <p className="policy-update">{p.update}</p>
          <div className="policy-meta-grid">
            <div className="detail-item">
              <span>Responsável</span>
              <strong>{p.owner}</strong>
            </div>
            <div className="detail-item">
              <span>Próximo passo</span>
              <strong>{p.next}</strong>
            </div>
          </div>
        </div>

        <div className="policy-side">
          <div className="policy-photo-box">
            {p.photo ? (
              <img src={p.photo} alt={p.name} />
            ) : (
              <div className="policy-photo-fallback">
                <strong>
                  {p.nucleus} · {String(index + 1).padStart(2, "0")}/17
                </strong>
                <span>Espaço reservado para registro fotográfico da ação</span>
              </div>
            )}
          </div>

          <div className="policy-qr-strip">
            <div>
              <strong>Galeria das 17 Políticas · CPPS</strong>
              <small>Aponte a câmera ou edite no Modo Gestão (tecla E)</small>
            </div>
            <svg
              width="52"
              height="52"
              viewBox="0 0 24 24"
              fill="none"
              stroke="var(--accent-amber)"
              strokeWidth="1.6"
            >
              <rect x="3" y="3" width="7" height="7" />
              <rect x="14" y="3" width="7" height="7" />
              <rect x="3" y="14" width="7" height="7" />
              <path d="M14 14h3v3h-3zM18 18h3v3h-3zM14 20h3" />
            </svg>
          </div>
        </div>
      </div>
    </>
  );
}
