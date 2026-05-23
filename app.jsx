// App — router, tweaks panel, cursor
const TWEAK_DEFAULTS = /*EDITMODE-BEGIN*/{
  "accent": "#f54e00",
  "heroStyle": "photo",
  "density": "comfortable",
  "showCursor": true
}/*EDITMODE-END*/;

function parseRoute() {
  const h = (window.location.hash || "#/").replace(/^#\/?/, "");
  const r = h.split("/")[0] || "home";
  return ["home", "about", "services", "projects", "stories", "contact"].includes(r) ? r : "home";
}

function App() {
  const [route, setRoute] = useState(parseRoute());
  const t = (window.useTweaks || (() => [TWEAK_DEFAULTS, () => {}]))(TWEAK_DEFAULTS);
  const tweaks = t[0]; const setTweak = t[1];

  // routing
  useEffect(() => {
    const onHash = () => setRoute(parseRoute());
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);
  const go = useCallback((r) => {
    window.location.hash = "#/" + r;
    setRoute(r);
    requestAnimationFrame(() => window.scrollTo({ top: 0, behavior: "instant" in window ? "instant" : "auto" }));
  }, []);

  useCursor();
  useReveal();

  // apply tweak: accent color (override CSS var)
  useEffect(() => {
    document.documentElement.style.setProperty("--color-primary", tweaks.accent || "#f54e00");
    // darker active variant — simple darken via mix
    document.documentElement.style.setProperty(
      "--color-primary-active",
      shadeColor(tweaks.accent || "#f54e00", -12)
    );
  }, [tweaks.accent]);

  // density tweak
  useEffect(() => {
    document.documentElement.style.setProperty(
      "--space-section",
      tweaks.density === "compact" ? "56px" :
      tweaks.density === "spacious" ? "112px" : "80px"
    );
  }, [tweaks.density]);

  // show/hide custom cursor
  useEffect(() => {
    document.body.style.cursor = tweaks.showCursor ? "none" : "auto";
    const c = document.getElementById("ns-cursor");
    if (c) c.style.display = tweaks.showCursor ? "" : "none";
  }, [tweaks.showCursor]);

  let Page = HomePage;
  if (route === "about")    Page = AboutPage;
  if (route === "services") Page = ServicesPage;
  if (route === "projects") Page = ProjectsPage;
  if (route === "stories")  Page = StoriesPage;
  if (route === "contact")  Page = ContactPage;

  return (
    <>
      <Nav route={route} go={go} />
      <main key={route} data-screen-label={route}>
        <Page go={go} tweaks={tweaks} />
      </main>
      <Footer go={go} />

      {/* Tweaks panel */}
      {window.TweaksPanel && (
        <TweaksPanel title="Tweaks">
          <TweakSection label="Brand" />
          <TweakColor label="Accent" value={tweaks.accent}
            onChange={(v) => setTweak("accent", v)}
            options={["#f54e00", "#1f8a65", "#26251e", "#cf2d56", "#c08532"]} />

          <TweakSection label="Layout" />
          <TweakRadio label="Density" value={tweaks.density}
            options={[
              { value: "compact",     label: "Compact" },
              { value: "comfortable", label: "Default" },
              { value: "spacious",    label: "Spacious" },
            ]}
            onChange={(v) => setTweak("density", v)} />

          <TweakSection label="Interaction" />
          <TweakToggle label="Custom cursor" value={tweaks.showCursor}
            onChange={(v) => setTweak("showCursor", v)} />
        </TweaksPanel>
      )}
    </>
  );
}

// helper: lighten/darken a hex
function shadeColor(hex, percent) {
  const num = parseInt(hex.replace("#", ""), 16);
  const r = Math.max(0, Math.min(255, (num >> 16) + Math.round(255 * percent / 100)));
  const g = Math.max(0, Math.min(255, ((num >> 8) & 0xff) + Math.round(255 * percent / 100)));
  const b = Math.max(0, Math.min(255, (num & 0xff) + Math.round(255 * percent / 100)));
  return "#" + [r, g, b].map((v) => v.toString(16).padStart(2, "0")).join("");
}

ReactDOM.createRoot(document.getElementById("root")).render(<App />);
