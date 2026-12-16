/*
  TEXTOS GERAIS DO SITE
  ---------------------------------------------------------------
  Edite aqui nome, apresentação, sobre, percurso, contato e a página
  do Grupo Brio. Os projetos ficam em content/projects.js.
  A versão em inglês fica em content/site.en.js, com os mesmos campos.
  "ui" reúne os textos fixos da interface (menus, botões, rótulos).
*/
window.SITE = {
  name: "Caio Dreyer",
  role: "Design digital e UX/UI",
  tagline: "Web, marca e direção de arte",
  location: "Porto Alegre, Brasil",

  intro: {
    eyebrow: "Perfil profissional",
    statement: "Designer digital e UX/UI com foco em conversão. Desenvolvo sites, landing pages, identidades visuais e campanhas para marcas de diferentes segmentos.",
    paragraphs: [
      "Trabalho da estrutura do conteúdo à interface final, partindo da identidade de cada marca e do objetivo de cada projeto."
    ]
  },

  divider: "Web, marca e conteúdo pensados como um só sistema.",

  about: {
    title: "Sobre mim",
    statement: "Sou designer digital e UX/UI e atuo em projetos de web, marca e conteúdo.",
    paragraphs: [
      "Ao longo da minha trajetória, cuidei da parte visual de mais de 20 clientes e marcas, em projetos que vão de landing pages e sites a identidades visuais, campanhas e conteúdo para redes sociais.",
      "Também levo tecnologia para o processo: desenvolvi, com o Claude, scripts em Python, PowerShell e FFmpeg que automatizam etapas da produção de vídeo, e uso inteligência artificial como ferramenta de apoio no dia a dia.",
      "Sou graduando em Design de Produto pela UFRGS, em Porto Alegre."
    ],
    photo: { src: "img/caio.jpg", alt: "Caio Dreyer de camisa branca e óculos escuros, encostado numa parede clara sob a luz do fim de tarde" }
  },

  experience: [
    { years: "2025 — hoje", role: "Designer digital e UX/UI", place: "Grupo Brio", text: "Landing pages, sites institucionais, social media, campanhas e materiais digitais para os clientes da agência e para a própria Brio.", link: { href: "#grupo-brio", label: "Ver clientes" } },
    { years: "2025 — hoje", role: "Automação de vídeo com IA", place: "Projeto independente", text: "Scripts em Python, PowerShell e FFmpeg, desenvolvidos com o Claude como parceiro de programação, que automatizam etapas da produção de vídeo." },
    { years: "2024 — 2026", role: "Designer e social media", place: "Riki Imunizadora · freelance", text: "Peças para redes e campanhas sazonais, redação e planejamento de pautas.", link: { href: "#riki-imunizadora", label: "Ver trabalhos" } },
    { years: "2020 — hoje", role: "Designer gráfico e digital", place: "Freelancer", text: "Identidades visuais e materiais gráficos para clientes de diversos setores." },
    { years: "2020 — 2021", role: "Diretor de arte", place: "Co.De · ESPM", text: "Branding e direção de arte na agência de Comunicação e Design da ESPM." }
  ],

  education: [
    { years: "2022 — 2027", course: "Design de Produto", place: "UFRGS" },
    { years: "2021 — 2022", course: "Design & Marketing", place: "ESPM" }
  ],

  languages: "Português nativo, inglês avançado",

  /* Especialidades (seção com ícones logo depois da apresentação).
     icon: nome de um ícone em assets/js/icons.js */
  skills: {
    title: "Especialidades",
    items: [
      { icon: "monitor-smartphone", name: "UX/UI", text: "Interfaces para sites e landing pages, da estrutura ao protótipo." },
      { icon: "layout-template", name: "Landing pages", text: "Páginas com foco em conversão, da arquitetura do conteúdo ao layout final." },
      { icon: "pen-tool", name: "Identidade visual", text: "Marcas e sistemas visuais consistentes em todos os pontos de contato." },
      { icon: "megaphone", name: "Campanhas e social media", text: "Carrosséis, campanhas e peças para redes sociais." },
      { icon: "component", name: "Design systems", text: "Cores, tipografia e componentes organizados para manter a consistência." },
      { icon: "sparkles", name: "IA no processo", text: "Inteligência artificial como apoio no dia a dia e automação de etapas da produção." }
    ]
  },

  /* Faixa colorida com as marcas (os nomes vêm dos projetos, sem repetir) */
  brands: "Marcas com que já trabalhei",

  /* Metodologia: as etapas aparecem numeradas, na ordem abaixo */
  method: {
    title: "Metodologia",
    lede: "Do briefing à entrega, as mesmas etapas em todo projeto.",
    steps: [
      { icon: "message-square-text", name: "Briefing", text: "Entender o objetivo do cliente, o público e o que a marca já tem. É o que orienta todo o caminho." },
      { icon: "search", name: "Estudo", text: "Pesquisa de referências, concorrentes e público, a partir dos objetivos levantados no briefing." },
      { icon: "lightbulb", name: "Conceito", text: "Definição da ideia central e da estrutura do conteúdo, que vão guiar cada decisão visual." },
      { icon: "pencil-ruler", name: "Criação", text: "Técnica e repertório entram em ação para transformar o conceito em layout, marca ou peça." },
      { icon: "scan-search", name: "Revisão", text: "Com o projeto pronto, confiro se ele cumpre o que foi definido no início: clareza, consistência e objetivo." },
      { icon: "rocket", name: "Entrega", text: "Arquivos finalizados e organizados, prontos para publicar ou seguir para o desenvolvimento." }
    ],
    close: "Design é criação, mas também é método."
  },

  /* Ferramentas (seção própria). Para incluir uma: { name: "Nome", icon: "nome-do-ícone" } no grupo certo (ícones em assets/js/icons.js).
     Para mostrar o logo oficial de um app no lugar do ícone: coloque o arquivo em img/tools/
     (ex.: img/tools/figma.svg) e acrescente logo: "img/tools/figma.svg" naquela ferramenta,
     aqui e em content/site.en.js. */
  tools: {
    title: "Ferramentas",
    groups: [
      { name: "Design e interface", items: [
        { name: "Figma", icon: "frame", logo: "img/tools/figma.png" },
        { name: "Adobe Photoshop", icon: "image", logo: "img/tools/photoshop.png" },
        { name: "Adobe Illustrator", icon: "pen-tool", logo: "img/tools/illustrator.png" },
        { name: "Adobe Premiere Pro", icon: "clapperboard", logo: "img/tools/premiere.png" },
        { name: "CapCut", icon: "scissors", logo: "img/tools/capcut.png" },
        { name: "Canva", icon: "palette", logo: "img/tools/canva.png" }
      ] },
      { name: "Inteligência artificial", items: [
        { name: "ChatGPT", icon: "message-circle", logo: "img/tools/chatgpt.png" },
        { name: "Claude", icon: "sparkle", logo: "img/tools/claude.png" },
        { name: "Gemini", icon: "sparkles", logo: "img/tools/gemini.png" }
      ] },
      { name: "Automação", items: [
        { name: "Python", icon: "component", logo: "img/tools/python.png" },
        { name: "FFmpeg", icon: "clapperboard", logo: "img/tools/ffmpeg.png" }
      ] }
    ]
  },

  /* Currículo em PDF: troque o arquivo em docs/ mantendo o mesmo nome */
  cv: "docs/curriculo-caio-dreyer.pdf",

  contact: {
    title: "Vamos conversar?",
    text: "Estou aberto a vagas remotas e a novos projetos.",
    email: "caiodreyer@gmail.com",
    links: [
      { label: "LinkedIn", value: "linkedin.com/in/caiodreyer", href: "https://www.linkedin.com/in/caiodreyer" }
    ]
  },

  ui: {
    lang: "pt-BR",
    pageTitle: "Caio Dreyer Portfólio",
    metaDescription: "Portfólio de Caio Dreyer, designer digital e UX/UI com foco em conversão: sites, landing pages, identidades visuais e campanhas para marcas de diferentes segmentos.",
    skip: "Pular para o conteúdo",
    home: "Caio Dreyer, início",
    navLabel: "Principal",
    nav: { work: "Trabalhos", about: "Sobre", method: "Metodologia", contact: "Contato" },
    langLabel: "Idioma",
    footer: "Design digital e UX/UI · Porto Alegre, Brasil",
    heroLabel: "Apresentação",
    seeWork: "Ver trabalhos",
    moreAbout: "Mais sobre mim",
    selectedWork: "Trabalhos selecionados",
    filterLabel: "Filtrar trabalhos",
    all: "Todos",
    types: { web: "UX/UI", grafico: "Design gráfico" },
    experience: "Experiência",
    education: "Formação",
    tools: "Ferramentas",
    languages: "Idiomas",
    email: "E-mail",
    base: "Base",
    copy: "Copiar",
    copied: "Copiado",
    selected: "Selecionado",
    back: "Trabalhos",
    aboutProject: "Sobre o projeto",
    summary: "Resumo do projeto",
    nextProject: "Próximo projeto",
    viewProject: "Ver projeto",
    cv: "Currículo",
    cvDownload: "Baixar PDF",
    cvLong: "Baixar currículo (PDF)",
    brioLink: "Projeto do Grupo Brio · todos os clientes",
    brioEyebrow: "Experiência",
    brioWork: "O trabalho",
    clients: "Clientes",
    brioCases: "Casos do Grupo Brio",
    scrollRegion: "Página completa navegável",
    scrollHint: "Role para navegar ↓",
    carousel: "carrossel",
    card: "card", cards: "cards", page: "página", pages: "páginas",
    of: "de",
    keys: "Use as setas do teclado para navegar.",
    prevCard: "Card anterior", nextCard: "Próximo card",
    prevPage: "Página anterior", nextPage: "Próxima página",
    dsColors: "Cores", dsType: "Tipografia", dsComponents: "Componentes",
    pageN: "Página"
  },

  brio: {
    period: "2025 — hoje",
    lede: "Uma agência, muitas marcas ao mesmo tempo, cada uma com sua identidade, seu público e seu objetivo.",
    details: [["Período", "2025 — hoje"], ["Papel", "Designer digital e UX/UI"], ["Entregas", "Landing pages, social media, campanhas, eBooks"]],
    about: [
      "No Grupo Brio fui responsável pela parte visual dos clientes da agência e pela comunicação da própria Brio.",
      "Cada projeto partia da identidade que o cliente já tinha. O desafio era levar essa identidade para o digital sem perder consistência, mesmo com várias entregas na mesma semana."
    ],
    clients: [
      { name: "Dr. Marcelo Marins", sector: "Emagrecimento clínico", kind: "Landing page", year: "2026", case: "marcelo-marins" },
      { name: "Dr. Fábio Pantaleão", sector: "Nutrologia e saúde hormonal", kind: "Landing page", year: "2026", case: "fabio-pantaleao" },
      { name: "Dr. Cristiano Cruz", sector: "Nutrologia e Ortopedia", kind: "Landing page", year: "2025", case: "cristiano-cruz" },
      { name: "Dra. Alexandra Galhardo", sector: "Emagrecimento e longevidade", kind: "Landing page", year: "2025", case: "alexandra-galhardo" },
      { name: "Fazenda do Rosa", sector: "Pousada e eventos", kind: "Campanhas para Instagram", year: "2025–26", case: "rosa-campanhas" },
      { name: "Fazenda do Rosa", sector: "Pousada e eventos", kind: "Proposta de casamento", year: "2025–26", case: "rosa-casamento" },
      { name: "Atria Intervenção", sector: "Radiologia intervencionista", kind: "Carrosséis e ilustrações com IA", year: "2025–26", case: "atria" },
      { name: "Aragao Law", sector: "Advocacia internacional · EUA", kind: "Carrosséis para Instagram", year: "2025–26", case: "aragao-law" },
      { name: "Dra. Gabi Castello Branco", sector: "Endocrinologia", kind: "Carrosséis para Instagram", year: "2025–26", case: "gabi-castello-branco" },
      { name: "Hospital Piltcher", sector: "Hospital · Pelotas, RS", kind: "Campanhas para Instagram", year: "2025–26", case: "hospital-piltcher" },
      { name: "Dr. Otávio Piltcher", sector: "Otorrinolaringologia", kind: "Carrosséis para Instagram", year: "2025–26", case: "otavio-piltcher" },
      { name: "Núcleo GA", sector: "Medicina preventiva e saúde metabólica", kind: "Carrosséis para Instagram", year: "2025–26", case: "nucleo-ga" },
      { name: "Dr. Carlos Parra", sector: "Medicina integrativa e ortomolecular", kind: "Carrosséis para Instagram", year: "2025–26", case: "carlos-parra" },
      { name: "Dr. Cristiano Cruz", sector: "Nutrologia e Ortopedia", kind: "Carrosséis para Instagram", year: "2025–26", case: "cristiano-carrosseis" },
      { name: "Dra. Maysa Penteado", sector: "Nutrologia", kind: "Carrosséis para Instagram", year: "2025", case: "maysa-penteado" },
      { name: "Dra. Alexandra Galhardo", sector: "Emagrecimento e longevidade", kind: "Carrosséis para Instagram", year: "2025–26", case: "alexandra-carrosseis" },
      { name: "Elemental Performance", sector: "Academia e treinamento", kind: "Carrosséis para Instagram", year: "2025–26", case: "elemental-performance" },
      { name: "Grupo Brio e BRIO Lab", sector: "Comunicação da própria agência", kind: "Carrosséis e manifestos", year: "2025–26", case: "grupo-brio-institucional" }
    ]
  }
};
