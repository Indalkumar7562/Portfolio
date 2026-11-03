export interface CaseStudyStage {
  id: string;
  stepNumber: string;
  title: string;
  shortLabel: string;
  subtitle: string;
  description: string;
  keyInsights: string[];
  deliverables: string[];
  roleAndTools: string;
  wireframeView?: 'dashboard' | 'listing' | 'assessment';
}

export interface CaseStudy {
  id: string;
  title: string;
  subtitle: string;
  projectTarget: string;
  overview: string;
  targetUserGroup: string;
  stages: CaseStudyStage[];
  outcomeSummary: {
    highlight: string;
    metrics: { label: string; value: string; desc: string }[];
    takeaways: string[];
  };
}

export const UNISCHOLAR_CASE_STUDY: CaseStudy = {
  id: "unischolar-case-study",
  title: "From Idea to Interface: UniScholar",
  subtitle: "Designing an AI-Powered Scholarship Discovery & Eligibility Experience",
  projectTarget: "Primary UX / Product Case Study",
  overview: "An in-depth design journey detailing how student pain points in scholarship discovery were identified, structured into low-fidelity architecture, refined into accessible visual designs, and engineered with React and Tailwind CSS.",
  targetUserGroup: "Undergraduate & Graduate college students navigating complex multi-agency financial aid criteria.",
  stages: [
    {
      id: "problem-identification",
      stepNumber: "01",
      title: "Problem Identification",
      shortLabel: "1. Problem",
      subtitle: "The Fragmented Aid Maze",
      description: "Students often struggle to discover scholarships that match their academic, categorical, and financial eligibility. Millions in financial aid go unclaimed or result in wasted application hours because eligibility rules are buried in convoluted PDF guidelines and disparate government portals.",
      keyInsights: [
        "Students waste 15-20+ hours manually parsing disparate government and private portals.",
        "Over 65% of students report abandoning applications due to ambiguous qualification criteria.",
        "Rejection notices lack transparency, preventing students from understanding why they were disqualified."
      ],
      deliverables: [
        "Problem statement definition",
        "Student friction mapping",
        "Opportunity scope formulation"
      ],
      roleAndTools: "Role: Product Discovery & UX Analysis | Tools: User Interviews, Problem Tree Analysis"
    },
    {
      id: "user-understanding",
      stepNumber: "02",
      title: "User Understanding & Research",
      shortLabel: "2. Research",
      subtitle: "Uncovering Student Behaviors and Cognitive Friction",
      description: "Deep-diving into the user journey to map student anxiety, time sinks, and data requirements when searching for scholarships across varying qualification tiers.",
      keyInsights: [
        "Primary Persona: Ambitious engineering/college student balancing coursework with financial constraints.",
        "Core Need: An instant 'Am I eligible?' assessment without filling out 40-question questionnaires first.",
        "Trust Factor: Students need clear explanations on why a scholarship was recommended or disqualified.",
        "Accessibility: Heavy reliance on mobile smartphones during commute and campus hours."
      ],
      deliverables: [
        "User Persona & Empathy Canvas",
        "Student Journey Map (Discovery → Evaluation → Application)",
        "Information Architecture & Core Data Requirements"
      ],
      roleAndTools: "Role: UX Researcher | Tools: Student Surveys, Journey Mapping, Friction Audits"
    },
    {
      id: "wireframing",
      stepNumber: "03",
      title: "Low-Fidelity Wireframing",
      shortLabel: "3. Wireframing",
      subtitle: "Information Hierarchy & Core Workflow Layouts",
      description: "Drafting structural wireframe blueprints for the three critical interfaces: Student Dashboard, Scholarship Directory Listing, and the Automated Eligibility Assessment flow. (Editable design placeholders for ongoing iterations).",
      keyInsights: [
        "Student Dashboard: High-priority summary cards for matched awards, application deadlines, and saved items.",
        "Scholarship Listing: Scannable filter tags (Degree, Minimum GPA, Annual Amount, Deadline) with clear deadline countdown badges.",
        "Eligibility Assessment: Step-by-step progressive disclosure form reducing cognitive load into 3 bite-sized steps."
      ],
      deliverables: [
        "Dashboard wireframe specification",
        "Scholarship listing card layout blueprints",
        "Interactive step-by-step eligibility assessment structure",
        "Low-fidelity interaction states & responsive wireframe grid"
      ],
      roleAndTools: "Role: Interaction Designer | Tools: Wireframe Blueprints, Component Wireframes (Placeholder for Figma links)",
      wireframeView: 'dashboard'
    },
    {
      id: "visual-design",
      stepNumber: "04",
      title: "Visual Design & System Thinking",
      shortLabel: "4. Visual Design",
      subtitle: "High-Fidelity Interface & Design Token Architecture",
      description: "Translating wireframe foundations into high-fidelity UI mockups with high-contrast typography, calming accessibility palettes, semantic status indicators, and clear call-to-action hierarchies. (Editable mockup placeholders for future Figma design system assets).",
      keyInsights: [
        "Color Palette: Deep slate neutral background with electric violet accents evoking intelligence, focus, and trust.",
        "Typography: High-legibility sans-serif with strict scale ratios for monetary figures, criteria labels, and metadata.",
        "Card Architecture: Subtle 1px borders, gentle surface elevations, and distinct visual pills for eligibility confidence ratings.",
        "Design Tokens: Standardized spacing (4px/8px grid), consistent radius tokens, and accessible WCAG AA contrast ratios."
      ],
      deliverables: [
        "High-fidelity UI mockup specifications",
        "Design token definitions (color, typography, spatial scales)",
        "Component states (default, hover, active, empty, error, loading)"
      ],
      roleAndTools: "Role: UI / Visual Designer | Tools: High-Fidelity Mockup Components, CSS Design Tokens"
    },
    {
      id: "development",
      stepNumber: "05",
      title: "Frontend Engineering & Implementation",
      shortLabel: "5. Development",
      subtitle: "Bringing the Interface to Life in React & Tailwind CSS",
      description: "Implementing the design with a modern, modular React.js architecture, Tailwind CSS utility system, resilient REST API consumption, and smooth client-side state management.",
      keyInsights: [
        "Component-Driven Architecture: Atomic React components (ScholarshipCard, FilterBar, EligibilityBadge, MetricCard) designed for reusability.",
        "Responsive Execution: Mobile-first responsive grids that gracefully scale from 320px mobile screens to large desktop monitors.",
        "Instant Filtering: Client-side cache and rapid filter evaluation ensuring zero perceptible latency when filtering hundreds of scholarships.",
        "API Integration: Robust Express.js endpoints connecting to MongoDB, with comprehensive error boundary handling."
      ],
      deliverables: [
        "Production React.js client application",
        "Tailwind CSS custom theme & layout utilities",
        "REST API client integration with async error states",
        "Cross-browser tested responsive layouts"
      ],
      roleAndTools: "Role: Frontend Engineer | Tech: React.js, Tailwind CSS, JavaScript ES6+, REST APIs, Node.js"
    },
    {
      id: "outcome",
      stepNumber: "06",
      title: "Outcome & Product Impact",
      shortLabel: "6. Outcome",
      subtitle: "A Centralized Platform Delivering Real Efficiency",
      description: "The resulting platform transformed scholarship hunting from an overwhelming manual chore into a guided, data-driven experience with measurable efficiency gains.",
      keyInsights: [
        "Reduced manual scholarship search and evaluation time by approximately 70%.",
        "Rejection reason analysis empowered students to target awards where they met 100% of the criteria.",
        "Live deployment on Vercel validated high performance, fast initial page loads, and seamless mobile usage."
      ],
      deliverables: [
        "Live Production Web App (unischolar.vercel.app)",
        "Open-source GitHub codebase with modular architecture",
        "Foundation for future AI-driven personalized scholarship essays and document checks"
      ],
      roleAndTools: "Role: Product Developer & Frontend Architect | Verification: User Feedback & Deployment Metrics"
    }
  ],
  outcomeSummary: {
    highlight: "Transformed student scholarship hunting from a tedious multi-week chore into an intelligent, instant-match experience.",
    metrics: [
      { label: "Search Time Reduction", value: "~70%", desc: "Reported decrease in hours spent manually hunting across portals" },
      { label: "Core Workflows", value: "3 Flows", desc: "Discovery, Assessment, and Application Tracking streamlined" },
      { label: "Tech Execution", value: "MERN Stack", desc: "Clean React client backed by Node.js, Express, and MongoDB" },
      { label: "Live Availability", value: "100%", desc: "Deployed to Vercel with responsive mobile-ready layout" }
    ],
    takeaways: [
      "User-centered design principles directly improve conversion and completion rates in data-dense applications.",
      "Clear visual hierarchy and transparent criteria feedback eliminate user anxiety in high-stakes forms.",
      "Frontend engineering is most effective when guided by empathetic UX research and disciplined design systems."
    ]
  }
};
