/** Todo o conteúdo da página inicial fica aqui. Para atualizar o site, edite este arquivo. */

export const site = {
  name: "Lucas Gonçalves",
  role: "Desenvolvedor front-end",
  // Trocar quando houver um domínio próprio ativo
  url: "https://pw-coder.vercel.app",
  description:
    "Desenvolvedor front-end em São Paulo e dono da PW Code. Interfaces em React, Next.js e TypeScript, com atenção a desempenho e acessibilidade.",
  location: "São Paulo",
  // Vazio, o e-mail não aparece no site nem no PDF.
  email: "",
  whatsapp: "+55 (11) 94202-1791",
  // Código do site no Umami (Settings > Websites). Vazio, nenhum acesso é medido.
  umamiId: "be026f78-df32-4042-81f0-a398803b7329",
  github: "https://github.com/lucaaspw",
  linkedin: "https://www.linkedin.com/in/dev-lucas-goncalves/",
};

/** Abre o WhatsApp com uma mensagem pronta. */
export const whatsappHref = `https://wa.me/${site.whatsapp.replace(/\D/g, "")}?text=${encodeURIComponent("Olá, Lucas! Vi seu site e quero conversar.")}`;

type Job = {
  period: string;
  role: string;
  company: string;
  summary: string;
  /** Resultados medidos, em destaque. Só números reais. */
  results?: { value: string; label: string }[];
  points: string[];
  stack: string;
};

export const experience: Job[] = [
  {
    period: "2024 – hoje",
    role: "Dono e desenvolvedor front-end",
    company: "PW Code",
    summary:
      "Minha empresa. Faço e mantenho sites e sistemas para clientes como Primetour, Terramundi, Cadritec, Casa Paulo Alves e Odonto HD.",
    results: [
      { value: "5,0 s → 2,2 s", label: "Para o conteúdo principal aparecer no site da Primetour (LCP)" },
      { value: "81 → 93", label: "Na nota de performance do Lighthouse, no mesmo site" },
      { value: "92 → 100", label: "Na nota de SEO do Lighthouse, no mesmo site" },
    ],
    points: [
      "Portais de ofertas Ultrablue e Partners, do BTG Pactual, em parceria com a Primetour.",
      "Otho, sistema de ordens de serviço da Cadritec: interface, API e banco de dados.",
      "Melhorias no site da Terramundi e campanhas de e-mail marketing.",
      "Componentes compartilhados em Tailwind CSS, com testes unitários e de integração.",
    ],
    stack: "React, Next.js, TypeScript, Tailwind CSS, PostgreSQL, Prisma, WordPress, Vercel",
  },
  {
    period: "2022 – 2024",
    role: "Desenvolvedor front-end",
    company: "SG Rentals",
    summary:
      "Plataforma de locação de veículos que atendia Hertz, Dollar e Thrifty com a mesma base de código.",
    results: [
      { value: "−40%", label: "De consumo de rede, sem chamadas repetidas às APIs" },
      { value: "−35%", label: "No tempo de carregamento em produção" },
      { value: "−25%", label: "No tamanho do JavaScript inicial" },
    ],
    points: [
      "Componentes que mudavam de identidade visual conforme a marca.",
      "Busca, filtros de tarifas e autocompletar de aeroportos.",
      "Testes unitários e de integração de componentes e fluxos.",
    ],
    stack: "React, Next.js, TypeScript, C#, Redis, Azure DevOps",
  },
  {
    period: "2022",
    role: "Desenvolvedor front-end",
    company: "UOL EdTech",
    summary:
      "Plataformas de formação e avaliação de funcionários de instituições financeiras.",
    points: [
      "Avaliações geradas automaticamente a partir de dados em XML.",
      "Interfaces responsivas e acessíveis, seguindo critérios da WCAG.",
    ],
    stack: "React, JavaScript, Sass, Node.js",
  },
  {
    period: "2019 – 2022",
    role: "De estagiário a programador júnior",
    company: "Agência Foster (WPP)",
    summary:
      "Portais e sites para empresas e instituições de saúde, como HCor, Oswaldo Cruz e A.C.Camargo.",
    points: [
      "Temas em WordPress que davam autonomia ao cliente para editar o conteúdo.",
      "Plataforma de pagamentos em Angular, integrada a gateways.",
    ],
    stack: "WordPress, Angular, JavaScript, HTML e CSS",
  },
  {
    period: "2019",
    role: "Estagiário de desenvolvimento",
    company: "Concept One Tecnologia",
    summary: "Desenvolvimento e manutenção de páginas web.",
    points: [],
    stack: "HTML, CSS, JavaScript, WordPress",
  },
];

export const skills = [
  {
    label: "Front-end",
    items: "React, Next.js, TypeScript, JavaScript, Tailwind CSS, Sass, HTML e CSS",
  },
  {
    label: "Qualidade",
    items: "Jest, React Testing Library, Core Web Vitals, SEO técnico e acessibilidade (WCAG)",
  },
  {
    label: "Back-end e CMS",
    items: "Node.js, Express, C#, PostgreSQL, Prisma, Redis e WordPress headless",
  },
  {
    label: "Ferramentas",
    items: "Git, CI/CD, Docker, Azure DevOps, Vercel e Cursor, com revisão de tudo o que a IA escreve",
  },
];

export const education = [
  {
    label: "Formação",
    items: "Ciência da Computação, Universidade Nove de Julho (UNINOVE), 2019 a 2022",
  },
  {
    label: "Cursos",
    items: "Arquitetura de Software e Next.js (Full Stack Club, 2025), React e Node.js (Rocketseat, 2022), B7Web",
  },
  {
    label: "Idiomas",
    items: "Português nativo, inglês intermediário (leitura e escrita técnica) e espanhol intermediário",
  },
];
