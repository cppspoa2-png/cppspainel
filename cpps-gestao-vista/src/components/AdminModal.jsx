/*
 * CPPS · Gestão à Vista — SMS Porto Alegre
 * Autoria: Artemísia de Medeiros Burgos
 * © 2026 — Todos os direitos autorais preservados.
 */

import { useState } from "react";

export default function AdminModal({ state, setState, onReset, onClose }) {
  const [tab, setTab] = useState("politicas");
  const [policyFilter, setPolicyFilter] = useState("ALL");

  const todayISO = new Date().toISOString().slice(0, 10);
  const [agForm, setAgForm] = useState({ date: todayISO, time: "", title: "", owner: "", local: "" });
  const [auForm, setAuForm] = useState({ name: "", team: "NEQ", type: "Trabalho em campo", period: "", note: "", today: true });
  const [muForm, setMuForm] = useState({ type: "Comunicado", title: "", text: "" });
  const [memeNew, setMemeNew] = useState("");

  const editPolicy = (id, key, val) => {
    setState((prev) => ({
      ...prev,
      politicas: prev.politicas.map((p) => (p.id === id ? { ...p, [key]: val } : p))
    }));
  };

  const delItem = (col, id) => {
    setState((prev) => ({ ...prev, [col]: prev[col].filter((x) => x.id !== id) }));
  };

  const addAgenda = () => {
    if (!agForm.title.trim()) return;
    setState((prev) => ({
      ...prev,
      agenda: [
        ...prev.agenda,
        {
          id: `a${Date.now()}`,
          date: agForm.date || todayISO,
          time: agForm.time || "09:00",
          title: agForm.title.trim(),
          owner: agForm.owner || "CPPS",
          local: agForm.local || "CPPS",
          status: "Confirmado"
        }
      ]
    }));
    setAgForm({ date: todayISO, time: "", title: "", owner: "", local: "" });
  };

  const addAusencia = () => {
    if (!auForm.name.trim()) return;
    setState((prev) => ({
      ...prev,
      ausencias: [
        ...prev.ausencias,
        {
          id: `u${Date.now()}`,
          name: auForm.name.trim(),
          team: auForm.team,
          type: auForm.type,
          period: auForm.period || "Hoje",
          note: auForm.note,
          today: auForm.today
        }
      ]
    }));
    setAuForm({ name: "", team: "NEQ", type: "Trabalho em campo", period: "", note: "", today: true });
  };

  const addMural = () => {
    if (!muForm.title.trim()) return;
    setState((prev) => ({
      ...prev,
      mural: [{ id: `m${Date.now()}`, ...muForm, title: muForm.title.trim() }, ...prev.mural]
    }));
    setMuForm({ type: "Comunicado", title: "", text: "" });
  };

  const addMeme = () => {
    if (!memeNew.trim()) return;
    setState((prev) => ({ ...prev, memes: [...prev.memes, memeNew.trim()] }));
    setMemeNew("");
  };

  const visiblePolicies =
    policyFilter === "ALL"
      ? state.politicas
      : state.politicas.filter((p) => p.id === policyFilter);

  return (
    <div className="admin-backdrop open">
      <div className="admin-modal">
        <div className="admin-head">
          <div>
            <strong>Modo Gestão · CPPS</strong>
            <div style={{ fontSize: "0.78rem", color: "var(--text-secondary)" }}>
              Edite os dados que aparecem na TV (salvo localmente neste navegador)
            </div>
          </div>
          <div style={{ display: "flex", gap: "0.5rem" }}>
            <button className="btn btn-danger" onClick={onReset}>
              Restaurar exemplo
            </button>
            <button className="btn btn-primary" onClick={onClose}>
              Voltar para TV
            </button>
          </div>
        </div>

        <div className="admin-tabs">
          <button className="btn" onClick={() => setTab("politicas")}>17 Políticas</button>
          <button className="btn" onClick={() => setTab("agenda")}>Agenda</button>
          <button className="btn" onClick={() => setTab("ausencias")}>Ausências</button>
          <button className="btn" onClick={() => setTab("mural")}>Mural & Café</button>
          <button className="btn" onClick={() => setTab("memes")}>Memes Ocultos</button>
        </div>

        <div className="admin-body">
          {tab === "politicas" && (
            <>
              <div className="field" style={{ maxWidth: 420 }}>
                <label>Sou da política (filtro rápido)</label>
                <select value={policyFilter} onChange={(e) => setPolicyFilter(e.target.value)}>
                  <option value="ALL">Mostrar todas as 17 políticas</option>
                  {state.politicas.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.nucleus} · {p.name}
                    </option>
                  ))}
                </select>
              </div>
              {visiblePolicies.map((p) => (
                <div key={p.id} className="form-grid">
                  <div className="field">
                    <label>{p.nucleus} · Política</label>
                    <input value={p.name} onChange={(e) => editPolicy(p.id, "name", e.target.value)} />
                  </div>
                  <div className="field">
                    <label>Status</label>
                    <select value={p.status} onChange={(e) => editPolicy(p.id, "status", e.target.value)}>
                      {["Em curso", "Evento próximo", "Aguardando retorno", "Respiro necessário"].map((s) => (
                        <option key={s}>{s}</option>
                      ))}
                    </select>
                  </div>
                  <div className="field">
                    <label>Responsável</label>
                    <input value={p.owner} onChange={(e) => editPolicy(p.id, "owner", e.target.value)} />
                  </div>
                  <div className="field">
                    <label>Próximo passo</label>
                    <input value={p.next} onChange={(e) => editPolicy(p.id, "next", e.target.value)} />
                  </div>
                  <div className="field" style={{ gridColumn: "1 / -1" }}>
                    <label>Atualização principal</label>
                    <input value={p.update} onChange={(e) => editPolicy(p.id, "update", e.target.value)} />
                  </div>
                  <div className="field" style={{ gridColumn: "1 / -1" }}>
                    <label>URL da foto (opcional)</label>
                    <input
                      value={p.photo || ""}
                      placeholder="https://..."
                      onChange={(e) => editPolicy(p.id, "photo", e.target.value)}
                    />
                  </div>
                </div>
              ))}
            </>
          )}

          {tab === "agenda" && (
            <>
              <div className="form-grid">
                <div className="field">
                  <label>Data</label>
                  <input type="date" value={agForm.date} onChange={(e) => setAgForm({ ...agForm, date: e.target.value })} />
                </div>
                <div className="field">
                  <label>Horário</label>
                  <input placeholder="14:00" value={agForm.time} onChange={(e) => setAgForm({ ...agForm, time: e.target.value })} />
                </div>
                <div className="field" style={{ gridColumn: "1 / -1" }}>
                  <label>Atividade</label>
                  <input placeholder="Nome da reunião ou evento" value={agForm.title} onChange={(e) => setAgForm({ ...agForm, title: e.target.value })} />
                </div>
                <div className="field">
                  <label>Responsável</label>
                  <input value={agForm.owner} onChange={(e) => setAgForm({ ...agForm, owner: e.target.value })} />
                </div>
                <div className="field">
                  <label>Local</label>
                  <input value={agForm.local} onChange={(e) => setAgForm({ ...agForm, local: e.target.value })} />
                </div>
                <div className="field" style={{ gridColumn: "1 / -1" }}>
                  <button className="btn btn-primary" onClick={addAgenda}>+ Adicionar na Agenda</button>
                </div>
              </div>
              {state.agenda.map((a) => (
                <div key={a.id} className="admin-item">
                  <span>
                    <strong>{a.date} {a.time}</strong> · {a.title} ({a.local})
                  </span>
                  <button className="btn btn-danger" onClick={() => delItem("agenda", a.id)}>Remover</button>
                </div>
              ))}
            </>
          )}

          {tab === "ausencias" && (
            <>
              <div className="form-grid">
                <div className="field">
                  <label>Nome</label>
                  <input value={auForm.name} onChange={(e) => setAuForm({ ...auForm, name: e.target.value })} />
                </div>
                <div className="field">
                  <label>Núcleo</label>
                  <select value={auForm.team} onChange={(e) => setAuForm({ ...auForm, team: e.target.value })}>
                    <option>NEQ</option>
                    <option>NPS</option>
                    <option>NAPE/NAP</option>
                    <option>Coordenação</option>
                  </select>
                </div>
                <div className="field">
                  <label>Tipo</label>
                  <select value={auForm.type} onChange={(e) => setAuForm({ ...auForm, type: e.target.value })}>
                    <option>Trabalho em campo</option>
                    <option>Férias</option>
                    <option>Folga</option>
                    <option>Teletrabalho</option>
                    <option>Outra ausência</option>
                  </select>
                </div>
                <div className="field">
                  <label>Período</label>
                  <input placeholder="Ex.: Hoje · turno tarde" value={auForm.period} onChange={(e) => setAuForm({ ...auForm, period: e.target.value })} />
                </div>
                <div className="field" style={{ gridColumn: "1 / -1" }}>
                  <label>Observação (sem dados clínicos)</label>
                  <input value={auForm.note} onChange={(e) => setAuForm({ ...auForm, note: e.target.value })} />
                </div>
                <div className="field" style={{ gridColumn: "1 / -1" }}>
                  <label>
                    <input
                      type="checkbox"
                      checked={auForm.today}
                      onChange={(e) => setAuForm({ ...auForm, today: e.target.checked })}
                      style={{ width: "auto" }}
                    />{" "}
                    Acontece hoje
                  </label>
                </div>
                <div className="field" style={{ gridColumn: "1 / -1" }}>
                  <button className="btn btn-primary" onClick={addAusencia}>+ Registrar Ausência/Escala</button>
                </div>
              </div>
              {state.ausencias.map((u) => (
                <div key={u.id} className="admin-item">
                  <span>
                    <strong>{u.name}</strong> ({u.team}) · {u.type} — {u.period}
                  </span>
                  <button className="btn btn-danger" onClick={() => delItem("ausencias", u.id)}>Remover</button>
                </div>
              ))}
            </>
          )}

          {tab === "mural" && (
            <>
              <div className="form-grid">
                <div className="field" style={{ gridColumn: "1 / -1" }}>
                  <label>Termômetro do Café da CPPS</label>
                  <select
                    value={state.coffee}
                    onChange={(e) => setState((prev) => ({ ...prev, coffee: e.target.value }))}
                  >
                    {["Cheio", "No final", "Crítico — alguém faz?"].map((c) => (
                      <option key={c}>{c}</option>
                    ))}
                  </select>
                </div>
              </div>
              <div className="form-grid">
                <div className="field">
                  <label>Tipo</label>
                  <select value={muForm.type} onChange={(e) => setMuForm({ ...muForm, type: e.target.value })}>
                    <option>Comunicado</option>
                    <option>Evento</option>
                    <option>Campanha</option>
                    <option>Interno</option>
                  </select>
                </div>
                <div className="field">
                  <label>Título</label>
                  <input value={muForm.title} onChange={(e) => setMuForm({ ...muForm, title: e.target.value })} />
                </div>
                <div className="field" style={{ gridColumn: "1 / -1" }}>
                  <label>Texto</label>
                  <input value={muForm.text} onChange={(e) => setMuForm({ ...muForm, text: e.target.value })} />
                </div>
                <div className="field" style={{ gridColumn: "1 / -1" }}>
                  <button className="btn btn-primary" onClick={addMural}>+ Publicar no Mural</button>
                </div>
              </div>
              {state.mural.map((m) => (
                <div key={m.id} className="admin-item">
                  <span>
                    <strong>{m.type}:</strong> {m.title}
                  </span>
                  <button className="btn btn-danger" onClick={() => delItem("mural", m.id)}>Remover</button>
                </div>
              ))}
            </>
          )}

          {tab === "memes" && (
            <>
              <div className="form-grid">
                <div className="field" style={{ gridColumn: "1 / -1" }}>
                  <label>Novo recado interno / meme oculto</label>
                  <input value={memeNew} onChange={(e) => setMemeNew(e.target.value)} />
                </div>
                <div className="field" style={{ gridColumn: "1 / -1" }}>
                  <button className="btn btn-primary" onClick={addMeme}>+ Adicionar à rotação secreta</button>
                </div>
              </div>
              {state.memes.map((m, i) => (
                <div key={i} className="admin-item">
                  <span>{m}</span>
                  <button
                    className="btn btn-danger"
                    onClick={() =>
                      setState((prev) => ({
                        ...prev,
                        memes: prev.memes.filter((_, idx) => idx !== i)
                      }))
                    }
                  >
                    Remover
                  </button>
                </div>
              ))}
            </>
          )}
        </div>
      </div>
    </div>
  );
}
