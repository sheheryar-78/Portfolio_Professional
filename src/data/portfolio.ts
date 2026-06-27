export const siteConfig = {
  name: "Muhammad Sheheryar Subhani",
  shortName: "Sheheryar",
  title: "Python Developer & AI Automation Engineer",
  email: "muhammadsheheryar78@gmail.com",
  phone: "+923054511814",
  whatsapp: "+923054511814",
  location: "Lahore, Pakistan",
  profileImage: "/images/profile.png",
  availability: "Available for freelance projects",
  github: "https://github.com/sheheryar-78",
  linkedin: "https://www.linkedin.com/in/muhammadsheheryar21",
  tagline:
    "Building intelligent web applications, AI automations, and scalable backend systems.",
  roles: [
    "Python Developer",
    "AI Automation Engineer",
    "Full Stack Developer",
    "Backend Engineer",
  ],
  stats: [
    { label: "Years Experience", value: 1, suffix: "+" },
    { label: "Freelance Experience", value: 2, suffix: " yrs" },
    { label: "Certifications", value: 2, suffix: "" },
    { label: "Companies", value: 2, suffix: "" },
  ],
};

export const about = {
  intro:
    "I'm Muhammad Sheheryar Subhani, a Python developer specializing in AI automations, full stack web development, and backend engineering. I build production-ready systems that combine modern frontend experiences with robust Python backends.",
  journey:
    "With 1 year of professional experience at Maqminds and Codility Solutions as an Associate Software Developer, plus 2 years of freelance work, I've delivered CRM systems, AI-powered applications, and custom websites with full deployment pipelines.",
  education:
    "Bachelor of Computer Science from University of Central Punjab, graduating 2026.",
};

export const experience = [
  {
    type: "work" as const,
    title: "Associate Software Developer",
    company: "Maqminds",
    period: "Professional Experience",
    description:
      "Developed and maintained web applications using Python and React. Built backend APIs and integrated AI automation workflows.",
  },
  {
    type: "work" as const,
    title: "Associate Software Developer",
    company: "Codility Solutions",
    period: "Professional Experience",
    description:
      "Worked on full stack solutions with Python backends and modern frontend interfaces. Contributed to database design and cloud deployment.",
  },
  {
    type: "work" as const,
    title: "Freelance Developer",
    company: "Self-Employed",
    period: "2 Years",
    description:
      "Delivered CRM management systems, portfolio websites, and custom web applications with deployment on Vercel, Railway, and Render.",
  },
  {
    type: "education" as const,
    title: "Bachelor of Computer Science",
    company: "University of Central Punjab",
    period: "2026",
    description:
      "Focused on software engineering, web development, databases, and AI applications.",
  },
];

export const skills = {
  frontend: [
    { name: "React.js", level: 85 },
    { name: "Tailwind CSS", level: 90 },
  ],
  backend: [
    { name: "Python", level: 90 },
    { name: "Flask", level: 85 },
    { name: "Django", level: 80 },
    { name: "FastAPI", level: 85 },
  ],
  database: [
    { name: "MongoDB", level: 85 },
    { name: "SQL", level: 80 },
    { name: "MySQL", level: 80 },
  ],
  cloud: [
    { name: "Vercel", level: 85 },
    { name: "Railway", level: 80 },
    { name: "Render", level: 80 },
  ],
  ai: [
    { name: "AI Automations", level: 85 },
    { name: "AI Call Agents", level: 80 },
  ],
};

export const techMarquee = [
  "React.js",
  "Python",
  "FastAPI",
  "Django",
  "Flask",
  "MongoDB",
  "MySQL",
  "Tailwind CSS",
  "Vercel",
  "Railway",
  "Render",
  "AI Automations",
];

export const services = [
  {
    title: "CRM Management System",
    description:
      "Custom CRM solutions tailored to your business workflow — lead tracking, client management, and automated reporting.",
    icon: "database",
    features: ["Custom dashboards", "Client management", "Automation workflows", "Cloud deployment"],
  },
  {
    title: "Portfolio & Websites",
    description:
      "Premium portfolio and business websites of any kind — modern design, responsive layout, and optimized performance.",
    icon: "globe",
    features: ["Responsive design", "Modern UI/UX", "SEO ready", "Fast loading"],
  },
  {
    title: "Deployment & Hosting",
    description:
      "Full deployment pipeline setup on Vercel, Railway, or Render — from development to production-ready launch.",
    icon: "cloud",
    features: ["CI/CD setup", "Cloud hosting", "Domain config", "Performance tuning"],
  },
];

export const projects = [
  {
    id: "nexcall",
    title: "Nexcall",
    subtitle: "AI Call Agent",
    description:
      "An intelligent AI-powered call agent built with React.js frontend, Python backend, and MongoDB. Handles automated call workflows with smart AI responses.",
    longDescription:
      "Nexcall is a full stack AI call agent application featuring a React.js dashboard, Python-powered backend logic, and MongoDB for data persistence. Designed for intelligent call automation and seamless user interaction.",
    image: "/images/profile.png",
    tech: ["React.js", "Python", "MongoDB", "AI"],
    github: "https://github.com/sheheryar-78/",
    live: "",
    category: "ai",
    features: [
      "AI-powered call automation",
      "React.js dashboard interface",
      "Python backend processing",
      "MongoDB data storage",
    ],
  },
  {
    id: "crm",
    title: "CRM Systems",
    subtitle: "Business Solutions",
    description:
      "Custom CRM management systems with client tracking, automated workflows, and real-time dashboards for business operations.",
    longDescription:
      "End-to-end CRM solutions built with Python backends and modern React frontends, deployed on cloud platforms for reliability and scale.",
    image: "/images/profile.png",
    tech: ["Python", "React.js", "MongoDB", "FastAPI"],
    github: "https://github.com/sheheryar-78/",
    live: "",
    category: "web",
    features: [
      "Client & lead management",
      "Automated workflows",
      "Custom dashboards",
      "Cloud deployment",
    ],
  },
  {
    id: "websites",
    title: "Custom Websites",
    subtitle: "Web Development",
    description:
      "Portfolio and business websites of any kind — luxurious design, smooth animations, and full deployment included.",
    longDescription:
      "Premium websites crafted with React, Tailwind CSS, and modern animation libraries. Fully responsive and optimized for performance.",
    image: "/images/profile.png",
    tech: ["React.js", "Tailwind CSS", "Vercel"],
    github: "https://github.com/sheheryar-78/",
    live: "",
    category: "web",
    features: [
      "Premium UI design",
      "Responsive layouts",
      "Animation & interactions",
      "Deployment included",
    ],
  },
];

export const certifications = [
  {
    title: "NAVTTC Advanced Python",
    issuer: "NAVTTC",
    year: "2024",
    verify: "",
  },
  {
    title: "NSCT Certification",
    issuer: "NSCT",
    year: "2024",
    description: "Secured 70+ percentile",
    verify: "",
  },
];

export const achievements = [
  "Secured 70+ percentile in NSCT",
  "NAVTTC Advanced Python Certification",
  "1 year professional experience",
  "2 years freelance experience",
];

export const pricing = [
  {
    name: "Starter",
    price: 100,
    period: "starting from",
    recommended: false,
    features: [
      "Single page website or landing page",
      "Responsive design",
      "Basic deployment setup",
      "1 revision round",
      "Delivery in 5–7 days",
    ],
  },
  {
    name: "Professional",
    price: 300,
    period: "starting from",
    recommended: true,
    features: [
      "Multi-page website or CRM module",
      "Custom UI with animations",
      "Backend API integration",
      "Cloud deployment (Vercel/Railway/Render)",
      "2 revision rounds",
      "Delivery in 2–3 weeks",
    ],
  },
  {
    name: "Enterprise",
    price: null,
    period: "custom quote",
    recommended: false,
    features: [
      "Full CRM or AI automation system",
      "Custom backend architecture",
      "Database design & setup",
      "Priority support",
      "Unlimited revisions",
      "Ongoing maintenance available",
    ],
  },
];

export const faqs = [
  {
    question: "What services do you offer?",
    answer:
      "I offer CRM management systems, portfolio and business websites of any kind, AI automations, and full deployment on Vercel, Railway, or Render.",
  },
  {
    question: "What is your starting price?",
    answer:
      "Projects start from $100 for basic websites and landing pages. CRM systems and AI automations are quoted based on scope.",
  },
  {
    question: "What technologies do you use?",
    answer:
      "Frontend: React.js and Tailwind CSS. Backend: Python with Flask, Django, and FastAPI. Databases: MongoDB, SQL, and MySQL. Cloud: Vercel, Railway, and Render.",
  },
  {
    question: "How can I contact you?",
    answer:
      "Reach me via email at muhammadsheheryar78@gmail.com, WhatsApp at +923054511814, or LinkedIn.",
  },
  {
    question: "Do you handle deployment?",
    answer:
      "Yes. All projects include deployment setup on Vercel, Railway, or Render as part of the delivery.",
  },
];

export const navLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Services", href: "#services" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Pricing", href: "#pricing" },
  { label: "Contact", href: "#contact" },
];
