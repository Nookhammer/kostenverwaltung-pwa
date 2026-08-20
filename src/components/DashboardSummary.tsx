type Props = {
  data: any | null;
  upcomingAppointments: Array<{ item: { name?: string }; appointment: { title?: string; date?: string } }>;
};

export function DashboardSummary({ data, upcomingAppointments }: Props) {
  const investments = data?.investments || [];
  const budgets = data?.budgets || [];
  const projects = data?.projects || [];
  const plannedCount = investments.filter((item: any) => item.status === "planned").length;
  const spent = investments.reduce((sum: number, item: any) => sum + Number(item.actualAmount || 0), 0);
  const planned = investments.filter((item: any) => item.status === "planned").reduce((sum: number, item: any) => sum + Number(item.plannedAmount || 0), 0);
  const budget = budgets.reduce((sum: number, item: any) => sum + Number(item.amount || 0), 0);

  return (
    <section className="panel dashboard-summary">
      <div className="section-head">
        <div>
          <span className="section-kicker">React shell</span>
          <h2>Live summary</h2>
        </div>
      </div>
      <div className="metric-grid">
        <article className="metric" style={{ ["--accent" as string]: "#1f6b4f" }}>
          <div className="metric-label"><span>Already invested</span><span className="metric-symbol">↘</span></div>
          <div className="metric-value">{spent.toLocaleString("de-DE", { style: "currency", currency: "EUR", maximumFractionDigits: 0 })}</div>
          <small>Loaded from D1 state</small>
        </article>
        <article className="metric" style={{ ["--accent" as string]: "#477a91" }}>
          <div className="metric-label"><span>Available budget</span><span className="metric-symbol">≡</span></div>
          <div className="metric-value">{budget.toLocaleString("de-DE", { style: "currency", currency: "EUR", maximumFractionDigits: 0 })}</div>
          <small>Budget sources</small>
        </article>
        <article className="metric" style={{ ["--accent" as string]: "#b68c2d" }}>
          <div className="metric-label"><span>Planned</span><span className="metric-symbol">↗</span></div>
          <div className="metric-value">{planned.toLocaleString("de-DE", { style: "currency", currency: "EUR", maximumFractionDigits: 0 })}</div>
          <small>{plannedCount} future items</small>
        </article>
      </div>
      <div className="dashboard-grid">
        <section className="panel">
          <div className="section-head">
            <div>
              <span className="section-kicker">Projects</span>
              <h2>{projects.length} projects</h2>
            </div>
          </div>
          <div className="project-strip">
            {projects.slice(0, 3).map((project: any) => (
              <a key={project.id} className="project-mini" href="#projects">
                <small>{project.type}</small>
                <strong>{project.name}</strong>
                <span>{(project.description || "No description yet").slice(0, 36)}</span>
              </a>
            ))}
          </div>
        </section>
        <section className="panel">
          <div className="section-head">
            <div>
              <span className="section-kicker">Maintenance & dates</span>
              <h2>Upcoming appointments</h2>
            </div>
          </div>
          <div className="appointment-list">
            {upcomingAppointments.length ? upcomingAppointments.slice(0, 3).map(({ item, appointment }, index) => (
              <div className="appointment-item" key={`${appointment.title || "appointment"}-${index}`}>
                <div>
                  <strong>{appointment.title || "Appointment"}</strong>
                  <small>{item.name || "Item"} · {appointment.date || "-"}</small>
                </div>
              </div>
            )) : <div className="compact-empty">No upcoming appointments</div>}
          </div>
        </section>
      </div>
    </section>
  );
}
