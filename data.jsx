// Nespaces — content data
// Unsplash photo IDs chosen for warm, editorial architecture vibes.

const IMG = (id, w = 1600) => {
  const k = `img_${id}_${w}`;
  if (typeof window !== "undefined" && window.__resources && window.__resources[k]) return window.__resources[k];
  return `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=80`;
};

const HERO_IMG = IMG("1600585154340-be6161a56a0c", 2200);

const STATS = [
  { num: 15, plus: true, label: "Years shaping the city's skyline" },
  { num: 120, plus: true, label: "Spaces designed across Africa" },
  { num: 84, plus: true, label: "Clients we still hear from" },
  { num: 9,  plus: true, label: "Awards on the studio shelf" },
];

const SERVICES = [
  { id: "residential",  title: "Residential",          blurb: "Family homes, villas, and second residences — designed for how you actually live." },
  { id: "commercial",   title: "Commercial",           blurb: "Offices, retail, and mixed-use spaces that respect the bottom line and the people inside." },
  { id: "interior",     title: "Interior Design",      blurb: "Material, light, and proportion — the things you feel before you can name them." },
  { id: "renovation",   title: "Renovation & Restoration", blurb: "Bringing old bones into new life without erasing the history in the walls." },
  { id: "experience",   title: "Experience Centres",   blurb: "Brand-led spaces that hold a story longer than a billboard ever could." },
  { id: "hospitality",  title: "Hospitality",          blurb: "Hotels, restaurants, and lounges where every detail is part of the welcome." },
  { id: "urban",        title: "Urban Planning",       blurb: "Streets, blocks, and neighbourhoods — design at the scale of public life." },
  { id: "masterplan",   title: "Master Planning",      blurb: "Long-horizon plans for estates, campuses, and mixed-development projects." },
  { id: "landmarks",    title: "Landmarks",            blurb: "Civic and cultural projects designed to outlive the brief that started them." },
];

const PROJECTS = [
  { id: 1, title: "Marina House",        loc: "Ikoyi, Lagos",     cat: "Residential",  year: 2024,
    img: IMG("1600596542815-ffad4c1539a9", 1400),
    desc: "A four-bedroom waterfront residence that opens to the lagoon on three sides." },
  { id: 2, title: "Atelier Banana Island", loc: "Lagos",          cat: "Residential",  year: 2024,
    img: IMG("1600585154340-be6161a56a0c", 1400),
    desc: "Material-led private home built around an interior courtyard and reflecting pool." },
  { id: 3, title: "The Canopy",          loc: "Lekki, Lagos",     cat: "Residential",  year: 2023,
    img: IMG("1600607687939-ce8a6c25118c", 1400),
    desc: "Tropical pavilion-style family compound under a slatted timber roof." },
  { id: 4, title: "Maréa Flagship",      loc: "Victoria Island",  cat: "Experience",   year: 2024,
    img: IMG("1600210492486-724fe5c67fb0", 1400),
    desc: "Experience centre for a fashion house — concrete shell, brass details, theatre-grade lighting." },
  { id: 5, title: "Ọmọlúwàbí Hotel",     loc: "Ibadan",           cat: "Hospitality",  year: 2023,
    img: IMG("1564013799919-ab600027ffc6", 1400),
    desc: "A 48-room boutique hotel rooted in Yorùbá vernacular and modern proportion." },
  { id: 6, title: "Studio 27",           loc: "Yaba, Lagos",      cat: "Commercial",   year: 2023,
    img: IMG("1497366754035-f200968a6e72", 1400),
    desc: "Adaptive reuse of a 1970s warehouse for a creative tech firm." },
  { id: 7, title: "Akin Pavilion",       loc: "Abuja",            cat: "Landmarks",    year: 2022,
    img: IMG("1600573472556-e636c2acda88", 1400),
    desc: "Public pavilion at the city's central park — a meeting place, a shelter, a landmark." },
  { id: 8, title: "Lekki Coastal Plan",  loc: "Lekki Phase II",   cat: "Urban",        year: 2025,
    img: IMG("1600566753190-17f0baa2a6c3", 1400),
    desc: "Master plan for a 120-hectare coastal community with a 30-year horizon." },
  { id: 9, title: "Quarter Lagos",       loc: "Surulere",         cat: "Renovation",   year: 2024,
    img: IMG("1600210491892-03d54c0aaf87", 1400),
    desc: "Restoration of a 1930s colonial-era building into a co-living quarter." },
  { id: 10, title: "Òrun Tower",         loc: "Eko Atlantic",     cat: "Commercial",   year: 2025,
    img: IMG("1600573472550-8090b5e0745e", 1400),
    desc: "A 14-storey office tower with a planted facade and shaded street-level plaza." },
];

const CATEGORIES = ["All", "Residential", "Commercial", "Hospitality", "Experience", "Urban", "Landmarks", "Renovation"];

const PROCESS = [
  { num: "01", title: "Listen",  body: "Site visits, conversations, and quiet observation. We don't sketch until we understand the brief." },
  { num: "02", title: "Sketch",  body: "Hand drawings first. Massing studies, sun paths, sight lines — the bones before the cladding." },
  { num: "03", title: "Build",   body: "Detailed drawings, BIM, and weekly site walks. Our drawings are written to be built from, not admired." },
  { num: "04", title: "Hand over", body: "We stay through occupancy. Real architecture is judged a year after move-in, not on opening day." },
];

const TEAM = [
  { name: "Tobi Adejo",      role: "Founding Principal", img: IMG("1507003211169-0a1dd7228f2d", 800) },
  { name: "Adaobi Mensah",   role: "Design Director",    img: IMG("1573497019940-1c28c88b4f3e", 800) },
  { name: "Femi Okonkwo",    role: "Studio Lead",        img: IMG("1492562080023-ab3db95bfbce", 800) },
];

const STORIES = [
  { tag: "Journal",    date: "Mar 2026", title: "Designing for a city that doesn't stand still",
    desc: "Notes from a year of building in Lagos — heat, traffic, and the kind of light you can't replicate.",
    img: IMG("1600585154340-be6161a56a0c", 1200), feat: true },
  { tag: "Case Study", date: "Feb 2026", title: "Inside Marina House",
    desc: "How a four-month conversation with the client shaped every threshold.",
    img: IMG("1600596542815-ffad4c1539a9", 1000) },
  { tag: "Press",      date: "Jan 2026", title: "Featured in Dezeen — 'African studios to watch'",
    desc: "A short interview about the studio's first decade.",
    img: IMG("1600210492486-724fe5c67fb0", 1000) },
  { tag: "Process",    date: "Dec 2025", title: "Why we still sketch in pencil",
    desc: "Software-first design has a cost. A defence of the slow phase.",
    img: IMG("1497366754035-f200968a6e72", 1000) },
  { tag: "Award",      date: "Nov 2025", title: "AAANG Award — Best Residential, 2025",
    desc: "The Canopy wins the AAANG residential prize.",
    img: IMG("1600607687939-ce8a6c25118c", 1000) },
  { tag: "Journal",    date: "Oct 2025", title: "On material honesty",
    desc: "Plaster as plaster. Concrete as concrete. A short essay.",
    img: IMG("1600573472556-e636c2acda88", 1000) },
];

const TESTIMONIAL = {
  text: "They didn't sell us a vision. They listened until the vision was already ours, then drew it.",
  author: "Bukola Johnson",
  role: "Owner, Capital Front",
  avatar: IMG("1494790108377-be9c29b29330", 240),
};

const NAV_ITEMS = [
  { id: "home",     label: "Home" },
  { id: "about",    label: "About" },
  { id: "services", label: "Services" },
  { id: "projects", label: "Projects" },
  { id: "stories",  label: "Stories" },
];

Object.assign(window, {
  IMG, HERO_IMG, STATS, SERVICES, PROJECTS, CATEGORIES, PROCESS, TEAM,
  STORIES, TESTIMONIAL, NAV_ITEMS,
});
