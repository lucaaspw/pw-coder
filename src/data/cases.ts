/**
 * Estudos de caso. Cada item vira uma página em /casos/{slug}.
 * Para ligar um caso a um projeto da página inicial, use o mesmo id em
 * `projects` (data/projects.ts). Seções opcionais podem ser omitidas.
 */

export type Step = { who: string; what: string };

export type Case = {
  slug: string;
  /** Nome curto, usado no link "Próximo caso". */
  name: string;
  /** ids de data/projects.ts mostrados no navegador da página. */
  projects: string[];
  /** Linha pequena acima do título. */
  kicker: string;
  /** Título curto para a aba e para buscadores. */
  metaTitle: string;
  title: string;
  summary: string;
  /** Ficha do projeto: "Para quem", "Tecnologias", "Meu papel"... */
  facts: { label: string; value: string }[];
  problem: {
    text: string[];
    chipsLabel?: string;
    chips?: string[];
  };
  flows?: { label: string; steps: Step[] }[];
  flowNote?: string;
  decisions: { title: string; text: string }[];
  /** Antes e depois. Use `outcomes` quando não houver um "antes". */
  results?: [before: string, after: string][];
  outcomes?: string[];
};

export const cases: Case[] = [
  {
    slug: "btg-pactual",
    name: "BTG Pactual",
    projects: ["ultrablue", "partners"],
    kicker: "Primetour para o BTG Pactual",
    metaTitle: "Estudo de caso: BTG Pactual",
    title: "Ofertas de viagem do BTG Pactual, sem depender de desenvolvedor",
    summary:
      "Um painel em Next.js para a equipe da Primetour cadastrar e editar as ofertas dos cartões Ultrablue e Partners, com WordPress como CMS headless por trás.",
    facts: [
      {
        label: "Para quem",
        value: "Agentes da Primetour e clientes dos cartões do BTG Pactual",
      },
      {
        label: "Tecnologias",
        value:
          "Next.js, React, TypeScript, Tailwind CSS, WordPress com ACF, Vercel",
      },
    ],
    problem: {
      text: [
        "As ofertas dos cartões mudam o tempo todo, e atualizar cada uma dependia de processo técnico: painel do WordPress ou alteração no site. Além disso, cada cartão precisava da própria identidade visual, sem virar um sistema separado.",
      ],
      chipsLabel: "O que muda em uma oferta:",
      chips: [
        "Destinos e rotas",
        "Preços, moedas e taxas",
        "Datas de início e fim",
        "Tipo de cartão",
        "Imagens das ofertas",
        "Hospedagem e experiências",
      ],
    },
    flows: [
      {
        label: "Cadastro",
        steps: [
          { who: "Agente da Primetour", what: "Preenche a oferta" },
          { who: "Painel em Next.js", what: "Formulários e validação" },
          { who: "API REST do WordPress", what: "Recebe e autentica" },
          { who: "WordPress + ACF", what: "Guarda ofertas e imagens" },
        ],
      },
      {
        label: "Publicação",
        steps: [
          { who: "WordPress + ACF", what: "Ofertas estruturadas" },
          { who: "API REST do WordPress", what: "Entrega os dados" },
          { who: "Páginas em Next.js", what: "Monta os cards" },
          { who: "Cliente do BTG", what: "Vê as ofertas do seu cartão" },
        ],
      },
    ],
    flowNote:
      "O painel e as páginas nunca acessam o banco do WordPress diretamente: tudo passa pela API, com as permissões de usuário do próprio WordPress.",
    decisions: [
      {
        title: "WordPress só como CMS",
        text: "A Primetour já usava WordPress. Em vez de criar backend e banco novos, ele passou a guardar as ofertas, com campos definidos no ACF. Foi preciso ajustar a API para devolver esses campos junto de cada oferta.",
      },
      {
        title: "Um painel próprio",
        text: "Os agentes cadastram e editam pelo painel em Next.js, com formulários feitos para esse trabalho. Ninguém precisa abrir o painel do WordPress nem pedir mudança no código.",
      },
      {
        title: "Uma base, duas marcas",
        text: "As quatro telas principais e os componentes são os mesmos nos dois cartões. Muda o que é da marca: cores, imagens e textos. Cada versão roda na Vercel e aparece em um subdomínio da Primetour, por proxy reverso.",
      },
    ],
    results: [
      ["Ofertas mudavam pelo painel do WordPress", "Painel próprio para os agentes"],
      ["Mudar uma oferta podia exigir desenvolvedor", "A equipe comercial atualiza sozinha"],
      ["Informações comerciais espalhadas", "Ofertas com campos padronizados, em um lugar só"],
      ["Uma nova marca seria um sistema novo", "A mesma base serve outra identidade visual"],
    ],
  },
  {
    slug: "lovefy",
    name: "Lovefy",
    projects: ["lovefy"],
    kicker: "Produto próprio",
    metaTitle: "Estudo de caso: Lovefy",
    title: "Uma carta de amor digital, pronta em minutos e sem criar conta",
    summary:
      "O Lovefy transforma fotos, música e uma mensagem em uma página só do casal, com link e QR Code. É um produto meu, em sociedade com um desenvolvedor back-end.",
    facts: [
      { label: "Meu papel", value: "Sócio, em dupla com um desenvolvedor back-end" },
      { label: "Tecnologias", value: "Next.js, Tailwind CSS, Stripe, Pix, APIs do YouTube e do Spotify" },
    ],
    problem: {
      text: [
        "Quem compra um presente assim costuma estar no celular e compra uma vez só. Cadastro, aplicativo ou formulário complicado são motivos para desistir no meio. O desafio era reunir tudo o que torna a carta pessoal sem deixar a criação cansativa.",
      ],
      chipsLabel: "O que cabe em uma carta:",
      chips: ["Música", "Fotos", "Mapa das estrelas", "Contador de dias", "Jogo de palavras", "QR Code"],
    },
    flows: [
      {
        label: "Da ideia ao presente",
        steps: [
          { who: "Formulário", what: "Mensagem, fotos e data especial" },
          { who: "Música", what: "Busca no YouTube ou no Spotify" },
          { who: "Pagamento", what: "Stripe ou Pix" },
          { who: "Carta", what: "Link e QR Code para enviar" },
        ],
      },
    ],
    decisions: [
      {
        title: "Sem conta",
        text: "A pessoa preenche, paga e recebe a carta. Não há senha para criar nem aplicativo para baixar.",
      },
      {
        title: "A música certa, sem sair da página",
        text: "A busca usa as APIs do YouTube e do Spotify. Ninguém precisa procurar a música em outro lugar e voltar com o link.",
      },
      {
        title: "Conteúdo íntimo, guardado com cuidado",
        text: "Uma carta de amor é pessoal. Por isso os dados ficam no banco com criptografia.",
      },
    ],
    outcomes: [
      "Mais de 30 clientes",
      "Dois produtos no ar: a carta digital e a versão para impressão",
    ],
  },
  {
    slug: "alpha-face",
    name: "Alpha Face",
    projects: ["alpha-face"],
    kicker: "Clínica em Alphaville",
    metaTitle: "Estudo de caso: Alpha Face",
    title: "O site de uma clínica, escrito à mão do primeiro ao último arquivo",
    summary:
      "Um site em HTML, CSS e JavaScript para a Alpha Face, clínica de cirurgia ortognática e estética facial em Alphaville. Entrou no lugar de um site que era pesado demais.",
    facts: [
      { label: "Meu papel", value: "Desenvolvimento e SEO, em dupla" },
      { label: "Tecnologias", value: "HTML, CSS e JavaScript" },
    ],
    problem: {
      text: [
        "O site anterior era pesado demais. E quem procura uma clínica dessas chega com perguntas bem diferentes: um quer alinhar os dentes, outro está pensando em uma cirurgia no rosto.",
      ],
      chipsLabel: "O que o site precisava explicar:",
      chips: ["Cirurgia ortognática", "Invisalign", "Harmonização facial", "Implante dentário", "Lente de contato"],
    },
    decisions: [
      {
        title: "Nada de construtor de páginas",
        text: "Cada linha foi escrita à mão. O navegador recebe só o que a página usa, sem o peso de temas e plugins.",
      },
      {
        title: "Imagens só quando precisam",
        text: "Uma clínica mostra muita foto. As imagens carregam conforme o paciente desce a página, e não todas de uma vez.",
      },
      {
        title: "Dois caminhos na primeira tela",
        text: "A página perguntava o que o paciente procurava, Invisalign ou cirurgia, e levava direto à explicação. O contato era pelo WhatsApp.",
      },
    ],
    outcomes: [
      "No ar de 2023 a 2025, com melhorias ao longo do caminho",
      "Depois disso, a clínica trocou o site por outro, que não é trabalho meu",
    ],
  },
  {
    slug: "ipb-membros",
    name: "IPB Membros",
    projects: ["ipb-membros"],
    kicker: "Plataforma para igrejas",
    metaTitle: "Estudo de caso: IPB Membros",
    title: "Da planilha a uma plataforma que várias igrejas usam",
    summary:
      "Cada igreja presbiteriana se cadastra e ganha a própria página para cuidar de membros, grupos, eventos e aniversários.",
    facts: [
      { label: "Meu papel", value: "Projeto completo, feito sozinho" },
      { label: "Tecnologias", value: "Next.js, TypeScript, Tailwind CSS, shadcn/ui, PostgreSQL na Neon, Prisma" },
    ],
    problem: {
      text: [
        "A igreja controlava os membros em planilhas e depois passou para um sistema antigo e difícil de usar. Faltava um lugar leve, que a equipe conseguisse manter em dia e que servisse também a outras igrejas.",
      ],
      chipsLabel: "O que fica em um lugar só:",
      chips: ["Membros", "Grupos", "Eventos", "Aniversariantes da semana"],
    },
    flows: [
      {
        label: "Uma igreja nova",
        steps: [
          { who: "Cadastro", what: "A igreja cria a própria conta" },
          { who: "Endereço próprio", what: "Uma página com o nome dela" },
          { who: "Membros e eventos", what: "A equipe registra tudo no painel" },
          { who: "Aniversários", what: "O e-mail de parabéns sai sozinho" },
        ],
      },
    ],
    decisions: [
      {
        title: "Feito para muitas igrejas",
        text: "O sistema nasceu para uma igreja, mas não ficou preso a ela. Cada uma tem endereço e dados separados na mesma plataforma.",
      },
      {
        title: "Parabéns automático",
        text: "O painel mostra os aniversariantes da semana, e cada um recebe um e-mail no dia sem ninguém precisar lembrar.",
      },
      {
        title: "O importante na primeira tela",
        text: "Total de membros, grupos, próximo evento e aniversariantes aparecem assim que o painel abre.",
      },
    ],
    results: [
      ["Planilhas e um sistema antigo", "Um painel leve, que abre no navegador"],
      ["Aniversários dependiam de alguém lembrar", "E-mail automático"],
      ["Controle de uma igreja só", "Cerca de 100 pessoas na primeira igreja, e outras já usam"],
    ],
  },
  {
    slug: "otho",
    name: "Otho",
    projects: ["otho"],
    kicker: "Sistema para a Cadritec",
    metaTitle: "Estudo de caso: Otho",
    title: "Manutenção industrial, da abertura da ordem ao encerramento",
    summary:
      "O Otho organiza ordens de manutenção em campo: equipamento, equipe, roteiro e bloqueio de energia. Fiz a interface, o banco, a autenticação e os documentos em PDF.",
    facts: [
      { label: "Meu papel", value: "Sistema completo, do banco à interface" },
      { label: "Tecnologias", value: "Next.js, Ant Design, PostgreSQL, Prisma, Firebase, pdfmake" },
    ],
    problem: {
      text: [
        "Antes de mexer em uma máquina, a equipe precisa saber qual é o equipamento, onde ele está, o que fazer e quais fontes de energia bloquear. Essas informações têm que chegar completas a quem executa, e o registro do que foi feito precisa voltar.",
      ],
      chipsLabel: "Três tipos de ordem:",
      chips: ["Preventiva", "Corretiva", "Operacional"],
    },
    flows: [
      {
        label: "O caminho de uma ordem",
        steps: [
          { who: "Base", what: "Equipamentos, locais, equipes e roteiros" },
          { who: "Abertura", what: "Prioridade, período e cartões de bloqueio" },
          { who: "Execução", what: "O operador segue o roteiro" },
          { who: "Encerramento", what: "Ação realizada, equipe, tempo e documentos" },
        ],
      },
    ],
    flowNote:
      "Há também a rota de inspeção: o operador registra uma anomalia com local, prioridade e responsável, e ela pode dar origem a uma manutenção.",
    decisions: [
      {
        title: "Bloqueio de energia dentro da ordem",
        text: "Os cartões de bloqueio são montados na abertura e impressos junto com a ordem. A segurança faz parte do fluxo, e não de um papel separado.",
      },
      {
        title: "Documentos prontos para o campo",
        text: "Ordens, cartões, programação semanal e anomalias saem em PDF, porque nem toda manutenção acontece perto de uma tela.",
      },
      {
        title: "Regras no servidor",
        text: "Criar, buscar e encerrar ordens passa por validação no servidor, com os dados separados por empresa. Cadastros grandes entram por CSV.",
      },
    ],
    outcomes: [
      "Ordens preventivas, corretivas e operacionais no mesmo sistema",
      "Busca, dashboard e programação semanal para acompanhar o trabalho",
      "Histórico do que foi feito, por quem e em quanto tempo",
    ],
  },
  {
    slug: "hineni",
    name: "Hineni",
    projects: ["hineni"],
    kicker: "Equipe de louvor",
    metaTitle: "Estudo de caso: Hineni",
    title: "O repertório de cada domingo, escolhido e pronto para ensaiar",
    summary:
      "Músicas, letras, cifras e escala da equipe de louvor em um lugar só. Eu lidero a equipe, criei o sistema e uso toda semana.",
    facts: [
      { label: "Meu papel", value: "Projeto completo, feito sozinho" },
      { label: "Tecnologias", value: "Next.js, TypeScript, Tailwind CSS, Radix UI, PostgreSQL na Neon, Prisma, Vercel" },
    ],
    problem: {
      text: [
        "A equipe combinava tudo em um grupo de WhatsApp, e o repertório ficava em livros de música. Para ensaiar em casa, cada um precisava procurar a mensagem certa e depois a cifra certa.",
      ],
    },
    flows: [
      {
        label: "Todo mês",
        steps: [
          { who: "Dia 1", what: "Uma tarefa agendada monta o mês" },
          { who: "Rodízio", what: "3 músicas por semana, 2 novas por mês" },
          { who: "Ajuste do líder", what: "Trocas manuais são mantidas" },
          { who: "Equipe", what: "Consulta cifra, tom e escala em casa" },
        ],
      },
    ],
    decisions: [
      {
        title: "Automático, mas não teimoso",
        text: "O sistema sugere o repertório do mês inteiro. Se o líder troca uma música, a escolha dele continua valendo quando o mês é gerado de novo.",
      },
      {
        title: "Cifra no tom da equipe",
        text: "Letras e cifras abrem no site e mudam de tom na hora. Cifras novas entram por arquivo de texto.",
      },
      {
        title: "Sem brigar com o WhatsApp",
        text: "O grupo continua existindo. O repertório sai formatado, pronto para colar na conversa.",
      },
    ],
    results: [
      ["Repertório em livros de música", "Letras e cifras no celular, com troca de tom"],
      ["Combinados perdidos no grupo", "Repertório e escala em uma página"],
      ["Escolher as músicas toda semana", "O mês montado automaticamente"],
      ["Cada um se organizava como podia", "Cerca de 12 pessoas usam toda semana"],
    ],
  },
];

export const caseHref = (projectId: string) => {
  const found = cases.find((c) => c.projects.includes(projectId));
  return found ? `/casos/${found.slug}` : undefined;
};
