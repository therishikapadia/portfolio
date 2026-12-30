import {
  SiCapacitor,
  SiDjango,
  SiDocker,
  SiDrizzle,
  SiExpress,
  SiFastapi,
  SiFlask,
  SiFramer,
  SiGit,
  SiGithub,
  SiInstagram,
  SiJavascript,
  SiLangchain,
  SiMongodb,
  SiMysql,
  SiNextdotjs,
  SiNodedotjs,
  SiPostgresql,
  SiPostman,
  SiPython,
  SiReact,
  SiSocketdotio,
  SiStreamlit,
  SiTailwindcss,
  SiTypescript,
  SiVercel,
} from "react-icons/si";
import {
  FaBrain,
  FaFileAlt,
  FaGlobe,
  FaLayerGroup,
  FaLinkedin,
  FaServer,
} from "react-icons/fa";
import type { Certification, Education, Experience, Projects, Skills } from "@/types";

export const SITE_CONFIG = {
  title: "Rishi Kapadia — Full-Stack Developer",
  author: "Rishi Kapadia",
  description:
    "Full-stack developer in Ahmedabad building web apps with React, Next.js, Node.js and Python. See live projects, source code and resume.",
  lang: "en",
  url: "https://rishi-psi.vercel.app",
  siteLogo: "/logo.svg",
  resume: "/projects/Rishi_Kapadia_Resume.pdf",
  socialLinks: [
    {
      text: "Resume",
      href: "/projects/Rishi_Kapadia_Resume.pdf",
      icon: FaFileAlt,
    },
    {
      text: "Github",
      href: "https://github.com/therishikapadia/",
      icon: SiGithub,
    },
    {
      text: "LinkedIn",
      href: "https://www.linkedin.com/in/therishikapadia/",
      icon: FaLinkedin,
    },
    {
      text: "Instagram",
      href: "https://www.instagram.com/therishikapadia/",
      icon: SiInstagram,
    },
  ],
  contact: {
    email: "rishikapadia05@gmail.com",
  },
};

const hero = {
  name: "Rishi Kapadia",
  specialty: ["Full-Stack Developer", "Backend Developer", "Problem Solver"],
  availability: "Open to internships and full-time roles",
  summary:
    "I build and ship full-stack web apps with React, Next.js, Node.js and Python, including paid client sites. Computer Science student, graduating May 2027.",
  location: "Ahmedabad, Gujarat, India",
  image: "https://github.com/therishikapadia.png?v=2",
};

const skills: Skills = {
  languages: [
    { name: "JavaScript", icon: SiJavascript },
    { name: "TypeScript", icon: SiTypescript },
    { name: "Python", icon: SiPython },
    { name: "SQL", icon: SiMysql },
  ],
  frontend: [
    { name: "React", icon: SiReact },
    { name: "Next.js", icon: SiNextdotjs },
    { name: "Tailwind CSS", icon: SiTailwindcss },
  ],
  backend: [
    { name: "Node.js", icon: SiNodedotjs },
    { name: "Express.js", icon: SiExpress },
    { name: "Flask", icon: SiFlask },
    { name: "Django", icon: SiDjango },
    { name: "FastAPI", icon: SiFastapi },
    { name: "Socket.IO", icon: SiSocketdotio },
  ],
  databases: [
    { name: "PostgreSQL", icon: SiPostgresql },
    { name: "MongoDB", icon: SiMongodb },
    { name: "Drizzle ORM", icon: SiDrizzle },
  ],
  AI: [{ name: "LangChain", icon: SiLangchain }, "FAISS", "Tesseract OCR"],
  tools: [
    { name: "Git", icon: SiGit },
    { name: "GitHub", icon: SiGithub },
    { name: "Docker", icon: SiDocker },
    { name: "Postman", icon: SiPostman },
    { name: "Vercel", icon: SiVercel },
    { name: "Capacitor", icon: SiCapacitor },
  ],
};

const experience: Experience[] = [
  {
    client: "All Metal Components",
    link: "https://www.allmetalcomponents.com",
    points: [
      "Built the website and catalog for a metal parts manufacturer, covering 162 products in 10 categories",
      "Set up Payload CMS so product and content edits go live without a redeploy",
      "Developed a quote request flow with private drawing uploads, rate limiting and spam protection",
    ],
  },
  {
    client: "The Clever Corners",
    link: "https://theclevercorners.com",
    points: [
      "Built the website for an interior design studio, with project galleries, service pages and inquiry forms",
      "Created a 5-step estimate form that collects details from new leads",
    ],
  },
];

const education: Education[] = [
  {
    name: "LJ Institute of Engineering & Technology",
    location: "Ahmedabad, Gujarat, India",
    position: "B.E. in Computer Science & Engineering",
    start: "August 2024",
    end: "May 2027 (Expected)",
    link: "https://ljku.edu.in/",
  },
  {
    name: "LJ Polytechnic",
    location: "Ahmedabad, Gujarat, India",
    position: "Diploma in Computer Engineering",
    start: "August 2021",
    end: "May 2024",
    link: "https://ljku.edu.in/",
  },
];

const certifications: Certification[] = [
  {
    name: "Building Generative AI-Powered Applications with Python",
    issuer: "IBM",
  },
  {
    name: "Supervised Machine Learning: Regression & Classification",
    issuer: "DeepLearning.AI",
  },
  { name: "Advanced Learning Algorithms", issuer: "DeepLearning.AI" },
  { name: "Operating Systems", issuer: "BITS Pilani" },
];

// The home page features the first five, so keep the strongest work on top.
const projects: Projects[] = [
  {
    name: "AttendEase",
    description:
      "Attendance management for colleges, with separate access for department heads, coordinators and faculty.",
    highlights: [
      "Generates daily absentee reports as PDFs from historical records",
      "Role-based access to attendance, students, subjects and faculty",
      "One-click demo accounts, so you can try it without signing up",
    ],
    category: ["Frontend", "Backend"],
    image: "/projects/image.png",
    url: "https://github.com/therishikapadia/AttendEase",
    hosted_url: "https://attendease-plum.vercel.app/",
    technologies: [
      { name: "React", icon: SiReact },
      { name: "Flask", icon: SiFlask },
      { name: "PostgreSQL", icon: SiPostgresql },
      { name: "Tailwind CSS", icon: SiTailwindcss },
    ],
  },
  {
    name: "Billu",
    description:
      "Offline-first GST billing app for phones and tablets, built for Indian small businesses.",
    highlights: [
      "Handles CGST/SGST vs. IGST, discounts, HSN/SAC codes and UPI QR payments",
      "Caches data locally and syncs to PostgreSQL",
      "Tablet editor with live bill preview, PDF export and native sharing",
    ],
    category: ["Frontend", "Backend"],
    image: "",
    url: "https://github.com/therishikapadia/Billu",
    hosted_url: "https://billu-lyart.vercel.app",
    technologies: [
      { name: "Next.js", icon: SiNextdotjs },
      { name: "TypeScript", icon: SiTypescript },
      { name: "PostgreSQL", icon: SiPostgresql },
      { name: "Drizzle", icon: SiDrizzle },
      { name: "Capacitor", icon: SiCapacitor },
    ],
  },
  {
    name: "WordWars",
    description:
      "Real-time multiplayer typing game where players race in shared rooms.",
    highlights: [
      "Syncs rooms, race starts and live stats between players over Socket.IO",
      "Word-count and timed modes with WPM, accuracy and leaderboards",
    ],
    category: ["Frontend", "Backend"],
    image: "/projects/Ww.png",
    url: "https://github.com/therishikapadia/WordWars",
    hosted_url: "https://wordwars-bay.vercel.app/",
    technologies: [
      { name: "React", icon: SiReact },
      { name: "Flask", icon: SiFlask },
      { name: "Socket.IO", icon: SiSocketdotio },
      { name: "MongoDB", icon: SiMongodb },
      { name: "Tailwind CSS", icon: SiTailwindcss },
    ],
  },
  {
    name: "All Metal Components",
    description:
      "Client website and product catalog for a metal parts manufacturer, with 162 products and online quote requests.",
    category: ["Frontend", "Backend"],
    image: "/projects/allmetal.jpg",
    url: "",
    hosted_url: "https://www.allmetalcomponents.com",
    technologies: [
      { name: "Next.js", icon: SiNextdotjs },
      { name: "TypeScript", icon: SiTypescript },
      "Payload CMS",
      { name: "PostgreSQL", icon: SiPostgresql },
      { name: "Tailwind CSS", icon: SiTailwindcss },
    ],
  },
  {
    name: "The Clever Corners",
    description:
      "Client website for an interior design studio, with portfolio galleries, service pages and a cost estimation tool.",
    category: "Frontend",
    image: "/projects/clevercorners.png",
    url: "",
    hosted_url: "https://theclevercorners.com",
    technologies: [
      { name: "Next.js", icon: SiNextdotjs },
      { name: "TypeScript", icon: SiTypescript },
      { name: "Tailwind CSS", icon: SiTailwindcss },
      { name: "Framer Motion", icon: SiFramer },
    ],
  },
  {
    name: "NutriMind",
    description:
      "Reads food ingredient labels from a photo and flags what is unsafe for your allergies and diet.",
    category: ["Frontend", "Backend", "GenAI"],
    image: "/projects/hero.png",
    url: "https://github.com/therishikapadia/Extract",
    hosted_url: "",
    technologies: [
      { name: "React", icon: SiReact },
      { name: "Django", icon: SiDjango },
      { name: "PostgreSQL", icon: SiPostgresql },
      { name: "LangChain", icon: SiLangchain },
    ],
  },
  {
    name: "Document Q&A (RAG)",
    description:
      "Upload PDF, Word or text files and ask questions about them. Runs entirely on local models.",
    category: ["Backend", "GenAI"],
    image: "",
    url: "https://github.com/therishikapadia/RAG",
    hosted_url: "",
    technologies: [
      { name: "FastAPI", icon: SiFastapi },
      { name: "Streamlit", icon: SiStreamlit },
      "FAISS",
      "Ollama",
    ],
  },
];

export const SITE_CONTENT = {
  hero,
  skills,
  experience,
  education,
  certifications,
  projects,
  categories: [
    { value: "all", label: "All", icon: FaLayerGroup },
    { value: "frontend", label: "Frontend", icon: FaGlobe },
    { value: "backend", label: "Backend", icon: FaServer },
    { value: "genai", label: "GenAI", icon: FaBrain },
  ],
};
