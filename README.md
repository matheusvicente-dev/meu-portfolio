# 🚀 Portfólio Profissional — Matheus Vicente

> Portfólio moderno para Desenvolvedor Web Fullstack construído com **Next.js 16**, **React 19**, **Tailwind CSS v4** e **Framer Motion**, apresentando tema escuro refinado, bordas ultra arredondadas, micro-interações fluidas e um **emulador de terminal interativo**.

---

## 💻 Visual & Funcionalidades

- ⚡ **Emulador de Terminal Interativo:** Terminal executável direto no navegador que responde a comandos como `help`, `about`, `skills`, `projects`, `contact`, `sudo hire` e atalhos rápidos.
- 🎨 **Design System Escuro & Futurista:** Fundo com profundidade (`#07090e`), efeitos de vidro (*glassmorphism*), iluminação ambiente (*glow*) e bordas arredondadas (`rounded-3xl` e `rounded-full`).
- 📱 **100% Responsivo:** Adaptado com precisão para dispositivos móveis, tablets e telas widescreen.
- 🧩 **Bento Grid & Filtros Dinâmicos:** Seções de Sobre Mim, Habilidades e Projetos com categorização reativa em tempo real.
- 📬 **Formulário de Contato com Feedback em Tempo Real:** Validações com visual de terminal e celebração interativa com confetes (*canvas-confetti*).
- 📋 **Comandos Copiáveis em 1 Clique:** Copie comandos de terminal e endereço de email instantaneamente para o clipboard.

---

## 🛠️ Stack Tecnológica

- **Framework:** [Next.js 16 (App Router)](https://nextjs.org/)
- **Biblioteca UI:** [React 19](https://react.dev/)
- **Estilização:** [Tailwind CSS v4](https://tailwindcss.com/)
- **Linguagem:** [TypeScript](https://www.typescriptlang.org/)
- **Ícones:** [Lucide React](https://lucide.dev/) + Custom SVGs
- **Efeitos & Animações:** [Canvas Confetti](https://www.npmjs.com/package/canvas-confetti)

---

## 📁 Estrutura do Projeto

```text
meuportifolio/
├── public/                 # Assets estáticos
├── src/
│   ├── app/
│   │   ├── globals.css     # Estilos globais, tema dark, glow & scrollbars
│   │   ├── layout.tsx      # Metadados SEO, fontes Geist e estrutura raiz
│   │   └── page.tsx        # Página principal com todas as seções
│   ├── components/
│   │   ├── Navbar.tsx             # Barra de navegação flutuante
│   │   ├── HeroSection.tsx        # Seção de apresentação & hero
│   │   ├── TerminalSimulator.tsx  # Simulador de terminal interativo
│   │   ├── AboutSection.tsx       # Sobre mim & Bento Grid
│   │   ├── TechStackSection.tsx   # Habilidades categorizadas
│   │   ├── ProjectsSection.tsx    # Showcase de projetos
│   │   ├── ContactSection.tsx     # Formulário de contato terminal
│   │   ├── Footer.tsx             # Rodapé com status shell
│   │   └── Icons.tsx              # Componentes de ícones SVG customizados
│   └── data/
│       └── portfolioData.ts       # Dados centrais (Bio, Skills, Projetos, Comandos)
├── package.json
└── README.md
```

---

## 🚀 Como Executar Localmente

### 1. Clonar o repositório
```bash
git clone https://github.com/matheusvicente-dev/meu-portfolio.git
cd meu-portfolio
```

### 2. Instalar as dependências
```bash
npm install
```

### 3. Iniciar o servidor de desenvolvimento
```bash
npm run dev
```
Acesse [http://localhost:3000](http://localhost:3000) no seu navegador.

### 4. Gerar build de produção
```bash
npm run build
npm start
```

---

## 👤 Autor

**Matheus Vicente dos Santos Pinto**
- 💼 LinkedIn: [matheus-vicente-dos-santos-pinto](https://www.linkedin.com/in/matheus-vicente-dos-santos-pinto/)
- 🐙 GitHub: [@matheusvicente-dev](https://github.com/matheusvicente-dev)
- 📧 Email: [matheusvicenty4646@gmail.com](mailto:matheusvicenty4646@gmail.com)
- 🎓 Formação: Análise e Desenvolvimento de Sistemas (ADS)
- 🏥 Atuação: Hospital Regional do Litoral Norte - ISG

---

*Desenvolvido com foco em alta performance, código limpo e design moderno.*
