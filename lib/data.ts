import { SHOW_PROJECTS } from "@/lib/site";

// ─── Type Definitions ───

export interface StatCard {
  value: string;
  label: string;
  description: string;
}

export interface BreadthItem {
  label: string;
  description: string;
}

export interface ExperienceBullet {
  text: string;
  highlight?: string;
}

export interface ExperienceRole {
  title: string;
  period: string;
}

export interface ExperienceSection {
  heading: string;
  bullets: string[];
}

export interface Experience {
  company: string;
  period: string;
  location: string;
  clientLabel: string;
  clientFlag: string;
  role: string;
  /** Earlier titles at the same company, most recent first. `role` and
   *  `rolePeriod` describe the current one. */
  rolePeriod?: string;
  previousRoles?: ExperienceRole[];
  summary: string;
  bullets: string[];
  /** Grouped bullets; rendered after `bullets` when present. */
  sections?: ExperienceSection[];
  tags: string[];
}

export type SkillTier = "core" | "strong" | "know";

export interface SkillTag {
  name: string;
  tier: SkillTier;
}

export interface SkillGroup {
  title: string;
  tags: SkillTag[];
}

export interface SkillCategory {
  id: string;
  label: string;
  icon: string;
  groups: SkillGroup[];
  note: string;
}

export interface ContactLink {
  icon: string;
  label: string;
  value: string;
  href: string;
}

// ─── Data ───

// Root-relative, not bare fragments: from a /blog/* URL a bare "#about"
// resolves against the current path and breaks.
export const navLinks = [
  { label: "About", href: "/#about" },
  { label: "Experience", href: "/#experience" },
  ...(SHOW_PROJECTS ? [{ label: "Projects", href: "/projects" } as const] : []),
  { label: "Skills", href: "/#skills" },
  { label: "Blog", href: "/blog" },
  { label: "Handbook", href: "/handbook" },
] as const;

// A fifth, AI-project metric goes first in this list once a Phase 2 project
// has a measured result to show. Do not add one before then.
export const statCards: StatCard[] = [
  {
    value: "70+",
    label: "Features in 8 months",
    description:
      "Delivered to a European energy-market analytics platform, including 30+ charts",
  },
  {
    value: "40%",
    label: "Faster rendering",
    description:
      "Cut form load times on a Norwegian government platform used by thousands",
  },
  {
    value: "50%",
    label: "Faster dev onboarding",
    description:
      "New engineers shipped features in half the usual ramp-up time",
  },
  {
    value: "20%",
    label: "Higher user retention",
    description:
      "Swiss insurance portal redesign kept more customers through the funnel",
  },
];

export const breadthItems: BreadthItem[] = [
  {
    label: "AI & Agents",
    description:
      "Agentic development \u00B7 LLM integration \u00B7 Tool/function calling \u00B7 Prompt engineering",
  },
  {
    label: "Frontend Depth",
    description:
      "React \u00B7 Svelte 5 \u00B7 TypeScript \u00B7 Next.js",
  },
  {
    label: "Backend & APIs",
    description: "Node.js \u00B7 Express \u00B7 REST APIs \u00B7 GraphQL",
  },
  {
    label: "Data & Infrastructure",
    description: "PostgreSQL \u00B7 Prisma \u00B7 Docker \u00B7 CI/CD \u00B7 AWS",
  },
];

export const experiences: Experience[] = [
  {
    company: "CEFALO",
    period: "Nov 2022 \u2013 Present",
    location: "Dhaka, Bangladesh",
    clientFlag: "\u{1F1F3}\u{1F1F4}",
    clientLabel: "Norwegian clients",
    role: "Senior Software Engineer",
    rolePeriod: "Jan 2024 \u2013 Present",
    previousRoles: [
      { title: "Software Engineer", period: "Nov 2022 \u2013 Dec 2023" },
    ],
    summary:
      "Own the biomethane product end to end on a Svelte 5 / SvelteKit energy-market analytics platform, from requirements to dashboards, charts and the data layer behind them, delivered through an agentic AI development workflow. Before that, architected a government form-builder platform used across Norwegian municipalities.",
    bullets: [],
    sections: [
      {
        heading: "Agentic AI in delivery",
        bullets: [
          // "Introduced AI agent workflows to the team" bullet deliberately
          // absent: not confirmed. Add it only once it is.
          "Run an <strong>agentic development workflow</strong> day to day, taking Jira tickets to production with <strong>Claude Code and MCP integration</strong>: AI agents handle planning, code generation, test writing and first-pass review while I own architecture, final review and production quality",
        ],
      },
      {
        heading: "Energy-market analytics platform",
        bullets: [
          "<strong>Delivered 70+ features</strong>, owning the biomethane product\u2019s dashboards end to end and contributing across PPA and EAC",
          "<strong>Built 30+ ECharts data visualisations</strong> backed by TanStack Query and a Sanity-driven content layer, covering European biomethane, power PPA and renewable-certificate pricing",
          "<strong>Drove a migration</strong> from hand-written chart components to reusable JSON configurations, alongside permission-gated feature rollouts and shared UI component upgrades",
        ],
      },
      {
        heading: "Norwegian public sector",
        bullets: [
          "<strong>Architected</strong> a dynamic form-builder platform for Norwegian public sector clients, reducing form rendering latency by <strong>40%</strong>",
          "<strong>Introduced</strong> scalable Redux architecture and React best practices, cutting new-developer ramp-up time by <strong>50%</strong>",
          "<strong>Developed RESTful APIs</strong> with Node.js and integrated backend services",
        ],
      },
      {
        heading: "Leadership",
        bullets: [
          "<strong>Technical advisor</strong> across multiple teams, guiding architecture decisions and code quality",
        ],
      },
    ],
    tags: [
      "AI Agents",
      "LLM-assisted development",
      "TypeScript",
      "Svelte 5 / SvelteKit",
      "React",
      "Redux",
      "ECharts",
      "TanStack Query",
      "Sanity",
      "Node.js",
      "REST APIs",
    ],
  },
  {
    company: "SELISE",
    period: "Sep 2020 \u2013 Oct 2022",
    location: "Dhaka, Bangladesh",
    clientFlag: "\u{1F1E8}\u{1F1ED}",
    clientLabel: "Swiss enterprise",
    role: "Software Engineer",
    summary:
      "Built and scaled a customer-facing insurance portal for a Swiss enterprise client, improving both conversion and performance significantly.",
    bullets: [
      "<strong>Developed</strong> a customer-facing insurance platform using Angular \u2014 improved user retention and conversion by <strong>20%</strong>",
      "<strong>Built a component library</strong> ensuring UI consistency across multiple modules and simplifying development",
      "<strong>Refactored</strong> the frontend\u2013backend communication layer, reducing data-fetching issues by <strong>35%</strong>",
    ],
    tags: ["Angular", "TypeScript", "RxJS", "Material UI", "Agile"],
  },
  {
    company: "KINSHIP AI",
    period: "Dec 2017 \u2013 Aug 2020",
    location: "Remote",
    clientFlag: "\u{1F1FA}\u{1F1F8}",
    clientLabel: "US AI startup \u00B7 Remote",
    role: "Frontend Engineer",
    summary:
      "Built a pixel-perfect, WCAG-compliant React application for a US AI startup \u2014 fully remote from Dhaka, three years before remote became mainstream.",
    bullets: [
      "<strong>Built</strong> responsive, pixel-perfect UI with React \u2014 full <strong>WCAG accessibility compliance</strong> and cross-device compatibility",
      "<strong>Streamlined</strong> UI state management with Redux \u2014 <strong>25% decrease</strong> in frontend bugs and smoother interactions",
      "Collaborated asynchronously with US-based designers and backend developers across time zones",
    ],
    tags: ["React", "Redux", "JavaScript", "SCSS", "WCAG"],
  },
  {
    company: "SPONDON",
    period: "Sep 2016 \u2013 Nov 2017",
    location: "Dhaka, Bangladesh",
    clientFlag: "\u{1F30D}",
    clientLabel: "International clients",
    role: "Frontend Web Developer",
    summary:
      "Shipped 15+ responsive HTML5 templates with a 100% ThemeForest approval rate.",
    bullets: [],
    tags: [],
  },
];

export const skillCategories: SkillCategory[] = [
  // RAG, MCP, evals and Python get added here after the Phase 2 projects ship,
  // so each one has a project behind it.
  {
    id: "ai",
    label: "AI & Agents",
    icon: "\u{1F916}",
    groups: [
      {
        title: "Core",
        tags: [
          { name: "Agentic development workflow (Claude Code)", tier: "core" },
          { name: "LLM integration", tier: "core" },
          { name: "Tool / function calling", tier: "core" },
          { name: "Prompt engineering", tier: "core" },
          { name: "AI-assisted workflows", tier: "core" },
        ],
      },
      {
        title: "Design & prototyping",
        tags: [
          { name: "Figma", tier: "strong" },
          { name: "v0.dev", tier: "strong" },
          { name: "Zeplin", tier: "know" },
          { name: "Storybook", tier: "know" },
        ],
      },
      {
        title: "Project & process",
        tags: [
          { name: "Jira", tier: "strong" },
          { name: "Agile / Scrum", tier: "strong" },
          { name: "Technical documentation", tier: "strong" },
        ],
      },
    ],
    note: "Agents handle the first pass \u2014 planning, code, tests, review \u2014 and I own the architecture and what reaches production.",
  },
  {
    id: "frontend",
    label: "Frontend",
    icon: "\u269B\uFE0F",
    groups: [
      {
        title: "Core \u2014 daily tools, expert level",
        tags: [
          { name: "React", tier: "core" },
          { name: "TypeScript", tier: "core" },
          { name: "Next.js", tier: "core" },
          { name: "Svelte 5 / SvelteKit", tier: "core" },
          { name: "Redux", tier: "core" },
          { name: "TanStack Query", tier: "core" },
        ],
      },
      {
        title: "Strong \u2014 regular production use",
        tags: [
          { name: "Angular", tier: "strong" },
          { name: "ECharts", tier: "strong" },
          { name: "Sanity CMS", tier: "strong" },
          { name: "TailwindCSS", tier: "strong" },
          { name: "SCSS", tier: "strong" },
          { name: "Framer Motion", tier: "strong" },
          { name: "Material UI", tier: "strong" },
          { name: "Ant Design", tier: "strong" },
          { name: "JavaScript (ES2023+)", tier: "strong" },
          { name: "WCAG Accessibility", tier: "strong" },
          { name: "Performance Optimisation", tier: "strong" },
          { name: "Responsive Design", tier: "strong" },
        ],
      },
      {
        title: "Also know",
        tags: [
          { name: "HTML5 / CSS3", tier: "know" },
          { name: "Bootstrap", tier: "know" },
          { name: "Socket.IO", tier: "know" },
        ],
      },
    ],
    note: "Black = expert (9 years). Gray border = confident. Outline = working knowledge.",
  },
  {
    id: "backend",
    label: "Backend",
    icon: "\u{1F7E2}",
    groups: [
      {
        title: "Services & APIs \u2014 shipped to production",
        tags: [
          { name: "Node.js", tier: "core" },
          { name: "Express", tier: "core" },
          { name: "REST API design", tier: "strong" },
          { name: "GraphQL", tier: "strong" },
          { name: "NestJS", tier: "strong" },
        ],
      },
      {
        title: "Databases",
        tags: [
          { name: "PostgreSQL", tier: "strong" },
          { name: "Prisma ORM", tier: "strong" },
          { name: "MongoDB / NoSQL", tier: "know" },
        ],
      },
      {
        title: "Real-time",
        tags: [
          { name: "Socket.IO", tier: "strong" },
          { name: "WebSockets", tier: "know" },
        ],
      },
    ],
    note: "I design and own backend services rather than just consuming them \u2014 API contracts, data models, and the reviews that keep both honest.",
  },
  {
    id: "devops",
    label: "DevOps",
    icon: "\u{1F433}",
    groups: [
      {
        title: "Version control & collaboration",
        tags: [
          { name: "Git", tier: "core" },
          { name: "GitHub", tier: "core" },
          { name: "Bitbucket", tier: "strong" },
          { name: "AWS", tier: "strong" },
        ],
      },
      {
        title: "Containers & CI/CD",
        tags: [
          { name: "Docker", tier: "strong" },
          { name: "CI/CD pipelines", tier: "strong" },
          { name: "GitHub Actions", tier: "know" },
          { name: "Vercel / Netlify", tier: "know" },
        ],
      },
      {
        title: "Build & quality",
        tags: [
          { name: "Vite", tier: "strong" },
          { name: "ESLint", tier: "strong" },
          { name: "Prettier", tier: "strong" },
          { name: "Unit Testing", tier: "strong" },
          { name: "Jest", tier: "know" },
        ],
      },
    ],
    note: "I set up the pipelines my own work ships through \u2014 Docker images, CI/CD, and deployments \u2014 rather than waiting on a platform team.",
  },
  {
    id: "soft",
    label: "Leadership",
    icon: "\u{1F91D}",
    groups: [
      {
        title: "Team & leadership",
        tags: [
          { name: "Full-stack architecture decisions", tier: "core" },
          { name: "Code review", tier: "core" },
          { name: "Technical mentoring", tier: "strong" },
          { name: "Remote team management", tier: "strong" },
        ],
      },
      {
        title: "Communication",
        tags: [
          { name: "Cross-timezone collaboration", tier: "strong" },
          { name: "Stakeholder communication", tier: "strong" },
          { name: "Technical documentation", tier: "strong" },
          { name: "English (professional)", tier: "know" },
        ],
      },
      {
        title: "Process",
        tags: [
          { name: "Agile / Scrum", tier: "strong" },
          { name: "Sprint planning", tier: "strong" },
          { name: "Technical interviews", tier: "know" },
        ],
      },
    ],
    note: "Led distributed teams across Norwegian and Swiss client projects \u2014 comfortable owning architectural decisions and communicating trade-offs to non-technical stakeholders.",
  },
];

export const contactLinks: ContactLink[] = [
  {
    icon: "\u2709\uFE0F",
    label: "Email",
    value: "salman.bd100@gmail.com",
    href: "mailto:salman.bd100@gmail.com",
  },
  {
    icon: "\u{1F4BC}",
    label: "LinkedIn",
    value: "linkedin.com/in/salmanbd",
    href: "https://linkedin.com/in/salmanbd",
  },
  {
    icon: "\u{1F419}",
    label: "GitHub",
    value: "github.com/salmanbd100",
    href: "https://github.com/salmanbd100",
  },
];

export const bestFitItems: string[] = [
  "AI Engineer \u00B7 Forward Deployed Engineer \u00B7 Applied AI roles",
  "Client-facing work taking AI from idea to production",
  "Products with real users, full-stack TypeScript",
  "Remote-first teams",
];
