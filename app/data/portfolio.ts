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
  featured: boolean;
};

export type SkillGroup = {
  index: string;
  title: string;
  items: string[];
};

export const SITE = {
  name: "PULKIT SUJAAN",
  role: "Software Engineer & Freelance Developer",
  shortBio:
    "I can probably figure it out if it's in code",
  introBio:
    "I am a software engineer with a creative approach to problem-solving and a passion for turning ideas into reality. I enjoy exploring new perspectives, experimenting with possibilities, and challenging the conventional way of thinking. Driven by curiosity, creativity, and a constant desire to learn, I believe in making things that leave an impact.",
  location: "anycity, ST. LOUIS",
  availability: "Open to full-time roles, internships, and freelance projects.",
  email: "pulkitsujaan.work@gmail.com",
  primaryHandle: "@pulkitsujaan",
  primaryHandleUrl: "https://github.com/pulkitsujaan",
  // Replace with your Google Drive resume share link
  resumeUrl: "https://drive.google.com/file/d/14K6v6Mrui9ONiqAZR2ysoMex7-MmSGvR/view?usp=sharing",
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
    description: "Code, experiments, and open-source work",
  },
  {
    label: "LinkedIn",
    handle: "in/pulkitsujaan",
    href: "https://linkedin.com/in/pulkitsujaan",
    description: "Experience, roles, and professional updates",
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
    description: "Problem-solving and DSA practice",
  },
];

export const PROJECTS: Project[] = [
  {
    slug: "project-one",
    title: "Project 1",
    date: "Jan 2026",
    category: "Full-Stack",
    role: "Lead Developer",
    summary:
      "Placeholder summary describing what this project solves, who uses it, and the core engineering challenge behind it.",
    highlights: [
      "Replace with a measurable outcome (e.g., load time reduction, users served, or delivery timeline).",
      "Describe the architecture, API design, or key technical trade-off you made.",
    ],
    stack: ["Next.js", "TypeScript", "PostgreSQL", "Tailwind CSS"],
    liveUrl: "https://example.com",
    repoUrl: "https://github.com/pulkitsujaan",
    featured: true,
  },
  {
    slug: "project-two",
    title: "Project 2",
    date: "Nov 2025",
    category: "Frontend",
    role: "Frontend Engineer",
    summary:
      "Placeholder summary for a second featured project highlighting responsive UI craft, performance, and clean component architecture.",
    highlights: [
      "Built reusable, accessible UI components with strong keyboard and mobile support.",
      "Replace with real metrics, client feedback, or deployment details.",
    ],
    stack: ["React", "TypeScript", "Tailwind CSS", "Vite"],
    liveUrl: "https://example.com",
    repoUrl: "https://github.com/pulkitsujaan",
    featured: true,
  },
  {
    slug: "project-three",
    title: "Project 3",
    date: "Aug 2025",
    category: "Systems",
    role: "Software Engineer",
    summary:
      "Placeholder entry for an additional project shown on the dedicated Work page (CLI tool, API service, or backend system).",
    highlights: [
      "Designed reliable data flow, error handling, and automated testing.",
      "Replace with deployment scale, latency numbers, or repository highlights.",
    ],
    stack: ["Node.js", "Docker", "Redis", "REST API"],
    repoUrl: "https://github.com/pulkitsujaan",
    featured: false,
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    index: "01",
    title: "Frontend",
    items: ["React", "Next.js", "TypeScript", "Tailwind CSS", "HTML / CSS"],
  },
  {
    index: "02",
    title: "Backend",
    items: ["Node.js", "Express", "PostgreSQL", "REST APIs", "Auth"],
  },
  {
    index: "03",
    title: "Tools & Cloud",
    items: ["Git & GitHub", "Docker", "Linux", "Vercel", "CI / CD"],
  },
  {
    index: "04",
    title: "Core CS",
    items: ["Data Structures", "Algorithms", "System Design", "Testing"],
  },
];
