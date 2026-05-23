// About page
function AboutPage({ go }) {
  return (
    <div className="page">
      <PageHeader
        crumb={<span>About</span>}
        title="Quiet rooms,<br/><i>loud</i> ideas."
        sub={<>A 12-person architecture studio in Lagos. We design at every scale — from a doorway detail to a 120-hectare master plan.</>}
      />

      <section className="section">
        <div className="container">
          <div className="split reveal">
            <div>
              <Eyebrow>Our story</Eyebrow>
              <h2 className="display-md" style={{ maxWidth: "20ch" }}>Founded in 2011, we're a studio of architects, interior designers, and urban planners working on the spaces of West Africa's next decade.</h2>
            </div>
            <div>
              <p style={{ fontSize: 17, lineHeight: 1.7, marginBottom: 16 }}>
                We started with three people in a one-room studio in Yaba. Fifteen years later, we still operate the same way — small teams, slow phases, every drawing reviewed by a principal. We don't do volume. We do the work twice if we have to.
              </p>
              <p style={{ fontSize: 17, lineHeight: 1.7 }}>
                Our practice is rooted in a few unfashionable beliefs: that buildings should age gracefully, that material honesty matters more than novelty, and that a good plan is worth ten beautiful renderings.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Image */}
      <section className="section--tight">
        <div className="container">
          <div className="reveal" style={{ borderRadius: 16, overflow: "hidden", border: "var(--hairline)" }}>
            <image-slot
              id="about-image-1"
              shape="rect"
              placeholder="Drop a studio interior or team-at-work photo"
              style={{ display: "block", width: "100%", aspectRatio: "16/7", background: "var(--color-canvas-soft)" }}
              src={IMG("1497366754035-f200968a6e72", 2200)}
            ></image-slot>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="section">
        <div className="container">
          <div style={{ marginBottom: 32 }}>
            <Eyebrow>By the numbers</Eyebrow>
            <h2 className="display-lg" style={{ maxWidth: "18ch" }}>Fifteen years, one philosophy — paid attention to.</h2>
          </div>
          <StatGrid stats={STATS} />
        </div>
      </section>

      {/* Process */}
      <section className="section">
        <div className="container">
          <div className="split" style={{ marginBottom: 48 }}>
            <div>
              <Eyebrow>How we work</Eyebrow>
              <h2 className="display-lg" style={{ maxWidth: "14ch" }}>Four phases. No surprises.</h2>
            </div>
            <p style={{ alignSelf: "end", maxWidth: 460 }}>Every project moves through the same four stages. We name them out loud so clients always know where we are — and what comes next.</p>
          </div>
          <div className="process-grid reveal">
            {PROCESS.map((p) => (
              <div className="process-card" key={p.num}>
                <div className="process-card__num">{p.num} / 04</div>
                <div className="process-card__title">{p.title}</div>
                <div className="process-card__body">{p.body}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Principles */}
      <section className="section">
        <div className="container">
          <div className="split reveal">
            <div>
              <Eyebrow>What we believe</Eyebrow>
              <h2 className="display-lg" style={{ maxWidth: "14ch" }}>A short, unfashionable manifesto.</h2>
            </div>
            <div className="svc-list">
              {[
                { t: "Material honesty", b: "Plaster as plaster. Concrete as concrete. Wood as wood — never asked to imitate something it isn't." },
                { t: "The plan is the building", b: "Plans are not service drawings. They are the building. We obsess over them." },
                { t: "Site is sovereign", b: "We visit before we sketch, and we sketch on-site. The building responds to its place — not the other way around." },
                { t: "Build to last 50 years", b: "Trends pass in eighteen months. Our buildings stay. We design accordingly." },
              ].map((it, i) => (
                <div className="svc-row" key={i} style={{ gridTemplateColumns: "80px 1fr" }}>
                  <div className="svc-row__num mono">0{i + 1}</div>
                  <div>
                    <div className="svc-row__title">{it.t}</div>
                    <div className="svc-row__sub" style={{ marginTop: 6 }}>{it.b}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="section">
        <div className="container">
          <div className="split" style={{ marginBottom: 48 }}>
            <div>
              <Eyebrow>The studio</Eyebrow>
              <h2 className="display-lg" style={{ maxWidth: "14ch" }}>Three people in front of the studio.</h2>
            </div>
            <p style={{ alignSelf: "end", maxWidth: 420 }}>And nine more behind every drawing we send out. We hire slowly and stay together — most of the team has been here over five years.</p>
          </div>
          <div className="team-grid reveal">
            {TEAM.map((t) => (
              <div className="team-card" key={t.name} data-cursor="hover">
                <div className="team-card__media"><img src={t.img} alt={t.name} loading="lazy" /></div>
                <div className="team-card__name">{t.name}</div>
                <div className="team-card__role mono">{t.role}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <ContactCTA go={go} />
    </div>
  );
}

window.AboutPage = AboutPage;
