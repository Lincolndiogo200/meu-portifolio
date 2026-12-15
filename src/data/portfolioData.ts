import type {
  CefrLevel,
  EducationItem,
  ExperienceItem,
  HeroContent,
  Language,
  PortfolioProject,
  SkillGroup,
  SocialLinks,
  SpokenLanguage,
  UILabels,
} from '../types/portfolio';

export const socialLinks: SocialLinks = {
  linkedin: 'https://www.linkedin.com/in/lincoln-diogo-973801323/',
  github: 'https://github.com/Lincolndiogo200',
  email: 'dev.lincoln.diogo@gmail.com',
  phoneDisplay: '+55 (83) 99992-7369',
  whatsappUrl: 'https://wa.me/5583999927369',
  cvPath: {
    pt: `${import.meta.env.BASE_URL}cv/CV_Lincoln_PT.pdf`,
    en: `${import.meta.env.BASE_URL}cv/CV_Lincoln_EN.pdf`,
  },
};

export const heroContent: HeroContent = {
  name: 'Lincoln Diogo',
  avatarUrl: `${import.meta.env.BASE_URL}images/lincoln-avatar.jpg`,
  roleBadge: {
    pt: 'Engenheiro de Software @ Single Software',
    en: 'Software Engineer @ Single Software',
  },
  headline: {
    pt: 'Construindo interfaces escaláveis, reativas e sistemas de alta performance.',
    en: 'Building scalable, reactive interfaces and high-performance software systems.',
  },
  bio: {
    pt: 'Engenheiro de Software focado em arquitetura front-end moderna e desenvolvimento fullstack com React, TypeScript, Tailwind CSS, Vue/Nuxt e .NET — unindo código limpo, UX fluida e entregas de alto impacto.',
    en: 'Software Engineer focused on modern frontend architecture and fullstack engineering with React, TypeScript, Tailwind CSS, Vue/Nuxt, and .NET — combining clean code, fluid UX, and high-impact delivery.',
  },
  focusTitle: {
    pt: 'Foco Atual',
    en: 'Current Focus',
  },
  focusBody: {
    pt: 'Arquitetura front-end white-label em escala, integração prática de IA / LLMs em fluxos operacionais e internacionalização ponta a ponta (i18n).',
    en: 'Scalable white-label frontend architecture, practical AI / LLM workflow integration, and end-to-end internationalization (i18n).',
  },
  highlights: [
    {
      value: 'Unifacisa',
      label: {
        pt: 'Sistemas de Informação · Bacharelado',
        en: 'B.Sc. Information Systems',
      },
    },
    {
      value: 'PB, Brasil',
      label: {
        pt: 'Campina Grande · Remoto / Híbrido',
        en: 'Campina Grande · Remote / Hybrid',
      },
    },
  ],
};

export const skillGroups: SkillGroup[] = [
  {
    id: 'frontend',
    title: {
      pt: 'Frontend & UI',
      en: 'Frontend & UI',
    },
    skills: [
      { name: 'React', featured: true },
      { name: 'TypeScript', featured: true },
      { name: 'Tailwind CSS', featured: true },
      { name: 'Next.js' },
      { name: 'Vue.js 3' },
      { name: 'Nuxt.js' },
      { name: 'Pinia' },
      { name: 'PrimeVue' },
      { name: 'Vuetify' },
      { name: 'HTML5/CSS3' },
      { name: 'PWA' },
    ],
  },
  {
    id: 'backend',
    title: {
      pt: 'Backend & Bancos de Dados',
      en: 'Backend & Databases',
    },
    skills: [
      { name: 'Node.js', featured: true },
      { name: 'Express' },
      { name: 'Prisma' },
      { name: 'C#' },
      { name: '.NET / ASP.NET' },
      { name: 'PostgreSQL' },
      { name: 'SQL Server' },
      { name: 'MySQL' },
      { name: 'RESTful APIs' },
    ],
  },
  {
    id: 'tools',
    title: {
      pt: 'Ferramentas, IA & Práticas',
      en: 'Tools, AI & Practices',
    },
    skills: [
      { name: 'Git' },
      { name: 'Docker' },
      { name: 'AI / LLMs' },
      { name: 'i18n' },
      { name: 'Clean Code' },
      { name: 'Agile / Scrum' },
    ],
  },
];

/** Níveis do Quadro Europeu (CEFR): rótulo PT/EN e preenchimento proporcional da barra. */
const CEFR_LEVELS: Record<CefrLevel, { pt: string; en: string; percentage: number }> = {
  A1: { pt: 'Iniciante', en: 'Beginner', percentage: 17 },
  A2: { pt: 'Básico', en: 'Elementary', percentage: 33 },
  B1: { pt: 'Intermediário', en: 'Intermediate', percentage: 50 },
  B2: { pt: 'Intermediário avançado', en: 'Upper Intermediate', percentage: 67 },
  C1: { pt: 'Avançado', en: 'Advanced', percentage: 83 },
  C2: { pt: 'Proficiente', en: 'Proficient', percentage: 100 },
};

function cefrLevel(cefr: CefrLevel): Pick<SpokenLanguage, 'cefr' | 'level' | 'percentage'> {
  const { pt, en, percentage } = CEFR_LEVELS[cefr];
  return { cefr, level: { pt: `${cefr} · ${pt}`, en: `${cefr} · ${en}` }, percentage };
}

export const spokenLanguages: SpokenLanguage[] = [
  {
    id: 'pt',
    name: {
      pt: 'Português',
      en: 'Portuguese',
    },
    level: {
      pt: 'Nativo',
      en: 'Native',
    },
    percentage: 100,
    accent: 'emerald',
  },
  {
    id: 'en',
    name: {
      pt: 'Inglês',
      en: 'English',
    },
    // Para trocar o nível, mude só o 'B2' abaixo (ex.: 'C1'): selo e barra acompanham.
    ...cefrLevel('B2'),
    accent: 'sky',
  },
  {
    id: 'es',
    name: {
      pt: 'Espanhol',
      en: 'Spanish',
    },
    level: {
      pt: 'Básico',
      en: 'Basic',
    },
    percentage: 33,
    accent: 'sky',
  },
];

export const portfolioProjects: PortfolioProject[] = [
  {
    id: 'movefacil',
    title: {
      pt: 'MoveFácil — Gestão de Encomendas Intermunicipais',
      en: 'MoveFácil — Intercity Parcel Logistics Platform',
    },
    contextTag: {
      pt: 'Produto próprio · Em produção',
      en: 'Own product · In production',
    },
    status: {
      pt: 'Em uso por clientes reais',
      en: 'Used daily by real customers',
    },
    statusTone: 'live',
    isFeatured: true,
    categories: ['fullstack'],
    summary: {
      pt: 'Sistema que tirou do WhatsApp e das planilhas a operação de coletas, despachos e viagens de encomendas entre João Pessoa, Campina Grande, Patos e Sousa.',
      en: 'System that moved the pickup, dispatch and trip operation of a parcel carrier off WhatsApp and spreadsheets, across four cities in Paraíba, Brazil.',
    },
    description: {
      pt: 'A operação controlava coletas, despachos e viagens por mensagens e planilhas, sem histórico confiável. Construí o MoveFácil de ponta a ponta: um app web instalável (PWA) mobile-first para motoristas e atendentes, e um painel desktop para a gestão. Cada encomenda tem um histórico de status compartilhado entre as 4 unidades, do registro até a entrega, e o sistema roda em produção com clientes reais.',
      en: 'The carrier tracked pickups, dispatches and trips through chat messages and spreadsheets, with no reliable history. I built MoveFácil end to end: an installable mobile-first web app (PWA) for drivers and front-desk staff, plus a desktop dashboard for management. Every parcel has a status history shared across all four branches, from registration to delivery, and the system runs in production with real customers.',
    },
    deliverables: {
      pt: [
        'Registro de coletas externas e despachos na unidade, com atribuição de motoristas ou terceiros e definição de quem paga o frete.',
        'Saídas em lote entre unidades (viagens), rastreio da encomenda e histórico diário de movimentações.',
        'Recibos em PDF, relatório de coletas e notificações push e por e-mail para a equipe.',
        'API REST com autenticação por perfil (admin, equipe, motorista), validação com Zod e banco PostgreSQL via Prisma.',
        'Deploy com front na Vercel, API em VPS com Docker, ambiente de staging separado e CI no GitHub Actions.',
      ],
      en: [
        'Field pickups and in-branch dispatch registration, with driver / third-party assignment and freight payer selection.',
        'Batch departures between branches (trips), parcel tracking and a daily movement history.',
        'PDF receipts, pickup reports, and push and email notifications for the team.',
        'REST API with role-based auth (admin, staff, driver), Zod validation and PostgreSQL through Prisma.',
        'Front end on Vercel, API on a Docker VPS, a separate staging environment and GitHub Actions CI.',
      ],
    },
    technologies: ['React', 'TypeScript', 'Tailwind CSS', 'Node.js', 'Express', 'Prisma', 'PostgreSQL', 'Docker', 'PWA'],
    videoUrl: 'videos/movefacil.mp4',
  },
  {
    id: 'agende',
    title: {
      pt: 'Agendê — SaaS de Agendamentos White-Label',
      en: 'Agendê — White-Label Booking SaaS',
    },
    contextTag: {
      pt: 'Produto próprio · SaaS',
      en: 'Own product · SaaS',
    },
    status: {
      pt: 'Em desenvolvimento',
      en: 'In development',
    },
    statusTone: 'building',
    isFeatured: true,
    categories: ['fullstack'],
    summary: {
      pt: 'Agendamentos, atendimentos e caixa para salões, barbearias, manicures, lava-jatos, quadras e afins, com a marca de cada negócio.',
      en: 'Bookings, appointments and cash flow for salons, barbershops, nail studios, car washes, sports courts and similar businesses, each under its own brand.',
    },
    description: {
      pt: 'O banco não é "de barbearia": é um núcleo genérico de horário marcado (recurso, serviço com variações, plano e horário de funcionamento) e perfis de segmento que criam cada negócio já configurado. Cada prestador ganha uma página de agendamento com a própria marca, instalável como app no celular, e um painel para tocar a agenda do dia.',
      en: 'The data model is not tied to barbershops: it is a generic scheduling core (resource, service with variations, plan and opening hours) plus segment profiles that spin up each business pre-configured. Every provider gets a branded booking page that installs as a phone app, and a dashboard to run the day.',
    },
    deliverables: {
      pt: [
        'Backoffice para cadastrar prestadores em 3 etapas, checklist de ativação e convite enviado pelo WhatsApp do dono.',
        'Página pública de agendamento: serviço, variação, profissional, dia e horário; área do cliente para remarcar e cancelar.',
        'Motor de horários livres com testes automatizados e regras por prestador (intervalo, antecedência, janela, cancelamento).',
        'Agenda por profissional ou recurso com encaixes, bloqueios e lembretes prontos para enviar no WhatsApp.',
        'PWA por prestador com manifesto gerado pela API, QR code e cartaz A4 para divulgação.',
        'Monorepo com Turborepo e pnpm: API em Express 5, Prisma, esquemas Zod compartilhados entre front e back e CI.',
      ],
      en: [
        'Back office to onboard providers in 3 steps, with an activation checklist and an invite sent to the owner on WhatsApp.',
        'Public booking page: service, variation, professional, day and time; customer area to reschedule and cancel.',
        'Free-slot engine covered by automated tests, with per-provider rules (interval, lead time, booking window, cancellation).',
        'Calendar by professional or resource with walk-ins, blocks and ready-to-send WhatsApp reminders.',
        'Per-provider PWA with an API-generated manifest, QR code and printable A4 poster.',
        'Turborepo + pnpm monorepo: Express 5 API, Prisma, and Zod schemas shared by front end and back end, with CI.',
      ],
    },
    technologies: ['React', 'TypeScript', 'Tailwind CSS', 'Node.js', 'Express', 'Prisma', 'PostgreSQL', 'Docker', 'PWA'],
    videoUrl: 'videos/agende.mp4',
  },
  {
    id: 'trickle',
    title: {
      pt: 'Trickle — Controle Financeiro Pessoal',
      en: 'Trickle — Personal Finance Tracker',
    },
    contextTag: {
      pt: 'Projeto pessoal · Open Finance',
      en: 'Personal project · Open Finance',
    },
    status: {
      pt: 'Em uso no meu dia a dia',
      en: 'Used in my daily life',
    },
    statusTone: 'personal',
    isFeatured: true,
    categories: ['fullstack', 'ai-data'],
    summary: {
      pt: 'Veja pra onde seu dinheiro escorre: as transações dos bancos chegam sozinhas, se categorizam por regras e viram uma visão mensal de quanto foi gasto e quanto sobrou.',
      en: 'See where your money trickles away: bank transactions arrive automatically, get categorized by rules and turn into a monthly view of what was spent and what is left.',
    },
    description: {
      pt: 'Nasceu de uma dor minha: saber quanto gastei e com o quê sem abrir o app do banco nem planilha. O Trickle se conecta aos bancos via Open Finance (Pluggy), sincroniza as contas e o cartão automaticamente e separa o que é gasto de verdade do que é só transferência entre contas próprias. Roda self-hosted em Docker num Raspberry Pi.',
      en: 'It started from my own problem: knowing how much I spent and on what without opening a bank app or a spreadsheet. Trickle connects to banks through Open Finance (Pluggy), syncs accounts and credit cards automatically and separates real spending from transfers between my own accounts. It is self-hosted with Docker on a Raspberry Pi.',
    },
    deliverables: {
      pt: [
        'Sincronização automática de conta corrente e cartão (Nubank, Inter e outros bancos) via Pluggy.',
        'Categorização por regras e detecção de transferências entre contas próprias e pagamento de fatura.',
        'Visão mensal com gasto por categoria, sobra do mês e fatura do cartão separada.',
        'Compras avisadas na hora pelo Atalhos do iPhone (Apple Pay) e conciliadas com a transação real do banco.',
        'Espelhamento opcional para Google Sheets, notificações push e login com senha em Argon2.',
      ],
      en: [
        'Automatic sync of checking accounts and credit cards (Nubank, Inter and other banks) through Pluggy.',
        'Rule-based categorization and detection of transfers between own accounts and card bill payments.',
        'Monthly overview with spending by category, money left and a separate credit card bill.',
        'Purchases reported instantly from iPhone Shortcuts (Apple Pay) and reconciled with the real bank transaction.',
        'Optional mirroring to Google Sheets, push notifications and Argon2 password login.',
      ],
    },
    technologies: ['React', 'TypeScript', 'Tailwind CSS', 'Node.js', 'Express', 'PostgreSQL', 'Docker', 'PWA'],
    videoUrl: 'videos/trickle.mp4',
  },
  {
    id: 'whitelabel-ai-backoffice',
    title: {
      pt: 'Plataforma White-Label & AI Backoffice Chatbot',
      en: 'White-Label Platform & AI Backoffice Chatbot',
    },
    contextTag: {
      pt: 'Single Software · Produção',
      en: 'Single Software · Production',
    },
    categories: ['frontend', 'ai-data'],
    summary: {
      pt: 'Arquitetura front-end multi-marca de alta performance e Backoffice administrativo com Chatbot de IA integrado e suporte internacional (i18n).',
      en: 'High-performance multi-brand frontend architecture and administrative Backoffice featuring an integrated AI operator Chatbot and end-to-end i18n.',
    },
    description: {
      pt: 'Atuação no front-end do Backoffice administrativo (gestão, operação e relatórios) e das interfaces white-label para múltiplas marcas, incluindo a participação na idealização e no desenvolvimento de um assistente com IA para consultas e ações via linguagem natural.',
      en: 'Frontend work on the administrative Backoffice (management, operations, reporting) and multi-brand user interfaces, including contributing to the design and development of a natural-language AI assistant for operators.',
    },
    deliverables: {
      pt: [
        'Participação na idealização e no desenvolvimento de um Chatbot com IA integrado ao Backoffice para consultas contextuais e alterações via linguagem natural.',
        'Participação na internacionalização (i18n) do Backoffice para Inglês e Espanhol, preparando a plataforma para novos mercados.',
        'Componentização modular e reutilizável, alinhada aos padrões arquiteturais da plataforma.',
      ],
      en: [
        'Contributed to the design and development of an AI-powered Backoffice Chatbot for contextual queries and configuration changes via natural language.',
        'Contributed to internationalizing (i18n) the Backoffice for English and Spanish, preparing the platform for new markets.',
        'Modular, reusable components aligned with the platform\'s architectural standards.',
      ],
    },
    technologies: ['TypeScript', 'Tailwind CSS', 'Vue.js 3', 'Nuxt.js', 'Pinia', 'PrimeVue', 'Vuetify', 'AI / LLMs', 'i18n'],
    isEnterpriseCase: true,
  },
  {
    id: 'enterprise-edu-erp',
    title: {
      pt: 'Sistema Corporativo de Gestão Educacional & KPIs',
      en: 'Enterprise Educational Management & KPI Dashboards',
    },
    contextTag: {
      pt: 'SMN Tecnologia · Fullstack',
      en: 'SMN Information Tech · Fullstack',
    },
    categories: ['fullstack'],
    summary: {
      pt: 'Plataforma corporativa completa com portais de professores/alunos, controle de acesso, APIs REST de baixa latência e dashboards executivos.',
      en: 'Enterprise platform featuring faculty/student portals, access control, low-latency REST APIs, and executive KPI dashboards.',
    },
    description: {
      pt: 'Engenharia fullstack conectando interfaces intuitivas em TypeScript a serviços robustos em C# / ASP.NET e SQL Server com foco em performance e consistência.',
      en: 'Fullstack engineering connecting intuitive TypeScript interfaces to robust C# / ASP.NET and SQL Server services focused on throughput and data integrity.',
    },
    deliverables: {
      pt: [
        'Módulos completos de agendamento, controle de acesso, relatórios e portais acadêmicos.',
        'Otimização de APIs REST para integração contínua entre serviços com menor latência.',
        'Dashboards operacionais interativos para visualização clara de indicadores (KPIs).',
      ],
      en: [
        'Fullstack modules for scheduling, access control, reporting, and academic portals.',
        'High-throughput RESTful API optimization reducing inter-module processing latency.',
        'Interactive operational dashboards empowering stakeholders with clear KPI visualizations.',
      ],
    },
    technologies: ['TypeScript', 'C#', '.NET / ASP.NET', 'SQL Server', 'RESTful APIs', 'Git', 'Agile / Scrum'],
    isEnterpriseCase: true,
  },
  {
    id: 'aquaproduce-web',
    title: {
      pt: 'AquaProduce — Plataforma Institucional & Conversão',
      en: 'AquaProduce — High-Conversion Brand Experience',
    },
    contextTag: {
      pt: 'Freelance · Recife, PE',
      en: 'Freelance · Recife, PE',
    },
    categories: ['frontend'],
    summary: {
      pt: 'Landing page mobile-first de carregamento ultrarrápido com SEO técnico, acessibilidade e animações sutis voltadas à geração de clientes.',
      en: 'Ultra-fast mobile-first landing experience combining technical SEO, accessibility standards, and subtle animations to drive lead conversion.',
    },
    description: {
      pt: 'Projeto entregue de ponta a ponta priorizando Core Web Vitals, semântica HTML5 rigorosa e experiência fluida em qualquer dispositivo.',
      en: 'End-to-end frontend delivery prioritizing Core Web Vitals, semantic HTML5, and cross-browser responsiveness.',
    },
    deliverables: {
      pt: [
        'Arquitetura mobile-first responsiva com tempo de carregamento otimizado.',
        'Implementação de boas práticas de SEO técnico e padrões de acessibilidade.',
        'Micro-interações dinâmicas para destacar produtos e aumentar a conversão.',
      ],
      en: [
        'Responsive mobile-first layout optimized for fast load times.',
        'Technical SEO best practices and WCAG accessibility compliance.',
        'Dynamic micro-interactions boosting brand credibility and lead conversion.',
      ],
    },
    technologies: ['React', 'TypeScript', 'Tailwind CSS', 'HTML5/CSS3'],
    liveUrl: 'https://aquaproduce.com.br/',
  },
];

export const experienceItems: ExperienceItem[] = [
  {
    id: 'single-software',
    role: {
      pt: 'Engenheiro de Software',
      en: 'Software Engineer',
    },
    company: 'Single Software',
    period: {
      pt: 'Nov. 2025 – Presente',
      en: 'Nov. 2025 – Present',
    },
    location: 'Campina Grande, PB',
    highlights: {
      pt: [
        'Desenvolvimento e evolução do front-end de uma plataforma white-label para diferentes clientes e marcas, com Vue.js 3, Nuxt.js, TypeScript, Pinia e Tailwind CSS.',
        'Atuação principal no front-end do Backoffice administrativo (gestão, operação e relatórios) e também nas aplicações voltadas aos clientes finais.',
        'Participação na idealização e no desenvolvimento de um Chatbot com Inteligência Artificial integrado ao Backoffice, para consultas e alterações via linguagem natural.',
        'Participação na internacionalização (i18n) do Backoffice para Inglês e Espanhol, e evolução de componentes com PrimeVue e Vuetify.',
      ],
      en: [
        'Build and evolve the frontend of a white-label platform for multiple clients and brands using Vue.js 3, Nuxt.js, TypeScript, Pinia, and Tailwind CSS.',
        'Work mainly on the administrative Backoffice frontend (management, operations, reporting) and also on customer-facing applications.',
        'Contributed to the design and development of an AI-powered Chatbot integrated into the Backoffice for natural-language queries and changes.',
        'Contributed to internationalizing (i18n) the Backoffice for English and Spanish, and evolved components with PrimeVue and Vuetify.',
      ],
    },
    technologies: ['TypeScript', 'Tailwind CSS', 'Vue.js 3', 'Nuxt.js', 'Pinia', 'AI / LLMs', 'i18n'],
  },
  {
    id: 'smn-tecnologia',
    role: {
      pt: 'Estagiário → Desenvolvedor de Software',
      en: 'Intern → Software Developer',
    },
    company: 'SMN Tecnologia da Informação',
    period: {
      pt: 'Jan. 2025 – Nov. 2025',
      en: 'Jan. 2025 – Nov. 2025',
    },
    location: 'Campina Grande, PB',
    highlights: {
      pt: [
        'Estágio de jan. a out. de 2025, seguido do cargo de Software Developer de out. a nov. de 2025.',
        'Desenvolvimento full stack para sistema corporativo de gestão educacional (portais de professores/alunos, controle de acesso, agendamento e relatórios) com TypeScript, C#, .NET / ASP.NET e SQL Server.',
        'Projeto e otimização de APIs REST para integração contínua entre módulos, reduzindo latência e garantindo consistência de dados.',
        'Criação de dashboards operacionais interativos com foco em UX e visualização clara de KPIs.',
        'Atuação ativa em sprints ágeis, code reviews, refatoração contínua e Clean Code com Git.',
      ],
      en: [
        'Internship from Jan. to Oct. 2025, followed by the Software Developer role from Oct. to Nov. 2025.',
        'Engineered fullstack features for an enterprise educational management system using TypeScript, C#, .NET / ASP.NET, and SQL Server.',
        'Designed and optimized high-throughput RESTful APIs for inter-module integration, reducing internal processing latency.',
        'Created interactive operational dashboards and intuitive UX workflows for KPI visualization.',
        'Collaborated in agile sprints with peer code reviews, continuous refactoring, and Clean Code practices.',
      ],
    },
    technologies: ['TypeScript', 'C#', '.NET / ASP.NET', 'SQL Server', 'RESTful APIs', 'Git'],
  },
  {
    id: 'aquaproduce',
    role: {
      pt: 'Desenvolvedor Frontend (Freelancer)',
      en: 'Frontend Developer (Freelance)',
    },
    company: 'AquaProduce',
    period: {
      pt: 'Nov. 2024 – Jan. 2025',
      en: 'Nov. 2024 – Jan. 2025',
    },
    location: 'Recife, PE',
    highlights: {
      pt: [
        'Desenvolvimento de landing page moderna e responsiva para o setor de aquicultura, priorizando velocidade de carregamento e navegação mobile-first.',
        'Implementação de SEO técnico, padrões de acessibilidade e animações dinâmicas voltadas ao engajamento e conversão de clientes.',
      ],
      en: [
        'Built a modern, responsive mobile-first landing page for an aquaculture firm prioritizing fast load times and fluid navigation.',
        'Implemented technical SEO best practices, accessibility standards, and interactive animations driving user conversion.',
      ],
    },
    technologies: ['HTML5/CSS3', 'TypeScript', 'Tailwind CSS'],
  },
];

export const educationItems: EducationItem[] = [
  {
    id: 'unifacisa',
    degree: {
      pt: 'Bacharelado em Sistemas de Informação',
      en: 'Bachelor of Science in Information Systems',
    },
    institution: 'Unifacisa Centro Universitário',
    period: '2023 – 2027',
    location: 'Campina Grande, PB',
  },
  {
    id: 'ufcg',
    degree: {
      pt: 'Bacharelado em Engenharia Elétrica',
      en: "Bachelor's Coursework in Electrical Engineering",
    },
    institution: 'Universidade Federal de Campina Grande (UFCG)',
    period: '2019 – 2021',
    location: 'Campina Grande, PB',
  },
];

export const uiLabels: Record<Language, UILabels> = {
  pt: {
    nav: {
      about: 'Sobre',
      skills: 'Skills',
      projects: 'Projetos',
      experience: 'Experiência',
      contact: 'Contato',
      searchHint: 'Comandos',
      themeAria: 'Alternar tema claro ou escuro',
      langAria: 'Mudar idioma para Inglês',
    },
    hero: {
      downloadCv: 'Baixar CV (PDF)',
      copyEmail: 'Copiar E-mail',
      emailCopied: 'Copiado!',
    },
    skills: {
      sectionTitle: 'Skills & Idiomas',
      sectionSubtitle: 'Clique em uma tecnologia para filtrar os projetos relacionados abaixo.',
      techStackLabel: 'Domínio Técnico',
      languagesLabel: 'Proficiência em Idiomas',
      languagesFootnote:
        'Vivência diária com documentação técnica em inglês e participação na internacionalização (i18n) de produtos multi-idioma.',
      activeFilterHint: 'Filtro ativo',
    },
    projects: {
      sectionTitle: 'Projetos & Cases de Engenharia',
      sectionSubtitle: 'Produtos que eu construí de ponta a ponta e cases das empresas onde trabalhei. Clique para ver a explicação e o vídeo.',
      categories: {
        all: 'Todos',
        frontend: 'Frontend',
        fullstack: 'Fullstack',
        'ai-data': 'IA & Dados',
      },
      activeTechLabel: 'Tecnologia:',
      clearFilter: 'Limpar filtro',
      emptyState: 'Nenhum projeto encontrado para essa combinação de filtros.',
      resetAll: 'Mostrar todos os projetos',
      viewDetails: 'Ver detalhes',
      modalDeliverables: 'Principais Entregas & Arquitetura',
      modalTechStack: 'Tecnologias Utilizadas',
      modalRepoButton: 'Ver no GitHub',
      modalLiveButton: 'Abrir o site',
      modalVideoTitle: 'Demonstração em vídeo',
      modalEnterpriseNote: 'Case corporativo em produção (código proprietário)',
      closeModal: 'Fechar detalhes do projeto',
    },
    experience: {
      sectionTitle: 'Experiência & Formação',
      sectionSubtitle: 'Trajetória profissional e base acadêmica em engenharia e sistemas.',
      workHeading: 'Carreira Profissional',
      educationHeading: 'Formação Acadêmica',
    },
    contact: {
      badge: 'Disponível para conexões & oportunidades',
      heading: 'Vamos construir algo juntos?',
      subheading:
        'Entre em contato para oportunidades em engenharia front-end/fullstack, projetos ou networking.',
      whatsappButton: 'Chamar no WhatsApp',
    },
    commandPalette: {
      placeholder: 'Digite um comando ou busque seção, rede social, CV...',
      empty: 'Nenhum comando encontrado.',
      groups: {
        navigation: 'Navegação',
        social: 'Links & Currículo',
        preferences: 'Preferências',
      },
      actions: {
        openLinkedin: 'Abrir LinkedIn',
        openGithub: 'Abrir GitHub',
        downloadCv: 'Baixar Currículo (PDF)',
        copyEmail: 'Copiar endereço de e-mail',
        openWhatsapp: 'Conversar no WhatsApp',
        toggleTheme: 'Alternar tema (Dark / Light)',
        toggleLang: 'Mudar idioma para Inglês (EN)',
      },
      closeHint: 'ESC para fechar',
    },
  },
  en: {
    nav: {
      about: 'About',
      skills: 'Skills',
      projects: 'Projects',
      experience: 'Experience',
      contact: 'Contact',
      searchHint: 'Commands',
      themeAria: 'Toggle light or dark theme',
      langAria: 'Switch language to Portuguese',
    },
    hero: {
      downloadCv: 'Download CV (PDF)',
      copyEmail: 'Copy Email',
      emailCopied: 'Copied!',
    },
    skills: {
      sectionTitle: 'Skills & Languages',
      sectionSubtitle: 'Click any technology badge to filter the related projects below.',
      techStackLabel: 'Technical Mastery',
      languagesLabel: 'Language Proficiency',
      languagesFootnote:
        'Daily experience reading/writing technical documentation in English and contributing to i18n in multi-language products.',
      activeFilterHint: 'Active filter',
    },
    projects: {
      sectionTitle: 'Projects & Engineering Cases',
      sectionSubtitle: 'Products I built end to end, plus cases from the companies I worked at. Click one to see how it works and watch the demo.',
      categories: {
        all: 'All',
        frontend: 'Frontend',
        fullstack: 'Fullstack',
        'ai-data': 'AI & Data',
      },
      activeTechLabel: 'Technology:',
      clearFilter: 'Clear filter',
      emptyState: 'No projects match this filter combination.',
      resetAll: 'Show all projects',
      viewDetails: 'View details',
      modalDeliverables: 'Key Deliverables & Architecture',
      modalTechStack: 'Tech Stack',
      modalRepoButton: 'View on GitHub',
      modalLiveButton: 'Open live site',
      modalVideoTitle: 'Video walkthrough',
      modalEnterpriseNote: 'Production enterprise case study (proprietary codebase)',
      closeModal: 'Close project details',
    },
    experience: {
      sectionTitle: 'Experience & Education',
      sectionSubtitle: 'Professional software engineering track record and academic background.',
      workHeading: 'Professional Experience',
      educationHeading: 'Education',
    },
    contact: {
      badge: 'Open to opportunities & collaborations',
      heading: "Let's build something great together?",
      subheading:
        'Reach out for frontend/fullstack engineering roles, product collaborations, or networking.',
      whatsappButton: 'Message on WhatsApp',
    },
    commandPalette: {
      placeholder: 'Type a command or search sections, socials, resume...',
      empty: 'No matching commands.',
      groups: {
        navigation: 'Navigation',
        social: 'Links & Resume',
        preferences: 'Preferences',
      },
      actions: {
        openLinkedin: 'Open LinkedIn',
        openGithub: 'Open GitHub',
        downloadCv: 'Download Resume (PDF)',
        copyEmail: 'Copy email address',
        openWhatsapp: 'Message on WhatsApp',
        toggleTheme: 'Toggle theme (Dark / Light)',
        toggleLang: 'Switch language to Português (PT)',
      },
      closeHint: 'ESC to close',
    },
  },
};
