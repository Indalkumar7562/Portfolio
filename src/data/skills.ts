export interface SkillItem {
  name: string;
  category: 'Frontend' | 'Backend' | 'Database' | 'UI/UX' | 'Tools';
  highlight?: boolean;
  proficiencyNote?: string; // Editable note / level
  description: string;
  iconName: string;
}

export interface SkillCategory {
  id: string;
  name: string;
  description: string;
  icon: string;
  skills: SkillItem[];
}

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: "frontend",
    name: "Frontend Engineering",
    description: "Building responsive, accessible, component-driven client architectures with strict type safety and fluid interactions.",
    icon: "Layout",
    skills: [
      {
        name: "React.js",
        category: "Frontend",
        highlight: true,
        proficiencyNote: "Core Production Library (Hooks, Context, Virtual DOM)",
        description: "Declarative component lifecycles, reusable design tokens, memoization, custom hooks, and modern ecosystem patterns.",
        iconName: "Atom"
      },
      {
        name: "TypeScript",
        category: "Frontend",
        highlight: true,
        // EDITABLE: Adjust your proficiency note here as needed
        proficiencyNote: "Active Focus & Type-Safe Architecture",
        description: "Strict typing, interfaces, generic component contracts, and compile-time correctness across complex application state.",
        iconName: "FileCode2"
      },
      {
        name: "JavaScript (ES6+)",
        category: "Frontend",
        highlight: true,
        proficiencyNote: "Deep Language Fundamentals",
        description: "Asynchronous workflows, Event Loop, Closures, DOM APIs, Promises, and modern ECMAScript specifications.",
        iconName: "Code2"
      },
      {
        name: "Tailwind CSS",
        category: "Frontend",
        highlight: true,
        proficiencyNote: "Utility-First Design Systems",
        description: "Rapid design system tokenization, dark mode orchestration, responsive breakpoints, and custom plugin styling.",
        iconName: "Palette"
      },
      {
        name: "HTML5",
        category: "Frontend",
        proficiencyNote: "Semantic Structure & A11y",
        description: "Semantic elements, ARIA attributes, document structure, accessibility landmarks, and search indexing compliance.",
        iconName: "Globe"
      },
      {
        name: "CSS3",
        category: "Frontend",
        proficiencyNote: "Layouts & Micro-Animations",
        description: "Flexbox, CSS Grid, custom properties (CSS variables), keyframe animations, and cross-browser rendering.",
        iconName: "Sparkles"
      }
    ]
  },
  {
    id: "uiux",
    name: "UI / UX & Product Design",
    description: "Bridging product empathy with frontend execution: user research, wireframing, component tokens, and ergonomic interfaces.",
    icon: "Figma",
    skills: [
      {
        name: "Figma",
        category: "UI/UX",
        highlight: true,
        // EDITABLE: Adjust your Figma proficiency note here as needed
        proficiencyNote: "UI Layouts, Wireframes & Component Specs",
        description: "Auto-layout exploration, responsive screen variants, design token handoff, low-fidelity wireframing, and interactive mocks.",
        iconName: "Figma"
      },
      {
        name: "Wireframing",
        category: "UI/UX",
        highlight: true,
        proficiencyNote: "Information Architecture",
        description: "Low-to-mid fidelity structural blueprints focusing on user task flows, content hierarchy, and interaction clarity.",
        iconName: "Grid"
      },
      {
        name: "Prototyping",
        category: "UI/UX",
        proficiencyNote: "Interactive Validation",
        description: "Clickable flows and state-transition models to validate product decisions prior to full engineering cycles.",
        iconName: "PlayCircle"
      },
      {
        name: "Responsive Design",
        category: "UI/UX",
        proficiencyNote: "Fluid Spatial Systems",
        description: "Adaptive multi-screen layouts spanning ultra-wide desktop monitors, laptops, tablets, and compact mobile viewports.",
        iconName: "Smartphone"
      },
      {
        name: "User-Centered Design",
        category: "UI/UX",
        highlight: true,
        proficiencyNote: "UX Research & Empathy",
        description: "Empathy mapping, user journey discovery, friction-point diagnosis, cognitive load reduction, and usability testing.",
        iconName: "Users"
      }
    ]
  },
  {
    id: "backend",
    name: "Backend & API Architecture",
    description: "Designing resilient REST endpoints, authentication services, and middleware layers that power frontend clients.",
    icon: "Server",
    skills: [
      {
        name: "Node.js",
        category: "Backend",
        highlight: true,
        proficiencyNote: "Runtime & Non-Blocking I/O",
        description: "Event-driven microservices, file system processing, authentication token verification, and server runtime scripts.",
        iconName: "Terminal"
      },
      {
        name: "Express.js",
        category: "Backend",
        highlight: true,
        proficiencyNote: "Server Middleware & Routes",
        description: "Modular routing, CORS management, error handling middleware, body parsing, and RESTful service design.",
        iconName: "Layers"
      },
      {
        name: "REST APIs",
        category: "Backend",
        highlight: true,
        proficiencyNote: "Resource Modeling & Contract Design",
        description: "Clean endpoint conventions, HTTP status standards, pagination, input validation, and secure payload serialization.",
        iconName: "Cpu"
      }
    ]
  },
  {
    id: "database",
    name: "Databases & Data Modeling",
    description: "Designing structured schemas, relational entities, document models, and ORM query pipelines.",
    icon: "Database",
    skills: [
      {
        name: "MongoDB",
        category: "Database",
        highlight: true,
        proficiencyNote: "Document Store & Aggregation",
        description: "JSON-like document collections, Mongoose schema modeling, dynamic query indexing, and student profile schemas.",
        iconName: "Boxes"
      },
      {
        name: "PostgreSQL",
        category: "Database",
        highlight: true,
        proficiencyNote: "Relational Modeling & ACID",
        description: "Relational integrity, foreign keys, structured business entity design, and transaction consistency for ERP/CRM.",
        iconName: "Database"
      },
      {
        name: "Prisma",
        category: "Database",
        highlight: true,
        proficiencyNote: "Type-Safe ORM",
        description: "Declarative schema definitions, type-safe query generation, migration tooling, and automated client synchronization.",
        iconName: "Zap"
      },
      {
        name: "MySQL",
        category: "Database",
        proficiencyNote: "Relational Queries & Schemas",
        description: "Tabular schemas, joins, index optimization, and structured relational storage patterns.",
        iconName: "Table"
      }
    ]
  },
  {
    id: "tools",
    name: "Engineering Tools & Workflows",
    description: "Modern developer ergonomics, version control, API testing, and fast build tooling.",
    icon: "Wrench",
    skills: [
      {
        name: "Git & GitHub",
        category: "Tools",
        highlight: true,
        proficiencyNote: "Version Control & Collaboration",
        description: "Branching strategies, semantic commits, PR reviews, repository documentation, and CI/CD awareness.",
        iconName: "GitBranch"
      },
      {
        name: "Vite",
        category: "Tools",
        highlight: true,
        proficiencyNote: "Next-Gen Frontend Tooling",
        description: "Lightning-fast HMR, Rollup bundling, environment variable injection, and production build optimization.",
        iconName: "Zap"
      },
      {
        name: "VS Code",
        category: "Tools",
        proficiencyNote: "Configured Dev Environment",
        description: "Optimized workspace extensions, TypeScript linting, formatting rules, debugging pipelines, and snippet automation.",
        iconName: "Monitor"
      },
      {
        name: "Postman",
        category: "Tools",
        proficiencyNote: "API Testing & Verification",
        description: "Endpoint contract validation, payload mocking, authentication header inspection, and automated test collections.",
        iconName: "Send"
      }
    ]
  }
];
