import { Download, MapPin, Mail } from 'lucide-react';
import { usePortfolio } from '../../context/PortfolioContext';
import { useLanguage } from '../../context/LanguageContext';
import { useCollection } from '../../hooks/useCollection';
import { COLLECTIONS } from '../../services/firebase/firestoreService';

export default function About() {
  const { profile } = usePortfolio();
  const { t } = useLanguage();
  const { data: education } = useCollection(COLLECTIONS.EDUCATION, { sortField: 'startDate', sortDir: 'desc' });

  return (
    <section className="container section">
      <div className="section-header">
        <span className="eyebrow">About</span>
        <h1 className="display-title">Background &amp; Philosophy</h1>
      </div>

      <div className="grid-2" style={{ alignItems: 'start', gap: '3rem' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          <p style={{ fontSize: '1.1rem', lineHeight: 1.8 }}>{t(profile.bio, profile.bio_bn)}</p>
          <div>
            <h2 style={{ fontSize: '1.25rem', marginBottom: '0.5rem' }}>Career Focus</h2>
            <p style={{ color: 'var(--text-muted)' }}>{profile.careerGoals}</p>
          </div>
          {profile.resumeUrl && profile.resumeUrl !== '#' && (
            <div style={{ display: 'inline-flex', alignItems: 'stretch' }}>
              <a
                href={profile.resumeUrl}
                target="_blank"
                rel="noreferrer"
                className="btn btn-primary"
                style={{ borderTopRightRadius: 0, borderBottomRightRadius: 0 }}
              >
                View Resume
              </a>
              <a
                href={profile.resumeUrl}
                download="Resume.pdf"
                className="btn btn-primary"
                title="Download Resume PDF"
                aria-label="Download Resume PDF"
                style={{ borderTopLeftRadius: 0, borderBottomLeftRadius: 0, borderLeft: '1px solid rgba(255,255,255,0.25)', paddingInline: '0.8rem' }}
              >
                <Download size={16} />
              </a>
            </div>
          )}
        </div>

        <div className="surface-card" style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
          <h3 style={{ fontSize: '1.1rem', borderBottom: '1px solid var(--border)', paddingBottom: '0.75rem' }}>
            Personal Details
          </h3>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', color: 'var(--text-muted)' }}>
            <MapPin size={16} /> <span>{profile.location}</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', color: 'var(--text-muted)' }}>
            <Mail size={16} /> <span>{profile.email}</span>
          </div>

          {education.length > 0 && (
            <div style={{ marginTop: '0.75rem' }}>
              <h4 style={{ fontSize: '0.95rem', marginBottom: '0.75rem', color: 'var(--accent)' }}>Education</h4>
              {education.map((edu) => (
                <div key={edu.id} style={{ marginBottom: '0.85rem' }}>
                  <div style={{ fontWeight: 500 }}>{edu.degree}</div>
                  <div style={{ fontSize: '0.88rem', color: 'var(--text-muted)' }}>
                    {edu.institution} ({edu.startDate} – {edu.endDate || 'Present'})
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
