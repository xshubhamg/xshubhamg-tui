export default function Hobbies() {
  const hobbies = [
    { icon: '♟', label: 'Chess', link: 'https://chess.com/xshubhamg' },
    { icon: '\uf17c', label: 'Linux Ricing', link: 'https://github.com/xshubhamg/hypr-dots' },
    { icon: '\uf09b', label: 'Open Source', link: 'https://github.com/xshubhamg' },
  ];

  return (
    <section id="hobbies" className="section">
      <h2>{'\uf11b'} Hobbies &amp; Interests</h2>
      <div className="hobbies-list">
        {hobbies.map((hobby) => (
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
