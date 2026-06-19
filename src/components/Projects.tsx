interface Project {
  name: string;
  description: string;
  tech: string[];
  live: string | null;
  github: string | null;
}

const projects: Project[] = [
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

export default function Projects() {
  return (
    <section id="projects" className="section">
      <h2>{'\uf07b'} Projects</h2>
      <div className="projects-grid">
        {projects.map((project) => (
          <div
            key={project.name}
            className="project-card"

          >
            <h4>{project.name}</h4>
            <p style={{ wordBreak: 'break-word' }}>{project.description}</p>
            <div className="badges">
              {project.tech.map((t) => (
                <span
                  key={t}
                  {...{ 'is-': 'badge', 'variant-': 'sapphire' }}
                >
                  {t}
                </span>
              ))}
            </div>
            <div className="project-links">
              {project.github && (
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="project-link"
                >
                  {'\uf09b'} GitHub
                </a>
              )}
              {project.live && (
                <a
                  href={project.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="project-link"
                >
                  {'\uf0c1'} Live
                </a>
              )}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
