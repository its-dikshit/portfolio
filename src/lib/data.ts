import {
  Code2,
  Brain,
  Database,
  Server,
  Wrench,
  LineChart,
} from 'lucide-react'

export const personalInfo = {
  name: 'Vishnu Dixit',
  title: 'AI & Full-Stack Engineer',
  email: 'vishnudixi7@gmail.com',
  phone: '+91-7452914181',
  location: 'Pune, India',
  bio: `I'm an AI & Full-Stack Engineer focused on building intelligent applications, reliable APIs and end-to-end product experiences. My work and projects explore multi-agent systems, RAG, computer vision, distributed systems and automation.`,
  longBio: `I enjoy connecting modern frontend experiences with scalable backend services and AI workflows. My technical interests include LLM-powered agents, semantic retrieval, full-stack development, machine learning and systems engineering. I value clean code, practical solutions and continuous learning.`,
  resumeUrl: '/Resume_latest_.pdf',
  social: {
    github: 'https://github.com/vishnudixit-everis',
    linkedin: 'https://www.linkedin.com/in/v1shnudixit/',
    leetcode: 'https://leetcode.com/u/v1shnudixit/',
    takeuforward: 'https://takeuforward.org/profile/v1shnudixit',
  },
}

export const skills = [
  {
    category: 'Programming Languages',
    icon: Code2,
    items: ['Python', 'TypeScript', 'JavaScript', 'Go', 'C/C++', 'Java', 'SQL'],
  },
  {
    category: 'Generative AI & Frameworks',
    icon: Brain,
    items: [
      'LLMs',
      'RAG',
      'LangChain',
      'LangGraph',
      'LlamaIndex',
      'CrewAI',
      'NVIDIA NeMo Guardrails',
      'Prompt Engineering',
      'AI Agents',
      'Semantic Search',
      'Vector Embeddings',
      'MCP',
    ],
  },
  {
    category: 'Full-Stack Development & APIs',
    icon: Server,
    items: ['React', 'Next.js', 'Tailwind CSS', 'Node.js', 'Express', 'FastAPI', 'REST APIs', 'Microservices', 'WebSockets', 'API Integration'],
  },
  {
    category: 'Databases & Vector Stores',
    icon: Database,
    items: ['FAISS', 'ChromaDB', 'Pinecone', 'PostgreSQL', 'Redis', 'MongoDB', 'MySQL', 'NoSQL'],
  },
  {
    category: 'Tools & Platforms',
    icon: Wrench,
    items: [
      'Docker',
      'Kubernetes',
      'Git',
      'GitHub',
      'Vercel',
      'n8n',
      'Botpress',
      'Groq',
      'Ollama',
      'Hugging Face',
      'Linux',
      'Jupyter Notebook',
    ],
  },
  {
    category: 'ML & Data Libraries',
    icon: LineChart,
    items: ['Pandas', 'NumPy', 'Scikit-learn', 'TensorFlow', 'PyTorch', 'OpenCV', 'MediaPipe'],
  },
]

export const experiences = [
  {
    company: 'Everis (Prosp)',
    role: 'Full-Stack Developer / Technical Support',
    location: 'India',
    period: 'Jul 2026 - Present',
    type: 'Full-time',
    description: 'Building SaaS product features, AI-powered automation and API integrations while troubleshooting customer-facing technical issues.',
    achievements: [
      { title: 'Production AI Support Agent', description: 'Developed and deployed an AI-powered support agent to automate customer query resolution in real time.', impact: 'Real-time support' },
      { title: 'Full-Stack SaaS Engineering', description: 'Contribute to frontend enhancements and REST API workflows using Next.js and TypeScript; investigate technical issues with Supabase, Vercel and Sentry.', impact: 'Product engineering' },
      { title: 'Analytics and Integrations', description: 'Configured and validated funnel tracking through PostHog, Meta Conversions API and Google Ads; validate Stripe and HubSpot integrations and troubleshoot billing and migration issues.', impact: 'Integration reliability' },
    ],
    technologies: ['Next.js', 'TypeScript', 'AI Agents', 'REST APIs', 'Supabase', 'Sentry', 'PostHog', 'Stripe', 'HubSpot'],
  },
  {
    company: 'Siemens',
    role: 'Generative AI Engineer',
    location: 'Pune, India',
    period: 'Jan 2026 - Jun 2026',
    type: 'Full-time',
    description:
      'Developed intelligent multi-agent AI systems for smart building automation and enterprise security solutions.',
    achievements: [
      {
        title: 'Multi-Agent GenAI Workflows',
        description:
          'Developed intelligent multi-agent workflows for smart building fire safety systems, reducing emergency response coordination time by 45%.',
        impact: '45% faster response',
      },
      {
        title: 'AI Automation Pipelines',
        description:
          'Built autonomous fault detection and subnet diagnostic pipelines for access control systems, reducing manual troubleshooting by 60%.',
        impact: '60% less manual work',
      },
      {
        title: 'GenAI Microservices',
        description:
          'Engineered FastAPI-based GenAI microservices integrated with intelligent agents and enterprise monitoring systems for automated incident escalation.',
        impact: 'Real-time escalation',
      },
    ],
    technologies: ['Python', 'LangChain', 'FastAPI', 'Multi-Agent AI', 'Docker'],
  },
  {
    company: 'Qunovatech / BizzPlus',
    role: 'Generative AI Engineer',
    location: 'Pune, India',
    period: 'Feb 2025 - Dec 2025',
    type: 'Full-time',
    description:
      'Built enterprise-grade RAG systems and AI chatbots that automated business processes and improved operational efficiency.',
    achievements: [
      {
        title: 'Enterprise RAG Systems',
        description:
          'Built enterprise-grade RAG systems using LLMs, FastAPI, and vector embeddings, reducing manual information retrieval efforts by 60%.',
        impact: '60% efficiency gain',
      },
      {
        title: 'AI Chatbots & Semantic Search',
        description:
          'Developed AI chatbots and semantic search pipelines using FAISS and Botpress, automating 50%+ business queries.',
        impact: '50%+ automation',
      },
      {
        title: 'Scalable AI Pipelines',
        description:
          'Engineered scalable AI microservices and document pipelines, improving retrieval latency by 40% for real-time GenAI applications.',
        impact: '40% faster retrieval',
      },
    ],
    technologies: ['LLMs', 'RAG', 'FAISS', 'FastAPI', 'Botpress', 'Vector Embeddings'],
  },
  {
    company: 'User Testing',
    role: 'Website Examiner/Tester',
    location: 'Remote',
    period: 'Nov 2024 - Jan 2025',
    type: 'Contract',
    description:
      'Evaluated website usability and delivered actionable feedback to improve user experience.',
    achievements: [
      {
        title: 'UX Analysis',
        description:
          'Evaluated website usability and identified critical UX issues through user behavior analysis.',
        impact: 'Critical insights',
      },
      {
        title: 'Design Feedback',
        description:
          'Delivered actionable feedback to design teams, supporting rapid UX improvements in agile workflows.',
        impact: 'Agile improvements',
      },
      {
        title: 'Testing Impact',
        description:
          'Reduced UX rework by 30% and improved user satisfaction by 25% through data-driven testing insights.',
        impact: '25% satisfaction boost',
      },
    ],
    technologies: ['UX Research', 'Usability Testing', 'User Behavior Analysis'],
  },
]

export const featuredProjects = [
  {
    title: 'AI-Powered Cybersecurity Threat Intelligence System',
    description: "Multi-agent GenAI application exploring threat analysis, vulnerability assessment, RAG knowledge retrieval and automated reporting.",
    longDescription: "The repository documents a multi-agent architecture with CrewAI and LangChain, FastAPI services, a React dashboard, PostgreSQL and Redis. Its focus is cybersecurity intelligence, specialized reasoning agents and real-time reporting workflows.",
    image: '/projects/cyber-threat-intel.png',
    technologies: ['Python', 'CrewAI', 'LangChain', 'FastAPI', 'React', 'PostgreSQL', 'Redis', 'RAG'],
    category: 'GenAI',
    highlights: ["Specialized reasoning agents","RAG knowledge retrieval and analysis","Real-time dashboards and reporting","Full-stack API and frontend architecture"],
    github: 'https://github.com/vishnudixit-everis/cyber-threat-intel',
    demo: null,
    featured: true,
  },
  {
    title: 'GenAI-Powered Virtual Shopping Assistant',
    description: "AI-assisted shopping experience exploring virtual try-on, conversation, visual search and personalized recommendations.",
    longDescription: "The repository documents virtual try-on, conversational styling, visual search and personalized recommendation workflows using computer vision and LLMs. Its architecture combines Python/FastAPI, Next.js, MediaPipe, OpenCV, CLIP and image generation models.",
    image: '/projects/virtual-shopping.png',
    technologies: ['Python', 'FastAPI', 'Next.js', 'OpenCV', 'MediaPipe', 'CLIP', 'Stable Diffusion'],
    category: 'AI/ML',
    highlights: ["Virtual try-on and body detection","Conversational shopping recommendations","Visual product search","Personalized product discovery"],
    github: 'https://github.com/vishnudixit-everis/virtual-shopping-assistant',
    demo: null,
    featured: true,
  },
  {
    title: 'Intelligent Credit Risk Analysis',
    description: "Research exploration of uncertainty-aware Loss Given Default prediction with deep learning.",
    longDescription: "The imported research code explores Deep Evidential Regression for Weibull-distributed targets, with experiment notebooks and DVC pointers. The original research documentation and attribution are preserved. Results have not been independently reproduced.",
    image: '/projects/credit-risk.png',
    technologies: ['Python', 'Deep Learning', 'Jupyter Notebook', 'DVC'],
    category: 'AI/ML',
    highlights: ["Uncertainty-aware prediction","Weibull target modelling","Experiment notebooks and DVC"],
    github: 'https://github.com/vishnudixit-everis/intelligentCreditRiskAnalysis',
    demo: null,
    featured: true,
  },
  {
    title: 'Automated AI Stock Trading',
    description: "Experimental machine-learning approach to market analysis and automated trading.",
    longDescription: "An experimental repository exploring market data and machine-learning workflows for algorithmic trading; not a production trading recommendation.",
    image: '/projects/stock-trading.png',
    technologies: ['Python', 'Machine Learning', 'Jupyter Notebook', 'Pandas'],
    category: 'AI/ML',
    highlights: ["Market data analysis","Machine-learning experiments","Automated trading concepts"],
    github: 'https://github.com/vishnudixit-everis/automatedAIStockTrading',
    demo: null,
    featured: false,
  },
  {
    title: 'Swift Torrent Master',
    description: "Go-based peer-to-peer file-sharing exploration using the BitTorrent protocol.",
    longDescription: "The imported project documents peer discovery, tracker communication, piece-based downloads and distributed file storage. The original implementation and attribution are preserved.",
    image: '/projects/torrent-go.png',
    technologies: ['Go', 'BitTorrent Protocol', 'P2P Networking', 'Distributed Systems'],
    category: 'Systems',
    highlights: ["Peer discovery and trackers","Piece-based downloads","Distributed networking architecture"],
    github: 'https://github.com/vishnudixit-everis/swiftTorrentMaster',
    demo: null,
    featured: false,
  },
  {
    title: 'Secure Chat Master',
    description: "Python and Raspberry Pi client/server messaging project exploring privacy and peer-to-peer communication.",
    longDescription: "The repository documents authentication, user lookup, TCP connection setup and encryption concepts for Raspberry Pi communication terminals. It is a demonstration project, not an audited secure messaging system.",
    image: '/projects/secure-chat.png',
    technologies: ['Python', 'Raspberry Pi', 'Networking', 'Cryptography'],
    category: 'Systems',
    highlights: ["Authentication and user lookup","Peer-to-peer TCP messaging","Privacy and encryption concepts"],
    github: 'https://github.com/vishnudixit-everis/secureChatMaster',
    demo: null,
    featured: false,
  },
  {
    title: 'Cold Mailing Bot',
    description: "Email workflow automation project.",
    longDescription: "An experimental Python project exploring automated email outreach workflows.",
    image: '/projects/cold-mailing.png',
    technologies: ['Python', 'Automation', 'Email APIs'],
    category: 'Automation',
    highlights: ["Email workflow automation","Campaign management concepts"],
    github: 'https://github.com/vishnudixit-everis/coldMailingBot',
    demo: null,
    featured: false,
  },
  {
    title: 'Developer Portfolio',
    description: 'Responsive developer portfolio with project filtering, animations and metadata.',
    longDescription: 'A modern Next.js portfolio with a responsive component architecture, TypeScript, Tailwind CSS and Framer Motion.',
    image: '/projects/portfolio.png',
    technologies: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Framer Motion'],
    category: 'Full-Stack',
    highlights: ['Responsive frontend', 'Project filtering', 'SEO metadata'],
    github: 'https://github.com/vishnudixit-everis/portfolio',
    demo: 'https://potfoliovishnu.vercel.app/',
    featured: false,
  },
  {
    title: 'CRUD Operations with EJS',
    description: 'Server-rendered create, read, update and delete workflows with Node.js and EJS.',
    longDescription: 'A web development project exploring server-side rendering with EJS templates, Express-style routes and data models.',
    image: '/projects/crud-ejs.png',
    technologies: ['Node.js', 'Express', 'EJS'],
    category: 'Full-Stack',
    highlights: ['Server-side rendering', 'CRUD workflows', 'Data models and templates'],
    github: 'https://github.com/vishnudixit-everis/CRUD-Operations-with-EJS-and-Server-side-Rendering',
    demo: null,
    featured: false,
  },
]

export const achievements = [
  {
    title: 'Deep Learning Excellence',
    description:
      'Achieved 99.4% accuracy on a Deep Learning-based Fish Classification system using TensorFlow and transfer learning.',
    icon: '🎯',
    metric: '99.4%',
    metricLabel: 'Accuracy',
  },
  {
    title: 'Technical Content Writer',
    description:
      'Published technical articles on DSA, Machine Learning, and Artificial Intelligence as a Technical Content Writer at GeeksForGeeks.',
    icon: '✍️',
    metric: 'GFG',
    metricLabel: 'Published',
  },
  {
    title: 'Problem Solving',
    description:
      'Solved 350+ coding problems across LeetCode, GeeksForGeeks, CodeChef, CodeForces, CSES, and TUF.',
    icon: '💻',
    metric: '350+',
    metricLabel: 'Problems',
  },
  {
    title: 'JEE 2022',
    description:
      'Ranked among the top 1.5% candidates in JEE 2022, demonstrating strong analytical and problem-solving abilities.',
    icon: '🏆',
    metric: 'Top 1.5%',
    metricLabel: 'JEE Rank',
  },
]

export const education = [
  {
    institution: 'Indian Institute of Information Technology, Pune (IIIT Pune)',
    degree: 'Bachelor of Technology',
    field: 'Computer Science and Engineering',
    location: 'Pune, India',
    period: 'Aug 2022 - May 2026',
    cgpa: '8.07',
    coursework: [
      'Data Structures & Algorithms',
      'Operating Systems',
      'Database Management Systems',
      'Computer Networks',
      'Artificial Intelligence',
      'Machine Learning',
      'Software Engineering',
    ],
    logo: '/education/iiit-pune.png',
  },
]

export const projectCategories = [
  { id: 'all', label: 'All Projects' },
  { id: 'GenAI', label: 'Generative AI' },
  { id: 'AI/ML', label: 'AI/ML' },
  { id: 'Full-Stack', label: 'Full-Stack' },
  { id: 'Systems', label: 'Systems' },
  { id: 'Automation', label: 'Automation' },
]

export const navItems = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Contact', href: '#contact' },
]
