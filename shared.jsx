// Shared components & hooks for Nespaces Architecture

const { useState, useEffect, useRef, useCallback, useMemo } = React;

// ——————— Icons (lucide-style, 1.5px stroke) ———————
const Icon = ({ name, size = 18, ...rest }) => {
  const stroke = { width: 1.5, fill: "none", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round" };
  const paths = {
    arrowRight: <><path d="M5 12h14" {...stroke} /><path d="m13 6 6 6-6 6" {...stroke} /></>,
    arrowLeft: <><path d="M19 12H5" {...stroke} /><path d="m11 18-6-6 6-6" {...stroke} /></>,
    arrowUpRight: <><path d="M7 17 17 7" {...stroke} /><path d="M8 7h9v9" {...stroke} /></>,
    chevR: <><path d="m9 6 6 6-6 6" {...stroke} /></>,
    chevL: <><path d="m15 6-6 6 6 6" {...stroke} /></>,
    check: <><path d="M20 6 9 17l-5-5" {...stroke} /></>,
    alert: <><circle cx="12" cy="12" r="9" {...stroke} /><path d="M12 8v4M12 16h.01" {...stroke} /></>,
    play: <><path d="M5 4v16l14-8z" fill="currentColor" stroke="currentColor" strokeWidth="1.2" strokeLinejoin="round" /></>,
    plus: <><path d="M12 5v14M5 12h14" {...stroke} /></>,
    mail: <><rect x="3" y="5" width="18" height="14" rx="2" {...stroke} /><path d="m3 7 9 6 9-6" {...stroke} /></>,
    pin: <><path d="M12 21s-7-6.5-7-12a7 7 0 1 1 14 0c0 5.5-7 12-7 12Z" {...stroke} /><circle cx="12" cy="9" r="2.5" {...stroke} /></>,
    phone: <><path d="M22 16.92V21a1 1 0 0 1-1.1 1 19 19 0 0 1-8.27-3.07 19 19 0 0 1-6-6A19 19 0 0 1 3.55 4.1 1 1 0 0 1 4.54 3h4.09a1 1 0 0 1 1 .76l1 4a1 1 0 0 1-.27.95l-2.2 2.2a16 16 0 0 0 6 6l2.2-2.2a1 1 0 0 1 .95-.27l4 1a1 1 0 0 1 .69.92Z" {...stroke} /></>,
    sparkle: <><path d="M12 3v3M12 18v3M3 12h3M18 12h3M5 5l2 2M17 17l2 2M5 19l2-2M17 7l2-2" {...stroke} /></>
  };
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" {...rest}>{paths[name]}</svg>);

};

// ——————— Cursor follower ———————
function useCursor() {
  useEffect(() => {
    const el = document.getElementById("ns-cursor");
    if (!el) return;
    let raf = null,tx = -100,ty = -100,cx = -100,cy = -100;

    const move = (e) => {tx = e.clientX;ty = e.clientY;};
    const loop = () => {
      cx += (tx - cx) * 0.22;
      cy += (ty - cy) * 0.22;
      el.style.transform = `translate(${cx}px, ${cy}px) translate(-50%, -50%)`;
      raf = requestAnimationFrame(loop);
    };
    const setState = (s, label = "") => {
      el.dataset.state = s || "";
      el.textContent = label;
    };
    const onOver = (e) => {
      const t = e.target.closest("[data-cursor]");
      if (t) {
        const v = t.dataset.cursor || "hover";
        setState(v, t.dataset.cursorLabel || "");
      } else if (e.target.closest("a,button,.project-card,.svc-row,.chip,.nav__link,.footer__col a")) {
        setState("hover");
      } else {setState("");}
    };
    window.addEventListener("mousemove", move, { passive: true });
    document.addEventListener("mouseover", onOver);
    raf = requestAnimationFrame(loop);
    return () => {
      window.removeEventListener("mousemove", move);
      document.removeEventListener("mouseover", onOver);
      cancelAnimationFrame(raf);
    };
  }, []);
}

// ——————— Reveal on scroll ———————
function useReveal() {
  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {e.target.classList.add("is-in");obs.unobserve(e.target);}
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    document.querySelectorAll(".reveal:not(.is-in)").forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  });
}

// ——————— Animated count-up ———————
function CountUp({ to, duration = 1600, plus = false, prefix = "" }) {
  const [n, setN] = useState(0);
  const ref = useRef(null);
  const started = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting && !started.current) {
          started.current = true;
          const start = performance.now();
          const step = (t) => {
            const p = Math.min(1, (t - start) / duration);
            // easeOutCubic
            const eased = 1 - Math.pow(1 - p, 3);
            setN(Math.round(to * eased));
            if (p < 1) requestAnimationFrame(step);
          };
          requestAnimationFrame(step);
        }
      });
    }, { threshold: 0.4 });
    obs.observe(el);
    return () => obs.disconnect();
  }, [to, duration]);

  return (
    <span ref={ref} style={{ display: "inline-flex", alignItems: "baseline" }}>
      {prefix}{n}{plus && <span style={{ fontSize: ".7em", marginLeft: 2 }}>+</span>}
    </span>);

}

// ——————— Nav ———————
function Nav({ route, go }) {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 8);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  return (
    <nav className={"nav" + (scrolled ? " is-scrolled" : "")}>
      <div className="nav__inner">
        <a className="nav__brand" href="#/" onClick={(e) => {e.preventDefault();go("home");}}>
          <span className="nav__brand-mark">N</span>
          <span className="nav__brand-name">Nespaces</span>
        </a>
        <div className="nav__links">
          {NAV_ITEMS.map((it) =>
          <a
            key={it.id}
            href={"#/" + it.id}
            className={"nav__link" + (route === it.id ? " is-active" : "")}
            onClick={(e) => {e.preventDefault();go(it.id);}}>
            {it.label}</a>
          )}
        </div>
        <a className="btn btn--primary nav__cta" href="#/contact" onClick={(e) => {e.preventDefault();go("contact");}}>
          Request a quote
          <span className="btn__chev"><Icon name="arrowRight" size={14} /></span>
        </a>
      </div>
    </nav>);

}

// ——————— Buttons ———————
const Btn = ({ children, variant = "primary", icon = "arrowRight", onClick, href }) => {
  const cls = "btn btn--" + variant;
  const inner =
  <>{children}<span className="btn__chev"><Icon name={icon} size={14} /></span></>;

  if (href) return <a className={cls} href={href} onClick={onClick}>{inner}</a>;
  return <button className={cls} onClick={onClick}>{inner}</button>;
};

// ——————— Eyebrow / label ———————
const Eyebrow = ({ children }) => <div className="eyebrow">{children}</div>;

// ——————— Stat grid (used on About & Home tail) ———————
const StatGrid = ({ stats = STATS }) =>
<div className="stat-grid">
    {stats.map((s, i) =>
  <div className="stat-grid__cell" key={i}>
        <div className="stat-grid__num">
          <CountUp to={s.num} plus={s.plus} />
        </div>
        <div className="stat-grid__label">{s.label}</div>
      </div>
  )}
  </div>;


// ——————— Project card ———————
const ProjectCard = ({ p }) =>
<article className="project-card" data-cursor="image" data-cursor-label="View →">
    <div className="project-card__media">
      <span className="project-card__badge">{p.cat}</span>
      <img className="project-card__img" src={p.img} alt={p.title} loading="lazy" />
    </div>
    <div className="project-card__meta">
      <div className="project-card__title">{p.title}</div>
      <div className="project-card__loc">{p.loc} · {p.year}</div>
    </div>
    {p.desc && <div className="project-card__desc">{p.desc}</div>}
  </article>;


// ——————— Project carousel ———————
function ProjectCarousel({ items }) {
  const trackRef = useRef(null);
  const scroll = (dir) => {
    const t = trackRef.current;
    if (!t) return;
    const w = t.firstChild ? t.firstChild.getBoundingClientRect().width + 20 : 400;
    t.scrollBy({ left: dir * w, behavior: "smooth" });
  };
  return (
    <div className="carousel">
      <div className="carousel__head">
        <div>
          <Eyebrow>Feature projects</Eyebrow>
          <h2 className="display-lg">What we've been up to — recent work from the studio.</h2>
        </div>
        <button className="car-arrow car-arrow--ghost" onClick={() => scroll(-1)} aria-label="Previous"><Icon name="chevL" size={20} /></button>
        <button className="car-arrow" onClick={() => scroll(1)} aria-label="Next"><Icon name="chevR" size={20} /></button>
      </div>
      <div className="carousel__track" ref={trackRef}>
        {items.map((p) => <ProjectCard p={p} key={p.id} />)}
      </div>
    </div>);

}

// ——————— Contact CTA banner ———————
function ContactCTA({ go }) {
  return (
    <section className="section">
      <div className="container">
        <div className="contact-cta reveal">
          <div className="contact-cta__inner">
            <div className="contact-cta__eyebrow">Let's build something</div>
            <h2 className="contact-cta__title">Have a site, a brief, or just an idea? We're listening.</h2>
            <p className="contact-cta__sub">We take on a small number of projects each year so we can stay close to every one. Tell us what you're imagining.</p>
            <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
              <a className="btn btn--primary" href="#/contact" onClick={(e) => {e.preventDefault();go("contact");}}>
                Start a project<span className="btn__chev"><Icon name="arrowRight" size={14} /></span>
              </a>
              <a className="btn" style={{ background: "transparent", color: "#fff", border: "1px solid rgba(255,255,255,.3)" }}
              href="mailto:adejo.tobi@gmail.com">info@nespaces.com

              </a>
            </div>
          </div>
        </div>
      </div>
    </section>);

}

// ——————— Footer ———————
function Footer({ go }) {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__top">
          <div>
            <div className="footer__brand-name">Nespaces.</div>
            <p style={{ maxWidth: 420 }}>An architecture and spatial design studio based in Lagos. We design residential, commercial, and civic spaces that age well and stay useful.</p>
            <div className="mono" style={{ marginTop: 24, color: "var(--color-muted)", fontSize: 13 }}>
              <div>69 Admiralty Way, Eti-Osa, Lekki 106104, Lagos</div>
              <div>info@nespaces.com</div>
            </div>
          </div>
          <div className="footer__col">
            <div className="footer__col-title">Studio</div>
            {NAV_ITEMS.map((it) =>
            <a key={it.id} href={"#/" + it.id} onClick={(e) => {e.preventDefault();go(it.id);}}>{it.label}</a>
            )}
          </div>
          <div className="footer__col">
            <div className="footer__col-title">Services</div>
            {SERVICES.slice(0, 6).map((s) =>
            <a key={s.id} href="#/services" onClick={(e) => {e.preventDefault();go("services");}}>{s.title}</a>
            )}
          </div>
          <div className="footer__col">
            <div className="footer__col-title">Social</div>
            <a href="#">Instagram</a>
            <a href="#">LinkedIn</a>
            <a href="#">Behance</a>
            <a href="#">Are.na</a>
          </div>
        </div>
        <div className="footer__bottom">
          <span>© 2026 Nespaces Studio · All rights reserved.</span>
          <span className="mono">v 2026.05</span>
        </div>
      </div>
    </footer>);

}

// ——————— Page header (inner pages) ———————
const PageHeader = ({ crumb, title, sub }) =>
<header className="page-header">
    <div className="container">
      <div className="crumbs"><span>Nespaces</span><span>/</span>{crumb}</div>
      <div className="page-header__row">
        <h1 className="page-header__title" dangerouslySetInnerHTML={{ __html: title }} />
        {sub && <div className="page-header__sub">{sub}</div>}
      </div>
    </div>
  </header>;


Object.assign(window, {
  Icon, useCursor, useReveal, CountUp, Nav, Btn, Eyebrow,
  StatGrid, ProjectCard, ProjectCarousel, ContactCTA, Footer, PageHeader
});