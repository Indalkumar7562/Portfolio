export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  badge?: string;
  isPrimary?: boolean;
  description: string;
  technologies: string[];
  keyFeatures: string[];
  myContribution: string[];
  impact?: string;
  links: {
    github: string;
    liveDemo?: string;
  };
  metrics?: { label: string; value: string }[];
  previewType: 'unischolar' | 'erp' | 'ai-platform' | 'netflix';
}

export const PROJECTS: ProjectItem[] = [
  {
    id: "unischolar",
    title: "UniScholar – AI-Powered Universal Scholarship Platform",
    subtitle: "Centralized Discovery & Automated Eligibility Assessment",
    badge: "Primary Featured Project",
    isPrimary: true,
    description: "An AI-powered scholarship platform designed to simplify scholarship discovery and eligibility assessment for students.",
    technologies: [
      "React.js",
      "Tailwind CSS",
      "Node.js",
      "Express.js",
      "MongoDB",
      "REST APIs"
    ],
    keyFeatures: [
      "Scholarship eligibility prediction based on student profiles",
      "Comprehensive scholarship discovery with search and filters",
      "Guided recommendation workflow matching criteria",
      "Transparent rejection reason analysis to assist applicants",
      "Personalized student dashboard for tracking saved & applied scholarships",
      "Fully responsive, mobile-first interface optimized for speed"
    ],
    myContribution: [
      "Architected the frontend user experience in React.js with Tailwind CSS, establishing a clean information hierarchy for dense academic requirements.",
      "Engineered the eligibility matching workflow and rejection explanation interface, translating complex rules into digestible user feedback.",
      "Built resilient REST endpoints in Node.js/Express with MongoDB schema modeling for student profiles and scholarship listings.",
      "Conducted iterative usability improvements to reduce student onboarding friction."
    ],
    impact: "Reduced manual scholarship search time by approximately 70%.",
    metrics: [
      { label: "Search Efficiency", value: "~70% Faster" },
      { label: "Architecture", value: "MERN Stack" },
      { label: "Matching", value: "Rule & AI Based" },
      { label: "Status", value: "Production Deployed" }
    ],
    links: {
      github: "https://github.com/Indalkumar7562/UniScholar",
      liveDemo: "https://unischolar.vercel.app/"
    },
    previewType: 'unischolar'
  },
  {
    id: "mini-erp-crm",
    title: "Mini ERP + CRM Operations Portal",
    subtitle: "Enterprise Business Workflows & Customer Management",
    badge: "Full-Stack & Systems",
    isPrimary: false,
    description: "A centralized business operations platform designed to simplify customer management and operational workflows.",
    technologies: [
      "React.js",
      "TypeScript",
      "Node.js",
      "Express.js",
      "Prisma",
      "PostgreSQL"
    ],
    keyFeatures: [
      "Real-time operational dashboard with key performance metrics",
      "Comprehensive customer profile and interaction management",
      "Inventory tracking, challan logs, and stock movement records",
      "Dense, interactive data tables with sorting, filtering, and pagination",
      "Structured operational workflows for order processing and fulfillment",
      "Role-based access control (RBAC) ensuring data boundary integrity"
    ],
    myContribution: [
      "Designed relational schemas and type-safe data access models with Prisma ORM and PostgreSQL.",
      "Developed high-density React data grids and dashboard widgets designed for rapid data entry and operational oversight.",
      "Implemented strict TypeScript interfaces across the frontend and backend boundaries for zero runtime type surprises.",
      "Configured authenticated role checks protecting administrative actions and sensitive records."
    ],
    metrics: [
      { label: "Type Safety", value: "100% TypeScript" },
      { label: "Database", value: "PostgreSQL + Prisma" },
      { label: "Security", value: "Role-Based (RBAC)" },
      { label: "Data View", value: "Dynamic Tables" }
    ],
    links: {
      github: "https://github.com/Indalkumar7562/Mini-ERP-CRM-Operations"
    },
    previewType: 'erp'
  },
  {
    id: "multi-agent-ai",
    title: "Multi-Agent AI Platform",
    subtitle: "Intelligent Agent Collaboration & AI Workflows",
    badge: "Emerging Tech & AI",
    isPrimary: false,
    description: "Working on a Multi-Agent AI Platform exploring intelligent agent collaboration and AI-powered workflows.",
    technologies: [
      "React.js",
      "JavaScript",
      "Node.js",
      "AI Integrations",
      "REST APIs"
    ],
    keyFeatures: [
      "Multi-agent conversational workspace supporting specialized assistant roles",
      "Integrated code generation interface with structured syntax formatting",
      "Dynamic prompt orchestration for task delegation across agents",
      "Responsive workspace layout supporting side-by-side agent comparison"
    ],
    myContribution: [
      "Engineered modular React interface states for agent selection, active message streaming, and prompt history.",
      "Built clean API communication layers connecting frontend clients with intelligent backend agent services.",
      "Designed minimal, high-clarity conversation cards with copy-to-clipboard, status indicators, and clean typography.",
      "Structured extensible UI state patterns to accommodate additional specialized agent capabilities."
    ],
    metrics: [
      { label: "Focus", value: "Agent Orchestration" },
      { label: "Frontend", value: "Modular React" },
      { label: "Status", value: "Active Development" },
      { label: "Execution", value: "Streamlined UX" }
    ],
    links: {
      github: "https://github.com/Indalkumar7562/Multi-Agent-AI-Platform.git"
    },
    previewType: 'ai-platform'
  },
  {
    id: "netflix-clone",
    title: "Netflix Landing Page Clone",
    subtitle: "Responsive Layout Recreation & CSS Engineering",
    badge: "UI & Layout Mastery",
    isPrimary: false,
    description: "A frontend recreation of Netflix's landing page focused on responsive layouts and interface implementation.",
    technologies: [
      "HTML5",
      "CSS3",
      "JavaScript (ES6+)",
      "Responsive Layouts"
    ],
    keyFeatures: [
      "Pixel-conscious desktop, tablet, and mobile responsive layouts",
      "Custom FAQ accordion component built with pure JavaScript",
      "Cross-device navigation header with smooth scroll behavior",
      "Email capture CTA with client-side format validation"
    ],
    myContribution: [
      "Engineered flexible CSS Grid and Flexbox layouts mimicking streaming platform standards without heavy external CSS frameworks.",
      "Implemented modular vanilla JavaScript logic for accordion interactions, accessibility attributes, and responsive nav toggles.",
      "Optimized asset loading and layout shifts to guarantee fluid 60fps scrolling across screen sizes."
    ],
    metrics: [
      { label: "Stack", value: "Vanilla JS / CSS" },
      { label: "Breakpoints", value: "Fully Responsive" },
      { label: "A11y", value: "Accessible Markup" },
      { label: "Bundle", value: "Zero Dependencies" }
    ],
    links: {
      github: "https://github.com/Indalkumar7562/netflix-clone"
    },
    previewType: 'netflix'
  }
];
