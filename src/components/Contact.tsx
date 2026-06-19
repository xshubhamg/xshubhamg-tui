export default function Contact() {
  const contacts = [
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

  return (
    <section id="contact" className="section">
      <h2>{'\uf0e0'} Contact</h2>
      <div>
        <div className="contact-links">
          {contacts.map((c) => (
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
