export const initialJobs = [
  {
    id: "job-1",
    title: "Lead AI Engineer",
    company: "NeuralFlow Solutions",
    logo: "⚡",
    salary: "$140,000 - $180,000",
    location: "San Francisco, CA",
    type: "Remote",
    category: "AI & Data Science",
    experience: "Senior (5+ yrs)",
    description: "Shape the future of machine learning systems. We are seeking a Lead AI Engineer to scale our large language model pipelines and build generative features for enterprise consumers.",
    skills: ["Python", "PyTorch", "LLMs", "Transformers", "MLOps"],
    posted: "1 day ago",
    featured: true
  },
  {
    id: "job-2",
    title: "Senior Full Stack Developer",
    company: "SynergyCloud",
    logo: "☁️",
    salary: "$120,000 - $150,000",
    location: "Austin, TX",
    type: "Hybrid",
    category: "Software Engineering",
    experience: "Senior (4+ yrs)",
    description: "Join our core team building high-performance collaborative workspaces. You will develop secure, real-time React components and scale our Node.js microservices.",
    skills: ["React", "Node.js", "MongoDB", "WebSockets", "AWS"],
    posted: "2 days ago",
    featured: true
  },
  {
    id: "job-3",
    title: "UI/UX Product Designer",
    company: "Metaverse Labs",
    logo: "🔮",
    salary: "$105,000 - $130,000",
    location: "New York, NY",
    type: "Remote",
    category: "Design",
    experience: "Mid-level (2+ yrs)",
    description: "Craft glassmorphic interfaces, interactive prototypes, and 3D dashboards for our next-gen decentralized social and collaboration platforms.",
    skills: ["Figma", "Interaction Design", "Framer Motion", "3D Web", "CSS Grid"],
    posted: "Just now",
    featured: true
  },
  {
    id: "job-4",
    title: "DevOps & Cloud Architect",
    company: "QuantumSystems",
    logo: "🧬",
    salary: "$150,000 - $190,000",
    location: "Seattle, WA",
    type: "On-site",
    category: "Cloud & DevOps",
    experience: "Expert (6+ yrs)",
    description: "Design fault-tolerant cloud infrastructures, orchestrate Kubernetes clusters, and automate secure continuous delivery pipelines for global services.",
    skills: ["Kubernetes", "Docker", "Terraform", "CI/CD", "GCP"],
    posted: "4 days ago",
    featured: false
  },
  {
    id: "job-5",
    title: "Junior Frontend Engineer",
    company: "Aetheria Interactive",
    logo: "🌌",
    salary: "$75,000 - $95,000",
    location: "Denver, CO",
    type: "Remote",
    category: "Software Engineering",
    experience: "Entry Level (0-2 yrs)",
    description: "Learn and grow in a fast-paced environment. Develop beautiful responsive pages using React.js, clean CSS systems, and custom hooks under mentorship.",
    skills: ["JavaScript", "HTML5", "CSS3", "React", "Git"],
    posted: "3 days ago",
    featured: false
  },
  {
    id: "job-6",
    title: "Product Marketing Manager",
    company: "GrowthHacks AI",
    logo: "📈",
    salary: "$90,000 - $115,000",
    location: "Chicago, IL",
    type: "Hybrid",
    category: "Marketing",
    experience: "Mid-level (3+ yrs)",
    description: "Execute user acquisition strategies, launch campaigns across digital channels, analyze funnel analytics, and structure branding for B2B AI tools.",
    skills: ["Product Strategy", "Funnel Optimization", "SEO", "Copywriting", "Analytics"],
    posted: "5 days ago",
    featured: false
  }
];

export const initialApplicants = [
  {
    id: "app-1",
    candidateName: "Smaran Kumar",
    candidateEmail: "smaran.kumar@example.com",
    appliedRole: "Senior Full Stack Developer",
    appliedJobId: "job-2",
    resumeScore: 88,
    status: "Interview",
    appliedDate: "May 28, 2026",
    skills: ["React", "Node.js", "MongoDB", "JavaScript"],
    avatar: "https://api.dicebear.com/7.x/adventurer/svg?seed=Smaran"
  },
  {
    id: "app-2",
    candidateName: "Elena Rostova",
    candidateEmail: "elena.r@example.com",
    appliedRole: "UI/UX Product Designer",
    appliedJobId: "job-3",
    resumeScore: 92,
    status: "Shortlisted",
    appliedDate: "June 01, 2026",
    skills: ["Figma", "CSS Grid", "Interaction Design"],
    avatar: "https://api.dicebear.com/7.x/adventurer/svg?seed=Elena"
  },
  {
    id: "app-3",
    candidateName: "Marcus Vance",
    candidateEmail: "marcus.v@example.com",
    appliedRole: "Lead AI Engineer",
    appliedJobId: "job-1",
    resumeScore: 74,
    status: "Applied",
    appliedDate: "June 02, 2026",
    skills: ["Python", "PyTorch", "LLMs"],
    avatar: "https://api.dicebear.com/7.x/adventurer/svg?seed=Marcus"
  }
];

export const skillAssessments = {
  "Software Engineering": [
    {
      id: "se-1",
      question: "Which of the following describes the Virtual DOM mechanism in React?",
      options: [
        "A full copy of the native DOM that browser renders.",
        "An in-memory lightweight representation of the real DOM synced with ReactDOM via reconciliation.",
        "An automated security layer preventing XSS attacks.",
        "A caching server sitting between React and browser engines."
      ],
      correctIndex: 1
    },
    {
      id: "se-2",
      question: "What is the primary benefit of index indexing in a MongoDB database?",
      options: [
        "Increases database write speeds and schema complexity.",
        "Enforces strict relational ACID transactions.",
        "Reduces query execution times by avoiding complete collection scans.",
        "Compresses document storage on hard drives automatically."
      ],
      correctIndex: 2
    }
  ],
  "Design": [
    {
      id: "des-1",
      question: "Which visual style uses frosted glass overlay effect, borders, background blur, and layered shadows?",
      options: [
        "Flat Minimalist UI",
        "Skeuomorphism",
        "Neumorphism",
        "Glassmorphism"
      ],
      correctIndex: 3
    }
  ],
  "AI & Data Science": [
    {
      id: "ai-1",
      question: "What does the 'Self-Attention' mechanism enable in Transformer neural networks?",
      options: [
        "Allows parallel input processing and computes dynamic dependencies between words regardless of distance.",
        "Enforces recursion in sequence models to prevent gradients from exploding.",
        "Compresses high-dimensional word vectors into single binary registers.",
        "Optimizes battery efficiency for LLMs running on mobile edge hardware."
      ],
      correctIndex: 0
    }
  ]
};

export const careerRoadmaps = {
  "Frontend Engineer": [
    { step: 1, title: "Modern CSS Mastery", desc: "Understand Grid, Flexbox, custom animations, custom properties, and variable fonts." },
    { step: 2, title: "Advanced React & State Architecture", desc: "Deep dive into React Hooks, Context API, Redux/Zustand, and asynchronous rendering." },
    { step: 3, title: "Performance & SEO Optimization", desc: "Learn bundle analysis, Code Splitting, Next.js SSG/SSR, and Core Web Vitals targets." },
    { step: 4, title: "UI Testing & Testing Frameworks", desc: "Write comprehensive unit and integration tests using Jest, Vitest, and Cypress." }
  ],
  "Full Stack AI Developer": [
    { step: 1, title: "Full Stack Node/Express + Databases", desc: "Build secure REST/GraphQL API pathways, utilize MongoDB/PostgreSQL schemas." },
    { step: 2, title: "API Integration of LLMs & Vector DBs", desc: "Integrate OpenAI/Gemini endpoints, work with LangChain, ChromaDB, and Pinecone vectors." },
    { step: 3, title: "Model Deployment & Orchestration", desc: "Deploy fine-tuned models to GCP/AWS, set up FastAPI, Dockerize workloads, use Redis caches." }
  ],
  "Product Designer": [
    { step: 1, title: "Visual Design Core & UX Research", desc: "Master spacing, responsive layouts, color theories, information architecture, and user interviews." },
    { step: 2, title: "Advanced Prototyping & Motion", desc: "Build stateful interactive prototypes in Figma, and micro-interactions in Framer/Spline." },
    { step: 3, title: "Design Systems & Hand-off", desc: "Create enterprise tokens, dark/light theme systems, and streamline UI developers handoff." }
  ]
};

export const blogs = [
  {
    id: "blog-1",
    title: "Mastering Glassmorphism: The Modern Web Trend",
    excerpt: "Discover the visual mechanics of background-blur, translucency, and shadows to build modern, futuristic web layouts.",
    author: "Elena Rostova",
    date: "May 30, 2026",
    category: "Design",
    readTime: "5 min read",
    content: "Glassmorphism is a visual trend that mimics the properties of frosted glass. Combining dark background gradients, semi-transparent borders, and background-filter: blur, developers can design immersive and beautiful interfaces that look 3D and premium..."
  },
  {
    id: "blog-2",
    title: "How to Build a High-Scoring Tech Resume",
    excerpt: "What are recruiters and AI parsers actually looking for in your developer resume? Learn the best keywords and formatting rules.",
    author: "Marcus Vance",
    date: "June 01, 2026",
    category: "Careers",
    readTime: "8 min read",
    content: "Resume parsers operate on semantic extraction. By aligning structural sections, utilizing clean Bullet points, listing target key skills (e.g. React, MLOps, CI/CD), and framing accomplishments with metrics, you ensure higher scoring in modern applicant tracking platforms..."
  }
];

export const faqs = [
  {
    q: "How does the AI Resume Analyzer score my resume?",
    a: "Our parser checks your resume text for relevant technical skill keywords, formats structural sections (Experience, Projects, Education), detects visual indicators, and measures keyword density compared to standard roles in SmaranJobs."
  },
  {
    q: "Are the Skill Assessment certifications visible to employers?",
    a: "Yes! Completing assessment tests adds a digital verified badge to your Candidate Profile and boosts your ranking inside the Employer's Candidate Recommendation Feed."
  },
  {
    q: "How can I post jobs as an Employer?",
    a: "Switch your account type to 'Employer' using the role-toggle in the top navigation menu. Once active, your Dashboard displays custom Employer tools, metrics, and a job posting portal."
  }
];
