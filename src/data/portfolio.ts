export const PERSONAL_INFO = {
  fullName: 'Divi Devi Sri Naga Prasad',
  shortLogo: 'D/DEV',
  identity: 'Full-Stack Developer & Creative Technologist',
  location: 'Hyderabad, India',
  education: 'B.Tech in Computer Science and Design',
  institution: 'MLR Institute of Technology, Hyderabad',
  institutionShort: 'MLR Institute of Technology',
  field: 'Computer Science and Design',
  graduation: '2026',
  interests: 'AI, Web Development, 3D Experiences, Automation',
  linkedin: 'https://www.linkedin.com/in/ddevvs/',
  githubPlaceholder: '[ADD_GITHUB_URL]',
  emailPlaceholder: '[ADD_EMAIL]',
  heroTagline: 'Building intelligent ideas into extraordinary digital experiences.',
  footerQuote: 'Designed with curiosity. Built with code.',
  aboutParagraphs: [
    "I'm an aspiring developer from Hyderabad, India, interested in exploring the intersection of technology, creativity, and innovation.",
    'From machine learning experiments to interactive web applications, I enjoy turning ideas into working digital products.',
    'I believe great software should not only work well but also create meaningful experiences.',
  ],
  bioExtended:
    'I enjoy exploring artificial intelligence, full-stack development, machine learning, automation, and creative web technologies — transforming complex ideas into meaningful digital experiences through curiosity and continuous experimentation.',
} as const

export interface NavItem {
  id: string
  label: string
}

export const NAV_ITEMS: NavItem[] = [
  { id: 'home', label: 'HOME' },
  { id: 'about', label: 'ABOUT' },
  { id: 'skills', label: 'SKILLS' },
  { id: 'projects', label: 'PROJECTS' },
  { id: 'journey', label: 'JOURNEY' },
  { id: 'contact', label: 'CONTACT' },
]

export type TechCategory = 'Language' | 'Frontend & 3D' | 'Backend & Data' | 'AI & Tooling'

export interface TechItem {
  id: string
  name: string
  category: TechCategory
  description: string
  accent: 'neon' | 'blue' | 'violet'
  glyph: string
}

export const TECH_STACK: TechItem[] = [
  {
    id: 'python',
    name: 'PYTHON',
    category: 'Language',
    description: 'Core language for machine learning pipelines, APIs, automation, and rapid experimentation.',
    accent: 'neon',
    glyph: 'Py',
  },
  {
    id: 'javascript',
    name: 'JAVASCRIPT',
    category: 'Language',
    description: 'Dynamic scripting driving interactive web interfaces, asynchronous flows, and modern apps.',
    accent: 'blue',
    glyph: 'JS',
  },
  {
    id: 'react',
    name: 'REACT',
    category: 'Frontend & 3D',
    description: 'Component-driven architecture for building responsive, stateful user interfaces.',
    accent: 'blue',
    glyph: 'Re',
  },
  {
    id: 'threejs',
    name: 'THREE.JS',
    category: 'Frontend & 3D',
    description: 'Real-time WebGL rendering, procedural geometry, shaders, and interactive 3D worlds.',
    accent: 'neon',
    glyph: '3D',
  },
  {
    id: 'html',
    name: 'HTML',
    category: 'Frontend & 3D',
    description: 'Semantic, accessible document foundations engineered for clean web structure.',
    accent: 'blue',
    glyph: '<>',
  },
  {
    id: 'css',
    name: 'CSS',
    category: 'Frontend & 3D',
    description: 'Precision layouts, fluid typography, lighting, glassmorphism, and motion choreography.',
    accent: 'violet',
    glyph: '{}',
  },
  {
    id: 'sql',
    name: 'SQL',
    category: 'Backend & Data',
    description: 'Relational data modeling, querying, indexing, and structured persistence workflows.',
    accent: 'blue',
    glyph: 'DB',
  },
  {
    id: 'machine-learning',
    name: 'MACHINE LEARNING',
    category: 'AI & Tooling',
    description: 'Supervised modeling, feature engineering, classification, and applied AI experiments.',
    accent: 'neon',
    glyph: 'ML',
  },
  {
    id: 'tailwind',
    name: 'TAILWIND CSS',
    category: 'Frontend & 3D',
    description: 'Utility-first styling system for rapid, consistent, responsive design execution.',
    accent: 'blue',
    glyph: 'TW',
  },
  {
    id: 'git',
    name: 'GIT',
    category: 'AI & Tooling',
    description: 'Version control workflows enabling structured iteration, branching, and collaboration.',
    accent: 'violet',
    glyph: 'Gt',
  },
  {
    id: 'flask',
    name: 'FLASK',
    category: 'Backend & Data',
    description: 'Lightweight Python web framework for prototyping REST endpoints and ML inference demos.',
    accent: 'neon',
    glyph: 'Fl',
  },
  {
    id: 'fastapi',
    name: 'FASTAPI',
    category: 'Backend & Data',
    description: 'High-performance asynchronous Python APIs with type-safe schemas and clean docs.',
    accent: 'neon',
    glyph: 'FA',
  },
]

export type ProjectVisualType = 'fraud' | 'deals' | 'influencer' | 'nikacast'

export interface ProjectItem {
  id: string
  number: string
  title: string
  tagline: string
  description: string
  extendedSummary: string
  highlights: string[]
  technologies: string[]
  category: string
  accent: 'neon' | 'blue' | 'violet'
  visual: ProjectVisualType
  githubUrl: string | null
  liveUrl: string | null
  statusLabel: string
}

export const PROJECTS: ProjectItem[] = [
  {
    id: 'fraud-sentinel',
    number: '01',
    title: 'FRAUD SENTINEL',
    tagline: 'Intelligent UPI Transaction Risk Detection',
    description:
      'An intelligent UPI fraud detection project using machine learning to identify potentially fraudulent transactions.',
    extendedSummary:
      'Explores how supervised learning models evaluate transaction patterns and anomalies to flag suspicious UPI activity before settlement. Built to compare classic linear baselines with ensemble tree classifiers.',
    highlights: [
      'Comparative modeling across Logistic Regression, Random Forest, and XGBoost',
      'Feature inspection around transaction timing, amounts, and behavioral deviation',
      'Focused on minimizing missed fraud signals while keeping decision paths interpretable',
    ],
    technologies: ['Python', 'Machine Learning', 'Random Forest', 'XGBoost', 'Logistic Regression'],
    category: 'Machine Learning · Security',
    accent: 'neon',
    visual: 'fraud',
    githubUrl: null,
    liveUrl: null,
    statusLabel: 'ML Project',
  },
  {
    id: 'luffy-deals',
    number: '02',
    title: 'LUFFY DEALS',
    tagline: 'Automated Deal Discovery & Distribution',
    description: 'A Telegram-based deals discovery and distribution platform.',
    extendedSummary:
      'Designed around fast ingestion, structured storage, and timely broadcasting of curated deals directly to Telegram channels using an async Python backend.',
    highlights: [
      'FastAPI service layer for handling deal ingestion and dispatch pipelines',
      'PostgreSQL schema for tracking offers, deduplication, and message history',
      'Telegram Bot API integration for automated channel publishing',
    ],
    technologies: ['Python', 'FastAPI', 'PostgreSQL', 'Telegram API'],
    category: 'Backend · Automation',
    accent: 'blue',
    visual: 'deals',
    githubUrl: null,
    liveUrl: null,
    statusLabel: 'Backend Platform',
  },
  {
    id: 'ai-influencer',
    number: '03',
    title: 'AI INFLUENCER',
    tagline: 'Virtual Persona & Generative Media Lab',
    description:
      'An experimental AI virtual influencer project exploring digital personalities and AI-generated content.',
    extendedSummary:
      'Investigates the intersection of character consistency, generative AI workflows, and web-based presentation to experiment with synthetic digital identities.',
    highlights: [
      'Explores open-source model ecosystems via Hugging Face',
      'Structured experimentation with persona tone, prompts, and visual identity',
      'Combines Python AI pipelines with modern web presentation',
    ],
    technologies: ['Python', 'AI', 'Hugging Face', 'Web Technologies'],
    category: 'Generative AI · Experiment',
    accent: 'violet',
    visual: 'influencer',
    githubUrl: null,
    liveUrl: null,
    statusLabel: 'Experimental Lab',
  },
  {
    id: 'nikacast',
    number: '04',
    title: 'NIKACAST',
    tagline: 'Lightweight iPhone-to-Mac Game Streaming',
    description: 'An experimental lightweight iPhone-to-Mac game streaming application concept.',
    extendedSummary:
      'A systems and UX concept focused on low-overhead screen mirroring and responsive game streaming between iOS and macOS devices with minimal visual clutter.',
    highlights: [
      'Focused on lightweight local streaming architecture concepts',
      'Cross-device workflow thinking across macOS and iOS ecosystems',
      'Emphasis on responsiveness and minimal latency overhead',
    ],
    technologies: ['macOS', 'iOS Integration', 'Streaming Technologies'],
    category: 'Systems Concept · Streaming',
    accent: 'blue',
    visual: 'nikacast',
    githubUrl: null,
    liveUrl: null,
    statusLabel: 'Concept Prototype',
  },
]

export interface JourneyItem {
  id: string
  step: string
  phase: string
  title: string
  description: string
  tags: string[]
  accent: 'neon' | 'blue' | 'violet'
}

export const JOURNEY_TIMELINE: JourneyItem[] = [
  {
    id: 'academic',
    step: '01',
    phase: 'Academic Foundation · Class of 2026',
    title: 'MLR Institute of Technology',
    description:
      'Pursuing a B.Tech in Computer Science and Design in Hyderabad, bridging core engineering principles with visual thinking and user-centered design.',
    tags: ['Computer Science', 'Design', 'Hyderabad'],
    accent: 'neon',
  },
  {
    id: 'python-dev',
    step: '02',
    phase: 'Core Foundations',
    title: 'Exploring Python & Software Development',
    description:
      'Built strong fundamentals in Python, JavaScript, SQL, and Git — turning classroom theory into structured scripts, APIs, and problem-solving workflows.',
    tags: ['Python', 'JavaScript', 'SQL'],
    accent: 'blue',
  },
  {
    id: 'ml-lab',
    step: '03',
    phase: 'Applied Intelligence',
    title: 'Machine Learning Experimentation',
    description:
      'Dove into data preprocessing, classification algorithms, and model comparison through hands-on projects such as UPI fraud detection with Fraud Sentinel.',
    tags: ['Random Forest', 'XGBoost', 'Data Modeling'],
    accent: 'neon',
  },
  {
    id: 'personal-apps',
    step: '04',
    phase: 'Building & Shipping',
    title: 'Building Personal Applications',
    description:
      'Moved from experiments to end-to-end applications — connecting FastAPI, Flask, PostgreSQL, and external APIs like Telegram into working digital systems.',
    tags: ['FastAPI', 'Flask', 'Full-Stack'],
    accent: 'blue',
  },
  {
    id: 'ai-tech',
    step: '05',
    phase: 'Frontier Exploration',
    title: 'Exploring AI-Powered Technologies',
    description:
      'Experimenting with Hugging Face ecosystems, automation workflows, and generative concepts like the AI Influencer virtual persona lab.',
    tags: ['AI', 'Hugging Face', 'Automation'],
    accent: 'violet',
  },
  {
    id: 'creative-3d',
    step: '06',
    phase: 'Current Focus',
    title: 'Developing Immersive 3D Web Experiences',
    description:
      'Combining React, Three.js, React Three Fiber, GSAP, and motion design to craft cinematic digital interfaces that feel alive and deeply interactive.',
    tags: ['Three.js', 'React Three Fiber', 'Motion'],
    accent: 'neon',
  },
]
