import { CONTACT_INFO } from "../constants/portfolio";

export default function Contact() {
  return (
    <section id="contact" className="section">
      <h2>{'\uf0e0'} Contact</h2>
      <div>
        <div className="contact-links">
          {CONTACT_INFO.map((c) => (
            <a
              key={c.label}
              href={c.href}
              target={c.href.startsWith('http') ? '_blank' : undefined}
              rel={c.href.startsWith('http') ? 'noopener noreferrer' : undefined}
              className="contact-link"
            >
              <span className="contact-icon">{c.icon}</span>
              <span className="contact-label">{c.label}:</span>
              <span className="contact-text">{c.text}</span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
