/*
  PROJETOS DO PORTFÓLIO
  ---------------------------------------------------------------
  Cada item abaixo é um projeto. A ordem aqui é a ordem na página inicial:
  primeiro os de UX/UI (type "web"), depois os de design gráfico. Em cada grupo,
  a ordem é a deste arquivo (definida pelo Caio). Clientes novos de design gráfico entram
  por último, logo antes de Verano Sunset e Co.De, que ficam sempre no fim.

  Campos principais
    slug        endereço da página (ex.: #marcelo-marins). Sem espaços nem acentos.
    type        "web" (seção UX/UI) ou "grafico" (seção Design gráfico)
    discipline  categoria curta exibida no card
    title, year, summary (texto do card), lede (frase de abertura do caso)
    brio        true se foi feito no Grupo Brio
    cover       capa do card (proporção 4:3, 1600x1200)
    hero        imagem larga do topo do caso (opcional)
    intro       parágrafos de "Sobre o projeto"
    details     pares [rótulo, valor] da ficha técnica
    tldr        (opcional, só web) Desafio / Solução / Meu papel
    link        (opcional) link externo, ex.: Behance
    blocks      conteúdo do caso, em ordem. Tipos:
                text  {h, p:[...]}            parágrafos com título
                image {src, ratio, alt, cap}  imagem larga
                pair  {items:[img,img], cap}  duas imagens lado a lado
                scroll{src, label, alt, cap}  página longa rolável numa janela
                deck  {dir, files|titles, ratio, multi, label, cap}  carrossel
                stat  {value, label, note, link}  número em destaque
                list  {h, items:[[k,v]]}      lista de pares
                system{h, p, colors:[{name,hex,use}], fonts:[{family,gf,weights,use,sample}],
                       components:[{src,label,wide}]}  design system extraído da página
*/
window.PROJECTS = [
  {
    "slug": "marcelo-marins",
    "type": "web",
    "discipline": "Landing page",
    "title": "Dr. Marcelo Marins",
    "year": "2026",
    "brio": true,
    "summary": "Landing page de captação de pacientes para um médico de emagrecimento clínico e saúde metabólica.",
    "cover": {
      "src": "img/covers/marins.jpg",
      "alt": "Topo da landing page do Dr. Marcelo Marins sobre fundo neutro"
    },
    "hero": {
      "src": "img/marins-hero.jpg",
      "ratio": "1800/752",
      "alt": "Abertura da landing page: Se dieta da moda regulasse biologia, você não estaria no efeito platô, ao lado do retrato do médico"
    },
    "lede": "Uma página que primeiro tira a culpa do paciente e só depois apresenta o tratamento.",
    "intro": [
      "O Dr. Marcelo Marins trabalha com emagrecimento clínico e saúde metabólica, a partir da medicina integrativa e da longevidade. O paciente típico já tentou de tudo, de low carb a jejum e termogênicos, e chega frustrado com o efeito sanfona."
    ],
    "details": [
      [
        "Ano",
        "2026"
      ],
      [
        "Cliente",
        "Dr. Marcelo Marins"
      ],
      [
        "Feito no",
        "Grupo Brio"
      ],
      [
        "Papel",
        "Designer digital e UX/UI"
      ],
      [
        "Entrega",
        "Landing page"
      ],
      [
        "Área",
        "Emagrecimento clínico e medicina integrativa"
      ]
    ],
    "tldr": [
      [
        "Desafio",
        "Falar com quem está cansado de dietas que não funcionaram, num nicho cheio de promessas rápidas, e atrair pacientes para um acompanhamento sério."
      ],
      [
        "Solução",
        "Uma página que desmonta mitos, explica o método em quatro passos e deixa claro, antes do agendamento, para quem o tratamento é indicado."
      ],
      [
        "Meu papel",
        "Arquitetura do conteúdo, design da interface e adaptação da identidade do médico para a web."
      ]
    ],
    "blocks": [
      {
        "type": "text",
        "h": "Começar pelo que o paciente já tentou",
        "p": [
          "O título de abertura provoca: se dieta da moda regulasse biologia, você não estaria no efeito platô. A frase reconhece o esforço do visitante e muda o culpado de lugar. O problema deixa de ser força de vontade e passa a ser resistência à insulina, inflamação e rotina desorganizada.",
          "Logo abaixo, três crenças comuns aparecem entre aspas, na voz do próprio paciente, e cada uma recebe a resposta do que acontece no corpo. É o ponto em que a pessoa se reconhece e passa a confiar na página."
        ]
      },
      {
        "type": "image",
        "src": "img/marins-mitos.jpg",
        "ratio": "1318/337",
        "alt": "Três cartões de mitos: É só comer menos e se exercitar mais, Jejum resolve tudo e Esse suplemento seca tudo, cada um com a explicação abaixo",
        "cap": "Os três mitos, cada um com a resposta do médico."
      },
      {
        "type": "text",
        "h": "Tornar a consulta concreta",
        "p": [
          "Para quem nunca fez esse acompanhamento, a consulta pode parecer vaga. Um cartão de diagnóstico, com barras de perfil inflamatório e eficiência hormonal, mostra que o tratamento parte de dados, e o atendimento é explicado em quatro passos, da avaliação individual aos ajustes periódicos."
        ]
      },
      {
        "type": "image",
        "src": "img/marins-diagnostico.jpg",
        "ratio": "1332/443",
        "alt": "Seção Metabolismo vs. Calorias e Sinais do Corpo ao lado do cartão escuro Diagnóstico de Precisão com barras de progresso",
        "cap": "Cartão de Diagnóstico de Precisão."
      },
      {
        "type": "text",
        "h": "Filtrar antes de converter",
        "p": [
          "Antes do botão de agendamento, a seção Este tratamento é para você? divide o público em duas colunas. A verde descreve quem deve agendar. A vermelha diz com franqueza quem não vai encontrar ali o que procura, como quem busca fórmulas mágicas de sete dias.",
          "Afastar visitantes parece contraintuitivo numa página de conversão, mas a ideia é que chegue à consulta quem tem a expectativa certa, o que também reforça o posicionamento sério do médico."
        ]
      },
      {
        "type": "image",
        "src": "img/marins-para-voce.jpg",
        "ratio": "1038/477",
        "alt": "Seção Este tratamento é para você, com coluna verde de quem é indicado e coluna vermelha de quem não é",
        "cap": "Duas colunas que qualificam o paciente antes do agendamento."
      },
      {
        "type": "scroll",
        "src": "img/marins-completa.jpg",
        "label": "Landing page · Dr. Marcelo Marins",
        "alt": "Landing page completa do Dr. Marcelo Marins: abertura, mitos, citação, diagnóstico de precisão, atendimento em quatro passos, para quem é o tratamento, avaliações no Google, sobre o médico e contato",
        "cap": "A página completa. Role dentro da janela para percorrer do primeiro mito ao agendamento."
      },
      {
        "type": "system",
        "id": "marins",
        "h": "Um sistema azul que guia até a consulta",
        "p": "O azul-noite e o azul-petróleo da marca conduzem a página, e o vermelho aparece só para sinalizar mitos e restrições. Uma única família tipográfica, em pesos bem contrastados, organiza toda a hierarquia.",
        "colors": [
          {
            "name": "Deep Cove",
            "hex": "#050B2F",
            "use": "Títulos, faixas de destaque e rodapé"
          },
          {
            "name": "Bondi Blue",
            "hex": "#0097B2",
            "use": "Botões, destaques no texto e sublinhados"
          },
          {
            "name": "Iceberg",
            "hex": "#DAEFF4",
            "use": "Fundo das seções"
          },
          {
            "name": "Cutty Sark",
            "hex": "#4B7166",
            "use": "Card de diagnóstico"
          },
          {
            "name": "Athens Gray",
            "hex": "#F6F7F9",
            "use": "Caixas de informação"
          },
          {
            "name": "Mojo",
            "hex": "#BD3B47",
            "use": "Mitos e restrições"
          },
          {
            "name": "Slate Gray",
            "hex": "#6B7F86",
            "use": "Texto de apoio"
          }
        ],
        "fonts": [
          {
            "family": "Manrope",
            "gf": "Manrope:wght@400;600;800",
            "weights": "Regular, Semibold e Extrabold",
            "use": "Títulos, textos e botões",
            "sample": "Se “dieta da moda” regulasse biologia, você não estaria no efeito platô.",
            "aa": 800,
            "sw": 800
          }
        ],
        "components": [
          {
            "src": "img/ds/marins-botao.jpg",
            "label": "Botão principal"
          },
          {
            "src": "img/ds/marins-titulo.jpg",
            "label": "Título de seção com sublinhado"
          },
          {
            "src": "img/ds/marins-card-mito.jpg",
            "label": "Card de mito"
          },
          {
            "src": "img/ds/marins-caixa-info.jpg",
            "label": "Caixa de informação"
          },
          {
            "src": "img/ds/marins-card-diagnostico.jpg",
            "label": "Card de diagnóstico"
          },
          {
            "src": "img/ds/marins-etapa.jpg",
            "label": "Etapa do atendimento"
          },
          {
            "src": "img/ds/marins-qualificacao.jpg",
            "label": "Colunas de qualificação",
            "wide": true
          },
          {
            "src": "img/ds/marins-selo.jpg",
            "label": "Selo de registro profissional"
          }
        ]
      },
      {
        "type": "text",
        "h": "Credibilidade antes do chamado",
        "p": [
          "Uma faixa escura com a citação do médico, cortada por um arco, marca a virada entre o problema e a solução. Mais abaixo, as avaliações do Google e o selo com o CRM fecham o argumento logo antes do chamado final."
        ]
      }
    ]
  },
  {
    "slug": "fabio-pantaleao",
    "type": "web",
    "discipline": "Landing page",
    "title": "Dr. Fábio Pantaleão",
    "year": "2026",
    "brio": true,
    "summary": "Landing page de captação de pacientes para um consultório de nutrologia e saúde hormonal.",
    "cover": {
      "src": "img/covers/fabio.jpg",
      "alt": "Topo da landing page do Dr. Fábio Pantaleão sobre fundo neutro"
    },
    "hero": {
      "src": "img/fabio-hero.jpg",
      "ratio": "1921/800",
      "alt": "Abertura da landing page, com a pergunta sobre queda de energia e o botão para agendar avaliação hormonal"
    },
    "lede": "Uma página que parte dos sintomas que o paciente reconhece e o conduz, bloco a bloco, até o agendamento.",
    "intro": [
      "O Dr. Fábio Pantaleão atende em São José do Rio Preto, SP, com foco em nutrologia e suporte hormonal. Ele precisava de um canal digital que levasse novos pacientes ao consultório e já tinha uma identidade visual definida, com logotipo, paleta e tipografia."
    ],
    "details": [
      [
        "Ano",
        "2026"
      ],
      [
        "Cliente",
        "Dr. Fábio Pantaleão"
      ],
      [
        "Feito no",
        "Grupo Brio"
      ],
      [
        "Papel",
        "Designer digital e UX/UI"
      ],
      [
        "Entrega",
        "Landing page"
      ]
    ],
    "tldr": [
      [
        "Desafio",
        "Transformar a visita de quem suspeita de um desequilíbrio hormonal em uma consulta de avaliação agendada."
      ],
      [
        "Solução",
        "Uma página organizada pelo caminho de decisão do paciente, dos sintomas às últimas dúvidas."
      ],
      [
        "Meu papel",
        "Estrutura de conteúdo, design da interface e adaptação da identidade visual do cliente para a web."
      ]
    ],
    "blocks": [
      {
        "type": "text",
        "h": "Ponto de partida",
        "p": [
          "Em vez de reinventar a marca, traduzi a identidade existente para a web. Isso significou decidir como as cores se comportam em grandes áreas e em botões, como a tipografia se organiza em títulos longos e qual seria o ritmo entre seções claras e escuras, para que a página parecesse uma extensão do consultório, e não uma peça à parte."
        ]
      },
      {
        "type": "image",
        "src": "img/fabio-servicos.jpg",
        "ratio": "1120/600",
        "alt": "Cartões das áreas de cuidado: suporte hormonal, nutrologia esportiva, emagrecimento, terapia injetável e transtornos de humor",
        "cap": "Áreas de cuidado apresentadas como cartões curtos, cada um com um ícone e uma frase."
      },
      {
        "type": "text",
        "h": "Estrutura",
        "p": [
          "A página abre com os sintomas na linguagem de quem os sente, como cansaço, queda de libido e falta de energia, para que o visitante se reconheça logo na primeira dobra.",
          "Em seguida, as áreas de cuidado mostram que existe tratamento e os relatos de pacientes trazem prova social. A trajetória do médico sustenta a autoridade, e os diferenciais e as perguntas frequentes respondem às últimas objeções, principalmente sobre a segurança dos implantes e sobre quem pode fazer reposição hormonal.",
          "Quase todo bloco termina com uma chamada para agendar, para que a decisão fique a um clique no momento em que o visitante se convence."
        ]
      },
      {
        "type": "scroll",
        "src": "img/fabio-completa.jpg",
        "label": "Landing page · Dr. Fábio Pantaleão",
        "alt": "Landing page completa do Dr. Fábio Pantaleão: abertura, áreas de cuidado, relatos, sobre o médico, diferenciais, perguntas frequentes e contato",
        "cap": "A página completa. Role dentro da janela para navegar do início ao contato."
      },
      {
        "type": "system",
        "id": "fabio",
        "h": "Verde para confiar, laranja para agir",
        "p": "Três famílias tipográficas dividem papéis bem definidos: a serifada para títulos e cards, a geométrica para os títulos de seção e a sans para textos e botões.",
        "colors": [
          {
            "name": "Stromboli",
            "hex": "#3B655B",
            "use": "Fundos de seção e cards"
          },
          {
            "name": "Flamingo",
            "hex": "#EC5127",
            "use": "Botões, card em destaque e títulos de cards"
          },
          {
            "name": "Cutty Sark",
            "hex": "#5A7971",
            "use": "Seção sobre o médico"
          },
          {
            "name": "Snow Drift",
            "hex": "#F6F8F5",
            "use": "Fundos claros e menu"
          },
          {
            "name": "White",
            "hex": "#FFFFFF",
            "use": "Cards sobre o verde"
          },
          {
            "name": "Cape Cod",
            "hex": "#3F504C",
            "use": "Títulos sobre fundo claro"
          },
          {
            "name": "Blue Smoke",
            "hex": "#707D78",
            "use": "Texto de apoio"
          }
        ],
        "fonts": [
          {
            "family": "Roboto Slab",
            "gf": "Roboto+Slab:wght@300;400;700",
            "fallback": "serif",
            "weights": "Light, Regular e Bold",
            "use": "Título de abertura, títulos e textos dos cards",
            "sample": "Você sente a queda de energia, fadiga e libido?",
            "aa": 400,
            "sw": 300
          },
          {
            "family": "Montserrat",
            "gf": "Montserrat:wght@400",
            "weights": "Regular",
            "use": "Títulos de seção",
            "sample": "Como posso te ajudar?",
            "aa": 400,
            "sw": 400
          },
          {
            "family": "Poppins",
            "gf": "Poppins:wght@400;600;700",
            "weights": "Regular, Semibold e Bold",
            "use": "Textos corridos e botões",
            "sample": "Eu te convido a investigar a fundo a sua saúde hormonal.",
            "aa": 600,
            "sw": 400
          }
        ],
        "components": [
          {
            "src": "img/ds/fabio-botao.jpg",
            "label": "Botão de ação"
          },
          {
            "src": "img/ds/fabio-titulo.jpg",
            "label": "Título de seção"
          },
          {
            "src": "img/ds/fabio-card-destaque.jpg",
            "label": "Card em destaque"
          },
          {
            "src": "img/ds/fabio-card-area.jpg",
            "label": "Card de área de cuidado"
          },
          {
            "src": "img/ds/fabio-depoimento.jpg",
            "label": "Card de depoimento"
          },
          {
            "src": "img/ds/fabio-diferencial.jpg",
            "label": "Card de diferencial"
          },
          {
            "src": "img/ds/fabio-faq.jpg",
            "label": "Card de pergunta frequente"
          }
        ]
      },
      {
        "type": "text",
        "h": "Linguagem visual",
        "p": [
          "O laranja aparece só nas chamadas para ação e no cartão principal, então o próximo passo é sempre o elemento mais visível da tela. Os cartões brancos sobre o verde organizam informações curtas em blocos fáceis de escanear, pensados também para o celular, e a alternância entre seções claras e escuras marca a troca de assunto numa página longa."
        ]
      },
      {
        "type": "image",
        "src": "img/fabio-faq.jpg",
        "ratio": "800/475",
        "alt": "Perguntas frequentes sobre implantes e reposição hormonal",
        "cap": "As perguntas frequentes respondem às objeções mais comuns antes do contato."
      }
    ]
  },
  {
    "slug": "alexandra-galhardo",
    "type": "web",
    "discipline": "Landing page",
    "title": "Dra. Alexandra Galhardo",
    "year": "2025",
    "brio": true,
    "summary": "Landing page de captação de pacientes para uma médica de emagrecimento, saúde hormonal e longevidade.",
    "cover": {
      "src": "img/covers/alexandra.jpg",
      "alt": "Topo da landing page da Dra. Alexandra Galhardo sobre fundo neutro"
    },
    "hero": {
      "src": "img/alexandra-hero.jpg",
      "ratio": "1920/788",
      "alt": "Abertura da landing page, com o retrato da médica ao lado da pergunta sobre disposição"
    },
    "lede": "Uma página calorosa e editorial, que apresenta a médica antes do tratamento.",
    "intro": [
      "A Dra. Alexandra Galhardo atende em Ribeirão Preto, SP, com foco em emagrecimento, modulação hormonal, performance e longevidade, e tem um público majoritariamente feminino. Ela queria atrair mais pacientes pelo digital com uma página à altura do cuidado que oferece no consultório."
    ],
    "details": [
      [
        "Ano",
        "2025"
      ],
      [
        "Cliente",
        "Dra. Alexandra Galhardo"
      ],
      [
        "Feito no",
        "Grupo Brio"
      ],
      [
        "Papel",
        "Designer digital e UX/UI"
      ],
      [
        "Entrega",
        "Landing page"
      ]
    ],
    "tldr": [
      [
        "Desafio",
        "Ampliar a captação de pacientes sem perder a sofisticação da marca."
      ],
      [
        "Solução",
        "Uma página editorial, com a médica em primeiro plano e as especialidades traduzidas em benefícios."
      ],
      [
        "Meu papel",
        "Estrutura de conteúdo, design da interface e adaptação da identidade visual da cliente para a web."
      ]
    ],
    "blocks": [
      {
        "type": "text",
        "h": "Ponto de partida",
        "p": [
          "Os tons de café e areia, a serifa elegante e o retrato fotográfico da identidade pediam uma atmosfera editorial e intimista, bem diferente do visual clínico comum em páginas médicas. Meu trabalho foi transformar a paleta em superfícies, botões e estados, organizar a tipografia em uma hierarquia clara e dar protagonismo à fotografia."
        ]
      },
      {
        "type": "image",
        "src": "img/alexandra-servicos.jpg",
        "ratio": "980/715",
        "alt": "Cartões de especialidades: emagrecimento, modulação hormonal, performance e vitalidade, longevidade",
        "cap": "Cards de especialidade, em dois níveis."
      },
      {
        "type": "text",
        "h": "Estrutura",
        "p": [
          "A abertura coloca a médica e a pergunta lado a lado. A foto cria proximidade logo no primeiro contato, e o título fala de uma sensação que a visitante reconhece: a disposição que diminuiu e o corpo que já não responde como antes.",
          "Nas especialidades, cada cartão separa o que é o tratamento do ganho que ele traz. A divisão traduz termos médicos em benefícios concretos e ajuda a paciente a se identificar com uma das frentes de cuidado.",
          "Depois vêm as histórias de pacientes com a nota no Google, a apresentação da médica com o registro profissional em destaque e os diferenciais. O rodapé reúne os canais de contato, com o WhatsApp como atalho principal."
        ]
      },
      {
        "type": "scroll",
        "src": "img/alexandra-completa.jpg",
        "label": "Landing page · Dra. Alexandra Galhardo",
        "alt": "Landing page completa da Dra. Alexandra Galhardo: abertura, especialidades, depoimentos, sobre a médica, diferenciais e contato",
        "cap": "A página completa. Role dentro da janela para navegar do início ao contato."
      },
      {
        "type": "system",
        "id": "alexandra",
        "h": "Café, areia e uma serifa editorial",
        "p": "A serifa entra nos títulos de destaque e a sans cuida da interface, dos títulos de seção e dos textos.",
        "colors": [
          {
            "name": "English Walnut",
            "hex": "#382922",
            "use": "Botões, selo e rodapé"
          },
          {
            "name": "Zeus",
            "hex": "#241B16",
            "use": "Títulos"
          },
          {
            "name": "Cement",
            "hex": "#8C6A61",
            "use": "Sublinhados e detalhes"
          },
          {
            "name": "Americano",
            "hex": "#82746D",
            "use": "Rótulos e textos de apoio"
          },
          {
            "name": "Desert Storm",
            "hex": "#F7F7F5",
            "use": "Fundo da página"
          },
          {
            "name": "Pampas",
            "hex": "#F3F0EE",
            "use": "Fundo dos ícones"
          },
          {
            "name": "Galliano",
            "hex": "#EAB40A",
            "use": "Avaliações"
          }
        ],
        "fonts": [
          {
            "family": "PT Serif",
            "gf": "PT+Serif:wght@400;700",
            "fallback": "serif",
            "weights": "Regular e Bold",
            "use": "Títulos de destaque",
            "sample": "Você sente que sua disposição diminuiu?",
            "aa": 700,
            "sw": 700
          },
          {
            "family": "Manrope",
            "gf": "Manrope:wght@400;600;700",
            "weights": "Regular, Semibold e Bold",
            "use": "Títulos de seção, textos, rótulos e botões",
            "sample": "Ciência e cuidado em cada etapa da sua transformação",
            "aa": 600,
            "sw": 700
          }
        ],
        "components": [
          {
            "src": "img/ds/alexandra-botao.jpg",
            "label": "Botão principal"
          },
          {
            "src": "img/ds/alexandra-titulo.jpg",
            "label": "Rótulo, título de seção e sublinhado",
            "wide": true
          },
          {
            "src": "img/ds/alexandra-card-especialidade.jpg",
            "label": "Card de especialidade"
          },
          {
            "src": "img/ds/alexandra-depoimento.jpg",
            "label": "Card de depoimento"
          },
          {
            "src": "img/ds/alexandra-selo.jpg",
            "label": "Selo de registro profissional"
          },
          {
            "src": "img/ds/alexandra-diferencial.jpg",
            "label": "Card de diferencial"
          },
          {
            "src": "img/ds/alexandra-nota.jpg",
            "label": "Nota no Google"
          }
        ]
      },
      {
        "type": "text",
        "h": "Linguagem visual",
        "p": [
          "O marrom profundo é a cor de ação: aparece nos botões e no rodapé e guia o olhar até o agendamento sem quebrar a calma da página. O fundo claro e os cartões brancos deixam respiro entre os blocos, e o selo com o CRM, sobreposto à fotografia, une proximidade e autoridade em um único elemento."
        ]
      },
      {
        "type": "image",
        "src": "img/alexandra-sobre.jpg",
        "ratio": "1320/820",
        "alt": "Seção sobre a médica, com retrato e selo do registro profissional",
        "cap": "Selo com o CRM sobre o retrato."
      }
    ]
  },
  {
    "slug": "cristiano-cruz",
    "type": "web",
    "discipline": "Landing page",
    "title": "Dr. Cristiano Cruz",
    "year": "2025",
    "brio": true,
    "summary": "Landing page de captação de pacientes para um nutrólogo com formação em ortopedia.",
    "cover": {
      "src": "img/covers/cristiano.jpg",
      "alt": "Topo da landing page do Dr. Cristiano Cruz sobre fundo neutro"
    },
    "hero": {
      "src": "img/cristiano-hero.jpg",
      "ratio": "1920/570",
      "alt": "Abertura da landing page, com a pergunta sobre cansaço e dores ao lado do retrato do médico"
    },
    "lede": "Uma página que fala com o paciente na primeira pessoa e faz da união entre Nutrologia e Ortopedia o argumento central.",
    "intro": [
      "O Dr. Cristiano Cruz é nutrólogo em Uberlândia, MG, e atua com perda de peso e reposição hormonal. A formação em ortopedia permite tratar ao mesmo tempo metabolismo, dor e mobilidade, uma combinação de que a maioria dos pacientes nunca ouviu falar."
    ],
    "details": [
      [
        "Ano",
        "2025"
      ],
      [
        "Cliente",
        "Dr. Cristiano Cruz"
      ],
      [
        "Feito no",
        "Grupo Brio"
      ],
      [
        "Papel",
        "Designer digital e UX/UI"
      ],
      [
        "Entrega",
        "Landing page"
      ],
      [
        "Setor",
        "Nutrologia e Ortopedia"
      ]
    ],
    "tldr": [
      [
        "Desafio",
        "Explicar uma proposta pouco comum e transformar esse diferencial em consultas agendadas."
      ],
      [
        "Solução",
        "Uma página escrita na voz do próprio médico, que parte da dor e do cansaço do paciente e apresenta a abordagem integrada como resposta."
      ],
      [
        "Meu papel",
        "Arquitetura do conteúdo, design da interface e tradução da identidade do Núcleo Dr. Cristiano Cruz para o digital."
      ]
    ],
    "blocks": [
      {
        "type": "text",
        "h": "Do logotipo à tela",
        "p": [
          "A marca Núcleo Dr. Cristiano Cruz já tinha um monograma em traço contínuo e uma paleta de verdes suaves. O verde-menta virou fundo das seções de destaque e cor dos botões, e o logotipo reaparece nos diferenciais, ao lado de uma foto do médico, como uma assinatura antes do contato."
        ]
      },
      {
        "type": "image",
        "src": "img/cristiano-servicos.jpg",
        "ratio": "1260/680",
        "alt": "Seção Como posso te ajudar, com cinco cartões de serviços sobre fundo verde-menta",
        "cap": "As cinco frentes de cuidado, cada uma com ícone de traço fino e uma descrição curta."
      },
      {
        "type": "text",
        "h": "Uma conversa em primeira pessoa",
        "p": [
          "Muitas páginas médicas falam sobre o profissional. Esta fala como o profissional. A abertura pergunta se o visitante se sente cansado, sem energia e com dores, e logo em seguida responde em tom pessoal, com o médico se apresentando e dizendo que sabe como ajudar.",
          "Essa voz aproxima o paciente, reduz a distância que a linguagem médica costuma criar e sustenta um dos diferenciais da página: o médico passou pela própria jornada de saúde e leva essa experiência para o atendimento."
        ]
      },
      {
        "type": "scroll",
        "src": "img/cristiano-completa.jpg",
        "label": "Landing page · Dr. Cristiano Cruz",
        "alt": "Landing page completa do Dr. Cristiano Cruz: abertura, serviços, depoimentos, autoridade e experiência, diferenciais e contato",
        "cap": "A página completa. Role dentro da janela para acompanhar o percurso até o contato."
      },
      {
        "type": "system",
        "id": "cristiano",
        "h": "Um sistema enxuto em verde-menta",
        "p": "Poucos elementos, bem repetidos: o verde-menta da marca nas seções de destaque, uma única família tipográfica e cards brancos de cantos arredondados.",
        "colors": [
          {
            "name": "Jet Stream",
            "hex": "#BBD9D1",
            "use": "Seções de destaque e contato"
          },
          {
            "name": "Gulf Stream",
            "hex": "#82B8AB",
            "use": "Botões"
          },
          {
            "name": "Bunker",
            "hex": "#0B0E11",
            "use": "Títulos"
          },
          {
            "name": "Abbey",
            "hex": "#4D5256",
            "use": "Texto corrido"
          },
          {
            "name": "Athens Gray",
            "hex": "#F6F7F9",
            "use": "Fundo da página"
          },
          {
            "name": "White",
            "hex": "#FFFFFF",
            "use": "Cards"
          }
        ],
        "fonts": [
          {
            "family": "Manrope",
            "gf": "Manrope:wght@400;600;700",
            "weights": "Regular, Semibold e Bold",
            "use": "Títulos, textos e botões",
            "sample": "Você se sente cansada, sem energia, com dores que parecem não ter fim?",
            "aa": 700,
            "sw": 700
          }
        ],
        "components": [
          {
            "src": "img/ds/cristiano-botao.jpg",
            "label": "Botão principal"
          },
          {
            "src": "img/ds/cristiano-botao-secundario.jpg",
            "label": "Botão sobre o verde-menta"
          },
          {
            "src": "img/ds/cristiano-titulo.jpg",
            "label": "Título de seção"
          },
          {
            "src": "img/ds/cristiano-card-servico.jpg",
            "label": "Card de serviço"
          },
          {
            "src": "img/ds/cristiano-depoimento.jpg",
            "label": "Card de depoimento"
          },
          {
            "src": "img/ds/cristiano-diferencial.jpg",
            "label": "Item de diferencial"
          }
        ]
      },
      {
        "type": "text",
        "h": "O percurso da página",
        "p": [
          "Depois da abertura, cinco frentes de cuidado, da reposição hormonal ao manejo da dor crônica, aparecem em cartões de leitura rápida. Os depoimentos trazem nome, idade e profissão, o que torna as histórias mais concretas.",
          "A seção de autoridade reúne a trajetória e os registros de especialista, com os retratos do médico lembrando quem está por trás do cuidado. As chamadas para agendar aparecem logo depois de um argumento forte, quando o visitante está mais perto de decidir."
        ]
      },
      {
        "type": "image",
        "src": "img/cristiano-diferenciais.jpg",
        "ratio": "1175/473",
        "alt": "Seção Nossos Diferenciais ao lado do logotipo Núcleo Dr. Cristiano Cruz e de um retrato do médico",
        "cap": "Diferenciais ao lado da marca."
      }
    ]
  },
  {
    "slug": "rosa-campanhas",
    "type": "grafico",
    "discipline": "Campanha digital",
    "title": "Fazenda do Rosa",
    "year": "2025–26",
    "brio": true,
    "summary": "Campanhas de Instagram para uma pousada à beira-mar. O resultado veio da campanha de 50% de maio, criada na mesma linguagem visual.",
    "cover": {
      "src": "img/covers/rosa-campanhas.jpg",
      "alt": "Quatro posts da Fazenda do Rosa em grade sobre fundo neutro"
    },
    "hero": {
      "src": "img/heroes/rosa-campanhas.jpg",
      "ratio": "2000/860",
      "alt": "Um post de cada campanha lado a lado: Você não precisa de férias, Onde o pulso encontra a pausa e Troque a exaustão pela renovação"
    },
    "lede": "Carrosséis que vendem descanso começando pela sensação, e só depois pela oferta.",
    "intro": [
      "A Fazenda do Rosa é uma pousada à beira-mar na Praia do Rosa, em Imbituba, SC, a mesma da proposta de casamento. Quem procura a pousada busca uma pausa de verdade, e a comunicação precisava vender a experiência de estar lá antes de falar em preço, seja no posicionamento da marca, seja em datas como o Dia das Crianças e o Carnaval.",
      "Os conteúdos seguem uma mesma linguagem: fotografia da região em tela cheia, a assinatura Fazenda do Rosa espaçada no topo como o cabeçalho de uma revista e textos em que o peso da fonte destaca as palavras que contam a história. No Carnaval, a caligrafia da marca entra no título."
    ],
    "details": [
      [
        "Período",
        "2025 — 2026"
      ],
      [
        "Cliente",
        "Fazenda do Rosa"
      ],
      [
        "Feito no",
        "Grupo Brio"
      ],
      [
        "Entregas",
        "Carrosséis e anúncios para Instagram"
      ],
      [
        "Formatos",
        "4:5 e 1:1"
      ]
    ],
    "blocks": [
      {
        "type": "stat",
        "value": "R$ 626 mil",
        "label": "de faturamento com R$ 1.424 investidos em mídia",
        "note": "Resultado da campanha de 50% de maio, feita na mesma linguagem dos carrosséis abaixo. Criei a parte visual das peças no Grupo Brio; o número é da campanha como um todo, que incluiu estratégia e mídia, e não só do design. A agência transformou o resultado em case no próprio Instagram.",
        "link": {
          "href": "#grupo-brio-institucional",
          "label": "Ver o case contado pela agência"
        }
      },
      {
        "type": "deck",
        "ratio": "4/5",
        "multi": true,
        "dir": "img/rosa-promo/",
        "files": [
          "criancas-1",
          "criancas-2",
          "criancas-3",
          "criancas-4",
          "criancas-5",
          "criancas-6",
          "criancas-7"
        ],
        "label": "Carrossel O presente que não sai de moda",
        "titles": [
          "Alguns presentes duram minutos. Outros, uma vida inteira.",
          "Lembra daquele momento em que seu filho descobriu uma concha especial na praia?",
          "Sabemos como é: o dia a dia corre. Mas e se neste Dia das Crianças pudéssemos dar nossa presença inteira?",
          "Na Fazenda do Rosa, a vida acontece além do digital.",
          "Momentos viram lembranças. Lembranças viram herança.",
          "Daqui a alguns anos, seu filho não vai lembrar do brinquedo.",
          "Este ano, que tal escolher dar tempo?"
        ],
        "cap": "O presente que não sai de moda · Dia das Crianças de 2025."
      },
      {
        "type": "deck",
        "ratio": "4/5",
        "multi": true,
        "dir": "img/rosa-promo/",
        "files": [
          "ferias-1",
          "ferias-2",
          "ferias-3",
          "ferias-4",
          "ferias-5"
        ],
        "label": "Carrossel Você não precisa de férias",
        "titles": [
          "Você não precisa de férias. Você precisa se lembrar de quem você é.",
          "O piloto automático assumiu o controle? Quando a vida vira um checklist, é hora de pausar.",
          "Por que a viagem desbloqueia a alma: mudar de ambiente tira o cérebro do modo alerta.",
          "O reencontro: na Fazenda, sem o ruído da cidade, você volta a escutar a sua intuição.",
          "Volte para casa diferente. Está na hora desse reencontro? Link na bio."
        ],
        "cap": "Você não precisa de férias · Dezembro de 2025."
      },
      {
        "type": "deck",
        "ratio": "1/1",
        "multi": true,
        "dir": "img/rosa-promo/",
        "files": [
          "carnaval-a-1",
          "carnaval-a-2",
          "carnaval-a-3",
          "carnaval-a-4"
        ],
        "label": "Carrossel Carnaval 2026, Onde o pulso encontra a pausa",
        "titles": [
          "Onde o pulso encontra a pausa. Carnaval 2026, Fazenda do Rosa.",
          "De dia, a vibração do Maram. À noite, o refúgio da EcoSuíte.",
          "Sua base estratégica para o feriado: 30% off nas EcoSuítes, mínimo de 3 diárias.",
          "Últimas vagas. Garanta seu lugar no paraíso, reserve agora."
        ],
        "cap": "Carnaval 2026 · Onde o pulso encontra a pausa."
      },
      {
        "type": "deck",
        "ratio": "1/1",
        "multi": true,
        "dir": "img/rosa-promo/",
        "files": [
          "carnaval-b-1",
          "carnaval-b-2",
          "carnaval-b-3",
          "carnaval-b-4"
        ],
        "label": "Carrossel Carnaval 2026, Comece o ano com a bateria no 100%",
        "titles": [
          "Comece o ano com a bateria no 100%. Carnaval 2026, Fazenda do Rosa.",
          "Troque a exaustão pela renovação. Celebre no Maram e recarregue na EcoSuíte.",
          "Condição exclusiva: 30% off nas EcoSuítes, mínimo de 3 diárias. O luxo de ter privacidade absoluta.",
          "Poucas unidades disponíveis para fevereiro. Garanta seu reset no link."
        ],
        "cap": "Carnaval 2026 · Comece o ano com a bateria no 100%."
      },
      {
        "type": "deck",
        "ratio": "1/1",
        "multi": true,
        "dir": "img/rosa-promo/",
        "files": [
          "anuncio-1",
          "anuncio-2",
          "anuncio-3"
        ],
        "label": "Anúncios Carnaval 2026",
        "titles": [
          "Garanta sua hospedagem com acesso direto à praia e à vibração do Maram.",
          "Após o sucesso da Virada Mágica, restam poucas cabanas para o Carnaval 2026.",
          "O Rosa é o destino mais disputado de fevereiro."
        ],
        "cap": "Anúncios avulsos · Carnaval 2026."
      }
    ],
    "highlight": {
      "value": "R$ 626 mil",
      "label": "de faturamento com R$ 1.424 investidos em mídia"
    }
  },
  {
    "slug": "grupo-brio-institucional",
    "type": "grafico",
    "discipline": "Social media · Institucional",
    "title": "Grupo Brio",
    "year": "2025–26",
    "brio": true,
    "summary": "Carrosséis e manifestos para o Instagram da agência, vendendo branding e posicionamento com ideias, referências e números reais.",
    "cover": {
      "src": "img/covers/brio.jpg",
      "alt": "Quatro peças do Grupo Brio e do BRIO Lab em grade sobre fundo neutro"
    },
    "hero": {
      "src": "img/heroes/brio.jpg",
      "ratio": "2000/860",
      "alt": "Quatro peças lado a lado: capa sobre reconhecimento de marca, card de engenharia cognitiva, card do case com faturamento de 626 mil reais e manifesto do BRIO Lab"
    },
    "lede": "Quando o cliente é a própria agência, o conteúdo precisa provar na prática o que ela vende.",
    "intro": [
      "Além de atender clientes, criei conteúdo para o Instagram do próprio Grupo Brio. A tarefa era diferente: em vez de vender um produto, era preciso vender um jeito de pensar marcas. Cada peça tinha de mostrar, na própria execução, o padrão de qualidade que a agência promete."
    ],
    "details": [
      [
        "Período",
        "2025 — 2026"
      ],
      [
        "Cliente",
        "Grupo Brio e BRIO Lab"
      ],
      [
        "Tipo",
        "Comunicação institucional"
      ],
      [
        "Entregas",
        "Carrosséis e manifestos para Instagram"
      ],
      [
        "Formato",
        "4:5"
      ]
    ],
    "blocks": [
      {
        "type": "text",
        "h": "Direção visual",
        "p": [
          "Os carrosséis de autoridade combinam fotografia cinematográfica, pintura clássica e ícones que o público reconhece na hora. O roxo e o verde-limão marcam as palavras-chave, e a serifa itálica aparece nos momentos de virada do argumento.",
          "Um dos carrosséis conta o case da Fazenda do Rosa, cuja parte visual eu criei: R$ 626 mil de faturamento com R$ 1.424 investidos em mídia."
        ]
      },
      {
        "type": "deck",
        "ratio": "4/5",
        "multi": true,
        "dir": "img/brio/",
        "files": [
          "marca-1",
          "marca-2",
          "marca-3",
          "marca-4",
          "marca-5",
          "marca-6",
          "marca-7",
          "marca-8",
          "marca-9"
        ],
        "label": "Carrossel Reconhecimento de marca",
        "titles": [
          "Reconhecimento de marca não acontece por acaso e nunca aconteceu.",
          "Narrativas consistentes, repetição estratégica e diferenciação simbólica.",
          "Por trás de toda marca memorável existe uma arquitetura precisa, construída com método e intenção.",
          "Não acontece por acaso ou de forma orgânica.",
          "Engenharia cognitiva: marcas se tornam familiares porque ocupam a mente com frequência.",
          "Marcas com identidade visual forte são vistas como confiáveis, únicas e legítimas.",
          "Esse símbolo não precisa ser complexo, mas precisa ser facilmente notado.",
          "No fim, o que o mercado chama de reconhecimento é um choque entre familiaridade, coerência e simbologia.",
          "Reconhecimento é uma construção invisível. Não é questão de viralizar, é questão de posicionamento."
        ],
        "cap": "Reconhecimento de marca · Setembro de 2025."
      },
      {
        "type": "deck",
        "ratio": "4/5",
        "multi": true,
        "dir": "img/brio/",
        "files": [
          "case-1",
          "case-2",
          "case-3",
          "case-4",
          "case-5",
          "case-6",
          "case-7",
          "case-8"
        ],
        "label": "Carrossel Case Fazenda do Rosa",
        "titles": [
          "De R$ 1.500 para R$ 626 mil: o case real de uma pousada em SC.",
          "Sabíamos que, se fôssemos direto ao ponto com o desconto, viraríamos só mais um post perdido no feed.",
          "No papel, parecia só mais uma promoção de 50% de desconto em hospedagens.",
          "Vendíamos uma experiência, não uma diária.",
          "A urgência virou real.",
          "Utilizar o tráfego pago foi apenas apoio. O valor veio do orgânico.",
          "Foi um case de marca: faturamento de R$ 626 mil com R$ 1.424 investidos em mídia.",
          "Sua marca tem valor, mas ainda não comunica isso com alma? Talvez o próximo case seja o seu."
        ],
        "cap": "Case Fazenda do Rosa · Setembro de 2025."
      },
      {
        "type": "text",
        "h": "Três capas para o mesmo case",
        "p": [
          "O case foi publicado com três capas diferentes, todas com o mesmo título sobre fotografias distintas do mar. Cada imagem dá um tom à mesma mensagem: a onda em formação sugere força, a arrebentação sugere impacto e o horizonte calmo sugere descanso. Assim, o conteúdo voltou ao feed mais de uma vez sem parecer repetido."
        ]
      },
      {
        "type": "deck",
        "ratio": "4/5",
        "multi": true,
        "dir": "img/brio/",
        "files": [
          "capa-1",
          "capa-2",
          "capa-3"
        ],
        "label": "Três versões de capa do case",
        "titles": [
          "Versão de capa com onda em formação.",
          "Versão de capa com onda arrebentando.",
          "Versão de capa com mar calmo e ilha no horizonte."
        ],
        "cap": "As três capas publicadas para o mesmo case."
      },
      {
        "type": "text",
        "h": "BRIO Lab",
        "p": [
          "Para o BRIO Lab, a frente criativa da agência, criei peças únicas em tom de manifesto. Uma serifa clássica sustenta a frase, e uma palavra-chave ganha destaque, seja em caligrafia, como em Brio e excelência, seja em itálico pesado verde-limão, como em desinformação. As imagens surreais, entre uma armadura de cristal e dois reis num tabuleiro de xadrez, dão à marca um ar de galeria de arte."
        ]
      },
      {
        "type": "deck",
        "ratio": "4/5",
        "multi": true,
        "dir": "img/brio/",
        "files": [
          "lab-1",
          "lab-2",
          "lab-3"
        ],
        "label": "Manifestos BRIO Lab",
        "titles": [
          "Tudo teremos se tivermos Brio.",
          "Nossa missão é fazer com que a excelência ocupe o seu devido espaço.",
          "Onde os bons profissionais se calam, a desinformação ganha voz."
        ],
        "cap": "Manifestos do BRIO Lab."
      }
    ]
  },
  {
    "slug": "atria",
    "type": "grafico",
    "discipline": "Social media · Ilustração com IA",
    "title": "Atria Intervenção",
    "year": "2025–26",
    "brio": true,
    "summary": "Carrosséis editoriais que explicam procedimentos de radiologia intervencionista para pacientes.",
    "cover": {
      "src": "img/covers/atria.jpg",
      "alt": "Quatro páginas dos carrosséis da Atria Intervenção em grade sobre fundo neutro"
    },
    "hero": {
      "src": "img/heroes/atria.jpg",
      "ratio": "2000/860",
      "alt": "Quatro páginas lado a lado: mioma uterino, embolização uterina, crioablação e fechamento com a marca Atria"
    },
    "lede": "Temas médicos delicados contados com a calma e a clareza de uma revista.",
    "intro": [
      "A Atria Intervenção atua em Passo Fundo, RS, com radiologia intervencionista: tratamentos minimamente invasivos, guiados por imagem, que muitas vezes substituem uma cirurgia convencional. Boa parte do público nunca ouviu falar desses procedimentos, e chega até eles depois de um diagnóstico que já assusta."
    ],
    "details": [
      [
        "Período",
        "2025 — 2026"
      ],
      [
        "Cliente",
        "Atria Intervenção"
      ],
      [
        "Feito no",
        "Grupo Brio"
      ],
      [
        "Especialidade",
        "Radiologia intervencionista"
      ],
      [
        "Entregas",
        "Carrosséis e ilustrações com IA"
      ]
    ],
    "blocks": [
      {
        "type": "text",
        "h": "Um carrossel que se lê como revista",
        "p": [
          "Em vez de posts soltos, os conteúdos seguem um sistema de páginas. Todo card tem o mesmo cabeçalho, com o nome da clínica de um lado e o lema Inovação e precisão do outro, e a numeração no rodapé. A leitura alterna entre fotografia em tela cheia e páginas de texto em azul, branco ou café, o que dá ritmo sem quebrar a unidade.",
          "Os títulos usam uma serifa de alto contraste, misturando pesos leves e pesados para que a palavra principal salte da frase. O texto corrido fica em uma sans geométrica, e as informações que o paciente não pode perder ganham um fundo de cor, como um marca-texto."
        ]
      },
      {
        "type": "text",
        "h": "Ilustrações com IA",
        "p": [
          "Para explicar o procedimento sem recorrer a imagens clínicas que poderiam assustar, criei as ilustrações com inteligência artificial, em um estilo de gravura antiga em preto e branco. O traço técnico remete aos livros de anatomia e passa seriedade, enquanto as etiquetas em azul da marca apontam exatamente o que o paciente precisa observar: o mioma, o cateter e o resultado depois do tratamento."
        ]
      },
      {
        "type": "deck",
        "ratio": "4/5",
        "multi": true,
        "dir": "img/atria/",
        "files": [
          "mioma-1",
          "mioma-2",
          "mioma-3",
          "mioma-4",
          "mioma-5"
        ],
        "label": "Carrossel Embolização uterina",
        "titles": [
          "Você foi informada de que a única solução para o seu mioma é a cirurgia? Existe algo que talvez ninguém tenha te contado.",
          "O mioma uterino é um tumor benigno e uma das condições ginecológicas mais comuns. Existe uma alternativa minimamente invasiva: a embolização uterina.",
          "A embolização uterina é feita pela Radiologia Intervencionista, sem cortes, sem anestesia geral e sem retirada do útero. Ilustração do procedimento.",
          "A recuperação é mais rápida do que em cirurgias convencionais. Ilustração do mioma antes e depois do tratamento.",
          "Conhecer todas as opções disponíveis é o que permite tomar a decisão mais adequada para o seu caso."
        ],
        "cap": "Embolização uterina."
      },
      {
        "type": "deck",
        "ratio": "4/5",
        "multi": true,
        "dir": "img/atria/",
        "files": [
          "crio-1",
          "crio-2",
          "crio-3",
          "crio-4"
        ],
        "label": "Carrossel Crioablação renal",
        "titles": [
          "Um novo recurso para o tratamento do câncer renal na região. Foto da equipe durante o procedimento.",
          "Nem todo tumor renal precisa ser tratado da mesma forma. Casos em que a crioablação pode ser considerada.",
          "O procedimento reuniu a experiência da Urologia e da Radiologia Intervencionista. Foto com a equipe identificada.",
          "A crioablação por gás argônio amplia as alternativas de tratamento. Atria Intervenção: preservar a vida com inovação e precisão."
        ],
        "cap": "Crioablação renal."
      }
    ]
  },
  {
    "slug": "elemental-performance",
    "type": "grafico",
    "discipline": "Social media",
    "title": "Elemental Performance",
    "year": "2025–26",
    "brio": true,
    "summary": "Carrosséis em preto e branco com laranja vibrante e letreiro pincelado para uma academia de treino acompanhado.",
    "cover": {
      "src": "img/covers/elemental-performance.jpg",
      "alt": "Três capas de carrossel da Elemental Performance em grade sobre fundo neutro"
    },
    "hero": {
      "src": "img/heroes/elemental-performance.jpg",
      "ratio": "2000/860",
      "alt": "Quatro cards lado a lado em preto, branco e laranja: Quer evoluir de forma integral, O problema não é repetir sem pensar, alunos mirins e Aqui na Elemental"
    },
    "lede": "Uma linguagem de rua e de esporte para vender o oposto do treino genérico.",
    "intro": [
      "A Elemental Performance é uma academia que trabalha com treino acompanhado, com poucos alunos por professor. Os carrosséis precisavam deixar claro esse diferencial e convidar para uma avaliação ou aula experimental, falando com quem treina sozinho e não vê evolução."
    ],
    "details": [
      [
        "Período",
        "2025 — 2026"
      ],
      [
        "Cliente",
        "Elemental Performance"
      ],
      [
        "Feito no",
        "Grupo Brio"
      ],
      [
        "Setor",
        "Academia e treinamento"
      ],
      [
        "Entregas",
        "Carrosséis para Instagram"
      ]
    ],
    "blocks": [
      {
        "type": "text",
        "h": "Direção visual",
        "p": [
          "Todas as fotos são tratadas em preto e branco com granulado, e o laranja da marca é a única cor: aparece em faixas de texto, em blocos de fundo, no símbolo da Elemental e em degradês que sobem do pé da imagem. Os títulos alternam uma sans larga e geométrica com um letreiro pincelado de tinta escorrendo, que dá o tom mais cru e de rua.",
          "Pequenos rabiscos à mão, como coroas e contornos ao redor das pessoas, aparecem sobre as fotos e reforçam esse lado espontâneo. Nos carrosséis sobre a própria academia, entram fotos do espaço e da equipe, com o símbolo da marca ao fundo."
        ]
      },
      {
        "type": "deck",
        "ratio": "4/5",
        "multi": true,
        "dir": "img/elemental-performance/",
        "files": [
          "qualquer-1",
          "qualquer-2",
          "qualquer-3",
          "qualquer-4",
          "qualquer-5"
        ],
        "label": "Carrossel Você não merece um treino qualquer",
        "titles": [
          "Você não merece um treino qualquer.",
          "Treinos genéricos acabam não respeitando seu ritmo, limites ou objetivos.",
          "Aqui na Elemental, cada treino é adaptado ao seu corpo, com atenção individual.",
          "Cada professor acompanha até 4 alunos por vez.",
          "Quer evoluir de forma integral? Seu corpo merece esse cuidado. Agende sua avaliação."
        ],
        "cap": "Você não merece um treino qualquer."
      },
      {
        "type": "deck",
        "ratio": "4/5",
        "multi": true,
        "dir": "img/elemental-performance/",
        "files": [
          "funcionando-1",
          "funcionando-2",
          "funcionando-3",
          "funcionando-4",
          "funcionando-5"
        ],
        "label": "Carrossel Seu treino está funcionando?",
        "titles": [
          "Sente que treina bem, mas não vê resultado?",
          "Treina duro, se esforça, mas parece que nada muda? Não é só você.",
          "O problema não é repetir sem pensar. O treino precisa de método, adaptação e acompanhamento.",
          "Na Elemental, cada movimento é corrigido e cada treino é ajustado ao seu corpo e objetivo.",
          "Quer descobrir se seu treino realmente funciona? Agende sua avaliação personalizada."
        ],
        "cap": "Como saber se seu treino está funcionando."
      },
      {
        "type": "deck",
        "ratio": "4/5",
        "multi": true,
        "dir": "img/elemental-performance/",
        "files": [
          "grupo-1",
          "grupo-2",
          "grupo-3",
          "grupo-4",
          "grupo-5"
        ],
        "label": "Carrossel Treino acompanhado",
        "titles": [
          "Treinar acompanhado aumenta a evolução. Já sabia disso?",
          "Treinar sozinho aumenta o risco de erro e lesão.",
          "Na Elemental, com até 4 alunos por professor, cada movimento é corrigido, a intensidade é ajustada e o progresso é monitorado.",
          "Acompanhamento próximo acelera resultados, evita lesões e garante evolução real.",
          "Quanto tempo você perde em treinos que não são realmente acompanhados? Agende sua aula experimental."
        ],
        "cap": "Treino acompanhado."
      },
      {
        "type": "deck",
        "ratio": "4/5",
        "multi": true,
        "dir": "img/elemental-performance/",
        "files": [
          "criancas-1",
          "criancas-2",
          "criancas-3",
          "criancas-4"
        ],
        "label": "Carrossel Lugar de criança é brincando",
        "titles": [
          "Lugar de criança é brincando… será?",
          "Muita gente acha que academia não é lugar pra criança. Mas, com orientação, o treino pode ser um dos maiores aliados do crescimento saudável.",
          "Aqui na Elemental, temos alunos mirins que não apenas treinam: eles se divertem e desenvolvem hábitos que vão levar pra vida.",
          "Cuidar do corpo e da mente começa ainda cedo. Neste Dia das Crianças, a gente celebra os nossos pequenos atletas."
        ],
        "cap": "Lugar de criança é brincando… será? · Dia das Crianças."
      }
    ]
  },
  {
    "slug": "aragao-law",
    "type": "grafico",
    "discipline": "Social media",
    "title": "Aragao Law",
    "year": "2025–26",
    "brio": true,
    "summary": "Conteúdo jurídico para brasileiros com patrimônio nos Estados Unidos, com a estética de uma revista de estilo de vida.",
    "cover": {
      "src": "img/covers/aragao.jpg",
      "alt": "Quatro cards dos carrosséis da Aragao Law em grade sobre fundo neutro"
    },
    "hero": {
      "src": "img/heroes/aragao.jpg",
      "ratio": "2000/860",
      "alt": "Quatro cards do carrossel sobre joint tenancy, com lancha, villa, título Quarenta por cento e fechamento"
    },
    "lede": "Direito internacional explicado com a elegância que o público dele espera.",
    "intro": [
      "A Aragao Law é um escritório de advocacia nos Estados Unidos, especializado em direito empresarial internacional e imigração. O público são brasileiros que investem, vivem ou planejam proteger patrimônio no país, pessoas acostumadas a marcas de alto padrão e pouco pacientes com conteúdo jurídico denso."
    ],
    "details": [
      [
        "Período",
        "2025 — 2026"
      ],
      [
        "Cliente",
        "Aragao Law"
      ],
      [
        "Feito no",
        "Grupo Brio"
      ],
      [
        "Área",
        "Direito empresarial internacional e imigração"
      ],
      [
        "Entregas",
        "Carrosséis para Instagram"
      ]
    ],
    "blocks": [
      {
        "type": "text",
        "h": "Revista, não escritório",
        "p": [
          "A identidade visual foge do clichê de balança e martelo. A assinatura ARAGAO LAW aparece espaçada no topo, como o nome de uma revista, e a linha International Business Law & Immigration fecha cada card no rodapé. Os títulos usam uma serifa clássica que alterna romano e itálico, e a paleta fica entre um verde profundo e o off-white.",
          "As imagens mostram o estilo de vida do público: lagos, lanchas, villas e cidades. Os layouts variam entre foto em tela cheia, foto emoldurada e divisão vertical entre imagem e texto, o que mantém o ritmo sem perder a unidade."
        ]
      },
      {
        "type": "deck",
        "ratio": "4/5",
        "multi": true,
        "dir": "img/aragao/",
        "files": [
          "joint-1",
          "joint-2",
          "joint-3",
          "joint-4",
          "joint-5",
          "joint-6",
          "joint-7"
        ],
        "label": "Carrossel Joint tenancy",
        "titles": [
          "Você comprou um imóvel nos EUA em joint tenancy achando que estava protegendo sua família. Pode ter criado uma exposição de 40%.",
          "É comum ouvir que joint tenancy é uma forma simples e eficiente de proteger patrimônio nos EUA.",
          "Joint tenancy não é instrumento de proteção patrimonial. É uma forma de titularidade.",
          "Quarenta por cento. Isso não é proteção. É risco tributário.",
          "A informação errada não vem da lei. Vem da generalização.",
          "Existem instrumentos adequados: trust, LLC, estruturas societárias específicas.",
          "Antes de seguir qualquer orientação, avalie o impacto na sua estrutura. Proteção internacional não é opinião. É técnica."
        ],
        "cap": "Joint tenancy."
      },
      {
        "type": "deck",
        "ratio": "4/5",
        "multi": true,
        "dir": "img/aragao/",
        "files": [
          "imoveis-1",
          "imoveis-2",
          "imoveis-3"
        ],
        "label": "Carrossel Imóveis no Brasil e nos Estados Unidos",
        "titles": [
          "Que tipo de imóvel é possível comprar no Brasil e nos Estados Unidos em faixas de preços semelhantes? Uma comparação entre anúncios públicos.",
          "Comparação: casa em Franco da Rocha, SP, por R$ 360.000 e casa em Chicago por US$ 325.000.",
          "Comparação: casa em Franco da Rocha, SP, por R$ 360.000 e casa em Hobart, Indiana, por US$ 363.000."
        ],
        "cap": "Imóveis no Brasil e nos EUA."
      }
    ]
  },
  {
    "slug": "hospital-piltcher",
    "type": "grafico",
    "discipline": "Social media",
    "title": "Hospital Piltcher",
    "year": "2025–26",
    "brio": true,
    "summary": "Campanhas de saúde para o Instagram de um hospital em Pelotas, do Setembro Amarelo ao Dia da Mulher, cada uma com um tom próprio.",
    "cover": {
      "src": "img/covers/piltcher.jpg",
      "alt": "Três capas de carrossel do Hospital Piltcher em grade sobre fundo neutro"
    },
    "hero": {
      "src": "img/heroes/piltcher.jpg",
      "ratio": "2000/860",
      "alt": "Quatro cards lado a lado: Setembro é um convite, protetor solar todos os dias, Mas essa missão não se faz sozinha e Neste 8 de março"
    },
    "lede": "Datas do calendário da saúde transformadas em conversas próximas, sem perder a seriedade de um hospital.",
    "intro": [
      "O Hospital Piltcher fica em Pelotas, RS, e também assina a comunicação como Saúde Piltcher. O Instagram acompanha o calendário da saúde, com campanhas de conscientização e datas comemorativas, e fala ao mesmo tempo com pacientes e com a comunidade da cidade. O desafio era informar com responsabilidade e, ainda assim, aproximar o hospital das pessoas."
    ],
    "details": [
      [
        "Período",
        "2025 — 2026"
      ],
      [
        "Cliente",
        "Hospital Piltcher"
      ],
      [
        "Feito no",
        "Grupo Brio"
      ],
      [
        "Local",
        "Pelotas, RS"
      ],
      [
        "Entregas",
        "Carrosséis para Instagram"
      ]
    ],
    "blocks": [
      {
        "type": "text",
        "h": "Direção visual",
        "p": [
          "Os títulos usam uma tipografia condensada em caixa alta, com as palavras-chave em cor, o que dá ao conteúdo a força de um cartaz mesmo na tela do celular. A base é o azul e o verde-água da marca, e cada campanha ganha uma variação própria: verde-limão sobre paisagens ao entardecer no Setembro Amarelo, imagens de praia com textura de filme no verão e uma moldura de revista, com cabeçalho e barra de navegação, no Dia da Mulher.",
          "No Dia da Mulher, a fotografia da própria equipe assume o centro da narrativa. Em vez de imagens genéricas, o carrossel mostra as pessoas que fazem o hospital funcionar, da responsável técnica às colaboradoras do dia a dia."
        ]
      },
      {
        "type": "deck",
        "ratio": "4/5",
        "multi": true,
        "dir": "img/piltcher/",
        "files": [
          "setembro-1",
          "setembro-2",
          "setembro-3",
          "setembro-4",
          "setembro-5",
          "setembro-6"
        ],
        "label": "Carrossel Setembro Amarelo",
        "titles": [
          "Setembro é um convite: cuide da sua mente hoje, não só quando dói.",
          "Contexto do Brasil: dados sobre ansiedade e depressão.",
          "Falar sobre o que sente não é fraqueza. É coragem e o primeiro passo para reorganizar a vida.",
          "Fique atento aos sinais. A prevenção está no dia a dia.",
          "Em caso de crise, peça ajuda imediatamente. Ligue CVV 188.",
          "Um caminho seguro começa com avaliação médica."
        ],
        "cap": "Setembro Amarelo · Setembro de 2025."
      },
      {
        "type": "deck",
        "ratio": "4/5",
        "multi": true,
        "dir": "img/piltcher/",
        "files": [
          "verao-1",
          "verao-2",
          "verao-3",
          "verao-4"
        ],
        "label": "Carrossel Verão e cuidado com a pele",
        "titles": [
          "Verão chegando: sua pele precisa mais do que bronze.",
          "Use protetor solar com FPS 30 ou mais, todos os dias.",
          "Hidrate a pele diariamente e observe o seu corpo.",
          "Viva o verão com consciência: proteger é o novo bronze."
        ],
        "cap": "Verão e cuidado com a pele · Outubro de 2025."
      },
      {
        "type": "deck",
        "ratio": "4/5",
        "multi": true,
        "dir": "img/piltcher/",
        "files": [
          "mulher-1",
          "mulher-2",
          "mulher-3",
          "mulher-4",
          "mulher-5"
        ],
        "label": "Carrossel Dia da Mulher",
        "titles": [
          "A força que pulsa no coração do Hospital Piltcher. Uma homenagem às mulheres que transformam medicina em cuidado real.",
          "À frente da responsabilidade técnica, a Dra. Maira Guedes Piltcher.",
          "Mas essa missão não se faz sozinha: médicas, enfermeiras, técnicas e administrativas.",
          "Cuidar exige a sensibilidade de enxergar além do diagnóstico.",
          "Neste 8 de março, a homenagem é para cada colaboradora e para a Dra. Maira."
        ],
        "cap": "Dia da Mulher · Março de 2026."
      }
    ]
  },
  {
    "slug": "otavio-piltcher",
    "type": "grafico",
    "discipline": "Social media",
    "title": "Dr. Otávio Piltcher",
    "year": "2025–26",
    "brio": true,
    "summary": "Carrosséis de posicionamento sobre escuta e representatividade na associação médica de otorrinolaringologia, com pinturas clássicas como metáfora.",
    "cover": {
      "src": "img/covers/otavio.jpg",
      "alt": "Quatro cards dos carrosséis do Dr. Otávio Piltcher em grade sobre fundo neutro"
    },
    "hero": {
      "src": "img/heroes/otavio.jpg",
      "ratio": "2000/860",
      "alt": "Quatro cards do carrossel Poucos escutam de verdade, da Torre de Babel ao fechamento sobre escuta ativa"
    },
    "lede": "Pinturas clássicas para falar de um assunto atual: quem é ouvido dentro de uma associação médica.",
    "intro": [
      "O Dr. Otávio Piltcher é otorrinolaringologista e usa o Instagram para discutir o futuro da ABORL, a associação brasileira da especialidade. O público são outros médicos, que precisam ser convencidos com argumentos e não com promessas."
    ],
    "details": [
      [
        "Período",
        "2025 — 2026"
      ],
      [
        "Cliente",
        "Dr. Otávio Piltcher"
      ],
      [
        "Feito no",
        "Grupo Brio"
      ],
      [
        "Especialidade",
        "Otorrinolaringologia"
      ],
      [
        "Ferramentas",
        "Figma e Brands Decoded"
      ]
    ],
    "blocks": [
      {
        "type": "text",
        "h": "A pintura como metáfora",
        "p": [
          "Para um assunto abstrato como representatividade, a escolha foi apoiar cada ideia em uma pintura clássica. A Torre de Babel abre o carrossel sobre escuta: todo mundo fala, poucos se entendem. Um filósofo pensativo questiona o que é ser representativo. Um homem com a mão em concha atrás da orelha encerra o tema da escuta ativa, que conversa diretamente com a especialidade do médico.",
          "As obras em tons terrosos dão peso histórico à conversa, e o amarelo-mostarda aparece nas palavras-chave e em cards de fundo inteiro, criando pausas de respiro entre os blocos de texto mais densos."
        ]
      },
      {
        "type": "deck",
        "ratio": "4/5",
        "multi": true,
        "dir": "img/otavio/",
        "files": [
          "escuta-1",
          "escuta-2",
          "escuta-3",
          "escuta-4",
          "escuta-5",
          "escuta-6",
          "escuta-7"
        ],
        "label": "Carrossel Poucos escutam de verdade",
        "titles": [
          "Nossa associação virou Torre de Babel? Todo mundo fala, mas poucos escutam de verdade nas decisões coletivas.",
          "Baby boomers, millennials e geração Z têm sotaques, ritmos e contribuições próprias. A paixão é comum. Falta escuta e senso de poder coletivo.",
          "Concordo que a ABORL precise evoluir. Sem escuta estruturada, liderança vira ruído, desgaste, distância e desistência coletiva.",
          "Como associação: teríamos perdido a escuta? A cura exige mais que discursos, exige escuta ativa com método.",
          "Pelo menos metade silencia porque, sem escuta real, não se sente representada nas decisões coletivas.",
          "Todo médico é também educador, na comunidade e na associação.",
          "Representação legítima começa pela escuta ativa de quem vive a medicina."
        ],
        "cap": "Poucos escutam de verdade · Outubro de 2025."
      },
      {
        "type": "deck",
        "ratio": "4/5",
        "multi": true,
        "dir": "img/otavio/",
        "files": [
          "representar-1",
          "representar-2",
          "representar-3",
          "representar-4",
          "representar-5",
          "representar-6",
          "representar-7",
          "representar-8"
        ],
        "label": "Carrossel Ser representativo ou saber representar",
        "titles": [
          "Ser representativo ou saber representar: diferença? Aparência não substitui competência.",
          "Ser representativo é parecer com o grupo. Saber representar é escutar, compreender, dialogar e agir por ele.",
          "Pertencer não basta. Diversidade importa, porém exige diálogo, preparo, responsabilidade e entregas para resultados.",
          "Simbolismo sem proposta não resolve problemas históricos.",
          "Ser parecido não basta. É preciso saber representar com escuta, método e entrega de verdade.",
          "Competência une. Aparência muitas vezes divide.",
          "Quero uma ABORL que escute todas as vozes.",
          "União não se decreta, constrói-se com respeito e entrega. Retrato do médico."
        ],
        "cap": "Ser representativo ou saber representar · Outubro de 2025."
      }
    ]
  },
  {
    "slug": "gabi-castello-branco",
    "type": "grafico",
    "discipline": "Social media",
    "title": "Dra. Gabi Castello Branco",
    "year": "2025–26",
    "brio": true,
    "summary": "Carrosséis de endocrinologia que desmontam mitos sobre emagrecimento e tirzepatida, com a médica como rosto do conteúdo.",
    "cover": {
      "src": "img/covers/gabi.jpg",
      "alt": "Quatro cards dos carrosséis da Dra. Gabi Castello Branco em grade sobre fundo neutro"
    },
    "hero": {
      "src": "img/heroes/gabi.jpg",
      "ratio": "2000/860",
      "alt": "Carrossel Tirzepatida e o risco, do card de abertura com a médica ao fechamento"
    },
    "lede": "Informação responsável sobre emagrecimento, com o rosto e a voz da médica do primeiro ao último card.",
    "intro": [
      "A Dra. Gabi Castello Branco é endocrinologista e usa o Instagram para falar de emagrecimento, metabolismo e uso de medicamentos como a tirzepatida. É um assunto em alta, em que a desinformação circula mais rápido que a orientação médica, e o conteúdo precisava ser atraente sem cair na mesma linguagem de promessa."
    ],
    "details": [
      [
        "Período",
        "2025 — 2026"
      ],
      [
        "Cliente",
        "Dra. Gabi Castello Branco"
      ],
      [
        "Feito no",
        "Grupo Brio"
      ],
      [
        "Especialidade",
        "Endocrinologia"
      ],
      [
        "Entregas",
        "Carrosséis para Instagram"
      ]
    ],
    "blocks": [
      {
        "type": "text",
        "h": "Direção visual",
        "p": [
          "Todos os carrosséis começam e terminam com uma fotografia da médica, que funciona como promessa de credibilidade e como assinatura. Entre as fotos, os cards alternam um vinho profundo e um creme suave, com linhas finas que ondulam ao fundo.",
          "Os títulos usam uma serifa alta, e a parte da frase que carrega a mensagem aparece em itálico negrito. Detalhes de navegação, como a indicação para arrastar e os pontos de progresso, mantêm a pessoa até o último card."
        ]
      },
      {
        "type": "deck",
        "ratio": "4/5",
        "multi": true,
        "dir": "img/gabi/",
        "files": [
          "verao-1",
          "verao-2",
          "verao-3",
          "verao-4",
          "verao-5",
          "verao-6"
        ],
        "label": "Carrossel 3 meses até o verão",
        "titles": [
          "3 meses até o verão, e sim, dá tempo de mudar o jogo. Retrato da médica.",
          "Primeiro ponto: álcool sabota o resultado.",
          "Fome excessiva não é disciplina, é sinal de desequilíbrio. Crie um déficit calórico leve e sustentável.",
          "Aumente a proteína, ela é sua aliada. Não é dieta da moda, é bioquímica a seu favor.",
          "Quer render no treino e manter o metabolismo ativo? Inclua a musculação na rotina.",
          "O plano não é sobre pressa. É sobre constância, equilíbrio e resultado duradouro. Retrato da médica."
        ],
        "cap": "3 meses até o verão · Outubro de 2025."
      },
      {
        "type": "deck",
        "ratio": "4/5",
        "multi": true,
        "dir": "img/gabi/",
        "files": [
          "risco-1",
          "risco-2",
          "risco-3",
          "risco-4",
          "risco-5"
        ],
        "label": "Carrossel Tirzepatida e o risco",
        "titles": [
          "A tirzepatida funciona. Mas sozinha, ela também pode te colocar em risco. Retrato da médica.",
          "A tirzepatida modula hormônios. Parece simples, mas não é.",
          "Sem supervisão, os erros acontecem rápido. Diagrama circular com os principais riscos.",
          "No consultório, o tratamento não começa na caneta, começa no diagnóstico.",
          "A tirzepatida pode ser uma ferramenta poderosa. Sem orientação, pode ser um atalho perigoso. Retrato da médica."
        ],
        "cap": "Tirzepatida e o risco · Dezembro de 2025."
      },
      {
        "type": "deck",
        "ratio": "4/5",
        "multi": true,
        "dir": "img/gabi/",
        "files": [
          "local-1",
          "local-2",
          "local-3",
          "local-4",
          "local-5"
        ],
        "label": "Carrossel O lugar da aplicação da tirzepatida",
        "titles": [
          "Você já ouviu que a tirzepatida aplicada na barriga funciona mais? Vamos direto ao ponto: isso não é verdade. Retrato da médica.",
          "A tirzepatida é absorvida de forma sistêmica. Mudar a região não aumenta, não acelera e não melhora o resultado.",
          "O que determina a eficácia não é onde você aplica.",
          "A única razão real para alternar o local da aplicação é simples: conforto.",
          "A forma como você aplica não muda o efeito. A forma como você é acompanhada, sim. Retrato da médica."
        ],
        "cap": "O lugar da aplicação da tirzepatida · Dezembro de 2025."
      }
    ]
  },
  {
    "slug": "nucleo-ga",
    "type": "grafico",
    "discipline": "Social media",
    "title": "Núcleo GA",
    "year": "2025–26",
    "brio": true,
    "summary": "Carrosséis editoriais para uma clínica de medicina preventiva e saúde metabólica, com fotografia de cinema e uma serifa de revista.",
    "cover": {
      "src": "img/covers/nucleo-ga.jpg",
      "alt": "Três capas de carrossel do Núcleo GA em grade sobre fundo neutro"
    },
    "hero": {
      "src": "img/heroes/nucleo-ga.jpg",
      "ratio": "2000/860",
      "alt": "Quatro cards lado a lado: Detecte desequilíbrios cedo, Semaglutida e perda de visão, O cuidado com quem você ama e No Núcleo GA acreditamos no cuidado contínuo"
    },
    "lede": "Saúde preventiva contada com a delicadeza de uma revista de estilo de vida.",
    "intro": [
      "O Núcleo GA é uma clínica médica com foco em medicina preventiva, saúde metabólica e emagrecimento. O Instagram da clínica fala com pessoas que costumam adiar o cuidado com a própria saúde, e o conteúdo precisava convencer sem assustar, com informação responsável sobre temas como check-up e medicamentos para emagrecimento."
    ],
    "details": [
      [
        "Período",
        "2025 — 2026"
      ],
      [
        "Cliente",
        "Núcleo GA"
      ],
      [
        "Feito no",
        "Grupo Brio"
      ],
      [
        "Área",
        "Medicina preventiva e saúde metabólica"
      ],
      [
        "Entregas",
        "Carrosséis para Instagram"
      ]
    ],
    "blocks": [
      {
        "type": "text",
        "h": "Direção visual",
        "p": [
          "A identidade se apoia em fotografia com cara de filme, granulada e em tons quentes, que tira a medicina do ambiente frio do consultório. Os títulos usam uma serifa de alto contraste, com itálico nas palavras que carregam a ideia, e o texto de apoio fica em uma sans limpa, em branco sobre a imagem.",
          "Cada tema ganha uma variação. No check-up, a serifa leve e a luz de fim de tarde reforçam a ideia de prevenção sem pressa. No conteúdo sobre semaglutida, o itálico pesado marca as viradas entre o mito e a resposta. No Dia das Crianças, o dourado entra como cor de destaque e um card imita o app de notas do celular para fazer o convite.",
          "Em todas as peças, o cabeçalho traz a identificação do responsável técnico, como pede a publicidade médica, e a assinatura Núcleo GA fecha o card no rodapé."
        ]
      },
      {
        "type": "deck",
        "ratio": "4/5",
        "multi": true,
        "dir": "img/nucleo-ga/",
        "files": [
          "checkup-1",
          "checkup-2",
          "checkup-3",
          "checkup-4",
          "checkup-5",
          "checkup-6",
          "checkup-7"
        ],
        "label": "Carrossel Check-up",
        "titles": [
          "Check-up não é só para quando algo está errado. (Sim, isso ainda é um mito.)",
          "Esperar sentir dor ou sintomas para procurar um médico pode custar caro para a sua saúde.",
          "Muitas condições importantes evoluem de forma silenciosa, sem sinais aparentes nos estágios iniciais.",
          "Detecte desequilíbrios cedo e trate com mais eficácia.",
          "Se você está se sentindo bem, ótimo. É justamente agora que o corpo pode ser avaliado com mais precisão.",
          "A medicina preventiva cuida hoje para evitar tratamentos mais complexos amanhã.",
          "No Núcleo GA, acreditamos no cuidado contínuo, mesmo quando tudo parece estar bem."
        ],
        "cap": "Check-up · Setembro de 2025."
      },
      {
        "type": "deck",
        "ratio": "4/5",
        "multi": true,
        "dir": "img/nucleo-ga/",
        "files": [
          "sema-1",
          "sema-2",
          "sema-3",
          "sema-4",
          "sema-5",
          "sema-6",
          "sema-7",
          "sema-8",
          "sema-9"
        ],
        "label": "Carrossel Semaglutida e perda de visão: mito ou verdade?",
        "titles": [
          "Semaglutida e perda de visão: mito ou verdade?",
          "Você já ouviu falar que a semaglutida pode piorar a visão de quem tem diabetes? Essa dúvida surgiu a partir de um estudo científico.",
          "No estudo Sustain 6, observou-se um agravamento da retinopatia diabética em alguns pacientes, e daí surgiu a suspeita.",
          "Os pacientes estavam com a glicemia muito descompensada.",
          "A semaglutida, por si só, não provoca hipoglicemia. O risco aparece quando há mudanças bruscas sem supervisão.",
          "Então ela é contraindicada? Não. A piora não foi causada pela medicação, mas pela falta de controle prévio da diabetes.",
          "Como agir na prática? Ajustar a glicemia antes de iniciar, começar com doses menores e subir gradualmente.",
          "Benefícios da semaglutida quando bem indicada.",
          "O segredo está em evitar quedas bruscas da glicose. Você já conhecia esse mito?"
        ],
        "cap": "Semaglutida: mito ou verdade · Setembro de 2025."
      },
      {
        "type": "deck",
        "ratio": "4/5",
        "multi": true,
        "dir": "img/nucleo-ga/",
        "files": [
          "criancas-1",
          "criancas-2",
          "criancas-3",
          "criancas-4",
          "criancas-5",
          "criancas-6"
        ],
        "label": "Carrossel Dia das Crianças",
        "titles": [
          "Neste Dia das Crianças, um convite diferente.",
          "Celebrar a infância é relembrar o que nos inspira: curiosidade, energia, leveza e imaginação.",
          "Mas também é lembrar que por trás de toda criança existe um adulto que cuida, que ensina e que muitas vezes esquece de si.",
          "O cuidado com quem você ama começa no cuidado próprio.",
          "Neste Dia das Crianças, o nosso convite é simples: olhe para você com o mesmo carinho com que cuida dos seus.",
          "No Núcleo GA, acreditamos que o autocuidado também é herança."
        ],
        "cap": "Dia das Crianças · Outubro de 2025."
      }
    ]
  },
  {
    "slug": "carlos-parra",
    "type": "grafico",
    "discipline": "Social media",
    "title": "Dr. Carlos Parra",
    "year": "2025–26",
    "brio": true,
    "summary": "Carrosséis que explicam, com fotografia editorial e frases curtas, por que cansaço, sono ruim e ansiedade podem ter origem no corpo.",
    "cover": {
      "src": "img/covers/carlos-parra.jpg",
      "alt": "Três capas de carrossel do Dr. Carlos Parra em grade sobre fundo neutro"
    },
    "hero": {
      "src": "img/heroes/carlos-parra.jpg",
      "ratio": "2000/860",
      "alt": "Quatro cards lado a lado: Se sua cabeça parece pesada, Quando o cortisol está desregulado, A roupa que não entra e Esse verão ainda pode ser diferente"
    },
    "lede": "Sintomas que parecem da cabeça, explicados a partir do corpo.",
    "intro": [
      "O Dr. Carlos Parra é médico com atuação em medicina integrativa e ortomolecular. No Instagram, ele fala com pessoas que convivem com cabeça pesada, sono que não descansa e ansiedade, e muitas vezes tratam esses sinais como algo só emocional. O conteúdo precisava mostrar a origem fisiológica desses sintomas de um jeito próximo, sem tom de alarme."
    ],
    "details": [
      [
        "Período",
        "2025 — 2026"
      ],
      [
        "Cliente",
        "Dr. Carlos Parra"
      ],
      [
        "Feito no",
        "Grupo Brio"
      ],
      [
        "Área",
        "Medicina integrativa e ortomolecular"
      ],
      [
        "Entregas",
        "Carrosséis para Instagram"
      ]
    ],
    "blocks": [
      {
        "type": "text",
        "h": "Direção visual",
        "p": [
          "A base é a fotografia editorial, com luz natural e tons frios e neutros, que mostra pessoas cansadas, deitadas ou distantes, longe da imagem de consultório. Os retratos do próprio médico abrem e fecham os carrosséis, colocando um rosto por trás da explicação.",
          "Os títulos usam uma sans leve em tamanho grande, e as palavras-chave aparecem em negrito sublinhado, para que a ideia principal seja lida mesmo de relance. Em alguns cards entram elementos de interface, como um balão de comentário com o perfil do médico, o menu de copiar e colar do celular e um card no formato de post, que aproximam o conteúdo da linguagem das redes.",
          "O carrossel de janeiro muda o cenário para o verão, com praia, mar e luz de fim de tarde, e liga a ansiedade às pressões da estação."
        ]
      },
      {
        "type": "deck",
        "ratio": "4/5",
        "multi": true,
        "dir": "img/carlos-parra/",
        "files": [
          "inflamacao-1",
          "inflamacao-2",
          "inflamacao-3",
          "inflamacao-4",
          "inflamacao-5",
          "inflamacao-6"
        ],
        "label": "Carrossel Inflamação silenciosa",
        "titles": [
          "Se sua cabeça parece pesada, seu corpo pode estar inflamado.",
          "A inflamação silenciosa altera neurotransmissores e reduz a clareza mental.",
          "Ela interfere diretamente no foco, na memória e na estabilidade emocional.",
          "Oscilações de energia tornam a mente instável e criam sensação de distração constante.",
          "Muitas vezes parece psicológico, mas tem origem fisiológica.",
          "Reduzir a inflamação é o primeiro passo para recuperar clareza e estabilidade mental."
        ],
        "cap": "Inflamação silenciosa."
      },
      {
        "type": "deck",
        "ratio": "4/5",
        "multi": true,
        "dir": "img/carlos-parra/",
        "files": [
          "glicose-1",
          "glicose-2",
          "glicose-3",
          "glicose-4",
          "glicose-5"
        ],
        "label": "Carrossel Quedas de glicose na madrugada",
        "titles": [
          "Quedas de glicose durante a madrugada forçam o corpo a te despertar para corrigir energia.",
          "Quando o cortisol está desregulado, o sono fica leve, fragmentado e você acorda cansado.",
          "Um fígado sobrecarregado trabalha demais à noite, impedindo o corpo de entrar em reparo profundo.",
          "O resultado é um corpo que não recupera, mesmo dormindo horas suficientes.",
          "O tratamento começa regulando energia, cortisol e função hepática, não com mais melatonina."
        ],
        "cap": "Quedas de glicose na madrugada."
      },
      {
        "type": "deck",
        "ratio": "4/5",
        "multi": true,
        "dir": "img/carlos-parra/",
        "files": [
          "ansiedade-1",
          "ansiedade-2",
          "ansiedade-3",
          "ansiedade-4",
          "ansiedade-5"
        ],
        "label": "Carrossel Ansiedade silenciosa",
        "titles": [
          "Janeiro chegou. O verão segue, os convites aumentam, o calor aperta. E junto disso vem algo que quase ninguém vê: a ansiedade silenciosa.",
          "A roupa que não entra. O espelho que machuca. A vontade de aproveitar, mas o medo de tirar a camiseta ou a saída de praia é maior.",
          "Você começa a se afastar enquanto tenta disfarçar o desconforto. Isso não é falta de força de vontade.",
          "Quando hormônios, inflamação e metabolismo estão desregulados, o corpo não responde. A solução real começa de dentro para fora.",
          "Esse verão ainda pode ser diferente. De leveza, não de vergonha. A mudança começa agora. Vamos conversar?"
        ],
        "cap": "Ansiedade silenciosa · Janeiro."
      }
    ]
  },
  {
    "slug": "cristiano-carrosseis",
    "type": "grafico",
    "discipline": "Social media",
    "title": "Dr. Cristiano Cruz: carrosséis",
    "year": "2025–26",
    "brio": true,
    "summary": "Carrosséis que usam metáforas, temas do momento e a rotina de quem treina para explicar emagrecimento e saúde hormonal.",
    "cover": {
      "src": "img/covers/cristiano-carrosseis.jpg",
      "alt": "Três capas de carrossel do Dr. Cristiano Cruz em grade sobre fundo neutro"
    },
    "hero": {
      "src": "img/heroes/cristiano-carrosseis.jpg",
      "ratio": "2000/860",
      "alt": "Quatro cards lado a lado: Mas não é só o combustível, Focar só em gastar calorias é curto prazo, Todo ano é igual e Entender é o primeiro passo"
    },
    "lede": "Um carro esportivo, a academia, o verão e uma polêmica da internet como portas de entrada para falar de metabolismo.",
    "intro": [
      "O Dr. Cristiano Cruz é nutrólogo e atua com perda de peso e reposição hormonal. Além da landing page, o trabalho no Grupo Brio incluiu os carrosséis do Instagram. Cada um parte de algo próximo do público, como o treino, o verão ou um assunto que viralizou, e chega ao mesmo ponto: o corpo responde quando é tratado como um todo, e não com atalhos."
    ],
    "details": [
      [
        "Período",
        "2025 — 2026"
      ],
      [
        "Cliente",
        "Dr. Cristiano Cruz"
      ],
      [
        "Feito no",
        "Grupo Brio"
      ],
      [
        "Especialidade",
        "Nutrologia e Ortopedia"
      ],
      [
        "Entregas",
        "Carrosséis para Instagram"
      ]
    ],
    "blocks": [
      {
        "type": "text",
        "h": "Direção visual",
        "p": [
          "O verde-menta da marca, o mesmo da landing page, marca as palavras-chave dos títulos, sempre em uma sans pesada. Os retratos do médico abrem ou fecham os carrosséis, e o último card convida a seguir a conversa pelo direct.",
          "Cada tema ganhou um tratamento próprio. No carrossel do carro, fotos de automobilismo em tons frios e esverdeados sustentam a metáfora do combustível, do motor e do piloto. No do treino, os cards se dividem entre foto e painel azul-marinho ou branco, com o texto alinhado ao lado da imagem. O do verão usa fotos de piscina e praia com um diagrama em setas para o ciclo do “Projeto Verão” e um card no formato do app de Notas do celular."
        ]
      },
      {
        "type": "deck",
        "ratio": "4/5",
        "multi": true,
        "dir": "img/cristiano-carrosseis/",
        "files": [
          "carro-1",
          "carro-2",
          "carro-3",
          "carro-4",
          "carro-5"
        ],
        "label": "Carrossel Seu corpo é como um carro",
        "titles": [
          "Seu corpo é como um carro esportivo. Mas muita gente tenta fazer ele funcionar com o combustível errado.",
          "Pensa comigo. Um carro de alta performance precisa de combustível de qualidade. Com o corpo acontece o mesmo: o combustível é a sua nutrição.",
          "Mas não é só o combustível. É aqui que entram os hormônios, o sistema de injeção eletrônica do corpo.",
          "E o piloto? A culpa não é do carro. É da pilotagem.",
          "Quando você entende que o corpo é uma máquina sofisticada, para de buscar atalhos."
        ],
        "cap": "Seu corpo é como um carro."
      },
      {
        "type": "deck",
        "ratio": "4/5",
        "multi": true,
        "dir": "img/cristiano-carrosseis/",
        "files": [
          "erro-1",
          "erro-2",
          "erro-3",
          "erro-4",
          "erro-5",
          "erro-6",
          "erro-7"
        ],
        "label": "Carrossel O erro que 99% cometem",
        "titles": [
          "O erro que 99% cometem ao treinar para emagrecer (uma visão de um médico nutrólogo).",
          "Você vai à academia para emagrecer. A dedicação existe, o suor também. O resultado não acompanha. Por quê?",
          "Focar só em “gastar” calorias é curto prazo.",
          "Sem fortalecer, as articulações acabam ficando sobrecarregadas.",
          "O erro não é fazer cardio. O erro é fazer somente cardio.",
          "Musculação + cardio. Não é um contra o outro.",
          "Entender é o primeiro passo. Aplicar do jeito certo é o segundo."
        ],
        "cap": "O erro que 99% cometem ao treinar para emagrecer."
      },
      {
        "type": "deck",
        "ratio": "4/5",
        "multi": true,
        "dir": "img/cristiano-carrosseis/",
        "files": [
          "inimigo-1",
          "inimigo-2",
          "inimigo-3",
          "inimigo-4",
          "inimigo-5"
        ],
        "label": "Carrossel Seu corpo não é seu inimigo",
        "titles": [
          "Não é sobre o biquíni. É sobre a liberdade de não pensar nele.",
          "Todo ano é igual. O ciclo do “Projeto Verão” se repete.",
          "A verdade é que seu corpo não é seu inimigo.",
          "O plano de transformação que une ciência e resultado.",
          "Seu verão começa com uma decisão hoje."
        ],
        "cap": "Seu corpo não é seu inimigo."
      },
      {
        "type": "deck",
        "ratio": "4/5",
        "multi": true,
        "dir": "img/cristiano-carrosseis/",
        "files": [
          "chip-1",
          "chip-2",
          "chip-3",
          "chip-4",
          "chip-5"
        ],
        "label": "Carrossel Chip hormonal",
        "titles": [
          "Chip hormonal é bomba de anabolizantes? O assunto viralizou depois da fala da influenciadora Virginia.",
          "O termo “chip hormonal” soa moderno e seguro.",
          "Reposição hormonal não significa anabolizante.",
          "O marketing transformou os hormônios em promessa de juventude.",
          "O papel do médico é guiar, esclarecer e recusar os atalhos perigosos."
        ],
        "cap": "Chip hormonal é bomba de anabolizantes?"
      }
    ]
  },
  {
    "slug": "maysa-penteado",
    "type": "grafico",
    "discipline": "Social media",
    "title": "Dra. Maysa Penteado",
    "year": "2025",
    "brio": true,
    "summary": "Carrosséis com títulos em serifa itálica e painéis em verde-petróleo que falam de músculo, hormônios e verão para mulheres.",
    "cover": {
      "src": "img/covers/maysa-penteado.jpg",
      "alt": "Três capas de carrossel da Dra. Maysa Penteado em grade sobre fundo neutro"
    },
    "hero": {
      "src": "img/heroes/maysa-penteado.jpg",
      "ratio": "2000/860",
      "alt": "Quatro cards lado a lado: Músculo não é vaidade, Músculo é um tecido ativo, Três pilares para transformar seu corpo e Ainda dá tempo"
    },
    "lede": "Músculo como saúde, e não vaidade, numa conversa de mulher para mulher.",
    "intro": [
      "A Dra. Maysa Penteado é nutróloga e fala com mulheres no Instagram. Os carrosséis tratam de dois temas que aparecem muito na rotina delas: o medo de que o treino de força “masculinize” e a pressão para emagrecer às pressas antes do verão."
    ],
    "details": [
      [
        "Período",
        "2025"
      ],
      [
        "Cliente",
        "Dra. Maysa Penteado"
      ],
      [
        "Feito no",
        "Grupo Brio"
      ],
      [
        "Especialidade",
        "Nutrologia"
      ],
      [
        "Entregas",
        "Carrosséis para Instagram"
      ]
    ],
    "blocks": [
      {
        "type": "text",
        "h": "Direção visual",
        "p": [
          "Os títulos usam uma serifa de alto contraste, com as palavras de ênfase em itálico pesado, e o corpo de texto fica em uma sans leve. O verde-petróleo é a cor da marca: aparece em painéis translúcidos sobre as fotos, em faixas atrás dos títulos e em cards de fundo inteiro.",
          "As fotos mostram mulheres de idades diferentes em movimento, o que reforça a ideia de que força não tem idade. O carrossel de verão desenha um ciclo em setas ao redor de uma foto aérea de piscina, e a médica aparece no último card de cada sequência, fazendo o convite final."
        ]
      },
      {
        "type": "deck",
        "ratio": "4/5",
        "multi": true,
        "dir": "img/maysa-penteado/",
        "files": [
          "musculos-1",
          "musculos-2",
          "musculos-3",
          "musculos-4",
          "musculos-5",
          "musculos-6",
          "musculos-7",
          "musculos-8"
        ],
        "label": "Carrossel Investindo nos músculos",
        "titles": [
          "Você está investindo nos seus músculos? Não é só sobre estética. É sobre saúde, energia e futuro.",
          "Cada treino e refeição com proteína é como uma poupança hormonal. Músculo não é vaidade: é longevidade, metabolismo ativo e independência.",
          "Sabe aquela mulher de 60 que sobe escada com disposição? A diferença pode estar na massa muscular, e não na idade.",
          "Você sabia que depois dos 30 anos podemos perder até 8% de músculo por década?",
          "Músculo é um tecido ativo: aumenta o gasto calórico, melhora a sensibilidade à insulina, sustenta os ossos e regula seus hormônios.",
          "E não, ter mais músculo não te deixa “maior”.",
          "Não adianta treinar sem ajustar os hormônios. Resultados reais vêm da sinergia entre estratégia hormonal e treino certo.",
          "Pronta para ser sua versão mais forte e saudável? Seu corpo forte é sua liberdade."
        ],
        "cap": "Você está investindo nos seus músculos?"
      },
      {
        "type": "deck",
        "ratio": "4/5",
        "multi": true,
        "dir": "img/maysa-penteado/",
        "files": [
          "verao-1",
          "verao-2",
          "verao-3",
          "verao-4"
        ],
        "label": "Carrossel Ainda dá tempo",
        "titles": [
          "Não é sobre o biquíni. É sobre se sentir bem sem precisar pensar nele.",
          "Todo ano, o mesmo ciclo. E se você já passou por isso, você não está sozinha.",
          "Três pilares para transformar seu corpo com saúde e ciência: avaliação completa, nutrição desinflamatória e tratamento individualizado.",
          "Ainda dá tempo de chegar ao verão mais leve, com energia e autoestima. Vamos juntas?"
        ],
        "cap": "Ainda dá tempo · Verão."
      }
    ]
  },
  {
    "slug": "alexandra-carrosseis",
    "type": "grafico",
    "discipline": "Social media",
    "title": "Dra. Alexandra Galhardo: carrosséis",
    "year": "2025–26",
    "brio": true,
    "summary": "Carrosséis em tons quentes e serifa editorial que falam de emagrecimento, pele e datas do calendário com a voz da própria médica.",
    "cover": {
      "src": "img/covers/alexandra-carrosseis.jpg",
      "alt": "Três capas de carrossel da Dra. Alexandra Galhardo em grade sobre fundo neutro"
    },
    "hero": {
      "src": "img/heroes/alexandra-carrosseis.jpg",
      "ratio": "2000/860",
      "alt": "Quatro cards lado a lado: Não seria viver de salada, café e culpa; A verdadeira beleza é biológica; Começar agora significa; e Rotina anti-inflamatória não é shot milagroso"
    },
    "lede": "O mesmo tom calmo e editorial da landing page, levado para o Instagram.",
    "intro": [
      "Além da landing page, o trabalho com a Dra. Alexandra Galhardo no Grupo Brio incluiu os carrosséis do Instagram. Ela atende um público majoritariamente feminino, com foco em emagrecimento, saúde hormonal e longevidade. Os carrosséis aproveitam momentos do ano, como as viagens de janeiro e o Carnaval, para falar de tratamento sem promessas de atalho."
    ],
    "details": [
      [
        "Período",
        "2025 — 2026"
      ],
      [
        "Cliente",
        "Dra. Alexandra Galhardo"
      ],
      [
        "Feito no",
        "Grupo Brio"
      ],
      [
        "Área",
        "Emagrecimento e longevidade"
      ],
      [
        "Entregas",
        "Carrosséis para Instagram"
      ]
    ],
    "blocks": [
      {
        "type": "text",
        "h": "Direção visual",
        "p": [
          "As fotos seguem uma paleta de bege, areia e marrom, com luz suave e cenas de pilates, comida e praia. Os títulos usam uma serifa editorial com palavras em itálico negrito, e o texto de apoio fica em uma sans simples. O cabeçalho com nome e registro da médica, as linhas finas e a seta no rodapé se repetem em todos os cards e funcionam como moldura da marca.",
          "Alguns carrosséis são escritos em primeira pessoa, como se a médica respondesse a uma paciente. Quando o conteúdo tem etapas ou pilares, ele vira diagrama sobre a foto: um triângulo para os três pilares do Glow Up, um círculo de frases e um ciclo em setas para o que muda ao começar o tratamento."
        ]
      },
      {
        "type": "deck",
        "ratio": "4/5",
        "multi": true,
        "dir": "img/alexandra-carrosseis/",
        "files": [
          "emagrecer-1",
          "emagrecer-2",
          "emagrecer-3",
          "emagrecer-4",
          "emagrecer-5",
          "emagrecer-6"
        ],
        "label": "Carrossel Se eu quisesse emagrecer hoje",
        "titles": [
          "Se eu quisesse emagrecer hoje, como médica, o que eu faria de verdade?",
          "Não seria viver de salada, café e culpa. Seria começar ajustando o corpo, não punindo ele.",
          "Primeiro passo: organizar carboidratos. Menos ultraprocessados, mais comida de verdade.",
          "Segundo passo: água ao longo do dia + movimento diário. Corpo não foi feito para ficar parado.",
          "Sono entra como tratamento. Dormir cedo organiza hormônios que regulam fome, peso e energia.",
          "Rotina anti-inflamatória não é shot milagroso. Talvez o problema não seja falta de esforço. Talvez falte estratégia médica."
        ],
        "cap": "Se eu quisesse emagrecer hoje."
      },
      {
        "type": "deck",
        "ratio": "4/5",
        "multi": true,
        "dir": "img/alexandra-carrosseis/",
        "files": [
          "glow-1",
          "glow-2",
          "glow-3",
          "glow-4",
          "glow-5",
          "glow-6",
          "glow-7"
        ],
        "label": "Carrossel Glow Up de Carnaval",
        "titles": [
          "O seu “Glow Up” de Carnaval começa por dentro.",
          "A verdadeira beleza é biológica, não cosmética. Três pilares: qualidade de pele, desinflamação sistêmica e vigor metabólico.",
          "Pele de “Seda” (PDRN + Exossomos).",
          "Corpo Firme (Tônus e Contorno).",
          "Semblante Descansado (Gestão de Stress).",
          "A Cereja do Bolo: com a pele regenerada e o metabolismo ativo, a produção muda.",
          "Ainda há tempo para iniciar o nosso Protocolo de Preparação Intensiva (Derme + Energia)."
        ],
        "cap": "Glow Up de Carnaval."
      },
      {
        "type": "deck",
        "ratio": "4/5",
        "multi": true,
        "dir": "img/alexandra-carrosseis/",
        "files": [
          "tempo-1",
          "tempo-2",
          "tempo-3",
          "tempo-4",
          "tempo-5",
          "tempo-6"
        ],
        "label": "Carrossel Ainda dá tempo",
        "titles": [
          "“Dra, eu tenho viagem marcada pra janeiro… ainda dá tempo de emagrecer até lá?”",
          "Sim, ainda dá. Dezembro não precisa ser o mês do “depois eu vejo”.",
          "Eu acompanho mulheres com tratamento personalizado, baseado em como o corpo delas realmente funciona.",
          "Não é só sobre dieta e treino. É sobre regular fome, saciedade, energia e equilíbrio hormonal.",
          "Começar agora significa: viajar com mais leveza, ter energia, retomar a autoestima e entrar em janeiro se sentindo bem.",
          "Se você quer chegar em janeiro no seu melhor, ainda dá tempo."
        ],
        "cap": "Ainda dá tempo · Viagens de janeiro."
      }
    ]
  },
  {
    "slug": "rosa-casamento",
    "type": "grafico",
    "discipline": "Design editorial",
    "title": "Fazenda do Rosa: proposta de casamento",
    "year": "2025–26",
    "brio": true,
    "summary": "Apresentação comercial de 30 páginas para vender casamentos à beira-mar na Praia do Rosa, SC.",
    "cover": {
      "src": "img/covers/rosa-casamento.jpg",
      "alt": "Páginas da proposta de casamento da Fazenda do Rosa dispostas sobre fundo neutro"
    },
    "hero": {
      "src": "img/rosa-casamento/05.jpg",
      "ratio": "16/9",
      "alt": "Página da proposta com foto de uma cerimônia ao ar livre, com convidados e vista para o mar"
    },
    "lede": "Uma apresentação que faz o casal imaginar o próprio casamento à beira-mar antes mesmo da primeira visita.",
    "intro": [
      "Proposta comercial de casamento da Fazenda do Rosa, pousada à beira-mar na Praia do Rosa, em Imbituba, SC. A apresentação reúne espaços, gastronomia, experiências, formatos de hospedagem, serviços e depoimentos de clientes.",
      "A diagramação é editorial: fotografias em página inteira, títulos em caligrafia e um verde-oliva que conversa com a paisagem da pousada."
    ],
    "details": [
      [
        "Período",
        "2025 — 2026"
      ],
      [
        "Cliente",
        "Fazenda do Rosa"
      ],
      [
        "Feito no",
        "Grupo Brio"
      ],
      [
        "Entrega",
        "Apresentação comercial, 30 páginas"
      ],
      [
        "Local",
        "Praia do Rosa, SC"
      ]
    ],
    "blocks": [
      {
        "type": "deck",
        "dir": "img/rosa-casamento/",
        "label": "Proposta de casamento",
        "cap": "A apresentação completa. Use as setas ou deslize para passar as páginas.",
        "titles": [
          "Capa",
          "Apresentação da proposta",
          "Casal na cerimônia",
          "Formatos de casamento",
          "Cerimônia ao ar livre",
          "Detalhes do Casamento Maram",
          "Salão decorado",
          "Gastronomia Maram",
          "Experiências com exclusividade",
          "Experiências com pacotes adicionais",
          "Dia do noivo",
          "Brunch da noiva",
          "Luau à beira-mar",
          "Luau à noite",
          "Formatos de hospedagem",
          "Formato com exclusividade",
          "Restaurante",
          "Formato sem exclusividade",
          "Hidromassagem com vista para o mar",
          "Outras acomodações",
          "Suíte decorada",
          "Cabanas Praia e Mar",
          "Cabanas Bem-Estar",
          "Cabanas Jardim",
          "Eco Suítes",
          "Serviços inclusos",
          "Noiva e convidada",
          "Sugestões",
          "Festa",
          "Depoimentos de clientes"
        ]
      }
    ]
  },
  {
    "slug": "riki-imunizadora",
    "type": "grafico",
    "discipline": "Social media",
    "title": "Riki Imunizadora",
    "year": "2024–26",
    "brio": false,
    "summary": "Posts educativos e sazonais para uma empresa de controle de pragas, com uma moldura de marca que se repete em cada peça.",
    "cover": {
      "src": "img/covers/riki.jpg",
      "alt": "Três posts da Riki Imunizadora sobre fundo neutro, com destaque para o rato segurando um palito"
    },
    "hero": {
      "src": "img/heroes/riki.jpg",
      "ratio": "2000/860",
      "alt": "Posts sobre pombos, formigas, ratos e pragas no calor, lado a lado"
    },
    "lede": "Informação útil sobre pragas, em linguagem direta e com a marca sempre à vista.",
    "intro": [
      "A Riki Imunizadora é uma empresa de controle de pragas de Teutônia, RS. É um serviço que as pessoas costumam lembrar só na hora do problema, e o Instagram precisava manter a marca presente o ano todo, com conteúdos educativos sobre cupins, formigas, ratos, pombos e pulgas, além de datas da área."
    ],
    "details": [
      [
        "Período",
        "2024 — 2026"
      ],
      [
        "Cliente",
        "Riki Imunizadora"
      ],
      [
        "Formato",
        "Freelance"
      ],
      [
        "Local",
        "Teutônia, RS"
      ],
      [
        "Entregas",
        "Posts e stories para Instagram"
      ]
    ],
    "blocks": [
      {
        "type": "text",
        "h": "Direção visual",
        "p": [
          "Todas as peças compartilham a mesma moldura: uma onda vinho no topo com o logotipo e um rodapé que divide o fundo creme dos contatos e o bloco vermelho do endereço. Com essa estrutura fixa, o feed fica reconhecível de longe e cada post funciona também como anúncio, com telefone e endereço sempre à vista.",
          "No centro, a fotografia recebe um véu avermelhado que unifica imagens de origens muito diferentes. Os títulos alternam uma condensada em caixa alta e uma grotesca de contraste forte, e o texto de apoio usa pesos diferentes para destacar as palavras-chave."
        ]
      },
      {
        "type": "deck",
        "ratio": "1/1",
        "multi": true,
        "dir": "img/riki/",
        "files": [
          "revoada",
          "pombos",
          "controlador",
          "calor",
          "ratos",
          "pulgas"
        ],
        "label": "Posts para o feed",
        "titles": [
          "A revoada acontece em dias quentes e úmidos, típicos de setembro. Post sobre a revoada dos cupins.",
          "Pombos: parecem inofensivos, mas são pragas urbanas.",
          "Feliz Dia do Controlador de Pragas, 26 de setembro.",
          "O calor chegou… e as pragas também! Desinsetização preventiva é o melhor caminho.",
          "Ratos podem subir paredes? A resposta é: sim!",
          "Se livrar das pulgas não é imediato."
        ],
        "cap": "Posts para o feed · 2024 — 2026."
      },
      {
        "type": "image",
        "src": "img/riki/story-vitrine.jpg",
        "ratio": "2000/1200",
        "alt": "Dois stories lado a lado: Formigas na cozinha? Um sinal de alerta, e Uma fresta já basta para eles!, sobre ratos",
        "cap": "Stories com a mesma moldura, adaptada ao formato vertical."
      }
    ]
  },
  {
    "slug": "sunset-verano",
    "type": "grafico",
    "discipline": "Identidade visual",
    "title": "Verano Sunset 23: Abertura do Verão",
    "year": "2023",
    "brio": false,
    "summary": "Identidade visual para a festa de abertura do verão em Estrela, RS, aplicada do Instagram ao letreiro que o público assinou.",
    "cover": {
      "src": "img/covers/verano.jpg",
      "alt": "Painel de lambes coloridos do Verano Sunset montado ao ar livre, entre árvores"
    },
    "hero": {
      "src": "img/verano-abertura.jpg",
      "ratio": "1370/771",
      "alt": "Área externa do evento ao entardecer, com o letreiro em forma de V e o logotipo Verano Sunset"
    },
    "lede": "Um universo de cores quentes, sóis em explosão e tipografia de impacto para fazer de uma festa de verão uma experiência com cara própria.",
    "intro": [
      "O Verano Sunset 23 marcou a abertura do verão em Estrela, RS, com música ao vivo em um sítio ao ar livre, do fim da tarde até a noite. A festa precisava de uma identidade que a separasse dos outros eventos da temporada e que acompanhasse o público do primeiro post no Instagram até a última música.",
      "Desenvolvi o projeto em parceria com a designer Vitória Simon. Juntos, criamos a marca e todas as peças que levaram essa marca para o espaço físico."
    ],
    "details": [
      [
        "Ano",
        "2023"
      ],
      [
        "Local",
        "Estrela, RS"
      ],
      [
        "Parceria",
        "Vitória Simon"
      ],
      [
        "Projeto",
        "Identidade visual"
      ],
      [
        "Entregas",
        "Lambes, letreiro, pulseiras, cardápio, redes sociais"
      ]
    ],
    "link": {
      "href": "https://www.behance.net/gallery/187626997/Verano-Sunset-23-Abertura-do-Verao-Identidade-Visual",
      "label": "Ver projeto no Behance"
    },
    "blocks": [
      {
        "type": "list",
        "h": "O que a identidade precisava provocar",
        "items": [
          [
            "Pertencimento",
            "Fazer o público querer fazer parte daquela experiência."
          ],
          [
            "Exclusividade",
            "Mostrar que não se tratava de apenas mais um evento na agenda."
          ],
          [
            "Impacto visual",
            "Ser reconhecida de longe e despertar curiosidade logo no primeiro contato."
          ],
          [
            "Personalidade",
            "Construir um universo visual próprio e fácil de lembrar."
          ],
          [
            "Energia e movimento",
            "Traduzir a intensidade da música e da experiência ao vivo."
          ],
          [
            "Fuga da rotina",
            "Sugerir uma realidade paralela, livre e fora do comum."
          ],
          [
            "Consistência",
            "Ligar toda a comunicação, dos materiais digitais à experiência presencial."
          ]
        ]
      },
      {
        "type": "text",
        "h": "Linguagem visual",
        "p": [
          "A resposta veio em cores quentes e saturadas, com rosa, laranja, amarelo e um lilás pontual que remetem ao pôr do sol. Os títulos usam uma tipografia pesada, de inspiração retrô, com sombra deslocada, e dividem espaço com sóis em explosão, estrelas, raios, coqueiros e ondas que atravessam as composições.",
          "Frases curtas e brincalhonas, como \"Vem pra Verano\" e \"Azar é verano\", dão voz à marca."
        ]
      },
      {
        "type": "pair",
        "items": [
          {
            "src": "img/verano-lambes.jpg",
            "ratio": "1211/771",
            "alt": "Cinco lambes da identidade Verano Sunset em rosa, laranja, amarelo e lilás"
          },
          {
            "src": "img/verano-painel.jpg",
            "ratio": "1211/771",
            "alt": "Painel formado pelos lambes, decorado com folhagens, montado no evento"
          }
        ],
        "cap": "Os lambes funcionam como módulos e, lado a lado, formam o painel do evento."
      },
      {
        "type": "text",
        "h": "Do papel para o espaço",
        "p": [
          "Os lambes foram pensados como peças modulares. Combinados, formam um grande painel que virou cenário de fotos e pano de fundo do palco. Espalhados por pilares e paredes, eles marcam o caminho do público pelo sítio e mantêm a identidade sempre à vista."
        ]
      },
      {
        "type": "image",
        "src": "img/verano-lambes-uso.jpg",
        "ratio": "1211/771",
        "alt": "Lambes colados em um pilar e público posando em frente ao painel",
        "cap": "O painel de lambes como cenário de fotos."
      },
      {
        "type": "text",
        "h": "Um letreiro para assinar",
        "p": [
          "A peça mais marcante do espaço foi uma grande letra V, projetada em 3D com 1,6 metro de altura antes de ser produzida em marcenaria. Ilustrada com coqueiros, flamingos e abacaxis, ela deixava espaço em branco de propósito.",
          "Ao longo da noite, o público escreveu seus nomes no letreiro e o transformou em um registro coletivo da festa. A peça deixou de ser só decoração e virou parte da experiência, o que respondia diretamente ao desejo de pertencimento."
        ]
      },
      {
        "type": "pair",
        "items": [
          {
            "src": "img/verano-estrutura.jpg",
            "ratio": "1211/771",
            "alt": "Projeto 3D do letreiro em V com medidas e a peça em produção na marcenaria"
          },
          {
            "src": "img/verano-letreiro.jpg",
            "ratio": "1211/771",
            "alt": "Letreiro em V assinado pelo público à noite e uma convidada escrevendo nele"
          }
        ],
        "cap": "Do projeto 3D ao letreiro assinado pelo público."
      },
      {
        "type": "text",
        "h": "Os detalhes também comunicam",
        "p": [
          "As pulseiras diferenciam o público maior e menor de idade sem perder o visual da festa. Já o cardápio aplica a marca sobre uma fotografia em tons dourados, com títulos manuscritos que dão ao bar um ar mais sofisticado."
        ]
      },
      {
        "type": "pair",
        "items": [
          {
            "src": "img/verano-pulseiras.jpg",
            "ratio": "1211/771",
            "alt": "Arte das pulseiras de identificação para menores e maiores de 18 anos"
          },
          {
            "src": "img/verano-pulseiras-uso.jpg",
            "ratio": "1211/771",
            "alt": "Pulseiras do Verano Sunset nos pulsos de convidados"
          }
        ],
        "cap": "Pulseiras de identificação."
      },
      {
        "type": "pair",
        "items": [
          {
            "src": "img/verano-cardapio.jpg",
            "ratio": "1211/771",
            "alt": "Arte do cardápio do bar com o logotipo Verano Sunset"
          },
          {
            "src": "img/verano-cardapio-mockup.jpg",
            "ratio": "925/771",
            "alt": "Cardápios impressos fixados em uma parede"
          }
        ],
        "cap": "Cardápio do bar."
      },
      {
        "type": "text",
        "h": "No digital",
        "p": [
          "No Instagram, a identidade conduziu toda a comunicação, do save the date ao anúncio das atrações e à página de venda de ingressos. Os posts usam a mesma paleta e a mesma tipografia das peças físicas. Assim, quem chegava ao evento reconhecia na hora o universo que já tinha visto no celular."
        ]
      },
      {
        "type": "image",
        "src": "img/verano-instagram.jpg",
        "ratio": "1211/771",
        "alt": "Três telas do Instagram do evento: save the date, anúncio das atrações e perfil",
        "cap": "Save the date, anúncio das atrações e perfil do evento."
      },
      {
        "type": "pair",
        "items": [
          {
            "src": "img/verano-celulares.jpg",
            "ratio": "1158/771",
            "alt": "Vários celulares exibindo os posts do evento sobre fundo laranja"
          },
          {
            "src": "img/verano-ingressos.jpg",
            "ratio": "1027/771",
            "alt": "Notebook exibindo a página de venda de ingressos do evento"
          }
        ],
        "cap": "Posts e página de ingressos com a mesma linguagem."
      }
    ]
  },
  {
    "slug": "psel-code",
    "type": "grafico",
    "discipline": "Campanha · Direção de arte",
    "title": "Co.De",
    "year": "2021",
    "brio": false,
    "summary": "Campanha em colagem digital para o processo seletivo da agência de Comunicação e Design da ESPM.",
    "cover": {
      "src": "img/covers/psel.jpg",
      "alt": "Recorte da colagem principal da campanha, com o logotipo Co.De em letras recortadas sobre fundo azul"
    },
    "hero": {
      "src": "img/psel-key-visual.jpg",
      "ratio": "1288/725",
      "alt": "Peça principal da campanha: colagem com o logotipo Co.De, a frase Alcançando o impossível e figuras retrô sobre uma cidade de letreiros"
    },
    "lede": "Fotos antigas, papel rasgado e letras recortadas para convidar estudantes a alcançar o impossível em equipe.",
    "intro": [
      "A Co.De é a agência de Comunicação e Design da ESPM, formada por estudantes. A cada semestre, ela abre um processo seletivo para receber novos membros, e a campanha de divulgação precisa chamar a atenção de colegas de cursos diferentes ao mesmo tempo.",
      "No segundo semestre de 2021, a campanha reuniu peças gráficas e digitais, um site de inscrições e as redes sociais da agência. Atuei na direção de arte com Lauren Pacheco e João Vitor Paiva, dentro de uma equipe que também envolvia planejamento, atendimento, redação e produção audiovisual."
    ],
    "details": [
      [
        "Período",
        "2º semestre de 2021"
      ],
      [
        "Cliente",
        "Co.De · ESPM"
      ],
      [
        "Papel",
        "Direção de arte"
      ],
      [
        "Entregas",
        "Key visual, colagens, site, redes sociais"
      ]
    ],
    "link": {
      "href": "https://www.behance.net/gallery/132750667/PSEL-20212",
      "label": "Ver projeto no Behance"
    },
    "blocks": [
      {
        "type": "text",
        "h": "O conceito",
        "p": [
          "A ideia central partia do trabalho em equipe: pessoas com talentos diferentes somando forças para chegar a resultados que nenhuma alcançaria sozinha. Daí veio a assinatura da campanha, Alcançando o impossível, e o convite para que o estudante se tornasse um coder."
        ]
      },
      {
        "type": "text",
        "h": "Colagem como linguagem",
        "p": [
          "Para traduzir o conceito, escolhemos a colagem digital. Fotografias antigas em preto e branco, letreiros de grandes cidades, papéis rasgados em camadas de azul, rosa e coral e letras recortadas no estilo de bilhete anônimo criam uma estética retrô e bem-humorada.",
          "A técnica também conversa com a própria mensagem da campanha. Assim como a equipe da agência, a colagem junta elementos de origens diferentes para formar uma imagem única."
        ]
      },
      {
        "type": "text",
        "h": "Uma colagem para cada área",
        "p": [
          "Cada área da agência ganhou uma composição construída em torno do objeto que define o dia a dia de quem trabalha nela. No digital, a caneta da mesa digitalizadora. Na agência, o computador onde chegam os briefings e nascem as artes. No audiovisual, uma claquete e um rádio que dançam juntos. Na moda, Coco Chanel caminhando por Paris. Na fotografia, a câmera."
        ]
      },
      {
        "type": "pair",
        "items": [
          {
            "src": "img/psel-digital.jpg",
            "ratio": "1288/725",
            "alt": "Colagem da área digital: figura de fraque com um monitor no lugar da cabeça entre prédios de empresas de tecnologia"
          },
          {
            "src": "img/psel-agencia.jpg",
            "ratio": "1288/725",
            "alt": "Colagem da área de agência: mulher com um notebook no lugar da cabeça, sentada sobre prédios, segurando um caderno de briefing"
          }
        ],
        "cap": "Digital e Agência."
      },
      {
        "type": "pair",
        "items": [
          {
            "src": "img/psel-audiovisual.jpg",
            "ratio": "1288/725",
            "alt": "Colagem da área de áudio e vídeo: figura feminina com coroa entre microfone, refletor, disco e caixa de som"
          },
          {
            "src": "img/psel-moda.jpg",
            "ratio": "1288/725",
            "alt": "Colagem da área de moda: Coco Chanel com bolsa ao lado da Torre Eiffel e manequins de costura"
          }
        ],
        "cap": "Áudio e vídeo, e Moda."
      },
      {
        "type": "image",
        "src": "img/psel-foto.jpg",
        "ratio": "1288/725",
        "alt": "Colagem da área de fotografia: fotógrafa sentada sobre um prédio com câmeras e celulares voando com asas",
        "cap": "Fotografia."
      },
      {
        "type": "text",
        "h": "Site e redes",
        "p": [
          "A mesma linguagem chegou a um site com todas as informações sobre vagas e cargos, onde os estudantes faziam a inscrição. No Instagram da agência, a sequência de posts transformou o feed em um grande mural de colagens."
        ]
      },
      {
        "type": "pair",
        "items": [
          {
            "src": "img/psel-site.jpg",
            "ratio": "1288/725",
            "alt": "Notebook exibindo o site de inscrições do processo seletivo"
          },
          {
            "src": "img/psel-instagram.jpg",
            "ratio": "1288/725",
            "alt": "Dois celulares exibindo o feed e um post da campanha no Instagram da Co.De"
          }
        ],
        "cap": "Site de inscrições e Instagram da agência."
      },
      {
        "type": "list",
        "h": "Ficha técnica",
        "items": [
          [
            "Gestão de projeto",
            "Marina Gadea"
          ],
          [
            "Atendimento",
            "Amanda Chagas"
          ],
          [
            "Planejamento",
            "Alice Groh e Laura Fernandes"
          ],
          [
            "Produção audiovisual",
            "Bernardo Appel, Pedro Macedo, Pedro Yamamoto, Savini Reichelt, Carolina Campagna, Pâmela Giotti e Gabriel Vargas"
          ],
          [
            "Direção de arte",
            "Lauren Pacheco, Caio Carneiro (Caio Dreyer) e João Vitor Paiva"
          ],
          [
            "Direção de arte web",
            "Pedro Lima"
          ],
          [
            "Redação",
            "Leticia Forigo"
          ]
        ]
      }
    ]
  },
  {
    "slug": "du99",
    "type": "grafico",
    "discipline": "Campanha · Direção de arte",
    "title": "DU99",
    "year": "2021",
    "brio": false,
    "summary": "Campanha ilustrada e coleção de produtos para uma entidade que leva arquitetura solidária a quem não tem acesso a ela.",
    "cover": {
      "src": "img/covers/du99.jpg",
      "alt": "Ilustração geométrica da campanha: crianças brincando com pipa e bola em frente a uma casa verde, com sol laranja e árvores rosa"
    },
    "hero": {
      "src": "img/du99/ilustracao.jpg",
      "ratio": "1528/1080",
      "alt": "Ilustração principal da campanha: crianças, pipa, horta e a sede da associação em formas geométricas e cores vivas"
    },
    "lede": "Formas simples e cores vivas para contar que reformar um espaço também é reconstruir o mundo de quem vive nele.",
    "intro": [
      "A DU99 é uma entidade de impacto social criada em Porto Alegre pela arquiteta Aline Fuhrmeister. Ela parte de um dado: só 1% da população tem acesso a um projeto de arquitetura. Para levar arquitetura aos outros 99%, a DU99 organiza mutirões solidários que reformam gratuitamente espaços de instituições e comunidades.",
      "No primeiro semestre de 2021, a DU99 foi cliente da Co.De, a agência de Comunicação e Design da ESPM, formada por estudantes. O projeto reuniu uma campanha para as redes sociais e uma coleção de produtos com a marca, e atuei na direção de arte das duas frentes."
    ],
    "details": [
      [
        "Período",
        "1º semestre de 2021"
      ],
      [
        "Cliente",
        "DU99"
      ],
      [
        "Agência",
        "Co.De · ESPM"
      ],
      [
        "Papel",
        "Direção de arte"
      ],
      [
        "Entregas",
        "Ilustração, padronagem, posts, coleção de produtos"
      ]
    ],
    "blocks": [
      {
        "type": "text",
        "h": "O conceito",
        "p": [
          "A campanha partiu da ideia de que a arquitetura solidária não se limita a reformas. Cada mutirão desconstrói e reconstrói também quem participa dele, em um processo de colaboração que soma à vida de toda a comunidade.",
          "Daí vieram a assinatura Reconstruindo o mundo e a hashtag #weDu, que brinca com o nome da DU99 e com o verbo fazer em inglês."
        ]
      },
      {
        "type": "text",
        "h": "A primeira ação",
        "p": [
          "A campanha divulgou o primeiro mutirão de 2021, na Associação Madre Teresa de Jesus, a Casinha, que atende crianças no Morro Santana, em Porto Alegre. O objetivo era reformar a sede para receber melhor as crianças e os voluntários."
        ]
      },
      {
        "type": "text",
        "h": "Uma ilustração feita de peças",
        "p": [
          "A ilustração principal mostra a Casinha cercada de crianças, pipa, horta e montanhas, tudo construído com formas geométricas simples, como peças de montar. A paleta mistura o laranja do sol, os verdes da casa e da horta e tons de rosa e azul.",
          "Cada elemento virou um ícone próprio, e os ícones se combinaram em uma padronagem que aparece nas aplicações."
        ]
      },
      {
        "type": "pair",
        "items": [
          {
            "src": "img/du99/detalhes.jpg",
            "ratio": "16/9",
            "alt": "Cinco ícones da campanha: o sol da DU99, a Casinha, a pipa, uma criança e a horta"
          },
          {
            "src": "img/du99/padrao.jpg",
            "ratio": "16/9",
            "alt": "Padronagem colorida formada pela repetição dos ícones da campanha"
          }
        ],
        "cap": "Os elementos da ilustração e a padronagem criada com eles."
      },
      {
        "type": "text",
        "h": "Nas redes",
        "p": [
          "Para o Instagram, a campanha previa três posts: um carrossel apresentando a Casinha e o mutirão, um post conceitual com a assinatura We DU e um vídeo para motivar doações e voluntários."
        ]
      },
      {
        "type": "image",
        "src": "img/du99/post-1.jpg",
        "ratio": "1920/482",
        "alt": "Carrossel em formato panorâmico: a fachada da Casinha, textos sobre a associação e a marca DU99 com a assinatura Reconstruindo o mundo",
        "cap": "Carrossel de apresentação da Casinha e do mutirão."
      },
      {
        "type": "pair",
        "items": [
          {
            "src": "img/du99/post-2.jpg",
            "ratio": "1/1",
            "alt": "Post conceitual com as letras WE DU em blocos amarelos, uma árvore rosa e a frase Reconstruindo o mundo"
          },
          {
            "src": "img/du99/post-2-instagram.jpg",
            "ratio": "580/780",
            "alt": "O post conceitual aplicado em um celular, no feed do Instagram da DU99"
          }
        ],
        "cap": "Post conceitual com a assinatura We DU e sua aplicação no feed."
      },
      {
        "type": "text",
        "h": "Aplicações",
        "p": [
          "A ilustração e a padronagem chegaram a caderno, botton, bandeira, pôster e quadro, peças que ajudam a levar a campanha para fora das telas."
        ]
      },
      {
        "type": "pair",
        "items": [
          {
            "src": "img/du99/caderno.jpg",
            "ratio": "16/9",
            "alt": "Caderno com capa na padronagem colorida da campanha"
          },
          {
            "src": "img/du99/botton.jpg",
            "ratio": "16/9",
            "alt": "Botton com a ilustração da campanha"
          }
        ],
        "cap": "Caderno e botton."
      },
      {
        "type": "pair",
        "items": [
          {
            "src": "img/du99/bandeira.jpg",
            "ratio": "16/9",
            "alt": "Bandeira com a assinatura We DU tremulando em um mastro"
          },
          {
            "src": "img/du99/poster.jpg",
            "ratio": "16/9",
            "alt": "Pôster com a ilustração e a marca DU99 apoiado na parede"
          }
        ],
        "cap": "Bandeira e pôster."
      },
      {
        "type": "text",
        "h": "Coleção Pocket DU99",
        "p": [
          "Junto com a campanha, o projeto propôs uma coleção pocket de produtos para a DU99, pensada a partir de três palavras: personalizável, utilitário e modular. As peças usam o amarelo e o cinza da marca e padronagens geométricas que lembram tijolos e telhados.",
          "A coleção reúne camisetão e moletom com manga raglan, avental modular, cinto utilitário, colete com bolsos variados e bucket hat dupla-face, além de caderno e copos."
        ]
      },
      {
        "type": "pair",
        "items": [
          {
            "src": "img/du99/camisetao.jpg",
            "ratio": "16/9",
            "alt": "Camisetões cinza com mangas raglan na padronagem amarela, frente e costas"
          },
          {
            "src": "img/du99/moletom.jpg",
            "ratio": "16/9",
            "alt": "Moletons cinza com mangas raglan na padronagem amarela, frente e costas"
          }
        ],
        "cap": "Camisetão e moletom com manga raglan."
      },
      {
        "type": "pair",
        "items": [
          {
            "src": "img/du99/avental.jpg",
            "ratio": "16/9",
            "alt": "Três versões do avental modular em amarelo e cinza"
          },
          {
            "src": "img/du99/colete.jpg",
            "ratio": "16/9",
            "alt": "Colete cinza e amarelo com bolsos variados, frente e costas"
          }
        ],
        "cap": "Avental modular e colete com bolsos."
      },
      {
        "type": "pair",
        "items": [
          {
            "src": "img/du99/cinto.jpg",
            "ratio": "16/9",
            "alt": "Cinto utilitário com bolso amarelo e a marca DU99"
          },
          {
            "src": "img/du99/bucket-hat.jpg",
            "ratio": "16/9",
            "alt": "Dois bucket hats dupla-face com padronagens amarelas e cinza"
          }
        ],
        "cap": "Cinto utilitário e bucket hat dupla-face."
      },
      {
        "type": "image",
        "src": "img/du99/padroes-moda.jpg",
        "ratio": "16/9",
        "alt": "Quatro padronagens geométricas em amarelo e cinza usadas na coleção",
        "cap": "Padronagens da coleção."
      },
      {
        "type": "pair",
        "items": [
          {
            "src": "img/du99/caderno-moda.jpg",
            "ratio": "16/9",
            "alt": "Caderno cinza com padronagem geométrica e elástico amarelo"
          },
          {
            "src": "img/du99/copos.jpg",
            "ratio": "16/9",
            "alt": "Dois copos com tampa e canudo amarelos na padronagem da coleção"
          }
        ],
        "cap": "Caderno e copos da coleção."
      }
    ]
  },
  {
    "slug": "holanda",
    "type": "grafico",
    "discipline": "Campanha · Embalagem · Direção de arte",
    "title": "Holanda (Kibon México)",
    "year": "2021",
    "brio": false,
    "summary": "Projeto internacional para a marca de sorvetes da Kibon no México: novos sabores, embalagens e campanha de lançamento.",
    "cover": {
      "src": "img/covers/holanda.jpg",
      "alt": "Dois potes do sorvete Match!, de manga com pimenta, com adesivos ilustrados de uma manga e uma pimenta sobre fundo amarelo"
    },
    "hero": {
      "src": "img/holanda/abertura.jpg",
      "ratio": "1400/780",
      "alt": "Logotipo da Holanda em um círculo vermelho cercado de casquinhas e bolas de sorvete sobre fundo amarelo"
    },
    "lede": "Estudar a cultura mexicana para criar, do zero, um novo sabor de sorvete e a campanha que apresenta esse sabor ao público.",
    "intro": [
      "A Holanda é a marca de sorvetes da Kibon no México. Em 2021, o Projeto Internacional proposto pela Co.De, agência de Comunicação e Design da ESPM Porto Alegre, e pela Agência Origem, da ESPM Rio, fechou uma parceria com a marca. Os estudantes pesquisaram a cultura, os hábitos e o consumo dos mexicanos para propor novos sabores e uma campanha de lançamento.",
      "Dois grupos participaram, cada um com a sua proposta. Fiz parte da direção de arte do grupo Match!, que propôs uma parceria entre a Holanda e o Tinder."
    ],
    "details": [
      [
        "Ano",
        "2021"
      ],
      [
        "Cliente",
        "Holanda · Kibon México"
      ],
      [
        "Agências",
        "Co.De (ESPM Porto Alegre) e Agência Origem (ESPM Rio)"
      ],
      [
        "Papel",
        "Direção de arte, grupo Match!"
      ],
      [
        "Entregas",
        "Sabor, embalagem, filme de lançamento"
      ]
    ],
    "blocks": [
      {
        "type": "image",
        "src": "img/holanda/projeto-briefing-grupo-1.jpg",
        "ratio": "1400/2043",
        "alt": "Apresentação do projeto: o contexto do Projeto Internacional, o briefing da Holanda e o conceito do grupo Lucha Libre",
        "cap": "O projeto, o briefing e o conceito do grupo Lucha Libre."
      },
      {
        "type": "video",
        "src": "img/holanda/filme-lucha-libre.mp4",
        "poster": "img/holanda/filme-lucha-libre-poster.jpg",
        "ratio": "16/9",
        "cap": "Filme do grupo Lucha Libre."
      },
      {
        "type": "image",
        "src": "img/holanda/grupo-1-embalagens-grupo-2.jpg",
        "ratio": "1400/2467",
        "alt": "Potes da edição limitada do grupo Lucha Libre, com máscaras de luta livre, e o conceito do grupo Match!",
        "cap": "Embalagens do grupo Lucha Libre e o conceito do grupo Match!."
      },
      {
        "type": "video",
        "src": "img/holanda/filme-match.mp4",
        "poster": "img/holanda/filme-match-poster.jpg",
        "ratio": "636/360",
        "cap": "Filme do grupo Match!, do qual participei."
      },
      {
        "type": "image",
        "src": "img/holanda/grupo-2-embalagens.jpg",
        "ratio": "1400/1330",
        "alt": "Potes do sorvete Match! de manga com pimenta, com adesivos ilustrados de uma pimenta e uma manga",
        "cap": "Embalagem do sabor manga com pimenta, do grupo Match!."
      },
      {
        "type": "list",
        "h": "Ficha técnica · Grupo Match!",
        "items": [
          [
            "Gestão de projeto",
            "Jean Borges"
          ],
          [
            "Direção de arte",
            "Isabella Bottega, Jean Borges, Pedro Peixoto, Pedro Lima, Caio Dreyer, Vitória Simon e João Vitor"
          ],
          [
            "Redação",
            "Vanessa"
          ],
          [
            "Produção audiovisual",
            "Pedro Macedo"
          ],
          [
            "Planejamento",
            "Alice Groh"
          ]
        ]
      },
      {
        "type": "list",
        "h": "Ficha técnica · Grupo Lucha Libre",
        "items": [
          [
            "Gestão de projeto",
            "Marina Gadea"
          ],
          [
            "Pesquisa",
            "Amanda Chagas, Anita Hoppe, Bárbara Apollo, Carolina Cramer e Marina Gadea"
          ],
          [
            "Direção de arte",
            "Caroline Amaral, Lauren Pacheco e Ricardo Chies"
          ],
          [
            "Figurino",
            "Caroline Amaral"
          ],
          [
            "Narração",
            "Carolina Cramer"
          ],
          [
            "Ilustração",
            "Lauren Pacheco"
          ],
          [
            "Redação",
            "Dimmy Medeiros"
          ],
          [
            "Produção audiovisual",
            "Bernardo Appel"
          ]
        ]
      }
    ]
  }
];
