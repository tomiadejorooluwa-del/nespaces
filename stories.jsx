// Stories page — editorial blog + testimonial + press
function StoriesPage({ go }) {
  const [tab, setTab] = useState("All");
  const tabs = ["All", "Journal", "Case Study", "Press", "Process", "Award"];
  const filtered = tab === "All" ? STORIES : STORIES.filter((s) => s.tag === tab);
  const lead = filtered[0];
  const rest = filtered.slice(1);

  return (
    <div className="page">
      <PageHeader
        crumb={<span>Stories</span>}
        title="The studio,<br/>in <i>longer form</i>."
        sub={<>Journal entries, case studies, process notes, and the occasional press appearance. Things we've been thinking about.</>}
      />

      <section className="section">
        <div className="container">
          <div className="chips" style={{ marginBottom: 40 }}>
            {tabs.map((t) => (
              <button key={t} className={"chip" + (tab === t ? " is-active" : "")} onClick={() => setTab(t)}>{t}</button>
            ))}
          </div>

          {lead && (
            <div className="story-grid reveal">
              <a href="#" className="story-card story-card--lead" data-cursor="link" data-cursor-label="Read →">
                <div className="story-card__media"><img src={lead.img} alt="" /></div>
                <div className="story-card__meta">
                  <span style={{ color: "var(--color-primary)" }}>{lead.tag}</span>
                  <span>· {lead.date}</span>
                  <span style={{ marginLeft: "auto" }}>Featured</span>
                </div>
                <div className="story-card__title">{lead.title}</div>
                <div className="story-card__desc">{lead.desc}</div>
              </a>

              {rest.slice(0, 1).map((s, i) => (
                <a key={i} href="#" className="story-card story-card--narrow" data-cursor="link" data-cursor-label="Read →"
                   style={{ gridColumn: "span 4" }}>
                  <div className="story-card__media"><img src={s.img} alt="" /></div>
                  <div className="story-card__meta">
                    <span style={{ color: "var(--color-primary)" }}>{s.tag}</span>
                    <span>· {s.date}</span>
                  </div>
                  <div className="story-card__title">{s.title}</div>
                  <div className="story-card__desc">{s.desc}</div>
                </a>
              ))}
            </div>
          )}

          <div className="story-grid reveal" style={{ marginTop: 48 }}>
            {rest.slice(1).map((s, i) => (
              <a key={i} href="#" className="story-card" data-cursor="link" data-cursor-label="Read →">
                <div className="story-card__media"><img src={s.img} alt="" /></div>
                <div className="story-card__meta">
                  <span style={{ color: "var(--color-primary)" }}>{s.tag}</span>
                  <span>· {s.date}</span>
                </div>
                <div className="story-card__title">{s.title}</div>
                <div className="story-card__desc">{s.desc}</div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Press strip */}
      <section className="section">
        <div className="container">
          <div className="quote-block">
            <div className="split">
              <div className="mono" style={{ color: "var(--color-muted)", fontSize: 13, letterSpacing: ".1em", textTransform: "uppercase" }}>
                In the press
              </div>
              <div style={{ display: "grid", gap: 24 }}>
                {[
                  { src: "Dezeen", date: "Jan 2026", t: "African studios to watch in 2026" },
                  { src: "ArchDaily", date: "Sep 2025", t: "How Nespaces approaches the tropical brief" },
                  { src: "Wallpaper*", date: "Mar 2025", t: "Lagos quietly becomes a design city" },
                  { src: "Designboom", date: "Nov 2024", t: "Marina House — restraint as language" },
                ].map((p, i) => (
                  <div key={i} style={{ display: "grid", gridTemplateColumns: "180px 1fr auto", padding: "20px 0", borderBottom: i < 3 ? "var(--hairline)" : 0, alignItems: "center", gap: 16 }}>
                    <div className="mono" style={{ color: "var(--color-ink)", fontSize: 14, fontWeight: 500 }}>{p.src}</div>
                    <div style={{ fontSize: 18, letterSpacing: "-.01em" }}>{p.t}</div>
                    <div className="mono" style={{ color: "var(--color-muted)", fontSize: 12 }}>{p.date}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <ContactCTA go={go} />
    </div>
  );
}

window.StoriesPage = StoriesPage;
