import { SKILL_CATEGORIES } from "../constants/portfolio";

export default function Skills() {
  return (
    <section id="skills" className="section">
      <h2>{'\ue796'} Skills</h2>
      <div className="skills-grid">
        {SKILL_CATEGORIES.map((cat) => (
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
