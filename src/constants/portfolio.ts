export interface NavLink {
  label: string;
  href: string;
}

export interface SkillCategory {
  title: string;
  color: string;
  variant: string;
  skills: string[];
}

export interface Project {
  name: string;
  description: string;
  tech: string[];
  live: string | null;
  github: string | null;
}

export interface TimelineItem {
  title: string;
  institution: string;
  period: string;
}

export interface Hobby {
  icon: string;
  label: string;
  link: string;
}

export interface ContactInfo {
  icon: string;
  label: string;
  text: string;
  href: string;
}

export const NAV_LINKS: NavLink[] = [
  { label: "\uf007 About", href: "#about" },
  { label: "\ue796 Skills", href: "#skills" },
  { label: "\uf07b Projects", href: "#projects" },
  { label: "\uf19d Education", href: "#education" },
  { label: "\uf02d Blog", href: "#blog" },
  { label: "\uf0e0 Contact", href: "#contact" },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    title: 'Languages',
    color: 'var(--yellow)',
    variant: 'yellow',
    skills: ['\ue781 JavaScript', '\ue628 TypeScript', '\ue73c Python', '\ue626 Go', '\ue61d C/C++', '\ue620 Lua', '\ue736 SQL'],
  },
  {
    title: 'Frontend',
    color: 'var(--green)',
    variant: 'green',
    skills: ['\ue7ba React', '\uf0ac Next.js', '\ue7b8 TailwindCSS', '\ue736 HTML/CSS', '\uf135 Astro', '\uf040 Shadcn'],
  },
  {
    title: 'Backend',
    color: 'var(--blue)',
    variant: 'blue',
    skills: ['\ue718 Node.js', '\uf487 Bun', '\ue718 Express', '\uf0e7 FastAPI', '\ue73c Django', '\uf0e7 Hono.js'],
  },
  {
    title: 'Databases',
    color: 'var(--mauve)',
    variant: 'mauve',
    skills: ['\ue76e PostgreSQL', '\ue7a4 MongoDB', '\ue76d Redis', '\uf1c0 SQLite', '\uf1c0 SpacetimeDB', '\uf1c0 ConvexDB'],
  },
  {
    title: 'Tools & DevOps',
    color: 'var(--peach)',
    variant: 'peach',
    skills: ['\uf1d3 Git', '\uf013 CI/CD', '\uf17c Linux', '\uf308 Docker', '\uf270 AWS', '\uf489 SSH'],
  },
];

export const PROJECTS: Project[] = [
  {
    name: 'Docify',
    description:
      'AI-powered document insights platform with RAG pipeline achieving 85%+ relevance accuracy.',
    tech: ['Next.js', 'PostgreSQL', 'Vector DB', 'AWS S3'],
    live: 'https://docify-lime.vercel.app',
    github: 'https://github.com/xshubhamg/docify',
  },
  {
    name: 'VoidChat',
    description:
      'Real-time messaging system with sub-100ms sync using Convex, no polling or manual WebSocket management.',
    tech: ['Next.js', 'TypeScript', 'Convex', 'Shadcn UI'],
    live: null,
    github: null,
  },
  {
    name: 'Void Draw',
    description: 'A reactive canvas application for collaborative drawing.',
    tech: ['TypeScript', 'Canvas API'],
    live: 'https://void-draw.vercel.app',
    github: 'https://github.com/xshubhamg/void-draw',
  },
  {
    name: 'Agent-X',
    description:
      'Tweet suggesting dashboard powered by local LLM for content generation.',
    tech: ['Python', 'LLM'],
    live: null,
    github: 'https://github.com/xshubhamg/agent-x',
  },
  {
    name: 'Croxy',
    description:
      'A local caching proxy server for improved network performance.',
    tech: ['TypeScript', 'Bun'],
    live: null,
    github: 'https://github.com/xshubhamg/croxy',
  },
  {
    name: 'cc-typescript',
    description:
      'A Claude Code-like AI agent for the terminal built with TypeScript and Bun.',
    tech: ['TypeScript', 'Bun', 'AI'],
    live: null,
    github: 'https://github.com/xshubhamg/cc-typescript',
  },
  {
    name: 'agentpy',
    description:
      'A simple AI agent built using Python with tool-calling capabilities.',
    tech: ['Python', 'AI'],
    live: null,
    github: 'https://github.com/xshubhamg/agentpy',
  },
  {
    name: 'libc',
    description:
      'Collection of simple tools and utilities written in standard C.',
    tech: ['C'],
    live: null,
    github: 'https://github.com/xshubhamg/libc',
  },
];

export const EDUCATION_ITEMS: TimelineItem[] = [
  {
    title: 'MCA',
    institution: 'IGNOU',
    period: '2024 – Present',
  },
  {
    title: 'B.Sc. Physical Science',
    institution: 'Delhi University (CGPA: 8.1)',
    period: '2020 – 2023',
  },
];

export const CERTIFICATION_ITEMS: TimelineItem[] = [
  {
    title: 'Google AI Essentials',
    institution: 'Google',
    period: '2026',
  },
  {
    title: 'Google Prompting Essentials',
    institution: 'Google',
    period: '2026',
  },
];

export const HOBBIES: Hobby[] = [
  { icon: '♟', label: 'Chess', link: 'https://chess.com/xshubhamg' },
  { icon: '\uf17c', label: 'Linux Ricing', link: 'https://github.com/xshubhamg/hypr-dots' },
  { icon: '\uf09b', label: 'Open Source', link: 'https://github.com/xshubhamg' },
];

export const CONTACT_INFO: ContactInfo[] = [
  {
    icon: '\uf09b',
    label: 'GitHub',
    text: 'github.com/xshubhamg',
    href: 'https://github.com/xshubhamg',
  },
  {
    icon: '\uf0e1',
    label: 'LinkedIn',
    text: 'linkedin.com/in/xshubhamg',
    href: 'https://linkedin.com/in/xshubhamg',
  },
  {
    icon: '\uf0e0',
    label: 'Email',
    text: 'shubhammgiri3@gmail.com',
    href: 'mailto:shubhammgiri3@gmail.com',
  },
  {
    icon: '\uf0ac',
    label: 'Website',
    text: 'xshubhamg.site',
    href: 'https://xshubhamg.site',
  },
  {
    icon: '\uf095',
    label: 'Phone',
    text: '+91 9718649290',
    href: 'tel:+919718649290',
  },
  {
    icon: '\uf23a',
    label: 'Medium',
    text: 'medium.com/@xshubhamg',
    href: 'https://medium.com/@xshubhamg',
  },
  {
    icon: '\uf16d',
    label: 'Instagram',
    text: '@shubhamm1215',
    href: 'https://instagram.com/shubhamm1215',
  },
  {
    icon: '\uf15c',
    label: 'Resume',
    text: 'xshubhamg.site/resume.pdf',
    href: 'https://xshubhamg.site/resume.pdf',
  },
];
