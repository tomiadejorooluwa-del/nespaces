// Services page
function ServicesPage({ go }) {
  const [active, setActive] = useState(SERVICES[0].id);
  const activeSvc = SERVICES.find((s) => s.id === active);
  return (
    <div className="page">
      <PageHeader
        crumb={<span>Services</span>}
        title="What we make.<br/>And how we make it."
        sub={<>Nine practice areas. One studio philosophy. Hover a row to feel it out, click any service for a closer read.</>}
      />

      <section className="section">
        <div className="container">
          <div className="split" style={{ marginBottom: 48 }}>
            <div>
              <Eyebrow>Services 01 / 09</Eyebrow>
              <h2 className="display-lg" style={{ maxWidth: "16ch" }}>From a doorway to a district — we work at every scale.</h2>
            </div>
            <p style={{ alignSelf: "end", maxWidth: 480 }}>We don't separate "design" and "build" into silos. Every project has one principal from sketch to handover. That continuity is the whole practice.</p>
          </div>

          {/* Active preview row */}
          <div className="reveal" style={{
            display: "grid", gridTemplateColumns: "1fr 1fr", gap: 48,
            padding: "32px 0", borderTop: "var(--hairline)", borderBottom: "var(--hairline)",
            marginBottom: 24
          }}>
            <div>
              <div className="mono" style={{ color: "var(--color-primary)", fontSize: 12, letterSpacing: ".12em", textTransform: "uppercase", marginBottom: 12 }}>
                Service · {String(SERVICES.findIndex(x => x.id === active) + 1).padStart(2, "0")} / 09
              </div>
              <h3 className="display-md" style={{ marginBottom: 16, maxWidth: "16ch" }}>{activeSvc.title}</h3>
              <p style={{ fontSize: 16, lineHeight: 1.6, maxWidth: 460 }}>{activeSvc.blurb}</p>
              <div style={{ marginTop: 24 }}>
                <Btn variant="primary" onClick={() => go("contact")}>Discuss a {activeSvc.title.toLowerCase()} project</Btn>
              </div>
            </div>
            <div style={{ aspectRatio: "16/10", borderRadius: 12, overflow: "hidden", background: "var(--color-surface-strong)" }}>
              <img src={PROJECTS[(SERVICES.findIndex(x => x.id === active)) % PROJECTS.length].img}
                   alt="" style={{ width: "100%", height: "100%", objectFit: "cover", transition: "transform 600ms" }} />
            </div>
          </div>

          {/* Service rows */}
          <div className="svc-list">
            {SERVICES.map((s, i) => (
              <div
                className="svc-row"
                key={s.id}
                onMouseEnter={() => setActive(s.id)}
                onClick={() => setActive(s.id)}
                style={active === s.id ? { background: "var(--color-canvas-soft)" } : {}}
              >
                <div className="svc-row__num mono">(0{i + 1})</div>
                <div>
                  <div className="svc-row__title">{s.title}</div>
                </div>
                <div className="svc-row__sub mono" style={{ fontSize: 12, textAlign: "right", maxWidth: 420 }}>
                  {s.blurb.split("—")[0]}
                </div>
                <div className="svc-row__arrow"><Icon name="arrowUpRight" size={16} /></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Engagement model */}
      <section className="section">
        <div className="container">
          <div className="sketch-block reveal">
            <div className="split">
              <div>
                <Eyebrow>How an engagement works</Eyebrow>
                <h2 className="display-md" style={{ maxWidth: "16ch" }}>From first call to handover — a six-month average, two-year cap.</h2>
              </div>
              <div className="svc-list" style={{ borderTop: 0 }}>
                {[
                  { t: "Week 1", b: "Discovery — a 90-minute conversation, no obligation. We come to your site if there is one." },
                  { t: "Week 2", b: "Proposal & fee. Fixed-fee structure, no hourly billing surprises." },
                  { t: "Months 1–3", b: "Concept & schematics. Three rounds of presentations, one principal." },
                  { t: "Months 4+", b: "Design development, drawings, construction administration. We stay until handover." },
                ].map((it, i) => (
                  <div key={i} style={{ display: "grid", gridTemplateColumns: "120px 1fr", padding: "20px 0", borderTop: i ? "var(--hairline)" : 0 }}>
                    <div className="mono" style={{ color: "var(--color-primary)", fontSize: 12, letterSpacing: ".1em" }}>{it.t}</div>
                    <div>{it.b}</div>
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

window.ServicesPage = ServicesPage;
