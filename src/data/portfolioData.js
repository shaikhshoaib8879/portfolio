export const personalInfo = {
  name: "Shoaib Shaikh",
  role: "Backend-focused Software Engineer",
  email: "shaikhshoaib8879@email.com",
  phone: "+91-8879918846",
  linkedin: "https://www.linkedin.com/in/shaikhshoaib02/",
  github: "https://github.com/shaikhshoaib8879",
  githubUsername: "shaikhshoaib8879",
  resumeUrl: "/resume.pdf",
  tagline:
    "I build scalable backend systems and craft seamless web experiences.",
};

export const careerStartDate = new Date("2022-06-06");

export const getYearsOfExperience = () => {
  const now = new Date();
  let years = now.getFullYear() - careerStartDate.getFullYear();
  if (
    now.getMonth() < careerStartDate.getMonth() ||
    (now.getMonth() === careerStartDate.getMonth() &&
      now.getDate() < careerStartDate.getDate())
  ) {
    years--;
  }
  return years;
};

export const getSummary = () =>
  `Backend-focused Software Engineer with ${getYearsOfExperience()}+ years of experience designing and scaling high-performance web applications. Skilled in Ruby on Rails, React, and Python. Expertise in RESTful APIs, microservices, CI/CD pipelines, event-driven systems, and AWS infrastructure.`;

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
    impact: "Processed monthly transactions, eliminated manual follow-ups",
    tech: ["Ruby on Rails", "Razorpay", "PostgreSQL", "Sidekiq", "REST APIs"],
    github: "#",
    live: "#",
  },
  {
    title: "Scraper Automation Tool",
    type: "freelance",
    client: "E-commerce Client",
    description:
      "Built a scalable Flask-based data extraction tool with a threaded architecture for automated product metadata scraping. Integrated secure SSO authentication and real-time CSV report generation to streamline competitor analysis workflows.",
    impact: "Reduced manual data processing effort by over 80%",
    tech: ["Python", "Flask", "Threading", "BeautifulSoup", "SSO Auth"],
    github: "https://github.com/shaikhshoaib8879/scrapper-application",
    live: "#",
  },
  {
    title: "E-Commerce Platform",
    type: "personal",
    description:
      "Full-featured e-commerce platform optimized for production scalability with payments and modern UI.",
    tech: ["Ruby on Rails", "PostgreSQL", "Stripe", "Tailwind CSS"],
    github: "https://github.com/shaikhshoaib8879/online-book-store",
    live: "#",
  },
  {
    title: "Portfolio Website",
    type: "personal",
    description:
      "Personal portfolio built with React and Tailwind CSS featuring smooth animations, clean routing, and responsive design.",
    tech: ["React", "Tailwind CSS", "Framer Motion", "Vite"],
    github: "https://github.com/shaikhshoaib8879/portfolio-website",
    live: "#",
  },
  {
    title: "Real Estate Website",
    type: "personal",
    description:
      "A full-stack real estate listing platform built with Django, featuring property search, listings management, and a responsive UI for browsing and inquiring about properties.",
    tech: ["Python", "Django", "PostgreSQL", "CSS", "HTML"],
    github: "https://github.com/shaikhshoaib8879/real_estate_website",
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
    icon: "business",
    text: "Increased client acquisition and retention via delivery of enterprise-grade features in Rails and React",
  },
  {
    icon: "education",
    text: "Scored 100/100 in Mathematics (M3) in engineering",
  },
  {
    icon: "trophy",
    text: "Winner of university-level quiz, debate, and technical competitions",
  },
  {
    icon: "community",
    text: "Volunteered as a community educator, teaching basic coding skills to 12th-grade students for free",
  },
];

export const education = [
  {
    degree: "Bachelor of Engineering",
    institution: "University of Mumbai",
    period: "2019 – 2022",
    grade: "9.04 CGPA",
  },
  {
    degree: "Diploma in Engineering",
    institution: "Maharashtra State Board of Technical Education (MSBTE)",
    period: "2016 – 2019",
    grade: "85.94%",
  },
  {
    degree: "SSC",
    institution: "Maharashtra State Board of Secondary and Higher Secondary Education",
    period: "2015 – 2016",
    grade: "88.20%",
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
  {
    title: "Python Django – Dev to Deployment",
    year: "2022",
    instructor: "Udemy Course",
  },
  {
    title: "Containerization with Docker",
    year: "2023",
    instructor: "Udemy Course",
  },
];

export const emailjsConfig = {
  serviceId: "YOUR_EMAILJS_SERVICE_ID",
  templateId: "YOUR_EMAILJS_TEMPLATE_ID",
  publicKey: "YOUR_EMAILJS_PUBLIC_KEY",
};
