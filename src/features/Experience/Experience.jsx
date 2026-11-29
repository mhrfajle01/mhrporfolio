import { useCollection } from '../../hooks/useCollection';
import { COLLECTIONS } from '../../services/firebase/firestoreService';

export default function Experience() {
  const { data: experiences, loading } = useCollection(COLLECTIONS.EXPERIENCES, { sortField: 'startDate', sortDir: 'desc' });

  return (
    <section className="container section">
      <div className="section-header">
        <span className="eyebrow">Career</span>
        <h1 className="display-title">Work Experience</h1>
      </div>

      {loading ? (
        <p className="lead">Loading experience...</p>
      ) : experiences.length === 0 ? (
        <p className="lead">No experience entries added yet.</p>
      ) : (
        <div className="timeline">
          {experiences.map((exp) => (
            <div key={exp.id} className="timeline-item">
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.82rem', color: 'var(--accent)', marginBottom: '0.25rem' }}>
                {exp.startDate} — {exp.endDate || 'Present'}
              </div>
              <h2 style={{ fontSize: '1.35rem' }}>{exp.jobTitle}</h2>
              <div style={{ color: 'var(--text-muted)', marginBottom: '0.75rem' }}>{exp.company}</div>
              {exp.description && <p style={{ marginBottom: '0.75rem', maxWidth: '68ch' }}>{exp.description}</p>}
              {exp.achievements?.length > 0 && (
                <ul style={{ paddingLeft: '1.2rem', color: 'var(--text-muted)', display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
                  {exp.achievements.map((ach, i) => (
                    <li key={i}>{ach}</li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
