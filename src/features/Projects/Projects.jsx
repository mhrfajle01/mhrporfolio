import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { Github, ExternalLink, Search } from 'lucide-react';
import { useCollection } from '../../hooks/useCollection';
import { COLLECTIONS } from '../../services/firebase/firestoreService';

export default function Projects() {
  const { data: projects, loading } = useCollection(COLLECTIONS.PROJECTS, { publishedOnly: true });
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');

  const categories = useMemo(() => {
    const cats = new Set(projects.map((p) => p.category).filter(Boolean));
    return ['All', ...Array.from(cats)];
  }, [projects]);

  const filtered = useMemo(() => {
    return projects.filter((p) => {
      const matchCat = category === 'All' || p.category === category;
      const q = search.toLowerCase();
      const matchSearch =
        !q ||
        p.title?.toLowerCase().includes(q) ||
        p.shortDescription?.toLowerCase().includes(q) ||
        (p.technologies || []).some((t) => t.toLowerCase().includes(q));
      return matchCat && matchSearch;
    });
  }, [projects, category, search]);

  return (
    <section className="container section">
      <div className="section-header">
        <span className="eyebrow">Portfolio</span>
        <h1 className="display-title">Projects</h1>
        <p className="lead">Selected applications, open-source tools, and engineering experiments.</p>
      </div>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem', marginBottom: '2.5rem', alignItems: 'center', justifyContent: 'space-between' }}>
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
            placeholder="Search projects or tech..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            style={{ paddingLeft: '2.25rem' }}
          />
        </div>
      </div>

      {loading ? (
        <p className="lead">Loading projects...</p>
      ) : filtered.length === 0 ? (
        <p className="lead">No matching projects found.</p>
      ) : (
        <div className="grid-2">
          {filtered.map((project) => (
            <article key={project.id} className="surface-card" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
              <div>
                {project.imageUrl && (
                  <Link to={`/projects/${project.id}`}>
                    <img
                      src={project.imageUrl}
                      alt={project.title}
                      style={{ width: '100%', aspectRatio: '16/10', objectFit: 'cover', borderRadius: '4px', marginBottom: '1rem' }}
                    />
                  </Link>
                )}
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: '0.5rem' }}>
                  <Link to={`/projects/${project.id}`}>
                    <h2 style={{ fontSize: '1.3rem', marginBottom: '0.4rem' }}>{project.title}</h2>
                  </Link>
                  {project.category && <span className="tag">{project.category}</span>}
                </div>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem', marginBottom: '1rem' }}>
                  {project.shortDescription}
                </p>
                <div className="tag-row" style={{ marginBottom: '1.25rem' }}>
                  {(project.technologies || []).map((t) => (
                    <span key={t} className="tag">{t}</span>
                  ))}
                </div>
              </div>

              <div style={{ display: 'flex', gap: '1rem', borderTop: '1px solid var(--border)', paddingTop: '1rem' }}>
                <Link to={`/projects/${project.id}`} style={{ fontSize: '0.9rem', color: 'var(--accent)' }}>
                  Read Details →
                </Link>
                <div style={{ marginLeft: 'auto', display: 'flex', gap: '0.85rem' }}>
                  {project.githubUrl && (
                    <a href={project.githubUrl} target="_blank" rel="noreferrer" aria-label="GitHub">
                      <Github size={18} />
                    </a>
                  )}
                  {project.liveUrl && (
                    <a href={project.liveUrl} target="_blank" rel="noreferrer" aria-label="Live Demo">
                      <ExternalLink size={18} />
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
