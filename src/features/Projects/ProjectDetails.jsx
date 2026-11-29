import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Github, ExternalLink } from 'lucide-react';
import { COLLECTIONS, getDocById } from '../../services/firebase/firestoreService';

export default function ProjectDetails() {
  const { id } = useParams();
  const [project, setProject] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getDocById(COLLECTIONS.PROJECTS, id)
      .then(setProject)
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return <section className="container section"><p className="lead">Loading project...</p></section>;
  if (!project) return <section className="container section"><p className="lead">Project not found.</p></section>;

  return (
    <section className="container section">
      <Link to="/projects" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', color: 'var(--text-muted)', marginBottom: '2rem' }}>
        <ArrowLeft size={16} /> Back to Projects
      </Link>

      <h1 className="display-title" style={{ marginBottom: '1rem' }}>{project.title}</h1>
      <p className="lead" style={{ marginBottom: '2rem' }}>{project.shortDescription}</p>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem', marginBottom: '2.5rem' }}>
        {project.githubUrl && (
          <a href={project.githubUrl} target="_blank" rel="noreferrer" className="btn btn-outline">
            <Github size={16} /> Source Code
          </a>
        )}
        {project.liveUrl && (
          <a href={project.liveUrl} target="_blank" rel="noreferrer" className="btn btn-primary">
            <ExternalLink size={16} /> Live Preview
          </a>
        )}
      </div>

      {project.imageUrl && (
        <img
          src={project.imageUrl}
          alt={project.title}
          style={{ width: '100%', maxHeight: '520px', objectFit: 'cover', borderRadius: '8px', border: '1px solid var(--border)', marginBottom: '2.5rem' }}
        />
      )}

      <div className="grid-2" style={{ gap: '2.5rem', alignItems: 'start' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          <div>
            <h2 style={{ fontSize: '1.35rem', marginBottom: '0.6rem' }}>Overview</h2>
            <p style={{ color: 'var(--text-muted)', whiteSpace: 'pre-line' }}>{project.fullDescription || project.shortDescription}</p>
          </div>
          {project.challenges && (
            <div>
              <h2 style={{ fontSize: '1.35rem', marginBottom: '0.6rem' }}>Challenges</h2>
              <p style={{ color: 'var(--text-muted)', whiteSpace: 'pre-line' }}>{project.challenges}</p>
            </div>
          )}
          {project.solutions && (
            <div>
              <h2 style={{ fontSize: '1.35rem', marginBottom: '0.6rem' }}>Solutions</h2>
              <p style={{ color: 'var(--text-muted)', whiteSpace: 'pre-line' }}>{project.solutions}</p>
            </div>
          )}
        </div>

        <div className="surface-card">
          <h3 style={{ fontSize: '1.1rem', marginBottom: '1rem' }}>Technologies Used</h3>
          <div className="tag-row">
            {(project.technologies || []).map((t) => (
              <span key={t} className="tag">{t}</span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
