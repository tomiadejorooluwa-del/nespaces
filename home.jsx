// Home page
function HomePage({ go, tweaks }) {
  const featProjects = PROJECTS.slice(0, 6);
  return (
    <div className="page">
      {/* HERO */}
      <section className="hero">
        <div className="hero__media">
          <img className="hero__img" src={HERO_IMG} alt="" />
          <div className="hero__scrim"></div>
          <div className="hero__inner">
            <div className="hero__meta">
              <span>Redefining Spaces, Elevating Lifestyles</span>
              <span>Build with Intention</span>
              <span>Based in Lagos</span>
            </div>
            <div className="hero__cta-stack">
              <p className="hero__sub">Minimal. Modern. Meaningful. We design spaces that make a statement — without saying a word.</p>
              <a className="btn btn--primary" href="#/contact" onClick={(e) => { e.preventDefault(); go("contact"); }}>
                Start your project<span className="btn__chev"><Icon name="arrowRight" size={14}/></span>
              </a>
            </div>
            <h1 className="hero__title">Ne<i>spaces</i></h1>
            <div className="hero__stats">
              {STATS.map((s, i) => (
                <div className="stat-card" key={i}>
                  <div className="stat-card__num">
                    <CountUp to={s.num} plus={s.plus} />
                  </div>
                  <div className="stat-card__label">{s.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ABOUT TEASER — split layout */}
      <section className="section">
        <div className="container">
          <div className="split reveal">
            <div className="split__title">
              <Eyebrow>About Us</Eyebrow>
              <h2 className="display-lg" style={{ maxWidth: "14ch" }}>Our vision is to create spaces that inspire and endure.</h2>
            </div>
            <div>
              <p style={{ fontSize: 17, lineHeight: 1.6, marginBottom: 24 }}>
                You have the vision. We have the framework to make it real. Our studio is built on two core principles — precision in our methods, and care in our craft. We dissect the complexities, manage the risk, and deliver with a level of accuracy and dedication that sets a new standard for what good work looks like in this part of the world.
              </p>
              <Btn variant="primary" onClick={() => go("about")}>More about us</Btn>
            </div>
          </div>
        </div>
      </section>

      {/* USER-DROPPABLE BIG IMAGE — image-slot */}
      <section className="section--tight">
        <div className="container">
          <div className="reveal" style={{ borderRadius: 16, overflow: "hidden", border: "var(--hairline)" }}>
            <image-slot
              id="home-feature-image"
              shape="rect"
              placeholder="Drop a 16:9 hero image — site shot, model photo, drone view"
              style={{ display: "block", width: "100%", aspectRatio: "16/7", background: "var(--color-canvas-soft)" }}
              src={IMG("1600573472556-e636c2acda88", 2200)}
            ></image-slot>
          </div>
        </div>
      </section>

      {/* CAROUSEL */}
      <section className="section">
        <div className="container">
          <ProjectCarousel items={featProjects} />
          <div style={{ marginTop: 8, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <p style={{ maxWidth: 480 }}>Discover a curated selection of our most exceptional projects from across Africa and beyond.</p>
            <Btn variant="primary" onClick={() => go("projects")}>See all projects</Btn>
          </div>
        </div>
      </section>

      {/* SERVICES TEASER + sketch block */}
      <section className="section">
        <div className="container">
          <div className="split reveal">
            <div>
              <Eyebrow>What we do</Eyebrow>
              <h2 className="display-lg" style={{ maxWidth: "16ch" }}>We blend creativity and precision to design spaces that inspire and endure.</h2>
              <p style={{ marginTop: 24, maxWidth: 480 }}>From a 4-bedroom home to a 120-hectare master plan — we work at every scale, with the same level of attention.</p>
              <div style={{ marginTop: 32 }}>
                <Btn variant="primary" onClick={() => go("contact")}>Start your project</Btn>
              </div>
            </div>
            <div>
              <div className="svc-list">
                {SERVICES.slice(0, 4).map((s, i) => (
                  <div className="svc-row" key={s.id} onClick={() => go("services")}>
                    <div className="svc-row__num mono">(Service 0{i + 1})</div>
                    <div>
                      <div className="svc-row__title">{s.title}</div>
                    </div>
                    <div />
                    <div className="svc-row__arrow"><Icon name="arrowUpRight" size={16} /></div>
                  </div>
                ))}
              </div>
              <div style={{ marginTop: 24, textAlign: "right" }}>
                <a href="#/services" onClick={(e) => { e.preventDefault(); go("services"); }}
                   className="mono" style={{ color: "var(--color-primary)", textDecoration: "none" }}>
                  See all 9 services →
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* GALLERY GRID */}
      <section className="section">
        <div className="container">
          <div className="split" style={{ marginBottom: 48 }}>
            <div>
              <Eyebrow>Our gallery</Eyebrow>
              <h2 className="display-lg" style={{ maxWidth: "14ch" }}>A showcase of vision, craft, and form.</h2>
            </div>
            <p style={{ alignSelf: "end", maxWidth: 420 }}>Click through to projects — a closer look at how we worked, what we built, and what the spaces feel like a year later.</p>
          </div>
          <div className="proj-grid reveal">
            <div className="proj-cell proj-cell--med"><ProjectCard p={PROJECTS[3]} /></div>
            <div className="proj-cell proj-cell--narrow"><ProjectCard p={PROJECTS[4]} /></div>
            <div className="proj-cell proj-cell--narrow"><ProjectCard p={PROJECTS[5]} /></div>
            <div className="proj-cell proj-cell--med"><ProjectCard p={PROJECTS[6]} /></div>
          </div>
        </div>
      </section>

      {/* Testimonial */}
      <section className="section">
        <div className="container">
          <div className="quote-block reveal">
            <div className="split">
              <div className="mono" style={{ color: "var(--color-muted)", fontSize: 13, letterSpacing: ".1em", textTransform: "uppercase" }}>
                What our clients say
              </div>
              <div>
                <div className="quote-block__text">"{TESTIMONIAL.text}"</div>
                <div className="quote-block__author">
                  <div className="quote-block__avatar"><img src={TESTIMONIAL.avatar} alt="" /></div>
                  <div>
                    <div style={{ color: "var(--color-ink)" }}>{TESTIMONIAL.author}</div>
                    <div>{TESTIMONIAL.role}</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <ContactCTA go={go} />
    </div>
  );
}

window.HomePage = HomePage;
