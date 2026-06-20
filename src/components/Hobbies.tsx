import { HOBBIES } from "../constants/portfolio";

export default function Hobbies() {
  return (
    <section id="hobbies" className="section">
      <h2>{'\uf11b'} Hobbies &amp; Interests</h2>
      <div className="hobbies-list">
        {HOBBIES.map((hobby) => (
          <a
            key={hobby.label}
            href={hobby.link}
            target="_blank"
            rel="noopener noreferrer"
            className="hobby-item"
            style={{ textDecoration: 'none', transition: 'color 0.2s ease' }}
            onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--sky)')}
            onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--lavender)')}
          >
            <span>{hobby.icon}</span> {hobby.label}
          </a>
        ))}
      </div>
    </section>
  );
}
