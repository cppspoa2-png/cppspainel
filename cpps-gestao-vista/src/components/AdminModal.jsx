/*
 * CPPS · Gestão à Vista — SMS Porto Alegre
 * Autoria: Artemísia de Medeiros Burgos
 * © 2026 — Todos os direitos autorais preservados.
 */

import { useState } from "react";

export default function AdminModal({ open, state, onSave, onClose }) {
  const [tab, setTab] = useState("organograma");
  const [newPerson, setNewPerson] = useState({
    name: "",
    role: "",
    nucleus: "NPS",
    ch: "40h",
    vinculo: "servidor",
    note: ""
  });
  const [newAgenda, setNewAgenda] = useState({
    date: new Date().toISOString().slice(0, 10),
    time: "09:00",
    title: "",
    owner: "",
    local: "",
    status: "Confirmado"
  });
  const [newAusencia, setNewAusencia] = useState({
    name: "",
    team: "NPS",
    type: "Trabalho em campo",
    period: "",
    today: true,
    note: ""
  });
  const [newMural, setNewMural] = useState({
    type: "Comunicado",
    title: "",
    text: ""
  });
  const [newMeme, setNewMeme] = useState("");

  if (!open) return null;

  const music = state.music || { enabled: true, title: "Trilha CPPS", subtitle: "", embedUrl: "" };

  const handleExportBackup = () => {
    const blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `cpps-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleImportBackup = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result));
        onSave(parsed);
      } catch {
        alert("Arquivo JSON inválido.");
      }
    };
    reader.readAsText(file);
  };

  return (
    <div className="admin-backdrop open" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="admin-modal">
        <div className="admin-head">
          <div>
            <strong>Modo Gestão · CPPS</strong>
            <div style={{ fontSize: "0.75rem", color: "var(--text-secondary)" }}>
              Alterações salvas automaticamente e sincronizadas na TV
            </div>
          </div>
          <button type="button" className="btn" onClick={onClose}>
            Fechar (Esc)
          </button>
        </div>

        <div className="admin-tabs">
          {[
            { id: "organograma", label: "Organograma" },
            { id: "agenda", label: "Agenda" },
            { id: "ausencias", label: "Ausências" },
            { id: "politicas", label: "17 Políticas" },
            { id: "mural", label: "Mural" },
            { id: "memes", label: "Recados (M)" },
            { id: "musica", label: "Música, Café & Tema" }
          ].map((t) => (
            <button
              key={t.id}
              type="button"
              className={`btn ${tab === t.id ? "btn-primary" : ""}`}
              onClick={() => setTab(t.id)}
            >
              {t.label}
            </button>
          ))}
        </div>

        <div className="admin-body">
          {tab === "organograma" && (
            <>
              <div className="form-grid">
                <div className="field">
                  <label>Nome completo</label>
                  <input
                    value={newPerson.name}
                    onChange={(e) => setNewPerson({ ...newPerson, name: e.target.value })}
                    placeholder="Ex.: Maria da Silva"
                  />
                </div>
                <div className="field">
                  <label>Cargo / Função</label>
                  <input
                    value={newPerson.role}
                    onChange={(e) => setNewPerson({ ...newPerson, role: e.target.value })}
                    placeholder="Ex.: Enfermeira"
                  />
                </div>
                <div className="field">
                  <label>Núcleo / Lotação</label>
                  <select
                    value={newPerson.nucleus}
                    onChange={(e) => setNewPerson({ ...newPerson, nucleus: e.target.value })}
                  >
                    <option value="CPPS-DAPS">CPPS-DAPS</option>
                    <option value="NEQ">NEQ</option>
                    <option value="NPS">NPS</option>
                    <option value="NAPE">NAPE</option>
                    <option value="NEQ/NAPE">NEQ/NAPE</option>
                    <option value="PIMPIÁ">PIMPIÁ</option>
                  </select>
                </div>
                <div className="field">
                  <label>Carga horária</label>
                  <select
                    value={newPerson.ch}
                    onChange={(e) => setNewPerson({ ...newPerson, ch: e.target.value })}
                  >
                    <option value="20h">20h</option>
                    <option value="30h">30h</option>
                    <option value="40h">40h</option>
                  </select>
                </div>
                <div className="field" style={{ gridColumn: "1 / -1" }}>
                  <label>Observação (opcional)</label>
                  <input
                    value={newPerson.note}
                    onChange={(e) => setNewPerson({ ...newPerson, note: e.target.value })}
                    placeholder="Ex.: AE Santa Marta, Adida - FASC..."
                  />
                </div>
                <div style={{ gridColumn: "1 / -1", display: "flex", justifyContent: "flex-end" }}>
                  <button
                    type="button"
                    className="btn btn-primary"
                    onClick={() => {
                      if (!newPerson.name.trim()) return;
                      onSave({
                        ...state,
                        equipe: [...(state.equipe || []), { ...newPerson, id: `w_${Date.now()}` }]
                      });
                      setNewPerson({ name: "", role: "", nucleus: "NPS", ch: "40h", vinculo: "servidor", note: "" });
                    }}
                  >
                    + Adicionar ao Organograma
                  </button>
                </div>
              </div>

              {(state.equipe || []).map((p) => (
                <div key={p.id} className="admin-item">
                  <div>
                    <strong>{p.name}</strong>
                    <div style={{ fontSize: "0.78rem", color: "var(--text-secondary)" }}>
                      {p.role} · {p.nucleus} · {p.ch} {p.note ? `· ${p.note}` : ""}
                    </div>
                  </div>
                  <button
                    type="button"
                    className="btn btn-danger"
                    onClick={() =>
                      onSave({ ...state, equipe: (state.equipe || []).filter((x) => x.id !== p.id) })
                    }
                  >
                    Remover
                  </button>
                </div>
              ))}
            </>
          )}

          {tab === "agenda" && (
            <>
              <div className="form-grid">
                <div className="field">
                  <label>Data</label>
                  <input
                    type="date"
                    value={newAgenda.date}
                    onChange={(e) => setNewAgenda({ ...newAgenda, date: e.target.value })}
                  />
                </div>
                <div className="field">
                  <label>Horário</label>
                  <input
                    type="time"
                    value={newAgenda.time}
                    onChange={(e) => setNewAgenda({ ...newAgenda, time: e.target.value })}
                  />
                </div>
                <div className="field" style={{ gridColumn: "1 / -1" }}>
                  <label>Título do compromisso</label>
                  <input
                    value={newAgenda.title}
                    onChange={(e) => setNewAgenda({ ...newAgenda, title: e.target.value })}
                  />
                </div>
                <div className="field">
                  <label>Responsável</label>
                  <input
                    value={newAgenda.owner}
                    onChange={(e) => setNewAgenda({ ...newAgenda, owner: e.target.value })}
                  />
                </div>
                <div className="field">
                  <label>Local</label>
                  <input
                    value={newAgenda.local}
                    onChange={(e) => setNewAgenda({ ...newAgenda, local: e.target.value })}
                  />
                </div>
                <div style={{ gridColumn: "1 / -1", display: "flex", justifyContent: "flex-end" }}>
                  <button
                    type="button"
                    className="btn btn-primary"
                    onClick={() => {
                      if (!newAgenda.title.trim()) return;
                      onSave({
                        ...state,
                        agenda: [...(state.agenda || []), { ...newAgenda, id: `a_${Date.now()}` }]
                      });
                      setNewAgenda({ ...newAgenda, title: "", owner: "", local: "" });
                    }}
                  >
                    + Adicionar Compromisso
                  </button>
                </div>
              </div>

              {(state.agenda || []).map((a) => (
                <div key={a.id} className="admin-item">
                  <div>
                    <strong>{a.title}</strong>
                    <div style={{ fontSize: "0.78rem", color: "var(--text-secondary)" }}>
                      {a.date} · {a.time} · {a.owner} · {a.local}
                    </div>
                  </div>
                  <button
                    type="button"
                    className="btn btn-danger"
                    onClick={() =>
                      onSave({ ...state, agenda: (state.agenda || []).filter((x) => x.id !== a.id) })
                    }
                  >
                    Remover
                  </button>
                </div>
              ))}
            </>
          )}

          {tab === "ausencias" && (
            <>
              <div className="form-grid">
                <div className="field">
                  <label>Nome</label>
                  <input
                    value={newAusencia.name}
                    onChange={(e) => setNewAusencia({ ...newAusencia, name: e.target.value })}
                  />
                </div>
                <div className="field">
                  <label>Núcleo</label>
                  <select
                    value={newAusencia.team}
                    onChange={(e) => setNewAusencia({ ...newAusencia, team: e.target.value })}
                  >
                    <option value="CPPS-DAPS">CPPS-DAPS</option>
                    <option value="NEQ">NEQ</option>
                    <option value="NPS">NPS</option>
                    <option value="NAPE">NAPE</option>
                    <option value="NEQ/NAPE">NEQ/NAPE</option>
                    <option value="PIMPIÁ">PIMPIÁ</option>
                  </select>
                </div>
                <div className="field">
                  <label>Tipo</label>
                  <select
                    value={newAusencia.type}
                    onChange={(e) => setNewAusencia({ ...newAusencia, type: e.target.value })}
                  >
                    <option value="Trabalho em campo">Trabalho em campo</option>
                    <option value="Férias">Férias</option>
                    <option value="Folga">Folga</option>
                    <option value="Teletrabalho">Teletrabalho</option>
                    <option value="Outros">Outros</option>
                  </select>
                </div>
                <div className="field">
                  <label>Período</label>
                  <input
                    value={newAusencia.period}
                    onChange={(e) => setNewAusencia({ ...newAusencia, period: e.target.value })}
                    placeholder="Ex.: Hoje · 08h às 17h"
                  />
                </div>
                <div className="field" style={{ gridColumn: "1 / -1" }}>
                  <label>Observação</label>
                  <input
                    value={newAusencia.note}
                    onChange={(e) => setNewAusencia({ ...newAusencia, note: e.target.value })}
                  />
                </div>
                <div style={{ gridColumn: "1 / -1", display: "flex", justifyContent: "flex-end" }}>
                  <button
                    type="button"
                    className="btn btn-primary"
                    onClick={() => {
                      if (!newAusencia.name.trim()) return;
                      onSave({
                        ...state,
                        ausencias: [
                          ...(state.ausencias || []),
                          { ...newAusencia, id: `u_${Date.now()}` }
                        ]
                      });
                      setNewAusencia({ ...newAusencia, name: "", period: "", note: "" });
                    }}
                  >
                    + Adicionar Registro
                  </button>
                </div>
              </div>

              {(state.ausencias || []).map((u) => (
                <div key={u.id} className="admin-item">
                  <div>
                    <strong>{u.name}</strong>
                    <div style={{ fontSize: "0.78rem", color: "var(--text-secondary)" }}>
                      {u.team} · {u.type} · {u.period}
                    </div>
                  </div>
                  <button
                    type="button"
                    className="btn btn-danger"
                    onClick={() =>
                      onSave({
                        ...state,
                        ausencias: (state.ausencias || []).filter((x) => x.id !== u.id)
                      })
                    }
                  >
                    Remover
                  </button>
                </div>
              ))}
            </>
          )}

          {tab === "politicas" &&
            (state.politicas || []).map((p, idx) => (
              <div key={p.id} className="form-grid">
                <div className="field">
                  <label>{p.nucleus} · Política</label>
                  <input value={p.name} readOnly />
                </div>
                <div className="field">
                  <label>Status</label>
                  <select
                    value={p.status}
                    onChange={(e) => {
                      const next = [...state.politicas];
                      next[idx] = { ...p, status: e.target.value };
                      onSave({ ...state, politicas: next });
                    }}
                  >
                    <option value="Em curso">Em curso</option>
                    <option value="Evento próximo">Evento próximo</option>
                    <option value="Aguardando retorno">Aguardando retorno</option>
                    <option value="Respiro necessário">Respiro necessário</option>
                  </select>
                </div>
                <div className="field" style={{ gridColumn: "1 / -1" }}>
                  <label>Atualização</label>
                  <input
                    value={p.update}
                    onChange={(e) => {
                      const next = [...state.politicas];
                      next[idx] = { ...p, update: e.target.value };
                      onSave({ ...state, politicas: next });
                    }}
                  />
                </div>
              </div>
            ))}

          {tab === "mural" && (
            <>
              <div className="form-grid">
                <div className="field">
                  <label>Tipo</label>
                  <select
                    value={newMural.type}
                    onChange={(e) => setNewMural({ ...newMural, type: e.target.value })}
                  >
                    <option value="Comunicado">Comunicado</option>
                    <option value="Campanha">Campanha</option>
                    <option value="Interno">Interno</option>
                  </select>
                </div>
                <div className="field">
                  <label>Título</label>
                  <input
                    value={newMural.title}
                    onChange={(e) => setNewMural({ ...newMural, title: e.target.value })}
                  />
                </div>
                <div className="field" style={{ gridColumn: "1 / -1" }}>
                  <label>Texto</label>
                  <textarea
                    rows={2}
                    value={newMural.text}
                    onChange={(e) => setNewMural({ ...newMural, text: e.target.value })}
                  />
                </div>
                <div style={{ gridColumn: "1 / -1", display: "flex", justifyContent: "flex-end" }}>
                  <button
                    type="button"
                    className="btn btn-primary"
                    onClick={() => {
                      if (!newMural.title.trim()) return;
                      onSave({
                        ...state,
                        mural: [...(state.mural || []), { ...newMural, id: `m_${Date.now()}` }]
                      });
                      setNewMural({ type: "Comunicado", title: "", text: "" });
                    }}
                  >
                    + Publicar no Mural
                  </button>
                </div>
              </div>

              {(state.mural || []).map((m) => (
                <div key={m.id} className="admin-item">
                  <div>
                    <strong>{m.title}</strong>
                    <div style={{ fontSize: "0.78rem", color: "var(--text-secondary)" }}>
                      {m.type} · {m.text}
                    </div>
                  </div>
                  <button
                    type="button"
                    className="btn btn-danger"
                    onClick={() =>
                      onSave({ ...state, mural: (state.mural || []).filter((x) => x.id !== m.id) })
                    }
                  >
                    Remover
                  </button>
                </div>
              ))}
            </>
          )}

          {tab === "memes" && (
            <>
              <div className="form-grid">
                <div className="field" style={{ gridColumn: "1 / -1" }}>
                  <label>Novo recado interno / meme (tecla M ou 3 cliques no relógio)</label>
                  <input
                    value={newMeme}
                    onChange={(e) => setNewMeme(e.target.value)}
                    placeholder="Ex.: O café acabou de novo. Quem fez o último ganha medalha."
                  />
                </div>
                <div style={{ gridColumn: "1 / -1", display: "flex", justifyContent: "flex-end" }}>
                  <button
                    type="button"
                    className="btn btn-primary"
                    onClick={() => {
                      if (!newMeme.trim()) return;
                      onSave({
                        ...state,
                        memes: [...(state.memes || []), newMeme.trim()]
                      });
                      setNewMeme("");
                    }}
                  >
                    + Adicionar Recado
                  </button>
                </div>
              </div>

              {(state.memes || []).map((msg, i) => (
                <div key={`${msg}_${i}`} className="admin-item">
                  <span>{msg}</span>
                  <button
                    type="button"
                    className="btn btn-danger"
                    onClick={() =>
                      onSave({ ...state, memes: (state.memes || []).filter((_, idx) => idx !== i) })
                    }
                  >
                    Remover
                  </button>
                </div>
              ))}
            </>
          )}

          {tab === "musica" && (
            <>
              <div className="form-grid">
                <div className="field">
                  <label>Tema visual do painel</label>
                  <select
                    value={state.theme || "natal"}
                    onChange={(e) => onSave({ ...state, theme: e.target.value })}
                  >
                    <option value="natal">Natal 2026</option>
                    <option value="padrao">Padrão CPPS</option>
                  </select>
                </div>
                <div className="field">
                  <label>Status do café</label>
                  <select
                    value={state.coffee}
                    onChange={(e) => onSave({ ...state, coffee: e.target.value })}
                  >
                    <option value="Cheio">Cheio</option>
                    <option value="Final">Final (atenção)</option>
                    <option value="Crítico">Crítico (sem café!)</option>
                  </select>
                </div>
                <div className="field">
                  <label>Quem passou o café?</label>
                  <input
                    value={state.coffeeBy || ""}
                    onChange={(e) => onSave({ ...state, coffeeBy: e.target.value })}
                    placeholder="Ex.: Ana"
                  />
                </div>
                <div className="field">
                  <label>Horário do último café</label>
                  <input
                    type="time"
                    value={state.coffeeTime || ""}
                    onChange={(e) => onSave({ ...state, coffeeTime: e.target.value })}
                  />
                </div>
                <div className="field">
                  <label>Player de música ativo?</label>
                  <select
                    value={music.enabled ? "true" : "false"}
                    onChange={(e) =>
                      onSave({ ...state, music: { ...music, enabled: e.target.value === "true" } })
                    }
                  >
                    <option value="true">Sim</option>
                    <option value="false">Não</option>
                  </select>
                </div>
                <div className="field">
                  <label>Título do player</label>
                  <input
                    value={music.title}
                    onChange={(e) => onSave({ ...state, music: { ...music, title: e.target.value } })}
                  />
                </div>
                <div className="field" style={{ gridColumn: "1 / -1" }}>
                  <label>URL de embed (Spotify / YouTube)</label>
                  <input
                    value={music.embedUrl}
                    onChange={(e) =>
                      onSave({ ...state, music: { ...music, embedUrl: e.target.value } })
                    }
                  />
                </div>
              </div>

              <div className="admin-item">
                <div>
                  <strong>Backup de Segurança (JSON)</strong>
                  <div style={{ fontSize: "0.78rem", color: "var(--text-secondary)" }}>
                    Exporte todos os dados ou restaure um arquivo salvo anteriormente.
                  </div>
                </div>
                <div style={{ display: "flex", gap: "0.5rem" }}>
                  <button type="button" className="btn" onClick={handleExportBackup}>
                    Exportar JSON
                  </button>
                  <label className="btn" style={{ cursor: "pointer" }}>
                    Importar JSON
                    <input
                      type="file"
                      accept="application/json"
                      onChange={handleImportBackup}
                      style={{ display: "none" }}
                    />
                  </label>
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
