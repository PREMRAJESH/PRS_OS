export interface ProjectData {
  id: string
  name: string
  slug: string
  tagline: string
  overview: string
  status: 'active' | 'completed' | 'archived'
  github: string
  demo?: string
  stack: TechItem[]
  architecture: string
  challenges: string[]
  learnings: string[]
  deployment: string[]
  files: FileNode[]
}

export interface TechItem {
  name: string
  category: 'frontend' | 'backend' | 'database' | 'infra' | 'ai' | 'tools'
}

export interface FileNode {
  name: string
  type: 'file' | 'dir'
  lang?: string
  children?: FileNode[]
  content?: string
}

const categoryColors: Record<string, string> = {
  frontend: 'text-primary/90 bg-primary/[0.07] border-primary/20',
  backend: 'text-accent bg-accent/[0.07] border-accent/20',
  database: 'text-foreground/70 bg-foreground/[0.05] border-hairline-strong',
  infra: 'text-muted-foreground bg-foreground/[0.04] border-hairline',
  ai: 'text-primary bg-primary/[0.08] border-primary/25',
  tools: 'text-muted-foreground bg-foreground/[0.04] border-hairline',
}

export { categoryColors }

export const projectsData: ProjectData[] = [
  {
    id: 'yojanasaathi',
    name: 'YojanaSaathi',
    slug: 'yojanasaathi',
    tagline: 'Agentic platform that helps Indian citizens discover government welfare schemes',
    overview: 'Agentic platform that helps Indian citizens discover government welfare schemes. Five-agent workflow (intake, eligibility, ranking, document gaps, application drafting). Deterministic eligibility rules instead of LLM decisions.',
    status: 'active',
    github: 'https://github.com/Yojana-Saathi/Yojana-Saathi',
    stack: [
      { name: 'FastAPI', category: 'backend' },
      { name: 'Next.js', category: 'frontend' },
      { name: 'TypeScript', category: 'frontend' },
      { name: 'Supabase/PostgreSQL', category: 'database' },
      { name: 'JWT', category: 'tools' },
      { name: 'OCR-assisted document workflows', category: 'tools' },
    ],
    architecture: 'Five-agent workflow (intake, eligibility, ranking, document gaps, application drafting) with deterministic eligibility rules and OCR-assisted document processing.',
    challenges: [
      'Building deterministic eligibility rules without LLM decisions.',
      'Integrating OCR-assisted document workflows.',
    ],
    learnings: [
      'Five-agent workflow orchestration requires careful state management.',
      'Deterministic rules are more reliable than LLM decisions for eligibility.',
    ],
    deployment: ['Vercel', 'Supabase'],
    files: [
      {
        name: 'Overview.md',
        type: 'file',
        lang: 'md',
        content: 'YojanaSaathi - Overview\n\nAgentic platform that helps Indian citizens discover government welfare schemes.\n\nCore Solution: A five-agent workflow handles scheme discovery: intake, eligibility assessment, ranking, document gap identification, and application drafting.\n\nKey Features: Five-Agent Workflow: Intake, eligibility, ranking, gap analysis, application drafting. Deterministic Eligibility: Rules-based assessment instead of LLM decisions. OCR-Assisted Documents: Document upload and processing.\n\nTechnology: FastAPI backend with Next.js frontend. Supabase/PostgreSQL with Row Level Security. JWT authentication. OCR-assisted document workflows.\n\nDeployment: Vercel serverless. Supabase for database and auth',
      },
    ],
  },
  {
    id: 'fairlens',
    name: 'FairLens',
    slug: 'fairlens',
    tagline: 'Multi-agent AI hiring panel with real-time bias auditing',
    overview: 'Multi-agent AI hiring panel with real-time bias auditing (technical interviewer, culture-fit and seniority agents, a bias auditor, a verdict synthesizer). Stack: Google ADK, Gemini 2.5 Flash, Python, FastAPI, React, SSE streaming, Docker, provider fallback. Built as a Google x Kaggle 5-Day Gen AI Intensive capstone. It simulates a hiring panel; it does not prove hiring fairness.',
    status: 'completed',
    github: 'https://github.com/PREMRAJESH/Fairlens',
    stack: [
      { name: 'Google ADK', category: 'ai' },
      { name: 'Gemini 2.5 Flash', category: 'ai' },
      { name: 'Python', category: 'backend' },
      { name: 'FastAPI', category: 'backend' },
      { name: 'React', category: 'frontend' },
      { name: 'SSE streaming', category: 'infra' },
      { name: 'Docker', category: 'tools' },
      { name: 'provider fallback', category: 'tools' },
    ],
    architecture: 'Multi-agent hiring panel with technical interviewer, culture-fit and seniority agents, a bias auditor, and a verdict synthesizer. Simulates a hiring panel; does not prove hiring fairness.',
    challenges: [
      'Simulating a hiring panel with multiple AI agents.',
      'Real-time bias auditing with Google ADK and Gemini 2.5 Flash.',
      'SSE streaming for live audit updates.',
      'Docker containerization with provider fallback.',
    ],
    learnings: [
      'Google x Kaggle 5-Day Gen AI Intensive capstone structure.',
      'SSE streaming provides responsive live updates.',
      'Provider fallback ensures resilience.',
    ],
    deployment: ['Vercel', 'Docker'],
    files: [
      {
        name: 'Overview.md',
        type: 'file',
        lang: 'md',
        content: 'FairLens - Overview\n\nMulti-agent AI hiring panel with real-time bias auditing.\n\nCore Solution: A simulated hiring panel with four specialized agents: technical interviewer, culture-fit evaluator, seniority assessor, and a bias auditor. A verdict synthesizer combines their outputs.\n\nKey Features: Technical Interviewer Agent: Evaluates coding challenges and technical knowledge. Culture-Fit Agent: Assesses alignment with company values. Seniority Agent: Determines appropriate seniority level. Bias Auditor: Real-time bias detection using Google ADK and Gemini 2.5 Flash. Verdict Synthesizer: Combines all agent outputs into a final recommendation.\n\nImportant Note: This project simulates a hiring panel for demonstration purposes. It does not prove hiring fairness or make employment decisions.\n\nTechnology Stack: Google ADK and Gemini 2.5 Flash for agent orchestration. Python and FastAPI for backend services. React with SSE streaming for real-time UI updates. Docker with provider fallback for deployment.\n\nImportant Note: This project simulates a hiring panel; it does not prove hiring fairness.',
      },
    ],
  },
  {
    id: 'software-mri',
    name: 'Software MRI',
    slug: 'software-mri',
    tagline: 'Code health analysis with 3D dependency graph',
    overview: 'Analyzes a GitHub repository and shows structural health as an interactive 3D dependency graph with circular-dependency detection, complexity hotspots and a technical-debt score.',
    status: 'active',
    github: 'https://github.com/PREMRAJESH/Software-MRI',
    stack: [
      { name: 'React', category: 'frontend' },
      { name: 'Vite', category: 'frontend' },
      { name: 'TypeScript', category: 'frontend' },
      { name: 'Three.js', category: 'tools' },
      { name: 'Express', category: 'backend' },
      { name: 'madge', category: 'tools' },
      { name: 'simple-git', category: 'tools' },
    ],
    architecture: 'React front end with Vite build, Three.js 3D dependency graph visualization. Backend uses Express, madge for dependency analysis, and simple-git for repository scanning.',
    challenges: [
      'Building interactive 3D dependency graphs without performance degradation.',
      'Circular-dependency detection at scale.',
      'Technical-debt score calculation across multiple languages.',
    ],
    learnings: [
      'Three.js provides effective 3D visualization for complex data structures.',
      'madge delivers accurate dependency analysis for modern JavaScript ecosystems.',
      'simple-git enables reliable repository scanning.',
    ],
    deployment: ['Vercel', 'Node.js'],
    files: [
      {
        name: 'Overview.md',
        type: 'file',
        lang: 'md',
        content: 'Software MRI - Overview\n\nCode health analysis with 3D dependency graph.\n\nCore Solution: Scans a GitHub repository and generates an interactive 3D dependency graph showing circular dependencies, complexity hotspots, and a technical-debt score.\n\nKey Features: 3D Dependency Graph: Interactive visualization using Three.js. Circular-Dependency Detection: Identifies circular dependencies across the codebase. Complexity Hotspots: Highlights modules with high cyclomatic complexity. Technical-Debt Score: Weighted score based on multiple code health indicators.\n\nVisualizations: 3D Graph: Navigable dependency network with node weights for complexity. Heatmaps: File-level complexity heatmaps. Score Dashboard: Overall technical-debt score with breakdown by category.\n\nTechnology Stack: Frontend: React, Vite, TypeScript. 3D Visualization: Three.js with SVG and Canvas. Backend: Express, madge for dependency analysis, simple-git for repo scanning. Deployment: Vercel Serverless Functions.',
      },
    ],
  },
  {
    id: 'prs-os',
    name: 'PRS-OS',
    slug: 'prs-os',
    tagline: 'Browser-based desktop with window manager',
    overview: 'This portfolio. A browser-based desktop with a window manager, terminal with virtual filesystem, runtime browser using sandboxed iframes, project explorer and resume viewer.',
    status: 'active',
    github: 'https://github.com/PREMRAJESH/PRS_OS',
    stack: [
      { name: 'Next.js 16', category: 'frontend' },
      { name: 'React 19', category: 'frontend' },
      { name: 'TypeScript', category: 'frontend' },
      { name: 'Tailwind CSS', category: 'frontend' },
      { name: 'Zustand', category: 'infra' },
      { name: 'Framer Motion', category: 'frontend' },
    ],
    architecture: 'Next.js 16 App Router with Zustand state management, Framer Motion for animations, and a custom window manager for desktop-style UI patterns.',
    challenges: [
      'Balancing window freedom with predictable layout constraints.',
      'Managing state across many concurrent windows without performance degradation.',
    ],
    learnings: [
      "Zustand's shallow state tree scales well for window coordinates and z-index.",
      'Framer Motion layout transitions simplify complex window restructuring animation.',
    ],
    deployment: ['Vercel', 'Local network'],
    files: [
      {
        name: 'Overview.md',
        type: 'file',
        lang: 'md',
        content: 'PRS-OS - Overview\n\nBrowser-based desktop with window manager.\n\nCore Functionality: - Window Management: Create, move, resize, and focus multiple overlapping windows. - Terminal with Virtual Filesystem: Sandboxed iframes for safe execution. - Runtime Browser: Open web pages within the desktop environment. - Project Explorer: Browse and open projects from the repo. - Resume Viewer: View academic and professional resume.\n\nTechnical Highlights: - Next.js 16 with App Router for optimal performance and streaming. - Zustand for minimal state management outside the React tree. - Framer Motion for smooth window animations and transitions. - Tailwind CSS 4 for utility-first styling with theme-aware colors.\n\nDeployment: - Vercel (production), local network (development). - Features: Real-time workspace measurement, dynamic window positioning, and sidebar collision avoidance.\n\nFuture: - Multi-monitor support. - Portable mode via static export.',
      },
    ],
  },
  {
    id: 'neuroscan',
    name: 'NeuroScan AI',
    slug: 'neuroscan',
    tagline: 'Explainable brain MRI classifier',
    overview: 'Explainable brain MRI classifier (glioma, meningioma, pituitary, no tumor). Stack: EfficientNetB0 transfer learning, ONNX Runtime, Grad-CAM, OpenCV validation, Flask. Note: "94.05% is a repository-reported test result, not clinical validation." Not a diagnostic product.',
    status: 'active',
    github: 'https://github.com/PREMRAJESH/NeuroScan',
    demo: 'https://neuroscan-pink.vercel.app/',
    stack: [
      { name: 'EfficientNetB0', category: 'ai' },
      { name: 'ONNX Runtime', category: 'ai' },
      { name: 'Grad-CAM', category: 'ai' },
      { name: 'OpenCV', category: 'tools' },
      { name: 'Flask', category: 'backend' },
    ],
    architecture: 'EfficientNetB0 transfer learning model, exported to ONNX format, executed with ONNX Runtime CPU. Grad-CAM provides explainable heatmap overlays. OpenCV validation pipeline for image quality checks.',
    challenges: [
      'Configuring Vercel serverless functions to support CPU-optimized onnxruntime packages.',
      'Developing client-side and server-side image validation checks to ensure only valid MRIs are uploaded.',
    ],
    learnings: [
      'ONNX runtime reduces serverless functions execution latency dramatically compared to TensorFlow.',
      'Automated medical guardrails are crucial to protect diagnostic pipelines from non-MRI inputs.',
    ],
    deployment: ['Vercel Serverless (Flask API + Static)', 'ONNX Runtime CPU'],
    files: [
      {
        name: 'Overview.md',
        type: 'file',
        lang: 'md',
        content: 'NeuroScan AI - Overview\n\nExplainable brain MRI classifier.\n\nCore Solution: Classifies brain MRI scans into four categories: glioma tumor, meningioma tumor, pituitary tumor, or no tumor. Uses EfficientNetB0 transfer learning with ONNX Runtime inference.\n\nKey Features: Four-Class Classification: Glioma, Meningioma, Pituitary, No Tumor. EfficientNetB0 Transfer Learning: Pre-trained model fine-tuned for medical imaging. ONNX Runtime CPU: Fast inference on serverless environments (<150ms). Grad-CAM Heatmaps: Explainable AI overlays on MRI scans. OpenCV Validation: Grayscale and contrast clinical guardrails.\n\nAccuracy Note: 94.05% is a repository-reported test result, not clinical validation.\n\nImportant Note: Not a diagnostic product. Do not use for medical diagnosis.\n\nTechnology Stack: Model Core: EfficientNetB0 (TensorFlow/Keras training), converted to ONNX. Inference Engine: ONNX Runtime CPU. Backend API: Python, Flask. Explainability: Grad-CAM for heatmap overlays. Validation: OpenCV for image quality and grayscale checks.',
      },
    ],
  },
  {
    id: 'darkguard-ai',
    name: 'DarkGuard AI',
    slug: 'darkguard-ai',
    tagline: 'Privacy-first Chrome extension for dark pattern detection',
    overview: 'Privacy-first Chrome extension (Manifest V3) that detects dark patterns using heuristics plus an on-device Transformers.js classifier. Repo: https://github.com/PREMRAJESH/DarkGaurd-AI',
    status: 'completed',
    github: 'https://github.com/PREMRAJESH/DarkGaurd-AI',
    stack: [
      { name: 'Manifest V3', category: 'infra' },
      { name: 'Heuristics', category: 'tools' },
      { name: 'Transformers.js', category: 'ai' },
    ],
    architecture: 'The extension runs heuristics and a lightweight on-device Transformers.js model to classify UI patterns as dark patterns. All processing occurs client-side with no backend dependency.',
    challenges: [
      'Training lightweight models that run efficiently in a Chrome extension environment.',
      'Ensuring zero data exfiltration — all classification happens on-device.',
    ],
    learnings: [
      'Transformers.js enables running ML models entirely in the browser without a backend.',
      'Manifest V3 restrictions require careful handling of background scripts and storage APIs.',
    ],
    deployment: ['Chrome Web Store', 'Local development'],
    files: [
      {
        name: 'Overview.md',
        type: 'file',
        lang: 'md',
        content: 'DarkGuard AI - Overview\n\nPrivacy-first Chrome extension (Manifest V3) that detects dark patterns using heuristics plus an on-device Transformers.js classifier.\n\nCore Solution: The extension runs entirely client-side. It uses heuristics and a lightweight Transformers.js model to detect and classify dark patterns, ensuring no user data leaves the browser.\n\nKey Features: Heuristic Analysis: Rule-based detection of common dark pattern structures (countdown timers, disguised ads, forced action flows). On-Device ML: Transformers.js classifier runs locally for pattern confirmation. Privacy by Design: No network requests; all data stays on the user\'s device. Manifest V3 Compliant: Optimized for the latest Chrome extension security model.\n\nTechnical Details: - Model: Tiny Transformers.js model optimized for browser inference. - Heuristics: regex-based and DOM-structure checks for known dark patterns. - Storage: Chrome sync API for user preferences only, no telemetry.\n\nChrome Web Store Link',
      },
    ],
  },
  {
    id: 'studyflow',
    name: 'StudyFlow',
    slug: 'studyflow',
    tagline: 'AI study planner',
    overview: 'AI study planner. Stack: Next.js 16, React 19, TypeScript, Supabase, Gemini, Vercel AI SDK, Zod.',
    status: 'active',
    github: 'https://github.com/PREMRAJESH/Forge',
    stack: [
      { name: 'Next.js 16', category: 'frontend' },
      { name: 'React 19', category: 'frontend' },
      { name: 'TypeScript', category: 'frontend' },
      { name: 'Supabase', category: 'database' },
      { name: 'Gemini', category: 'ai' },
      { name: 'Vercel AI SDK', category: 'ai' },
      { name: 'Zod', category: 'tools' },
    ],
    architecture: 'Next.js 16 full-stack application with Google Gemini AI for schedule generation, Supabase for database and auth, Vercel AI SDK for prompt orchestration, and Zod for schema validation.',
    challenges: [
      'Designing robust prompts for generating structured study plans consistently.',
      'Configuring real-time Supabase Row Level Security (RLS) policies for user data isolation.',
    ],
    learnings: [
      'Structured JSON output prompting yields highly predictable and valid results from Gemini.',
      'Supabase triggers simplify user profile creations by listening to Auth state changes.',
    ],
    deployment: ['Vercel (Frontend & Serverless API)', 'Supabase (DB, Auth, Storage)'],
    files: [
      {
        name: 'Overview.md',
        type: 'file',
        lang: 'md',
        content: 'StudyFlow - Overview\n\nAI study planner.\n\nCore Solution: Uses Google Gemini AI and the Vercel AI SDK to structure custom schedules dynamically depending on exam dates, difficulty levels, and study progress. The backend utilizes Supabase for real-time state synchronization, authentication, and database services.\n\nKey Features: AI Schedule Generator: Creates personalized, day-by-day learning tasks based on syllabus uploads. Study AI Chatbot: Contextual study assistant answering technical queries. Interactive Pomodoro: Track focus sessions and compile data into analytics.\n\nTechnology Stack: - Frontend: Next.js 16, React 19, TypeScript, Tailwind CSS. - AI Integration: Vercel AI SDK, Google Gemini 2.5 Flash API. - Backend Services: Supabase (Auth, Database, Storage). - Data Validation: Zod Schema Validation.',
      },
    ],
  },
  {
    id: 'omni-mentor',
    name: 'OmniMentor',
    slug: 'omni-mentor',
    tagline: 'Adaptive learning agent workflow',
    overview: 'Adaptive learning agent workflow that works across coding-agent hosts. Repo: https://github.com/PREMRAJESH/OmniMentor',
    status: 'completed',
    github: 'https://github.com/PREMRAJESH/OmniMentor',
    stack: [
      { name: 'Google ADK', category: 'ai' },
    ],
    architecture: 'The workflow orchestration layer sits between coding-agent hosts and the Gemini API, adapting responses based on the host\'s context and the user\'s learning path.',
    challenges: [
      'Ensuring AI responses remain educational and do not provide direct assignment answers.',
      'Managing context across multiple coding-agent hosts with different capabilities.',
    ],
    learnings: [
      'Adapter layers between agents and LLMs are essential for consistent behavior.',
      'SSE streaming provides a responsive, low-latency guidance experience.',
    ],
    deployment: ['Vercel Serverless', 'Local network'],
    files: [
      {
        name: 'Overview.md',
        type: 'file',
        lang: 'md',
        content: 'OmniMentor - Overview\n\nAdaptive learning agent workflow that works across coding-agent hosts.\n\nCore Solution: The workflow sits between coding-agent hosts and the Gemini API, adapting responses based on the host\'s context and the user\'s learning path. Uses Server-Sent Events for real-time guidance streams.\n\nKey Features: Cross-Host Compatibility: Adapts to different coding-agent environments (VS Code, JetBrains, web-based). Personalized Guidance: Provides code reviews, technical answers, and learning recommendations tailored to the user\'s skill level. Educational Safeguards: Explicitly designed to avoid providing direct assignment answers. SSE Streams: Real-time guidance updates via Server-Sent Events.\n\nTechnology Stack: - Google ADK for agent orchestration. - Adapter layers between agents and LLMs for consistent behavior. - SSE streaming for real-time guidance updates.',
      },
    ],
  },
  {
    id: 'codeviz',
    name: 'CodeViz',
    slug: 'codeviz',
    tagline: 'Step-by-step algorithm visualizer',
    overview: 'Step-by-step algorithm visualizer. Stack: Next.js, React, TypeScript, Monaco Editor, Framer Motion. Full instrumentation for JavaScript only; other languages are simulated.',
    status: 'completed',
    github: 'https://github.com/PREMRAJESH/CodeViz',
    demo: 'https://code-visualizer.vercel.app/',
    stack: [
      { name: 'Next.js', category: 'frontend' },
      { name: 'React', category: 'frontend' },
      { name: 'TypeScript', category: 'frontend' },
      { name: 'Monaco Editor', category: 'tools' },
      { name: 'Framer Motion', category: 'frontend' },
    ],
    architecture: 'Next.js client embedding Monaco Editor. Code execution is parsed, and steps are visualised using D3.js trees and custom React diagrams. Full instrumentation for JavaScript only; other languages are simulated.',
    challenges: [
      'Building a performance-safe execution engine that records step-by-step variables state changes without executing arbitrary unsafe user code.',
      'Synchronizing D3 animation layers with variable state transitions without lagging.',
    ],
    learnings: [
      'AST (Abstract Syntax Tree) parsing enables precise execution tracking without needing heavy server runtimes.',
      'Framer Motion layout transitions simplify complex tree restructuring animation.',
    ],
    deployment: ['Vercel (Frontend & Serverless Workspace)'],
    files: [
      {
        name: 'Overview.md',
        type: 'file',
        lang: 'md',
        content: 'CodeViz - Overview\n\nStep-by-step algorithm visualizer.\n\nCore Solution: Parses code into an Abstract Syntax Tree (AST) and generates step-by-step execution states. Students can run algorithms (sorting, searching, tree traversals) and visually step forwards/backwards to see how variables, loops, and memory change.\n\nKey Features: Multi-language Editor: Integrated Monaco Editor with syntax checking (JavaScript instrumented; other languages simulated). Data Structure Tracing: Live visual trees, arrays, and graphs. Variable Inspection Panel: Displays call stack frame histories.\n\nImportant Note: Full instrumentation available for JavaScript only; other languages are simulated representations.\n\nTechnology Stack: - Interface Editor: Monaco Editor (VS Code core). - Visual Rendering: D3.js (Data-Driven Documents), SVG, Canvas. - State Animations: Framer Motion, Tailwind CSS. - Core Platform: Next.js, TypeScript, React.\n\nDeployment: Vercel (Frontend & Serverless Workspace)',
      },
    ],
  },
  {
    id: 'page-pulse',
    name: 'Page Pulse',
    slug: 'page-pulse',
    tagline: 'Secure URL audit tool with SSRF protection',
    overview: 'Secure URL audit tool with SSRF protection. Stack: Next.js 16, TypeScript, Cheerio, Vitest. Live: https://page-pulse-delta-mocha.vercel.app/ Repo: https://github.com/PREMRAJESH/Page-Pulse',
    status: 'completed',
    github: 'https://github.com/PREMRAJESH/Page-Pulse',
    demo: 'https://page-pulse-delta-mocha.vercel.app/',
    stack: [
      { name: 'Next.js 16', category: 'frontend' },
      { name: 'TypeScript', category: 'frontend' },
      { name: 'Cheerio', category: 'tools' },
      { name: 'Vitest', category: 'tools' },
    ],
    architecture: 'Server-side audit routes use Cheerio to parse HTML and extract metrics, protected by SSRF guards. Results are validated with Vitest and displayed in a dashboard interface.',
    challenges: [
      'Ensuring SSRF protections prevent arbitrary internal URL access.',
      'Balancing thorough audit coverage with execution time limits.',
    ],
    learnings: [
      'Cheerio provides fast, lightweight HTML parsing for server-side scripts.',
      'Vitest offers zero-configuration testing that works well in CI pipelines.',
    ],
    deployment: ['Vercel'],
    files: [
      {
        name: 'Overview.md',
        type: 'file',
        lang: 'md',
        content: 'Page Pulse - Overview\n\nSecure URL audit tool with SSRF protection.\n\nCore Solution: Audits web pages for performance metrics and security headers, using Cheerio for HTML parsing and Vitest for test validation. All audits are performed with strict SSRF guards to prevent internal URL access.\n\nKey Features: SSRF-Protected Audits: Only publicly reachable URLs are audited; internal services are protected. Performance Metrics: Captures LCP, FID, CLS from page markup. Security Headers: Detects and reports on missing or misconfigured security headers. Vitest Validation: All audit logic is covered by unit tests.\n\nTechnology Stack: - Frontend: Next.js 16, TypeScript, Tailwind CSS. - Parsing: Cheerio for server-side HTML parsing. - Testing: Vitest for unit tests and validation.\n\nDeployment: Vercel Serverless.',
      },
    ],
  },
]