export const personalInfo = {
  name: "Shoaib Shaikh",
  role: "Software Engineer | Backend Systems | AI Applications",
  email: "shaikhshoaib8879@gmail.com",
  phone: "+91-8879918846",
  linkedin: "https://www.linkedin.com/in/shaikhshoaib02/",
  github: "https://github.com/shaikhshoaib8879",
  githubUsername: "shaikhshoaib8879",
  resumeUrl: "/resume.pdf",
  tagline:
    "I build production backend systems and AI-powered applications — from RAG pipelines to enterprise features.",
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
  `Software Engineer with ${getYearsOfExperience()}+ years of experience building production backend and full-stack systems using Ruby on Rails, Python, React, PostgreSQL, MongoDB, Redis, and AWS. Strong background in performance engineering, asynchronous processing, APIs, and third-party integrations, with hands-on experience building production RAG and LLM-powered applications, including document ingestion, chunking, embeddings, vector search, and prompt orchestration.`;

export const skills = {
  Backend: [
    "Ruby on Rails",
    "Ruby",
    "Python",
    "Go",
    "Flask",
    "Django",
    "REST APIs",
    "Microservices",
    "Sidekiq",
  ],
  Frontend: [
    "JavaScript (ES6+)",
    "React",
    "HTML5",
    "CSS3",
    "Tailwind CSS",
    "Bootstrap",
  ],
  Databases: ["PostgreSQL", "MySQL", "MongoDB", "Redis", "Elasticsearch"],
  "Cloud & DevOps": ["AWS (EC2, ECS, S3)", "Docker", "GitHub Actions", "CI/CD"],
  "AI Tools": ["GitHub Copilot", "Cursor", "Claude", "ChatGPT", "Gemini"],
  "AI Skills": [
    "RAG",
    "LLM Applications",
    "Embeddings",
    "Vector Search",
    "Document Ingestion & Chunking",
    "Prompt Engineering",
    "Prompt Orchestration",
    "AI Application Architecture",
  ],
  Practices: ["System Design", "API Design", "TDD", "RSpec", "Agile", "Scrum"],
};

export const experience = [
  {
    title: "Software Engineer",
    company: "HowNow",
    location: "Mumbai",
    period: "Apr 2024 – Present",
    highlights: [
      "Optimized a critical Rails application path from 23 seconds to 0.3 seconds (~77x faster) by eliminating N+1 queries, adding database indexes, and caching expensive aggregations",
      "Designed and executed an 18M-record database backfill in 7 hours under a one-day production deadline using batched writes and a dedicated Sidekiq queue, isolating the workload from customer-facing jobs and preventing Redis pressure",
      "Built an in-house Retrieval-Augmented Generation (RAG) pipeline covering document ingestion, chunking, embeddings, vector search, and prompt orchestration, replacing dependency on an external AI vendor for core AI capabilities",
      "Integrated retrieval and generated context into application workflows, connecting AI-powered product capabilities with existing backend systems",
      "Built an internal self-service platform that enabled Customer Success teams to resolve client requests without engineering involvement, reducing workflows from 2–3 days to minutes",
      "Refactored a legacy onboarding workflow using service objects, removing duplicated business logic and reducing development-to-testing turnaround from 15 days to 1 day",
      "Delivered enterprise features across HowNow and HowNow+ Premium using Ruby on Rails and React, including HiBob HRIS and course synchronization integrations",
      "Investigate and resolve production incidents and client escalations across application code, databases, background jobs, and third-party integrations",
    ],
  },
  {
    title: "Full Stack Developer",
    company: "Mirraw",
    location: "Mumbai",
    period: "Jun 2022 – Apr 2024",
    highlights: [
      "Migrated product search from Solr to Unbxd, improving search relevance and reducing query latency across the ecommerce catalogue",
      "Consolidated a standalone Flask microservice into the Rails monolith, reducing hosting and deployment overhead and simplifying operational maintenance",
      "Migrated background processing from Delayed Job to Sidekiq, reducing server costs by 12% while increasing background-job throughput",
      "Unified separate mobile and desktop applications into a single responsive platform, reducing AWS infrastructure costs by 25% and eliminating duplicated frontend maintenance",
      "Replaced legacy SOAP integrations with REST APIs and integrated logistics providers to enable real-time order tracking",
      "Built revenue-facing e-commerce workflows including delivery-charge calculation, advertising modules, vendor catalogue management, and personalized recommendations",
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
      "Built a scalable Flask-based data extraction tool with a threaded architecture for automated product metadata scraping. Implemented SSO authentication and CSV-based data delivery to streamline competitor analysis workflows.",
    impact: "Reduced manual data processing effort by approximately 80%",
    tech: ["Python", "Flask", "Threading", "BeautifulSoup", "SSO Auth"],
    github: "https://github.com/shaikhshoaib8879/scrapper-application",
    live: "#",
  },
  {
    title: "AI / RAG Application",
    type: "personal",
    description:
      "Built an application-focused Retrieval-Augmented Generation workflow covering document ingestion, chunking, embeddings, retrieval, and context construction for LLM-powered responses. Designed a modular retrieval and generation pipeline so individual components can be evaluated and improved independently, while experimenting with prompt design and retrieval strategies to improve relevance.",
    tech: ["RAG", "Embeddings", "Vector Search", "LLM Applications", "Python"],
    github: "https://github.com/shaikhshoaib8879/ai-rag-chatbot-cloud",
    live: "#",
  },
  {
    title: "E-Commerce Platform",
    type: "personal",
    description:
      "Built a full-stack e-commerce application with Ruby on Rails, PostgreSQL, and Stripe, optimizing database queries to improve application performance and production scalability.",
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
    github: "https://github.com/shaikhshoaib8879/portfolio",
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
    text: "Optimized a critical Rails path from 23s to 0.3s (~77x faster) by eliminating N+1 queries, adding indexes, and caching",
  },
  {
    icon: "database",
    text: "Executed an 18M-record production database backfill in 7 hours under a one-day deadline, without impacting customer-facing jobs",
  },
  {
    icon: "business",
    text: "Built a self-service platform for Customer Success, cutting client request turnaround from 2–3 days to minutes",
  },
  {
    icon: "cloud",
    text: "Reduced AWS costs by 25% and server costs by 12% through infrastructure consolidation and background job migrations",
  },
  {
    icon: "search",
    text: "Migrated product search from Solr to Unbxd, improving relevance and reducing query latency",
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
