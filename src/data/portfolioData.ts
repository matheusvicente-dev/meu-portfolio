export interface Project {
  id: string;
  title: string;
  tagline: string;
  description: string;
  category: "React / Next.js" | "Fullstack / PHP" | "Frontend Moderno" | "Todos";
  tags: string[];
  githubUrl: string;
  liveUrl?: string;
  featured: boolean;
  metrics?: string;
  highlights: string[];
  terminalCmd: string;
}

export interface Skill {
  name: string;
  category: "frontend" | "backend" | "tools" | "database";
  level: string;
  experience: string;
  iconName: string;
  command: string;
  color: string;
}

export const PERSONAL_INFO = {
  name: "Matheus Vicente",
  fullName: "Matheus Vicente dos Santos Pinto",
  role: "Desenvolvedor Web Fullstack",
  status: "Disponível para novos projetos e oportunidades",
  email: "matheusvicenty4646@gmail.com",
  github: "https://github.com/matheusvicente-dev",
  githubUsername: "matheusvicente-dev",
  linkedin: "https://www.linkedin.com/in/matheus-vicente-dos-santos-pinto/",
  linkedinUsername: "matheus-vicente-dos-santos-pinto",
  whatsapp: "https://wa.me/5512999999999", // personalizável
  location: "Litoral Norte - SP, Brasil",
  experienceContext: "Hospital Regional do Litoral Norte - ISG",
  education: "Análise e Desenvolvimento de Sistemas (ADS)",
  bio: "Estudante de Análise e Desenvolvimento de Sistemas (ADS) e profissional atuante no Hospital Regional do Litoral Norte - ISG. Especializando-me em JavaScript, TypeScript, React, Next.js, PHP moderno e modelagem de bancos de dados SQL.",
};

export const SKILLS_DATA: Skill[] = [
  // Frontend
  {
    name: "React.js",
    category: "frontend",
    level: "Avançado",
    experience: "Componentes, Hooks, Context API & State",
    iconName: "Atom",
    command: "npm i react react-dom",
    color: "#06b6d4",
  },
  {
    name: "Next.js",
    category: "frontend",
    level: "Intermediário/Avançado",
    experience: "App Router, SSR, SSG, Server Actions",
    iconName: "Layers",
    command: "npx create-next-app@latest",
    color: "#f8fafc",
  },
  {
    name: "JavaScript (ES6+)",
    category: "frontend",
    level: "Avançado",
    experience: "Async/Await, DOM, Closures, APIs",
    iconName: "Code2",
    command: "node index.js",
    color: "#f59e0b",
  },
  {
    name: "TypeScript",
    category: "frontend",
    level: "Intermediário",
    experience: "Interfaces, Generics, Type Safety",
    iconName: "FileCode",
    command: "npm i -D typescript",
    color: "#3b82f6",
  },
  {
    name: "Tailwind CSS",
    category: "frontend",
    level: "Avançado",
    experience: "Design Responsivo, Dark Mode, UI Moderna",
    iconName: "Palette",
    command: "npm i tailwindcss @tailwindcss/postcss",
    color: "#38bdf8",
  },
  {
    name: "HTML5 & CSS3",
    category: "frontend",
    level: "Avançado",
    experience: "Semântica, Flexbox, Grid, Animações",
    iconName: "Globe",
    command: "<!DOCTYPE html>",
    color: "#f97316",
  },

  // Backend & Databases
  {
    name: "PHP Moderno",
    category: "backend",
    level: "Intermediário",
    experience: "POO, Arquitetura MVC, PDO, CRUD Seguro",
    iconName: "Server",
    command: "php -S localhost:8000",
    color: "#a855f7",
  },
  {
    name: "Node.js",
    category: "backend",
    level: "Intermediário",
    experience: "Express, REST APIs, JSON Handling",
    iconName: "Cpu",
    command: "node server.js",
    color: "#22c55e",
  },
  {
    name: "SQL & MySQL",
    category: "database",
    level: "Intermediário",
    experience: "Queries Complexas, Joins, Relacionamentos",
    iconName: "Database",
    command: "SELECT * FROM users WHERE status = 'active';",
    color: "#0284c7",
  },
  {
    name: "PostgreSQL",
    category: "database",
    level: "Intermediário",
    experience: "Modelagem de dados, Constraints, Índices",
    iconName: "DatabaseBackup",
    command: "psql -U postgres -d app_db",
    color: "#336791",
  },

  // Tools & DevOps
  {
    name: "Git & GitHub",
    category: "tools",
    level: "Avançado",
    experience: "Branches, PRs, Merge, Workflows CI",
    iconName: "GitBranch",
    command: "git commit -m 'feat: awesome update'",
    color: "#ef4444",
  },
  {
    name: "Linux & Bash",
    category: "tools",
    level: "Intermediário",
    experience: "Scripts Shell, CLI, Gerenciamento de Servidor",
    iconName: "Terminal",
    command: "chmod +x deploy.sh && ./deploy.sh",
    color: "#10b981",
  },
];

export const PROJECTS_DATA: Project[] = [
  {
    id: "artisan-pie-studio",
    title: "Artisan Pie Studio — Pizzaria Artesanal",
    tagline: "Plataforma completa de delivery com personalização 'Meia a Meia', carrinho reativo e painel administrativo",
    description:
      "Aplicação web de alta fidelidade desenvolvida em React 19, TypeScript, TanStack Start/Router, Supabase e Tailwind CSS v4. Possui catálogo de pizzas artesanais, customização avançada de sabores meia a meia, carrinho dinâmico com cálculo de frete e painel administrativo completo para gestão de pedidos.",
    category: "React / Next.js",
    tags: ["React 19", "TypeScript", "TanStack Start", "Supabase", "Tailwind CSS", "Radix UI", "Zod"],
    githubUrl: "https://github.com/matheusvicente-dev/artisan-pie-studio",
    featured: true,
    metrics: "Rotas Dinâmicas + Painel Admin + Supabase",
    highlights: [
      "Montagem de pizza customizada 'Meia a Meia' com seleção dinâmica de sabores",
      "Carrinho reativo com persistência e checkout dinâmico",
      "Painel Administrativo para gestão de produtos e controle de pedidos",
      "Arquitetura moderna com TanStack Start, React 19, Radix UI e Supabase",
    ],
    terminalCmd: "git clone https://github.com/matheusvicente-dev/artisan-pie-studio",
  },
  {
    id: "portfolio-next",
    title: "Portfólio Interativo DevTerminal",
    tagline: "Portfólio moderno em Next.js com emulador de terminal interativo e tema dark refinado",
    description:
      "Desenvolvido com Next.js 16, React 19, Tailwind CSS v4 e TypeScript. Apresenta um console interativo capaz de processar comandos em tempo real, navegação fluida sem saltos de tela, bento-grids e design com bordas ultra arredondadas.",
    category: "React / Next.js",
    tags: ["Next.js 16", "React 19", "Tailwind CSS v4", "TypeScript", "Canvas Confetti"],
    githubUrl: "https://github.com/matheusvicente-dev/meu-portfolio",
    liveUrl: "https://github.com/matheusvicente-dev/meu-portfolio",
    featured: true,
    metrics: "100% Responsivo & Zero Scroll Jump",
    highlights: [
      "Emulador de terminal interativo com scroll interno independente",
      "Transições fluidas com micro-interações e efeitos de vidro (glassmorphism)",
      "Design System escuro com estética de terminal e cartões bento arredondados",
    ],
    terminalCmd: "git clone https://github.com/matheusvicente-dev/meu-portfolio",
  },
  {
    id: "agencia-web",
    title: "Agência Web Studio — Plataforma Institucional",
    tagline: "Interface moderna para agência de desenvolvimento e criação de soluções digitais",
    description:
      "Plataforma institucional moderna voltada para apresentação de serviços de tecnologia, criação de sites e captação de clientes com design escuro arrojado e componentes altamente reutilizáveis.",
    category: "Frontend Moderno",
    tags: ["React", "TypeScript", "Tailwind CSS", "UI/UX", "Vite"],
    githubUrl: "https://github.com/matheusvicente-dev/agencia",
    featured: true,
    metrics: "Design Responsivo & Alta Conversão",
    highlights: [
      "Layout focado em conversão e posicionamento de serviços digitais",
      "Estrutura modular com componentes isolados e tipagem estrita",
      "Animações sutis e ótima retenção visual",
    ],
    terminalCmd: "git clone https://github.com/matheusvicente-dev/agencia",
  },
  {
    id: "api-php-crud",
    title: "API RESTful & Sistema MVC em PHP + MySQL",
    tagline: "Arquitetura MVC robusta com proteção contra SQL Injection e suporte a PDO",
    description:
      "Sistema backend desenvolvido em PHP moderno com orientação a objetos, padrão MVC, conexão segura via PDO e modelagem estruturada em MySQL. Inclui endpoints JSON e tratamento granular de exceções.",
    category: "Fullstack / PHP",
    tags: ["PHP Moderno", "MySQL", "MVC", "PDO", "REST API", "SQL"],
    githubUrl: "https://github.com/matheusvicente-dev",
    featured: true,
    metrics: "Segurança PDO & Prepared Statements",
    highlights: [
      "Camada de persistência segura com PDO e transações atômicas",
      "Estrutura modular MVC facilitando manutenção e testes",
      "Roteamento dinâmico e validação de payloads",
    ],
    terminalCmd: "php -S localhost:8000 -t public/",
  },
];

export const TERMINAL_COMMANDS_HELP = [
  { cmd: "help", desc: "Exibe todos os comandos disponíveis no terminal" },
  { cmd: "about", desc: "Apresenta o resumo sobre Matheus Vicente e sua formação" },
  { cmd: "skills", desc: "Lista as principais tecnologias e linguagens dominadas" },
  { cmd: "projects", desc: "Mostra os projetos em destaque e links de acesso" },
  { cmd: "contact", desc: "Exibe canais de contato (Email, GitHub, LinkedIn)" },
  { cmd: "linkedin", desc: "Abre o perfil profissional oficial no LinkedIn" },
  { cmd: "clear", desc: "Limpa a tela do terminal" },
  { cmd: "sudo hire", desc: "Gera mensagem prioritária para contratação imediata 😉" },
];
