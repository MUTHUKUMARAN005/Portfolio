export const personal = {
  name: "Muthukumaran N",
  shortName: "MN",
  title: "Software Engineer",
  roles: [
    "Software Engineer",
    "Full Stack Developer",
    "AI Engineer",
    "Cloud Enthusiast",
  ],
  tagline:
    "I build scalable AI-powered web applications using Java Spring Boot, React, Cloud, Docker and Machine Learning.",
  email: "muthuts2005@gmail.com",
  phone: "+91 9655167501",
  location: "Chennai, India",
  links: {
    linkedin: "https://linkedin.com/in/muthukumaran-n-960556291",
    github: "https://github.com/MUTHUKUMARAN005",
    leetcode: "https://leetcode.com/u/MUTHUKUMARAN005",
  },
  resumeUrl: "#",
};

export const about = {
  paragraphs: [
    "Software Engineer and Full-Stack Developer with strong foundations in Data Structures & Algorithms, Java Spring Boot, RESTful APIs, and SQL.",
    "Experienced in building and scaling cloud-based AI applications using Java, React.js, and IBM Cloud. Skilled in Machine Learning pipelines, NLP, Computer Vision, frontend-backend integration, Docker, GitLab CI/CD, and modern SDLC practices.",
    "I care about clean architecture, delightful user experiences, and shipping systems that scale — from idea to production.",
  ],
  stats: [
    { label: "Years Learning", value: 3, suffix: "+" },
    { label: "Projects", value: 12, suffix: "+" },
    { label: "Hackathons", value: 5, suffix: "+" },
    { label: "Internships", value: 2, suffix: "" },
  ],
};

export const skills = [
  {
    icon: "Code2",
    title: "Backend Engineering",
    description: "Java Spring Boot, REST APIs, JWT auth, Spring Security, and scalable service design.",
    level: 90,
    tags: ["Java", "Spring Boot", "REST", "JWT"],
  },
  {
    icon: "Layout",
    title: "Frontend Development",
    description: "Modern React UIs with Tailwind, responsive design, and polished micro-interactions.",
    level: 88,
    tags: ["React", "Tailwind", "HTML", "CSS"],
  },
  {
    icon: "Brain",
    title: "AI & Machine Learning",
    description: "NLP, Computer Vision, AI agents, OpenCV, and LLM-powered automation workflows.",
    level: 85,
    tags: ["NLP", "OpenCV", "AI Agents", "ML"],
  },
  {
    icon: "Cloud",
    title: "Cloud & DevOps",
    description: "IBM Cloud, Docker, Kubernetes, GitLab CI/CD, and cloud-native deployments.",
    level: 82,
    tags: ["Docker", "K8s", "IBM Cloud", "CI/CD"],
  },
  {
    icon: "Database",
    title: "Databases",
    description: "Relational & NoSQL design with MySQL, MongoDB, and production-ready data modeling.",
    level: 86,
    tags: ["MySQL", "MongoDB", "SQL"],
  },
  {
    icon: "Boxes",
    title: "Core CS & Tools",
    description: "DSA, OOP, DBMS, OS fundamentals with Git, Postman, FastAPI, and agile practices.",
    level: 88,
    tags: ["DSA", "Git", "FastAPI", "Agile"],
  },
];

export const techStack = [
  "React",
  "Spring Boot",
  "Java",
  "SQL",
  "Docker",
  "GitHub",
  "IBM Cloud",
  "Kubernetes",
  "MongoDB",
  "MySQL",
  "Tailwind",
  "FastAPI",
  "OpenCV",
  "NLP",
  "Python",
  "JWT",
  "GitLab CI/CD",
  "Watson",
];

export const experience = [
  {
    role: "Full Stack Developer Intern",
    company: "Sagent M&C Pvt. Ltd.",
    location: "Chennai",
    period: "Jan 2026 — Apr 2026",
    type: "Internship",
    points: [
      "Built and enhanced full-stack web applications using Spring Boot, React, SQL, Docker, and Kubernetes.",
      "Implemented features across both frontend and backend components with production-ready quality.",
      "Delivered a full-stack project from development to deployment for US Mortgage domain workflows.",
      "Applied modern software engineering practices aligned with business requirements.",
    ],
    tech: ["Spring Boot", "React", "SQL", "Docker", "Kubernetes"],
  },
  {
    role: "AI & Cloud Intern",
    company: "Edunet Foundation (IBM SkillsBuild + AICTE)",
    location: "Remote",
    period: "Jul 2025 — Aug 2025",
    type: "Internship",
    points: [
      "Built and deployed cloud-based AI applications using IBM Cloud, Watson Studio, and Watson ML.",
      "Enabled scalable model training and deployment workflows on cloud infrastructure.",
      "Developed NLP and conversational AI solutions integrating Watson Assistant and Watson NLU.",
      "Integrated REST APIs using cloud-native deployment practices and agile methodologies.",
    ],
    tech: ["IBM Cloud", "Watson", "NLP", "REST APIs"],
  },
];

export const education = [
  {
    school: "Easwari Engineering College, Chennai",
    degree: "B.Tech Information Technology",
    period: "Sep 2023 — Present",
    detail: "CGPA: 8.22 / 10",
  },
  {
    school: "Govt Boys Hr. Sec. School, Thiruvannamalai",
    degree: "HSC (Maths & Biology)",
    period: "2023",
    detail: "Score: 86.83%",
  },
];

export const projects = [
  {
    id: "ai-devops-agent",
    title: "AI DevOps Agent",
    featured: true,
    badge: "Top 18% · AgentathonX",
    description:
      "AI-powered DevOps automation platform analysing real-time user feedback, performing LLM-based root cause analysis, and converting issues into actionable bug fixes and GitLab tickets automatically.",
    longDescription:
      "Built an end-to-end AI DevOps automation agent that listens to production feedback, runs LLM root-cause analysis, prioritises recurring issues, and generates Merge Requests with minimal human intervention.",
    image: "/images/project-aidevops.jpg",
    tech: ["AI Agents", "GitLab CI/CD", "Python", "REST APIs", "Claude AI"],
    features: [
      "Real-time feedback analysis pipeline",
      "LLM-based root cause analysis",
      "Automatic GitLab ticket generation",
      "Recurring issue detection & prioritisation",
      "Automated Merge Request creation",
    ],
    challenges: [
      "Designing reliable LLM prompts for accurate root-cause analysis",
      "Integrating Claude AI into CI/CD without blocking pipelines",
      "Prioritising issues intelligently under noisy feedback signals",
    ],
    architecture:
      "Event-driven pipeline: Feedback Intake → NLP Classification → LLM RCA → Ticket/MR Generator → GitLab Integration, with observability hooks.",
    github: "https://github.com/MUTHUKUMARAN005",
    live: "#",
  },
  {
    id: "ngo-platform",
    title: "NGO Donation & Volunteer Platform",
    featured: false,
    badge: "Sagent M&C",
    description:
      "Full-stack NGO donation platform with secure online donations, volunteer coordination, RBAC authentication, payment workflows, and real-time analytics.",
    longDescription:
      "Implemented a complete donation and volunteer management system with secure payments, QR receipts, PDF generation, map analytics, and blockchain-inspired donation tracking for transparency.",
    image: "/images/project-ngo.jpg",
    tech: ["Spring Boot", "React", "MySQL", "JWT", "Docker", "WebSocket"],
    features: [
      "Secure donation & payment campaigns",
      "Role-based access control (RBAC)",
      "QR receipt verification & PDF invoices",
      "Real-time notifications via WebSocket",
      "Leaflet maps & analytics dashboards",
      "Email/SMS notifications & file uploads",
    ],
    challenges: [
      "Building secure multi-role auth with JWT",
      "Real-time coordination across donors and volunteers",
      "Transparent donation tracking UX",
    ],
    architecture:
      "Spring Boot REST backend + React SPA, MySQL persistence, JWT security, Dockerised deployment, WebSocket for live updates.",
    github: "https://github.com/MUTHUKUMARAN005",
    live: "#",
  },
  {
    id: "misinfo-detection",
    title: "AI Misinformation Detection Platform",
    featured: false,
    badge: "AI · NLP",
    description:
      "AI-powered misinformation detection platform using NLP for credibility assessment, bias detection, and trust score generation with real-time REST APIs.",
    longDescription:
      "Designed an interactive React dashboard with analytics visualisation, historical tracking, and AI-driven insights for content evaluation and fact-checking at scale.",
    image: "/images/project-misinfo.jpg",
    tech: ["NLP", "REST APIs", "React", "Supabase", "PostgreSQL"],
    features: [
      "NLP credibility assessment",
      "Bias detection & trust scoring",
      "Interactive analytics dashboard",
      "Historical tracking of content",
      "Real-time verification APIs",
    ],
    challenges: [
      "Balancing model accuracy with low-latency APIs",
      "Visualising trust & bias metrics clearly",
      "Handling noisy, multi-source content",
    ],
    architecture:
      "React frontend + NLP inference services over REST, Supabase/PostgreSQL for storage and analytics.",
    github: "https://github.com/MUTHUKUMARAN005",
    live: "#",
  },
];

export const certifications = [
  {
    title: "Oracle Certified Professional: Java SE 17 Developer",
    issuer: "Oracle",
    date: "2025",
    color: "from-red-500/20 to-orange-500/20",
    accent: "text-orange-300",
  },
  {
    title: "Java & Spring Boot Proficiency",
    issuer: "Certified",
    date: "2025",
    color: "from-green-500/20 to-emerald-500/20",
    accent: "text-emerald-300",
  },
  {
    title: "IBM Data Science Professional Certificate",
    issuer: "IBM",
    date: "Aug 2025",
    color: "from-blue-500/20 to-cyan-500/20",
    accent: "text-cyan-300",
  },
  {
    title: "Google Data Analytics Professional Certificate",
    issuer: "Google",
    date: "Sep 2025",
    color: "from-yellow-500/20 to-amber-500/20",
    accent: "text-amber-300",
  },
];

export const achievements = [
  {
    title: "AgentathonX & GitLab Hackathon",
    detail: "Top 18% globally",
    description: "Built AI DevOps automation agent for end-to-end workflow management.",
    icon: "Trophy",
  },
  {
    title: "Cloud-Native AI Delivery",
    detail: "IBM SkillsBuild",
    description: "Shipped NLP & conversational AI on IBM Cloud with Watson services.",
    icon: "Rocket",
  },
  {
    title: "Full-Stack Production Delivery",
    detail: "Sagent M&C",
    description: "Owned feature development through deployment for enterprise workflows.",
    icon: "Award",
  },
];

export const navLinks = [
  { href: "#about", label: "About" },
  { href: "#skills", label: "Skills" },
  { href: "#experience", label: "Experience" },
  { href: "#projects", label: "Projects" },
  { href: "#certifications", label: "Certifications" },
  { href: "#contact", label: "Contact" },
];
