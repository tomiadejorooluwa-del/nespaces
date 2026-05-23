// Projects page
function ProjectsPage({ go }) {
  const [filter, setFilter] = useState("All");
  const filtered = useMemo(() =>
    filter === "All" ? PROJECTS : PROJECTS.filter((p) => p.cat === filter),
    [filter]
  );
  return (
    <div className="page">
      <PageHeader
        crumb={<span>Projects</span>}
        title="Selected work,<br/><i>2020–25</i>."
        sub={<>A small, curated selection of recent projects. Reach out if you'd like to see something more specific to your scale or programme.</>}
      />

      <section className="section">
        <div className="container">
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 32, flexWrap: "wrap", gap: 16 }}>
            <div className="chips">
              {CATEGORIES.map((c) => (
                <button
                  key={c}
                  className={"chip" + (filter === c ? " is-active" : "")}
                  onClick={() => setFilter(c)}
                >{c}</button>
              ))}
            </div>
            <div className="mono" style={{ color: "var(--color-muted)", fontSize: 13, letterSpacing: ".1em", textTransform: "uppercase" }}>
              Showing {filtered.length} of {PROJECTS.length} projects
            </div>
          </div>

          <div className="proj-grid">
            {filtered.map((p, i) => {
              // editorial grid — alternating spans
              const pat = i % 5;
              const cls = pat === 0 ? "proj-cell proj-cell--med"
                        : pat === 1 ? "proj-cell proj-cell--narrow"
                        : pat === 2 ? "proj-cell proj-cell--narrow"
                        : pat === 3 ? "proj-cell proj-cell--med"
                        : "proj-cell proj-cell--wide";
              return (
                <div className={cls} key={p.id}>
                  <ProjectCard p={p} />
                </div>
              );
            })}
          </div>

          {filtered.length === 0 && (
            <div style={{ padding: "80px 0", textAlign: "center", color: "var(--color-muted)" }}>
              <p>No projects in this category yet — fresh ones land every quarter.</p>
            </div>
          )}
        </div>
      </section>

      <ContactCTA go={go} />
    </div>
  );
}

window.ProjectsPage = ProjectsPage;
