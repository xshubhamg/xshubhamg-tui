export default function Hero() {
  const ascii = `
 ____  _           _     _                     ____ _      _ 
/ ___|| |__  _   _| |__ | |__   __ _ _ __ ___ / ___(_)_ __(_)
\\___ \\| '_ \\| | | | '_ \\| '_ \\ / _\` | '_ \` _ \\ |  _| | '__| |
 ___) | | | | |_| | |_) | | | | (_| | | | | | | |_| | | |  | |
|____/|_| |_|\\__,_|_.__/|_| |_|\\__,_|_| |_| |_|\\____|_|_|  |_|
`.trim();

  return (
    <section className="hero">
      <pre className="ascii-art" style={{ color: 'var(--mauve)' }}>
        {ascii}
      </pre>
      <p className="tagline">
        Full Stack Developer<span className="cursor">█</span>
      </p>
      <p className="location" style={{ color: 'var(--overlay1)' }}>
        Noida, India
      </p>
    </section>
  );
}
