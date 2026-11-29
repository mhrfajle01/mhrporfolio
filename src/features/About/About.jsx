import { Download, MapPin, Mail } from 'lucide-react';
import { usePortfolio } from '../../context/PortfolioContext';
import { useCollection } from '../../hooks/useCollection';
import { COLLECTIONS } from '../../services/firebase/firestoreService';

export default function About() {
  const { profile } = usePortfolio();
  const { data: education } = useCollection(COLLECTIONS.EDUCATION, { sortField: 'startDate', sortDir: 'desc' });

  return (
    <section className="container section">
      <div className="section-header">
        <span className="eyebrow">About</span>
        <h1 className="display-title">Background &amp; Philosophy</h1>
      </div>

      <div className="grid-2" style={{ alignItems: 'start', gap: '3rem' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          <p style={{ fontSize: '1.1rem', lineHeight: 1.8 }}>{profile.bio}</p>
          <div>
            <h2 style={{ fontSize: '1.25rem', marginBottom: '0.5rem' }}>Career Focus</h2>
            <p style={{ color: 'var(--text-muted)' }}>{profile.careerGoals}</p>
          </div>
          {profile.resumeUrl && profile.resumeUrl !== '#' && (
            <div>
              <a href={profile.resumeUrl} target="_blank" rel="noreferrer" className="btn btn-primary">
                <Download size={16} /> Download Resume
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
