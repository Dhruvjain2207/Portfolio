export interface Project {
  id: string;
  title: string;
  tagline: string;
  description: string;
  keyFeatures: string[];
  techStack: string[];
  liveDemoUrl: string;
  githubUrl: string;
  image: string;
  featured: boolean;
}

export interface SkillCategory {
  category: string;
  description: string;
  skills: {
    name: string;
    iconName?: string;
    level: string;
    color?: string;
  }[];
}

export interface TimelineItem {
  id: string;
  period: string;
  title: string;
  subtitle: string;
  description: string;
  technologies?: string[];
  icon: string;
}

export interface Achievement {
  id: string;
  label: string;
  numericValue: number;
  suffix: string;
  description: string;
  icon: string;
}

export interface InterestCard {
  title: string;
  description: string;
  icon: string;
  category: "core" | "genai" | "infrastructure";
}

export const PORTFOLIO_DATA = {
  personalInfo: {
    name: "Dhruv Jain",
    shortName: "Dhruv",
    title: "Computer Science Engineering Student",
    bio: "I am a passionate Computer Science Engineering student who loves crafting high-performance, beautifully designed full-stack web applications. My focus spans modern web development, scalable cloud architectures, and cutting-edge Generative AI applications.",
    aboutNarrative: "I enjoy building full-stack web applications, learning modern technologies, solving real-world problems, and continuously improving my skills.",
    avatarUrl: "/images/avatar.jpg",
    resumeUrl: "/resume.pdf",
    location: "India",
    email: "dj9793181198@gmail.com",
    githubUrl: "https://github.com/Dhruvjain2207",
    linkedinUrl: "https://www.linkedin.com/in/dhruvjain220781",
    twitterUrl: "https://twitter.com",
    instagramUrl: "https://instagram.com",
    availableForHire: true,
  },

  roles: [
    "Computer Science Engineering Student",
    "Full Stack Developer",
    "Next.js Developer",
    "MERN Stack Developer",
    "Aspiring GenAI Engineer",
  ],

  interests: [
    {
      title: "Next.js",
      description: "App Router, Server Components, and SSR/SSG full-stack architecture.",
      icon: "Code2",
      category: "core",
    },
    {
      title: "MERN Stack",
      description: "MongoDB, Express, React, and Node.js for end-to-end web apps.",
      icon: "Layers",
      category: "core",
    },
    {
      title: "System Design",
      description: "Architecting scalable, resilient, and fault-tolerant distributed systems.",
      icon: "Cpu",
      category: "infrastructure",
    },
    {
      title: "Docker",
      description: "Containerizing applications for consistent execution environments.",
      icon: "Box",
      category: "infrastructure",
    },
    {
      title: "Redis",
      description: "High-speed caching, session management, and pub/sub message brokering.",
      icon: "Zap",
      category: "infrastructure",
    },
    {
      title: "AWS",
      description: "Deploying and managing cloud infrastructure using EC2, S3, & Serverless.",
      icon: "Cloud",
      category: "infrastructure",
    },
    {
      title: "CI/CD",
      description: "Automating testing and build pipelines with GitHub Actions.",
      icon: "GitBranch",
      category: "infrastructure",
    },
    {
      title: "LangChain",
      description: "Building powerful LLM-powered applications and agentic chains.",
      icon: "Sparkles",
      category: "genai",
    },
    {
      title: "LangGraph",
      description: "Designing stateful multi-agent workflows and cognitive graphs.",
      icon: "Network",
      category: "genai",
    },
    {
      title: "RAG",
      description: "Retrieval-Augmented Generation for grounded AI responses.",
      icon: "Database",
      category: "genai",
    },
    {
      title: "Vector Databases",
      description: "Pinecone, ChromaDB, and Qdrant for semantic similarity search.",
      icon: "Search",
      category: "genai",
    },
    {
      title: "Artificial Intelligence",
      description: "Exploring state-of-the-art transformer models, embeddings, & prompt engineering.",
      icon: "Brain",
      category: "genai",
    },
  ] as InterestCard[],

  skillCategories: [
    {
      category: "Frontend",
      description: "Creating responsive, aesthetic, and accessible user interfaces.",
      skills: [
        { name: "HTML", level: "Expert", color: "from-orange-500 to-amber-500" },
        { name: "CSS", level: "Expert", color: "from-blue-500 to-indigo-500" },
        { name: "JavaScript", level: "Expert", color: "from-yellow-400 to-amber-500" },
        { name: "TypeScript", level: "Advanced", color: "from-blue-600 to-cyan-500" },
        { name: "React", level: "Expert", color: "from-cyan-400 to-blue-500" },
        { name: "Next.js", level: "Advanced", color: "from-zinc-100 to-zinc-400" },
        { name: "Tailwind CSS", level: "Expert", color: "from-teal-400 to-cyan-500" },
      ],
    },
    {
      category: "Backend",
      description: "Building robust servers, business logic, and API endpoints.",
      skills: [
        { name: "Node.js", level: "Advanced", color: "from-green-500 to-emerald-600" },
        { name: "Express.js", level: "Advanced", color: "from-zinc-300 to-zinc-500" },
        { name: "REST APIs", level: "Expert", color: "from-purple-500 to-indigo-500" },
      ],
    },
    {
      category: "Database",
      description: "Data modeling, query optimization, and persistent storage.",
      skills: [
        { name: "MongoDB", level: "Advanced", color: "from-emerald-500 to-green-600" },
        { name: "SQL", level: "Intermediate", color: "from-sky-500 to-blue-600" },
        { name: "Mongoose", level: "Advanced", color: "from-red-500 to-rose-600" },
      ],
    },
    {
      category: "Tools",
      description: "Essential software engineering tooling and developer workflow.",
      skills: [
        { name: "Git", level: "Expert", color: "from-orange-600 to-red-500" },
        { name: "GitHub", level: "Expert", color: "from-zinc-200 to-zinc-500" },
        { name: "VS Code", level: "Expert", color: "from-blue-500 to-sky-400" },
        { name: "Postman", level: "Advanced", color: "from-orange-500 to-amber-600" },
      ],
    },
    {
      category: "Learning",
      description: "Technologies currently mastering for full-stack & AI engineering.",
      skills: [
        { name: "Docker", level: "Learning", color: "from-blue-500 to-cyan-600" },
        { name: "Redis", level: "Learning", color: "from-red-500 to-pink-600" },
        { name: "AWS", level: "Learning", color: "from-amber-500 to-orange-500" },
        { name: "CI/CD", level: "Learning", color: "from-purple-500 to-indigo-600" },
        { name: "System Design", level: "Learning", color: "from-cyan-500 to-blue-500" },
        { name: "LangChain", level: "Learning", color: "from-emerald-400 to-teal-500" },
        { name: "LangGraph", level: "Learning", color: "from-purple-400 to-violet-600" },
        { name: "Vector DB", level: "Learning", color: "from-pink-500 to-rose-500" },
        { name: "RAG", level: "Learning", color: "from-blue-400 to-cyan-500" },
      ],
    },
  ] as SkillCategory[],

  projects: [
    {
      id: "mystery-message",
      title: "Mystery Message",
      tagline: "Full-Stack Anonymous Messaging Platform",
      description:
        "Mystery Message is a full-stack anonymous messaging platform where users can create their own unique profile and receive anonymous messages from anyone without revealing the sender's identity.",
      keyFeatures: [
        "Secure user authentication",
        "Sign up and login system",
        "Anonymous message submission",
        "Unique username for every user",
        "Personal dashboard",
        "Receive anonymous messages",
        "Responsive UI",
        "Real-time form validation",
        "Protected routes",
        "Clean modern interface",
      ],
      techStack: [
        "Next.js",
        "TypeScript",
        "Tailwind CSS",
        "NextAuth",
        "MongoDB",
        "Mongoose",
        "React Hook Form",
        "Zod",
        "Shadcn UI",
      ],
      liveDemoUrl: "#",
      githubUrl: "https://github.com/Dhruvjain2207",
      image: "/images/mystery-message.jpg",
      featured: true,
    },
    {
      id: "project-placeholder-2",
      title: "DevPulse - Infrastructure AI Agent",
      tagline: "Real-time Monitoring & Cloud AI Diagnostic Platform",
      description:
        "Placeholder project card ready for your second project. An intelligent DevOps assistant that tracks container health, telemetry, and automated log analysis.",
      keyFeatures: [
        "Real-time container metric streams",
        "Automated incident diagnosis using LLMs",
        "Custom dashboard with dark mode UI",
        "GitHub Webhook deployment triggers",
      ],
      techStack: ["Next.js", "TypeScript", "Tailwind CSS", "Docker", "Redis", "LangChain"],
      liveDemoUrl: "#",
      githubUrl: "https://github.com/Dhruvjain2207",
      image: "/images/mystery-message.jpg",
      featured: false,
    },
    {
      id: "project-placeholder-3",
      title: "VectorVault RAG Studio",
      tagline: "High-Speed Knowledge Base Retrieval Engine",
      description:
        "Placeholder project card ready for your third project. A vector database document Search & Q/A interface supporting semantic search and multi-modal embeddings.",
      keyFeatures: [
        "Semantic similarity search across multi-page PDFs",
        "Custom vector embeddings using OpenAI & HuggingFace",
        "Interactive query playground",
        "Fast response latency with Redis cache",
      ],
      techStack: ["Next.js", "TypeScript", "Tailwind CSS", "Vector DB", "RAG", "Python"],
      liveDemoUrl: "#",
      githubUrl: "https://github.com/Dhruvjain2207",
      image: "/images/mystery-message.jpg",
      featured: false,
    },
  ] as Project[],

  timeline: [
    {
      id: "1",
      period: "Milestone 1",
      title: "Started Programming",
      subtitle: "Foundational Logic & Algorithms",
      description: "Began my journey into computer science engineering, mastering algorithms, problem-solving, and core syntax.",
      icon: "Sparkles",
    },
    {
      id: "2",
      period: "Milestone 2",
      title: "Learned HTML & CSS",
      subtitle: "Web UI Design & Layouts",
      description: "Learned semantic HTML5 structure, modern CSS flexbox & grid, animations, and responsive web design.",
      icon: "Code",
    },
    {
      id: "3",
      period: "Milestone 3",
      title: "Built Static Websites",
      subtitle: "UI Prototypes & Landing Pages",
      description: "Developed and published multiple interactive static websites and sleek responsive web pages.",
      icon: "Globe",
    },
    {
      id: "4",
      period: "Milestone 4",
      title: "Learned JavaScript",
      subtitle: "Async JS & DOM Manipulation",
      description: "Mastered modern ES6+, closures, promises, async/await, DOM APIs, and client-side web application logic.",
      icon: "FileCode",
    },
    {
      id: "5",
      period: "Milestone 5",
      title: "Learned React",
      subtitle: "Component Architecture",
      description: "Adopted React for state management, hooks, reusable UI libraries, dynamic rendering, and SPA applications.",
      icon: "Atom",
    },
    {
      id: "6",
      period: "Milestone 6",
      title: "Mastered MERN Stack",
      subtitle: "Full-Stack Web Engineering",
      description: "Built full-stack applications integrating MongoDB, Express.js, React, and Node.js with REST APIs and JWT security.",
      icon: "Server",
    },
    {
      id: "7",
      period: "Milestone 7",
      title: "Built Next.js Applications",
      subtitle: "Production Full Stack Apps",
      description: "Engineered scalable Next.js App Router applications with server components, SSR, SSG, and Tailwind CSS styling.",
      icon: "Zap",
    },
    {
      id: "8",
      period: "Currently Learning",
      title: "Docker, Redis, AWS, CI/CD, System Design, GenAI",
      subtitle: "Cloud Infrastructure & AI Engineering",
      description: "Deep-diving into containerization with Docker, Redis caching, AWS cloud services, automated CI/CD pipelines, distributed System Design, LangChain, LangGraph, RAG, and Vector Databases.",
      technologies: ["Docker", "Redis", "AWS", "CI/CD", "System Design", "GenAI"],
      icon: "Rocket",
    },
  ] as TimelineItem[],

  achievements: [
    {
      id: "projects",
      label: "Projects Completed",
      numericValue: 15,
      suffix: "+",
      description: "Full-stack web applications, tools & projects",
      icon: "FolderCheck",
    },
    {
      id: "github",
      label: "GitHub Repositories",
      numericValue: 30,
      suffix: "+",
      description: "Open source repos, algorithms & codebases",
      icon: "GitRepo",
    },
    {
      id: "tech",
      label: "Technologies Learned",
      numericValue: 20,
      suffix: "+",
      description: "Languages, frameworks, databases & cloud platforms",
      icon: "Cpu",
    },
    {
      id: "hours",
      label: "Coding Hours",
      numericValue: 1200,
      suffix: "+",
      description: "Dedicated hours solving problems & building software",
      icon: "Clock",
    },
  ] as Achievement[],

  githubStats: {
    username: "Dhruvjain2207",
    totalContributionsThisYear: 520,
    currentStreak: 21,
    longestStreak: 45,
    starredRepos: 18,
    pinnedRepos: [
      {
        name: "mystery-message",
        description: "Full-stack anonymous messaging platform built with Next.js, NextAuth, & MongoDB.",
        stars: 24,
        forks: 7,
        language: "TypeScript",
        languageColor: "#3178c6",
        url: "https://github.com/Dhruvjain2207",
      },
      {
        name: "genai-agent-rag",
        description: "RAG agentic pipeline leveraging LangChain, Qdrant vector database, and Next.js UI.",
        stars: 38,
        forks: 11,
        language: "TypeScript",
        languageColor: "#3178c6",
        url: "https://github.com/Dhruvjain2207",
      },
      {
        name: "devops-microservices-template",
        description: "Dockerized boilerplate with Redis caching, PostgreSQL, Node.js API, and CI/CD workflows.",
        stars: 19,
        forks: 4,
        language: "JavaScript",
        languageColor: "#f1e05a",
        url: "https://github.com/Dhruvjain2207",
      },
    ],
    topLanguages: [
      { name: "TypeScript", percentage: 45, color: "#3178c6" },
      { name: "JavaScript", percentage: 30, color: "#f1e05a" },
      { name: "HTML/CSS", percentage: 15, color: "#e34c26" },
      { name: "Python", percentage: 10, color: "#3572A5" },
    ],
  },
};
