import { useRssFeed } from '../hooks/useRssFeed';

export default function Blog() {
  const { posts, loading, error } = useRssFeed('https://thoughts.xshubhamg.site/rss.xml');

  return (
    <section id="blog" className="section">
      <h2>{'\uf02d'} Blog &amp; Writing</h2>
      <div>
        <p style={{ wordBreak: 'break-word', marginBottom: '1.5lh' }}>
          I write about computer science, web development, and things I learn
          along the way.
        </p>

        <div style={{ marginBottom: '1.5lh' }}>
          {loading ? (
            <p style={{ color: 'var(--subtext1)' }}>Loading latest posts...</p>
          ) : error ? (
            <p style={{ color: 'var(--red)' }}>{error}</p>
          ) : posts.length > 0 ? (
            <ul {...{ 'marker-': 'tree' }}>
              {posts.map((post) => {
                const date = new Date(post.pubDate).toLocaleDateString('en-US', {
                  year: 'numeric',
                  month: 'short',
                  day: 'numeric',
                });
                return (
                  <li key={post.guid || post.link} style={{ marginBottom: '0.5lh', display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: '1ch' }}>
                    <a
                      href={post.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{ color: 'var(--lavender)', fontWeight: 'bold', textDecoration: 'none' }}
                      onMouseEnter={(e) => (e.currentTarget.style.textDecoration = 'underline')}
                      onMouseLeave={(e) => (e.currentTarget.style.textDecoration = 'none')}
                    >
                      {post.title}
                    </a>
                    <span style={{ color: 'var(--overlay1)', fontSize: '0.9em', whiteSpace: 'nowrap' }}>
                      {date}
                    </span>
                  </li>
                );
              })}
            </ul>
          ) : (
            <p style={{ color: 'var(--subtext1)' }}>No posts found.</p>
          )}
        </div>

      </div>
    </section>
  );
}
