export type ProjectStatusTone = "commercial" | "wip" | "team";

export interface FlagshipProject {
  id: string;
  indexLabel: string;
  title: string;
  statusLabel: string;
  statusTone: ProjectStatusTone;
  description: string;
  roleCallout?: string;
  highlights: string[];
  stack: string[];
  image: string;
  imageAlt: string;
  imageCaption: string;
  liveUrl?: string;
  liveLabel?: string;
  repoUrl?: string;
  repoLabel?: string;
  privateNote?: string;
  featuredSpan?: "full" | "half";
}

export interface SmallProjectMetric {
  value: string;
  label: string;
}

export interface SmallProject {
  id: string;
  title: string;
  slug: string;
  badge: string;
  category: string;
  year: string;
  summary: string;
  description: string;
  metrics: SmallProjectMetric[];
  highlights: string[];
  stack: string[];
  previewId: "pixel-cat" | "taskbar-media" | "generic";
  repoUrl?: string;
  liveUrl?: string;
}

export interface CapabilityGroup {
  number: string;
  title: string;
  note: string;
  tools: { name: string; color: string }[];
}

export interface TimelineEntry {
  period: string;
  title: string;
  detail: string;
}

export interface LanguageEntry {
  name: string;
  level: string;
}

export interface CertificationEntry {
  title: string;
  issuer: string;
}

export const PERSONAL_INFO = {
  name: "Matheus Vicente",
  fullName: "Matheus Vicente dos Santos Pinto",
  monogram: "MV",
  role: "Desenvolvedor Web Fullstack",
  location: "Caraguatatuba, Litoral Norte - SP",
  availability: "Remoto ou híbrido · ADS (Dez/2026)",
  educationShort: "Recém-formado em ADS — Centro Universitário Módulo (Dez/2026)",
  github: "https://github.com/matheusvicente-dev",
  githubHandle: "github.com/matheusvicente-dev",
  linkedin: "https://www.linkedin.com/in/matheus-vicente-dos-santos-pinto/",
  linkedinHandle: "in/matheus-vicente-dos-santos-pinto",
  heroEyebrow: "Caraguatatuba, Litoral Norte - SP",
  heroAvailability: "Remoto ou híbrido · ADS (Dez/2026)",
  heroLead:
    "Sou Matheus Vicente, desenvolvedor fullstack recém-formado em Análise e Desenvolvimento de Sistemas. Construo sistemas em produção com TypeScript, React, Next.js, TanStack Start, Supabase e PostgreSQL/PostGIS — com atenção real a segurança, dados geoespaciais e utilitários desktop em Python.",
  storyParagraphs: [
    "Sou Matheus Vicente dos Santos Pinto, baseado em Caraguatatuba (Litoral Norte - SP) e disponível para atuação remota ou híbrida. Acabo de concluir a graduação em Análise e Desenvolvimento de Sistemas (ADS) no Centro Universitário Módulo (Dez/2026).",
    "Antes de focar em tempo integral no desenvolvimento de software, passei mais de um ano como Jovem Aprendiz no Hospital Regional do Litoral Norte - ISG (Ago/2025 – Set/2026), apoiando rotinas de Comunicação, RH e TI. Essa vivência me ensinou a ouvir quem opera o sistema na ponta e a construir fluxos que funcionam sem atrapalhar o trabalho real.",
    "No código, gosto de resolver problemas concretos: desde colocar um sistema de pizzaria no ar com impressão térmica e proteção contra adulteração de pedidos até criar ferramentas desktop em Python que deixam o uso diário do computador melhor.",
  ],
  closingTitle: "Aberto a oportunidades como dev fullstack e novos projetos.",
  closingText:
    "Se quiser conversar sobre vagas (remoto ou híbrido), conhecer a arquitetura de algum projeto privado ou trocar ideia sobre desenvolvimento, me chame direto no LinkedIn ou acompanhe meu código no GitHub.",
} as const;

export const PROJECTS_DATA: FlagshipProject[] = [
  {
    id: "pizzaria-capricho",
    indexLabel: "01 / FLAGSHIP",
    title: "Pizzaria Capricho",
    statusLabel: "Projeto Comercial · Código Privado",
    statusTone: "commercial",
    description:
      "Plataforma comercial completa de pedidos online, cardápio digital e operação de cozinha em produção. Permite montagem meia-a-meia, carrinho reativo, rastreio de pedido por token opaco e controle administrativo protegido com autenticação em dois fatores (2FA).",
    highlights: [
      "Monitor de cozinha em tempo real com impressão térmica formatada para bobinas de 58mm e 80mm.",
      "Hardening de segurança e LGPD: recálculo de preços e itens via RPC place_order, validado em 2 rodadas de auditoria adversarial.",
      "Backup diário criptografado do banco e monitoramento de disponibilidade via GitHub Actions.",
    ],
    stack: [
      "React 19",
      "TypeScript",
      "TanStack Start",
      "Supabase / RLS",
      "Tailwind CSS v4",
      "GitHub Actions",
    ],
    image: "/images/projects/pizzaria-capricho.png",
    imageAlt:
      "Captura de tela real da loja online Pizzaria Capricho mostrando o cardápio artesanal e a montagem de Pizza Meia a Meia",
    imageCaption: "pizzaria-capricho.vercel.app · Print real de produção",
    liveUrl: "https://pizzaria-capricho.vercel.app",
    liveLabel: "Abrir site em produção",
    privateNote: "Repositório privado (cliente real)",
    featuredSpan: "full",
  },
  {
    id: "project-car",
    indexLabel: "02 / FLAGSHIP",
    title: "ProjectCar",
    statusLabel: "Em desenvolvimento · MVP web em construção",
    statusTone: "wip",
    description:
      "Mapa hiperlocal de preços de combustíveis e pontos de recarga elétrica para Ubatuba, Caraguatatuba, São Sebastião e Ilhabela — combinando dados oficiais da ANP, Open Charge Map e OpenStreetMap com atualização colaborativa.",
    highlights: [
      "Site de consulta pronto, ainda não publicado: mapa e lista sincronizados, filtros instantâneos, ficha do posto com calculadora Etanol × Gasolina e abertura sem internet.",
      "Banco PostGIS em produção no Supabase validado por polígonos oficiais do IBGE, com RLS, RPCs e pipelines automatizados de ingestão (ANP, OCM e OSM).",
      "Geocodificação auditada com prova de identidade (distinção de localização exata vs. aproximada, filtro municipal exato e validação por 23 testes SQL, 14 de ingestão e 38 do site).",
      "Privacidade e segurança desde o desenho: 6 ADRs, proteção contra GPS forjado com consenso de status EV e exclusão LGPD (delete-my-account) testada ponta a ponta em produção.",
    ],
    stack: [
      "Next.js",
      "TypeScript",
      "MapLibre GL",
      "PostgreSQL",
      "PostGIS",
      "Supabase",
      "Deno Edge Functions",
      "GitHub Actions",
    ],
    image: "/images/projects/projectcar.png",
    imageAlt:
      "Captura de tela real do protótipo interativo do ProjectCar exibindo seleção de veículo, combustíveis e conectores elétricos",
    imageCaption: "ProjectCar · Protótipo interativo UX & Fase 1 PostGIS",
    privateNote: "Fase 1 validada no Supabase Cloud · Repositório privado",
    featuredSpan: "half",
  },
  {
    id: "carafood",
    indexLabel: "03 / FLAGSHIP",
    title: "CaráFood (Caraguá FoodTech)",
    statusLabel: "Projeto em Equipe · APS II",
    statusTone: "team",
    roleCallout:
      "Meu papel na equipe: Engenharia de Dados, Back-End & Curadoria Territorial.",
    description:
      "Plataforma gastronômica hiperlocal cobrindo os 53 bairros de Caraguatatuba, nascida a partir do meu MVP inicial Prato Cheio e evoluída em equipe para monorepo completo com busca territorial, avaliação por tiers e painel de gestão.",
    highlights: [
      "Estruturação territorial dos 53 bairros e pipelines de dados gastronômicos integrados ao backend FastAPI + PostGIS.",
      "Evolução documentada a partir do MVP individual Prato Cheio com foco em acessibilidade e performance.",
    ],
    stack: [
      "Next.js",
      "TypeScript",
      "FastAPI",
      "Python",
      "PostgreSQL / PostGIS",
      "Tailwind CSS",
      "Docker",
    ],
    image: "/images/projects/carafood.png",
    imageAlt:
      "Captura de tela real do CaráFood em produção mostrando busca por pratos e filtro pelos 53 bairros de Caraguatatuba",
    imageCaption: "carafood.vercel.app · Print real em produção",
    liveUrl: "https://carafood.vercel.app",
    liveLabel: "Ver ao vivo",
    repoUrl: "https://github.com/GaboBiroo/caragua-foodtech-mono",
    repoLabel: "Código no GitHub",
    featuredSpan: "half",
  },
];

/* Estrutura pronta para crescer pela sincronização automática: basta adicionar novos itens aqui. */
export const SMALL_PROJECTS_DATA: SmallProject[] = [
  {
    id: "pixel-cat-pet",
    title: "GatoMatz",
    slug: "pixel-cat-pet",
    badge: "Desktop Windows · Python + Blender 3D",
    category: "Desktop Windows",
    year: "Dez/2026",
    summary:
      "Companheiro desktop nativo para Windows em 3D realista (Blender Cycles) a até 144 FPS, que reage à gravidade, pula em cima das janelas abertas, caça o cursor, come no potinho, busca a bolinha, corre atrás do laser e faz companhia enquanto você digita.",
    description:
      "Aplicativo desktop leve e autônomo desenvolvido em Python com Tkinter, Pillow e chamadas diretas às Win32 APIs, equipado com sprites 3D de um gato Maine Coon modelado e renderizado no Blender 5.3 (Cycles HIP). Inclui 35 animações principais, 48 clipes de transição contínua, sons próprios, rotina por horário, lembrete de pausa, física de arraste (balanço, arremesso, batida na borda e queda de pé), 8 ícones de reação em 3D, colar prateado com física gravitacional, balões suavizados, menu escuro próprio, ícone 3D na bandeja e fluidez configurável de 24 a 144 FPS. Distribuído como um único GatoMatz.exe, que roda sem instalar nada.",
    metrics: [
      { value: "~12k linhas", label: "Python + pipeline 3D" },
      { value: "83 clipes 3D", label: "35 animações + 48 transições" },
      { value: "24–144 FPS", label: "Fluidez configurável (Cycles)" },
      { value: "89 testes", label: "2.956 linhas automatizadas" },
    ],
    highlights: [
      "Escultura, pelagem direcional e rig articulado no Blender 5.3 (Cycles HIP) gerando 7.454 quadros únicos em pacotes WebP RGBA.",
      "Sistema contínuo de transições 3D entre posturas (sentar, levantar, deitar, virar e queda ao soltar), com 8 ícones 3D e balões suavizados.",
      "Física de arraste a 144 FPS e detecção em tempo real das janelas abertas, dos ícones e dos programas encaixados na barra de tarefas via Win32, lendo só a posição das janelas e sem roubar o foco.",
      "Companhia ao digitar: sobe na janela em uso ou espera num canto quando taparia o texto, lendo só a posição do cursor de texto, nunca as teclas nem o conteúdo.",
      "Comida, bolinha e laser: ele come e se lambe, traz a bolinha na boca e corre atrás do ponto vermelho até dar o bote, com miado e ronronar que podem ser desligados.",
    ],
    stack: [
      "Python",
      "Blender 3D / Cycles",
      "Tkinter & Pillow",
      "Win32 APIs",
      "Testes Automatizados",
    ],
    previewId: "pixel-cat",
    repoUrl: "https://github.com/matheusvicente-dev/gatomatz",
  },
  {
    id: "taskbar-media-player",
    title: "Taskbar Media Player",
    slug: "taskbar-media-player",
    badge: "Desktop Windows · PyQt6",
    category: "Desktop Windows",
    year: "Dez/2026",
    summary:
      "Mini-player que vive dentro da barra de tarefas do Windows 11, com o visual dos botões nativos, encolhe sozinho para não cobrir os ícones e, quando fechado, continua a um clique na bandeja.",
    description:
      "Mini-player desktop em Python e PyQt6 pensado para controlar YouTube Music e sessões de mídia do Windows (GSMTC) sem roubar o foco das janelas abertas. A janela é filha da própria barra: desliza e se esconde junto com ela. A posição real de cada ícone vem da UI Automation, e o indicador embaixo da capa pulsa com o áudio do sistema via WASAPI. Ao fechar, o ícone fica na bandeja para chamar o player de volta, e as preferências são gravadas de forma atômica para resistir a um desligamento no meio da gravação.",
    metrics: [
      { value: "~3.4k linhas", label: "7 módulos Python" },
      { value: "60 testes", label: "Encaixe, abertura e interface" },
      { value: "GSMTC + WASAPI", label: "Mídia & pulso ao vivo" },
      { value: "Tema do Windows", label: "Claro, escuro e cor de destaque" },
    ],
    highlights: [
      "Janela PyQt6 embutida como filha da barra de tarefas via Win32 APIs, com vigia que reencaixa o player sozinho se ele sair da barra ou se a taskbar reiniciar.",
      "Detecção dos ícones por UI Automation em thread separada: o player encolhe na hora quando um botão se aproxima.",
      "Abertura do YouTube Music escondido na bandeja em cerca de 35 ms, com monitor de áudio em tempo real (audio_pulse.py).",
      "Fechado, o player volta pelo ícone da bandeja, pelo atalho ou sozinho quando o YouTube Music abre.",
    ],
    stack: ["Python", "PyQt6", "Win32 APIs", "UI Automation", "GSMTC", "WASAPI"],
    previewId: "taskbar-media",
    repoUrl: "https://github.com/matheusvicente-dev/taskbar-media-player",
  },
];

export const CAPABILITIES_DATA: CapabilityGroup[] = [
  {
    number: "01",
    title: "Fullstack TypeScript",
    note: "Interfaces responsivas, fluxos complexos de estado e aplicações SSR/SPA rápidas.",
    tools: [
      { name: "TypeScript", color: "#3178C6" },
      { name: "React 19", color: "#087EA4" },
      { name: "Next.js", color: "#23251D" },
      { name: "TanStack Start", color: "#1B6B5C" },
      { name: "TanStack Router & Query", color: "#E09100" },
      { name: "Tailwind CSS v4", color: "#0284C7" },
      { name: "Vite", color: "#C98000" },
    ],
  },
  {
    number: "02",
    title: "Backend & Dados",
    note: "Regras de negócio direto no banco, consultas geoespaciais e pipelines de ingestão.",
    tools: [
      { name: "Supabase", color: "#1B6B5C" },
      { name: "PostgreSQL", color: "#336791" },
      { name: "PostGIS", color: "#2E7D32" },
      { name: "PLpgSQL", color: "#23251D" },
      { name: "RLS & RPCs", color: "#C98000" },
      { name: "Edge Functions", color: "#4D4F46" },
      { name: "FastAPI", color: "#009688" },
    ],
  },
  {
    number: "03",
    title: "Python & Desktop",
    note: "Utilitários nativos para Windows, integração com barra de tarefas, áudio e redes.",
    tools: [
      { name: "Python", color: "#3776AB" },
      { name: "Blender 3D / Cycles", color: "#E87D0D" },
      { name: "PyQt6", color: "#1B6B5C" },
      { name: "Tkinter & Pillow", color: "#E09100" },
      { name: "Win32 APIs", color: "#23251D" },
      { name: "WASAPI & GSMTC", color: "#8C592B" },
      { name: "Sockets TCP/UDP", color: "#4D4F46" },
    ],
  },
  {
    number: "04",
    title: "Segurança & Ops",
    note: "Testes práticos contra fraudes de preço, RLS auditado, CI e backups automatizados.",
    tools: [
      { name: "AppSec & LGPD", color: "#B34E2E" },
      { name: "Auditoria Adversarial", color: "#23251D" },
      { name: "Docker", color: "#0B72B9" },
      { name: "GitHub Actions", color: "#4D4F46" },
      { name: "Vitest", color: "#6E9F18" },
      { name: "Vercel", color: "#23251D" },
    ],
  },
];

export const TIMELINE_DATA: TimelineEntry[] = [
  {
    period: "Dez/2026",
    title: "Análise e Desenvolvimento de Sistemas (ADS)",
    detail: "Centro Universitário Módulo — Recém-formado",
  },
  {
    period: "Ago/25 – Set/26",
    title: "Hospital Regional do Litoral Norte - ISG",
    detail: "Ex-Jovem Aprendiz · Comunicação, RH e TI",
  },
];

export const LANGUAGES_DATA: LanguageEntry[] = [
  { name: "Português", level: "Nativo" },
  { name: "Inglês", level: "Intermediário" },
  { name: "Italiano", level: "Intermediário" },
  { name: "Espanhol", level: "Básico" },
];

export const CERTIFICATIONS_DATA: CertificationEntry[] = [
  { title: "Administrando Banco de Dados", issuer: "Fundação Bradesco (15h)" },
  { title: "HTML, CSS e JavaScript", issuer: "Fundação Bradesco (2h)" },
  { title: "Temas Transversais", issuer: "Cruzeiro do Sul (40h)" },
];
