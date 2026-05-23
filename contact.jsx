// Contact page — form with validation
function ContactPage({ go }) {
  const [form, setForm] = useState({
    name: "", email: "", phone: "", service: "", budget: "", message: ""
  });
  const [touched, setTouched] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [success, setSuccess] = useState(false);

  const errors = useMemo(() => {
    const e = {};
    if (!form.name.trim()) e.name = "Tell us what to call you.";
    if (!form.email.trim()) e.email = "We'll need an email to reply.";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = "That email doesn't look right.";
    if (form.phone && !/^[+\d\s()\-]{6,}$/.test(form.phone)) e.phone = "Use digits and + only.";
    if (!form.service) e.service = "Pick the closest service.";
    if (!form.message.trim()) e.message = "Even a sentence helps.";
    else if (form.message.trim().length < 12) e.message = "A little more, please.";
    return e;
  }, [form]);

  const show = (k) => (touched[k] || submitted) && errors[k];

  const onChange = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));
  const onBlur = (k) => () => setTouched((t) => ({ ...t, [k]: true }));

  const submit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    if (Object.keys(errors).length === 0) {
      setSuccess(true);
      // simulate send — in real life this would POST to a backend or mailto
      setTimeout(() => {
        // reset for demo purposes after 6s
      }, 0);
    }
  };

  return (
    <div className="page">
      <PageHeader
        crumb={<span>Contact</span>}
        title="Let's talk<br/>about <i>your space</i>."
        sub={<>We respond to every enquiry within 48 hours, usually sooner. The more you can tell us about the site, programme, and timeline, the better.</>}
      />

      <section className="section">
        <div className="container">
          <div className="split" style={{ alignItems: "start" }}>
            {/* Left — meta */}
            <div>
              <Eyebrow>Ways to reach us</Eyebrow>
              <h3 className="display-md" style={{ maxWidth: "14ch", marginBottom: 32 }}>The fastest path is the form, but the door is open either way.</h3>

              <div style={{ display: "grid", gap: 24 }}>
                <div style={{ display: "grid", gridTemplateColumns: "40px 1fr", gap: 16, alignItems: "start" }}>
                  <div style={{ width: 36, height: 36, borderRadius: 8, background: "var(--color-canvas-soft)", border: "var(--hairline)", display: "grid", placeItems: "center" }}>
                    <Icon name="mail" size={18} />
                  </div>
                  <div>
                    <div className="mono" style={{ fontSize: 12, color: "var(--color-muted)", letterSpacing: ".1em", textTransform: "uppercase", marginBottom: 4 }}>Email</div>
                    <a href="mailto:adejo.tobi@gmail.com" style={{ fontSize: 18, color: "var(--color-ink)" }}>adejo.tobi@gmail.com</a>
                  </div>
                </div>
                <div style={{ display: "grid", gridTemplateColumns: "40px 1fr", gap: 16, alignItems: "start" }}>
                  <div style={{ width: 36, height: 36, borderRadius: 8, background: "var(--color-canvas-soft)", border: "var(--hairline)", display: "grid", placeItems: "center" }}>
                    <Icon name="pin" size={18} />
                  </div>
                  <div>
                    <div className="mono" style={{ fontSize: 12, color: "var(--color-muted)", letterSpacing: ".1em", textTransform: "uppercase", marginBottom: 4 }}>Studio</div>
                    <div style={{ fontSize: 18 }}>22, Bourdillon Road<br/>Ikoyi, Lagos · Nigeria</div>
                  </div>
                </div>
                <div style={{ display: "grid", gridTemplateColumns: "40px 1fr", gap: 16, alignItems: "start" }}>
                  <div style={{ width: 36, height: 36, borderRadius: 8, background: "var(--color-canvas-soft)", border: "var(--hairline)", display: "grid", placeItems: "center" }}>
                    <Icon name="phone" size={18} />
                  </div>
                  <div>
                    <div className="mono" style={{ fontSize: 12, color: "var(--color-muted)", letterSpacing: ".1em", textTransform: "uppercase", marginBottom: 4 }}>By appointment</div>
                    <div style={{ fontSize: 18 }}>Tue – Fri · 10:00 – 17:00</div>
                  </div>
                </div>
              </div>

              <div style={{ marginTop: 40, padding: 24, background: "var(--color-canvas-soft)", border: "var(--hairline)", borderRadius: 12 }}>
                <div className="mono" style={{ color: "var(--color-primary)", fontSize: 12, letterSpacing: ".1em", textTransform: "uppercase", marginBottom: 10 }}>2026 availability</div>
                <p style={{ color: "var(--color-ink)" }}>We're taking on three new residential and one civic project for Q4 2026. Reach out by August to be considered.</p>
              </div>
            </div>

            {/* Right — form */}
            <div>
              <form className="form" onSubmit={submit} noValidate>
                {success ? (
                  <div className="form__success">
                    <Icon name="check" size={20} />
                    <div>
                      <div style={{ fontWeight: 500 }}>Thanks — message received.</div>
                      <div style={{ color: "var(--color-body)", marginTop: 2, fontSize: 13 }}>
                        We'll reply to <strong>{form.email}</strong> within 48 hours.
                      </div>
                    </div>
                  </div>
                ) : null}

                <div className="form__row">
                  <div className={"form__field" + (show("name") ? " form__field--err" : "")}>
                    <label className="form__label">Your name</label>
                    <input className="form__input" type="text" placeholder="Ada Okonkwo"
                      value={form.name} onChange={onChange("name")} onBlur={onBlur("name")} />
                    {show("name") && <div className="form__error"><Icon name="alert" size={14} />{errors.name}</div>}
                  </div>
                  <div className={"form__field" + (show("email") ? " form__field--err" : "")}>
                    <label className="form__label">Email</label>
                    <input className="form__input" type="email" placeholder="you@studio.com"
                      value={form.email} onChange={onChange("email")} onBlur={onBlur("email")} />
                    {show("email") && <div className="form__error"><Icon name="alert" size={14} />{errors.email}</div>}
                  </div>
                </div>

                <div className="form__row">
                  <div className={"form__field" + (show("phone") ? " form__field--err" : "")}>
                    <label className="form__label">Phone (optional)</label>
                    <input className="form__input" type="tel" placeholder="+234 ..."
                      value={form.phone} onChange={onChange("phone")} onBlur={onBlur("phone")} />
                    {show("phone") && <div className="form__error"><Icon name="alert" size={14} />{errors.phone}</div>}
                  </div>
                  <div className={"form__field" + (show("service") ? " form__field--err" : "")}>
                    <label className="form__label">Service</label>
                    <select className="form__select" value={form.service} onChange={onChange("service")} onBlur={onBlur("service")}>
                      <option value="">Choose one…</option>
                      {SERVICES.map((s) => <option key={s.id} value={s.id}>{s.title}</option>)}
                      <option value="other">Something else</option>
                    </select>
                    {show("service") && <div className="form__error"><Icon name="alert" size={14} />{errors.service}</div>}
                  </div>
                </div>

                <div className="form__field">
                  <label className="form__label">Budget range (optional)</label>
                  <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 8 }}>
                    {["< $100k", "$100–500k", "$500k–2M", "$2M+"].map((b) => (
                      <button type="button" key={b}
                        className={"chip" + (form.budget === b ? " is-active" : "")}
                        onClick={() => setForm((f) => ({ ...f, budget: b }))}>{b}</button>
                    ))}
                  </div>
                </div>

                <div className={"form__field" + (show("message") ? " form__field--err" : "")}>
                  <label className="form__label">Tell us about it</label>
                  <textarea className="form__textarea" rows="5"
                    placeholder="The site, the brief, the timeline — even a couple sentences is plenty for a first reply."
                    value={form.message} onChange={onChange("message")} onBlur={onBlur("message")} />
                  {show("message") && <div className="form__error"><Icon name="alert" size={14} />{errors.message}</div>}
                </div>

                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 8, gap: 16, flexWrap: "wrap" }}>
                  <div className="mono" style={{ fontSize: 12, color: "var(--color-muted)" }}>
                    We respond within 48 hours · Lagos time
                  </div>
                  <Btn variant="primary" >Send message</Btn>
                </div>
              </form>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

window.ContactPage = ContactPage;
