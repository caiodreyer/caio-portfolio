/*
  GENERAL SITE TEXT · ENGLISH VERSION
  ---------------------------------------------------------------
  Same fields as content/site.js. Edit the English text here.
  Projects in English live in content/projects.en.js.
*/
window.SITE_EN = {
  name: "Caio Dreyer",
  role: "Digital and UX/UI design",
  tagline: "Web, brand and art direction",
  location: "Porto Alegre, Brazil",

  intro: {
    eyebrow: "Professional profile",
    statement: "Digital and UX/UI designer focused on conversion. I build websites, landing pages, visual identities and campaigns for brands across different industries.",
    paragraphs: [
      "I work from content structure to the final interface, starting from each brand's identity and each project's goal."
    ]
  },

  divider: "Web, brand and content designed as one system.",

  about: {
    title: "About me",
    statement: "I'm a digital and UX/UI designer working on web, brand and content projects.",
    paragraphs: [
      "Throughout my career, I've handled the visual design for more than 20 clients and brands, in projects ranging from landing pages and websites to visual identities, campaigns and social media content.",
      "I also bring technology into the process: with Claude, I developed Python, PowerShell and FFmpeg scripts that automate steps of video production, and I use artificial intelligence as a support tool in my daily work.",
      "I'm a Product Design undergraduate at UFRGS, in Porto Alegre, Brazil."
    ],
    photo: { src: "img/caio.jpg", alt: "Caio Dreyer in a white shirt and sunglasses, leaning against a light wall in the late afternoon light" }
  },

  experience: [
    { years: "2025 — present", role: "Digital and UX/UI designer", place: "Grupo Brio", text: "Landing pages, institutional websites, social media, campaigns and digital materials for the agency's clients and for Brio itself.", link: { href: "#grupo-brio", label: "See clients" } },
    { years: "2025 — present", role: "AI video automation", place: "Independent project", text: "Python, PowerShell and FFmpeg scripts, developed with Claude as a programming partner, that automate steps of video production." },
    { years: "2024 — 2026", role: "Designer and social media", place: "Riki Imunizadora · freelance", text: "Social media pieces and seasonal campaigns, copywriting and content planning.", link: { href: "#riki-imunizadora", label: "See work" } },
    { years: "2020 — present", role: "Graphic and digital designer", place: "Freelance", text: "Visual identities and graphic materials for clients across industries." },
    { years: "2020 — 2021", role: "Art director", place: "Co.De · ESPM", text: "Branding and art direction at ESPM's student communication and design agency." }
  ],

  education: [
    { years: "2022 — 2027", course: "Product Design", place: "UFRGS" },
    { years: "2021 — 2022", course: "Design & Marketing", place: "ESPM" }
  ],

  languages: "Portuguese (native), English (advanced)",

  skills: {
    title: "What I do",
    items: [
      { icon: "monitor-smartphone", name: "UX/UI", text: "Interfaces for websites and landing pages, from structure to prototype." },
      { icon: "layout-template", name: "Landing pages", text: "Conversion-focused pages, from content architecture to final layout." },
      { icon: "pen-tool", name: "Visual identity", text: "Brands and visual systems that stay consistent across every touchpoint." },
      { icon: "megaphone", name: "Campaigns and social media", text: "Carousels, campaigns and social media pieces." },
      { icon: "component", name: "Design systems", text: "Colors, typography and components organized to keep things consistent." },
      { icon: "sparkles", name: "AI in the process", text: "Artificial intelligence as a daily support tool and to automate production steps." }
    ]
  },

  brands: "Brands I've worked with",

  method: {
    title: "Process",
    lede: "From briefing to delivery, the same steps in every project.",
    steps: [
      { icon: "message-square-text", name: "Briefing", text: "Understanding the client's goal, the audience and what the brand already has. It guides the whole way." },
      { icon: "search", name: "Research", text: "Looking into references, competitors and the audience, based on the goals set in the briefing." },
      { icon: "lightbulb", name: "Concept", text: "Defining the core idea and the content structure that will guide every visual decision." },
      { icon: "pencil-ruler", name: "Creation", text: "Craft and references come into play to turn the concept into a layout, a brand or a piece." },
      { icon: "scan-search", name: "Review", text: "With the project ready, I check that it does what was defined at the start: clarity, consistency and purpose." },
      { icon: "rocket", name: "Delivery", text: "Final, organized files, ready to publish or move on to development." }
    ],
    close: "Design is creation, but it's also method."
  },

  tools: {
    title: "Tools",
    groups: [
      { name: "Design and interface", items: [
        { name: "Figma", icon: "frame", logo: "img/tools/figma.png" },
        { name: "Adobe Photoshop", icon: "image", logo: "img/tools/photoshop.png" },
        { name: "Adobe Illustrator", icon: "pen-tool", logo: "img/tools/illustrator.png" },
        { name: "Adobe Premiere Pro", icon: "clapperboard", logo: "img/tools/premiere.png" },
        { name: "CapCut", icon: "scissors", logo: "img/tools/capcut.png" },
        { name: "Canva", icon: "palette", logo: "img/tools/canva.png" }
      ] },
      { name: "Artificial intelligence", items: [
        { name: "ChatGPT", icon: "message-circle", logo: "img/tools/chatgpt.png" },
        { name: "Claude", icon: "sparkle", logo: "img/tools/claude.png" },
        { name: "Gemini", icon: "sparkles", logo: "img/tools/gemini.png" }
      ] },
      { name: "Automation", items: [
        { name: "Python", icon: "component", logo: "img/tools/python.png" },
        { name: "FFmpeg", icon: "clapperboard", logo: "img/tools/ffmpeg.png" }
      ] }
    ]
  },

  /* Résumé PDF (currently the Portuguese version) */
  cv: "docs/curriculo-caio-dreyer.pdf",

  contact: {
    title: "Let's talk?",
    text: "I'm open to remote positions and new projects.",
    email: "caiodreyer@gmail.com",
    links: [
      { label: "LinkedIn", value: "linkedin.com/in/caiodreyer", href: "https://www.linkedin.com/in/caiodreyer" }
    ]
  },

  ui: {
    lang: "en",
    pageTitle: "Caio Dreyer Portfolio",
    metaDescription: "Portfolio of Caio Dreyer, digital and UX/UI designer focused on conversion: websites, landing pages, visual identities and campaigns for brands across different industries.",
    skip: "Skip to content",
    home: "Caio Dreyer, home",
    navLabel: "Main",
    nav: { work: "Work", about: "About", method: "Process", contact: "Contact" },
    langLabel: "Language",
    footer: "Digital and UX/UI design · Porto Alegre, Brazil",
    heroLabel: "Introduction",
    seeWork: "See work",
    moreAbout: "More about me",
    selectedWork: "Selected work",
    filterLabel: "Filter work",
    all: "All",
    types: { web: "UX/UI", grafico: "Graphic design" },
    experience: "Experience",
    education: "Education",
    tools: "Tools",
    languages: "Languages",
    email: "Email",
    base: "Based in",
    copy: "Copy",
    copied: "Copied",
    selected: "Selected",
    back: "Work",
    aboutProject: "About the project",
    summary: "Project summary",
    nextProject: "Next project",
    viewProject: "View project",
    cv: "Résumé",
    cvDownload: "Download PDF",
    cvLong: "Download résumé (PDF, Portuguese)",
    brioLink: "Grupo Brio project · all clients",
    brioEyebrow: "Experience",
    brioWork: "The work",
    clients: "Clients",
    brioCases: "Grupo Brio cases",
    scrollRegion: "Scrollable full page",
    scrollHint: "Scroll to explore ↓",
    carousel: "carousel",
    card: "card", cards: "cards", page: "page", pages: "pages",
    of: "of",
    keys: "Use the arrow keys to navigate.",
    prevCard: "Previous card", nextCard: "Next card",
    prevPage: "Previous page", nextPage: "Next page",
    dsColors: "Colors", dsType: "Typography", dsComponents: "Components",
    pageN: "Page"
  },

  brio: {
    period: "2025 — present",
    lede: "One agency, many brands at once, each with its own identity, audience and goal.",
    details: [["Period", "2025 — present"], ["Role", "Digital and UX/UI designer"], ["Deliverables", "Landing pages, social media, campaigns, eBooks"]],
    about: [
      "At Grupo Brio I was responsible for the visual design of the agency's clients and for Brio's own communication.",
      "Each project started from the identity the client already had. The challenge was to bring that identity to digital without losing consistency, even with several deliveries in the same week."
    ],
    clients: [
      { name: "Dr. Marcelo Marins", sector: "Clinical weight loss", kind: "Landing page", year: "2026", case: "marcelo-marins" },
      { name: "Dr. Fábio Pantaleão", sector: "Nutrology and hormonal health", kind: "Landing page", year: "2026", case: "fabio-pantaleao" },
      { name: "Dr. Cristiano Cruz", sector: "Nutrology and orthopedics", kind: "Landing page", year: "2025", case: "cristiano-cruz" },
      { name: "Dr. Alexandra Galhardo", sector: "Weight loss and longevity", kind: "Landing page", year: "2025", case: "alexandra-galhardo" },
      { name: "Fazenda do Rosa", sector: "Guesthouse and events", kind: "Instagram campaigns", year: "2025–26", case: "rosa-campanhas" },
      { name: "Fazenda do Rosa", sector: "Guesthouse and events", kind: "Wedding proposal", year: "2025–26", case: "rosa-casamento" },
      { name: "Atria Intervenção", sector: "Interventional radiology", kind: "Carousels and AI illustrations", year: "2025–26", case: "atria" },
      { name: "Aragao Law", sector: "International law · USA", kind: "Instagram carousels", year: "2025–26", case: "aragao-law" },
      { name: "Dr. Gabi Castello Branco", sector: "Endocrinology", kind: "Instagram carousels", year: "2025–26", case: "gabi-castello-branco" },
      { name: "Hospital Piltcher", sector: "Hospital · Pelotas, Brazil", kind: "Instagram campaigns", year: "2025–26", case: "hospital-piltcher" },
      { name: "Dr. Otávio Piltcher", sector: "Otolaryngology", kind: "Instagram carousels", year: "2025–26", case: "otavio-piltcher" },
      { name: "Núcleo GA", sector: "Preventive medicine and metabolic health", kind: "Instagram carousels", year: "2025–26", case: "nucleo-ga" },
      { name: "Dr. Carlos Parra", sector: "Integrative and orthomolecular medicine", kind: "Instagram carousels", year: "2025–26", case: "carlos-parra" },
      { name: "Dr. Cristiano Cruz", sector: "Nutrology and orthopedics", kind: "Instagram carousels", year: "2025–26", case: "cristiano-carrosseis" },
      { name: "Dr. Maysa Penteado", sector: "Nutrology", kind: "Instagram carousels", year: "2025", case: "maysa-penteado" },
      { name: "Dr. Alexandra Galhardo", sector: "Weight loss and longevity", kind: "Instagram carousels", year: "2025–26", case: "alexandra-carrosseis" },
      { name: "Elemental Performance", sector: "Gym and training", kind: "Instagram carousels", year: "2025–26", case: "elemental-performance" },
      { name: "Grupo Brio and BRIO Lab", sector: "The agency's own communication", kind: "Carousels and manifestos", year: "2025–26", case: "grupo-brio-institucional" }
    ]
  }
};
