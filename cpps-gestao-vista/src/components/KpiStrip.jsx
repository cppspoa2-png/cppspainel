/*
 * CPPS · Gestão à Vista — SMS Porto Alegre
 * Autoria: Artemísia de Medeiros Burgos
 * © 2026 — Todos os direitos autorais preservados.
 */

export default function KpiStrip({ state }) {
  const todayISO = new Date().toISOString().slice(0, 10);
  const agendaToday = state.agenda.filter((a) => a.date === todayISO).length;
  const ausenciasToday = state.ausencias.filter((u) => u.today).length;
  const campoCount = state.ausencias.filter((u) =>
    u.type.toLowerCase().includes("campo")
  ).length;
  const nextEvent = state.agenda[0];

  return (
    <section className="kpi-strip">
      <div className="kpi-card amber">
        <div>
          <div className="kpi-label">Agenda Hoje</div>
          <div className="kpi-sub">Compromissos do dia</div>
        </div>
        <div className="kpi-value">{agendaToday}</div>
      </div>

      <div className="kpi-card">
        <div>
          <div className="kpi-label">Ausências Hoje</div>
          <div className="kpi-sub">Escala e afastamentos</div>
        </div>
        <div className="kpi-value">{ausenciasToday}</div>
      </div>

      <div className="kpi-card blue">
        <div>
          <div className="kpi-label">Em Campo</div>
          <div className="kpi-sub">Atividades externas</div>
        </div>
        <div className="kpi-value">{campoCount}</div>
      </div>

      <div className="kpi-card green">
        <div>
          <div className="kpi-label">Comunicados</div>
          <div className="kpi-sub">Mural ativo</div>
        </div>
        <div className="kpi-value">{state.mural.length}</div>
      </div>

      <div className="kpi-card">
        <div>
          <div className="kpi-label">Próximo</div>
          <div className="kpi-sub">
            {nextEvent ? nextEvent.title : "Sem registros"}
          </div>
        </div>
        <div className="kpi-value">{nextEvent ? nextEvent.time : "--:--"}</div>
      </div>
    </section>
  );
}
