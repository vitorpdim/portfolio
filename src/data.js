// JSON CONTENDO MINHAS INFO

export const personalInfo = {
  name: "Victor Hugo",
  title: "Fullstack Developer",
  email: "vitor.cynh@gmail.com",
  phone: "(12) 98128-2657",
  bio: "Graduando em ADS no período diurno, desenvolvedor de software e T.I. Tenho foco atual no desenvolvimento fullstack, criando desde APIs em Java e NestJS até interfaces reativas e responsivas com React e JavaScript.",
  linkedin: "https://www.linkedin.com/in/vitorpdim",
  github: "https://github.com/vitorpdim",
};

export const education = [
  {
    course: "Análise e Desenvolvimento de Sistemas",
    institution: "Fatec São José dos Campos - Prof. Jessen Vidal",
    period: "2025 - Presente",
    status: "Em andamento",
  },
];

export const skills = {
  technical: [
    "HTML",
    "CSS",
    "TypeScript",
    "JavaScript",
    "React",
    "Java",
    "Ruby",
    "SQL",
    "PostgreSQL",
    "Node.js",
    "NestJS",
    "Electron.js",
    "Docker",
    "Git",
  ],
  soft: [
    "Trabalho em equipe",
    "Comunicação",
    "Resolução de problemas",
    "Organização",
    "Proatividade",
  ],
};

export const experiences = [
  {
    title: "Arquiteto desenvolvedor de software",
    company: "Cevibraz SaaS",
    period: "Mar/2025 - Fev/2026",
    description:
      "Desenvolvimento de ERP completo para gestão de loja de molduras, migração de aplicação desktop (Electron/Local) para SaaS em nuvem. Backend em NestJS com TypeScript, frontend SPA em React (Vite), implementação de CI/CD e deploy automatizado.",
    techs: [
      "React",
      "NestJS",
      "PostgreSQL",
      "TypeScript",
      "Electron.js",
      "Docker",
      "Git",
    ],
    url: "https://github.com/vitorpdim/Software-Cevibraz",
  },
  {
    title: "Auxiliar administrativo",
    company: "Marin Logística",
    period: "Jun/2023 - Nov/2023",
    description:
      "Criação de dashboards em Power BI gerando insights para otimização de processos logísticos, colaboração com setor de design gráfico e suporte ao setor fiscal.",
    techs: ["Power BI", "Excel", "Análise de Dados"],
    url: null,
  },
];

export const projects = [
  {
    name: "Cevibraz SaaS",
    description:
      "Plataforma ERP completa para gestão de loja de molduras, sistema web moderno com backend robusto (NestJS) e frontend reativo (React) inclui gestão de orçamentos, backlog de pedidos, catálogo de produtos, gerenciamento de estoque e geração de documentos pdf.",
    category: "Fullstack",
    techs: ["React", "NestJS", "PostgreSQL", "TypeScript", "Docker"],
    links: {
      github: "https://github.com/vitorpdim/Software-Cevibraz",
      demo: null,
    },
    featured: true,
  },
  {
    name: "Cevibraz Desktop",
    description:
      "Primeira versão do sistema de gestão como aplicação desktop, desenvolvido com Electron.js, Node.js/Express e MySQL. Inclui geração automática de PDFs com Puppeteer e interface completa para gestão de orçamentos.",
    category: "Desktop",
    techs: ["Electron.js", "Node.js", "Express", "MySQL", "Puppeteer"],
    links: {
      github: "https://github.com/vitorpdim/Software-Cevibraz",
      demo: "https://github.com/vitorpdim/Software-Cevibraz/releases",
    },
    featured: true,
  },
  {
    name: "Tablensor",
    description:
      "Aplicação desktop Java completa incluindo calculadora científica, contador de tempo, conversor de unidades e gerador de senhas. Interface moderna desenvolvida com JavaFX.",
    category: "Desktop",
    techs: ["Java", "JavaFX"],
    links: {
      github: "https://github.com/vitorpdim/tablensor",
      demo: "https://github.com/vitorpdim/tablensor/releases",
    },
    featured: true,
  },
  {
    name: "Analisador de texto interativo",
    description:
      "Ferramenta web para análise de textos em tempo real, conta caracteres, vogais e exibe estatísticas dinamicamente, foi desenvolvido com JS puro focando em manipulação direta do DOM e design bem estilizado com CSS.",
    category: "Web",
    techs: ["HTML", "CSS", "JavaScript"],
    links: {
      github: "https://github.com/vitorpdim/analisador-texto",
      demo: null,
    },
    featured: false,
  },
  {
    name: "E-commerce de Calçados",
    description:
      "Sistema web completo de comércio eletrônico com frontend dinâmico e backend gerencial. Catálogo de produtos, carrinho de compras e painel administrativo.",
    category: "Fullstack",
    techs: ["HTML", "CSS", "JavaScript", "NestJS"],
    links: {
      github: "https://github.com/vitorpdim/calcado-comercio",
      demo: null,
    },
    featured: false,
  },
  {
    name: "Finanças Security",
    description:
      "Landing page moderna e interativa para empresa de consultoria financeira (feita para uma prova na faculdade). Design responsivo com bootstrap e animações suaves",
    category: "Web",
    techs: ["HTML", "CSS", "JavaScript", "Bootstrap"],
    links: {
      github: "https://github.com/vitorpdim/Financas-Security",
      demo: null,
    },
    featured: false,
  },
  {
    name: "Site de Casamento",
    description:
      "Landing page personalizada para eventos de casamento, interface interativa com contagem regressiva, galeria de fotos e confirmação de presença.",
    category: "Web",
    techs: ["HTML", "CSS", "JavaScript", "Bootstrap"],
    links: {
      github: "https://github.com/vitorpdim/site_casamento",
      demo: null,
    },
    featured: false,
  },
];
