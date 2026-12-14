# Portfólio Profissional — Matheus Vicente

Portfólio web em Next.js 16 construído com a direção visual **Mesa de Trabalho** (papel aveia `#EEEFE9`, superfícies `#FCFCFA`, bordas táteis e pasta física interativa para projetos menores).

## Destaques

- **Projetos Principais com Capturas Reais:** **Pizzaria Capricho**, **ProjectCar** e **CaráFood**, com visualização ampliável e fichas técnicas reais.
- **Pasta Interativa de Pequenos Projetos & Feitos (`SmallProjectsFolder`):** Pasta amarela-kraft com janela exploradora (`?pasta=feitos`), filtro por categoria, busca, alternância Grade/Lista e ficha detalhada de **Gatinho Pixel** e **Taskbar Media Player**.
- **Fonte Única de Dados (`src/data/portfolioData.ts`):** Bio, trajetória, capacidades técnicas, projetos flagships e pequenos projetos centralizados e fáceis de sincronizar.
- **Acessibilidade e Segurança:** Sem formulário simulado, sem e-mail pessoal exposto, suporte a `prefers-reduced-motion`, foco visível, `robots.ts`, `sitemap.ts` e security headers em `next.config.ts`.

## Stack

- **Framework:** Next.js 16 (App Router) + React 19
- **Linguagem:** TypeScript
- **Estilização:** Tailwind CSS v4 (`@theme inline`)
- **Tipografia:** Bricolage Grotesque, Instrument Sans e JetBrains Mono (`next/font/google`)
- **Ícones:** Lucide React + SVGs customizados em `src/components/Icons.tsx`

## Estrutura

```text
meuportifolio/
├── docs/
│   └── DESIGN_SYSTEM_RULES.md   # Regras do Design System (Figma MCP)
├── public/
│   └── images/projects/         # Capturas reais dos projetos flagships
├── src/
│   ├── app/
│   │   ├── globals.css          # Tokens Mesa de Trabalho & @theme inline
│   │   ├── layout.tsx           # Fontes Google, SEO e skip-link
│   │   ├── page.tsx             # Composição das seções
│   │   ├── robots.ts
│   │   └── sitemap.ts
│   ├── components/
│   │   ├── Navbar.tsx
│   │   ├── HeroSection.tsx
│   │   ├── ProjectsSection.tsx
│   │   ├── SmallProjectsFolder.tsx
│   │   ├── TechStackSection.tsx
│   │   ├── AboutSection.tsx
│   │   ├── ContactSection.tsx
│   │   ├── Footer.tsx
│   │   └── Icons.tsx
│   └── data/
│       └── portfolioData.ts     # Fonte única de dados
├── next.config.ts
└── package.json
```

## Autor

**Matheus Vicente dos Santos Pinto**
- LinkedIn: [matheus-vicente-dos-santos-pinto](https://www.linkedin.com/in/matheus-vicente-dos-santos-pinto/)
- GitHub: [@matheusvicente-dev](https://github.com/matheusvicente-dev)
- Formação: Análise e Desenvolvimento de Sistemas (ADS) — Centro Universitário Módulo
