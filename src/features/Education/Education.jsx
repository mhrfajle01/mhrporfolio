import { useCollection } from '../../hooks/useCollection';
import { COLLECTIONS } from '../../services/firebase/firestoreService';

export default function Education() {
  const { data: education, loading } = useCollection(COLLECTIONS.EDUCATION, { sortField: 'startDate', sortDir: 'desc' });

  return (
    <section className="container section">
      <div className="section-header">
        <span className="eyebrow">Academic</span>
        <h1 className="display-title">Education</h1>
      </div>

      {loading ? (
        <p className="lead">Loading education...</p>
      ) : education.length === 0 ? (
        <p className="lead">No education entries added yet.</p>
      ) : (
        <div className="timeline">
          {education.map((edu) => (
            <div key={edu.id} className="timeline-item">
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.82rem', color: 'var(--accent)', marginBottom: '0.25rem' }}>
                {edu.startDate} — {edu.endDate || 'Present'}
              </div>
              <h2 style={{ fontSize: '1.35rem' }}>{edu.degree}</h2>
              <div style={{ color: 'var(--text-muted)', marginBottom: '0.5rem' }}>
                {edu.institution} {edu.department ? `• ${edu.department}` : ''}
              </div>
              {edu.achievements && <p style={{ color: 'var(--text-muted)', maxWidth: '65ch' }}>{edu.achievements}</p>}
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
