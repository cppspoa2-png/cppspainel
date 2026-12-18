/*
 * CPPS · Gestão à Vista — SMS Porto Alegre
 * Autoria: Artemísia de Medeiros Burgos
 * © 2026 — Todos os direitos autorais preservados.
 */

import { useEffect, useState } from "react";

const NUCLEUS_TAG = {
  NEQ: "tag-terra",
  NPS: "tag-green",
  NAPE: "tag-blue",
  "NAPE/NAP": "tag-blue"
};

const STATUS_TAG = {
  "Em curso": "tag-green",
  "Evento próximo": "tag-amber",
  "Aguardando retorno": "tag-blue",
  "Respiro necessário": "tag-slate"
};

export default function PoliticasView({ active, politicas = [] }) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (!active || politicas.length <= 1) return;
    const id = setInterval(() => {
      setIndex((prev) => (prev + 1) % politicas.length);
    }, 6000);
    return () => clearInterval(id);
  }, [active, politicas.length]);

  const current = politicas[index % Math.max(politicas.length, 1)];

  return (
    <section className={`view-panel ${active ? "active" : ""}`}>
      <div className="section-head">
        <h2>As 17 Políticas da CPPS</h2>
        <span className="section-meta">
          {politicas.length > 0 ? `${index + 1} / ${politicas.length}` : "0 políticas"}
        </span>
      </div>

      {!current ? (
        <div className="empty-state">
          Nenhuma política cadastrada. Pressione <strong>E</strong> para editar.
        </div>
      ) : (
        <div className="policy-stage">
          <div className="policy-card-main">
            <div>
              <div style={{ display: "flex", gap: "0.5rem", flexWrap: "wrap" }}>
                <span className={`tag ${NUCLEUS_TAG[current.nucleus] || "tag-slate"}`}>
                  {current.nucleus}
                </span>
                <span className={`tag ${STATUS_TAG[current.status] || "tag-slate"}`}>
                  {current.status}
                </span>
              </div>
              <h3 className="policy-title">{current.name}</h3>
            </div>

            <p className="policy-update">{current.update}</p>

            <div className="policy-meta-grid">
              <div className="detail-item">
                <span>Referência / Equipe</span>
                <strong>{current.owner || "—"}</strong>
              </div>
              <div className="detail-item">
                <span>Próximo passo</span>
                <strong>{current.next || "A definir"}</strong>
              </div>
            </div>
          </div>

          <div className="policy-side">
            <div className="policy-photo-box">
              {current.photo ? (
                <img src={current.photo} alt={current.name} />
              ) : (
                <div className="policy-photo-fallback">
                  <strong>{current.nucleus}</strong>
                  <span>{current.name}</span>
                </div>
              )}
            </div>

            <div className="policy-qr-strip">
              <div>
                <strong>Navegação rápida</strong>
                <small>Clique nos blocos para alternar entre as políticas</small>
              </div>
              <div className="policy-dots">
                {politicas.map((p, i) => (
                  <span
                    key={p.id || i}
                    className={`policy-dot ${i === index ? "active" : ""}`}
                    onClick={() => setIndex(i)}
                    title={p.name}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
