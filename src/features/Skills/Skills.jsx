import { useCollection } from '../../hooks/useCollection';
import { COLLECTIONS } from '../../services/firebase/firestoreService';

export default function Skills() {
  const { data: skills, loading } = useCollection(COLLECTIONS.SKILLS, { sortField: 'order', sortDir: 'asc' });

  const grouped = skills.reduce((acc, item) => {
    const cat = item.category || 'General';
    if (!acc[cat]) acc[cat] = [];
    acc[cat].push(item);
    return acc;
  }, {});

  return (
    <section className="container section">
      <div className="section-header">
        <span className="eyebrow">Capabilities</span>
        <h1 className="display-title">Technical Skills</h1>
        <p className="lead">Languages, frameworks, databases, and tools I work with.</p>
      </div>

      {loading ? (
        <p className="lead">Loading skills...</p>
      ) : Object.keys(grouped).length === 0 ? (
        <p className="lead">No skills added yet.</p>
      ) : (
        <div className="grid-2">
          {Object.entries(grouped).map(([category, items]) => (
            <div key={category} className="surface-card">
              <h2 style={{ fontSize: '1.2rem', marginBottom: '1.25rem', color: 'var(--accent)' }}>{category}</h2>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                {items.map((sk) => (
                  <div key={sk.id}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.92rem', marginBottom: '0.35rem' }}>
                      <span>{sk.name}</span>
                      <span style={{ color: 'var(--text-muted)', fontFamily: 'var(--font-mono)' }}>{sk.proficiency}%</span>
                    </div>
                    <div style={{ height: '6px', background: 'var(--surface-2)', borderRadius: '3px', overflow: 'hidden' }}>
                      <div style={{ width: `${sk.proficiency || 0}%`, height: '100%', background: 'var(--accent)' }} />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
