export const personalInfo = {
  name: "Shoaib Shaikh",
  role: "Backend-focused Software Engineer",
  email: "shaikhshoaib8879@email.com",
  phone: "+91-8879918846",
  linkedin: "https://linkedin.com/in/your-linkedin",
  github: "https://github.com/your-github",
  resumeUrl: "/resume.pdf",
  tagline:
    "I build scalable backend systems and craft seamless web experiences.",
};

export const summary =
  "Backend-focused Software Engineer with 3+ years of experience designing and scaling high-performance web applications. Skilled in Ruby on Rails, React, and Python. Expertise in RESTful APIs, microservices, CI/CD pipelines, event-driven systems, and AWS infrastructure.";

export const skills = {
  Backend: ["Ruby", "Python", "Go", "Ruby on Rails", "Flask", "Django"],
  Frontend: [
    "JavaScript (ES6+)",
    "React",
    "HTML5",
    "CSS3",
    "Tailwind CSS",
    "Bootstrap",
  ],
  Databases: ["PostgreSQL", "MongoDB", "Redis", "MySQL", "Elasticsearch"],
  "Cloud & DevOps": [
    "AWS (EC2, ECS, S3)",
    "Docker",
    "GitHub Actions",
    "CI/CD",
    "Sidekiq",
  ],
  "AI Tools": ["GitHub Copilot", "Cursor", "Claude", "ChatGPT", "Gemini"],
  "AI Skills": [
    "Prompt Engineering",
    "AI-assisted Development Workflow",
    "LLM-powered Feature Prototyping",
    "Context-grounded Chatbot Design",
  ],
  Practices: ["Agile", "TDD", "System Design", "API Development"],
};

export const experience = [
  {
    title: "Software Engineer",
    company: "HowNow",
    location: "Mumbai",
    period: "Apr 2024 – Present",
    highlights: [
      "Scaled HowNow+ Premium, onboarding 50+ enterprise clients",
      "Automated onboarding workflows, cutting setup time from 15 days to near-zero",
      "Built features in Rails and React supporting ARR growth",
      "Designed event-driven tracking systems for user journey insights",
      "Integrated third-party APIs (Hibob, course sync)",
      "Reduced delivery timelines by 15% through cross-functional collaboration",
      "Integrated AI tools (Copilot, Cursor, Claude), cutting estimation times by 50%",
    ],
  },
  {
    title: "Full Stack Developer",
    company: "Mirraw",
    location: "Mumbai",
    period: "Jun 2022 – Apr 2024",
    highlights: [
      "Migrated search from Solr to Unbxd, improving relevance and reducing latency",
      "Transitioned background services to Sidekiq, reducing server costs by 12%",
      "Migrated APIs from SOAP to REST with real-time logistics tracking",
      "Built delivery charge logic, advertising modules, vendor catalog panels",
      "Consolidated mobile and desktop sites, reducing AWS costs",
      "Built financial tools for vendor payments and monthly reporting",
    ],
  },
];

export const projects = [
  {
    title: "Finbox – Real Estate Payments Platform",
    type: "freelance",
    client: "Finbox (Client Project)",
    description:
      "Built a production payments platform for a real-estate firm. Integrated Razorpay for secure transactions, automated recurring payment reminders via Sidekiq, and designed a dashboard for property managers to track payment status across tenants.",
    impact: "Processed 500+ monthly transactions, eliminated manual follow-ups",
    tech: ["Ruby on Rails", "Razorpay", "PostgreSQL", "Sidekiq", "REST APIs"],
    github: "#",
    live: "#",
  },
  {
    title: "Scraper Automation Tool",
    type: "freelance",
    client: "E-commerce Client",
    description:
      "Delivered an automated product intelligence tool for an e-commerce company. Built multi-threaded scraping pipelines to extract metadata from competitor catalogs, with SSO-authenticated access and scheduled CSV report delivery to stakeholders.",
    impact: "Reduced manual data collection effort by 80%",
    tech: ["Python", "Flask", "Threading", "BeautifulSoup", "SSO Auth"],
    github: "#",
    live: "#",
  },
  {
    title: "E-Commerce Platform",
    type: "personal",
    description:
      "Full-featured e-commerce platform optimized for production scalability with Stripe payments and modern UI.",
    tech: ["Ruby on Rails", "PostgreSQL", "Stripe", "Tailwind CSS"],
    github: "#",
    live: "#",
  },
  {
    title: "Portfolio Website",
    type: "personal",
    description:
      "Personal portfolio built with React and Tailwind CSS featuring smooth animations, clean routing, and responsive design.",
    tech: ["React", "Tailwind CSS", "Framer Motion", "Vite"],
    github: "#",
    live: "#",
  },
  {
    title: "Swiggy UI Clone",
    type: "personal",
    description:
      "React clone of Swiggy with real-time APIs, focused on component design patterns and state management.",
    tech: ["React", "REST APIs", "Tailwind CSS", "Redux"],
    github: "#",
    live: "#",
  },
];

export const achievements = [
  {
    icon: "speed",
    text: "Improved page load performance by 0.3s, boosting SEO rankings",
  },
  {
    icon: "cloud",
    text: "Reduced AWS costs by 25% and server costs by 12%",
  },
  {
    icon: "search",
    text: "Migrated Solr to Unbxd, boosting engagement and marketing ROI",
  },
  {
    icon: "education",
    text: "Scored 100/100 in Mathematics (M3) in engineering",
  },
  {
    icon: "trophy",
    text: "Winner of university-level quiz, debate, and technical competitions",
  },
];

export const education = [
  {
    degree: "B.E.",
    institution: "Mumbai University",
    period: "2019 – 2022",
  },
  {
    degree: "Diploma in Engineering",
    institution: "MSBTE",
    period: "2016 – 2019",
  },
];

export const certifications = [
  {
    title: "System Design",
    year: "2024",
    instructor: "Gaurav Sen",
  },
  {
    title: "Namaste React",
    year: "2023",
    instructor: "Akshay Saini",
  },
  {
    title: "Namaste DSA",
    year: "2025",
    instructor: "Akshay Saini",
  },
];

export const emailjsConfig = {
  serviceId: "YOUR_EMAILJS_SERVICE_ID",
  templateId: "YOUR_EMAILJS_TEMPLATE_ID",
  publicKey: "YOUR_EMAILJS_PUBLIC_KEY",
};
