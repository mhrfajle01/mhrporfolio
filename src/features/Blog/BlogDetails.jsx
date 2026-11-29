import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { COLLECTIONS, getDocById, getDocBySlug } from '../../services/firebase/firestoreService';
import { formatDate, estimateReadingTime } from '../../utils/formatters';

export default function BlogDetails() {
  const { slug } = useParams();
  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      let found = await getDocBySlug(COLLECTIONS.BLOGS, slug);
      if (!found) {
        found = await getDocById(COLLECTIONS.BLOGS, slug);
      }
      setPost(found);
      setLoading(false);
    }
    load();
  }, [slug]);

  if (loading) return <section className="container section"><p className="lead">Loading article...</p></section>;
  if (!post) return <section className="container section"><p className="lead">Article not found.</p></section>;

  return (
    <article className="container section" style={{ maxWidth: '780px' }}>
      <Link to="/blog" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', color: 'var(--text-muted)', marginBottom: '2rem' }}>
        <ArrowLeft size={16} /> Back to Blog
      </Link>

      <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.82rem', color: 'var(--accent)', marginBottom: '0.75rem' }}>
        {formatDate(post.createdAt)} • {estimateReadingTime(post.content)} {post.category ? `• ${post.category}` : ''}
      </div>

      <h1 className="display-title" style={{ marginBottom: '1.5rem' }}>{post.title}</h1>

      {post.coverImage && (
        <img
          src={post.coverImage}
          alt={post.title}
          style={{ width: '100%', maxHeight: '420px', objectFit: 'cover', borderRadius: '8px', marginBottom: '2rem', border: '1px solid var(--border)' }}
        />
      )}

      <div style={{ fontSize: '1.08rem', lineHeight: 1.85, whiteSpace: 'pre-line', color: 'var(--text)' }}>
        {post.content}
      </div>
    </article>
  );
}
