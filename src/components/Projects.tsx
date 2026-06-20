import { PROJECTS } from "../constants/portfolio";

export default function Projects() {
  return (
    <section id="projects" className="section">
      <h2>{'\uf07b'} Projects</h2>
      <div className="projects-grid">
        {PROJECTS.map((project) => (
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
