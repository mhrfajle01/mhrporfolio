import { Link } from 'react-router-dom';
import { useCollection } from '../../hooks/useCollection';
import { COLLECTIONS } from '../../services/firebase/firestoreService';

export default function Services() {
  const { data: services, loading } = useCollection(COLLECTIONS.SERVICES);

  return (
    <section className="container section">
      <div className="section-header">
        <span className="eyebrow">Offerings</span>
        <h1 className="display-title">Services</h1>
        <p className="lead">How I can help your team ship reliable software.</p>
      </div>

      {loading ? (
        <p className="lead">Loading services...</p>
      ) : services.length === 0 ? (
        <p className="lead">No services listed yet.</p>
      ) : (
        <div className="grid-3">
          {services.map((srv) => (
            <div key={srv.id} className="surface-card" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: '1.25rem' }}>
              <div>
                <h2 style={{ fontSize: '1.25rem', marginBottom: '0.6rem' }}>{srv.title}</h2>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem', marginBottom: '1rem' }}>{srv.description}</p>
                {srv.features?.length > 0 && (
                  <ul style={{ paddingLeft: '1.1rem', color: 'var(--text-muted)', fontSize: '0.9rem', display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
                    {srv.features.map((f, i) => <li key={i}>{f}</li>)}
                  </ul>
                )}
              </div>
              <Link to="/contact" className="btn btn-outline" style={{ justifyContent: 'center' }}>
                Inquire
              </Link>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
