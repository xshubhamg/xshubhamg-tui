import { useState, useEffect } from 'react';

interface BlogPost {
  title: string;
  link: string;
  pubDate: string;
  guid: string;
}

export default function Blog() {
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetch('https://api.rss2json.com/v1/api.json?rss_url=https://thoughts.xshubhamg.site/rss.xml')
      .then((res) => res.json())
      .then((data) => {
        if (data.status === 'ok') {
          // Fix links if they point to localhost from dev environment
          const formattedPosts = data.items.map((item: any) => ({
            ...item,
            link: item.link.replace('http://localhost:3000', 'https://thoughts.xshubhamg.site'),
          }));
          setPosts(formattedPosts.slice(0, 3)); // Display latest 3 posts
        } else {
          setError('Failed to load recent posts.');
        }
      })
      .catch((err) => {
        console.error('Failed to fetch RSS:', err);
        setError('Failed to load recent posts.');
      })
      .finally(() => setLoading(false));
  }, []);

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
