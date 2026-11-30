import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Download, Github, Linkedin, Twitter, Globe, Mail } from 'lucide-react';
import { usePortfolio } from '../../context/PortfolioContext';
import { useLanguage } from '../../context/LanguageContext';
import { useCollection } from '../../hooks/useCollection';
import { COLLECTIONS } from '../../services/firebase/firestoreService';

export default function Home() {
  const { profile } = usePortfolio();
  const { lang, t } = useLanguage();
  const { data: projects } = useCollection(COLLECTIONS.PROJECTS, { publishedOnly: true });
  const { data: skills } = useCollection(COLLECTIONS.SKILLS, { sortField: 'order', sortDir: 'asc' });

  const activeRoles = lang === 'bn' && profile.typingRoles_bn?.length ? profile.typingRoles_bn : profile.typingRoles;
  const roles = activeRoles?.length ? activeRoles : [t(profile.title, profile.title_bn)];
  const [roleIdx, setRoleIdx] = useState(0);
  const [charIdx, setCharIdx] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = roles[roleIdx] || '';
    const speed = deleting ? 40 : 75;
    const timer = setTimeout(() => {
      if (!deleting && charIdx < current.length) {
        setCharIdx((c) => c + 1);
      } else if (!deleting && charIdx === current.length) {
        setTimeout(() => setDeleting(true), 1400);
      } else if (deleting && charIdx > 0) {
        setCharIdx((c) => c - 1);
      } else {
        setDeleting(false);
        setRoleIdx((i) => (i + 1) % roles.length);
      }
    }, speed);
    return () => clearTimeout(timer);
  }, [charIdx, deleting, roleIdx, roles]);

  const featuredProjects = projects.filter((p) => p.featured).slice(0, 4);
  const topSkills = skills.slice(0, 12);

  return (
    <div>
      {/* Hero */}
      <section className="container hero-grid">
        <div>
          {profile.isAvailable && (
            <div className="hero-status">
              <span className="status-dot" />
              <span>{profile.availability}</span>
            </div>
          )}
          <h1 className="display-title">{t(profile.name, profile.name_bn)}</h1>
          <div className="hero-typing">
            {roles[roleIdx]?.slice(0, charIdx)}
            <span style={{ opacity: 0.6 }}>|</span>
          </div>
          <div
            className="lead rich-text-content"
            dangerouslySetInnerHTML={{ __html: t(profile.shortIntro, profile.shortIntro_bn) }}
          />

          <div className="hero-actions">
            <Link to="/contact" className="btn btn-primary">
              <Mail size={16} />
              Get in Touch
            </Link>
            {profile.resumeUrl && profile.resumeUrl !== '#' && (
              <div style={{ display: 'inline-flex', alignItems: 'stretch' }}>
                <a
                  href={profile.resumeUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-outline"
                  style={{ borderTopRightRadius: 0, borderBottomRightRadius: 0 }}
                >
                  View Resume
                </a>
                <a
                  href={profile.resumeUrl}
                  download="Resume.pdf"
                  className="btn btn-outline"
                  title="Download Resume PDF"
                  aria-label="Download Resume PDF"
                  style={{ borderTopLeftRadius: 0, borderBottomLeftRadius: 0, borderLeft: 'none', paddingInline: '0.75rem' }}
                >
                  <Download size={16} />
                </a>
              </div>
            )}
            <Link to="/projects" className="btn btn-outline">
              View Work <ArrowRight size={16} />
            </Link>
          </div>

          <div className="hero-socials">
            {profile.socials?.github && (
              <a href={profile.socials.github} target="_blank" rel="noreferrer" aria-label="GitHub">
                <Github size={20} />
              </a>
            )}
            {profile.socials?.linkedin && (
              <a href={profile.socials.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn">
                <Linkedin size={20} />
              </a>
            )}
            {profile.socials?.twitter && (
              <a href={profile.socials.twitter} target="_blank" rel="noreferrer" aria-label="Twitter">
                <Twitter size={20} />
              </a>
            )}
            {profile.socials?.website && (
              <a href={profile.socials.website} target="_blank" rel="noreferrer" aria-label="Website">
                <Globe size={20} />
              </a>
            )}
          </div>
        </div>

        <div className="hero-portrait">
          <img src={profile.profileImageUrl} alt={profile.name} />
        </div>
      </section>

      {/* Stats */}
      {profile.stats?.length > 0 && (
        <section className="container">
          <div className="stats-strip">
            {profile.stats.map((st, i) => (
              <div key={i}>
                <div className="stat-value">{st.value}</div>
                <div className="stat-label">{st.label}</div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Featured Projects */}
      <section className="container section">
        <div className="section-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: '1rem' }}>
          <div>
            <span className="eyebrow">Selected Work</span>
            <h2 className="section-title">Featured Projects</h2>
          </div>
          <Link to="/projects" className="btn btn-outline">
            All Projects <ArrowRight size={15} />
          </Link>
        </div>

        {featuredProjects.length === 0 ? (
          <p className="lead">No featured projects published yet. Add projects in the Admin CMS.</p>
        ) : (
          <div className="grid-2">
            {featuredProjects.map((project) => (
              <Link key={project.id} to={`/projects/${project.id}`} className="surface-card" style={{ display: 'block' }}>
                {project.imageUrl && (
                  <img
                    src={project.imageUrl}
                    alt={project.title}
                    style={{ width: '100%', aspectRatio: '16/10', objectFit: 'cover', borderRadius: '4px', marginBottom: '1rem' }}
                  />
                )}
                <h3 style={{ fontSize: '1.25rem', marginBottom: '0.4rem' }}>{project.title}</h3>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem', marginBottom: '1rem' }}>
                  {project.shortDescription}
                </p>
                <div className="tag-row">
                  {(project.technologies || []).slice(0, 4).map((tech) => (
                    <span key={tech} className="tag">{tech}</span>
                  ))}
                </div>
              </Link>
            ))}
          </div>
        )}
      </section>

      {/* Skills Overview */}
      <section className="container section" style={{ borderTop: '1px solid var(--border)' }}>
        <div className="section-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: '1rem' }}>
          <div>
            <span className="eyebrow">Capabilities</span>
            <h2 className="section-title">Technical Stack</h2>
          </div>
          <Link to="/skills" className="btn btn-outline">
            Full Skillset <ArrowRight size={15} />
          </Link>
        </div>

        {topSkills.length === 0 ? (
          <p className="lead">No skills added yet.</p>
        ) : (
          <div className="tag-row">
            {topSkills.map((sk) => (
              <span key={sk.id} className="tag" style={{ fontSize: '0.88rem', padding: '0.45rem 0.85rem' }}>
                {sk.name}
              </span>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
