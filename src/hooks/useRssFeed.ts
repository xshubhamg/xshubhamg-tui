import { useState, useEffect } from 'react';

export interface BlogPost {
  title: string;
  link: string;
  pubDate: string;
  guid: string;
}

export function useRssFeed(url: string, limit: number = 3) {
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;

    fetch(`https://api.rss2json.com/v1/api.json?rss_url=${encodeURIComponent(url)}`)
      .then((res) => {
        if (!res.ok) {
          throw new Error('Network response was not ok');
        }
        return res.json();
      })
      .then((data) => {
        if (!active) return;
        if (data.status === 'ok') {
          // Fix links if they point to localhost from dev environment
          const formattedPosts = data.items.map((item: BlogPost) => ({
            ...item,
            link: item.link.replace('http://localhost:3000', 'https://thoughts.xshubhamg.site'),
          }));
          setPosts(formattedPosts.slice(0, limit));
        } else {
          setError('Failed to load recent posts.');
        }
      })
      .catch((err) => {
        if (!active) return;
        console.error('Failed to fetch RSS:', err);
        setError('Failed to load recent posts.');
      })
      .finally(() => {
        if (active) {
          setLoading(false);
        }
      });

    return () => {
      active = false;
    };
  }, [url, limit]);

  return { posts, loading, error };
}
