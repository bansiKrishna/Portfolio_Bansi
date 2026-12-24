export interface SkillCategory {
  id: string;
  title: string;
  description: string;
  icon: "code" | "layout" | "server" | "brain" | "database" | "wrench";
  skills: string[];
}

export interface ExperienceItem {
  id: string;
  company: string;
  role: string;
  period: string;
  type: string;
  location?: string;
  highlights: string[];
  tags: string[];
}

export interface ProjectItem {
  id: string;
  shortTitle: string;
  title: string;
  category: "Full-Stack" | "AI & ML";
  status: string;
  summary: string;
  features: string[];
  tech: string[];
  githubUrl?: string;
  liveUrl?: string;
  previewTheme: "portal" | "rag" | "pet-ai" | "blood";
  architectureNodes: string[];
  metricsLabel: string;
}

export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  period?: string;
  scoreLabel: string;
  scoreValue: string;
  details: string;
}

export const PORTFOLIO_PROFILE = {
  name: "S. Bansi Krishna Achary",
  shortName: "Bansi Krishna",
  brandMark: "BK",
  title: "Aspiring Software Engineer | Java Full-Stack Developer | AI & Machine Learning",
  headline: "Building Intelligent Solutions Through Code.",
  subheadline:
    "I'm Bansi Krishna Achary, a Computer Science undergraduate and software developer building full-stack applications, AI-powered products, and scalable backend systems.",
  positioning:
    "A software developer focused on building scalable full-stack applications, AI-powered systems, backend architectures, and practical technology solutions.",
  availability: "Available for internship & entry-level opportunities",
  location: "Berhampur, Odisha, India",
  email: "acharybansi@gmail.com",
  phone: "+91 7205221416",
  github: "https://github.com/bansiKrishna",
  linkedin: "https://www.linkedin.com/in/s-bansi-krishna-achary/",
  educationSummary: "B.Tech in Computer Science and Engineering · PMEC · 2023–2027 · CGPA 8.31",
} as const;

export const ABOUT_PARAGRAPHS = [
  "I am a Computer Science and Engineering undergraduate at Parala Maharaja Engineering College (2023–2027, CGPA 8.31) focused on turning complex workflows into reliable, maintainable software.",
  "My core engineering work spans Java and Spring Boot backend development, REST API design, relational database architecture with PostgreSQL and MySQL, and modern frontend interfaces built with React, Next.js, TypeScript, and Tailwind CSS.",
  "Alongside full-stack development, I build applied AI and machine learning systems using Python, TensorFlow, PyTorch, and Retrieval-Augmented Generation (RAG) workflows—combining structured software architecture with practical model evaluation and integration.",
];

export const VERIFIABLE_HIGHLIGHTS = [
  { label: "B.Tech CGPA", value: "8.31", subtext: "PMEC · 2023–2027" },
  { label: "Internships & Research", value: "3", subtext: "Full-Stack, DL & Research" },
  { label: "Featured Projects", value: "4", subtext: "Full-Stack & AI/ML" },
  { label: "API Endpoints Built", value: "10+", subtext: "During Elevate Labs internship" },
] as const;

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: "programming",
    title: "Programming",
    description: "Core languages for systems, backend services, scripting, and data querying.",
    icon: "code",
    skills: ["C++", "Java", "Python", "JavaScript", "SQL", "C"],
  },
  {
    id: "frontend",
    title: "Frontend",
    description: "Responsive, accessible interfaces built with modern component architectures.",
    icon: "layout",
    skills: ["React", "Next.js", "TypeScript", "Tailwind CSS"],
  },
  {
    id: "backend",
    title: "Backend",
    description: "Structured APIs, authentication, ORM layers, and server-side architecture.",
    icon: "server",
    skills: ["Java", "Spring Boot", "Node.js", "REST APIs", "Hibernate", "JPA"],
  },
  {
    id: "ai-ml",
    title: "AI & Machine Learning",
    description: "Model training, deep learning experimentation, and data analysis pipelines.",
    icon: "brain",
    skills: [
      "Machine Learning",
      "Deep Learning",
      "TensorFlow",
      "PyTorch",
      "Scikit-learn",
      "NumPy",
      "Pandas",
      "Matplotlib",
    ],
  },
  {
    id: "databases",
    title: "Databases",
    description: "Relational, document, caching, and cloud-hosted data storage platforms.",
    icon: "database",
    skills: ["PostgreSQL", "MySQL", "SQLite", "MongoDB", "Redis", "Supabase"],
  },
  {
    id: "tools",
    title: "Tools & Platforms",
    description: "Version control, containerization, orchestration, and API testing.",
    icon: "wrench",
    skills: ["Git", "GitHub", "Docker", "Kubernetes", "Postman"],
  },
];

export const EXPERIENCE_ITEMS: ExperienceItem[] = [
  {
    id: "elevate-labs",
    company: "Elevate Labs",
    role: "Full Stack Developer Intern",
    period: "Internship",
    type: "Full-Stack Engineering",
    highlights: [
      "Engineered 3+ full-stack features using Java, Spring Boot, React, TypeScript, and Tailwind CSS.",
      "Developed 10+ REST APIs with CRUD operations, authentication, and database integration.",
      "Integrated React components with backend APIs for cohesive end-to-end user workflows.",
      "Used Git and GitHub for collaborative development, code management, and debugging.",
    ],
    tags: ["Java", "Spring Boot", "React", "TypeScript", "Tailwind CSS", "REST APIs", "Git"],
  },
  {
    id: "data-pro",
    company: "Data Pro – Empowering Skills",
    role: "Deep Learning Intern",
    period: "May 2026 – July 2026",
    type: "AI & Deep Learning",
    highlights: [
      "Developed and evaluated ML/DL models using Python, TensorFlow, and PyTorch.",
      "Developed an AI Pet Healthcare Analysis and Recommendation System.",
      "Conducted structured model training, hyperparameter tuning, and evaluation experiments.",
    ],
    tags: ["Python", "TensorFlow", "PyTorch", "Machine Learning", "Deep Learning"],
  },
  {
    id: "pmec-research",
    company: "Parala Maharaja Engineering College (PMEC)",
    role: "Research Sensitization & Innovative Project Development",
    period: "June 2025 – July 2025",
    type: "Research & Development",
    highlights: [
      "Developed a temporal K-ary tree disease simulation for epidemiological modeling.",
      "Built a full-stack web portal using React, Spring Boot, and PostgreSQL.",
      "Implemented contact tracing, infection tracking, and quarantine analysis modules.",
    ],
    tags: ["React", "Spring Boot", "PostgreSQL", "Simulation", "Contact Tracing"],
  },
];

export const PROJECT_ITEMS: ProjectItem[] = [
  {
    id: "pmec-service-portal",
    shortTitle: "PMEC Student Service Portal",
    title: "PMEC Student Service Portal – ORTPSA-Aligned Digital Campus Platform",
    category: "Full-Stack",
    status: "Featured Platform",
    summary:
      "A role-based digital campus platform designed to digitize student services and administrative workflows at PMEC with secure multi-role approvals.",
    features: [
      "Role-based authentication and authorization with JWT security",
      "Student service request management and tracking",
      "Bonafide certificate request and approval workflow",
      "Semester registration and multi-role administrative workflows",
      "REST API architecture backed by PostgreSQL database integration",
    ],
    tech: [
      "React",
      "TypeScript",
      "Java",
      "Spring Boot",
      "PostgreSQL",
      "Spring Security",
      "JWT",
      "Tailwind CSS",
      "shadcn/ui",
    ],
    githubUrl: "https://github.com/bansiKrishna/PMEC-Service-Portal",
    previewTheme: "portal",
    architectureNodes: ["React + TS Client", "Spring Security + JWT", "REST Workflow API", "PostgreSQL"],
    metricsLabel: "ORTPSA-aligned workflow architecture",
  },
  {
    id: "rag-github-assistant",
    shortTitle: "GitHub Repository AI Assistant",
    title: "RAG-Based GitHub Repository AI Assistant",
    category: "AI & ML",
    status: "AI Intelligence",
    summary:
      "An AI-powered codebase intelligence platform that allows developers to connect GitHub repositories and ask context-aware questions about their code.",
    features: [
      "GitHub OAuth authentication and repository synchronization",
      "RAG-based code indexing with vector retrieval",
      "Context-aware question answering grounded in repository source",
      "Streaming AI responses using Server-Sent Events (SSE)",
      "Chat session management with Markdown rendering and source citations",
    ],
    tech: ["Next.js", "Spring Boot", "PostgreSQL", "GitHub OAuth", "RAG", "Vector Retrieval"],
    previewTheme: "rag",
    architectureNodes: ["GitHub OAuth Sync", "RAG Vector Index", "SSE Streaming API", "Next.js Chat UI"],
    metricsLabel: "Streaming RAG + source citations",
  },
  {
    id: "ai-pet-healthcare",
    shortTitle: "AI Pet Healthcare System",
    title: "AI Pet Healthcare Analysis and Recommendation System",
    category: "AI & ML",
    status: "Deep Learning",
    summary:
      "An AI-based healthcare analysis system built during my Deep Learning internship that processes multiple pet health parameters to assess potential risks and provide recommendations.",
    features: [
      "Multi-parameter health input preprocessing and feature engineering",
      "Machine learning and deep learning model training and evaluation",
      "Risk assessment workflow with structured recommendation output",
      "Built with reproducible Python data science pipelines",
    ],
    tech: ["Python", "TensorFlow", "PyTorch", "NumPy", "Pandas", "Scikit-learn"],
    previewTheme: "pet-ai",
    architectureNodes: ["Health Parameters", "Pandas / NumPy Prep", "TF / PyTorch Models", "Risk Guidance"],
    metricsLabel: "Data Pro internship project",
  },
  {
    id: "bloodconnect",
    shortTitle: "BloodConnect",
    title: "BloodConnect – Smart Emergency Blood Finder",
    category: "Full-Stack",
    status: "Community Utility",
    summary:
      "A blood donor management and matching platform connecting emergency donors and hospitals with location-aware discovery.",
    features: [
      "Location-based donor matching within a 10 km radius",
      "Blood-group filtering for fast emergency lookup",
      "Donor and hospital record management workflows",
      "Configured for Firebase and Render deployment",
    ],
    tech: ["React", "Node.js", "MySQL", "Tailwind CSS"],
    previewTheme: "blood",
    architectureNodes: ["React Interface", "Node.js Matching API", "10 km Geo Filter", "MySQL Storage"],
    metricsLabel: "10 km radius blood-group matching",
  },
];

export const EDUCATION_ITEMS: EducationItem[] = [
  {
    id: "btech",
    degree: "B.Tech in Computer Science and Engineering",
    institution: "Parala Maharaja Engineering College (PMEC)",
    period: "2023 – 2027",
    scoreLabel: "CGPA",
    scoreValue: "8.31",
    details:
      "Core focus on software engineering, data structures, backend architecture, databases, and applied machine learning.",
  },
  {
    id: "class-12",
    degree: "Class XII (Higher Secondary)",
    institution: "Khallikote Higher Secondary School",
    scoreLabel: "Percentage",
    scoreValue: "85.67%",
    details: "Strong foundation in mathematics, physics, and analytical problem-solving.",
  },
  {
    id: "class-10",
    degree: "Class X (Secondary)",
    institution: "Maa Saraswati Vidya Mandir",
    scoreLabel: "Percentage",
    scoreValue: "84.67%",
    details: "Consistent academic performance building core quantitative and computing discipline.",
  },
];

export const SUGGESTED_AI_QUESTIONS = [
  "Who is Bansi Krishna?",
  "What technologies does he work with?",
  "Explain the PMEC Service Portal.",
  "What is his experience with Spring Boot?",
  "Explain his GitHub Repository AI Assistant.",
  "What internships has he completed?",
  "Is he familiar with RAG?",
  "How can I contact him?",
  "Show his resume.",
];
