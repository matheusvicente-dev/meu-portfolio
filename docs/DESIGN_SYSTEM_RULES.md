# Design System Rules — Matheus Vicente Portfolio (`Direção C: Mesa de Trabalho`)

> Documento de referência para integração Figma MCP e manutenção do sistema de design em `meuportifolio`.

---

## 1. Token Definitions

Os tokens residem em `src/app/globals.css` usando CSS Custom Properties em `:root` mapeadas para o Tailwind CSS v4 via `@theme inline` (sem Style Dictionary ou arquivo de config separado).

```css
/* src/app/globals.css */
@import "tailwindcss";

@theme inline {
  --font-display: var(--font-bricolage), ui-sans-serif, system-ui, sans-serif;
  --font-sans: var(--font-instrument), ui-sans-serif, system-ui, sans-serif;
  --font-mono: var(--font-jetbrains), ui-monospace, SFMono-Regular, monospace;

  --color-canvas: var(--bg-canvas);
  --color-surface: var(--bg-surface);
  --color-surface-soft: var(--bg-surface-soft);
  --color-folder: var(--bg-folder);
  --color-folder-tab: var(--bg-folder-tab);
  --color-inverse: var(--bg-inverse);
  --color-ink: var(--ink-primary);
  --color-ink-secondary: var(--ink-secondary);
  --color-ink-muted: var(--ink-muted);
  --color-accent: var(--accent-primary);
  --color-accent-hover: var(--accent-hover);
  --color-teal: var(--accent-secondary);
  --color-border-ink: var(--border-ink);
  --color-border-soft: var(--border-soft);
}
```

### Paleta Oficial
| Token | Hex | Uso |
|---|---|---|
| `--bg-canvas` (`bg-canvas`) | `#eeefe9` | Fundo principal da página (papel aveia) |
| `--bg-surface` (`bg-surface`) | `#fcfcfa` | Cartões, vitrine e janela exploradora |
| `--bg-surface-soft` (`bg-surface-soft`) | `#e3e5dc` | Fundos auxiliares e tags de stack |
| `--bg-folder` (`bg-folder`) | `#f3d37a` | Bolso frontal da Pasta Kraft e destaque |
| `--bg-folder-tab` (`bg-folder-tab`) | `#e6bf5a` | Aba e costas da Pasta Kraft |
| `--bg-inverse` (`bg-inverse`) | `#23251d` | Faixa de fechamento (`#contato` + `Footer`) |
| `--ink-primary` (`text-ink`) | `#23251d` | Texto principal e bordas táteis |
| `--ink-secondary` (`text-ink-secondary`) | `#4d4f46` | Corpo de texto e subtítulos |
| `--ink-muted` (`text-ink-muted`) | `#5c5f54` | Metadados e datas |
| `--accent-primary` (`bg-accent`) | `#e09100` | CTA primário (sempre com texto `#23251d`) |
| `--accent-secondary` (`text-teal`) | `#1b6b5c` | Kickers, links de destaque e foco (`:focus-visible`) |
| `--border-soft` (`border-border-soft`) | `#c6c9be` | Bordas sutis de `1px` / `1.5px` |

### Sombras Táteis (Zero Blur)
- `.shadow-tactile-sm`: `2px 2px 0 #23251d`
- `.shadow-tactile-md`: `3px 3px 0 #23251d`
- `.shadow-tactile-lg`: `5px 5px 0 #23251d`

---

## 2. Component Library

Componentes organizados em `src/components/`:
- **Server Components (sem estado):**
  - `src/components/TechStackSection.tsx` — Caixa de Ferramentas em 4 blocos.
  - `src/components/AboutSection.tsx` — Narrativa, linha do tempo, idiomas e certificações.
  - `src/components/ContactSection.tsx` — Fechamento direto via LinkedIn e GitHub (sem formulário fake nem e-mail exposto).
  - `src/components/Icons.tsx` — `GithubIcon`, `LinkedinIcon`, `FolderMarkIcon`.
- **Client Components (`"use client"`):**
  - `src/components/Navbar.tsx` — Barra fixa (`60px`), monograma `MV`, scroll-spy e menu mobile.
  - `src/components/HeroSection.tsx` — Hero 2 colunas com print real do flagship principal e atalho para a pasta.
  - `src/components/ProjectsSection.tsx` — Grade de flagships com `next/image` + modal lightbox de ampliação + slot da pasta.
  - `src/components/SmallProjectsFolder.tsx` — Pasta física amarela-kraft e diálogo explorador (`?pasta=feitos`, Grade/Lista, filtro, busca e ficha técnica).
  - `src/components/Footer.tsx` — Colophon e botão acessível de voltar ao topo.

---

## 3. Frameworks & Libraries

- **Next.js `^16.5.1` (App Router)** + **React `19.2.8`** + **TypeScript `^5`** (`strict: true`, alias `@/*` → `./src/*`)
- **Tailwind CSS `^4`** + `@tailwindcss/postcss`
- **Lucide React `^1.34.0`**
- **ESLint `^9`** + `eslint-config-next ^16.5.1`

---

## 4. Asset Management

- Capturas reais de produção ficam em `public/images/projects/`:
  - `pizzaria-capricho.png`
  - `projectcar.png`
  - `carafood.png`
- Todas as imagens usam `next/image` com `fill`, `sizes` responsivos, `object-cover object-top` e `alt` descritivo.
- `next.config.ts` habilita `images: { formats: ["image/avif", "image/webp"] }` e headers de segurança (`X-Content-Type-Options`, `Referrer-Policy`, `X-Frame-Options`, `Permissions-Policy`).

---

## 5. Icon System

- Ícones funcionais vêm de `lucide-react` (`ArrowRight`, `ArrowUpRight`, `ArrowLeft`, `ArrowUp`, `Menu`, `X`, `Search`, `Maximize2`), sempre com `aria-hidden="true"` quando acompanhados de texto ou `aria-label` no `<button>`/`<a>` pai.
- Marcas sociais e ícone de pasta ficam em `src/components/Icons.tsx` (`GithubIcon`, `LinkedinIcon`, `FolderMarkIcon`) com `aria-hidden="true"`.

---

## 6. Styling Approach

- **Tailwind CSS v4 CSS-first** (`globals.css`) com tema **claro único** (`color-scheme: light`).
- **Regras estritas de craft:**
  - Nunca usar `transition-all`; especificar `transition-colors` ou `transition-transform`.
  - Nunca usar `backdrop-blur`, gradientes em texto ou bolinhas de janela macOS.
  - Sempre usar `<button type="button">` para ações (nunca `<div onClick>`).
  - Respeitar `@media (prefers-reduced-motion: reduce)` em `globals.css`.
- **Breakpoints:** Mobile-first (`< 640px`, `sm: >= 640px`, `md: >= 768px`, `lg: >= 1024px`, `xl: >= 1280px`) dentro de container máximo `max-w-[1200px]`.

---

## 7. Project Structure

```text
meuportifolio\
├── docs/DESIGN_SYSTEM_RULES.md
├── public/images/projects/{pizzaria-capricho.png,projectcar.png,carafood.png}
├── src/
│   ├── app/{globals.css,layout.tsx,page.tsx,robots.ts,sitemap.ts,favicon.ico}
│   ├── components/{AboutSection,ContactSection,Footer,HeroSection,Icons,Navbar,ProjectsSection,SmallProjectsFolder,TechStackSection}.tsx
│   └── data/portfolioData.ts
├── CLAUDE.md / AGENTS.md / README.md
└── next.config.ts / package.json / tsconfig.json / eslint.config.mjs
```
