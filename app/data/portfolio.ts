export type SocialLink = {
  label: string;
  handle: string;
  href: string;
  description?: string;
};

export type ProjectCategory = "Full-Stack" | "Frontend" | "Systems";

export type Project = {
  slug: string;
  title: string;
  date: string;
  category: ProjectCategory;
  role: string;
  summary: string;
  highlights: string[];
  stack: string[];
  liveUrl?: string;
  repoUrl?: string;
  previewImage?: string;
  featured: boolean;
};

export type SkillGroup = {
  index: string;
  title: string;
  items: string[];
};

export const SITE = {
  name: "PULKIT SUJAAN",
  role: "Full-Stack Developer & CSE Student @ IIIT Una",
  shortBio: "I can probably figure it out if it's in code",
  introBio:
    "I am a software engineer. I love problem-solving and a passion for turning ideas into reality. I enjoy exploring new perspectives, experimenting with possibilities, and challenging the conventional way of thinking. Driven by curiosity, creativity, and a constant desire to learn, I believe in making things that leave an impact.",
  location: "IIIT Una, India",
  availability:
    "B.Tech CSE @ IIIT Una (2024–2028). Open to internships, freelance web development, and collaborations.",
  email: "pulkitsujaan.work@gmail.com",
  primaryHandle: "@pulkitsujaan",
  primaryHandleUrl: "https://github.com/pulkitsujaan",
  resumeUrl:
    "https://drive.google.com/file/d/14K6v6Mrui9ONiqAZR2ysoMex7-MmSGvR/view?usp=sharing",
};

export const HERO_SOCIALS: SocialLink[] = [
  {
    label: "GitHub",
    handle: "@pulkitsujaan",
    href: "https://github.com/pulkitsujaan",
  },
  {
    label: "LinkedIn",
    handle: "in/pulkitsujaan",
    href: "https://linkedin.com/in/pulkitsujaan",
  },
];

export const SOCIAL_LINKS: SocialLink[] = [
  {
    label: "GitHub",
    handle: "@pulkitsujaan",
    href: "https://github.com/pulkitsujaan",
    description: "Full-stack projects, microservices, and GSSoC '26 contributions",
  },
  {
    label: "LinkedIn",
    handle: "in/pulkitsujaan",
    href: "https://linkedin.com/in/pulkitsujaan",
    description: "Experience, education at IIIT Una, and updates",
  },
  {
    label: "X / Twitter",
    handle: "@pulkitsujaan",
    href: "https://x.com/pulkitsujaan",
    description: "Build notes, thoughts, and quick updates",
  },
  {
    label: "Instagram",
    handle: "@pulkitsujaan",
    href: "https://instagram.com/pulkitsujaan",
    description: "Events, speaking, and behind-the-scenes",
  },
  {
    label: "LeetCode",
    handle: "pulkitsujaan",
    href: "https://leetcode.com/u/pulkitsujaan",
    description: "C++ DSA and medium-to-hard problem solving",
  },
  {
    label: "Devfolio",
    handle: "@pulkitsujaan",
    href: "https://devfolio.co/@pulkitsujaan",
    description: "Hackathons and shipped prototypes",
  },
];

export const PROJECTS: Project[] = [
  {
    slug: "chat-app",
    title: "Chat App",
    date: "Aug 2026",
    category: "Full-Stack",
    role: "Full-Stack Developer",
    summary:
      "A full-stack real-time messaging application built with the MERN stack and Socket.IO, featuring Google OAuth, direct messages, role-based public/private rooms, and live typing indicators.",
    highlights: [
      "Built bi-directional real-time communication with Socket.IO including online presence, typing indicators, and room-based channels.",
      "Implemented secure Google OAuth authentication and role-based room management backed by Node.js, Express, and MongoDB.",
    ],
    stack: [
      "React",
      "Node.js",
      "Express",
      "MongoDB",
      "Socket.IO",
      "Google OAuth",
      "Vite",
    ],
    liveUrl: "https://chatapp-pulkit.vercel.app/",
    repoUrl: "https://github.com/pulkitsujaan/Chat",
    previewImage: "/images/projects/chat-app.png",
    featured: true,
  },
  {
    slug: "daykeep",
    title: "DayKeep",
    date: "Jan 2026",
    category: "Full-Stack",
    role: "Full-Stack Developer",
    summary:
      "A full-stack platform with multi-strategy authentication, media uploads, email workflows, and a modern responsive React interface backed by an Express 5 & MongoDB API.",
    highlights: [
      "Implemented authentication with Passport (Local, JWT, and Google OAuth 2.0), bcrypt password hashing, and transactional emails via Resend and Nodemailer.",
      "Integrated Cloudinary media storage via Multer alongside a React 19, React Router, and Tailwind CSS v4 frontend.",
    ],
    stack: [
      "React",
      "Tailwind CSS",
      "Node.js",
      "Express",
      "MongoDB",
      "Passport.js",
      "Cloudinary",
    ],
    liveUrl: "https://daykeep-frontend.vercel.app",
    repoUrl: "https://github.com/pulkitsujaan/daykeep-frontend",
    previewImage: "/images/projects/daykeep.png",
    featured: true,
  },
  {
    slug: "solana-wallet-app",
    title: "Solana Wallet",
    date: "Nov 2025",
    category: "Frontend",
    role: "Frontend / Web3 Developer",
    summary:
      "A Solana wallet web application enabling wallet connection, account management, and on-chain interactions through a clean TypeScript interface.",
    highlights: [
      "Integrated @solana/web3.js and wallet-adapter libraries for seamless wallet onboarding and RPC interactions.",
      "Built with strict TypeScript, React, and Vite for fast local development and lean production bundles.",
    ],
    stack: ["TypeScript", "React", "Solana Web3.js", "Wallet Adapter", "Vite"],
    liveUrl: "https://solana-wallet-app-hazel.vercel.app/",
    repoUrl: "https://github.com/pulkitsujaan/solana-wallet-app",
    previewImage: "/images/projects/solana-wallet.png",
    featured: false,
  },
  {
    slug: "airline-microservices",
    title: "Airline Booking System",
    date: "Jan 2026",
    category: "Systems",
    role: "Backend Engineer",
    summary:
      "A multi-service backend architecture composed of an API Gateway, Auth Service, Flights & Search Service, Ticket Booking Service, and Reminder Service.",
    highlights: [
      "Configured reverse proxying, request logging, and rate limiting in an Express 5 API Gateway managed with PM2.",
      "Connected asynchronous booking workflows with RabbitMQ (amqplib) and relational persistence using MySQL and Sequelize.",
    ],
    stack: [
      "Node.js",
      "Express",
      "RabbitMQ",
      "MySQL",
      "Sequelize",
      "API Gateway",
      "PM2",
    ],
    repoUrl: "https://github.com/pulkitsujaan/API-Gateway",
    featured: false,
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    index: "01",
    title: "Languages",
    items: ["C++", "JavaScript", "TypeScript", "Python", "HTML / CSS"],
  },
  {
    index: "02",
    title: "Frontend",
    items: ["React", "Next.js", "Tailwind CSS", "Vite", "Responsive UI"],
  },
  {
    index: "03",
    title: "Backend & Data",
    items: ["Node.js", "Express", "MongoDB", "MySQL", "Socket.IO", "RabbitMQ"],
  },
  {
    index: "04",
    title: "Tools & Core CS",
    items: [
      "Git & GitHub",
      "Linux",
      "Postman",
      "DSA (C++)",
      "System Design",
      "Open Source",
    ],
  },
];
