import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { Search } from 'lucide-react';
import { useCollection } from '../../hooks/useCollection';
import { COLLECTIONS } from '../../services/firebase/firestoreService';
import { formatDate, estimateReadingTime } from '../../utils/formatters';

export default function Blog() {
  const { data: posts, loading } = useCollection(COLLECTIONS.BLOGS, { publishedOnly: true });
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');

  const categories = useMemo(() => {
    const cats = new Set(posts.map((p) => p.category).filter(Boolean));
    return ['All', ...Array.from(cats)];
  }, [posts]);

  const filtered = useMemo(() => {
    return posts.filter((p) => {
      const matchCat = category === 'All' || p.category === category;
      const q = search.toLowerCase();
      const matchSearch =
        !q ||
        p.title?.toLowerCase().includes(q) ||
        p.excerpt?.toLowerCase().includes(q);
      return matchCat && matchSearch;
    });
  }, [posts, category, search]);

  return (
    <section className="container section">
      <div className="section-header">
        <span className="eyebrow">Writing</span>
        <h1 className="display-title">Articles &amp; Notes</h1>
        <p className="lead">Thoughts on software engineering, architecture, and design.</p>
      </div>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem', marginBottom: '2.5rem', justifyContent: 'space-between' }}>
        <div className="tag-row">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setCategory(cat)}
              className={`btn ${category === cat ? 'btn-primary' : 'btn-outline'}`}
              style={{ padding: '0.45rem 0.9rem', fontSize: '0.85rem' }}
            >
              {cat}
            </button>
          ))}
        </div>
        <div style={{ position: 'relative', minWidth: '240px' }}>
          <Search size={16} style={{ position: 'absolute', left: '0.75rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
          <input
            className="input"
            placeholder="Search articles..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            style={{ paddingLeft: '2.25rem' }}
          />
        </div>
      </div>

      {loading ? (
        <p className="lead">Loading articles...</p>
      ) : filtered.length === 0 ? (
        <p className="lead">No articles published yet.</p>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          {filtered.map((post) => (
            <Link
              key={post.id}
              to={`/blog/${post.slug || post.id}`}
              className="surface-card"
              style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}
            >
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                {formatDate(post.createdAt)} • {estimateReadingTime(post.content)} {post.category ? `• ${post.category}` : ''}
              </div>
              <h2 style={{ fontSize: '1.45rem' }}>{post.title}</h2>
              <p style={{ color: 'var(--text-muted)', maxWidth: '70ch' }}>{post.excerpt}</p>
            </Link>
          ))}
        </div>
      )}
    </section>
  );
}
