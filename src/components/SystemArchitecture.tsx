import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  Laptop, 
  Layers, 
  ArrowRight, 
  ArrowLeft, 
  Play, 
  Pause, 
  RotateCcw, 
  Database, 
  Server, 
  Network, 
  Cpu, 
  CheckCircle2, 
  ShieldCheck, 
  Sliders, 
  Lock, 
  Workflow
} from 'lucide-react';

export interface ArchitectureNode {
  id: string;
  layerNumber: number;
  name: string;
  shortName: string;
  badge: string;
  subtitle: string;
  icon: any;
  tech: string[];
  responsibilities: string[];
  description: string;
  color: string;
  borderColor: string;
  glowColor: string;
  codeSnippet: string;
}

// Exactly 6 distinct layers as requested
const ARCHITECTURE_NODES: ArchitectureNode[] = [
  {
    id: 'user',
    layerNumber: 1,
    name: '1. USER',
    shortName: 'Student / User',
    badge: 'Layer 1: Entry Point',
    subtitle: 'Browser & Web Client',
    icon: Laptop,
    tech: ['Browser Client', 'Touch / Pointer Events', 'DOM Interaction'],
    responsibilities: [
      'Student inputs academic profile (CGPA, degree, category, state).',
      'Interacts with responsive student dashboard and filter triggers.',
      'Receives visual feedback on match confidence and eligible awards.'
    ],
    description: 'Students interact with the platform to discover scholarships and evaluate eligibility.',
    color: 'from-blue-600/20 to-cyan-600/20',
    borderColor: 'border-cyan-500/40',
    glowColor: 'rgba(6, 182, 212, 0.35)',
    codeSnippet: `// 1. User Interaction Event
const onEvaluateClick = () => {
  dispatch(evaluateEligibility(studentFormState));
};`
  },
  {
    id: 'react-frontend',
    layerNumber: 2,
    name: '2. REACT FRONTEND',
    shortName: 'React.js Client',
    badge: 'Layer 2: UI & State',
    subtitle: 'React 18 + Tailwind CSS',
    icon: Layers,
    tech: ['React.js 18', 'Tailwind CSS', 'Framer Motion', 'Custom Hooks', 'Virtual DOM'],
    responsibilities: [
      'Atomic components: ScholarshipCard, FilterBar, MatchConfidenceMeter.',
      'Client-side state management and progressive form disclosure.',
      'Instant client filtering and optimistic UI updates.',
      'Accessibility compliance (WCAG AA landmarks and high contrast).'
    ],
    description: 'React.js handles the user interface, reusable components, student dashboard, and user interactions.',
    color: 'from-violet-600/20 to-indigo-600/20',
    borderColor: 'border-violet-500/50',
    glowColor: 'rgba(139, 92, 246, 0.4)',
    codeSnippet: `// 2. React UI State Contract
const [eligibilityState, setEligibilityState] = useState<MatchResult | null>(null);
const [isCalculating, setIsCalculating] = useState(false);`
  },
  {
    id: 'axios-rest-api',
    layerNumber: 3,
    name: '3. AXIOS / REST API',
    shortName: 'Axios / HTTP Transport',
    badge: 'Layer 3: Transport Bridge',
    subtitle: 'HTTP REST / JSON Contracts',
    icon: Network,
    tech: ['Axios / Fetch API', 'HTTP GET & POST', 'Bearer JWT Authorization', 'JSON Serialization'],
    responsibilities: [
      'Dispatches asynchronous HTTP POST requests to backend endpoints.',
      'Attaches authentication headers and request correlation IDs.',
      'Normalizes server responses and catches network boundary errors.',
      'Ensures strict boundary: Frontend never touches MongoDB directly.'
    ],
    description: 'Axios sends HTTP requests to Express REST APIs and receives JSON responses.',
    color: 'from-indigo-600/20 to-purple-600/20',
    borderColor: 'border-indigo-500/40',
    glowColor: 'rgba(99, 102, 241, 0.35)',
    codeSnippet: `// 3. Axios REST Request Dispatch
const response = await axios.post('/api/eligibility/evaluate', payload, {
  headers: { Authorization: \`Bearer \${authToken}\` }
});`
  },
  {
    id: 'node-express',
    layerNumber: 4,
    name: '4. NODE.JS + EXPRESS BACKEND',
    shortName: 'Node & Express Server',
    badge: 'Layer 4: Server Middleware',
    subtitle: 'Express Microservice',
    icon: Server,
    tech: ['Node.js Runtime', 'Express.js', 'CORS Middleware', 'Body Parser', 'Route Guards'],
    responsibilities: [
      'Intercepts incoming HTTP requests and validates payload schema.',
      'Verifies JWT token signature and extracts authenticated user context.',
      'Coordinates request routing between client and eligibility logic.',
      'Formats standardized JSON responses with error status handling.'
    ],
    description: 'Node.js and Express handle API requests, authentication, validation, and scholarship routing.',
    color: 'from-purple-600/20 to-pink-600/20',
    borderColor: 'border-purple-500/40',
    glowColor: 'rgba(168, 85, 247, 0.35)',
    codeSnippet: `// 4. Express Route Middleware & Security
app.post('/api/eligibility/evaluate', authenticateToken, validatePayload, async (req, res) => {
  const result = await evaluateRules(req.body);
  res.json({ success: true, data: result });
});`
  },
  {
    id: 'eligibility-engine',
    layerNumber: 5,
    name: '5. BUSINESS LOGIC / ELIGIBILITY ENGINE',
    shortName: 'Eligibility Engine',
    badge: 'Layer 5: Business Intelligence',
    subtitle: 'Rule-Based Evaluation',
    icon: Cpu,
    tech: ['Deterministic Rule Pipeline', 'Constraint Matching', 'Rejection Diagnostics', 'Scoring Algorithm'],
    responsibilities: [
      'Evaluates CGPA, degree requirements, category quotas, and state domicile.',
      'Calculates quantitative match confidence score (e.g. 94/100).',
      'Generates transparent rejection reason diagnostics (identifies missing criteria).',
      'Filters candidate scholarships prior to database query persistence.'
    ],
    description: 'Rule-based eligibility engine processing student constraints against scholarship qualification criteria.',
    color: 'from-pink-600/20 to-rose-600/20',
    borderColor: 'border-pink-500/40',
    glowColor: 'rgba(236, 72, 153, 0.35)',
    codeSnippet: `// 5. Rule-Based Eligibility Engine
function evaluateScholarshipRules(student, criteria) {
  const gpaMatch = student.cgpa >= criteria.minCGPA;
  const stateMatch = criteria.states.includes(student.domicile);
  return { isEligible: gpaMatch && stateMatch, score: 94 };
}`
  },
  {
    id: 'mongodb-atlas',
    layerNumber: 6,
    name: '6. MONGODB ATLAS',
    shortName: 'MongoDB Atlas',
    badge: 'Layer 6: Persistence Layer',
    subtitle: 'Cloud Document Store',
    icon: Database,
    tech: ['MongoDB Atlas', 'Mongoose ODM', 'BSON Collections', 'Indexed Query Pipelines'],
    responsibilities: [
      'students: Profile data, academic verification records, preferences.',
      'scholarships: Funding amounts, application deadlines, criteria rules.',
      'eligibility_criteria: Multi-tier rule constraints and documents.',
      'applications: Historical application status and submission logs.'
    ],
    description: 'MongoDB Atlas stores student information, scholarship data, and related application records.',
    color: 'from-emerald-600/20 to-teal-600/20',
    borderColor: 'border-emerald-500/40',
    glowColor: 'rgba(16, 185, 129, 0.35)',
    codeSnippet: `// 6. Mongoose Document Persistence
const matchedGrants = await Scholarship.find({
  minCGPA: { $lte: student.cgpa },
  eligibleDegrees: student.degree
}).lean();`
  }
];

// 8 Simulation Steps
const SIMULATION_STEPS = [
  {
    step: 1,
    activeLayer: 'user',
    flowType: 'request',
    title: 'Student Submits Eligibility Request',
    explanation: 'The student enters their academic background (CGPA, B.Tech CSE, Gujarat domicile) and clicks "Evaluate Eligibility".',
    targetComponent: 'Browser / Web Client'
  },
  {
    step: 2,
    activeLayer: 'react-frontend',
    flowType: 'request',
    title: 'React Frontend Collects Form Data',
    explanation: 'React state hooks capture the form values, execute client-side schema checks, and prepare the payload.',
    targetComponent: 'React.js Application'
  },
  {
    step: 3,
    activeLayer: 'axios-rest-api',
    flowType: 'request',
    title: 'Axios Sends HTTP POST Request',
    explanation: 'An HTTP POST request is serialized with the JSON body and dispatched to the Express endpoint /api/eligibility/evaluate.',
    targetComponent: 'Axios / REST API'
  },
  {
    step: 4,
    activeLayer: 'node-express',
    flowType: 'request',
    title: 'Express Backend Validates Request',
    explanation: 'Express middleware intercepts the incoming request, verifies token authentication, and sanitizes student fields.',
    targetComponent: 'Express Middleware & Routes'
  },
  {
    step: 5,
    activeLayer: 'eligibility-engine',
    flowType: 'processing',
    title: 'Eligibility Logic Processes Information',
    explanation: 'The rule-based matching engine processes criteria constraints against student parameters to determine match confidence.',
    targetComponent: 'Rule-Based Eligibility Engine'
  },
  {
    step: 6,
    activeLayer: 'mongodb-atlas',
    flowType: 'query',
    title: 'Backend Retrieves Scholarship Data from MongoDB',
    explanation: 'Mongoose queries MongoDB Atlas collections for matching scholarships meeting the student’s degree and domicile filters.',
    targetComponent: 'MongoDB Atlas Collections'
  },
  {
    step: 7,
    activeLayer: 'node-express',
    flowType: 'response',
    title: 'Backend Returns JSON Response',
    explanation: 'Express packages matched awards (94% match, zero rejection flags) into a 200 OK JSON response over HTTP back to the client.',
    targetComponent: 'Express JSON Serializer'
  },
  {
    step: 8,
    activeLayer: 'react-frontend',
    flowType: 'response',
    title: 'React Updates Student Dashboard',
    explanation: 'React receives the JSON response, triggers a reactive state update, and dynamically displays the matched scholarship cards.',
    targetComponent: 'React Dashboard View'
  }
];

export const SystemArchitecture: React.FC = () => {
  const [selectedNode, setSelectedNode] = useState<ArchitectureNode>(ARCHITECTURE_NODES[1]);
  const [isSimulating, setIsSimulating] = useState(false);
  const [currentStepIndex, setCurrentStepIndex] = useState(0);

  // Simulation timer loop
  useEffect(() => {
    let timer: ReturnType<typeof setInterval>;
    if (isSimulating) {
      timer = setInterval(() => {
        setCurrentStepIndex((prev) => {
          if (prev >= SIMULATION_STEPS.length - 1) {
            return 0; // loop back
          }
          return prev + 1;
        });
      }, 2600);
    }
    return () => clearInterval(timer);
  }, [isSimulating]);

  // Sync selected node with active simulation step
  useEffect(() => {
    if (isSimulating) {
      const activeStep = SIMULATION_STEPS[currentStepIndex];
      const matchingNode = ARCHITECTURE_NODES.find((n) => n.id === activeStep.activeLayer);
      if (matchingNode) {
        setSelectedNode(matchingNode);
      }
    }
  }, [currentStepIndex, isSimulating]);

  const currentStep = SIMULATION_STEPS[currentStepIndex];

  const handleReset = () => {
    setIsSimulating(false);
    setCurrentStepIndex(0);
    setSelectedNode(ARCHITECTURE_NODES[1]);
  };

  const handleNextStep = () => {
    setCurrentStepIndex((prev) => (prev < SIMULATION_STEPS.length - 1 ? prev + 1 : 0));
  };

  const handlePrevStep = () => {
    setCurrentStepIndex((prev) => (prev > 0 ? prev - 1 : SIMULATION_STEPS.length - 1));
  };

  return (
    <section id="architecture" className="py-24 relative border-t border-white/5 bg-[#080A12] overflow-hidden">
      {/* 3D background ambient glow */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[950px] h-[550px] bg-gradient-to-tr from-violet-600/10 via-indigo-600/10 to-cyan-500/10 blur-[160px] rounded-full pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header: Inside the Architecture */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div className="max-w-3xl">
            <div className="text-xs font-mono uppercase tracking-widest text-violet-400 font-semibold mb-2 flex items-center gap-2">
              <Workflow className="w-4 h-4 text-violet-400" />
              <span>3D ISOMETRIC SYSTEM ARCHITECTURE</span>
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight">
              Inside the Architecture
            </h2>
            <p className="mt-3 text-slate-300 text-sm sm:text-base leading-relaxed">
              "Understanding how interfaces, APIs, business logic, and databases work together."
            </p>
          </div>

          {/* Simulation Controller Bar */}
          <div className="flex flex-wrap items-center gap-2.5 p-2 rounded-2xl bg-[#101321] border border-white/10 shadow-xl self-start md:self-auto">
            <button
              onClick={() => setIsSimulating(!isSimulating)}
              className={`px-4 py-2.5 rounded-xl text-xs font-semibold flex items-center gap-2 transition-all ${
                isSimulating
                  ? 'bg-amber-500 text-black shadow-lg shadow-amber-500/30'
                  : 'bg-gradient-to-r from-violet-600 to-indigo-600 text-white shadow-lg shadow-violet-600/30 hover:from-violet-500 hover:to-indigo-500'
              }`}
            >
              {isSimulating ? (
                <>
                  <Pause className="w-4 h-4" />
                  <span>Pause Simulation</span>
                </>
              ) : (
                <>
                  <Play className="w-4 h-4 fill-current" />
                  <span>Simulate Data Flow</span>
                </>
              )}
            </button>

            <div className="flex items-center gap-1 border-l border-white/10 pl-2">
              <button
                onClick={handlePrevStep}
                className="p-2 rounded-lg bg-white/5 hover:bg-white/10 text-slate-300 hover:text-white transition-colors"
                title="Previous Step"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
              </button>
              <button
                onClick={handleNextStep}
                className="p-2 rounded-lg bg-white/5 hover:bg-white/10 text-slate-300 hover:text-white transition-colors"
                title="Next Step"
              >
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
              <button
                onClick={handleReset}
                className="p-2 rounded-lg bg-white/5 hover:bg-white/10 text-slate-300 hover:text-white transition-colors"
                title="Reset View"
              >
                <RotateCcw className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>

        {/* Live Simulation Step Banner */}
        <div className="mb-8 p-4 rounded-2xl bg-[#101321] border border-violet-500/30 flex flex-col md:flex-row md:items-center justify-between gap-4 shadow-xl">
          <div className="flex items-center gap-3">
            <div className="flex items-center justify-center w-8 h-8 rounded-xl bg-violet-600/30 border border-violet-500/40 text-violet-300 font-mono font-bold text-xs shrink-0">
              0{currentStep.step}
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-mono uppercase tracking-wider text-violet-400 font-semibold">
                  Step {currentStep.step} of 08:
                </span>
                <span className="text-sm font-bold text-white">
                  {currentStep.title}
                </span>
                <span className={`text-[10px] font-mono px-2 py-0.5 rounded-full ${
                  currentStep.flowType === 'request'
                    ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/30'
                    : currentStep.flowType === 'response'
                    ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                    : 'bg-purple-500/20 text-purple-300 border border-purple-500/30'
                }`}>
                  {currentStep.flowType.toUpperCase()}
                </span>
              </div>
              <p className="text-xs text-slate-300 mt-0.5">
                {currentStep.explanation}
              </p>
            </div>
          </div>

          {/* Step Progress Dots */}
          <div className="flex items-center gap-1.5 self-center">
            {SIMULATION_STEPS.map((s, idx) => (
              <button
                key={s.step}
                onClick={() => {
                  setCurrentStepIndex(idx);
                  setIsSimulating(false);
                }}
                className={`h-2 rounded-full transition-all ${
                  currentStepIndex === idx
                    ? 'w-7 bg-violet-500'
                    : 'w-2 bg-white/20 hover:bg-white/40'
                }`}
                aria-label={`Jump to step ${s.step}`}
              />
            ))}
          </div>
        </div>

        {/* 6-Layer Connected 3D Isometric Viewport + Inspector */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mb-16">
          
          {/* Left: 6 Layer Cards Stack with Directional Arrows & Particle Flow */}
          <div className="lg:col-span-8 rounded-3xl bg-[#090C16] border border-white/10 p-6 sm:p-8 shadow-2xl relative overflow-hidden">
            <div className="absolute inset-0 bg-grid-pattern opacity-25 pointer-events-none" />

            {/* Request vs Response Flow Legend */}
            <div className="relative pb-4 mb-6 border-b border-white/5 flex flex-wrap items-center justify-between gap-3 text-[11px] font-mono">
              <div className="flex items-center gap-2 text-slate-300">
                <span className="w-2 h-2 rounded-full bg-cyan-400" />
                <span>Request Flow: User &rarr; React &rarr; Axios &rarr; Express &rarr; Business Logic &rarr; MongoDB</span>
              </div>
              <div className="flex items-center gap-3 text-slate-400">
                <span className="flex items-center gap-1 text-cyan-400">
                  <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" /> Request
                </span>
                <span className="flex items-center gap-1 text-purple-400">
                  <span className="w-1.5 h-1.5 rounded-full bg-purple-400" /> Processing
                </span>
                <span className="flex items-center gap-1 text-emerald-400">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" /> Response
                </span>
              </div>
            </div>

            {/* 6 Layer Blocks */}
            <div className="relative space-y-3">
              {ARCHITECTURE_NODES.map((node, index) => {
                const Icon = node.icon;
                const isSelected = selectedNode.id === node.id;
                const isActiveInStep = currentStep.activeLayer === node.id;

                return (
                  <div key={node.id} className="relative group">
                    <motion.div
                      onClick={() => {
                        setSelectedNode(node);
                        setIsSimulating(false);
                      }}
                      whileHover={{ scale: 1.01 }}
                      transition={{ duration: 0.2 }}
                      className={`relative rounded-2xl p-4 sm:p-5 border cursor-pointer transition-all duration-300 bg-gradient-to-r ${node.color} ${
                        isSelected || isActiveInStep
                          ? `${node.borderColor} shadow-2xl bg-[#141C2E]`
                          : 'border-white/10 hover:border-white/20 bg-[#101321]/80'
                      }`}
                      style={{
                        boxShadow: isActiveInStep || isSelected ? `0 0 30px -5px ${node.glowColor}` : undefined
                      }}
                    >
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                        <div className="flex items-center gap-3.5">
                          <div className={`p-3 rounded-xl border transition-all ${
                            isSelected || isActiveInStep
                              ? 'bg-violet-600 text-white border-violet-400 shadow-md'
                              : 'bg-white/5 border-white/10 text-slate-300 group-hover:text-white'
                          }`}>
                            <Icon className="w-5 h-5" />
                          </div>

                          <div>
                            <div className="flex items-center gap-2">
                              <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-white/5 text-violet-300 border border-white/5">
                                {node.badge}
                              </span>
                              {isActiveInStep && (
                                <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 animate-pulse">
                                  ● Active in Step {currentStep.step}
                                </span>
                              )}
                            </div>
                            <h4 className="text-base font-bold text-white mt-0.5 tracking-tight">
                              {node.name}
                            </h4>
                            <p className="text-xs text-slate-400 font-mono">
                              {node.subtitle}
                            </p>
                          </div>
                        </div>

                        <div className="flex flex-wrap items-center gap-1.5 sm:max-w-xs justify-start sm:justify-end">
                          {node.tech.map((t) => (
                            <span
                              key={t}
                              className="px-2 py-0.5 rounded text-[10px] font-mono bg-black/40 text-slate-300 border border-white/5"
                            >
                              {t}
                            </span>
                          ))}
                        </div>
                      </div>

                      {/* Security callout for React Frontend */}
                      {node.id === 'react-frontend' && (
                        <div className="mt-2.5 pt-2 border-t border-white/5 flex items-center justify-between text-[10px] font-mono text-slate-400">
                          <span className="flex items-center gap-1 text-emerald-400">
                            <ShieldCheck className="w-3.5 h-3.5" />
                            <span>Strict Decoupling: Never Connects Directly to MongoDB</span>
                          </span>
                          <span className="text-violet-300">Dispatches via Layer 3 Axios REST API</span>
                        </div>
                      )}
                    </motion.div>

                    {/* Animated Connection Arrow between layers */}
                    {index < ARCHITECTURE_NODES.length - 1 && (
                      <div className="h-5 flex items-center justify-center relative select-none">
                        <div className="w-0.5 h-full bg-gradient-to-b from-white/20 to-white/5 relative">
                          <motion.div
                            animate={{
                              y: [0, 20, 0],
                              opacity: [0.3, 1, 0.3]
                            }}
                            transition={{
                              duration: 2,
                              repeat: Infinity,
                              ease: "easeInOut"
                            }}
                            className="w-1.5 h-1.5 -left-0.5 absolute rounded-full bg-violet-400 shadow-[0_0_8px_#a78bfa]"
                          />
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Architecture Safety Callout */}
            <div className="mt-6 p-3 rounded-xl bg-black/40 border border-white/5 flex items-center justify-between text-xs text-slate-400 font-mono">
              <span className="flex items-center gap-1.5">
                <Lock className="w-3.5 h-3.5 text-emerald-400" />
                <span>Security Contract: Database isolated inside private MongoDB VPC</span>
              </span>
              <span className="text-slate-500">MERN Production Architecture</span>
            </div>
          </div>

          {/* Right: Component Inspector Panel */}
          <div className="lg:col-span-4 space-y-4">
            <div className="rounded-3xl bg-[#101321]/95 border border-white/10 p-6 shadow-2xl space-y-5">
              
              <div className="flex items-center justify-between pb-3 border-b border-white/10">
                <div className="flex items-center gap-2">
                  <Sliders className="w-4 h-4 text-violet-400" />
                  <h3 className="text-xs font-mono uppercase tracking-wider text-slate-200 font-semibold">
                    Component Inspector
                  </h3>
                </div>
                <button
                  onClick={() => setSelectedNode(ARCHITECTURE_NODES[1])}
                  className="text-[11px] font-mono text-slate-400 hover:text-white"
                >
                  Reset View
                </button>
              </div>

              {/* Node Summary */}
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <div className="p-2.5 rounded-xl bg-violet-600/20 border border-violet-500/30 text-violet-300">
                    {React.createElement(selectedNode.icon, { className: 'w-5 h-5' })}
                  </div>
                  <div>
                    <span className="text-[10px] font-mono uppercase text-violet-400 font-semibold">
                      {selectedNode.badge}
                    </span>
                    <h4 className="text-lg font-bold text-white tracking-tight">
                      {selectedNode.name}
                    </h4>
                  </div>
                </div>

                <p className="text-xs text-slate-300 leading-relaxed bg-[#080A12] p-3 rounded-xl border border-white/5">
                  {selectedNode.description}
                </p>
              </div>

              {/* Key Technical Roles */}
              <div className="space-y-2">
                <h5 className="text-[11px] font-mono uppercase tracking-wider text-slate-400 font-semibold flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400" />
                  <span>Key Architectural Roles</span>
                </h5>
                <ul className="space-y-1.5 text-xs text-slate-300">
                  {selectedNode.responsibilities.map((resp, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-violet-400 mt-1.5 shrink-0" />
                      <span className="leading-relaxed">{resp}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Technologies */}
              <div className="space-y-2">
                <h5 className="text-[11px] font-mono uppercase tracking-wider text-slate-400 font-semibold">
                  Technologies &amp; Libraries
                </h5>
                <div className="flex flex-wrap gap-1.5">
                  {selectedNode.tech.map((t) => (
                    <span
                      key={t}
                      className="px-2.5 py-1 rounded-md text-[11px] font-mono bg-white/5 text-slate-200 border border-white/10"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              {/* Code Implementation Contract */}
              <div className="space-y-1.5 pt-1">
                <div className="flex items-center justify-between text-[11px] font-mono text-slate-400">
                  <span>Implementation Pattern</span>
                  <span className="text-violet-400">Code Contract</span>
                </div>
                <pre className="p-3 rounded-xl bg-[#080A12] border border-white/5 text-[11px] font-mono text-slate-300 overflow-x-auto leading-relaxed">
                  <code>{selectedNode.codeSnippet}</code>
                </pre>
              </div>

            </div>
          </div>

        </div>

        {/* Technical Architecture Deep Dive Cards */}
        <div className="space-y-6">
          <div className="max-w-2xl">
            <span className="text-xs font-mono uppercase tracking-widest text-violet-400 font-semibold">
              05 — DEEP DIVE BREAKDOWN
            </span>
            <h3 className="text-2xl font-bold text-white tracking-tight mt-1">
              Three-Tier Engineering Specifications
            </h3>
            <p className="text-xs sm:text-sm text-slate-400 mt-1">
              Detailed technical blueprints across client, service, and persistence layers.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            
            {/* Frontend Architecture */}
            <div className="rounded-2xl bg-[#101321]/90 border border-white/10 p-6 space-y-4 hover:border-violet-500/30 transition-all duration-300 shadow-subtle-card">
              <div className="flex items-center gap-3 pb-3 border-b border-white/5">
                <div className="p-2.5 rounded-xl bg-violet-600/20 text-violet-400 border border-violet-500/30">
                  <Layers className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-white">Frontend Architecture</h4>
                  <span className="text-[10px] font-mono text-violet-300">Client Execution</span>
                </div>
              </div>

              <p className="text-xs text-slate-300 leading-relaxed">
                Atomic component hierarchy in React 18, utilizing Tailwind utility tokens and Framer Motion for state transitions.
              </p>

              <ul className="space-y-2 text-xs text-slate-300 font-mono">
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-violet-400" />
                  <span>React components &amp; custom hooks</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-violet-400" />
                  <span>Reusable UI elements &amp; tokens</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-violet-400" />
                  <span>Client-side state management</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-violet-400" />
                  <span>Asynchronous REST API integration</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-violet-400" />
                  <span>Responsive viewport design</span>
                </li>
              </ul>
            </div>

            {/* Backend Architecture */}
            <div className="rounded-2xl bg-[#101321]/90 border border-white/10 p-6 space-y-4 hover:border-cyan-500/30 transition-all duration-300 shadow-subtle-card">
              <div className="flex items-center gap-3 pb-3 border-b border-white/5">
                <div className="p-2.5 rounded-xl bg-cyan-600/20 text-cyan-400 border border-cyan-500/30">
                  <Server className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-white">Backend Architecture</h4>
                  <span className="text-[10px] font-mono text-cyan-300">Server &amp; Services</span>
                </div>
              </div>

              <p className="text-xs text-slate-300 leading-relaxed">
                Node.js and Express REST microservice providing authenticated endpoints, request schema sanitization, and matching logic.
              </p>

              <ul className="space-y-2 text-xs text-slate-300 font-mono">
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
                  <span>Modular Express routing</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
                  <span>CORS &amp; JWT middleware layers</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
                  <span>Standardized REST API endpoints</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
                  <span>Rule-based eligibility matching</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
                  <span>Strict request validation</span>
                </li>
              </ul>
            </div>

            {/* Database Architecture */}
            <div className="rounded-2xl bg-[#101321]/90 border border-white/10 p-6 space-y-4 hover:border-emerald-500/30 transition-all duration-300 shadow-subtle-card">
              <div className="flex items-center gap-3 pb-3 border-b border-white/5">
                <div className="p-2.5 rounded-xl bg-emerald-600/20 text-emerald-400 border border-emerald-500/30">
                  <Database className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-white">Database Architecture</h4>
                  <span className="text-[10px] font-mono text-emerald-300">Data Persistence</span>
                </div>
              </div>

              <p className="text-xs text-slate-300 leading-relaxed">
                MongoDB Atlas cloud clusters with Mongoose models, supporting relational document references and indexed queries.
              </p>

              <ul className="space-y-2 text-xs text-slate-300 font-mono">
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                  <span>MongoDB Atlas cloud cluster</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                  <span>Mongoose document collections</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                  <span>Document-based JSON storage</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                  <span>Compound indexed retrieval</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                  <span>ACID transaction persistence</span>
                </li>
              </ul>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
};
