interface SkillCategory {
  title: string;
  color: string;
  variant: string;
  skills: string[];
}

const categories: SkillCategory[] = [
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

export default function Skills() {
  return (
    <section id="skills" className="section">
      <h2>{'\ue796'} Skills</h2>
      <div className="skills-grid">
        {categories.map((cat) => (
          <div 
            key={cat.title} 
            className="skill-category"
            onMouseEnter={(e) => {
              e.currentTarget.style.borderColor = cat.color;
              e.currentTarget.style.borderStyle = 'dashed';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderColor = 'var(--background2)';
              e.currentTarget.style.borderStyle = 'solid';
            }}
          >
            <h3 style={{ color: cat.color, marginTop: 0 }}>{cat.title}</h3>
            <div className="badges">
              {cat.skills.map((skill) => (
                <span
                  key={skill}
                  {...{ 'is-': 'badge', 'variant-': cat.variant }}
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
