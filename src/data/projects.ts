export type Project = {
  /** Nome base dos arquivos em public/projetos. */
  id: string;
  name: string;
  description: string;
  stack: string[];
  /** Vazio quando o site não está mais no ar. */
  href?: string;
  /** Para projetos fora do ar: período em que ficou publicado. */
  period?: string;
  /** Para projetos fora do ar: foto em public/projetos, no lugar da captura. */
  photo?: { src: string; alt: string };
  /** Cor que acende a cidade quando o projeto está aberto. */
  glow: string;
};

export const projects: Project[] = [
  {
    id: "ultrablue",
    name: "BTG Ultrablue",
    description:
      "Portal de viagens do cartão Ultrablue, do BTG Pactual. A equipe da Primetour cadastra as ofertas em um painel próprio, com WordPress headless por trás.",
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "WordPress"],
    href: "https://ultrablue.primetour.com.br/",
    glow: "#58a6f5",
  },
  {
    id: "partners",
    name: "BTG Partners",
    description:
      "A versão do portal para o cartão Partners, com identidade própria e a BTG Hotels Collection.",
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "WordPress"],
    href: "https://partners.primetour.com.br/",
    glow: "#8f93ff",
  },
  {
    id: "lovefy",
    name: "Lovefy",
    description:
      "Cartas de amor digitais com música, fotos, mapa das estrelas e QR Code. Prontas na hora, sem criar conta.",
    stack: ["Next.js", "Tailwind CSS"],
    href: "https://lovefy.app.br/",
    glow: "#ff6f9c",
  },
  {
    id: "alpha-face",
    name: "Alpha Face",
    description:
      "Site de uma clínica de cirurgia ortognática e estética facial em Alphaville, escrito à mão, sem construtor de páginas.",
    stack: ["HTML", "CSS", "JavaScript"],
    period: "2023 a 2025",
    photo: {
      src: "/projetos/alpha-face-clinica.avif",
      alt: "Recepção da Alpha Face, com poltronas claras e um painel de madeira",
    },
    glow: "#f0a05a",
  },
  {
    id: "ipb-membros",
    name: "IPB Membros",
    description:
      "Membros, grupos, eventos e aniversariantes em um painel só. Cada igreja tem o próprio ambiente, isolado das demais.",
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "shadcn/ui"],
    href: "https://ipb-membros.vercel.app/pedro-jose-nunes/dashboard",
    glow: "#35c79a",
  },
  {
    id: "otho",
    name: "Otho",
    description:
      "Ordens de manutenção industrial, da abertura ao encerramento, com bloqueio de energia e documentos em PDF.",
    stack: ["Next.js", "Ant Design", "PostgreSQL", "Firebase"],
    href: "https://otho.cadritec.com.br/",
    glow: "#c08af0",
  },
  {
    id: "hineni",
    name: "Hineni",
    description:
      "Repertório da semana, músicas novas do mês e escala da equipe de louvor de uma igreja.",
    stack: ["Next.js", "TypeScript", "Tailwind CSS"],
    href: "https://hineni-psi.vercel.app/",
    glow: "#9ad857",
  },
];

export type LiveProject = Project & { href: string };

/** Só os que ainda estão no ar: são os que aparecem no navegador. */
export const isLive = (project: Project): project is LiveProject =>
  Boolean(project.href);

export const liveProjects = projects.filter(isLive);
